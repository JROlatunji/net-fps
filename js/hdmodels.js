// The eight hotdog enemies (low-poly), from the Hotdog horde models page.
// Vendored from that page's source; game.js bakes them into instanced meshes (see buildHorde).
import * as T from 'three';
const root={};
const SNAP={value:0};
const SEG=8;
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const cl=v=>v<0?0:v>255?255:v;
function dark(c,f=.7){return (cl((c>>16&255)*f)<<16)|(cl((c>>8&255)*f)<<8)|cl((c&255)*f)}

class Px{
  constructor(w,h,seed){this.w=w;this.h=h;this.d=new Uint8Array(w*h*4);this.r=rng(seed||1)}
  set(x,y,c,j=0){x=Math.round(x);y=Math.round(y);if(y<0||y>=this.h)return;x=((x%this.w)+this.w)%this.w;const i=(y*this.w+x)*4,k=j?(this.r()-.5)*2*j:0;this.d[i]=cl((c>>16&255)+k);this.d[i+1]=cl((c>>8&255)+k);this.d[i+2]=cl((c&255)+k);this.d[i+3]=255}
  fill(c,j=8){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)this.set(x,y,c,j);return this}
  rect(x,y,w,h,c,j=0){x=Math.round(x);y=Math.round(y);for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)this.set(xx,yy,c,j);return this}
  ell(cx,cy,rx,ry,c,j=0){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x-cx)/rx,b=(y-cy)/ry;if(a*a+b*b<=1)this.set(x,y,c,j)}return this}
  dot(x,y,s,c){const h=s/2;return this.rect(x-h,y-h,s,s,c)}
  line(x0,y0,x1,y1,s,c){const n=Math.ceil(Math.hypot(x1-x0,y1-y0))+1;for(let i=0;i<=n;i++)this.dot(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,s,c);return this}
  wave(cx,y0,y1,amp,per,s,c,ph=0){for(let y=y0;y<=y1;y+=.5)this.dot(cx+amp*Math.sin((y-y0)/per*Math.PI*2+ph),y,s,c);return this}
  speck(n,c,s=1,x0=0,y0=0,w=this.w,h=this.h){for(let i=0;i<n;i++)this.dot(x0+this.r()*w,y0+this.r()*h,s,c);return this}
  tex(){const w=this.w,h=this.h,o=new Uint8Array(w*h*4);for(let y=0;y<h;y++)o.set(this.d.subarray(y*w*4,(y+1)*w*4),(h-1-y)*w*4);const t=new T.DataTexture(o,w,h,T.RGBAFormat);t.magFilter=T.NearestFilter;t.minFilter=T.NearestFilter;t.wrapS=T.RepeatWrapping;t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t}
}

function mat(o){
  const m=o.basic?new T.MeshBasicMaterial():new T.MeshPhongMaterial({flatShading:true,shininess:o.shiny||0,specular:o.shiny?0x444444:0});
  if(o.map)m.map=o.map;if(o.color!==undefined)m.color.setHex(o.color);
  if(o.transparent){m.transparent=true;m.opacity=o.opacity??.6;m.depthWrite=false}
  if(o.side)m.side=o.side;
  m.onBeforeCompile=sh=>{sh.uniforms.uSnap=SNAP;sh.vertexShader='uniform float uSnap;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nif(uSnap>0.0){vec4 q=gl_Position;q.xy=floor(q.xy/q.w*uSnap+0.5)/uSnap*q.w;gl_Position=q;}')};
  m.customProgramCacheKey=()=>'ps1'+(o.basic?'b':'p');
  return m;
}

