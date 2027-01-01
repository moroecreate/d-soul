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
    guide: "@@NAME@@ @@VERSION@@", goal: a.goal || "(未記入)",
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
