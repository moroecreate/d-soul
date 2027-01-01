/* @@NAME@@ @@VERSION@@ 曲がるガラス。MIT License, Copyright (c) @@YEAR@@ @@HOLDER@@。外の部品なし。この1枚だけで動く
   写真の上に浮くボタンと、スイッチのつまみが、後ろの絵を縁で曲げて見せる。後ろの絵とガラスを、同じ1枚に同じコマで描く(WebGL)
   1. この中身を、画面の終わりの script の中に、1字も変えずに入れる。ファイルのまま読み込んでもよい
   2. 写真とボタンを、同じ箱に入れる。後ろは img だけ。別のサイトの写真は読めず、ぼかしの面になる
        <div data-lens-scene>
          <div data-lens-back><img alt="写真の中身" src="photo.jpg"></div>
          <div data-lens-float><button type="button" class="btn" data-lens>次の写真</button></div>
        </div>
   3. スイッチは <button type="button" data-lens-switch role="switch" aria-checked="false">通知を出す</button>。切り替わると change が届く。下の面の色は --lens-ground に書く
   使うのは、写真の上の、短い言葉のボタンだけ。1画面に2つまで。字が多い面は kit.css の .glass。一覧、文章、取り消せない操作には使わない
   具合はCSSの値で変える。--lens-bend 曲がりの強さ(0〜2、はじめは1.25)、--lens-width 曲がる縁の幅(0.3〜1、はじめは0.8)、--lens-flow 液体らしさ(0〜2、はじめは1)
   値を変えた時は Lens.tune()、後ろの写真を動かした時は Lens.update()、入れ替えた時は Lens.recopy()、部品を後から足した時は Lens.scan()
   字の後ろは、写真の明るさを測って自動で暗くする。描けない時はぼかしの面、透けを減らす設定では透けない面、動きを減らす設定では伸びずゆれない */