// ---------- textures ----------
const FX=128*(.5-.5/SEG);
function sausageTex(o={}){
  const W=128,H=128,p=new Px(W,H,o.seed||3),fx=FX,base=o.base||0xb5523d;
  p.fill(base,9);p.speck(70,dark(base,.82),1);p.speck(40,dark(base,1.12),1);
  if(o.char)for(let i=0;i<26;i++)p.rect(p.r()*W,p.r()*H,2+p.r()*7,1+p.r()*2,0x4e1e14,6);
  if(!o.noFace){
    const mv=o.mouthRow||48,mx=fx,rx=o.mouthW||10,ry=o.mouthH||12;
    p.ell(mx,mv,rx+2,ry+2,dark(base,.62));
    p.ell(mx,mv,rx,ry,0x320a0a);
    if(o.kraut){p.ell(mx,mv+ry*.3,rx*.85,ry*.6,0x86ad34,16);p.speck(34,0xc9de70,1,mx-rx*.8,mv-2,rx*1.6,ry)}
    else p.ell(mx,mv+ry*.5,rx*.7,ry*.42,0xd8707a,8);
    for(let x=mx-rx+2,i=0;x<mx+rx-3;x+=4,i++){if(i===2)continue;p.rect(x,mv-ry+1,3,3+(i*5)%3,0xece0b2,6)}
    for(let x=mx-rx+4,i=0;x<mx+rx-4;x+=4,i++){if(i%3===1)continue;p.rect(x,mv+ry-3,3,3,0xe2d6a6,6)}
    if(o.chili)for(let i=0;i<5;i++){const x=mx-7+i*3.5;p.line(x,mv+ry,x+p.r()*2-1,mv+ry+4+p.r()*10,2,0x6b2a12)}
    if(o.kraut)for(let i=0;i<9;i++){const x=mx-rx+p.r()*rx*2;p.line(x,mv+ry-1,x+p.r()*4-2,mv+ry+3+p.r()*7,1,0xb7d062)}
  }
  if(!o.noHead){p.line(fx+2,0,fx+3,24,3,0xc42618);p.wave(fx-3,1,17,2,14,2,0xf2c22c);p.line(fx+3,15,fx+2,27,2,0xb52012)}
  const z0=o.zigTop||78,z1=o.zigBot||116,amp=o.zigAmp||7,per=o.zigPer||17;
  if(o.chili)for(let i=0;i<110;i++)p.dot(fx-13+p.r()*26,z0-12+p.r()*(z1-z0)*.85,2+(p.r()*3|0),[0x6b2f15,0x84401a,0x4f2010][i%3]);
  for(let i=0;i<6;i++){const x=fx-12+i*5+p.r()*2;p.line(x,z0+p.r()*8,x+p.r()*2-1,z0+12+p.r()*(z1-z0)*.6,2,0xc42618)}
  p.wave(fx,z0,z1,amp,per,5,0xc42618);p.wave(fx,z0,z1,amp,per,3,0xf3c52a);
  return p.tex();
}
function bunTex(o={}){const p=new Px(64,64,o.seed||5);p.fill(o.c||0xd8a35c,11);p.speck(50,0xb67b3d,2);p.speck(40,0xeac487,1);
  if(o.burnt)p.speck(22,0x553420,3);
  if(o.crack)for(let i=0;i<4;i++){let x=p.r()*64,y=p.r()*64;for(let k=0;k<6;k++){const nx=x+p.r()*6-3,ny=y+3+p.r()*3;p.line(x,y,nx,ny,1,0x5a3a1e);x=nx;y=ny}p.dot(x,y,2,0x8cc04a)}
  return p.tex()}
function plainTex(c,j=12,sp,seed){const p=new Px(32,32,seed||9);p.fill(c,j);if(sp)p.speck(30,sp,1);return p.tex()}
function eyeTex(bs){const p=new Px(32,16,11);p.fill(0xf4f1ea,5);p.rect(0,0,32,2,0xc9c4bb);if(bs)for(let i=0;i<9;i++){let x=p.r()*32,y=4+p.r()*10;for(let k=0;k<4;k++){const nx=x+p.r()*4-2,ny=y+p.r()*3-1.5;p.line(x,y,nx,ny,1,0xc22a22);x=nx;y=ny}}return p.tex()}
function metalTex(){const p=new Px(32,32,13);p.fill(0x8b8e93,12);p.speck(26,0x8a4a26,2);p.speck(20,0x5d5f63,1);for(let i=0;i<8;i++)p.dot(4+i*8%32,4+(i*13)%28,2,0xc8cacd);return p.tex()}
function woodTex(){const p=new Px(16,32,15);p.fill(0xbf9160,10);for(let x=1;x<16;x+=4)p.line(x,0,x+1,32,1,0x9c7043);return p.tex()}
function pinTex(){const p=new Px(32,32,17);p.fill(0x2a2a2e,6);for(let x=2;x<32;x+=5)p.line(x,0,x,32,1,0x7a7a82);p.speck(8,0x6b3a2a,2);return p.tex()}
function batterTex(){const W=128,p=new Px(W,128,19);p.fill(0xd28f35,14);p.speck(90,0xa86a22,2);p.speck(70,0xedb553,1);
  p.wave(FX,8,120,10,30,6,0xc42618);p.wave(FX,8,120,10,30,4,0xf3c52a);return p.tex()}
function greenTex(){return plainTex(0x5f9c86,10,0x3f6f5e,21)}

// ---------- geometry helpers ----------
const Y=new T.Vector3(0,1,0);
const V=(x,y,z)=>new T.Vector3(x,y,z);
function capsule(h,r,rows=12,segs=SEG,prof){const pts=[],e=Math.min(.5,r*1.1/h);
  for(let i=0;i<=rows;i++){const t=i/rows;let s=1;if(t<e)s=Math.sqrt(Math.max(0,1-((e-t)/e)**2));else if(t>1-e)s=Math.sqrt(Math.max(0,1-((t-1+e)/e)**2));
    let rr=r*s*(prof?prof(t):1);if(i===0||i===rows)rr=.0001;pts.push(new T.Vector2(rr,t*h-h/2))}
  return new T.LatheGeometry(pts,segs,Math.PI+Math.PI/segs,Math.PI*2)}
