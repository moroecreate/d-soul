/* D-Soul 1.3.0 の検査。画面に読み込み、uiAudit() を呼ぶ。返事の ng、warn、unknown、min を報告に写す。MIT License, Copyright (c) 2027 もろえ */
const HUMAN_RULES=[["SIG-1","押せない物に、ボタンと同じ形、差し色の字、手の形が0個","MUST"],["SIG-2","隠れた操作を1つも使わずに、全機能を使える","MUST"],["SIG-3","触れる面ごとに、動作と結果の言葉が1つある","SHOULD"],["SIG-4","縁のある面を全部押せる。縁の無い面は押せない(ナビとタブを除く)","SHOULD"],["SIG-5","差し色の字のうち、押せない物が0個(進みと選択を除く)","SHOULD"],["SIG-6","進むと戻る、開くと閉じるが、画面の中で逆を向いていない","SHOULD"],["SIG-7","リンクに下線がある。1段落に3つ以上ない","SHOULD"],["SIG-8","使えないボタンの隣に、理由の文がある","TEST"],["SIG-9","人数、見落とし、誤りの3つの数がある","SHOULD"],["FRM-1","仕様の先頭に1文がある。「と」でつながっていない","SHOULD"],["FRM-2","仕様に骨格の番号が1つ書いてある","SHOULD"],["FRM-3","4分の1に縮めて白黒にしても、主役が1つに見える","SHOULD"],["FRM-4","続きの2画面を重ねると、題と主役の場所が同じ","SHOULD"],["CON-1","1つの絵や形に、2つ以上の働きが付いていない","MUST"],["CON-2","共通の操作と、主役のボタンが、どの画面でも同じ順番に並んでいる","SHOULD"],["CON-3","期待位置から外した要素には、理由が1行書いてある","SHOULD"],["CON-4","変えた働きの一覧と、告知の画面がある","TEST"],["CON-5","並んだボタンで、主役が一番左か一番上にある","SHOULD"],["ICO-1","文字の無いボタンが0個。例外には正答率と人数の記録があり、専門家向けでなければ理由もある","MUST"],["ICO-2","選んだ絵ごとに、対象者の答えの記録がある","SHOULD"],["ICO-3","文字なしで使う記号すべてに、正答率と人数の記録がある","SHOULD"],["ICO-4","同じ画面に、意味のない様式の混在がない","TEST"],["ICO-5","実機で30cm離して、絵が何か答えられる","TEST"],["TYP-4","幅320・390・768pxで、見出しが語の途中で切れない","SHOULD"],["TYP-5","幅320pxと、文字だけ200%の両方で、横スクロールが出ない","MUST"],["TYP-7","段落の平均が150字以下。各画面の最初の文に結論がある","TEST"],["TYP-8","色だけで強調した語がない","SHOULD"],["TYP-9","使う画面で、補足の字が3mm以上ある","SHOULD"],["TYP-10","字の大きさが4種類以内(18pxの見出しと20pxの入力は例外)","TEST"],["COL-1","すべての文字が4.5:1(大きい文字は3:1)以上。本文が11〜15.5:1から外れたら理由がある","MUST"],["COL-2","入力欄の枠、文字のない絵、状態の印が、隣の色と3:1以上","MUST"],["COL-3","白黒にしても、状態の違いが分かる","MUST"],["COL-4","両方の画面で、COL-1とCOL-2に合格","SHOULD"],["COL-5","意味を持つ色の一覧があり、5色以内","SHOULD"],["COL-6","赤と緑が期待と逆に使われていない","SHOULD"],["COL-7","線には凡例だけでなく、線の近くに名前がある","SHOULD"],["MAT-3","光っている所ごとに、進み、呼ぶ、選ぶのどれかを言える","SHOULD"],["MAT-4","設定を切り替えても、同じ作業が最後までできる","SHOULD"],["MAT-5","1枚の画像が画面の1割以内","SHOULD"],["TCH-1","24px未満と、覆われて押せない所が0。44px未満と、56px未満の主なボタンには理由がある","MUST"],["TCH-2","押す所の間が8px以上、消す操作とは24px以上","SHOULD"],["TCH-3","実機に定規を当てて14mm以上","SHOULD"],["TCH-4","主な操作に、左右どちらの親指でも届く","SHOULD"],["TCH-5","使う場所で10回押して、誤りを数えた記録がある","SHOULD"],["TCH-6","払う・なぞる操作をせずに、全機能を使える","MUST"],["TCH-7","Tabキーだけで、常に現在位置が分かる","MUST"],["TCH-8","data-dense=\"mouse\" の印があり、行が36px以上","TEST"],["TCH-9","実行のボタンを続けて2回押しても、確かめる前に実行されない","SHOULD"],["LAY-1","並びの左端・上端がそろっている","SHOULD"],["LAY-2","仲間の間の余白が、中の余白の2倍以上","SHOULD"],["LAY-3","上半分だけを見て、何の画面かを言える","SHOULD"],["LAY-4","その画面で見つけてほしいものを、5秒で指せる","TEST"],["LAY-5","主な作業を、メニューを開かずに始められる","SHOULD"],["LAY-7","最後の行まで送っても、列の名前が見える","SHOULD"],["LAY-8","幅390、768、1280で、列の数が替わる","SHOULD"],["SHP-1","白黒の画面写真で、押せる所を全部指せる","MUST"],["SHP-2","丸みが「外1つ、計算した内側、半円」のどれかに入る","TEST"],["SHP-3","使っている線の太さが3種類以内(操作中の枠を除く)","SHOULD"],["SHP-4","線を消しても区切りが分かる所に、線がない","SHOULD"],["INF-1","前の画面の内容を、覚えていないと進めない所がない","SHOULD"],["INF-3","主ボタンが1画面に1つ以下","SHOULD"],["INF-4","どの段階からでも、1回の操作で全機能を出せる","TEST"],["INF-5","断るボタンが同じ画面にあり、大きさが同意の9割以上。見た目の強さが違えば理由がある","MUST"],["STA-1","白黒にしても、7つの状態が違って見える","SHOULD"],["STA-2","主な操作のあと、1回で元に戻せる","SHOULD"],["STA-3","マウスに触らず、主な作業を最後までできる","MUST"],["STA-4","専門家の画面で、2回目に説明文が0行","TEST"],["MOV-1","動きの途中で次のボタンを押しても、効く","SHOULD"],["MOV-2","秒数が表の5つのどれかである。ばねは、表の時間で99%まで届く","SHOULD"],["MOV-3","3秒見て、動き続ける面が1つ","SHOULD"],["MOV-4","同じ場所が1秒に何回明るくなるかの数がある","MUST"],["MOV-5","動きを減らす設定でも、進みが数字で分かる","TEST"],["MOV-6","まとまった状態で、今いる場所が言えて、1回の操作で棒が元に戻る","TEST"],["TIM-1","入力中に、自動で開く画面がない","MUST"],["TIM-2","止まったのか動いているのかを、10秒後に見て答えられる","TEST"],["TIM-3","設定を切り替えると動きが止まり、同じ作業が最後までできる","SHOULD"],["EVA-1","案を比べた表に、成功・誤り・時間・好みの4列がある(案が1つなら、4つを記録した結果がある)","MUST"],["EVA-2","主な作業ごとに、人が試した日付と結果がある","MUST"],["EVA-3","着手前の日付で、合格線が書いてある","TEST"]];
/* uiAuditBase(): 検査の本体。ふだんは、下の uiAudit() を使う。依存なし。
   NG=「必ず」の下限割れ / 注意=狙いや「原則」「試す」から外れた / 測れず=自動では分からない。測れないものは合格にしない。 */
