import * as THREE from 'three';
import { pixelTexture } from '../../../js/ps1.js';
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
let seed=7;export const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
export const reseed=(n)=>{seed=n};
let P;const M={};
export function init(ps1){
  P=ps1;
  const lam=(o)=>P.patch(new THREE.MeshLambertMaterial({flatShading:true,side:THREE.DoubleSide,...o}));
  const noise=(c,s,cols)=>{for(let y=0;y<s;y++)for(let x=0;x<s;x++){c.fillStyle=cols[Math.floor(rnd()*cols.length)];c.fillRect(x,y,1,1)}};
  // the dark: near black, a few blue-violet sinews
  const dark=pixelTexture(64,(c,s)=>{noise(c,s,['#0b0a12','#0d0c16','#0b0a12','#100e1a']);
    for(let i=0;i<26;i++){let x=rnd()*s;c.fillStyle=rnd()<.5?'#1b1830':'#07060b';for(let y=0;y<s;y++){x+=(rnd()-.5)*1.3;c.fillRect(x|0,y,1,1)}}},true);
  // icing: thick strokes, dragged on by hand
  const icing=pixelTexture(64,(c,s)=>{noise(c,s,['#f1ece2','#eee8dc','#f6f2ea']);
    for(let i=0;i<34;i++){let x=rnd()*s;const w=1+rnd()*2|0,a=rnd()*s,l=10+rnd()*40;c.fillStyle=['#fffdf8','#d9d0c2','#c7bccb','#fffdf8'][rnd()*4|0];for(let y=a;y<a+l;y++){x+=(rnd()-.5)*.8;c.fillRect(x|0,y%s,w,1)}}},true);
  const crack=pixelTexture(64,(c,s)=>{noise(c,s,['#e6dece','#ddd3c2','#ece5d8']);
    for(let i=0;i<9;i++){let x=rnd()*s,y=rnd()*s,a=rnd()*6.3;c.fillStyle='#1a1622';for(let k=0;k<26;k++){a+=(rnd()-.5)*1.2;x+=Math.cos(a);y+=Math.sin(a);c.fillRect((x+s)%s|0,(y+s)%s|0,1,1);if(k%3==0){c.fillStyle='#b9ab9c';c.fillRect((x+s)%s|0,(y+s+1)%s|0,1,1);c.fillStyle='#1a1622'}}}},true);
  const veil=pixelTexture(64,(c,s)=>{c.clearRect(0,0,s,s);for(let y=0;y<s;y++)for(let x=0;x<s;x++){const lace=y>s-12;const hole=lace?((x%8-4)**2+((y-s+6))**2<5):((x+y*3)%11==0);if(hole)continue;if(y>s-3&&x%8<3)continue;c.fillStyle=lace?'#f7f3ec':['#e9e3d8','#ddd6ca','#f0ebe1'][(x>>2)%3];c.fillRect(x,y,1,1)}},true);
  M.dark=lam({map:dark,emissive:0x0a0914});
  M.ice=lam({map:icing,emissive:0x2a2830});
  M.crack=lam({map:crack,emissive:0x262329});
  M.veil=lam({map:veil,alphaTest:.5,emissive:0x2c2a30});
  M.pit=P.patch(new THREE.MeshBasicMaterial({color:0x020204,side:THREE.DoubleSide}));
  M.blade=lam({color:0xa9dcf2,emissive:0x2d5a72,transparent:true,opacity:.86});
  M.bladeEdge=lam({color:0xf2fcff,emissive:0x6b9fb5});
  M.glow=P.patch(new THREE.MeshBasicMaterial({color:0xfff3d6,side:THREE.DoubleSide}));
  M.flame=P.patch(new THREE.MeshBasicMaterial({color:0xffa53a}));
  M.wax=lam({color:0xf4efe4,emissive:0x3a3630});
  M.faces=[0,1,2,3].map(k=>{const f=face(k);return lam({map:f,emissive:0x4a4850,emissiveMap:f})});
  // singing: lit up from inside
  M.sung=P.patch(new THREE.MeshBasicMaterial({side:THREE.DoubleSide,map:pixelTexture(64,(c)=>{c.drawImage(M.faces[2].map.image,0,0);const d=c.getImageData(0,0,64,64);for(let i=0;i<d.data.length;i+=4){const v=d.data[i];const q=v<60?[255,236,150]:v<140?[255,176,70]:[v*.62,v*.5,v*.42];[d.data[i],d.data[i+1],d.data[i+2]]=q}c.putImageData(d,0,0)})}));
  M.eye=lam({map:pixelTexture(64,(c,s)=>{noise(c,s,['#f1ece2','#eae3d8']);c.fillStyle='#cfc3c9';for(let i=0;i<14;i++){let a=i*.45,r=31;let x=32,y=32;for(;r>15;r--){a+=(rnd()-.5)*.16;c.fillRect(32+Math.cos(a)*r|0,32+Math.sin(a)*r|0,1,1)}}
    const disc=(r,col)=>{c.fillStyle=col;for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r)c.fillRect(32+x,32+y,1,1)};disc(17,'#17141f');disc(15,'#8f8a9c');for(let i=0;i<60;i++){const a=rnd()*6.3;c.fillStyle=rnd()<.5?'#5a566a':'#c9c5d2';for(let r=9;r<15;r++)c.fillRect(32+Math.cos(a)*r|0,32+Math.sin(a)*r|0,1,1)}disc(9,'#030305');c.fillStyle='#fff';c.fillRect(36,25,3,3)}),emissive:0x66636c});M.eye.emissiveMap=M.eye.map;
  return M;
}
function face(k){return pixelTexture(64,(c,s)=>{
  for(let y=0;y<s;y++)for(let x=0;x<s;x++){c.fillStyle=['#f1ece2','#ece5d9','#f7f3eb'][rnd()*3|0];c.fillRect(x,y,1,1)}
  // finger drags, forehead to chin
  for(let i=0;i<16;i++){let x=rnd()*s;c.fillStyle=['#d3c9bd','#c3b8c6','#fffdf9'][i%3];for(let y=rnd()*20;y<s;y++){x+=(rnd()-.5)*.6;c.fillRect(x|0,y,1,1)}}
  const pit=(cx,cy,rx,ry,run)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++){const d=(x/rx)**2+(y/ry)**2;if(d<=1){c.fillStyle=d>.72?'#5b5264':'#030305';c.fillRect(cx+x,cy+y,1,1)}}
    for(let j=-rx+1;j<rx;j+=1){const l=run*(.3+rnd()*.8);c.fillStyle='#0a0910';if(rnd()<.6)c.fillRect(cx+j,cy+ry-2,1,l)}};
  if(k==0){pit(20,27,6,8,16);pit(44,27,6,8,18)}
  if(k==1){pit(19,24,5,6,9);pit(45,25,6,7,14);pit(32,49,6,9,4)}
  if(k==2){pit(21,22,5,5,6);pit(43,22,5,5,6);pit(32,46,10,13,2)}
  if(k==3){pit(21,28,7,4,22);pit(43,28,7,4,24)}
})}
// a body part: rings along a line. radii: [across, deep] or one number
export function loft(pts,radii,n,mat,{cap=true,rough=0,uv=1,twist=0}={}){
  const pos=[],uvs=[];const rings=[];
  let up=V(0,0,1);
  pts.forEach((p,i)=>{
    const t=(pts[i+1]??p).clone().sub(pts[i-1]??p).normalize();
    if(Math.abs(t.dot(up))>.95)up=Math.abs(t.y)>.9?V(0,0,1):V(0,1,0);
    const side=t.clone().cross(up).normalize();const f=side.clone().cross(t).normalize();up=f;
    const r=Array.isArray(radii[i])?radii[i]:[radii[i],radii[i]];
    rings.push([...Array(n)].map((_,k)=>{const a=(k/n)*Math.PI*2+twist;const q=1+(rnd()-.5)*rough;return p.clone().addScaledVector(side,Math.cos(a)*r[0]*q).addScaledVector(f,Math.sin(a)*r[1]*q)}));
  });
  const tri=(a,b,c,ua,ub,uc)=>{pos.push(...a,...b,...c);uvs.push(...ua,...ub,...uc)};
  for(let i=0;i+1<rings.length;i++)for(let k=0;k<n;k++){const j=(k+1)%n;const A=rings[i][k],B=rings[i][j],C=rings[i+1][k],D=rings[i+1][j];
    const u0=k/n*uv,u1=(k+1)/n*uv,v0=i/rings.length*uv,v1=(i+1)/rings.length*uv;tri(A,C,B,[u0,v0],[u0,v1],[u1,v0]);tri(B,C,D,[u1,v0],[u0,v1],[u1,v1])}
  if(cap)for(const [ri,flip] of [[0,1],[rings.length-1,0]]){const R=rings[ri];const m=R.reduce((s,v)=>s.add(v),V(0,0,0)).divideScalar(n);for(let k=0;k<n;k++){const a=R[k],b=R[(k+1)%n];flip?tri(m,a,b,[.5,.5],[0,0],[1,0]):tri(m,b,a,[.5,.5],[1,0],[0,0])}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.computeVertexNormals();
  return new THREE.Mesh(g,mat);
}
// icing run down over something: a skirt with drips off it
export function drips(at,r0,r1,h,n,mat=M.ice,long=.6,flat=1){
  const pos=[],uv=[];const N=n*2;const ring=(r,y)=>[...Array(N)].map((_,k)=>{const a=k/N*Math.PI*2;return V(at.x+Math.cos(a)*r,at.y+y(k),at.z+Math.sin(a)*r*flat)});
  const L=[...Array(N)].map((_,k)=>k%2?-h*(1+long*(.4+rnd())):-h*(.55+.2*rnd()));
  const A=ring(r0,()=>0),B=ring((r0+r1)/2*1.06,()=>-h*.3),C=ring(r1,k=>L[k]);
  const q=(X,Y,k,v0,v1)=>{const j=(k+1)%N;const t=(a,b,c,x,y,z)=>{pos.push(...a,...b,...c);uv.push(...x,...y,...z)};t(X[k],X[j],Y[k],[k/N,v0],[(k+1)/N,v0],[k/N,v1]);t(X[j],Y[j],Y[k],[(k+1)/N,v0],[(k+1)/N,v1],[k/N,v1])};
  for(let k=0;k<N;k++){q(A,B,k,1,.6);q(B,C,k,.6,0);const j=(k+1)%N;pos.push(at.x,at.y+h*.12,at.z,...A[j],...A[k]);uv.push(.5,.5,0,1,1,1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();return new THREE.Mesh(g,mat);
}
// a mask of icing, facing +z
export function mask(k,w,h,d=.35){
  const nx=6,ny=7,pos=[],uv=[];
  const at=(i,j)=>{const u=i/nx*2-1,v=j/ny*2-1;const ww=Math.sqrt(Math.max(0,1-Math.abs(v)**2.6))*(v<0?1+v*.28:1);return [V(u*ww*w/2,v*h/2,(1-u*u*.9-v*v*.45)*w*d),[(u*ww+1)/2,(v+1)/2]]};
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const [a,b,c,e]=[at(i,j),at(i+1,j),at(i,j+1),at(i+1,j+1)];for(const t of [[a,b,c],[b,e,c]])for(const [p,q] of t){pos.push(...p);uv.push(...q)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();return new THREE.Mesh(g,M.faces[k]);
}
export function head(k,s){const g=new THREE.Group();g.add(loft([V(0,-.62,-.12),V(0,-.4,-.1),V(0,.05,-.16),V(0,.42,-.16),V(0,.62,-.12)].map(v=>v.multiplyScalar(s)),[.18,.34,.46,.4,.16].map(r=>r*s),7,M.dark,{rough:.08}));const m=mask(k,.86*s,1.16*s,.42);m.position.z=.06*s;g.add(m);return g}
// long white fingers. Points along +y, palm to +z
export function hand(s,curl=.5,spread=.5,mat=M.ice){const g=new THREE.Group();
  g.add(loft([V(0,-.12,0),V(0,.1,0),V(0,.34,.02)].map(v=>v.multiplyScalar(s)),[[.09*s,.07*s],[.17*s,.07*s],[.2*s,.06*s]],5,mat));
  for(let i=0;i<4;i++){const x=(i-1.5)*.115*s,a=(i-1.5)*.24*spread,l=(i==1||i==2?.62:.5)*s;const p1=V(x,.32*s,.02*s),p2=p1.clone().add(V(Math.sin(a)*l*.5,l*.5*Math.cos(curl*.6),l*.5*Math.sin(curl*.6))),p3=p2.clone().add(V(Math.sin(a)*l*.55,l*.55*Math.cos(curl*1.9),l*.55*Math.sin(curl*1.9)));g.add(loft([p1,p2,p3],[.05*s,.046*s,.014*s],4,mat))}
  g.add(loft([V(.14*s,.08*s,.02*s),V(.32*s,.24*s,.1*s),V(.36*s,.42*s,.2*s)],[.055*s,.048*s,.014*s],4,mat));return g}
// an arm: shoulder, elbow, wrist, with the hand carrying on the way it was going
export function arm(a,b,c,r,hs,o={}){const g=new THREE.Group();const mid=(p,q,t)=>p.clone().lerp(q,t);
  g.add(loft([a,mid(a,b,.5),b,mid(b,c,.35),c],[r*1.15,r*.85,r*.95,r*.8,r*.55],5,M.dark,{rough:.12}));
  const d=c.clone().sub(b).normalize();const cuff=loft([mid(b,c,.7),c.clone().addScaledVector(d,.02)],[r*.98,r*.8],6,M.ice,{rough:.5,cap:false});g.add(cuff);
  const h=hand(hs,o.curl??.5,o.spread??.6);h.position.copy(c);const z=o.palm??V(0,0,1);const y=(o.dir??d).clone().normalize();const x=y.clone().cross(z).normalize();const zz=x.clone().cross(y);h.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,zz));g.add(h);return g}
const leg=(a,b,c,r,d=V(0,0,1))=>{const g=new THREE.Group();g.add(loft([a,a.clone().lerp(b,.45),b,b.clone().lerp(c,.3),c],[r*1.2,r,r*.9,r*.85,r*.5],5,M.dark,{rough:.12}));g.add(loft([c.clone().add(V(0,.02,0)),c.clone().addScaledVector(d,r*2.2).add(V(0,-.02,0))],[[r*.7,r*.5],[r*.9,r*.25]],5,M.dark));return g};
const put=(o,x,y,z,rx=0,ry=0,rz=0)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return o};
const group=(...a)=>{const g=new THREE.Group();g.add(...a);return g};

// kneeling, looking up, hands out for it
export function kneeler(reach=.7,k=0,turn=0){const s=.95;
  return group(leg(V(-.17,.36,-.34),V(-.3,.12,.34),V(-.24,.08,-.5),.11,V(-.2,0,-1)),leg(V(.17,.36,-.34),V(.3,.12,.34),V(.24,.08,-.5),.11,V(.2,0,-1)),
    loft([V(0,.24,-.36),V(0,.6,-.26),V(0,.98,-.12),V(0,1.26,-.14),V(0,1.42,-.18)],[[.25,.18],[.15,.12],[.24,.17],[.29,.16],[.1,.09]],7,M.dark,{rough:.1}),
    drips(V(0,1.44,-.17),.13,.31,.17,6,M.ice,.9,.65),
    loft([V(0,1.4,-.17),V(0,1.62,-.13)],[.075,.07],5,M.dark),
    put(head(k,.44),0,1.8,-.08,turn?-.1:-.25-.45*reach,turn,turn*.12),
    arm(V(-.28,1.3,-.14),V(-.52,1.18+.2*reach,.16),V(-.38,1.3+.62*reach,.42),.072,.3,{curl:.35,palm:V(.3,.4,-1)}),
    arm(V(.28,1.3,-.14),V(.54,1.14+.2*reach,.14),V(.44,1.22+.62*reach,.44),.072,.3,{curl:.35,palm:V(-.3,.4,-1)}))}
// and on its hands and feet
export function runner(k=2){return group(
    loft([V(0,.92,-.62),V(0,1.02,-.36),V(0,.98,-.04),V(0,.96,.26),V(0,.9,.42)],[[.18,.15],[.15,.12],[.23,.17],[.27,.17],[.1,.1]],7,M.dark,{rough:.12}),
    put(drips(V(0,0,0),.15,.32,.14,6,M.ice,.9,.8),0,1.12,.2,.25),
    loft([V(0,.92,.36),V(0,.98,.6)],[.075,.07],5,M.dark),put(head(k,.43),0,1.03,.74,.1,.1,.22),
    arm(V(-.25,.95,.28),V(-.62,.74,.42),V(-.42,.16,.86),.072,.32,{curl:1.1,dir:V(-.1,-.35,1),palm:V(0,-1,0)}),
    arm(V(.25,.95,.28),V(.6,.62,.14),V(.44,.16,.3),.072,.32,{curl:1.1,dir:V(.2,-.35,1),palm:V(0,-1,0)}),
    leg(V(-.14,.92,-.6),V(-.34,.62,-.18),V(-.3,.08,-.6),.095),leg(V(.14,.92,-.6),V(.32,.52,-.72),V(.3,.12,-1.22),.095))}
export function knife(l=1.9){const g=new THREE.Group();const sh=new THREE.Shape();sh.moveTo(-.07,0);sh.lineTo(-.15,.12);sh.lineTo(-.19,l*.75);sh.lineTo(-.12,l*.92);sh.lineTo(.02,l);sh.lineTo(.1,l*.9);sh.lineTo(.12,.12);sh.lineTo(.07,0);
  const b=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:false}),M.blade);b.position.z=-.017;g.add(b);
  const e=new THREE.Shape();e.moveTo(-.15,.12);e.lineTo(-.19,l*.75);e.lineTo(-.12,l*.92);e.lineTo(.02,l);e.lineTo(-.05,l*.88);e.lineTo(-.12,l*.73);e.lineTo(-.09,.16);const em=new THREE.Mesh(new THREE.ExtrudeGeometry(e,{depth:.05,bevelEnabled:false}),M.bladeEdge);em.position.z=-.025;g.add(em);
  g.add(loft([V(0,-.55,0),V(0,-.48,0),V(0,-.3,0),V(0,-.1,0),V(0,.02,0)],[.03,.065,.04,.06,.1],6,M.wax));
  for(const s of [-1,1]){g.add(loft([V(0,-.02,.04),V(s*.17,.09,.06),V(s*.2,-.06,.06),V(0,-.02,.05)],[[.02,.02],[.06,.02],[.06,.02],[.02,.02]],4,M.ice));g.add(loft([V(0,-.03,.05),V(s*.09,-.26,.08),V(s*.07,-.44,.06)],[[.02,.01],[.045,.01],[.05,.01]],4,M.ice))}return g}