const cyl={};
function cylGeo(r1,r2,sides){const k=[r1,r2,sides].join();if(!cyl[k]){const g=new T.CylinderGeometry(r2,r1,1,sides);if(sides===4)g.rotateY(Math.PI/4);cyl[k]=g}return cyl[k]}
function place(me,a,b,r1,r2,ext=.6){const d=b.clone().sub(a),n=d.clone().normalize(),A=a.clone().addScaledVector(n,-r1*ext),B=b.clone().addScaledVector(n,r2*ext);
  me.position.copy(A).add(B).multiplyScalar(.5);me.quaternion.setFromUnitVectors(Y,n);me.scale.set(1,A.distanceTo(B),1);return me}
function seg(g,a,b,r1,r2,m,sides=4,ext=.6){const me=new T.Mesh(cylGeo(+r1.toFixed(4),+r2.toFixed(4),sides),m);place(me,a,b,r1,r2,ext);g.add(me);return me}
function ball(g,p,r,m,w=8,h=6){const me=new T.Mesh(new T.SphereGeometry(r,w,h),m);me.position.copy(p);g.add(me);return me}
function box(g,p,sx,sy,sz,m){const me=new T.Mesh(new T.BoxGeometry(sx,sy,sz),m);me.position.copy(p);g.add(me);return me}
function cone(g,p,dir,r,h,m,sides=4){const me=new T.Mesh(new T.ConeGeometry(r,h,sides),m);me.quaternion.setFromUnitVectors(Y,dir.clone().normalize());me.position.copy(p).addScaledVector(dir.clone().normalize(),h/2);g.add(me);return me}
function spikes(g,c,r,dirs,m,len=.08,rad=.025){for(const d of dirs){const n=V(...d).normalize();cone(g,c.clone().addScaledVector(n,r*.85),n,rad,len,m)}}

function hand(g,w,dir,m,o={}){
  const s=o.s||1,n=dir.clone().normalize(),cd=(o.curlDir||V(0,0,1)).clone();
  let side=new T.Vector3().crossVectors(n,cd);if(side.lengthSq()<1e-4)side.set(1,0,0);side.normalize();
  const up=new T.Vector3().crossVectors(side,n).normalize();
  const pe=w.clone().addScaledVector(n,.065*s);
  if(o.fist){seg(g,w,pe.clone().addScaledVector(n,.02*s),.055*s,.055*s,m);return pe}
  seg(g,w,pe,.042*s,.038*s,m);
  for(let i=-1;i<=1;i++){const b=pe.clone().addScaledVector(side,i*.028*s);const t=b.clone().addScaledVector(n,.07*s).addScaledVector(up,(o.curl??.035)*s);seg(g,b,t,.016*s,.011*s,m)}
  const tb=w.clone().addScaledVector(n,.03*s).addScaledVector(side,-.045*s*(o.side||1));
  seg(g,tb,tb.clone().addScaledVector(n,.045*s).addScaledVector(side,-.02*s*(o.side||1)).addScaledVector(up,.02*s),.016*s,.012*s,m);
  return pe;
}

// shared materials (made once)
let M=null;
function mats(){if(M)return M;M={
  skin:mat({map:plainTex(0xd98a76,12,0xb8695a,23)}),
  bun:mat({map:bunTex()}),
  eye:mat({map:eyeTex(false)}),eyeBS:mat({map:eyeTex(true)}),
  pupil:mat({color:0x141414}),black:mat({color:0x1d1d20}),white:mat({color:0xf1efe8,side:T.DoubleSide}),
  metal:mat({map:metalTex(),shiny:30}),wood:mat({map:woodTex()}),pin:mat({map:pinTex()}),pinD:mat({map:pinTex(),side:T.DoubleSide}),
  shoe:mat({color:0x1e1714,shiny:60}),link:mat({map:plainTex(0xb5523d,10,0x8a3a2c,29)}),
  rope:mat({map:plainTex(0xc9a46a,16,0x8f6c3c,31)}),green:mat({map:greenTex()}),
  chili:mat({color:0x5c2612}),ketchup:mat({color:0xc42618}),
};return M}

