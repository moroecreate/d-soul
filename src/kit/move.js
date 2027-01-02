/* @@NAME@@ @@VERSION@@ つながる動き。MIT License, Copyright (c) @@YEAR@@ @@HOLDER@@。外の部品なし。この1枚だけで動く。色と時間は kit.css に合う(無くても動く)
   1. 開く   押す札に data-move-open="#panel"、題に data-move-title。広がる面は body の直下に <section id="panel" data-move-panel hidden>、中の題にも data-move-title
             閉じるボタンは data-move-close。Esc、戻るボタン、外側を押す、指で下へ引く、でも閉じる。中身は moveopen で入れる
   2. 切り替え data-move-views の中に面を並べ、data-move-tabs の中の role="tab" に aria-controls を書く。段は Move.show("#面") か data-move-to="#面"
   3. 一覧   ul か ol に data-move-list。足す、消す、並べ替えるは、ふつうにHTMLを変えるだけ。持ち手の data-move-grip で、指と上下キーの並べ替え(終わると movesort)
   4. 棒     下の札の並びに data-move-bar="bottom"、上の棒に data-move-bar="top"。読み進めるとまとまり、戻すと出る。隠したくない間は data-move-hold を付ける
   具合は :root{--move-speed:1;--move-bounce:.3}。速さ0.5〜2、はずみ0〜1。動きを減らす設定では、動かずに入れ替わる */
