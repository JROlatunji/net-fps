import assert from 'node:assert/strict';
import {Vec2} from 'planck';
import {Drill} from '../js/drill.js';
import {YogFight,patterns,preciseHit} from '../js/yog-fight.js';
import {heading,pilotMovement} from '../js/limbs.js';

function start(index=0){
  const sim=new Drill(true);
  sim.enemy=new YogFight();
  sim.enemy.state.index=index;
  sim.enemy.update(sim);
  return sim;
}
// Exercise the actual arm pilot mapping with the shield bot aiming independently.
function aim(seat,degrees){
  const angle=degrees*Math.PI/180;
  return pilotMovement(seat,Math.sin(angle),Math.cos(angle),false,true);
}
for(const seat of [0,1,2,5]){
  for(const deg of [0,32,90,180,-90,-127])assert.equal(aim(seat,deg),heading(deg));
}
const poses=[[37],[-46],[-13],[9],[37,-46]];
for(const [index,sequence] of poses.entries()){
  const sim=start(index),s=sim.enemy.state;
  for(let tick=0;tick<900 && s.phase!=='open';tick++){
    const mask=aim(5,sequence[s.beat]??sequence[0]);
    sim.freeStep(mask,5);
    assert.equal(sim.inputs[5],mask);
    assert.ok(Math.abs(sim.parts[4].getAngle()-sim.parts[5].getAngle())<.02, "straight shield elbow");
  }
  assert.equal(s.phase,'open',patterns[index].name+' arm control');
  assert.equal(s.hull,6);
}
assert.equal(pilotMovement(5,1,0),2); // ordinary practice retains separate elbow control
// Hold the shield normal on the chosen heading through each strike.
const pitches=[[16],[-6],[12],[-14],[4,3]];
for(let index=0;index<patterns.length;index++){
  for(const result of ['open','deflect','hurt']){
    const sim=start(index),s=sim.enemy.state;
    for(let tick=0;tick<900 && !['hurt','open','deflect'].includes(s.phase);tick++){
      const goal=pitches[index][s.beat]??pitches[index][0];
      const miss=result==='hurt';
      const mask=miss?aim(5,90):aim(2,result==='deflect'?goal+8:goal);
      const seat=miss?5:2;
      sim.freeStep(mask,seat);
      assert.equal(sim.inputs[seat],mask);
    }
    assert.equal(s.phase,result,patterns[index].name+' '+result+' got '+s.phase);
    assert.equal(s.hull,result==='hurt'?5:6);
    if(result==='open'){
      while(s.phase==='open')sim.freeStep(0,2);
      assert.equal(s.phase,'miss');
      assert.equal(s.broken,0);
    }
  }
}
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
  const stride=s.index===4?17:30;
  const mask=tick===0?1:walk?(Math.floor(s.age*90/stride)%2?2:9):0;
  const before=s.broken;
  team.freeStep(mask,4);
  assert.ok(Math.abs(team.parts[1].getAngle()-team.parts[2].getAngle())<.02,"straight sword elbow");
  if(s.broken!==before)assert.ok(team.torso.getPosition().x>s.origin+1.95);
  assert.equal(team.inputs[4],mask);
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
const loss=start();
for(let tick=0;tick<90*65 && loss.enemy.state.phase!=='lost';tick++){
  const keys=[0,0,0,0,0,0,0,0];
  if(!tick)keys[2]=heading(0);
  loss.enemy.assist(keys,255);
  assert.deepEqual(keys,[0,0,tick?0:heading(0),0,0,0,0,0]);
  loss.step(keys);
  loss.enemy.update(loss);
}
assert.equal(loss.enemy.state.phase,'lost');
console.log('All five reflections, off-target blocks, arm misses, range, precision, occupied seats, victory and defeat OK.');
