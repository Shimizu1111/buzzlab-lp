# バズLab LP（SNS運用初心者講座 ランディングページ）

参考サイト（[リモラボ](https://lp.remolabo.jp/)）の構成・親しみやすさを踏まえた、SNS運用初心者向け講座の1枚もの縦長LPです。HTML+CSS+JavaScriptのみで動くため、ビルド不要・完全無料で公開できます。

> ⚠️ サービス名「バズLab」や数値・料金・受講生の声などはすべて**サンプル（仮）**です。実際の内容に差し替えてください。

## ファイル構成

```
LP/
├─ index.html      … ページ本体（テキスト・セクションの中身はここを編集）
├─ css/style.css   … デザイン（色・フォント・レイアウト）
├─ js/main.js      … メニュー開閉・スクロール演出・数字カウントアップ
└─ README.md
```

## ローカルで確認する

`index.html` をブラウザで直接開いてもほぼ確認できますが、確実に見るならローカルサーバー経由が安全です。

```bash
python3 -m http.server 8000
```

起動後 `http://localhost:8000/` を開いてください。

## よく編集する箇所（index.html）

| 変更したいもの | 場所の目印 |
| --- | --- |
| サービス名・ロゴ | `logo__text` の「バズ Lab」 |
| キャッチコピー | `hero__title` |
| 受講者数などの実績 | `hero__trust` |
| 悩み・できること・特徴 | `#worries` `#future` `#features` |
| 料金 | `#price` の各 `plan` |
| 受講生の声 | `#voice` の各 `vcard` |
| FAQ | `#faq` の各 `details` |
| LINE / 申し込みボタンのリンク先 | `href="#"`（CTA部）を実際のURLに差し替え |

### 色を変える（css/style.css の先頭 `:root`）

```css
--coral: #FF5C7A;   /* メインカラー */
--peach: #FFB27A;   /* グラデ相方 */
--mint:  #16C79A;   /* アクセント（チェック等）*/
--line:  #06C755;   /* LINEボタン */
```

## 無料で公開する（おすすめ順）

いずれも静的サイトを無料でホスティングできます。`LP` フォルダをそのまま公開してください。

1. **Cloudflare Pages** … GitHub連携 or 直接アップロードで即公開。独自ドイン無料。
2. **Netlify** … フォルダをドラッグ&ドロップするだけで公開可能。
3. **GitHub Pages** … リポジトリにpush → Settings > Pages で公開。
4. **Vercel** … `vercel` コマンド or GitHub連携で公開。

最も手軽なのは Netlify のドラッグ&ドロップ、継続運用するなら GitHub連携（Cloudflare Pages / Vercel）がおすすめです。

## 補足

- レスポンシブ対応済み（PC / タブレット / スマホ）
- スマホでは画面下に追従するLINE相談ボタンを表示
- `prefers-reduced-motion` 対応（アニメーション軽減設定を尊重）
- 画像は未使用（絵文字＋SVGで構成）のため差し替え・軽量化が容易
