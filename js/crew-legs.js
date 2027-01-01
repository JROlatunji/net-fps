// Bridezilla's empty leg seats, played by bots that act like good crew.
// They only ever send the same stick inputs a guest could: lift, plant,
// swing forward, push back. Nothing here moves the body directly.
//
// A person on a leg sets the rhythm. Lifting a knee (or swinging a hip
// forward) makes that leg the stepping leg: its empty seats lift the boot
// and reach, and the other leg's empty seats stand on it, with the hip
// pushing the body back over the boot whenever it leans. Planting (or
// pushing back) hands the step to the other leg. On the jump call the
// empty seats copy the person's bend and straighten instead.
import {axis,followKnee} from './limbs.js';

const legs=[[3,6],[4,7]];
const hold=20;
export const tune={speed:0,th:.04,still:.7,reach:0,lift:35,delay:10};
const knee={bend:1,straight:2},hip={forward:2,back:1};

// What a person's leg stick says: 1 step with this leg, -1 stand on it.
function call(inputs,seat){
  if(seat===3||seat===4)return inputs[seat]&1?1:inputs[seat]&2?-1:0;
  return axis(inputs[seat])>0?1:axis(inputs[seat])<0?-1:0;
}

export function crewLegs(sim,inputs,occupied,jump=false){
  const c=sim.crew??={swing:-1,since:0,quiet:0};
  const empty=i=>!(occupied & (1<<i));
  const set=(i,v)=>{if(empty(i))inputs[i]=v;};
  const people=[3,4,6,7].filter(i=>!empty(i));
  const leader=people.find(i=>call(inputs,i)) ?? -1;
  const a=Math.atan2(Math.sin(sim.torso.getAngle()),Math.cos(sim.torso.getAngle()));
  const lean=a+.25*sim.torso.getAngularVelocity()-tune.speed*sim.torso.getLinearVelocity().x;
  const stand=([k,h])=>{
    set(k,knee.straight);
    set(h,lean>tune.th?hip.forward:lean<-tune.th?hip.back:0);
  };

  if(jump && leader>=0){
    // Crouch with the person and straighten with them.
    const down=call(inputs,leader)>0;
    for(const [k,h] of legs){
      set(k,down?knee.bend:knee.straight);
      set(h,down?hip.forward:0);
    }
    c.swing=-1;
    return inputs;
  }
  if(leader>=0){
    c.quiet=0;
    const mine=legs.findIndex(l=>l.includes(leader));
    const swing=call(inputs,leader)>0?mine:1-mine;
    if(swing!==c.swing){c.swing=swing;c.since=0;}
  }else if(++c.quiet>hold)c.swing=-1;
  c.since++;
  // Nobody stepping and standing straight: everyone lets go, and she
  // stands like a statue. Tipping, the crew catches her with the hips.
  if(c.swing<0 && leader<0 && Math.abs(lean)<tune.still){
    for(const [k,h] of legs){set(k,0);set(h,0);}
    return inputs;
  }
  // When the person plants, the other leg waits a beat for that boot to
  // take her weight, then lifts. A leg that isn't stepping stands, and its
  // hip keeps her upright.
  c.tick=(c.tick??0)+1;
  c.was??=[false,false];
  c.reach??=[0,0];
  legs.forEach((leg,n)=>{
    const [k,h]=leg;
    const raised=n===c.swing && (empty(k)?c.since>=tune.delay && c.since<tune.delay+tune.lift:!!(inputs[k]&1));
    if(c.was[n] && !raised)c.reach[n]=c.tick+tune.reach;
    c.was[n]=raised;
    if(raised){
      set(k,knee.bend);
      set(h,hip.forward);
    }else if(c.tick<c.reach[n]){
      set(k,knee.straight);
      set(h,hip.forward);
    }else stand(leg);
  });
  return inputs;
}

// Shared by practice and the room host. Each piloted leg sets its own
// rhythm. Only an entirely empty opposite leg follows that rhythm.
export function bridePartners(sim,inputs,occupied){
  for(let i=0;i<8;i++)if(!(occupied & (1<<i)))inputs[i]=0;
  if(sim.down)return;
  const state=sim.enemy?.state;
  if(state?.special==='whip' && !state.jumped && legs.some(pair=>pair.some(i=>occupied & (1<<i)))){
    crewLegs(sim,inputs,occupied,true);
    return;
  }
  let drivers=occupied;
  for(const [k,h] of legs){
    if((occupied & (1<<h)) && !(occupied & (1<<k))){
      inputs[k]=inputs[h]&2?9:inputs[h]&1?2:0;
      drivers|=1<<k;
    }
  }
  for(const [k] of legs)if(drivers & (1<<k))followKnee(inputs,drivers,k);
}
