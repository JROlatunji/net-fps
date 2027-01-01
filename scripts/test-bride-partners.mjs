import {Drill} from '../js/drill.js';
import assert from 'node:assert/strict';
import {bridePartners} from '../js/crew-legs.js';

function frame(pilots,special){
  const inputs=Array(8).fill(99);
  let occupied=0;
  for(const [i,v] of Object.entries(pilots)){
    occupied|=1<<i;
    inputs[i]=v;
  }
  const sim=new Drill(true);
  sim.enemy={state:{special}};
  bridePartners(sim,inputs,occupied);
  for(const [i,v] of Object.entries(pilots))assert.equal(inputs[i],v);
  return [inputs[3],inputs[4],inputs[6],inputs[7]];
}
assert.deepEqual(frame({4:1,2:25}),[2,1,1,2]);
assert.deepEqual(frame({4:0,2:25}),[0,0,0,0]);
assert.deepEqual(frame({6:2,7:1}),[9,2,2,1]);
assert.deepEqual(frame({6:2,4:0}),[9,0,2,0]);
assert.deepEqual(frame({3:1,7:0},'whip'),[1,1,2,0]);
assert.deepEqual(frame({3:2,2:24},'whip'),[2,2,0,0]);
assert.deepEqual(frame({3:1,4:0},'whip'),[1,0,2,2]);
