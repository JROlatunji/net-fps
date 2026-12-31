// Exercise actual floor contact, with an idle human on each possible limb.
import assert from 'node:assert/strict';
import {Drill} from '../js/drill.js';
import {YogFight} from '../js/yog-fight.js';
import {heading,order} from '../js/limbs.js';
import {standUp} from '../js/stand-up.js';

function fall(forward){
  const sim=new Drill(true);
  const hold=(ticks,keys)=>{for(let i=0;i<ticks;i++)sim.step(keys);};
  hold(180);
  const swing=forward?2:1;
  hold(270,[0,0,0,swing,swing,0,swing,swing]);
  hold(540);
  if(forward){
    hold(270,[heading(90),heading(-90),heading(-90),9,9,heading(90),2,2]);
    hold(360);
  }
  assert.ok(sim.down && sim.torso.getPosition().y<2);
  sim.enemy=new YogFight();
  sim.enemy.update(sim);
  return sim;
}

for(const forward of [false,true]){
  for(const seat of order){
    const sim=fall(forward),torso=sim.torso;
    const phases=new Set();
    let standing=0;
    for(let i=0;i<2400 && standing<220;i++){
      sim.freeStep(0,seat);
      assert.equal(sim.inputs[seat],0);
      if(sim.recovery)phases.add(sim.recovery.phase);
      standing=(!sim.recovery && !sim.down && torso.getPosition().y>10)?standing+1:0;
    }
    assert.equal(sim.torso,torso);
    assert.equal(standing,220,'Failed to recover from '+(forward?'front':'back')+' fall with seat '+seat);
    for(const phase of ['Tuck','Brace','Push up','Plant'])assert.ok(phases.has(phase));
  }
}
// A room can have multiple human pilots, some releasing their sticks.
const sim=fall(false);
const occupied=(1<<0)|(1<<4)|(1<<6);
for(let i=0;i<700;i++){
  const inputs=Array(8).fill(0);
  inputs[0]=heading(i);
  inputs[4]=heading(-45);
  standUp(sim,inputs,occupied);
  assert.deepEqual([inputs[0],inputs[4],inputs[6]],[heading(i),heading(-45),0]);
}
const full=Array(8).fill(heading(32));
standUp(sim,full,255);
assert.ok(full.every(k=>k===heading(32)));
assert.equal(sim.recovery,null);
console.log('16 floor recoveries, unchanged bodies and human seat ownership OK.');
