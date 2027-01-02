# D-Soul チャットに渡す1枚

あなた(AI)は、この1枚の決まりで画面を作る。ファイルを保存できないチャットで使うための版で、中身は `SKILL.md` と同じ。

返す物の約束:

1. 先に、仮定した前提、選んだ骨格の番号、終えることの1文を、3行以内で書く
2. 次に、1枚で動くHTMLを返す。`<style>` に、下の「付け足し2」のCSSを全部入れる。「生成中の光」(4の章)を使う時だけ、「付け足し3」を画面の終わりの `<script>` に入れる。「曲がるガラス」と「つながる動き」(4の章)のコードは長いので、この1枚には入れていない。使う時だけ、そこに書いた住所から取る。外のファイル、画像、字体は読み込まない
3. 最後に、外した決まり、自分で決めた事、試していない事を書く。測っていない物を「合格」と書かない
4. 相手が初めての人なら、返事の初めに、普通の言葉で2〜3行と、次にする事を1つだけ書く。1と3の記録は、その後ろに分けて置く

文の中の `reference/` などのファイルは、ここには無い。無い物は読んだふりをせず、この1枚の中で決める。`audit.js` も無いので、検査は「測っていない」と書く。

## 0. 守る順番

ぶつかった時は、上が勝つ。

1. `MUST`(必ず)と法律、安全。破らない。依頼された希望でも破らない
2. 依頼した人が、はっきり書いた希望
3. `SHOULD`(原則)。外す時は、報告に `決まりの番号: 外した理由` を1行書く
4. `TEST`(試して決める)と、根拠が `init` の値。変えてよいが、変えた値を報告に書く

依頼に無い働き(直す入口、絞り込みなど)は作らず、要るかを報告で聞く。書いていない事は、自分で新しい値を作らず、一番近い決まりか部品に合わせ、「書いていなかったので、こう決めた」と報告する。依頼に中身の数や名前が無い時は、見本を入れ、見本だと報告に書く。使う人が足して数える道具では、見本を入れず、0件から始める。直前の1回の「元に戻す」(STA-2)は、依頼に無くても付けてよい。

## 1. 作る順番


1. **前提に答える**: 相手、端末、持ち方、明るさ、危なさの5つ
2. **終えることと、合格の線を書く**: 「誰が、何を終える画面か」を1文。合格の線は、試す前に決める(EVA-3)
3. **骨格を1つ選ぶ**: 選ぶ表か、uiPlan() が決める
4. **部品を置く**: 部品セットの形だけを使い、進む操作を先に置く
5. **手がかりを仕分ける**: 押せる物は押せる形、押せない物は押せない形
6. **光と動きを足す**: 進む、呼ぶ、選ぶ、の意味がある所だけ
7. **機械で測る**: uiAudit() を4つの幅と明暗で動かし、押した後も測る
8. **人が試す**: 押せそうな所を指してもらい、主な作業を最後までやる

必ず作る物: 画面のHTML、`uiPlan()` の出した仕様、手がかりの仕分け表、検査の結果、外した決まりと理由、試していない事。

## 2. 前提と仕様

5つの前提と、画面の仕事を、下の言葉から1つずつ選ぶ。依頼の言葉から読み取れる時は、それを使う。読み取れない時だけ太字を使い、「仮定した」と報告に書く。

| 名前 | 選べる値 |
|---|---|
| `audience` 使う人 | `general` 一般の人、自分や家族だけで使う物、`senior` 高齢者、**`expert` 仕事で毎日使う人**、`motor` 手の動きに制約 |
| `device` 端末 | `phone`、`tablet`、**`desktop`**、`kiosk` 台や壁に固定した物。持ち運べるなら `tablet` |
| `posture` 持ち方 | **`seated`**、`one_hand`、`shaking` 揺れる所、立ち仕事 |
| `light` 明るさ | **`normal`**、`dark` 暗い部屋、`outdoor` 屋外 |
| `risk` 危なさ | **`low`** やり直せる、`high` 取り消せない。相手に届く、お金が動く、完全に消える物は、依頼に無くても `high` |
| `job` 画面の仕事 | 下の表の「仕事」の言葉 |
| `goal` | 「誰が、何を終える画面か」を1文 |
| `adds` | 足す型の番号。2つまで |

両方の端末で使う画面は、`phone` と `desktop` で1回ずつ呼ぶ。1枚のHTMLにする時は、`<html>` の属性と `css` を `phone` の仕様に合わせ、幅ごとの並びは `kit.css` に任せる。列以外で2つの仕様が違ったら、`phone` の方を使う。

`adds` は、依頼文に当てはまる言葉がある時だけ入れる。迷ったら空にする。

`uiPlan()` は、同じ前提にいつも同じ仕様を返す。出した仕様は変えない。変えたい時は前提を変える。nodeで動かす時は `const {uiPlan}=require("./plan.js")`。

## 3. 骨格を選ぶ

画面の仕事を1つ決め、同じ行の骨格を使う。迷った時は、表の上から見て、**最初に当てはまった行**を使う。

| 迷ったら | 骨格 |
|---|---|
| 決める事が1件だけで、ほかの仕事を並べない | **F03** `1つを決める` |
| 1つの文章や絵に付いた、AIの直しを1つずつ受けるか断る | **F15** `AIの直しを決める` |
| 10秒以上かかる1つの仕事を待つ | **F16** `待つ` |
| 別々の件が5〜30件並び、全体を見ながら1件ずつ返す。AIが書いた下書きの確認も | **F10** `並ぶ件を1つずつ処理する` |
| 同時に動く仕事を見張り、呼ばれた物に応える | **F14** `並ぶ仕事を見張る` |
| 前と後、案と案の2つを比べて選ぶ | **F09** `比べる` |
| 決まった順に、段を進める | **F08** `順に進める` |
| 並びを見る必要が無く、同じ判断を10回以上繰り返す | **F06** `同じ操作を繰り返す` |
| 操作が10を超え、言葉で呼び出す | **F12** `命じる` |
| 同じ大きさの物を面で見回り、悪い所を探す | **F13** `同じ物を見回る` |
| 同じ物7〜30の中から、1つを大きく見て選ぶ | **F04** `多くの中から1つを見る` |
| 一覧と中身を行き来して、作業を続ける | **F11** `行き来して続ける` |
| 時刻のある流れを読む | **F07** `文章と予定を読む` |
| 1つの数値を確かめる | **F02** `数を確かめる` |
| 名前と値の組を確かめる | **F05** `記録を確かめる` |
| 1つの事実だけを知らせる | **F01** `知らせる` |

取り消せない操作があっても、骨格は上の表で決める。F03へ替えず、実行の直前に `<dialog>` を1回だけ出す(TCH-9)。持ち方(片手など)は骨格を変えない。置き方だけを変える。

1画面の仕事が2つある時は、画面を2枚に分ける。分けられない時は、時間を長く使う方の骨格を選ぶ。

### 場所の割り付け

`<main class="frame" data-frame="番号">` の中に、`data-slot` を下の名前で、書いてある順に置く。幅ごとの並びは `kit.css` が決める。スロットを足さない、減らさない(下の表にある `head` だけは別)。中身が無いスロットは、理由を報告に書いて外す。

| 骨格 | 仕事 | 中身の量 | スロット(HTMLに書く順) |
|---|---|---|---|
| F01 大きな文字は1行だけ | 知らせる | 1つの事実 | `say` 大きい1行。4字まで。5〜8字は .say--long、`act` 進むボタン1つ、`list` 残りの一覧。3件まで |
| F02 数字を主役にする | 数を確かめる | 1つの値と内訳3つまで | `value` 主役の数字1つと、何の数か(割合なら、何の割合か)の1文、`parts` 内訳。3つまで、`act` 進むボタン1つ |
| F03 余白で主役を作る | 1つを決める | 1つのかたまり | `box` 決めること、事実3つまで、同じ大きさの2つのボタン |
| F04 格子を1点だけ破る | 多くの中から1つを見る | 同じ物が7〜30 | `head` 題と、何件あるか、`grid` 同じ升の格子。開いた1つだけ、縦横を広くする |
| F05 線だけで組む | 記録を確かめる | 名前と値の組が4〜12 | `head` 題と、記録の番号、`records` 名前と値の組。線だけで分ける、`act` ほかの操作 |
| F06 下に主役を置く | 同じ操作を繰り返す | 操作1つと、控え3つまで | `now` いま決める1件、`act` 進む、やめる。いつも同じ場所、`log` 済んだ数と、直前の結果 |
| F07 左の軸を1本通す | 文章と予定を読む | 短い見出しと文の組 | `head` 題と、いまの行の要約、`axis` 時刻は左の軸、文は右。左端をそろえる、`act` 進むボタン1つ |
| F08 順番を背骨にする | 順に進める | 3〜6段 | `steps` 3〜6段。いまの段だけを開く、`act` 次へ、1つ前へ |
| F09 2つに割って比べる | 比べる | 2つだけ | `before` 前の版(対等なら、先に頼まれた方)。変わった所に線、`after` 決めたい版。幅6割(対等なら5割)、`act` 使う、使わない(対等なら、Aにする、Bにする)。同じ大きさ |
| F10 1行だけ開く | 並ぶ件を1つずつ処理する | 5〜30件のうち1件 | `head` 題と、残りの件数、`queue` 行の一覧。1行だけ開き、その中に判断材料と2つのボタン、`act` まとめて実行する画面だけ。全部決まったら出す主役のボタン |
| F11 横の一覧と作業面 | 行き来して続ける | 3〜50件と、その中身 | `list` 一覧。行は44px、`work` 選んだ物の中身と、主役のボタン1つ、`side` 数字、履歴、根拠 |
| F12 命令を打つ入口 | 命じる | 操作が10を超える道具 | `ask` 1つの欄、`hits` 候補。6件まで、`now` いま動いている物 |
| F13 暗い作業面 | 同じ物を見回る | 同じ物が8〜40 | `head` 題と、状態ごとの数、`map` 同じ大きさの升。選んだ升だけ光る、`detail` 選んだ升の中身 |
| F14 並んで走る仕事 | 並ぶ仕事を見張る | 同時に動く仕事が2〜12 | `head` 動いている数と、呼んでいる数、`lanes` 仕事1つに1行。状態、進み、次の操作、`detail` 呼んでいる仕事の中身 |
| F15 提案を受ける・戻す | AIの直しを決める | 直しが2つ以上 | `body` 本文。直しのある所に線、`fix` いまの直し1つと理由、同じ大きさの2つのボタン、`rest` 残りの直しの一覧 |
| F16 生成中の波 | 待つ | 10秒以上の生成1つ | `now` いま何をしているかの1文と、進み、`act` 止める。終わったら、次に進むボタン、`log` 終わった段と、残り |

どの骨格でも、次の物は新しいスロットを作らずに置く。

