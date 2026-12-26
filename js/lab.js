// Level 2 as the player sees it (three.js), for game.js: the map in level2.js,
// drawn from the Groom's concept picture (Dec 23). So far the arrival: a
// subway car with its doors open on a storm, a steel walkway over the sea, the
// wrecked lab on its rock with a fire in it, and the rocket behind.
//
// It stands in for Scenery (scenery.js) while the map's the lab, so it has the
// same few things game.js asks one for. Everything still is merged per
// material; what moves (the rain, sea, fire, steam and clouds) is a few meshes.
// Through its doors is Quarantine: two wards with glass between them, a grid
// and a button in each (ward.js), what the ones in costume are wearing (Codex's
// models, models/level-2), and Dr Quench's wedding decorations everywhere (wedding.js).
// Dr Quench himself (models/level-2/DrQuench) is up in his window.

import * as THREE from 'three';
import { pixelTexture } from './ps1.js';
import { merge, worldBox } from './scenery.js';
import { CastFigure, castModel } from './cast.js';
import { Maze } from './maze.js';
import { Rehearsal } from './rehearsal.js';
import { MAZE } from './labmaze.js';
import { fitted } from './props.js';
import { Office } from './office.js';
import { ChemLab } from './chemlab.js';
import { Church } from './church.js';
import { DRESSED, DRUNK } from './horde.js';
import { LINES, lineTime } from './grace.js';
import { decorate } from './wedding.js';
import { inBelly, CAR, DECKS, DOOR, DOORS, EXIT, FRONT, GLASS, sideOf, HOLE, LABS, MEET, PASSAGE, PHONE, RAILS, ROCKET, RUBBLE, SEA, STAIRS,
  OFFICE_Z, PRACTICE, TERRACE, UP, WARD, WINDOW, PIT, DROP_AT, DZ, MAZE_AT, SHUTTERS, AID, BRIDE, CHEM, PAD, hallOf, inFrom,
} from './level2.js';

export const LAB_AIR = [0x28323f, 14, 210]; // the storm: [colour, near, far]
export const LAB_SKY = { moon: 0.75, sky: 1.35 };
const WARD_AIR = [0x12181a, 4, 34]; // and inside: close
const PIT_AIR = [0x1c0708, 5, 36]; // and under it
const MAZE_AIR = [0x020304, 1.5, 15]; // and in the maze
const BRIDE_AIR = [0x1a0d12, 16, 90]; // and the church
const BELLY_AIR = [0x2a0a12, 10, 40]; // inside her
const GULLET_AIR = [0x1a0310, 5, 26]; // and on the way there
const NIGHT_AIR = [0x1a2636, 30, 260]; // and out the back of it
const CHEM_AIR = [0x101a10, 6, 46]; // and in the chemistry lab
const BEHIND = { r: 1, t: 4, s: 99, o: 1, op: [1, 1], pk: [0, 0], cs: [], z: [0, 0], w: 0, m: [4, 4], n: 0 };
const _ahead = new THREE.Vector3();
const WARD_SKY = { moon: 0.1, sky: 0.8 };
const MAX_GUESTS = 16;
const DROPS = 900;
const FALL = 15; // m/s
const WIND = 0.24; // m the rain leans, for each it falls

// The same scatter every time (and for everyone)
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = (l) => l[Math.floor(rnd() * l.length)];
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// --- Textures: 64 to 128 pixels, drawn here -------------------------------------
const speck = (g, s, n, colors, w = 1, h = 1) => {
  for (let i = 0; i < n; i++) {
    g.fillStyle = pick(colors);
    g.fillRect(Math.floor(rnd() * s), Math.floor(rnd() * s), w, h);
  }
};
const fill = (g, s, c) => {
  g.fillStyle = c;
  g.fillRect(0, 0, s, s);
};
const streaks = (g, s, n, color, long) => {
  for (let i = 0; i < n; i++) {
    const x = Math.floor(rnd() * s);
    const y = Math.floor(rnd() * s);
    const l = long * (0.4 + rnd());
    for (let k = 0; k < l; k++) {
      g.fillStyle = color + Math.round(90 * (1 - k / l)).toString(16).padStart(2, '0');
      g.fillRect(x, (y + k) % s, 1 + (k < l * 0.3 ? 1 : 0), 1);
    }
  }
};
const crack = (g, x, y, len, color = '#15171a') => {
  let a = rnd() * 6.28;
  g.fillStyle = color;
  for (let k = 0; k < len; k++) {
    a += (rnd() - 0.5) * 0.9;
    x += Math.cos(a);
    y += Math.sin(a);
    g.fillRect(Math.round(x), Math.round(y), 1, 1);
  }
};
const TEX = {
  concrete: [128, (g, s) => {
    fill(g, s, '#6b7072');
    speck(g, s, 1500, ['#62676a', '#747a7c', '#5c6164', '#7a8081'], 2, 2);
    for (let y = 0; y < s; y += 42) {
      g.fillStyle = '#474c50';
      g.fillRect(0, y, s, 1);
      g.fillStyle = '#7f8586';
      g.fillRect(0, y + 1, s, 1);
    }
    g.fillStyle = '#4d5256';
    for (const x of [0, 64]) g.fillRect(x, 0, 1, s);
    for (const x of [8, 56, 72, 120]) for (const y of [8, 34, 50, 76, 92, 118]) g.fillRect(x, y, 2, 2);
    streaks(g, s, 34, '#2b2f33', 38);
    for (let k = 0; k < 6; k++) crack(g, rnd() * s, rnd() * s, 26);
  }],
  slab: [64, (g, s) => {
    fill(g, s, '#5b6062');
    speck(g, s, 700, ['#525759', '#666b6d', '#4c5153', '#70767a'], 2, 1);
    for (let k = 0; k < 4; k++) crack(g, rnd() * s, rnd() * s, 22, '#2c3033');
    g.fillStyle = '#3c4144';
    g.fillRect(0, 0, s, 1);
    g.fillRect(0, 0, 1, s);
  }],
  // bars you can see the sea through (alpha)
  grating: [64, (g, s) => {
    g.clearRect(0, 0, s, s);
    for (let y = 0; y < s; y += 8) {
      g.fillStyle = '#6e6f70';
      g.fillRect(0, y, s, 2);
      g.fillStyle = '#3b3a3a';
      g.fillRect(0, y + 2, s, 2);
    }
    for (let x = 0; x < s; x += 16) {
      g.fillStyle = '#5a5958';
      g.fillRect(x, 0, 3, s);
    }
    g.globalCompositeOperation = 'source-atop';
    speck(g, s, 260, ['#7a4a2c', '#8b5530', '#5c3a26', '#8d9092'], 2, 1);
  }],
  rust: [64, (g, s) => {
    fill(g, s, '#5c4638');
    speck(g, s, 900, ['#6f4a32', '#4a3a31', '#7d5233', '#56504c', '#413a37'], 2, 2);
    streaks(g, s, 12, '#241c18', 20);
  }],
  // the subway car: cream panels, rusting at the seams
  panel: [128, (g, s) => {
    fill(g, s, '#a39b80');
    speck(g, s, 900, ['#9b9378', '#aaa288', '#958d72'], 2, 2);
    g.fillStyle = '#6d6652';
    for (const x of [0, 64]) g.fillRect(x, 0, 2, s);
    for (const y of [0, 64]) g.fillRect(0, y, s, 2);
    g.fillStyle = '#c0b89c';
    for (const x of [2, 66]) g.fillRect(x, 0, 1, s);
    streaks(g, s, 26, '#6b4a2c', 24);
    for (const [x, y] of [[0, 0], [64, 0], [0, 64], [64, 64]]) for (let k = 0; k < 40; k++) {
      g.fillStyle = pick(['#7c5231', '#8d6238', '#6a4a30']);
      g.fillRect(x + rnd() * rnd() * 22, y + rnd() * rnd() * 26, 2, 2);
    }
  }],
  lino: [64, (g, s) => {
    fill(g, s, '#26282b');
    speck(g, s, 420, ['#33363a', '#1d1f21', '#45494d', '#2c2f33']);
    for (let k = 0; k < 9; k++) {
      // (wet from the door)
      g.fillStyle = '#4c5660';
      g.fillRect(rnd() * s, rnd() * s, 4 + rnd() * 9, 1);
    }
  }],
  steel: [64, (g, s) => {
    fill(g, s, '#777a7a');
    for (let y = 0; y < s; y++) {
      g.fillStyle = pick(['#727576', '#7d8080', '#6c6f70', '#777a7a']);
      g.fillRect(0, y, s, 1);
    }
    streaks(g, s, 14, '#5a4030', 16);
  }],
  rock: [64, (g, s) => {
    fill(g, s, '#4a4a48');
    speck(g, s, 800, ['#403f3e', '#565552', '#37383a', '#605d57'], 3, 2);
    for (let k = 0; k < 7; k++) crack(g, rnd() * s, rnd() * s, 24, '#26282a');
  }],
  wardfloor: [128, (g, s) => {
    for (let y = 0; y < s; y += 32) for (let x = 0; x < s; x += 32) {
      g.fillStyle = (x + y) % 64 ? '#5e6d68' : '#83918a';
      g.fillRect(x, y, 32, 32);
      g.fillStyle = '#37433f';
      g.fillRect(x, y, 32, 1);
      g.fillRect(x, y, 1, 32);
    }
    speck(g, s, 700, ['#55635e', '#4a5752', '#7b8983', '#6c7a74'], 3, 2);
    for (let k = 0; k < 8; k++) crack(g, rnd() * s, rnd() * s, 28, '#2a3431');
    // (green, dried)
    for (let k = 0; k < 90; k++) {
      g.fillStyle = pick(['#5c7434aa', '#4b6130aa', '#6f8a3caa']);
      g.fillRect(74 + Math.cos(k) * rnd() * 26, 60 + Math.sin(k) * rnd() * 20, 4, 3);
    }
  }],
  tiles: [64, (g, s) => {
    fill(g, s, '#b9c2be');
    speck(g, s, 260, ['#a7b2ae', '#c9d1cd', '#98a19c'], 2, 2);
    g.fillStyle = '#7e8a86';
    for (let k = 0; k < s; k += 8) {
      g.fillRect(k, 0, 1, s);
      g.fillRect(0, k, s, 1);
    }
  }],
};
const texture = (name) => pixelTexture(TEX[name][0], TEX[name][1], true);
// one picture, any shape, with nothing behind it (alpha)
export function picture(w, h, draw) {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  return t;
}

// How much bigger than Codex made them each thing is drawn
const WORN = { 1: 1.35, 2: 1.15, 4: 2.1, 8: 1.35, 16: 2.3, 32: 1.1 };
// Dr Quench's faces (images/quench), and on each: his eyes (x, x, y) and his mouth (x, y)
const QUENCH = {
  lonely: [60, 77, 43, 68, 62], laughing: [69, 84, 41, 73, 59], furious: [66, 82, 43, 72, 61], sinister: [63, 79, 45, 69, 62],
  panicked: [62, 76, 43, 66, 62], despair: [61, 63, 51, 67, 66], pleading: [64, 80, 43, 67, 62], dreaming: [63, 80, 43, 69, 58],
  betrayed: [62, 77, 45, 66, 63], ecstatic: [62, 78, 42, 72, 59], exhausted: [64, 78, 45, 68, 62], sorry: [63, 77, 46, 70, 63],
};
const IDLE = ['despair', 'lonely', 'exhausted', 'sorry', 'despair', 'pleading']; // nobody's doing anything to him
const HEARS = { lab1: 'lonely', lab3: 'lonely', lab4: 'pleading', lab6: 'betrayed', lab7: 'despair', lab10: 'laughing', guest3: 'betrayed', guest4: 'pleading', mag1: 'sinister' }; // the others talking about him
const TAKES = { right: 'ecstatic', wrong: 'betrayed', floor: 'laughing', press: 'pleading', down: 'laughing', wipe: 'ecstatic', turn: 'sinister', wave: 'laughing', swarm: 'laughing', labdoor: 'dreaming', sealed: 'dreaming', chemboom: 'panicked', cableoff: 'panicked' };
const _bone = new THREE.Matrix4();
const _bind = new THREE.Matrix4();
const _big = new THREE.Vector3();

export class Lab {
  constructor(game) {
    this.game = game;
    this.root = new THREE.Group();
    game.scene.add(this.root);
    // (what game.js asks a Scenery for)
    this.gated = new Map();
    this.wave = null;
    this.escortV = 0;
    this.bolt = 0; // lightning, 0 to 1 (game.js updateAir lights the world with it)
    this.boltT = 9;
    Object.assign(game.air, { near: LAB_AIR[1], far: LAB_AIR[2], out: 0, city: 0 }).c.set(LAB_AIR[0]);
    seed = 7;
    this.mats = new Map();
    this.parts = new Map(); // material → [geometries]
    this.own = []; // everything to let go of
    this.buildTrain();
    this.buildWalkway();
    this.buildLab();
    this.buildRocks();
    this.buildRocket();
    this.buildWards();
    this.party = decorate(this); // (what of it moves: called each frame)
    this.finish();
    this.buildDoors();
    this.buildFits();
    this.buildSea();
    this.buildSky();
    this.buildFire();
    this.buildSteam();
    this.buildCrying();
    this.halls = [new Office(this), new Maze(this), new Rehearsal(this)]; // (as level2.js HALLS)
    this.chem = new ChemLab(this);
    this.bride = new Church(this);
    this.buildRain();
    this.buildLights();
  }

