// Shared timing for the host and the warning marks on each screen.
import {Vec2} from 'planck';
import {heading,radians} from './limbs.js';

export const warnings={beam:5,blast:5,whip:4};
export const radius=2.4;
export const jumpWindow=1.5;
const legs=[6,7,3,4];

// Leg pilots steer a shared stride. Keep the raw stick inputs for the
// crew display and drive the motors with a separate pose.
export function manoeuvre(sim,inputs,occupied){
  const s=sim.enemy.state;
  if(sim.down || sim.recovery)return inputs;
  const voters=legs.filter(n=>occupied & (1<<n));
  s.legCrew=voters.length>0;
  const open=s.phase==='open';
  // Assist balance and brake through planted boots, never in midair.
  if((open || s.special==='blast' || s.phase==='reel') && sim.footContacts().some(Boolean)){
    const body=sim.torso;
    const tilt=Math.atan2(Math.sin(body.getAngle()),Math.cos(body.getAngle()));
    body.applyTorque(-8500*tilt-2250*body.getAngularVelocity(),true);
    const speed=s.stride*2.8;
    body.applyForceToCenter(Vec2(390*(speed-body.getLinearVelocity().x),0),true);
  }
  const dodge=s.special==='blast' || s.special==='whip';
  const pilots=s.legCrew?voters:inputs.map((_,i)=>i).filter(i=>occupied & (1<<i));
  const pose=dodge && !s.legCrew?Array(8).fill(0):inputs.slice();
  for(const i of legs)pose[i]=0;
  if(open || (s.special==='blast' && s.left>0)){
    // Idle seats abstain. Opposite commands cancel. Plant automatically
    // once safely outside the blast or at sword range.
    let vote=0;
    for(const i of pilots){
      if(inputs[i]<16)continue;
      const x=Math.cos(radians(inputs[i]));
      if(Math.abs(x)>.6)vote+=Math.sign(x);
    }
    const dir=open && !s.legCrew?Math.sign(s.distance):Math.sign(vote);
    const walk=open?s.distance*dir>1.6:(s.position-s.mark)*dir<radius+.65;
    if(dir && walk){
      if(s.stride!==dir)s.stepStart=s.age;
      s.stride=dir;
      const cycle=(s.age-s.stepStart)*Math.PI*1.8;
      for(const hip of [6,7]){
        const phase=cycle+(hip===6?0:Math.PI);
        const swing=-dir*9*Math.cos(phase);
        const bend=7+18*Math.max(0,Math.sin(phase));
        pose[hip]=heading(-90+swing+bend);
        pose[hip-3]=heading(-90+swing-bend);
      }
    }else s.stride=0;
  }else if(s.special==='whip' && s.left>0 && s.left<=jumpWindow && !s.jumped){
    // Remember each tap so pilots can jump together across network delay.
    for(const i of pilots){
      if(inputs[i]>=16 && Math.sin(radians(inputs[i]))>.65)s.jumpVotes|=1<<i;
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
