// The seven wedding party characters (low-poly), from the Wedding party models page.
// Vendored from that page's source; game.js uses them for other players' bodies.
import * as T from 'three';
const root={};
const SNAP={value:0};
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const cl=v=>v<0?0:v>255?255:v;
function sh(c,f){return (cl((c>>16&255)*f)<<16)|(cl((c>>8&255)*f)<<8)|cl((c&255)*f)}
function mx(a,b,t){const f=(s)=>Math.round(((a>>s)&255)*(1-t)+((b>>s)&255)*t);return (f(16)<<16)|(f(8)<<8)|f(0)}

// 3x5 pixel font for the few words painted on props
const FONT={A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',K:'101110100110101',L:'100100100100111',M:'101111111101101',N:'110101101101101',O:'010101101101010',P:'110101110100100',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',V:'101101101101010',W:'101101111111101',Y:'101101010010010',
'0':'111101101101111','1':'010110010010111','2':'110001010100111','3':'110001010001110','4':'101101111001001','5':'111100110001110','6':'011100111101111','7':'111001010010010','8':'111101111101111','9':'111101111001110','$':'011110010011110',',':'000000000010100','.':'000000000000010','#':'101111101111101',':':'000010000010000','-':'000000111000000'};

// a pixel canvas; sub() gives a view onto one region of the 128x128 atlas that wraps sideways inside the region
class Px{
  constructor(W,H,seed,buf,ox=0,oy=0,w=W,h=H,r){this.W=W;this.H=H;this.d=buf||new Uint8Array(W*H*4);this.ox=ox;this.oy=oy;this.w=w;this.h=h;this.r=r||rng(seed||1)}
  sub(g){return new Px(this.W,this.H,0,this.d,g[0],g[1],g[2],g[3],this.r)}
  set(x,y,c,j=0){x=Math.round(x);y=Math.round(y);if(y<0||y>=this.h)return;x=((x%this.w)+this.w)%this.w;const i=((this.oy+y)*this.W+this.ox+x)*4,k=j?(this.r()-.5)*2*j:0;this.d[i]=cl((c>>16&255)+k);this.d[i+1]=cl((c>>8&255)+k);this.d[i+2]=cl((c&255)+k);this.d[i+3]=255}
  get(x,y){x=((Math.round(x)%this.w)+this.w)%this.w;y=Math.max(0,Math.min(this.h-1,Math.round(y)));const i=((this.oy+y)*this.W+this.ox+x)*4;return (this.d[i]<<16)|(this.d[i+1]<<8)|this.d[i+2]}
  mul(x,y,f){this.set(x,y,sh(this.get(x,y),f))}
  fill(c,j=8){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)this.set(x,y,c,j);return this}
  rect(x,y,w,h,c,j=0){x=Math.round(x);y=Math.round(y);for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)this.set(xx,yy,c,j);return this}
  shade(x,y,w,h,f){x=Math.round(x);y=Math.round(y);for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)if(yy>=0&&yy<this.h)this.mul(xx,yy,f);return this}
  ell(cx,cy,rx,ry,c,j=0){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x-cx)/rx,b=(y-cy)/ry;if(a*a+b*b<=1)this.set(x,y,c,j)}return this}
  dot(x,y,s,c){const h=s/2;return this.rect(x-h+.5,y-h+.5,s,s,c)}
  line(x0,y0,x1,y1,s,c){const n=Math.ceil(Math.hypot(x1-x0,y1-y0))+1;for(let i=0;i<=n;i++)this.dot(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,s,c);return this}
  speck(n,c,s=1,x0=0,y0=0,w=this.w,h=this.h){for(let i=0;i<n;i++)this.dot(x0+this.r()*w,y0+this.r()*h,s,c);return this}
  text(s,x,y,c){for(const ch of s){const g=FONT[ch];if(g)for(let i=0;i<15;i++)if(g[i]==='1')this.set(x+i%3,y+(i/3|0),c);x+=4}return this}
  tex(){const w=this.W,h=this.H,o=new Uint8Array(w*h*4);for(let y=0;y<h;y++)o.set(this.d.subarray(y*w*4,(y+1)*w*4),(h-1-y)*w*4);const t=new T.DataTexture(o,w,h,T.RGBAFormat);t.magFilter=T.NearestFilter;t.minFilter=T.NearestFilter;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t}
}

// PS1 look: vertex snapping plus affine (unwarped) texture mapping, both switched by uSnap
function mat(o){
  const m=o.basic?new T.MeshBasicMaterial():new T.MeshPhongMaterial({flatShading:true,shininess:0,specular:0});
  if(o.map)m.map=o.map;if(o.color!==undefined)m.color.setHex(o.color);
  if(o.transparent){m.transparent=true;m.opacity=o.opacity??.6;m.depthWrite=false}
  m.side=o.side??T.DoubleSide;
  m.onBeforeCompile=s=>{s.uniforms.uSnap=SNAP;
    s.vertexShader='uniform float uSnap;\nvarying vec3 vAff;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nif(uSnap>0.0){vec4 q=gl_Position;q.xy=floor(q.xy/q.w*uSnap+0.5)/uSnap*q.w;gl_Position=q;}\n#ifdef USE_MAP\nvAff=vec3(vUv*gl_Position.w,gl_Position.w);\n#else\nvAff=vec3(0.0,0.0,1.0);\n#endif');
    s.fragmentShader='uniform float uSnap;\nvarying vec3 vAff;\n'+s.fragmentShader.replace('#include <map_fragment>','#ifdef USE_MAP\nvec4 sampledDiffuseColor=texture2D(map,uSnap>0.0?vAff.xy/vAff.z:vUv);\ndiffuseColor*=sampledDiffuseColor;\n#endif')};
  m.customProgramCacheKey=()=>'pc'+(o.basic?'b':'p');
  return m;
}

// ---------- atlas layout (one 128x128 texture per character) ----------
const RG={HEAD:[0,0,64,32],HAIR:[64,0,32,16],ARMU:[64,16,16,24],ARMF:[80,16,16,24],TORSO:[0,32,64,40],HAND:[64,40,16,16],SHOE:[80,40,16,16],
  HEM:[64,56,32,16],LEGU:[0,72,32,24],LEGF:[32,72,32,24],P1:[96,32,32,32],P2:[96,64,32,32],P12:[96,32,32,64],P3:[64,72,32,24],P4:[0,96,64,32],P5:[64,96,64,32]};
const fx=(g,n,ridge)=>g[2]*(ridge?.5:.5-.5/n);   // texture x of the front of a lathe/cylinder

// ---------- geometry ----------
const V=(x,y,z)=>new T.Vector3(x,y,z),Y=V(0,1,0);
const v3=a=>Array.isArray(a)?V(a[0],a[1],a[2]):a;
function M4(p,q,s){return new T.Matrix4().compose(p||V(0,0,0),q||new T.Quaternion(),typeof s==='number'?V(s,s,s):(s||V(1,1,1)))}
const Qe=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
function Qd(dir,hint){const y=dir.clone().normalize();let z=(hint||V(0,0,1)).clone(),x=new T.Vector3().crossVectors(y,z);
  if(x.lengthSq()<1e-6){z=V(1,0,0);x.crossVectors(y,z)}x.normalize();z.crossVectors(x,y).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))}

