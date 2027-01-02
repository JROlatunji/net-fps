// The boss shares the arena's *pivots*, including both independent weapon
// shafts. Each moving hard surface is cut in its own joint's local space.
import {bridalArm} from './bridal-arm.js';
import {armSpan, legSpan, shieldHeight, shieldOffset} from './limbs.js';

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

function shoulder(b,s){
  b.hull(ink,[-3.45,.46,.47],[-2.75,.53,.59,0,0,steel],[-2.43,.6,.63],[-.49,.84,.83],[.53,.72,.77]);
  b.hull(satin,[-2.77,.63,.63],[-2.57,.79,.78,0,0,gold],[-1.41,.84,.82],[-.75,.66,.66,0,0,lilac]);
  b.hull(wine,[-1.25,.99,.97],[-.93,1.33,1.17,s*.14,0,gold],[.27,1.47,1.25,s*.26,0,satin],[1,1.06,.97,s*.39,0,lilac]);
  b.plate(satin,gold,1.1,.33,[[-.85,.82],[.63,1.48],[2.18,.99],[1.55,-.74],[.16,-1.43],[-.84,-.67]],s);
  b.plate(ruby,wine,1.41,.07,[[.82,.82],[1.97,.97],[1.41,-.35],[.71,-.84]],s);
  for(let i=0;i<3;i++){
    const y=-.82-i*.39;
    b.plate(satin,gold,1.11-i*.03,.14,[[.57,y],[1.75,y+.46],[1.6,y+.12],[.57,y-.37]],s);
  }
}

function lower(b,arm){
  const len=arm?armSpan[1]:legSpan[1];
  b.hull(ink,[-len,.52,.5],[-len+.71,.63,.7,0,0,steel],[-1.1,.67,.72],[.32,.52,.58]);
  b.hull(lilac,[-len+.18,.75,.71],[-len+.45,.86,.81,0,0,gold],[-1.29,.98,.92,0,0,satin],[-.49,.83,.84],[.08,.73,.69,0,0,gold]);
  for(const s of sides){
    b.plate(satin,lilac,.8,.22,[[0,-len+.37],[.81,-len+.67],[1.03,-1.01],[.6,-.33],[0,-1.08]],s);
    b.plate(ruby,wine,1.02,.09,[[.06,-len+.64],[.58,-len+1.03],[.84,-1.61],[.28,-2.1]],s);
    b.plate(light,gold,1.09,.06,[[.07,-len+.82],[.57,-len+1.37],[.7,-1.94],[.24,-2.45]],s);
  }
  if(arm){
    b.plate(satin,gold,.82,.38,[[0,.5],[.98,-.46],[0,-2.34],[-.98,-.46]]);
    stone(b,0,-.74,1.23,.52,.93);
  }else{
    b.plate(satin,gold,.72,.36,[[0,.81],[1,.21],[.64,-.6],[-.64,-.6],[-1,.21]]);
    stone(b,0,.14,1.12,.31,.48);
    stone(b,0,-2.88,1.13,.21,.47);
  }
}

function boot(b){
  b.hull(ink,[-1.31,1.01,2.05,0,.65],[-1.1,1.04,2.05,0,.65,0x372641],[-.94,1.04,2.05,0,.65,gold],[-.59,.97,1.88,0,.55,ruby],[-.31,.93,1.23,0,.27,satin],[.18,.59,.74]);
  for(const s of sides){
    b.plate(satin,gold,2.32,.32,[[0,-.44],[.91,-.69],[.75,-.98],[0,-1.07]],s);
    for(let i=0;i<3;i++)b.plate(gold,brass,1.72-i*.29,.09,[[0,-.39+i*.15],[.72,-.67+i*.15],[.55,-.73+i*.15],[0,-.53+i*.15]],s);
  }
}

function fist(b,s){
  b.hull(ink,[-1.31,.62,.55],[-1,.74,.65,0,0,steel],[-.14,.78,.63],[.15,.56,.52,0,0,gold]);
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.37;
    b.hull(steel,[-1.36,.15,.41,x,.19],[-1.12,.17,.55,x,.33,ink],[-.8,.16,.51,x,.42,satin],[-.41,.16,.42,x,.38,lilac]);
  }
  b.hull(ink,[-1,.23,.29,-s*.52,.83],[-.42,.28,.34,-s*.65,.65,steel],[-.16,.19,.24,-s*.7,.32,gold]);
}

