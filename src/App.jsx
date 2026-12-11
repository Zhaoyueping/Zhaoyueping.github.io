import { useRef } from 'react'
import CsvLab from './CsvLab.jsx'
import './App.css'

const profileUrl = 'https://github.com/Zhaoyueping'
const sourceUrl = `${profileUrl}/Zhaoyueping.github.io`
const contactEmail = 'zhaoyueping123@gmail.com'

const queryExample = [
  ['変更前 · 結合ビュー', 'service_record_view'],
  ['変更後 · 単一テーブル', 'service_records'],
]

function PerformanceChart() {
  return (
    <figure className="performance">
      <figcaption><span className="figure-dot" />画面表示にかかる時間</figcaption>
      <div className="metric">
        <div><span>改善前</span><strong>10<small> 秒以上</small></strong></div>
        <div className="track"><span className="bar bar-before" /></div>
      </div>
      <div className="metric">
        <div><span>改善後</span><strong>2<small> 秒前後</small></strong></div>
        <div className="track"><span className="bar bar-after" /></div>
      </div>
      <div className="axis" aria-hidden="true"><span>0秒</span><span>5秒</span><span>10秒</span></div>
      <p>担当画面での計測値</p>
    </figure>
  )
}

const workAreas = [
  ['機能開発', 'PHPでCSV・Excel出力や日ごとの加算処理を実装。複数の項目をキーにしたデータ集約にも携わりました。'],
  ['調査・改修', 'SQLや既存処理を読み、性能低下や不具合の原因を調査。PHPでの修正に加え、JavaScriptで画面も改修しました。'],
  ['設計・品質', '基本設計から実装・総合テストまでを担当。設計書の作成・修正や、設計書・コードのレビューにも携わりました。'],
  ['CSV・帳票出力', '画面で入力された情報を、CSVファイルや帳票として出力する機能を実装しました。'],
]

