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
// The shield player can block every sequence with a bot arm.
for(let index=0;index<patterns.length;index++){
  for(const defend of [true,false]){
    const sim=start(index),s=sim.enemy.state;
    for(let tick=0;tick<900 && !['hurt','open'].includes(s.phase);tick++){
      const dir=patterns[index].hits[s.beat][0];
      const mask=defend?pilotMovement(2,dir,dir?0:1,false,true):dir>0?9:10;
      sim.freeStep(mask,2);
      assert.equal(sim.inputs[2],mask);
    }
    assert.equal(s.phase,defend?'open':'hurt',patterns[index].name);
    assert.equal(s.hull,defend?6:5);
    if(defend){
      // No advancing leg pilot means no hit, even with bot weapons.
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
  team.freeStep(mask,4);
  assert.equal(team.inputs[4],mask);
}
assert.equal(s.phase,'won');
assert.equal(s.broken,31);
assert.equal(s.hull,6);
assert.ok(team.torso.getPosition().x>16);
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
console.log('All five guards and misses, range, precision, occupied seats, victory and defeat OK.');
