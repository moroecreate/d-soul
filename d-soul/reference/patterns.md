# D-Soul 骨格16と、足す型8

`limits` は、やりすぎの境目。動きを減らす設定では、位置と大きさを動かさず、すぐ入れ替える。全部の型で同じ。

## F01 大きな文字は1行だけ

大きな文字は、1画面に1行だけ。

```json
{"id": "F01", "kind": "骨格", "job": "知らせる", "items": "1つの事実", "scene": "昼に開いて、残っている仕事の数だけを知る", "values": [{"name": "大きい字の比", "value": "スマホ 本文の5.5倍、パソコン 16倍", "basis": "仮の値"}, {"name": "大きい字の数", "value": "1行、4字まで。5〜8字は、大きさを半分にして1行に収める", "basis": "仮の値"}, {"name": "下の一覧", "value": "3件まで", "basis": "仮の値"}], "motion": "動かさない", "use": "開いてすぐ、1つの事実を伝える画面", "avoid": "数字や項目を見比べる作業", "audience": "初めての人にも使える", "limits": {"読みにくい": "4字を超え、スマホで2行に割れた時", "重い": "下の一覧が5件を超えた時", "うるさい": "大きい行が2つになった時"}, "rules": ["COL-1 大きい字でも3:1以上", "CON-5 進むボタンを先に"]}
```

## F02 数字を主役にする

数字は1つだけ大きく。単位と内訳は小さく。

```json
{"id": "F02", "kind": "骨格", "job": "数を確かめる", "items": "1つの値と内訳3つまで", "scene": "今月の使用枠を見て、配分を変えるか決める", "values": [{"name": "数字の比", "value": "スマホ 本文の10.5倍、パソコン 20倍", "basis": "仮の値"}, {"name": "単位の大きさ", "value": "数字の約6分の1", "basis": "仮の値"}, {"name": "内訳", "value": "3つまで", "basis": "仮の値"}], "motion": "選んだ数字に、すぐ入れ替わる", "use": "進み、残り、点数を、ひと目で確かめる画面", "avoid": "数字の理由を考えさせる画面", "audience": "初めての人にも使える", "limits": {"読みにくい": "同じ大きさの数字が3つ並んだ時", "重い": "内訳が5つを超えた時", "うるさい": "数字が幅の9割を超え、単位が落ちた時"}, "rules": ["COL-3 棒の長さと数字の両方で示す", "INF-2 何の割合かを1文で書く"]}
```

## F03 余白で主役を作る

小さく置いて、周りを空ける。

```json
{"id": "F03", "kind": "骨格", "job": "1つを決める", "items": "1つのかたまり", "scene": "公開の直前に、手を止めて3つの事実を確かめる", "values": [{"name": "かたまりの幅", "value": "スマホ 320px、パソコン 416px", "basis": "仮の値"}, {"name": "2つのボタン", "value": "同じ大きさ、高さ56px", "basis": "参考", "why": "INF-5"}, {"name": "事実の数", "value": "3つまで", "basis": "仮の値"}], "motion": "決めると、同じ場所で結果に替わる", "use": "取り消せない操作の直前", "avoid": "項目を何度も行き来する作業", "audience": "初めての人にも使える", "limits": {"読みにくい": "幅が240pxを切り、事実が折れた時", "重い": "事実が5つを超えた時", "うるさい": "進む側だけを光らせた時"}, "rules": ["INF-5 断る道は同じ大きさ", "STA-2 取り消せるなら、この画面を出さず、元に戻すを使う"]}
```

## F04 格子を1点だけ破る

そろえた格子の中で、1つだけ大きくする。

```json
{"id": "F04", "kind": "骨格", "job": "多くの中から1つを見る", "items": "同じ物が7〜30", "scene": "12の見出し案から、1つを大きくして選ぶ", "values": [{"name": "破る大きさ", "value": "周りの3列ぶん", "basis": "仮の値"}, {"name": "破る数", "value": "1つ", "basis": "仮の値"}, {"name": "升の間", "value": "8px", "basis": "参考", "why": "TCH-2"}], "motion": "押した升が広がり、前の升が縮む", "use": "同じ物の中で、1つだけ詳しく見たい一覧", "avoid": "全部を同じ重さで比べる一覧", "audience": "慣れた人向け", "limits": {"読みにくい": "升の字が14pxを切った時", "重い": "升が30を超えた時", "うるさい": "破る物が3つになった時"}, "rules": ["SIG-4 押せる升には縁、開いた升には縁なし", "LAY-1 左端と上端をそろえる"]}
```

## F05 線だけで組む

太い線1本と細い線で分ける。面は使わない。

```json
{"id": "F05", "kind": "骨格", "job": "記録を確かめる", "items": "名前と値の組が4〜12", "scene": "本文の記録を開き、どの判断と資料で作ったかを確かめる", "values": [{"name": "太い線", "value": "4px", "basis": "仮の値"}, {"name": "細い線", "value": "1px", "basis": "仮の値"}, {"name": "行の上下", "value": "12px", "basis": "仮の値"}], "motion": "動かさない", "use": "記録、明細、設定", "avoid": "気持ちを動かしたい告知", "audience": "初めての人にも使える", "limits": {"読みにくい": "縦の線を足し、升目が主役になった時", "重い": "組が20を超えた時", "うるさい": "太い線が3本を超えた時"}, "rules": ["SHP-3 線の太さは3種類まで", "COL-2 入力欄の枠だけは3:1以上"]}
```