class Build{
  constructor(seed){this.p=new Px(128,128,seed);this.parts={};this.sw=new Map();this.cur=this.part('body');this.fxs=[];this.bone=-1}
  part(n,o={}){return this.parts[n]||(this.parts[n]={pos:[],uv:[],bn:[],o})}
  col(c){if(!this.sw.has(c)){const i=this.sw.size,r=[96+(i%8)*4,(i>>3)*4,4,4];this.p.rect(r[0],r[1],4,4,c,4);this.sw.set(c,r)}return this.sw.get(c)}
  R(g){return typeof g==='number'?this.col(g):g}
  add(geo,m,reg,part){
    const g=geo.index?geo.toNonIndexed():geo,P=part?this.part(part):this.cur,pos=g.attributes.position,uv=g.attributes.uv;
    const gr=g.groups.length?g.groups:[{start:0,count:pos.count,materialIndex:0}];
    const a=V(0,0,0),b=V(0,0,0),c=V(0,0,0),ab=V(0,0,0),ac=V(0,0,0);
    for(const G of gr){let R=reg;if(!Array.isArray(R)&&typeof R==='object')R=R[['px','nx','py','ny','pz','nz'][G.materialIndex]]??R.def;R=this.R(R);
      for(let i=G.start;i<G.start+G.count;i+=3){a.fromBufferAttribute(pos,i).applyMatrix4(m);b.fromBufferAttribute(pos,i+1).applyMatrix4(m);c.fromBufferAttribute(pos,i+2).applyMatrix4(m);
        if(ab.subVectors(b,a).cross(ac.subVectors(c,a)).lengthSq()<1e-12)continue;
        P.pos.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);P.bn.push(this.bone,this.bone,this.bone);
        for(let k=0;k<3;k++){const u=uv?uv.getX(i+k):.5,v=uv?uv.getY(i+k):.5;P.uv.push((R[0]+.5+u*(R[2]-1))/128,1-(R[1]+.5+(1-v)*(R[3]-1))/128)}}}
  }
  // cylinder from a (texture top) to b
  seg(a,b,r1,r2,n,reg,o={}){a=v3(a);b=v3(b);const d=a.clone().sub(b),L=d.length(),e=o.ext??.02,nd=d.clone().normalize();
    const g=new T.CylinderGeometry(r1,r2,L+e*2,n,1,!o.caps,o.ridge?Math.PI:Math.PI+Math.PI/n);
    const mid=a.clone().add(b).multiplyScalar(.5);this.add(g,M4(mid,Qd(nd,o.hint),o.sc?V(1,1,o.sc):null),reg,o.part)}
  lathe(pts,n,reg,m,o={}){const g=new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(Math.max(r,1e-5),y)),n,o.arc?o.arc[0]:(o.ridge?Math.PI:Math.PI+Math.PI/n),o.arc?o.arc[1]:Math.PI*2);this.add(g,m,reg,o.part)}
  box(s,reg,m,o={}){const g=new T.BoxGeometry(s[0],s[1],s[2]);if(o.wedge){const p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0&&p.getZ(i)>0)p.setY(i,p.getY(i)-o.wedge)}this.add(g,m,reg,o.part)}
  cone(base,dir,r,h,n,reg,o={}){const g=new T.ConeGeometry(r,h,n,1,!!o.open,o.ridge?Math.PI:Math.PI+Math.PI/n);g.translate(0,h/2,0);this.add(g,M4(v3(base),Qd(v3(dir),o.hint),o.sc?V(1,1,o.sc):null),reg,o.part)}
  ball(c,r,w,h,reg,o={}){const g=new T.SphereGeometry(r,w,h);this.add(g,M4(v3(c),o.q,o.s),reg,o.part)}
  tube(pts,segs,r,rad,reg,o={}){const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v3)),segs,r,rad,false);this.add(g,M4(),reg,o.part)}
  quad(c,w,h,reg,q,o={}){this.add(new T.PlaneGeometry(w,h),M4(v3(c),q),reg,o.part)}
  ribbon(pts,w,reg,o={}){const C=new T.CatmullRomCurve3(pts.map(v3)),n=o.segs||pts.length*2,hint=v3(o.hint||[0,0,1]),pos=[],uv=[];
    for(let i=0;i<=n;i++){const t=i/n,p=C.getPointAt(t),tg=C.getTangentAt(t),s=new T.Vector3().crossVectors(tg,hint).normalize().multiplyScalar(w*(o.taper?1-t*o.taper:1)/2);
      pos.push(p.x-s.x,p.y-s.y,p.z-s.z,p.x+s.x,p.y+s.y,p.z+s.z);uv.push(0,1-t,1,1-t)}
    const idx=[];for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);this.add(g,M4(),reg,o.part)}
  done(){const map=this.p.tex(),G=new T.Group();let tris=0;
    const solid=mat({map}),alpha=mat({map,transparent:1,opacity:.5});
    for(const k in this.parts){const P=this.parts[k];if(!P.pos.length)continue;const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(P.pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(P.uv,2));g.setAttribute('bone',new T.Float32BufferAttribute(P.bn,1));g.computeVertexNormals();
      const me=new T.Mesh(g,P.o.alpha?alpha:solid);me.renderOrder=P.o.alpha?2:0;tris+=P.pos.length/9;
      if(P.o.pivot){g.translate(-P.o.pivot.x,-P.o.pivot.y,-P.o.pivot.z);me.position.copy(P.o.pivot)}
      G.add(me);P.mesh=me}
    for(const f of this.fxs)G.add(f);
    G.userData.tris=tris;G.userData.atlas=this.p;G.userData.P=this.P;return G}
}

// ---------- painters ----------
function paintHead(B,o){
  const p=B.p.sub(RG.HEAD),F=32,sk=o.skin,hr=o.hair,r=p.r;
  p.fill(sk,6);
  for(let x=0;x<64;x++){const d=Math.min(Math.abs(x-F),64-Math.abs(x-F));
    if(d<12)for(let y=18;y<30;y++)p.mul(x,y,1.12+(y-18)*.01);
    if(d>9)for(let y=13;y<26;y++)p.mul(x,y,.95)}
  // ears
  for(const s of[-1,1]){const ex=F+s*16;p.rect(ex-1,13,3,7,sh(sk,.86));p.rect(ex,14,1,5,sh(sk,.7));p.set(ex+s,13,sh(sk,.92))}
  // hair on the scalp
  if(hr!==undefined){const part=o.part??-5;
    for(let x=0;x<64;x++){const d=Math.min(Math.abs(x-F),64-Math.abs(x-F));
      let hl=d<9?(o.hairline??8.5)+(x-F===part?0:0):d<12?9.5:d<15?(o.sideburn??16):d<19?11:Math.min(25,11+(d-19)*1.1);
      if(o.bald)hl=d<15?Math.min(hl,4):hl;
      for(let y=0;y<hl;y++)p.set(x,y,hr,10);
      if(r()<.5)p.set(x,Math.floor(hl),sh(hr,1.1))}
    for(let i=0;i<40;i++){const x=r()*64,y=r()*7;p.line(x,y,x+r()*3-1.5,y+3,1,sh(hr,r()<.5?.75:1.25))}}
  // face
  const ey=o.eyeY??15,brow=o.brows||'flat',bc=o.browC??sh(hr??0x333333,.8);
  for(const s of[-1,1]){const cx=F+s*4.5;
    if(o.shut&&o.shut===s){p.rect(cx-1.5,ey,4,1,sh(sk,.55))}
    else{p.rect(cx-1.5,ey,4,2,0xf2eee6);p.rect(cx-1.5+(s<0?2:0)+(o.look||0),ey,2,2,o.iris??0x3b2a1e);p.set(cx-1.5+(s<0?2:0)+(o.look||0),ey,0x111111);p.rect(cx-1.5,ey-1,4,1,sh(sk,.45))}
    if(brow==='angry'){p.line(cx-1.5*s*-1,ey-2.5,cx+1.5*s*-1,ey-3.5,1,bc);p.line(F+s*2,ey-2,F+s*3,ey-2.3,1,bc);p.rect(F+s*7,ey-4,1,1,bc)}
    else if(brow==='raised'){p.rect(cx-1.5,ey-4,4,1,bc);p.set(cx+s*2.5,ey-3,bc)}
    else p.rect(cx-1.5,ey-3,4,1,bc)}
  if(brow==='angry'){p.rect(F-1,ey-3,2,2,sh(sk,.8))}
  p.rect(F,ey+1,1,4,sh(sk,.82));p.set(F-1,ey+4,sh(sk,.6));p.set(F+1,ey+4,sh(sk,.6));
  const my=o.mouthY??21.5,lip=sh(sk,.6),dk=0x5a1e1e;
  if(o.mouth==='grin'){p.rect(F-3,my-1,7,3,dk);p.rect(F-2,my-1,5,1,0xf4f0e4);p.set(F-4,my-2,lip);p.set(F+4,my-2,lip);p.rect(F-1,my+1,3,1,0xb04a48)}
  else if(o.mouth==='smile'){p.rect(F-3,my,7,1,dk);p.set(F-4,my-1,lip);p.set(F+4,my-1,lip);p.rect(F-2,my+1,5,1,sh(sk,.85))}
  else if(o.mouth==='frown'){p.rect(F-2,my,5,1,lip);p.set(F-3,my+1,lip);p.set(F+3,my+1,lip);p.rect(F-2,my+1.5,5,1,sh(sk,.9))}
  else{p.rect(F-2,my,5,1,lip);p.rect(F-2,my+1,5,1,sh(sk,.9))}
  if(o.stubble)for(let i=0;i<45;i++){const x=F-9+r()*18,y=20+r()*7;if(Math.abs(x-F)>2||y>my+1)p.mul(x,y,.86)}
  if(o.wrinkles){p.rect(F-3,10,2,1,sh(sk,.8));p.rect(F+2,10,2,1,sh(sk,.8));for(const s of[-1,1])p.line(F+s*2.5,ey+4,F+s*3.5,my+1,1,sh(sk,.8))}
  p.shade(F-12,ey+1,1,6,.9);p.shade(F+12,ey+1,1,6,.9);
}
function paintHair(B,o){const p=B.p.sub(RG.HAIR),hr=o.hair,r=p.r;p.fill(hr,12);
  for(let i=0;i<46;i++){const x=r()*32,y=r()*16;p.line(x,y,x+(r()-.5)*2,y+3+r()*3,1,sh(hr,r()<.5?.72:1.28))}
  if(o.part!==null)p.line(12.5,0,13.5,15,1,sh(hr,.6));
  p.rect(0,14,32,2,sh(hr,.8))}