// ---------- the shared hotdog body ----------
const DEF_ARM={e:[.13,-.26,.04],w:[.04,-.24,.11],hand:{}};
function hotdog(o={}){
  const m=mats(),g=new T.Group(),P={};
  const h=o.h||1.25,r=o.r||.24,hip=o.hip??.4,cy=hip+h/2,sk=o.skinMat||m.skin;
  const sm=mat({map:sausageTex(o.paint)});P.sm=sm;
  const s=new T.Mesh(capsule(h,r,12,SEG,o.prof),sm);s.position.y=cy;g.add(s);
  const hb=h*(o.bunH||.8),rb=o.rb||r*1.12,bx=o.bunX||.6,bm=o.bunPaint?mat({map:bunTex(o.bunPaint)}):m.bun;
  const bxc=o.bunXc||(r+rb*bx*.4),bz=-(o.bunZ??.06);P.buns=[];
  for(const sx of[-1,1]){const b=new T.Mesh(capsule(hb,rb,10,8),bm);b.scale.set(bx,1,1);b.position.set(sx*bxc,cy,bz);g.add(b);P.buns.push(b)}
  {const bk=new T.Mesh(capsule(hb*.96,rb,10,8),bm);bk.scale.set(bxc/rb,1,.5);bk.position.set(0,cy,bz-rb*.45);g.add(bk)}
  const outer=bxc+rb*bx;
  const ye=hip+h*(o.eyeV||.775),yc=hip+h*(o.collarV||.47),ym=hip+h*.62;
  P.ye=ye;P.yc=yc;P.ym=ym;P.cy=cy;P.top=hip+h;P.r=r;P.outer=outer;P.rb=rb;P.bxc=bxc;P.bz=bz;P.hb=hb;
  // eyes
  const eyes=o.eyes||[{x:-.088,y:0,r:.085,l:[-.38,.12]},{x:.092,y:.012,r:.08,l:[.42,-.06]}];
  const es=r/.24;
  for(const e of eyes){const c=V(e.x*es,ye+e.y,r*.8),er=e.r*(o.eyeS||1);ball(g,c,er,o.bloodshot?m.eyeBS:m.eye,8,6);
    const d=V(e.l[0],e.l[1],1).normalize(),pu=ball(g,c.clone().addScaledVector(d,er*.86),er*.4,m.pupil,6,4);pu.scale.set(1,1,.45);pu.lookAt(c.clone().addScaledVector(d,3))}
  // collar + bow tie
  const rc=r*(o.prof?o.prof(o.collarV||.47):1)*1.04;
  const col=new T.Mesh(new T.CylinderGeometry(rc,rc*1.03,.07,8,1,true,-1.3,2.6),m.white);col.position.y=yc;g.add(col);
  const bt=new T.Group();for(const sx of[-1,1]){const w=new T.Mesh(new T.ConeGeometry(.055,.1,4),m.black);w.rotation.z=sx*Math.PI/2;w.position.x=sx*.05;bt.add(w)}
  box(bt,V(0,0,0),.035,.04,.04,m.black);bt.scale.set(1,1,.55);bt.position.set(0,yc-.045,rc+.01);g.add(bt);
  // arms
  const x0=outer-.03,ysh=yc+(o.shY||-.02),aR=o.armR||.068;
  for(const side of[1,-1]){const k=side>0?'L':'R',A=(o.arms&&o.arms[k])||o.arm||DEF_ARM,t=A.t||1,am=A.mat||o.armMat||sk;
    const S=V(side*x0,ysh,o.shZ||0),E=S.clone().add(V(side*A.e[0],A.e[1],A.e[2])),Wp=E.clone().add(V(side*A.w[0],A.w[1],A.w[2]));
    seg(g,S,E,aR*t,aR*.92*t,am);seg(g,E,Wp,aR*.92*t,aR*.78*t,am);
    P['s'+k]=S;P['e'+k]=E;P['w'+k]=Wp;
    if(A.cuff)seg(g,E.clone().lerp(Wp,.82),Wp.clone().lerp(E,-.05),aR*.95,aR*.95,m.white,6,0);
    if(A.hand!==false)P['p'+k]=hand(g,Wp,Wp.clone().sub(E),o.handMat||sk,{...(A.hand||{}),side,s:(A.hand&&A.hand.s)||o.handS||1});
  }
  // legs
  const lR=o.legR||.085,hx=o.hipX||.1,hy=hip+.1;
  for(const side of[1,-1]){const k=side>0?'L':'R',L=(o.legs&&o.legs[k])||{};
    const H=V(side*hx,hy,0),A=L.a?H.clone().add(V(side*L.a[0],L.a[1],L.a[2])):V(side*(hx+.015),.07,0);
    const K=L.k?H.clone().add(V(side*L.k[0],L.k[1],L.k[2])):H.clone().lerp(A,.5).add(V(side*.005,0,.035));
    seg(g,H,K,lR,lR*.9,o.legMat||sk);seg(g,K,A,lR*.9,lR*.74,o.legMat||sk);
    const f=new T.Mesh(new T.BoxGeometry(lR*1.75,.08,lR*3),o.footMat||sk);f.position.set(A.x,A.y-.03,A.z+lR*.8);f.rotation.y=(L.yaw||0)*side;g.add(f);
    P['h'+k]=H;P['k'+k]=K;P['a'+k]=A;
  }
  return {g,P};
}

// ---------- the eight ----------
function frank(){return hotdog({arms:{L:{e:[.14,-.24,.06],w:[.05,-.22,.13]},R:{e:[.13,-.25,.03],w:[.05,-.24,.1]}}}).g}

