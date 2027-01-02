// Each vehicle is the folded limb itself. The dinosaur (dinotank.js) is bolted
// onto that hierarchy once, in metres, and never changes parents or size.
import * as T from 'three';
import {dinotank} from './dinotank.js';
import {armSpan} from './limbs.js';
import {DARK,GOLD,IRON,TRIM,across,ahead} from './bridal-forge.js';

const fade=T.MathUtils.smoothstep;
const half=Math.PI/2;
function mount(parent,name,x=0,y=0,z=0){
  const g=new T.Group();
  g.name=name;
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}

// All positions below are local to the joint that will carry the part
// during play. lie: where this one's own things go (dinotank.js).
export function tankFold(u){
  const {make}=u;
  const ours=dinotank(u);
  const {root,head,jaw,treads,hull,tail,neck,guns,jets,hatch,crest,lie,size}=ours;
  const side=-Math.sign(u.depth);
  const arm=!!u.forearm, boot=!!u.end, sword=!!u.blade, shield=u.tool==='shield';
  const deck=u.face??u.frame;
  for(const jet of jets)jet.userData.exhaust=true;
  const shell=mount(deck,'Chassis');
  // The tank belly is the rear casing of the limb. Its turret faces
  // outwards from the back. The split lids move with the breech.
  shell.add(hull);
  hull.rotation.x=-half;
  hull.scale.setScalar(arm?.66:shield?.81:.58);
  hull.position.set(0,arm?-1.3:u.tool?0:-1.78,arm?-.13:u.tool?-.17:-.14);
  shell.add(tail);
  tail.position.set(0,...lie.tail);
  // What stands up along its back folds down round the limb.
  if(crest.children.length){
    shell.add(crest);
    crest.position.set(0,...lie.crest);
  }
  const wheels=[];
  for(let i=0;i<2;i++){
    const sign=i?1:-1;
    // The tracks are fixed to the forearm on the arm vehicles, and to
    // folding sponsons on the other six. The pins stay in their sockets.
    const base=arm?u.forearm:shield?u.fins[i]:deck;
    const y=arm?-1.82:u.tool?.05:-1.85;
    const rail=mount(base,'Tread rail '+i,sign*(shield?2.67:arm?.89:.68),y,arm?.97:shield?-.62:-1.27);
    const bogie=treads[i];
    bogie.scale.setScalar(arm?.86:boot?.73:.68);
    bogie.rotation.x=arm?-half:half;
    const shoe=mount(rail,'Slide '+i);
    // Tie the slide to the casing even at the outer limit of its travel.
    make(rail,f=>{
      f.box(0,0,arm?-.26:.32,.48,.55,arm?.73:.87,IRON).box(sign*.24,0,0,.79,.48,.39,IRON);
      ours.haunch?.(f,sign);
    });
    make(shoe,f=>f.box(-sign*.32,0,0,.95,.27,.24,GOLD));
    shoe.add(bogie);
    const gun=guns[i];
    rail.add(gun);
    gun.position.set(sign*(sword?.3:.17),arm?1.14:-1.08,arm?-.67:.53);
    gun.scale.setScalar(arm?.73:.6);
    wheels.push({rail,shoe,gun,sign});
  }
  // A three-stage telescopic carriage retracts the animal's neck along
  // the deck. Its overlapping steel channels keep the head connected.
  const base=boot?u.end:deck;
  const near=arm?1.1:boot?-.49:sword?2.47:shield?2.95:-.35;
  const far=arm?-3.93:boot?near:sword?-2.3:shield?-2.2:-3.5;
  const x=arm?side*1.04:u.tool||boot?0:side*.65;
  const z=arm?1.18:boot?1.67:sword?.51:shield?.65:.8;
  const carriage=mount(base,'Neck carriage',x,near,z);
  const slider=mount(carriage,'Neck pivot');
  // Lift over the cockpit before retracting the head. The ram slides
  // into the deck at either end of the stroke.
  const stroke=boot?0:sword?1.98:shield?1.68:arm?.87:1.26;
  const ram=[];
  if(stroke){
    for(let i=0;i<3;i++){
      const sleeve=mount(carriage,'Riser '+i);
      const length=stroke/3+.18,r=.26-i*.05;
      make(sleeve,f=>ahead(f,[[-length,r,r],[0,r,r]],6,i===1?GOLD:IRON));
      ram.push(sleeve);
    }
  }
  const segments=[];
  if(!boot){
    const length=(near-far)/3+.32;
    for(let i=0;i<3;i++){
      const link=mount(base,'Neck slide '+i,x,near,z-.23);
      const w=.48-i*.09;
      make(link,f=>f.box(0,-length/2,0,w,length,.3,i===1?GOLD:IRON,i===1?TRIM:DARK).box(0,-length+.1,0,w*1.2,.18,.4,TRIM));
      segments.push(link);
    }
  }
  make(slider,f=>across(f,[[-.47,.2,GOLD],[-.4,.25,IRON],[.4,.25,GOLD],[.47,.2]],6));
  slider.add(head);
  slider.add(neck);
  for(const g of [head,neck])g.scale.setScalar(size);
  root.removeFromParent();
  const folded=arm?-half:half;
  return t=>{
    const unfold=fade(t,.82,2.24);
    const slide=fade(t,.67,1.95);
    const drift=fade(t,1.74,2.47);
    const offset=(far-near)*(1-slide);
    carriage.position.y=near+offset;
    // (its head's in the middle of it while it's a dinosaur, and off to the
    // side of the cockpit, and lower, once it's a limb)
    for(const g of [carriage,...segments])g.position.x=x*slide;
    for(const [g,at] of [[head,lie.head],[neck,lie.neck]])
      g.position.set((u.tool||boot?0:side*lie.out*drift),at[0]-lie.sink*drift,at[1]);
    const lift=stroke*fade(t,.46,1.06)*(1-fade(t,1.78,2.45));
    slider.position.z=lift;
    ram.forEach((link,i)=>{link.position.z=(i+1)*lift/3;});
    segments.forEach((seg,i)=>{seg.position.y=near+i*offset/3;});
    slider.rotation.x=boot?.1:half*(1-unfold)+.18*unfold;
    head.rotation.y=(u.tool||boot?0:side*(arm?.71:.93))*drift;
    jaw.rotation.x=.1+.55*Math.sin(Math.PI*fade(t,.18,1.41))+.14*Math.exp(-12*Math.abs(t-u.lockTime));
    tail.rotation.x=half-Math.PI*fade(t,1.15,2.1); // (once it is high enough to clear the ground)
    ours.move?.({unfold,drift,t});
    if(u.bib)u.bib.rotation.x=half*fade(t,.7,1.42);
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
    // (drawn up inside the forearm till it's wanted)
    u.hand.position.y=-armSpan[1]+1.3*(1-fade(t,2.5,3.2));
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
