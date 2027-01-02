// Each vehicle is the folded limb itself. The dinosaur modules are bolted
// onto that hierarchy once, in metres, and never change parents or size.
import * as T from 'three';
import {saurian} from './saurian.js';
import {dinotank,remade} from './dinotank.js';
import {armSpan} from './limbs.js';

const fade=T.MathUtils.smoothstep;
const paint=new T.MeshLambertMaterial({vertexColors:true,flatShading:true});
const lamp=new T.MeshBasicMaterial({vertexColors:true});
const v=new T.Vector3();

// The wheels never move relative to the tread. Batch those and the head
// plating separately from the jaw, exhaust, tail, lids and neck.
function batch(group,skip=[]){
  for(const material of [paint,lamp]){
    const pos=[],rgb=[];
    for(const m of [...group.children]){
      if(!m.isMesh || m.userData.forged || skip.includes(m) || !!m.material.isMeshBasicMaterial!==(material===lamp))continue;
      m.updateMatrix();
      const {index,attributes:{position}}=m.geometry;
      for(let i=0;i<(index?.count??position.count);i++){
        v.fromBufferAttribute(position,index?index.getX(i):i).applyMatrix4(m.matrix);
        pos.push(v.x,v.y,v.z);
        m.material.color.toArray(rgb,rgb.length);
      }
      group.remove(m);
    }
    if(!pos.length)continue;
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    geo.computeVertexNormals();
    group.add(new T.Mesh(geo,material));
  }
}

const half=Math.PI/2;
const brass=new T.MeshLambertMaterial({color:0xefab41});
const steel=new T.MeshLambertMaterial({color:0x36324c});
const cylinder=new T.CylinderGeometry(1,1,1,10);
const box=new T.BoxGeometry();
function mount(parent,name,x=0,y=0,z=0){
  const g=new T.Group();
  g.name=name;
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}
function solid(parent,geo,mat,x,y,z,w,h,d){
  const m=new T.Mesh(geo,mat);
  m.position.set(x,y,z);
  m.scale.set(w,h,d);
  parent.add(m);
  return m;
}
function bearing(parent,x,y,z,r,length){
  const m=solid(parent,cylinder,steel,x,y,z,r,length,r);
  m.rotation.z=half;
  for(const s of [-1,1])
    solid(parent,cylinder,brass,x+s*length/2,y,z,r*.73,.09,r*.73).rotation.z=half;
}