function footlong(){const{g}=hotdog({h:1.5,r:.205,hip:.68,legR:.068,armR:.05,hipX:.09,bunH:.82,
  paint:{seed:4,zigTop:80,zigBot:118,zigAmp:6},
  arms:{L:{e:[.06,-.1,.24],w:[.06,.02,.3],hand:{curl:.02}},R:{e:[.1,-.27,-.12],w:[.02,-.26,-.06]}},
  legs:{L:{k:[0,-.35,.16],a:[.02,-.71,.1]},R:{k:[.01,-.36,-.06],a:[.02,-.64,-.24],yaw:0}}});return g}

function bruiser(){const m=mats();
  const{g,P}=hotdog({h:1.3,r:.3,hip:.42,rb:.34,legR:.115,hipX:.15,armR:.1,handS:1.45,
    paint:{seed:6,base:0xa6452f,char:1,zigAmp:8,mouthW:12},bunPaint:{burnt:1,c:0xcf9652,seed:7},
    arms:{L:{e:[.12,-.28,.08],w:[.03,-.25,.12],hand:{fist:1}},R:{e:[.22,0,.06],w:[-.05,.3,.05],hand:{fist:1}}},
    legs:{L:{k:[.03,-.22,.06],a:[.05,-.45,.02]},R:{k:[.03,-.22,.02],a:[.05,-.45,-.02]}}});
  for(const[k,sd]of[['L',1],['R',-1]]){
    const S=P['s'+k],c=S.clone().add(V(sd*.02,.05,0));
    const pd=new T.Mesh(new T.SphereGeometry(.19,7,4,0,Math.PI*2,0,Math.PI/2),m.metal);pd.position.copy(c);pd.rotation.z=-sd*.45;g.add(pd);
    spikes(g,c.clone().add(V(0,.02,0)),.19,[[sd*.5,1,0],[sd*1,.55,.35],[sd*1,.55,-.35]],m.metal,.1,.03);
    const E=P['e'+k],W=P['w'+k];
    seg(g,E.clone().lerp(W,.2),E.clone().lerp(W,.9),.12,.11,m.metal,6,0);
    const o=V(sd,0,.2).normalize();spikes(g,E.clone().lerp(W,.55),.12,[[o.x,.3,o.z],[o.x,-.3,o.z]],m.metal,.07,.022);
    const K=P['k'+k],A=P['a'+k];
    seg(g,K.clone().lerp(A,.15),K.clone().lerp(A,.85),.125,.115,m.metal,4,0);
    box(g,K.clone().add(V(0,.01,.09)),.13,.12,.06,m.metal);
    box(g,P['h'+k].clone().add(V(sd*.05,-.08,.0)),.17,.14,.2,m.metal);
  }
  for(const b of P.buns){const band=new T.Mesh(new T.CylinderGeometry(1,1,.1,8,1,true),m.metal);band.material=m.metal;
    band.scale.set(P.rb*.5*1.12,1,P.rb*1.1);band.position.set(b.position.x,P.cy-.18,b.position.z);g.add(band);
    const sd=Math.sign(b.position.x);box(g,V(b.position.x+sd*P.rb*.5,P.cy-.18,b.position.z),.05,.16,.16,m.metal)}
  // spiked sausage club
  const W=P.pR,d=V(.5,.78,-.38).normalize();const club=new T.Group();
  seg(club,W.clone().addScaledVector(d,-.14),W.clone().addScaledVector(d,.16),.035,.04,m.wood,6,0);
  seg(club,W.clone().addScaledVector(d,-.16),W.clone().addScaledVector(d,-.12),.05,.05,m.link,6,0);
  const cs=new T.Mesh(capsule(.95,.12,10,8),mat({map:sausageTex({seed:8,base:0xa13f2c,char:1,noFace:1,noHead:1,zigTop:12,zigBot:116,zigAmp:5,zigPer:14})}));
  const cc=W.clone().addScaledVector(d,.16+.46);cs.position.copy(cc);cs.quaternion.setFromUnitVectors(Y,d);club.add(cs);
  const q=new T.Quaternion().setFromUnitVectors(Y,d);
  for(let i=0;i<9;i++){const a=i*2.4,y=-.32+i*.08,n=V(Math.cos(a),0,Math.sin(a)).applyQuaternion(q),p=cc.clone().addScaledVector(d,y);cone(club,p.addScaledVector(n,.1),n,.022,.08,m.metal)}
  cone(club,cc.clone().addScaledVector(d,.47),d,.035,.07,m.link,5);cone(club,cc.clone().addScaledVector(d,.6),d.clone().negate(),.06,.08,m.link,5);
  g.add(club);return g}

