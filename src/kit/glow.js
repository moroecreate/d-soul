/* @@NAME@@ @@VERSION@@ 生成中の光。MIT License, Copyright (c) @@YEAR@@ @@HOLDER@@。外の部品なし。この1枚だけで動く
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