function limb(B,g,base,o={}){const p=B.p.sub(g),r=p.r;p.fill(base,o.j??7);
  for(let y=0;y<g[3];y++){p.mul(g[2]*.5-.5+.5,y,.92);p.mul(0,y,.9)}
  if(o.crease)p.rect(fx(g,4)-.5,0,1,g[3],sh(base,.82));
  if(o.cuff)p.rect(0,g[3]-o.cuff[1],g[2],o.cuff[1],o.cuff[0],5);
  if(o.top)p.rect(0,0,g[2],o.top[1],o.top[0],6);
  if(o.stains)for(let i=0;i<o.stains;i++)p.ell(r()*g[2],r()*g[3],1+r()*1.5,1+r()*2,sh(base,.7)+0x0a0500,4);
  return p}
function paintHand(B,sk){const p=B.p.sub(RG.HAND);p.fill(sk,6);for(let x=3;x<14;x+=3)p.rect(x,0,1,7,sh(sk,.82));p.rect(0,7,16,1,sh(sk,.88));p.rect(0,14,16,2,sh(sk,.9))}
function paintShoe(B,c,o={}){const p=B.p.sub(RG.SHOE);p.fill(c,6);p.rect(0,13,16,3,o.sole??sh(c,.55));p.rect(0,0,16,2,sh(c,1.25));
  if(o.stripes)for(const x of[4,8])p.line(x,3,x+3,11,1,o.stripes);if(o.laces)for(let y=3;y<10;y+=2)p.rect(5,y,6,1,o.laces)}

// ---------- the shared body ----------
const AP={e:[.19,-.215,0],w:[.15,-.2,.045]};
const TORSO=[[0,.855],[.13,.865],[.168,.95],[.16,1.04],[.182,1.22],[.2,1.39],[.08,1.478]];
function human(B,o){
  const P={},sk=o.skin;B.P=P;
  paintHead(B,o.face);if(o.face.hair!==undefined&&o.hairCap!==false)paintHair(B,o.face);paintHand(B,sk);
  // head
  B.bone=2;const hc=V(0,1.648,.012);P.hc=hc;
  B.lathe([[0,-.125],[.062,-.112],[.09,-.05],[.097,.035],[.084,.112],[0,.152]],o.headSegs||8,RG.HEAD,M4(hc,null,V(1.04,1,1.08)),{ridge:1});
  B.cone(hc.clone().add(V(0,-.008,.095)),V(0,-.45,1),.015,.03,3,B.col(sh(sk,.84)),{open:1,ridge:1});
  if(o.face.hair!==undefined&&o.hairCap!==false)B.lathe(o.hairPts||[[0,.163],[.07,.15],[.1,.098],[.103,.035]],o.hairSegs||8,RG.HAIR,M4(hc.clone().add(V(0,0,-.006)),Qe(o.hairTilt??-.34,0,0),V(1,1,1.14)),{ridge:1});
  B.seg(V(0,1.56,-.008),V(0,1.43,0),.05,.055,4,B.col(sh(sk,.9)),{ext:0});
  // torso
  B.bone=1;const tp=o.torsoPts||TORSO,ts=o.torsoSegs||6;P.ts=ts;
  B.lathe(tp,ts,RG.TORSO,M4(V(0,0,0),null,V(o.torsoW||1,1,o.torsoZ||.62)));
  if(o.hem)B.lathe(o.hemPts||[[.19,.8],[.172,.99]],ts,RG.HEM,M4(V(0,0,-.005),null,V(o.torsoW||1,1,.68)),{arc:o.hemArc});
  // arms
  const pose=o.pose||{};
  for(const side of[1,-1]){const k=side>0?'L':'R',A=(pose.arms&&pose.arms[k])||AP;
    const S=V(side*.19*(o.torsoW||1),1.418,0),E=S.clone().add(V(side*A.e[0],A.e[1],A.e[2])),W=E.clone().add(V(side*A.w[0],A.w[1],A.w[2]));
    const ab=side>0?3:5;B.bone=ab;B.seg(S,E,.058,.05,4,RG.ARMU,{ext:.025});B.bone=ab+1;B.seg(E,W,.05,.042,4,RG.ARMF,{ext:.02});
    const hd=(A.hd?v3(A.hd).multiply(V(side,1,1)):W.clone().sub(E)).normalize(),H=A.hand||{};
    let hint=H.hint?V(side*H.hint[0],H.hint[1],H.hint[2]):V(0,0,1);
    const pc=W.clone().addScaledVector(hd,H.fist?.05:.075);
    if(A.hand!==false){
      if(H.fist)B.box([.075,.09,.085],RG.HAND,M4(pc,Qd(hd,hint)));
      else if(H.fingers){const q=Qd(hd,hint),pal=W.clone().addScaledVector(hd,.045);B.box([.03,.08,.085],RG.HAND,M4(pal,q));
        const sd=V(0,0,1).applyQuaternion(q),up=V(1,0,0).applyQuaternion(q);
        for(let i=0;i<4;i++){const b0=pal.clone().addScaledVector(hd,.035).addScaledVector(sd,(i-1.5)*.021);B.seg(b0,b0.clone().addScaledVector(hd,.065-Math.abs(i-1.3)*.01).addScaledVector(up,H.curl||0),.0095,.008,3,B.col(sk),{ext:.004})}
        const tb=pal.clone().addScaledVector(sd,.045*(H.thumb||1)*side);B.seg(tb,tb.clone().addScaledVector(hd,.04).addScaledVector(sd,.025*(H.thumb||1)*side),.011,.009,3,B.col(sk),{ext:.005})}
      else B.box([.032,.16,.085],RG.HAND,M4(pc,Qd(hd,hint)))}
    P['s'+k]=S;P['e'+k]=E;P['w'+k]=W;P['p'+k]=pc;P['d'+k]=hd}
  // legs
  for(const side of[1,-1]){const k=side>0?'L':'R',L=(pose.legs&&pose.legs[k])||{};
    const H=V(side*.092,.93,0),K=H.clone().add(L.k?V(side*L.k[0],L.k[1],L.k[2]):V(side*.012,-.425,.02)),A=H.clone().add(L.a?V(side*L.a[0],L.a[1],L.a[2]):V(side*.02,-.84,-.012));
    const lb=side>0?7:9;B.bone=lb;B.seg(H,K,o.thighR||.088,o.kneeR||.07,4,RG.LEGU,{ext:.02});B.bone=lb+1;B.seg(K,A,o.kneeR||.068,.052,4,RG.LEGF,{ext:.015});
    const yaw=(L.yaw??.12)*side,fw=o.foot||{};
    B.box([.1,.085,.255],(side<0&&fw.R)||fw.all||{def:RG.SHOE,py:B.col(o.shoeTop??sh(o.shoe??0x202020,1.1))},M4(A.clone().add(V(Math.sin(yaw)*.06,-.04,Math.cos(yaw)*.06)),Qe(0,yaw,0)),{wedge:.035});
    P['h'+k]=H;P['k'+k]=K;P['a'+k]=A}
  B.bone=-1;return P}

// suit-style torso texture
function suitTex(B,o){const g=RG.TORSO,p=B.p.sub(g),F=fx(g,o.segs||6),J=o.jacket,S=o.shirt??0xeeece6;
  p.fill(J,7);
  for(let y=0;y<40;y++){p.mul(F+16,y,.9);p.mul(F-16,y,.9);p.mul(F+32,y,.94)}
  const vb=o.vBot??21;
  for(let y=0;y<vb;y++){const w=Math.max(1,(o.vw??7)*(1-y/(vb+1.5))+1);p.rect(F-w,y,w*2+1,1,S,4);p.set(F-w-1,y,sh(J,.55));p.set(F+w+1,y,sh(J,.55));p.set(F-w-2,y,sh(J,1.35));p.set(F+w+2,y,sh(J,1.35))}
  p.rect(F-9,0,19,2,S,3);p.rect(F+14,0,36,2,sh(J,.85));
  if(o.tie==='long'){p.rect(F-1,1,3,2,o.tieC);for(let y=3;y<vb+1;y++)p.rect(F-1+(o.tieSkew&&y>8?1:0),y,3,1,o.tieC,5);p.rect(F,vb+1,1,1,o.tieC)}
  if(o.tie==='undone'){p.rect(F-3,1,7,1,S);p.line(F-2,1,F-3,9,1,o.tieC);p.line(F+2,1,F+3,8,1,o.tieC)}
  if(o.shirtBtn)for(let y=4;y<vb;y+=4)p.set(F,y,sh(S,.75));
  if(o.collarOpen){p.rect(F-2,1,5,3,o.skin);p.set(F,4,o.skin)}
  // below the V
  const pants=o.pants??J;
  p.rect(F,vb,1,40-vb,sh(J,.6));
  if(o.buttons)for(const y of o.buttons)p.rect(F+1,y,1,1,sh(J,.45));
  if(o.open){for(let y=vb;y<27;y++)p.rect(F-2,y,5,1,o.untucked?S:S);if(o.belt)p.rect(F-2,24,5,2,o.belt)}
  else if(o.belt)p.rect(F-3,23,7,1,sh(J,.7));
  p.rect(0,33,64,7,pants,5);p.rect(F-1,34,3,6,sh(pants,.75));
  if(o.pocketSq)p.rect(F+8,9,3,1,0xf4f4f2);
  if(o.badge){p.rect(F+7,8,4,2,0xf0f0ea);p.set(F+8,8,0x333333)}
  if(o.stains)for(let i=0;i<o.stains;i++){const x=p.r()*64,y=p.r()*33;p.ell(x,y,1+p.r()*1.5,1+p.r()*2,mx(p.get(x,y),0x5a3a1c,.4),3)}
  for(let x=0;x<64;x++)p.mul(x,32,.8);
  return F}

