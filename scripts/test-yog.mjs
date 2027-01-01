import assert from 'node:assert/strict';
import {warnings,impact,manoeuvre,radius} from '../js/yog-attacks.js';
import {Vec2} from 'planck';
import {Drill} from '../js/drill.js';
import {YogFight,preciseHit} from '../js/yog-fight.js';
import {heading,pilotMovement} from '../js/limbs.js';

function start(round=0){
  const sim=new Drill(true);
  sim.enemy=new YogFight();
  sim.enemy.state.round=round;
  sim.enemy.update(sim);
  return sim;
}
// Arm and equipment seats still aim. Legs use the original joint masks.
for(const seat of [0,1,2,5]){
  for(const deg of [0,32,90,180,-90,-127]){
    const angle=deg*Math.PI/180;
    assert.equal(pilotMovement(seat,Math.sin(angle),Math.cos(angle),false,true),heading(deg));
  }
}
for(const [seat,motor] of [[6,6],[3,7],[7,9],[4,10]]){
  const hip=seat>=6;
  const input=(up,side=0)=>pilotMovement(seat,up,side,false,true);
  assert.deepEqual([input(1),input(-1),input(0,-1),input(0,1),input(0)],
    hip?[2,1,4,8,0]:[1,2,4,8,0]);
  for(const round of [0,1,2]){
    const sim=start(round);
    const joint=sim.motors[motor].j;
    for(let i=0;i<20;i++)sim.freeStep(input(1),seat);
    assert.equal(sim.inputs[seat],input(1));
    assert.ok((hip?1:-1)*joint.getJointAngle()>.15,'Joint did not move '+seat+' attack '+round);
    sim.freeStep(0,seat);
    assert.equal(sim.inputs[seat],0);
  }
}
console.log('Original hip, knee and ankle controls across all three attacks OK.');
assert.deepEqual(Object.keys(warnings),['beam','blast','whip']);
assert.equal(pilotMovement(5,1,0),2);
function run(round,command,seat=2){
  const d=start(round),state=d.enemy.state;
  d.enemy.startAttack();
  const mark=state.mark;
  for(let i=0;i<600 && state.phase==='wind';i++){
    d.freeStep(command(state),seat);
    assert.equal(state.mark,mark);
  }
  assert.equal(state.phase,'strike');
  assert.equal(state.hull,state.success?6:5);
  return d;
}
assert.ok(run(0,()=>heading(0)).enemy.state.locked);
assert.ok(!run(0,()=>heading(25)).enemy.state.success);
assert.ok(!run(0,()=>heading(90),5).enemy.state.success);
assert.ok(!run(1,()=>0).enemy.state.success);
for(const dir of [-1,1]){
  const aim=heading(dir<0?180:0);
  const dodge=run(1,()=>aim);
  const s=dodge.enemy.state;
  const distance=dodge.torso.getPosition().x-s.mark;
  console.log('Shield blast dodge',distance.toFixed(2),'m');
  assert.ok(s.success && distance*dir>radius && !dodge.down);
  assert.equal(dodge.inputs[2],aim);
}
// Mixed votes, a released stick or a human leg must stop the fallback.
for(const [seat,mask] of [[0,heading(0)],[0,0],[3,0]]){
  const sim=start(1);
  sim.enemy.startAttack();
  const keys=Array(8).fill(0);
  keys[2]=heading(180);
  keys[seat]=mask;
  const before=keys.slice();
  assert.deepEqual(manoeuvre(sim,keys,(1<<2)|(1<<seat)),before);
}
const jump=run(2,s=>s.left<.9?heading(90):0);
assert.ok(jump.enemy.state.jumped && jump.enemy.state.success);
assert.ok(!impact({special:'blast',mark:jump.torso.getPosition().x},jump));
// Pointing anywhere but up leaves the bots crouched on the floor.
const trip=run(2,()=>heading(0));
assert.ok(!trip.enemy.state.success && !trip.enemy.state.jumped);
// Nothing lifts her but the crew: a whip cue with the legs only bent,
// or one knee springing on its own, leaves her on the floor.
const shared=start(2);
shared.enemy.startAttack();
const occupied=(1<<3)|(1<<4)|(1<<6)|(1<<7);
const legs=(right,left)=>{const keys=Array(8).fill(0);keys[3]=right;keys[4]=left;keys[6]=keys[7]=right===1?2:0;return keys;};
for(let i=0;i<90;i++)shared.step(manoeuvre(shared,legs(1,1),occupied),occupied);
assert.equal(shared.enemy.state.queued,true);
// One knee crouching and springing while the other knee never moves.
const alone=start(2);
alone.enemy.startAttack();
for(let i=0;i<90;i++)alone.step(manoeuvre(alone,legs(1,0),occupied),occupied);
assert.equal(alone.enemy.state.queued,false);
for(let i=0;i<120;i++)alone.step(manoeuvre(alone,legs(2,0),occupied),occupied);
assert.equal(alone.enemy.state.jumped,false);
// A blade through the eye at the wrong pitch, or one metre wide, fails.
const blade=start().parts[14];
const angle=blade.getAngle();
const point=blade.getWorldPoint(Vec2(6,0));
const target={cx:point.x,cy:point.y,angle};
assert(preciseHit(blade,target));
assert(!preciseHit(blade,{...target,angle:angle+.4}));
assert(!preciseHit(blade,{...target,cy:point.y+1}));
// Play through the three counters using only the original left knee.
const crew=start(),state=crew.enemy.state;
for(let tick=0;tick<10000 && state.phase!=='won';tick++){
  const advance=state.phase==='open' && state.distance>1.6;
  const dodge=state.special==='blast' && state.left>0 && state.position-state.mark<3.3;
  // On the whip, bend with the crew, then straighten together.
  const whip=state.special==='whip' && state.left>0 && !state.jumped;
  const crouch=whip && state.left<2.2 && state.left>1;
  const cadence=dodge?(state.index===1?30:12):17;
  const lift=Math.floor(state.age*90/cadence)%2===0;
  if(state.round===3 && state.phase==='open')assert.ok(state.jumped);
  const up=!tick || crouch?1:whip && state.left<=1?-1:advance || dodge?(lift?1:-1):0;
  crew.freeStep(pilotMovement(4,up,0,false,true),4);
}
// Without a hidden shove the whip jump is a real crouch, so allow a
// repeated attack or a hit along the way.
assert.ok(state.round<=7);
assert.equal(state.phase,'won');
assert.equal(state.broken,31);
console.log('Victory after',state.round,'rounds, hull',state.hull+'/6');
assert.ok(state.hull>=4);

