import { useMemo, useRef, useState } from 'react'
import { aggregateCsv, appendCsvEntry, formatCsv, sampleCsv } from './csv.js'

const numberFormat = new Intl.NumberFormat('ja-JP')
const exampleEntry = ['2026-10-05', '訪問', '120']

function ReportTable({ report, title, showEntries }) {
  return (
    <div className="table-wrap" role="region" aria-label={title + 'の表'} tabIndex={0}>
      <table aria-label={title} className={showEntries ? 'entries-table' : undefined}>
        <thead><tr>{report.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
        <tbody>
          {report.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((value, index) => <td key={report.headers[index]}>{typeof value === 'number' ? numberFormat.format(value) : value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function CsvLab() {
  const [input, setInput] = useState(sampleCsv)
  const [grouping, setGrouping] = useState('both')
  const [view, setView] = useState('summary')
  const [entryError, setEntryError] = useState('')
  const [previewOpen, setPreviewOpen] = useState(false)
  const previewDialog = useRef(null)
  const { result, error } = useMemo(() => {
    try {
      return { result: aggregateCsv(input, grouping) }
    } catch (error) {
      return { error: error.message }
    }
  }, [input, grouping])

  const showEntries = view === 'entries'
  const title = showEntries ? '入力明細' : '集計結果'
  const report = result && (showEntries ? result.entries : {
    headers: result.headers,
    rows: result.groups.map(({ values, count, total }) => [...values, count, total]),
  })
  const totals = result && <>{numberFormat.format(result.count)}件{!showEntries && ` → ${numberFormat.format(result.groups.length)}グループ`} <span>合計 {numberFormat.format(result.total)}点</span></>

  function updateInput(text) {
    setInput(text)
    setEntryError('')
  }

  function appendEntry(entry, nextView) {
    const nextInput = appendCsvEntry(input, entry)
    try {
      aggregateCsv(nextInput, grouping)
    } catch (error) {
      setEntryError(error.message)
      return false
    }
    updateInput(nextInput)
    setView(nextView)
    return true
  }

  function addEntry(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (appendEntry([data.get('date'), data.get('category'), data.get('points')], 'entries')) form.reset()
  }

  function openPreview() {
    previewDialog.current.showModal()
    setPreviewOpen(true)
  }

  function download() {
    const file = new Blob([formatCsv(report)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = showEntries ? 'csv-entries.csv' : 'csv-summary.csv'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="lab-card">
      <div className="lab-input">
        <form className="entry-form" onSubmit={addEntry} onChange={() => setEntryError('')}>
          <div className="panel-heading">
            <h3>データを追加</h3>
            <button type="button" className="text-button" onClick={() => appendEntry(exampleEntry, 'summary')}>サンプルを1件追加</button>
          </div>
          <p className="entry-hint">訪問のサンプルを1件追加すると、集計の合計が120点増えます。</p>
          <div className="entry-fields">
            <label>日付<input name="date" type="date" min="0001-01-01" max="9999-12-31" required /></label>
            <label>区分<input name="category" type="text" maxLength={40} required /></label>
            <label>点数<input name="points" type="text" inputMode="numeric" pattern="[0-9]{1,9}" maxLength={9} title="9桁以内の非負整数" required /></label>
            <button type="submit" className="text-button">追加</button>
          </div>
          {entryError && <p className="result-status error" role="alert">{entryError}</p>}
        </form>
        <div className="panel-heading">
          <label htmlFor="csv-input">入力CSV</label>
          <button type="button" className="text-button" onClick={() => updateInput(sampleCsv)}>サンプルに戻す</button>
        </div>
        <textarea
          id="csv-input"
          value={input}
          onChange={(event) => updateInput(event.target.value)}
          rows={8}
          maxLength={200000}
          spellCheck={false}
          aria-describedby="csv-help"
          aria-invalid={Boolean(error)}
        />
        <p id="csv-help" className="field-help">先頭行は「日付,区分,点数」。日付は YYYY-MM-DD 形式、点数は9桁以内の非負整数です。</p>
        <div className="group-control">
          <label htmlFor="grouping">集計単位</label>
          <select id="grouping" value={grouping} onChange={(event) => { setGrouping(event.target.value); setView('summary') }}>
            <option value="both">日付 × 区分</option>
            <option value="date">日付</option>
            <option value="category">区分</option>
          </select>
        </div>
      </div>
      <div className="lab-result">
        <div className="panel-heading">
          <h3>{title}</h3>
          <div className="report-actions">
            <button type="button" className="text-button" onClick={download} disabled={!report}>CSVを保存 <span aria-hidden="true">↓</span></button>
            <button type="button" className="text-button" aria-haspopup="dialog" aria-controls="report-preview" onClick={openPreview} disabled={!report}>帳票プレビュー</button>
          </div>
        </div>
        <div className="group-control report-view">
          <label htmlFor="report-view">出力内容</label>
          <select id="report-view" value={view} onChange={(event) => setView(event.target.value)}>
            <option value="summary">集計結果</option>
            <option value="entries">入力明細</option>
          </select>
        </div>
        <p className={error ? 'result-status error' : 'result-status'} role="status">
          {error || totals}
        </p>
        {report && (
          <ReportTable report={report} title={title} showEntries={showEntries} />
        )}
      </div>
      <dialog className="profile-dialog report-preview" id="report-preview" ref={previewDialog} aria-labelledby="report-preview-title" onClose={() => setPreviewOpen(false)}>
        <form method="dialog" className="profile-close">
          <button type="submit" aria-label="帳票プレビューを閉じる">×</button>
        </form>
        <h2 id="report-preview-title">帳票プレビュー</h2>
        {previewOpen && report && (
          <>
            <div className="panel-heading">
              <h3>{title}</h3>
              <button type="button" className="text-button" onClick={() => window.print()}>印刷 / PDF保存</button>
            </div>
            <p className="result-status">{totals}</p>
            <ReportTable report={report} title={title} showEntries={showEntries} />
          </>
        )}
      </dialog>
    </div>
  )
}

export default CsvLab
