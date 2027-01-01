// Shared timing for the host and the warning marks on each screen.
import {Vec2} from 'planck';
import {radians} from './limbs.js';
import {spring} from './ragdoll.js';

export const warnings={beam:5,blast:5,whip:4};
export const radius=2.4;
export const jumpWindow=1;
// Held much longer than this, a crouch tips her back off her boots.
export const crouch=2;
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
  // With no leg pilots, the crew must agree on a direction and hold it.
  const pose=s.legCrew?inputs:Array(8).fill(0);
  if(s.special==='blast'){
    if(s.legCrew)return inputs;
    const dir=agrees(a=>Math.cos(a)>.65)?1:agrees(a=>Math.cos(a)<-.65)?-1:0;
    // Keep the pilots' aim. Alternate lift and plant, reversing the
    // thigh swing to step backwards. Releasing the call stops both legs.
    if(dir && s.left>0){
      const lift=Math.floor(s.age/.6)%2===1;
      inputs[3]=lift?1:2;
      inputs[4]=lift?2:1;
      inputs[6]=lift===(dir>0)?2:1;
      inputs[7]=lift===(dir>0)?1:2;
    }
    return inputs;
  }else{
    // Nobody shoves her into the air. The leg crew has to crouch and
    // straighten together; a late knee leaves a boot down or tips her.
    const knees=[7,10].map(m=>sim.motors[m].j.getJointAngle());
    s.queued=knees.every(a=>a<spring.deep);
    if(!s.legCrew && s.left>0 && !s.jumped){
      // Without leg pilots the bots crouch, and everyone pointing up
      // during the last second tells them when to straighten.
      if(s.left<=jumpWindow)for(const i of pilots)
        if(inputs[i]>=16 && Math.sin(radians(inputs[i]))>.7)s.jumpVotes|=1<<i;
      // The bots time the push so she's at her highest as the tail arrives.
      const go=!!pilots.length && pilots.every(i=>s.jumpVotes & (1<<i)) && s.left<=.85;
      if(go || s.left<=crouch)for(const [knee,hip] of [[3,6],[4,7]]){
        pose[knee]=go?2:1;
        pose[hip]=go?0:2;
      }
    }
    if(!sim.footContacts().some(Boolean) && [9,12].every(i=>sim.parts[i].getPosition().y>2.18))s.jumped=true;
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
