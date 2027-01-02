# D-Soul 決まり87件

- `level`: `MUST` 必ず、`SHOULD` 原則(外す時は理由を1行書く)、`TEST` 試して決める
- `evidence`: S 規格と公式指針、A 強い研究、B 条件つきの研究、C 弱い研究、X 研究が見つからない
- `basis`: spec 規格、study 研究、reference 公開された参考の値、calc 計算、init 仮の値
- `check`: auto 機械で測る、auto+human 一部だけ機械、human 人が見る
- `floor`: 割ったら不合格。`aim`: 外れたら理由を書く

理由と出典は `sources.md` にある。

## SIG 手がかり

押せる物は押せる形に、押せない物は押せない形に。

```yaml
- id: SIG-1
  title: "押せない物を、押せる形にしない"
  level: MUST
  evidence: B
  do: "札、見出し、絵、数字の箱など、押しても何も起きない物に、ボタンと同じ枠、半円の形、差し色の字、手の形のカーソルを使わない。"
  values: [{name: "偽の手がかり", value: "0個", basis: init}, {name: "押せない札の形", value: "角が小さい四角、または枠なし", basis: init}]
  use_when: "すべての画面。とくに状態の札、数字の箱、絵"
  not_when: "押せない理由を隣に書いた、いまは使えないボタン(SIG-8)"
  floor: "ボタンと同じ枠と半円の形を持つ、押せない物が0個"
  aim: "押せない字と絵に、差し色を使っていない"
  pass_if: "押せない物に、ボタンと同じ形、差し色の字、手の形が0個"
  check: auto+human
- id: SIG-2
  title: "見えない操作には、見える入口を作る"
  level: MUST
  evidence: B
  do: "払う、長押し、右クリック、重ねる、キーだけの操作は近道として足し、同じことができるボタンを画面に出す。"
  values: [{name: "隠れた操作だけの機能", value: "0個", basis: spec}, {name: "見える入口", value: "同じ画面か、「ほか」の中に1つ", basis: init}]
  use_when: "一覧の行の操作、図の拡大、道具の説明"
  not_when: "手書きや地図の移動のように、なぞることが本質の操作"
  floor: "重ねる・右クリック・長押し・払う・キーだけでしか使えない機能が0個"
  aim: "入口のそばに、近道のキーや動作も書いてある"
  pass_if: "隠れた操作を1つも使わずに、全機能を使える"
  check: human
- id: SIG-3
  title: "押す前に、押すと何が起きるかを見せる"
  level: SHOULD
  evidence: B
  do: "図、表、生成された物など、触れると中身が出る面には、「触れる」だけでなく「触れると何が出るか」を言葉で添える。"
  values: [{name: "添える物", value: "動作と、出てくる物の名前", basis: study}, {name: "動きだけの合図", value: "使わない", basis: study}]
  use_when: "触れる図、広がる札、生成された物の一覧"
  not_when: "ボタンの文言で結果が分かる所(INF-2で足りる)"
  pass_if: "触れる面ごとに、動作と結果の言葉が1つある"
  check: human
- id: SIG-4
  title: "縁の有無で、押す面と読む面を分ける"
  level: SHOULD
  evidence: C
  do: "押せる面だけに縁(3:1以上)を付け、読むだけの面は縁なしの地の差で作る。同じ画面でこの約束を破らない。"
  values: [{name: "押せる面", value: "縁1px、3:1以上", basis: init}, {name: "読む面", value: "縁なし。地の明るさの差だけ", basis: init}, {name: "くぼみで示す", value: "使わない", basis: study}]
  use_when: "札や升が並ぶ画面。見た目が似た面が混ざる所"
  not_when: "表と文章。縁ではなく罫線と余白で分ける"
  pass_if: "縁のある面を全部押せる。縁の無い面は押せない(ナビとタブを除く)"
  check: auto+human
- id: SIG-5
  title: "差し色は、押せる所と今の場所だけに使う"
  level: SHOULD
  evidence: B
  do: "差し色の字と印は、押せる物、選んでいる物、進んでいる物にだけ使う。押せない見出しや強調には使わず、太さで示す。"
  values: [{name: "差し色の役", value: "押せる、選んでいる、進んでいる", basis: init}, {name: "押せない字の色", value: "地の字の色", basis: init}]
  use_when: "差し色を1色に決めた画面すべて"
  not_when: "色そのものが中身の図と色見本"
  pass_if: "差し色の字のうち、押せない物が0個(進みと選択を除く)"
  check: auto+human
- id: SIG-6
  title: "覚えさせるより、見て分かる形を先に使う"
  level: SHOULD
  evidence: C
  do: "操作の向きと場所を、起きることと合わせる。右へ進む、左へ戻る、押した所から開く。合わせられない時だけ、広く知られた約束を使う。"
  values: [{name: "向きの対応", value: "進む=右、戻る=左、増やす=右か上", basis: init}, {name: "自作の約束", value: "1製品に0。要るなら見える説明を付ける", basis: init}]
  use_when: "同時に複数の仕事を見張る画面。急ぐ場面"
  not_when: "すでに全員が使い慣れた道具の並び(CON-2を優先)"
  pass_if: "進むと戻る、開くと閉じるが、画面の中で逆を向いていない"
  check: human
- id: SIG-7
  title: "文中のリンクは見せる。ただし数を絞る"
  level: SHOULD
  evidence: C
  do: "リンクの下線は消さない。読ませる段落の中では数を減らし、残りは段落の後にまとめる。"
  values: [{name: "下線", value: "いつも表示", basis: study}, {name: "1段落の中のリンク", value: "2つまで", basis: init}]
  use_when: "説明文、答え、根拠の付いた文章"
  not_when: "目次や一覧のように、リンクを選ぶことが目的の所"
  pass_if: "リンクに下線がある。1段落に3つ以上ない"
  check: human
- id: SIG-8
  title: "押せない時は、理由と条件を隣に書く"
  level: TEST
  evidence: X
  do: "いま使えないボタンは消さずに置き、押せない理由と、どうすれば押せるかを1行添える。"
  values: [{name: "添える文", value: "理由+押せるようになる条件", basis: init}]
  use_when: "入力が足りない時、権限が無い時、仕事が動いている間"
  not_when: "その人が一生使わない機能。出さない"
  pass_if: "使えないボタンの隣に、理由の文がある"
  check: auto+human
- id: SIG-9
  title: "押せそうな所を、人に指してもらって数える"
  level: SHOULD
  evidence: C
  do: "白黒の止まった画面を見せ、押せると思う所を全部指してもらう。見落としと、押せない物を指した数を、分けて数える。"
  values: [{name: "見せる人数", value: "5名から", basis: init}, {name: "見落とし", value: "10%以下", basis: init}, {name: "誤って指す", value: "10%以下", basis: init}]
  use_when: "新しい画面の公開前。見た目を替えた時"
  not_when: "文言だけの直し"
  pass_if: "人数、見落とし、誤りの3つの数がある"
  check: human
```

## FRM 画面の骨格

1画面の仕事を1つにし、骨格を選ぶ。