function corndog(){const m=mats();
  const{g,P}=hotdog({paint:{seed:9},
    arms:{R:{e:[.08,-.2,.14],w:[-.04,-.06,.18],hand:{fist:1}},L:{e:[.1,-.2,.12],w:[.0,-.06,.16],hand:{fist:1}}}});
  const sh=new T.Mesh(capsule(1.45,.28,12,8),mat({map:batterTex()}));sh.scale.set(1,1,.55);
  sh.position.set(-.56,1.08,.26);sh.rotation.y=.22;g.add(sh);
  seg(g,V(-.56,.45,.26),V(-.56,0,.26),.032,.03,m.wood,6,0);
  const W=P.pL,d=V(.07,1,-.03).normalize();
  seg(g,W.clone().addScaledVector(d,-.6),W.clone().addScaledVector(d,.9),.018,.016,m.wood,5,0);
  cone(g,W.clone().addScaledVector(d,.9),d,.017,.14,m.wood,5);
  return g}

function lasso(){const m=mats();
  const{g,P}=hotdog({paint:{seed:10},
    arms:{R:{e:[.2,.16,.04],w:[-.03,.32,.02],hand:{fist:1}},L:{e:[.13,-.2,.12],w:[.01,-.1,.14],hand:{fist:1}}}});
  const lg=capsule(.19,.062,5,6);
  function chain(par,pts,n){const c=new T.CatmullRomCurve3(pts);for(let i=0;i<n;i++){const t=(i+.5)/n,me=new T.Mesh(lg,m.link);me.position.copy(c.getPointAt(t));me.quaternion.setFromUnitVectors(Y,c.getTangentAt(t));par.add(me)}}
  const WR=P.wR,WL=P.wL;
  const ring=new T.Group();ring.position.set(WR.x+.62,WR.y+.5,-.05);ring.rotation.x=.18;g.add(ring);
  const R=.64,N=18;for(let i=0;i<N;i++){const a=(i+.5)/N*Math.PI*2,me=new T.Mesh(lg,m.link);me.position.set(Math.cos(a)*R,0,Math.sin(a)*R);me.quaternion.setFromUnitVectors(Y,V(-Math.sin(a),0,Math.cos(a)));ring.add(me)}
  const knot=V(-R,0,0);ball(ring,knot,.045,m.rope,6,4);
  const rope=seg(g,WR,WR.clone().add(V(0,.4,0)),.018,.018,m.rope,4,0);
  chain(g,[WR.clone().add(V(0,-.04,.04)),V(WR.x-.02,P.cy+.02,.3),V(-.05,P.cy-.28,.42),V(.32,P.cy-.22,.36),WL.clone().add(V(0,-.02,.02))],13);
  const coil=new T.Group();coil.position.copy(WL).add(V(.07,-.16,.04));coil.rotation.y=Math.PI/2;g.add(coil);
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2,me=new T.Mesh(lg,m.link);me.position.set(Math.cos(a)*.13,Math.sin(a)*.13,0);me.quaternion.setFromUnitVectors(Y,V(-Math.sin(a),Math.cos(a),0));coil.add(me)}
  const t0=WL.clone().add(V(.12,-.2,.05));seg(g,t0,V(t0.x+.06,.35,t0.z+.06),.016,.016,m.rope,4,0);seg(g,V(t0.x+.06,.35,t0.z+.06),V(t0.x+.02,.03,t0.z+.14),.016,.014,m.rope,4,0);
  const kw=new T.Vector3();
  g.userData.tick=(t)=>{ring.rotation.y=t*2.2;kw.copy(knot).applyEuler(ring.rotation).add(ring.position);place(rope,WR,kw,.018,.018,0)};
  g.userData.tick(0);
  return g}

