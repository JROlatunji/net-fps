// The eight hotdog enemies (low-poly, with bones and idle, walk, attack and
// death clips), from the "Hotdog horde models 1" page Jamal sent.
// Vendored from that page's source as an ES module. game.js draws them as
// instanced meshes, one per bone (see buildHorde): HD.proto gives the baked
// model and its joints, HD.pose sets a rig's bones for a clip at a time.
import * as T from 'three';
const root={};
const SNAP={value:0},ATLAS=[],MATS=[];
const SEG=10;
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const cl=v=>v<0?0:v>255?255:v;
function dark(c,f=.7){return (cl((c>>16&255)*f)<<16)|(cl((c>>8&255)*f)<<8)|cl((c&255)*f)}

class Px{
  constructor(w,h,seed){this.w=w;this.h=h;this.d=new Uint8Array(w*h*4);this.r=rng(seed||1)}
  set(x,y,c,j=0){x=Math.round(x);y=Math.round(y);if(y<0||y>=this.h)return;x=((x%this.w)+this.w)%this.w;const i=(y*this.w+x)*4,k=j?(this.r()-.5)*2*j:0;this.d[i]=cl((c>>16&255)+k);this.d[i+1]=cl((c>>8&255)+k);this.d[i+2]=cl((c&255)+k);this.d[i+3]=255}
  blend(x,y,c,a){x=Math.round(x);y=Math.round(y);if(y<0||y>=this.h||a<=0)return;a=a>1?1:a;x=((x%this.w)+this.w)%this.w;const i=(y*this.w+x)*4,ia=1-a;this.d[i]=cl(this.d[i]*ia+(c>>16&255)*a);this.d[i+1]=cl(this.d[i+1]*ia+(c>>8&255)*a);this.d[i+2]=cl(this.d[i+2]*ia+(c&255)*a);this.d[i+3]=255}
  fill(c,j=0){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)this.set(x,y,c,j);return this}
  rect(x,y,w,h,c,j=0){x=Math.round(x);y=Math.round(y);for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)this.set(xx,yy,c,j);return this}
  disc(cx,cy,r,c,a=1){
    const x0=Math.floor(cx-r-1),x1=Math.ceil(cx+r+1),y0=Math.floor(cy-r-1),y1=Math.ceil(cy+r+1);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const d=Math.hypot(x-cx,y-cy);
      if(d<=r+.5){const k=d<r-.5?1:Math.max(0,r+.5-d);this.blend(x,y,c,k*a)}
    }return this;
  }
  ell(cx,cy,rx,ry,c,a=1){
    const x0=Math.floor(cx-rx-1),x1=Math.ceil(cx+rx+1),y0=Math.floor(cy-ry-1),y1=Math.ceil(cy+ry+1);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const d=Math.hypot((x-cx)/rx,(y-cy)/ry);
      if(d<=1.06){const k=d<.94?1:Math.max(0,(1.06-d)/.12);this.blend(x,y,c,k*a)}
    }return this;
  }
  stroke(x0,y0,x1,y1,r,c,a=1){
    const vx=x1-x0,vy=y1-y0,l2=vx*vx+vy*vy||1e-6;
    const minX=Math.floor(Math.min(x0,x1)-r-1),maxX=Math.ceil(Math.max(x0,x1)+r+1);
    const minY=Math.floor(Math.min(y0,y1)-r-1),maxY=Math.ceil(Math.max(y0,y1)+r+1);
    for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
      let t=((x-x0)*vx+(y-y0)*vy)/l2;t=t<0?0:t>1?1:t;
      const d=Math.hypot(x-(x0+t*vx),y-(y0+t*vy));
      if(d<=r+.5){const k=d<r-.5?1:Math.max(0,r+.5-d);this.blend(x,y,c,k*a)}
    }return this;
  }
  taper(x0,y0,x1,y1,r0,r1,c,a=1){
    const vx=x1-x0,vy=y1-y0,l2=vx*vx+vy*vy||1e-6,rm=Math.max(r0,r1);
    const minX=Math.floor(Math.min(x0,x1)-rm-1),maxX=Math.ceil(Math.max(x0,x1)+rm+1);
    const minY=Math.floor(Math.min(y0,y1)-rm-1),maxY=Math.ceil(Math.max(y0,y1)+rm+1);
    for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
      let t=((x-x0)*vx+(y-y0)*vy)/l2;t=t<0?0:t>1?1:t;
      const r=r0+(r1-r0)*t,d=Math.hypot(x-(x0+t*vx),y-(y0+t*vy));
      if(d<=r+.5){const k=d<r-.5?1:Math.max(0,r+.5-d);this.blend(x,y,c,k*a)}
    }return this;
  }
  polyline(pts,r,c,a=1){
    let minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9;
    for(const[px,py]of pts){if(px<minX)minX=px;if(px>maxX)maxX=px;if(py<minY)minY=py;if(py>maxY)maxY=py}
    minX=Math.floor(minX-r-1);maxX=Math.ceil(maxX+r+1);minY=Math.floor(minY-r-1);maxY=Math.ceil(maxY+r+1);
    for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
      let best=1e9;
      for(let i=1;i<pts.length;i++){
        const[x0,y0]=pts[i-1],[x1,y1]=pts[i],vx=x1-x0,vy=y1-y0,l2=vx*vx+vy*vy||1e-6;
        let t=((x-x0)*vx+(y-y0)*vy)/l2;t=t<0?0:t>1?1:t;
        const d=Math.hypot(x-(x0+t*vx),y-(y0+t*vy));if(d<best)best=d;
      }
      if(best<=r+.5){const k=best<r-.5?1:Math.max(0,r+.5-best);this.blend(x,y,c,k*a)}
    }return this;
  }
  mul(x,y,f){if(y<0||y>=this.h)return;x=((x%this.w)+this.w)%this.w;const i=(y*this.w+x)*4;this.d[i]=cl(this.d[i]*f);this.d[i+1]=cl(this.d[i+1]*f);this.d[i+2]=cl(this.d[i+2]*f)}
  shade(fn){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)this.mul(x,y,fn(x/this.w,y/this.h));return this}
  speck(n,c,r=.8,a=.55,x0=0,y0=0,w=this.w,h=this.h){for(let i=0;i<n;i++)this.disc(x0+this.r()*w,y0+this.r()*h,r,c,a);return this}
  tex(){const w=this.w,h=this.h,o=new Uint8Array(w*h*4);for(let y=0;y<h;y++)o.set(this.d.subarray(y*w*4,(y+1)*w*4),(h-1-y)*w*4);const t=new T.DataTexture(o,w,h,T.RGBAFormat);t.magFilter=T.NearestFilter;t.minFilter=T.NearestFilter;t.wrapS=T.RepeatWrapping;t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t}
}

function mat(o){
  const m=o.basic?new T.MeshBasicMaterial():new T.MeshPhongMaterial({flatShading:false,shininess:o.shiny??16,specular:o.shiny===0?0:0x36322d});
  if(o.map)m.map=o.map;if(o.color!==undefined)m.color.setHex(o.color);
  if(o.transparent){m.transparent=true;m.opacity=o.opacity??.6;m.depthWrite=false}
  if(o.side)m.side=o.side;
  m.onBeforeCompile=sh=>{sh.uniforms.uSnap=SNAP;sh.vertexShader='uniform float uSnap;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nif(uSnap>0.0){vec4 q=gl_Position;q.xy=floor(q.xy/q.w*uSnap+0.5)/uSnap*q.w;gl_Position=q;}')};
  m.customProgramCacheKey=()=>'psx'+(o.basic?'b':'p');
  if(!o.basic&&o.track)MATS.push(m);
  return m;
}

// ---------- textures ----------
const frontX=(w,segs=SEG)=>w*(.5-.5/segs);
const FX=frontX(128,SEG);
function mix(c1,c2,t){const a=1-t;return(cl((c1>>16&255)*a+(c2>>16&255)*t)<<16)|(cl((c1>>8&255)*a+(c2>>8&255)*t)<<8)|cl((c1&255)*a+(c2&255)*t)}
function sinePts(cx,y0,y1,amp,per,ph=0,step=2){const pts=[];for(let y=y0;y<=y1;y+=step)pts.push([cx+amp*Math.sin((y-y0)/per*Math.PI*2+ph),y]);if(pts[pts.length-1][1]<y1)pts.push([cx+amp*Math.sin((y1-y0)/per*Math.PI*2+ph),y1]);return pts}
function drawSauce(p,cx,y0,y1,amp,per,o={}){
  const mPts=sinePts(cx,y0,y1,amp,per,o.ph||0,1.5);
  // Secondary ketchup squeeze peeking behind at a distinct offset/phase (clean rounded curves, no vertical barcode sticks)
  if(o.ketchup!==false){
    const kPts=sinePts(cx+(o.kx??1.8),y0+(o.ky??2),y1-1,amp*.92,per*1.12,(o.ph||0)+1.65,1.5);
    p.polyline(kPts,(o.kr??2.3)+.9,0x52110b,.28);
    p.polyline(kPts,o.kr??2.3,0xb82218,1);
    p.polyline(kPts.map(([x,y])=>[x-.6,y-.5]),(o.kr??2.3)*.4,0xe35644,.75);
  }
  // Primary glossy golden mustard squeeze with soft contact edge + specular ribbon
  const mr=o.mr??2.35;
  p.polyline(mPts.map(([x,y])=>[x+.7,y+.9]),mr+.9,0x3c1806,.24);
  p.polyline(mPts,mr+.55,0xc48b10,1);
  p.polyline(mPts,mr-.15,0xf3c52a,1);
  p.polyline(mPts.map(([x,y])=>[x-.75,y-.65]),Math.max(.55,mr*.3),0xfff09a,.88);
}

