const columns = ['日付', '区分', '点数']
const groupFields = { date: [0], category: [1], both: [0, 1] }

export const sampleCsv = [
  columns,
  ['2026-10-05', '訪問', 320],
  ['2026-10-05', '通所', 450],
  ['2026-10-05', '訪問', 280],
  ['2026-10-06', '訪問', 320],
  ['2026-10-06', '通所', 450],
  ['2026-10-07', '通所', 500],
].map(quoteRow).join('\n')

function readCsv(input) {
  const text = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const records = []
  let record = []
  let field = ''
  let state = 'plain'

  for (let i = 0; i < text.length; i++) {
    const character = text[i]
    if (state === 'quoted') {
      if (character === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (character === '"') {
        state = 'closed'
      } else {
        field += character
      }
      continue
    }

    if (character === ',' || character === '\n') {
      record.push(field.trim())
      field = ''
      state = 'plain'
      if (character === '\n') {
        if (record.length > 1 || record[0]) records.push(record)
        record = []
      }
    } else if (character === '"' && state === 'plain' && field === '') {
      state = 'quoted'
    } else if (state === 'closed' || character === '"') {
      throw new Error('引用符の使い方を確認してください。')
    } else {
      field += character
    }
  }
  if (state === 'quoted') throw new Error('閉じていない引用符があります。')
  if (record.length || field.trim()) records.push([...record, field.trim()])
  return records
}

function readData(input) {
  if (input.length > 200_000) throw new Error('入力は20万文字以内にしてください。')
  const [header, ...rows] = readCsv(input)
  if (header?.length !== columns.length || columns.some((name, index) => header[index] !== name)) {
    throw new Error('先頭行を「日付,区分,点数」にしてください。')
  }
  if (rows.length === 0) throw new Error('データを1件以上入力してください。')
  if (rows.length > 5_000) throw new Error('データは5,000件以内にしてください。')

  return rows.map((row, index) => {
    const [date, category, points] = row
    const parsedDate = new Date(date)
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date)
      && Number.isFinite(parsedDate.getTime())
      && parsedDate.toISOString().slice(0, 10) === date
    if (row.length !== 3 || !validDate || !category || category.length > 40 || !/^\d{1,9}$/.test(points)) {
      throw new Error(`データ${index + 1}件目を確認してください。日付はYYYY-MM-DD、区分は1〜40文字、点数は9桁以内の非負整数です。`)
    }
    return [date, category, Number(points)]
  })
}

export function aggregateCsv(input, grouping) {
  const rows = readData(input)
  const fields = groupFields[grouping]
  const groups = new Map()
  let total = 0

  for (const row of rows) {
    const values = fields.map((field) => row[field])
    const key = JSON.stringify(values)
    const group = groups.get(key) ?? { key, values, count: 0, total: 0 }
    group.count++
    group.total += row[2]
    total += row[2]
    groups.set(key, group)
  }

  return {
    headers: [...fields.map((field) => columns[field]), '件数', '合計点数'],
    groups: [...groups.values()].sort((first, second) => first.key.localeCompare(second.key, 'ja')),
    entries: { headers: columns, rows },
    count: rows.length,
    total,
  }
}

function quote(value) {
  return '"' + String(value).replaceAll('"', '""') + '"'
}

function quoteRow(row) {
  return row.map(quote).join(',')
}

export function appendCsvEntry(input, entry) {
  const base = input.trimEnd() || quoteRow(columns)
  return base + '\n' + quoteRow(entry)
}

export function formatCsv({ headers, rows }) {
  const escapeCell = (value) => {
    const text = String(value)
    return quote(/^[=+\-@\t\r\n＝＋－＠]/u.test(text) ? "'" + text : text)
  }
  return '\uFEFF' + [headers, ...rows].map((row) => row.map(escapeCell).join(',')).join('\r\n')
}