## F06 下に主役を置く

押す所を、親指の届く下に大きく置く。

```json
{"id": "F06", "kind": "骨格", "job": "同じ操作を繰り返す", "items": "操作1つと、控え3つまで", "scene": "AIの分け方を、1件ずつ、合っているか違うかで返す", "values": [{"name": "下の帯の高さ", "value": "スマホ 42%、パソコン 28%", "basis": "仮の値"}, {"name": "主役の高さ", "value": "帯いっぱい。56px以上", "basis": "参考", "why": "TCH-1"}], "motion": "返すと、次の1件が同じ場所に来る", "use": "同じ判断を続けて返す作業。片手で持つ時", "avoid": "パソコンで字を打つ画面", "audience": "初めての人にも使える", "limits": {"読みにくい": "帯が55%を超え、読む物が小さくなった時", "重い": "控えの操作が4つを超えた時", "うるさい": "返すたびに大きく光らせた時"}, "rules": ["TCH-4 スマホの主な操作は下側", "STA-2 1つ前に戻せる"]}
```

## F07 左の軸を1本通す

全部の文字の左端を、1本の縦線にそろえる。

```json
{"id": "F07", "kind": "骨格", "job": "文章と予定を読む", "items": "短い見出しと文の組", "scene": "1日の流れを追い、終わった所といまの所を確かめる", "values": [{"name": "軸の位置", "value": "スマホ 22%、パソコン 18%", "basis": "仮の値"}, {"name": "左端のずれ", "value": "0px", "basis": "仮の値"}, {"name": "いまの行", "value": "本文の1.5倍", "basis": "仮の値"}], "motion": "終えると、大きい行が次へ移る", "use": "予定、会議の流れ、手引き", "avoid": "同じ形の物が並ぶ一覧", "audience": "初めての人にも使える", "limits": {"読みにくい": "軸が右へ寄り、文が折れた時", "重い": "項目が15を超えた時", "うるさい": "軸の左に文を置いた時"}, "rules": ["TYP-3 文は40字以内で折り返す", "COL-3 終わりは印でも示す"]}
```

## F08 順番を背骨にする

順番を1本の線にし、いまの段だけを開く。

```json
{"id": "F08", "kind": "骨格", "job": "順に進める", "items": "3〜6段", "scene": "5段の仕事の、いまの段だけを開いて進める", "values": [{"name": "いまの段の字", "value": "スマホ 本文の2.6倍、パソコン 4倍", "basis": "仮の値"}, {"name": "段の数", "value": "3〜6", "basis": "仮の値"}, {"name": "背骨の太さ", "value": "2px", "basis": "仮の値"}], "motion": "次へ進めると、開く段が下へ移る", "use": "決まった順に進む作業", "avoid": "順番を飛ばせる作業", "audience": "初めての人にも使える", "limits": {"読みにくい": "いまの段の字が、ほかの1.5倍を切った時", "重い": "段が7つを超えた時", "うるさい": "全部の段を開いた時"}, "rules": ["COL-3 終わった段は、輪の形と言葉でも示す", "FRM-4 1つ前に戻れる"]}
```

## F09 2つに割って比べる

2つに割り、決めたい方を広くする。対等なら半分ずつ。

```json
{"id": "F09", "kind": "骨格", "job": "比べる", "items": "2つだけ", "scene": "前の版と今の版を並べ、どちらを使うか決める", "values": [{"name": "決めたい側の割合", "value": "60%", "basis": "仮の値"}, {"name": "対等な2つの時の割合", "value": "50%", "basis": "仮の値"}, {"name": "比べる数", "value": "2つ", "basis": "仮の値"}], "motion": "選んだ側に縁が出る", "use": "前と後、案と案", "avoid": "3つ以上を比べる画面", "audience": "初めての人にも使える", "limits": {"読みにくい": "前と後なのに半分ずつで、どちらを決めるか分からない時", "重い": "片方に5つ以上の数字を置いた時", "うるさい": "両方を光らせた時"}, "rules": ["INF-5 使う、使わないは同じ大きさ", "COL-3 変わった所は線でも示す"]}
```

## F10 1行だけ開く

詰めた一覧の中で、1行だけを大きく開く。

```json
{"id": "F10", "kind": "骨格", "job": "並ぶ件を1つずつ処理する", "items": "5〜30件のうち1件", "scene": "承認待ちの7件を並べたまま、1件ずつ返す", "values": [{"name": "閉じた行", "value": "44px(マウスだけなら36pxまで)", "basis": "仮の値", "why": "TCH-8"}, {"name": "開く行", "value": "1つ", "basis": "仮の値"}, {"name": "行の間", "value": "8px", "basis": "参考", "why": "TCH-2"}, {"name": "決めた直後に、次の押しを受けない時間", "value": "400ms", "basis": "仮の値"}], "motion": "返した行が縮み、次の行が開く", "use": "件を並べたまま、1件ずつ返す作業", "avoid": "どの行も同じように読む一覧", "audience": "慣れた人向け", "limits": {"読みにくい": "短い判断なのに、開いた行が画面の半分を超えた時。長い文を読む件は超えてよい", "重い": "30件を超えて並べた時", "うるさい": "2行を同時に開いた時"}, "rules": ["TCH-1 標準の行は44px以上", "SIG-4 終わった行は縁を消し、押せないと示す"]}
```

