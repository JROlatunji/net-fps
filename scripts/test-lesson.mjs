import assert from 'node:assert/strict';
import {Lesson} from '../js/bride-modes.js';
import {Drill} from '../js/drill.js';
import {pilotMovement} from '../js/limbs.js';

for(const stride of [12,17,22,30,40]){
  const sim=new Drill(true);
  sim.enemy=new Lesson();
  const s=sim.enemy.state;
  const phases=new Set();
  for(let i=0;i<500 && s.phase!=='done';i++){
    phases.add(s.phase);
    const up=s.phase==='walk'?(Math.floor(i/stride)%2?-1:1):s.phase==='jump'&&!s.jumped?1:0;
    sim.freeStep(pilotMovement(4,up,0,false,true),4);
  }
  assert.deepEqual([...phases],['walk','release','jump']);
  assert.equal(s.phase,'done');
  assert.ok(s.jumped && !sim.footContacts().some(Boolean));
}
console.log('Tutorial walk, plant and airborne jump passed at five stepping speeds.');

// Four half-steps followed by a hands-off stop. Measure peak travel
// after release, including the time after the brace has expired.
for(const seat of [3,4,6,7]){
  for(const stride of [12,17,22,30,40]){
    const sim=new Drill(true);
    for(let i=0;i<4*stride;i++){
      const up=Math.floor(i/stride)%2?-1:1;
      sim.freeStep(pilotMovement(seat,up,0,false,true),seat);
    }
    const x=sim.torso.getPosition().x;
    assert.ok(x>.25);
    for(let i=0;i<300;i++){
      sim.freeStep(0,seat);
      assert.equal(sim.down,0);
      assert.ok(Math.abs(sim.torso.getPosition().x-x)<2.8);
    }
  }
}
console.log('All four leg seats stayed upright after release at five cadences.');

// Sustain a walk for ten seconds, including smooth joystick crossings.
// Continuing to walk after reaching the marker must not queue a jump.
for(const seat of [3,4]){
  for(const stride of [12,17,22,30,40,55,75,100]){
    for(const smooth of [false,true]){
      const sim=new Drill(true);
      sim.enemy=new Lesson();
      for(let i=0;i<900;i++){
        const up=smooth?Math.sin(i*Math.PI/stride):Math.floor(i/stride)%2?-1:1;
        sim.freeStep(pilotMovement(seat,up,0,false,true),seat);
        assert.equal(sim.down,0);
      }
      assert.ok(sim.torso.getPosition().x>6);
      assert.equal(sim.enemy.state.phase,'release');
    }
  }
}
console.log('Both knees walked for ten seconds at eight cadences with direct and smooth reversals.');