  dispose() {
    this.root.removeFromParent();
    this.root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      for (const m of [o.material].flat()) if (m) (o.userData.shared || m.map?.dispose(), m.dispose());
    });
  }

  // (nothing here goes dark, or comes back on)
  powerOut() {
    return false;
  }
  powerOn() {
    return [];
  }

  // --- Building ---------------------------------------------------------------
  // A material by name: a texture above (lit), or a colour; `glow`: lit by nothing
  mat(name) {
    if (this.mats.has(name)) return this.mats.get(name);
    const g = this.game;
    const side = THREE.DoubleSide;
    let m;
    if (name === 'grating') m = g.lambert({ map: texture(name), alphaTest: 0.5, side });
    else if (TEX[name]) m = g.lambert({ map: texture(name) });
    else if (name === 'paint') m = g.lambert({ vertexColors: true });
    else if (name === 'glow') m = g.ps1.patch(new THREE.MeshBasicMaterial({ vertexColors: true }));
    this.mats.set(name, m);
    return m;
  }

  put(name, geo) {
    if (!this.parts.has(name)) this.parts.set(name, []);
    this.parts.get(name).push(geo);
    return geo;
  }

  // A box by its extents: with a texture (s metres a tile), or painted a colour
  box(name, x0, x1, y0, y1, z0, z1, s = 2) {
    return this.put(name, worldBox({ x: x0, y: y0, z: z0 }, { x: x1, y: y1, z: z1 }, s));
  }
  // Any shape in one colour. `lit` false: it glows, or is shaded here by which way it faces
  paint(geo, color, lit = true, shade = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.computeVertexNormals();
    const c = new THREE.Color(color);
    const n = g.attributes.normal;
    const out = [];
    for (let i = 0; i < n.count; i++) {
      const k = shade ? 1 - shade + shade * Math.max(0, 0.45 * n.getX(i) + 0.35 * n.getY(i) + 0.75 * n.getZ(i)) : 1;
      out.push(c.r * k, c.g * k, c.b * k);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(out, 3));
    return this.put(lit ? 'paint' : 'glow', g);
  }
  block(x0, x1, y0, y1, z0, z1, color, lit = true, shade = 0) {
    return this.paint(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), color, lit, shade);
  }
  // A bar from one point to another
  bar(a, b, r, color, lit = true, shade = 0) {
    const d = b.clone().sub(a);
    const g = new THREE.CylinderGeometry(r, r, d.length(), 4);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()));
    g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    return this.paint(g, color, lit, shade);
  }

  // Everything that's still, one mesh for each material
  finish() {
    for (const [name, geos] of this.parts) {
      const mesh = new THREE.Mesh(merge(geos), this.mat(name));
      if (geos[0].attributes.color) mesh.geometry.setAttribute('color', new THREE.Float32BufferAttribute(geos.flatMap((g) => [...g.attributes.color.array]), 3));
      mesh.matrixAutoUpdate = false;
      this.root.add(mesh);
      for (const g of geos) g.dispose();
    }
    this.parts.clear();
  }
  add(geo, material, x = 0, y = 0, z = 0) {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    this.root.add(m);
    return m;
  }
  sheet(w, h, map, x, y, z, turn = 0, opts = {}) {
    const m = this.add(new THREE.PlaneGeometry(w, h), this.game.lambert({ map, transparent: true, alphaTest: 0.1, ...opts }), x, y, z);
    m.rotation.y = turn;
    return m;
  }

  // --- The subway car, and the viaduct it came in on -----------------------------
  buildTrain() {
    const C = CAR;
    const [d0, d1] = C.door;
    this.box('lino', C.x0, C.x1, -0.06, 0, C.z0, C.z1, 1.5);
    this.box('panel', C.x0, C.x1, C.h, C.h + 0.1, C.z0, C.z1, 2.4);
    // the curve where the walls meet the roof
    for (const [z, s] of [[C.z0 + 0.15, 1], [C.z1 - 0.15, -1]]) {
      const g = new THREE.BoxGeometry(C.x1 - C.x0, 0.05, 0.62).rotateX(s * 0.7).translate(0, C.h - 0.2, z + s * 0.19);
      this.paint(g, '#a89f86');
    }
    // the walls: a panel, a row of windows, a panel
    const [w0, w1] = [1.0, 2.15];
    const wall = (z0, z1, a, b, posts) => {
      this.box('panel', a, b, 0, w0, z0, z1, 2);
      this.box('panel', a, b, w1, C.h, z0, z1, 2);
      for (const x of posts) this.box('panel', x - 0.18, x + 0.18, w0, w1, z0, z1, 2);
      this.block(a, b, w0 - 0.05, w0, z0 - 0.03, z1 + 0.03, '#77776f');
      this.block(a, b, w1, w1 + 0.04, z0 - 0.03, z1 + 0.03, '#77776f');
    };
    wall(C.z1 - 0.15, C.z1, C.x0, C.x1, [-9, -6.2, -3.4, -1.1, 1.1, 3.4, 6.2, 9]);
    wall(C.z0, C.z0 + 0.15, C.x0, d0 - 0.75, [-9, -5.6, d0 - 0.93]);
    wall(C.z0, C.z0 + 0.15, d1 + 0.75, C.x1, [d1 + 0.93, 5.6, 9]);
    // the doorway: steel posts, a step, and its doors slid back either side
    for (const s of [-1, 1]) {
      const x = s < 0 ? d0 : d1;
      this.box('steel', Math.min(x, x + s * 0.75), Math.max(x, x + s * 0.75), 0, C.h, C.z0, C.z0 + 0.15, 1.2);
      this.box('rust', x - 0.07, x + 0.07, 0, C.h, C.z0 - 0.1, C.z0 + 0.24, 1);
      this.block(x + s * 0.2, x + s * 0.55, 0.95, 1.95, C.z0 - 0.02, C.z0 + 0.17, '#1c2530');
      this.block(x + s * 0.62, x + s * 0.68, 0.85, 1.35, C.z0 + 0.15, C.z0 + 0.2, '#b8bbb8');
    }
    this.box('steel', d0, d1, C.doorH, C.h, C.z0 - 0.05, C.z0 + 0.2, 1.2);
    this.box('steel', d0, d1, 0, 0.03, C.z0 - 0.12, C.z0 + 0.3, 0.8);
    for (const x of [C.x0, C.x1 - 0.2]) this.box('panel', x, x + 0.2, 0, C.h, C.z0, C.z1, 2);
    for (const s of [-1, 1]) this.block(s * 8.79 - 0.02, s * 8.79 + 0.02, 0.1, 2.1, 1.3, 2.3, '#5c6365');
    // seats, blue and scooped, with a rail at the ends
    for (const [x0, x1] of [[C.x0 + 0.3, -2.9], [2.9, C.x1 - 0.3]]) {
      for (const [z, s] of [[C.z1 - 0.15, -1], [C.z0 + 0.15, 1]]) {
        const n = 6;
        for (let k = 0; k < n; k++) {
          const [a, b] = [x0 + ((x1 - x0) * k) / n + 0.02, x0 + ((x1 - x0) * (k + 1)) / n - 0.02];
          const at = (p, q) => [Math.min(z + s * p, z + s * q), Math.max(z + s * p, z + s * q)];
          this.block(a, b, 0.36, 0.46, ...at(0.05, 0.58), '#4b6180');
          this.block(a, b, 0.46, 0.92, ...at(0.0, 0.09), '#435877');
        }
        this.block(x0, x1, 0, 0.34, Math.min(z, z + s * 0.4), Math.max(z, z + s * 0.4), '#3b3f42');
        const end = x0 < 0 ? x1 : x0;
        this.bar(V(end, 0.45, z + s * 0.55), V(end, 1.25, z + s * 0.5), 0.022, '#a9adac');
        this.bar(V(end, 1.25, z + s * 0.5), V(end, 1.4, z + s * 0.1), 0.022, '#a9adac');
      }
    }
    // poles and rails to hold
    for (const x of [-2.6, 2.6, -5.8, 5.8]) this.bar(V(x, 0, 2), V(x, C.h, 2), 0.026, '#b4b8b6');
    for (const z of [0.9, 3.1]) this.bar(V(C.x0 + 0.3, 2.62, z), V(C.x1 - 0.3, 2.62, z), 0.02, '#b4b8b6');
    // the lights, two of them out
    for (const [x, on] of [[-6, 1], [-3, 1], [0, 1], [3, 0], [6, 1]]) this.block(x - 1.1, x + 1.1, C.h - 0.05, C.h - 0.01, 1.8, 2.2, on ? '#fff0cc' : '#4a4a44', !on);
    // an empty frame where an advert was, and the emergency button
    this.block(-2.45, -2.33, 1.35, 1.47, C.z0 + 0.15, C.z0 + 0.19, '#b5261c');

    // outside: more cars either side, on a concrete viaduct that goes off into the storm
    for (const s of [-1, 1]) {
      const [a, b] = [s * 9.5, s * 28];
      this.box('steel', Math.min(a, b), Math.max(a, b), -0.4, C.h + 0.25, C.z0, C.z1, 3);
      this.block(Math.min(a, b) + 0.6, Math.max(a, b) - 0.6, 1.0, 1.9, C.z0 - 0.02, C.z1 + 0.02, '#141b24');
    }
    this.box('steel', C.x0, C.x1, -0.5, -0.06, C.z0 + 0.02, C.z1, 2);
    this.box('rust', C.x0, C.x1, C.h + 0.1, C.h + 0.32, C.z0 + 0.1, C.z1 - 0.1, 3);
    this.box('slab', -150, 150, -1.7, -0.9, -0.05, 4.8, 4);
    for (const x of [-120, -90, -62, -38, -18, 0, 18, 38, 62, 90, 120]) this.box('concrete', x - 1.2, x + 1.2, SEA - 4, -1.7, 0.6, 3.8, 4);
    for (const x of [-7, -4, 4, 7, -12, -25, 12, 25]) this.block(x - 0.7, x + 0.7, -0.9, -0.4, 0.4, 3.2, '#1c1d1f');
  }

  // --- The steel walkway, its rails and legs, and the stairs up -------------------
  buildWalkway() {
    for (const d of DECKS) {
      const g = new THREE.PlaneGeometry(d.x1 - d.x0, d.z1 - d.z0, Math.ceil((d.x1 - d.x0) / 1.25), Math.ceil((d.z1 - d.z0) / 1.25)).rotateX(-Math.PI / 2);
      g.translate((d.x0 + d.x1) / 2, 0, (d.z0 + d.z1) / 2);
      const [p, uv] = [g.attributes.position, g.attributes.uv];
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 1.1, p.getZ(i) / 1.1);
      this.put('grating', g);
      // its frame, and beams under it you see through the bars
      for (const x of [d.x0, d.x1]) this.box('rust', x - 0.07, x + 0.07, -0.32, 0.03, d.z0, d.z1, 1.5);
      for (let z = d.z0; z <= d.z1 + 0.01; z += (d.z1 - d.z0) / Math.round((d.z1 - d.z0) / 2)) this.box('rust', d.x0, d.x1, -0.3, 0.012, z - 0.05, z + 0.05, 1.5);
      this.box('rust', (d.x0 + d.x1) / 2 - 0.05, (d.x0 + d.x1) / 2 + 0.05, -0.3, 0.012, d.z0, d.z1, 1.5);
    }
    // legs down into the sea, braced
    const legs = [[-4.6, -7.6], [4.6, -7.6], [-2.2, -13.8], [2.7, -13.8], [-2.2, -19.8], [2.7, -19.8], [-2.2, -23.6], [9.1, -23.6], [9.1, -20.4]];
    for (const [x, z] of legs) this.box('rust', x - 0.16, x + 0.16, SEA - 3, -0.3, z - 0.16, z + 0.16, 2);
    for (const [i, j] of [[0, 1], [2, 3], [4, 5], [6, 7], [2, 4], [3, 5], [7, 8]]) {
      const [a, b] = [legs[i], legs[j]];
      this.bar(V(a[0], -0.6, a[1]), V(b[0], SEA + 0.6, b[1]), 0.07, '#4a382e');
      this.bar(V(b[0], -0.6, b[1]), V(a[0], SEA + 0.6, a[1]), 0.07, '#4a382e');
    }
    // railings: posts, and three bars, red with rust
    for (const [x0, z0, x1, z1, y] of RAILS) this.rail(V(x0, y, z0), V(x1, y, z1));
    const S = STAIRS;
    for (const x of [S.x0, S.x1]) this.rail(V(x, 0, S.z1), V(x, UP, S.z0));
    const deep = (S.z1 - S.z0) / S.n;
    for (let k = 1; k <= S.n; k++) {
      const [y, z] = [(UP / S.n) * k, S.z1 - deep * k];
      this.box('rust', S.x0, S.x1, y - 0.07, y, z, z + deep + 0.04, 1.2);
      this.block(S.x0, S.x1, y - 0.075, y + 0.004, z + deep - 0.03, z + deep + 0.045, '#97876a'); // (a worn edge, so you can see each one)
    }
    for (const x of [S.x0 - 0.05, S.x1 + 0.05]) {
      const g = new THREE.BoxGeometry(0.1, 0.34, Math.hypot(S.z1 - S.z0, UP)).rotateX(Math.atan2(UP, S.z1 - S.z0)).translate(x, UP / 2 - 0.12, (S.z0 + S.z1) / 2);
      this.paint(g, '#4d3a30');
    }
    // what blew out of the place: lab coats and paper streamers, flat on the steel
    const coat = picture(48, 64, (g) => {
      g.fillStyle = '#c3c6c2';
      g.beginPath();
      for (const [x, y] of [[16, 4], [32, 4], [46, 24], [40, 30], [33, 20], [36, 61], [25, 59], [24, 30], [22, 60], [11, 62], [15, 20], [7, 32], [1, 26]]) g.lineTo(x, y);
      g.fill();
      g.fillStyle = '#8f9593';
      for (const [x, y, w, h] of [[24, 6, 1, 50], [14, 36, 6, 1], [28, 36, 6, 1], [18, 5, 2, 9], [29, 5, 2, 9], [20, 44, 1, 14], [31, 22, 1, 20]]) g.fillRect(x, y, w, h);
      g.fillStyle = '#6d5a4a';
      for (let k = 0; k < 14; k++) g.fillRect(10 + rnd() * 26, 10 + rnd() * 46, 2, 2);
    });
    const ribbon = picture(64, 32, (g) => {
      g.fillStyle = '#d8d9d4';
      for (let x = 0; x < 64; x++) g.fillRect(x, 15 + Math.round(9 * Math.sin(x * 0.17) * Math.cos(x * 0.05)), 2, 3);
    });
    const flat = (map, w, h, x, z, turn, y = 0.02) => {
      const m = this.sheet(w, h, map, x, y, z);
      m.rotation.set(-Math.PI / 2, 0, turn);
      return m;
    };
    flat(coat, 1.0, 1.35, 2.3, -3.1, 0.9);
    flat(coat, 1.0, 1.35, -1.2, -12.4, -2.1);
    flat(coat, 1.0, 1.35, 7.3, -21.6, 2.5);
    flat(coat, 1.0, 1.35, 17.8, -33.1, 0.4, UP + 0.02);
    for (const [x, z, a, y] of [[-0.6, -2.1, 0.4, 0.024], [1.9, -6.2, 1.4, 0.024], [0.9, -14.2, 2.2, 0.024], [4.8, -22.6, 0.1, 0.024], [12.4, -34.4, 0.7, UP + 0.024], [6.8, -31.6, 1.9, UP + 0.024]]) flat(ribbon, 1.7, 0.85, x, z, a, y);
  }

  rail(a, b) {
    const n = Math.max(1, Math.round(a.distanceTo(b) / 1.6));
    for (let k = 0; k <= n; k++) {
      const p = a.clone().lerp(b, k / n);
      this.bar(p, p.clone().setY(p.y + 1.1), 0.035, k % 3 ? '#6e3d2b' : '#5a3a30');
    }
    for (const [h, r, c] of [[1.1, 0.04, '#7c4531'], [0.72, 0.022, '#6a4033'], [0.36, 0.022, '#6a4033']]) this.bar(a.clone().setY(a.y + h), b.clone().setY(b.y + h), r, c);
  }

  // --- The lab: its front wall, what's come through it, and his window ------------
  buildLab() {
    const { x0, x1, z0, roof, tower } = LABS;
    const F = FRONT;
    const T = TERRACE;
    this.box('slab', T.x0, T.x1, UP - 0.5, UP, T.z0, T.z1, 2.5);
    for (const x of [-2.5, 3.8, 9.7, 17, 24.5]) this.box('concrete', x - 0.5, x + 0.5, SEA - 2, UP - 0.5, -31.4, -30.4, 3);
    // the front wall, in strips round the hole, the doors and the window
    const W = 0.6;
    const wall = (a, b, y0, y1, z = F) => this.box('concrete', a, b, y0, y1, z - W, z, 5.2);
    wall(x0, HOLE.x0, UP - 6, roof);
    wall(HOLE.x0, HOLE.x1, HOLE.top, roof);
    let x = HOLE.x1;
    for (const c of DOORS) {
      wall(x, c - DOOR.w / 2, UP - 6, tower.top);
      wall(c - DOOR.w / 2, c + DOOR.w / 2, UP + DOOR.h, WINDOW.y0);
      x = c + DOOR.w / 2;
    }
    wall(x, WINDOW.x1, UP - 6, WINDOW.y0);
    wall(WINDOW.x1, x1, UP - 6, tower.top);
    wall(DOORS[0] - 1, WINDOW.x0, WINDOW.y0, tower.top);
    wall(WINDOW.x0, WINDOW.x1, WINDOW.y1, tower.top);
    // (HOLE.x1 to the first door goes up past the roof with the rest: cut back to the tower's edge by its own broken corner)
    for (const [a, b, t] of [[x0, x0 + W, roof], [x1 - W, x1, tower.top]]) this.box('concrete', a, b, UP - 6, t, z0, F - W, 5.2);
    // (and round the back, the reactor hall)
    const hall = BRIDE.z0 - 1.2;
    for (const [a, b] of [[x0, x0 + W], [x1 - W, x1]]) this.box('concrete', a, b, UP - 6, BRIDE.top + 0.4, hall, z0, 5.2);
    // (with a hole in it, for when she comes through: church.js has that bit of wall)
    const [h0, h1] = [GLASS - BRIDE.apse, GLASS + BRIDE.apse];
    for (const [a, b, c, d] of [[x0, h0, UP - 6, BRIDE.top + 0.4], [h1, x1, UP - 6, BRIDE.top + 0.4], [h0, h1, UP + 10.4, BRIDE.top + 0.4], [h0, h1, UP - 6, UP - 0.1]]) this.box('concrete', a, b, c, d, hall - W, hall, 5.2);
    this.box('slab', x0, x1, BRIDE.top + 0.3, BRIDE.top + 0.6, hall, z0, 4);
    this.box('concrete', x0, x1, roof - 0.4, BRIDE.top + 0.6, z0 + 0.1, z0 + W, 5.2);
    this.box('slab', x0, x1, roof - 0.4, roof, z0, F - W, 4);
    this.box('concrete', HOLE.x1, HOLE.x1 + W, roof, tower.top, tower.z0, F - W, 5.2);
    this.box('slab', HOLE.x1, x1, tower.top - 0.4, tower.top, tower.z0, F, 4);
    this.box('concrete', HOLE.x1, x1, roof, tower.top, tower.z0 - W, tower.z0, 5.2);
    // ledges, a parapet, and the plant on the roof
    this.box('slab', x0 - 0.15, HOLE.x1, roof - 0.1, roof + 0.35, F - 0.4, F + 0.18, 2.5);
    this.box('slab', HOLE.x1 - 0.1, x1 + 0.15, tower.top - 0.1, tower.top + 0.4, F - 0.4, F + 0.18, 2.5);
    this.box('slab', HOLE.x1, x1 + 0.1, roof + 0.2, roof + 0.5, F, F + 0.14, 2.5);
    this.box('steel', 17, 22.5, tower.top, tower.top + 2.4, -45, -40, 2);
    this.box('steel', 23, 24, tower.top, tower.top + 1.3, -41, -39.6, 2);
    for (const px of [19, 20.5]) this.box('rust', px, px + 0.5, tower.top + 2.4, tower.top + 3.4, -42, -41.5, 1);
    // broken corners: chunks out of the parapets, and the bars that were in them
    this.jagged(HOLE.x1 - 1.6, roof, HOLE.x1 + 0.4, tower.top - 1.2, F - 0.3);
    const rod = (a, b, h) => {
      for (let k = 0; k < 9; k++) {
        const px = a + ((b - a) * k) / 8;
        const top = V(px + (rnd() - 0.5) * 0.7, h + 0.7 + rnd() * 1.3, F - 0.25 + (rnd() - 0.4) * 0.6);
        this.bar(V(px, h - 0.2, F - 0.3), top, 0.03, '#4b3529');
        if (rnd() < 0.5) this.bar(top, top.clone().add(V((rnd() - 0.5) * 0.7, 0.15, 0.4)), 0.03, '#4b3529');
      }
    };
    rod(x0 + 0.4, HOLE.x1 - 0.4, roof + 0.3);

    // the hole: ragged at its edges, bent bars across it, and dark and burning inside
    const H = HOLE;
    for (let k = 0; k < 26; k++) {
      const s = k % 2 ? 1 : -1;
      const t = (k >> 1) / 12;
      const y = UP + 0.2 + (H.top - UP - 0.4) * t;
      const reach = 0.5 + rnd() * 1.1 + 1.3 * t ** 4;
      const cx = s < 0 ? H.x0 : H.x1;
      this.chunk(cx - s * -reach * 0.0 + (s < 0 ? reach / 2 : -reach / 2), y, F - 0.3, reach + 0.5, 0.75 + rnd() * 0.5, 0.62);
    }
    for (let k = 0; k < 9; k++) this.chunk(H.x0 + 0.8 + ((H.x1 - H.x0 - 1.6) * k) / 8, H.top - 0.15 - rnd() * 0.5, F - 0.3, 1.3, 0.7 + rnd() * 0.9, 0.62);
    for (let k = 0; k < 8; k++) {
      const px = H.x0 + 0.7 + k * 0.88;
      const drop = 1.4 + rnd() * 2.2;
      this.bar(V(px, H.top, F - 0.3), V(px + (rnd() - 0.5) * 0.6, H.top - drop, F + 0.1 + rnd() * 0.5), 0.035, '#3d2c24');
    }
    for (let k = 0; k < 6; k++) for (const s of [0, 1]) {
      const y = UP + 1.4 + k * 0.85;
      const from = s ? H.x1 : H.x0;
      this.bar(V(from, y, F - 0.3), V(from + (s ? -1 : 1) * (1 + rnd() * 1.2), y + (rnd() - 0.5) * 0.6, F + rnd() * 0.4), 0.035, '#3d2c24');
    }
    this.block(H.x0, H.x1, UP, H.top + 0.4, F - 7.1, F - 7, '#241109', false);
    this.box('tiles', H.x0 - 0.1, H.x0, UP, H.top + 0.4, F - 7, F - W, 1.6);
    this.box('tiles', H.x1, H.x1 + 0.1, UP, H.top + 0.4, F - 7, F - W, 1.6);
    this.box('slab', H.x0, H.x1, UP - 0.2, UP, F - 7, F, 2.5);
    this.box('slab', H.x0, H.x1, H.top + 0.4, H.top + 0.6, F - 7, F - W, 2.5);
    for (const [bx, by, bz, a] of [[1.2, UP + 1.6, F - 4, 0.5], [5.8, UP + 1.3, F - 4.6, -0.7], [3.4, UP + 2.4, F - 5.6, 0.2]]) this.paint(new THREE.BoxGeometry(0.35, 5, 0.35).rotateZ(a).translate(bx, by, bz), '#1d1512');
    // the wall that was there, on the terrace
    for (const [rx, rz, w, h, d] of RUBBLE) {
      this.chunk(rx, UP + h / 2, rz, w, h, d);
      for (let k = 0; k < 3; k++) this.chunk(rx + (rnd() - 0.5) * w * 1.5, UP + 0.12, rz + (rnd() - 0.3) * d * 1.6, 0.3 + rnd() * 0.4, 0.25, 0.3 + rnd() * 0.3);
      if (rnd() < 0.7) this.bar(V(rx, UP + h * 0.5, rz), V(rx + rnd() - 0.5, UP + h + 0.7, rz + rnd() * 0.5), 0.03, '#4b3529');
    }

    // the doors: lit doorways, tiled, with the door at the back of each shut
    for (const c of DOORS) {
      const [a, b, y, back] = [c - DOOR.w / 2, c + DOOR.w / 2, UP, F - DOOR.deep];
      this.box('tiles', a, a + 0.06, y, y + DOOR.h, back, F - 0.02, 1.6);
      this.box('tiles', b - 0.06, b, y, y + DOOR.h, back, F - 0.02, 1.6);
      this.box('tiles', a, b, y + DOOR.h - 0.06, y + DOOR.h, back, F - 0.02, 1.6);
      this.box('slab', a, b, y - 0.05, y + 0.012, back, F, 1.2);
      // its frame, and the light over it
      for (const e of [a - 0.1, b]) this.box('rust', e, e + 0.1, y, y + DOOR.h + 0.1, F - 0.1, F + 0.07, 1);
      this.box('rust', a - 0.1, b + 0.1, y + DOOR.h, y + DOOR.h + 0.1, F - 0.1, F + 0.07, 1);
      this.block(c - 0.55, c + 0.55, y + DOOR.h + 0.32, y + DOOR.h + 0.5, F, F + 0.16, '#fff1d0', false);
      this.block(c - 0.62, c + 0.62, y + DOOR.h + 0.5, y + DOOR.h + 0.56, F, F + 0.24, '#3a3d3f');
    }
    // the speakerphone: grey, its red light on, and he's tied a ribbon to it
    const P = PHONE;
    this.block(P.x - 0.24, P.x + 0.24, P.y - 0.34, P.y + 0.34, F, F + 0.13, '#8a8f90');
    this.block(P.x - 0.2, P.x - 0.06, P.y - 0.26, P.y + 0.26, F + 0.13, F + 0.22, '#26292b');
    for (let k = 0; k < 4; k++) this.block(P.x, P.x + 0.18, P.y - 0.02 - k * 0.07, P.y + 0.015 - k * 0.07, F + 0.13, F + 0.14, '#34383a');
    this.phoneLight = this.add(new THREE.BoxGeometry(0.1, 0.1, 0.05), new THREE.MeshBasicMaterial({ color: 0xff2a1c, fog: false }), P.x + 0.09, P.y + 0.21, F + 0.15);
    for (const [s, g] of [[1, 0.6], [-1, -0.6]]) {
      this.paint(new THREE.BoxGeometry(0.22, 0.1, 0.03).rotateZ(g * 0.6).translate(P.x + s * 0.12, P.y - 0.44, F + 0.12), '#e4e4de');
      this.paint(new THREE.BoxGeometry(0.07, 0.34, 0.02).rotateZ(s * 0.25).translate(P.x + s * 0.07, P.y - 0.66, F + 0.11), '#d9d9d2');
    }
    // the name: a big sign on a frame along the roof of the low side, against the sky and straight ahead of
    // you all the way up (on the wall, in grey, nobody could see it). Lit, and not bent like the game's own textures
    // (at the screen's own resolution, not the game's: the Groom, Dec 25)
    const name = picture(2048, 512, (g) => {
      g.scale(2, 2);
      g.font = '900 118px Helvetica, Arial, sans-serif';
      g.textAlign = 'center';
      for (const [dx, dy, c] of [[7, 8, '#1a2226'], [0, 0, '#eef6f2']]) {
        g.fillStyle = c;
        g.fillText('PAIHAU-ROBINSON', 512 + dx, 112 + dy, 1000);
        g.fillText('RESEARCH INSTITUTE', 512 + dx, 234 + dy, 1000);
      }
    });
    name.generateMipmaps = true;
    name.minFilter = THREE.LinearMipmapLinearFilter;
    name.magFilter = THREE.LinearFilter;
    name.anisotropy = 8;
    const N0 = { x0: x0 - 0.9, x1: HOLE.x1 + 0.3, y0: roof + 0.6, y1: roof + 3.6, z: F + 0.75 }; // (clear of the broken corner by it)
    this.sign = this.game.ps1.sharpen(name, N0.x1 - N0.x0, N0.y1 - N0.y0);
    this.sign.position.set((N0.x0 + N0.x1) / 2, (N0.y0 + N0.y1) / 2, N0.z);
    this.root.add(this.sign);
    for (let k = 0; k <= 5; k++) {
      const px = N0.x0 + 0.15 + (k * (N0.x1 - N0.x0 - 0.3)) / 5;
      this.bar(V(px, roof, N0.z - 0.12), V(px, N0.y1 + 0.05, N0.z - 0.12), 0.05, '#4b3529');
      this.bar(V(px, N0.y1 - 0.4, N0.z - 0.12), V(px, roof, N0.z - 1.6), 0.04, '#4b3529');
    }
    for (const y of [N0.y0 - 0.05, (N0.y0 + N0.y1) / 2, N0.y1 + 0.05]) this.bar(V(N0.x0, y, N0.z - 0.12), V(N0.x1, y, N0.z - 0.12), 0.05, '#4b3529');
    // claw marks
    const claws = picture(64, 64, (g) => {
      for (const [x, l] of [[8, 38], [20, 54], [33, 58], [46, 44]]) for (let k = 0; k < l; k++) {
        g.fillStyle = k % 5 ? '#17191b' : '#24282b';
        g.fillRect(x + k * 0.28, 3 + k, 1 + 3 * Math.sin((k / l) * 3.1), 1);
      }
    });
    for (const [cx, cy, w, a] of [[8.9, UP + 2.4, 1.9, 0.1], [19.8, UP + 3.4, 2.6, -0.2], [21.6, UP + 2.2, 2.2, 0.3], [9.0, UP + 7.6, 2.4, -0.4], [23.6, UP + 7.4, 3, 0.2], [-1.6, UP + 3.4, 2, 0.4]]) this.sheet(w, w, claws, cx, cy, F + 0.04).rotation.z = a;

    // his window: a lit office, and Dr Quench in it
    const N = WINDOW;
    const zb = F - 3.4;
    this.block(N.x0, N.x1, N.y0, N.y1, zb - 0.1, zb, '#3f5450', false);
    this.block(N.x0 - 0.1, N.x0, N.y0, N.y1, zb, F - W, '#35463f', false);
    this.block(N.x1, N.x1 + 0.1, N.y0, N.y1, zb, F - W, '#35463f', false);
    this.block(N.x0, N.x1, N.y0 - 0.1, N.y0, zb, F - W, '#4d554e', false);
    this.block(N.x0, N.x1, N.y1, N.y1 + 0.1, zb, F - W, '#2c3a37', false);
    this.block(N.x0 + 1.6, N.x1 - 1.6, N.y1 - 0.12, N.y1 - 0.02, F - 2.4, F - 1.9, '#fdfff0', false);
    this.block(N.x1 - 1.9, N.x1 - 0.5, N.y0, N.y0 + 1.7, zb, zb + 0.6, '#59645a', false);
    this.block(N.x0 + 0.4, N.x0 + 1.5, N.y0 + 1.2, N.y0 + 2.2, zb, zb + 0.05, '#b9c2ae', false);
    for (const wx of [N.x0, N.x0 + 2.3, N.x1 - 2.3, N.x1]) this.block(wx - 0.09, wx + 0.09, N.y0, N.y1, F - 0.35, F - 0.15, '#2f3437');
    for (const wy of [N.y0, N.y1]) this.block(N.x0, N.x1, wy - 0.1, wy + 0.1, F - 0.4, F + 0.12, '#565c5e');
    // (from the waist up and three times his size, or he's a speck from down there; and lit by his own
    // office, which is dim enough to show him up)
    const him = castModel('quench');
    if (him) {
      const f = new CastFigure(him, (o) => {
        const m = this.game.lambert(o);
        m.emissive.set(0x9c9a8c);
        m.emissiveMap = m.map;
        return m;
      });
      f.root.scale.setScalar(3);
      f.root.position.set((N.x0 + N.x1) / 2 + 0.7, N.y0 - 1.5, F - 1.75);
      this.root.add(f.root);
      this.quench = { f, was: 0, now: '', till: 0 };
    }
  }

  // A lump of broken wall
  chunk(x, y, z, w, h, d) {
    const g = new THREE.BoxGeometry(w, h, d, 2, 2, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      // (the same nudge for the same corner, so it stays shut)
      const k = Math.sin(p.getX(i) * 12.9 + p.getY(i) * 78.2 + p.getZ(i) * 37.7 + x * 5.1) * 43758.5;
      const f = k - Math.floor(k) - 0.5;
      p.setXYZ(i, p.getX(i) + f * w * 0.24, p.getY(i) + f * h * 0.3, p.getZ(i) * (1 + f * 0.25));
    }
    g.computeVertexNormals();
    g.translate(x, y, z);
    const [uv, n] = [g.attributes.uv, g.attributes.normal];
    for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.abs(n.getX(i)) > 0.7 ? p.getZ(i) : p.getX(i)) / 5.2, p.getY(i) / 5.2);
    return this.put('concrete', g);
  }
  // A broken stepped edge, up from (x0, y0) to (x1, y1)
  jagged(x0, y0, x1, y1, z) {
    const n = 7;
    for (let k = 0; k < n; k++) {
      const t = k / (n - 1);
      this.chunk(x0 + (x1 - x0) * t + rnd() * 0.3, y0 + (y1 - y0) * t * 0.9 + 0.3, z, 1.5 - 0.9 * t + rnd() * 0.4, 1.4, 0.7);
      if (k % 2) this.bar(V(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 0.6, z), V(x0 + (x1 - x0) * t - 0.9 - rnd(), y0 + (y1 - y0) * t + 1 + rnd() * 0.6, z + 0.3), 0.03, '#4b3529');
    }
  }

  // --- The rock the lab and the rocket stand on ------------------------------------
  buildRocks() {
    const rock = (x, y, z, w, h, d, turn) => {
      const g = new THREE.IcosahedronGeometry(1, 1);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const k = Math.sin(Math.round(p.getX(i) * 50) * 1.3 + Math.round(p.getY(i) * 50) * 2.7 + Math.round(p.getZ(i) * 50) * 4.1 + x) * 0.5 + 0.5;
        const f = 0.78 + 0.36 * k;
        p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f);
      }
      g.rotateY(turn).scale(w, h, d).translate(x, y, z);
      g.computeVertexNormals();
      const [uv, n] = [g.attributes.uv, g.attributes.normal];
      for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.abs(n.getX(i)) > 0.6 ? p.getZ(i) : p.getX(i)) / 4, p.getY(i) / 4);
      this.put('rock', g);
    };
    this.foam = [];
    const at = (x, z, w, h, d) => {
      rock(x, SEA + h * 0.12, z, w, h, d, rnd() * 6);
      this.foam.push([x, z, w * 1.02, d * 1.02]);
    };
    // under the lab, down to the water
    for (const [x, z, w, h, d] of [[-4, -36, 6, 8, 6], [2, -33.5, 5, 6.2, 4], [9, -33, 6, 6.4, 4.5], [16, -33, 6, 6.6, 4.5], [23, -34, 6, 7.5, 6], [29, -44, 8, 8.4, 9], [-6, -46, 7, 8.6, 9], [-4, -58, 9, 9, 8], [12, -50, 18, 8, 13], [27, -60, 10, 9, 9], [-5, -72, 9, 9, 9], [6, -86, 11, 8.4, 7], [20, -87, 11, 8.6, 7], [31, -76, 8, 9, 10]]) at(x, z, w, h, d);
    // and a few on their own
    for (const [x, z, w, h, d] of [[-13, -21, 2.6, 2.6, 2.2], [-9, -28, 2, 1.8, 2.4], [15, -17, 2.4, 2.2, 2.6], [18, -13, 1.4, 1.2, 1.5], [-20, -40, 3, 2.4, 3.5]]) at(x, z, w, h, d);
    // the launch pad's island
    const R = ROCKET;
    for (let k = 0; k < 11; k++) {
      const a = (k / 11) * 6.283;
      at(R.x + 3 + Math.cos(a) * 19, R.z + Math.sin(a) * 15, 7 + rnd() * 3, 6 + rnd() * 3, 6 + rnd() * 3);
    }
  }

  // --- The rocket, its tower and its lights: shaded here, since it's all far off -----
  buildRocket() {
    const R = ROCKET;
    const at = (x, y, z) => V(R.x + x, R.y + y, R.z + z);
    const [white, black, iron] = ['#dfe4e6', '#2b2f33', '#59636c'];
    const tube = (r0, r1, h, y, color, x = 0, z = 0, sides = 10) => this.paint(new THREE.CylinderGeometry(r1, r0, h, sides).translate(R.x + x, R.y + y + h / 2, R.z + z), color, false, 0.62);
    // the pad: a table of concrete on legs, open underneath
    this.block(R.x - 13, R.x + 13, R.y - 1.8, R.y + 1.2, R.z - 11, R.z + 11, '#5a6063', false, 0.55);
    this.block(R.x - 16, R.x + 17, R.y - 7, R.y - 1.8, R.z - 13, R.z + 10, '#474c4f', false, 0.6);
    tube(3.9, 3.4, 1.6, 1.2, '#4d5357');
    // the body, its bands and its nose; four boosters round it
    tube(2.6, 2.6, 26, 3.4, white);
    tube(2.66, 2.66, 1.7, 13.2, black);
    tube(2.66, 2.66, 0.8, 22.4, black);
    tube(2.6, 2.1, 2.2, 29.4, black);
    tube(2.1, 2.1, 6.5, 31.6, white);
    tube(2.14, 2.14, 0.5, 37.2, black);
    tube(2.1, 1.4, 3, 38.1, white);
    tube(1.4, 0.25, 3, 41.1, white);
    for (const a of [0.4, 1.97, 3.54, 5.11]) {
      const [x, z] = [Math.cos(a) * 3.7, Math.sin(a) * 3.7];
      tube(1.25, 1.25, 12, 3, white, x, z, 8);
      tube(1.25, 0.15, 3.4, 15, white, x, z, 8);
      tube(1.29, 1.29, 0.6, 12.6, black, x, z, 8);
      tube(0.9, 0.6, 1.6, 1.4, black, x, z, 8);
    }
    this.block(R.x - 0.9, R.x + 0.9, R.y + 17, R.y + 21, R.z + 2.55, R.z + 2.72, '#c3cacd', false, 0.5);
    // the tower: a lattice, floor by floor, and its arms
    const [tx, tw, top] = [-10.5, 3, 41];
    const post = (x, z) => this.bar(at(x, 1, z), at(x, top, z), 0.26, iron, false, 0.5);
    for (const x of [tx - tw, tx + tw]) for (const z of [-tw, tw]) post(x, z);
    for (let y = 1; y < top; y += 5) {
      for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) {
        const [p, q] = [a, b].map(([i, j]) => [tx + i * tw, j * tw]);
        this.bar(at(p[0], y + 5, p[1]), at(q[0], y + 5, q[1]), 0.18, iron, false, 0.5);
        this.bar(at(p[0], y, p[1]), at(q[0], y + 5, q[1]), 0.12, '#4b545c', false, 0.5);
        this.bar(at(q[0], y, q[1]), at(p[0], y + 5, p[1]), 0.12, '#4b545c', false, 0.5);
      }
      this.block(R.x + tx - tw, R.x + tx + tw, R.y + y + 4.8, R.y + y + 5, R.z - tw, R.z + tw, '#3c444a', false, 0.4);
    }
    for (const y of [12, 23, 34]) {
      this.block(R.x + tx + tw, R.x - 2.3, R.y + y, R.y + y + 0.5, R.z - 0.7, R.z + 0.7, '#8c4a32', false, 0.5);
      this.bar(at(tx + tw, y + 2.4, 0), at(-2.6, y + 0.5, 0), 0.1, '#8c4a32', false, 0.5);
      this.block(R.x - 3.4, R.x - 2.4, R.y + y - 0.4, R.y + y + 1.3, R.z - 1, R.z + 1, '#6a3f2f', false, 0.5);
    }
    this.bar(at(tx, top, 0), at(tx, top + 7, 0), 0.12, iron, false, 0.5);
    this.beacon = this.add(new THREE.OctahedronGeometry(0.42, 0), new THREE.MeshBasicMaterial({ color: 0xff3a24, fog: false }), R.x + tx, R.y + top + 7.2, R.z);
    // floodlights on masts, and their beams in the rain
    const beam = new THREE.MeshBasicMaterial({ color: 0xbfd2e6, transparent: true, opacity: 0.085, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    for (const [x, z, h] of [[-19, 9, 17], [14, 10, 16], [19, -4, 11]]) {
      this.bar(at(x, 0, z), at(x, h, z), 0.25, iron, false, 0.5);
      for (let j = 0; j < 2; j++) for (let k = 0; k < 3; k++) this.block(R.x + x - 1.5 + k * 1.05, R.x + x - 0.6 + k * 1.05, R.y + h + j * 0.95, R.y + h + 0.8 + j * 0.95, R.z + z, R.z + z + 0.4, '#f4faff', false);
      const [a, b] = [at(x, h + 0.8, z), at(0, 20, 0)];
      const d = b.clone().sub(a);
      const long = d.length();
      const cone = new THREE.ConeGeometry(5, long, 10, 1, true).translate(0, -long / 2, 0);
      cone.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, -1, 0), d.normalize()));
      this.add(cone, beam, a.x, a.y, a.z);
    }
  }

  // --- What moves ---------------------------------------------------------------------
  buildSea() {
    const map = pixelTexture(64, (g, s) => {
      fill(g, s, '#1f3140');
      speck(g, s, 500, ['#1a2a38', '#263b4a', '#22384a'], 4, 1);
      speck(g, s, 60, ['#3b5464', '#314a5a'], 5, 1);
      speck(g, s, 5, ['#6d8490'], 4, 1);
    }, true);
    const geo = new THREE.PlaneGeometry(420, 420, 60, 60).rotateX(-Math.PI / 2);
    const [p, uv] = [geo.attributes.position, geo.attributes.uv];
    for (let i = 0; i < p.count; i++) {
      // (closer together near you)
      for (const [get, set] of [['getX', 'setX'], ['getZ', 'setZ']]) {
        const t = p[get](i) / 210;
        p[set](i, 210 * (0.22 * t + 0.78 * t * Math.abs(t)));
      }
      uv.setXY(i, p.getX(i) / 9, p.getZ(i) / 9);
    }
    this.sea = this.add(geo, this.game.lambert({ map, emissive: 0x0a141c }), 0, SEA, -30);
    this.sea.frustumCulled = false;
    // white water round the rocks and the legs
    const surf = picture(64, 64, (g, w) => {
      for (let k = 0; k < 420; k++) {
        const a = rnd() * 6.283;
        const r = 21 + rnd() * rnd() * 10;
        g.fillStyle = pick(['#c6d3d8cc', '#9fb1b9aa', '#dfe8eacc']);
        g.fillRect(w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r, 2 + rnd() * 2, 1 + rnd() * 2);
      }
    });
    const mat = new THREE.MeshBasicMaterial({ map: surf, transparent: true, depthWrite: false });
    const spots = [...this.foam, [-4.6, -7.6, 0.6, 0.6], [4.6, -7.6, 0.6, 0.6], [-2.2, -13.8, 0.6, 0.6], [2.7, -13.8, 0.6, 0.6], [-2.2, -19.8, 0.6, 0.6], [2.7, -19.8, 0.6, 0.6], [0, 2.2, 1.9, 2.3], [-18, 2.2, 1.9, 2.3], [18, 2.2, 1.9, 2.3]];
    this.surf = new THREE.InstancedMesh(new THREE.PlaneGeometry(3, 3).rotateX(-Math.PI / 2), mat, spots.length);
    this.surf.userData.spots = spots;
    this.surf.frustumCulled = false;
    this.root.add(this.surf);
  }

  buildSky() {
    const map = picture(256, 128, (g, w, h) => {
      const sky = g.createLinearGradient(0, 0, 0, h);
      for (const [t, c] of [[0, '#1a222d'], [0.32, '#232d3a'], [0.47, '#33404f'], [0.52, '#28323f'], [1, '#28323f']]) sky.addColorStop(t, c);
      g.fillStyle = sky;
      g.fillRect(0, 0, w, h);
      // banks of cloud: soft blobs, darker underneath
      for (let k = 0; k < 210; k++) {
        const y = 6 + rnd() * 48;
        const r = 5 + rnd() * 13;
        const x = rnd() * w;
        const c = pick(['#151c26', '#1b2430', '#2d3949', '#3a4859', '#202a36']);
        for (const o of [0, -w, w]) {
          const b = g.createRadialGradient(x + o, y, 0, x + o, y, r);
          b.addColorStop(0, c + 'b0');
          b.addColorStop(1, c + '00');
          g.save();
          g.translate(0, y);
          g.scale(1, 0.38);
          g.translate(0, -y);
          g.fillStyle = b;
          g.fillRect(x + o - r, y - r, r * 2, r * 2);
          g.restore();
        }
      }
    });
    map.wrapS = THREE.RepeatWrapping;
    this.dome = this.add(new THREE.SphereGeometry(320, 24, 14), new THREE.MeshBasicMaterial({ map, side: THREE.BackSide, fog: false, depthWrite: false }));
    this.dome.renderOrder = -10;
    this.dome.frustumCulled = false;
  }

  buildFire() {
    // two drawings of a flame, taken in turns; and the smoke
    const flame = (n) => picture(32, 48, (g) => {
      for (const [c, w, h] of [['#a8300c', 14, 45], ['#e8641a', 11, 37], ['#ffb03a', 7, 26], ['#fff0b0', 4, 14]]) {
        g.fillStyle = c;
        for (let y = 0; y < h; y++) {
          const t = y / h;
          const half = w * (1 - t) ** 0.65 * (0.75 + 0.35 * Math.sin(t * 9 + n * 2.1));
          g.fillRect(16 - half + 3 * t * Math.sin(t * 6 + n * 3), 47 - y, half * 2, 1);
        }
      }
    });
    this.flameMats = [0, 1, 2].map((n) => new THREE.MeshBasicMaterial({ map: flame(n), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, fog: false }));
    const plane = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
    this.flames = [[1.5, -1.6, 2.0], [3.1, -2.4, 3.6], [4.6, -1.5, 2.6], [5.8, -2.9, 3.2], [2.2, -4.2, 3.4], [4.2, -4.6, 4.2], [6.6, -1.3, 1.5], [0.9, -3.2, 2.2]].map(([x, z, h], n) => {
      const m = this.add(plane, this.flameMats[n % 3], x, UP, FRONT + z);
      m.userData = { h, n };
      return m;
    });
    const puff = picture(32, 32, (g) => {
      const b = g.createRadialGradient(16, 16, 2, 16, 16, 15);
      b.addColorStop(0, '#ffffffff');
      b.addColorStop(0.6, '#ffffff99');
      b.addColorStop(1, '#ffffff00');
      g.fillStyle = b;
      g.fillRect(0, 0, 32, 32);
    });
    this.puff = puff;
    const smoke = new THREE.MeshBasicMaterial({ map: puff, color: 0x14171b, transparent: true, opacity: 0.5, depthWrite: false });
    this.smoke = Array.from({ length: 12 }, () => this.add(new THREE.PlaneGeometry(1, 1), smoke));
    const pts = new THREE.BufferGeometry();
    pts.setAttribute('position', new THREE.BufferAttribute(new Float32Array(40 * 3), 3));
    this.embers = new THREE.Points(pts, new THREE.PointsMaterial({ color: 0xffa040, size: 0.07, fog: false }));
    this.embers.frustumCulled = false;
    this.root.add(this.embers);
  }

  // The rocket's venting, ready to go
  buildSteam() {
    const mat = new THREE.MeshBasicMaterial({ map: this.puff, color: 0xaab6c2, transparent: true, opacity: 0.42, depthWrite: false });
    this.steam = Array.from({ length: 22 }, () => this.add(new THREE.PlaneGeometry(1, 1), mat));
    const hot = new THREE.MeshBasicMaterial({ map: this.puff, color: 0xff7a14, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    this.glow = this.add(new THREE.PlaneGeometry(11, 6), hot, ROCKET.x + 0.3, ROCKET.y + 2.2, ROCKET.z + 11.5);
  }

  buildRain() {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(DROPS * 6), 3));
    this.drops = Array.from({ length: DROPS }, () => [Math.random() * 30, Math.random() * 15, Math.random() * 30, 0.8 + Math.random() * 0.5]);
    this.rain = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xa9bdd0, transparent: true, opacity: 0.34, depthWrite: false }));
    this.rain.frustumCulled = false;
    this.root.add(this.rain);
  }

  // Seven lights, as many as New York has (scenery.js): another number would mean
  // every material's shader being made again
  buildLights() {
    const light = (color, power, far, x, y, z, decay = 1.6) => {
      const l = new THREE.PointLight(color, power, far, decay);
      l.position.set(x, y, z);
      l.layers.enable(1);
      this.root.add(l);
      return l;
    };
    this.lights = [light(0xffe3b0, 17, 13, -4.2, 2.6, 2)];
    this.lights.push(this.dying = light(0xffe3b0, 17, 13, 1.2, 2.6, 2));
    this.lights.push(this.fireLight = light(0xff7a26, 50, 32, 3.8, UP + 2.2, FRONT + 1.6));
    this.lights.push(light(0xfff0d0, 26, 15, DOORS[0], UP + 2.5, FRONT + 1.3));
    this.lights.push(light(0xfff0d0, 26, 15, DOORS[1], UP + 2.5, FRONT + 1.3));
    this.lights.push(light(0x9fc0e0, 60, 42, -9, 9, -20)); // (the floodlights, from over the water)
    this.lights.push(light(0xd4e6cf, 20, 12, (WINDOW.x0 + WINDOW.x1) / 2, WINDOW.y0 + 1, FRONT + 2.4));
  }

  // The same seven lights do the inside, once you're in it
  // zone: 0 outside, 1 in an airlock, 2 the hall
  relight(zone, dz = 0) {
    this.zone = zone;
    const indoors = (this.indoors = zone > 0);
    const set = (l, [color, power, far, x, y, z]) => {
      l.color.set(color);
      l.intensity = power;
      l.distance = far;
      l.position.set(x, y, z);
    };
    this.outside ??= this.lights.map((l) => [l.color.getHex(), l.intensity, l.distance, ...l.position.toArray()]);
    // (low, and not enough of them: two pools of light down each side, one by the buttons, and one over the aisle)
    const y = UP + 2.7;
    const inside = [
      [0xffe2b0, 24, 15, 6.6, y, -53], [0xbfe0d0, 22, 15, 4.4, y, -64], [0xffd0a0, 26, 14, 7.6, y, -74.6],
      [0xffe2b0, 24, 15, GLASS * 2 - 6.6, y, -53], [0xbfe0d0, 22, 15, GLASS * 2 - 4.4, y, -64], [0xffd0a0, 26, 14, GLASS * 2 - 7.6, y, -74.6],
      [0xff9ab0, 20, 17, GLASS, y, -62],
    ];
    if (zone === 3) {
      // (down there: red from the walls, and green from the tanks)
      const Y = PIT.y + 3.4;
      [[0xff3a28, 90, 24, 1, Y, -80], [0x3aff6a, 60, 20, 6, Y - 1.6, -71], [0xff3a28, 80, 26, 1, Y, -60], [0xff3a28, 90, 24, 26, Y, -80], [0x3aff6a, 60, 20, 21, Y - 1.6, -66], [0xff3a28, 80, 26, 26, Y, -60], [0xffd8c8, 60, 20, GLASS, Y + 1.6, -79]].forEach((v, n) => (inside[n] = v));
    }
    if (zone === 1) {
      // (the middle one of each ward's lights the airlock instead; and an amber lamp goes round)
      DOORS.forEach((c, s) => (inside[1 + s * 3] = [0xe6f6ea, 13, 9, c, UP + 2.75, -41.4]));
      inside[6] = [0xffa62a, 12, 8, DOORS[0], UP + 2.6, -44.6];
    }
    if (zone > 1) for (const o of inside) o[5] += dz;
    this.lights.forEach((l, n) => set(l, (indoors ? inside : this.outside)[n]));
  }
  // The office's lamps: never steady, and worse the longer you're in there. Once a door's open the seventh is the
  // airlock's: it wavers while he makes up his mind, and tells you what he thinks
  lightHall(q, time) {
    if (this.zone !== 2 && this.zone !== 3) return;
    const power = this.zone === 3 ? [90, 60, 80, 90, 60, 80, 60] : [24, 22, 26, 24, 22, 26, 20];
    const bad = this.zone === 3 ? 0.9 : q?.t === 1 ? 0.35 + 0.4 * Math.min(1, q.s / 120) : 0.2;
    this.lights.forEach((l, n) => {
      const f = Math.sin(time * 23 + n * 9) * Math.sin(time * 7.3 + n * 4) * Math.sin(time * 1.7 + n * 2.6);
      l.intensity = power[n] * (f > 0.42 ? 1 - bad : 1);
    });
    const last = this.lights[6];
    if (this.zone === 2) {
      const open = q && (q.r === 1 || q.o || q.t >= 2 || q.op?.some(Boolean));
      const color = !open ? 0xff9ab0 : q.r === 1 ? 0xffc890 : q.o ? 0x9dffb0 : q.t === 3 ? 0xff3020 : 0xffe2b8;
      last.position.set(GLASS, UP + 2.7, (open ? DROP_AT.z : -62) + this.litAt);
      last.color.set(color);
      last.distance = open ? 13 : 17;
      last.intensity = !open ? last.intensity : q.r === 1 ? 12 + 5 * Math.sin(time * 13) * Math.sin(time * 2.1) : q.t === 4 && !q.o ? 9 + 7 * Math.sin(time * 9) * Math.sin(time * 3.1) : q.t === 3 ? (time % 0.5 < 0.25 ? 34 : 8) : 24;
    }
  }
  // The second room: he's turned them all off. So: your torch, your side's torches, the bulb over whichever buttons are
  // nearest, and the airlock at the end, once your door's open
  lightMaze(q, time, eye) {
    const L = this.lights;
    const put = (l, color, power, far, x, y, z) => {
      l.color.set(color);
      l.intensity = power;
      l.distance = far;
      l.position.set(x, y, z);
    };
    const ahead = this.game.camera.getWorldDirection(_ahead);
    // (it goes out when they jump you, just for a moment)
    const out = this.swarmed !== undefined && time - this.swarmed < 0.9 ? (Math.sin(time * 40) > 0.6 ? 0.5 : 0.04) : 1;
    const shake = out * (0.92 + 0.08 * Math.sin(time * 21) * Math.sin(time * 6.1));
    // (a torch: a pool of light a bit in front of you)
    put(L[0], 0xfff0d2, 5 * shake, 10, eye.x + ahead.x * 1.4, eye.y - 0.1, eye.z + ahead.z * 1.4);
    put(L[1], 0xffe0b0, 1.5, 5, eye.x, eye.y + 0.3, eye.z);
    const mates = [...this.game.remote.values()].filter((a) => a.group ?? a.pos).map((a) => (a.group?.position ?? a.pos)).filter((p) => p.z < MEET.z0 + OFFICE_Z && sideOf(p.x) === sideOf(eye.x));
    mates.sort((a, b) => a.distanceToSquared(eye) - b.distanceToSquared(eye));
    [2, 3].forEach((n, k) => (mates[k] ? put(L[n], 0xffe6c0, 7, 7, mates[k].x, UP + 1.5, mates[k].z) : (L[n].intensity = 0)));
    const bulbs = this.halls[1].bulbs.filter((o) => o.s === (eye.x < GLASS ? 0 : 1)).sort((a, b) => a.at.distanceToSquared(eye) - b.at.distanceToSquared(eye));
    [4, 5].forEach((n, k) => put(L[n], 0xff9a5a, 7 * bulbs[k].on, 6, ...bulbs[k].at.toArray()));
    const open = q && (q.o || q.t >= 2 || q.op[eye.x < GLASS ? 0 : 1]);
    const color = !open ? 0x2a8a4a : q.o ? 0x9dffb0 : q.t === 3 ? 0xff3020 : 0xffe2b8;
    const power = !open ? 5 : q.t === 4 && !q.o ? 9 + 7 * Math.sin(time * 9) * Math.sin(time * 3.1) : q.t === 3 ? (time % 0.5 < 0.25 ? 34 : 8) : 24;
    put(L[6], color, power, open ? 13 : 6, open ? GLASS : DOORS[eye.x < GLASS ? 0 : 1], UP + 2.7, open ? DROP_AT.z + DZ : WARD.z0 + DZ + 0.8);
  }
  air() {
    if (this.zone === 6 && inBelly(this.game.camera.position)) return this.bride.belly.down.visible ? GULLET_AIR : BELLY_AIR;
    if (this.zone === 6) return this.bride.outside ? NIGHT_AIR : BRIDE_AIR;
    if (this.zone === 5) return CHEM_AIR;
    if (this.zone === 4) return MAZE_AIR;
    return this.zone === 3 ? PIT_AIR : this.indoors ? WARD_AIR : LAB_AIR;
  }
  skyLight() {
    if (this.zone === 4) return [0, 0.16];
    return this.indoors ? [WARD_SKY.moon, WARD_SKY.sky] : [LAB_SKY.moon + 2.2 * this.bolt, LAB_SKY.sky + 2.2 * this.bolt];
  }

  // --- Quarantine ------------------------------------------------------------------
  buildWards() {
    const W = WARD;
    const back = FRONT - DOOR.deep;
    const [y0, y1] = [UP, W.top];
    // a wall: white tiles to head height, plaster above, a dark line between
    const wall = (x0, x1, z0, z1) => {
      this.box('tiles', x0, x1, y0, y0 + 2.2, z0, z1, 1.6);
      this.box('slab', x0, x1, y0 + 2.2, y1, z0, z1, 3);
      this.block(x0 - 0.02, x1 + 0.02, y0 + 2.16, y0 + 2.28, z0 - 0.02, z1 + 0.02, '#26413c');
      this.block(x0 - 0.02, x1 + 0.02, y0, y0 + 0.14, z0 - 0.02, z1 + 0.02, '#1f2a29');
    };
    const [A, B] = W.x;
    // (the floors of the rehearsal and the office are js/rehearsal.js and js/office.js; and so are the airlocks', at the end of each)
    for (const dz of [0, OFFICE_Z]) {
      this.box('wardfloor', A[0], B[1], y0 - 0.02, y0, W.z0 - 0.3 + dz, W.z0 + dz, 2.4);
      this.box('slab', A[0], B[1], y1, y1 + 0.1, W.z0 - 0.3 + dz, W.z1 + dz, 3);
      this.box('slab', MEET.x0, MEET.x1, y1, y1 + 0.1, MEET.z0 + dz, W.z0 - 0.3 + dz, 3);
    }
    // the passages in
    const half = PASSAGE.w / 2;
    for (const c of DOORS) {
      this.box('wardfloor', c - half, c + half, y0 - 0.02, y0, W.z1, back, 2.4);
      this.box('slab', c - half, c + half, y0 + 3.1, y0 + 3.2, W.z1, back, 3);
      for (const [a, b] of [[c - half - 0.1, c - half], [c + half, c + half + 0.1]]) wall(a, b, W.z1, back);
      this.box('slab', c - half, c + half, y0 + 3.1, y1, W.z1, W.z1 + 0.2, 3);
      this.block(c - 0.5, c + 0.5, y0 + 3.04, y0 + 3.09, -42.6, -41.6, '#d7efe2', false);
      for (const e of [-1, 1]) wall(...(e < 0 ? [c - half, c - DOOR.w / 2] : [c + DOOR.w / 2, c + half]), back - 0.14, back - 0.02);
    }
    // each passage is an airlock: striped sills, nozzles along the walls, an amber lamp, and a frame round the inner door
    for (const c of DOORS) {
      for (const z of [back - 0.75, W.z1 + 0.75]) for (let k = 0; k < 8; k++) this.block(c - half + k * 0.35, c - half + (k + 1) * 0.35, y0, y0 + 0.012, z - 0.22, z + 0.22, k % 2 ? '#14171a' : '#d9a81e');
      for (const e of [-1, 1]) for (const z of [-40.6, -42.4, -44.2]) {
        this.bar(V(c + e * half, y0 + 2.62, z), V(c + e * (half - 0.22), y0 + 2.5, z), 0.05, '#9aa3a2');
        this.bar(V(c + e * (half - 0.03), y0 + 2.62, z - 0.9), V(c + e * (half - 0.03), y0 + 2.62, z + 0.9), 0.035, '#5a4c40');
      }
      for (const e of [c - half, c + half - 0.12]) this.box('rust', e, e + 0.12, y0, y0 + DOOR.h + 0.12, W.z1 - 0.06, W.z1 + 0.22, 1);
      this.box('rust', c - half, c + half, y0 + DOOR.h, y0 + DOOR.h + 0.12, W.z1 - 0.06, W.z1 + 0.22, 1);
      this.box('slab', c - half, c + half, y0 + DOOR.h + 0.12, y0 + 3.1, W.z1, W.z1 + 0.16, 3);
    }
    // the front wall between and beside them, the outside walls, the far wall and its ways out
    wall(A[0], DOORS[0] - half, W.z1, W.z1 + 0.1);
    wall(DOORS[0] + half, DOORS[1] - half, W.z1, W.z1 + 0.1);
    wall(DOORS[1] + half, B[1], W.z1, W.z1 + 0.1);
    for (const [a, b] of [[LABS.x0, A[0]], [B[1], LABS.x1]]) for (const dz of [0, OFFICE_Z]) wall(a, b, W.z0 - 0.3 + dz, W.z1 + dz);
    // a wall across, with a way through for each side: out of each room, and into the second
    const across = (z0, z1) => {
      let x = A[0];
      for (const c of DOORS) {
        wall(x, c - EXIT / 2, z0, z1);
        this.box('slab', c - EXIT / 2, c + EXIT / 2, y0 + DOOR.h, y1, z0, z1, 3);
        for (const e of [c - EXIT / 2 - 0.12, c + EXIT / 2]) this.box('rust', e, e + 0.12, y0, y0 + DOOR.h + 0.12, z0 - 0.04, z1 + 0.05, 1);
        this.box('rust', c - EXIT / 2 - 0.12, c + EXIT / 2 + 0.12, y0 + DOOR.h, y0 + DOOR.h + 0.12, z0 - 0.04, z1 + 0.05, 1);
        x = c + EXIT / 2;
      }
      wall(x, B[1], z0, z1);
    };
    across(W.z0 - 0.3, W.z0);
    across(W.z0 - 0.3 + OFFICE_Z, W.z0 + OFFICE_Z);
    across(W.z0 - 0.3 + DZ, W.z0 + DZ);
    across(MEET.z0 - 0.3, MEET.z0);
    across(MEET.z0 - 0.3 + OFFICE_Z, MEET.z0 + OFFICE_Z);
    // the second room's shell: the rest of it's js/maze.js
    for (const [a, b] of [[LABS.x0, A[0]], [B[1], LABS.x1]]) wall(a, b, W.z0 - 0.3 + DZ, MEET.z0 - 0.3 + OFFICE_Z);
    this.box('wardfloor', A[0], B[1], y0 - 0.02, y0, W.z0 - 0.3 + DZ, W.z0 + DZ, 2.4);
    for (const dz of [0, OFFICE_Z]) this.box('wardfloor', A[0], B[1], y0 - 0.02, y0, MEET.z0 - 0.3 + dz, MEET.z0 + dz, 2.4);
    this.box('slab', A[0], B[1], y1, y1 + 0.1, W.z0 - 0.3 + DZ, MEET.z0 + OFFICE_Z, 3);
    // where you meet, at the end of each: an airlock. The second one's far doors go through into the chemistry lab
    for (const dz of [0, OFFICE_Z, DZ]) {
      const z = MEET.z0 + dz;
      if (dz === DZ) this.box('slab', MEET.x0, MEET.x1, y1, y1 + 0.1, z, W.z0 - 0.3 + dz, 3);
      wall(MEET.x0 - 0.1, MEET.x0, z, W.z0 - 0.3 + dz);
      wall(MEET.x1, MEET.x1 + 0.1, z, W.z0 - 0.3 + dz);
    }
    const end = MEET.z0 + DZ;
    across(end - 0.3, end);

    for (const dz of [0, OFFICE_Z]) for (const s of [0, 1]) {
      const out = W.x[s][s];
      const d = s ? -1 : 1; // (which way's in from the outside wall)
      // strip lights, one hanging by a wire
      [[6.6, -53], [4.4, -64], [7.6, -74.6]].forEach(([u, z], k) => {
        const hang = k === 1 ? 0.5 : 0;
        this.paint(new THREE.BoxGeometry(2.2, 0.09, 0.3).rotateZ(hang ? 0.4 * d : 0).translate(out + d * u, y1 - 0.12 - hang, z + dz), k === 1 ? '#bfe0d0' : '#f4ead0', false);
        if (hang) this.bar(V(out + d * (u - 0.8), y1, z + dz), V(out + d * (u - 0.8), y1 - 0.35, z + dz), 0.015, '#222');
      });
      // his speakerphone, by the way in
      const px = DOORS[s] + d * (half + 0.5);
      this.block(px - 0.24, px + 0.24, y0 + 1.25, y0 + 1.95, W.z1 + dz - 0.13, W.z1 + dz, '#8a8f90');
      this.block(px - 0.2, px - 0.06, y0 + 1.33, y0 + 1.87, W.z1 + dz - 0.21, W.z1 + dz - 0.13, '#26292b');
      this.block(px + 0.05, px + 0.15, y0 + 1.75, y0 + 1.85, W.z1 + dz - 0.17, W.z1 + dz - 0.12, '#ff2a1c', false);
      for (const e of [-1, 1]) this.paint(new THREE.BoxGeometry(0.2, 0.09, 0.03).rotateZ(e * 0.4).translate(px + e * 0.11, y0 + 1.16, W.z1 + dz - 0.12), '#e4e4de');
    }
    // claw marks, on the walls and the glass's frame
    const claws = picture(64, 64, (g3) => {
      for (const [cx, l] of [[8, 38], [20, 54], [33, 58], [46, 44]]) for (let k = 0; k < l; k++) {
        g3.fillStyle = '#17201f';
        g3.fillRect(cx + k * 0.28, 3 + k, 1 + 3 * Math.sin((k / l) * 3.1), 1);
      }
    });
    for (const [s, z, y, w] of [[0, -59.3, 2.3, 1.8], [0, -76, 1.8, 2.2], [1, -59.6, 2.2, 2], [1, -76.2, 1.8, 2]]) this.sheet(w, w, claws, W.x[s][s] + (s ? -0.03 : 0.03), y0 + y, z + OFFICE_Z, s ? -Math.PI / 2 : Math.PI / 2);
  }

  // The doors that move: the two at the front, and the ways out at the far end (gates: level2.js)
  buildDoors() {
    this.slides = [];
    const steel = this.mat('steel');
    const leaf = (gate, x, z, w, h, facing) => {
      const g = new THREE.Group();
      const m = new THREE.Mesh(worldBox({ x: -w / 2, y: 0, z: -0.05 }, { x: w / 2, y: h, z: 0.05 }, 1.3), steel);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(w * 0.45, 0.7, 0.12).translate(0, 1.6, 0), new THREE.MeshBasicMaterial({ color: 0xcfeadb }));
      g.add(m, pane);
      g.position.set(x, UP, z);
      this.root.add(g);
      this.slides.push({ g, gate, from: x, to: x + facing * w * 0.96, k: 0, pane });
    };
    DOORS.forEach((c, s) => {
      for (const e of [-1, 1]) leaf(['labA', 'labB'][s], c + (e * DOOR.w) / 4, FRONT - DOOR.deep - 0.08, DOOR.w / 2, DOOR.h, e);
      for (const e of [-1, 1]) leaf('lockIn', c + (e * PASSAGE.w) / 4, WARD.z1 + 0.08, PASSAGE.w / 2, DOOR.h, e);
      for (const [gate, z] of [[['outE', 'outF'][s], WARD.z0], [['outA', 'outB'][s], WARD.z0 + OFFICE_Z], [['outC', 'outD'][s], WARD.z0 + DZ], ['lockC', MEET.z0], ['lockB', MEET.z0 + OFFICE_Z], ['chemIn', MEET.z0 + DZ]]) for (const e of [-1, 1]) leaf(gate, c + (e * EXIT) / 4, z - 0.15, EXIT / 2, DOOR.h, e);
      // (the shutter at the end of each maze)
      const [u0, u1] = [inFrom(s, 0), inFrom(s, MAZE.w - 0.3)];
      leaf(SHUTTERS[s], (u0 + u1) / 2, MAZE_AT.z0 + DZ + MAZE.thick / 2, MAZE.w - 0.3, MAZE.ceiling, s ? -1 : 1);
      this.slides.at(-1).pane.visible = false;
    });
  }

  // Dr Quench, crying, on screens everywhere (the Groom, Dec 24; the pictures are cut
  // from his two emotion sheets: QUENCH). Two pictures between them, so they're not
  // all the same, worked out here; what he's feeling depends on what's happening (react).
  // The panels over the airlocks are here too: how many of you each side needs.
  buildCrying() {
    this.faces = Object.fromEntries(Object.keys(QUENCH).map((n) => [n, Object.assign(new Image(), { src: `images/quench/${n}.png` })]));
    this.crying = [0, 1].map((n) => {
      const c = Object.assign(document.createElement('canvas'), { width: 128, height: 96 });
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.magFilter = t.minFilter = THREE.NearestFilter;
      t.generateMipmaps = false;
      return { n, c, t, at: 0, mood: null, cut: 0 };
    });
    this.mood = null; // { name, till }: how he takes what's just happened
    this.cryMats = this.crying.map(({ t }, n) => new THREE.MeshBasicMaterial({ map: t, color: n ? 0xaab4ba : 0xffffff, fog: false })); // (the second lot are nearly worn out)
    const casing = this.game.lambert({ color: 0x262b2d });
    const iron = this.game.lambert({ color: 0x4a3a30 });
    // x, y, z: its middle; turn: which way it faces (0: towards the train); w: how wide; dim; tilt
    const tv = (x, y, z, turn, w, dim = 0, tilt = 0) => {
      const g = new THREE.Group();
      const h = w * 0.75;
      const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 3, 2), this.cryMats[dim]);
      face.position.z = 0.13;
      const box = new THREE.Mesh(new THREE.BoxGeometry(w * 1.12, h * 1.14, 0.24), casing);
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.3), iron);
      bracket.position.z = -0.24;
      g.add(face, box, bracket);
      g.position.set(x, y, z);
      g.rotation.set(tilt, turn, 0, 'YXZ');
      this.root.add(g);
      return g;
    };
    const E = Math.PI / 2;
    const F = FRONT;
    // on the front of the lab (and none before it: the Groom wants them on the building only)
    tv(9.35, UP + 3.1, F + 0.2, 0, 1.5, 0, 0.14);
    tv(19.6, UP + 2.6, F + 0.2, 0, 2.1, 0, 0.12);
    tv(23.4, UP + 5.8, F + 0.2, 0, 3.2, 0, 0.18);
    // the airlocks: right in front of you, over the inner door, and beside you
    DOORS.forEach((c, s) => {
      const out = s ? 1 : -1;
      tv(c, UP + 2.02, WARD.z1 + 0.33, 0, 1.55).userData.lock = true;
      tv(c + out * (PASSAGE.w / 2 - 0.2), UP + 1.75, -41.6, -out * E, 0.9, 1);
    });
    // the office: over the way out, on the outside wall, and by the way in
    // (and the same in the rehearsal, before it)
    for (const dz of [0, OFFICE_Z]) {
      for (const s of [0, 1]) {
        tv(DOORS[s], UP + 3.05, WARD.z0 + 0.3 + dz, 0, 1.25, 0, 0.12);
        tv(WARD.x[s][s] + (s ? -0.25 : 0.25), UP + 2.35, -59.2 + dz, s ? -E : E, 1.5, 1, 0.1);
        tv(DOORS[s] + (s ? 2.9 : -2.9), UP + 2.6, WARD.z1 - 0.25 + dz, Math.PI, 1.5, 1, 0.12);
      }
      // in the airlock at the end of each room; and in the dark, over the way out, and one in the room with the buttons
      tv(GLASS, UP + 2.05, MEET.z0 + 0.25 + dz, 0, 1.3);
    }
    tv(GLASS - 3.4, UP + 2, MEET.z0 + DZ + 0.25, 0, 1.8);
    tv(GLASS + 3.4, UP + 2, MEET.z0 + DZ + 0.25, 0, 1.8, 1);
    for (const s of [0, 1]) {
      tv(DOORS[s], UP + 3.05, WARD.z0 + DZ + 0.3, 0, 1.25, 0, 0.12);
      tv(WARD.x[s][s] + (s ? -0.25 : 0.25), UP + 1.9, -72.6 + DZ, s ? -E : E, 1.5, 1, 0.08);
    }
    // the chemistry lab: either side of the bars, so you can see how he's taking it, and behind the switches
    for (const e of [-1, 1]) {
      tv(CHEM.door + e * 4.7, UP + 2.05, CHEM.z0 + 0.3, 0, 2.3, 0, 0.08);
      tv(CHEM.door + e * 5.6, UP + 2.3, CHEM.z1 - 0.2, Math.PI, 1.8, 1, 0.1);
    }
    // (and he's behind the bar, under the sign)
    tv(GLASS, UP + 1.88, CHEM.benches[0][2] + 0.1, 0, 1.15, 0, 0);
    // (the ones on the inner doors go up out of the way with them)
    this.lockTvs = this.root.children.filter((o) => o.userData.lock);

    // how many each side needs: over its front door, and inside over the way you came in
    this.panels = [0, 1].map((s) => {
      const k = Object.assign(document.createElement('canvas'), { width: 128, height: 32 });
      const pt = new THREE.CanvasTexture(k);
      pt.colorSpace = THREE.SRGBColorSpace;
      pt.magFilter = pt.minFilter = THREE.NearestFilter;
      pt.generateMipmaps = false;
      const m = new THREE.MeshBasicMaterial({ map: pt, fog: false });
      const x = DOORS[s];
      this.add(new THREE.PlaneGeometry(2.4, 0.6), m, x, UP + DOOR.h + 1.38, F + 0.16);
      this.add(new THREE.BoxGeometry(2.56, 0.76, 0.14), casing, x, UP + DOOR.h + 1.38, F + 0.07);
      const inner = this.add(new THREE.PlaneGeometry(1.9, 0.475), m, x, UP + 2.8, F - DOOR.deep - 0.3);
      inner.rotation.y = Math.PI;
      return { k, t: pt, was: null };
    });
    // the wash, once you're shut in
    const mist = new THREE.MeshBasicMaterial({ map: this.puff, color: 0xdff2ea, transparent: true, opacity: 0.3, depthWrite: false });
    this.mist = Array.from({ length: 16 }, () => this.add(new THREE.PlaneGeometry(1, 1), mist));
  }
  // How he takes it: what he's saying, or what you've just done to one of his guests
  react(e, time) {
    const line = e.k === 'say' ? LINES[e.id] : null;
    for (const o of this.halls) o.event(e);
    this.chem.event(e);
    this.bride.event(e);
    if (e.k === 'swarm' && e.side === sideOf(this.game.camera.position.x)) this.swarmed = time;
    const name = line ? (line[0] === 'Dr Quench' ? line[2] : HEARS[e.id]) : TAKES[e.k];
    if (!name) return;
    this.mood = { name, till: time + (line ? lineTime(e.id) + 0.6 : 2.6) };
  }
  // One frame of him, on one of the two pictures
  drawCrying(o, time, talking) {
    if (time < o.at) return;
    o.at = time + 0.09;
    const now = this.mood && time < this.mood.till ? this.mood.name : IDLE[(Math.floor(time / 7 + o.n * 0.5) + o.n * 2) % IDLE.length];
    if (now !== o.mood) [o.mood, o.cut] = [now, time + 0.2]; // (it jumps)
    const im = this.faces[now];
    if (!im?.complete || !im.naturalWidth) return;
    const [x0, x1, eyes, mx, my] = QUENCH[now];
    const g = o.c.getContext('2d');
    const beat = Math.floor(time * 9);
    // (his shoulders go)
    const sob = Math.round(1.6 * Math.abs(Math.sin(time * 4.6 + o.n)) * (0.5 + 0.5 * Math.sin(time * 0.9)));
    g.fillStyle = '#18242a';
    g.fillRect(0, 0, 128, 96);
    g.drawImage(im, 0, sob);
    if (talking && beat % 2) g.drawImage(im, mx - 11, my - 1, 22, 10, mx - 11, my + 1 + sob, 22, 10); // (his jaw)
    // tears, running down from both eyes
    for (const x of [x0, x0 + 3, x1]) for (let k = 0; k < 3; k++) {
      const f = (time * (0.7 + 0.13 * k) + k * 0.37 + x * 0.13) % 1;
      g.fillStyle = k ? '#bfe4f4' : '#f2fbff';
      g.fillRect(x + Math.round(Math.sin(f * 5 + x) * 1.2), Math.round(eyes + 2 + sob + f * 24), 2, 3);
    }
    // the set it's on: blue, lined, rolling now and then, and snowy
    g.globalCompositeOperation = 'multiply';
    g.fillStyle = '#c9e6f2';
    g.fillRect(0, 0, 128, 96);
    // (and brighter than life: it's a small screen a long way off)
    g.globalCompositeOperation = 'color-dodge';
    g.fillStyle = '#2b2926';
    g.fillRect(0, 0, 128, 96);
    g.globalCompositeOperation = 'source-over';
    const slip = (time + o.n * 3.1) % 7.3;
    if (slip < 0.35) {
      const by = Math.floor(96 * (slip / 0.35));
      g.drawImage(o.c, 0, by, 128, 96 - by, 0, 0, 128, 96 - by);
      g.fillStyle = '#e8f4f8';
      g.fillRect(0, 96 - by, 128, 3);
    }
    g.fillStyle = 'rgba(0,10,16,0.2)';
    for (let y = beat % 4; y < 96; y += 4) g.fillRect(0, y, 128, 1);
    g.fillStyle = 'rgba(214,238,246,0.5)';
    for (let k = time < o.cut ? 260 : 14; k > 0; k--) g.fillRect(Math.random() * 128, Math.random() * 96, time < o.cut ? 9 : 3, 1);
    o.t.needsUpdate = true;
  }
  // lk: [in the left, in the right, of you in all]. Somebody for each it needs: lit as they come, red if there's too many
  drawPanel(o, s, lk, time) {
    const need = lk ? (lk[0] > lk[1] ? [Math.ceil, Math.floor] : [Math.floor, Math.ceil])[s](lk[2] / 2) : 0;
    const here = lk?.[s] ?? 0;
    // (an odd one out can go either way, till one side's got them)
    const most = lk ? Math.ceil(lk[2] / 2) : 0;
    const over = here > most;
    const key = [lk?.join(), over && Math.floor(time * 4) % 2].join();
    if (o.was === key) return;
    o.was = key;
    const g = o.k.getContext('2d');
    g.fillStyle = '#0a0f10';
    g.fillRect(0, 0, 128, 32);
    const n = Math.max(need, here);
    const even = lk && lk[0] + lk[1] === lk[2] && Math.abs(lk[0] - lk[1]) <= 1;
    const step = Math.min(18, 120 / Math.max(1, n));
    for (let k = 0; k < n; k++) {
      const x = Math.round(64 + (k - (n - 1) / 2) * step);
      const extra = k >= most;
      g.fillStyle = extra ? (Math.floor(time * 4) % 2 ? '#ff3a28' : '#701a12') : k < here ? (over ? '#ff3a28' : even ? '#5dff8a' : '#ffc23a') : '#2c3638';
      g.beginPath();
      g.arc(x, 8, 4, 0, 7);
      g.fill();
      g.fillRect(x - 5, 13, 10, 10);
      g.fillRect(x - 4, 23, 3, 7);
      g.fillRect(x + 1, 23, 3, 7);
    }
    o.t.needsUpdate = true;
  }
  // What they wear, while there's a couple to find: Codex's models, on the Intern's own sockets
  buildFits() {
    this.fits = [[1, 'HeadSocket'], [2, 'HeadSocket'], [4, 'HeadSocket'], [8, 'HeadSocket'], [16, 'NeckSocket'], [32, 'HandSocket']].map(([bit, socket]) => {
      const src = castModel('fit' + bit);
      let mesh = null;
      src?.traverse((o) => o.isMesh && (mesh = o));
      if (!mesh) return null;
      const map = mesh.material.map;
      if (map) map.magFilter = map.minFilter = THREE.NearestFilter;
      const m = new THREE.InstancedMesh(mesh.geometry.clone(), this.game.lambert({ map, side: THREE.DoubleSide, alphaTest: bit & 36 ? 0.5 : 0, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.32 }), MAX_GUESTS);
      m.userData = { bit, socket, shared: true };
      m.frustumCulled = false;
      m.count = 0;
      this.root.add(m);
      return m;
    });
  }
  // everyone: there's no glass (the bride's stomach)
  updateFits(q, everyone = false) {
    for (const m of this.fits) if (m) m.count = 0;
    const on = new Map();
    for (let n = 0; n < (q?.cs?.length ?? 0); n += 2) on.set(q.cs[n], q.cs[n + 1]);
    for (const [crowd, i, id, o] of this.game.guests ?? []) {
      const fit = o.kind === DRESSED || o.kind === DRUNK ? o.fit ?? on.get(id) ?? 0 : 0; // (o.fit: a body)
      // (not the ones on the other side: the glass is steamed up, and you have to ask. Nor on the TV)
      if (!fit || (!everyone && !o.shown && (this.game.obs || sideOf(o.x) !== sideOf(this.game.camera.position.x)))) continue;
      const { bones, boneInverses } = crowd.a.skeleton;
      for (const m of this.fits) {
        if (!m || !(fit & m.userData.bit) || m.count >= MAX_GUESTS) continue;
        const j = (m.userData.j ??= bones.findIndex((b) => b.name === m.userData.socket));
        if (j < 0) continue;
        // (the joint as it's posed, from the crowd's own numbers)
        _bone.fromArray(crowd.data, (i * crowd.J + j) * 16).multiply(_bind.copy(boneInverses[j]).invert());
        // (bigger than life, so you can tell them apart from across the room)
        const k = WORN[m.userData.bit] * 1.2;
        m.setMatrixAt(m.count++, _bone.scale(_big.set(k, k, k)));
      }
    }
    for (const m of this.fits) if (m) m.instanceMatrix.needsUpdate = true;
  }

  // --- Each frame ------------------------------------------------------------------------
  // Health: champagne, as in New York, turning in the air. Lit by itself, with a glow on the floor, so you can find it in the dark
  buildAid() {
    const geo = fitted('champagne', 0.3, 0.8, 0.3);
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
    const glow = new THREE.MeshBasicMaterial({ color: '#8fbf4a', transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
    const disc = new THREE.CircleGeometry(0.55, 14).rotateX(-Math.PI / 2);
    this.aid = AID.map((k) => {
      const g = new THREE.Group();
      const bottle = new THREE.Mesh(geo, mat);
      const floor = new THREE.Mesh(disc, glow);
      floor.position.y = 0.06;
      g.add(bottle, floor);
      g.position.set(k.x, k.y, k.z);
      this.root.add(g);
      return g;
    });
  }

  updateAid(pk, time) {
    if (!this.aid) this.buildAid();
    this.aid.forEach((g, i) => {
      g.visible = !pk?.[i];
      g.children[0].rotation.y = time * 2;
      g.children[0].position.y = 0.5 + Math.sin(time * 3 + i) * 0.08;
    });
  }

  update(d, dt, time, posOf, dogs, gateOn) {
    const cam = this.game.camera;
    const eye = cam.position;
    // in or out: the same lights, the other air
    const zone = eye.z < WARD.z1 ? (eye.y < UP - 1.5 ? 3 : eye.z < BRIDE.z1 + 0.3 ? 6 : eye.z < CHEM.z1 + 0.1 ? 5 : eye.z < MEET.z0 + OFFICE_Z - 0.15 ? 4 : 2) : eye.z < FRONT - DOOR.deep - 0.3 && eye.y > 0 ? 1 : 0;
    // (the rehearsal and the office are lit the same, one behind the other)
    const dz = zone === 3 ? hallOf(d.q).dz : zone === 2 && eye.z < MEET.z0 - 0.15 ? OFFICE_Z : 0;
    if (zone !== (this.zone ?? 0) || dz !== (this.litAt ?? 0)) (this.litAt = dz), this.relight(zone, dz);
    this.game.gloom = zone === 4;
    const indoors = zone > 0;
    for (const o of this.slides) {
      o.k = Math.max(0, Math.min(1, o.k + (gateOn(o.gate) ? -dt : dt) * 1.8));
      o.g.position.x = o.from + (o.to - o.from) * o.k * o.k * (3 - 2 * o.k);
    }
    this.sign.visible = zone === 0;
    this.sea.visible = this.surf.visible = zone < 3 || (zone === 6 && Boolean(this.bride.outside));
    this.updateAid(d.pk, time);
    this.updateFits(d.q ?? d.br, Boolean(d.br));
    this.chem.update(d.cm, time, dt, eye);
    this.game.captives = null;
    this.bride.update(d, time, dt, eye, gateOn);
    // (in the chemistry lab the second room's behind you, its airlock open: as it was left)
    const q = d.q ?? (d.cm ? BEHIND : undefined);
    const room = q?.r ?? 0;
    this.halls.forEach((o, n) => o.update(room === n ? q : null, time, dt, zone, [
      zone > 1 && d.q !== undefined && (room === 0 || q?.o) && eye.z < WARD.z0 + 1 && eye.z > MEET.z0 + OFFICE_Z - 15,
      zone > 1 && (room === 1 || q?.o) && eye.z < WARD.z0 + OFFICE_Z + 1 && eye.z > CHEM.z1 - 24,
      zone >= 1 && d.q !== undefined && eye.z > MEET.z0 - 15,
    ][n]));
    this.party?.(d.q, time, zone);
    // him, and the airlocks
    const talks = this.game.hud?.speaker === 'Dr Quench';
    for (const o of this.crying) this.drawCrying(o, time, talks);
    this.panels.forEach((o, s) => this.drawPanel(o, s, d.lk, time));
    const open = this.slides.find((o) => o.gate === 'lockIn').k;
    for (const o of this.lockTvs) o.position.y = UP + 2.02 + 1.35 * open;
    this.shutIn = gateOn('lockIn') && d.st === 'ward' ? (this.shutIn ?? 0) + dt : 0;
    this.mist.forEach((m, n) => {
      const t = (time * 0.5 + n / 8) % 1;
      m.visible = this.shutIn > 0.5 && this.shutIn < 5;
      if (!m.visible) return;
      const c = DOORS[n % 2];
      const e = n % 4 < 2 ? -1 : 1;
      m.position.set(c + e * (PASSAGE.w / 2 - 0.25 - 0.9 * t), UP + 2.45 - 1.9 * t, [-40.6, -42.4, -44.2][n % 3] + 0.3 * Math.sin(n * 7));
      m.scale.setScalar(0.3 + 1.5 * t);
      m.quaternion.copy(cam.quaternion);
    });
    // the sea, heaving; the surf breathing in and out
    const p = this.sea.geometry.attributes.position;
    if ((this.seaT = (this.seaT ?? 0) - dt) <= 0) {
      this.seaT = 1 / 15;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        const z = p.getZ(i);
        p.setY(i, 0.34 * Math.sin(x * 0.31 + time * 1.1) + 0.28 * Math.sin(z * 0.37 - time * 0.9 + x * 0.12) + 0.5 * Math.sin((x + z) * 0.07 + time * 0.55));
      }
      p.needsUpdate = true;
      const m = new THREE.Matrix4();
      this.surf.userData.spots.forEach(([x, z, w, dd], n) => {
        const k = 1 + 0.09 * Math.sin(time * 0.9 + n * 1.7);
        m.makeScale(w * k, 1, dd * k).setPosition(x, SEA + 0.45 + 0.35 * Math.sin(time * 0.8 + n), z);
        this.surf.setMatrixAt(n, m);
      });
      this.surf.instanceMatrix.needsUpdate = true;
    }
    this.sea.material.map.offset.set(time * 0.012, time * 0.03);
    this.dome.position.copy(eye);
    this.dome.material.map.offset.x = time * 0.0011;

    // lightning: a flicker, then thunder after it
    this.boltT -= dt;
    if (this.boltT < 0) {
      this.boltT = 11 + Math.random() * 17;
      this.boltAt = time;
      this.game.sound?.sfx?.('thunder', 0.7, 1.2 + Math.random() * 1.6);
    }
    const b = time - (this.boltAt ?? -9);
    const calm = 0.35 + 0.65 * (this.game.motion ?? 1); // (Settings: Camera motion turns flashes down)
    this.bolt = b < 0.09 ? calm : b < 0.17 ? 0.15 * calm : b < 0.6 ? 0.75 * calm * (1 - (b - 0.17) / 0.43) : 0;
    this.dome.material.color.setScalar(1 + 1.5 * this.bolt);

    // the fire
    const beat = Math.floor(time * 11);
    for (const f of this.flames) {
      const { h, n } = f.userData;
      f.material = this.flameMats[(beat + n) % 3];
      const k = 0.82 + 0.18 * Math.sin(time * 9 + n * 2.4) + 0.1 * Math.sin(time * 23 + n);
      f.scale.set(h * 0.62, h * k, 1);
      f.rotation.y = Math.atan2(eye.x - f.position.x, eye.z - f.position.z);
    }
    if (zone === 1) {
      const near = DOORS[eye.x < GLASS ? 0 : 1];
      this.lights[6].position.set(near + 1.1 * Math.sin(time * 5), UP + 2.6, -44.4 + 0.6 * Math.cos(time * 5));
      this.lights[6].intensity = 7 + 7 * Math.sin(time * 5);
    } else if (indoors) {
      if (zone === 6) this.bride.light(this.lights, d, time);
      else if (zone === 5) this.chem.light(this.lights, d.cm, time, eye);
      else if (zone === 4) this.lightMaze(q, time, eye);
      else this.lightHall(d.q, time, eye);
    } else this.fireLight.intensity = 46 + 12 * Math.sin(time * 9.3) * Math.sin(time * 4.1) + 7 * Math.sin(time * 21);
    if (!indoors) this.dying.intensity = Math.sin(time * 0.7) > 0.55 && Math.sin(time * 31) + Math.sin(time * 17) > 0.2 ? 4 : 17;
    this.smoke.forEach((s, n) => {
      const t = (time * 0.085 + n / this.smoke.length) % 1;
      const wide = 2.5 + 8 * t;
      s.position.set(3.6 + Math.sin(n * 2.3) * 1.6 + t * 9, HOLE.top - 1.2 + 15 * t, FRONT + 0.7 - t * 5);
      s.scale.set(wide * Math.min(1, t * 6), wide * Math.min(1, t * 6) * (1 - Math.max(0, t - 0.75) * 4), 1);
      s.quaternion.copy(cam.quaternion);
    });
    const e = this.embers.geometry.attributes.position;
    for (let i = 0; i < e.count; i++) {
      const t = (time * (0.22 + (i % 5) * 0.05) + i * 0.618) % 1;
      e.setXYZ(i, 0.8 + ((i * 1.37) % 6.2) + 3.2 * t + 0.4 * Math.sin(time * 3 + i), UP + 0.6 + 8.5 * t, FRONT - 1 + 3 * t);
    }
    e.needsUpdate = true;

    // the rocket's steam rolls out from under it
    this.steam.forEach((s, n) => {
      const t = (time * 0.07 + n / this.steam.length) % 1;
      const a = n * 2.4;
      const wide = 4 + 11 * t;
      s.position.set(ROCKET.x + Math.cos(a) * (3 + 13 * t), ROCKET.y + 1.5 + 6 * t * t, ROCKET.z + 6 + Math.sin(a) * 6 * t);
      s.scale.setScalar(wide * Math.min(1, t * 5) * Math.min(1, (1 - t) * 4));
      s.quaternion.copy(cam.quaternion);
    });
    this.glow.material.opacity = 0.6 + 0.16 * Math.sin(time * 13) * Math.sin(time * 5.3);
    this.beacon.visible = time % 1.6 < 0.8;

    // the rain, all round you, and not in the train
    this.rain.visible = !this.bride?.rocket.space.visible;
    const r = this.rain.geometry.attributes.position.array;
    const long = 0.5;
    this.drops.forEach((q, n) => {
      q[1] -= FALL * q[3] * dt;
      if (q[1] < 0) q[1] += 15;
      const x = eye.x - 15 + ((((q[0] + (15 - q[1]) * WIND - eye.x) % 30) + 30) % 30);
      const z = eye.z - 15 + ((((q[2] - eye.z) % 30) + 30) % 30);
      const y = eye.y - 5 + q[1];
      const dry = this.bride.belly.root.visible || y < CAR.h + 0.6 && y > -0.6 && x > CAR.x0 && x < CAR.x1 && z > CAR.z0 - 0.15 && z < CAR.z1 + 0.1 || (z < FRONT - 0.1 && z > BRIDE.z0 - 1 && x > LABS.x0 && x < LABS.x1 && y < (z < LABS.z0 ? BRIDE.top : LABS.roof)) || (Math.hypot(x - PAD.x, z - PAD.z) < 4.4 && y > UP - 1); // (and in the rocket)
      const o = n * 6;
      r[o] = x;
      r[o + 1] = dry ? -99 : y;
      r[o + 2] = z;
      r[o + 3] = x - long * WIND;
      r[o + 4] = dry ? -99 : y + long;
      r[o + 5] = z;
    });
    this.rain.geometry.attributes.position.needsUpdate = true;

    // the speakerphone's light: on, and blinking while he talks
    const talking = this.game.hud?.speaker === 'Dr Quench';
    this.phoneLight.material.color.setRGB(talking && time % 0.5 > 0.25 ? 0.25 : 1, 0.12, 0.08);
    // and him: on the phone when it's you he's talking to, and head in his hands now and then when it isn't
    const Q = this.quench;
    if (Q) {
      const name = talking ? 'Phone' : time % 21 < 4 ? 'Despair' : 'Idle';
      if (name !== Q.now) {
        for (const c of ['Idle', 'Phone', 'Despair']) {
          const a = Q.f.mixer.clipAction(Q.f.a.clips.get(c));
          if (c === name) a.reset().fadeIn(0.35).play();
          else if (c === Q.now || !Q.now) a.fadeOut(Q.now ? 0.35 : 0);
        }
        Q.now = name;
      }
      Q.f.mixer.update(Math.max(0, Math.min(0.1, time - Q.was)));
      Q.was = time;
      // (he watches you, wherever you are out there)
      const c = this.game.camera.position;
      const p = Q.f.root.position;
      const to = Math.max(-0.9, Math.min(0.9, Math.atan2(c.x - p.x, Math.max(0.5, c.z - p.z))));
      Q.f.root.rotation.y += (to - Q.f.root.rotation.y) * 0.06;
      Q.f.root.visible = c.z > WARD.z1;
    }
  }
}