## F11 横の一覧と作業面

一覧は残る。選んだ名前が、作業面の題になる。

```json
{"id": "F11", "kind": "骨格", "job": "行き来して続ける", "items": "3〜50件と、その中身", "scene": "7つの作業面を行き来し、進み、履歴、次の操作を1画面で見る", "values": [{"name": "一覧の幅", "value": "264px", "basis": "仮の値"}, {"name": "行の高さ", "value": "56px(下限44px)", "basis": "参考", "why": "指針の押す所の下限"}, {"name": "選んだ行の印", "value": "面の明るさ+左の光3px", "basis": "計算", "why": "色を消しても明るさで分かる"}, {"name": "名前の移動", "value": "350ms", "basis": "参考", "why": "Material Design 3の公開値。位置の動き"}, {"name": "列の数", "value": "スマホ1、中2、広い画面3(一覧、中身、履歴と操作)", "basis": "仮の値"}, {"name": "字の比", "value": "14:16:18:24", "basis": "仮の値"}], "motion": "選んだ行の名前が、題の場所まで動く", "use": "1日に何度も行き来する仕事。複数の生成、下書き、調べもの", "avoid": "1回だけ通る画面。一覧が余計になる", "audience": "慣れた人向け。初めての人には一覧に件数を添える", "limits": {"読みにくい": "行が44pxを切った時", "重い": "一覧の全行に絵を付けた時", "うるさい": "行ごとに色を変えた時"}, "rules": ["TCH-1 行は44px以上", "TCH-7 上下の矢印で移り、選んだ所に印が残る", "TYP-5 字を200%にしても横にはみ出さない"]}
```

## F12 命令を打つ入口

場所を覚えなくても、打てば届く。

```json
{"id": "F12", "kind": "骨格", "job": "命じる", "items": "操作が10を超える道具", "scene": "1つの入口から、仕事を始める、止める、移る、記憶を探す", "values": [{"name": "開く鍵", "value": "Ctrl K / ⌘K", "basis": "参考", "why": "仕事用の画面で共通"}, {"name": "候補の数", "value": "5件まで", "basis": "仮の値"}, {"name": "行の高さ", "value": "60px。命令と、実行すると起きる事の2段", "basis": "仮の値"}, {"name": "入力の字", "value": "20px", "basis": "仮の値"}, {"name": "ぼかし", "value": "24px", "basis": "仮の値"}, {"name": "絞り込みの遅れ", "value": "0ms", "basis": "計算", "why": "端末の中で絞る"}], "motion": "打つほど下線の光が伸び、実行すると結果の箱に縮む", "use": "操作が10を超える道具。毎日使う人", "avoid": "初めて開いた画面。何を打つか分からない", "audience": "慣れた人向け。候補を先に見せるので、初めてでも選べる", "limits": {"読みにくい": "ぼかしが12pxを切り、後ろの字が見えた時", "重い": "ぼかしが40pxを超えた時", "うるさい": "候補が8件を超えた時"}, "rules": ["LAY-6 欄の上に名前が見える", "TCH-7 上下で選び、Enterで実行、Escで戻る", "実行した後に、元に戻せる"]}
```

## F13 暗い作業面

地を暗くし、選んだ所だけ後ろから照らす。

```json
{"id": "F13", "kind": "骨格", "job": "同じ物を見回る", "items": "同じ物が8〜40", "scene": "576件を12束に分けてAIに任せ、止まった束から確かめる", "values": [{"name": "地の段", "value": "4段 #0B0F13 #131A20 #1B242C #28343F", "basis": "仮の値"}, {"name": "光の広がり", "value": "升の2.6倍", "basis": "仮の値"}, {"name": "光の強さ", "value": "80%", "basis": "仮の値"}, {"name": "光の移動", "value": "350ms", "basis": "参考", "why": "Material Design 3の公開値。位置の動き"}, {"name": "升の間", "value": "8px", "basis": "参考", "why": "指針の間の下限"}, {"name": "升の中", "value": "状態の輪、件数、進みの線、自信", "basis": "仮の値"}], "motion": "選ぶと、光が升の裏を滑って移る", "use": "数が並ぶ画面を長く見る仕事。まとめて動かす処理、採点、記録", "avoid": "明るい屋外。明るい地に替える", "audience": "慣れた人向け", "limits": {"読みにくい": "地を真っ黒にし、字を真っ白にした時", "重い": "升ごとに光を付けた時", "うるさい": "光が隣の升の字より強い時"}, "rules": ["COL-1 升の中は不透明。光は升の間からだけ漏れる", "COL-3 止まった束は、輪の形と数字で出す", "明るい地の設定でも同じ役の色で動く"]}
```

## F14 並んで走る仕事

走っている物は細く、呼んでいる物だけ光で囲む。

