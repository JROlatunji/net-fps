import {Drill} from './drill.js';
import {STEP} from './ragdoll.js';
import {movement,seats,axis} from './limbs.js';
import {TouchControls} from './touch.js';

// Display the actual stick directions, undoing the knee-axis inversion.
function crewDisplay(hud){
  const rows=[];
  for(const [side,roles] of [['Left',[7,4,5,2]],['Right',[6,3,0,1]]]){
    const group=document.createElement('aside');
    group.className='crew-panel';
    group.innerHTML='<strong>'+side+'</strong>';
    for(const i of roles){
      const row=document.createElement('div');
      row.innerHTML='<span>'+seats[i].replace(side+' ','').replace(/^./,c=>c.toUpperCase())+(i===4?' · You':'')+'</span><b></b>';
      if(i===4)row.className='pilot';
      rows[i]=row;
      group.append(row);
    }
    hud.append(group);
  }
  const arrows=['↙','↓','↘','←','·','→','↖','↑','↗'];
  const previous=[];
  return inputs=>rows.forEach((row,i)=>{
    const mask=inputs?.[i]??0;
    if(previous[i]===mask)return;
    previous[i]=mask;
    const y=axis(mask)*(i===3||i===4?-1:1);
    const arrow=row.lastElementChild;
    const x=axis(mask,2);
    arrow.setAttribute('aria-label',arrows[4+3*y+x]);
    arrow.textContent=mask?'↑':'·';
    arrow.style.transform='rotate('+Math.atan2(x,y)+'rad)';
    row.classList.toggle('active',!!mask);
  });
}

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
    const input=movement(4,stick.move.y+axis('W','Up')-axis('S','Down'),
      stick.move.x+axis('D','Right')-axis('A','Left'));
    while(acc>=STEP){
      sim.freeStep(input);
      acc-=STEP;
    }
    display(sim.inputs);
    return sim;
  }};
}
