import assert from 'node:assert/strict';
import {Drill} from '../js/drill.js';
import {Sentinels} from '../js/sentinels.js';

function attack(high,wrong){
  const rig=new Drill();
  const enemy=new Sentinels(),s=enemy.state;
  s.high=high;
  let onTarget=false;
  for(let i=0;i<1070;i++){
    const guard=s.phase!=='open';
    const keys=Array(8).fill(0);
    if(guard){
      keys[5]=high?10:0;
      keys[2]=(high!== (wrong==='shield'))?10:9;
    }else{
      keys[0]=high?8:2;
      keys[1]=(high!== (wrong==='sword'))?8:9;
    }
    const human=keys.slice();
    enemy.assist(keys,255);
    assert.deepEqual(keys,human);
    rig.step(keys);
    enemy.update(rig);
    if(s.phase==='fire')assert.ok(Number.isFinite(s.bx) && Number.isFinite(s.by));
    if(s.phase==='aim' && s.age>3 && s.aligned)onTarget=true;
    if(['break','hit','miss'].includes(s.phase))break;
  }
  assert.equal(onTarget,wrong!=='shield');
  assert.equal(s.phase,wrong==='shield'?'hit':wrong==='sword'?'miss':'break');
}
for(const high of [true,false]){
  for(const wrong of [null,'shield','sword'])attack(high,wrong);
}
const solo=new Drill();
const enemy=solo.enemy=new Sentinels();
for(let i=0;i<1350;i++){
  const s=enemy.state;
  const mask=['wait','aim','fire'].includes(s.phase)?s.high?10:9:0;
  solo.freeStep(mask,2);
  assert.equal(solo.inputs[2],mask);
}
assert.equal(enemy.state.kills,2);
console.log('High and low parries, direct hits, missed cuts, pilot ownership and two solo defeats OK');
