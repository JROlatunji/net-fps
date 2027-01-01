import assert from 'node:assert/strict';
import {pilotMovement,followKnee} from '../js/limbs.js';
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

// In free play the player's knee sets the pace. The two halves of
// a stride alternate foot loading, then both legs fold at the hurdle.
const free=new Drill();
const drive=y=>free.freeStep(pilotMovement(4,y,0,free.paired));
assert.equal(free.torso.getPosition().x,0);
const support=new Set();
for(let tick=0;tick<1500 && !free.paired;tick++){
  const lift=Math.floor(tick/130)%2===0;
  drive(lift?1:-1);
  support.add(free.footContacts().join());
  if(!free.paired)assert.deepEqual(free.inputs.slice(3,5),lift?[2,9]:[9,2]);
}
assert.ok(support.has('true,false') && support.has('false,true'));
assert.ok(free.paired && free.torso.getPosition().x>24);
for(let i=0;i<380;i++){
  drive(i<118?1:i<137?-1:i<222?1:0);
  if(free.paired)assert.equal(free.inputs[3],free.inputs[4]);
}
assert.ok(!free.clipped && free.torso.getPosition().x>38);
assert.equal(free.inputs[4],0);
const seats=[0,0,0,0,9,0,0,0];
followKnee(seats,(1<<4)|(1<<6),4);
assert.equal(seats[6],0,'an occupied hip can stay neutral');
assert.equal(seats[7],2);
console.log('Human-led gait, both support feet, paired takeoff and seat ownership OK.');
const pair=[0,0,0,2,9,0,0,0];
for(const seat of [3,4])followKnee(pair,(1<<3)|(1<<4),seat);
assert.deepEqual(pair,[0,0,0,2,9,0,1,2]);

// Seat changes preserve the solver and leave a released limb neutral.
const swap=new Drill();
const torso=swap.torso;
for(const seat of [6,3,7,4,0,1,5,2]){
  for(const mask of [1,2,4,8,9,6,0]){
    swap.freeStep(mask,seat);
    assert.equal(swap.inputs[seat],mask);
    assert.equal(swap.torso,torso);
  }
}
console.log('All eight seats take live input without restarting.');
