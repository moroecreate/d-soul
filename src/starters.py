# 骨格ごとの、そのまま動くひな形。部品セットの名前だけで組む。中身の文は作り話
def ring(s,t=''): return f'<svg class="ring" data-s="{s}" viewBox="0 0 24 24" aria-hidden="true"><circle class="c1" cx="12" cy="12" r="9" pathLength="100"/><circle class="c2" cx="12" cy="12"/><path d="M12 7.5v5M12 16.2v.1"/></svg>'+(f'<span>{t}</span>' if t else '')
st=lambda s,t:f'<span class="state">{ring(s,t)}</span>'
btn=lambda t,m=0,x='':f'<button type="button" class="btn{" btn--main" if m else ""}"{" data-priority=main" if m else ""}{x}>{t}</button>'
acts=lambda *b:'<div class="acts">'+''.join(b)+'</div>'
choice=lambda a,b:f'<div class="choice">{btn(a,0," data-choice=accept")}{btn(b,0," data-choice=decline")}</div>'
row=lambda s,t,r='',cur=0:f'<li><button type="button" class="rowb"{" aria-current=true" if cur else ""}>{ring(s)}<span>{t}</span><span class="sub num">{r}</span></button></li>'
rows=lambda *x:'<ul class="rows">'+''.join(x)+'</ul>'
line=lambda s,t,r='':f'<li class="line">{ring(s)}<span>{t}</span><span class="sub num">{r}</span></li>'
stats=lambda *x:'<dl class="stats">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in x)+'</dl>'
pairs=lambda *x:'<dl class="pairs">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in x)+'</dl>'
bar=lambda v,n:f'<div class="bar" style="--v:{v}" role="progressbar" aria-label="{n}" aria-valuenow="{v}" aria-valuemin="0" aria-valuemax="100"><i></i></div>'
JOB=[('run','表紙の画像','62%'),('run','第12回の音声','7分'),('wait','本文の直し','5件'),('stop','英語版の翻訳','3段落'),('done','見出しの案','9:20'),('done','朝のまとめ','8:05')]
C={
'F01':dict(say='<p class="sub">今日の残り</p><h1 class="say">あと3件</h1>',act=acts(btn('最初の1件を開く',1)),list='<ul>'+line('wait','本文の直し','5分')+line('stop','英語版の翻訳','3分')+line('run','表紙の画像','自動')+'</ul>'),
'F02':dict(value='<h1>今月の使用枠</h1><p class="big">68<small>%</small></p><p>1,000のうち680を使いました。残りは12日です。</p>',parts=stats(('文章','310'),('画像','250'),('音声','120')),act=acts(btn('配分を変える',1),btn('内訳を見る'))),
'F03':dict(box='<h1>料金ページを公開しますか</h1><p>公開すると、すぐに誰でも見られます。</p>'+pairs(('直した所','3か所'),('価格','変わらない'),('戻す方法','前の版を出し直す'))+choice('公開する','公開しない')),
'F04':dict(head='<h1>見出しの案 <span class="sub num">8件</span></h1>',grid='<ul class="cells">'+''.join(row('none',t,n) for t,n in [('3分で分かる、秋の新作','93'),('片手で持てる秋','81')])+'<li class="open"><h2>秋は、軽さで選ぶ</h2><p>言い切る形。前の号より字数が4割少ない。</p>'+stats(('評価','88'),('字数','9'))+acts(btn('この案を使う',1))+'</li>'+''.join(row('none',t,n) for t,n in [('青だけ、10日早い','96'),('軽い。だから続く','84'),('7色から選べる','66'),('今年は青が主役','79'),('秋の道具、軽く','69')])+'</ul>'),
'F05':dict(head='<h1>本文の記録</h1><p class="sub">版7 9:42</p>',records=pairs(('使った資料','発表資料 12ページ、読者の声 40件'),('言い切った所','3か所。根拠は資料の4ページ'),('確かめた数字','6個のうち6個'),('使った枠','18'),('直した人','自分が2回、AIが5回')),act='<div class="acts" data-nomain="読むだけの画面">'+btn('前の版と比べる')+btn('記録を書き出す')+'</div>'),
'F06':dict(now='<div class="card"><p class="sub">分け方の確認</p><h1>「返金はいつですか」</h1><p>AIの案は「料金」。日付を答えればよい、という理由です。</p></div>',act='<div class="choice" data-nomain="合っているか違うかを、同じ重さで選ぶ">'+btn('合っている')+btn('違う')+'</div>'+acts(btn('あとで見る')),log='<h2>済んだ数</h2>'+stats(('済み','12 / 40'),('直した','2'))+'<p>直前は「料金」にしました。</p>'+acts(btn('1つ戻す'))),
'F07':dict(head='<h1>今日の流れ</h1><p>いまは、本文の直し。次は11時です。</p>',axis='<ol class="axis"><li><span class="sub num">8:05</span><span>朝のまとめを読んだ</span></li><li><span class="sub num">9:20</span><span>見出しを1つに決めた</span></li><li aria-current="step"><span class="num">10:10</span><span>本文の直しを5件返す</span></li><li><span class="sub num">11:00</span><span>表紙の4案を見る</span></li><li><span class="sub num">14:00</span><span>音声の書き起こしを読む</span></li></ol>',act=acts(btn('本文の直しを開く',1))),
'F08':dict(steps='<ol class="steps"><li>'+ring('done')+'<span>資料を渡す</span></li><li>'+ring('done')+'<span>見出しを決める</span></li><li aria-current="step">'+ring('run')+'<span><b>本文を直す</b><span>残りは5件。1件ずつ、受けるか断るかを決めます。</span></span></li><li>'+ring('none')+'<span>表紙を選ぶ</span></li><li>'+ring('none')+'<span>公開する</span></li></ol>',act=acts(btn('本文を開く',1),btn('1つ前へ戻る'))),
'F09':dict(after='<article class="card"><h1>今の版</h1><p class="read">今年の秋は、<ins>軽さで選ぶ</ins>。重さは去年の半分で、片手で持てます。</p>'+stats(('字数','1,180'),('読む時間','3分'))+'</article>',before='<article class="card"><h2>前の版</h2><p class="read">秋の新作を集めました。<del>さまざまな特徴があります</del>。</p>'+stats(('字数','1,420'),('読む時間','4分'))+'</article>',act=choice('今の版を使う','今の版を使わない')),
'F10':dict(head='<h1>承認待ち</h1>'+stats(('残り','6件'),('済み','1件')),queue='<ul class="rows"><li class="line">'+ring('done')+'<span>表紙の4案目</span><span class="sub">承認した</span></li><li class="open"><h2>料金ページの公開</h2><p>見る人に届きます。直しは3か所、価格は変わりません。</p>'+choice('承認する','承認しない')+'</li>'+row('wait','英語版の用語','翻訳だけ')+row('wait','返信16通','相手に届く')+row('wait','古い記憶の整理','戻せる')+row('wait','音声の書き起こし','戻せる')+'</ul>'),
'F11':dict(list='<h2>仕事</h2>'+rows(*[row(s,t,r,t=='本文の直し') for s,t,r in JOB]),work='<div class="card"><p>'+st('wait','返事を待っています')+'</p><h1>本文の直し</h1><p class="read">5件の直しが届きました。言い切る形へそろえる直しが3件、数字の直しが2件です。</p>'+acts(btn('直しを1件ずつ見る',1),btn('前の版と比べる'))+'</div>',side='<h2>数字と記録</h2>'+stats(('残り','5件'),('使った枠','18'))+pairs(('10:08','直しが届いた'),('9:42','版7を書いた'))),
'F12':dict(ask='<h1>次にすること</h1><div class="field"><label for="ask">探す、または頼む</label><input id="ask" autocomplete="off" placeholder="止まった仕事を見せる"></div>',hits='<h2 data-nomain="候補を選ぶことが主な操作">候補</h2>'+rows(row('none','止まった仕事を開く','1件'),row('none','表紙を、青を主役に作り直す'),row('none','本文の直しを全部見る','5件'),row('none','今日のまとめを書く')),now='<h2>いま動いている物</h2><ul>'+line('run','表紙の画像','62%')+line('run','第12回の音声','7分')+'</ul>'),
'F13':dict(head='<h1>記憶の見回り</h1>'+stats(('新しい','14'),('古い','3'),('止まった','1')),map='<ul class="cells" style="grid-template-columns:repeat(auto-fill,minmax(7rem,1fr))">'+''.join(row('stop' if i==4 else 'wait' if i in(2,7,9) else 'done',f'{t}','',i==4) for i,t in enumerate(['料金','色の名前','用語','口調','返金','表紙','音声','数字','読者','予定','版','画像']))+'</ul>',detail='<div class="card"><h2>返金</h2><p>'+st('stop','止まっています')+'</p><p>2つの記録で、日数が食い違っています。</p>'+acts(btn('2つを比べる',1))+'</div>'),
'F14':dict(head='<h1>並んで走る仕事</h1>'+stats(('動いている','2'),('呼んでいる','1'),('止まった','1')),lanes=rows(*[row(s,t,r,t=='本文の直し') for s,t,r in JOB]),detail='<div class="card"><h2>本文の直し</h2><p>5件の直しに、返事を待っています。</p>'+acts(btn('直しを見る',1),btn('止める'))+'</div>'),
'F15':dict(body='<h1>秋の新作</h1><p class="read">今年の秋は、<ins>軽さで選ぶ</ins>。重さは去年の半分。片手で持てるので、移動中も使えます。</p><p class="read">色は7色。<del>たぶん青が人気です</del>。青だけ、10日早く届きます。</p>',fix='<div class="card"><h2>直し 2 / 5</h2><p><del>たぶん青が人気です</del></p><p><ins>予約の38%が青です</ins></p><p class="sub">理由: 数字で言い切れるため。発表資料の4ページ</p>'+choice('受ける','断る')+'</div>',rest='<h2>残り</h2><ul>'+line('done','見出しの言い切り','受けた')+line('wait','数字の単位')+line('wait','結びの1文')+'</ul>'),
'F16':dict(now='<div class="card"><p>'+st('run','作っています')+'</p><h1>表紙の画像</h1><p>4案のうち、2案目の光を描いています。</p>'+bar(62,'表紙の画像の進み')+stats(('進み','62%'),('経過','4:12'))+'</div>',act=acts(btn('止める')),log='<h2>段</h2><ul>'+line('done','資料を読む','0:40')+line('done','構図を決める','1:30')+line('run','光を描く')+line('none','4案を並べる')+'</ul>'),
}
def page(i, name, slots):
    body = '\n'.join(f"  <!-- {s['what']} -->" + (f"\n  <section data-slot=\"{s['name']}\">{C[i][s['name']]}</section>" if s['name'] in C[i] else '') for s in slots)
    return f'''<!doctype html>
<html lang="ja" data-audience="expert" data-device="desktop" data-posture="seated" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{i} {name}</title>
<link rel="stylesheet" href="../kit.css">
</head>
<body>
<main class="frame" data-frame="{i}">
{body}
</main>
</body>
</html>
'''
