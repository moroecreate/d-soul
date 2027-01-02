# 個人のプロへ: いつもの開発に入れる

「なぜ、この大きさなのか」と聞かれた時に、好みではなく、人の目と手から答えられます。D-Soulの決まりは、人間工学と認知科学の研究、規格をもとにしていて、根拠の強さと[元の資料](ergonomics.md)が分かります。根拠の無い値には「仮の値」の印があります。

## 1. 入れる

いつもの開発用AIに、これを貼ります。

```text
https://github.com/moroecreate/d-soul
このリポジトリのAGENTS.mdを読んで、d-soulフォルダをこの製品に入れて。
```

AIは、置く場所を1行で伝えてから、`d-soul` フォルダだけを写します。依存するパッケージはありません。

## 手で置く場合

`d-soul` は、Agent Skillsの形です。この形を読む道具なら、フォルダを置くだけで入ります。

| 使う道具 | その製品だけで使う | 自分のパソコンの全部で使う |
|---|---|---|
| Claude Code | `.claude/skills/d-soul/` | `~/.claude/skills/d-soul/` |
| Codex | `.agents/skills/d-soul/` | `~/.agents/skills/d-soul/` |
| Muse Code | `.agents/skills/d-soul/` | `~/.agents/skills/d-soul/` |
| Grok Build | `.grok/skills/d-soul/` | `~/.grok/skills/d-soul/` か `~/.agents/skills/d-soul/` |
| GitHub Copilot(VS Code) | `.github/skills/d-soul/` | 公式の説明を見てください |
| ほか、または手で組む | どこでもよい。例 `docs/d-soul/` | |

Grok Buildは、Claude Code用に置いたスキルも読みます。同じ製品でCodexとMuse Codeの両方を使う時も、`.agents/skills/` に1つ置けば足ります。

### アプリで使う時

| アプリ | 入れ方 |
|---|---|
| Claude | `d-soul` フォルダだけをzipにし、スキルとして追加する。先に、設定でコードの実行をオンにする。GitHubから保存した一式のzipは、形が違うので入りません |
| Grok | ファイルを足して、自分のスキルを作れる。受け付けるファイルの形は、公式の説明に書かれていない。入らない時は、下の1枚を使う |
| Museなど、自分のスキルを足せる説明が見つからない物 | [`chat/d-soul-chat.md`](../chat/d-soul-chat.md) を、会話に添付する |

置き場所と入れ方は、各社の公式の説明を2027年1月1日に見て書きました。実際にそれぞれの道具へ入れて動かす試しは、していません。

Skillsに対応しない道具では、`AGENTS.md` などの決まりのファイルに1行足します。

```text
画面を作る、直す時は、先に docs/d-soul/SKILL.md を読み、その手順と部品に従う。
```

## 2. 頼む

```text
D-Soulで、問い合わせの返事を確かめる画面を作って。
AIが書いた下書きが18件あり、1件ずつ、送るか送らないかを決める。
使うのは毎日使う担当者。パソコンと、片手のスマホ。送った後は取り消せない。
```

AIは、仕様、画面、手がかりの仕分け表、検査の結果、外した決まり、決めた事を返します。この頼み方で作った実物が [`examples/reply-queue/`](../examples/reply-queue/) にあります。

手で組む時は、`uiPlan()` で仕様を出し、同じ番号の `starters/F10.html` を写して、文と数を入れ替えます。

## 3. 測る

画面に `audit.js` を読み込み、開発者用のコンソールで呼びます。

```html
<script src="d-soul/audit.js"></script> <!-- 公開する時は外す -->
```

```js
const r = uiAudit();      // 表で出る
r.ng.length               // 必ず守る線を割った数。0にする
r.warn                    // 狙いから外れた所。直すか、理由を書く
r.unknown                 // 機械では分からない所。人が見る
```

幅320、390、768、1280、暗い地と明るい地で測ります。押した後の画面も、1手ごとに測ります。

## 自分の表現を残す

D-Soulが決めるのは、骨格、押せる物の見分け方、読める字の線です。その上の表情は、あなたの物です。

- **色、丸み、字体:** `kit.css` は直さず、後から同じ名前の値を上書きします。例は [`examples/team-brand/brand.css`](../examples/team-brand/brand.css)。替えたら、対比を測り直します。
- **動き:** 時間と緩急の値は、公開された値から取った5つと4つです。[`reference/patterns.md`](../d-soul/reference/patterns.md) に、光の波と、つながる動きの作り方があります。AIの生成を待つ箱には、[`glow.js`](../d-soul/glow.js) の光を付けられます。[見本を触る](https://moroecreate.github.io/d-soul/glow.html)
- **写真の上のボタン:** [`lens.js`](../d-soul/lens.js) の曲がるガラスを付けられます。使うのは、写真を見る、選ぶ画面の、短い言葉のボタンだけ。付ける条件は `SKILL.md` の「曲がるガラス」にあります。[見本を触る](https://moroecreate.github.io/d-soul/lens.html)
- **一覧から開く動き:** [`move.js`](../d-soul/move.js) で、押した札が広がって開き、元の札へ戻ります。切り替え、並べ替え、読み進めるとまとまる棒も付けられます。付ける所は `SKILL.md` の「つながる動き」にあります。[見本を触る](https://moroecreate.github.io/d-soul/move.html)
- **外したい決まり:** 「原則」は、理由を1行書けば外せます。「必ず」の19件だけは外しません。

客先に見せる時は、`reference/sources.md` が役に立ちます。「なぜこの大きさなのか」に、根拠の強さと出典で答えられます。研究が無い物は、無いと書いてあります。

## ほかの部品集と一緒に使う

`kit.css` は、`body` や `h1` などの基本の見た目も決めます。今あるサイトに読み込むと、ほかの画面まで変わります。新しい画面から使うか、部品はそのままに、`uiPlan()` と決まりと検査だけを使ってください。検査は、ほかの部品集で作った画面も測れます。ただし、部品の名前が違うと「測れず」が増えます。
