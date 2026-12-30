import assert from 'node:assert/strict';
import { ground } from '../js/hills.js';
import { Brawl } from '../js/ragdoll.js';
import { chains, helpers, movement, order } from '../js/limbs.js';

assert.deepEqual(chains.flat().sort(),[0,1,2,3,4,5,6,7]);
assert.deepEqual(order,chains.slice(2).concat(chains.slice(0,2)).flat());
// Isolate motor commands before the solver transfers forces to neighbours.
const test=new Brawl();
for (let i=0;i<90;i++) test.step();
const speeds=keys=>{
  test.drive(keys);
  return test.motors.map(({j})=>j.getMotorSpeed());
};
const neutral=speeds([]);
for (const [i,pair] of chains.entries()) {
  const check=(seat,forward,side,index,sign)=>{
    const keys=[];
    keys[seat]=movement(seat,forward,side);
    const changed=speeds(keys).map((v,j)=>Math.sign(v-neutral[j]));
    assert.deepEqual(changed,neutral.map((_,j)=>j===index?sign:0));
  };
  for (const sign of [-1,1]) {
    check(pair[0],sign,0,i*3,sign);
    check(pair[1],sign,0,i*3+1,i<2?sign:-sign);
    check(pair[1],0,sign,i*3+2,sign);
  }
}
// Build a complete alternating step with Level 1 controls only. Compare
// distance travelled if one or both pairs miss their cue.
function walk(players) {
  const sim=new Brawl();
  let crest=false;
  for (let i=0;i<1080;i++) {
    const n=Math.floor(i/31)%4;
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
  if (players===4) assert.ok(crest);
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
let fallenAt;
for (let i=0;i<210 && sim.down;i++) {
  fallenAt=sim.torso.getPosition().x;
  sim.step();
}
assert.equal(sim.down,0);
const {x,y}=sim.torso.getPosition();
assert.ok(Math.abs(x-fallenAt)<.1 && ground(x)>4 && y>ground(x)+7);
assert.deepEqual(Object.keys(sim.snapshot()),['t','down','parts']);
console.log('Eight pilots, independent joints, coordinated hill crossing and hillside recovery OK');
