// The boss shares the arena's *pivots*, including both independent weapon
// shafts. Each moving hard surface is cut in its own joint's local space.
import {bridalArm} from './bridal-arm.js';
import {bridalShin,bridalThigh} from './bridal-leg.js';
import {bridalShield,bridalSword} from './bridal-gear.js';

const ink=0x171431, wine=0x49122f, satin=0xfff5df, lilac=0x998cba;
const ruby=0xd40845, blush=0xff6c81, gold=0xffab32, brass=0x97410e;
const light=0xffe999, cyan=0x56fcff, blue=0x296699, steel=0x514a71;
const sides=[-1,1];

function stone(b,x,y,z,r,h,c=ruby) {
  const diamond=k=>[[x,y+h*k],[x+r*k,y],[x,y-h*k],[x-r*k,y]];
  b.plate(gold,brass,z,.09,diamond(1));
  b.plate(c,wine,z+.09,.12,diamond(.78));
  b.tri([x,y+.57*h,z+.216],[x-.44*r,y,z+.216],[x,y-.1*h,z+.216],blush);
}

// A split heart in a setting of swept gold feathers, repeated on the shield.
function heart(b,y,z,r){
  for(const s of sides){
    const cut=k=>[[0,y-.81*k],[.77*k,y-.06*k],[.86*k,y+.35*k],
      [.57*k,y+.66*k],[.24*k,y+.63*k],[0,y+.4*k]];
    b.plate(light,brass,z,.15,cut(r),s);
    b.plate(ruby,wine,z+.15,.14,cut(.82*r),s);
    b.tri([0,y+.26*r,z+.295],[s*.49*r,y+.38*r,z+.295],[0,y-.48*r,z+.38],s>0?0xff2450:0xa60033);
  }
}

function torso(b){
  b.hull(ink,[-2.68,1.42,.75],[-2.13,1.8,1.03,0,0,wine],[-1.14,1.16,.79],[-.25,1.48,.93,0,0,steel],[1,2.51,1.14],[1.85,2.04,.93],[2.48,.68,.65,0,0,gold]);
  for(let i=0;i<3;i++){
    const y=-1.5+i*.44,w=1.22+i*.15;
    b.hull(wine,[y,w-.12,.84],[y+.13,w,.99,0,0,gold],[y+.44,w+.12,1.04,0,0,satin]);
  }
  b.hull(ruby,[-1.98,1.56,1.03],[-1.78,1.77,1.1,0,0,gold],[-1.32,1.55,1.03]);
  b.hull(satin,[-.53,1.18,.97],[.22,2.24,1.2,0,0,lilac],[1.42,2.57,1.17],[1.86,1.66,.95,0,0,gold]);
  for(const s of sides){
    b.plate(satin,lilac,1.08,.26,[[0,-.86],[1.97,.12],[2.63,1.8],[1.08,1.45],[0,.8]],s);
    b.plate(gold,brass,1.35,.16,[[.12,-.46],[1.88,.41],[2.71,1.7],[1.33,1.21]],s);
    b.plate(wine,ruby,1.52,.08,[[.53,.05],[1.85,.67],[2.15,1.21],[1.16,.89]],s);
    b.plate(satin,gold,1.49,.19,[[.33,.78],[2.56,1.49],[1.84,1.86],[.37,1.14]],s);
    b.plate(gold,brass,1.06,.11,[[.03,-2.13],[1.74,-1.61],[1.38,-1.38],[.03,-1.79]],s);
    b.plate(ruby,wine,-1.52,.31,[[0,-1.47],[1.94,-.67],[2.39,-1.86],[1.65,-2.38],[0,-1.79]],s);
  }
  heart(b,.65,1.69,1.14);
  stone(b,0,-1.68,1.19,.46,.52);
}

function sit(u,body,depth){
  Object.assign(u,{tool:body===14?'sword':'shield',body,depth});
}

export function bridalRig({root,units,unit,group,build,lambert}){
  const core=unit('Heart',0,3,.8);
  core.pilot=null;
  build(core.frame,torso);
  const parts=[
    [1,'Sword',0,1.53,.63],[2,'Shield',0,.14,.72],
    [3,'Right knee',0,-.85,1.11],[4,'Left knee',0,-.85,1.11],
    [0,'Right arm',-.18,.12,1.55],[5,'Left arm',.18,.12,1.55],
    [6,'Right hip',0,-1.05,1.02],[7,'Left hip',0,-1.05,1.02]
  ];
  for(const [station,label,x,y,z] of parts){
    const u=unit(label,x,y,z,station);
    const s=[0,1,3,6].includes(station)?-1:1;
    const arm=station===0||station===5;
    u.size=station>=6?.9:1;
    u.plates=[];u.guards=[];
    if(station===1){bridalSword(u,lambert);sit(u,14,3.02);continue;}
    if(station===2){bridalShield(u,lambert,build);sit(u,16,-3.02);continue;}
    u.depth=-s*(arm?3.02:1.07);
    u.body=({0:1,5:4,6:7,7:10,3:8,4:11})[station];
    (arm?bridalArm:station>=6?bridalThigh:bridalShin)(u,s,lambert);
  }
  return {root,units,build};
}