const Lens=(()=>{
const CSS=`
/* 箱、絵、ボタンの並び。自分のCSSで書けば、そちらが勝つ */
:where([data-lens-scene]){position:relative;overflow:hidden;isolation:isolate}:where([data-lens-back]>img){display:block;width:100%;object-fit:cover}:where([data-lens-float]){position:absolute;inset:auto 16px 16px;display:flex;flex-wrap:wrap;gap:12px}:where([data-lens]){position:relative;cursor:pointer}
.lens-gl{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
[data-lens][data-lens]{border:0;background:transparent;color:#F3F8FC;transition:none;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
[data-lens][data-lens]:is(:hover,:active){background:transparent;transform:none}
/* つまみの付いたスイッチ。--lens-ground は、スイッチの下の面の色 */
[data-lens-switch]{--sw-on:var(--acc,#0A7AFF);--sw-off:var(--g3,#C9D1D8);--sw-line:var(--edge,#75848F);--sw-ground:var(--lens-ground,var(--g1,#131A20));display:flex;align-items:center;gap:16px;min-height:44px;padding:0;border:0;background:transparent;color:inherit;font:inherit;text-align:start;cursor:pointer;touch-action:pan-y;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
.lens-sw{position:relative;isolation:isolate;flex:none;width:72px;height:44px;margin-inline-start:auto}
.lens-track{position:absolute;left:0;top:6px;width:72px;height:32px;border-radius:16px;overflow:hidden;background:var(--sw-off);box-shadow:inset 0 0 0 1px var(--sw-line)}
.lens-track::after{content:"";position:absolute;inset:0;background:var(--sw-on);opacity:var(--p,0)}
.lens-dot{position:absolute;left:-20px;top:-10px;width:112px;height:64px;pointer-events:none}
.lens-knob{display:none;position:absolute;left:3px;top:9px;width:38px;height:26px;border-radius:13px;background:#F7FAFC;box-shadow:inset 0 0 0 1.5px rgb(40 56 70/.45)}
/* 描けない時は、ぼかしの面にする */
.lens-flat .lens-gl,.lens-flat .lens-dot,.lens-solid .lens-gl,.lens-solid .lens-dot{display:none}
.lens-flat .lens-knob,.lens-solid .lens-knob{display:block}
.lens-flat [data-lens][data-lens]{background:rgb(10 16 22/.62);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgb(255 255 255/.5)}
/* 透けを減らす設定の時は、不透明な面にする */
.lens-solid [data-lens][data-lens]{color:var(--ink,#DCE4EB);background:var(--g1,#131A20);border:1px solid var(--edge,#75848F)}
@media (forced-colors:active){[data-lens],.lens-track,.lens-knob{border:1px solid}.lens-gl,.lens-dot{display:none}.lens-knob{display:block}}
`;
const R=document.documentElement,MAX=4;
/* 変えられる所(px)。bezel=曲がる縁の幅、push=内側を大きく見せる量、lip=縁で外側を映す量、dome=真ん中のふくらみ、swell=押した時のふくらみ、pull=引っぱれる長さ、stick=くっつき始める近さ */
const SHAPE={button:{bezel:26,push:7.5,lip:7,dome:.12},knob:{bezel:16,push:3,lip:9,dome:.1},swell:3.5,pull:44,stick:15};
const VS=`attribute vec2 a;uniform vec4 uBox;uniform vec2 uRes;varying vec2 p;void main(){p=uBox.xy+a*uBox.zw;vec2 c=p/uRes*2.-1.;gl_Position=vec4(c.x,-c.y,0.,1.);}`;
const HEAD=`precision highp float;varying vec2 p;uniform vec2 uRes;`;
/* 絵を、後ろの部品と同じ所に描く */
const PIC=HEAD+`uniform sampler2D uT;uniform vec4 uRect,uCrop;void main(){gl_FragColor=vec4(texture2D(uT,uCrop.xy+(p-uRect.xy)/uRect.zw*uCrop.zw).rgb,1.);}`;
const SHOW=HEAD+`uniform sampler2D uT;void main(){gl_FragColor=vec4(texture2D(uT,vec2(p.x,uRes.y-p.y)/uRes).rgb,1.);}`;
const BLUR=HEAD+`uniform sampler2D uT;uniform vec2 uD;void main(){vec2 q=vec2(p.x,uRes.y-p.y)/uRes,d=uD/uRes;gl_FragColor=texture2D(uT,q)*.2270+(texture2D(uT,q+d*1.3846)+texture2D(uT,q-d*1.3846))*.3162+(texture2D(uT,q+d*3.2308)+texture2D(uT,q-d*3.2308))*.0703;}`;
/* ガラス。uA=中心と半分の大きさ、uB=角の丸みと伸びる向きと伸び、uC=暗さ、曲がり、縁の幅、押し具合 */
const glass=knob=>HEAD+`uniform vec4 uA[${MAX}],uB[${MAX}],uC[${MAX}];uniform float uN,uK,uPx;uniform vec3 uGlass;uniform vec4 uTap;
${knob?"uniform vec3 uGround,uOff,uOn,uLine;uniform vec4 uTrack;uniform float uP,uWhite;":"uniform sampler2D uT,uS;"}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float one(vec2 q,vec4 A,vec4 B){q-=A.xy;vec2 u=B.yz;q+=u*dot(q,u)*(1./B.w-1.)+vec2(-u.y,u.x)*dot(q,vec2(-u.y,u.x))*(B.w-1.);vec2 w=abs(q)-(A.zw-B.x);float m=max(w.x,w.y);if(m<0.)m=-smin(-w.x,-w.y,clamp(-m*4.,.001,12.));return length(max(w,0.))+min(m,0.)-B.x;}
float field(vec2 q){float d=1e4;for(int i=0;i<${MAX};i++){if(float(i)>=uN)break;float e=one(q,uA[i],uB[i]);d=i==0?e:smin(d,e,uK);}return d;}
${knob?`vec3 back(vec2 q,float m){vec2 w=abs(q-uTrack.xy)-vec2(uTrack.z-uTrack.w,0.);float d=length(vec2(max(w.x,0.),w.y))-uTrack.w;vec3 c=mix(mix(uOff,uLine,smoothstep(-1.5,-.5,d)),uOn,uP);return mix(uGround,c,smoothstep(.7,-.7,d));}`
:`vec3 back(vec2 q,float m){vec2 t=vec2(q.x,uRes.y-q.y)/uRes;return mix(texture2D(uS,t).rgb,texture2D(uT,t).rgb,m);}`}
void main(){float d=field(p);if(d>1.5)discard;
 vec2 e=vec2(1.25,0.),g=vec2(field(p+e.xy)-field(p-e.xy),field(p+e.yx)-field(p-e.yx))/2.5;float l=max(length(g),.35);vec2 n=g/l;d/=mix(max(length(g),.6),1.,smoothstep(0.,6.,-d));
 float sum=0.,bow=0.,rin=0.;vec4 C=vec4(0.);vec2 dome=vec2(0.);for(int i=0;i<${MAX};i++){if(float(i)>=uN)break;float w=exp(-max(one(p,uA[i],uB[i]),-20.)*.2);vec2 q=(p-uA[i].xy)/uA[i].zw;sum+=w;C+=uC[i]*w;bow+=min(1.,dot(q,q)*.6)*w;rin+=min(uA[i].z,uA[i].w)*w;dome+=(p-uA[i].xy)*(1.-min(1.,q.y*q.y))*(1.-min(1.,q.x*q.x*.6))*w;}C/=sum;dome/=sum;bow/=sum;rin/=sum;
 float in_=max(-d,0.),b=min(BEZEL*C.z*(1.3-.5*bow),rin),t=min(1.,in_/b),f=min(1.,length(g)*1.4),e1=max(0.,1.-t/.45),m=smoothstep(0.,.45,t)*pow(1.-t,1.15);
 /* 縁では外側を縮めて映し、内側は少し大きく見せる。途中で止まる所を作らないので、線に伸びない */
 float s=f*C.z*(PUSH*m*C.y/(.6+.4*C.y)-LIP*e1*e1*C.y);
 /* 縁から内へ曲げ、真ん中は水滴のようにふくらませる */
 vec2 o=-n*s-dome*DOME*C.y;
 if(uTap.w>0.){vec2 r=p-uTap.xy;float a=length(r)+.01,z=(a-uTap.z)/11.;o+=r/a*z*exp(-z*z)*uTap.w;}
 vec3 c=back(p+o,smoothstep(1.,9.,in_));
 c=mix(c,uGlass,C.x*mix(.42,1.,smoothstep(0.,10.,in_)));
 /* 縁の光。左上から当たり、右下へ抜ける。押した所は少し明るい */
 float k=dot(n,vec2(-.5,-.866)),a=k>0.?pow(k,2.2)*.95:pow(-k,2.6)*.6,near=C.w*exp(-dot(p-uTap.xy,p-uTap.xy)/1400.);
 float line=min(1.,in_*uPx*.8)*exp(-pow(max(0.,in_-.7)/.55,2.)),body=exp(-in_/3.6)*.2;
 float hi=min(1.,line*(.2+a*.8+near*.5)+body*(.15+a+near*.8));c=mix(c,vec3(1.),hi);
 ${knob?"vec3 white=mix(vec3(.969,.98,.988),vec3(.157,.22,.275),.45*smoothstep(1.9,1.1,in_));c=mix(c,white,uWhite);":""}
 float al=clamp(.5-d*uPx,0.,1.);gl_FragColor=vec4(c*al,al);}`;
const fill=(s,o)=>s.replace("BEZEL",o.bezel.toFixed(1)).replace("PUSH",o.push.toFixed(1)).replace("LIP",o.lip.toFixed(1)).replace("DOME",o.dome.toFixed(3));
if(typeof document==="undefined"||!document.body)return{SHAPE,VS};
document.head.append(Object.assign(document.createElement("style"),{textContent:CSS}));
const el=(n,c)=>{const e=document.createElement(n);e.className=c;return e};
const FIRST={"--lens-bend":1.25,"--lens-width":.8,"--lens-flow":1},num=(e,n,a,b)=>{const v=parseFloat(getComputedStyle(e).getPropertyValue(n));return Math.min(b,Math.max(a,isNaN(v)?FIRST[n]:v))};
const solid=()=>R.dataset.glass==="solid"||matchMedia("(prefers-reduced-transparency:reduce)").matches;
const calm=()=>R.dataset.motion==="reduce"||matchMedia("(prefers-reduced-motion:reduce)").matches;
const ratio=()=>Math.min(3,window.devicePixelRatio||1);
/* ── 描く道具 ── */
const open=(c,alpha)=>{const o={alpha,antialias:false,depth:false,premultipliedAlpha:true},gl=c.getContext("webgl2",o)||c.getContext("webgl",o);if(!gl)return null;const two=!!gl.createVertexArray&&!!gl.texStorage2D,b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
 const prog=fs=>{const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(h));gl.attachShader(P,h)}gl.bindAttribLocation(P,0,"a");gl.linkProgram(P);const u={};return{P,u:n=>u[n]??=gl.getUniformLocation(P,n)}};
 const tex=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
 const quad=(q,w,h,box)=>{gl.uniform2f(q.u("uRes"),w,h);gl.uniform4f(q.u("uBox"),...(box||[0,0,w,h]));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
 return{gl,two,prog,tex,quad}};
const shapes=(gl,q,L,o)=>{const A=new Float32Array(MAX*4),B=new Float32Array(MAX*4),C=new Float32Array(MAX*4);L.forEach((g,i)=>{A.set([g.x,g.y,g.hw,g.hh],i*4);B.set([g.r,g.ux,g.uy,g.st],i*4);C.set([g.dim,g.bend,g.width,g.press],i*4)});gl.uniform4fv(q.u("uA[0]"),A);gl.uniform4fv(q.u("uB[0]"),B);gl.uniform4fv(q.u("uC[0]"),C);gl.uniform1f(q.u("uN"),L.length);gl.uniform1f(q.u("uK"),Math.max(.01,o.k));gl.uniform1f(q.u("uPx"),o.px);gl.uniform3f(q.u("uGlass"),10/255,16/255,22/255);gl.uniform4f(q.u("uTap"),...o.tap)};
/* ── 動き ── ばね1つを1コマ進める。zは止まりやすさ(1で、ゆれない) */
const spring=(x=0)=>({x,v:0,to:x,k:300,z:1});
const step=(s,dt)=>{if(calm()){s.x=s.to;s.v=0;return 0}for(let i=0;i<4;i++){s.v+=((s.to-s.x)*s.k-s.v*2*s.z*Math.sqrt(s.k))*dt/4;s.x+=s.v*dt/4}if(Math.abs(s.to-s.x)<.002*(s.unit||1)&&Math.abs(s.v)<.02*(s.unit||1)){s.x=s.to;s.v=0;return 0}return 1};
/* 動く物は、全部この1つの輪で進めて、同じコマで描く */
const all=new Set(),live=new Set();let raf=0,last=0;
const wake=o=>{live.add(o);if(!raf){last=0;raf=requestAnimationFrame(loop)}};
const loop=t=>{const dt=last?Math.min(.032,Math.max(.001,(t-last)/1000)):1/60;last=t;raf=0;const go=[...live];live.clear();for(const o of go)if(o.frame(dt))live.add(o);if(live.size)raf=requestAnimationFrame(loop)};
/* ── 絵の上のガラス ── */
const scene=box=>{const back=box.querySelector("[data-lens-back]");if(!back)return;const cv=el("canvas","lens-gl");cv.setAttribute("aria-hidden","true");const S={box,cv,list:[],link:0,tap:[0,0,0,0],age:9,flow:1,grid:undefined};let K,pic,show,blur,gls,F=[],tx=new Map(),W=0,H=0,px=1;
 const flat=v=>{box.classList.toggle("lens-flat",v);S.flat=v};
 const init=()=>{try{K=open(cv,false);if(!K)return flat(true);pic=K.prog(PIC);show=K.prog(SHOW);blur=K.prog(BLUR);gls=K.prog(fill(glass(0),SHAPE.button));F=[];tx=new Map();W=0;flat(false)}catch(e){console.warn("Lens:",e);flat(true)}};
 cv.addEventListener("webglcontextlost",e=>{e.preventDefault();flat(true)});cv.addEventListener("webglcontextrestored",()=>{init();wake(S)});
 back.after(cv);init();
 const imgs=()=>back.matches("img")?[back]:[...back.querySelectorAll("img")];
 /* 絵を読み込む。別の場所の絵で読めない時は、ぼかしに替える */
 const load=()=>{const{gl,two,tex}=K,L=imgs();if(!L.length)throw 0;for(const i of L){if(!i.complete||!i.naturalWidth||tx.get(i)?.src===i.currentSrc+i.src)continue;const m=Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)),z=Math.min(1,m/Math.max(i.naturalWidth,i.naturalHeight));let s=i;if(z<1){s=el("canvas","");s.width=i.naturalWidth*z;s.height=i.naturalHeight*z;s.getContext("2d").drawImage(i,0,0,s.width,s.height)}const t=tx.get(i)?.t||tex();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);if(two){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}tx.set(i,{t,src:i.currentSrc+i.src})}for(const[i,v]of tx)if(!L.includes(i)){gl.deleteTexture(v.t);tx.delete(i)}};
 const fit=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return 0;px=Math.min(ratio(),Math.sqrt(3.6e6/(w*h)));const a=Math.round(w*px),b=Math.round(h*px);if(cv.width!==a||cv.height!==b||!F.length){cv.width=a;cv.height=b;const{gl,tex}=K;for(const f of F){gl.deleteTexture(f.t);gl.deleteFramebuffer(f.f)}F=[[a,b],[a>>1,b>>1],[a>>1,b>>1]].map(([w,h])=>{const t=tex();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}})}W=w;H=h;return 1};
 const draw=(B,rects)=>{const{gl,quad}=K,into=f=>{gl.bindFramebuffer(gl.FRAMEBUFFER,f?f.f:null);gl.viewport(0,0,f?f.w:cv.width,f?f.h:cv.height)},use=(q,t)=>{gl.useProgram(q.P);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(q.u("uT"),0)};
  gl.disable(gl.BLEND);into(F[0]);gl.clearColor(10/255,16/255,22/255,1);gl.clear(gl.COLOR_BUFFER_BIT);
  for(const{i,q}of rects){const t=tx.get(i);if(!t||q.x>W||q.y>H||q.x+q.w<0||q.y+q.h<0)continue;const z=Math.max(q.w/i.naturalWidth,q.h/i.naturalHeight),cw=q.w/z/i.naturalWidth,ch=q.h/z/i.naturalHeight;use(pic,t.t);gl.uniform4f(pic.u("uRect"),q.x,q.y,q.w,q.h);gl.uniform4f(pic.u("uCrop"),(1-cw)/2,(1-ch)/2,cw,ch);quad(pic,W,H,[q.x,q.y,q.w,q.h])}
  const L=S.list;into(null);use(show,F[0].t);quad(show,W,H);if(!L.length)return;
  const P=34,x0=Math.max(0,Math.min(...L.map(g=>g.x-g.hw*g.st))-P),y0=Math.max(0,Math.min(...L.map(g=>g.y-g.hh*1.2))-P),x1=Math.min(W,Math.max(...L.map(g=>g.x+g.hw*g.st))+P),y1=Math.min(H,Math.max(...L.map(g=>g.y+g.hh*1.2))+P),area=[x0,y0,x1-x0,y1-y0];if(area[2]<=0||area[3]<=0)return;
  into(F[1]);use(blur,F[0].t);gl.uniform2f(blur.u("uD"),.5,0);quad(blur,W,H,area);into(F[2]);use(blur,F[1].t);gl.uniform2f(blur.u("uD"),0,.5);quad(blur,W,H,area);
  into(null);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);use(gls,F[2].t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,F[0].t);gl.uniform1i(gls.u("uS"),1);shapes(gl,gls,L,{k:S.k,px,tap:S.tap});quad(gls,W,H,area)};
 /* 1コマ: 位置を読む → ばねを進める → 字を動かす → 絵とガラスを一度に描く */
 S.frame=dt=>{if(!box.isConnected){all.delete(S);return 0}if(S.flat||solid()||K.gl.isContextLost())return 0;let on=0;
  try{if(!fit())return 0;load()}catch(e){console.warn("Lens:",e);flat(true);return 0}
  const o=box.getBoundingClientRect(),z=o.width/box.offsetWidth||1,bx=o.left+box.clientLeft*z,by=o.top+box.clientTop*z,at=e=>{const q=e.getBoundingClientRect();return{x:(q.left-bx)/z,y:(q.top-by)/z,w:q.width/z,h:q.height/z}},rects=imgs().map(i=>({i,q:at(i)}));if(S.grid===undefined)S.grid=read(back,rects);const B=at(back),f=S.flow;
  for(const g of S.list){const q=at(g.host),x0=q.x+q.w/2-g.ox.x,y0=q.y+q.h/2-g.oy.x;g.q0=q;
   for(const s of[g.e,g.ox,g.oy,g.j])on|=step(s,dt);
   const ox=g.ox.x,oy=g.oy.x,len=Math.hypot(ox,oy),sp=Math.hypot(g.ox.v,g.oy.v);g.host.style.transform=len>.01?`translate(${ox.toFixed(2)}px,${oy.toFixed(2)}px)`:"";
   g.x=x0+ox;g.y=y0+oy;const e=g.e.x*SHAPE.swell*Math.min(1.4,.4+.6*f);g.hw=q.w/2+e;g.hh=q.h/2+e*.9;g.r=Math.min(g.rad+e*.9,g.hw,g.hh);g.press=Math.max(0,g.e.x);
   /* 引っぱる向きに伸び、放すとゆれて戻る */const pull=Math.min(.16,len/360+sp/9000)*Math.min(1.5,f);g.ux=len>.5?ox/len:1;g.uy=len>.5?oy/len:0;g.st=Math.max(.8,1+pull+g.j.x*.05*f);
   const to=dark(S.grid,q,B);if(g.dim===undefined||calm())g.dim=to;else if(Math.abs(to-g.dim)>.004){g.dim+=(to-g.dim)*(1-Math.exp(-dt/(to>g.dim?.03:.18)));on=1}else g.dim=to;g.bend=g.tune*(1+.2*g.press*Math.min(1,f))}
  /* くっつき。触れたら糸がつながり、離れると細くなって切れる */
  let gap=1e3;const L=S.list;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];gap=Math.min(gap,Math.hypot(Math.max(0,Math.abs(a.x-b.x)-a.hw*a.st-b.hw*b.st),Math.max(0,Math.abs(a.y-b.y)-a.hh-b.hh)))}
  const k0=Math.min(SHAPE.stick*f,1.75*S.rest);if(gap<k0*.5)S.link=1;else if(S.link>.01){S.link*=Math.exp(-dt/.16);on=1}else S.link=0;S.k=k0*(1+1.1*S.link*Math.min(1.3,f));
  /* 押した所から広がる波 */S.age+=dt;const amp=calm()?0:7*Math.min(1.6,f)*Math.exp(-S.age*5.2);S.tap[2]=S.age*210;S.tap[3]=amp>.12?amp:0;if(S.tap[3])on=1;
  draw(B,rects);return on};
 S.tune=()=>{S.flow=num(box,"--lens-flow",0,2);S.rest=1e3;const L=S.list;for(const g of L){g.tune=num(g.host,"--lens-bend",0,2);g.width=num(g.host,"--lens-width",.3,1);g.rad=parseFloat(getComputedStyle(g.host).borderTopLeftRadius)||0}
  const q=L.map(g=>{const a=g.host.getBoundingClientRect();return[a.left-g.ox.x,a.top-g.oy.x,a.right-g.ox.x,a.bottom-g.oy.x]});for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++)S.rest=Math.min(S.rest,Math.hypot(Math.max(0,q[i][0]-q[j][2],q[j][0]-q[i][2]),Math.max(0,q[i][1]-q[j][3],q[j][1]-q[i][3])));if(S.rest<2)S.rest=1e3;wake(S)};
 S.again=()=>{S.grid=undefined;for(const v of tx.values())v.src="";wake(S)};S.reset=()=>{S.grid=undefined;S.tune()};
 all.add(S);return S};
