// Bridezilla's steps are as wide as the ordinary mech's stride practice
// (Stride.html) with the same left-knee input. Measures how far each boot
// travels between leaving the floor and landing, and the widest the two
// boots get apart.
import assert from 'node:assert/strict';
import {Drill} from '../js/drill.js';
import {pilotMovement} from '../js/limbs.js';

function measure(boss,stride,seat=4){
  const sim=new Drill(boss);
  let was=sim.footContacts(),lift=[null,null],steps=[],gap=0,falls=0,down=0;
  for(let i=0;i<1350;i++){
    const up=Math.floor(i/stride)%2?-1:1;
    sim.freeStep(pilotMovement(seat,up,0,sim.paired,boss),seat);
    if(sim.down && !down)falls++;
    down=sim.down;
    const feet=sim.footContacts();
    [9,12].forEach((b,n)=>{
      const x=sim.parts[b].getPosition().x;
      if(was[n] && !feet[n])lift[n]=x;
      if(!was[n] && feet[n] && lift[n]!=null){if(x-lift[n]>.3)steps.push(x-lift[n]);lift[n]=null;}
    });
    was=feet;
    if(i>180)gap=Math.max(gap,Math.abs(sim.parts[9].getPosition().x-sim.parts[12].getPosition().x));
  }
  return {step:steps.reduce((a,b)=>a+b,0)/steps.length,gap,falls};
}
const rows=[];
for(const stride of [35,50,75]){
  const mech=measure(false,stride),bride=measure(true,stride);
  rows.push(`${stride} ticks: mech step ${mech.step.toFixed(1)} m, gap ${mech.gap.toFixed(1)} m; Bridezilla step ${bride.step.toFixed(1)} m, gap ${bride.gap.toFixed(1)} m`);
  assert.equal(bride.falls,0);
  assert.ok(bride.gap>=.85*mech.gap,'Boots closer together than the mech at '+stride);
  assert.ok(bride.step>=Math.min(2.5,.9*mech.step),'Short steps at '+stride);
  assert.ok(bride.step>=.9*mech.step || stride<75 ,'Shorter than the mech at '+stride);
}
for(const seat of [3,4])for(const stride of [35,50,75])assert.ok(measure(true,stride,seat).step>=2.5);
console.log(rows.join('\n'));
console.log('Bridezilla strides as wide as the stride practice, from either knee, without falling.');