function wiener(){const m=mats(),g=new T.Group();
  const dogM=mat({map:plainTex(0xc2603f,12,0x9c432c,33)});
  for(const sx of[-1,1]){const b=new T.Mesh(capsule(1.0,.2,10,8),m.bun);b.scale.set(.62,1,1);b.rotation.x=Math.PI/2;b.position.set(sx*.13,.34,-.06);g.add(b)}
  const s=new T.Mesh(capsule(1.22,.115,12,8),mat({map:sausageTex({seed:12,noFace:1,noHead:1,zigTop:8,zigBot:104,zigAmp:6,zigPer:14})}));
  s.rotation.x=-Math.PI/2;s.position.set(0,.47,-.12);g.add(s);
  const tail=new T.Group();tail.position.set(0,.47,-.72);g.add(tail);
  cone(tail,V(0,0,0),V(0,.15,-1),.055,.08,m.link,5);cone(tail,V(0,.035,-.2),V(0,-.2,1),.07,.12,m.link,5);
  const hd=new T.Group();hd.position.set(0,.53,.5);hd.scale.setScalar(1.25);g.add(hd);
  const sk=ball(hd,V(0,0,0),.165,dogM,7,5);sk.scale.set(1,.92,1.05);
  seg(hd,V(0,-.03,.08),V(0,-.06,.3),.085,.065,dogM,6,.3);
  box(hd,V(0,-.03,.33),.065,.05,.045,mat({color:0x3a1d16,shiny:40}));
  seg(hd,V(0,-.12,.06),V(0,-.21,.26),.065,.05,dogM,6,.3);
  box(hd,V(0,-.13,.18),.09,.07,.17,mat({color:0x3a0c0c}));
  box(hd,V(0,-.15,.17),.07,.02,.12,mat({color:0xd8707a}));
  const tw=mat({color:0xf0e8cf});
  for(const sx of[-1,1]){for(let i=0;i<3;i++){cone(hd,V(sx*.045,-.075,.13+i*.06),V(0,-1,.15),.013,.05,tw,4);cone(hd,V(sx*.035,-.16,.12+i*.05),V(0,1,.1),.011,.04,tw,4)}
    const ear=box(hd,V(sx*.16,-.04,-.02),.03,.24,.13,dogM);ear.rotation.z=sx*.35;ear.rotation.x=.12;
    ball(hd,V(sx*.072,.1,.12),.062,m.eye,8,6);const d=V(sx*.3,sx>0?-.15:.1,1).normalize();const pu=ball(hd,V(sx*.072,.1,.12).addScaledVector(d,.054),.025,m.pupil,6,4);pu.scale.set(1,1,.45);pu.lookAt(V(sx*.072,.1,.12).addScaledVector(d,3))}
  const col=new T.Mesh(new T.CylinderGeometry(.15,.15,.045,8,1,true,Math.PI*.55,Math.PI*.9),m.white);col.rotation.x=Math.PI/2-.4;col.position.set(0,.43,.4);g.add(col);
  const bt=new T.Group();for(const sx of[-1,1]){const w=new T.Mesh(new T.ConeGeometry(.045,.085,4),m.black);w.rotation.z=sx*Math.PI/2;w.position.x=sx*.042;bt.add(w)}
  box(bt,V(0,0,0),.03,.035,.035,m.black);bt.scale.set(1,1,.55);bt.position.set(0,.33,.46);bt.rotation.x=-.4;g.add(bt);
  for(const[z,zk,za]of[[.34,.04,.06],[-.36,-.06,.02]])for(const sx of[-1,1]){
    const H=V(sx*.14,.34,z),K=V(sx*.155,.19,z+zk),A=V(sx*.15,.07,z+za);seg(g,H,K,.06,.055,dogM);seg(g,K,A,.055,.048,dogM);
    box(g,V(A.x,.03,A.z+.035),.085,.06,.12,dogM)}
  g.userData.tick=t=>{tail.rotation.y=Math.sin(t*9)*.35};
  return g}

function dogfather(){const m=mats();
  const{g,P}=hotdog({h:1.3,r:.25,hip:.55,rb:.29,legR:.095,hipX:.11,bloodshot:1,legMat:m.pin,footMat:m.shoe,armMat:m.pin,armR:.065,
    paint:{seed:14,base:0xb04633,chili:1,zigTop:80},bunPaint:{burnt:1,c:0xd29b56,seed:15},
    eyes:[{x:-.09,y:0,r:.088,l:[-.3,.05]},{x:.094,y:.015,r:.082,l:[.35,.1]}],
    arms:{R:{e:[.2,.04,.06],w:[-.03,.36,.05],hand:{fist:1},cuff:1},L:{e:[.13,-.27,.06],w:[.05,-.25,.13],cuff:1}}});
  const hj=P.yc-.02-(P.cy-P.hb/2+.02);
  const jk=new T.Mesh(new T.CylinderGeometry(1,1,hj,10,1,true,Math.PI/2-.55,Math.PI+1.1),m.pinD);jk.scale.set(P.outer+.03,1,P.rb+.05);jk.position.set(0,P.yc-.02-hj/2,P.bz);g.add(jk);
  for(const k of['L','R'])ball(g,P['s'+k],.085,m.pin,6,4);
  const rose=new T.Mesh(new T.IcosahedronGeometry(.045,0),mat({color:0xb3141e}));rose.position.set((P.outer+.03)*.86+.03,P.yc-.14,P.bz+(P.rb+.05)*.52+.04);g.add(rose);
  box(g,rose.position.clone().add(V(.04,-.035,-.01)),.06,.02,.035,mat({color:0x2f6b2a}));
  for(let i=0;i<7;i++){const a=(i-3)*.12,y=P.yc-.1-i%3*.07-(i>4?.12:0);ball(g,V(Math.sin(a)*P.r*.95,y,Math.cos(a)*P.r*.97),.035+(i%2)*.012,m.chili,5,4)}
  const W=P.pR,gm=m.green;
  seg(g,W.clone().add(V(0,-.14,0)),W.clone().add(V(0,.3,0)),.045,.055,gm,6,0);
  seg(g,W.clone().add(V(0,.3,0)),W.clone().add(V(0,.4,0)),.065,.12,gm,8,0);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,n=V(Math.cos(a),1.1,Math.sin(a));cone(g,W.clone().add(V(Math.cos(a)*.11,.4,Math.sin(a)*.11)),n,.025,.07,gm,4)}
  const fl=new T.Group();fl.position.copy(W).add(V(0,.4,0));g.add(fl);
  const fc=[[.13,.42,0xff5a10],[.09,.32,0xffa524],[.045,.2,0xfff0a0]].map(([r,h,c])=>cone(fl,V(0,0,0),V(0,1,0),r,h,mat({color:c,basic:1}),6));
  for(let i=0;i<5;i++){const me=box(fl,V(Math.sin(i*2)*.08,.25+i*.06,Math.cos(i*3)*.06),.025,.025,.025,mat({color:0xffa02a,basic:1}));me.userData.e=1}
  if(T.PointLight){const pl=new T.PointLight(0xff8a30,.9,3);pl.position.set(0,.2,0);fl.add(pl)}
  g.userData.tick=t=>{fc.forEach((c,i)=>{const s=1+Math.sin(t*13+i*2)*.12;c.scale.set(1,s,1);c.rotation.y=t*(1+i)});fl.children.forEach((c,i)=>{if(c.userData.e){c.position.y=.2+((t*.8+i*.2)%1)*.4;c.position.x=Math.sin(t*3+i)*.08}})};
  g.userData.scaleTo=4.57;
  return g}