const scenes=new WeakMap();
const button=host=>{const box=host.closest("[data-lens-scene]");if(!box)return;let S=scenes.get(box);if(!S){S=scene(box);if(!S)return;scenes.set(box,S)}if(S.list.length>=MAX)return;
 const g={host,e:spring(),ox:spring(),oy:spring(),j:spring(),tune:1,width:1,rad:0};g.ox.unit=g.oy.unit=20;S.list.push(g);let from=null,far=0,eat=0;
 const soft=()=>1-.58*Math.min(1,S.flow)-.1*Math.max(0,S.flow-1),rub=d=>{const m=SHAPE.pull*Math.min(1.5,S.flow);return m?m*(1-Math.exp(-Math.abs(d)/(m*1.3)))*Math.sign(d):0};
 host.addEventListener("pointerdown",e=>{if(e.button)return;const b=S.box.getBoundingClientRect();from=[e.clientX,e.clientY];far=0;S.tap[0]=e.clientX-b.left;S.tap[1]=e.clientY-b.top;S.age=0;g.e.to=1;g.e.k=420;g.e.z=Math.max(.5,soft());g.j.k=260;g.j.z=Math.max(.22,soft()*.6);g.j.v+=9;wake(S)});
 /* 押したまま引っぱると、伸びて付いてくる */
 host.addEventListener("pointermove",e=>{if(!from||calm()||S.flat||solid())return;const x=e.clientX-from[0],y=e.clientY-from[1];far=Math.max(far,Math.hypot(x,y));if(far<5)return;try{host.setPointerCapture(e.pointerId)}catch{}for(const[s,d]of[[g.ox,x],[g.oy,y]]){s.k=900;s.z=.9;s.to=rub(d)}wake(S)});
 const up=()=>{if(!from)return;from=null;if(far>22){eat=1;setTimeout(()=>eat=0,60)}g.e.to=0;g.e.k=260;g.e.z=Math.max(.34,soft());g.j.v-=12;for(const s of[g.ox,g.oy]){s.to=0;s.k=230;s.z=Math.max(.3,soft())}wake(S)};
 for(const n of["pointerup","pointercancel"])host.addEventListener(n,up);host.addEventListener("pointerleave",()=>{if(far<5)up()});
 /* 引っぱった後は、押した事にしない */
 host.addEventListener("click",e=>{if(eat){eat=0;e.stopImmediatePropagation();e.preventDefault()}},true)};
