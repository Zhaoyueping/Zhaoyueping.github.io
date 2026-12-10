# 趙 月平｜Webエンジニア ポートフォリオ

[公開サイト](https://zhaoyueping.github.io/)

介護・福祉向け業務システムでのSQL改善事例と、架空データで試せるCSV集計デモを掲載しています。

## 開発

```sh
npm ci
npm run dev
npm run lint
npm run build
```

CSV集計ロジックは `src/csv.js`、入力フォームと結果表示は `src/CsvLab.jsx` にあります。集計とCSV出力はブラウザ内で動作します。

## 公開

`main` がソースコード、`gh-pages` がGitHub Pagesの公開用ブランチです。書き込み権限のある環境で `npm run deploy` を実行すると、ビルド済みの `dist` が `gh-pages` に反映されます。
