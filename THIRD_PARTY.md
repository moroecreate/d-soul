# 条件の分け方と、ほかの人の物

## どれが、どの条件か

| 分け方 | 場所 | 条件 |
|---|---|---|
| コード | `.js`、`.css`、`.py`、`.html` の組み方、ひな形、例 | [MIT](LICENSE) |
| 文章 | `.md` の文、`values.json` と `src/data/` の決まりと説明、触れる指針の中の文、画像、紹介ムービーの映像と音 | [CC BY 4.0](LICENSE-docs.md) |
| 字体 | `src/fonts/` と、`docs/index.html` に埋め込んだ字体 | SIL Open Font License 1.1 |

権利者は、もろえです(字体を除く)。`.md` の中のコードは、コードとして扱います。1つのファイルに両方が入る物は、中身ごとに当てはめてください。

## 字体

**Murecho** Copyright 2021 The Murecho Project Authors (https://github.com/positype/Murecho-Project)

SIL Open Font License 1.1で使っています。条件の全文は [`src/fonts/OFL.txt`](src/fonts/OFL.txt)。使う字だけを抜いた版を `docs/index.html` に入れました。字体だけを売ることはできません。部品の `kit.css` は字体を含まず、端末の字体を使います。

紹介ムービーの字は、MurechoとJetBrains Monoです。どちらもSIL Open Font License 1.1。映像の中に絵として写っているだけで、字体のファイルは入っていません。

## 参考にした公開の指針と規格

文章と画像は写さず、値と考え方だけを、出典を付けて使いました。一覧は [`d-soul/reference/sources.md`](d-soul/reference/sources.md)。

- W3C: Web Content Accessibility Guidelines (WCAG) 2.2
- デジタル庁デザインシステム、厚生労働省のガイドライン
- Apple Human Interface Guidelines、Android ユーザー補助ヘルプ、Material Design 3、Microsoft Windowsアプリの指針

動きの時間と緩急のうち、83、167、200、350、500msと4つの曲線は、MicrosoftとGoogleが公開している値です。

Apple、Google、Android、Material Design、Microsoft、Windows、そのほかの会社と製品の名前は、それぞれの持ち主の商標です。D-Soulは独立した作品で、これらの会社との提携、後援、公認の関係はありません。

## 研究

論文の数字を、日本語で言い直して使いました。文章、図、表は載せていません。題は日本語に訳した物です。1件ずつ、どこまで読んで確かめたかを書きました。

## 絵と印

画面の中の印、光の波、見本の絵、生成中の光、曲がるガラス、つながる動きは、コードで書いた自作です。縁に光が沿う見せ方は、libraries.devの部品を見て考え始めましたが、コードは写していません。曲がるガラスは、縁で光を曲げる考え方を kube.io の記事「Liquid Glass in the Browser」、液体のような動きを liquidglass.dev(MIT)から学びました。どちらもコードは写していません。Appleの素材と文も使っていません。ほかのアイコン集から写した物はありません。写真と、ほかの製品の画面は入れていません。紹介ムービーの映像、音楽、効果音も自作です。映像の中の画面は、ムービーのために描いた絵で、実在の製品ではありません。

## 作り方について

文章とコードの大部分は、AIと一緒に作りました。国によっては、AIが作った部分に著作権が認められないことがあります。その部分には、上の条件による制限もかかりません。
