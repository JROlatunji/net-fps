// Shared timing for the host and the warning marks on each screen.
import {Vec2} from 'planck';
import {heading,radians} from './limbs.js';

export const warnings={beam:5,blast:5,whip:4};
export const radius=2.4;
export const jumpWindow=1;
const legs=[6,7,3,4];

// Read the leg crew's existing sticks. Without a leg pilot the other
// seats can call the same manoeuvre for the bots.
export function manoeuvre(sim,inputs,occupied){
  const s=sim.enemy.state;
  if(!['blast','whip'].includes(s.special) || sim.down || sim.recovery)return inputs;
  const voters=legs.filter(n=>occupied & (1<<n));
  s.legCrew=voters.length>0;
  const pilots=voters.length?voters:inputs.map((_,i)=>i).filter(i=>occupied & (1<<i));
  const agrees=test=>pilots.length && pilots.every(i=>inputs[i]>=16 && test(radians(inputs[i])));
  // Human legs use the same lift/plant cycle as ordinary movement.
  // Only the fallback crew without leg pilots needs an automatic dodge.
  const pose=s.legCrew?inputs:Array(8).fill(0);
  if(s.special==='blast'){
    if(s.legCrew)return inputs;
    const dir=agrees(a=>Math.cos(a)>.65)?1:agrees(a=>Math.cos(a)<-.65)?-1:0;
    if(dir && s.left>0){
      const lift=Math.floor(s.age*4.5)%2===0;
      pose[6]=heading(lift?-90+45*dir:-90);
      pose[3]=heading(lift?-90-35*dir:-83);
    }
  }else if(s.left>0 && s.left<=jumpWindow && !s.jumped){
    // A tap counts for this telegraph even if another pilot taps later.
    for(const i of pilots){
      const up=s.legCrew?inputs[i] & (i>=6?2:1):inputs[i]>=16 && Math.sin(radians(inputs[i]))>.7;
      if(up)s.jumpVotes|=1<<i;
    }
    s.queued=!!pilots.length && pilots.every(i=>s.jumpVotes & (1<<i));
    if(s.queued && s.left<=.5 && sim.footContacts().some(Boolean)){
      for(const b of sim.parts)b.applyLinearImpulse(Vec2(0,b.getMass()*6.8),b.getWorldCenter(),true);
      s.jumped=true;
    }
  }
  return pose;
}

// Resolve against the world-space charge and the actual boot heights.
// A jump alone cannot escape the column. A shield cannot stop a trip.
export function impact(s,sim){
  if(s.special==='beam')return s.locked;
  if(s.special==='blast')return Math.abs(sim.torso.getPosition().x-s.mark)>radius;
  if(s.special!=='whip')throw Error('Unknown Yog attack '+s.special);
  const boots=[sim.parts[9],sim.parts[12]];
  if(!sim.down && !sim.recovery && !sim.footContacts().some(Boolean) && boots.every(b=>b.getPosition().y>2.18))return true;
  for(const b of boots)b.applyLinearImpulse(Vec2(-180,32),b.getWorldCenter(),true);
  sim.torso.applyLinearImpulse(Vec2(220,0),sim.torso.getWorldPoint(Vec2(0,3)),true);
  sim.torso.applyAngularImpulse(-1400,true);
  return false;
}