```json
{"id": "F14", "kind": "骨格", "job": "並ぶ仕事を見張る", "items": "同時に動く仕事が2〜12", "scene": "8つの仕事を同時に走らせ、返事を待つ1件にだけ答える", "values": [{"name": "囲む光の強さ", "value": "32%", "basis": "仮の値"}, {"name": "囲む光のぼかし", "value": "16px", "basis": "仮の値"}, {"name": "進みの線", "value": "6px", "basis": "仮の値"}, {"name": "呼ぶ仕事", "value": "1画面に1つ", "basis": "計算", "why": "主役が1つの決まりから"}, {"name": "列の間", "value": "8px", "basis": "参考", "why": "指針の間の下限"}], "motion": "答えると、呼んでいた仕事が列に加わって走り出す", "use": "複数の仕事をAIに同時に頼む時", "avoid": "仕事が1つの時。生成中の波を使う", "audience": "慣れた人向け", "limits": {"読みにくい": "走る仕事の途中経過を全部出した時", "重い": "進みの線を全部光らせた時", "うるさい": "光で囲む仕事が2つになった時"}, "rules": ["INF-3 主役のボタンは1つ", "COL-3 進みは線の長さと数の両方", "TIM-3 光は動かない"]}
```

## F15 提案を受ける・戻す

AIの直しは、理由と並べ、同じ大きさの選択で受ける。

```json
{"id": "F15", "kind": "骨格", "job": "AIの直しを決める", "items": "直しが2つ以上", "scene": "AIが出した4つの直しを、使う、使わない、直させるの3つで決める", "values": [{"name": "3つのボタン", "value": "同じ高さ56px、同じ枠2px", "basis": "参考", "why": "指針の断る道"}, {"name": "行の開閉", "value": "350ms", "basis": "参考", "why": "Material Design 3の公開値。位置の動き"}, {"name": "使った印の光", "value": "700ms、1回だけ", "basis": "仮の値"}, {"name": "直させた時", "value": "その行だけ生成中の輪になり、次の案で戻ってくる", "basis": "仮の値"}, {"name": "前と後", "value": "前は取り消し線、後は18pxの太字", "basis": "仮の値"}], "motion": "決めた行が縮み、次の行が開く。使った行の縁を光が渡る", "use": "AIが複数の直しを出し、人が決める時", "avoid": "直しが1つだけの時。その場で直す", "audience": "初めての人にも使える", "limits": {"読みにくい": "前と後を、離れた所に置いた時", "重い": "1件ごとに確認の窓を出した時", "うるさい": "使う方だけを大きく光らせた時"}, "rules": ["INF-5 使うと使わないは、同じ大きさ、同じ強さ", "決めた後も、1つずつ元に戻せる", "COL-3 取り消し線があるので、色が無くても前後が分かる"]}
```

## F16 生成中の波

点の明るさだけがうねる。静まるほど、完成が近い。

```json
{"id": "F16", "kind": "骨格", "job": "待つ", "items": "10秒以上の生成1つ", "scene": "画像、音声、文章を生成し、できあがるまでを見守る", "values": [{"name": "点の間", "value": "7px(広い画面は8px)", "basis": "仮の値"}, {"name": "点の大きさ", "value": "1.2〜3.7px。明るいほど大きい", "basis": "仮の値"}, {"name": "色のずれ", "value": "赤、緑、青を13px分ずつずらして光らせ、1.5pxずらして置く", "basis": "仮の値"}, {"name": "光の帯が渡る時間", "value": "2800ms。斜め35度", "basis": "仮の値"}, {"name": "帯の形", "value": "前の縁7%で立ち上がり、後ろ60%かけて薄れる", "basis": "参考", "why": "Googleの公式記事にある、光の見せ方。前の縁が濃い"}, {"name": "静まり方", "value": "進み45%から100%で、うねりを80%減らし、速さを60%落とす", "basis": "仮の値"}, {"name": "色が決まる順", "value": "進み34%から90%で、点が1つずつ完成形の色になる", "basis": "仮の値"}, {"name": "集まる時間", "value": "900ms", "basis": "仮の値"}, {"name": "同じ所の明滅", "value": "どの1秒でも1.5回以下、平均0.4回", "basis": "計算", "why": "指針の上限は1秒に3回。点の場の式で20秒分を測った"}, {"name": "出し始め", "value": "1秒を超える仕事だけ", "basis": "参考", "why": "Microsoftの公式の指針にある、待ち時間の考え方"}, {"name": "WebGLが使えない時", "value": "同じ式を2Dで描く。点は1つおき。1コマに8msを超えたら、1コマおきに減らす", "basis": "仮の値"}], "motion": "点の光が流れて干渉し、静まり、点そのものが完成した物の場所へ集まる", "use": "3秒から数分かかる生成。画像、音声、長い文章", "avoid": "1秒で終わる仕事。光る前に終わる", "audience": "初めての人にも使える。進みの数字と止めるボタンがある", "limits": {"読みにくい": "点の上に字を直接置いた時", "重い": "1画面で点の場が2か所ある時", "うるさい": "帯が2秒より速く渡る時"}, "rules": ["TIM-2 進みを数字と段階の名前でも出し、いつでも止められる", "TIM-3 動きを減らす設定では、点の場を出さず、進みの線と4つの段階に替わる", "COL-1 点の上に字は0。数字と操作は全部、面の外", "1秒に3回を超える明滅は無い"]}
```

## A01 ガラスの操作層

透けるのは操作だけ。中身は止めずに見せる。