function gear(u,sword,group,build){
  u.tool=sword?'sword':'shield';
  u.body=sword?14:16;
  u.depth=sword?3.02:-3.02;
  const face=u.face=group(u.frame,0,0,sword?0:shieldOffset);
  face.add(u.seat);
  if(sword){
    build(face,b=>{
      b.hull(ink,[-2.58,.1,.1],[-2.14,.38,.38,0,0,gold],[-1.87,.22,.22],[1.41,.22,.22]);
      for(let i=0;i<9;i++)b.hull(gold,[-1.75+.31*i,.24,.24],[-1.67+.31*i,.24,.24]);
      b.plate(wine,gold,0,.38,[[0,.34],[1.11,1.41],[0,2.48],[-1.11,1.41]]);
    });
    // Both blade halves close around the handle like a folding ruler.
    // Offset pivot pins leave clearance for the spines when stowed.
    u.blade=group(face,0,1.72,-.38);
    u.tip=group(u.blade,0,2.8,.68);
    build(u.blade,b=>{
      b.hull(blue,[0,.48,.18,0,.38],[.83,.74,.2,0,.38,gold],[2.8,.53,.15,0,.38,lilac]);
      for(const s of sides){
        b.plate(0xbeffff,blue,.57,.055,[[0,.5],[.57,.91],[.43,2.8],[0,2.8]],s);
        b.plate(satin,gold,.62,.07,[[0,.04],[.96,1.11],[.41,.96],[0,1.88]],s);
      }
      stone(b,0,.79,.69,.32,.51);
    });
    build(u.tip,b=>{
      b.hull(lilac,[0,.53,.15,0,-.3],[1.63,.36,.11,0,-.3],[2.68,.001,.001,0,-.3,satin]);
      for(const s of sides)b.plate(0xbeffff,blue,-.11,.055,[[0,0],[.43,0],[.28,1.41],[0,2.56]],s);
    });
    build(u.blade,b=>b.plate(cyan,light,.643,.04,[[0,1.74],[.14,2.1],[.1,2.8],[-.1,2.8],[-.14,2.1]]),true);
    build(u.tip,b=>b.plate(cyan,light,-.037,.04,[[.1,0],[0,2.13],[-.1,0]]),true);
    for(const base of [u.blade,u.tip]){
      // Hinge cheeks bridge the offset between the pin and the cutting edge.
      build(base,b=>{
        for(const s of sides)b.hull(steel,[-.1,.1,.26,s*.32,base===u.tip?-.15:.19],
          [.16,.1,.26,s*.32,base===u.tip?-.15:.19]);
      });
      const pin=group(base);
      pin.rotation.z=Math.PI/2;
      build(pin,b=>b.hull(gold,[-.59,.17,.17],[.59,.17,.17]));
    }
  }else{
    const shaft=u.shaft=group(u.frame,0,0,shieldOffset);
    build(shaft,b=>b.hull(steel,[-1.85-shieldOffset,.22,.22],[-.38,.24,.24],[0,.64,.64,0,0,gold]));
    u.aim=group(u.frame,0,0,shieldOffset+1.85);
    u.aim.rotation.y=-Math.PI/2;
    build(u.aim,b=>{
      for(const x of [0,.8])for(const d of sides)
        b.plate(cyan,ink,0,.08,[[x-.3,.82*d],[x+.1,.82*d],[x+.86,0],[x+.28,0]]);
    },true);
    build(face,b=>{
      b.hull(wine,[-shieldHeight/2,.05,.06],[-1.04,.89,.36],[2.72,.88,.36],[shieldHeight/2,.1,.12,0,0,gold]);
      b.plate(gold,brass,.32,.17,[[0,3.91],[.88,2.45],[0,-3.95],[-.88,2.45]]);
      heart(b,1.85,.55,1.02);
      stone(b,0,-1.62,.52,.47,.88);
    });
  }
  u.fins=sides.map(s=>{
    const wing=group(face,s*(sword?.42:.06),sword?1.26:0,0);
    build(wing,b=>{
      if(sword){
        b.plate(gold,brass,-.36,.64,[[-.31,-.33],[1.84,-.02],[2.47,1.07],[.71,.47],[-.19,.77]],s);
        b.plate(satin,ruby,.28,.11,[[.3,0],[1.82,.19],[2.21,.87],[.52,.32]],s);
      }else{
        b.plate(gold,brass,-.31,.57,[[0,-4.04],[2.93,-.64],[3.28,2.07],[0,4.06]],s);
        b.plate(satin,lilac,.26,.14,[[.14,-3.48],[2.69,-.45],[2.98,1.96],[.14,3.72]],s);
        b.plate(wine,ruby,.4,.09,[[.34,-2.99],[2.37,-.43],[2.77,1.84],[.35,3.29]],s);
        for(let i=0;i<3;i++){
          const y=1.4-.85*i;
          b.plate(satin,gold,.5,.13,[[.53,y-.53],[2.51-i*.17,y+.33],[2.21-i*.17,y-.28],[.63,y-1.28]],s);
        }
        stone(b,s*1.45,1.86,.51,.34,.61);
      }
    });
    return wing;
  });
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
    if(station===1||station===2){
      gear(u,station===1,group,build);
      continue;
    }
    u.depth=-s*(arm?3.02:1.07);
    u.body=({0:1,5:4,6:7,7:10,3:8,4:11})[station];
    if(station===0){ // (the first to be made again in the game's own look: bridal-arm.js)
      bridalArm(u,s,lambert);
      continue;
    }
    if(arm){
      build(u.frame,b=>shoulder(b,s));
      u.forearm=group(u.frame,0,-armSpan[0]);
      build(u.forearm,b=>lower(b,true));
      // Opposed knuckles carry the offset elbow pin. They meet at
      // exactly the same axis for every value of the fold angle.
      for(const base of [u.frame,u.forearm]){
        const upper=base===u.frame;
        const knuckle=group(base,0,upper?-armSpan[0]:0,-1.13);
        build(knuckle,b=>{
          for(const d of sides)
            b.hull(steel,[-.32,.14,.63,d*(upper?.43:.72),.49],[.32,.14,.63,d*(upper?.43:.72),.49]);
        });
        if(upper){
          const pin=group(knuckle);
          pin.rotation.z=Math.PI/2;
          build(pin,b=>b.hull(gold,[-.96,.28,.28],[.96,.28,.28]));
        }
      }
      u.hand=group(u.forearm,0,-armSpan[1]);
      build(u.hand,b=>fist(b,s));
    }else if(station>=6){
      build(u.frame,b=>{
        b.hull(ink,[-legSpan[0],.54,.53],[-2.46,.67,.68,0,0,steel],[-.28,.76,.76],[.22,.6,.6]);
        b.hull(satin,[-3.13,.63,.7],[-2.91,.8,.81,0,0,gold],[-1.91,.91,.92],[-.54,.88,.86,0,0,lilac]);
        b.plate(wine,gold,.85,.18,[[0,-3.34],[.71,-2.21],[0,-1.39],[-.71,-2.21]]);
        stone(b,0,-2.52,1.06,.24,.43);
      });
    }else{
      build(u.frame,b=>lower(b,false));
      u.end=group(u.frame,0,-legSpan[1]);
      build(u.end,boot);
    }
    u.axle=group(u.frame,0,arm?-armSpan[0]:station>=6?-legSpan[0]:-legSpan[1]);
    const pin=group(u.axle);
    pin.rotation.z=Math.PI/2;
    build(pin,b=>{
      b.hull(ink,[-.91,.51,.51],[.91,.51,.51]);
      for(const d of sides){
        b.hull(gold,[d*.9,.44,.44],[d*.96,.44,.44],[d*.99,.31,.31,0,0,brass]);
        b.hull(ruby,[d,.24,.24],[d*1.03,.21,.21]);
      }
    });
    if(arm){
      // Collapsible, overlapping pauldrons on either side of the shoulder bearing.
      u.plates=[0,1].map(i=>{
        const wing=group(u.frame,s*.49,.45-i*.43,-.34-i*.12);
        build(wing,b=>{
          b.plate(satin,gold,-.37,.54,[[0,-.46],[1.73,-.16],[3.04-i*.36,1.99-i*.53],[.41,1.12]],s);
          b.plate(ruby,wine,.18,.08,[[.34,.11],[1.64,.36],[2.76-i*.36,1.72-i*.52],[.93,.74]],s);
          b.plate(light,brass,.27,.04,[[.43,.4],[1.27,.61],[2.42-i*.34,1.41-i*.47],[1.45,.93]],s);
        });
        return wing;
      });
    }
  }
  return {root,units,build};
}