```yaml
- id: FRM-1
  title: "1画面で終えることを、1つの文で書く"
  level: SHOULD
  evidence: C
  do: "「誰が、何を終える画面か」を先に1文で書く。2つになったら画面を分けるか、片方を枠だけのボタンに下げる。"
  values: [{name: "終えること", value: "1画面に1つ", basis: init}, {name: "並べてよい目的", value: "主1、従2まで", basis: init}]
  use_when: "すべての画面の作り始め"
  not_when: "複数の仕事を見張る画面。終えることは「返事を待つ1件に答える」と書く"
  pass_if: "仕様の先頭に1文がある。「と」でつながっていない"
  check: human
- id: FRM-2
  title: "骨格は、選ぶ表から1つだけ選ぶ"
  level: SHOULD
  evidence: X
  do: "画面の仕事と中身の数を表に当て、骨格を1つ選ぶ。2つの骨格を1画面に混ぜない。"
  values: [{name: "1画面の骨格", value: "1つ", basis: init}, {name: "骨格の数", value: "16", basis: init}]
  use_when: "新しい画面を作る時"
  not_when: "選ぶ表に無い仕事。近い骨格を選び、外した理由を書く"
  pass_if: "仕様に骨格の番号が1つ書いてある"
  check: human
- id: FRM-3
  title: "主役を1つ決め、大きさか明るさで勝たせる"
  level: SHOULD
  evidence: C
  do: "主役は、面積、字の大きさ、明るさのどれか1つで大きく勝たせる。3つ全部で勝たせない。"
  values: [{name: "面積で勝つ", value: "画面の30〜60%", basis: init}, {name: "字で勝つ", value: "本文の5倍以上", basis: init}, {name: "明るさで勝つ", value: "一番明るい物を1つだけ", basis: init}]
  use_when: "一覧、格子、数字の画面"
  not_when: "同じ重さの選択を並べる画面(INF-5)"
  pass_if: "4分の1に縮めて白黒にしても、主役が1つに見える"
  check: human
- id: FRM-4
  title: "題と押す所を、画面が変わっても動かさない"
  level: SHOULD
  evidence: C
  do: "同じ仕事の間は、題、中身、主役のボタンの場所をそろえる。替えてよいのは中身だけ。"
  values: [{name: "題と主役の場所", value: "前の画面と同じ", basis: study}, {name: "地の色", value: "同じ仕事の間は替えない", basis: init}]
  use_when: "続きの画面、選ぶたびに中身が替わる画面"
  not_when: "入口と終わり。気持ちを切り替える所"
  pass_if: "続きの2画面を重ねると、題と主役の場所が同じ"
  check: human
```

## CON 慣れと一貫性

慣れを味方にして、裏切らない。

```yaml
- id: CON-1
  title: "同じ見た目に、別の働きを持たせない"
  level: MUST
  evidence: B
  do: "1つのアイコン・色・形には、製品全体で1つの働きだけを割り当てる。"
  values: [{name: "アイコン1種に割り当てる働き", value: "1つ", basis: init}]
  use_when: "画面をまたいで使う部品すべて"
  not_when: "編集と閲覧のように、画面全体の見た目も変えて別の状態だと示す場合"
  floor: "1つの絵・色・形の働きが1つだけ"
  aim: "着手前に、見た目と働きの対応表がある"
  pass_if: "1つの絵や形に、2つ以上の働きが付いていない"
  check: auto+human
- id: CON-2
  title: "よく使う操作の位置を動かさない"
  level: SHOULD
  evidence: B
  do: "画面間・更新間で、主な操作の並び順と位置を保つ。使用頻度で自動的に並べ替えない。"
  values: [{name: "主な操作の並び順", value: "全画面で同じ", basis: spec}]
  use_when: "ナビゲーション、道具の並び、毎日使うボタン"
  not_when: "検索結果や時系列のように、並びそのものが中身である一覧"
  pass_if: "共通の操作と、主役のボタンが、どの画面でも同じ順番に並んでいる"
  check: human
- id: CON-3
  title: "利用者が探しに行く場所に置く"
  level: SHOULD
  evidence: B
  do: "ロゴは最上部の左か中央、検索とログインは右上、連絡先とヘルプは下部に置く。"
  values: [{name: "検索・ログイン", value: "右上", basis: study}, {name: "ロゴ", value: "最上部の左端か中央", basis: study}, {name: "連絡先・ヘルプ", value: "ページ下部", basis: study}]
  use_when: "パソコン向けの通販・ニュース・企業サイト"
  not_when: "スマホアプリ。調査の対象外なので、同じ種類のアプリの慣習を調べて決める"
  pass_if: "期待位置から外した要素には、理由が1行書いてある"
  check: human
- id: CON-4
  title: "働きを変える更新では、見た目も変えて知らせる"
  level: TEST
  evidence: C
  do: "操作の意味を変えるときは、似た見た目を残さず、変更点を画面上で伝える。"
  values: [{name: "働きを変えた部品", value: "見た目も変えて告知", basis: init}]
  use_when: "既存の利用者がいる製品の更新"
  not_when: "働きが同じで、色や余白だけを整える更新"
  pass_if: "変えた働きの一覧と、告知の画面がある"
  check: human
- id: CON-5
  title: "進む操作を先に、やめる操作を後に置く"
  level: SHOULD
  evidence: S
  do: "横並びは左から、縦並びは上から、進む、ほか、やめる、の順に置く。1つの製品で混ぜない。"
  values: [{name: "横並び", value: "左から、進む、ほか、やめる", basis: spec}, {name: "縦並び", value: "上から同じ順", basis: init}]
  use_when: "ボタンが2つ以上並ぶ所すべて"
  not_when: "ブラウザや端末が自分で出す確認の窓"
  pass_if: "並んだボタンで、主役が一番左か一番上にある"
  check: auto+human
```

## ICO アイコンと文字ラベル

絵だけで通じると思わない。