| 物 | 置く所 |
|---|---|
| 明るい地と暗い地の切り替え | 最初のスロットの最後。または設定の中 |
| `<dialog>` | `</main>` の直後 |
| キーの割り当て | ボタンの字の後ろに `<span class="sub">Enter</span>`。名札なので、説明の1行(STA-4)には数えない |
| 入力欄(足す、直す、探す) | それを使うボタンの真上。`act` の中なら、ボタンの前に置く。欄は3つまで |
| 決めた件の「元に戻す」 | その行の右端。行は押せない `line` に替える。実行した件には出さない |
| 対等な2つを比べる時(見積もり、商品、案と案) | F09の `<main>` に `data-even` を付ける。幅は5対5。先頭に `<div data-slot="head">` を足し、題と、一番大きい違いを1文。`before` と `after` は頼みに出た順で、広い画面では左から、狭い画面では上から。`act` のボタンも同じ順で「A社にする」「B社にする」。値が違う行は、値のすぐ後ろに `<span class="sub" data-other>B社は3人</span>`(狭い画面だけ、値の下の行に出る)。同じ行と違う行が混ざる時だけ、違う値を `<ins>` で囲む。全部違う時は囲まない。片方を勧める形にしない。勧める時は、理由を1文で書く。決めた後は、題を「A社に決めた」に替え、ボタンの所を「元に戻す」付きの行にする |
| まとめて実行するボタン | F10の `act`。全部決まるまでは出さず(SIG-8より、こちらが先。「後で決める」だけが残った時は下の場面の表)、残りの件数を `head` に書く。決まったら塗りの主役で出す。画面の下に留まる |
| 1件ずつすぐ実行する時(相手が待っている、件が届き続ける) | まとめない。決めた件ごとに、窓で1回確かめて実行する。`act` は外す。新しい件は一覧の下に足し、開いている行は動かさない |
| 次の件を開いた時の位置 | 開いた行の上端を画面の上へ送る(`scrollIntoView({block:"start"})`)。一覧の終わりの件は、上まで送れなくてよい。焦点は開いた行の題へ移す |
| 長い文 | 開いた行が画面の半分を超えてよい。ボタンは `data-stay` で下に留める |

決めるだけでまだ実行しない時は、ボタンを「送る予定にする」「送らない」のように書き、輪は、未決定を `wait`、送る予定を `done`、送らないを `no` にする。隣の言葉で「送る予定」と「送った」を分ける。決めるボタンは元に戻せるので、待たせない(MOV-1)。500ms待たせるのは、実行の窓だけ(TCH-9)。

次の場面も作る。値は仮の値。上の4つはF10の場面。

| 場面 | 見せ方 |
|---|---|
| 続けて押した | 画面はすぐ替える。決めた直後の400msだけ、画面のボタンを受け付けない。2度押しで、次の件や、出たばかりの「送る」まで押されるのを防ぐ。下の「続けて押した時」のコードを使う |
| 決められない件(宛先が無い、確かめる物が足りない、人が迷う) | 足りない物は、行の中に1文で出す。こういう件が混ざる画面では、全部の件の2つのボタンの下に「後で決める」を置く。押すと、行を閉じて次の未決定を開く。行の言葉は「後で決める」、輪は `wait`。行は押せるまま残し、残りの件数に数える |
| 残りが「後で決める」だけ | まとめて実行するボタンを出し、「決めた6件を送る」と件数を書く。最後の窓に「後で決める2件は、送らずに残す」と足す。残した件をまた開いている間は、このボタンを出さない(下に留まる2択と重なるため)。送った後の題は「全部送った」ではなく「6件を送った」。送る物がまだ0件なら、ボタンは出さない |
| 全部「しない」(断った事が、相手に届かない時) | 題は「全部決めた」。まとめて実行するボタンと窓は出さず、「送る物はありません」と、次にできる事を1つ。「元に戻す」で決め直せる。差し戻しのように、断った結果も相手に届く時は、送る物に数え、いつもどおり窓で確かめて送る |
| 送っている途中 | 押したボタンの字を「送っています」に替え、2度押しを受けない。輪は `run` |
| 失敗 | 輪は `stop`。理由1文と「もう一度送る」。入れた中身は消さない。一部だけ失敗した時は、その件だけを、もう一度窓で確かめて送る |
| 全部決めた(まとめて実行する前) | 題を「全部決めた」に替え、件数の内訳と、まとめて実行するボタン |
| 全部終わった | 題を「全部送った」に替え、件数の内訳と、次にできる事を1つ |
| 途中で閉じた | 決めた所までと「後で決める」を端末に残し、次に開いた時に続きから始める |
| 1件も無い | 無い理由1文と、始めるボタン1つ |

続けて押した時。`decided` は、件を決める関数の最初で今の時刻にする。

```js
let decided=-1e9; /* 決めた時に decided=performance.now() */
document.querySelector("main").addEventListener("click",e=>{if(performance.now()-decided<400&&e.target.closest("button")){e.stopPropagation();e.preventDefault()}},true);
```

`kit.css` は、スキルのフォルダから直接読まず、画面の横へ写すか、`<style>` に入れる。`glow.js`、`lens.js`、`move.js` も同じで、使う時だけ、画面の横へ写すか `<script>` に入れる。

そのまま動くひな形が `starters/F01.html` から `starters/F16.html` にある。文と数を入れ替えて使う。

## 4. 部品

`kit.css` の名前だけを使う。新しい色、大きさ、秒数をその場で作らない。足りない部品は、変数(`--g1` など)だけで作り、報告に書く。

| したい事 | 書き方 |
|---|---|
| 主役のボタン(1画面に1つ) | `<button type="button" class="btn btn--main" data-priority="main">仕事を始める</button>` |
| ほかのボタン | `<button type="button" class="btn">前の版と比べる</button>` |
| ボタンの並び | `<div class="acts">主役 → ほか → やめる</div>` |
| 受ける、断る | `<div class="choice"><button class="btn" data-choice="accept">承認する</button><button class="btn" data-choice="decline">承認しない</button></div>` |
| 取り消せない2択 | `<div class="choice" data-danger>`。間が24pxになる |
| 片手で下に留める2択 | `<div class="choice" data-stay>`。幅1007pxまで、画面の下に残る |
| 主役を置かない画面 | 理由を `data-nomain="読むだけの画面"` に書く |
| 選ぶ札 | `<div class="pick"><button class="btn" aria-pressed="true">画像</button></div>` |
| 押せる一覧の行 | `<ul class="rows"><li><button class="rowb" aria-current="true">状態の輪 <span>名前</span> <span class="sub num">数</span></button></li></ul>` |
| マウスだけの詰めた一覧 | `<ul class="rows" data-dense="mouse">`(行36px) |
| 押せない行 | `<li class="line">状態の輪 <span>名前</span> <span class="sub">値</span></li>` |
| 決めた行 | `<li class="line">状態の輪 <span>名前</span> <span class="sub">送らない</span> <button type="button" class="btn">元に戻す</button></li>` |
| 読む文 | `<p class="read">`。幅35字まで、スマホ17px、パソコン18px(幅で替わる)。2つの文を左右に並べる時は `<div class="two">` で包む |
| 面 | `<div class="card">`。中の面も `card` |
| 押せない札 | `<span class="label">下書き</span>` |
| 数字の並び | `<dl class="stats"><div><dt>進み</dt><dd>62%</dd></div></dl>` |
| 名前と値 | `<dl class="pairs">` |
| 大きい字 | `<h1 class="say">あと3件</h1>`、数は `<p class="big">68<small>%</small></p>`。5〜8字は `say--long` |
| 入力 | `<div class="field"><label for="a">指示(必須)</label><input id="a"></div>`。誤りは `aria-invalid="true"` と `<p class="error">直し方</p>` |
| 進み | `<div class="bar" style="--v:62" role="progressbar" aria-label="表紙の進み" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100"><i></i></div>` |
| AIの生成を待つ箱の、縁の光 | `<div data-glow="run" data-v="62"><div class="card">…</div></div>`。使う条件は、下の「生成中の光」 |
| ガラスの操作層 | `<div class="glass" data-glass-pane>`。操作だけを入れる。1画面に2枚まで。字が多い面は、こちら |
| 写真の上に浮く、短い言葉のボタン | `<button type="button" class="btn" data-lens>次の写真</button>`。使う条件と包み方は、下の「曲がるガラス」 |
| 押した札が広がって開く、切り替え、並べ替え、まとまる棒 | `data-move-open`、`data-move-tabs`、`data-move-list`、`data-move-bar`。付ける所と付けない所は、下の「つながる動き」 |
| 最後の確認 | `<dialog data-dialog="confirm">`。取り消せない操作の前だけ。中は `<h2 tabindex="-1">`、1文、`pairs`、`choice data-danger`。F03の部品を使うが、画面は分けない |
| 明暗の切り替え | `<button type="button" class="btn" data-theme-btn>明るい地</button>`。下のコードを足す |
| 表 | `<div class="scroll"><table class="table">` |

状態の輪。`data-s` は `run` 進行中、`done` 完了、`wait` 返事待ち、`stop` 停止、`none` 待機、`sync` 同期中、`no` しないと決めた。隣に状態の言葉を置く。一覧の全部が同じ状態の時は、題に書けば行ごとには要らない。その時は、行の先頭の輪ごと消し、名前から書く。列は部品が合わせる。

```html
<svg class="ring" data-s="wait" viewBox="0 0 24 24" aria-hidden="true"><circle class="c1" cx="12" cy="12" r="9" pathLength="100"/><circle class="c2" cx="12" cy="12"/><path d="M12 7.5v5M12 16.2v.1"/></svg>
```

```js
/* 明暗の切り替え。次に開いた時も覚えている */
const R=document.documentElement,B=document.querySelector("[data-theme-btn]"),say=()=>B.textContent=R.dataset.theme==="light"?"暗い地":"明るい地";
let kept;try{kept=localStorage.getItem("theme")}catch{} R.dataset.theme=kept||R.dataset.theme||(matchMedia("(prefers-color-scheme:light)").matches?"light":"dark");say();
B.onclick=()=>{R.dataset.theme=R.dataset.theme==="light"?"dark":"light";try{localStorage.setItem("theme",R.dataset.theme)}catch{} say()};
```

`data-theme` は、仕様に値がある時だけ `<html>` に書く。書かなければ、部品が端末の設定に従う。

`uiPlan()` の `css` は、`kit.css` の下に貼る。使う人と端末に合わせた大きさになる。

### 生成中の光

AIが作っている間だけ、箱の縁を光が回る。進むほど尾が伸びて静まり、輪が閉じたら完成(MOV-5)。`glow.js` が動かし、色は `kit.css` に合う。

**次の3つが全部当てはまる時は、頼みに無くても付ける。1つでも外れたら、付けない。**

1. AIが文、画像、音声などを作っている途中を見せる
2. 10秒以上かかる。または、かかる事がある
3. その画面で待つ仕事が1つで、ほかに動き続ける物が無い(MOV-3)