// Start each eye from a level stance to test the strike independently
// of momentum carried from the previous fall or jump.
const stride=25; // With full strides, a steadier cadence reaches all five eyes.
for(let index=0;index<5;index++){
  const team=start(),s=team.enemy.state;
  s.index=index;
  s.broken=(1<<index)-1;
  for(let tick=0;tick<1800 && s.broken===(1<<index)-1;tick++){
    const walk=s.phase==='open' && s.distance>1.6;
    const up=!tick?1:walk?(Math.floor(s.age*90/stride)%2?-1:1):0;
    const mask=pilotMovement(4,up,0,false,true);
    team.freeStep(mask,4);
    assert.ok(Math.abs(team.parts[1].getAngle()-team.parts[2].getAngle())<.02,"straight sword elbow");
    assert.equal(team.inputs[4],mask);
  }
  assert.equal(s.phase,index===4?'won':'reel');
  assert.ok(team.torso.getPosition().x>s.origin+1.95);
  assert.equal(s.broken,(1<<(index+1))-1);
  assert.equal(s.hull,6);
}
// She goes over backwards. It stays down until the crew
// swings the arms around, braces the weapons and drives the legs.
const fallen=new Drill(true),torso=fallen.torso;
function hold(ticks,keys=[]){
  for(let i=0;i<ticks;i++)fallen.step(keys);
}
hold(180);
// She stands firm now, so knock her over backwards.
torso.applyAngularImpulse(25000,true);
torso.applyLinearImpulse(Vec2(-180,0),torso.getWorldPoint(Vec2(0,3)),true);
hold(720);
assert.equal(fallen.down,1);
assert.ok(torso.getPosition().y<2);
hold(180,[heading(135),heading(0),heading(0),1,1,heading(135),1,1]);
hold(135,[heading(-105),heading(0),heading(0),1,1,heading(-105),1,1]);
hold(60,[heading(-70),heading(-135),heading(-135),9,9,heading(-90),2,2]);
hold(90,[heading(-90),heading(-90),heading(-90),0,0,heading(-90),0,0]);
hold(720);
assert.equal(fallen.torso,torso);
assert.equal(fallen.down,0);
assert.ok(torso.getPosition().y>10.8 && fallen.footContacts().every(Boolean));
const loss=start(1);
loss.enemy.state.hull=1;
loss.enemy.startAttack();
for(let i=0;i<600;i++)loss.freeStep(0,2);
assert.equal(loss.enemy.state.phase,'lost');
console.log('Beam reflection, blast escape, coordinated jump, trip, all five strikes, victory and defeat OK.');
