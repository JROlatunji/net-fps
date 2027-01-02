import {bridePartners} from './crew-legs.js';
import {manoeuvre} from './yog-attacks.js';
import {standUp} from './stand-up.js';
import {YogFight} from './yog-fight.js';
import {Sentinels} from './sentinels.js';
import {limbMarkers} from './limb-markers.js';
import { DefaultLoadingManager } from 'three';
import { Brawl, STEP } from './ragdoll.js';
import {crewDisplay} from './crew-display.js';
import { Arena, LINK } from './brawl-view.js';
import { Room } from './brawl-room.js';
import { beatTicks, helpers, pilotMovement, followKnee, clearSword, order, seats, soloSeat } from './limbs.js';
import { IS_TOUCH, TouchControls, stickPoint } from './touch.js';


const params=new URLSearchParams(location.search);
const offline=document.documentElement.dataset.solo;
const hints=['↑↓ shoulder · ←→ elbow','↑↓ angle · ←→ reach','↑↓ aim · ←→ reach · ↗↘ diagonal',
  '↑↓ knee · ←→ foot','↑↓ knee · ←→ foot','↑↓ shoulder · ←→ elbow','↑↓ swing thigh','↑↓ swing thigh'];
export function playFight(view) {
  let arena=view.arena ?? new Arena(view);
  const listen=(type,fn)=>window.addEventListener(type,fn,{signal:view.signal});
  const panel=document.createElement('main');
  const $=id=>panel.querySelector('#'+id);
  panel.id='brawl';
  document.body.append(panel);
  // The only actions here are already in the Level 1 menus and pause screen.
  panel.innerHTML=`
    <header><div>${view.boss?'Bridezilla':'The Covenant'}</div><div id="room"></div><div id="distance"></div></header>
    <div id="result"></div>
    <footer>
      <div id="menu">
        <button class="gold" data-action="solo">Solo</button>
        <button data-action="roomHost">Host a game</button>
        <button data-action="roomWatch">Host as observer (TV)</button>
        <form data-room-form><input id="code" name="code" aria-label="Room code" maxlength="4" pattern="[a-zA-Z]{4}" placeholder="ABCD" autocomplete="off" required><button>Join</button></form>
      </div>
      <div id="commands"><span id="status" role="status"></span>
        <button data-action="play" class="gold">Play</button>
        <button data-action="resume" class="gold">Resume</button>
        <button data-action="quit">Quit to main menu</button>
      </div>
      <div id="roster"></div>
    </footer>
    <div id="limb-touch" hidden>
      <div class="touch-zone touch-move"></div><div class="stick-base"><div class="stick-knob"></div></div>
      <button data-touch="pause" aria-label="Pause">II</button>
    </div>`;
  const crew=crewDisplay(panel,true);
  let markers=limbMarkers(panel,arena);
  const action=name=>panel.querySelector('[data-action="'+name+'"]');
  const pauseButton=panel.querySelector('[data-touch="pause"]');
  if (offline) {
    action('roomHost').hidden=action('roomWatch').hidden=panel.querySelector('form').hidden=true;
  }
  const pads=[];
  const keys=new Set();
  const room=view.room ?? new Room(view.boss);
  let sim=new Brawl(view.boss), phase='title', link=LINK, acc=0, last=0, sent=0, remote=null;
  let beat=0, idle=0;
  let preferred=soloSeat(params.get('seat') ?? offline);
  const legSeats=order.slice(0,4);
  let lastUI='', previousMask=-1, connecting=false, guestPause=false;
  const stick=Object.assign(Object.create(TouchControls.prototype),{
    el:$('limb-touch'), base:panel.querySelector('.stick-base'), knob:panel.querySelector('.stick-knob'),
    move:{x:0,y:0},stickId:null,lookIds:new Map(),held:{},
  });
  stick.bindStick(panel.querySelector('.touch-move'),()=>view.boss && (room.mine===3 || room.mine===4));
  const clear=()=>{ keys.clear(); stick.release(); if (room.guest) room.input(0); };
  for (const n of order) {
    const char=view.show.people.crew[n].char;
    const pad=document.createElement('div');
    pad.innerHTML=`<img alt="" src="${DefaultLoadingManager.resolveURL('images/faces/'+char+'.jpg')}"><span>${seats[n]}</span>`;
    pads[n]=pad;
    $('roster').append(pad);
  }
  function takeSeat(n) {
    preferred=room.mine=n;
    room.occupied=1<<n;
    beat=idle=0;
  }
  function cycle(delta) {
    if (phase!=='paused' || room.code) return;
    clear();
    takeSeat(order[(order.indexOf(room.mine)+delta+order.length)%order.length]);
  }
  // Reuse horizontal movement while paused. Never reassign a network seat.
  let swipe;
  listen('pointerdown',e=>{
    swipe=phase==='paused' && !e.target.closest('button') ? stickPoint(e)[0] : null;
  });
  listen('pointerup',e=>{
    if (swipe!=null && Math.abs(stickPoint(e)[0]-swipe)>36) cycle(Math.sign(stickPoint(e)[0]-swipe));
    swipe=null;
  });
  function pause() {
    if (room.guest && (phase==='fight' || guestPause)) guestPause=!guestPause;
    else if (room.guest) return;
    else if (phase==='fight') phase='paused';
    else if (phase==='paused') phase='fight';
    clear();
  }
  pauseButton.onclick=pause;
  // Browsers can suppress the next synthetic click after a swipe.
  // Handle touch release directly and ignore any following click.
  const resume=action('resume');
  resume.onclick=()=>{ if (room.guest ? guestPause : phase==='paused') pause(); };
  resume.onpointerup=e=>{
    if (e.pointerType==='touch' && document.elementFromPoint(e.clientX,e.clientY)===resume) resume.onclick();
  };
  listen('keydown',e=>{
    if (e.target.tagName==='INPUT' || e.repeat || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.code==='Escape') pause();
    if (phase==='paused' && !room.code) {
      if (['KeyA','ArrowLeft'].includes(e.code)) cycle(-1);
      if (['KeyD','ArrowRight'].includes(e.code)) cycle(1);
      return;
    }
    if (['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) {
      e.preventDefault();
      keys.add(e.code);
    }
  });
  listen('keyup',e=>keys.delete(e.code));
  listen('blur',clear);
  document.addEventListener('visibilitychange',clear,{signal:view.signal});
  listen('pagehide',()=>room.close());
  function input() {
    if (guestPause || phase!=='fight' || room.mine<0) return 0;
    const key=(a,b)=>Number(keys.has('Key'+a)||keys.has('Arrow'+b));
    return pilotMovement(room.mine,stick.move.y+key('W','Up')-key('S','Down'),stick.move.x+key('D','Right')-key('A','Left'),false,view.boss);
  }
  function begin(skip=false) {
    clear();
    if (!room.code && preferred>=0) takeSeat(preferred);
    sim=new Brawl(view.boss);
    sim.enemy=view.boss?new YogFight():new Sentinels();
    sim.enemy.update(sim);
    phase=skip?'fight':'link';
    link=skip?LINK:0;
    beat=idle=acc=0;
  }
  action('solo').onclick=()=>begin();
  action('play').onclick=()=>begin();
  action('quit').onclick=()=>{
    if(view.quit)return view.quit();
    if (offline) {
      clear();
      phase='title';
      sim=new Brawl(view.boss);
      link=LINK;
      return;
    }
    params.delete('practice');
    params.delete('fight');
    location.replace(location.pathname+(params.size?'?'+params:''));
  };
  async function connect(join,observer=false) {
    if (connecting) return;
    connecting=true;
    const failed=()=>{
      room.close();
      remote=null;
      phase='title';
      guestPause=false;
      connecting=false;
      $('status').textContent='Room unavailable. Check the code or try again.';
      clear();
    };
    $('status').textContent='Connecting…';
    try {
      await room.open(join,s=>{
        if (s.phase!==phase) clear();
        remote=s;
        phase=s.phase;
      },failed,observer);
      if (!join) phase='lobby';
      connecting=false;
    } catch { failed(); }
  }
  action('roomHost').onclick=()=>connect('');
  action('roomWatch').onclick=()=>connect('',true);
  panel.querySelector('form').onsubmit=e=>{e.preventDefault();connect($('code').value.toUpperCase());};
  function ui(s) {
    const id=[phase,room.occupied,room.mine,connecting,room.code,guestPause].join('/');
    if (id!==lastUI) {
      lastUI=id;
      const title=phase==='title', lobby=phase==='lobby';
      $('menu').hidden=!title || connecting;
      $('roster').hidden=title || phase==='link' || Boolean(view.hangar && lobby);
      panel.querySelector('header').hidden=phase==='link';
      $('limb-touch').hidden=(!IS_TOUCH && !view.boss) || phase!=='fight' || guestPause;
      pauseButton.hidden=!IS_TOUCH;
      action('quit').hidden=!(lobby || guestPause || phase==='paused');
      // (the road to Eastbourne's only a drive, so far)
      action('play').hidden=!lobby || room.guest || Boolean(view.hangar?.course.along);
      action('resume').hidden=!guestPause && (room.guest || phase!=='paused');
      $('room').textContent=room.code;
      $('result').textContent=phase==='paused' || guestPause ? 'Paused' : '';
      const count=order.filter(i=>room.occupied & (1<<i)).length;
      if (!title) $('status').textContent=phase==='link' ? '' : view.hangar && lobby ? count+' / 8' : (seats[room.mine] ?? 'TV')+' · '+count+' / 8';
      if (!room.code && phase==='fight') {
        $('status').textContent=seats[room.mine]+' · '+(view.boss && !legSeats.includes(room.mine)?'Point to aim':view.boss && IS_TOUCH && [3,4].includes(room.mine)?'↑ Lift · ↓ Plant':hints[room.mine])+(IS_TOUCH ? ' · Pause to switch' : ' · Esc to switch');
      }
      if (!room.code && phase==='paused') {
        $('status').textContent=seats[room.mine]+(IS_TOUCH ? ' · Swipe to switch' : ' · ← → switch role');
      }
      for (const n of order) {
        pads[n].classList.toggle('mine',n===room.mine);
        pads[n].classList.toggle('bot',!(room.occupied & 1<<n));
      }
      panel.classList.toggle('guest',room.guest);
      panel.dataset.phase=phase;
    }
    $('distance').textContent=phase==='title' || phase==='lobby' ? (view.room?'Level 4 · Draft':'Practice') : Math.round(s.parts[0][0])+' m';
    for (const n of order) pads[n].classList.toggle('on',!!s.inputs[n]);
  }
  let lastDraw;
  function frame(now) {
    room.lobby=phase==='lobby' && !!view.hangar;
    if(!room.lobby && view.refreshCrew?.()){
      arena=view.arena;
      panel.querySelector('.limb-map').remove();
      markers=limbMarkers(panel,arena);
      for(const n of order)pads[n].querySelector('img').src='images/faces/'+view.show.people.crew[n].char+'.jpg';
      lastDraw=null;
    }
    const dt=Math.min(0.15,(now-last)/1000);
    last=now;
    let state;
    const mask=input();
    if(room.remote){
      remote=room.remote;
      if(remote.phase!==phase)clear();
      phase=remote.phase;
    }
    if (room.guest && remote) {
      if (now-sent>=85 || mask!==previousMask) {
        sent=now;
        previousMask=mask;
        room.input(mask);
      }
      state=remote;
    } else {
      const inputs=room.combine(mask,now);
      if (phase==='link') {
        link=Math.min(LINK,link+dt);
        if (link===LINK) phase='fight';
      } else if (phase==='fight') {
        acc+=dt;
        while (acc>=STEP-1e-9) {
          if(view.boss){
            bridePartners(sim,inputs,room.occupied);
          }else if (room.occupied!==255) {
            // Helpers wait for a person to move a leg. Give the team time
            // to pass through neutral between forward and back.
            if (legSeats.some(n=>(room.occupied & 1<<n) && (inputs[n]&3))) idle=0;
            else if (++idle>=beatTicks+17) beat=0;
            const bots=beat || !idle ? helpers(beat++) : Array(8).fill(0);
            for (const n of order) if (!(room.occupied & 1<<n)) inputs[n]=bots[n];
            for(const seat of [3,4]){
              if(room.occupied & (1<<seat))followKnee(inputs,room.occupied,seat);
            }
          }
          sim.enemy.assist(inputs,room.occupied);
          if(view.boss && !sim.down && !sim.recovery)clearSword(inputs,room.occupied);
          if(view.boss)standUp(sim,inputs,room.occupied);
          sim.step(view.boss?manoeuvre(sim,inputs,room.occupied):inputs,room.occupied);
          sim.enemy.update(sim);
          acc-=STEP;
        }
      }
      state={...sim.snapshot(),enemy:phase==='fight'?sim.enemy?.state:null,feet:sim.footContacts(),phase,inputs,link};
      if (now-sent>33 && room.members.size) {room.publish(state);sent=now;}
    }
    ui(state);
    if(phase==='fight')crew(state.inputs,state.feet,room.mine,false,room.occupied);
    const title=phase==='title'||phase==='lobby';
    const canvas=view.renderer.domElement;
    const draw=[title,state.link,state.t,room.mine,canvas.width,canvas.height];
    if(view.hangar){
      if(phase==='lobby')return view.hangar.frame(now);
      view.hangar.leave();
      view.hangar=null;
      view.resize();
    }
    if (!lastDraw || draw.some((v,i)=>v!==lastDraw[i])) arena.draw(state,title,room.mine);
    if(phase==='fight')markers(state.inputs,room.mine,room.occupied);
    lastDraw=draw;
  }
  if(view.room)phase='lobby';
  else if (params.has('practice') || params.has('fight')) begin(true);
  else if (offline) begin();
  if(view.room)view.frame=frame;
  else view.renderer.setAnimationLoop(frame);
  return {room,get sim(){return sim;},get phase(){return phase;}};
}