function uiContext(c = {}, root = document.documentElement) {
  const get = k => c[k] || root.closest(`[data-${k}]`)?.dataset[k] || root.querySelector(`[data-${k}]`)?.dataset[k];
  const audience = get("audience") || "general", device = get("device") || "phone", posture = get("posture") || "seated";
  const given = !!(get("audience") && get("device") && get("posture")), mouse = device === "desktop" && posture !== "shaking";
  const who = mouse ? 0 : { senior: 14, motor: device === "kiosk" ? 30 : 14 }[audience] || 0, where = { kiosk: 20, vehicle: 17.5 }[device] || 0, how = posture === "shaking" ? 15 : 0;
  const mm = Math.max(who, where, how), pxPerMm = c.mmPerPx ? 1 / c.mmPerPx : { phone: 6, tablet: 5.2 }[device] || 3.78;
  return { audience, device, posture, given, touch: !mouse, mm, pxPerMm, measured: !!c.mmPerPx, base: Math.max(44, mm * pxPerMm), main: Math.max(56, mm * pxPerMm), rule: !mm ? "TCH-1" : mm === how || (device === "vehicle" && mm === where) ? "TCH-5" : "TCH-3" };
}
function uiAuditBase(root = document.body, opt = {}) {
  const X = uiContext(opt, root), rec = opt.records || {}, de = document.documentElement;
  const MUST = new Set(["CON-1","ICO-1","TYP-5","COL-1","COL-2","TCH-1","TCH-7","INF-5","SIG-1","MAT-2"]);
  const out = [];
  const path = el => !el || el === document.body ? "画面全体" : el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + " 「" + (el.textContent || el.value || "").trim().replace(/\s+/g, " ").slice(0, 16) + "」";
  const say = (rule, el, got, want, level = MUST.has(rule) ? "NG" : "注意") => out.push({ rule, level, got, want, where: path(el), el });
  const ask = (rule, el, got, want) => say(rule, el, got, want, "測れず");
  const cs = el => getComputedStyle(el), px = v => parseFloat(v) || 0;
  const shown = el => { const r = el.getBoundingClientRect(), s = cs(el); return r.width > 1 && r.height > 1 && s.visibility !== "hidden" && s.display !== "none"; };
  const all = sel => [...root.querySelectorAll(sel)].filter(shown);

  // --- 前提と、この検査が届かない所 ---
  if (!X.given) ask("前提", null, "audience・device・postureがそろっていない", "2章の前提をhtmlのdata属性か引数で渡す");
  if (X.mm && !X.measured && X.device !== "phone") ask(X.rule, null, "この端末の1pxが何mmか分からない", "mmPerPxを測って渡す");
  for (const el of root.querySelectorAll("*")) if (el.shadowRoot) ask("範囲", el, "部品の内側(shadow DOM)", "内側を別に測る");
  for (const el of all("iframe,canvas,object,embed")) ask("範囲", el, "中身を読めない部品", "人が見るか、中で測る");
  // 閉じた <dialog> は、その場で開いて中を測り、元に戻す。ほかの閉じた所は、開いた状態で測り直す
  const inner = []; if (!opt.inner) for (const d of root.querySelectorAll("dialog:not([open])")) if (d.querySelector("button,a,input,p")) { if ([...d.querySelectorAll("button")].some(b => !b.textContent.trim() && !b.getAttribute("aria-label"))) { ask("範囲", d, "中身が、開いた時に作られる窓", "開いた状態で測る"); continue; } d.setAttribute("open", ""); d.style.transition = "none"; inner.push(uiAuditBase(d, { ...opt, quiet: true, inner: true })); d.style.transition = ""; d.removeAttribute("open"); }
  const shut = [...root.querySelectorAll("[hidden],details:not([open])")].filter(e => e.querySelector("button,a,input,p"));
  if (shut.length) ask("範囲", shut[0], "閉じている画面が" + shut.length + "つ", "開いた状態でも測る");

  // --- 色 ---
  const cx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  const rgba = c => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const over = (f, b) => [0, 1, 2].map(i => f[i] * f[3] + b[i] * (1 - f[3])).concat(1);
  const lum = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const back = el => { const st = []; for (let e = el; e; e = e.parentElement) { const s = cs(e); if (s.backgroundImage !== "none") return null; const c = rgba(s.backgroundColor); if (c[3] > 0) st.push(c); if (c[3] === 1) break; } return st.reverse().reduce((b, f) => over(f, b), [255, 255, 255, 1]); };
  const fade = el => { let o = 1; for (let e = el; e; e = e.parentElement) o *= +cs(e).opacity; return o; };
  const cut = n => Math.floor(n * 100) / 100;                       // 4.499は4.5にしない
  const view = [scrollX, scrollY], see = el => el.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
  const inView = (x, y) => x >= 0 && y >= 0 && x < innerWidth && y < innerHeight;

  // --- 文字 ---
  const texts = new Set(), own = el => [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join("").trim();
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const p = w.currentNode.parentElement; if (w.currentNode.data.trim() && p && !p.closest("script,style,noscript,option,title,template") && shown(p)) texts.add(p); }
  for (const el of texts) {
    const s = cs(el), size = px(s.fontSize), bold = +s.fontWeight >= 700;
    if (size < 14) say("TYP-1", el, size + "px", "14px以上");
    if (el.closest(":disabled,[aria-disabled=true]")) continue;
    see(el); const q = el.getBoundingClientRect(), mx = q.left + Math.min(q.width / 2, 40), my = q.top + q.height / 2;
    const pile = inView(mx, my) ? document.elementsFromPoint(mx, my) : [], solid = pile.slice(Math.max(0, pile.indexOf(el))).find(e => rgba(cs(e).backgroundColor)[3] === 1);
    if (pile.length && !(el.contains(pile[0]) || pile[0].contains(el)) || solid && !solid.contains(el)) { ask("COL-1", el, "別の部品が重なっている", "重なった状態で人が測る"); continue; }
    const b = back(el); if (!b || s.backgroundClip === "text" || s.mixBlendMode !== "normal") { ask("COL-1", el, "背景が画像か、特別な塗り", "一番薄い所を人が測る"); continue; }
    const c = rgba(s.color); c[3] *= fade(el);
    const v = ratio(over(c, b), b), need = size >= 24 || (size >= 18.5 && bold) ? 3 : 4.5;
    if (v < need) say("COL-1", el, cut(v) + ":1", need + ":1以上(下限)");
    else if (el.matches("p,li,dd") && own(el).length >= 20 && !el.closest(".sub,.error,.state,[role=alert]") && (v < 11 || v > 15.5)) say("COL-1", el, cut(v) + ":1", "本文の狙いは14:1前後(11〜15.5)", "注意");
  }
  const paras = new Set([...all("p"), ...[...texts].filter(e => own(e).length >= 40)]);           // pでなくても、長い文は本文として測る
  for (const p of paras) {
    const s = cs(p), size = px(s.fontSize), lh = s.lineHeight === "normal" ? size * 1.2 : px(s.lineHeight);
    const lines = Math.round((p.clientHeight - px(s.paddingTop) - px(s.paddingBottom)) / lh), t = p.textContent.trim();
    if (size >= 14 && size < 16 && !p.matches(".sub,footer *")) say("TYP-1", p, size + "px", "本文は16px以上");
    if (lines >= 3 && lh / size < 1.495) say("TYP-2", p, (lh / size).toFixed(2), "1.5以上");
    if (+s.fontWeight < 400) say("TYP-6", p, s.fontWeight, "400以上");
    const cjk = (t.match(/[\u3040-\u30ff\u3400-\u9fff]/g) || []).length / (t.length || 1) > .3;
    const fit = (p.clientWidth - px(s.paddingLeft) - px(s.paddingRight)) / (size + px(s.letterSpacing)) * (cjk ? 1 : 2);
    if (lines >= 2 && !p.matches("pre,code") && fit > (cjk ? 40.5 : 81)) say("TYP-3", p, Math.floor(fit) + "字", (cjk ? 40 : 80) + "字以下");
  }
  // --- 幅と文字の拡大(TYP-5) ---
  const spill = () => Math.max(de.scrollWidth, document.body.scrollWidth) - de.clientWidth;
  const clipped = () => all("*").filter(e => /hidden|clip/.test(cs(e).overflowX + cs(e).overflowY) && e.textContent.trim() && (e.scrollWidth > e.clientWidth + 2 || e.scrollHeight > e.clientHeight + 2));
  if (spill() > 1) say("TYP-5", null, "横に" + spill() + "pxはみ出し(幅" + de.clientWidth + "px)", "はみ出し0");
  for (const e of all("*")) if (/auto|scroll/.test(cs(e).overflowX) && e.scrollWidth > e.clientWidth + 2 && !e.querySelector("table,svg,img,pre") && e !== de && e !== document.body) say("TYP-5", e, "横に動かして読む所", "折り返す");
  if (innerWidth >= 360) {
    const some = [...texts], was = some.map(e => px(cs(e).fontSize)), old = de.style.fontSize;
    de.style.fontSize = px(cs(de).fontSize) * 2 + "px";
    if (spill() > 1) say("TYP-5", null, "文字200%で横に" + spill() + "pxはみ出し", "はみ出し0");
    for (const e of clipped().slice(0, 3)) ask("TYP-5", e, "文字200%で中身が切れる", "切れた文字が読めるか人が見る");
    const stay = some.filter((e, i) => was[i] < 40 && shown(e) && px(cs(e).fontSize) < was[i] * 1.5);  // 40px以上の大きい字は、画面に収めるために縮んでよい
    de.style.fontSize = old;
    if (stay.length) say("TYP-5", stay[0], stay.length + "か所の文字が大きくならない", "大きさをremで書く(狙い)", "注意");
  } else for (const e of clipped().slice(0, 3)) ask("TYP-5", e, "中身が切れている", "切れた文字が読めるか人が見る");

  // --- 押す所 ---
  const CTRL = "button,a[href],input:not([type=hidden]),select,textarea,summary,[role=button],[role=tab],[role=menuitem],[role=switch],[role=link],[role=checkbox],[role=radio]";
  const inText = el => el.matches("a") && cs(el).display === "inline" && el.parentElement.textContent.trim() !== el.textContent.trim();
  const body = el => el.matches("[type=checkbox],[type=radio]") && el.closest("label") || el, area = el => body(el).getBoundingClientRect();
  const seen = el => { if (el.matches("input[type=submit],input[type=button]")) return el.value; const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let s = ""; while (tw.nextNode()) if (shown(tw.currentNode.parentElement)) s += tw.currentNode.data; s = s.replace(/\s+/g, " ").trim(); return /[\p{L}\p{N}]/u.test(s) ? s : ""; };  // ✎や×だけなら文字なし扱い
  const label = el => el.getAttribute("aria-label") || (el.getAttribute("aria-labelledby") || "").split(" ").map(i => document.getElementById(i)?.textContent || "").join("") || el.querySelector("img[alt]")?.alt || el.title || "";
  const ctrls = all(CTRL).filter(e => !inText(e));
  for (const el of all("*")) if (cs(el).cursor === "pointer" && !(el.parentElement && cs(el.parentElement).cursor === "pointer") && !el.closest(CTRL + ",label") && !el.querySelector(CTRL)) ask("SHP-1", el, "押せそうだが、ボタンとして作られていない", "buttonかaで作る。違えば手の形をやめる");
  // 枠の色と隣の色の差。半透明の枠は、後ろの色に重ねて計算する
  const edge3 = el => { const s = cs(el), w = ["Top", "Right", "Bottom", "Left"].filter(k => px(s["border" + k + "Width"]) > 0 && s["border" + k + "Style"] !== "none"); if (w.length < 4) return false; const b = el.parentElement && back(el.parentElement); if (!b) return null; return ratio(over(rgba(s.borderTopColor), b), b) >= 2.995; };
  const filled = el => { const a = el.parentElement && back(el.parentElement), b = back(el); return a && b ? ratio(a, b) >= 3 : null; };
  for (const el of ctrls) {
    const r = area(el), m = Math.min(r.width, r.height), size = Math.round(r.width) + "×" + Math.round(r.height), main = el.matches("[data-priority=main],.btn--main");
    see(el); const q = area(el), dots = [.15, .5, .85].flatMap(x => [.15, .5, .85].map(y => [q.left + q.width * x, q.top + q.height * y])).filter(d => inView(...d));
    const free = dots.map(d => { const h = document.elementFromPoint(...d); return !!h && body(el).contains(h); }), ok = free.filter(Boolean).length / (dots.length || 1);
    if (!dots.length) ask("TCH-1", el, "画面の外にあって測れない", "人が押して確かめる"); else if (ok < .5) say("TCH-1", el, "ほかの部品に覆われて押せない", "覆われずに押せる"); else if (ok < 1) say("TCH-1", el, "一部が覆われている", "全体が押せる", "注意");
    if (m < 23.5) say("TCH-1", el, size, "24×24以上(下限)");
    else if (m < X.base - .5) { const dense = !X.touch && el.closest("[data-dense=mouse]") && !main && !el.matches("input,select,textarea") && el.closest("li,tr,[role=row],.nl"); if (!dense) say(X.rule, el, size, Math.round(X.base) + "×" + Math.round(X.base) + "以上(狙い" + (X.mm ? " " + X.mm + "mm" : "") + ")", "注意"); else if (r.height < 35.5) say("TCH-8", el, "行の高さ" + Math.round(r.height), "詰めた行は36以上"); }
    if (main && r.height < X.main - .5 && r.height >= X.base - .5) say("TCH-1", el, "高さ" + Math.round(r.height), "主なボタンは" + Math.round(X.main) + "以上(狙い)", "注意");
    if (main && X.posture === "one_hand" && de.scrollHeight <= innerHeight + 1 && r.top + r.height / 2 < innerHeight / 2) say("TCH-4", el, "画面の上半分", "主な操作は下半分");
    const st = () => { const s = cs(el), l = cs(body(el)); return [s.outlineStyle, s.outlineWidth, s.boxShadow, s.borderColor, s.backgroundColor, s.textDecorationLine, l.outlineStyle, l.boxShadow, l.borderColor].join(); };
    const prev = document.activeElement; prev?.blur?.(); const s0 = st(); el.focus({ preventScroll: true, focusVisible: true });
    if (el.disabled) {} else if (document.activeElement !== el) ask("TCH-7", el, "キーボードで選べない", "Tabキーで届くか人が見る"); else if (!body(el).querySelector(":focus-visible") && !el.matches(":focus-visible")) ask("TCH-7", el, "枠の出方を測れない", "Tabキーで人が見る"); else if (st() === s0) say("TCH-7", el, "選ばれても見た目が変わらない", "枠を出す");
    el.blur();
    if (el.matches("input,select,textarea") && !el.matches("[type=submit],[type=button]")) {
      if (!el.matches("[type=checkbox],[type=radio],[type=range],[type=color],[type=file]")) {
        if (![...(el.labels || [])].some(l => shown(l) && seen(l))) say("LAY-6", el, "見える項目名なし", "欄の上に項目名");
        const s = cs(el), b = back(el.parentElement), f = back(el);
        if (!b || !f) ask("COL-2", el, "背景が画像", "枠と背景の差を人が測る"); else { const e = Math.max(px(s.borderBottomWidth) > 0 ? ratio(over(rgba(s.borderBottomColor), b), b) : 1, ratio(f, b)); if (e < 3) say("COL-2", el, cut(e) + ":1", "枠と背景が3:1以上"); }
      }
      continue;
    }
    const t = seen(el), test = (el.dataset.iconTested || "").match(/^(\d+)\/(\d+)$/), pic = el.querySelector("svg [d],svg circle,svg rect,svg line,svg polyline,svg polygon");
    if (!(t || label(el)).trim()) say("ICO-1", el, "名前なし", "読み上げ用の名前が必須");
    if (!t && !(test && +test[1] >= 85)) say("ICO-1", el, el.dataset.iconTested ? "正答率の記録が足りない" : "文字なし", "見える文字。例外は data-icon-tested=\"正答率/人数\" が85以上");
    else if (!t && X.audience !== "expert") say("ICO-1", el, "文字なし(正答" + test[1] + "%・" + test[2] + "名)", "毎日使う専門家のほかは、文字を見せる(狙い)", "注意");
    if (pic) { const s = cs(pic), b = back(el); if (b) { const v = ratio(over(rgba(s.stroke !== "none" ? s.stroke : s.fill), b), b); if (v < 3) say("COL-2", el, "絵が" + cut(v) + ":1", "3:1以上", t ? "注意" : "NG"); } }
    if (/^(ok|はい|いいえ|送信|実行|決定|確定|クリック|こちら|詳細)$/i.test(t)) say("INF-2", el, t, "押した結果を書く");
    if (!el.closest("nav,[role=tablist],[data-joined]") && !/underline/.test(cs(el).textDecorationLine) && filled(el) === false && !edge3(el) && !/[→›▸▾⌄]/.test(el.textContent)) say("SHP-1", el, "塗りも、3:1以上の枠も、下線も、矢印もない", "押せる形にする。影と光は数えない", "注意");
  }

  // --- 手がかり(SIG): 押せない物が、押せる形をしていないか ---
  const CT = CTRL + ",label,option,[tabindex]:not([tabindex='-1']),[contenteditable=true],canvas,svg,svg *,input,progress,meter,kbd,hr,table,tr,td,th,thead,tbody,dialog,[role=dialog],[role=status],[role=alert],fieldset,iframe,pre,code";
  const idle = all("*").filter(e => !e.matches(CT) && !e.closest("button,a[href],label,[role=button],[role=tab],[aria-hidden=true],[inert]"));
  const acc = rgba(cs(de).getPropertyValue("--acc").trim() || "rgba(0,0,0,0)"), same = (c, d) => c[3] > .5 && Math.abs(c[0] - d[0]) + Math.abs(c[1] - d[1]) + Math.abs(c[2] - d[2]) < 12;
  for (const el of idle) {
    const s = cs(el), r = el.getBoundingClientRect(), rad = Math.min(px(s.borderTopLeftRadius), r.height / 2), e3 = edge3(el) === true, t = own(el) || [...el.children].some(c => own(c));
    const inner = el.querySelector(CTRL);
    // ボタンの形 = 3:1以上の枠か塗り + 両端が半円 + 低い高さ + 字が入っている
    if (t && !inner && r.height >= 28 && r.height <= 72 && r.width <= 420 && rad >= r.height / 2 - 1 && (e3 || filled(el) === true)) say("SIG-1", el, "押せないのに、ボタンと同じ形", "枠と半円をやめるか、押せるようにする", "NG");
    else if (t && !inner && e3 && s.borderTopStyle === "solid" && r.width > 48 && r.height > 40 && !el.closest(".gl,.glass,[data-read]")) say("SIG-4", el, "縁があるのに押せない面", "縁をやめて、地の差にする");
    if (own(el) && same(rgba(s.color), acc) && !el.closest("[aria-current],[aria-selected=true],[aria-pressed=true],[data-s],progress,ins,[data-progress]")) say("SIG-5", el, "押せない字に差し色", "地の字の色にし、太さで示す");
  }
  for (const el of root.querySelectorAll("button:disabled,input:disabled,select:disabled,[aria-disabled=true]")) if (shown(el) && !el.getAttribute("aria-describedby") && !(el.nextElementSibling && own(el.nextElementSibling))) ask("SIG-8", el, "使えない理由の文が見つからない", "理由と、押せるようになる条件を隣に書く");
  // --- 並び順(CON-5): 主役は、横なら一番左、縦なら一番上 ---
  for (const m of ctrls.filter(e => e.matches("[data-priority=main],.btn--main,.b.m"))) {
    const row = [...(m.parentElement?.children || [])].filter(e => e.matches("button,a[href],[role=button]") && shown(e)), A = m.getBoundingClientRect();
    const before = row.find(e => { if (e === m) return false; const B = e.getBoundingClientRect(), one = B.top < A.bottom - 4 && A.top < B.bottom - 4; return one ? B.right <= A.left + 1 : B.bottom <= A.top + 1; });
    if (before) say("CON-5", m, "「" + seen(before).slice(0, 10) + "」より後ろにある", "進む操作を先に置く");
  }
  // --- ガラスの枚数(MAT-1) ---
  const gls = all(".gl,.glass,[data-glass-pane]").filter(e => !e.closest("[inert]")), deep = gls.find(e => e.parentElement?.closest(".gl,.glass,[data-glass-pane]"));
  if (gls.length > 2) say("MAT-1", gls[2], "ガラスが" + gls.length + "枚", "2枚まで");
  if (deep) say("MAT-1", deep, "ガラスの中にガラス", "重ねない");
  const DANGER = /削除|消去|破棄|退会|解約|初期化|delete|remove|erase/i, danger = e => ((e.matches(".btn--danger,[data-danger]") || e.closest(".choice[data-danger]")) || !e.matches(".rowb,.r10") && DANGER.test(seen(e) || label(e))) && !/元に戻|ない$/.test(seen(e));
  for (let i = 0; i < ctrls.length; i++) for (let j = i + 1; j < ctrls.length; j++) {
    const [a, b] = [ctrls[i], ctrls[j]]; if (a.contains(b) || b.contains(a)) continue;
    const A = area(a), B = area(b), d = Math.hypot(Math.max(A.left - B.right, B.left - A.right, 0), Math.max(A.top - B.bottom, B.top - A.bottom, 0));
    const J = a.closest("[data-joined],[role=tablist]"), joined = J && J.contains(b) && [A, B].every(r => Math.min(r.width, r.height) >= X.base - .5), to = "隣の「" + (seen(b) || b.name || b.tagName).slice(0, 10) + "」まで" + d.toFixed(0) + "px";
    if ((danger(a) || danger(b)) && d < 23.5) say("TCH-2", a, to, "取り消せない操作とは24px以上"); else if (d < 7.5 && !joined && !(!X.touch && a.closest("[data-dense=mouse]") && b.closest("[data-dense=mouse]"))) say("TCH-2", a, to, "8px以上");
  }

  // --- 絵と働き(CON-1)。data-icon が無くても、絵の形で見比べる ---
  const by = {}, bare = [];
  for (const el of ctrls) {
    const svg = el.querySelector("svg:not([data-s])"), key = el.dataset.icon || (svg ? svg.innerHTML.replace(/\s+/g, "") : el.querySelector("img")?.src || (!seen(el) && el.textContent.trim()) || el.querySelector("i[class]")?.className);
    if (key) { (by[key] ??= []).push(el); if (!el.dataset.icon) bare.push(el); }
  }
  // 形の違う絵が同じ意味かどうかは、測れない。名前の無い絵が混じるときは合格にしない
  if (bare.length && Object.keys(by).length > 1) ask("CON-1", bare[0], "絵の名前が無い操作が" + bare.length + "個", "似た絵を別の働きに使っていないか人が見て、data-iconとdata-actionを付ける");
  // 印の付け間違い: 形が同じ絵に、違う名前が付いている
  const shape = {};
  for (const el of ctrls) { const v = el.querySelector("svg"), n = el.dataset.icon; if (v && n) { const k = v.innerHTML.replace(/\s+/g, ""); if (shape[k] && shape[k] !== n) say("CON-1", el, "同じ形の絵に印が2つ(" + shape[k] + "、" + n + ")", "絵を変えるか、印を直す"); shape[k] ??= n; } }
  for (const g of Object.values(by)) {
    const names = new Set(g.map(e => seen(e) || label(e))), acts = new Set(g.map(e => e.dataset.action || ""));
    if (g.length < 2 || names.size < 2 && acts.size < 2) continue;
    if (!acts.has("")) { if (acts.size > 1) say("CON-1", g[1], "同じ絵に " + [...acts].join("、"), "1つの絵に1つの働き"); }
    else ask("CON-1", g[1], "同じ絵に別の名前(" + [...names].join("、").slice(0, 40) + ")", "働きが同じか人が見て、data-actionを付ける");
  }
  // --- 主役の数(INF-3)。印が無くても、塗りの強さで数える ---
  const views = [...all("[data-view],dialog"), root], home = e => views.find(v => v !== root && v.contains(e) && !views.some(u => u !== v && u !== root && v.contains(u) && u.contains(e))) || root;
  const btns = ctrls.filter(e => !e.matches("input:not([type=submit],[type=button]),select,textarea,summary") && !e.closest("nav") && !e.matches("[data-choice]"));
  for (const v of views) {
    const mine = btns.filter(e => home(e) === v), big = mine.filter(e => e.matches("[data-priority=main],.btn--main") || filled(e));
    if (big.length > 1) say("INF-3", big[1], "目立つボタンが" + big.length + "個", "1画面に1つ");
    if (mine.some(e => filled(e) === null)) ask("INF-3", mine[0], "塗りが画像で数えられない", "人が主役を数える"); else if (!big.length && mine.length > 1 && !(v.dataset.nomain || [...v.querySelectorAll("[data-nomain],[data-choice]")].some(e => shown(e) && home(e) === v))) ask("INF-3", mine[0], "主役のボタンが分からない", "data-priority=\"main\"を付けるか、主役を置かない理由をdata-nomainに書く");
  }
  // --- 同意と断る(INF-5)。印が無くても、言葉で探す ---
  const YES = /同意(?!しない)|許可(?!しない)|承諾|受け入れ|accept|agree|allow/i, NO = /ない$|断る|戻る|やめる|拒否|しない|使わない|不要|いいえ|あとで|キャンセル|閉じる|decline|reject|deny|no thanks|not now/i;
  const tap = [...new Set([...ctrls, ...all("a[href]")])];
  for (const a of tap.filter(e => e.dataset.choice === "accept" || !e.dataset.choice && YES.test(seen(e)) && !NO.test(seen(e)) && e.matches("button,a,[role=button],[type=submit]"))) {
    const box = a.closest("dialog,form,[role=dialog],[data-view],section") || root, d = tap.find(e => box.contains(e) && e !== a && (e.dataset.choice === "decline" || !e.dataset.choice && NO.test(seen(e))));
    if (!d) { say("INF-5", a, "断るボタンが見つからない", "同じ画面に置く"); continue; }
    const A = a.getBoundingClientRect(), D = d.getBoundingClientRect();
    if (D.width * D.height < A.width * A.height * .9 || px(cs(d).fontSize) < px(cs(a).fontSize)) say("INF-5", d, Math.round(D.width) + "×" + Math.round(D.height), "同意(" + Math.round(A.width) + "×" + Math.round(A.height) + ")の9割以上(下限)");
    else if (filled(a) !== filled(d)) say("INF-5", d, "塗りの強さが違う", "同じ見た目(狙い)", "注意");
  }
  // 印と言葉の食い違い: 印だけを信じない
  for (const e of tap) { const c = e.dataset.choice, w = seen(e); if (c === "decline" ? !NO.test(w) : c === "accept" && NO.test(w)) ask("INF-5", e, "印は" + c + "だが、言葉は「" + w.slice(0, 12) + "」", "印が正しいか人が見る"); }
  for (const v of all("dialog,[role=dialog],[role=alertdialog]")) if (!v.dataset.dialog && v.querySelectorAll("button").length > 1 && !v.querySelector("[data-choice]") && ![...v.querySelectorAll("button")].some(b => YES.test(seen(b)))) ask("INF-5", v, "同意を求める画面か分からない", "同意ならdata-choice、一覧・検索・設定の箱ならdata-dialog=\"menu\"を付ける");

  scrollTo(...view);
  for (const r of inner) out.push(...r.ng, ...r.warn, ...r.unknown.filter(x => x.rule !== "前提"));
  const pick = l => out.filter(x => x.level === l), ng = pick("NG"), warn = pick("注意"), unknown = pick("測れず"), human = HUMAN_RULES;
  const wait = human.filter(([id, , lv]) => lv === "MUST" && !rec[id]);
  const judge = (ng, warn, unknown) => ng.length ? "不合格" : unknown.some(x => !rec[x.rule]) ? "測れない所あり(合格にしない)" : warn.some(x => !rec[x.rule]) ? "注意の理由待ち" : wait.length ? "人の確認待ち" : "合格";
  const verdict = judge(ng, warn, unknown);
  if (!opt.quiet) console.log("幅" + innerWidth + "px  判定: " + verdict + "  NG" + ng.length + " 注意" + warn.length + " 測れず" + unknown.length + " 人の確認(必ず)" + wait.length);
  if (out.length && !opt.quiet) console.table(out.map(({ el, ...x }) => x));
  return { judge, verdict, ok: verdict === "合格", width: innerWidth, context: X, ng, warn, unknown, human, wait };
}