// ---------- props ----------
function champagne(B,g,top,dir,o={}){ // bottle whose neck sits at top, pointing dir (base->top)
  const p=B.p.sub(g),n=5,F=fx(g,n);p.fill(0x1f6b2a,10);
  for(let x=0;x<32;x++){const d=Math.min(Math.abs(x-F),32-Math.abs(x-F));if(d<4)p.rect(x,10,1,22,sh(0x2e8a3a,1.15),6)}
  p.rect(0,0,32,13,0xc9a53a,12);p.rect(0,12,32,1,0x8a6a1c);
  p.rect(F-5,17,11,9,0xe9dcb0,6);p.rect(F-5,17,11,1,0xc9a53a);p.rect(F-4,20,9,1,0x6a5a3a);p.rect(F-3,22,7,1,0x9a3a2a);p.rect(F-2,24,5,1,0x6a5a3a);
  const L=.36,q=Qd(v3(dir)),base=v3(top).clone().addScaledVector(v3(dir).normalize(),-L*.78);
  B.lathe([[0,0],[.043,.004],[.045,.19],[.019,.27],[.02,.34],[0,.345]],n,g,M4(base,q),{part:o.part});
  return base.clone().addScaledVector(v3(dir).normalize(),.345)}
function beerBottle(B,g,base,dir,o={}){const p=B.p.sub(g),n=5,F=fx(g,n);p.fill(0x6a3812,10);
  for(let x=0;x<32;x++){const d=Math.min(Math.abs(x-F),32-Math.abs(x-F));if(d<3)p.rect(x,8,1,24,0x9a5a22,6)}
  p.rect(0,0,32,4,0xd8d2c0);p.rect(F-5,17,11,10,0xe8d6a0,6);p.rect(F-3,19,7,2,0xa83a24);p.rect(F-4,23,9,1,0x5a4a2a);
  B.lathe([[0,0],[.037,.004],[.038,.16],[.015,.23],[.016,.29],[0,.292]],n,g,M4(v3(base),Qd(v3(dir))),{part:o.part})}
function corkGun(B,at,q,o={}){ // little flintlock pistol; at = grip centre, q orientation (barrel along local -y when holstered)
  const m=new T.Matrix4().compose(v3(at),q,V(1,1,1)),wood=B.col(0x7a4422),brass=B.col(0xc9a23a),steel=B.col(0xa9acb0);
  const W=(x,y,z)=>V(x,y,z).applyMatrix4(m);
  B.box([.035,.13,.045],wood,m.clone().multiply(M4(V(0,.02,0),Qe(.25,0,0))));
  B.box([.05,.07,.06],brass,m.clone().multiply(M4(V(0,-.07,.015))));
  B.seg(W(0,-.1,.025),W(0,-.3,.025),.017,.017,4,steel,{ext:0});
  B.box([.03,.035,.02],steel,m.clone().multiply(M4(V(0,-.04,.05))));
  if(o.cork!==false){const tip=W(0,-.31,.025),c=tip.clone().add(V(0,-.16,.01));
    B.ribbon([tip,tip.clone().add(V(0,-.08,.02)),c],.006,B.col(0xd8c8a0),{segs:2});
    B.seg(c,c.clone().add(V(0,-.045,0)),.017,.021,4,{def:B.col(0xc9945a)},{ext:0,caps:1})}}
function rose(B,at){B.add(new T.OctahedronGeometry(.028,0),M4(v3(at),Qe(.4,.3,0),V(1,.8,.8)),B.col(0xb8203a));B.add(new T.ConeGeometry(.018,.04,3,1,true),M4(v3(at).add(V(.014,-.03,0)),Qe(0,0,.6)),B.col(0x2f6b2a))}
function bowTie(B,at,c){for(const s of[-1,1])B.cone(v3(at),V(s,0,0),.024,.05,3,B.col(c),{hint:V(0,0,1)});}

// ---------- the seven ----------
const P1={},CH={};

CH.groom=function(pose){const B=new Build(11),sk=0xe2a07c,tux=0x1c1c20;
  const face={skin:sk,hair:0x4f2f1b,iris:0x4a3a2a,brows:'flat',mouth:'flat',part:-4};
  const act=pose==='act';
  const P=human(B,{skin:sk,face,hem:1,shoe:0x151515,
    pose:act?{arms:{R:{e:[.13,.05,.17],w:[.04,.25,.02],hand:{fist:1}},L:{e:[.05,-.24,.17],w:[-.02,.02,.26],hand:{fist:1}}},legs:{L:{k:[.04,-.42,.06],a:[.08,-.83,.02],yaw:.25},R:{k:[.03,-.42,-.03],a:[.05,-.83,-.1],yaw:.1}}}:null});
  suitTex(B,{jacket:tux,tie:null,pocketSq:1,buttons:[23],belt:0x101010,pants:tux,shirtBtn:1,vb:20});
  limb(B,RG.ARMU,tux);limb(B,RG.ARMF,tux,{cuff:[0xf2f0ea,3]});limb(B,RG.LEGU,tux,{crease:1});limb(B,RG.LEGF,tux,{crease:1});
  {const p=B.p.sub(RG.HEM);p.fill(tux,6);p.rect(fx(RG.HEM,6),0,1,16,sh(tux,.5));p.rect(0,0,32,2,0x101010);p.rect(fx(RG.HEM,6)-1,0,3,2,0xc8c8cc)}
  paintShoe(B,0x151515,{sole:0x0a0a0a});
  bowTie(B,[0,1.448,.094],0x0e0e10);rose(B,[.105,1.33,.118]);
  {const p=B.p.sub(RG.P3);p.fill(0xf2efe6,3);p.rect(0,0,32,1,0x888888);p.text('GROOM',3,2,0x222222);p.rect(0,8,32,16,0x777777)}
  B.quad(V(.1,1.283,.124),.055,.018,[64,72,23,8],Qe(-.08,.38,-.12));
  // veil: two see-through tiers falling behind the head
  {const p=B.p.sub(RG.P4);p.fill(0xf6f4ee,4);for(let y=0;y<32;y+=4)for(let x=(y/4%2)*3;x<64;x+=6)p.set(x,y,0xdcdad4);for(let x=0;x<64;x++)p.rect(x,30-(x%6<3?1:0),1,2,0xffffff);p.rect(0,0,64,2,0xffffff)}
  const hc=P.hc.clone().add(V(0,.02,-.03));
  B.lathe([[.065,.15],[.125,.03],[.16,-.12],[.215,-.36]],5,[0,96,64,15],M4(hc),{arc:[1.45,3.38],part:'veil'});
  B.lathe([[.07,.14],[.14,0],[.19,-.17]],5,[0,112,64,16],M4(hc.clone().add(V(0,0,-.008))),{arc:[1.6,3.08],part:'veil'});
  B.parts.veil.o.alpha=1;
  if(!act){
    champagne(B,RG.P1,P.pR.clone().add(V(0,.01,0)),V(-.35,.55,-.45));
    corkGun(B,V(.215,.88,.02),Qe(0,.2,.12));
  }else{
    champagne(B,RG.P1,P.pR.clone().add(V(0,.02,0)),V(.05,1,.3));
    corkGun(B,P.pL.clone().add(V(0,.0,.0)),new T.Quaternion().setFromUnitVectors(V(0,-1,0),V(.02,.05,1).normalize()),{cork:false});
  }
  return B.done()};