/* 字の後ろの一番明るい所(2px角)を測り、字が4.5:1以上になる所まで暗くする。測れない時は62% */
const CELL=2,lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;
const read=(back,rects)=>{const b=back.getBoundingClientRect(),W=Math.ceil(back.offsetWidth/CELL),H=Math.ceil(back.offsetHeight/CELL);if(!W||!H||rects.some(({i})=>!i.naturalWidth))return rects.some(({i})=>!i.complete)?undefined:null;
 try{const c=el("canvas","");c.width=W;c.height=H;const x=c.getContext("2d",{willReadFrequently:true}),k=b.width/back.offsetWidth||1;x.imageSmoothingQuality="high";for(const{i}of rects){const q=i.getBoundingClientRect(),z=Math.max(q.width/i.naturalWidth,q.height/i.naturalHeight),w=q.width/z,h=q.height/z;x.drawImage(i,(i.naturalWidth-w)/2,(i.naturalHeight-h)/2,w,h,(q.left-b.left)/k/CELL,(q.top-b.top)/k/CELL,q.width/k/CELL,q.height/k/CELL)}return{W,H,px:x.getImageData(0,0,W,H).data}}catch{return null}};
const need=c=>{/* 一番明るい所の色cに、暗い面を何割重ねるか */for(let a=.1;a<.62;a+=.02){const[r,g,b]=c.map((v,i)=>lin(v*(1-a)+[10,16,22][i]*a));if(.98/(.2126*r+.7152*g+.0722*b+.05)>=4.9)return a}return.62};
const dark=(m,q,B)=>{if(!m)return.62;let best=-1,c=[0,0,0];const L=q.x-B.x,T=q.y-B.y,x0=Math.max(0,(L+8)/CELL|0),x1=Math.min(m.W-1,(L+q.w-8)/CELL|0),y0=Math.max(0,(T+q.h*.2)/CELL|0),y1=Math.min(m.H-1,(T+q.h*.8)/CELL|0);
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=(y*m.W+x)*4,l=m.px[i]*.2126+m.px[i+1]*.7152+m.px[i+2]*.0722;if(l>best){best=l;c=[m.px[i],m.px[i+1],m.px[i+2]]}}return need(c)};
/* ── スイッチ ── つまみだけを描く。描く道具は、全部のスイッチで1つを使い回す */
const BW=72,BH=44,MX=20,MY=10;let SK,skp;
const shared=()=>{if(SK!==undefined)return SK;try{const c=el("canvas","");SK=open(c,true);if(SK){skp=SK.prog(fill(glass(1),SHAPE.knob));SK.cv=c;c.addEventListener("webglcontextlost",e=>{e.preventDefault()});c.addEventListener("webglcontextrestored",()=>{SK=undefined;for(const o of all)if(o.knob)wake(o)})}}catch(e){console.warn("Lens:",e);SK=null}return SK};
const probe=el("canvas","");probe.width=probe.height=1;const rgb=s=>{try{const x=probe.getContext("2d",{willReadFrequently:true});x.clearRect(0,0,1,1);x.fillStyle="#000";x.fillStyle=s;x.fillRect(0,0,1,1);return[...x.getImageData(0,0,1,1).data].slice(0,3).map(v=>v/255)}catch{return[.5,.5,.5]}};
const toggle=host=>{const box=el("span","lens-sw"),track=el("span","lens-track"),knob=el("span","lens-knob"),cv=el("canvas","lens-dot");box.setAttribute("aria-hidden","true");box.append(track,knob,cv);host.append(box);const is=()=>host.getAttribute("aria-checked")==="true",T={knob:1,x:spring(is()?1:0),h:spring(),flow:1,b:1,width:1,col:0};let dpr=0,v2;
 const draw=()=>{const K=shared();box.classList.toggle("lens-flat",!K);if(!K)return;const{gl,quad}=K,w=BW+MX*2,h=BH+MY*2,d=ratio(),W=Math.round(w*d),H=Math.round(h*d);if(K.cv.width!==W||K.cv.height!==H){K.cv.width=W;K.cv.height=H}if(dpr!==d){dpr=d;cv.width=W;cv.height=H;v2=cv.getContext("2d")}
  const x=T.x.x,o=Math.max(0,T.h.x),s=.6+.4*o,st=Math.max(.86,1+Math.min(.2,Math.abs(T.x.v)*.022)*Math.min(1.5,T.flow)),g={x:MX+22+28*x,y:MY+22,hw:32*s,hh:22*s,r:22*s,ux:1,uy:0,st,dim:0,bend:T.b*Math.min(1,o),width:T.width,press:0};
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.BLEND);gl.useProgram(skp.P);shapes(gl,skp,[g],{k:1,px:d,tap:[0,0,0,0]});const[a,b,c,e]=T.col;gl.uniform3f(skp.u("uGround"),...a);gl.uniform3f(skp.u("uOff"),...b);gl.uniform3f(skp.u("uOn"),...c);gl.uniform3f(skp.u("uLine"),...e);gl.uniform4f(skp.u("uTrack"),MX+36,MY+22,36,16);gl.uniform1f(skp.u("uP"),Math.min(1,Math.max(0,x)));gl.uniform1f(skp.u("uWhite"),1-Math.min(1,o));quad(skp,w,h);v2.clearRect(0,0,W,H);v2.drawImage(K.cv,0,0)};
 T.frame=dt=>{if(!host.isConnected){all.delete(T);return 0}const on=step(T.x,dt)|step(T.h,dt);host.style.setProperty("--p",Math.min(1,Math.max(0,T.x.x)).toFixed(3));knob.style.transform=`translateX(${(T.x.x*28).toFixed(2)}px)`;if(!solid()){if(!T.col)T.reset(1);draw()}return on};
 T.tune=()=>{T.flow=num(host,"--lens-flow",0,2);T.b=num(host,"--lens-bend",0,2);T.width=num(host,"--lens-width",.3,1);wake(T)};
 T.reset=quiet=>{const c=getComputedStyle(host),v=n=>{const e=el("i","");e.style.color=`var(${n})`;host.append(e);const r=rgb(getComputedStyle(e).color);e.remove();return r};T.col=["--sw-ground","--sw-off","--sw-on","--sw-line"].map(v);if(!quiet)T.tune()};T.again=()=>{};
 const hold=n=>{T.h.to=n;T.h.k=420;T.h.z=n?Math.max(.55,1-.45*Math.min(1,T.flow)):1;wake(T)},slide=(n,now)=>{T.x.to=n;T.x.k=now?2600:380;T.x.z=now?1:Math.max(.5,1-.42*Math.min(1,T.flow));wake(T)};
 let from=null,x0=0,drag=0,eat=0,since=0,timer=0;
 const rest=()=>{clearTimeout(timer);timer=setTimeout(()=>{timer=0;hold(host.dataset.hold==="on"?1:0)},Math.max(0,420-(performance.now()-since)))},grab=()=>{clearTimeout(timer);since=performance.now();hold(1)};
 const set=v=>{if(v!==is()){host.setAttribute("aria-checked",v);host.dispatchEvent(new Event("change",{bubbles:true}))}slide(is()?1:0)};
 host.addEventListener("pointerdown",e=>{if(e.button)return;drag=0;grab();if(!e.target.closest(".lens-sw")){rest();return}from=e.clientX;x0=T.x.x;try{host.setPointerCapture(e.pointerId)}catch{}});
 host.addEventListener("pointermove",e=>{if(from===null)return;const d=e.clientX-from;if(Math.abs(d)>4)drag=1;if(drag){let x=x0+d/28;slide(x<0?x*.2:x>1?1+(x-1)*.2:x,true)}});
 host.addEventListener("pointerup",()=>{if(from===null)return;from=null;if(drag){eat=1;setTimeout(()=>eat=0,60);set(T.x.to>.5)}rest()});
 host.addEventListener("pointercancel",()=>{from=null;slide(is()?1:0);rest()});
 host.addEventListener("click",()=>{if(eat){eat=0;return}grab();set(!is());rest()});
 new MutationObserver(()=>{if(from===null){slide(is()?1:0);if(host.dataset.hold==="on")hold(1);else if(!timer)hold(0)}}).observe(host,{attributes:true,attributeFilter:["aria-checked","data-hold"]});if(host.dataset.hold==="on")T.h.x=T.h.to=1;all.add(T)};