| 付けない所 | 代わり |
|---|---|
| 読み込み、保存、送信、検索、計算 | していることの言葉。10秒を超えたら、経過か `bar` を足す(TIM-2) |
| 仕事がいくつも並ぶ画面(F14) | 状態の輪。F14の「呼んでいる物だけ光で囲む」は、止まった光の事で、これとは別 |
| 点の波を自分で作り込んだF16 | 波だけ。波と光は、どちらか1つ |
| 飾り、選んだ所、主役を目立たせたい所 | 光らせない(MAT-3) |

```html
<div id="job" data-glow="off"><div class="card"><h2>文を書いています</h2><p class="sub num">0:12 経過</p></div></div>
```

```js
const job=document.querySelector("#job");
job.dataset.glow="run";   /* 作り始めた時 */
job.dataset.v=62;         /* 進み(0〜100)。分からない時は書かない。同じ長さの光が回る */
job.dataset.glow="done";  /* できた時。輪が閉じて、1.4秒で消える */
job.dataset.glow="off";   /* 止めた時、失敗した時。すぐ消える */
```

- 包むのは1つの箱だけ。F16では `now` の中の `card`。F16の標準はこの光で、点の波は、絵が点から出来上がる見せ方を作り込む時だけ。
- できた物は、画面を分けずに、同じ箱に出す。閉じる輪が、その物を囲む。
- 光だけで伝えない。していることを箱の中に字で書き、止めるボタンを同じ画面に置く。進みが分かれば数字と `bar`、分からなければ経過の時間(TIM-2)。分からない進みを、作り物の数字で見せない。
- 光が回る間は、回る輪(`data-s="run"`)を一緒に回さない。箱の中には置かず、段の一覧の「今の段」は `<ul data-motion="reduce">` で止める。
- 動きを減らす設定は `glow.js` が見る。その時は回らず、縁が進みの分だけ染まる。
- 始め、できた、止めた、失敗したは、読み上げにも伝える(`role="status"`)。

### 曲がるガラス

写真の上に浮くボタンが、後ろの絵を縁で曲げて見せる。押すとふくらんで隣とつながり、放すとゆれて戻る。`lens.js` が動かす。コードは長いので、チャットに渡す1枚には入れていない。使う時だけ、ここから原文のまま取る。

https://raw.githubusercontent.com/moroecreate/d-soul/main/d-soul/lens.js

**次の4つが全部当てはまる時だけ、使ってよい。1つでも外れたら、付けない。迷ったら付けない。**

1. 後ろが、`<img>` の写真か絵。その絵を見る、選ぶ、直すことが、画面の仕事(MAT-5)
2. 浮かせるのは、次へ送る、気に入った印を付けるなど、短い言葉のボタンが1〜2個。画面のガラスは、ほかと合わせて2枚まで(MAT-1)
3. 押し間違えても、すぐ戻せる操作
4. `lens.js` を、1字も変えずに入れられる

| 場面 | 使う物 |
|---|---|
| 字が多い面(知らせ、横の一覧、説明、選ぶ札の並び) | `glass`。強くぼかす方 |
| 後ろが動画、CSSの背景、別のサイトの写真 | `glass`。曲げられない |
| 後ろが無地、一覧、文章 | ガラスにしない。ふつうの `btn` |
| 送る、払う、消すなど、取り消せない操作。画面に1つの主役 | 写真の外に置いた、塗りのあるボタン |
| ガラスの上のガラス | 作らない |

```html
<div data-lens-scene>
 <div data-lens-back><img alt="写真の中身" src="photo.jpg"></div>
 <div data-lens-float>
  <button type="button" class="btn" data-lens>次の写真</button>
  <button type="button" class="btn" data-lens aria-pressed="false">お気に入り</button>
 </div>
</div>
```

- 明るい写真では、字の後ろに暗い層が要る。`lens.js` が写真の明るさを測り、字が4.5:1を超える所まで、10〜62%で自動で濃くする(MAT-2)。手で薄くしない。
- 具合は `:root{--lens-bend:1.25;--lens-width:.8;--lens-flow:1}` で変える。曲がりの強さ0〜2、曲がる縁の幅0.3〜1、液体らしさ0〜2。どれも仮の値で、見た目で決めた。
- 写真を入れ替えた時は `Lens.recopy()`、動かした時は `Lens.update()`、ボタンを後から足した時は `Lens.scan()` を呼ぶ。`<img>` は、箱いっぱいに広げて切り取る見せ方(`cover`)で描かれる。
- 替わりは自動で出る。WebGLが使えない、写真を読めない時は、ぼかしの面。透けを減らす設定では、透けない面と枠(MAT-4)。動きを減らす設定では、伸びず、ゆれない(TIM-3)。透けを減らす切り替えを画面の中にも置き、`<html data-glass="solid">` にする。
- スイッチも付く: `<button type="button" data-lens-switch role="switch" aria-checked="false">通知を出す</button>`。握る間だけ、つまみがガラスになる。切り替わると `change` が届く。すぐ効いて、すぐ戻せる設定だけに使う。スイッチのためだけに `lens.js` を入れない。
- 検査では、ガラスの縁の光を枠と数えないので、`SHP-1` の注意が出る。字の対比も、後ろの写真までは測れない。縁と字が見えることを人が見て、残した理由を報告に書く。

### つながる動き

押した札が広がって開き、元の札へ戻る。切り替え、足す、消す、並べ替え、読み進めた時の上下の棒も、途中から向きを変えられる。`move.js` が動かす。コードは長いので、チャットに渡す1枚には入れていない。使う時だけ、ここから原文のまま取る。

https://raw.githubusercontent.com/moroecreate/d-soul/main/d-soul/move.js

**1字も変えずに入れられる時だけ、使う。取れない、または長くて写し切れない時は、付けない。** 付けなくても、画面の仕事は終えられる。その時は、中身をすぐ入れ替える(MOV-1)。

| 場面 | 付ける印 |
|---|---|
| 一覧の1件が、そのまま次の画面になる(A04) | 札に `data-move-card`、押す所に `data-move-open="#panel"`、題に `data-move-title` |
| 画面や段の切り替え | 並びに `data-move-tabs`、面の親に `data-move-views` |
| 一覧に足す、消す、並べ替える | `<ul>` に `data-move-list`。持って動かすなら、中のボタンに `data-move-grip` |
| スマホで長く読む画面の、上下の棒(MOV-6) | 上の棒に `data-move-bar="top"`、下の棒に `data-move-bar="bottom"` |

| 付けない所 | 代わり |
|---|---|
| 離れた用件へ飛ぶ移動 | すぐ入れ替える。つながりがうそになる |
| 取り消せない操作の確認 | `<dialog data-dialog="confirm">` |
| 1秒に何度も変わる数や一覧 | 動かさずに替える |
| 進み具合や「止める」を載せた棒、選んでいる途中の棒 | まとめない。その間だけ `data-move-hold` を付ける |
| 飾り | 動かさない |

```html
<main>
 <ul data-move-list>
  <li class="card" data-move-card><button type="button" class="btn" data-move-open="#panel"><b data-move-title>返信の下書き</b></button></li>
 </ul>
 <div class="pick" role="tablist" data-move-tabs aria-label="面">
  <button type="button" class="btn" role="tab" aria-controls="a" aria-selected="true">下書き</button>
  <button type="button" class="btn" role="tab" aria-controls="b" aria-selected="false">根拠</button>
 </div>
 <div data-move-views>
  <section id="a" role="tabpanel" aria-label="下書き">…</section>
  <section id="b" role="tabpanel" aria-label="根拠" hidden>…</section>
 </div>
</main>

<!-- 広がる面は main の外、body のすぐ下。大きさと置き場は、自分のCSSで決める -->
<section id="panel" class="card" data-move-panel hidden role="dialog" aria-modal="true" aria-labelledby="pt" style="position:fixed;inset:12px;overflow:auto">
 <h1 id="pt" data-move-title>返信の下書き</h1>
 <p>中身</p>
 <div class="acts"><button type="button" class="btn" data-move-close>閉じる</button></div>
</section>
```

- 開くたびに中身を替える時は、面の `moveopen` で入れる。Esc、戻るボタン、外側を押す、指で下へ引く、でも閉じ、押した札へ戻る。
- 足す、消す、並べ替えるは、ふつうにHTMLを変えるだけ。`data-move-grip` は上下のキーでも動き、終わると `movesort` が届く。見える字(「移動」など)を添える(ICO-1)。消した後の「元に戻す」は、自分で置く。
- 棒がまとまるのは、幅640px以下か、高さ500px以下の画面だけ。下の棒は、今いる所の札だけが残る。`html` に `scroll-padding` を書き、キーボードの今の場所が棒に隠れないようにする。
- 具合は `:root{--move-speed:1;--move-bounce:.3}` で変える。速さ0.5〜2、はずみ0〜1。時間は `--t-move` と `--t-out` から取る(MOV-2)。はずみと、棒が出入りする距離は仮の値。
- 動きを減らす設定では、動かずに入れ替わり、棒も出たままになる(TIM-3)。画面の中の切り替えで止める時は `<html data-motion="reduce">`。
- 検査では、まとまって隠れた札に `TCH-1` の「押せない」が出る。まとまる前の画面も測り、残した理由を報告に書く。

## 5. 手がかりの仕分け

画面の部品を全部、この4つに分けた表を作る。「隠れた」と「偽の」が0になるまで直す。

| 分け方 | 中身 | 直し方 |
|---|---|---|
| 見える | 押せる。押せそうに見える | そのまま |
| 隠れた | 押せる。押せそうに見えない | 枠(3:1以上)か塗りを足す。文中は下線 |
| 偽の | 押せない。押せそうに見える | 枠、半円、差し色、手の形のカーソルをやめる |
| ただの表示 | 押せない。押せそうに見えない | そのまま |

書き方: `部品の名前 | 押せるか | 押せる形か | 分け方 | 直した事`


## 6. 決まり(87件)

必ず19、原則53、試す15。「必ず」は下の表で全部守る。原則と試すは題だけを載せた。値と使わない所は `reference/rules.md` を番号で引く。

