import { Brawl, STEP } from './ragdoll.js';
import { Arena, LINK } from './brawl-view.js';
import { Room } from './brawl-room.js';
import { beatTicks, helpers, movement, order, seats, soloSeat } from './limbs.js';
import { IS_TOUCH, TouchControls } from './touch.js';

const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
export function playFight(view) {
  const arena=new Arena(view);
  const panel=document.createElement('main');
  panel.id='brawl';
  document.body.append(panel);
  // The only actions here are already in the Level 1 menus and pause screen.
  panel.innerHTML=`
    <header><div>The Covenant</div><div id="room"></div><div id="distance"></div></header>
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
    <div id="touch" hidden>
      <div class="touch-zone touch-move"></div><div class="stick-base"><div class="stick-knob"></div></div>
      <button data-touch="pause" aria-label="Pause">II</button>
    </div>`;
  const action=name=>panel.querySelector('[data-action="'+name+'"]');
  const pauseButton=panel.querySelector('[data-touch="pause"]');
  const pads=[];
  const keys=new Set();
  const room=new Room();
  let sim=new Brawl(), phase='title', link=LINK, acc=0, last=0, sent=0, remote=null;
  let beat=0, idle=0;
  const legSeats=order.slice(0,4);
  let lastUI='', previousMask=-1, connecting=false, guestPause=false;
  const stick=Object.assign(Object.create(TouchControls.prototype),{
    el:$('touch'), base:panel.querySelector('.stick-base'), knob:panel.querySelector('.stick-knob'),
    move:{x:0,y:0},stickId:null,lookIds:new Map(),held:{},
  });
  stick.bindStick(panel.querySelector('.touch-move'));
  const clear=()=>{ keys.clear(); stick.release(); if (room.guest) room.input(0); };
  for (const n of order) {
    const char=view.show.people.crew[n].char;
    const pad=document.createElement('div');
    pad.innerHTML=`<img alt="" src="images/faces/${char}.jpg"><span>${seats[n]}</span>`;
    pads[n]=pad;
    $('roster').append(pad);
  }
  function pause() {
    if (room.guest && (phase==='fight' || guestPause)) guestPause=!guestPause;
    else if (room.guest) return;
    else if (phase==='fight') phase='paused';
    else if (phase==='paused') phase='fight';
    clear();
  }
  pauseButton.onclick=action('resume').onclick=pause;
  addEventListener('keydown',e=>{
    if (e.target.tagName==='INPUT' || e.repeat || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.code==='Escape') pause();
    if (['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) {
      e.preventDefault();
      keys.add(e.code);
    }
  });
  addEventListener('keyup',e=>keys.delete(e.code));
  addEventListener('blur',clear);
  document.addEventListener('visibilitychange',clear);
  addEventListener('pagehide',()=>room.close());
  function input() {
    if (guestPause || phase!=='fight' || room.mine<0) return 0;
    const key=(a,b)=>Number(keys.has('Key'+a)||keys.has('Arrow'+b));
    return movement(room.mine,stick.move.y+key('W','Up')-key('S','Down'),stick.move.x+key('D','Right')-key('A','Left'));
  }
  function begin(skip=false) {
    clear();
    const seat=soloSeat(params.get('seat'));
    if (!room.code && seat>=0) {
      room.mine=seat;
      room.occupied=1<<seat;
    }
    sim=new Brawl();
    phase=skip?'fight':'link';
    link=skip?LINK:0;
    beat=idle=acc=0;
  }
  action('solo').onclick=()=>begin();
  action('play').onclick=()=>begin();
  action('quit').onclick=()=>{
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
      $('roster').hidden=title || phase==='link';
      panel.querySelector('header').hidden=phase==='link';
      $('touch').hidden=!IS_TOUCH || phase!=='fight' || guestPause;
      action('quit').hidden=!(lobby || guestPause || phase==='paused');
      action('play').hidden=!lobby || room.guest;
      action('resume').hidden=!guestPause && (room.guest || phase!=='paused');
      $('room').textContent=room.code;
      $('result').textContent=phase==='paused' || guestPause ? 'Paused' : '';
      const count=order.filter(i=>room.occupied & (1<<i)).length;
      if (!title) $('status').textContent=phase==='link' ? '' : (seats[room.mine] ?? 'TV')+' · '+count+' / 8';
      for (const n of order) {
        pads[n].classList.toggle('mine',n===room.mine);
        pads[n].classList.toggle('bot',!(room.occupied & 1<<n));
      }
      panel.classList.toggle('guest',room.guest);
      panel.dataset.phase=phase;
    }
    $('distance').textContent=phase==='title' || phase==='lobby' ? 'Practice' : Math.round(s.parts[0][0])+' m';
    for (const n of order) pads[n].classList.toggle('on',!!s.inputs[n]);
  }
  let lastDraw;
  function frame(now) {
    const dt=Math.min(0.15,(now-last)/1000);
    last=now;
    let state;
    const mask=input();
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
          if (room.occupied!==255) {
            // Helpers wait for a person to move a leg. Give the team time
            // to pass through neutral between forward and back.
            if (legSeats.some(n=>(room.occupied & 1<<n) && (inputs[n]&3))) idle=0;
            else if (++idle>=beatTicks+17) beat=0;
            const bots=beat || !idle ? helpers(beat++) : Array(8).fill(0);
            for (const n of order) if (!(room.occupied & 1<<n)) inputs[n]=bots[n];
          }
          sim.step(inputs);
          acc-=STEP;
        }
      }
      state={...sim.snapshot(),phase,inputs,link};
      if (now-sent>33 && room.members.size) {room.publish(state);sent=now;}
    }
    ui(state);
    const title=phase==='title'||phase==='lobby';
    const canvas=view.renderer.domElement;
    const draw=[title,state.link,state.t,room.mine,canvas.width,canvas.height];
    if (!lastDraw || draw.some((v,i)=>v!==lastDraw[i])) arena.draw(state,title,room.mine);
    lastDraw=draw;
  }
  if (params.has('practice') || params.has('fight')) begin(true);
  view.renderer.setAnimationLoop(frame);
  return {room,get sim(){return sim;},get phase(){return phase;}};
}
