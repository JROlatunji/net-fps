import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { pixelTexture } from '../../../js/ps1.js';
import * as C from './creatures.js';
const {V,rnd,loft}=C;
const W='#f3eee6',Y='#ffce45',G='#9aa3b2';
const load=(f)=>new Promise((y,n)=>new GLTFLoader().load('/models/'+f+'.glb',y,undefined,n));
const at=(o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);return o};
let ps;
const lam=(o)=>ps.patch(new THREE.MeshLambertMaterial({flatShading:true,...o}));
const basic=(o)=>ps.patch(new THREE.MeshBasicMaterial(o));
function soften(root,em=0x181818){root.traverse(o=>{if(!o.isMesh)return;const one=m=>ps.patch(new THREE.MeshLambertMaterial({map:m.map,color:m.color,vertexColors:m.vertexColors,flatShading:true,side:THREE.DoubleSide,emissive:em}));o.material=Array.isArray(o.material)?o.material.map(one):one(o.material);if(o.material.map){o.material.map.magFilter=o.material.map.minFilter=THREE.NearestFilter;o.material.map.generateMipmaps=false}o.frustumCulled=false});return root}
async function guest(f,clip,time){const g=await load(f);soften(g.scene);const m=new THREE.AnimationMixer(g.scene);const c=g.animations.find(a=>a.name===clip)??g.animations[0];m.clipAction(c).play();m.setTime(time);const r=new THREE.Group();r.add(g.scene);g.scene.updateMatrixWorld(true);
  // a glass bowl and a pack
  let hd;g.scene.traverse(o=>{if(o.name==='Head')hd=o;if(/bottle/i.test(o.name)&&!o.isMesh)o.scale.setScalar(.001)});const p=hd.getWorldPosition(V(0,0,0));
  const bowl=new THREE.Mesh(new THREE.IcosahedronGeometry(.25,1).toNonIndexed(),new THREE.MeshLambertMaterial({color:0x9fd8f5,transparent:true,opacity:.26,flatShading:true,emissive:0x1b3646,depthWrite:false}));bowl.position.copy(p).add(V(0,.11,0));r.add(bowl);
  const wh=lam({color:0xe6e8ea,emissive:0x1c1d20}),gr=lam({color:0x6b7480});
  const pack=new THREE.Mesh(new THREE.BoxGeometry(.42,.56,.2),wh);pack.position.set(0,p.y-.36,p.z-.24);r.add(pack);for(const x of [-.12,.12]){const t=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.5,7),gr);t.position.set(x,p.y-.34,p.z-.38);r.add(t)}
  const col=new THREE.Mesh(new THREE.TorusGeometry(.17,.035,4,9),wh);col.rotation.x=Math.PI/2;col.position.copy(p).add(V(0,-.08,0));r.add(col);
  return r}
async function cake(s){const g=await load('WeddingCake');soften(g.scene,0x3a342c);g.scene.traverse(o=>{if(/linen/i.test(o.name))o.visible=false});const r=new THREE.Group();g.scene.scale.setScalar(s);r.add(g.scene);return r}
function stars(scene,n=700){const pos=[],col=[];for(let i=0;i<n;i++){const v=V(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(2500);pos.push(...v);const b=.25+rnd()*.75;col.push(b,b,b*(.9+rnd()*.2))}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({size:1,sizeAttenuation:false,vertexColors:true})))}
function earth(scene,x,y,z,r,night=false){
  const t=pixelTexture(256,(c,s)=>{c.fillStyle=night?'#050a18':'#1d4f96';c.fillRect(0,0,s,s);const blob=(cols,n,rad)=>{for(let i=0;i<n;i++){let x=rnd()*s,y=rnd()*s;for(let k=0;k<rad;k++){x+=(rnd()-.5)*7;y+=(rnd()-.5)*4;c.fillStyle=cols[rnd()*cols.length|0];c.fillRect((x+s)%s|0,(y+s)%s|0,3+rnd()*4|0,2+rnd()*2|0)}}};
    if(night){blob(['#081024','#0a1430'],20,120);for(let i=0;i<34;i++){let x=rnd()*s,y=rnd()*s;for(let k=0;k<26;k++){c.fillStyle=['#ffb84a','#ffdf90','#b06a20'][rnd()*3|0];c.fillRect((x+(rnd()-.5)*16*rnd()+s)%s|0,(y+(rnd()-.5)*12*rnd()+s)%s|0,1,1)}}}
    else{blob(['#24599f','#1a4788'],20,120);blob(['#4a7a48','#6d8a4e','#927f55'],9,150);blob(['#dfe9f2','#f6fafc','#b9cfe4'],34,90)}},true);t.repeat.set(3,2);
  const e=new THREE.Mesh(new THREE.SphereGeometry(r,40,28),lam({map:t,emissive:night?0x8a8a8a:0x20344e,emissiveMap:t}));e.position.set(x,y,z);e.rotation.set(.5,.7,.2);scene.add(e);
  for(const [k,o] of [[1.008,.5],[1.02,.28],[1.04,.14]]){const a=new THREE.Mesh(new THREE.SphereGeometry(r*k,48,30),new THREE.MeshBasicMaterial({color:night?0x2a62c0:0x6fb7ff,transparent:true,opacity:o*(night?.5:1),side:THREE.BackSide,depthWrite:false}));a.position.copy(e.position);scene.add(a)}return e}