CH.manager=function(pose){const B=new Build(12),sk=0xd99a7e,suit=0x2b3242,act=pose==='act';
  const face={skin:sk,hair:0x8e8e8a,iris:0x3a3a3a,brows:'angry',mouth:'frown',wrinkles:1,part:-5,hairline:7.5,browC:0x6a6a68};
  const P=human(B,{skin:sk,face,hem:1,torsoW:1.08,torsoZ:.66,torsoSegs:8,shoe:0x141414,thighR:.093,
    pose:act?{arms:{R:{e:[.1,-.2,.15],w:[-.06,.06,.2],hand:{fist:1}},L:{e:[.16,.12,.12],w:[.02,.24,.06],hd:[.05,1,.25],hand:{fingers:1,hint:[1,0,0],thumb:-1}}},legs:{L:{k:[.1,-.38,.05],a:[.17,-.81,.04],yaw:.3},R:{k:[.06,-.4,.0],a:[.13,-.82,-.06],yaw:.15}}}
      :{arms:{R:{e:[.14,-.24,.1],w:[.02,-.18,.17],hand:{fist:1}}}}});
  suitTex(B,{jacket:suit,tie:'long',tieC:0x121214,badge:1,buttons:[24],segs:8,pants:suit,vb:21,vw:6});
  {const p=B.p.sub(RG.TORSO),F=fx(RG.TORSO,8);p.line(F+21,0,F+22,6,1,0x2a2a2a)}
  limb(B,RG.ARMU,suit);limb(B,RG.ARMF,suit,{cuff:[0xeeeeea,2]});limb(B,RG.LEGU,suit,{crease:1});limb(B,RG.LEGF,suit,{crease:1});
  {const p=B.p.sub(RG.HEM);p.fill(suit,6);p.rect(fx(RG.HEM,8),0,1,16,sh(suit,.5))}
  paintShoe(B,0x161616,{sole:0x0a0a0a});
  // tie flap and earpiece
  B.ribbon([[0,1.43,.1],[0,1.3,.124],[0,1.13,.118]],.04,B.col(0x111113),{segs:2,taper:.2});
  const ear=P.hc.clone().add(V(.1,-.005,-.005));B.cone(ear,V(1,-.2,0),.012,.02,3,B.col(0xd8d8d0),{open:1});
  B.tube([ear.clone().add(V(-.005,-.02,-.01)),ear.clone().add(V(-.02,-.09,-.04)),V(.07,1.42,-.09),V(.1,1.33,-.12)],4,.004,3,B.col(0xd8d8d0));
  // bar tab clipboard
  {const p=B.p.sub(RG.P12);p.fill(0xf4f2ea,5);p.text('VENUE',4,6,0x222222);p.text('BAR',2,13,0x222222);p.text('TAB',16,13,0x222222);
    for(let y=21;y<44;y+=3){p.rect(2,y,14,1,0x8a8a8a);p.rect(20,y,9,1,0x6a6a6a)}p.rect(2,45,27,1,0x333333);p.text('19150',8,47,0x222222);
    p.rect(2,53,28,8,0xc8241e);p.rect(3,54,26,6,0xf4f2ea);p.text('OVERDUE',2,55,0xc8241e);p.rect(0,0,32,3,0x9a9a9e)}
  const steel=B.col(0x8d9096),hR=P.pR,dR=act?V(.25,.1,1).normalize():V(-.15,0,1).normalize();
  const bc=act?hR.clone().add(V(.06,.12,.06)):hR.clone().add(V(-.05,.12,.04));
  const bq=Qd(V(0,1,0),act?V(-.35,0,1):V(-.15,0,1));
  const bm=new T.Matrix4().compose(bc,bq,V(1,1,1));
  B.box([.5,.74,.025],{pz:RG.P12,def:steel},bm.clone().multiply(M4(V(0,0,.012))));
  B.box([.54,.78,.02],steel,bm);
  B.box([.16,.05,.04],B.col(0xb8bbc0),bm.clone().multiply(M4(V(0,.39,.03))));
  B.seg(V(-.05,.41,.03).applyMatrix4(bm),V(.05,.41,.03).applyMatrix4(bm),.025,.025,6,B.col(0xb8bbc0),{ext:0,hint:V(0,0,1).applyQuaternion(bq)});
  for(const y of[-.12,.12])B.seg(V(-.06,y,-.05).applyMatrix4(bm),V(.06,y,-.05).applyMatrix4(bm),.014,.014,4,B.col(0x6a4426),{ext:0});
  return B.done()};

CH.crasher=function(pose){const B=new Build(13),sk=0xe3a483,suit=0x33363b,act=pose==='act';
  const face={skin:sk,hair:0x5a3a22,iris:0x4a3020,brows:'raised',mouth:'grin',stubble:1,part:6};
  const sock={def:RG.P3,py:B.col(0xe4e2dc),ny:B.col(0xb8b6b0)};
  const P=human(B,{skin:sk,face,hem:1,torsoSegs:8,shoe:0x5a3420,shoeTop:0x6a3e26,hairPts:[[0,.175],[.08,.158],[.11,.095],[.11,.028]],hairTilt:-.25,foot:{R:sock},
    pose:act?{arms:{R:{e:[.12,.24,.04],w:[-.02,.22,-.04],hand:{fist:1}},L:{e:[.06,-.25,.13],w:[-.17,.06,.13],hand:{fist:1}}},legs:{L:{k:[.13,-.36,.1],a:[.21,-.8,.06],yaw:.4},R:{k:[.08,-.37,-.05],a:[.17,-.82,-.12],yaw:.3}}}:null});
  suitTex(B,{jacket:suit,tie:'long',tieC:0x2c2422,tieSkew:1,open:1,belt:0x2a1a12,segs:8,pants:suit,vb:20,vw:7.5,stains:9});
  limb(B,RG.ARMU,suit,{stains:3});limb(B,RG.ARMF,suit,{cuff:[0xece8e0,2],stains:2});limb(B,RG.LEGU,suit,{crease:1,stains:3});
  limb(B,RG.LEGF,suit,{crease:1,cuff:[sh(suit,1.25),5],stains:2});
  {const p=B.p.sub(RG.LEGF);p.rect(0,19,32,1,sh(suit,.7))}
  {const p=B.p.sub(RG.HEM);p.fill(suit,6);p.rect(fx(RG.HEM,8),0,1,16,sh(suit,.5));p.speck(10,0x4a3a2a,2)}
  paintShoe(B,0x5a3420,{sole:0x2a1a10});
  {const p=B.p.sub(RG.P3);p.fill(0xe8e6e0,5);p.rect(0,3,32,1,0x8a8a8a);p.rect(0,5,32,1,0xb84040);p.rect(0,20,32,4,0xb8b6b0);p.speck(14,0xb0a898,2)}
  B.ribbon([[0,1.43,.098],[.01,1.3,.13],[.025,1.12,.128]],.038,B.col(0x2a2220),{segs:2,taper:.25});
  // striped tie flail
  {const p=B.p.sub(RG.P4);p.fill(0xd2492a,6);for(let y=-64;y<32;y+=6)p.line(0,y,64,y+40,1.5,0xf0b43a);p.rect(0,0,64,2,0x8a2a1a)}
  if(act){const h=P.pR.clone().add(V(0,.05,0));
    B.part('flail',{pivot:h});
    const pts=[h,h.clone().add(V(-.12,.12,0)),h.clone().add(V(-.28,.1,.05)),h.clone().add(V(-.42,.2,0)),h.clone().add(V(-.56,.12,-.05)),h.clone().add(V(-.68,.24,0))];
    B.ribbon(pts,.055,RG.P4,{segs:12,hint:[0,.3,1],taper:.4,part:'flail'});
    beerBottle(B,RG.P1,P.pL.clone().add(V(-.02,-.1,0)),V(-.45,1,.35));
  }else{
    beerBottle(B,RG.P1,P.pL.clone().add(V(0,-.12,.0)),V(.2,1,.15));
    const h=P.pR.clone().add(V(0,-.02,0));
    B.ribbon([h,h.clone().add(V(-.02,-.12,.03)),h.clone().add(V(.02,-.26,.01)),h.clone().add(V(-.01,-.4,.03))],.05,RG.P4,{segs:8,hint:[1,0,0],taper:.4});
  }
  const G=B.done();
  if(act){const f=B.parts.flail.mesh;G.userData.tick=t=>{f.rotation.set(Math.sin(t*5)*.25,t*7,Math.cos(t*5)*.2)}}
  return G};

