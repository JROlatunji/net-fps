import {Drill} from './drill.js';
import {STEP} from './ragdoll.js';
import {crewDisplay} from './crew-display.js';
import {pilotMovement} from './limbs.js';
import {TouchControls} from './touch.js';

export function kneePractice(){
  document.title='The Covenant · Left knee';
  const hud=document.createElement('main');
  hud.id='brawl';
  hud.innerHTML=`<div class="touch-move"></div><div class="stick-base"><div class="stick-knob"></div></div>`;
  document.body.append(hud);
  const stick=Object.assign(Object.create(TouchControls.prototype),{
    el:hud,base:hud.querySelector('.stick-base'),knob:hud.querySelector('.stick-knob'),
    move:{x:0,y:0},stickId:null,lookIds:new Map(),held:{},
  });
  stick.bindStick(hud.querySelector('.touch-move'));
  const keys=new Set();
  const axis=(code,arrow)=>Number(keys.has('Key'+code)||keys.has('Arrow'+arrow));
  addEventListener('keydown',e=>{if(e.code.startsWith('Arrow'))e.preventDefault();keys.add(e.code);});
  addEventListener('keyup',e=>keys.delete(e.code));
  addEventListener('blur',()=>{keys.clear();stick.release();});
  const sim=new Drill();
  const display=crewDisplay(hud);
  let last,acc=0;
  return {sim,update(now){
    acc+=Math.min(.15,(now-(last??now))/1000);
    last=now;
    const input=pilotMovement(4,stick.move.y+axis('W','Up')-axis('S','Down'),
      stick.move.x+axis('D','Right')-axis('A','Left'),sim.paired);
    while(acc>=STEP){
      sim.freeStep(input);
      acc-=STEP;
    }
    display(sim.inputs,sim.footContacts(),4,sim.paired);
    return sim;
  }};
}