// the station
let S;function station(){
  const panel=pixelTexture(64,(c,s)=>{for(let y=0;y<s;y++)for(let x=0;x<s;x++){c.fillStyle=['#b9bdc2','#b3b7bd','#bfc3c7'][rnd()*3|0];c.fillRect(x,y,1,1)}c.fillStyle='#7e848d';for(let i=0;i<s;i+=16){c.fillRect(i,0,1,s);c.fillRect(0,i,s,1)}c.fillStyle='#d6d9db';for(let i=1;i<s;i+=16){c.fillRect(i,0,1,s);c.fillRect(0,i,s,1)}c.fillStyle='#5a606a';for(let i=0;i<s;i+=16)for(let j=0;j<s;j+=16)for(const [a,b] of [[3,3],[13,3],[3,13],[13,13]])c.fillRect(i+a,j+b,1,1);c.fillStyle='#8d8f8a';c.fillRect(18,34,12,12);c.fillStyle='#3c424c';c.fillRect(20,36,8,2);c.fillRect(20,40,8,2)},true);
  const foil=pixelTexture(32,(c,s)=>{for(let y=0;y<s;y++)for(let x=0;x<s;x++){c.fillStyle=['#8f959d','#a4aab1','#7c828c','#b5babf'][(x*7+y*3+(rnd()*3|0))%4];c.fillRect(x,y,1,1)}},true);
  const sol=pixelTexture(64,(c,s)=>{for(let y=0;y<s;y+=16)for(let x=0;x<s;x+=16){c.fillStyle=['#d6912e','#e0a03a','#cd8827','#e6aa44'][rnd()*4|0];c.fillRect(x,y,16,16);c.fillStyle='#8a5214';c.fillRect(x,y,2,16);c.fillRect(x,y,16,2);c.fillStyle='#f6cc6e';c.fillRect(x+4,y+4,4,2)}},true);
  const rad=pixelTexture(32,(c,s)=>{c.fillStyle='#e8ebec';c.fillRect(0,0,s,s);c.fillStyle='#c5cbd0';for(let i=0;i<s;i+=4)c.fillRect(0,i,s,1);c.fillStyle='#aab1b8';c.fillRect(0,0,1,s);c.fillRect(16,0,1,s)},true);
  S={panel,panelM:lam({map:panel}),foil:lam({map:foil}),sol:lam({map:sol,side:THREE.DoubleSide,emissive:0x5a3408,emissiveMap:sol}),rad:lam({map:rad,emissive:0x15181c}),grey:lam({color:0x767d87}),dk:lam({color:0x3d434d}),yel:lam({color:0xffc42e,emissive:0x6a4800}),blk:basic({color:0x020203})}}