// All positions below are local to the joint that will carry the part
// during play. The old dinosaur film's shrink animation is never sampled.
export function tankFold(u){
  const ours=remade(u)&&dinotank(u);
  const {root,head,jaw,treads,hull,tail,neck,guns,jets,shadow,hatch,crest}=ours||saurian(u).parts;
  const side=-Math.sign(u.depth);
  const arm=!!u.forearm, boot=!!u.end, sword=!!u.blade, shield=u.tool==='shield';
  const deck=u.face??u.frame;
  for(const jet of jets)jet.userData.exhaust=true;
  const size=ours?ours.size:arm?.73:boot?.54:sword?.56:shield?.54:.45;
  const shell=mount(deck,'Chassis');
  // The tank belly is the rear casing of the limb. Its turret faces
  // outwards from the back. The split lids move with the breech.
  shell.add(hull);
  hull.rotation.x=-half;
  hull.scale.setScalar(arm?.66:shield?.81:.58);
  hull.position.set(0,arm?-1.3:u.tool?0:-1.78,arm?-.13:u.tool?-.17:-.14);
  for(const lid of hatch)lid.rotation.z=0;
  shell.add(tail);
  tail.scale.setScalar(ours?ours.lie.tail:arm?.67:.47);
  tail.position.set(0,arm?.76:sword?1.24:shield?3.02:-.35,-.69);
  // Dorsal fins ride the back of the shell, away from the crew.
  if(crest.children.length){
    shell.add(crest);
    crest.scale.setScalar(.46);
    crest.position.set(0,-1.94,-.31);
    crest.rotation.x=-half;
  }
  const wheels=[];
  for(let i=0;i<2;i++){
    const sign=i?1:-1;
    // The tracks are fixed to the forearm on the arm vehicles, and to
    // folding sponsons on the other six. The pins stay in their sockets.
    const base=arm?u.forearm:shield?u.fins[i]:deck;
    const y=arm?-1.82:u.tool?.05:-1.85;
    const rail=mount(base,'Tread rail '+i,sign*(shield?2.67:arm?.89:.68),y,arm?.97:shield?-.62:-1.27);
    // Tie the slide to the casing even at the outer limit of its travel.
    solid(rail,box,steel,0,0,arm?-.26:.32,.48,.55,arm?.73:.87);
    ours&&ours.haunch(rail,sign);
    const bogie=treads[i];
    bogie.scale.setScalar(arm?.86:boot?.73:.68);
    bogie.rotation.x=arm?-half:half;
    const shoe=mount(rail,'Slide '+i);
    solid(rail,box,steel,sign*.24,0,0,.79,.48,.39);
    solid(shoe,box,brass,-sign*.32,0,0,.95,.27,.24);
    shoe.add(bogie);
    bogie.position.set(0,0,0);
    const gun=guns[i];
    rail.add(gun);
    gun.position.set(sign*.17,arm?1.14:-1.08,arm?-.67:.53);
    gun.scale.setScalar(arm?.73:.6);
    wheels.push({rail,shoe,gun,sign});
  }
  // A three-stage telescopic carriage retracts the animal's neck along
  // the deck. Its overlapping steel channels keep the head connected.
  const base=boot?u.end:deck;
  const near=arm?1.1:boot?-.49:sword?2.47:shield?2.95:-.35;
  const far=arm?-3.93:boot?near:sword?-2.3:shield?-.85:-3.85;
  const x=arm?side*1.04:u.tool||boot?0:side*.65;
  const z=arm?1.18:boot?1.67:sword?.51:shield?.65:.55;
  const carriage=mount(base,'Neck carriage',x,near,z);
  const slider=mount(carriage,'Neck pivot');
  // Lift over the cockpit before retracting the head. The ram slides
  // into the deck at either end of the stroke.
  const stroke=boot?0:sword?1.98:shield?1.68:arm?.87:1.26;
  const ram=[];
  if(stroke){
    for(let i=0;i<3;i++){
      const sleeve=mount(carriage,'Riser '+i);
      const length=stroke/3+.18;
      solid(sleeve,cylinder,i===1?brass:steel,0,0,-length/2,.26-i*.05,length,.26-i*.05).rotation.x=half;
      ram.push(sleeve);
    }
  }
  const segments=[];
  if(!boot){
    const length=(near-far)/3+.32;
    for(let i=0;i<3;i++){
      const link=mount(base,'Neck slide '+i,x,near,z-.23);
      segments.push(link);
      if(ours){ours.link(link,i,length);continue;}
      solid(link,box,i===1?brass:steel,0,-length/2,0,.46-i*.09,length,.44-i*.09);
      solid(link,box,brass,0,-length+.12,0,.49-i*.09,.14,.47-i*.09);
    }
  }
  bearing(slider,0,0,0,.25,.94);
  // The long-necked shield uses its articulated neck as a spine along
  // the centre of the shield. Its head folds down over the top bezel.
  slider.add(head);
  (shield?base:slider).add(neck);
  neck.scale.setScalar(size);
  neck.position.set(0,shield?1.32:0,shield?-.36:-.18);
  head.scale.setScalar(size);
  head.position.set(0,0,shield?.23:0);
  if(ours){head.position.set(...ours.lie.head);neck.position.set(...ours.lie.neck);}
  root.remove(shadow);
  root.removeFromParent();
  for(const g of [head,jaw,...treads,hull,tail,neck,crest,...guns,...hatch])batch(g,jets);
  const folded=arm?-half:half;
  return t=>{
    const unfold=fade(t,.82,2.24);
    const slide=fade(t,.67,1.95);
    const drift=fade(t,1.74,2.47);
    const offset=(far-near)*(1-slide);
    carriage.position.y=near+offset;
    // (its head's in the middle of it while it's a dinosaur, and out on the shoulder once it's an arm)
    if(ours){
      for(const g of [carriage,...segments])g.position.x=x*slide;
      // (and it comes down into the shoulder, clear of her face)
      head.position.y=ours.lie.head[1]-ours.sink*drift;
      neck.position.y=ours.lie.neck[1]-ours.sink*drift;
      head.position.x=neck.position.x=side*.42*drift;
    }
    const lift=stroke*fade(t,.46,1.06)*(1-fade(t,1.78,2.45));
    slider.position.z=lift;
    ram.forEach((link,i)=>{link.position.z=(i+1)*lift/3;});
    segments.forEach((seg,i)=>{seg.position.y=near+i*offset/3;});
    slider.rotation.x=boot?.1:half*(1-unfold)+.18*unfold;
    head.rotation.y=(u.tool||boot?0:side*(arm?.71:.93))*drift;
    jaw.rotation.x=.1+.55*Math.sin(Math.PI*fade(t,.18,1.41))+.14*Math.exp(-12*Math.abs(t-u.lockTime));
    if(u.station===3)crest.rotation.z=1.46*(1-unfold);
    tail.rotation.x=half-Math.PI*fade(t,.75,1.73);
    for(const [i,{rail,shoe,gun,sign}] of wheels.entries()){
      if(shield)rail.rotation.y=-u.fins[i].rotation.y;
      const shift=fade(t,2.1+i*.12,3.12+i*.1);
      shoe.position.x=sign*((arm?.36:shield?.26:.16)+.44*(1-shift));
      gun.rotation.x=folded+sign*.1*Math.sin(Math.PI*shift)+(arm?-1:1)*Math.PI*fade(t,1.02+i*.1,2.06+i*.1);
      hatch[i].rotation.z=sign*(.23+1.26*fade(t,.51,1.29));
    }
    const jet=fade(t,.39,.69)*(1-fade(t,.82,1.32));
    jets.forEach((m,i)=>{
      m.visible=jet>0;
      m.scale.y=jet*(i%2?.98:1.79)*(1+.12*Math.sin(47*t+i));
      m.position.y=-.58-m.scale.y/2;
    });
  };
}