(()=>{
const CSS=`
[data-move-list]{position:relative;overflow-anchor:none}[data-move-with]{overflow-anchor:none}
[data-move-views]{position:relative}[data-move-swipe]{touch-action:pan-y}
[data-move-tabs]{position:relative;isolation:isolate}.move-ink,.move-plate{position:absolute;inset:0;z-index:-1;pointer-events:none}.move-plate{z-index:-2}
.move-ink{background:var(--move-ink,var(--g3,light-dark(#D3DEE8,#28343F)))}
.move-plate{background:var(--edge,light-dark(#5F6F7D,#75848F))}.move-plate+.move-plate{background:var(--move-bar,var(--g2,light-dark(#fff,#1B242C)))}
[data-move-bar=bottom][data-move-small]{pointer-events:none}[data-move-small] [aria-selected=true]{pointer-events:auto}
[data-move-away]{opacity:0!important}[data-move-panel]{overscroll-behavior:contain;overflow-x:clip}:where([data-move-panel]){z-index:40}[data-move-panel] [data-move-title]:focus{outline:none}
.move-scrim{position:fixed;inset:0;background:rgb(4 8 12/.6);opacity:0;touch-action:none}.move-rim{position:fixed;pointer-events:none;transform-origin:0 0}
.move-face{position:absolute;z-index:1;overflow:hidden;pointer-events:none}
[data-move-grip]{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;cursor:grab}[data-move-held]{z-index:3;cursor:grabbing}
@media print{.move-scrim,.move-rim{display:none}}
`;
const D=document,R=D.documentElement,W=window;
D.head.append(Object.assign(D.createElement("style"),{textContent:CSS}));
const M=W.Move={rate:1};
/* 値。時間は kit.css の変数(D-Soulの5つの時間)から読む。ほかは仮の値 */
const V={itemRise:14,itemFrom:.22,itemStep:.04,itemLen:.4,faceOut:.34,shrink:.35,pull:120,fling:500,gone:.94,
 barDown:24,barUp:8,barEdge:8,barWide:640,barShort:500,shift:32,twice:300,near:24};
const mix=(a,b,k)=>a+(b-a)*k,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),px=x=>parseFloat(x)||0,n2=x=>x.toFixed(2);
const calmer=matchMedia("(prefers-reduced-motion:reduce)"),still=()=>calmer.matches||R.dataset.motion==="reduce"||D.body.dataset.motion==="reduce";
const ms=(k,d)=>{const v=getComputedStyle(R).getPropertyValue(k).trim();return v?parseFloat(v)*(/[^m]s$/.test(v)?1000:1):d};
const el=(t,c)=>{const e=D.createElement(t);e.className=c;e.setAttribute("aria-hidden","true");return e};
const tell=(e,n,d)=>e.dispatchEvent(new CustomEvent(n,{bubbles:true,detail:d}));

/* ---- ばね。決まった時間で99%まで届く強さを逆算する。今の位置と速さから始まるので、途中で行き先を変えてもつながる ---- */
let S={};
const read=()=>{const c=getComputedStyle(R),v=(k,d)=>{const x=parseFloat(c.getPropertyValue(k));return x>=0?x:d},b=cl(v("--move-bounce",.3)),s=cl(v("--move-speed",1),.25,4);
 const z=1-.45*b,w=mix(6.64,5.2,b)*1000*s;S={z,zf:1-.45*b*(1-.4*b),move:w/ms("--t-move",350),out:w/ms("--t-out",167)}};
const sp=(x,to=x)=>({x,v:0,to});
const run=(s,dt,w,z)=>{const y=s.x-s.to;if(!y&&!s.v)return;
 if(z>.999){const c=s.v+w*y,e=Math.exp(-w*dt);s.x=s.to+(y+c*dt)*e;s.v=(s.v-w*c*dt)*e}
 else{const a=z*w,d=w*Math.sqrt(1-z*z),B=(s.v+a*y)/d,e=Math.exp(-a*dt),C=Math.cos(d*dt),N=Math.sin(d*dt);s.x=s.to+e*(y*C+B*N);s.v=e*(s.v*C-(a*B+y*d)*N)}};
const rest=(s,u)=>{if(Math.abs(s.x-s.to)<u&&Math.abs(s.v)<u*20){s.x=s.to;s.v=0;return 1}return 0};
let raf=0,last=0;
const jobs=new Set();                                    /* 動いている物。静まったら外れ、全部静まったら描くのを止める */
let newly=0;const tick=t=>{const dt=cl(t-last,0,newly?34:100)/1000*M.rate;last=t;newly=0;for(const j of[...jobs].sort((a,b)=>a.rank-b.rank))if(j.step(dt))jobs.delete(j);raf=jobs.size?requestAnimationFrame(tick):0};
const go=j=>{read();jobs.add(j);if(!raf){newly=1;last=performance.now();raf=requestAnimationFrame(tick)}};
const flush=()=>{for(const j of[...jobs])j.finish?.()};
/* 指の速さ。最後の80msだけを見る */
const speed=()=>{const a=[];return{add(x,y){const t=performance.now();a.push([t,x,y]);while(a.length>2&&t-a[0][0]>80)a.shift()},get(){const p=a[0],q=a.at(-1),t=(q?.[0]-p?.[0])/1000;return performance.now()-(q?.[0]||0)>90||!(t>.004)?[0,0]:[(q[1]-p[1])/t,(q[2]-p[2])/t]}}};

/* ---- 1. 開く ---- */
const text=e=>{const r=D.createRange();r.selectNodeContents(e);return r.getBoundingClientRect()};
const lines=e=>{const r=D.createRange();r.selectNodeContents(e);return new Set([...r.getClientRects()].map(q=>Math.round(q.top))).size};
const scrim=el("div","move-scrim");scrim.hidden=true;
const flights=new Set();let now=null,hit=null;            /* now=いま開いている面 */
const cardOf=b=>b.closest("[data-move-card]")||b;
const items=(p,t)=>{const o=[];const w=e=>{for(const c of e.children)if(c.classList.contains("move-face"))continue;else if(t&&c.contains(t)){if(c!==t)w(c)}else o.push(c)};w(p);return o};
/* 開いている間、ほかは押せない。閉じ始めた瞬間に戻す */
let locked=[];const lock=p=>{unlock();for(let e=p;e&&e!==D.body;e=e.parentElement)for(const s of e.parentElement.children)if(s!==e&&!s.inert&&!/^(SCRIPT|STYLE)$/.test(s.tagName)&&!s.matches(".move-scrim,.move-rim,[role=status],[aria-live]")){s.inert=true;locked.push(s)}},unlock=()=>{for(const s of locked)s.inert=false;locked=[]};

class Flight{
 constructor(p,btn){this.rank=1;this.p=p;this.btn=btn;this.card=btn&&cardOf(btn);flights.add(this)}
 get home(){return this.card?.isConnected&&this.card.getClientRects().length?this.card:null}
 /* 面を、広がりきった所で1回だけ測る */
 measure(){const{p}=this,P=p.getBoundingClientRect(),c=getComputedStyle(p);this.P={x:P.left,y:P.top,w:P.width,h:P.height,r:px(c.borderTopLeftRadius),b:px(c.borderTopWidth),bc:px(c.borderTopWidth)?c.borderTopColor:c.backgroundColor};
  const t=this.t=p.querySelector("[data-move-title]");this.it=items(p,t);if(p.scrollHeight===p.clientHeight)p.style.overflow="hidden";this.up=this.it.map(e=>t?e.compareDocumentPosition(t)%8>3:0);if(t){const a=text(t),b=t.getBoundingClientRect();this.T={x:a.left-P.left,y:a.top-P.top,ex:a.left-b.left,ey:a.top-b.top,f:px(getComputedStyle(t).fontSize),n:lines(t),s:t.textContent.trim()}}}
 /* 札の見た目を写す。写しは面の中に置き、面と同じ形で切り取る */
 dress(){const k=this.home,{p,P}=this;this.face?.remove();this.fly=0;this.sc=p.scrollTop;this.K=null;
  if(k){const C=k.getBoundingClientRect(),c=getComputedStyle(k),z=P.w/C.width;this.K={r:px(c.borderTopLeftRadius),b:px(c.borderTopWidth),bc:px(c.borderTopWidth)?c.borderTopColor:c.backgroundColor};this.last=C;
   const f=this.face=el("div","move-face"),n=k.cloneNode(true);f.style.cssText=`left:0;top:${this.sc}px;width:${P.w-2*P.b}px;height:${P.h-2*P.b}px;background:${c.backgroundColor}`;
   const q=k.querySelector("[data-move-title]");for(const e of[n,...n.querySelectorAll("*")])for(const a of[...e.attributes])if(a.name==="id"||a.name==="for"||a.name==="data-move-away"||a.name==="data-move-open"||a.name==="data-move-grip"||a.name==="data-move-card")e.removeAttribute(a.name);
   n.style.cssText=`position:absolute;left:${-P.b}px;top:${-P.b}px;margin:0;box-sizing:border-box;width:${C.width}px;height:${C.height}px;transform-origin:0 0;transform:scale(${z});background:none;border-color:transparent;box-shadow:none;transition:none`;f.append(n);f.inert=true;p.append(f);
   const{T,t}=this;if(t&&q){const a=text(q);if(T.s===q.textContent.trim()&&T.n===lines(q)){this.fly=1;this.A={x:(a.left-C.left)*z,y:(a.top-C.top)*z,k:px(getComputedStyle(q).fontSize)*z/T.f};const h=n.querySelector("[data-move-title]");if(h)h.style.visibility="hidden";t.style.position="relative";t.style.zIndex=2}}
   for(const e of n.querySelectorAll("[data-move-title]"))e.removeAttribute("data-move-title");
   k.toggleAttribute("data-move-away",true);this.hid=k}
  if(!this.rim){this.rim=el("div","move-rim");p.before(this.rim)}
  this.rim.style.cssText=`left:${P.x}px;top:${P.y}px;width:${P.w}px;height:${P.h}px;z-index:${getComputedStyle(p).zIndex}`;
  for(const e of[p,this.rim,this.t&&this.fly?this.t:null])if(e)e.style.willChange="transform";p.style.transformOrigin="0 0";if(this.t)this.t.style.transformOrigin="0 0"}
 away(){const{P}=this,g=V.gone;return{x:P.x+P.w*(1-g)/2,y:P.y+P.h*(1-g)/2,w:P.w*g,h:P.h*g,r:P.r,b:P.b}}
 spot(){const k=this.home;if(!k||!this.K)return this.away();const C=k.getBoundingClientRect();return{x:C.left,y:C.top,w:C.width,h:C.height,r:this.K.r,b:this.K.b}}
 open(){const fresh=!this.s;this.on=1;if(fresh){this.measure();this.dress();const c=this.spot();this.s={x:sp(c.x),y:sp(c.y),w:sp(c.w),h:sp(c.h),r:sp(c.r),p:sp(0),d:sp(0)}}
  const{P,s}=this;s.x.to=P.x;s.y.to=P.y;s.w.to=P.w;s.h.to=P.h;s.r.to=P.r;s.p.to=1;s.d.to=1;this.draw();go(this)}
 close(v){this.on=0;this.ready();
  if(v){this.s.x.v=v[0];this.s.y.v=v[1]}this.s.p.to=0;this.s.d.to=0;this.last=this.home?.getBoundingClientRect();this.aim();this.draw();go(this)}
 /* 静まって開いている面を、動かせる状態に戻す */
 ready(){if(this.s)return;this.measure();this.dress();const{P}=this;this.s={x:sp(P.x),y:sp(P.y),w:sp(P.w),h:sp(P.h),r:sp(P.r),p:sp(1),d:sp(1)}}
 aim(){const c=this.spot(),s=this.s;for(const k of["x","y","w","h","r"])s[k].to=c[k]}
 step(dt){const{s}=this;
  if(this.drag){this.draw();return 0}
  if(!this.on){const k=this.home;if(k&&this.K&&this.last){const C=k.getBoundingClientRect(),f=1-cl(s.p.x);s.x.x+=(C.left-this.last.left)*f;s.y.x+=(C.top-this.last.top)*f;this.last=C}this.aim()}
  const w=this.home||this.on?S.move:S.out;for(const k in s)run(s[k],dt,w,k==="p"||k==="d"?1:S.zf);
  let q=1;for(const k of["x","y","w","h","r"])q&=rest(s[k],.4);for(const k of["p","d"])q&=rest(s[k],.002);
  if(q){this.finish();return 1}this.draw();return 0}
 /* 形は切り抜き、場所と大きさは transform だけ。幅と高さは動かさない。枠は別の板なので、太さと角の丸みがゆがまない */
 draw(){const{s,P,p,rim,K,t,T}=this,k=s.p.x,q=cl(k),z=Math.max(.02,s.w.x/P.w),h=s.h.x/z,tf=`translate3d(${n2(s.x.x-P.x)}px,${n2(s.y.x-P.y)}px,0) scale(${z.toFixed(5)})`,b=K?mix(K.b,P.b,q):P.b,cut=Math.max(0,P.h-h),r=Math.max(0,s.r.x);
  p.style.transform=rim.style.transform=tf;rim.style.clipPath=`inset(0px 0px ${n2(cut)}px 0px round ${n2(r/z)}px)`;const i=n2(b/z);p.style.clipPath=`inset(${i}px ${i}px ${n2(cut+b/z)}px ${i}px round ${n2(Math.max(0,r-b)/z)}px)`;
  rim.style.background=K?`color-mix(in srgb,${P.bc} ${n2(q*100)}%,${K.bc})`:P.bc;
  const lone=!this.K||!this.home;p.style.opacity=rim.style.opacity=lone?n2(cl(k*1.25-.1)):"";
  if(this.face)this.face.style.opacity=(1-cl(k/V.faceOut)).toFixed(3);
  this.it.forEach((e,j)=>{const a=lone?1:cl((k-(this.up[j]?.6:V.itemFrom)-V.itemStep*Math.min(j,5))/V.itemLen);e.style.opacity=a.toFixed(3);e.style.transform=a<1?`translateY(${n2(V.itemRise*(1-a)**2)}px)`:""});
  if(t&&this.fly){const{A}=this,x=mix(A.x,T.x,k),y=mix(A.y,T.y,k),m=mix(A.k,1,k);t.style.transform=`translate3d(${n2(x-(T.x-T.ex)-m*T.ex)}px,${n2(y-(T.y-T.ey)-m*T.ey)}px,0) scale(${m.toFixed(5)})`}
  else if(t){const a=lone?1:cl((k-.3)/.4);t.style.opacity=a.toFixed(3)}
  shade()}
 finish(){const{p,t,on}=this;this.face?.remove();this.face=null;for(const e of[p,...this.it||[]])for(const k of["transform","clip-path","opacity","will-change","transform-origin","overflow"])e.style.removeProperty(k);if(t)for(const k of["transform","will-change","transform-origin","position","z-index","opacity"])t.style.removeProperty(k);
  this.rim?.remove();this.rim=null;jobs.delete(this);
  if(!on){this.hid?.removeAttribute("data-move-away");flights.delete(this);if(this.ghost)p.remove();else{p.hidden=true;p.inert=false;p.style.removeProperty("pointer-events")}}
  this.s=null;shade();tell(this.ghost?D.body:p,"moveend",{open:!!on})}
 /* 閉じる途中の面を、別の札が使いたい時。今の姿を写しに渡し、写しがそのまま札へ帰る */
 spare(){const{p}=this,a=[this.t,...this.it,this.face];a.forEach((e,i)=>e?.setAttribute("data-mi",i));const c=p.cloneNode(true),f=i=>c.querySelector(`[data-mi="${i}"]`);a.forEach(e=>e?.removeAttribute("data-mi"));
  this.t=this.t&&f(0);this.it=this.it.map((_,i)=>f(i+1));this.face=this.face&&f(a.length-1);for(const e of[c,...c.querySelectorAll("[id],[data-mi],[data-move-views],[data-move-tabs],[data-move-list]")])for(const n of["id","data-mi","data-move-views","data-move-tabs","data-move-list","data-move-panel"])e.removeAttribute(n);
  c.inert=true;c.setAttribute("aria-hidden","true");p.before(c);c.scrollTop=this.sc;this.p=c;this.ghost=1;for(const e of[p,...p.querySelectorAll("*")])for(const k of["transform","clip-path","opacity","will-change","transform-origin"])e.style?.removeProperty(k);p.querySelector(".move-face")?.remove();const t=p.querySelector("[data-move-title]");if(t)for(const k of["position","z-index"])t.style.removeProperty(k)}
}
const shade=()=>{let d=0;for(const f of flights)d=Math.max(d,f.s?f.s.d.x:f.on?1:0);scrim.style.opacity=cl(d).toFixed(3);scrim.hidden=!flights.size;scrim.style.pointerEvents=now?"auto":"none"};
/* 戻るボタン。開いた時に履歴を1つ足し、閉じたら1つ戻す。戻り終わるまで次の変更を待つ */
const past={at:0,busy:0,want:0,key:"",sync(){if(past.busy||past.want===past.at)return;try{if(past.want){history.pushState({...history.state,move:past.key},"");past.at=history.state?.move===past.key?1:0;if(!past.at)past.want=0}else{past.busy=1;history.back();setTimeout(()=>{if(past.busy){past.busy=0;past.at=0;past.sync()}},600)}}catch{past.at=past.want=past.busy=0}}};
addEventListener("popstate",e=>{if(past.busy){past.busy=0;past.at=0;past.sync();return}if(e.state?.move){past.at=1;past.want=now?1:0;past.sync();return}if(past.at){past.at=past.want=0;if(now)shut(null,e.hasUAVisualTransition)}});
const title=p=>p.querySelector("[data-move-title]")||p;
M.open=(b,sel)=>{if(typeof b==="string"){sel=b;b=null}const p=D.querySelector(sel||b.getAttribute("data-move-open"));if(!p)return;
 if(now){if(now.p===p&&now.btn===b)return;shut(null,1)}
 let f=[...flights].find(x=>x.p===p);
 if(f&&f.btn!==b){f.spare();f=null}
 const same=!!f;if(!f){f=new Flight(p,b);if(!scrim.isConnected||!(scrim.compareDocumentPosition(p)&4))p.before(scrim);const z=getComputedStyle(p).zIndex;scrim.style.zIndex=z==="auto"?"":z;p.hidden=false;p.scrollTop=0;tell(p,"moveopen",{from:b,card:f.card})}
 now=f;f.on=1;p.inert=false;p.style.pointerEvents="";lock(p);
 if(still()){f.s=null;if(f.card){f.hid=f.card}f.finish()}else f.open();
 if(p.dataset.moveHistory!=="off"){past.want=1;past.key=p.id||"1";past.sync()}
 const t=title(p);if(!t.hasAttribute("tabindex"))t.tabIndex=-1;t.focus({preventScroll:true});return same};
const shut=(v,quick)=>{const f=now;if(!f)return;now=null;f.on=0;unlock();const{p}=f,b=f.btn;tell(p,"moveclose",{from:b});
 p.inert=true;p.style.pointerEvents="none";if(b?.isConnected)b.focus({preventScroll:true});
 if(quick||still()){f.drag=null;f.finish()}else{f.drag=null;f.close(v)}
 past.want=0;past.sync()};
M.close=()=>shut();
scrim.addEventListener("click",()=>shut());
/* 同じ所の2度押しで、出たばかりのボタンや外側が押されるのを防ぐ。ほかの所は、すぐ押せる */
D.addEventListener("click",e=>{if(hit&&performance.now()-hit[0]<V.twice&&Math.hypot(e.clientX-hit[1],e.clientY-hit[2])<V.near&&e.detail&&!e.target.closest?.("[data-move-open]")){e.stopPropagation();e.preventDefault();return}
 const b=e.target.closest?.("[data-move-open],[data-move-close],[data-move-to]");if(!b||e.defaultPrevented)return;
 if(b.hasAttribute("data-move-open")){hit=[performance.now(),e.clientX,e.clientY];M.open(b)}else if(b.hasAttribute("data-move-close"))shut();else M.show(b.getAttribute("data-move-to"))},true);
D.addEventListener("keydown",e=>{if(e.key==="Escape"&&!e.defaultPrevented){if(held){e.preventDefault();drop(1)}else if(now){e.preventDefault();shut()}}});
/* 指で下へ引いて閉じる。面が一番上まで戻っている時だけ。指の下の点が、指に付いてくる */
let pull=null;
const scrolled=(e,p)=>{for(;e&&e!==p.parentElement;e=e.parentElement)if(e.scrollTop>0)return 1;return 0};
D.addEventListener("touchstart",e=>{pull=null;const p=now?.p;if(!p||e.touches.length>1||!p.contains(e.target)||e.target.closest("input,textarea,select,[data-move-free]"))return;const t=e.touches[0];pull={f:now,x:t.clientX,y:t.clientY,v:speed()};pull.v.add(t.clientX,t.clientY)},{passive:true});
D.addEventListener("touchmove",e=>{if(!pull||pull.f!==now)return;const t=e.touches[0],f=pull.f,dx=t.clientX-pull.x,dy=t.clientY-pull.y;pull.v.add(t.clientX,t.clientY);
 if(!pull.on){if(!dx&&!dy)return;if(still()||dy<=0||dy<Math.abs(dx)||scrolled(e.target,f.p)){pull=null;return}
  f.ready();
  const{x,y,w,h}=f.s;pull.on=1;pull.a=[(t.clientX-x.x)/w.x,(t.clientY-y.x)/h.x,w.x,h.x,f.s.p.x];pull.x=t.clientX;pull.y=t.clientY;f.drag=1;go(f)}
 if(e.cancelable)e.preventDefault();
 const s=f.s,[ax,ay,w0,h0,p0]=pull.a,d=t.clientY-pull.y,q=cl(d/innerHeight),m=1-V.shrink*q,set=(k,x)=>{s[k].x=x;s[k].v=0};set("w",w0*m);set("h",h0*m);set("x",t.clientX-ax*w0*m);set("y",(d<0?pull.y+d*.2:t.clientY)-ay*h0*m);set("r",mix(f.P.r,Math.max(f.P.r,36),cl(q*4)));set("p",mix(p0,1,cl(q*6)));set("d",1-q*.7)},{passive:false});
const letgo=e=>{const q=pull;pull=null;if(!q?.on)return;const f=q.f;f.drag=null;if(f!==now)return;const v=e.type==="touchcancel"?[0,0]:q.v.get(),d=f.s.y.x-f.P.y;if(v[1]>V.fling||d+v[1]*.15>V.pull&&v[1]>-200)shut(v);else{f.s.x.v=v[0];f.s.y.v=v[1];f.open()}};
D.addEventListener("touchend",letgo);D.addEventListener("touchcancel",letgo);

/* ---- 2. 切り替え ---- */
const views=new Map(),tabsets=new Map();
const viewOf=e=>views.get(e)||(views.set(e,{el:e,rank:2,at:-1,pos:sp(0),y:0,step(dt){const g=this,n=g.list();if(!g.pan){run(g.pos,dt,S.move,S.z);if(rest(g.pos,.001)){g.finish();return 1}}g.draw(n);return 0},
 list(){return[...e.children].filter(c=>c.matches("section,article,div,li,[role=tabpanel]"))},
 finish(){const g=this;g.pos=sp(g.at);jobs.delete(g);g.list().forEach((c,i)=>{c.hidden=i!==g.at;c.inert=false;c.moveAs="";for(const k of["transform","opacity","position","top","left","width","will-change","pointer-events"])c.style.removeProperty(k)});e.style.removeProperty("overflow-x")},
 draw(n){const g=this,wide=g.full(),W0=e.clientWidth,pg=e.dataset.moveViews==="page";if(wide)e.style.overflowX="clip";n.forEach((c,i)=>{const d=i-g.pos.x,as=i===g.at?"on":Math.abs(d)<(wide?1:.55)&&(!pg||i===g.from)?"back":"no";
   if(c.moveAs!==as){c.moveAs=as;c.hidden=as==="no";c.inert=as!=="on";Object.assign(c.style,{position:as==="on"?"relative":"absolute",top:0,left:0,width:"100%",willChange:"transform",pointerEvents:as==="on"?"":"none"})}
   if(as==="no")return;c.style.transform=`translate3d(${n2(d*(wide?W0:V.shift))}px,${as==="back"?n2(g.y):0}px,0)`;c.style.opacity=(wide?cl(1.15-Math.abs(d)*.6):cl(1-Math.abs(d)*1.8)).toFixed(3)})},
 full(){return e.hasAttribute("data-move-swipe")&&matchMedia("(pointer:coarse)").matches}}),views.get(e));
M.show=(v,o={})=>{const c=typeof v==="string"?D.querySelector(v):v,e=c?.closest("[data-move-views]");if(!e)return;const g=viewOf(e),n=g.list(),i=n.indexOf(c);if(i<0)return;const old=g.at;if(old<0){g.at=n.findIndex(x=>!x.hidden);if(g.at<0)g.at=0;g.pos.x=g.at}
 if(i===g.at&&!o.now&&!o.v){mark(c);return}
 const page=e.dataset.moveViews==="page",y=scrollY;if(page&&i!==g.at)n[g.at].moveY=y;
 if(i!==g.at){g.from=g.at;g.at=i}g.pos.to=i;if(o.v)g.pos.v=o.v;
 const calm=o.now||still();if(calm)g.finish();else g.draw(n);
 if(page){barsOut();const t=c.moveY||0;scrollTo({top:t,behavior:"instant"});g.y=scrollY-y;barsOut();if(!calm)g.draw(n)}
 if(!calm)go(g);mark(c,calm);tell(e,"moveview",{view:c,index:i})};
/* 選んだ印。1枚の板を切り抜いて動かすので、角がゆがまない */
const tabOf=e=>{let g=tabsets.get(e);if(g)return g;const ink=el("i","move-ink");e.append(ink);g={el:e,ink,rank:3,c:sp(0),s:null,list:()=>[...e.querySelectorAll("[role=tab]")],cur:()=>e.querySelector("[role=tab][aria-selected=true]"),
  box(){const t=g.cur();return t&&t.offsetWidth?{x:t.offsetLeft,y:t.offsetTop,w:t.offsetWidth,h:t.offsetHeight,r:px(getComputedStyle(t).borderTopLeftRadius)}:null},
  aim(quick){const b=g.box();if(!b)return;if(!g.s)g.s=Object.fromEntries(["x","y","w","h"].map(k=>[k,sp(b[k])]));g.r=b.r;g.b=b;for(const k of["x","y","w","h"]){g.s[k].to=b[k];if(quick){g.s[k].x=b[k];g.s[k].v=0}}if(quick){g.c.x=g.c.to;g.c.v=0;g.draw()}else go(g)},
  step(dt){let q=1;for(const k in g.s){run(g.s[k],dt,S.move,S.z);q&=rest(g.s[k],.2)}run(g.c,dt,S.move,S.z);q&=rest(g.c,.002);g.draw();return q},finish(){g.aim(1);jobs.delete(g)},
  draw(){const{s,b}=g;if(!s)return;const W0=e.clientWidth,H=e.clientHeight,c=g.c.x,m=g.pad||0,sh=(b.x-m)*c,x=s.x.x-sh;ink.style.clipPath=`inset(${n2(s.y.x)}px ${n2(W0-x-s.w.x)}px ${n2(H-s.y.x-s.h.x)}px ${n2(x)}px round ${g.r}px)`;
   if(g.plate){const w=mix(W0,b.w+m*2,c),r=px(getComputedStyle(e).borderTopLeftRadius);g.plate.style.clipPath=`inset(0px ${n2(W0-w)}px 0px 0px round ${r}px)`;g.face.style.clipPath=`inset(1px ${n2(W0-w+1)}px 1px 1px round ${r-1}px)`;
    const on=g.cur();for(const t of g.list()){const o=t===on?1:cl(1-c*2.2);t.style.opacity=o>=1?"":o.toFixed(3);t.style.pointerEvents=t===on||c<.5?"":"none";t.style.transform=c?`translate3d(${n2(t===on?-sh:-sh*.5)}px,0,0)`:""}}}};
 tabsets.set(e,g);return g};
const mark=(c,quick)=>{for(const g of tabsets.values()){const t=g.list().find(x=>x.getAttribute("aria-controls")===c.id);if(!t)continue;for(const x of g.list()){const on=x===t;x.setAttribute("aria-selected",on);x.tabIndex=on?0:-1}g.aim(quick||!g.s)}};
D.addEventListener("click",e=>{const t=e.target.closest?.("[data-move-tabs] [role=tab]");if(!t)return;const b=bars.find(x=>x.el.contains(t));if(b&&b.away&&t.getAttribute("aria-selected")==="true"){barsOut();return}barsOut();M.show("#"+CSS2(t.getAttribute("aria-controls")))});
const CSS2=s=>W.CSS?.escape?W.CSS.escape(s):s;
D.addEventListener("keydown",e=>{const t=e.target.closest?.("[data-move-tabs] [role=tab]");if(!t)return;const l=tabOf(t.closest("[data-move-tabs]")).list().filter(x=>x.offsetWidth),i=l.indexOf(t),n={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:l.length-1}[e.key];if(n===undefined)return;e.preventDefault();const x=l[(n+l.length)%l.length];x.focus();x.click()});
/* 指で横に払う。指の面だけ。縦のスクロールは、そのまま */
let pan=null;
D.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"||pan)return;const v=e.target.closest?.("[data-move-swipe]");if(!v||e.target.closest("input,textarea,[data-move-free],[data-move-grip]"))return;const g=viewOf(v);if(g.at<0)return;pan={g,id:e.pointerId,x:e.clientX,y:e.clientY,v:speed()};pan.v.add(e.clientX,e.clientY)});
D.addEventListener("pointermove",e=>{if(!pan||e.pointerId!==pan.id)return;const{g}=pan,dx=e.clientX-pan.x,dy=e.clientY-pan.y;pan.v.add(e.clientX,e.clientY);if(!pan.on){if(Math.hypot(dx,dy)<8)return;if(Math.abs(dx)<Math.abs(dy)||still()){pan=null;return}pan.on=1;pan.x=e.clientX;pan.p=g.pos.x;g.pan=1;g.y=0;try{g.el.setPointerCapture(e.pointerId)}catch{}go(g)}
 const n=g.list().length-1,r=pan.p-(e.clientX-pan.x)/g.el.clientWidth;g.pos.v=0;g.pos.x=r<0?r*.3:r>n?n+(r-n)*.3:r});
for(const k of["pointerup","pointercancel"])D.addEventListener(k,e=>{if(!pan||e.pointerId!==pan.id)return;const{g,on,v}=pan;pan=null;if(!on)return;g.pan=0;const u=k==="pointerup"?-v.get()[0]/g.el.clientWidth:0,n=g.list(),i=cl(Math.round(g.pos.x+cl(u*.18,-.6,.6)),0,n.length-1);if(i===g.at){g.pos.to=i;g.pos.v=u;go(g)}else M.show(n[i],{v:u||.001})});

/* ---- 3. 一覧 ---- */
const lists=new Map();let held=null;
const docY=e=>{let y=0;for(;e;e=e.offsetParent)y+=e.offsetTop;return y};
const fresh=e=>({el:e,ox:sp(0),oy:sp(0),a:sp(1)});
const paint=(i,g)=>{const x=i.ox.x,y=i.oy.x,a=i.a.x,l=i.lift||0,s=mix(.96,1,cl(a))+(l?.02:0);i.el.style.transform=x||y||s!==1?`translate3d(${n2(x)}px,${n2(y)}px,0) scale(${s.toFixed(4)})`:"";i.el.style.opacity=a>=1?"":cl(g?a*a:(a-.2)/.8).toFixed(3)};
class List{
 constructor(e){this.el=e;this.rank=0;this.m=new Map();this.g=new Set();this.w=e.clientWidth;this.look();this.ob=new MutationObserver(()=>this.flow());this.ob.observe(e,{childList:true});new ResizeObserver(()=>{if(e.clientWidth!==this.w||!jobs.has(this)&&!held){this.w=e.clientWidth;this.look()}}).observe(e)}
 kids(){return[...this.el.children].filter(c=>!c.hasAttribute("data-move-ghost"))}
 look(){for(const c of this.kids()){const i=this.m.get(c)||fresh(c);Object.assign(i,{x:c.offsetLeft,y:c.offsetTop,w:c.offsetWidth,h:c.offsetHeight});this.m.set(c,i)}this.f=this.with().map(e=>({e,y:docY(e)}))}
 with(){return[...D.querySelectorAll("[data-move-with]")]}
 /* HTMLが変わった直後、描かれる前に呼ばれる。前の場所に置き直してから、ばねで新しい場所へ */
 flow(){const{el:e,m}=this,kids=this.kids(),calm=still();let n=0;
  const gone=[...m.keys()].filter(c=>c.parentNode!==e);
  for(const c of gone){const i=m.get(c);m.delete(c);if(!calm&&!c.hasAttribute("data-move-away")){const k=c.cloneNode(true);k.setAttribute("data-move-ghost","");k.setAttribute("aria-hidden","true");k.inert=true;for(const q of[k,...k.querySelectorAll("[id]")])q.removeAttribute("id");k.style.cssText=`position:absolute;left:${i.x}px;top:${i.y}px;width:${i.w}px;height:${i.h}px;margin:0;box-sizing:border-box;pointer-events:none;z-index:-1`;e.append(k);const g={...i,el:k,a:sp(i.a.x,0),ox:sp(i.ox.x),oy:sp(i.oy.x)};this.g.add(g);paint(g,1);n++}}
  if(this.g.size)e.style.isolation="isolate";
  for(const c of kids){const x=c.offsetLeft,y=c.offsetTop;let i=m.get(c);if(!i){i=fresh(c);if(!calm){i.a.x=0;n++}m.set(c,i)}else if(!calm&&(i.x!==x||i.y!==y)){i.ox.x+=i.x-x;i.oy.x+=i.y-y;n++}Object.assign(i,{x,y,w:c.offsetWidth,h:c.offsetHeight});if(i!==held?.i)paint(i)}
  for(const w of this.with()){const o=this.f.find(q=>q.e===w),y=docY(w);let i=this.fw?.get(w);if(o&&!calm&&o.y!==y){if(!i)(this.fw??=new Map()).set(w,i=fresh(w));i.oy.x+=o.y-y;paint(i);n++}}
  this.f=this.with().map(q=>({e:q,y:docY(q)}));this.ob.takeRecords();if(held?.l===this)hold();if(n&&!calm)go(this)}
 step(dt){let q=1;const f=i=>{let r=1;if(i===held?.i){r=0}else{run(i.ox,dt,S.move,S.z);run(i.oy,dt,S.move,S.z);r=rest(i.ox,.2)&rest(i.oy,.2)}run(i.a,dt,i.a.to?S.move:S.out,1);r&=rest(i.a,.004);q&=r;return r};
  for(const i of this.m.values())if(i.ox.x||i.oy.x||i.ox.v||i.oy.v||i.a.x!==1||i===held?.i){f(i);paint(i)}
  for(const i of this.g){if(f(i)){i.el.remove();this.g.delete(i)}else paint(i,1)}
  for(const i of this.fw?.values()||[])if(i.oy.x||i.oy.v){f(i);paint(i)}
  if(!this.g.size)this.el.style.removeProperty("isolation");this.ob.takeRecords();if(held?.l===this)creep(dt);return q}
 finish(){if(held?.l===this)return;for(const i of[...this.m.values(),...this.fw?.values()||[]]){i.ox=sp(0);i.oy=sp(0);i.a=sp(1);paint(i)}for(const i of this.g)i.el.remove();this.g.clear();this.ob.takeRecords();jobs.delete(this);this.look()}
}
const listOf=e=>lists.get(e)||(lists.set(e,new List(e)),lists.get(e));
/* 持って並べ替える。持った行は動かさず、まわりの行を入れ替える */
const order=(l,c,j)=>{const k=l.kids(),i=k.indexOf(c);if(i<0||j<0||j>=k.length||i===j)return 0;if(j>i)for(let n=i+1;n<=j;n++)l.el.insertBefore(k[n],c);else{const r=c.nextSibling;for(let n=j;n<i;n++)l.el.insertBefore(k[n],r)}l.ob.takeRecords();l.flow();return 1};
const hold=()=>{const{i,l}=held,one=l.kids().every(c=>c.offsetLeft===i.x);i.oy.x=held.y-held.py+(scrollY-held.sy)+held.vy-i.y;i.ox.x=one?0:held.x-held.px+held.vx-i.x;i.ox.v=i.oy.v=0;paint(i)};
const creep=dt=>{const h=held;if(!h.on)return;const y=h.y,z=70,u=y<z?-(1-y/z):y>innerHeight-z?1-(innerHeight-y)/z:0;if(u)scrollBy(0,u*900*dt);hold();
 const{i,l}=h,cx=i.x+i.ox.x+i.w/2,cy=i.y+i.oy.x+i.h/2;let b=-1,q=1e9;const k=l.kids();k.forEach((c,n)=>{const m=l.m.get(c),d=Math.hypot(m.x+m.w/2-cx,m.y+m.h/2-cy)+(c===i.el?-6:0);if(d<q){q=d;b=n}});if(k[b]!==i.el)order(l,i.el,b)};
D.addEventListener("pointerdown",e=>{const g=e.target.closest?.("[data-move-grip]"),c=g?.closest("[data-move-list]>*");if(!c||e.button||held)return;const l=listOf(c.parentElement),i=l.m.get(c);if(!i)return;l.look();
 held={l,i,g,id:e.pointerId,x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,sy:scrollY,vx:i.x+i.ox.x,vy:i.y+i.oy.x,v:speed(),was:l.kids()};held.v.add(e.clientX,e.clientY);try{g.setPointerCapture(e.pointerId)}catch{}});
D.addEventListener("pointermove",e=>{if(!held||e.pointerId!==held.id)return;const h=held;h.x=e.clientX;h.y=e.clientY;h.v.add(e.clientX,e.clientY);if(!h.on){if(Math.hypot(h.x-h.px,h.y-h.py)<4)return;h.on=1;h.i.lift=1;h.i.el.setAttribute("data-move-held","");h.i.el.style.position="relative"}if(still())creep(0);else go(h.l)});
const drop=back=>{const h=held;held=null;if(!h)return;const{i,l}=h;if(!h.on)return;i.lift=0;i.el.removeAttribute("data-move-held");i.el.style.removeProperty("position");if(back)order(l,i.el,h.was.indexOf(i.el));else[i.ox.v,i.oy.v]=h.v.get();if(l.kids().every(c=>c.offsetLeft===i.x))i.ox.v=0;if(still()){i.ox=sp(0);i.oy=sp(0);paint(i)}else go(l);if(!back&&l.kids().some((c,n)=>c!==h.was[n]))tell(l.el,"movesort",{order:l.kids()})};
D.addEventListener("pointerup",e=>{if(held?.id===e.pointerId)drop()});D.addEventListener("pointercancel",e=>{if(held?.id===e.pointerId)drop()});
D.addEventListener("keydown",e=>{const c=e.target.closest?.("[data-move-grip]")?.closest("[data-move-list]>*"),d={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[e.key];if(!c||!d)return;e.preventDefault();const l=listOf(c.parentElement);if(order(l,c,l.kids().indexOf(c)+d)){c.scrollIntoView({block:"nearest"});tell(l.el,"movesort",{order:l.kids()})}});

/* ---- 4. スクロールで、棒がまとまる ---- */
let bars=[],lastY=0,far=0,skip=0;
/* 狭い画面だけ。1画面分より多く送れる時だけ。動きを減らす設定では、出したまま */
const room=()=>R.scrollHeight-innerHeight,may=()=>(innerWidth<=V.barWide||innerHeight<=V.barShort)&&room()>innerHeight&&!still();
const barOf=e=>{const top=e.dataset.moveBar==="top",b={el:e,top,rank:4,away:0,h:0,s:sp(0)};if(!top){const g=tabOf(e);b.g=g;if(!g.plate){g.plate=el("i","move-plate");g.face=el("i","move-plate");e.append(g.plate,g.face);g.pad=px(getComputedStyle(e).paddingLeft);g.aim(1)}}
 Object.assign(b,{set(on){on=on&&!e.hasAttribute("data-move-hold")&&!e.contains(D.activeElement?.matches(":focus-visible")?D.activeElement:null)?1:0;if(b.away===on)return;b.away=on;e.toggleAttribute("data-move-small",!!on);tell(e,"movebar",{small:!!on});if(top){b.h=e.offsetHeight+px(getComputedStyle(e).top)+2;b.s.to=on;still()?b.finish():go(b)}else{b.g.c.to=on;still()?b.g.aim(1):b.g.aim()}},
  step(dt){run(b.s,dt,S.move,1);const q=rest(b.s,.002);b.draw();return q},finish(){b.s=sp(b.away);b.draw();jobs.delete(b)},draw(){e.style.transform=b.s.x?`translate3d(0,${n2(-b.s.x*b.h)}px,0)`:""}});return b};
const barsOut=()=>{for(const b of bars)b.set(0);lastY=scrollY;far=0};
M.bars=barsOut;
addEventListener("scroll",()=>{if(!bars.length)return;const m=room(),y=cl(scrollY,0,Math.max(0,m)),d=y-lastY;lastY=y;if(!d)return;if(held||now||D.activeElement?.matches("input:not([type=range]),textarea,select"))return;if(d*far<0)far=0;far+=d;
 if(!may()||y<=V.barEdge||y>=m-V.barEdge){for(const b of bars)b.set(0)}else if(far>V.barDown)for(const b of bars)b.set(1);else if(far<-V.barUp)for(const b of bars)b.set(0)},{passive:true});
D.addEventListener("focusin",e=>{if(bars.some(b=>b.el.contains(e.target))&&e.target.matches(":focus-visible"))barsOut()});

/* ---- 付けた物を探す ---- */
M.scan=()=>{for(const e of D.querySelectorAll("[data-move-list]"))listOf(e);for(const e of D.querySelectorAll("[data-move-tabs]")){const g=tabOf(e);if(!g.s)g.aim(1);for(const t of g.list())t.tabIndex=t.getAttribute("aria-selected")==="true"?0:-1}
 for(const e of D.querySelectorAll("[data-move-views]")){const g=viewOf(e);if(g.at<0){const n=g.list(),i=n.findIndex(x=>!x.hidden);g.at=Math.max(0,i);g.pos=sp(g.at);g.finish()}}
 bars=bars.filter(b=>b.el.isConnected);for(const e of D.querySelectorAll("[data-move-bar]"))if(!bars.some(b=>b.el===e))bars.push(barOf(e))};
const tabs=()=>{for(const g of tabsets.values())g.aim(1)};
const boot=()=>{read();M.scan();lastY=scrollY;const o=new ResizeObserver(()=>{for(const g of tabsets.values())g.aim(!jobs.has(g))});for(const e of D.querySelectorAll("[data-move-tabs]"))o.observe(e);D.fonts?.ready.then(()=>{tabs();for(const l of lists.values())if(!jobs.has(l))l.look()})};
let iw=innerWidth;addEventListener("resize",()=>{if(innerWidth===iw)return;iw=innerWidth;flush();if(!may())barsOut();tabs()});
calmer.addEventListener("change",()=>{if(still()){flush();barsOut()}});new MutationObserver(()=>{if(still()){flush();barsOut()}}).observe(R,{attributes:true,attributeFilter:["data-motion"]});
D.readyState==="loading"?addEventListener("DOMContentLoaded",boot):boot();
})();