```json
{"id": "A01", "kind": "足す型", "job": "中身の上に操作を浮かせる", "items": "", "scene": "仕事が次々に出す成果を流し読みし、良い物を採用する", "values": [{"name": "透け具合(塗りの濃さ)", "value": "62%", "basis": "計算", "why": "後ろが何色でも字が4.5:1を割らない濃さに、余裕を足した"}, {"name": "ぼかし", "value": "24px", "basis": "仮の値"}, {"name": "後ろの明るさの上限", "value": "60%", "basis": "計算", "why": "後ろが真っ白でも字が読める上限"}, {"name": "彩度", "value": "1.6倍", "basis": "仮の値"}, {"name": "箱の変形", "value": "350ms (.27,1.06,.18,1)", "basis": "参考", "why": "Material Design 3の公開値。位置の動き"}, {"name": "字の比", "value": "14:16", "basis": "参考", "why": "指針の下限14pxから"}], "motion": "採用すると、操作の箱が次の操作の箱へ形を変える", "use": "成果の流れ、長い記録、地図など、中身を止めずに操作したい画面", "avoid": "ガラスの下の字も同時に読ませたい画面。下は色しか見えない", "audience": "初めての人にも使える。押す所に必ず字があるため", "limits": {"読みにくい": "塗りが51%を切り、補足の字が4.5:1を割った時", "重い": "ガラスが1画面に3枚を超えた時", "うるさい": "ガラスの上にガラスを重ねた時"}, "rules": ["COL-1 字の対比は、後ろが白でも黒でも4.5:1以上", "COL-2 押す所の枠は3:1以上", "TIM-3 動きを減らす設定では、変形せず入れ替わる", "透けを減らす設定では、不透明な面と枠になる"]}
```

## A02 光のグラデーションの面

光の量が、進み具合を表す。

```json
{"id": "A02", "kind": "足す型", "job": "1つの数を光の量で見せる", "items": "", "scene": "25案をまとめて作る仕事の、進みと残り枠を見張る", "values": [{"name": "光の色の段", "value": "5色(紺、青、水、淡い朱、朱)", "basis": "仮の値"}, {"name": "昇る速さ", "value": "1000ms (0,0,0,1)", "basis": "仮の値"}, {"name": "ゆらぎの周期", "value": "14秒", "basis": "仮の値"}, {"name": "字の比", "value": "14:88(パソコンは14:104)", "basis": "仮の値"}, {"name": "光に重なる字", "value": "0文字", "basis": "計算", "why": "字は光の外かガラスの上だけ"}], "motion": "1案できるたびに、下から光が昇る", "use": "まとめて作る仕事の進み、使用枠の残りなど、主役の数が1つの画面", "avoid": "主役の数が3つ以上ある画面。どれの光か分からない", "audience": "初めての人にも使える", "limits": {"読みにくい": "光の上に字を直接置いた時", "重い": "光の面が画面の7割を超え、常に動く時", "うるさい": "ゆらぎの周期が8秒より短い時"}, "rules": ["COL-1 数字と一覧は暗い地の上", "COL-3 残りは数字でも出す。光だけに頼らない", "TIM-3 動きを減らす設定では、光の高さだけが変わる"]}
```

## A03 同心の形

内側の丸みは、外側の丸みから余白を引く。

```json
{"id": "A03", "kind": "足す型", "job": "入れ子の面を作る", "items": "", "scene": "AIが求めた公開の中身、届く先、戻し方を確かめて、承認する", "values": [{"name": "外の丸み", "value": "44px", "basis": "仮の値"}, {"name": "余白", "value": "10px", "basis": "仮の値"}, {"name": "中の丸み", "value": "44−10=34px", "basis": "計算", "why": "外−余白"}, {"name": "さらに中", "value": "34−5=29px", "basis": "計算", "why": "外−余白−余白"}, {"name": "広がる時間", "value": "350ms", "basis": "参考", "why": "Material Design 3の公開値。位置の動き"}, {"name": "承認する、しない", "value": "同じ大きさ、同じ枠2px", "basis": "参考", "why": "指針の断る道"}], "motion": "承認の小さな札が、そのまま確かめる箱へ広がる", "use": "入れ子の箱すべて。角の余白がそろう", "avoid": "余白が丸みより大きい時。計算が0以下になる", "audience": "誰にも使える", "limits": {"読みにくい": "丸みが字に食い込んだ時", "重い": "入れ子が4段を超えた時", "うるさい": "計算からのずれが2pxを超えた時"}, "rules": ["INF-5 承認する、しないは、同じ大きさ、同じ強さ", "SHP-2 外側の丸み1つから、内側を計算する", "TCH-1 中の選ぶ所も44px以上", "CSSは calc() で書き、数を手で打たない"]}
```

## A04 形が変わってつながる遷移

押した札が、そのまま次の画面の主役になる。

```json
{"id": "A04", "kind": "足す型", "job": "押した物を開く", "items": "", "scene": "過去の判断の一覧から1件を開き、理由と根拠を読む", "values": [{"name": "変形", "value": "350ms (.27,1.06,.18,1)", "basis": "参考", "why": "Material Design 3の公開値。位置の動き"}, {"name": "前の画面が消える", "value": "面は167ms、字は83ms", "basis": "参考", "why": "Windowsアプリ指針の公開値。退場と、一番短い段"}, {"name": "題の字", "value": "17pxから24pxへ、同じ350msで動く", "basis": "仮の値"}, {"name": "次の部品が入る", "value": "30msずつずらして14px上がる", "basis": "仮の値"}, {"name": "押せるまで", "value": "0ms", "basis": "計算", "why": "中身は先に入れ替え、動きは上に重ねるだけ"}, {"name": "密度", "value": "スマホ2列、パソコン4列。間12px", "basis": "仮の値"}], "motion": "札が判断の面へ広がり、題の字が題の場所まで動く", "use": "一覧から1件を開く、すべての画面", "avoid": "離れた用件へ飛ぶ移動。つながりがうそになる", "audience": "初めての人にも使える", "limits": {"読みにくい": "動く板に、題のほかの文を載せた時", "重い": "500msを超え、待たされる時", "うるさい": "2つ以上の板が同時に動く時"}, "rules": ["TIM-3 動きを減らす設定では、すぐ入れ替わる", "TCH-1 札は全体が押せる。44px以上", "戻るボタンとEscで、元の札へ戻る"]}
```