function sausageTex(o={}){
  const W=128,H=128,p=new Px(W,H,o.seed||3),fx=frontX(W,o.segs||SEG),base=o.base||0xb5523d;
  // Clean cylindrical casing with soft wrap AO & subtle shoulder sheen (no noisy confetti)
  p.fill(base,1.5);
  p.shade((u,v)=>{
    const du=Math.min(Math.abs(u-fx/W),1-Math.abs(u-fx/W));
    const wrap=.84+.16*Math.cos(Math.min(1,du*2)*Math.PI*.5);
    const sheen=Math.exp(-(((du-.045)/.11)**2))*Math.exp(-(((v-.32)/.34)**2));
    const endAO=.86+.14*Math.sin(Math.min(1,v)*Math.PI);
    const collarAO=1-.06*Math.exp(-(((v-.61)/.08)**2));
    return wrap*endAO*collarAO*(1+.1*sheen);
  });
  // Very light organic casing variation
  for(let i=0;i<18;i++){const rx=4+p.r()*8,ry=2+p.r()*4;p.ell(p.r()*W,p.r()*H,rx,ry,i%2?dark(base,.91):mix(base,0xffe4c4,.09),.22)}
  // Roasted grill-char marks for charred brats (soft bands, not random square dots)
  if(o.char){
    for(let i=0;i<10;i++){
      const cy=10+p.r()*(H-20),cx=(fx+24+p.r()*(W-48))%W,len=8+p.r()*14;
      p.stroke(cx-len/2,cy,cx+len/2,cy+(p.r()-.5)*4,2.2+p.r()*1.8,0x2a0f0a,.5);
    }
    for(const[ox,oy,l]of[[-22,36,10],[22,42,10],[-20,96,11],[20,104,10]])p.stroke(fx+ox-l/2,oy,fx+ox+l/2,oy+1.5,2.2,0x2a0f0a,.48);
  }
  if(!o.noFace){
    const face=o.face||'scream',mv=o.mouthRow||48,mx=fx,rx=o.mouthW||10,ry=o.mouthH||10;
    const browCol=o.browCol||dark(base,.28);
    const lipCol=dark(base,.46);
    // Gentle socket shading tucked tightly around eyes & mouth
    for(const ex of[mx-10,mx+10])p.ell(ex,mv-ry-10,7.5,6.5,face==='queasy'?0x364a14:dark(base,.58),.24);
    p.ell(mx,mv+1,rx+4,ry+3,face==='queasy'?0x304210:dark(base,.62),.22);
    // Tapered character eyebrows placed cleanly above eyes
    const by=o.browRow||Math.max(13,mv-ry-18);
    if(o.brows==='angry'){p.taper(mx-15,by-2,mx-4,by+3.5,2,1.2,browCol);p.taper(mx+15,by-2,mx+4,by+3.5,2,1.2,browCol)}
    else if(o.brows==='wild'){p.taper(mx-15,by-3.5,mx-5,by+2,1.5,1,browCol);p.taper(mx+15,by-3,mx+5,by+2,1.5,1,browCol)}
    else if(o.brows==='firm'){p.taper(mx-14,by+.5,mx-4,by+1.5,1.8,1.5,browCol);p.taper(mx+14,by+.5,mx+4,by+1.5,1.8,1.5,browCol)}
    else if(o.brows==='cocky'){p.taper(mx-14,by+1.5,mx-5,by+2,1.5,1.1,browCol);p.taper(mx+5,by+1.5,mx+14,by-3,1.5,1,browCol)}
    else if(o.brows==='boss'){p.taper(mx-15,by+.5,mx-4,by+2,2.1,1.6,browCol);p.taper(mx+15,by+.5,mx+4,by+2,2.1,1.6,browCol)}
    else if(o.brows==='worried'){p.taper(mx-14,by+3.5,mx-5,by-2,1.4,1,browCol);p.taper(mx+14,by+3.5,mx+5,by-2,1.4,1,browCol)}
    // Expressive, cleanly shaped mouths
    const tooth=0xf4ebd0,toothS=0xd9ceb0,cav=0x280707;
    if(face==='snarl'){
      const rw=rx+4,rh=Math.max(6.5,ry-3.5);
      p.ell(mx,mv,rw+1.6,rh+1.6,lipCol);
      p.ell(mx,mv,rw,rh,cav);
      for(let i=-3;i<=3;i++){const tx=mx+i*3.4,th=i%2===0?3.4:2.4;p.taper(tx,mv-rh+.5,tx,mv-rh+th+1,1.25,.35,tooth);if(i!==0)p.taper(tx,mv+rh-.5,tx,mv+rh-2.8,1.1,.35,toothS)}
    }else if(face==='frown'){
      // Curved heavy brute scowl with bold tusks
      const rw=rx+2.5;
      const pts=[[mx-rw,mv+4.5],[mx-rw*.45,mv-2.5],[mx,mv-4],[mx+rw*.45,mv-2.5],[mx+rw,mv+4.5]];
      p.polyline(pts,5.4,lipCol);
      p.polyline(pts,3.8,cav);
      for(const tx of[mx-rw+3.5,mx+rw-3.5])p.taper(tx,mv+4.5,tx+(tx<mx?.4:-.4),mv-2.5,2.2,.55,tooth);
      p.disc(mx-2.2,mv+2.6,1.5,toothS);p.disc(mx+2.2,mv+2.6,1.5,toothS);
    }else if(face==='grimace'){
      // Clean rounded clenched grimace
      const rw=rx+1.5,rh=5;
      p.stroke(mx-rw+2,mv,mx+rw-2,mv,rh+1.6,lipCol);
      p.stroke(mx-rw+2,mv,mx+rw-2,mv,rh,tooth);
      p.stroke(mx-rw+1,mv,mx+rw-1,mv,.65,0x4a1d12,.85);
      for(let i=-2;i<=2;i++)p.stroke(mx+i*3.8,mv-rh+.8,mx+i*3.8,mv+rh-.8,.45,0x6e3a28,.55);
    }else if(face==='smirk'){
      // Cocky asymmetric wrangler smirk
      const pts=[[mx-rx,mv+3.5],[mx-1,mv+1.8],[mx+rx,mv-4]];
      p.polyline(pts,3.6,lipCol);
      p.polyline(pts,2.1,cav);
      p.polyline([[mx-rx+2,mv+2.5],[mx-1,mv+.9],[mx+rx-2,mv-3.4]],1.05,tooth,.92);
      p.stroke(mx+rx+1,mv-6.5,mx+rx+2.8,mv-2.8,.8,lipCol,.85);
    }else if(face==='boss'){
      // Heavy mobster sneer with crooked lip & gold tooth accent
      const pts=[[mx-rx-3,mv+3.5],[mx-2,mv+.5],[mx+rx+2,mv-1.5]];
      p.polyline(pts,4.8,lipCol);
      p.polyline(pts,3.2,cav);
      for(let i=0;i<5;i++){const t=i/4,tx=(mx-rx+1)+(rx*2-1)*t,ty=mv+1.6-t*3.1;p.ell(tx,ty-.6,1.45,1.25,i===3?0xf0be32:tooth)}
      p.stroke(mx-rx-4.5,mv+6,mx-rx-1.8,mv+1.5,.8,lipCol,.75);
    }else if(face==='queasy'){
      // Bloated queasy mouth overflowing with neat layered sauerkraut
      const rw=rx-1,rh=ry-1.5;
      p.ell(mx,mv,rw+2,rh+2,0x455818);
      p.ell(mx,mv,rw,rh,cav);
      p.ell(mx,mv+rh*.25,rw*.84,rh*.58,0x8cb336);
      for(let i=-3;i<=3;i++)p.stroke(mx+i*1.9,mv+rh*.1,mx+i*2.1+(p.r()-.5)*1.5,mv+rh*.7,.8,0xcde074,.85);
      for(let i=-2;i<=2;i++)p.disc(mx+i*3,mv-rh+2.1,1.3,tooth);
    }else{
      // Frank: classic open oval zombie scream with tongue & gapped teeth
      p.ell(mx,mv,rx+1.8,ry+1.8,lipCol);
      p.ell(mx,mv,rx,ry,cav);
      p.ell(mx,mv+ry*.46,rx*.68,ry*.4,0xc75c68);
      p.ell(mx,mv+ry*.36,rx*.4,ry*.16,0xe88e96,.85);
      for(let i=-2;i<=2;i++){if(i===0)continue;const tx=mx+i*3.4,th=3+(Math.abs(i)%2);p.taper(tx,mv-ry+1.2,tx,mv-ry+th+1.2,1.4,.95,tooth)}
      for(let i=-1;i<=1;i++){p.taper(mx+i*4.2,mv+ry-1.4,mx+i*4.2,mv+ry-4,1.35,.9,toothS)}
    }
    // Subtle sauerkraut shred tuck right below Bomber's lip (clean, contained)
    if(o.kraut){
      for(const[dx,len,col]of[[-4,5.5,0xb9d45e],[-1,7,0xd0e286],[2.5,5,0xa4c44b],[5,4,0xc6dc72]]){
        p.stroke(mx+dx,mv+ry-1,mx+dx+(dx>0?.8:-.6),mv+ry+len,.9,col,.92);
      }
    }
  }
  // Clean scalloped crown dollop at the very top cap (reads cleanly when UV wraps onto the dome)
  if(!o.noHead){
    p.ell(fx,0,15,4.2,0xb82218,.92);
    p.disc(fx-10,3.5,2.2,0xb82218,.95);
    p.disc(fx+9,4,2.4,0xb82218,.95);
    p.ell(fx-2,0,10,3.0,0xf3c52a,.95);
    p.disc(fx+2,4.5,2.1,0xf3c52a,.95);
    p.stroke(fx-8,1,fx+3,1,.7,0xfff09a,.65);
  }
  // Chili Dogfather: rich chili dollop sitting cleanly above the sauce squeeze (not floating squares on the mustard)
  const z0=o.zigTop||78,z1=o.zigBot||116,amp=o.zigAmp||7,per=o.zigPer||18;
  if(o.chili){
    p.ell(fx,z0-4,12,6.5,0x4a1d0d,.92);
    for(const[dx,dy,r,c]of[[-7,-5,3.2,0x6e2e14],[0,-7,3.8,0x7d3618],[7,-4,3.1,0x5f2610],[-3,-2,2.6,0x8c401c],[4,-2,2.8,0x6b2c13]]){
      p.disc(fx+dx,z0+dy,r,c,.95);
    }
    p.taper(fx-6,z0-2,fx-6.5,z0+5,1.8,1.1,0x5a2410,.9);
    p.taper(fx+5,z0-2,fx+5.5,z0+4,1.7,1,0x662a12,.9);
  }
  // Clean, smooth, rounded mustard & ketchup zigzag down the front
  drawSauce(p,fx,z0,z1,amp,per,{mr:o.zigR||2.3,kr:o.zigKR||2.2,ph:o.zigPh||0,ketchup:o.ketchup!==false});
  return p.tex();
}