```yaml
- id: ICO-1
  title: "アイコンには、見える文字を添える"
  level: MUST
  evidence: A
  do: "文字は常に見せ、カーソルを合わせたときだけの表示にしない。文字なしにできるのは、対象者の正答85%以上を人数つきで記録したものだけ。"
  values: [{name: "文字ラベル", value: "常に表示", basis: init}, {name: "文字なしを許す条件", value: "対象者の正答85%以上", basis: init}, {name: "読み上げ用の名前", value: "全部に必須", basis: spec}]
  use_when: "初めての人、高齢者、たまにしか使わない機能"
  not_when: "毎日使う専門家の道具棚。ただし、正答85%以上の記録があるものだけ"
  floor: "読み上げ用の名前が全部にある。文字なしは、正答85%以上を人数つきで記録したものだけ"
  aim: "毎日使う専門家のほかは、文字をいつも見せる"
  pass_if: "文字の無いボタンが0個。例外には正答率と人数の記録があり、専門家向けでなければ理由もある"
  check: auto+human
- id: ICO-2
  title: "絵は、働きと意味が近いものを選ぶ"
  level: SHOULD
  evidence: B
  do: "写実的かどうかより、絵を見て働きが思い浮かぶかで選ぶ。"
  values: [{name: "選ぶ基準", value: "意味の近さを優先", basis: study}]
  use_when: "新しいアイコンを選ぶとき"
  not_when: "すでに業界で定着した記号があるとき。定着した方を使う"
  pass_if: "選んだ絵ごとに、対象者の答えの記録がある"
  check: human
- id: ICO-3
  title: "標準の記号でも、通じるか測ってから使う"
  level: SHOULD
  evidence: A
  do: "「誰でも知っている」で決めず、文字なしで見せて働きを答えてもらう。"
  values: [{name: "文字と併用してよい目安", value: "正答67%", basis: study}, {name: "文字なしで使う目安", value: "正答85%", basis: study}]
  use_when: "文字を置けない場所、警告、多言語の画面"
  not_when: "文字ラベルが必ず付く画面では省いてよい"
  pass_if: "文字なしで使う記号すべてに、正答率と人数の記録がある"
  check: human
- id: ICO-4
  title: "線・塗り・立体風は、1つにそろえて試す"
  level: TEST
  evidence: C
  do: "製品の中で様式を混ぜない。高齢者が主なら、線だけの平らな絵より、形と色のある絵から試す。"
  values: [{name: "1製品で使う様式", value: "1種類", basis: init}, {name: "高齢者が主の画面", value: "形と色のある絵から試す", basis: study}]
  use_when: "アイコン一式を決めるとき"
  not_when: "選択中だけを塗りにするなど、状態を示すための使い分け"
  pass_if: "同じ画面に、意味のない様式の混在がない"
  check: human
- id: ICO-5
  title: "アイコンの線の太さは、仮の値から始める"
  level: TEST
  evidence: X
  do: "24px角に2pxの線を仮の値とし、実機で見て決める。"
  values: [{name: "描く大きさ", value: "24 CSS px", basis: init}, {name: "線の太さ", value: "2 CSS px", basis: init}]
  use_when: "最初の試作"
  not_when: "16px以下で使う場合。細部を減らした別の絵を用意する"
  pass_if: "実機で30cm離して、絵が何か答えられる"
  check: human
```

## TYP 文字と文章

日本語の画面の大きさ、行間、幅。

```yaml
- id: TYP-1
  title: "本文は16px以上、読み物は17〜18px"
  level: SHOULD
  evidence: B
  do: "操作画面の文字は16px、読ませる本文はスマホ17px・パソコン18px。14px未満は使わない。"
  values: [{name: "画面の文字", value: "16 CSS px", basis: spec}, {name: "読み物(スマホ/PC)", value: "17 / 18 CSS px", basis: init}, {name: "補足の下限", value: "14 CSS px", basis: spec}]
  use_when: "日本語の画面全般"
  not_when: "利用者が文字を大きくしたとき。設定を優先し、固定しない"
  pass_if: "14px未満の文字が0。本文の段落が16px以上"
  check: auto
- id: TYP-2
  title: "行間は、本文1.7・見出し1.4"
  level: SHOULD
  evidence: B
  do: "本文は1.7を標準にし、1.5を下回らせない。見出しは詰める。"
  values: [{name: "本文", value: "1.7", basis: init}, {name: "本文の下限", value: "1.5", basis: spec}, {name: "見出し", value: "1.4", basis: spec}, {name: "表・業務画面", value: "1.3", basis: spec}]
  use_when: "2行以上続く文章"
  not_when: "ボタンや1行だけの表示"
  pass_if: "3行以上の段落が1.5以上"
  check: auto
- id: TYP-3
  title: "1行は25〜35字、上限40字"
  level: SHOULD
  evidence: B
  do: "広い画面でも本文の幅を35字ぶんで止める。"
  values: [{name: "本文の幅", value: "35em", basis: init}, {name: "上限", value: "40字", basis: spec}]
  use_when: "読ませる文章"
  not_when: "表、コード、短い項目の一覧"
  pass_if: "パソコン幅で、本文の1行が40字以下"
  check: auto
- id: TYP-4
  title: "改行は、文節の切れ目で"
  level: SHOULD
  evidence: C
  do: "見出し・ボタン・短い説明は、単語の途中で折り返さない。"
  values: [{name: "見出しの折り返し", value: "word-break: auto-phrase", basis: init}]
  use_when: "見出し、ボタン、案内文、カードの題名"
  not_when: "長い本文。ブラウザ任せでよい"
  pass_if: "幅320・390・768pxで、見出しが語の途中で切れない"
  check: human
- id: TYP-5
  title: "拡大しても、横に動かさず読める"
  level: MUST
  evidence: S
  do: "文字だけを200%にしても、画面の幅が320pxになっても、横スクロールなしで折り返す。"
  values: [{name: "文字の拡大", value: "200%まで", basis: spec}, {name: "最小の画面幅", value: "320 CSS px", basis: spec}]
  use_when: "すべての画面"
  not_when: "地図、大きな表など、二次元の配置に意味があるもの"
  floor: "幅320pxと、文字だけ200%の両方で、横のはみ出しが0"
  aim: "端末の文字サイズの設定に合わせて、文字が大きくなる"
  pass_if: "幅320pxと、文字だけ200%の両方で、横スクロールが出ない"
  check: auto+human
- id: TYP-6
  title: "細すぎる書体を本文に使わない"
  level: SHOULD
  evidence: B
  do: "本文は標準の太さ(400)、強調は700。書体は読む人が選べるとなおよい。"
  values: [{name: "本文の太さ", value: "400", basis: init}, {name: "強調の太さ", value: "700", basis: init}]
  use_when: "本文、操作の文字"
  not_when: "大きな見出しでの細い書体"
  pass_if: "本文の太さが400以上"
  check: auto
- id: TYP-7
  title: "ひとまとまりの文章は、100字前後から"
  level: TEST
  evidence: C
  do: "要点を先に置き、1段落100字前後、続けて読ませるのは400字までを目安にする。"
  values: [{name: "1段落", value: "100字前後", basis: init}, {name: "続けて読ませる量", value: "400字まで", basis: init}]
  use_when: "案内、説明、通知"
  not_when: "契約や手順のように、省くと誤解が生まれる文章。削らず見出しで分ける"
  pass_if: "段落の平均が150字以下。各画面の最初の文に結論がある"
  check: human
- id: TYP-8
  title: "強調は、まず太字"
  level: SHOULD
  evidence: C
  do: "目立たせたい語は太字にし、色は補助に使う。"
  values: [{name: "強調の手段", value: "太字、必要なら色も", basis: study}]
  use_when: "一覧や文章の中で語を見つけさせるとき"
  not_when: "1画面に4か所以上。全体が目立つと効果が消える(推定)"
  pass_if: "色だけで強調した語がない"
  check: human
- id: TYP-9
  title: "パソコンの字は、実寸でも3mm以上"
  level: SHOULD
  evidence: S
  do: "机の画面では、字の高さをおおむね3mm以上、目から40cm以上にする。1pxの実寸は、画面の画素密度と拡大率から計算する。"
  values: [{name: "字の高さ", value: "おおむね3mm以上", basis: spec}, {name: "目からの距離", value: "おおむね40cm以上", basis: spec}]
  use_when: "仕事で長く使うパソコンの画面"
  not_when: "スマホ。近くで持つので別に考える"
  pass_if: "使う画面で、補足の字が3mm以上ある"
  check: human
- id: TYP-10
  title: "字の大きさは3段にする"
  level: TEST
  evidence: X
  do: "題、本文、補足の3段で作り、主役が数字の時だけ1段足す。続けて読む長い文がある画面は、本文の代わりに読み物の大きさ(TYP-1)を使う。中間の大きさを作らない。"
  values: [{name: "大きさの段", value: "3段。数の主役がある時だけ4段", basis: init}, {name: "使う大きさ", value: "14、16、24 CSS px。数の主役は56〜104", basis: init}]
  use_when: "作業の画面"
  not_when: "入口と告知。題を本文の5倍以上にしてよい"
  pass_if: "字の大きさが4種類以内(18pxの見出しと20pxの入力は例外)"
  check: human
```

