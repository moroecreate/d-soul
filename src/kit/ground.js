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