CH.photo=function(pose){const B=new Build(14),sk=0xe0a07e,act=pose==='act',vest=0x7f7552,pants=0x968764,shirt=0xeeece8;
  const face={skin:sk,hair:0x5c3a20,iris:0x4a3020,brows:'flat',mouth:act?'smile':'smile',part:-4,shut:act?-1:0};
  const P=human(B,{skin:sk,face,torsoSegs:8,shoe:0x6e6a5e,shoeTop:0x8a8476,
    pose:act?{arms:{R:{e:[.12,-.17,.2],w:[-.2,.2,.08],hd:[-.2,.6,.4],hand:{fist:1}},L:{e:[.14,-.16,.2],w:[-.17,.22,.06],hd:[-.3,.6,.3],hand:{fist:1}}},legs:{L:{k:[.06,-.4,.06],a:[.11,-.82,0],yaw:.3},R:{k:[.04,-.42,-.02],a:[.07,-.83,-.1],yaw:.15}}}:null});
  // vest over shirt
  {const g=RG.TORSO,p=B.p.sub(g),F=fx(g,8);p.fill(vest,9);
    for(let y=0;y<24;y++){const w=Math.max(1.5,4.5-y*.12);p.rect(F-w,y,w*2+1,1,shirt,4)}
    p.rect(F-8,0,17,2,shirt,3);
    for(const s of[-1,1])for(const[y,h]of[[6,5],[13,6]]){p.rect(F+s*6-2.5,y,5,h,sh(vest,.9));p.rect(F+s*6-2.5,y,5,1,sh(vest,.7))}
    for(let y=0;y<40;y++){p.mul(F+16,y,.9);p.mul(F-16,y,.9)}
    for(let x=0;x<64;x+=3)p.rect(x,23,2,1,sh(vest,.75));
    p.rect(0,24,64,2,0x2e2620);p.rect(F-1,24,3,2,0x9a9a9a);p.rect(0,26,64,14,pants,6);p.rect(F,27,1,8,sh(pants,.7));
    p.line(F-12,0,F+9,23,1.5,0x2a2420);p.line(F+12,0,F-9,23,1.5,0x2a2420);p.line(F+20,0,F+44,22,1.5,0x2a2420);p.line(F+44,0,F+20,22,1.5,0x2a2420)}
  limb(B,RG.ARMU,shirt,{j:5});limb(B,RG.ARMF,shirt,{j:5,cuff:[sh(shirt,.9),2]});
  {const p=limb(B,RG.LEGU,pants,{crease:1});for(const x of[0,16]){p.rect(x+2,7,8,9,sh(pants,.9));p.rect(x+2,7,8,2,sh(pants,.75))}}
  limb(B,RG.LEGF,pants,{crease:1});
  paintShoe(B,0x7a7466,{sole:0x3a3630,laces:0xc8c0a8});
  // cargo pockets
  for(const s of[1,-1])B.box([.03,.12,.1],{def:B.col(sh(pants,.88)),px:RG.LEGU,nx:RG.LEGU},M4(P['h'+(s>0?'L':'R')].clone().lerp(P['k'+(s>0?'L':'R')],.55).add(V(s*.085,0,0))));
  // camera
  {const p=B.p.sub(RG.P1);p.fill(0x2a2a2c,8);p.rect(2,2,28,10,0x8e9096,6);p.rect(4,4,6,4,0x4a4a50);p.rect(20,4,8,2,0xc8c8c8);p.ell(16,22,7,7,0x111114);p.ell(16,22,4,4,0x3a5a7a);p.set(14,20,0xe0f0ff)}
  const cam=(at,q)=>{const m=new T.Matrix4().compose(at,q,V(1,1,1)),W=(x,y,z)=>V(x,y,z).applyMatrix4(m);
    B.box([.16,.1,.07],{def:B.col(0x26262a),py:B.col(0x9a9ca2),pz:[96,32,32,14]},m);
    B.seg(W(-.015,0,.045),W(-.015,0,.13),.045,.04,6,{def:B.col(0x1c1c1e)},{ext:0,caps:1,hint:V(0,1,0).applyQuaternion(q)});
    B.add(new T.CircleGeometry(.036,6),M4(W(-.015,0,.137),q),[100,44,24,20]);
    B.box([.03,.04,.03],B.col(0x222224),m.clone().multiply(M4(V(.03,.07,0))));
    B.box([.075,.055,.06],{def:B.col(0x2a2a2c),pz:B.col(0xfaf6e0)},m.clone().multiply(M4(V(.03,.115,.005))));
    return W(.03,.115,.04)};
  let flashAt;
  if(act){const c=P.pR.clone().lerp(P.pL,.5).add(V(0,.02,.03));flashAt=cam(c,Qe(-.08,0,0))}
  else flashAt=cam(V(-.09,1.13,.16),Qe(0,-.15,0));
  // camera strap
  B.ribbon(act?[V(-.08,1.2,.1),V(-.12,1.08,.14),V(-.06,.98,.15)]:[V(.09,1.38,.12),V(-.02,1.24,.15),V(-.09,1.18,.16)],.022,B.col(0x1c1c1e),{segs:3,hint:[0,0,1]});
  // bag on the left hip
  {const p=B.p.sub(RG.P2);p.fill(0x2c2c2e,8);p.rect(0,0,32,12,0x222224);p.rect(0,12,32,1,0x111111);p.rect(13,10,6,4,0x8a8a8a);p.rect(4,18,24,2,0x8a1e1e)}
  B.box([.08,.17,.2],{def:RG.P2,py:B.col(0x222224)},M4(V(.23,.86,.02),Qe(0,.1,.08)));
  B.box([.09,.04,.21],B.col(0x1e1e20),M4(V(.235,.95,.02),Qe(0,.1,.08)));
  const G=B.done();
  // flash glow
  const gl=new T.Mesh(new T.PlaneGeometry(.3,.3),new T.MeshBasicMaterial({map:glowTex(),transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:0xfff2c0}));
  gl.position.copy(flashAt).add(V(0,0,.03));gl.renderOrder=3;gl.userData.fx=1;G.add(gl);
  G.userData.tick=(t,cam)=>{const k=act?(t%2.2<.18?1:.25):((t%3)<.15?.8:0);gl.visible=k>0;gl.scale.setScalar(.35+k*.75);gl.material.opacity=k;if(cam)gl.quaternion.copy(cam.quaternion)};
  return G};

CH.caterer=function(pose){const B=new Build(15),sk=0xd99872,act=pose==='act',wh=0xf0eee8;
  const face={skin:sk,hair:0x2a1e18,iris:0x3a2a1e,brows:'flat',mouth:'grin',hairline:12,sideburn:17};
  const P=human(B,{skin:sk,face,hairCap:false,torsoSegs:6,shoe:0x1e1e1e,
    pose:act?{arms:{R:{e:[.13,.15,-.02],w:[-.03,.22,.05],hand:{fist:1}},L:{e:[.1,-.25,.08],w:[.02,-.02,.25],hand:{hint:[1,0,0]}}},legs:{L:{k:[.1,-.38,.04],a:[.17,-.81,.02],yaw:.3},R:{k:[.06,-.4,-.02],a:[.12,-.82,-.1],yaw:.2}}}
      :{arms:{R:{e:[.2,-.18,.04],w:[.15,-.13,.12],hand:{fingers:1,hint:[1,0,0],thumb:-1}}}}});
  {const g=RG.TORSO,p=B.p.sub(g),F=fx(g,6);p.fill(wh,6);for(let y=0;y<40;y++){p.mul(F+16,y,.92);p.mul(F-16,y,.92)}
    p.line(F-6,2,F+3,10,1,sh(wh,.8));p.line(F+3,10,F+3,26,1,sh(wh,.8));
    for(const s of[-4.5,4.5])for(const y of[5,10,15,20])p.rect(F+s,y,2,2,0x9a9a9a);
    p.rect(0,24,64,2,sh(wh,.85));p.rect(0,33,64,7,0x333333)}
  limb(B,RG.ARMU,wh,{j:5});limb(B,RG.ARMF,wh,{j:5,cuff:[sh(wh,.9),3]});
  for(const g of[RG.LEGU,RG.LEGF]){const p=B.p.sub(g);for(let y=0;y<24;y++)for(let x=0;x<32;x++)p.set(x,y,((x>>1)+(y>>1))%2?0x3a3a3c:0xd8d8d6,8)}
  paintShoe(B,0x1e1e1e,{sole:0x0e0e0e});
  // stand collar
  B.seg(V(0,1.49,0),V(0,1.43,0),.066,.072,6,B.col(0xe6e4de),{ext:0});
  // toque
  {const p=B.p.sub(RG.HAIR);p.fill(0xf4f2ee,4);for(let x=0;x<32;x+=4)p.rect(x,0,1,12,0xd8d6d0);p.rect(0,13,32,3,0xe6e4de)}
  const hc=P.hc;
  B.seg(hc.clone().add(V(0,.21,-.012)),hc.clone().add(V(0,.06,-.01)),.1,.104,8,RG.HAIR,{ext:0,hint:V(0,0,1)});
  B.lathe([[.0,.27],[.11,.24],[.125,.17],[.095,.13]],8,[64,0,32,10],M4(hc.clone().add(V(0,.06,-.012))));
  // apron + towel
  {const p=B.p.sub(RG.HEM);p.fill(0xf2f0ea,5);p.speck(4,0xd8c4b0,1);p.rect(0,0,32,2,sh(wh,.85))}
  B.lathe([[.215,.5],[.2,.8],[.175,1.0]],6,RG.HEM,M4(V(0,0,.0),null,V(1.03,1,.85)),{arc:[-1.55,3.1]});
  {const p=B.p.sub(RG.P3);p.fill(0xe8e0cc,6);for(const y of[16,19])p.rect(0,y,32,1,0xb07850)}
  B.box([.012,.26,.11],{def:RG.P3},M4(V(.205,.84,.07),Qe(0,-.5,.05)));
  // tray
  {const p=B.p.sub(RG.P2);p.fill(0xb8bcc2,10);p.ell(16,16,13,13,0xc8ccd2,8);p.speck(8,0xe8eaee,1)}
  const tray=(c,q)=>{B.add(new T.CylinderGeometry(.24,.22,.025,8,1,false,Math.PI/8),M4(c,q),{def:B.col(0x9a9ea4),py:RG.P2})};
  if(act){const c=P.pL.clone().add(V(0,.03,.08));tray(c,Qe(0,.3,0));
    {const p=B.p.sub(RG.P5);p.fill(0xeeeae0,5);p.rect(0,0,64,8,0xc86a26,10);p.speck(8,0x8a3a12,2,0,0,64,8)}
    for(const[dx,dz]of[[-.09,-.06],[.09,-.07],[0,.09]]){const b=c.clone().add(V(dx,.012,dz));
      B.lathe([[.0,0],[.042,.0],[.062,.045],[0,.04]],5,RG.P5,M4(b,Qe(0,.3,0)))}
    // soup grenade
    {const p=B.p.sub(RG.P1);p.fill(0x6a7a3a,10);for(let y=4;y<32;y+=5)p.rect(0,y,32,1,0x3a4a1e);for(let x=0;x<32;x+=6)p.rect(x,0,1,32,0x3a4a1e);p.ell(16,16,5,7,0xd8862a,10)}
    const gp=P.pR.clone().add(V(0,.07,.02));B.ball(gp,.06,5,4,RG.P1,{s:V(1,1.25,1)});
    B.box([.035,.05,.035],B.col(0x7a7a70),M4(gp.clone().add(V(0,.08,0))));B.box([.012,.09,.03],B.col(0x8a8a80),M4(gp.clone().add(V(.035,.04,0)),Qe(0,0,-.2)));
  }else tray(P.pR.clone().add(V(-.06,.0,.07)),Qe(0,.2,.12));
  const G=B.done();
  if(act){const st=steamFx(P.pL.clone().add(V(0,.08,.08)));G.add(st);G.userData.tick=t=>st.userData.tick(t)}
  return G};