function bunTex(o={}){
  const p=new Px(64,64,o.seed||5),c=o.c||0xd8a35c;
  p.fill(c,1.5);
  // Warm golden baked top fading softly into toasted side seams
  p.shade((u,v)=>{
    const top=Math.exp(-(((v-.16)/.48)**2));
    const seam=.82+.18*Math.sin(Math.min(1,v)*Math.PI);
    return seam*(.88+.2*top);
  });
  // Soft organic crust warmth & light sesame flecks
  for(let i=0;i<16;i++)p.ell(p.r()*64,p.r()*64,4+p.r()*6,2+p.r()*4,i%2?dark(c,.9):mix(c,0xfff0d0,.16),.22);
  for(let i=0;i<14;i++){const x=p.r()*64,y=p.r()*42;p.ell(x,y,1.3,.7,0xf4e3b8,.6)}
  if(o.burnt){
    for(let i=0;i<8;i++){const x=p.r()*64,y=p.r()*64;p.ell(x,y,5+p.r()*5,3+p.r()*3,0x4a2a18,.38)}
  }
  if(o.crack){
    for(const[sx,sy,ex,ey]of[[12,6,18,28],[44,18,38,44],[26,38,31,58]]){
      const mx=(sx+ex)/2+(p.r()-.5)*6,my=(sy+ey)/2;
      p.polyline([[sx,sy],[mx,my],[ex,ey]],2.2,0x8cb336,.72);
      p.polyline([[sx,sy],[mx,my],[ex,ey]],1,0x472812,.92);
    }
  }
  return p.tex();
}

function plainTex(c,j=2,sp,seed){
  const p=new Px(32,32,seed||9);p.fill(c,j*.3);
  p.shade((u,v)=>.9+.12*Math.sin(v*Math.PI));
  if(sp)for(let i=0;i<10;i++)p.ell(p.r()*32,p.r()*32,2+p.r()*2.5,1+p.r()*1.5,sp,.22);
  return p.tex();
}

function eyeTex(bs){
  const p=new Px(32,16,11);p.fill(0xf6f3ec,0);
  // Smooth upper eyelid shadow & gentle lower bounce
  p.shade((u,v)=>v<.3?.76+.24*(v/.3):v>.8?.92-.1*((v-.8)/.2):1);
  if(bs){
    // Delicate branching crimson veins from outer corners
    const veins=[
      [[0,4],[4,6],[7,5]],[[0,10],[3,9],[6,11]],
      [[31,4],[27,6],[24,5]],[[31,11],[28,9],[25,10]]
    ];
    for(const v of veins)p.polyline(v,.45,0xb82420,.78);
  }
  return p.tex();
}

function metalTex(){
  const p=new Px(32,32,13);p.fill(0x888c92,1.5);
  // Brushed metallic band sheen
  p.shade((u,v)=>.78+.3*Math.exp(-(((v-.32)/.24)**2))+.12*Math.exp(-(((u-.5)/.25)**2)));
  for(let y=2;y<32;y+=4)p.stroke(0,y,31,y,.4,y%8?0x9fa4aa:0x6e7278,.28);
  // Soft rust washes near seams/edges
  for(const[rx,ry,r]of[[4,28,6],[26,26,5],[29,4,4],[2,3,4]])p.disc(rx,ry,r,0x8a4a26,.34);
  // Clean plate seam & shaded rivets
  p.stroke(0,15.5,31,15.5,.5,0x484b50,.5);
  for(const rx of[4,16,28])for(const ry of[4,28]){p.disc(rx+.6,ry+.6,1.2,0x222428,.55);p.disc(rx,ry,1.1,0xd8dce0,.95)}
  return p.tex();
}

function woodTex(){
  const p=new Px(16,32,15);p.fill(0xbf9160,1.5);
  p.shade((u,v)=>.88+.16*Math.sin(u*Math.PI*2));
  for(let x=1;x<16;x+=3.5)p.polyline([[x,0],[x+.6,10],[x-.3,22],[x+.4,31]],.55,0x8c5e34,.55);
  return p.tex();
}

function pinTex(){
  const p=new Px(32,32,17);p.fill(0x3a1b62,1);
  p.shade((u,v)=>.86+.18*Math.sin(v*Math.PI));
  for(let x=2;x<32;x+=6){
    p.stroke(x-1,0,x-1,31,.45,0x1f0c38,.65);
    p.stroke(x,0,x,31,.5,0xe5be4c,.95);
  }
  return p.tex();
}

function batterTex(){
  const W=128,p=new Px(W,128,19),fx=frontX(W,6);
  p.fill(0xd28f35,2);
  p.shade((u,v)=>{const du=Math.min(Math.abs(u-fx/W),1-Math.abs(u-fx/W));return(.82+.22*Math.exp(-((du/.24)**2)))*(.86+.16*Math.sin(v*Math.PI))});
  // Soft fried cornmeal dimples
  for(let i=0;i<36;i++)p.disc(p.r()*W,p.r()*128,1.2+p.r()*1.8,i%2?0xa96920:0xefbc5e,.26);
  // Crisp, bold, centered sauce ribbon down the corn dog shield
  drawSauce(p,fx,12,116,9.5,32,{mr:3.2,kr:3.0,kx:2.4,ky:2.5});
  return p.tex();
}

function greenTex(){return plainTex(0x5f9c86,4,0x3f6f5e,21)}

// ---------- geometry helpers ----------
const Y=new T.Vector3(0,1,0);
const V=(x,y,z)=>new T.Vector3(x,y,z);
function capsule(h,r,rows=12,segs=SEG,prof){
  const e=Math.min(.5,r*1.1/h);
  let ts;
  if(rows<=3){ts=[0,.5,1];segs=Math.min(segs,3)}
  else if(rows<=4){ts=[0,e,1-e,1];segs=Math.min(segs,6)}
  else if(rows<=6){ts=[0,e*.45,e,1-e,1-e*.45,1];segs=Math.min(segs,6)}
  else{
    ts=[0,e*.5,e];
    if(prof)for(let k=1;k<=3;k++)ts.push(e+(1-2*e)*k/4);
    ts.push(1-e,1-e*.75,1-e*.48,1-e*.22,1);
  }
  const pts=ts.map((t,i)=>{let s=1;if(t<e)s=Math.sqrt(Math.max(0,1-((e-t)/e)**2));else if(t>1-e)s=Math.sqrt(Math.max(0,1-((t-1+e)/e)**2));
    let rr=r*s*(prof?prof(t):1);if(i===0||i===ts.length-1)rr=.0001;return new T.Vector2(rr,t*h-h/2)});
  const g=new T.LatheGeometry(pts,segs,Math.PI+Math.PI/segs,Math.PI*2);
  const pos=g.attributes.position,uv=g.attributes.uv;
  if(uv)for(let i=0;i<pos.count;i++)uv.setY(i,(pos.getY(i)+h/2)/h);
  return g}
const cyl={};
function cylGeo(r1,r2,sides){const k=[r1,r2,sides].join();if(!cyl[k]){const g=new T.CylinderGeometry(r2,r1,1,sides=r1<.02?3:Math.min(sides,5),1,true);if(sides===4)g.rotateY(Math.PI/4);cyl[k]=g}return cyl[k]}
function place(me,a,b,r1,r2,ext=.6){const d=b.clone().sub(a),n=d.clone().normalize(),A=a.clone().addScaledVector(n,-r1*ext),B=b.clone().addScaledVector(n,r2*ext);
  me.position.copy(A).add(B).multiplyScalar(.5);me.quaternion.setFromUnitVectors(Y,n);me.scale.set(1,A.distanceTo(B),1);return me}