## A05 浮く道具箱

道具は、押した所から出て、そこへ戻る。

```json
{"id": "A05", "kind": "足す型", "job": "その場で直させる", "items": "", "scene": "AIの下書きで気になる文を押し、その場で直させる", "values": [{"name": "出始めの大きさ", "value": "12%", "basis": "仮の値"}, {"name": "出る時間", "value": "350ms", "basis": "参考", "why": "Material Design 3の公開値。位置の動き"}, {"name": "中の部品", "value": "40msずつずらす", "basis": "仮の値"}, {"name": "箱の幅", "value": "368px、スマホは画面の幅", "basis": "仮の値"}, {"name": "印の大きさ", "value": "44px", "basis": "参考", "why": "指針の押す所の下限"}], "motion": "押した印から箱が広がり、閉じると印へ戻る", "use": "文章、画像、表の上で、その場所に対して操作する時", "avoid": "場所と関係の無い設定", "audience": "初めての人にも使える。閉じるボタンがある", "limits": {"読みにくい": "箱が、指している所を隠した時", "重い": "箱を2つ開けたままにした時", "うるさい": "出始めが60%を超え、出どころが分からない時"}, "rules": ["TCH-1 印は44px以上", "閉じるボタンとEscの両方", "COL-1 ガラスの上の字は4.5:1以上"]}
```

## A06 層の奥行き

来た道が、上に重なって残る。

```json
{"id": "A06", "kind": "足す型", "job": "理由へ降りる", "items": "", "scene": "記憶から判断へ、判断から根拠へと降りて、昔の理由を確かめる", "values": [{"name": "奥へ行くごとの縮み", "value": "5.5%", "basis": "計算", "why": "2つ奥の見出しも14pxを割らない"}, {"name": "ずれ", "value": "64px", "basis": "計算", "why": "奥の見出しに44px以上残す"}, {"name": "入る", "value": "350ms (0,0,0,1)", "basis": "参考", "why": "Windowsアプリ指針の公開値。入場"}, {"name": "出る", "value": "167ms (1,0,1,1)", "basis": "参考", "why": "Windowsアプリ指針の公開値。退場"}, {"name": "層の数", "value": "3枚まで", "basis": "仮の値"}], "motion": "開くと前の層が奥へ下がり、戻ると手前へ来る", "use": "記憶、判断、根拠のように、入れ子の記録", "avoid": "4段を超える深さ。命令の入口を使う", "audience": "初めての人にも使える。来た道が字で見える", "limits": {"読みにくい": "縮みが6%を超え、奥の字が小さくなった時", "重い": "奥の層まで動かし続けた時", "うるさい": "影を全部の層に濃く付けた時"}, "rules": ["TYP-1 奥の見出しも14px以上", "TCH-1 奥の見出しは押せて、44px以上", "Escで1つ手前へ"]}
```

## A07 流れる文字

書けた所から、青から白へ乾く。

```json
{"id": "A07", "kind": "足す型", "job": "文章ができるそばから見せる", "items": "", "scene": "調べものの答えを書けた所から読み、根拠と経過を横で確かめる", "values": [{"name": "まとまりの間隔", "value": "45ms", "basis": "計算", "why": "1秒に約110字。読む速さの約15倍"}, {"name": "1まとまりの定まり方", "value": "320ms、ぼかし5pxから0", "basis": "仮の値"}, {"name": "行の長さ", "value": "34字まで", "basis": "参考", "why": "指針の読みやすい行"}, {"name": "行間", "value": "1.8", "basis": "参考", "why": "指針の本文の行間"}, {"name": "字の比", "value": "14:17:20", "basis": "仮の値"}], "motion": "言葉のまとまりごとに、にじみから定まる", "use": "3行を超える答え。先頭から読み始められる", "avoid": "数字1つの答え。流す意味が無い", "audience": "初めての人にも使える。止めるボタンがある", "limits": {"読みにくい": "1字ずつ跳ねる動きにした時", "重い": "1秒に7.5字を切り、読む方が待つ時", "うるさい": "書き終えた文が動き続ける時"}, "rules": ["COL-1 定まった後の字は本文の対比", "TIM-2 途中で止められ、続きも書ける", "TIM-3 動きを減らす設定では、段落ごとに出る"]}
```

## A08 状態の気配

輪の形で、7つの状態が分かる。

