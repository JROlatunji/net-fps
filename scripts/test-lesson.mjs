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
