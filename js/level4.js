// Level 4 runs on Game's canvas and frame loop. The host's roster fixes the
// eight cockpit assignments for the combine, including the vacant seats.
import { Scene, PerspectiveCamera, DirectionalLight, HemisphereLight } from 'three';
import { Combine } from './combine.js';
import { Arena } from './brawl-view.js';
import { brideModes } from './bride-modes.js';
import { playFight } from './brawl-play.js';
import { hangar } from './hangar.js';
import { HARBOUR } from './harbour-course.js';
import { PROVING } from './proving.js';
import { guestRole, CHARACTERS } from './party.js';

const SPARES = ['groom','bestman','dj','ex','manager','maid','flower','ring', ...CHARACTERS.map(([id]) => id)];
function crew(room, start, character, picked) {
  const seats = picked ? [...picked] : room ? room.pilots.map(c => c && guestRole(c)) : Array(8).fill(null);
  if (!room && !picked) seats[start === 'lesson' ? 4 : start === 'combine' ? 0 : 2] = guestRole(character);
  return seats.map((char, i) => {
    seats[i] = char || SPARES.find(id => !seats.includes(id));
    return { char: seats[i] };
  });
}

export function mountBride(game, room, cp, quit, settings) {
  const { renderer, ps1 } = game;
  const canvas = renderer.domElement;
  const title = document.title, label = canvas.getAttribute('aria-label');
  const start = cp === -2 ? 'combine' : cp === -3 ? 'lesson' : cp === -4 || room ? 'fight' : 'hangar';
  // (the road to Eastbourne's its own part of the level: the white room, but for where it is)
  const course = (room ? room.course === 'harbour' : cp === -5) ? HARBOUR : PROVING;
  const camera = new PerspectiveCamera(39, 1, .1, 1500);
  const controls = new AbortController();
  const view = { renderer, ps1, camera, room, start, quit, boss:true, signal:controls.signal };
  document.body.classList.add('boss-game');
  let picked;
  const roster = () => crew(room, start, settings.character, picked);
  function buildScene() {
    const scene = view.scene = new Scene();
    const key = new DirectionalLight(0xffecd3, 2.45);
    const rim = new DirectionalLight(0x97beff, 3.2);
    key.position.set(-4,6,6);
    rim.position.set(4,3,-5);
    const pilots = roster();
    const show = view.show = new Combine({
      bridal:true, net:{ roster:() => pilots }, lambert:o => game.lambert(o), crewFigure:m => game.crewFigure(m)
    }, true);
    scene.add(key, rim, new HemisphereLight(0xd7e5ff,0xb9a7f8,1.38), show.root);
    view.arena = new Arena(view);
    view.arena.sound.unlock(settings.volume / 100, settings.music / 100);
  }
  function releaseScene() {
    if (!view.arena) return;
    view.arena.sound.close();
    view.scene.traverse(o => {
      if (o.userData.shared) return;
      o.geometry?.dispose();
      if (o.material) for (const m of [o.material].flat()) m.dispose();
    });
    document.querySelectorAll('.limb-camera,.bride-title,.yog-status').forEach(el => el.remove());
  }
  // The white room, where everybody gets into a tank (hangar.js): with other
  // people it's where you wait for the host.
  const white = { course, game, renderer, ps1, camera, signal:controls.signal, settings, room, quit };
  if (start !== 'hangar') buildScene();
  if (room) {
    view.hangar = hangar(white);
    view.arena.enemy(null); // (nor its name over the room code)
  }
  if (room) {
    let cast = room.pilots.join();
    view.refreshCrew = () => {
      if (cast === room.pilots.join()) return false;
      cast = room.pilots.join();
      releaseScene();
      buildScene();
      return true;
    };
    playFight(view);
  } else if (start === 'hangar') {
    view.hangar = hangar({ ...white, char:guestRole(settings.character), spares:[...new Set(SPARES)].filter(id => id !== guestRole(settings.character)).slice(0,7),
      done:(pilots,seat) => {
        view.hangar = null;
        view.resize();
        picked = pilots;
        Object.assign(view,{ seat, start:'combine', story:true });
        buildScene();
        brideModes(view);
      } });
    view.frame = view.hangar.frame;
  } else brideModes(view);
  view.resize = () => {
    const w = document.body.clientWidth, h = document.body.clientHeight;
    // (the road signs are drawn at the screen's own pixels)
    renderer.setPixelRatio(view.hangar?.sharp ? Math.min(2,window.devicePixelRatio || 1) : 1);
    renderer.setSize(w,h);
    camera.aspect = w/h;
    camera.updateProjectionMatrix();
    ps1.resize(w,h);
  };
  view.close = () => {
    controls.abort();
    view.hangar?.leave();
    releaseScene();
    document.querySelectorAll('#brawl,#bride-modes').forEach(el => el.remove());
    document.body.classList.remove('boss-game');
    document.title = title;
    if (label === null) canvas.removeAttribute('aria-label');
    else canvas.setAttribute('aria-label',label);
    ps1.dither = settings.dither;
    ps1.setFlash(0,0,0);
  };
  return view;
}