function App() {
  const profileDialog = useRef(null)

  return (
    <>
      <a className="skip-link" href="#main">本文へ移動</a>
      <header className="site-header" id="top">
        <div className="shell header-inner">
          <button className="brand" type="button" aria-haspopup="dialog" aria-controls="profile-dialog" onClick={() => profileDialog.current.showModal()}>
            <span className="monogram" aria-hidden="true">YZ</span>趙 月平
          </button>
          <nav aria-label="メインナビゲーション">
            <a href="#projects">改善事例</a>
            <a href="#lab">CSVデモ</a>
            <a href="#experience">開発経験</a>
            <a href="#contact">お問い合わせ</a>
          </nav>
          <a className="github-link" href={profileUrl}>GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <dialog className="profile-dialog" id="profile-dialog" ref={profileDialog} aria-labelledby="profile-name">
        <form method="dialog" className="profile-close">
          <button type="submit" aria-label="プロフィールを閉じる">×</button>
        </form>
        <span className="monogram" aria-hidden="true">YZ</span>
        <h2 id="profile-name">趙 月平</h2>
        <p className="profile-role">Yueping Zhao · Webエンジニア · 福岡</p>
        <p className="profile-summary">介護・福祉向け業務システムで、基本設計から実装・総合テストまでを担当。JavaScriptでの画面改修、PHPでのCSV・帳票出力、システムの性能改善に携わってきました。</p>
        <a href={profileUrl}>GitHubプロフィール <span aria-hidden="true">↗</span></a>
      </dialog>

      <main id="main">
        <section className="hero" aria-labelledby="intro">
          <div className="shell hero-grid">
            <div>
              <p className="eyebrow"><span className="status-dot" /> WEBエンジニア · 福岡</p>
              <h1 id="intro">趙 月平<span>業務システムの<br />開発・改善</span></h1>
              <p className="hero-copy">介護・福祉向けWebシステムで、<strong>基本設計から総合テストまで</strong>を担当。入力画面の改修、業務ロジックの実装、システムの性能改善、CSV・帳票出力に携わってきました。</p>
              <div className="hero-actions">
                <a className="button primary" href="#projects">改善事例を見る <span aria-hidden="true">↓</span></a>
                <a className="button secondary" href="#lab">CSVデモを試す <span aria-hidden="true">↘</span></a>
              </div>
            </div>
            <PerformanceChart />
          </div>
        </section>

        <section className="stack" aria-label="主な技術">
          <div className="shell stack-inner">
            <span>主な技術</span>
            <ul><li>PHP</li><li>SQL</li><li>JavaScript</li></ul>
          </div>
        </section>

        <div className="shell content">
          <section id="projects" aria-labelledby="case-title">
            <div className="section-heading">
              <p className="overline">CASE STUDY</p>
              <h2 id="case-title">画面の表示時間を短縮</h2>
              <p>介護・福祉向け業務システム「介舟ファミリー」での改善事例</p>
            </div>
            <article className="case-card">
              <div className="case-story">
                <h3>画面が使うデータだけを取得する</h3>
                <dl>
                  <dt>課題</dt><dd>対象画面の表示に10秒以上かかっており、表示時間の短縮が課題でした。</dd>
                  <dt>調査と改修</dt><dd>表示が遅い原因を調べるため、画面で使うデータの取得処理と参照項目を確認しました。必要な項目を一つのテーブルから取得できると判断し、複数テーブルを結合するビューを参照していたSQLを、単一テーブルを参照する形に変更しました。</dd>
                  <dt>結果</dt><dd>同じ画面で表示時間を再計測し、約2秒まで短縮できたことを確認しました。</dd>
                </dl>
              </div>
              <figure className="query-diagram">
                <figcaption>データ取得の流れ</figcaption>
                <div className="query-row"><span>変更前</span><div>画面 <b aria-hidden="true">→</b> ビュー <b aria-hidden="true">→</b> 複数テーブル</div></div>
                <div className="query-row query-after"><span>変更後</span><div>画面 <b aria-hidden="true">→</b> 単一テーブル</div></div>
                <p>実務での変更を抽象化した図です。</p>
              </figure>
            </article>
            <section className="query-example" aria-labelledby="query-example-title">
              <h3 id="query-example-title">取得先を変えられた理由</h3>
              <p>画面に必要な項目が一つのテーブルにそろっていたため、画面の表示に必要なデータをそこから直接取得できました。</p>
              <p className="query-caption">実際の変更を架空のテーブル名・列名で表したSQL例です。</p>
              <div className="query-code-grid">
                {queryExample.map(([label, table]) => (
                  <figure key={table}>
                    <figcaption>{label}</figcaption>
                    <pre><code>{`SELECT service_date, service_type\nFROM ${table}\nWHERE record_id = :record_id;`}</code></pre>
                  </figure>
                ))}
              </div>
              <p className="query-checks"><strong>この変更の確認ポイント</strong>{' '}取得項目と値、検索条件、表示されるレコードの件数が変更前後で一致すること。結合側の絞り込み条件が必要な場合は、その条件も維持します。</p>
            </section>
          </section>

          <section id="lab" aria-labelledby="lab-title">
            <div className="section-heading">
              <p className="overline">INTERACTIVE DEMO</p>
              <h2 id="lab-title">CSV・帳票出力デモ</h2>
              <p>画面からデータを追加し、入力明細や集計結果をCSVや印刷用の帳票に出力できます。サンプルは架空データで、処理はブラウザ内で完結します。</p>
            </div>
            <CsvLab />
          </section>

          <section id="experience" aria-labelledby="experience-title">
            <div className="section-heading">
              <p className="overline">EXPERIENCE</p>
              <h2 id="experience-title">開発経験</h2>
              <p>業務Webシステムの開発 · 2024年6月〜</p>
            </div>
            <div className="experience-grid">
              {workAreas.map(([title, description]) => (
                <article key={title}><h3>{title}</h3><p>{description}</p></article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer" id="contact">
        <div className="shell footer-inner">
          <div><strong>趙 月平</strong><p>Yueping Zhao · Web Engineer</p></div>
          <div className="footer-contact">
            <strong>お問い合わせ</strong>
            <a href={'mailto:' + contactEmail}>{contactEmail}</a>
          </div>
          <div><a href={profileUrl}>GitHub <span aria-hidden="true">↗</span></a><a href={sourceUrl}>サイトのソースコード <span aria-hidden="true">↗</span></a><a href="#top">ページ上部へ <span aria-hidden="true">↑</span></a></div>
        </div>
      </footer>
    </>
  )
}

export default App
