# 人工甘味料不使用・無添加プロテインおすすめランキング TOP10

「楽天売れ筋プロテインランキングTOP10」「タンパク質1gあたりのコスパ最強プロテインランキング」と
同じ構成（Create React App / src配下の構成、ハッシュルーティング、ビルド方法）で作った新しいサイトです。

## ファイル構成

```
protein-additive-free-rank/
├─ public/
│   ├─ favicon.ico    … 「P」マークのfavicon（ico形式）
│   ├─ favicon.png     … 「P」マークのfavicon（png形式・予備）
│   ├─ sitemap.xml     … SEO用（URLは仮のもの。実際の公開URLに書き換えてください）
│   └─ robots.txt      … SEO用（全クロール許可＋Sitemap記述）
└─ src/
    ├─ data/
    │   └─ products.js    … 商品データ（無添加ポイント・特徴・香りなど）
    ├─ components/
    │   ├─ Header.js
    │   └─ Footer.js
    ├─ pages/
    │   ├─ HomePage.js    … ランキング一覧（無添加バッジ表示）
    │   └─ ProductPage.js  … 商品詳細（無添加ポイントの内訳も表示）
    ├─ App.js
    └─ App.css              … ナチュラルグリーン／アースカラーの配色
```

## 反映手順（既存のCRAプロジェクトに組み込む場合）

1. このzipを解凍
2. `src/data`・`src/components`・`src/pages`・`src/App.js`・`src/App.css` を、プロジェクトの `src/` フォルダにコピー（同名ファイルは上書き）
3. `public/favicon.ico`・`public/sitemap.xml`・`public/robots.txt` を、プロジェクトの `public/` フォルダにコピー
   - `sitemap.xml` と `robots.txt` の中の `https://protein-additive-free-rank.vercel.app/` は仮のURLです。実際に公開するURLが決まったら書き換えてください。
4. `public/index.html` の `<head>` 内に、以下のfavicon読み込みタグを追加してください（既にfaviconタグがある場合は差し替え）

```html
<link rel="icon" href="%PUBLIC_URL%/favicon.ico" />
```

5. `src/index.js` は変更不要（そのまま）
6. `npm start` で確認

## 無添加ポイントについて

各商品データ（`src/data/products.js`）には `freeFrom` という配列があり、その商品が
「人工甘味料不使用」「香料無添加」など何を無添加にしているかを保持しています。
ランキング一覧・詳細ページのバッジ表示は、この配列をもとに自動生成されます。

商品を編集する際は、`freeFrom` の配列を実際の商品ページの表記に合わせて
書き換えてください。

## 順位（rank）について

このサイトは「タンパク質1gあたりのコスパ」のような数式ランキングではなく、

- 人工甘味料・添加物の少なさ
- 楽天市場での人気度・口コミ
- 続けやすさ・使いやすさ

を踏まえた当サイト独自の総合評価としてランキングしています。順位を変えたい場合は、
各商品データの `rank` の数字を書き換えてください。

## 注意事項

- 掲載している価格・無添加ポイントは、各商品の楽天市場ページ・メーカー公式情報をもとにした参考値です。リニューアルや仕様変更により内容が変わる場合があるため、正確な最新情報は `rakutenUrl` 先の商品ページでご確認ください。
- `sitemap.xml` / `robots.txt` 内のドメインは仮のものです。実際に公開する際は、本番のURLに置き換えてください。
