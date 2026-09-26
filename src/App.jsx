import './App.css'

function App() {
  return (
    <div>
      {/* ヘッダー */}
      <header>
        <h2>趙　月平</h2>

        <nav>
          <a href="#about">自己紹介</a>
          <a href="#skills">スキル</a>
          <a href="#experience">経験</a>
          <a href="#projects">プロジェクト</a>
          <a href="#contact">お問い合わせ</a>
        </nav>
      </header>

      {/* メインコンテンツ */}
      <main>
        {/* ヒーローセクション */}
        <section>
          <p>システムエンジニア</p>

          <h1>
            PHP / JavaScript / SQL
          </h1>

          <p>
            日本でWebシステムの開発に携わっている
            システムエンジニアです。
          </p>

          <button>プロジェクトを見る</button>
        </section>

        {/* 自己紹介 */}
        <section id="about">
          <h2>自己紹介</h2>

          <p>
            日本でシステムエンジニアとして、
            Webシステムの開発に携わっています。
          </p>

          <p>
            PHP、JavaScript、SQLを中心に、
            詳細設計から総合テストまでの工程を経験しています。
          </p>
        </section>

        {/* スキル */}
        <section id="skills">
          <h2>スキル</h2>

          <ul>
            <li>PHP</li>
            <li>JavaScript</li>
            <li>SQL</li>
            <li>HTML / CSS</li>
          </ul>
        </section>

        {/* 経験 */}
        <section id="experience">
          <h2>業務経験</h2>

          <h3>システムエンジニア</h3>

          <p>
            Webシステムの開発プロジェクトに携わり、
            詳細設計、実装、テスト、コードレビューなどを担当しました。
          </p>

          <p>
            開発チームのメンバーとして、
            設計書のレビューやコードレビューにも参加しました。
          </p>
        </section>

        {/* プロジェクト */}
        <section id="projects">
          <h2>プロジェクト</h2>

          <article>
            <h3>介舟ファミリー</h3>

            <p>
              Webシステムの開発プロジェクトに参加し、
              詳細設計から総合テストまでの工程を担当しました。
            </p>

            <p>
              使用技術：PHP / JavaScript / SQL
            </p>
          </article>
        </section>

        {/* 強み */}
        <section>
          <h2>強み</h2>

          <ul>
            <li>バックエンド開発を中心としたWebシステム開発経験</li>
            <li>詳細設計からテストまで一連の開発工程を経験</li>
            <li>設計書・コードレビューの経験</li>
            <li>PHP、JavaScript、SQLを使用した開発経験</li>
          </ul>
        </section>

        {/* お問い合わせ */}
        <section id="contact">
          <h2>お問い合わせ</h2>

          <p>
            ご覧いただきありがとうございます。
          </p>

          <p>
            お気軽にお問い合わせください。
          </p>
        </section>
      </main>

      {/* フッター */}
      <footer>
        <p>© 2026 Yueping Zhao</p>
      </footer>
    </div>
  )
}

export default App