```json
{"id": "A08", "kind": "足す型", "job": "6つの状態を見分ける", "items": "", "scene": "7つの仕事の状態を見分け、選んだ仕事の数字、履歴、次の操作を見る", "values": [{"name": "状態の数", "value": "6つ。生成中、同期中、完了、停止、承認待ち、待機", "basis": "仮の値"}, {"name": "生成中", "value": "切れた輪が1.1秒で1周", "basis": "仮の値"}, {"name": "同期中", "value": "2つの弧が2.2秒で1周", "basis": "仮の値"}, {"name": "形の変化", "value": "350ms", "basis": "参考", "why": "Material Design 3の公開値。位置の動き"}, {"name": "小さい輪", "value": "20px、線2.5px", "basis": "仮の値"}, {"name": "大きい輪", "value": "64px(パソコンは88px)", "basis": "仮の値"}], "motion": "輪の切れ方が変わり、次の状態の形になる", "use": "多くの物が、別々の状態で並ぶ画面", "avoid": "状態が2つしか無い画面。印と字で足りる", "audience": "慣れた人向け。字を添えれば初めての人にも使える", "limits": {"読みにくい": "形を変えず、色だけ替えた時", "重い": "回る輪が1画面に8つを超えた時", "うるさい": "1周が700msを切った時"}, "rules": ["COL-3 色を消しても輪の形で分かる", "ICO-1 状態は字でも読める", "TIM-3 動きを減らす設定でも、切れ方の違いが残る"]}
```

## 波(F16)の作り方

波の絵は描かない。暗い面に点を7px(広い画面は8px)の間で並べ、点の明るさと色だけを、重なり合う3つの波の場でうねらせる。進みが45%を超えると静まり、終わると点が完成した物の場所へ集まる。点の上に字を置かない。進みは、数字と段の名前でも出す。同じ点が明るくなるのは、1秒に3回まで(MOV-4)。

動く物の全体は、リポジトリの `src/site/field.js` にある。下は、光の場の式。

```js
/* 光の点の場。暗い面に細かい点を並べ、点の明るさと色だけを波の場でうねらせる。輪郭のある波は描かない。
   終わりに近づくと点が静まり、1つずつ完成形の色に決まり、最後に点そのものが完成した物の場所へ集まる */
const FL=[.82,.572];
/* 1点の明るさ。p=位置(100pxを1とする)、t=秒、x=帯の位置(0〜1)、k=静まり具合。WebGLの式と同じ */
const lumAt=(px,py,t,ph,L,k)=>{const qx=px+.55*Math.sin(py*1.1+t*.31),qy=py+.55*Math.cos(px*.9-t*.27),
 w=(Math.sin(qx*2.1+qy*1.3+t*.9)+Math.sin(-qx*1.4+qy*2.3-t*.7)+Math.sin(Math.hypot(qx-1.6,qy-2.2)*3.1-t*1.1))/3,
 a=(.5+.5*w)**2,fine=.5+.5*Math.sin(px*7.3+t*.6+2*w)*Math.sin(py*6.1-t*.5-1.5*w),dark=sst(-.75,.45,Math.sin(px*.8-t*.35+1.3*Math.sin(py*.7+t*.2))+.4*w),
 z=(px*FL[0]+py*FL[1])/L-ph+.07*w,x=z-Math.floor(z),b=sst(.22,.9,x)**1.6*(1-sst(.9,1,x));
 const l=dark*(.14+.62*a*(.5+.5*fine))+b*(.34+.72*a*(.6+.4*fine));return l+(.17+.16*a-l)*k*.8};
const VS=`precision highp float;attribute vec2 a;attribute vec4 b;attribute vec4 c;uniform vec2 R;uniform float T,H,L,K,P,M,D,C,G,Q;varying vec4 v;varying float s;
float ss(float a,float b,float x){return smoothstep(a,b,x);}
float lum(vec2 p){vec2 q=p+.55*vec2(sin(p.y*1.1+T*.31),cos(p.x*.9-T*.27));float w=(sin(q.x*2.1+q.y*1.3+T*.9)+sin(-q.x*1.4+q.y*2.3-T*.7)+sin(length(q-vec2(1.6,2.2))*3.1-T*1.1))/3.;float a=pow(.5+.5*w,2.);float f=.5+.5*sin(p.x*7.3+T*.6+2.*w)*sin(p.y*6.1-T*.5-1.5*w);float d=ss(-.75,.45,sin(p.x*.8-T*.35+1.3*sin(p.y*.7+T*.2))+.4*w);float x=fract(dot(p,vec2(.82,.572))/L-H+.07*w);float e=pow(ss(.22,.9,x),1.6)*(1.-ss(.9,1.,x));float l=d*(.14+.62*a*(.5+.5*f))+e*(.34+.72*a*(.6+.4*f));return mix(l,.17+.16*a,K*.8);}
void main(){vec2 o=vec2(.82,.572)*C;float l=lum((a+o*13.*(1.-K*.6))/100.);float g=c.a<0.?0.:ss(c.a-.1,c.a+.04,P);float m=clamp((M*1.35-b.w*.35),0.,1.);m=m*m*(3.-2.*m);float ch=C<-.5?c.r:C>.5?c.b:c.g;float base=l*(C<-.5?.86:C>.5?1.1:.95);float lit=mix(base,ch*(.8+.3*l)+.05,g);lit=mix(lit,ch,m)*(1.-m);if(G>1.5)lit=1.;vec2 z=mix(a+o*1.5*(1.-g),b.xy,m);float sz=mix(1.2+2.5*sqrt(clamp(mix(base,ch,g),0.,1.)),b.z,m);if(G>.5&&G<1.5){sz=60.;lit=base*.085*(1.-g*.7)*(1.-m);}
gl_Position=vec4(z/R*2.-1.,0.,1.);gl_Position.y*=-1.;gl_PointSize=sz*D;v=vec4(C<-.5?lit:0.,C>.5||C<-.5?0.:lit,C>.5?lit:0.,m);if(G>.5)v.rgb=vec3(.55,.8,1.)*lit;if(G>1.5)v.rgb=c.rgb*m;s=G;}`;
const FS=`precision mediump float;varying vec4 v;varying float s;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);float q=mix(1.-smoothstep(.55,1.,r),1.,step(.96,v.a));float k=s>1.5?q:s>.5?pow(max(0.,1.-r),2.):q;gl_FragColor=vec4(v.rgb*k,s>1.5?k*v.a:0.);}`;
```

