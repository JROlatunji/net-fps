import {Arena,LINK} from './brawl-view.js';
import {freePractice} from './free-practice.js';
import {limbMarkers} from './limb-markers.js';
import {YogFight} from './yog-fight.js';
import {bossCamera} from './yog-view.js';
import {order} from './limbs.js';

// Reuse the fight's jump and boot clearance without spawning an opponent.
export class Lesson {
  state={phase:'walk'};
  assist(inputs,occupied){
    const s=this.state;
    const seat=order.find(i=>occupied & (1<<i));
    const up=seat>=6?2:1;
    if(![3,4,6,7].includes(seat))return;
    if(s.phase==='walk'){
      if(inputs[seat]&up)this.lift=true;
      if(this.lift && inputs[seat]&(up===2?1:2))this.plant=true;
    }else if(s.phase==='release'){
      this.neutral=!inputs[seat];
    }
  }
  update(sim){
    const s=this.state;
    // Crossing the stick centre during a stride is not a jump request.
    if(s.phase!=='release' || !this.neutral || sim.down || sim.recovery)this.rest=null;
    else this.rest??=sim.t;
    if(this.rest!=null && sim.t-this.rest>=.25 && sim.footContacts().some(Boolean)){
      this.takeoff=null;
      Object.assign(s,{phase:'jump',special:'whip',left:.5,jumpVotes:0,jumped:false,queued:false});
    }
    if(sim.down || sim.recovery){
      if(s.phase==='jump')s.phase='release';
      s.special=null;
      return;
    }
    if(s.phase==='walk' && this.plant && sim.torso.getPosition().x>=1.5)s.phase='release';
    if(s.jumped && s.phase==='jump'){
      s.special=null;
      this.takeoff??=sim.t;
      if(!sim.footContacts().some(Boolean) && [9,12].every(i=>sim.parts[i].getPosition().y>2.18))s.phase='done';
      else if(sim.t-this.takeoff>1.5)s.phase='release';
    }
  }
}

export function brideModes(view){
  const {renderer,scene,camera,ps1,show}=view;
  const arena=view.arena ?? new Arena({...view,clearSky:true});
  const practice=freePractice(true,view.signal);
  const hud=document.getElementById('brawl');
  const markers=limbMarkers(hud,arena);
  const ui=document.createElement('section');
  ui.id='bride-modes';
  ui.innerHTML=`
    <nav aria-label="Bridezilla">
      <h1>Bridezilla</h1>
      <button data-mode="combine"><b>01</b>Combine animation</button>
      <button data-mode="lesson"><b>02</b>Walking &amp; jumping tutorial</button>
      <button data-mode="fight"><b>03</b>Boss fight</button>
    </nav>
    <div class="mode-tools"><button data-mode="menu">‹ Menu</button><button id="retry">Restart</button></div>
    <div class="lesson"></div>`;
  document.body.append(ui);
  const [menu,tools,tip]=ui.children;
  const retry=ui.querySelector('#retry');
  let mode,link,previous,last;
  function enter(next){
    if(next==='menu' && view.quit)return view.quit();
    mode=next;
    last=undefined;
    link=previous=arena.time=arena.track=arena.lastLink=0;
    const home=mode==='menu',film=mode==='combine',lesson=mode==='lesson';
    menu.hidden=!home;
    tools.hidden=home;
    tip.hidden=!lesson;
    retry.hidden=film;
    retry.textContent=film?'Replay':'Restart';
    practice.reset(lesson?new Lesson():mode==='fight'?new YogFight():null,lesson?4:view.seat ?? 2);
    hud.hidden=home||film;
    arena.enemy(null);
    arena.crown(0);
    arena.closeup(-1);
    document.querySelector('.bride-title').hidden=true;
    document.title='Bridezilla';
    renderer.domElement.setAttribute('aria-label',home?'Bridezilla':menu.querySelector('[data-mode="'+mode+'"]').textContent.slice(2));
    if(home)menu.querySelector('button').focus({preventScroll:true});
    else document.activeElement?.blur();
  }
  ui.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(button)enter(button.dataset.mode||mode);
  });
  addEventListener('keydown',e=>{
    if(e.key==='Escape' && mode!=='menu')enter('menu');
  },{signal:view.signal});
  enter(view.start ?? 'menu');
  function frame(now){
    const sim=practice.sim;
    if(mode==='combine'){
      link=Math.min(LINK,link+Math.min(.2,(now-(last??now))/1000));
      last=now;
      arena.draw({...sim.snapshot(),link},false,view.seat ?? 0);
      // (out of the white room: straight on to the fight)
      if(view.story && link===LINK){
        view.story=false;
        return enter('fight');
      }
      retry.hidden=link<LINK;
      return;
    }
    const home=mode==='menu',fight=mode==='fight';
    if(!home)practice.update(now);
    const state=sim.snapshot();
    const x=state.parts[0][0];
    state.link=LINK;
    if(fight)state.enemy=sim.enemy.state;
    arena.enemy(state.enemy);
    arena.time=home?now/1000:state.t;
    arena.pose(state,false,home?null:arena.pilots.find(u=>u.station===practice.mine));
    arena.lights(LINK);
    arena.shadows(show.rig,1,state);
    if(fight)bossCamera(camera,x);
    else{
      camera.fov=46;
      if(home){
        camera.position.set(26,7,20);
        camera.lookAt(0,10,0);
        camera.rotateY(Math.atan(.19*camera.aspect));
      }else{
        camera.position.set(x+9,7,32);
        camera.lookAt(x+2,10,0);
      }
      camera.updateProjectionMatrix();
    }
    if(mode==='lesson'){
      const phase=sim.enemy.state.phase;
      const knee=practice.mine===3||practice.mine===4;
      tip.textContent=sim.down||sim.recovery?'Getting up…':phase==='done'?'Jump cleared!':
        !knee && practice.mine<6?'Select a knee or hip':
        phase==='walk'?'1 / 2   Walk · ↑ ↓ Repeat':
        phase==='release'?'2 / 2   Let go to stop':'2 / 2   Jump · Hold ↑ then ↓';
    }
    if(!home){
      markers(sim.inputs,practice.mine);
      for(const [i,hit] of state.strikes.entries())if(hit && hit.t>previous)arena.sound.step(hit.power,i);
      previous=sim.t;
    }
    ps1.setFlash(0,0,0);
    ps1.begin();
    renderer.render(scene,camera);
    ps1.end();
    if(!home)arena.closeup(practice.mine);
  }
  if(view.quit)view.frame=frame;
  else renderer.setAnimationLoop(frame);
}
