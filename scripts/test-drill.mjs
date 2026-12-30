import assert from 'node:assert/strict';
import {Drill} from '../js/drill.js';

const drill=new Drill();
let contact=false, landed=false, reflected=false;
drill.world.on('begin-contact',c=>{
  for(const fixture of [c.getFixtureA(),c.getFixtureB()]){
    const b=fixture.getBody();
    if(b.isStatic() && b.getPosition().x===35)contact=true;
  }
});
while(drill.t<22.4){
  drill.tick();
  assert.equal(drill.down,0);
  if(drill.strikes.some(s=>s?.x>36 && s.t>drill.launch))landed=true;
  if(drill.block && drill.bolt.getLinearVelocity().y>0)reflected=true;
}
assert.ok(drill.launch<drill.block && drill.block<drill.hit);
assert.ok(!contact && landed && reflected);
console.log('Hill crossed, hurdle cleared, shot deflected and sword contact confirmed.');