/* groundRange(): 字の後ろの色が取りうる幅を、チャンネルごとの[下,上]で出す。
   ガラスの後ろは「何色か分からない(0〜255)」とみなし、上限を付ける処理と塗りだけで決まる幅を使う。
   光の層(.lx)は、字の箱に少しでも重なれば、全部の色止めを幅に入れる。どちらも実際より厳しい側 */
const GR=(()=>{const cx=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:true}),memo={};
const rgba=c=>memo[c]??=(cx.clearRect(0,0,1,1),cx.fillStyle="#000",cx.fillStyle=c,cx.fillRect(0,0,1,1),(d=>[d[0],d[1],d[2],d[3]/255])(cx.getImageData(0,0,1,1).data));
const lum=c=>{const[r,g,b]=c.map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const ratio=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05)};
const over=(r,c,k=1)=>{const a=c[3]*k,f=v=>v.map((x,i)=>c[i]*a+x*(1-a));return[f(r[0]),f(r[1])]};
const hull=(...R)=>[0,1,2].map(i=>[Math.min(...R.map(r=>r[0][i])),Math.max(...R.map(r=>r[1][i]))]).reduce((o,[l,h],i)=>(o[0][i]=l,o[1][i]=h,o),[[],[]]);
const stops=s=>(s.match(/(?:rgba?|oklab|oklch|color|color-mix|hsla?|lab|lch)\((?:[^()]|\([^()]*\))*\)/g)||[]).map(rgba);
const filt=(r,f)=>{let[l,h]=r;for(const[,n,v]of f.matchAll(/(saturate|contrast|brightness)\(([\d.]+)\)/g)){const k=+v;if(n==="saturate"){l=[0,0,0];h=[255,255,255]}if(n==="contrast"){const g=x=>x*k+127.5*(1-k);l=l.map(g);h=h.map(g)}if(n==="brightness"){l=l.map(x=>x*k);h=h.map(x=>x*k)}l=l.map(x=>Math.max(0,Math.min(255,x)));h=h.map(x=>Math.max(0,Math.min(255,x)))}return[l,h]};
const cs=e=>getComputedStyle(e),hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1;
function range(el,skipSelf){const st=[];let base=null,host=null,glass=false;for(let e=skipSelf?el.parentElement:el;e;e=e.parentElement){const s=cs(e),c=rgba(s.backgroundColor),f=s.backdropFilter||s.webkitBackdropFilter;if(s.backgroundImage!=="none")st.push(["g",stops(s.backgroundImage)]);if(c[3]>=.999){base=[c.slice(0,3),c.slice(0,3)];host=e;break}if(c[3]>0)st.push(["c",c]);if(e.matches(".gl,.glass")){glass=true;base=f&&f!=="none"?filt([[0,0,0],[255,255,255]],f):[[0,0,0],[255,255,255]];host=e;break}}
 if(!base){base=[[0,0,0],[255,255,255]];host=document.body}
 let r=base;const q=[];for(const x of st.reverse())q.push(x);
 const paint=(r,x)=>x[0]==="c"?over(r,x[1]):x[1].length?hull(...x[1].map(c=>over(r,c))):r;
 for(const x of q)r=paint(r,x);
 /* 字の箱は、送れる枠からはみ出して見えない分を除く */ const R=(b=>{let o={left:b.left,right:b.right,top:b.top,bottom:b.bottom};for(let a=el.parentElement;a&&a!==host.parentElement;a=a.parentElement){const y=cs(a).overflowY;if(y==="auto"||y==="scroll"){const c=a.getBoundingClientRect();o={left:Math.max(o.left,c.left),right:Math.min(o.right,c.right),top:Math.max(o.top,c.top),bottom:Math.min(o.bottom,c.bottom)}}}return o})(el.getBoundingClientRect());
 for(const l of host.querySelectorAll(".lx")){if(l.contains(el))continue;const p=l.closest(".gl,.glass");if(p&&p!==host)continue;let own=l.parentElement;while(own&&own!==host&&rgba(cs(own).backgroundColor)[3]<.999)own=own.parentElement;if(own!==host)continue;const s=cs(l),clip=l.closest(".lf,.tr"),b=l.getBoundingClientRect();if(!hit(b,R)||clip&&!hit(clip.getBoundingClientRect(),R))continue;let k=+s.opacity;const cl=[...stops(s.backgroundImage==="none"?"":s.backgroundImage)];const bc=rgba(s.backgroundColor);if(bc[3]>0)cl.push(bc);if(k>0&&cl.length)r=hull(r,...cl.map(c=>over(r,c,k)))}
 return{lo:r[0],hi:r[1],glass}}