## COL 色と対比

見える差をつけ、色だけに頼らない。

```yaml
- id: COL-1
  title: "文字の対比は4.5:1以上、本文の狙いは14:1前後"
  level: MUST
  evidence: S
  do: "4.5:1を下回らない。本文は真っ黒と真っ白を避け、14:1前後を狙う。"
  values: [{name: "通常の文字", value: "4.5:1 以上", basis: spec}, {name: "24px以上、太字18.5px以上", value: "3:1 以上", basis: spec}, {name: "本文の狙い", value: "約14:1(11〜15.5:1)", basis: init}]
  use_when: "すべての文字"
  not_when: "ロゴと、使えない状態の部品は規格の対象外"
  floor: "文字4.5:1以上。24px以上か太字18.5px以上は3:1以上"
  aim: "本文は14:1前後(11〜15.5:1)"
  pass_if: "すべての文字が4.5:1(大きい文字は3:1)以上。本文が11〜15.5:1から外れたら理由がある"
  check: auto+human
- id: COL-2
  title: "部品の境目とアイコンは3:1以上"
  level: MUST
  evidence: S
  do: "入力欄の枠、アイコン、選択状態の印は、隣の色と3:1以上の差をつける。"
  values: [{name: "枠・アイコン・状態の印", value: "3:1 以上", basis: spec}]
  use_when: "見分けないと操作できない部分"
  not_when: "飾りの線、区切りの罫線(SHP-4)"
  floor: "枠・文字のない絵・状態の印が3:1以上"
  aim: "文字を添えた絵も3:1以上"
  pass_if: "入力欄の枠、文字のない絵、状態の印が、隣の色と3:1以上"
  check: auto+human
- id: COL-3
  title: "色だけで伝えない"
  level: MUST
  evidence: S
  do: "状態や種類は、色に加えて文字・形・位置のどれかでも示す。"
  values: [{name: "色以外の手がかり", value: "1つ以上", basis: spec}]
  use_when: "エラー、必須、選択中、グラフの系列"
  not_when: "色そのものが中身のとき(色見本など)。色名を添える"
  floor: "色のほかに、文字・形・位置のどれかがある"
  aim: "文字で書いてある"
  pass_if: "白黒にしても、状態の違いが分かる"
  check: human
- id: COL-4
  title: "地の明暗は、使う人で決める"
  level: SHOULD
  evidence: C
  do: "一般と高齢者は端末の設定に従う。毎日使う専門家の作業場は暗い地で始め、1回の操作で明るい地へ替えられるようにする。"
  values: [{name: "一般・高齢者の初期", value: "端末の設定に従う", basis: init}, {name: "専門家の作業場の初期", value: "暗い地", basis: init}, {name: "切り替え", value: "1回。次に開いても覚えている", basis: init}]
  use_when: "読む、書く、細かい文字を確かめる画面"
  not_when: "明るい屋外。暗い地は外の光に負けるので、明るい地にする"
  pass_if: "両方の画面で、COL-1とCOL-2に合格"
  check: human
- id: COL-5
  title: "探させたいものは、周りと違う色に"
  level: SHOULD
  evidence: B
  do: "目印の色は1つに絞り、周りに似た色を置かない。並べるなら色ごとにまとめる。"
  values: [{name: "意味を持たせる色", value: "4色+主色1色まで", basis: init}]
  use_when: "多くの項目から1つを探す画面"
  not_when: "全項目が同じ重要さの一覧"
  pass_if: "意味を持つ色の一覧があり、5色以内"
  check: human
- id: COL-6
  title: "色の意味は、期待どおりに使う"
  level: SHOULD
  evidence: B
  do: "赤は危険・失敗、緑は成功。逆の意味に使わない。"
  values: [{name: "危険・失敗", value: "赤+文字", basis: study}, {name: "成功", value: "緑+文字", basis: study}]
  use_when: "状態の表示"
  not_when: "株価のように、国や業界で赤と緑の意味が逆になる場面"
  pass_if: "赤と緑が期待と逆に使われていない"
  check: human
- id: COL-7
  title: "細い線と小さい点は、濃く塗り分ける"
  level: SHOULD
  evidence: B
  do: "グラフの線や小さい印は、面より大きな明るさの差をつけ、直接名前を書く。"
  values: [{name: "隣り合う線の明るさの差", value: "L* 30以上", basis: init}]
  use_when: "線グラフ、小さな状態の印"
  not_when: "大きな面の塗り分け。差は小さくてよい"
  pass_if: "線には凡例だけでなく、線の近くに名前がある"
  check: human
```

## MAT 光とガラス

光とガラスは、字と主従を壊さない所だけ。

```yaml
- id: MAT-1
  title: "ガラスは操作だけ。2枚まで、重ねない"
  level: SHOULD
  evidence: X
  do: "透ける面は、中身の上に浮く操作だけに使う。中身は不透明にし、ガラスの上にガラスを置かない。字が多い面は、強くぼかす。写真の上の短いボタンだけを、よく透けるガラスにし、写真が明るければ暗い層を敷く。"
  values: [{name: "1画面のガラス", value: "2枚まで", basis: init}, {name: "重ねる枚数", value: "0", basis: reference}, {name: "字が多い面", value: "強いぼかし", basis: reference}, {name: "写真の上のガラスに敷く、暗い層", value: "10〜62%(写真の明るさで決める)", basis: calc}]
  use_when: "中身を止めずに操作したい画面"
  not_when: "ガラスの下の字も読ませたい画面"
  pass_if: "ガラスが2枚以内で、入れ子が0"
  check: auto
  part: lens.js
- id: MAT-2
  title: "透ける面の字は、一番きびしい地で測る"
  level: MUST
  evidence: S
  do: "後ろが真っ白でも真っ黒でも、透ける面の上の字を4.5:1以上にする。後ろの明るさに上限を付けてから、色を重ねる。"
  values: [{name: "一番きびしい地での対比", value: "4.5:1 以上", basis: spec}, {name: "塗りの濃さ", value: "62%(下限51%)", basis: calc}, {name: "後ろの明るさの上限", value: "暗い地60%、明るい地125%", basis: calc}]
  use_when: "ガラス、写真、光の上に字が乗る所"
  not_when: "字を乗せない飾りの光"
  floor: "後ろが何色でも4.5:1以上(大きい字は3:1)"
  aim: "塗り62%以上。光の上に字を直接置かない"
  pass_if: "uiAudit()の一番低い対比が4.5:1以上(大きい字は3:1)"
  check: auto
- id: MAT-3
  title: "光は意味のある所だけに使う"
  level: SHOULD
  evidence: X
  do: "光と色の移り変わりは、進み、呼んでいる仕事、選んだ所の3つだけに使う。飾りで光らせない。"
  values: [{name: "光の役", value: "進み、呼ぶ、選ぶ", basis: init}, {name: "光の面", value: "画面の4分の1まで", basis: init}, {name: "呼ぶ光", value: "1画面に1つ", basis: init}]
  use_when: "暗い地の作業場"
  not_when: "読む、書く画面の本文の周り"
  pass_if: "光っている所ごとに、進み、呼ぶ、選ぶのどれかを言える"
  check: human
- id: MAT-4
  title: "透けを減らす設定に従う"
  level: SHOULD
  evidence: S
  do: "端末の「透明度を下げる」設定で、ガラスを不透明な面と3:1以上の枠に替える。画面の中にも切り替えを置く。"
  values: [{name: "prefers-reduced-transparency", value: "従う", basis: reference}, {name: "画面の中の切り替え", value: "1つ", basis: init}]
  use_when: "ガラスを使う画面すべて"
  not_when: "ガラスを使わない画面"
  pass_if: "設定を切り替えても、同じ作業が最後までできる"
  check: human
- id: MAT-5
  title: "作業の画面では、絵を主役にしない"
  level: SHOULD
  evidence: X
  do: "画像は、生成された物や作業中の素材として小さく置く。主役は状態、数字、字、操作のどれかにする。"
  values: [{name: "1枚の画像", value: "画面の1割まで", basis: init}]
  use_when: "毎日使う作業の画面"
  not_when: "画像を選ぶ、直すことが仕事の画面。入口と告知"
  pass_if: "1枚の画像が画面の1割以内"
  check: human
```