export function bearer(){const g=group(
    leg(V(-.16,1.02,-.05),V(-.27,.56,.16),V(-.3,.07,-.06),.1),leg(V(.16,1.02,-.05),V(.3,.55,-.02),V(.36,.07,-.32),.1),
    loft([V(0,.94,-.06),V(0,1.18,-.04),V(0,1.46,.02),V(0,1.72,.06),V(0,1.88,.08)],[[.2,.15],[.15,.12],[.25,.17],[.32,.17],[.1,.1]],7,M.dark,{rough:.1}),
    drips(V(0,1.92,.06),.15,.36,.2,6,M.ice,1,.7),loft([V(0,1.84,.08),V(0,2.02,.18)],[.08,.075],5,M.dark),put(head(3,.45),0,2.2,.24,.12,-.08,-.14),
    arm(V(-.3,1.74,.06),V(-.56,1.38,.24),V(-.16,1.2,.5),.078,.32,{curl:1.5,dir:V(1,.1,.3),palm:V(0,0,-1)}),
    arm(V(.3,1.74,.06),V(.68,1.5,.2),V(.3,1.42,.5),.078,.32,{curl:1.5,dir:V(-1,.25,.2),palm:V(0,0,-1)}));
  const k=knife(1.95);k.position.set(.06,1.36,.56);k.rotation.set(-.1,.25,-.62);g.add(k);return g}