| 番号 | する事 | 割ったら不合格 |
|---|---|---|
| SIG-1 押せない物を、押せる形にしない | 札、見出し、絵、数字の箱など、押しても何も起きない物に、ボタンと同じ枠、半円の形、差し色の字、手の形のカーソルを使わない。 | ボタンと同じ枠と半円の形を持つ、押せない物が0個 |
| SIG-2 見えない操作には、見える入口を作る | 払う、長押し、右クリック、重ねる、キーだけの操作は近道として足し、同じことができるボタンを画面に出す。 | 重ねる・右クリック・長押し・払う・キーだけでしか使えない機能が0個 |
| CON-1 同じ見た目に、別の働きを持たせない | 1つのアイコン・色・形には、製品全体で1つの働きだけを割り当てる。 | 1つの絵・色・形の働きが1つだけ |
| ICO-1 アイコンには、見える文字を添える | 文字は常に見せ、カーソルを合わせたときだけの表示にしない。文字なしにできるのは、対象者の正答85%以上を人数つきで記録したものだけ。 | 読み上げ用の名前が全部にある。文字なしは、正答85%以上を人数つきで記録したものだけ |
| TYP-5 拡大しても、横に動かさず読める | 文字だけを200%にしても、画面の幅が320pxになっても、横スクロールなしで折り返す。 | 幅320pxと、文字だけ200%の両方で、横のはみ出しが0 |
| COL-1 文字の対比は4.5:1以上、本文の狙いは14:1前後 | 4.5:1を下回らない。本文は真っ黒と真っ白を避け、14:1前後を狙う。 | 文字4.5:1以上。24px以上か太字18.5px以上は3:1以上 |
| COL-2 部品の境目とアイコンは3:1以上 | 入力欄の枠、アイコン、選択状態の印は、隣の色と3:1以上の差をつける。 | 枠・文字のない絵・状態の印が3:1以上 |
| COL-3 色だけで伝えない | 状態や種類は、色に加えて文字・形・位置のどれかでも示す。 | 色のほかに、文字・形・位置のどれかがある |
| MAT-2 透ける面の字は、一番きびしい地で測る | 後ろが真っ白でも真っ黒でも、透ける面の上の字を4.5:1以上にする。後ろの明るさに上限を付けてから、色を重ねる。 | 後ろが何色でも4.5:1以上(大きい字は3:1) |
| TCH-1 押す所は24px以上、標準44px、主役56px | 24px角を割る所と、覆われて押せない所を作らない。標準は44px角とし、絵が小さくても押せる範囲を広げる。画面で一番大事なボタンは高さ56pxにする。 | 24×24px以上で、覆われずに押せる |
| TCH-6 なぞる操作には、押すだけの代わりを | 並べ替え、横に払う削除、つまみには、ボタンでもできる道を用意する。 | なぞらなくても、全部の機能を使える |
| TCH-7 いまどこを操作しているかを見せる | キーボードで動いたとき、選ばれている部品に太い枠を出す。 | 選ばれた部品の見た目が変わる |
| SHP-1 押せる物は、塗りか枠で示す | ボタンは塗りか枠、文中のリンクは下線、行全体が押せる一覧は枠か矢印か選択の印で示す。影、光、ぼかしは手がかりに数えない。 | ボタンに3:1以上の塗りか枠、文中のリンクに下線がある |
| INF-5 断る道を、同じ手間で用意する | 「同意」と「断る」は、同じ大きさ・同じ段数・はっきりした言葉で並べる。 | 断るボタンが同じ画面にあり、大きさが同意の9割以上 |
| STA-3 全部の機能を、キーだけで使えるようにする | Tab、矢印、Enter、Escで、始める、選ぶ、決める、戻るの全部ができるようにする。 | Tab、矢印、Enter、Escだけで、全部の機能を使える |
| MOV-4 1秒に3回を超えて光らせない | 点滅と明るさの行き来を、1秒に3回以下にする。 | 1秒に3回以下 |
| TIM-1 作業の途中に、割り込まない | お知らせは、保存や送信の直後など、作業の切れ目まで待って出す。 | 入力中に、自動で開く画面がない |
| EVA-1 「好き」と「できる」を分けて測る | 好みの質問と、作業の成功・誤り・時間を別々に記録し、食い違ったら作業の方を優先する。 | 成功・誤り・時間・好みを、分けて記録してある |
| EVA-2 AIが作った画面は、人が作業して確かめる | 見た目と自動検査だけで合格にしない。主な作業を人が最後までやってみる。 | 主な作業ごとに、人が試した日付と結果がある |

**SIG 手がかり** SIG-3 押す前に、押すと何が起きるかを見せる、SIG-4 縁の有無で、押す面と読む面を分ける、SIG-5 差し色は、押せる所と今の場所だけに使う、SIG-6 覚えさせるより、見て分かる形を先に使う、SIG-7 文中のリンクは見せる。ただし数を絞る、SIG-8 押せない時は、理由と条件を隣に書く、SIG-9 押せそうな所を、人に指してもらって数える

**FRM 画面の骨格** FRM-1 1画面で終えることを、1つの文で書く、FRM-2 骨格は、選ぶ表から1つだけ選ぶ、FRM-3 主役を1つ決め、大きさか明るさで勝たせる、FRM-4 題と押す所を、画面が変わっても動かさない

**CON 慣れと一貫性** CON-2 よく使う操作の位置を動かさない、CON-3 利用者が探しに行く場所に置く、CON-4 働きを変える更新では、見た目も変えて知らせる、CON-5 進む操作を先に、やめる操作を後に置く

**ICO アイコンと文字ラベル** ICO-2 絵は、働きと意味が近いものを選ぶ、ICO-3 標準の記号でも、通じるか測ってから使う、ICO-4 線・塗り・立体風は、1つにそろえて試す、ICO-5 アイコンの線の太さは、仮の値から始める

**TYP 文字と文章** TYP-1 本文は16px以上、読み物は17〜18px、TYP-2 行間は、本文1.7・見出し1.4、TYP-3 1行は25〜35字、上限40字、TYP-4 改行は、文節の切れ目で、TYP-6 細すぎる書体を本文に使わない、TYP-7 ひとまとまりの文章は、100字前後から、TYP-8 強調は、まず太字、TYP-9 パソコンの字は、実寸でも3mm以上、TYP-10 字の大きさは3段にする

**COL 色と対比** COL-4 地の明暗は、使う人で決める、COL-5 探させたいものは、周りと違う色に、COL-6 色の意味は、期待どおりに使う、COL-7 細い線と小さい点は、濃く塗り分ける

**MAT 光とガラス** MAT-1 ガラスは操作だけ。2枚まで、重ねない、MAT-3 光は意味のある所だけに使う、MAT-4 透けを減らす設定に従う、MAT-5 作業の画面では、絵を主役にしない

**TCH 大きさと操作** TCH-2 隣とは8px以上あける、TCH-3 高齢者が主な相手なら、14mm以上、TCH-4 片手では、よく使う操作を下半分に、TCH-5 揺れる場所では、15〜20mm、TCH-8 マウスだけの一覧は、行を36pxまで詰めてよい、TCH-9 取り消せない操作は、最後に1回だけ確かめる

**LAY 配置とまとまり** LAY-1 項目が多いほど、格子にそろえる、LAY-2 関係の近さを、余白の差で見せる、LAY-3 一番大事なことを、左上から上半分に、LAY-4 詰めこみすぎず、空けすぎず、LAY-5 大事な機能を、隠さない、LAY-6 入力欄は縦1列、説明は先に、LAY-7 表は見出しを固定し、余白は控えめに、LAY-8 幅640と1008で、列の数を替える

**SHP 線と形** SHP-2 角の丸みは、外側1つから計算する、SHP-3 線の太さは3段階まで、順番は太さで示さない、SHP-4 区切りの線は、うすく

**INF 情報量と選択** INF-1 選択肢は、数より分け方で軽くする、INF-2 ボタンには、押した結果を書く、INF-3 主役のボタンは、1画面に1つ、INF-4 初心者には少しずつ、全体への道も残す

**STA 状態と戻り道** STA-1 状態は、輪の形で見分ける、STA-2 取り消せる操作は、確認より「元に戻す」、STA-4 説明は、初めて開いた時の1行だけにする

**MOV 動き** MOV-1 中身はすぐ入れ替え、動きは上に重ねる、MOV-2 動きの時間と緩急は、表から取る、MOV-3 動き続ける物は、1画面に1つ、MOV-5 待つ光は、静まりながら完成へつなげる、MOV-6 読み進めて棒をまとめても、今いる場所と戻り方を残す

**TIM 割り込みと待ち** TIM-2 待たせる間は、進み具合を言葉で見せる、TIM-3 動きは、減らせるようにする

**EVA 測り方** EVA-3 合格の線は、作る前に決める


## 7. 検査

`audit.js` を画面に読み込み、`uiAudit()` を呼ぶ。幅320、390、768、1280、暗い地と明るい地、押した後の画面、動きと透けを減らす設定で、NG 0、注意 0(残すなら理由)、測れず 0(残すなら人が見た結果)にする。細かい条件は `reference/audit.md`。

ブラウザが無い時は「測っていない」と書く。合格と書かない。人が見る決まりは、返事の `wait` に出る。

## 8. 報告の書き方

```text
仕様: (uiPlan() のJSON)
仮定した前提: audience=expert(依頼に無かった) …
仕分け: 見える12、隠れた0、偽の0、ただの表示21
検査: 幅320 NG0 注意0 測れず0、最低の対比 5.2:1 / 幅390 … (測っていない所は「測っていない」)
外した決まり: COL-4(依頼が明るい地のため) / 無ければ「なし」
変えた仮の値: なし
書いていなかったので決めた事: …
試していない事: 人の成績、実機、Safari …
```

## 付け足し1. plan.js

コードを動かせない時は、下の式を読んで、同じ答えを自分で出す。