## TCH 大きさと操作

押す所の大きさと間。

```yaml
- id: TCH-1
  title: "押す所は24px以上、標準44px、主役56px"
  level: MUST
  evidence: B
  do: "24px角を割る所と、覆われて押せない所を作らない。標準は44px角とし、絵が小さくても押せる範囲を広げる。画面で一番大事なボタンは高さ56pxにする。"
  values: [{name: "絶対の下限", value: "24×24 CSS px", basis: spec}, {name: "標準", value: "44×44 CSS px", basis: spec}, {name: "主なボタンの高さ", value: "56 CSS px", basis: init}]
  use_when: "指で触る画面すべてと、マウスで使う画面"
  not_when: "文章中のリンク(行間を広げて補う)。マウスだけで使うと確かめた一覧の行(TCH-8)"
  floor: "24×24px以上で、覆われずに押せる"
  aim: "44×44px以上、主なボタンは高さ56px以上。相手と場所で変わる(2章の表)"
  pass_if: "24px未満と、覆われて押せない所が0。44px未満と、56px未満の主なボタンには理由がある"
  check: auto+human
- id: TCH-2
  title: "隣とは8px以上あける"
  level: SHOULD
  evidence: C
  do: "押す所どうしの間を8px以上とる。消す・送るなど取り消せない操作は、さらに離す。"
  values: [{name: "隣との間", value: "8 CSS px 以上", basis: spec}, {name: "取り消せない操作との間", value: "24 CSS px 以上", basis: init}]
  use_when: "並んだボタン、一覧の操作"
  not_when: "十分に大きい部品が接するタブや一覧の行"
  pass_if: "押す所の間が8px以上、消す操作とは24px以上"
  check: auto+human
- id: TCH-3
  title: "高齢者が主な相手なら、14mm以上"
  level: SHOULD
  evidence: B
  do: "押す所の高さと幅を、スマホで84px(約14mm)、据え置きの大きな画面で20mm以上にする。"
  values: [{name: "高齢者向けスマホ", value: "84 CSS px", basis: init}, {name: "据え置き端末", value: "20 mm", basis: study}, {name: "運動の障害に配慮", value: "30 mm", basis: study}]
  use_when: "高齢者や手の動きに制約のある人が主な利用者"
  not_when: "一般向けの情報量が多い画面。大きくしすぎると一覧できない"
  pass_if: "実機に定規を当てて14mm以上"
  check: auto+human
- id: TCH-4
  title: "片手では、よく使う操作を下半分に"
  level: SHOULD
  evidence: B
  do: "スマホの主な操作は画面の下側に置く。上の隅に、頻繁に使う操作だけを置かない。"
  values: [{name: "片手で届く範囲", value: "平らな大画面で約64%", basis: study}]
  use_when: "立って、移動中に、片手で使うアプリ"
  not_when: "パソコンと、両手や机上で使う端末。上か左が良い(LAY-5)"
  pass_if: "主な操作に、左右どちらの親指でも届く"
  check: auto+human
- id: TCH-5
  title: "揺れる場所では、15〜20mm"
  level: SHOULD
  evidence: B
  do: "運転、歩行、機械の振動がある場面では、押す所を15mm以上にする。"
  values: [{name: "振動のある場所", value: "15〜20 mm", basis: study}, {name: "運転中", value: "17.5 mm", basis: study}]
  use_when: "車載、立ち仕事、乗り物の中"
  not_when: "机の上で使う画面"
  pass_if: "使う場所で10回押して、誤りを数えた記録がある"
  check: auto+human
- id: TCH-6
  title: "なぞる操作には、押すだけの代わりを"
  level: MUST
  evidence: S
  do: "並べ替え、横に払う削除、つまみには、ボタンでもできる道を用意する。"
  values: [{name: "ドラッグの代替", value: "必須", basis: spec}]
  use_when: "ドラッグ、スワイプ、長押し"
  not_when: "手書きや地図の移動のように、なぞることが本質の操作"
  floor: "なぞらなくても、全部の機能を使える"
  aim: "同じ画面に、押すボタンがある"
  pass_if: "払う・なぞる操作をせずに、全機能を使える"
  check: human
- id: TCH-7
  title: "いまどこを操作しているかを見せる"
  level: MUST
  evidence: S
  do: "キーボードで動いたとき、選ばれている部品に太い枠を出す。"
  values: [{name: "枠の太さ", value: "3 CSS px、外側に2px離す", basis: init}, {name: "枠と周りの対比", value: "3:1 以上", basis: spec}]
  use_when: "キーボード、スイッチ、読み上げで操作できる画面"
  not_when: "指で触っただけのときは出さなくてよい(:focus-visible)"
  floor: "選ばれた部品の見た目が変わる"
  aim: "3pxの枠を外側に2px離し、周りと3:1以上"
  pass_if: "Tabキーだけで、常に現在位置が分かる"
  check: auto+human
- id: TCH-8
  title: "マウスだけの一覧は、行を36pxまで詰めてよい"
  level: TEST
  evidence: X
  do: "指で触らないと確かめた画面の、一覧と表の行だけを36pxまで詰める。ボタンは44pxのまま。"
  values: [{name: "標準の行", value: "44 CSS px以上", basis: spec}, {name: "詰めた行の下限", value: "36 CSS px", basis: init}, {name: "詰めない物", value: "ボタン、入力欄、主役", basis: init}]
  use_when: "毎日使う専門家が、多くの件数を見比べる一覧"
  not_when: "画面に触れるパソコン、スマホ、初めての人"
  pass_if: "data-dense=\"mouse\" の印があり、行が36px以上"
  check: auto+human
- id: TCH-9
  title: "取り消せない操作は、最後に1回だけ確かめる"
  level: SHOULD
  evidence: X
  do: "取り消せない操作は、決める所と実行する所を分ける。5件以上続く時は、1件ごとに聞かず、先に全部を決め、まとめて1回で実行する。相手が待っている仕事では、1件ごとに確かめて実行する。確かめる窓には、何が起きるかの1文、事実3つまで、同じ大きさの2つのボタンを置く。"
  values: [{name: "確かめる回数", value: "1回。5件以上はまとめて1回", basis: init}, {name: "窓の2つの間", value: "24px", basis: spec}, {name: "窓が出てから押せるまで", value: "500ms", basis: init}, {name: "最初の焦点", value: "題。実行するボタンには置かない", basis: init}]
  use_when: "送信、公開、支払い、完全な削除"
  not_when: "やり直せる操作。「元に戻す」を出す(STA-2)"
  pass_if: "実行のボタンを続けて2回押しても、確かめる前に実行されない"
  check: human
```

