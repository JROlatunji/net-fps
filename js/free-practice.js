import {kneePad} from './knee-pad.js';
import {YogFight} from './yog-fight.js';
import {Sentinels} from './sentinels.js';
import {Drill} from './drill.js';
import {STEP} from './ragdoll.js';
import {crewDisplay} from './crew-display.js';
import {pilotMovement,seats,soloSeat} from './limbs.js';
import {TouchControls} from './touch.js';

export function freePractice(boss=false){
  const preferred=soloSeat(new URLSearchParams(location.search).get('seat') ?? document.documentElement.dataset.startSeat);
  let mine=preferred<0?(boss?2:4):preferred;
  const hud=document.createElement('main');
  hud.id='brawl';
  hud.className='free-play';
  hud.innerHTML=`<div class="touch-move"></div><div class="stick-base"><div class="stick-knob"></div></div>`;
  document.body.append(hud);
  const stick=Object.assign(Object.create(TouchControls.prototype),{
    el:hud,base:hud.querySelector('.stick-base'),knob:hud.querySelector('.stick-knob'),
    move:{x:0,y:0},stickId:null,lookIds:new Map(),held:{},
  });
  stick.bindStick(hud.querySelector('.touch-move'));
  const pad=boss && kneePad(hud,stick);
  const keys=new Set();
  const axis=(code,arrow)=>Number(keys.has('Key'+code)||keys.has('Arrow'+arrow));
  addEventListener('keydown',e=>{if(hud.hidden)return;if(e.code.startsWith('Arrow'))e.preventDefault();keys.add(e.code);});
  addEventListener('keyup',e=>keys.delete(e.code));
  addEventListener('blur',()=>{keys.clear();stick.release();});
  let sim=new Drill(boss);
  sim.enemy=boss?new YogFight():new Sentinels();
  sim.enemy.update(sim);
  const display=crewDisplay(hud);
  function select(seat){
    if(!Number.isInteger(seat)||!seats[seat])return;
    mine=seat;
    keys.clear();
    stick.release();
    if(pad)pad.select(mine);
    document.title=(boss?'Bridezilla':'The Covenant')+' · '+seats[mine];
    display(sim.inputs,sim.footContacts(),mine,sim.paired);
  }
  select(mine);
  hud.addEventListener('pointerdown',e=>{
    const role=e.target.closest('[data-seat]');
    if(role && e.button===0)select(Number(role.dataset.seat));
  });
  hud.addEventListener('keydown',e=>{
    if(e.target.matches('[data-seat]') && ['Enter',' '].includes(e.key)){
      e.preventDefault();
      select(Number(e.target.dataset.seat));
    }
  });
  let last,acc=0;
  return {get sim(){return sim;},reset(enemy,seat){
    sim=new Drill(boss);
    sim.enemy=enemy;
    enemy?.update(sim);
    last=undefined;
    acc=0;
    select(seat);
  },get mine(){return mine;},update(now){
    acc+=Math.min(.15,(now-(last??now))/1000);
    last=now;
    const move=pad && acc>=STEP?pad.read():stick.move;
    const input=pilotMovement(mine,move.y+axis('W','Up')-axis('S','Down'),
      move.x+axis('D','Right')-axis('A','Left'),sim.paired,boss);
    while(acc>=STEP){
      sim.freeStep(input,mine);
      acc-=STEP;
    }
    display(sim.inputs,sim.footContacts(),mine,sim.paired);
    return sim;
  }};
}