const box=(w,h,d,m,x,y,z,u=2)=>{const g=new THREE.BoxGeometry(w,h,d,Math.max(1,Math.round(w/3)),1,Math.max(1,Math.round(d/3)));const p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;for(let i=0;i<p.count;i++){const a=Math.abs(n.getX(i))>.5?[p.getZ(i),p.getY(i)]:Math.abs(n.getY(i))>.5?[p.getX(i),p.getZ(i)]:[p.getX(i),p.getY(i)];uv.setXY(i,a[0]/u,a[1]/u)}const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o};
function module(r,l,n=12){const g=new THREE.Group();const c=new THREE.CylinderGeometry(r,r,l,n,Math.ceil(l/3));const u=c.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*4,u.getY(i)*Math.round(l/3));g.add(new THREE.Mesh(c.toNonIndexed(),S.panelM));for(const y of [-l/2,-l/6,l/6,l/2]){const t=new THREE.Mesh(new THREE.CylinderGeometry(r*1.05,r*1.05,.28,n),S.grey);t.position.y=y;g.add(t)}g.rotation.x=Math.PI/2;const o=new THREE.Group();o.add(g);return o}
function truss(l,w=2){const g=new THREE.Group();const bar=(a,b,r=.09,m=S.foil)=>g.add(loft([a,b],[r,r],4,m));const h=w/2;for(const x of [-h,h])for(const y of [-h,h])bar(V(x,y,-l/2),V(x,y,l/2),.12);const n=Math.round(l/w);for(let i=0;i<=n;i++){const z=-l/2+i*l/n;bar(V(-h,-h,z),V(h,-h,z));bar(V(-h,h,z),V(h,h,z));bar(V(-h,-h,z),V(-h,h,z));bar(V(h,-h,z),V(h,h,z));if(i<n){const q=z+l/n;const f=i%2;bar(V(-h,f?-h:h,z),V(-h,f?h:-h,q),.06);bar(V(h,f?-h:h,z),V(h,f?h:-h,q),.06);bar(V(f?-h:h,h,z),V(f?h:-h,h,q),.06)}}return g}
function rail(l){const g=new THREE.Group();g.add(loft([V(-l/2,.16,0),V(l/2,.16,0)],[.045,.045],5,S.yel));for(const x of [-l/2,0,l/2])g.add(loft([V(x,0,0),V(x,.16,0)],[.035,.035],4,S.yel));return g}
function array(l=16,w=3.6){const g=new THREE.Group();for(const s of [-1,1]){const p=new THREE.PlaneGeometry(w,l,2,8);const u=p.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*1,u.getY(i)*l/w);const m=new THREE.Mesh(p,S.sol);m.position.x=s*(w/2+.25);g.add(m)}g.add(loft([V(0,-l/2-1,0),V(0,l/2+.3,0)],[.16,.16],5,S.foil));return g}
const sheetBack=(scene)=>{scene.background=new THREE.Color(0x1b2130);const g=new THREE.GridHelper(80,80,0x3e4960,0x2c3548);g.position.y=0;scene.add(g);scene.fog=new THREE.Fog(0x1b2130,14,34);
  scene.add(new THREE.HemisphereLight(0xb9c6e8,0x2a2438,1.5));const k=new THREE.DirectionalLight(0xfff0da,2.4);k.position.set(-4,7,8);scene.add(k);for(const s of [-1,1]){const r=new THREE.DirectionalLight(0x6f8cff,2.6);r.position.set(7*s,4,-6);scene.add(r)}};
const title=(w,a,b)=>[{text:a,x:16,y:24,px:15,color:Y,align:'left'},{text:b,x:16,y:38,px:9,color:W,align:'left',bold:false}];

