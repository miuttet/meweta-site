# tools

このサイトはビルドなしの静的サイトですが、2つだけ手で走らせるスクリプトがあります。
どちらも Node と ffmpeg 以外に依存はありません（`npm install` 不要）。

## build-gigs.js — 公演リストの静的HTML化

```
node tools/build-gigs.js
```

`js/gigs-data.js` を読んで、`gigs.html` と `index.html` の
`<!-- build:NAME -->` 〜 `<!-- /build:NAME -->` の中身を書き換えます。

**gigs-data.js を編集したら必ず実行してください。** 忘れるとサイトに反映されません。
（`/add-gig` と `/add-caress` の手順にも入れてあります）

降順になっていないとエラーで止まるので、並び順のチェックも兼ねています。

### 日付のずれについて

書き出されるのは「ビルドした日」での upcoming / past の振り分けですが、
各ページのインラインJSが読み込み時に今日の日付で振り分け直します。
なので数週間ビルドしなくても表示はずれません。

## convert-flyers.js — フライヤーの軽量化

```
node tools/convert-flyers.js
```

`images/` 直下の png / jpg / jpeg を長辺1200pxのWebPに変換し、
元画像を `images/original/` へ退避します。変換前後のサイズを表示します。

新しいフライヤーを `images/` に置いたら実行し、HTMLの `<img>` を
`.webp` + `loading="lazy"` + `width` / `height` 付きに書き換えてください。