// Local mechanism degrees of freedom. The arena supplies the rigid root
// pose. At full extension the child joint frames match the solver exactly.
export function unfoldLimb(u,t,parts,turn,title,mine){
  const {frame,body,seat,rider}=u;
  const angle=parts[body][2],side=-Math.sign(u.depth);
  const flip=half*(1-fade(t,1.16,2.44));
  frame.rotation.x=-flip;
  if(u.forearm){
    // Offset hinge: folding through 180 degrees stacks the forearm
    // underneath the upper arm without either surface passing through it.
    const a=Math.PI*(1-fade(t,1.49,2.92));
    const offset=1.13;
    u.forearm.position.set(0,-armSpan[0]-offset*Math.sin(a),offset*(Math.cos(a)-1));
    u.forearm.rotation.x=a+angle-parts[body+1][2];
    u.hand.rotation.x=parts[body+1][2]-parts[body+2][2]+.32*(1-fade(t,2.56,3.27));
    u.plates.forEach((plate,i)=>{
      const f=fade(t,2.31+i*.17,3.21+i*.16);
      plate.rotation.z=side*(-1.36*(1-f)-.42*fade(t,9.07,10.26));
      plate.rotation.y=side*.24*(1-f);
    });
  }
  if(u.end)u.end.rotation.x=angle-parts[body+1][2]+half*(1-fade(t,1.16,2.44));
  if(u.tool){
    if(u.blade){
      const raise=.91*fade(t,11.41,12.18);
      const present=(.32+.71*u.dock-raise)*fade(t,2.79,3.63);
      u.travel.rotation.set(0,u.travel.rotation.y*(1-u.dock),
        T.MathUtils.lerp(present,angle-half,title?0:turn/half),'YXZ');
      u.blade.rotation.x=-Math.PI*(1-fade(t,1.33,2.86));
      u.tip.rotation.x=Math.PI*(1-fade(t,2.05,3.36));
      seat.rotation.z=-u.travel.rotation.z;
    }else{
      u.face.rotation.y=-.68*turn/half;
      u.aim.visible=mine && !title && t>=15;
      u.shaft.rotation.x=half+1.31*(1-fade(t,1.26,2.38));
    }
    u.fins.forEach((fin,i)=>{
      const f=1-fade(t,1.64+i*.17,2.92+i*.17);
      const sign=i?1:-1;
      if(u.blade)fin.rotation.z=sign*1.52*f;
      else fin.rotation.y=sign*.91*f;
    });
  }
  // The cradle rotates on trunnions to keep the pilot upright as the
  // hull pitches. It never exchanges cabins with a different mesh.
  seat.rotation.x=flip;
  seat.updateWorldMatrix(true,false);
  u.travel.worldToLocal(seat.getWorldPosition(rider.position));
  rider.rotation.set(0,u.face?.rotation.y??0,seat.rotation.z,'YXZ');
}