function seg(g,a,b,r1,r2,m,sides=4,ext=.6){const me=new T.Mesh(cylGeo(+r1.toFixed(4),+r2.toFixed(4),sides),m);place(me,a,b,r1,r2,ext);g.add(me);return me}
function ball(g,p,r,m,w=8,h=6){const me=new T.Mesh(new T.SphereGeometry(r,Math.max(4,Math.round(w*.7)),Math.max(2,h>>1)),m);me.position.copy(p);g.add(me);return me}
function box(g,p,sx,sy,sz,m){const me=new T.Mesh(new T.BoxGeometry(sx,sy,sz),m);me.position.copy(p);g.add(me);return me}
function cone(g,p,dir,r,h,m,sides=4){const me=new T.Mesh(new T.ConeGeometry(r,h,Math.min(sides,4)-1||3,1,true),m);me.quaternion.setFromUnitVectors(Y,dir.clone().normalize());me.position.copy(p).addScaledVector(dir.clone().normalize(),h/2);g.add(me);return me}
function spikes(g,c,r,dirs,m,len=.08,rad=.025){for(const d of dirs){const n=V(...d).normalize();cone(g,c.clone().addScaledVector(n,r*.85),n,rad,len,m)}}

function hand(g,w,dir,m,o={}){
  const s=o.s||1,n=dir.clone().normalize(),cd=(o.curlDir||V(0,0,1)).clone();
  let side=new T.Vector3().crossVectors(n,cd);if(side.lengthSq()<1e-4)side.set(1,0,0);side.normalize();
  const up=new T.Vector3().crossVectors(side,n).normalize();
  const pe=w.clone().addScaledVector(n,.065*s);
  if(o.fist){seg(g,w,pe.clone().addScaledVector(n,.02*s),.055*s,.055*s,m);return pe}
  seg(g,w,pe,.042*s,.038*s,m);
  for(const i of[-.7,.7]){const b=pe.clone().addScaledVector(side,i*.032*s);const t=b.clone().addScaledVector(n,.07*s).addScaledVector(up,(o.curl??.035)*s);seg(g,b,t,.017*s,.012*s,m)}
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
  const h=o.h||1.25,r=o.r||.24,hip=o.hip??.4,cy=hip+h/2,sk=o.skinMat||mat({color:(o.paint&&o.paint.base)||0xc8392b});
  const sm=mat({map:sausageTex(o.paint)});P.sm=sm;
  const s=new T.Mesh(capsule(h,r,12,SEG,o.prof),sm);s.position.y=cy;g.add(s);
  const hb=h*(o.bunH||.8),rb=o.rb||r*1.12,bx=o.bunX||.6,bm=o.bunPaint?mat({map:bunTex(o.bunPaint)}):m.bun;
  const bxc=o.bunXc||(r+rb*bx*.4),bz=-(o.bunZ??.06);P.buns=[];
  for(const sx of[-1,1]){const b=new T.Mesh(capsule(hb,rb,10,10),bm);b.scale.set(bx,1,1);b.position.set(sx*bxc,cy,bz);g.add(b);P.buns.push(b)}
  {const bk=new T.Mesh(capsule(hb*.96,rb,10,8),bm);bk.scale.set(bxc/rb,1,.5);bk.position.set(0,cy,bz-rb*.45);g.add(bk)}
  const outer=bxc+rb*bx;
  const ye=hip+h*(o.eyeV||.775),yc=hip+h*(o.collarV||.47),ym=hip+h*.62;
  P.ye=ye;P.yc=yc;P.ym=ym;P.cy=cy;P.top=hip+h;P.r=r;P.outer=outer;P.rb=rb;P.bxc=bxc;P.bz=bz;P.hb=hb;
  // eyes
  const eyes=o.eyes||[{x:-.088,y:0,r:.085,l:[-.38,.12]},{x:.092,y:.012,r:.08,l:[.42,-.06]}];
  const es=r/.24;
  for(const e of eyes){const c=V(e.x*es,ye+e.y,r*.8),er=e.r*(o.eyeS||1);ball(g,c,er,o.bloodshot?m.eyeBS:m.eye,8,6);
    const d=V(e.l[0],e.l[1],1).normalize(),pu=ball(g,c.clone().addScaledVector(d,er*.86),er*.4,m.pupil,6,4);pu.scale.set(1,1,.45);pu.lookAt(c.clone().addScaledVector(d,3));
    if(e.lid){const lm=e.lidMat||sk;const lid=box(g,c.clone().add(V(0,er*.56,er*.22)),er*1.92,er*(e.lid||.52),er*1.12,lm);lid.rotation.z=e.tilt||0}}
  // collar + bow tie
  const rc=r*(o.prof?o.prof(o.collarV||.47):1)*1.04;
  const col=new T.Mesh(new T.CylinderGeometry(rc,rc*1.03,.07,8,1,true,-1.3,2.6),m.white);col.position.y=yc;g.add(col);
  const bt=new T.Group();for(const sx of[-1,1]){const w=new T.Mesh(new T.ConeGeometry(.055,.1,3,1,true),m.black);w.rotation.z=sx*Math.PI/2;w.position.x=sx*.05;bt.add(w)}
  box(bt,V(0,0,0),.035,.04,.04,m.black);bt.scale.set(1,1,.55);bt.position.set(0,yc-.045,rc+.01);g.add(bt);
  // arms
  const x0=outer-.03,ysh=yc+(o.shY||-.02),aR=o.armR||.068;
  for(const side of[1,-1]){const k=side>0?'L':'R',A=(o.arms&&o.arms[k])||o.arm||DEF_ARM,t=A.t||1,am=A.mat||o.armMat||sk;
    const S=V(side*x0,ysh,o.shZ||0),E=S.clone().add(V(side*A.e[0],A.e[1],A.e[2])),Wp=E.clone().add(V(side*A.w[0],A.w[1],A.w[2]));
    let n=g.children.length;seg(g,S,E,aR*t,aR*.92*t,am);tag(g,n,'arm'+k);n=g.children.length;seg(g,E,Wp,aR*.92*t,aR*.78*t,am);
    P['s'+k]=S;P['e'+k]=E;P['w'+k]=Wp;
    if(A.cuff)seg(g,E.clone().lerp(Wp,.82),Wp.clone().lerp(E,-.05),aR*.95,aR*.95,m.white,6,0);
    if(A.hand!==false)P['p'+k]=hand(g,Wp,Wp.clone().sub(E),o.handMat||sk,{...(A.hand||{}),side,s:(A.hand&&A.hand.s)||o.handS||1});
    tag(g,n,'fore'+k);
  }
  // legs
  const lR=o.legR||.085,hx=o.hipX||.1,hy=hip+.1;
  for(const side of[1,-1]){const k=side>0?'L':'R',L=(o.legs&&o.legs[k])||{};
    const H=V(side*hx,hy,0),A=L.a?H.clone().add(V(side*L.a[0],L.a[1],L.a[2])):V(side*(hx+.015),.07,0);
    const K=L.k?H.clone().add(V(side*L.k[0],L.k[1],L.k[2])):H.clone().lerp(A,.5).add(V(side*.005,0,.035));
    let n=g.children.length;seg(g,H,K,lR,lR*.9,o.legMat||sk);tag(g,n,'thigh'+k);n=g.children.length;seg(g,K,A,lR*.9,lR*.74,o.legMat||sk);
    const f=new T.Mesh(new T.BoxGeometry(lR*1.75,.08,lR*3),o.footMat||sk);f.position.set(A.x,A.y-.03,A.z+lR*.8);f.rotation.y=(L.yaw||0)*side;g.add(f);tag(g,n,'shin'+k);
    P['h'+k]=H;P['k'+k]=K;P['a'+k]=A;
  }
  g.userData.P=P;return {g,P};
}