CH.bestman=function(pose){const B=new Build(16),sk=0xe2a07c,tux=0x1b1b1f,act=pose==='act';
  const face={skin:sk,hair:0x5a3820,iris:0x4a3420,brows:'raised',mouth:act?'grin':'smile',part:-3};
  const P=human(B,{skin:sk,face,hem:1,torsoSegs:8,shoe:0x151515,
    pose:act?{arms:{R:{e:[.08,-.25,.15],w:[-.13,.02,.16],hand:{fist:1}},L:{e:[.06,-.22,.17],w:[-.19,.12,.08],hand:{fist:1}}},legs:{L:{k:[.08,-.4,.06],a:[.15,-.82,.03],yaw:.3},R:{k:[.06,-.41,-.03],a:[.12,-.83,-.1],yaw:.2}}}:null});
  suitTex(B,{jacket:tux,tie:'undone',tieC:0x0c0c0e,collarOpen:1,skin:sk,pocketSq:1,buttons:[23],pants:tux,segs:8,vb:20,belt:1});
  limb(B,RG.ARMU,tux);limb(B,RG.ARMF,tux,{cuff:[0xf2f0ea,3]});limb(B,RG.LEGU,tux,{crease:1});limb(B,RG.LEGF,tux,{crease:1});
  {const p=B.p.sub(RG.HEM);p.fill(tux,6);p.rect(fx(RG.HEM,8),0,1,16,sh(tux,.5))}
  paintShoe(B,0x151515,{sole:0x0a0a0a});
  for(const s of[-1,1])B.ribbon([[s*.03,1.455,.085],[s*.045,1.38,.11],[s*.05,1.31,.12]],.022,B.col(0x0c0c0e),{segs:2});
  rose(B,[.1,1.34,.122]);
  corkGun(B,V(.215,.88,.02),Qe(0,.2,.12));
  let top;
  if(act){const c=P.pR.clone().lerp(P.pL,.5);top=champagne(B,RG.P1,c.clone().add(V(-.03,.12,.02)),V(-.35,1,.25))}
  else top=champagne(B,RG.P1,P.pR.clone().add(V(0,.01,0)),V(-.35,.55,-.45));
  const G=B.done();
  if(act){const f=foamFx(top,V(-.35,1,.25).normalize());G.add(f);G.userData.tick=t=>f.userData.tick(t)}
  return G};

CH.dj=function(pose){const B=new Build(17),sk=0xe0a07c,tee=0x7a4fae,act=pose==='act',denim=0x4d6583;
  const face={skin:sk,hair:0x5c3a1e,iris:0x4a3020,brows:'flat',mouth:'grin',part:-3};
  const P=human(B,{skin:sk,face,torsoSegs:6,shoe:0x3a3a3e,shoeTop:0x4a4a50,thighR:.098,kneeR:.064,
    pose:act?{arms:{R:{e:[.14,-.02,.2],w:[.1,.02,.25],hand:{fingers:1,curl:-.02,hint:[1,0,0]}},L:{e:[.06,-.27,.04],w:[.04,-.25,.06],hand:{fist:1}}},legs:{L:{k:[.06,-.4,.05],a:[.11,-.82,0],yaw:.3},R:{k:[.05,-.41,-.02],a:[.09,-.83,-.1],yaw:.2}}}:null});
  {const g=RG.TORSO,p=B.p.sub(g),F=fx(g,6);p.fill(tee,8);for(let y=0;y<40;y++){p.mul(F+16,y,.88);p.mul(F-16,y,.88)}
    p.rect(F-5,0,11,2,sh(tee,.75));p.rect(F-3,0,7,1,sk);
    const y0=0xd8b048;p.line(F-6,8,F-3,5,1,y0);p.line(F-3,5,F-2,11,1,y0);p.line(F-1,7,F+2,6,1,y0);p.line(F+2,6,F,11,1,y0);p.line(F+3,8,F+6,6,1,y0);p.line(F+5,6,F+5,12,1,y0);
    for(const s of[-1,1]){p.rect(F+s*7-1,0,2,19,0x3a2a1e);p.rect(F+s*7+32-1,0,2,22,0x3a2a1e)}
    p.rect(0,22,64,1,sh(tee,.7));p.rect(0,23,64,17,denim,8);p.rect(0,23,64,2,sh(denim,.8));p.rect(F,25,1,8,sh(denim,.7))}
  limb(B,RG.ARMU,sk,{top:[tee,12],j:5});
  {const p=B.p.sub(RG.ARMU);p.rect(0,11,16,1,sh(tee,.75))}
  limb(B,RG.ARMF,sk,{j:5});
  {const p=limb(B,RG.LEGU,denim,{j:10});p.rect(0,20,32,4,sh(denim,1.12));p.speck(20,sh(denim,1.2),1)}
  limb(B,RG.LEGF,sk,{cuff:[0xeceae4,7],j:5});
  paintShoe(B,0x3a3a3e,{sole:0xd8d8d0,stripes:0xe8e8e0});
  // sleeves
  for(const k of['L','R'])B.seg(P['s'+k].clone().lerp(P['e'+k],-.05),P['s'+k].clone().lerp(P['e'+k],.5),.074,.07,4,B.col(tee),{ext:0});
  // headphones round the neck
  const nk=V(0,1.43,0);B.tube([nk.clone().add(V(-.1,.03,-.02)),nk.clone().add(V(-.04,.0,-.11)),nk.clone().add(V(.04,0,-.11)),nk.clone().add(V(.1,.03,-.02))],4,.014,3,B.col(0x3a3a3c));
  for(const s of[-1,1])B.seg(nk.clone().add(V(s*.1,.03,.01)),nk.clone().add(V(s*.105,.03,.07)),.045,.045,5,{def:B.col(0x58585c)},{ext:0,caps:1,hint:V(0,1,0)});
  // chest radio
  {const p=B.p.sub(RG.P1);p.fill(0x6a6c70,8);p.rect(2,2,28,6,0x2a2a2a);p.rect(4,3,20,4,0xd8c070);for(let x=5;x<23;x+=2)p.rect(x,4,1,2,0x3a3a2a);p.ell(10,20,7,7,0x2a2a2c);p.ell(10,20,3,3,0x4a4a4e);
    for(const[x,y]of[[22,14],[27,14],[22,20]])p.ell(x,y,1.8,1.8,0x1e1e1e);p.rect(21,25,3,3,0xc83a2a);p.rect(26,25,3,3,0x3aa84a)}
  B.box([.2,.15,.08],{def:B.col(0x5a5c60),pz:RG.P1},M4(V(0,1.17,.17)));
  // speaker on the right hip
  {const p=B.p.sub(RG.P2);p.fill(0x3a3a3c,8);p.rect(0,0,32,32,0x2a2a2c);p.ell(16,17,12,12,0x1a1a1c);p.ell(16,17,8,8,0x4a4a4e);p.ell(16,17,3,3,0x2a2a2a);for(const[x,y]of[[2,2],[29,2],[2,29],[29,29]])p.rect(x-1,y-1,3,3,0x8a8a8e)}
  const spk=V(-.245,.86,.03);B.box([.13,.26,.24],{nx:RG.P2,def:B.col(0x333336),py:B.col(0x2a2a2c)},M4(spk,Qe(0,-.15,0)));
  // cables
  const cb=B.col(0x1e1e20);
  B.tube([V(.07,1.12,.2),V(.1,1.0,.19),V(.13,.85,.15),V(.16,.73,.16)],5,.009,3,cb);
  B.cone(V(.16,.73,.16),V(0,-1,0),.008,.04,3,B.col(0xc8b060),{open:1});
  const hL=P.pL;
  const coil=[];for(let i=0;i<=10;i++){const a=i/10*Math.PI*2*1.2;coil.push(hL.clone().add(V(.02+Math.sin(a)*.05,-.04-(1-Math.cos(a))*.11-i*.008,.03+Math.cos(a)*.03)))}
  B.tube(coil,7,.009,3,cb);
  B.cone(coil[10],V(0,-1,0),.008,.04,3,B.col(0xc8b060),{open:1});
  const G=B.done();
  const w=wavesFx(spk.clone().add(V(-.08,0,0)));G.add(w);G.userData.tick=t=>w.userData.tick(t,act);
  return G};

