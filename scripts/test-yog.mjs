import assert from 'node:assert/strict';
import {warnings,impact,manoeuvre} from '../js/yog-attacks.js';
import {Vec2} from 'planck';
import {Drill} from '../js/drill.js';
import {YogFight,preciseHit} from '../js/yog-fight.js';
import {assistLegs,heading,pilotMovement} from '../js/limbs.js';

function start(round=0){
  const sim=new Drill(true);
  sim.enemy=new YogFight();
  sim.enemy.state.round=round;
  sim.enemy.update(sim);
  return sim;
}
// Exercise the same mapping for all eight seats with the shield bot aiming independently.
function aim(seat,degrees){
  const angle=degrees*Math.PI/180;
  return pilotMovement(seat,Math.sin(angle),Math.cos(angle),false,true);
}
for(const seat of [0,1,2,3,4,5,6,7]){
  for(const deg of [0,32,90,180,-90,-127])assert.equal(aim(seat,deg),heading(deg));
}
// Verify physical headings on the actual thigh and shin, not just HUD labels.
for(const [seat,body] of [[6,7],[3,8],[7,10],[4,11]]){
  assert.equal(pilotMovement(seat,.06,.06,false,true),0);
  for(const deg of [-135,-90,-45,0,45,90,135,180]){
    const sim=new Drill(true);
    const mask=aim(seat,deg);
    for(let tick=0;tick<200;tick++)sim.freeStep(mask,seat);
    assert.equal(sim.inputs[seat],mask);
    const error=sim.parts[body].getAngle()-(deg+90)*Math.PI/180;
    assert.ok(Math.cos(error)>.998,'Failed to point '+seat+' at '+deg);
    sim.freeStep(0,seat);
    assert.ok(sim.inputs.every(v=>v===0));
  }
  // Run with the encounter attached. The HUD can report a stick angle
  // even if the boss controller discards it before the motors see it.
  const fight=start();
  const angle=seat>=6?-45:-135;
  for(let i=0;i<90;i++)fight.freeStep(aim(seat,angle),seat);
  assert.equal(fight.enemy.state.special,'beam');
  assert.ok(Math.cos(fight.parts[body].getAngle()-(angle+90)*Math.PI/180)>.99,
    'Leg seat '+seat+' did not move in combat');
  const steps=new Drill(true);
  for(let i=0;i<360;i++){
    const lift=seat>=6?-45:-135;
    steps.freeStep(aim(seat,Math.floor(i/30)%2?-90:lift),seat);
    assert.equal(steps.down,0);
  }
  assert.ok(steps.torso.getPosition().x>2);
}
// A human knee must be free to hold an independent angle or to rest,
// even when the hip on the same leg is swinging.
const crew=new Drill(true),pair=Array(8).fill(0);
pair[6]=heading(-20);
for(const knee of [0,heading(-150)]){
  pair[3]=knee;
  const expected=pair.slice();
  assistLegs(pair,(1<<6)|(1<<3));
  assert.deepEqual(pair,expected);
}
for(let i=0;i<140;i++)crew.step(pair);
for(const [body,target] of [[7,-20],[8,-150]]){
  assert.ok(Math.abs(crew.parts[body].getAngle()*180/Math.PI-90-target)<1);
}
console.log('Full-circle thigh and shin aim, neutral release, independent seats and walking OK.');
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
assert.ok(run(1,()=>heading(0)).enemy.state.success);
assert.ok(run(1,()=>heading(180)).enemy.state.success);
const jump=run(2,s=>s.left<.9?heading(90):0);
assert.ok(jump.enemy.state.jumped && jump.enemy.state.success);
assert.ok(!impact({special:'blast',mark:jump.torso.getPosition().x},jump));
const trip=run(2,()=>heading(0));
assert.ok(!trip.enemy.state.success);
for(let i=0;i<70;i++)trip.freeStep(0,2);
assert.ok(trip.down);
const shared=start(2);
shared.enemy.startAttack();
shared.enemy.state.left=.6;
const hands=Array(8).fill(0);
hands[3]=heading(90);
manoeuvre(shared,hands,(1<<3)|(1<<6));
assert.equal(shared.enemy.state.queued,false);
hands[6]=heading(90);
manoeuvre(shared,hands,(1<<3)|(1<<6));
assert.equal(shared.enemy.state.queued,true);
// A blade through the eye at the wrong pitch, or one metre wide, fails.
const blade=start().parts[14];
const angle=blade.getAngle();
const point=blade.getWorldPoint(Vec2(6,0));
const target={cx:point.x,cy:point.y,angle};
assert(preciseHit(blade,target));
assert(!preciseHit(blade,{...target,angle:angle+.4}));
assert(!preciseHit(blade,{...target,cy:point.y+1}));
const team=start(),s=team.enemy.state;
for(let tick=0;tick<90*120 && s.phase!=='won';tick++){
  const walk=s.phase==='open' && team.torso.getPosition().x<s.lane-1.6;
  // The right hip steps by alternating down-right and down.
  const mask=tick===0?aim(6,-90):
    s.special==='blast' && s.left>0?heading(0):
    s.special==='whip' && s.left<1 && s.left>0?heading(90):walk?aim(6,Math.floor(s.age*90/20)%2?-90:-45):0;
  const before=s.broken;
  team.freeStep(mask,6);
  assert.ok(Math.abs(team.parts[1].getAngle()-team.parts[2].getAngle())<.02,"straight sword elbow");
  if(s.broken!==before)assert.ok(team.torso.getPosition().x>s.origin+1.95);
  assert.equal(team.inputs[6],mask);
}
assert.equal(s.phase,'won');
// Both feet go out from under the mech. It stays down until the crew
// swings the arms around, braces the weapons and drives the legs.
const fallen=new Drill(true),torso=fallen.torso;
function hold(ticks,keys=[]){
  for(let i=0;i<ticks;i++)fallen.step(keys);
}
hold(180);
hold(270,[0,0,0,1,1,0,1,1]);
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
assert.equal(s.broken,31);
assert.equal(s.hull,6);
const loss=start(1);
loss.enemy.state.hull=1;
loss.enemy.startAttack();
for(let i=0;i<600;i++)loss.freeStep(0,2);
assert.equal(loss.enemy.state.phase,'lost');
console.log('Beam reflection, blast escape, coordinated jump, trip, full victory and defeat OK.');
