import assert from 'node:assert/strict';
import { Brawl, TUNE } from '../js/ragdoll.js';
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
function walk(players) {
  const sim=new Brawl();
  for (let i=0;i<200;i++) {
    const n=Math.floor(i/20)%4;
    const hip=[1,0,-1,0], knee=[1,0,-1,-1];
    const other=(n+2)%4;
    const moves=[hip[n],knee[n],hip[other],knee[other]];
    const inputs=[];
    for (let k=0;k<players;k++) inputs[order[k]]=movement(order[k],moves[k],0);
    sim.step(inputs);
  }
  return sim.torso.getPosition().x+4;
}
assert.ok(Math.abs(walk(0))<0.2);
assert.ok(Math.abs(walk(1))<1);
assert.ok(Math.abs(walk(2))<1);
assert.ok(walk(4)>7);

// The same arena can be lost by standing still or won by timed swings.
const idle=new Brawl();
for (let i=0;i<6000 && idle.hp;i++) idle.step();
assert.equal(idle.hp,0);
assert.equal(idle.enemy,TUNE.foe);
for (const solo of [false,true]) {
  const sim=new Brawl();
  let knockedDown=false;
  for (let i=0;i<9000 && sim.enemy && sim.hp;i++) {
    const n=Math.floor(i/32)%4;
    const swing=n%2 ? 2 : 1;
    const inputs=solo ? helpers(sim.t,sim.boss.getPosition().x-sim.torso.getPosition().x) :
      [swing,3-swing,3-swing,n===0?1:2,n===2?1:2,swing,0,n>=2?2:1];
    inputs[6]=movement(6,n<2?1:-1,0);
    sim.step(inputs);
    if (sim.down) {
      knockedDown=true;
      assert.ok(sim.motors.every(({j})=>!j.getMaxMotorTorque()));
    }
  }
  assert.ok(knockedDown && !sim.down);
  assert.ok(sim.hp>0 && sim.hp<100);
  assert.equal(sim.enemy,0);
}
console.log('Eight owners, independent joints, coordinated steps, knockdown, recovery, victory and defeat OK');