```js
/* D-Soul 1.3.0 仕様を1つに決める。MIT License, Copyright (c) 2027 もろえ */
const FRAMES=[{"id":"F01","name":"大きな文字は1行だけ","job":"知らせる","items":"1つの事実","who":"初めての人にも使える","line":"大きな文字は、1画面に1行だけ。","slots":[["say","大きい1行。4字まで。5〜8字は .say--long"],["act","進むボタン1つ"],["list","残りの一覧。3件まで"]]},{"id":"F02","name":"数字を主役にする","job":"数を確かめる","items":"1つの値と内訳3つまで","who":"初めての人にも使える","line":"数字は1つだけ大きく。単位と内訳は小さく。","slots":[["value","主役の数字1つと、何の数か(割合なら、何の割合か)の1文"],["parts","内訳。3つまで"],["act","進むボタン1つ"]]},{"id":"F03","name":"余白で主役を作る","job":"1つを決める","items":"1つのかたまり","who":"初めての人にも使える","line":"小さく置いて、周りを空ける。","slots":[["box","決めること、事実3つまで、同じ大きさの2つのボタン"]]},{"id":"F04","name":"格子を1点だけ破る","job":"多くの中から1つを見る","items":"同じ物が7〜30","who":"慣れた人向け","line":"そろえた格子の中で、1つだけ大きくする。","slots":[["head","題と、何件あるか"],["grid","同じ升の格子。開いた1つだけ、縦横を広くする"]]},{"id":"F05","name":"線だけで組む","job":"記録を確かめる","items":"名前と値の組が4〜12","who":"初めての人にも使える","line":"太い線1本と細い線で分ける。面は使わない。","slots":[["head","題と、記録の番号"],["records","名前と値の組。線だけで分ける"],["act","ほかの操作"]]},{"id":"F06","name":"下に主役を置く","job":"同じ操作を繰り返す","items":"操作1つと、控え3つまで","who":"初めての人にも使える","line":"押す所を、親指の届く下に大きく置く。","slots":[["now","いま決める1件"],["act","進む、やめる。いつも同じ場所"],["log","済んだ数と、直前の結果"]]},{"id":"F07","name":"左の軸を1本通す","job":"文章と予定を読む","items":"短い見出しと文の組","who":"初めての人にも使える","line":"全部の文字の左端を、1本の縦線にそろえる。","slots":[["head","題と、いまの行の要約"],["axis","時刻は左の軸、文は右。左端をそろえる"],["act","進むボタン1つ"]]},{"id":"F08","name":"順番を背骨にする","job":"順に進める","items":"3〜6段","who":"初めての人にも使える","line":"順番を1本の線にし、いまの段だけを開く。","slots":[["steps","3〜6段。いまの段だけを開く"],["act","次へ、1つ前へ"]]},{"id":"F09","name":"2つに割って比べる","job":"比べる","items":"2つだけ","who":"初めての人にも使える","line":"2つに割り、決めたい方を広くする。対等なら半分ずつ。","slots":[["before","前の版(対等なら、先に頼まれた方)。変わった所に線"],["after","決めたい版。幅6割(対等なら5割)"],["act","使う、使わない(対等なら、Aにする、Bにする)。同じ大きさ"]]},{"id":"F10","name":"1行だけ開く","job":"並ぶ件を1つずつ処理する","items":"5〜30件のうち1件","who":"慣れた人向け","line":"詰めた一覧の中で、1行だけを大きく開く。","slots":[["head","題と、残りの件数"],["queue","行の一覧。1行だけ開き、その中に判断材料と2つのボタン"],["act","まとめて実行する画面だけ。全部決まったら出す主役のボタン"]]},{"id":"F11","name":"横の一覧と作業面","job":"行き来して続ける","items":"3〜50件と、その中身","who":"慣れた人向け。初めての人には一覧に件数を添える","line":"一覧は残る。選んだ名前が、作業面の題になる。","slots":[["list","一覧。行は44px"],["work","選んだ物の中身と、主役のボタン1つ"],["side","数字、履歴、根拠"]]},{"id":"F12","name":"命令を打つ入口","job":"命じる","items":"操作が10を超える道具","who":"慣れた人向け。候補を先に見せるので、初めてでも選べる","line":"場所を覚えなくても、打てば届く。","slots":[["ask","1つの欄"],["hits","候補。6件まで"],["now","いま動いている物"]]},{"id":"F13","name":"暗い作業面","job":"同じ物を見回る","items":"同じ物が8〜40","who":"慣れた人向け","line":"地を暗くし、選んだ所だけ後ろから照らす。","slots":[["head","題と、状態ごとの数"],["map","同じ大きさの升。選んだ升だけ光る"],["detail","選んだ升の中身"]]},{"id":"F14","name":"並んで走る仕事","job":"並ぶ仕事を見張る","items":"同時に動く仕事が2〜12","who":"慣れた人向け","line":"走っている物は細く、呼んでいる物だけ光で囲む。","slots":[["head","動いている数と、呼んでいる数"],["lanes","仕事1つに1行。状態、進み、次の操作"],["detail","呼んでいる仕事の中身"]]},{"id":"F15","name":"提案を受ける・戻す","job":"AIの直しを決める","items":"直しが2つ以上","who":"初めての人にも使える","line":"AIの直しは、理由と並べ、同じ大きさの選択で受ける。","slots":[["body","本文。直しのある所に線"],["fix","いまの直し1つと理由、同じ大きさの2つのボタン"],["rest","残りの直しの一覧"]]},{"id":"F16","name":"生成中の波","job":"待つ","items":"10秒以上の生成1つ","who":"初めての人にも使える。進みの数字と止めるボタンがある","line":"点の明るさだけがうねる。静まるほど、完成が近い。","slots":[["now","いま何をしているかの1文と、進み"],["act","止める。終わったら、次に進むボタン"],["log","終わった段と、残り"]]}],ADDS=[{"id":"A01","name":"ガラスの操作層","job":"中身の上に操作を浮かせる","line":"透けるのは操作だけ。中身は止めずに見せる。"},{"id":"A02","name":"光のグラデーションの面","job":"1つの数を光の量で見せる","line":"光の量が、進み具合を表す。"},{"id":"A03","name":"同心の形","job":"入れ子の面を作る","line":"内側の丸みは、外側の丸みから余白を引く。"},{"id":"A04","name":"形が変わってつながる遷移","job":"押した物を開く","line":"押した札が、そのまま次の画面の主役になる。"},{"id":"A05","name":"浮く道具箱","job":"その場で直させる","line":"道具は、押した所から出て、そこへ戻る。"},{"id":"A06","name":"層の奥行き","job":"理由へ降りる","line":"来た道が、上に重なって残る。"},{"id":"A07","name":"流れる文字","job":"文章ができるそばから見せる","line":"書けた所から、青から白へ乾く。"},{"id":"A08","name":"状態の気配","job":"6つの状態を見分ける","line":"輪の形で、7つの状態が分かる。"}],MUSTS=["SIG-1","SIG-2","CON-1","ICO-1","TYP-5","COL-1","COL-2","COL-3","MAT-2","TCH-1","TCH-6","TCH-7","SHP-1","INF-5","STA-3","MOV-4","TIM-1","EVA-1","EVA-2"];
/* uiPlan(): 前提から、画面の仕様を1つに決める。同じ答えには、いつも同じ仕様を返す。依存なし */
function uiPlan(c = {}) {
  const a = { audience: "expert", device: "desktop", posture: "seated", light: "normal", risk: "low", job: "行き来して続ける", goal: "", adds: [], ...c };
  const f = FRAMES.find(x => x.job === a.job || x.id === a.job) || FRAMES[0];
  const mouse = a.device === "desktop" && a.posture !== "shaking", who = mouse ? 0 : { senior: 14, motor: a.device === "kiosk" ? 30 : 14 }[a.audience] || 0;
  const mm = Math.max(who, { kiosk: 20, vehicle: 17.5 }[a.device] || 0, a.posture === "shaking" ? 15 : 0), per = { phone: 6, tablet: 5.2 }[a.device] || 3.78, t = Math.round(Math.max(44, mm * per));
  const expert = a.audience === "expert", senior = a.audience === "senior";
  const theme = a.light === "outdoor" ? "light" : a.light === "dark" || expert ? "dark" : "端末の設定に従う";
  const adds = [...new Set([...(f.id === "F16" ? [] : a.adds)])].filter(x => ADDS.some(y => y.id === x)).sort().slice(0, 2);
  const note = [];
  if (f.id === "F09") note.push("対等な2つ(見積もり、商品、案)を比べる時は、<main>にdata-evenを付け、先頭のheadに題を置く。幅は5対5、並びは頼みに出た順。ボタンは「Aにする」「Bにする」を、同じ順と大きさで");
  if (!a.goal) note.push("終えることを1文で書く(FRM-1)");
  if (!expert && /慣れた人/.test(f.who)) note.push(f.id + "は慣れた人向け。初めて開いた時の説明を1行残すか、別の骨格にする");
  if (a.risk === "high" && f.id !== "F03") note.push("取り消せない操作は、骨格を替えずに、最後に1回だけ <dialog> で確かめる。中身は何が起きるか1文、事実3つまで、同じ大きさの2つのボタン(TCH-9)" + (f.id === "F10" || f.id === "F06" || f.id === "F15" ? "。5件以上続く時は1件ごとに聞かず、先に全部を決め、まとめて1回で実行する" : ""));
  if (a.posture === "one_hand") note.push("主な操作は画面の下半分に留める。並んだ行の中のボタンは、choiceにdata-stayを付ける(TCH-4)");
  if (a.device === "phone" && a.posture === "one_hand" || a.device === "desktop") note.push("1枚のHTMLを両方の端末で使う時は、htmlの属性とcssを、スマホで呼んだ仕様に合わせる。並びの幅はkit.cssが替える");
  if (mm && a.device !== "phone") note.push("端末の1pxが何mmかを測り、押す所の大きさを計算し直す");
  if (senior) note.push("字が大きいので、収まらない時は縮めずに縦へ送らせる");
  return {
    guide: "D-Soul 1.3.0", goal: a.goal || "(未記入)",
    html: { lang: "ja", "data-audience": a.audience, "data-device": a.device, "data-posture": a.posture, "data-theme": theme === "端末の設定に従う" ? undefined : theme },
    theme: { initial: theme, switch: "1回で替えられる。次も覚えている" },
    frame: { id: f.id, name: f.name, job: f.job, items: f.items, principle: f.line },
    adds: adds.map(x => ADDS.find(y => y.id === x)).map(y => ({ id: y.id, name: y.name })),
    columns: a.device === "phone" ? "1列" : a.device === "tablet" ? "2列まで" : "〜640pxは1列、〜1007pxは2列まで、1008px〜は左右に同時に。骨格ごとの並びはkit.cssが決める",
    size: { target: t + "px", main: Math.max(56, t) + "px", row: expert && mouse ? "44px(マウスだけと確かめた一覧は36pxまで)" : t + "px", gap: "8px", danger: "24px", radius: "外28px、中は外−余白、ボタンは半円、行と入力欄は16px" },
    type: senior ? { sub: "16px", body: "18px", read: "20px", title: "24px以上" } : { sub: "14px", body: "16px", read: "幅1007pxまで17px、1008pxから18px(kit.cssが替える)", title: "24px" },
    css: `:root{--tap:${t}px;--row:${expert && mouse ? 44 : t}px;--main-h:${Math.max(56, t)}px;--fs-sub:${senior ? "1rem" : ".875rem"};--fs-body:${senior ? "1.125rem" : "1rem"}${senior ? ";--fs-read:1.25rem" : ""}}`,
    main: { count: f.id === "F03" || f.id === "F09" || f.id === "F10" || f.id === "F15" ? "主役の塗りは無し。受けると断るを、同じ大きさの枠で並べる" + (f.id === "F10" && a.risk === "high" ? "。全部決めた後の、まとめて実行するボタンだけは塗り、56px" : "") : "塗りのボタンを1つ", order: "進む、ほか、やめる の順。横は左から、縦は上から" },
    signifier: { press: "縁(3:1以上)か塗り。文中は下線", read: "縁なし。地の明るさの差だけ", accent: "押せる、選んでいる、進んでいる、だけ", hidden: "払う・長押し・右クリック・重ねるだけの操作は0" },
    glass: adds.some(x => x === "A01" || x === "A05" || x === "A07") || ["F11", "F12", "F15"].includes(f.id) ? "操作だけ。2枚まで、塗り62%" : "使わない",
    explain: expert ? "初めて開いた時に1行だけ" + (a.risk === "high" ? "。取り消せない操作の前の1文は、いつも残す" : "") : "欄の上と、危ない操作の前に残す",
    must: MUSTS, check: ["uiAudit() を幅320、390、768、1280で", "明るい地と暗い地で", "押した後の画面も1手ごとに", "動きを減らす、透けを減らす設定で", "人が主な作業を最後まで"], note
  };
}
if (typeof module !== "undefined" && module.exports) module.exports = { uiPlan, FRAMES, ADDS };
```

## 付け足し2. kit.css

画面のHTMLの `<style>` に、1字も変えずに全部入れる。