export const scenes={
 devoted:{size:[720,405,3],async build(scene,cam,p){ps=p;station();sheetBack(scene);
   cam.fov=30;cam.updateProjectionMatrix();cam.position.set(0,1.75,12.6);cam.lookAt(0,1.4,0);
   const L=title(720,'THE DEVOTED','They found the wedding cake. Now they worship it.');
   const add=(o,x,n,z=0,ry=0)=>{at(o,x,o.position.y,z,ry);scene.add(o);L.push({text:n,at:V(x,0,z+.5),dy:20,px:10,color:Y})};
   add(C.kneeler(.5,0),-5,'KNEELER',0,.4);add(C.runner(2),-3.1,'AND WHEN IT RUNS',0,.62);add(C.bearer(),-1,'BEARER',0,.1);
   const w=C.watcher(false);w.position.y=1.7;add(w,1.45,'WATCHER',0,-.2);
   const ch=new THREE.Group();[-.95,0,.95].forEach((x,i)=>ch.add(at(C.chorister(i===1,i),x,0,i===1?.15:0)));add(ch,4.35,'THE CHOIR',0,-.15);
   L.push({text:'1',at:V(4.35,1.95,.2),px:12,color:'#ffe2a0'});
   return L}},
 bosses:{size:[720,405,3],async build(scene,cam,p){ps=p;station();sheetBack(scene);
   cam.fov=30;cam.updateProjectionMatrix();cam.position.set(0,2.7,16.2);cam.lookAt(0,2.6,0);
   const L=title(720,'THE THREE','At the altar, where the magnet has to go.');
   const add=(o,x,n,s,ry=0)=>{at(o,x,0,0,ry);scene.add(o);L.push({text:n,at:V(x,0,1),dy:15,px:11,color:Y},{text:s,at:V(x,0,1),dy:28,px:9,color:W})};
   add(C.carver(),-4.4,'THE CARVER','Only the knife cuts its shell',.22);add(C.starer(),.1,'THE STARER','Keep it looking at you',.12);add(C.choirmaster(),4.3,'THE CHOIRMASTER','Kill its Choir first',-.15);
   scene.add(at(await guest('Jamal','Idle',.4),2.15,0,1.2,-.25));return L}},
 first:{size:[427,240,4],async build(scene,cam,p){ps=p;station();scene.background=new THREE.Color(0x020308);stars(scene);
   scene.add(new THREE.HemisphereLight(0x5a7cc0,0x0b0a14,.75));const k=new THREE.DirectionalLight(0xfff1da,2.6);k.position.set(5,6,-9);scene.add(k);const f=new THREE.DirectionalLight(0x9db8ff,1.1);f.position.set(-6,5,7);f.intensity=1.9;scene.add(f);
   earth(scene,-120,-610,-560,600);
   const m=module(3.2,34,14);m.position.set(0,-3.2,-10);scene.add(m);
   for(const s of [-1,1]){const n=module(2,12,10);n.rotation.y=Math.PI/2;n.position.set(s*8.4,-3.6,-17);scene.add(n)}
   const t=truss(60,2);t.rotation.y=Math.PI/2;t.position.set(0,-2.2,-29);scene.add(t);
   for(const [x,r] of [[-19,.5],[19,.5]]){const a=array(17,3.4);a.position.set(x,7.4,-29);a.rotation.y=r;scene.add(a)}
   let i=0;for(const [x,z] of [[-1.25,-3.4],[1.05,-4.7],[-.5,-6.6],[1.55,-8.2],[-1.7,-9.2],[.4,-10.6],[-1.0,-13],[1.4,-13.6],[-6,-17.4],[-8.8,-16.6],[6.4,-17.2],[9.6,-16.7],[0,-16.5]]){const o=C.kneeler(.55+.45*rnd(),i%2,i===1?3.05:0);i++;const y=-Math.max(0,3.2-Math.sqrt(Math.max(0,3.2**2-Math.min(9,x*x))))-(Math.abs(x)>5?1.6:0);const d=Math.atan2(7-x,-42-z);scene.add(at(o,x,y,z,d));o.rotation.z=Math.abs(x)<4?-x*.14:0}
   for(let j=0;j<7;j++)scene.add(at(C.kneeler(.9,0),-16+j*5.2+rnd(),-1.2,-29,Math.PI,1));
   const r=rail(1.6);r.position.set(-1.9,-.62,-1.7);r.rotation.set(0,1.2,.5);scene.add(r);
   const ck=await cake(5.2);ck.position.set(10,8.2,-44);ck.rotation.set(.3,.5,-.22);scene.add(ck);const cl=new THREE.PointLight(0xfff0d0,380,90);cl.position.set(4,10,-34);scene.add(cl);
   cam.fov=62;cam.updateProjectionMatrix();cam.position.set(.35,1.65,.4);cam.lookAt(1.2,1.7,-14)}},
 dark:{size:[427,240,4],async build(scene,cam,p){ps=p;station();scene.background=new THREE.Color(0x010206);stars(scene,900);
   scene.add(new THREE.HemisphereLight(0x3a5490,0x1a1410,.62));earth(scene,190,-650,-520,600,true);
   const wall=module(4.5,40,12);wall.position.set(-6.3,1,-14);scene.add(wall);scene.add(box(2.2,.4,17,S.foil,-1.1,-.2,-7,2));
   scene.add(box(2.6,.4,3,S.foil,6.6,-.2,-24.5));const far=module(2.2,6,10);far.position.set(6.6,1.6,-29);scene.add(far);const ho=new THREE.Mesh(new THREE.CircleGeometry(.75,10),basic({color:0xffc85a}));ho.position.set(6.6,1.4,-25.8);scene.add(ho);const hl=new THREE.PointLight(0xffb84a,7,9);hl.position.set(6.6,1.2,-24);scene.add(hl);const r1=rail(1.4);r1.position.set(6.6,.05,-23.3);scene.add(r1);
   const g=await guest('Jamal','Run',.25);scene.add(at(g,-1.0,0,-4.6,Math.PI*.94));{const q=new THREE.PointLight(0xa8c4ff,9,5);q.position.set(.3,2.4,-2.8);scene.add(q)}const g2=await guest('MaidOfHonour','Idle',.3);scene.add(at(g2,-1.35,0,-9.6,Math.PI*.8));scene.add(box(1.0,1.5,.8,S.panelM,-.55,.75,-11.2,1.6));
   for(const [x,y,z,tx,ty,tz] of [[-.8,1.7,-4.8,-.6,0,-12],[-1.2,1.7,-9.8,-.6,.6,-14]]){const s=new THREE.SpotLight(0xdfeeff,60,22,.5,.4,1.6);s.position.set(x,y,z);s.target.position.set(tx,ty,tz);scene.add(s,s.target)}
   const w=C.watcher(true);w.position.set(3.6,3.9,-13.5);w.scale.setScalar(1.8);scene.add(w);w.lookAt(-1.3,.2,-11.4);
   const s=new THREE.SpotLight(0xfff0c8,240,30,.26,.3,1.4);s.position.copy(w.position);s.target.position.set(-1.2,0,-12.4);scene.add(s,s.target);const el=new THREE.PointLight(0xfff0d0,9,6);el.position.set(3.1,3.3,-13.2);scene.add(el);
   for(const [x,y,z] of [[7.6,.2,-21],[8.6,.2,-22.6]])0;
   cam.fov=60;cam.updateProjectionMatrix();cam.position.set(.55,2.25,-.9);cam.lookAt(1.1,1.35,-13)}},
 arrays:{size:[427,240,4],async build(scene,cam,p){ps=p;station();scene.background=new THREE.Color(0x05060d);stars(scene,300);
   scene.add(new THREE.HemisphereLight(0xffd9a0,0x2b2f52,1.0));const k=new THREE.DirectionalLight(0xffd08a,3.2);k.position.set(-5,4,-6);scene.add(k);const f=new THREE.DirectionalLight(0xffc890,1.2);f.position.set(3,5,9);scene.add(f);
   earth(scene,60,-640,-420,600);
   const sun=new THREE.Mesh(new THREE.CircleGeometry(5,14),new THREE.MeshBasicMaterial({color:0xfffbe8}));sun.position.set(-17,34,-140);sun.lookAt(0,2,8);scene.add(sun);for(const [r,o] of [[10,.32],[18,.16],[30,.08]]){const h=new THREE.Mesh(new THREE.CircleGeometry(r,18),new THREE.MeshBasicMaterial({color:0xffb050,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false}));h.position.copy(sun.position).add(V(0,0,-1));h.lookAt(0,2,8);scene.add(h)}
   const m=truss(46,2.2);m.rotation.x=Math.PI/2;m.position.set(1.5,15,-24);scene.add(m);
   // sails, turned edge on to stand on, one above another
   const steps=[[-1.6,.0,-3.6,.10],[2.6,1.7,-8.4,-.14],[-2.7,3.6,-13.2,.16],[3.6,5.8,-18,-.12],[-2.4,8.6,-22,.14],[4.6,11.6,-25,-.1]];
   steps.forEach(([x,y,z,r],i)=>{const a=array(9,1.7);a.rotation.set(-Math.PI/2+.0,0,0);const o=new THREE.Group();o.add(a);a.rotation.z=Math.PI/2;o.rotation.z=r;o.position.set(x,y,z);scene.add(o);const q=rail(1.2);q.position.set(x+(i%2?-2.4:2.4),y+.12+(i%2?-2.4:2.4)*Math.sin(r),z+.4);if(i%2===0||i===5)scene.add(q)});
   for(const [x,y,z,ry] of [[-20,9,-34,.5],[-30,14,-46,.5],[17,12,-38,-.45],[27,9,-50,-.5]]){const a=array(30,5);a.position.set(x,y,z);a.rotation.y=ry;scene.add(a)}
   scene.add(at(await guest('Jamal','Run',.18),-1.1,.0,-3.9,Math.PI*.86));const g=await guest('MaidOfHonour','Run',.3);scene.add(at(g,.4,3.4,-10.8,Math.PI*1.15));const b=await guest('BestMan','Idle',.2);scene.add(at(b,3.1,5.95,-18,Math.PI*.2));
   // under it, the other way
   scene.add(box(8,.3,26,S.dk,1,-4.2,-13));let i=0;for(const [x,z] of [[-1.6,-8.6],[.8,-10],[3,-8.2],[-.4,-12.5],[2.4,-13.4],[4.4,-11.6]])scene.add(at(C.runner(i++%2?2:1),x,-4.05,z,-.1+rnd()*.3));const ul=new THREE.PointLight(0x9db0ff,60,16);ul.position.set(1,-.6,-6.5);scene.add(ul);
   cam.fov=64;cam.updateProjectionMatrix();cam.position.set(-.2,2.1,2.9);cam.lookAt(.9,2.7,-13)}},
 altar:{size:[427,240,4],async build(scene,cam,p){ps=p;station();scene.background=new THREE.Color(0x02030a);stars(scene);
   scene.add(new THREE.HemisphereLight(0x7f9ae0,0x2a1a14,.8));const k=new THREE.DirectionalLight(0xffe2b8,2.2);k.position.set(-6,7,9);k.intensity=2.9;scene.add(k);const f=new THREE.DirectionalLight(0x7aa0ff,1.6);f.position.set(6,5,-9);scene.add(f);
   earth(scene,-60,-640,-560,600);
   scene.add(box(26,.6,24,S.panelM,0,-.3,-12,3));for(const x of [-13,13])scene.add(box(.3,.35,24,S.grey,x,.1,-12));
   const al=new THREE.Group();al.add(box(4,1,2.2,S.foil,0,.5,0,1.5),box(3,.5,1.7,S.panelM,0,1.25,0,1.5));al.add(C.drips(V(0,1.62,0),1.5,1.72,.5,12,undefined,1,.66));for(let i=0;i<9;i++){const c=C.candle(.3+.3*rnd(),.07);c.position.set(-1.7+i*.425,1.0+(Math.abs(i-4)<4?.55:0),.95);al.add(c)}
   const ring=new THREE.Mesh(new THREE.TorusGeometry(.85,.12,5,14),S.foil);ring.position.set(0,3,0);al.add(ring);for(const x of [-.75,.75])al.add(loft([V(x*1.3,1.4,0),V(x,2.6,0)],[.09,.07],4,S.foil));al.position.set(-1.3,0,-20);scene.add(al);const lg=new THREE.PointLight(0xffa850,60,14);lg.position.set(-1.3,2.6,-17.9);scene.add(lg);
   scene.add(at(C.carver(),-6,0,-14.2,.4),at(C.starer(),2.9,0,-15.4,-.15),at(C.choirmaster(),8.4,0,-17.4,-.4));
   const cc=(x,z,on)=>{for(let i=0;i<10;i++){const a=i/10*6.283;const c=C.candle(.28,.06);c.position.set(x+Math.cos(a)*2,0,z+Math.sin(a)*1.7);if(on)scene.add(c)}};cc(8.4,-17.4,true);
   for(let i=0;i<5;i++)scene.add(at(C.chorister(i===2,i),5+i*1.25,0,-13+.25*Math.abs(i-2),-.35));
   let i=0;for(const [x,z,r] of [[-3.1,-7.6,.35],[1.7,-9.2,-.1],[-7.4,-8.6,.6],[4.2,-7.4,-.35]])scene.add(at(C.runner(i++%2?1:2),x,0,z,r));
   scene.add(at(await guest('Jamal','Idle',.4),.35,0,-10.9,Math.PI));const b=await guest('BestMan','Run',.3);scene.add(at(b,-3.7,0,-10.4,Math.PI*.95));const kn=C.knife(1.7);kn.position.set(-3.35,1.5,-10.95);kn.rotation.set(-.5,.2,.55);scene.add(kn);scene.add(at(await guest('MaidOfHonour','Strike',.4),2.6,0,-10.6,Math.PI*.8));
   const ck=await cake(4.2);ck.position.set(-4,12.6,-46);ck.rotation.set(.35,.4,.25);scene.add(ck);const cl=new THREE.PointLight(0xfff0d0,300,60);cl.position.set(-2,13,-34);scene.add(cl);
   cam.fov=58;cam.updateProjectionMatrix();cam.position.set(-.4,2.5,-2.2);cam.lookAt(1,3.3,-16)}},
};
