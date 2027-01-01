// Work entirely through the same motors as the crew. Keep the direction
// of the fall until the push is complete, even if the body rocks through vertical.
import {heading} from './limbs.js';

export function standUp(sim,inputs,occupied){
  if((!sim.down && !sim.recovery) || occupied===255){
    sim.recovery=null;
    return;
  }
  const body=sim.torso;
  const lean=Math.atan2(Math.sin(body.getAngle()),Math.cos(body.getAngle()));
  // At 90 Hz, let the body land for a second, or half that if already flat.
  const r=sim.recovery??={tick:body.getPosition().y>4?-90:-45,tries:0};
  const t=r.tick++;
  if(t===0)r.back=lean>0;
  r.occupied=occupied;
  r.mirrorLegs=t>=0 && t<465 && !r.back;
  const back=r.back;
  // Shorten the reach when the right knee is unavailable. Reaching
  // farther with the sword arm helps when the shield arm is occupied.
  const offset=back && (occupied & (1<<3))?-18:!back && (occupied & (1<<5))?14:0;
  const sweep=offset+[0,22,-28,42,-12][r.tries%5];
  const aim=a=>heading(back?a:180-a);
  // Hip and knee masks are relative to their parent, unlike the arm
  // headings. Fold toward the floor, then roll over the toes to rise.
  const fold=1,hip=1;
  let pose;
  if(t<0){
    r.phase='Landing';
    pose=Array(8).fill(0);
  }else if(t<180){
    r.phase='Tuck';
    pose=[aim(135+sweep),aim(0),aim(0),fold,fold,aim(135+sweep),hip,hip];
  }else if(t<315){
    r.phase='Brace';
    pose=[aim(-105+sweep),aim(0),aim(0),fold,fold,aim(-105+sweep),hip,hip];
  }else if(t<375){
    r.phase='Push up';
    pose=[aim(-70),aim(-135),aim(-135),9,9,aim(-90),2,2];
  }else if(t<465){
    r.phase='Plant';
    pose=[aim(-90),aim(-90),aim(-90),0,0,aim(-90),0,0];
  }else{
    r.phase='Balance';
    pose=Array(8).fill(0);
    // Once the boots carry her, release a stalled arm brace before it
    // pulls her back into another tuck. Normal standing controls take over.
    const planted=sim.footContacts().some(Boolean);
    const standing=planted && ((body.getPosition().y>10.45 && lean>-.76 && lean<.48) ||
      (t>=555 && body.getPosition().y>8 && Math.abs(lean)<.85 && Math.abs(body.getAngularVelocity())<1));
    if(standing){
      sim.recovery=null;
    }else if(!(occupied & (1<<7)) && lean>0 && (t-465)%150<70){
      // Rock forward on the support leg if the heels are pinned.
      pose=[heading(-125),heading(-110),heading(180),9,9,heading(-125),2,2];
    }else{
      const toe=lean>0?10:6;
      pose=[aim(-90),aim(-90),aim(-90),toe,toe,aim(-90),0,0];
    }
    if(!standing && (t>850 || (sim.down && t>550))){
      r.tick=0;
      r.tries++;
    }
  }
  for(let i=0;i<8;i++)if(!(occupied & (1<<i)))inputs[i]=pose[i];
}