const NAMES=['root','body','armL','foreL','armR','foreR','thighL','shinL','thighR','shinR','head','tail','prop'];
const PARENT=[-1,0,1,2,1,4,0,6,0,8,1,1,5];
const tag=(g,n,b)=>g.children.slice(n).forEach(c=>c.userData.bone=b);
function bake(src){
  src.updateMatrixWorld(true);
  const maps=[],buckets={},v=[V(0,0,0),V(0,0,0),V(0,0,0)],cl1=x=>Math.min(.996,Math.max(.004,x));
  (function walk(o,bone){
    bone=o.userData.bone||bone;
    if(o.isMesh){
      const m=o.material,key=m.transparent?'glass':m.isMeshBasicMaterial?'glow':'lit';
      const B=buckets[key]||(buckets[key]={pos:[],uv:[],col:[],si:[],sw:[]});
      const ge=o.geometry.index?o.geometry.toNonIndexed():o.geometry,p=ge.attributes.position,uv=ge.attributes.uv;
      let cell=0;if(m.map){if(!maps.includes(m.map))maps.push(m.map);cell=maps.indexOf(m.map)+1}
      const pad=4/128,span=120/128;
      for(let i=0;i<p.count;i+=3){
        v.forEach((q,j)=>q.fromBufferAttribute(p,i+j).applyMatrix4(o.matrixWorld));
        if(v[0].distanceTo(v[1])<3e-4||v[1].distanceTo(v[2])<3e-4||v[2].distanceTo(v[0])<3e-4)continue;
        v.forEach((q,j)=>{B.pos.push(q.x,q.y,q.z);B.col.push(m.color.r,m.color.g,m.color.b);
          const u=pad+cl1(uv.getX(i+j))*span,w0=pad+cl1(uv.getY(i+j))*span;
          B.uv.push((cell%4+u)/4,((cell>>2)+w0)/4);
          B.si.push(NAMES.indexOf(bone),0,0,0);B.sw.push(1,0,0,0)});
      }
    }
    o.children.forEach(c=>walk(c,bone));
  })(src,'body');
  const data=new Uint8Array(512*512*4).fill(255);
  maps.forEach((t,n)=>{const{data:d,width:w,height:h}=t.image,c=n+1,ox=c%4*128,oy=(c>>2)*128;
    for(let y=0;y<128;y++){const sy=Math.max(0,Math.min(h-1,Math.floor((y-4)*h/120)));
      for(let x=0;x<128;x++){const sx=Math.max(0,Math.min(w-1,Math.floor((x-4)*w/120)));
        const a=(sy*w+sx)*4;data.set(d.subarray(a,a+4),((oy+y)*512+ox+x)*4)}}});
  const at=new T.DataTexture(data,512,512,T.RGBAFormat);
  at.magFilter=T.LinearFilter;at.minFilter=T.LinearMipmapLinearFilter;at.generateMipmaps=true;at.colorSpace=T.SRGBColorSpace;at.needsUpdate=true;ATLAS.push(at);
  const parts=Object.entries(buckets).map(([key,B])=>{
    const geo=new T.BufferGeometry(),f=(n,a,k)=>geo.setAttribute(n,new T.Float32BufferAttribute(a,k));
    f('position',B.pos,3);f('uv',B.uv,2);f('color',B.col,3);f('skinWeight',B.sw,4);
    geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(B.si,4));
    geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();geo.boundingSphere.radius*=1.8;
    const m=mat({map:at,side:T.DoubleSide,basic:key!=='lit',transparent:key==='glass',opacity:.55,track:key==='lit',shiny:14});m.vertexColors=true;
    return{geo,m}});
  const P=src.userData.P,o=V(0,0,0);
  const joints=[o,V(0,P.hL.y,0),P.sL,P.eL,P.sR,P.eR,P.hL,P.kL,P.hR,P.kR,P.head||o,P.tail||o,P.prop||o];
  return{parts,joints,quad:!!P.quad,scaleTo:src.userData.scaleTo,box:new T.Box3().setFromObject(src)};
}
const key=(u,p)=>{for(let i=1;i<p.length;i++)if(u<=p[i][0]){const[a,x]=p[i-1],[c,y]=p[i];return x+(y-x)*(u-a)/(c-a)}return p[p.length-1][1]};
const X=(o,v)=>o.rotation.x=v;
const LEN={frank:1.1,footlong:1.3,bruiser:2,corndog:1,lasso:1.8,wiener:1.2,dogfather:2.2,bomber:2};
function pose(b,clip,t,p){
  const[root,body,aL,fL,aR,fR,tL,sL,tR,sR,head,tail,prop]=b,id=p.id,S=f=>Math.sin(t*f),C=f=>Math.cos(t*f);
  b.forEach(o=>o.rotation.set(0,0,0));root.position.set(0,0,0);root.scale.set(1,1,1);body.scale.set(1,1,1);
  tail.rotation.y=S(9)*.35;if(id==='lasso')prop.rotation.y=t*(clip==='attack'?14:4);
  const legs=(f,a,k)=>{const s=S(f);X(tL,s*a);X(tR,-s*a);X(sL,Math.max(0,-C(f))*k);X(sR,Math.max(0,C(f))*k);return s};
  const WALK={
    frank(){const s=legs(5,.45,.5);X(aL,-.9+s*.15);X(aR,-.7-s*.15);X(body,.15);body.rotation.z=s*.1},
    footlong(){const s=legs(12,.95,1.3);X(body,.38);X(aL,-s*1.1);X(aR,s*1.1);X(fL,-.7);X(fR,-.7);root.position.y=Math.abs(C(12))*.08},
    bruiser(){const s=legs(3.5,.4,.7);body.rotation.set(0,s*.12,s*.16);X(aL,-s*.25);root.position.y=Math.abs(C(3.5))*.09},
    corndog(){legs(6,.28,.4);body.rotation.set(.2,.12,0)},
    lasso(){const s=legs(6,.5,.6);body.rotation.set(0,s*.25,s*.05);X(aL,-s*.45)},
    wiener(){const s=S(13);X(aL,-s*.7);X(aR,-s*.7);X(tL,s*.7);X(tR,s*.7);root.position.y=Math.max(0,C(13))*.07;X(root,C(13)*.06)},
    dogfather(){const s=legs(3,.35,.4);body.rotation.set(-.06,s*.2,s*.08);X(aL,-s*.5)},
    bomber(){const s=legs(7,.3,.3);body.rotation.z=s*.24;aL.rotation.z=.35+s*.15;aR.rotation.z=-.35+s*.15;
      root.position.y=Math.abs(C(7))*.05;body.scale.setScalar(1+S(14)*.04)}
  };
  const u=(t%LEN[id])/LEN[id],K=a=>key(u,a),hop=(a,z,h)=>u>a&&u<z?Math.sin((u-a)/(z-a)*Math.PI)*h:0;
  const ATTACK={
    frank(){const l=K([[0,0],[.2,-1.9],[.35,-.2],[1,0]]),r=K([[0,0],[.35,0],[.55,-1.9],[.7,-.2],[1,0]]);
      X(aL,l);X(aR,r);body.rotation.y=(l-r)*.15;X(body,K([[0,0],[.7,0],[.85,.55],[1,0]]))},
    footlong(){const j=K([[0,0],[.3,-.35],[.5,1],[.7,.9],[1,0]]),f=Math.max(0,j);root.position.set(0,hop(.3,.7,.3),j*.7);
      X(body,K([[0,0],[.3,-.25],[.5,.6],[1,0]]));X(aL,-1.6*f);X(aR,-1.6*f);X(tL,-.7*f);X(tR,.6*f)},
    bruiser(){const a=K([[0,0],[.5,-1.3],[.65,-1.5],[.72,1.2],[.85,1.2],[1,0]]);X(aR,a);X(fR,a*.3);X(aL,a*.5);
      X(body,K([[0,0],[.6,-.35],[.72,.5],[.85,.45],[1,0]]));if(u>.72&&u<.85)root.position.y=Math.abs(S(60))*.04},
    corndog(){const j=K([[0,0],[.35,-.4],[.5,1.45],[.65,1.45],[1,0]]),f=Math.max(0,j);X(aL,-.5*f);X(fL,j+.5*f);
      body.rotation.y=-j*.25;root.position.z=f*.2},
    lasso(){const a=K([[0,0],[.5,-.45],[.65,1.3],[.8,1.3],[1,0]]);X(aR,a);X(body,a*.2);X(aL,K([[0,0],[.65,0],[.8,-.9],[1,0]]))},
    wiener(){const air=K([[0,0],[.25,0],[.4,1],[.55,0],[1,0]]);
      root.position.set(0,hop(.25,.55,.55),K([[0,0],[.25,-.2],[.55,.8],[.75,.8],[1,0]]));
      X(root,K([[0,0],[.25,.15],[.35,-.45],[.55,.3],[.75,0],[1,0]]));X(aL,-1.1*air);X(aR,-1.1*air);X(tL,.9*air);X(tR,.9*air);
      if(u>.55&&u<.75){body.rotation.z=S(35)*.15;X(head,.3+S(35)*.2)}},
    dogfather(){X(aR,K([[0,0],[.3,.9],[.75,.9],[1,0]]));X(aL,K([[0,0],[.3,-.4],[1,0]]));
      body.rotation.set(K([[0,0],[.3,.15],[.75,.15],[1,0]]),K([[0,0],[.3,-.7],[.75,.7],[1,0]]),0)},
    bomber(){
      if(u<.74){
        const sc=K([[0,1],[.68,1.38],[.74,1.56]]);
        body.scale.setScalar(sc);
        body.rotation.z=S(44)*u*.14;aL.rotation.z=u*1.65;aR.rotation.z=-u*1.65;
      }else if(u<.93){
        // Gone during the explosion peak!
        root.scale.setScalar(.001);
      }else{
        // Pop back in cleanly at the end of the loop
        const p=(u-.93)/.07;
        root.scale.setScalar(p);
      }
    }
  };
  if(clip==='walk')WALK[id]();
  else if(clip==='attack')ATTACK[id]();
  else if(clip==='death'){
    const d=Math.min(1,t%2.5/.8),e=d*d,box=p.box;
    if(p.quad){root.rotation.z=e*1.57;root.position.y=e*box.max.x}
    else{X(root,-e*1.57);root.position.y=-e*box.min.z;X(aL,-e*1.2);X(aR,-e*1.2);X(tL,-e*.3)}
  }else body.rotation.z=S(2)*.025;
}
function spawn(p){
  const g=new T.Group(),bones=NAMES.map(n=>{const b=new T.Bone();b.name=n;return b});
  bones.forEach((b,i)=>{const j=PARENT[i];b.position.copy(p.joints[i]);if(j>=0){b.position.sub(p.joints[j]);bones[j].add(b)}});
  g.add(bones[0]);g.updateMatrixWorld(true);
  const sk=new T.Skeleton(bones);
  for(const{geo,m}of p.parts){const s=new T.SkinnedMesh(geo,m);g.add(s);s.bind(sk,new T.Matrix4())}
  let boom=null;
  if(p.id==='bomber'){
    boom=new T.Group();boom.position.set(0,1.0,0);boom.visible=false;g.add(boom);
    const pr=rng(42);
    const addPuff=(col,r,dx,dy,dz,op,kind)=>{
      const pm=new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false});
      const me=new T.Mesh(new T.IcosahedronGeometry(r,1),pm);
      me.userData={dx,dy,dz,r,baseOp:op,kind};
      boom.add(me);
    };
    // Hot core flash & fire lobes
    addPuff(0xfff4a8,.34,0,0,0,.95,'core');
    for(let i=0;i<6;i++){
      const a=i/6*Math.PI*2;
      addPuff(i%2?0xff7a12:0xffc236,.22+pr()*.08,Math.cos(a)*.85,(pr()-.3)*.6,Math.sin(a)*.85,.92,'fire');
    }
    // Billowing green sauerkraut gas cloud puffs
    for(let i=0;i<8;i++){
      const a=i/8*Math.PI*2+.3;
      addPuff(i%2?0x86c94c:0x5ea338,.26+pr()*.1,Math.cos(a)*1.35,.25+pr()*.8,Math.sin(a)*1.35,.72,'cloud');
    }
    // Flying kraut flecks
    const km=new T.MeshBasicMaterial({color:0xd8e882,transparent:true,opacity:.95,depthWrite:false});
    for(let i=0;i<7;i++){
      const a=i/7*Math.PI*2+.15;
      const sh=new T.Mesh(new T.BoxGeometry(.055,.16,.025),km);
      sh.userData={dx:Math.cos(a)*1.6,dy:.7+pr()*.9,dz:Math.sin(a)*1.6,r:1,baseOp:.95,kind:'shred'};
      boom.add(sh);
    }
  }
  let clip='idle',start=0,now=0;
  g.userData.play=n=>{clip=n;start=now};
  g.userData.tick=t=>{
    now=t;const lt=t-start;pose(bones,clip,lt,p);
    if(boom){
      const u=(lt%LEN.bomber)/LEN.bomber;
      const show=clip==='attack'&&u>=.73&&u<.96;
      boom.visible=show;
      if(show){
        const k=(u-.73)/.23,ease=1-(1-k)*(1-k),fade=k<.5?1:1-(k-.5)*2;
        boom.children.forEach((me,i)=>{
          const d=me.userData;
          if(d.kind==='core'){
            const s=k<.25?(.8+k*6.5):Math.max(.001,2.4*(1-(k-.25)/.75));
            me.scale.setScalar(s);me.material.opacity=Math.max(0,d.baseOp*(1-k*1.25));
          }else if(d.kind==='fire'){
            me.position.set(d.dx*ease,d.dy*ease+.2*k,d.dz*ease);
            me.scale.setScalar(.5+ease*1.45);
            me.material.opacity=Math.max(0,d.baseOp*(1-Math.pow(k,1.4)));
          }else if(d.kind==='cloud'){
            me.position.set(d.dx*ease*.95,d.dy*ease+.45*k,d.dz*ease*.95);
            me.scale.setScalar(.45+ease*1.75);
            me.material.opacity=Math.max(0,d.baseOp*fade);
          }else{
            me.position.set(d.dx*ease,d.dy*ease-k*k*.9,d.dz*ease);
            me.rotation.set(k*6+i,k*4+i,k*5);
            me.material.opacity=Math.max(0,fade);
          }
        });
      }
    }
  };
  g.userData.scaleTo=p.scaleTo;
  return g;
}
function dress(id,g){
  const P=g.userData.P,c=h=>mat({color:h}),top=P.top;
  const disc=(r1,r2,h,y,col,n=6)=>{const me=new T.Mesh(new T.CylinderGeometry(r1,r2,h,n),c(col));me.position.y=y;g.add(me);return me};
  if(id==='footlong'){disc(P.r*1.06,P.r*1.06,.11,P.ye+.15,0x16e0e8,10);
    // Knot at the back of the head (-Z) with two fluttering tails streaming backward
    box(g,V(0,P.ye+.15,-P.r*1.06),.11,.10,.07,c(0x12b8bf));
    const t1=box(g,V(-.055,P.ye+.11,-P.r*1.06-.16),.055,.02,.32,c(0x16e0e8));t1.rotation.set(.32,.22,0);
    const t2=box(g,V(.055,P.ye+.06,-P.r*1.06-.15),.055,.02,.28,c(0x16e0e8));t2.rotation.set(.56,-.26,0)}
  if(id==='bruiser')for(const x of[-1,1])cone(g,V(x*P.r*.95,top-.1,0),V(x,.8,0),.1,.5,c(0xf2e6c4));
  if(id==='lasso'){disc(.5,.5,.045,top-.07,0x138f86,8);disc(.15,.21,.28,top+.08,0x138f86)}
  if(id==='dogfather'){disc(.44,.44,.045,top-.07,0x17121f,8);disc(.19,.25,.3,top+.09,0x17121f);disc(.262,.262,.07,top-.01,0xf0b81c)}
  if(id==='bomber'){disc(.028,.028,.3,top+.12,0x1c1c1c,4);
    for(const[w,h]of[[.22,.06],[.06,.22],[.13,.13]])box(g,V(0,top+.3,0),w,h,.05,c(w===h?0xfff3a0:0xff7a12))}

  if(id==='wiener'){const col=disc(.185,.185,.08,.46,0xe3161f,8);col.position.z=.38;col.rotation.x=1.17;
    const n=g.children.length;cone(g,V(0,.5,-.74),V(0,1,-.35),.06,.52,c(0x6b3519));tag(g,n,'tail')}
  return g}