const worst=(col,g)=>{const c=rgba(col).slice(0,3),L=lum(c),a=lum(g.lo),b=lum(g.hi);return L>=a&&L<=b?1:Math.min(ratio(c,g.lo),ratio(c,g.hi))};
return{rgba,lum,ratio,range,worst,filt,over}})();
/* uiAudit(): これを使う。本体の検査に、透ける面の「一番きびしい地」の計算(MAT-2)を足す。
   「測れず」になった字の対比だけを計算で測り直し、NGと注意は消さない。奥で inert にした面の部品だけは外す */
/* 確かめる窓(モーダルの<dialog>)が開いている間は、後ろは押せない。窓の中だけを測り、scope で知らせる */
function uiAudit(root=document.body,opt={}){let scope="";for(const d of root.querySelectorAll("dialog[open]"))if(d.matches(":modal")){root=d;scope="開いている窓の中だけ"}
 const r=uiAuditBase(root,{...opt,quiet:true}),solved=[],ng=[...r.ng],warn=[...r.warn],T=[];let min=99,minEl="",gmin=99;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),seen=new Set();while(w.nextNode()){const p=w.currentNode.parentElement;if(!w.currentNode.data.trim()||seen.has(p)||p.closest("script,style,[aria-hidden=true]"))continue;const b=p.getBoundingClientRect(),s=getComputedStyle(p);if(b.width<2||s.visibility==="hidden")continue;seen.add(p);const g=GR.range(p),v=GR.worst(s.color,g),z=parseFloat(s.fontSize),need=z>=24||z>=18.5&&+s.fontWeight>=700?3:4.5,t={el:p,v,need,glass:g.glass};T.push(t);if(v<min){min=v;minEl=p.textContent.trim().slice(0,14)}if(g.glass&&v<gmin)gmin=v;if(v<need)ng.push({rule:g.glass?"MAT-2":"COL-1",level:"NG",got:"一番きびしい地で"+v.toFixed(2)+":1",want:need+":1以上",where:p.textContent.trim().slice(0,16),el:p})}
 for(const b of root.querySelectorAll(".gl .b,.gl input,.b,input")){const s=getComputedStyle(b);if(b.getBoundingClientRect().width<2)continue;const g=GR.range(b,1),bc=GR.rgba(s.borderTopColor),mix=[g.lo,g.hi].map(x=>x.map((v,i)=>bc[i]*bc[3]+v*(1-bc[3])));const v=Math.min(GR.ratio(mix[0],g.lo),GR.ratio(mix[1],g.hi)),f=GR.rgba(s.backgroundColor),fv=f[3]>.99?GR.worst(s.backgroundColor,g):1;if(Math.max(v,fv)<3)ng.push({rule:"COL-2",level:"NG",got:"枠が"+v.toFixed(2)+":1",want:"3:1以上",where:b.textContent.trim().slice(0,16),el:b})}
 const unknown=r.unknown.filter(u=>{if(u.rule==="COL-1"){const t=T.find(t=>t.el===u.el);if(t&&t.v>=t.need){solved.push({where:u.where,v:+t.v.toFixed(2)});return false}}return true});
 let skipped=0;const off=x=>opt.skip&&x.el?.closest?.(opt.skip)&&++skipped||x.el?.closest?.("[inert]")&&solved.push({where:x.where,v:"奥の面。押せない"}),dots=u=>u.rule==="範囲"&&u.el.matches("canvas.dots")&&(c=>!T.some(t=>{const b=t.el.getBoundingClientRect();return b.left<c.right&&c.left<b.right&&b.top<c.bottom&&c.top<b.bottom}))(u.el.getBoundingClientRect())&&solved.push({where:"点の場",v:"重なる字0"});const N=ng.filter(x=>!off(x)),Wn=warn.filter(x=>!off(x)),U=unknown.filter(x=>!off(x)&&!dots(x)),verdict=r.judge(N,Wn,U);
 if(!opt.quiet){console.log((scope?scope+"  ":"")+"幅"+innerWidth+"px  判定: "+verdict+"  NG"+N.length+" 注意"+Wn.length+" 測れず"+U.length+" 人の確認(必ず)"+r.wait.length+"  一番低い対比 "+min.toFixed(2)+":1");const a=[...N,...Wn,...U];if(a.length)console.table(a.map(({el,...x})=>x))}
 return{scope,skipped,verdict,ok:verdict==="合格",width:innerWidth,context:r.context,raw:[r.ng.length,r.warn.length,r.unknown.length],ng:N,warn:Wn,unknown:U,solved,human:r.human,wait:r.wait,min:+min.toFixed(2),minEl,gmin:gmin===99?null:+gmin.toFixed(2),n:T.length}}