function bomber(){const m=mats(),prof=t=>1+.38*Math.exp(-(((t-.36)/.22)**2));
  const{g,P}=hotdog({h:1.2,r:.25,hip:.4,prof,rb:.31,bunXc:.37,legR:.09,hipX:.14,collarV:.55,eyeV:.82,
    paint:{seed:16,base:0xbb513c,kraut:1,mouthRow:40,zigTop:66,zigBot:112,zigAmp:8,zigPer:19},bunPaint:{crack:1,seed:17},
    arms:{L:{e:[.15,-.2,.05],w:[.06,-.2,.12]},R:{e:[.15,-.2,.05],w:[.06,-.2,.12]}},shY:-.06});
  const ckm=m.link;for(const sx of[-1,1]){const c=ball(g,V(sx*.15,P.ym+.06,P.r*.72),.1,ckm,7,5);c.scale.set(1,.9,.8)}
  const km=[0xc6d873,0x9fbf4f,0xdbe39a].map(c=>mat({color:c}));const rr=rng(5),bot=.4,h=1.2;
  for(let i=0;i<34;i++){const sx=i%2?1:-1,y=bot+.25+rr()*(P.yc-bot-.3),t=(y-bot)/h,R=.25*prof(t),x=Math.min(R*.72,.29)+rr()*.03,z=Math.sqrt(Math.max(0,R*R-x*x))+.01;
    const k=box(g,V(sx*x,y,z),.016,.1,.016,km[i%3]);k.rotation.set(rr()*2,rr()*2,rr()*2)}
  for(let i=0;i<6;i++){const k=box(g,V(-.05+i*.02,P.ym-.06-rr()*.05,P.r*1.0),.014,.06,.014,km[i%3]);k.rotation.z=rr()-.5}
  const gm=mat({color:0x86c94c,basic:1,transparent:1,opacity:.55}),gm2=mat({color:0x5fa63a,basic:1,transparent:1,opacity:.5});
  const puffs=[];for(const[px,py,pz,s]of[[-.6,.95,.05,1],[-.55,.45,.15,1.1],[.58,.52,.12,1],[.36,P.ym+.12,.3,.75],[.62,1.05,-.05,.8]]){
    const pf=new T.Group();pf.position.set(px,py,pz);pf.userData.b=V(px,py,pz);pf.userData.s=s;g.add(pf);
    for(let i=0;i<7;i++){const c=.05+rr()*.08;box(pf,V((rr()-.5)*.22,(rr()-.5)*.16,(rr()-.5)*.16),c,c,c,i%2?gm:gm2)}puffs.push(pf)}
  g.userData.tick=t=>puffs.forEach((p,i)=>{const s=p.userData.s*(1+Math.sin(t*2+i*1.7)*.15);p.scale.setScalar(s);p.position.y=p.userData.b.y+Math.sin(t*1.3+i)*.04;p.rotation.y=t*.4+i});
  return g}

const BUILD={frank,footlong,bruiser,corndog,lasso,wiener,dogfather,bomber};
function build(id){const g=BUILD[id]();g.name=id;
  if(g.userData.scaleTo){g.updateMatrixWorld(true);const b=new T.Box3().setFromObject(g);g.scale.setScalar(g.userData.scaleTo/(b.max.y-b.min.y))}
  return g}
function tris(g){let n=0;g.traverse(o=>{if(o.isMesh){const ge=o.geometry;n+=(ge.index?ge.index.count:ge.attributes.position.count)/3}});return Math.round(n)}
root.HD={build,tris,SNAP,ids:Object.keys(BUILD)};
export const HD=root.HD;