// hands all round an eye
export function watcher(beam=true){const g=new THREE.Group();
  const e=new THREE.Mesh(new THREE.IcosahedronGeometry(.5,2).toNonIndexed(),M.dark);e.scale.z=.7;e.position.z=-.1;g.add(e);
  const pos=[],uv=[];const n=12;for(const [r0,r1,z0,z1] of [[0,.22,.42,.38],[.22,.4,.38,.22],[.4,.46,.22,.05]])for(let k=0;k<n;k++){const p=(r,z,i)=>{const a=i/n*Math.PI*2;return [[Math.cos(a)*r,Math.sin(a)*r,z],[.5+Math.cos(a)*r*1.05,.5+Math.sin(a)*r*1.05]]};const A=p(r0,z0,k),B=p(r1,z1,k),C=p(r1,z1,k+1),D=p(r0,z0,k+1);for(const [q,w] of [A,B,C,A,C,D]){pos.push(...q);uv.push(...w)}}
  const eg=new THREE.BufferGeometry();eg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));eg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));eg.computeVertexNormals();g.add(new THREE.Mesh(eg,M.eye));
  const N=9;for(let i=0;i<N;i++){const a=i/N*Math.PI*2+.17,d=V(Math.cos(a),Math.sin(a),0),t=V(-Math.sin(a),Math.cos(a),0);const l=.98+.16*Math.sin(i*2.4);g.add(arm(d.clone().multiplyScalar(.4).setZ(-.1),d.clone().multiplyScalar(l*.72).addScaledVector(t,.16).setZ(-.2),d.clone().multiplyScalar(l).setZ(.08),.08,.46,{curl:.75,spread:.9,dir:d.clone().add(V(0,0,.25)),palm:d.clone().multiplyScalar(-.4).setZ(1)}))}
  if(beam){const c=new THREE.Mesh(new THREE.CylinderGeometry(.3,2.3,9,12,1,true),new THREE.MeshBasicMaterial({color:0xfff2d0,transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));c.rotation.x=-Math.PI/2;c.position.z=4.9;g.add(c);g.beam=c}return g}