## LAY 配置とまとまり

探す距離を短くし、仲間を近づける。

```yaml
- id: LAY-1
  title: "項目が多いほど、格子にそろえる"
  level: SHOULD
  evidence: B
  do: "8個を超えるような並びは、列と行をそろえる。"
  values: [{name: "並べ方", value: "等間隔の格子", basis: study}]
  use_when: "商品、アイコン、写真の一覧"
  not_when: "位置を体で覚えて使う道具棚。目印になる大小の差を残す"
  pass_if: "並びの左端・上端がそろっている"
  check: human
- id: LAY-2
  title: "関係の近さを、余白の差で見せる"
  level: SHOULD
  evidence: B
  do: "仲間の中は狭く、仲間の外は2倍以上広く。複雑な入れ子だけ枠で囲む。"
  values: [{name: "仲間の中", value: "8 CSS px", basis: init}, {name: "仲間の間", value: "24 CSS px", basis: init}, {name: "大きな区切り", value: "48 CSS px", basis: init}]
  use_when: "入力欄、設定、カード"
  not_when: "全部を枠で囲むこと。枠の意味が消える(推定)"
  pass_if: "仲間の間の余白が、中の余白の2倍以上"
  check: human
- id: LAY-3
  title: "一番大事なことを、左上から上半分に"
  level: SHOULD
  evidence: B
  do: "画面の目的と主な情報を、最初に見える範囲の上半分に置く。"
  values: [{name: "主な情報の位置", value: "上半分、左寄り", basis: study}]
  use_when: "初めて見る画面、検索結果、要約"
  not_when: "毎日使って配置を覚えている画面"
  pass_if: "上半分だけを見て、何の画面かを言える"
  check: human
- id: LAY-4
  title: "詰めこみすぎず、空けすぎず"
  level: TEST
  evidence: C
  do: "1画面の目的を1つにする。初めての人の画面は、情報が占める面積を半分くらいから試す。専門家の画面は詰めてよいが、詰めた分の空きを主役の周りへ渡す。"
  values: [{name: "情報の占める割合(一般)", value: "45〜55%", basis: init}, {name: "高齢者向けの上限", value: "74%", basis: study}, {name: "空ける所と詰める所の差", value: "すき間で4倍以上", basis: init}]
  use_when: "案内、結果、待合の表示"
  not_when: "比べることが仕事の表や監視画面。割合の数字は使わず、主役が1つに見えるかで見る"
  pass_if: "その画面で見つけてほしいものを、5秒で指せる"
  check: human
- id: LAY-5
  title: "大事な機能を、隠さない"
  level: SHOULD
  evidence: B
  do: "よく使う機能は画面に直接出す。広い画面のメニューは上か左に置く。"
  values: [{name: "主な機能までの操作", value: "1回", basis: init}, {name: "主なメニュー(PC)", value: "上か左", basis: study}]
  use_when: "主な機能、終了、保存"
  not_when: "めったに使わない設定。まとめて奥に置いてよい"
  pass_if: "主な作業を、メニューを開かずに始められる"
  check: human
- id: LAY-6
  title: "入力欄は縦1列、説明は先に"
  level: SHOULD
  evidence: C
  do: "項目名を欄の上に置き、必須と書き方を入力前に示し、欄の幅を答えの長さに合わせる。"
  values: [{name: "項目名の位置", value: "欄の上", basis: study}, {name: "並び", value: "縦1列", basis: init}]
  use_when: "登録、申し込み、設定"
  not_when: "郵便番号と住所のように、続けて打つ短い欄は横に並べてよい"
  pass_if: "見える項目名の無い欄が0。必須が文字で書いてある"
  check: auto
- id: LAY-7
  title: "表は見出しを固定し、余白は控えめに"
  level: SHOULD
  evidence: C
  do: "縦に長い表は見出し行を固定する。縞模様は、速さではなく好みの問題として決める。"
  values: [{name: "見出し行", value: "固定", basis: study}, {name: "セルの上下余白(スマホ)", value: "8 CSS px", basis: init}]
  use_when: "スクロールする表"
  not_when: "5行以下の表"
  pass_if: "最後の行まで送っても、列の名前が見える"
  check: human
- id: LAY-8
  title: "幅640と1008で、列の数を替える"
  level: SHOULD
  evidence: S
  do: "640pxまでは1列、1007pxまでは2列、1008pxからは一覧と中身を左右に同時に出す。"
  values: [{name: "狭い", value: "〜640px 1列", basis: spec}, {name: "中", value: "641〜1007px 2列まで", basis: spec}, {name: "広い", value: "1008px〜 一覧と中身を同時に", basis: spec}]
  use_when: "一覧と中身がある画面"
  not_when: "1つだけ見て終わる画面。広くても1列でよい"
  pass_if: "幅390、768、1280で、列の数が替わる"
  check: human
```

## SHP 線と形

形と線で、分かれ目を示す。

```yaml
- id: SHP-1
  title: "押せる物は、塗りか枠で示す"
  level: MUST
  evidence: B
  do: "ボタンは塗りか枠、文中のリンクは下線、行全体が押せる一覧は枠か矢印か選択の印で示す。影、光、ぼかしは手がかりに数えない。"
  values: [{name: "ボタン", value: "塗りか枠(3:1以上)", basis: study}, {name: "文中のリンク", value: "下線", basis: init}, {name: "影・光・ぼかし", value: "手がかりに数えない", basis: study}]
  use_when: "すべての操作"
  not_when: "並びそのものが道具だと分かるナビとタブ。今の場所の印は要る"
  floor: "ボタンに3:1以上の塗りか枠、文中のリンクに下線がある"
  aim: "白黒の画面でも、押せる所を全部指せる"
  pass_if: "白黒の画面写真で、押せる所を全部指せる"
  check: auto+human
- id: SHP-2
  title: "角の丸みは、外側1つから計算する"
  level: TEST
  evidence: A
  do: "外側の丸みを1つ決め、内側は「外の丸み−余白」で出す。丸みでクリックが増えると期待しない。"
  values: [{name: "外側の丸み", value: "28 CSS px", basis: init}, {name: "内側の丸み", value: "calc(外−余白)", basis: init}, {name: "押す所", value: "両端が半円(999px)", basis: init}]
  use_when: "ボタン、カード、入力欄"
  not_when: "クリック率を上げる施策として角丸を提案すること"
  pass_if: "丸みが「外1つ、計算した内側、半円」のどれかに入る"
  check: human
- id: SHP-3
  title: "線の太さは3段階まで、順番は太さで示さない"
  level: SHOULD
  evidence: B
  do: "太さは1・2・4pxの倍々で使い、量や順位は長さや数字で示す。"
  values: [{name: "太さの段階", value: "1 / 2 / 4 CSS px", basis: init}]
  use_when: "罫線、枠、図の線"
  not_when: "地図のように、段階を凡例で説明できる図"
  pass_if: "使っている線の太さが3種類以内(操作中の枠を除く)"
  check: human
- id: SHP-4
  title: "区切りの線は、うすく"
  level: SHOULD
  evidence: B
  do: "グラフの目盛り線は黒の20%くらい。余白で区切れるなら線を引かない。"
  values: [{name: "目盛り線の濃さ", value: "黒の20%", basis: study}, {name: "使える幅", value: "10〜45%", basis: study}]
  use_when: "グラフの目盛り、表の罫線"
  not_when: "入力欄の枠。こちらは3:1が必要(COL-2)"
  pass_if: "線を消しても区切りが分かる所に、線がない"
  check: human
```

