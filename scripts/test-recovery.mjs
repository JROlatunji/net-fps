// Run with --sweep to include more impact speeds and active boss attacks.
import assert from 'node:assert/strict';
import {Drill} from '../js/drill.js';
import {YogFight} from '../js/yog-fight.js';
import {heading} from '../js/limbs.js';

function topple(direction,speed,live){
  const sim=new Drill(true);
  for(let t=0;t<180;t++)sim.step([]);
  // Only the test supplies the initial knockdown. From here on all motion
  // comes from the live simulation, including the boss's usual attacks.
  sim.torso.setAngularVelocity(direction*4);
  sim.torso.setLinearVelocity({x:-direction*speed,y:0});
  if(!live)for(let i=0;i<360;i++)sim.step([]);
  sim.enemy=new YogFight();
  sim.enemy.update(sim);
  if(live)sim.enemy.change('wind');
  return sim;
}

function recover(direction,speed,live,seat){
  const sim=topple(direction,speed,live),body=sim.torso;
  const s=sim.enemy.state;
  let active=false,stable=0;
  for(let t=0;t<2400;t++){
    sim.freeStep(0,seat);
    assert.equal(sim.inputs[seat],0);
    assert.equal(sim.torso,body);
    if(s.recovery)active=true;
    if(active && !s.recovery && !sim.down && body.getPosition().y>10)stable++;
    else stable=0;
    if(stable>=180)return true;
  }
  return false;
}

const sweep=process.argv.includes('--sweep');
for(const live of [false,true]){
  let passed=0,total=0;
  for(const speed of sweep?[19,24,16]:[19]){
    for(const dir of [-1,1])for(let seat=0;seat<8;seat++){
      const ok=recover(dir,speed,live,seat);
      if(!ok)console.log('Unstable', {speed,dir,seat,live});
      if(speed===19)assert.ok(ok);
      total++;
      if(ok)passed++;
    }
  }
  console.log(live?'With attacks':'From rest',passed,'of',total);
}

// Exercise the host path with multiple occupied seats and a mid-lift handoff.
const sim=topple(1,19,false);
for(let i=0;i<360;i++){
  const occupied=i<120?0b00110001:i<240?0b11001110:255;
  const commands=[heading(21),heading(-15),heading(0),2,9,heading(38),2,1];
  const inputs=commands.map((k,n)=>occupied&(1<<n)?k:0);
  sim.enemy.assist(inputs,occupied,sim);
  for(let n=0;n<8;n++)if(occupied&(1<<n))assert.equal(inputs[n],commands[n]);
  if(occupied===255)assert.equal(sim.enemy.state.recovery,null);
  sim.step(inputs);
  sim.enemy.update(sim);
}
console.log('Occupied seats and handoff OK.');
