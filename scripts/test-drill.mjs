import assert from 'node:assert/strict';
import {Brawl} from '../js/ragdoll.js';
import {Drill} from '../js/drill.js';

const drill=new Drill();
let contact=false, landed=false, reflected=false;
drill.world.on('begin-contact',c=>{
  for(const fixture of [c.getFixtureA(),c.getFixtureB()]){
    const b=fixture.getBody();
    if(b.isStatic() && b.getPosition().x===35)contact=true;
  }
});
const inputs=[],trajectory=[];
let apex=-Infinity;
while(drill.t<22.4){
  if(!landed)inputs.push(drill.controls());
  drill.tick();
  assert.equal(drill.down,0);
  if(drill.strikes.some(s=>s?.x>36 && s.t>drill.launch))landed=true;
  if(trajectory.length<inputs.length)trajectory.push(drill.snapshot().parts);
  if(drill.t>drill.launch && !landed)apex=Math.max(apex,drill.torso.getPosition().y);
  if(drill.block && drill.bolt.getLinearVelocity().y>0)reflected=true;
}
assert.ok(apex>15);
assert.ok(drill.launch<drill.block && drill.block<drill.hit);
assert.ok(!contact && landed && reflected);
console.log('Hill crossed, hurdle cleared, shot deflected and sword contact confirmed.');

// Replay just the limb inputs in regular practice, with no obstacle or
// drill controller on that world. The entire trajectory must match.
const replay=new Brawl();
const late=new Drill();
let clipped=false;
late.world.on('begin-contact',c=>{
  if([c.getFixtureA(),c.getFixtureB()].some(f=>f.getBody().getPosition().x===35))
    clipped=true;
});
const history=[];
for(const keys of inputs){
  const delayed=keys.slice();
  history.push(keys[4]);
  if(history.length>1298)delayed[4]=history.at(-13);
  replay.step(keys);
  assert.deepEqual(replay.snapshot().parts,trajectory[history.length-1]);
  late.step(delayed);
}
assert.ok(clipped,'A knee 12 ticks late should clip the barrier');
console.log('Same trajectory in ordinary practice. Late knee clips hurdle.');

// Free play starts at the lane marker. Bots walk without taking over an
// idle human knee, then match that knee for the two-footed push.
const free=new Drill();
assert.equal(free.torso.getPosition().x,0);
const hips=new Set();
while(free.t<22 && !free.paired){
  free.freeStep(0);
  assert.equal(free.inputs[4],0);
  hips.add(free.inputs[6]);
}
assert.ok(hips.has(1) && hips.has(2));
assert.ok(free.paired && free.torso.getPosition().x>24);
for(const input of [9,6,0]){
  free.freeStep(input);
  assert.equal(free.inputs[3],input);
  assert.equal(free.inputs[4],input);
}
console.log('Free play starts at zero, alternates strides and pairs knees near the hurdle.');