export function chorister(lit=false,i=0){const g=new THREE.Group();
  g.add(loft([V(0,0,0),V(0,.3,0),V(0,.68,0),V(0,.92,0)],[.36,.27,.19,.12],8,M.dark,{rough:.1}));
  g.add(drips(V(0,.96,0),.14,.32,.16,7,M.ice,.5));
  for(let k=0;k<9;k++){const a=k/9*6.283;g.add(put(new THREE.Mesh(new THREE.ConeGeometry(.055,.09,5),M.ice),Math.cos(a)*.35,.05,Math.sin(a)*.35))}
  const h=head(2,.4);put(h,0,1.24,.05,-.32);g.add(h);
  if(lit){h.children[1].material=M.sung;
    const halo=new THREE.Mesh(new THREE.CircleGeometry(.62,14),new THREE.MeshBasicMaterial({color:0xffe2a0,transparent:true,opacity:.12,blending:THREE.AdditiveBlending,depthWrite:false}));halo.position.set(0,1.24,-.25);g.add(halo);const l=new THREE.PointLight(0xffdf9a,.8,3);l.position.set(0,1.2,.7);g.add(l)}
  return g}
const beads=(at,r,n,s,flat=1)=>{const g=new THREE.Group();for(let k=0;k<n;k++){const a=k/n*6.283;const b=new THREE.Mesh(new THREE.IcosahedronGeometry(s,0),M.ice);b.position.set(at.x+Math.cos(a)*r,at.y,at.z+Math.sin(a)*r*flat);g.add(b)}return g};
export function carver(){const g=group(
    leg(V(-.55,1.75,0),V(-.92,1.0,.35),V(-.95,.12,0),.3),leg(V(.55,1.75,0),V(.95,1.0,.25),V(1.05,.12,-.2),.3),
    loft([V(0,1.5,-.05),V(0,2.0,0),V(0,2.7,.06),V(0,3.5,.05),V(0,3.95,.1)],[[.6,.45],[.55,.42],[.85,.6],[1.05,.62],[.4,.35]],8,M.dark,{rough:.08}),
    // the shell: three tiers of it
    loft([V(0,1.72,0),V(0,2.2,.02)],[[.74,.6],[.8,.64]],9,M.crack,{rough:.06}),drips(V(0,2.3,.02),.72,.88,.2,8,M.ice,.8,.8),
    loft([V(0,2.38,.04),V(0,2.95,.06)],[[.96,.74],[1.05,.78]],9,M.crack,{rough:.06}),drips(V(0,3.06,.06),.95,1.13,.24,9,M.ice,.8,.76),beads(V(0,2.36,.04),1.0,16,.075,.78),beads(V(0,1.74,0),.78,14,.07,.8),
    loft([V(0,3.08,.05),V(0,3.45,.04),V(0,3.85,.04)],[[1.16,.84],[1.14,.8],[.8,.6]],9,M.crack,{rough:.04}),
    put(head(1,.72),0,3.9,.5,.2,0,.06),drips(V(0,3.98,-.02),.35,.8,.3,7,M.ice,.9,.7));
  for(const s of [-1,1]){const c=drips(V(0,0,0),.24,.56,.42,6,M.crack,.4);c.position.set(s*1.16,3.92,0);c.rotation.z=-s*.38;g.add(c);
    g.add(arm(V(s*1.05,3.55,.05),V(s*1.95,3.2,.5),V(s*1.75,4.15,1.1),.24,.95,{curl:.8,palm:V(-s*.5,-.2,1)}));
    g.add(arm(V(s*.9,2.75,.2),V(s*1.75,2.05,.55),V(s*1.0,1.75,1.4),.21,.88,{curl:.9,palm:V(-s,.4,.3)}))}
  return g}