## INF 情報量と選択

減らすより、選びやすく。

```yaml
- id: INF-1
  title: "選択肢は、数より分け方で軽くする"
  level: SHOULD
  evidence: A
  do: "「7つまで」と数で切らず、意味で分け、よく選ばれるものを示す。"
  values: [{name: "ひと目で覚えさせる量", value: "4まとまりまで", basis: init}]
  use_when: "メニュー、商品、設定"
  not_when: "危険な選択や、違いを説明できない選択肢。減らす方がよい"
  pass_if: "前の画面の内容を、覚えていないと進めない所がない"
  check: human
- id: INF-2
  title: "ボタンには、押した結果を書く"
  level: SHOULD
  evidence: B
  do: "「OK」「はい」ではなく「保存して終了」のように、何が起きるかを書く。"
  values: [{name: "ボタンの文言", value: "動作と結果", basis: study}]
  use_when: "すべてのボタン、特に終了・削除・送信"
  not_when: "世界共通で通じる「閉じる」「戻る」"
  pass_if: "「OK」「はい」「送信」だけのボタンがない"
  check: auto
- id: INF-3
  title: "主役のボタンは、1画面に1つ"
  level: SHOULD
  evidence: X
  do: "目立つ塗りのボタンを1つにし、ほかは枠か文字だけにする。一番明るい物が、次に押す所になるようにする。"
  values: [{name: "塗りの主ボタン", value: "1画面に1つ", basis: init}]
  use_when: "決める、進む、送る画面"
  not_when: "同じ重さの選択を並べる画面。どれも目立たせない"
  pass_if: "主ボタンが1画面に1つ以下"
  check: auto+human
- id: INF-4
  title: "初心者には少しずつ、全体への道も残す"
  level: TEST
  evidence: C
  do: "最初は必要な機能だけを見せ、「すべて表示」をいつも同じ場所に置く。"
  values: [{name: "全機能への道", value: "常に表示", basis: init}]
  use_when: "機能の多い専門ソフト"
  not_when: "毎日使う熟練者が主な相手の画面"
  pass_if: "どの段階からでも、1回の操作で全機能を出せる"
  check: human
- id: INF-5
  title: "断る道を、同じ手間で用意する"
  level: MUST
  evidence: A
  do: "「同意」と「断る」は、同じ大きさ・同じ段数・はっきりした言葉で並べる。"
  values: [{name: "断るまでの操作数", value: "同意と同じ", basis: init}]
  use_when: "同意、購読、課金、通知の許可"
  not_when: "断ると危険が生じる警告。理由を書いて進ませない"
  floor: "断るボタンが同じ画面にあり、大きさが同意の9割以上"
  aim: "大きさも、塗りの強さも同じ"
  pass_if: "断るボタンが同じ画面にあり、大きさが同意の9割以上。見た目の強さが違えば理由がある"
  check: auto+human
```

## STA 状態と戻り道

言葉を読まなくても状態が分かり、戻れる。

```yaml
- id: STA-1
  title: "状態は、輪の形で見分ける"
  level: SHOULD
  evidence: X
  do: "生成中、同期中、完了、停止、承認待ち、待機、しないと決めた、の7つを、輪の切れ方で分ける。字も添える。"
  values: [{name: "状態の形", value: "7種類", basis: init}, {name: "輪の大きさ", value: "20 CSS px", basis: init}]
  use_when: "複数の仕事が並ぶ一覧"
  not_when: "状態が2つだけの画面。字で足りる"
  pass_if: "白黒にしても、7つの状態が違って見える"
  check: human
- id: STA-2
  title: "取り消せる操作は、確認より「元に戻す」"
  level: SHOULD
  evidence: X
  do: "始めた後、使った後、直した後に、元に戻すボタンを出す。確認の窓は、取り消せない操作だけに出す。"
  values: [{name: "元に戻す", value: "操作の直後から、次の操作まで", basis: init}, {name: "確認の窓", value: "取り消せない操作だけ", basis: init}]
  use_when: "採用、置き換え、並べ替え、削除(ごみ箱へ)"
  not_when: "送信、公開、支払い。取り消せないので先に確かめる"
  pass_if: "主な操作のあと、1回で元に戻せる"
  check: human
- id: STA-3
  title: "全部の機能を、キーだけで使えるようにする"
  level: MUST
  evidence: S
  do: "Tab、矢印、Enter、Escで、始める、選ぶ、決める、戻るの全部ができるようにする。"
  values: [{name: "キーで使える機能", value: "全部", basis: spec}, {name: "割り当て", value: "命令の入口 Ctrl K / ⌘K、選ぶ 矢印、決める Enter、戻る Esc", basis: reference}]
  use_when: "パソコンで使う画面すべて。スマホの画面も、部品はキーで動く作りにする"
  not_when: "手書きのように、線の道筋が中身になる操作"
  floor: "Tab、矢印、Enter、Escだけで、全部の機能を使える"
  aim: "命令の入口があり、割り当てが画面に書いてある"
  pass_if: "マウスに触らず、主な作業を最後までできる"
  check: human
- id: STA-4
  title: "説明は、初めて開いた時の1行だけにする"
  level: TEST
  evidence: X
  do: "使い方の説明文を画面に並べない。初めて開いた時に1行だけ出し、2回目からは出さない。"
  values: [{name: "説明の文", value: "初回に1行", basis: init}]
  use_when: "毎日使う専門家の画面"
  not_when: "初めての人、高齢者、お金や安全に関わる操作。説明を残す"
  pass_if: "専門家の画面で、2回目に説明文が0行"
  check: human
```

## MOV 動き

速さと緩急。動きで操作を遅らせない。

