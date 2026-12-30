import assert from 'node:assert/strict';
import {Vec2} from 'planck';
import {Drill} from '../js/drill.js';
import {YogFight,patterns,preciseHit} from '../js/yog-fight.js';
import {pilotMovement} from '../js/limbs.js';

function start(index=0){
  const sim=new Drill(true);
  sim.enemy=new YogFight();
  sim.enemy.state.index=index;
  sim.enemy.update(sim);
  return sim;
}
// Exercise the actual arm pilot mapping with the shield bot aiming independently.
const poses=[[[1,0]],[[-1,0]],[[0,1]],[[0,-1]],[[.85,.32],[-.85,-.3]]];
for(const [index,sequence] of poses.entries()){
  const sim=start(index),s=sim.enemy.state;
  for(let tick=0;tick<900 && s.phase!=='open';tick++){
    const [up,right]=sequence[s.beat]??sequence[0];
    const mask=pilotMovement(5,up,right,false,true);
    sim.freeStep(mask,5);
    assert.equal(sim.inputs[5],mask);
    assert.ok(Math.abs(sim.parts[4].getAngle()-sim.parts[5].getAngle())<.02, "straight shield elbow");
  }
  assert.equal(s.phase,'open',patterns[index].name+' arm control');
  assert.equal(s.hull,6);
}
assert.equal(pilotMovement(5,1,0),2); // ordinary practice retains separate elbow control
// Physical stick inputs. Release at the chosen angle, including between hits.
const pitches=[[.27],[-.11],[.21],[-.28],[.075,.045]];
for(let index=0;index<patterns.length;index++){
  for(const result of ['open','deflect','hurt']){
    const sim=start(index),s=sim.enemy.state;
    for(let tick=0;tick<900 && !['hurt','open','deflect'].includes(s.phase);tick++){
      const goal=pitches[index][s.beat]??pitches[index][0];
      const tilt=Math.abs(goal-sim.guardPitch)<.003?0:Math.sign(goal-sim.guardPitch);
      const miss=result==='hurt';
      const mask=miss?1:result==='deflect'?8:pilotMovement(2,tilt,index===3?1:0);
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
  const mask=tick===0?1:walk?(s.age%2<1?9:2):0;
  const before=s.broken;
  team.freeStep(mask,4);
  assert.ok(Math.abs(team.parts[1].getAngle()-team.parts[2].getAngle())<.02,"straight sword elbow");
  if(s.broken!==before)assert.ok(team.torso.getPosition().x>s.origin+1.95);
  assert.equal(team.inputs[4],mask);
}
assert.equal(s.phase,'won');
for(const [index,[up,right]] of [[0,1],[-1,0],[-1,0],[0,-1],[1,0]].entries()){
  assert.equal(pilotMovement(0,up,right,false,true),patterns[index].eye[3]);
}
assert.equal(s.broken,31);
assert.equal(s.hull,6);
const loss=start();
for(let tick=0;tick<90*65 && loss.enemy.state.phase!=='lost';tick++){
  const keys=[0,0,0,0,0,0,0,0];
  if(!tick)keys[2]=1;
  loss.enemy.assist(keys,255);
  assert.deepEqual(keys,[0,0,tick?0:1,0,0,0,0,0]);
  loss.step(keys);
  loss.enemy.update(loss);
}
assert.equal(loss.enemy.state.phase,'lost');
console.log('All five reflections, off-target blocks, arm misses, range, precision, occupied seats, victory and defeat OK.');
