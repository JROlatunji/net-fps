// Measure the physical blade used for eye hits, not just the HUD direction.
import assert from 'node:assert/strict';
import {Drill} from '../js/drill.js';
import {YogFight} from '../js/yog-fight.js';
import {heading,clearSword,pilotMovement} from '../js/limbs.js';

function check(sim,angle,tolerance){
  const delta=sim.parts[14].getAngle()-angle*Math.PI/180;
  const error=Math.abs(Math.atan2(Math.sin(delta),Math.cos(delta)))*180/Math.PI;
  assert.ok(error<tolerance,angle+'° target missed by '+error+'° at '+sim.t);
}
for(const angle of [0,45,90,135,180,-135,-90,-45]){
  const sim=new Drill(true);
  sim.enemy=new YogFight();
  sim.enemy.update(sim);
  const a=angle*Math.PI/180;
  const command=pilotMovement(1,Math.sin(a),Math.cos(a),false,true);
  for(let i=0;i<360;i++){
    sim.freeStep(command,1);
    if(i>=100)check(sim,angle,2);
  }
}
// Reverse without going through neutral and cross the ±180° seam.
const solo=new Drill(true);
for(const angle of [90,-90,90,0,180,179,-179,-90,45,0]){
  for(let i=0;i<160;i++){
    solo.freeStep(heading(angle),1);
    if(i>=100)check(solo,angle,2);
  }
}
// Another pilot moves the shoulder while the sword pilot holds upward.
const room=new Drill(true);
for(let i=0;i<600;i++){
  const arm=heading(30+30*Math.sin(i*.024));
  const inputs=[arm,heading(90),0,0,0,0,0,0];
  clearSword(inputs,3);
  assert.equal(inputs[0],arm);
  room.step(inputs,3);
  if(i>120)check(room,90,4);
}
const idle=[0,heading(-90)];
clearSword(idle,3);
assert.equal(idle[0],0);
console.log('Sword aim holds in all eight directions, through reversals and under a moving shoulder.');