```yaml
- id: MOV-1
  title: "中身はすぐ入れ替え、動きは上に重ねる"
  level: SHOULD
  evidence: X
  do: "押した瞬間に中身を替え、動きはその上で見せる。動きが終わるまで次を押せない、を作らない。"
  values: [{name: "次を押せるまで", value: "0ms", basis: init}]
  use_when: "画面の切り替え、行の開閉"
  not_when: "生成のように、中身がまだ無い時"
  pass_if: "動きの途中で次のボタンを押しても、効く"
  check: human
- id: MOV-2
  title: "動きの時間と緩急は、表から取る"
  level: SHOULD
  evidence: S
  do: "時間は5つ、緩急は4つの決まった値だけを使い、その場で新しい秒数を作らない。ばねを使う時は、表の時間で99%まで届く強さにする。途中で押し直せる動きに使い、はずませるのは場所と形だけにする。"
  values: [{name: "押した反応", value: "83ms", basis: reference}, {name: "退く", value: "167ms", basis: reference}, {name: "色と濃さ", value: "200ms", basis: reference}, {name: "形と場所", value: "350ms", basis: reference}, {name: "大きな場面", value: "500ms", basis: reference}]
  use_when: "押した反応、行の開閉、画面の切り替え"
  not_when: "進み具合の繰り返し(光の帯は2800ms)"
  pass_if: "秒数が表の5つのどれかである。ばねは、表の時間で99%まで届く"
  check: human
- id: MOV-3
  title: "動き続ける物は、1画面に1つ"
  level: SHOULD
  evidence: X
  do: "生成中の光、進みの線など、動き続ける物は1つにする。並ぶ仕事の小さな輪は数えない。"
  values: [{name: "動き続ける面", value: "1つ", basis: init}]
  use_when: "待つ画面、見張る画面"
  not_when: "押した反応と、切り替えの動き。一度で終わるので数えない"
  pass_if: "3秒見て、動き続ける面が1つ"
  check: human
- id: MOV-4
  title: "1秒に3回を超えて光らせない"
  level: MUST
  evidence: S
  do: "点滅と明るさの行き来を、1秒に3回以下にする。"
  values: [{name: "明るさの行き来", value: "1秒に3回以下", basis: spec}]
  use_when: "生成中の光、知らせ、読み込み"
  not_when: "無し"
  floor: "1秒に3回以下"
  aim: "1秒に2回以下"
  pass_if: "同じ場所が1秒に何回明るくなるかの数がある"
  check: human
- id: MOV-5
  title: "待つ光は、静まりながら完成へつなげる"
  level: TEST
  evidence: X
  do: "生成中の光は、終わりに近づくほど静かにし、完成した物の形へつなぐ。進みは数字と線でも出す。"
  values: [{name: "静まり始め", value: "進み45%", basis: init}, {name: "完成への集まり", value: "900ms", basis: init}]
  use_when: "画像、音声、文章を作る10秒以上の待ち"
  not_when: "すぐ終わる処理"
  pass_if: "動きを減らす設定でも、進みが数字で分かる"
  check: human
  part: glow.js
- id: MOV-6
  title: "読み進めて棒をまとめても、今いる場所と戻り方を残す"
  level: TEST
  evidence: S
  do: "小さい画面で長く読む時だけ、下へ送ると上下の棒をまとめる。下の棒は消さず、今いる所の札を残す。少し戻す、端に着く、札を押す、のどれかで、すぐ元に戻す。"
  values: [{name: "まとまり始め", value: "下へ24px", basis: init}, {name: "戻り始め", value: "上へ8px", basis: init}, {name: "まとめてよい画面", value: "幅640px以下か、高さ500px以下", basis: init}]
  use_when: "記事、履歴、長い一覧など、読む事が主の画面"
  not_when: "広い画面。入力中、選んでいる途中、進み具合や止めるボタンを載せた棒。動きを減らす設定、キーボードで棒の中にいる時"
  pass_if: "まとまった状態で、今いる場所が言えて、1回の操作で棒が元に戻る"
  check: human
  part: move.js
```

## TIM 割り込みと待ち

邪魔をしない。止まったと思わせない。

```yaml
- id: TIM-1
  title: "作業の途中に、割り込まない"
  level: MUST
  evidence: C
  do: "お知らせは、保存や送信の直後など、作業の切れ目まで待って出す。"
  values: [{name: "割り込んでよい時", value: "手順の切れ目", basis: study}]
  use_when: "入力、編集、確認の途中"
  not_when: "火災や決済の失敗など、いま止めないと損が出るもの"
  floor: "入力中に、自動で開く画面がない"
  aim: "知らせは、保存や送信の直後に出す"
  pass_if: "入力中に、自動で開く画面がない"
  check: human
- id: TIM-2
  title: "待たせる間は、進み具合を言葉で見せる"
  level: TEST
  evidence: C
  do: "何をしているかを書き、長い待ちには経過か残りを添える。"
  values: [{name: "長い待ち(10秒〜)", value: "内容+経過か残り", basis: init}]
  use_when: "読み込み、書き出し、送信"
  not_when: "すぐ終わる処理。表示が一瞬ちらつく方が邪魔になる"
  pass_if: "止まったのか動いているのかを、10秒後に見て答えられる"
  check: human
- id: TIM-3
  title: "動きは、減らせるようにする"
  level: SHOULD
  evidence: S
  do: "端末の「動きを減らす」設定に従い、動きを止める。進み具合は、数字、線、段の名前で残す。"
  values: [{name: "prefers-reduced-motion", value: "従う", basis: spec}]
  use_when: "画面の切り替え、自動で動く飾り"
  not_when: "進み具合を示す最小限の動き"
  pass_if: "設定を切り替えると動きが止まり、同じ作業が最後までできる"
  check: human
```

## EVA 測り方

好みと成績を分けて測る。

```yaml
- id: EVA-1
  title: "「好き」と「できる」を分けて測る"
  level: MUST
  evidence: A
  do: "好みの質問と、作業の成功・誤り・時間を別々に記録し、食い違ったら作業の方を優先する。"
  values: [{name: "記録する項目", value: "成功、誤り、時間、好み", basis: init}]
  use_when: "案を選ぶとき、書体や配色を決めるとき"
  not_when: "印象そのものが目的の作品やブランドの表現"
  floor: "成功・誤り・時間・好みを、分けて記録してある"
  aim: "好みと成績が食い違ったら、成績で選ぶ"
  pass_if: "案を比べた表に、成功・誤り・時間・好みの4列がある(案が1つなら、4つを記録した結果がある)"
  check: human
- id: EVA-2
  title: "AIが作った画面は、人が作業して確かめる"
  level: MUST
  evidence: C
  do: "見た目と自動検査だけで合格にしない。主な作業を人が最後までやってみる。"
  values: [{name: "作業の確認", value: "公開前に必須", basis: init}]
  use_when: "AIが作った、または大きく直した画面"
  not_when: "文言だけの小さな修正"
  floor: "主な作業ごとに、人が試した日付と結果がある"
  aim: "使う人に近い人が、実機と使う場所で試す"
  pass_if: "主な作業ごとに、人が試した日付と結果がある"
  check: human
- id: EVA-3
  title: "合格の線は、作る前に決める"
  level: TEST
  evidence: X
  do: "成功率と誤りの合格線を、作り始める前に数字で書く。"
  values: [{name: "主な作業の成功率", value: "90%以上", basis: init}]
  use_when: "公開を判断するとき"
  not_when: "探索段階の試作"
  pass_if: "着手前の日付で、合格線が書いてある"
  check: human
```
