import { useMemo, useState } from 'react'
import { aggregateCsv, formatCsv, sampleCsv } from './csv.js'

const numberFormat = new Intl.NumberFormat('ja-JP')

function CsvLab() {
  const [input, setInput] = useState(sampleCsv)
  const [grouping, setGrouping] = useState('both')
  const { result, error } = useMemo(() => {
    try {
      return { result: aggregateCsv(input, grouping) }
    } catch (error) {
      return { error: error.message }
    }
  }, [input, grouping])

  function download() {
    const file = new Blob([formatCsv(result)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = 'csv-summary.csv'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="lab-card">
      <div className="lab-input">
        <div className="panel-heading">
          <label htmlFor="csv-input">入力CSV</label>
          <button type="button" className="text-button" onClick={() => setInput(sampleCsv)}>サンプルに戻す</button>
        </div>
        <textarea
          id="csv-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          rows={9}
          maxLength={200000}
          spellCheck={false}
          aria-describedby="csv-help"
          aria-invalid={Boolean(error)}
        />
        <p id="csv-help" className="field-help">先頭行は「日付,区分,点数」。日付は YYYY-MM-DD 形式。</p>
        <div className="group-control">
          <label htmlFor="grouping">集計単位</label>
          <select id="grouping" value={grouping} onChange={(event) => setGrouping(event.target.value)}>
            <option value="both">日付 × 区分</option>
            <option value="date">日付</option>
            <option value="category">区分</option>
          </select>
        </div>
      </div>
      <div className="lab-result">
        <div className="panel-heading">
          <h3>集計結果</h3>
          <button type="button" className="text-button" onClick={download} disabled={!result}>CSVを保存 <span aria-hidden="true">↓</span></button>
        </div>
        <p className={error ? 'result-status error' : 'result-status'} role="status">
          {error || <>{numberFormat.format(result.count)}件 → {numberFormat.format(result.groups.length)}グループ <span>合計 {numberFormat.format(result.total)}点</span></>}
        </p>
        {result && (
          <div className="table-wrap" role="region" aria-label="集計結果の明細" tabIndex={0}>
            <table aria-label="集計結果">
              <thead><tr>{result.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
              <tbody>
                {result.groups.map(({ key, values, count, total }) => (
                  <tr key={key}>
                    {values.map((value, index) => <td key={result.headers[index]}>{value}</td>)}
                    <td>{numberFormat.format(count)}</td>
                    <td>{numberFormat.format(total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default CsvLab