const PROTO={};
// ---------- the eight ----------
function frank(){return hotdog({paint:{base:0xc8392b,face:'scream'},eyes:[{x:-.09,y:.005,r:.088,l:[-.44,.14]},{x:.092,y:-.006,r:.078,l:[.46,-.12]}],arms:{L:{e:[.14,-.24,.06],w:[.05,-.22,.13]},R:{e:[.13,-.25,.03],w:[.05,-.24,.1]}}}).g}

function footlong(){const{g}=hotdog({h:1.75,r:.19,hip:.74,legR:.068,armR:.05,hipX:.09,bunH:.82,
  paint:{seed:4,base:0xe07824,face:'snarl',brows:'wild',mouthRow:46,zigTop:80,zigBot:118,zigAmp:6},
  eyes:[{x:-.082,y:.004,r:.078,l:[.04,-.06],lid:.32,tilt:-.18},{x:.082,y:.004,r:.078,l:[-.04,-.06],lid:.32,tilt:.18}],
  arms:{L:{e:[.06,-.1,.24],w:[.06,.02,.3],hand:{curl:.02}},R:{e:[.1,-.27,-.12],w:[.02,-.26,-.06]}},
  legs:{L:{k:[0,-.35,.16],a:[.02,-.71,.1]},R:{k:[.01,-.36,-.06],a:[.02,-.64,-.24],yaw:0}}});return g}

function bruiser(){const m=mats();
  const{g,P}=hotdog({h:1.3,r:.35,hip:.42,rb:.37,legR:.115,hipX:.15,armR:.1,handS:1.45,
    paint:{seed:6,base:0x5a2016,char:1,face:'frown',brows:'angry',browCol:0x1b0704,zigAmp:8,mouthW:12},bunPaint:{burnt:1,c:0xcf9652,seed:7},
    eyes:[{x:-.09,y:-.006,r:.082,l:[.12,-.1],lid:.62,tilt:-.3},{x:.09,y:-.006,r:.082,l:[-.12,-.1],lid:.62,tilt:.3}],
    arms:{L:{e:[.12,-.28,.08],w:[.03,-.25,.12],hand:{fist:1}},R:{e:[.22,0,.06],w:[-.05,.3,.05],hand:{fist:1}}},
    legs:{L:{k:[.03,-.22,.06],a:[.05,-.45,.02]},R:{k:[.03,-.22,.02],a:[.05,-.45,-.02]}}});
  for(const[k,sd]of[['L',1],['R',-1]]){
    let n=g.children.length;const S=P['s'+k],c=S.clone().add(V(sd*.03,.04,0));
    const pd=new T.Mesh(new T.SphereGeometry(.27,6,3,0,Math.PI*2,0,Math.PI/2),m.metal);pd.position.copy(c);pd.rotation.z=-sd*.42;g.add(pd);
    spikes(g,c.clone().add(V(0,.02,0)),.2,[[sd*.5,1,0],[sd*1,.55,.35],[sd*1,.55,-.35]],m.metal,.1,.03);
    tag(g,n,'arm'+k);n=g.children.length;const E=P['e'+k],W=P['w'+k];
    seg(g,E.clone().lerp(W,.18),E.clone().lerp(W,.9),.124,.112,m.metal,5,0);
    const o=V(sd,0,.2).normalize();spikes(g,E.clone().lerp(W,.54),.122,[[o.x,.3,o.z],[o.x,-.3,o.z]],m.metal,.07,.022);
    tag(g,n,'fore'+k);n=g.children.length;const K=P['k'+k],A=P['a'+k];
    // Fitted shin greave aligned cleanly along the K->A bone so it never clips
    seg(g,K.clone().lerp(A,.12),K.clone().lerp(A,.88),.142,.13,m.metal,5,0);
    const kp=box(g,K.clone().add(V(0,.01,.112)),.145,.115,.045,m.metal);kp.rotation.x=-.12;tag(g,n,'shin'+k);n=g.children.length;
    // Fitted thigh guard aligned cleanly along the H->K bone (replaces uneven poking block)
    const H=P['h'+k];
    seg(g,H.clone().lerp(K,.16),H.clone().lerp(K,.84),.148,.138,m.metal,5,0);tag(g,n,'thigh'+k);
  }
  for(const b of P.buns){const band=new T.Mesh(new T.CylinderGeometry(1,1,.1,10,1,true),m.metal);
    band.scale.set(P.rb*.6*1.06,1,P.rb*1.06);band.position.set(b.position.x,P.cy-.18,b.position.z);g.add(band);
    const sd=Math.sign(b.position.x);box(g,V(b.position.x+sd*P.rb*.6*1.06,P.cy-.18,b.position.z),.05,.15,.14,m.metal)}
  // spiked sausage club
  const W=P.pR,d=V(.5,.78,-.38).normalize();const club=new T.Group();
  seg(club,W.clone().addScaledVector(d,-.14),W.clone().addScaledVector(d,.16),.035,.04,m.wood,6,0);
  seg(club,W.clone().addScaledVector(d,-.16),W.clone().addScaledVector(d,-.12),.05,.05,m.link,6,0);
  const cs=new T.Mesh(capsule(.95,.12,6,6),mat({map:sausageTex({seed:8,segs:6,base:0xa13f2c,char:1,noFace:1,noHead:1,zigTop:16,zigBot:112,zigAmp:5,zigPer:22,zigR:2.2,zigKR:2.1})}));
  const cc=W.clone().addScaledVector(d,.16+.46);cs.position.copy(cc);cs.quaternion.setFromUnitVectors(Y,d);club.add(cs);
  const q=new T.Quaternion().setFromUnitVectors(Y,d);
  for(let i=0;i<9;i++){const a=i*2.4,y=-.32+i*.08,n=V(Math.cos(a),0,Math.sin(a)).applyQuaternion(q),p=cc.clone().addScaledVector(d,y);cone(club,p.addScaledVector(n,.1),n,.022,.08,m.metal)}
  cone(club,cc.clone().addScaledVector(d,.47),d,.035,.07,m.link,5);cone(club,cc.clone().addScaledVector(d,.6),d.clone().negate(),.06,.08,m.link,5);
  club.userData.bone='foreR';g.add(club);return g}