```css
/* D-Soul 1.3.0 部品セット。MIT License, Copyright (c) 2027 もろえ。この1枚と、下の名前だけで組む。値はすべて先頭の変数から取る */
:root{color-scheme:dark;
--g0:#0B0F13;--g1:#131A20;--g2:#1B242C;--g3:#28343F;
--ink:#DCE4EB;--sub:#A6B3BE;--gsub:#C6D0D9;--edge:#75848F;--hair:#2A353F;
--acc:#8FCBFF;--on-acc:#0B1620;--main:#F3F8FC;--on-main:#0D151C;
--ok:#7FD3A4;--warn:#F0C070;--ng:#FF9B87;
--l0:#143A66;--l1:#4E9BEB;--l2:#BFE2FF;--l3:#FFD3A0;--l4:#FF8A5C;
--gl-rgb:19 26 32;--gl-a:.62;--gl-blur:24px;--gl-sat:1.6;--gl-con:1;--gl-cap:.6;
--rim:rgb(255 255 255/.5);--rim2:rgb(255 255 255/.1);--gbd:rgb(255 255 255/.56);--gfill:rgb(255 255 255/.08);
--sh:0 24px 48px -16px rgb(0 0 0/.7),0 2px 8px rgb(0 0 0/.35);--lx:1;
--f:system-ui,"Hiragino Sans","BIZ UDPGothic","Noto Sans JP",sans-serif;
--r:28px;--p:8px;--sp:1;
--t-tap:83ms;--t-out:167ms;--t-fx:200ms;--t-move:350ms;--t-big:500ms;--t-wave:2800ms;
--e-in:cubic-bezier(0,0,0,1);--e-move:cubic-bezier(.27,1.06,.18,1);--e-p2p:cubic-bezier(.55,.55,0,1);--e-out:cubic-bezier(1,0,1,1)}
:root[data-theme=light]{color-scheme:light;
--g0:#E6EBF0;--g1:#F4F7FA;--g2:#FFFFFF;--g3:#D3DEE8;
--ink:#1C2732;--sub:#465462;--gsub:#33404C;--edge:#5F6F7D;--hair:#CBD5DE;
--acc:#0A5C9C;--on-acc:#FFFFFF;--main:#101A23;--on-main:#F4F8FB;
--ok:#13603A;--warn:#6E4300;--ng:#9E2612;
--l0:#A9D2F7;--l1:#5AA9F2;--l2:#D6ECFF;--l3:#FFD9AE;--l4:#FF9A70;
--gl-rgb:255 255 255;--gl-a:.62;--gl-con:.6;--gl-cap:1.25;
--rim:rgb(255 255 255/.95);--rim2:rgb(20 40 60/.14);--gbd:rgb(20 32 44/.6);--gfill:rgb(20 32 44/.05);
--sh:0 24px 48px -20px rgb(30 56 84/.45),0 2px 8px rgb(30 56 84/.14)}
/* data-theme を書かない時は、端末の設定に従う */
@media (prefers-color-scheme:light){:root:not([data-theme]){color-scheme:light;
--g0:#E6EBF0;--g1:#F4F7FA;--g2:#FFFFFF;--g3:#D3DEE8;
--ink:#1C2732;--sub:#465462;--gsub:#33404C;--edge:#5F6F7D;--hair:#CBD5DE;
--acc:#0A5C9C;--on-acc:#FFFFFF;--main:#101A23;--on-main:#F4F8FB;
--ok:#13603A;--warn:#6E4300;--ng:#9E2612;
--l0:#A9D2F7;--l1:#5AA9F2;--l2:#D6ECFF;--l3:#FFD9AE;--l4:#FF9A70;
--gl-rgb:255 255 255;--gl-a:.62;--gl-con:.6;--gl-cap:1.25;
--rim:rgb(255 255 255/.95);--rim2:rgb(20 40 60/.14);--gbd:rgb(20 32 44/.6);--gfill:rgb(20 32 44/.05);
--sh:0 24px 48px -20px rgb(30 56 84/.45),0 2px 8px rgb(30 56 84/.14)}}
*{box-sizing:border-box}[hidden]{display:none!important}html{-webkit-text-size-adjust:100%;background:var(--g0)}
body{margin:0;background:var(--g0);color:var(--ink);font:400 1rem/1.7 var(--f);-webkit-font-smoothing:antialiased}
:root{--fs-sub:.875rem;--fs-body:1rem;--fs-read:1.0625rem;--fs-h:1.5rem;--tap:44px;--main-h:56px;--row:44px}
/* 高齢者、揺れる所、据え置きの大きさは uiPlan() の css を、この下に貼る */
body,.btn,input,textarea,select{font-size:var(--fs-body)}
h1,h2,h3,p,ul,ol,dl,dd,figure{margin:0;padding:0}ul,ol{list-style:none}
h1{font-size:var(--fs-h);line-height:1.4;font-weight:600;word-break:auto-phrase}h2{font-size:1.125rem;line-height:1.4;font-weight:600}h3{font-size:var(--fs-body);line-height:1.4;font-weight:600}
.sub{font-size:var(--fs-sub);line-height:1.5;color:var(--sub)}.num{font-variant-numeric:tabular-nums}.two{display:grid;gap:16px 32px}@media (min-width:1008px){.two{grid-template-columns:1fr 1fr}}.read{max-width:35em;font-size:var(--fs-read);line-height:1.8}
.big{font-size:10.500rem;line-height:1;overflow-wrap:anywhere;font-weight:600;color:var(--main);font-variant-numeric:tabular-nums}.big small{font-size:.17em;font-weight:500;margin-inline-start:.25em;color:var(--ink)}.say{font-size:5.5rem;line-height:1.1;font-weight:600;color:var(--main);overflow-wrap:anywhere}
.say--long,.big--long{font-size:2.75rem}@media (max-width:380px){.say{font-size:4rem}.big{font-size:8rem}.say--long,.big--long{font-size:2.25rem}}
@media (min-width:641px){.say{font-size:10rem}.big{font-size:14rem}.say--long,.big--long{font-size:5rem}}@media (min-width:1008px){.say{font-size:16rem}.big{font-size:20rem}.say--long,.big--long{font-size:8rem}}
@media (min-width:1008px){:root{--fs-read:1.125rem}}a{color:var(--acc);text-decoration:underline;text-underline-offset:.2em}:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
/* 押す所。縁か塗りが手がかり。光と影は数えない */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:var(--tap);min-width:var(--tap);padding:8px 16px;border:1px solid var(--edge);border-radius:999px;background:transparent;color:var(--ink);font-family:inherit;font-weight:600;line-height:1.25;cursor:pointer;touch-action:manipulation;transition:transform var(--t-tap) var(--e-in),background-color var(--t-tap) linear}
.btn{word-break:auto-phrase}.btn--main{min-height:var(--main-h);padding-inline:24px;background:var(--main);border-color:var(--main);color:var(--on-main)}
.btn:hover{background:var(--g3)}.btn--main:hover{background:var(--main);transform:translateY(-1px)}.btn:active{transform:scale(.96)}.btn[disabled]{background:transparent;color:var(--sub);border:1px dashed var(--edge);cursor:default}
.acts{display:flex;flex-wrap:wrap;gap:8px}.acts--danger{margin-top:24px}.btn[disabled]:hover{background:transparent;transform:none}.btn[disabled]:active{transform:none}
/* 受ける・断る。同じ大きさの枠で、先頭が進む側 */
.choice{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(8rem,100%),1fr));gap:8px}.choice .btn{min-height:var(--main-h)}
/* 取り消せない2択は24px離す。data-stay は、片手の時に画面の下へ留める */
.choice[data-danger]{gap:24px}@media (max-width:1007px){.choice[data-stay]{position:sticky;bottom:0;z-index:2;padding-block:12px;background:inherit}.open:has([data-stay]){padding-bottom:8px}.open>[data-stay]{background:var(--g2)}}
/* 選ぶ。選んだ物は、面と左の線と太さで示す */
.pick{display:flex;flex-wrap:wrap;gap:8px}.pick .btn{border-radius:16px}.btn[aria-pressed=true],.btn[aria-current=true]{background:var(--g3);box-shadow:inset 3px 0 0 var(--acc);font-weight:700}
/* 一覧。行は押せるので縁を付ける。押せない行は .line を使う */
.rows{display:grid;gap:8px}.rowb{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 12px;align-items:center;width:100%;min-height:var(--row);padding:8px 14px;border:1px solid var(--edge);border-radius:16px;background:var(--g1);color:var(--ink);font:inherit;line-height:1.4;text-align:start;cursor:pointer}.rowb:hover{background:var(--g2)}.rowb[aria-current=true]{background:var(--g3);box-shadow:inset 3px 0 0 var(--acc);font-weight:700}
.rows[data-dense=mouse] .rowb{min-height:36px;padding-block:5px}
.line{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;padding:8px 0;border-top:1px solid var(--hair);line-height:1.5}
.rows>.line{padding-inline:15px}.line:not(:has(>.ring)),.rowb:not(:has(>.ring)){grid-template-columns:minmax(0,1fr) auto}.line:has(>.btn){display:flex;flex-wrap:wrap}.line:has(>.btn)>span:first-of-type{flex:1 1 6em}
.open{display:grid;gap:12px;padding:20px;border-radius:var(--r);scroll-margin-top:16px;background:var(--g2)}
/* 面、札、数字。どれも押せない。縁も半円も付けない */
.card{display:grid;gap:12px;align-content:start;padding:20px;border-radius:var(--r);background:var(--g1)}.card .card{border-radius:calc(var(--r) - 20px);background:var(--g2)}
.label{font-size:var(--fs-sub);line-height:1.5;color:var(--sub)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(6rem,100%),1fr));gap:12px}.stats>div{border-top:1px solid var(--hair);padding-top:8px}.stats dt{font-size:var(--fs-sub);color:var(--sub);line-height:1.5}.stats dd{font-size:1.125rem;font-weight:600;line-height:1.4;font-variant-numeric:tabular-nums}
.pairs>div{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,5fr);gap:4px 16px;padding:12px 0;border-top:1px solid var(--hair)}.pairs>div:first-child{border-top:4px solid var(--ink)}.pairs dt{color:var(--sub);font-size:var(--fs-sub);line-height:1.9}
/* 入力。欄の名前は上、形の例は下、誤りは欄のすぐ下 */
.field{display:grid;gap:6px}.field label{font-weight:600;line-height:1.5}.field input,.field textarea,.field select{width:100%;min-height:max(48px,var(--tap));padding:10px 14px;border:1px solid var(--edge);border-radius:16px;background:var(--g1);color:var(--ink);font-family:inherit;line-height:1.5}.field input::placeholder{color:var(--sub);opacity:1}
.field [aria-invalid=true]{border:2px solid var(--ng)}.error{display:flex;gap:8px;align-items:flex-start;color:var(--ng);font-weight:600;line-height:1.5}
/* 状態。色を消しても、輪の形で分かれる */
.state{display:inline-flex;gap:8px;align-items:center;line-height:1.5}.ring{width:20px;height:20px;flex:none;overflow:visible;color:var(--sub)}.ring circle{fill:none;stroke:currentColor;stroke-width:2.5;transform-origin:12px 12px}.ring .c1{r:9px}.ring .c2{r:0;fill:currentColor;stroke:none}.ring path{fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;opacity:0}
.ring[data-s=run]{color:var(--acc)}.ring[data-s=run] .c1{stroke-dasharray:30 70;animation:rot 1100ms linear infinite}.ring[data-s=sync]{color:var(--ink)}.ring[data-s=sync] .c1{stroke-dasharray:32 18 32 18;animation:rot 2200ms linear infinite}.ring[data-s=no] .c1{stroke-dasharray:100 0}.ring[data-s=done]{color:var(--ok)}.ring[data-s=done] .c2{r:4.5px}.ring[data-s=wait]{color:var(--warn)}.ring[data-s=wait] .c1{stroke-dasharray:4 8.5}.ring[data-s=wait] .c2{r:2.5px}.ring[data-s=stop]{color:var(--ng)}.ring[data-s=stop] .c1{stroke-dasharray:70 30;transform:rotate(-36deg)}.ring[data-s=stop] path{opacity:1}.ring[data-s=none] .c1{stroke-dasharray:1.5 11}
@keyframes rot{to{transform:rotate(1turn)}}
.bar{height:8px;border-radius:4px;background:var(--g3);overflow:hidden}.bar i{display:block;height:100%;width:calc(var(--v)*1%);border-radius:4px;background:var(--acc)}
/* ガラス。操作だけに、2枚まで。中身の面には使わない */
.glass{position:sticky;bottom:12px;z-index:3;display:flex;flex-wrap:wrap;gap:8px;padding:8px;border-radius:var(--r);background-color:rgb(var(--gl-rgb)/var(--gl-a));-webkit-backdrop-filter:blur(var(--gl-blur)) saturate(var(--gl-sat)) contrast(var(--gl-con)) brightness(var(--gl-cap));backdrop-filter:blur(var(--gl-blur)) saturate(var(--gl-sat)) contrast(var(--gl-con)) brightness(var(--gl-cap));box-shadow:inset 0 0 0 1px var(--gbd),var(--sh)}.glass .btn:not(.btn--main){border-color:var(--gbd)}.glass .sub{color:var(--gsub)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.glass{background:var(--g2)}}
/* 最後の確認。取り消せない操作の前だけ */
dialog{width:min(26rem,calc(100% - 32px));padding:24px;border:1px solid var(--hair);border-radius:var(--r);background:var(--g2);color:var(--ink)}dialog::backdrop{background:rgb(4 8 12/.6)}dialog[open]{display:grid;gap:16px}
/* 表。1列目を見出しに、字と線の間は8px */
.table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.table caption{text-align:start;font-weight:600;padding-bottom:8px}.table th,.table td{text-align:start;padding:8px 12px 8px 0;border-bottom:1px solid var(--hair);font-weight:400;line-height:1.5}.table thead th{font-size:var(--fs-sub);color:var(--sub)}.scroll{overflow-x:auto}
/* 骨格ごとの並べ方 */
.cells{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(9.500rem,100%),1fr));gap:8px;grid-auto-flow:dense}.cells .rowb{min-height:88px;grid-template-columns:auto 1fr;align-content:start}.cells .open{grid-column:1/-1}@media (min-width:641px){.cells .open{grid-column:span 2;grid-row:span 2}}
.axis>li{display:grid;grid-template-columns:22% minmax(0,1fr);gap:16px;padding:10px 0;line-height:1.5}.axis>li>*:last-child{border-inline-start:2px solid var(--hair);padding-inline-start:16px}.axis>[aria-current]{font-size:1.5rem;font-weight:600}.axis>[aria-current]>*:last-child{border-color:var(--acc)}
.steps>li{display:grid;grid-template-columns:20px minmax(0,1fr);gap:16px;padding:10px 0;line-height:1.5}.steps>[aria-current] b{font-size:2rem;line-height:1.2;display:block}@media (min-width:1008px){.steps>[aria-current] b{font-size:3rem}}
ins{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:.3em;text-decoration-color:var(--acc)}del{color:var(--sub)}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
/* 骨格。<main class="frame" data-frame="F11"> の中に data-slot を置く。場所は幅が決める */
.frame{display:grid;gap:16px;padding:20px 16px;align-content:start;min-height:100dvh;grid-template-columns:minmax(0,1fr)}.frame>[data-slot]{min-width:0;display:grid;gap:12px;align-content:start}
.frame>[data-slot=act]{grid-area:act}
.frame>[data-slot=after]{grid-area:after}
.frame>[data-slot=ask]{grid-area:ask}
.frame>[data-slot=axis]{grid-area:axis}
.frame>[data-slot=before]{grid-area:before}
.frame>[data-slot=body]{grid-area:body}
.frame>[data-slot=box]{grid-area:box}
.frame>[data-slot=detail]{grid-area:detail}
.frame>[data-slot=fix]{grid-area:fix}
.frame>[data-slot=grid]{grid-area:grid}
.frame>[data-slot=head]{grid-area:head}
.frame>[data-slot=hits]{grid-area:hits}
.frame>[data-slot=lanes]{grid-area:lanes}
.frame>[data-slot=list]{grid-area:list}
.frame>[data-slot=log]{grid-area:log}
.frame>[data-slot=map]{grid-area:map}
.frame>[data-slot=now]{grid-area:now}
.frame>[data-slot=parts]{grid-area:parts}
.frame>[data-slot=queue]{grid-area:queue}
.frame>[data-slot=records]{grid-area:records}
.frame>[data-slot=rest]{grid-area:rest}
.frame>[data-slot=say]{grid-area:say}
.frame>[data-slot=side]{grid-area:side}
.frame>[data-slot=steps]{grid-area:steps}
.frame>[data-slot=value]{grid-area:value}
.frame>[data-slot=work]{grid-area:work}
.frame[data-frame=F01]{grid-template:"say" auto "act" auto "list" auto / minmax(0,1fr)}
.frame[data-frame=F02]{grid-template:"value" auto "parts" auto "act" auto / minmax(0,1fr)}
.frame[data-frame=F03]{grid-template:"box" auto / minmax(0,1fr)}
.frame[data-frame=F04]{grid-template:"head" auto "grid" auto / minmax(0,1fr)}
.frame[data-frame=F05]{grid-template:"head" auto "records" auto "act" auto / minmax(0,1fr)}
.frame[data-frame=F06]{grid-template:"log" auto "now" auto "act" auto / minmax(0,1fr)}
.frame[data-frame=F07]{grid-template:"head" auto "axis" auto "act" auto / minmax(0,1fr)}
.frame[data-frame=F08]{grid-template:"steps" auto "act" auto / minmax(0,1fr)}
.frame[data-frame=F09]{grid-template:"after" auto "before" auto "act" auto / minmax(0,1fr)}
.frame[data-frame=F10]{grid-template:"head" auto "queue" auto "act" auto / minmax(0,1fr)}
.frame[data-frame=F11]{grid-template:"list" auto "work" auto "side" auto / minmax(0,1fr)}
.frame[data-frame=F12]{grid-template:"ask" auto "hits" auto "now" auto / minmax(0,1fr)}
.frame[data-frame=F13]{grid-template:"head" auto "map" auto "detail" auto / minmax(0,1fr)}
.frame[data-frame=F14]{grid-template:"head" auto "lanes" auto "detail" auto / minmax(0,1fr)}
.frame[data-frame=F15]{grid-template:"body" auto "fix" auto "rest" auto / minmax(0,1fr)}
.frame[data-frame=F16]{grid-template:"now" auto "log" auto "act" auto / minmax(0,1fr)}
@media (min-width:641px){.frame{gap:24px;padding:24px}
.frame[data-frame=F01]{grid-template:"say say" auto "act list" auto / minmax(0,1fr) minmax(0,1fr)}
.frame[data-frame=F02]{grid-template:"value value" auto "parts act" auto / minmax(0,1fr) minmax(0,1fr)}
.frame[data-frame=F03]{grid-template:"box" auto / min(26rem,100%)}
.frame[data-frame=F04]{grid-template:"head" auto "grid" auto / minmax(0,1fr)}
.frame[data-frame=F05]{grid-template:"head records" auto "act records" 1fr / minmax(0,min(14rem,36%)) minmax(0,1fr)}
.frame[data-frame=F06]{grid-template:"now log" auto "act log" 1fr / minmax(0,1fr) minmax(0,min(14rem,36%))}
.frame[data-frame=F07]{grid-template:"head" auto "axis" auto "act" auto / minmax(0,1fr)}
.frame[data-frame=F08]{grid-template:"steps" auto "act" auto / minmax(0,1fr)}
.frame[data-frame=F09]{grid-template:"before after" auto "act act" auto / minmax(0,2fr) minmax(0,3fr)}
.frame[data-frame=F10]{grid-template:"head" auto "queue" auto "act" auto / minmax(0,1fr)}
.frame[data-frame=F11]{grid-template:"list work" auto "list side" 1fr / minmax(0,min(16rem,36%)) minmax(0,1fr)}
.frame[data-frame=F12]{grid-template:"ask" auto "hits" auto "now" auto / minmax(0,1fr)}
.frame[data-frame=F13]{grid-template:"head head" auto "map detail" auto / minmax(0,1fr) minmax(0,min(16rem,36%))}
.frame[data-frame=F14]{grid-template:"head" auto "lanes" auto "detail" auto / minmax(0,1fr)}
.frame[data-frame=F15]{grid-template:"body fix" auto "body rest" 1fr / minmax(0,1fr) minmax(0,min(18rem,36%))}
.frame[data-frame=F16]{grid-template:"now log" auto "act log" 1fr / minmax(0,1fr) minmax(0,min(16rem,36%))}
}
@media (min-width:1008px){.frame{gap:24px 32px;padding:28px 32px}
.frame[data-frame=F01]{grid-template:"say say" auto "act list" auto / minmax(0,1fr) minmax(0,24rem)}
.frame[data-frame=F02]{grid-template:"value parts" auto "value act" 1fr / minmax(0,1fr) minmax(0,22rem)}
.frame[data-frame=F03]{grid-template:"box" auto / min(26rem,100%)}
.frame[data-frame=F04]{grid-template:"head" auto "grid" auto / minmax(0,1fr)}
.frame[data-frame=F05]{grid-template:"head records" auto "act records" 1fr / minmax(0,18rem) minmax(0,44rem)}
.frame[data-frame=F06]{grid-template:"now log" auto "act log" 1fr / minmax(0,44rem) minmax(0,18rem)}
.frame[data-frame=F07]{grid-template:"head axis" auto "act axis" 1fr / minmax(0,20rem) minmax(0,44rem)}
.frame[data-frame=F08]{grid-template:"steps act" auto / minmax(0,44rem) minmax(0,20rem)}
.frame[data-frame=F09]{grid-template:"before after" auto "act act" auto / minmax(0,2fr) minmax(0,3fr)}
.frame[data-frame=F10]{grid-template:"head queue" auto "act queue" 1fr / minmax(0,16rem) minmax(0,1fr)}
.frame[data-frame=F11]{grid-template:"list work side" auto / minmax(0,18rem) minmax(0,1fr) minmax(0,18rem)}
.frame[data-frame=F12]{grid-template:"ask ask" auto "hits now" auto / minmax(0,1fr) minmax(0,20rem)}
.frame[data-frame=F13]{grid-template:"head head" auto "map detail" auto / minmax(0,1fr) minmax(0,22rem)}
.frame[data-frame=F14]{grid-template:"head head" auto "lanes detail" auto / minmax(0,1fr) minmax(0,22rem)}
.frame[data-frame=F15]{grid-template:"body fix" auto "body rest" 1fr / minmax(0,1fr) minmax(0,24rem)}
.frame[data-frame=F16]{grid-template:"now log" auto "act log" 1fr / minmax(0,1fr) minmax(0,22rem)}
}
/* F09で対等な2つを比べる時。<main> に data-even を付け、先頭に head を足す。幅は5対5。data-other は、狭い画面だけに出す「もう片方の値」 */
.frame[data-frame=F09][data-even]{grid-template:"head" auto "before" auto "after" auto "act" auto / minmax(0,1fr)}[data-other]{display:block}@media (min-width:641px){.frame[data-frame=F09][data-even]{grid-template:"head head" auto "before after" auto "act act" auto / minmax(0,1fr) minmax(0,1fr)}[data-other]{display:none}}.frame[data-even] ins{text-decoration-color:var(--sub)}
.frame[data-frame=F03]{place-content:center}.frame[data-frame=F11] [data-slot=work]{padding-inline:0}
/* F10: まとめて実行するボタンは、いつも画面の下に残る。広い画面では題も残る */
.frame[data-frame=F10]>[data-slot=act]{position:sticky;bottom:12px;z-index:2;align-self:end}@media (min-width:1008px){.frame[data-frame=F10]>[data-slot=head]{position:sticky;top:28px;align-self:start}}
/* 設定を変えた人の画面 */
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}[data-motion=reduce] *{animation:none!important;transition:none!important}
@media (prefers-reduced-transparency:reduce){.glass{backdrop-filter:none;-webkit-backdrop-filter:none;background:var(--g2)}}[data-glass=solid] .glass{backdrop-filter:none;-webkit-backdrop-filter:none;background:var(--g2)}
@media (forced-colors:active){.btn,.rowb,.card,.glass,.open{border:1px solid}.ring{forced-color-adjust:auto}}
@media print{.glass{position:static}}
```

