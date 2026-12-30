import assert from 'node:assert/strict';
import { ground } from '../js/hills.js';
import { Brawl } from '../js/ragdoll.js';
import { chains, helpers, movement, order, soloSeat } from '../js/limbs.js';

assert.deepEqual(chains.flat().sort(),[0,1,2,3,4,5,6,7]);
assert.deepEqual(order,chains.slice(2).concat(chains.slice(0,2)).flat());
// Isolate motor commands before the solver transfers forces to neighbours.
const test=new Brawl();
for (let i=0;i<90;i++) test.step();
assert.equal(test.parts.length,17);
assert.equal(test.motors.length,14);
assert.equal(test.grips.length,2);
assert.deepEqual(['right-arm','sword','left-arm','shield'].map(soloSeat),order.slice(4));
assert.deepEqual(test.snapshot().strikes,[null,null]);
const speeds=keys=>{
  test.drive(keys);
  return [...test.motors.map(({j})=>j.getMotorSpeed()),...test.grips.map(j=>j.getMotorSpeed())];
};
const neutral=speeds([]);
function check(seat,forward,side,expected) {
  const keys=[];
  keys[seat]=movement(seat,forward,side);
  const changed=speeds(keys).map((v,j)=>Math.sign(v-neutral[j]));
  assert.deepEqual(changed,neutral.map((_,j)=>expected[j]??0));
}
for (const [i,[first,second]] of chains.entries()) {
  for (const sign of [-1,1]) {
    check(first,sign,0,{[i*3]:sign});
    if (i<2) {
      check(first,0,sign,{[i*3+1]:sign,[i*3+2]:-sign});
      check(second,sign,0,{[12+i]:sign});
      check(second,0,sign,{[14+i]:sign});
    } else {
      check(second,sign,0,{[i*3+1]:-sign});
      check(second,0,sign,{[i*3+2]:sign});
    }
  }
}
// The blade can thrust while the shield draws back, and vice versa.
for (const sign of [1,-1]) {
  for (let i=0;i<90;i++) test.step([0,movement(1,sign,sign),movement(2,-sign,-sign)]);
  assert.ok(sign*(test.motors[12].j.getJointAngle()+.22)>.35);
  assert.ok(-sign*test.parts[16].getAngle()>.55);
  assert.ok(test.grips[sign>0 ? 0 : 1].getJointTranslation()>1);
  assert.ok(test.grips[sign>0 ? 1 : 0].getJointTranslation()<-.2);
}
// The guard stays in the requested world direction under a moving arm.
for (const [keys,angle] of [[2,1.28],[10,Math.PI/4],[8,0],[9,-Math.PI/4],[1,-1.28]]) {
  for (const shoulder of [2,0]) {
    for (let i=0;i<150;i++) test.step([0,0,keys,0,0,shoulder]);
    assert.ok(Math.abs(test.parts[16].getAngle()-angle)<.15);
  }
}
// Build a complete alternating step with Level 1 controls only. Compare
// distance travelled if one or both pairs miss their cue.
function walk(players) {
  const sim=new Brawl();
  let crest=false;
  for (let i=0;i<1800;i++) {
    const n=Math.floor(i/81)%4;
    const hip=[1,0,-1,-1], knee=[1,0,-1,-1], foot=[1,0,0,1];
    const other=(n+2)%4;
    const inputs=Array(8).fill(0);
    inputs[6]=movement(6,hip[n],0);
    inputs[3]=movement(3,knee[n],foot[n]);
    inputs[7]=movement(7,hip[other],0);
    inputs[4]=movement(4,knee[other],foot[other]);
    assert.deepEqual(inputs,helpers(i));
    for (const seat of order.slice(players)) inputs[seat]=0;
    sim.step(inputs);
    const {x,y}=sim.torso.getPosition();
    if (ground(x)>3.3 && y>11) crest=true;
    assert.equal(sim.down,0);
  }
  if (players===4) {
    assert.ok(crest);
    for (const hit of sim.snapshot().strikes) {
      assert.ok(hit && Number.isFinite(hit.x) && hit.power>0 && hit.power<=1);
    }
  }
  return sim.torso.getPosition().x;
}
assert.ok(Math.abs(walk(0))<.3);
assert.ok(Math.abs(walk(1))<3);
assert.ok(walk(2)<12);
assert.ok(walk(4)>38);

// A tumble on the far ridge releases the motors, then the team stands
// up on that ridge. Practice has no HP, enemy, time limit or victory state.
const sim=new Brawl();
sim.spawn(63);
sim.torso.setAngle(1.55);
sim.step();
assert.ok(sim.down);
assert.ok(sim.motors.every(({j})=>!j.getMaxMotorTorque()));
assert.ok(sim.grips.every(j=>!j.getMaxMotorForce()));
let fallenAt;
for (let i=0;i<210 && sim.down;i++) {
  fallenAt=sim.torso.getPosition().x;
  sim.step();
}
assert.equal(sim.down,0);
const {x,y}=sim.torso.getPosition();
assert.ok(Math.abs(x-fallenAt)<.1 && ground(x)>4 && y>ground(x)+7);
assert.deepEqual(Object.keys(sim.snapshot()),['t','down','parts','strikes']);
console.log('Eight pilots, independent joints, coordinated hill crossing and hillside recovery OK');
