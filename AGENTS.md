# D-Soul: AIが最初に読むページ

D-Soulは、人間工学と認知科学の研究、規格をもとにした、日本語の画面のためのデザインの決まりと部品。頼みに合う所だけを読む。全部は読まなくてよい。

## 画面を作る、直す、見直す頼みの時

上から見て、最初に当てはまる道を1つだけ選ぶ。

### 道A. 作業中の製品のフォルダがあり、そこへファイルを置ける

Codex、Claude Code、Grok Build、Muse Codeなどで、製品の中を直している時。

1. `d-soul` フォルダが手元に無ければ、作業場所の外の一時の場所へ取り込む

   ```sh
   git clone --depth 1 --filter=blob:none --sparse https://github.com/moroecreate/d-soul <一時の場所>
   git -C <一時の場所> sparse-checkout set d-soul
   ```

   画像と映像を除き、要る所だけを取る命令。動かない時は、`git clone --depth 1 https://github.com/moroecreate/d-soul <一時の場所>` で全部を取る

2. その中の `d-soul` フォルダだけを、作業中の製品へ写す。写す前に、どこへ置くかを、頼んだ人に1行で伝える。リポジトリ全体は写さない

   | 道具 | 置く場所 |
   |---|---|
   | Codex、Muse Code | `.agents/skills/d-soul/` |
   | Claude Code | `.claude/skills/d-soul/` |
   | Grok Build | `.grok/skills/d-soul/` |
   | GitHub Copilot | `.github/skills/d-soul/` |
   | ほか | `docs/d-soul/` |

3. 置いた `d-soul/SKILL.md` を全部読み、その手順で今すぐ作る。スキルとして一覧に出るのを待たなくてよい。ほかのファイルは、`SKILL.md` が指した時だけ開く

製品の中に、前に置いた `d-soul` があれば、それを使う。上書きはしない。

### 道B. 製品のフォルダは無いが、住所は開ける

チャットで、1枚の画面を頼まれた時。

この1枚だけを開き、終わりまで読む。約61KBあり、決まり、部品、仕様を決める式が全部入っている。

https://raw.githubusercontent.com/moroecreate/d-soul/main/chat/d-soul-chat.md

要約して返す道具ではなく、原文のまま取れる道具で開く。途中で切れたら、続きを読む。終わりの「付け足し2. kit.css」が欠けた時は、CSSだけをここから取る。

https://raw.githubusercontent.com/moroecreate/d-soul/main/d-soul/kit.css

それでも届かない所は、道Cの最小の決まりで補い、読めなかった所を報告する。

### 道C. どちらもできない、またはこのページとREADMEしか読めない

`README.md` の終わりの「AIへ」にある、最小の決まりで作る。

### どの道でも

- 読めていないファイルを、読んだと書かない。どの道で作ったかを、報告に1行で書く
- その製品に、もうデザインの決まりがあれば、そちらを残し、ぶつかった所を報告する
- 読まなくてよい物: `src/`(作る元)、`docs/index.html`(人が触るページ)、`docs/images/` と `docs/d-soul-film.mp4`(人が見る絵と映像)、`d-soul/values.json`(機械用)。`examples/` は、できあがりを見たい時だけ

## このリポジトリそのものを直す頼みの時

`CONTRIBUTING.md` を読む。`src/` を直し、`python3 src/build.py` と `python3 src/check.py` を動かす。`d-soul/`、`chat/`、`docs/index.html`、`AGENTS.md`、`llms.txt` は作られる物なので、直接は直さない。
