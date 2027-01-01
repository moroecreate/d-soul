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
class Field{
 constructor(cv,sp){this.cv=cv;this.sp=sp;this.tau=7;this.ph=.55;this.p=sp.st.c/25;this.m=0;this.hold=0;this.kd=sp.st.kd;this.vis=1;this.fr=[];
  this.size();const o={alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:"low-power",preserveDrawingBuffer:true};try{this.gl=cv.getContext("webgl",o)}catch{}
  if(this.gl){this.prog();cv.addEventListener("webglcontextlost",()=>{if(!this.dead)this.swap()})}else try{this.cx=cv.getContext("2d")}catch{}
  this.lay();if(!this.gl&&!this.cx)return;try{this.io=new IntersectionObserver(e=>this.vis=e[0].isIntersecting);this.io.observe(cv)}catch{}
  this.last=performance.now();this.go()}
 size(){const b=this.cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);this.w=b.width||360;this.h=b.height||320;this.d=d;this.cv.width=Math.round(this.w*d);this.cv.height=Math.round(this.h*d)}
 prog(){const g=this.gl,sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){this.swap();return}g.useProgram(p);this.u={};for(const n of["R","T","H","L","K","P","M","D","C","G"])this.u[n]=g.getUniformLocation(p,n);this.at=["a","b","c"].map(n=>g.getAttribLocation(p,n));this.bf=[0,0,0].map(()=>g.createBuffer());g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE)}
 /* WebGLが途中で使えなくなったら、画布を取り替えて2Dで続ける */
 swap(){const n=this.cv.cloneNode();this.gl=null;this.cv.replaceWith(n);this.cv=n;this.io?.disconnect();this.io?.observe(n);try{this.cx=n.getContext("2d")}catch{}}
 /* 格子を敷き、点ごとに「完成形での色」と「決まる順番」を持たせる */
 lay(){const st=this.w>560?8:7,n=Math.floor(this.w/st),r=Math.floor(this.h/st),x0=(this.w-(n-1)*st)/2,y0=(this.h-(r-1)*st)/2,N=n*r,A=new Float32Array(N*2),B=new Float32Array(N*4),C=new Float32Array(N*4);this.uv=[];let i=0;
  for(let y=0;y<r;y++)for(let x=0;x<n;x++,i++){const u=(x+.5)/n,v=(y+.5)/r,ax=x0+x*st,ay=y0+y*st;A[i*2]=ax;A[i*2+1]=ay;const h=Math.abs(Math.sin(x*12.9898+y*78.233)*43758.5453)%1,e=this.emer(u,v,h),od=.34+.56*(.6*e.o+.4*h);B.set([ax,ay,2,.6*e.o+.4*h],i*4);C.set([...e.c,od],i*4);this.uv.push(e)}
  Object.assign(this,{A,B,C,N,st,n,r});this.up()}
 /* 完成形。画像=4つの絵、音=高さの並ぶ棒、文=行 */
 emer(u,v,h){if(this.kd===0){const two=this.w<560,k=two?(v<.5?0:2)+(u<.5?0:1):Math.min(3,Math.floor(u*4)),a=two?(u*2)%1:(u*4)%1,b=two?(v*2)%1:v;return{k,a,b,c:ART[k](a,b),o:(k*.23+b*.3)}}
  if(this.kd===1){const j=Math.min(47,Math.floor(u*48)),on=Math.abs(v-.5)*2<LV[j]*.86;return{k:j,a:(u*48)%1,b:v,c:on?mix(AO,MI,LV[j]).map(x=>x*.95):[.02,.03,.045],o:u*.9,on}}
  const L=[.62,.94,.98,.9],q=Math.min(3,Math.floor(v*4)),f=(v*4)%1,ln=q?Math.floor(f*3):Math.floor(f*2),fy=(f*(q?3:2))%1,wd=q&&ln===2?.5:L[q],on=fy>.3&&fy<.72&&u<wd;return{k:q,a:u,b:f,c:on?(q?[.6,.68,.75]:[.9,.94,.98]):[.02,.03,.045],o:(q*.25+u*.2),on}}
 up(){const g=this.gl;if(!g)return;const ix=[];for(let y=2;y<this.r;y+=4)for(let x=2;x<this.n;x+=4)ix.push(y*this.n+x);this.gn=ix.length;g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,this.ib||(this.ib=g.createBuffer()));g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),g.STATIC_DRAW);[[this.A,2],[this.B,4],[this.C,4]].forEach(([d,k],i)=>{g.bindBuffer(g.ARRAY_BUFFER,this.bf[i]);g.bufferData(g.ARRAY_BUFFER,d,g.DYNAMIC_DRAW);g.enableVertexAttribArray(this.at[i]);g.vertexAttribPointer(this.at[i],k,g.FLOAT,false,0,0)})}
 /* 集まる先を、画面に置いた実物の位置から測る */
 aim(els){const o=this.cv.getBoundingClientRect(),R=els.map(e=>{const b=e.getBoundingClientRect();return[b.left-o.left,b.top-o.top,b.width,b.height]}),two=this.w<560;
  this.uv.forEach((e,i)=>{let x,y,z;if(this.kd===0){const[l,t,w,h]=R[e.k];x=l+e.a*w;y=t+e.b*h;z=Math.max(w/(this.n/(two?2:4)),h/(this.r/(two?2:1)))*1.55}else if(this.kd===1){const[l,t,w,h]=R[0],H=LV[e.k]*h*.933;x=l+(e.k+.5)*w/48;y=t+h/2+Math.max(-.5,Math.min(.5,e.on?(e.b-.5)/(LV[e.k]*.86):0))*H;z=e.on?Math.max(1.6,w/48*.5):.3}else{const[l,t,w,h]=R[e.k];x=l+e.a*w*(e.k?1:.8);y=t+e.b*h;z=e.on?2:.5}this.B[i*4]=x;this.B[i*4+1]=y;this.B[i*4+2]=z});
  if(this.kd===2&&document.documentElement.dataset.theme==="light")this.uv.forEach((e,i)=>e.on&&this.C.set([.09,.13,.17],i*4));this.up()}
 land(els,ms_){this.aim(els);this.t0=performance.now();this.D=ms_;return new Promise(r=>this.res=r)}
 go(){if(this.dead)return;requestAnimationFrame(t=>{if(!this.cv.isConnected){if(++this.miss>3)return this.stop()}else this.miss=0;const dt=Math.min(.05,(t-this.last)/1e3);this.fr.push(t-this.last);if(this.fr.length>90)this.fr.shift();this.last=t;if(!this.hold&&this.vis){this.step(dt/SP());if(this.cost>8&&(this.odd^=1)&&this.t0==null);else{const a=performance.now();this.draw();this.cost=(this.cost||0)*.9+(performance.now()-a)*.1}}this.go()})}
 miss=0;
 step(dt){const g=this.sp.st.g==="gen"?this.sp.st.c/25:1;this.p+=(g-this.p)*Math.min(1,dt*3.2);const q=sst(.45,1,this.p);this.k=q;const sp=1-.6*q,tw=(parseFloat(cssv("--t-wave"))||2800)/1e3;this.tau+=dt*sp;this.ph=(this.ph+dt*sp/(tw*.8))%1;if(this.t0!=null){this.m=Math.min(1,(performance.now()-this.t0)/this.D);if(this.m>=1&&this.res){const f=this.res;this.res=null;f()}}}
 draw(){const L=(this.w*FL[0]+this.h*FL[1])/100*.8,g=this.gl;if(!g)return this.flat(L);const u=this.u;g.viewport(0,0,this.cv.width,this.cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform2f(u.R,this.w,this.h);for(const[k,v]of Object.entries({T:this.tau,H:this.ph,L,K:this.k,P:this.p,M:this.m,D:this.d,G:0}))g.uniform1f(u[k],v);g.blendFunc(g.ONE,g.ONE);for(const c of[-1,0,1]){g.uniform1f(u.C,c);g.drawArrays(g.POINTS,0,this.N)}if(this.m>0){g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.uniform1f(u.G,2);g.uniform1f(u.C,0);g.drawArrays(g.POINTS,0,this.N)}
  if(this.m===0){g.uniform1f(u.G,1);g.uniform1f(u.C,0);g.drawElements(g.POINTS,this.gn,g.UNSIGNED_SHORT,0)}}
 /* WebGLが使えない端末。1つおきの点で、同じ場を描く */
 flat(L){const c=this.cx,d=this.d;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,this.w,this.h);for(let i=0;i<this.N;i++){const y=Math.floor(i/this.n),x=i%this.n;if(this.m===0&&(x+y)%2)continue;const ax=this.A[i*2],ay=this.A[i*2+1],q=sst(this.C[i*4+3]-.1,this.C[i*4+3]+.04,this.p),m0=cl(this.m*1.35-this.B[i*4+3]*.35),m=m0*m0*(3-2*m0),rgb=[-1,0,1].map(k=>{const o=13*(1-this.k*.6)*k,l=lumAt((ax+FL[0]*o)/100,(ay+FL[1]*o)/100,this.tau,this.ph,L,this.k)*[.86,.95,1.1][k+1],h=this.C[i*4+k+1];return Math.round(255*cl((l+(h*(.8+.3*l)+.05-l)*q)*(1-m)+h*m))}),z=(1.6+2.6*Math.sqrt(Math.max(...rgb)/255))*(1-m)+this.B[i*4+2]*m;c.fillStyle=`rgb(${rgb})`;c.fillRect(ax+(this.B[i*4]-ax)*m-z/2,ay+(this.B[i*4+1]-ay)*m-z/2,z,z)}}
 stop(){if(this.dead)return;this.dead=1;this.io?.disconnect();this.gl?.getExtension("WEBGL_lose_context")?.loseContext()}
}
