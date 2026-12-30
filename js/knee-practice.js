import {Drill} from './drill.js';
import {STEP} from './ragdoll.js';
import {movement} from './limbs.js';
import {IS_TOUCH,TouchControls} from './touch.js';

export function kneePractice(){
  document.title='The Covenant · Left knee';
  const hud=document.createElement('main');
  hud.id='brawl';
  hud.innerHTML=`<div class="touch-move"></div><div class="stick-base"><div class="stick-knob"></div></div>
    <section style="position:absolute;top:3%;right:3%;box-sizing:border-box;width:min(94vw,315px);background:#10162aef;border-radius:8px;padding:12px 16px;box-shadow:0 4px 24px #10162a33">
      <div style="display:flex;justify-content:space-between;font-size:12px;color:#aec6ed"><span>Left knee</span><span id="score"></span></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0;font-size:clamp(16px,3vw,23px)"><span id="cue"></span><span id="move"></span></div>
      <div style="background:#43516c"><div id="beat" style="height:4px;background:#ffc766"></div></div>
    </section>`;
  document.body.append(hud);
  const el=id=>hud.querySelector('#'+id);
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
  let sim,frame,last,acc,playing,result,until,tries=0,wins=0;
  function reset(){
    sim=new Drill();
    // Run the actual hill approach so the checkpoint retains its momentum.
    for(frame=0;frame<1180;frame++)sim.tick();
    acc=0;
    playing=false;
    result='';
  }
  reset();
  return {sim,update(now){
    const dt=Math.min(.1,(now-(last??now))/1000);
    last=now;
    const input=movement(4,stick.move.y+axis('W','Up')-axis('S','Down'),
      stick.move.x+axis('D','Right')-axis('A','Left'));
    if(result && now>=until && !input)reset();
    if(!playing && input===9)playing=true;
    if(playing && !result){
      // Stretch the direction changes in real time, preserving 90 Hz physics.
      acc+=dt*(frame<1270?.58:frame<1328?.18:frame<1405?.54:1);
      while(acc>=STEP){
        sim.tick(input);
        frame++;
        acc-=STEP;
      }
      if(frame>=1510 || sim.down){
        const cleared=!sim.clipped && !sim.down && isFinite(sim.launch) &&
          [9,12].every(i=>sim.parts[i].getPosition().x>36);
        tries++;
        if(cleared)wins++;
        result=cleared?'Cleared':sim.clipped?'Clipped':'Missed';
        until=now+1550;
      }
    }
    const [cue,want,from,to]=!playing?['Hold to start',9,1180,1181]:
      frame<1294?['Crouch',9,1180,1294]:frame<1313?['Push',6,1294,1313]:
      frame<1390?['Tuck',9,1313,1390]:['Release',0,1390,1510];
    const touch=IS_TOUCH||stick.stickId!==null;
    el('score').textContent=tries?wins+' / '+tries+' clear':touch?'Drag on left':'WASD';
    el('cue').textContent=result||cue;
    el('move').textContent=result?(input?'Release':'Retrying…'):want===9?(touch?'Drag ↗':'W + D ↗'):want===6?(touch?'Drag ↙':'S + A ↙'):'Let go';
    el('move').style.color=input===want?'#74f5cd':'#ffc766';
    el('beat').style.width=(result?100:100*(frame-from)/(to-from))+'%';
    return sim;
  }};
}