## 波の代わりの、縁の光(F16)

F16の標準は、こちら。点の波は、絵が点から出来上がる見せ方を作り込む時だけ。光を使う時は、`now` の中の `card` を `glow.js` の光で包む。波と光は、両方は出さない(MOV-3)。付ける条件と書き方は、`SKILL.md` の4の章の「生成中の光」。

## 形が変わってつながる動き(A04)の作り方

中身は押した瞬間に入れ替え、前の箱と同じ `data-m` を持つ板だけを重ねて動かす。途中でも次を押せる。動く物の全体は、リポジトリの `src/site/run.js` にある。途中で閉じる、指で引いて戻す、まで要る時は、自分で書かずに `move.js` を使う。書き方は、`SKILL.md` の4の章の「つながる動き」。

```js
 /* 形が変わってつながる: 前の箱と後の箱の位置を測り、1枚の板を動かす */
 go(set,m,back){const h=this.host,H=h.getBoundingClientRect(),q=k=>k==null?null:h.querySelector(`[data-m="${k}"]`),A=q(m),ra=A?.getBoundingClientRect(),gl=A?.classList.contains("gl"),tA=A?.querySelector("[data-t]"),tr=tA&&(()=>{const n=document.createRange();n.selectNodeContents(tA);return n.getBoundingClientRect()})(),tz=tA&&parseFloat(getComputedStyle(tA).fontSize),old=A&&{r:getComputedStyle(A).borderTopLeftRadius,bg:getComputedStyle(A).backgroundColor,html:gl?"":A.innerHTML},g=this.v().cloneNode(true),sc=this.$(".feed")?.scrollTop;
  Object.assign(this.st,set);this.draw();if(sc)this.$(".feed").scrollTop=sc;if(still()){this.focus();return}
  const D=ms("--t-move"),mv=cssv("--e-move");
  if(!gl){g.className+=" ghost";g.inert=true;g.setAttribute("aria-hidden","true");g.removeAttribute("data-view");g.querySelectorAll("input[id],label[for]").forEach(x=>{x.removeAttribute("id");x.removeAttribute("for")});if(m!=null){const z=g.querySelector(`[data-m="${m}"]`);if(z)z.style.visibility="hidden"}g.querySelectorAll("[data-m]").forEach(x=>x.removeAttribute("data-m"));h.append(g);g.querySelectorAll("h1,h2,h3,p,dl,ol,ul,button,header,table,.jl").forEach(x=>x.animate([{opacity:1},{opacity:0}],{duration:ms("--t-tap"),easing:"linear",fill:"both"}));g.animate([{opacity:1,transform:"none"},{opacity:0,transform:back?"scale(1.02)":"scale(.98)"}],{duration:ms("--t-out"),easing:"linear",fill:"both"}).onfinish=()=>g.remove()}
  const B=q(m);if(A&&B){const rb=B.getBoundingClientRect(),r2=getComputedStyle(B).borderTopLeftRadius;
   if(gl){B.classList.add("mv");B.animate([{width:ra.width+"px",height:ra.height+"px",borderRadius:old.r},{width:rb.width+"px",height:rb.height+"px",borderRadius:r2}],{duration:D,easing:mv}).onfinish=()=>B.classList.remove("mv");clear([...B.children],{at:10,gap:16})}
   else{const s=document.createElement("div");const bare=A.dataset.bare!=null;s.className="shell";if(bare)s.style.background=old.bg;else s.innerHTML=old.html;h.append(s);const box=(r,c)=>({left:r.left-H.left+"px",top:r.top-H.top+"px",width:r.width+"px",height:r.height+"px",borderRadius:c});
    const tB=tr&&B.querySelector("[data-t]");let fly;if(tB){const c=getComputedStyle(tB),n=document.createRange();n.selectNodeContents(tB);const t=n.getBoundingClientRect(),k=tz/parseFloat(c.fontSize);fly=document.createElement("div");fly.className="fly";fly.setAttribute("aria-hidden","true");fly.textContent=tB.textContent;Object.assign(fly.style,{left:t.left-H.left+"px",top:t.top-H.top+"px",width:t.width+2+"px",font:c.font,color:c.color});h.append(fly);fly.animate([{transform:`translate(${tr.left-t.left}px,${tr.top-t.top}px) scale(${k})`},{transform:"none"}],{duration:D,easing:mv,fill:"both"})}
    B.style.visibility="hidden";s.animate([box(ra,old.r),box(rb,r2)],{duration:D,easing:mv,fill:"both"}).onfinish=()=>{s.remove();fly?.remove();B.style.visibility="";if(bare)clear([...B.children].filter(x=>x!==tB&&!x.contains(tB)),{at:0,gap:24})}}}
  rise([...this.v().querySelectorAll(".en>*")]);this.focus()}
```