function corndog(){const m=mats();
  const{g,P}=hotdog({paint:{seed:9,base:0xd9a02e,face:'grimace',brows:'firm'},
    eyes:[{x:-.086,y:0,r:.078,l:[-.28,.02],lid:.42,tilt:-.08},{x:.088,y:0,r:.078,l:[-.24,.02],lid:.42,tilt:.08}],
    arms:{R:{e:[.08,-.2,.14],w:[-.04,-.06,.18],hand:{fist:1}},L:{e:[.1,-.2,.12],w:[.0,-.06,.16],hand:{fist:1}}}});
  let n=g.children.length;const sh=new T.Mesh(capsule(1.55,.4,6,6),mat({map:batterTex()}));sh.scale.set(1,1,.55);
  sh.position.set(-.68,1.08,.26);sh.rotation.y=.22;g.add(sh);
  seg(g,V(-.56,.45,.26),V(-.56,0,.26),.032,.03,m.wood,6,0);
  tag(g,n,'foreR');n=g.children.length;const W=P.pL,d=V(.07,1,-.03).normalize();
  seg(g,W.clone().addScaledVector(d,-.6),W.clone().addScaledVector(d,.9),.018,.016,m.wood,5,0);
  cone(g,W.clone().addScaledVector(d,.9),d,.017,.14,m.wood,5);tag(g,n,'foreL');
  return g}

function lasso(){const m=mats();
  const{g,P}=hotdog({paint:{seed:10,base:0xa8418f,face:'smirk',brows:'cocky'},
    eyes:[{x:-.088,y:-.004,r:.076,l:[.32,.08],lid:.48,tilt:-.06},{x:.09,y:.01,r:.088,l:[.28,.02]}],
    arms:{R:{e:[.2,.16,.04],w:[-.03,.32,.02],hand:{fist:1}},L:{e:[.13,-.2,.12],w:[.01,-.1,.14],hand:{fist:1}}}});
  const lg=capsule(.31,.064,8,6),linkM=mat({map:plainTex(0xe87d9f,4,0xb84c6c,41),shiny:22});
  function chain(par,pts,n){const c=new T.CatmullRomCurve3(pts);for(let i=0;i<n;i++){const t=(i+.5)/n,me=new T.Mesh(lg,linkM);me.position.copy(c.getPointAt(t));me.quaternion.setFromUnitVectors(Y,c.getTangentAt(t));par.add(me)}}
  const WR=P.wR,WL=P.wL;
  let n=g.children.length;const ring=new T.Group();ring.position.set(WR.x+.62,WR.y+.5,-.05);g.add(ring);
  const R=.64,N=10;for(let i=0;i<N;i++){const a=(i+.5)/N*Math.PI*2,me=new T.Mesh(lg,linkM);me.position.set(Math.cos(a)*R,0,Math.sin(a)*R);me.quaternion.setFromUnitVectors(Y,V(-Math.sin(a),0,Math.cos(a)));ring.add(me)}
  const knot=V(-R,0,0);ball(ring,knot,.045,m.rope,6,4);
  const rope=seg(g,WR,WR.clone().add(V(0,.4,0)),.018,.018,m.rope,4,0);tag(g,n,'foreR');ring.userData.bone='prop';P.prop=ring.position.clone();
  chain(g,[WR.clone().add(V(0,-.04,.04)),V(WR.x-.02,P.cy+.02,.3),V(-.05,P.cy-.28,.42),V(.32,P.cy-.22,.36),WL.clone().add(V(0,-.02,.02))],6);
  n=g.children.length;const coil=new T.Group();coil.position.copy(WL).add(V(.07,-.16,.04));coil.rotation.y=Math.PI/2;g.add(coil);
  for(let i=0;i<4;i++){const a=i/4*Math.PI*2,me=new T.Mesh(lg,linkM);me.position.set(Math.cos(a)*.13,Math.sin(a)*.13,0);me.quaternion.setFromUnitVectors(Y,V(-Math.sin(a),Math.cos(a),0));coil.add(me)}
  const t0=WL.clone().add(V(.12,-.2,.05));seg(g,t0,V(t0.x+.06,.35,t0.z+.06),.016,.016,m.rope,4,0);seg(g,V(t0.x+.06,.35,t0.z+.06),V(t0.x+.02,.03,t0.z+.14),.016,.014,m.rope,4,0);
  tag(g,n,'foreL');const kw=new T.Vector3();
  g.userData.tick=(t)=>{ring.rotation.y=t*2.2;kw.copy(knot).applyEuler(ring.rotation).add(ring.position);place(rope,WR,kw,.018,.018,0)};
  g.userData.tick(0);
  return g}

function wiener(){const m=mats(),g=new T.Group();
  const dogM=mat({map:plainTex(0x6b3519,10,0x4a2410,33)});
  for(const sx of[-1,1]){const b=new T.Mesh(capsule(1.0,.2,10,10),m.bun);b.scale.set(.62,1,1);b.rotation.x=Math.PI/2;b.position.set(sx*.13,.34,-.06);g.add(b)}
  const s=new T.Mesh(capsule(1.22,.115,12,8),mat({map:sausageTex({seed:12,segs:8,noFace:1,noHead:1,zigTop:12,zigBot:110,zigAmp:6.5,zigPer:22,zigR:2.6,zigKR:2.4})}));
  s.rotation.x=-Math.PI/2;s.position.set(0,.47,-.12);g.add(s);
  const tail=new T.Group();tail.position.set(0,.47,-.72);g.add(tail);tail.userData.bone='tail';
  cone(tail,V(0,0,0),V(0,.15,-1),.055,.08,m.link,5);cone(tail,V(0,.035,-.2),V(0,-.2,1),.07,.12,m.link,5);
  const hd=new T.Group();hd.position.set(0,.53,.5);hd.scale.setScalar(1.25);g.add(hd);hd.userData.bone='head';
  const sk=new T.Mesh(new T.SphereGeometry(.165,8,5),dogM);sk.scale.set(1,.92,1.05);hd.add(sk);
  seg(hd,V(0,-.03,.08),V(0,-.06,.3),.085,.065,dogM,6,.3);
  box(hd,V(0,-.03,.33),.065,.05,.045,mat({color:0x3a1d16,shiny:40}));
  seg(hd,V(0,-.13,.06),V(0,-.24,.26),.065,.05,dogM,6,.3);
  box(hd,V(0,-.13,.18),.09,.07,.17,mat({color:0x3a0c0c}));
  box(hd,V(0,-.15,.17),.07,.02,.12,mat({color:0xd8707a}));
  const tw=mat({color:0xf0e8cf});
  for(const sx of[-1,1]){for(let i=0;i<3;i++){cone(hd,V(sx*.045,-.075,.13+i*.06),V(0,-1,.15),.013,.05,tw,4);cone(hd,V(sx*.035,-.16,.12+i*.05),V(0,1,.1),.011,.04,tw,4)}
    const ear=box(hd,V(sx*.16,-.04,-.02),.03,.24,.13,dogM);ear.rotation.z=sx*.35;ear.rotation.x=.12;
    ball(hd,V(sx*.072,.1,.12),.062,m.eye,8,6);const d=V(-sx*.38,.08,1).normalize();const br=box(hd,V(sx*.068,.168,.125),.095,.026,.04,mat({color:0x2b1208}));br.rotation.z=-sx*.38;const pu=ball(hd,V(sx*.072,.1,.12).addScaledVector(d,.054),.025,m.pupil,6,4);pu.scale.set(1,1,.45);pu.lookAt(V(sx*.072,.1,.12).addScaledVector(d,3))}
  const col=new T.Mesh(new T.CylinderGeometry(.15,.15,.045,8,1,true,Math.PI*.55,Math.PI*.9),m.white);col.rotation.x=Math.PI/2-.4;col.position.set(0,.43,.4);g.add(col);
  const bt=new T.Group();for(const sx of[-1,1]){const w=new T.Mesh(new T.ConeGeometry(.045,.085,4),m.black);w.rotation.z=sx*Math.PI/2;w.position.x=sx*.042;bt.add(w)}
  box(bt,V(0,0,0),.03,.035,.035,m.black);bt.scale.set(1,1,.55);bt.position.set(0,.33,.46);bt.rotation.x=-.4;g.add(bt);
  for(const[z,zk,za]of[[.34,.04,.06],[-.36,-.06,.02]])for(const sx of[-1,1]){
    const k=sx>0?'L':'R',f=z>0;let n=g.children.length;const H=V(sx*.14,.34,z),K=V(sx*.155,.19,z+zk),A=V(sx*.15,.07,z+za);seg(g,H,K,.06,.055,dogM);tag(g,n,(f?'arm':'thigh')+k);n=g.children.length;seg(g,K,A,.055,.048,dogM);
    box(g,V(A.x,.03,A.z+.035),.085,.06,.12,dogM);tag(g,n,(f?'fore':'shin')+k)}
  const W2={quad:1,head:V(0,.5,.42),tail:V(0,.47,-.72)};for(const[x,k]of[[1,'L'],[-1,'R']])Object.assign(W2,{['s'+k]:V(x*.14,.34,.34),['e'+k]:V(x*.155,.19,.38),['h'+k]:V(x*.14,.34,-.36),['k'+k]:V(x*.155,.19,-.42)});g.userData.P=W2;
  g.userData.tick=t=>{tail.rotation.y=Math.sin(t*9)*.35};
  return g}