## 付け足し3. glow.js

「生成中の光」(4の章)を使う時だけ、画面の終わりの `<script>` に、1字も変えずに入れる。使わない画面には入れない。

```js
/* D-Soul 1.3.0 生成中の光。MIT License, Copyright (c) 2027 もろえ。外の部品なし。この1枚だけで動く
   AIが作っている間だけ、箱の縁を光が回る。進むほど尾が伸びて静まり、輪が閉じたら完成
   1. この中身を、画面の終わりの script の中に、1字も変えずに入れる。ファイルのまま読み込んでもよい
   2. 光らせる箱を1つだけ、data-glow="off" を付けた div で包む。箱の角の丸みに、光が合う
   3. 始めた時 data-glow="run"、進みは data-v="42"(0〜100。分からない時は書かない)、できた時 "done"、止めた時と失敗した時 "off"。完成の光が消えると、glowend が届く
   使うのは、AIの生成を10秒以上待つ箱だけ。1画面に1つ。読み込み、保存、送信、飾りには使わない
   光だけで伝えない。していること、進みの数字、止めるボタンを字で置く。動きを減らす設定では回らず、縁が進みの分だけ染まる
   色は kit.css に従う。無い時は下の値。kit.css の無い暗い画面には、CSSに color-scheme:dark を書く */
(()=>{
const CSS=`
[data-glow]{--glow-0:var(--l0,#1F5FA8);--glow-1:var(--l1,#4E9BEB);--glow-2:light-dark(var(--acc,#0A5C9C),var(--l2,#BFE2FF));--glow-3:light-dark(var(--l4,#FF9A70),var(--l3,#FFD3A0));position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr)}
/* 光るのは縁の線だけ。線の外には何も描かない。中はくり抜く */
.glow-l{position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit;display:block;opacity:0;visibility:hidden;box-sizing:border-box;padding:2px;-webkit-mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
@media (forced-colors:active){.glow-l{display:none}}
@media print{.glow-l{display:none}}
`;
document.head.append(Object.assign(document.createElement("style"),{textContent:CSS}));
/* 値。lap=1周、calm=静まり始める進み、shut=輪が閉じる、fade=消える。lapとfadeはD-Soulの表の値、ほかは仮の値 */
const V={lap:2800,calm:.45,slow:.6,shut:900,fade:500,out:167,front:.035};
/* 光の色。[頭からの距離, 色の番号, 濃さ]。頭は暖かく、すぐ後ろが一番明るく、尾は青く消える */
const C=[[0,3,.9],[.07,2,1],[.3,1,.85],[.62,1,.4],[1,0,0]];
const mix=(a,b,k)=>a+(b-a)*k,cl=x=>Math.min(1,Math.max(0,x)),all=new Map(),calmer=matchMedia("(prefers-reduced-motion:reduce)");
const still=e=>calmer.matches||!!e.closest("[data-motion=reduce]");
/* 縁の上の位置 s(上の真ん中が0、右回りに1周で1)を、中心から見た角度にする。横長の箱でも、光が同じ速さで進む */
const ang=(s,w,h)=>{let q=(s%1+1)%1*2*(w+h),x,y;
 if(q<w/2){x=q;y=-h/2}else if((q-=w/2)<h){x=w/2;y=q-h/2}else if((q-=h)<w){x=w/2-q;y=h/2}else if((q-=w)<h){x=-w/2;y=h/2-q}else{x=q-h-w/2;y=-h/2}
 return(Math.atan2(x,-y)*180/Math.PI+360)%360};
const ink=(d,c)=>{let i=0;while(i<C.length-2&&d>C[i+1][0])i++;const[a,p,m]=C[i],[b,q,n]=C[i+1],k=cl((d-a)/(b-a)),o=mix(mix(m,n,k),.95,c);
 return`color-mix(in srgb,color-mix(in srgb,var(--glow-2) ${(c*100).toFixed(1)}%,color-mix(in srgb,var(--glow-${q}) ${(k*100).toFixed(1)}%,var(--glow-${p}))) ${(o*100).toFixed(1)}%,transparent)`};
/* head=頭の位置、len=尾の長さ、c=輪の閉じ具合 */
const comet=(head,len,c,w,h)=>{const a0=ang(head,w,h),at=d=>{const r=(ang(head-d,w,h)-a0+360)%360;return r.toFixed(2)+"deg"},f=V.front,L=Math.min(len,1-f*1.5),s=[`${ink(0,c)} 0deg`];
 const no=ink(1,c);s.push(`${no} ${at(1-f)}`,`${no} ${at(L)}`);for(let i=17;i>0;i--)s.push(`${ink(i/18,c)} ${at(L*i/18)}`);s.push(`${ink(0,c)} 360deg`);return`conic-gradient(from ${a0.toFixed(2)}deg,${s.join()})`};
const arc=(v,w,h)=>v>=1?"linear-gradient(var(--glow-1),var(--glow-1))":`conic-gradient(var(--glow-1) ${ang(v,w,h).toFixed(2)}deg,transparent 0)`;
let raf=0,last=0;
const make=e=>{const l=document.createElement("i");l.className="glow-l";l.ariaHidden="true";e.append(l);
 const g={e,l,st:"off",head:0,len:0,a:0,c:0,see:true};all.set(e,g);new IntersectionObserver(x=>{g.see=x[0].isIntersecting}).observe(e);return g};
const val=e=>e.dataset.v===undefined||e.dataset.v===""?null:cl(+e.dataset.v/100);
const show=(g,bg,a)=>{const s=g.l.style;s.background=bg;s.opacity=a.toFixed(3);s.visibility=a>0?"visible":"hidden"};
const end=(g,done)=>{g.st="off";g.a=0;show(g,"none",0);if(done)g.e.dispatchEvent(new CustomEvent("glowend",{bubbles:true}))};
const step=(g,dt)=>{const{e}=g;if(g.l.parentNode!==e)e.append(g.l);const w=e.offsetWidth,h=e.offsetHeight,v=val(e);if(!w)return g.st==="done"?end(g,1):0;
 if(still(e)){if(g.st==="run"){g.a=1;show(g,arc(v??1,w,h),v===null?.6:1)}else end(g,g.st==="done");return}
 const k=v===null?0:cl((v-V.calm)/(1-V.calm)),near=1-Math.exp(-dt/300);
 if(g.st==="run"){g.len=mix(g.len,v===null?.36:mix(.24,.86,v),near);g.a=Math.min(1,g.a+dt/200);g.head+=dt/V.lap*(1-V.slow*k)}
 if(g.st==="done"){g.t+=dt;const p=cl(g.t/V.shut),q=1-(1-p)**3;g.a=Math.max(0,p<1?Math.min(1,g.a+dt/200):1-(g.t-V.shut)/V.fade);g.c=q;g.len=mix(g.len,1,q);g.head+=dt/V.lap*(1-V.slow)*(1-q);if(g.a<=0)return end(g,1)}
 if(g.st==="out"){g.a-=dt/V.out;if(g.a<=0)return end(g)}
 if(g.see)show(g,comet(g.head,g.len,g.c,w,h),g.a)};
const tick=t=>{const dt=Math.min(50,t-last);last=t;let on=0;for(const g of all.values()){if(!g.e.isConnected){all.delete(g.e);continue}if(g.st==="off")continue;step(g,dt);if(g.st!=="off"&&!still(g.e))on=1}raf=on?requestAnimationFrame(tick):0};
const go=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const set=e=>{const s=e.dataset.glow,g=all.get(e)||make(e);e.style.borderRadius=getComputedStyle(e.firstElementChild||e).borderTopLeftRadius;
 if(s==="run"){if(g.st!=="run")Object.assign(g,{st:"run",c:0,len:g.a?g.len:.02})}
 else if(s==="done"){if(g.st==="run")Object.assign(g,{st:"done",t:0})}
 else if(g.st==="run"||g.st==="done")g.st="out";
 go()};
const scan=n=>{if(n.nodeType!==1)return;if(n.matches("[data-glow]"))set(n);n.querySelectorAll("[data-glow]").forEach(set)};
const boot=()=>{scan(document.documentElement);new MutationObserver(m=>{for(const x of m)if(x.type==="childList")x.addedNodes.forEach(scan);else if(x.attributeName==="data-glow"){if(x.target.matches("[data-glow]"))set(x.target)}else go()}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["data-glow","data-v","data-motion"]})};
calmer.addEventListener("change",go);addEventListener("resize",go);
document.readyState==="loading"?addEventListener("DOMContentLoaded",boot):boot();
})();
```