// ---------- effects (not counted as model triangles) ----------
let GLOW=null;
function glowTex(){if(GLOW)return GLOW;const n=32,d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=x-15.5,dy=y-15.5,r=Math.hypot(dx,dy)/15.5,s=Math.max(0,1-r),st=Math.max(0,1-Math.min(Math.abs(dx),Math.abs(dy))/1.5)*Math.max(0,1-r*1.1);const a=Math.min(1,s*s*1.2+st);d.set([255,255,255,Math.round(a*255)],(y*n+x)*4)}
  GLOW=new T.DataTexture(d,n,n,T.RGBAFormat);GLOW.magFilter=T.NearestFilter;GLOW.needsUpdate=true;return GLOW}
function steamFx(at){const g=new T.Group(),m=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.45,depthWrite:false});
  for(let i=0;i<9;i++){const b=new T.Mesh(new T.BoxGeometry(.03,.03,.03),m);b.userData.k=i;g.add(b)}
  g.userData.fx=1;g.userData.tick=t=>g.children.forEach((b,i)=>{const u=(t*.5+i/9)%1,c=i%3;b.position.set(at.x+[-.09,.09,0][c]+Math.sin(t*2+i)*.02,at.y+u*.35,at.z+[-.06,-.07,.09][c]);b.scale.setScalar(1+u*1.5);b.rotation.y=t+i});return g}
function foamFx(at,dir){const g=new T.Group(),m=new T.MeshBasicMaterial({color:0xf6f0d6}),r=rng(7),parts=[];
  for(let i=0;i<14;i++){const b=new T.Mesh(new T.BoxGeometry(.022,.022,.022),m);parts.push({b,o:i/14,s:V(r()-.5,r()-.5,r()-.5).multiplyScalar(.5)});g.add(b)}
  g.userData.fx=1;g.userData.tick=t=>parts.forEach(p=>{const u=(t*.9+p.o)%1,d=dir.clone().add(p.s).normalize();p.b.position.copy(at).addScaledVector(d,u*.45).add(V(0,-u*u*.25,0));p.b.scale.setScalar(1.4-u)});return g}
function wavesFx(at){const g=new T.Group(),rs=[];
  for(let i=0;i<3;i++){const m=new T.MeshBasicMaterial({color:0xc9a8ff,transparent:true,depthWrite:false,side:T.DoubleSide});const r=new T.Mesh(new T.RingGeometry(.9,1,10,1),m);r.rotation.y=-Math.PI/2;r.position.copy(at);rs.push(r);g.add(r)}
  g.userData.fx=1;g.userData.tick=(t,on)=>rs.forEach((r,i)=>{const u=(t*.7+i/3)%1;r.visible=on!==false;r.scale.setScalar(.08+u*.5);r.material.opacity=(1-u)*.8;r.position.x=at.x-u*.15});return g}


// ---------- the rig (for the game) ----------
// rig(G) cuts a built figure into rigid pieces hung on 11 bones, each piece
// pivoting at its joint, so the game can pose it: root, torso (at the hips),
// head (at the neck), upper and lower arms, thighs and shins. The body's own
// limbs were tagged with their bone as they were built; anything else (props,
// hats, sleeves) goes to the nearest limb.
const BONES=['root','torso','head','armUL','armFL','armUR','armFR','thighL','shinL','thighR','shinR'];
const BONE_PARENT=[-1,0,1,1,3,1,5,0,7,0,9];
function segDist(p,a,b){const ab=b.clone().sub(a),t=Math.max(0,Math.min(1,p.clone().sub(a).dot(ab)/Math.max(ab.lengthSq(),1e-9)));return p.distanceTo(a.clone().addScaledVector(ab,t))}
function rig(G){
  const P=G.userData.P;if(!P)return G;
  const pivots=[V(0,0,0),V(0,.93,0),V(0,1.45,0),P.sL,P.eL,P.sR,P.eR,P.hL,P.kL,P.hR,P.kR];
  const caps=[null,[V(0,.8,0),V(0,1.45,0),.2],[V(0,1.5,0),V(0,1.85,0),.12],[P.sL,P.eL,.06],[P.eL,P.pL,.06],[P.sR,P.eR,.06],[P.eR,P.pR,.06],[P.hL,P.kL,.09],[P.kL,P.aL,.07],[P.hR,P.kR,.09],[P.kR,P.aR,.07]];
  const nearest=p=>{let best=1,bd=1e9;for(let i=1;i<caps.length;i++){const[a,b,r]=caps[i],d=segDist(p,a,b)-r;if(d<bd){bd=d;best=i}}return best};
  const bones=BONES.map((n,i)=>{const b=new T.Group();b.name=n;return b});
  bones.forEach((b,i)=>{const j=BONE_PARENT[i];b.position.copy(pivots[i]);if(j>=0){b.position.sub(pivots[j]);bones[j].add(b)}});
  // a hanger under a bone that undoes its pivot: things keep their model-space placement
  const hang=i=>{const h=new T.Group();h.position.copy(pivots[i]).multiplyScalar(-1);bones[i].add(h);return h};
  G.userData.tick?.(0);G.updateMatrixWorld(true);
  const kids=[...G.children],c=V(0,0,0),q=[V(0,0,0),V(0,0,0),V(0,0,0)];
  for(const o of kids){
    G.remove(o);
    const plain=o.isMesh&&!o.userData.fx&&o.position.lengthSq()<1e-12&&o.geometry.attributes.bone;
    if(!plain){ // a moving piece or an effect: whole, on the nearest bone
      const box=new T.Box3().setFromObject(o);if(box.isEmpty())box.setFromCenterAndSize(o.position,V(0,0,0));
      hang(nearest(box.getCenter(c))).add(o);continue}
    const ge=o.geometry,pos=ge.attributes.position,bn=ge.attributes.bone,names=['position','normal','uv'],lists=new Map();
    for(let v=0;v<pos.count;v+=3){let b=bn.getX(v);
      if(b<0){q.forEach((x,k)=>x.fromBufferAttribute(pos,v+k));b=nearest(c.copy(q[0]).add(q[1]).add(q[2]).multiplyScalar(1/3))}
      if(!lists.has(b))lists.set(b,[]);lists.get(b).push(v)}
    for(const[b,starts]of lists){const g=new T.BufferGeometry();
      for(const n of names){const a=ge.attributes[n];if(!a)continue;const arr=new Float32Array(starts.length*3*a.itemSize);let w=0;
        for(const v of starts)for(let k=0;k<3;k++)for(let e=0;e<a.itemSize;e++)arr[w++]=a.getComponent(v+k,e);
        g.setAttribute(n,new T.BufferAttribute(arr,a.itemSize))}
      g.computeBoundingSphere();const me=new T.Mesh(g,o.material);me.renderOrder=o.renderOrder;hang(b).add(me)}
    ge.dispose()}
  G.add(bones[0]);
  G.userData.bones=Object.fromEntries(BONES.map((n,i)=>[n,bones[i]]));
  return G}

function build(id,pose,o={}){const g=CH[id](pose||'act');g.name=id;return o.rig?rig(g):g}
root.PC={build,SNAP,ids:Object.keys(CH)};
export const PC=root.PC;