function dogfather(){const m=mats();
  const{g,P}=hotdog({h:1.3,r:.25,hip:.55,rb:.29,legR:.095,hipX:.11,bloodshot:1,legMat:m.pin,footMat:m.shoe,armMat:m.pin,armR:.065,
    paint:{seed:14,base:0x8c1712,chili:1,face:'boss',brows:'boss',browCol:0x1b0504,zigTop:80},bunPaint:{burnt:1,c:0xd29b56,seed:15},
    eyes:[{x:-.088,y:0,r:.086,l:[.08,-.18],lid:.56,tilt:-.14},{x:.092,y:.004,r:.084,l:[-.08,-.18],lid:.56,tilt:.14}],
    arms:{R:{e:[.2,.04,.06],w:[-.03,.36,.05],hand:{fist:1},cuff:1},L:{e:[.13,-.27,.06],w:[.05,-.25,.13],cuff:1}}});
  const hj=P.yc-.02-(P.cy-P.hb/2+.02);
  const jk=new T.Mesh(new T.CylinderGeometry(1,1,hj,8,1,true,Math.PI/2-.55,Math.PI+1.1),m.pinD);jk.scale.set(P.outer+.03,1,P.rb+.05);jk.position.set(0,P.yc-.02-hj/2,P.bz);g.add(jk);
  for(const k of['L','R']){ball(g,P['s'+k],.085,m.pin,6,4).userData.bone='arm'+k}
  const rose=new T.Mesh(new T.ConeGeometry(.048,.07,4),mat({color:0xb3141e}));rose.position.set((P.outer+.03)*.86+.03,P.yc-.14,P.bz+(P.rb+.05)*.52+.04);g.add(rose);
  box(g,rose.position.clone().add(V(.04,-.035,-.01)),.06,.02,.035,mat({color:0x2f6b2a}));
  for(let i=0;i<5;i++){const a=(i-2)*.14,y=P.yc-.16-(i%2)*.045;ball(g,V(Math.sin(a)*P.r*.92,y,Math.cos(a)*P.r*.95),.028+(i%2)*.008,m.chili,6,4)}
  const n=g.children.length,W=P.pR,gm=m.green;
  seg(g,W.clone().add(V(0,-.14,0)),W.clone().add(V(0,.3,0)),.045,.055,gm,6,0);
  seg(g,W.clone().add(V(0,.3,0)),W.clone().add(V(0,.4,0)),.065,.12,gm,8,0);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,n=V(Math.cos(a),1.1,Math.sin(a));cone(g,W.clone().add(V(Math.cos(a)*.11,.4,Math.sin(a)*.11)),n,.025,.07,gm,4)}
  const fl=new T.Group();fl.position.copy(W).add(V(0,.4,0));g.add(fl);
  const fc=[[.13,.42,0xff5a10],[.09,.32,0xffa524],[.045,.2,0xfff0a0]].map(([r,h,c])=>cone(fl,V(0,0,0),V(0,1,0),r,h,mat({color:c,basic:1}),6));
  for(let i=0;i<4;i++){const me=cone(fl,V(Math.sin(i*2)*.08,.25+i*.07,Math.cos(i*3)*.06),V(0,1,0),.02,.04,mat({color:0xffa02a,basic:1}),4);me.userData.e=1}
  if(T.PointLight){const pl=new T.PointLight(0xff8a30,.9,3);pl.position.set(0,.2,0);fl.add(pl)}
  g.userData.tick=t=>{fc.forEach((c,i)=>{const s=1+Math.sin(t*13+i*2)*.12;c.scale.set(1,s,1);c.rotation.y=t*(1+i)});fl.children.forEach((c,i)=>{if(c.userData.e){c.position.y=.2+((t*.8+i*.2)%1)*.4;c.position.x=Math.sin(t*3+i)*.08}})};
  tag(g,n,'foreR');g.userData.scaleTo=4.57;
  return g}

function bomber(){const m=mats(),prof=t=>1+.62*Math.exp(-(((t-.36)/.22)**2));
  const{g,P}=hotdog({h:1.2,r:.25,hip:.4,prof,rb:.31,bunXc:.43,legR:.09,hipX:.14,collarV:.55,eyeV:.82,
    paint:{seed:16,base:0x8da32f,kraut:1,face:'queasy',brows:'worried',browCol:0x2e3b10,mouthRow:40,zigTop:66,zigBot:112,zigAmp:8,zigPer:19},bunPaint:{crack:1,seed:17},
    eyes:[{x:-.092,y:.012,r:.102,l:[-.28,.42]},{x:.09,y:-.008,r:.07,l:[.34,.36],lid:.36,tilt:.22}],
    arms:{L:{e:[.15,-.2,.05],w:[.06,-.2,.12]},R:{e:[.15,-.2,.05],w:[.06,-.2,.12]}},shY:-.06});
  const ckm=m.link;for(const sx of[-1,1]){const c=ball(g,V(sx*.15,P.ym+.06,P.r*.72),.1,ckm,7,5);c.scale.set(1,.9,.8)}
  const km=[0xc6d873,0x9fbf4f,0xdbe39a].map(c=>mat({color:c}));const rr=rng(5),bot=.4,h=1.2;
  const kGeo=new T.PlaneGeometry(.028,.13),kGeo2=new T.PlaneGeometry(.016,.06);
  for(let i=0;i<12;i++){const sx=i%2?1:-1,y=bot+.25+rr()*(P.yc-bot-.3),t=(y-bot)/h,R=.25*prof(t),x=Math.min(R*.72,.29)+rr()*.03,z=Math.sqrt(Math.max(0,R*R-x*x))+.012;
    const k=new T.Mesh(kGeo,km[i%3]);k.position.set(sx*x,y,z);k.rotation.set(rr()*.6-.3,sx*.3,rr()*2);g.add(k)}
  for(let i=0;i<3;i++){const k=new T.Mesh(kGeo2,km[i%3]);k.position.set(-.04+i*.03,P.ym-.06-rr()*.05,P.r*1.01);k.rotation.z=rr()-.5;g.add(k)}
  const gm=mat({color:0x86c94c,basic:1,transparent:1,opacity:.55}),gm2=mat({color:0x5fa63a,basic:1,transparent:1,opacity:.5});
  const puffs=[];for(const[px,py,pz,s]of[[-.6,.95,.05,1],[-.55,.45,.15,1.1],[.58,.52,.12,1],[.36,P.ym+.12,.3,.75],[.62,1.05,-.05,.8]]){
    const pf=new T.Group();pf.position.set(px,py,pz);pf.userData.b=V(px,py,pz);pf.userData.s=s;g.add(pf);
    const c=.11+rr()*.07;box(pf,V(0,0,0),c,c,c,puffs.length%2?gm:gm2);puffs.push(pf)}
  g.userData.tick=t=>puffs.forEach((p,i)=>{const s=p.userData.s*(1+Math.sin(t*2+i*1.7)*.15);p.scale.setScalar(s);p.position.y=p.userData.b.y+Math.sin(t*1.3+i)*.04;p.rotation.y=t*.4+i});
  return g}

const BUILD={frank,footlong,bruiser,corndog,lasso,wiener,dogfather,bomber};
function build(id){const g=spawn(PROTO[id]||(PROTO[id]=Object.assign(bake(dress(id,BUILD[id]())),{id})));g.name=id;
  if(g.userData.scaleTo){g.updateMatrixWorld(true);const b=new T.Box3().setFromObject(g);g.scale.setScalar(g.userData.scaleTo/(b.max.y-b.min.y))}
  return g}
function tris(g){let n=0;g.traverse(o=>{if(o.isMesh){const ge=o.geometry;n+=(ge.index?ge.index.count:ge.attributes.position.count)/3}});return Math.round(n)}
function setMode(isPs1){
  SNAP.value=isPs1?110:0;
  for(const at of ATLAS){at.magFilter=isPs1?T.NearestFilter:T.LinearFilter;at.minFilter=isPs1?T.NearestFilter:T.LinearMipmapLinearFilter;at.generateMipmaps=!isPs1;at.needsUpdate=true}
  for(const m of MATS){m.flatShading=isPs1;m.shininess=isPs1?0:14;m.specular.setHex(isPs1?0:0x36322d);m.needsUpdate=true}
}
// (for the game: the baked model, the rig's bone names and parents, and the poser)
function proto(id){return PROTO[id]||(PROTO[id]=Object.assign(bake(dress(id,BUILD[id]())),{id}))}
root.HD={proto,pose,NAMES,PARENT,LEN,src:Object.fromEntries(Object.keys(BUILD).map(k=>[k,()=>dress(k,BUILD[k]())])),build,tris,SNAP,setMode,ids:Object.keys(BUILD)};
export const HD=root.HD;