/* ── まとめ ── */
const each=f=>{for(const o of all)o[f]()};
const update=()=>{for(const o of all)if(!o.knob)wake(o)};
const refresh=()=>{R.classList.toggle("lens-solid",solid());each("reset")};
const ro=new ResizeObserver(()=>{cancelAnimationFrame(ro.t);ro.t=requestAnimationFrame(refresh)});
const scan=()=>{for(const e of document.querySelectorAll("[data-lens],[data-lens-switch]"))if(!e.dataset.lensOn){e.dataset.lensOn=1;if(e.matches("[data-lens-switch]"))toggle(e);else{button(e);ro.observe(e)}}for(const b of document.querySelectorAll("[data-lens-back]")){ro.observe(b);for(const i of b.querySelectorAll("img"))if(!i.complete)i.addEventListener("load",refresh,{once:true})}refresh()};
matchMedia("(prefers-reduced-transparency:reduce)").addEventListener("change",refresh);new MutationObserver(refresh).observe(R,{attributes:true,attributeFilter:["data-glass","data-theme"]});
/* 別の画面から戻った時に、描き直す */document.addEventListener("visibilitychange",()=>{if(!document.hidden)for(const o of all)wake(o)});addEventListener("pageshow",()=>{for(const o of all)wake(o)});scan();
return{update,scan,refresh,tune:()=>each("tune"),recopy:()=>{each("again");scan()}};
})();