const strip=(pts,w,mat=M.veil,rep=1)=>{const pos=[],uv=[];for(let i=0;i+1<pts.length;i++){const [a,b]=[pts[i],pts[i+1]];const d=b[0].clone().sub(a[0]);const A=a[0].clone().addScaledVector(a[1],w/2),B=a[0].clone().addScaledVector(a[1],-w/2),C=b[0].clone().addScaledVector(b[1],w/2),D=b[0].clone().addScaledVector(b[1],-w/2);const v0=1-i/(pts.length-1)*rep,v1=1-(i+1)/(pts.length-1)*rep;pos.push(...A,...B,...C,...B,...D,...C);uv.push(0,v0,1,v0,0,v1,1,v0,1,v1,0,v1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();return new THREE.Mesh(g,mat)};
export function starer(open=true){const g=group(
    leg(V(-.2,2.5,0),V(-.3,1.35,.22),V(-.34,.1,-.05),.17),leg(V(.2,2.5,0),V(.34,1.35,.05),V(.42,.1,-.3),.17),
    loft([V(0,2.3,0),V(0,2.75,.02),V(0,3.3,0),V(0,3.95,-.05),V(0,4.25,-.05)],[[.32,.24],[.22,.19],[.36,.26],[.5,.27],[.14,.14]],7,M.dark,{rough:.1}),
    loft([V(0,4.2,-.05),V(0,4.55,.03),V(0,4.82,.12)],[.11,.09,.1],5,M.dark),drips(V(0,4.3,-.04),.2,.55,.3,7,M.ice,1.1,.6));
  const y=5.15,z=.2;g.add(loft([V(0,y-.5,z-.1),V(0,y-.2,z-.12),V(0,y+.2,z-.12),V(0,y+.48,z-.12)],[.2,.36,.36,.16],8,M.dark));
  // the wrappings, one over the other, with a gap where it's looking out
  for(let i=0;i<7;i++){const t=i/6,yy=y-.48+t*.98,r=.4-.55*(t-.5)**2;if(i==3)continue;const m=loft([V(0,-.1,0),V(0,.1,0)],[[r*1.1,r*1.06],[r*1.05,r*1.02]],9,M.ice,{cap:i==6,rough:.05});m.position.set(0,yy,z-.1);m.rotation.z=(i%2?1:-1)*.11;g.add(m)}
  const e=new THREE.Mesh(new THREE.CircleGeometry(.115,10),M.glow);e.scale.set(1.9,.62,1);e.position.set(0,y+.01,z+.3);g.add(e);const e2=new THREE.Mesh(new THREE.CircleGeometry(.045,7),M.pit);e2.position.set(0,y+.01,z+.315);g.add(e2);
  // loose ends of veil, floating: there's no air up here
  const fl=(x,sx,l,up)=>{const p=[];for(let i=0;i<8;i++){const t=i/7;p.push([V(x+sx*(t*1.5+.16*Math.sin(t*7)),y+.1+up*t-l*t*t*.5,z-.3-1.1*t),V(.2,1,.1+.5*Math.sin(t*5)).normalize()])}return strip(p,.36,M.veil,1)};
  g.add(fl(-.3,-1,1.1,.7),fl(.3,1,2.2,.55),fl(.25,.8,-.2,.3),fl(-.25,-.75,3.4,.4));
  g.add(arm(V(-.48,4.05,-.05),V(-.85,3.1,.12),V(-.62,2.15,.42),.125,.62,{curl:.5,palm:V(.6,0,.6)}),arm(V(.48,4.05,-.05),V(1.25,3.9,.2),V(.98,4.85,.1),.125,.62,{curl:1,palm:V(-1,.1,.1)}));
  return g}
const candle=(h,r=.05)=>{const g=group(loft([V(0,0,0),V(0,h,0)],[r,r*.9],5,M.wax));const f=new THREE.Mesh(new THREE.OctahedronGeometry(r*1.25,0),M.flame);f.scale.y=2;f.position.y=h+r*2.2;const i=new THREE.Mesh(new THREE.OctahedronGeometry(r*.7,0),M.glow);i.scale.y=1.8;i.position.set(0,h+r*1.8,r*.8);g.add(f,i);return g};
export {candle};
export function choirmaster(){const g=group(
    loft([V(0,0,0),V(0,.7,0),V(0,1.7,0),V(0,2.7,0),V(0,3.5,0),V(0,3.8,0)],[1.15,.92,.62,.46,.58,.2],10,M.dark,{rough:.07}),
    drips(V(0,3.9,0),.3,.84,.36,9,M.ice,.9,.95),drips(V(0,2.72,0),.44,.6,.2,8,M.ice,1.6),drips(V(0,1.4,0),.68,.86,.22,10,M.ice,1.2),beads(V(0,.07,0),1.16,18,.09),beads(V(0,1.42,0),.71,14,.065),
    loft([V(0,3.8,0),V(0,4.1,.06)],[.12,.1],5,M.dark),put(head(2,.7),0,4.42,.12,-.25));
  // a ring of cake and candles for a crown
  const c=new THREE.Group();c.position.set(0,4.8,-.12);c.rotation.x=-.25;c.add(loft([V(0,0,0),V(0,.2,0)],[.36,.38],9,M.crack),drips(V(0,.24,0),.34,.42,.1,8,M.ice,.8));for(let k=0;k<7;k++){const a=k/7*6.283;const q=candle(.34,.036);q.position.set(Math.cos(a)*.29,.22,Math.sin(a)*.29);c.add(q)}g.add(c);const l=new THREE.PointLight(0xffa850,3,5);l.position.set(0,5.4,.7);g.add(l);
  g.add(arm(V(-.52,3.5,0),V(-1.25,3.75,.25),V(-1.45,4.85,.5),.125,.62,{curl:.3,spread:1,palm:V(.4,0,1)}),arm(V(.52,3.5,0),V(1.3,3.55,.3),V(1.6,4.6,.6),.125,.62,{curl:.3,spread:1,palm:V(-.4,0,1)}));
  return g}
export const tris=(o)=>{let n=0;o.traverse(m=>{if(m.isMesh&&!m.material.blending!==1&&m.geometry.attributes.position)n+=(m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count)/3});return Math.round(n)};
