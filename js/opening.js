// Level 3's opening scene (level3.js OPEN has when; docs/level-3.md, “The opening”): what's in it, and the camera. It's what game.js has in place of a
// Scenery while the map's STATION. As with the launch (liftoff.js) every shot's a set of its own, put together from T alone, so a TV and a phone see the same.
// The rocket, the Earth, the cake and the room inside are level 2's own (rocket.js, rocketbay.js). None of it is where anybody really is.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { castModel } from './cast.js';
import { chant } from './chant.js';
import { Cult } from './cultists.js';
import { Devoted } from './devoted.js';
import { Facing, along, earthMaterial } from './earth.js';
import { Gore } from './gore.js';
import { hotdogMark } from './hotdogmark.js';
import { Lab, picture } from './lab.js';
import { CHANT, OPEN as O, chantAt } from './level3.js';
import { Bits } from './office.js';
import { Rocket } from './rocket.js';
import { BACK, Bay } from './rocketbay.js';
import { roar } from './roar.js';
import { worldBox } from './scenery.js';
import { Spaceman } from './spaceman.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const ORDER = ['come', 'low', 'plan', 'near', 'crawl', 'etch', 'attack', 'taken', 'lords', 'rise', 'above', 'faces', 'turn', 'dock', 'across'];
export const shotAt = (T) => ORDER.findLast((s) => T >= O[s]) ?? 'come';

const SPLITS = 4.7; // s into it, the first of them's suit splits;
const TURNS = 6.7; // and there's nothing left of him, and he's a hotdog
const ONE = [0.5, -21.6]; // where the one who looks round is
export const HOME = V(0, 4000, 0); // where it all is
// The station, from the port you dock at (+Z) to the module on the far side of it (-Z). The top of all of it's at 0
const PORT = 14;
const SPINE = 3.2; // m: how fat the long part of it is
export const DECK = { z0: -46, z1: -20, w: 14, mid: -33 }; // the great flat middle of it, where they do it
export const LAB = -74; // the module for experiments
const SMALL = 0.5; // how big they all are, on it: so it's twice the size (the Groom, Dec 26: “the space station much larger and the cultists smaller”)
const SHIP = 0.62; // and the rocket, next to it
const HATCH = 20; // m up the rocket (before that): the door in its side
export const CAKE = 3.4; // m
// Where New Zealand is in each of them, where it isn't just ahead: somewhere there's nothing in front of it (earth.js)
const STRIP = [[0, 0.12, -0.03]]; // (there's only a strip of it, behind them)
const VIEWS = {
  come: [[0, 0, -0.3]], low: [[0, -0.45, -0.55], [3, -0.4, -0.8]], near: [[0, 0.4, -0.55], [6, -0.2, -0.5]], lords: STRIP, rise: STRIP, above: [[0, -0.84, -0.1]], faces: STRIP, turn: STRIP, dock: [[0, 0.5, -0.6]],
  across: [[0, 0.5, -0.6], [6.4, 0.55, -0.4], [9.4, 0.65, -0.75], [12.4, 0.5, -0.85]],
};
const WORLD = 600; // m: how big the Earth is, from the middle of it. (It isn't, but from here you'd never know)
const STREAKS = 120;
const CRUMBS = 46;

const topAt = (x, r = SPINE) => (Math.abs(x) < r ? Math.sqrt(r ** 2 - x * x) - r : 0);
// The cult: in rings round the great hotdog on the deck; all along the top of the station either side of it; and on the arms of it. [x, y, z, which way it slopes]
const FLOCK = [
  // (and a way kept clear at the far end of it, for the ones who lead them)
  ...[[7.6, 5.3], [8.8, 6.4], [10, 7.5], [11.2, 8.7], [12.4, 9.9], [13.1, 11.2]].flatMap(([a, b], k) => {
    const n = Math.round((6.2832 * Math.hypot(a, b)) / 1.414 / 1.08);
    return Array.from({ length: n }, (_, i) => {
      const t = ((i + 0.5 * (k % 2) + 0.25 * some(i, k)) / n) * 6.2832;
      return [Math.max(-13.5, Math.min(13.5, Math.cos(t) * a)), 0, Math.max(DECK.z0 + 0.5, Math.min(DECK.z1 - 0.5, DECK.mid + Math.sin(t) * b)), 0];
    }).filter(([x, , z]) => !(z < -38 && Math.abs(x) < 6.9));
  }),
  ...Array.from({ length: 85 }, (_, i) => [((i % 5) - 2) * 0.86 + 0.3 * (some(i, 3) - 0.5), 0, 2.5 - Math.floor(i / 5) * 1.3 - 0.6 * some(i, 4), 1]),
  ...Array.from({ length: 44 }, (_, i) => [((i % 4) - 1.5) * 0.9 + 0.3 * (some(i, 13) - 0.5), 0, -48 - Math.floor(i / 4) * 1.5 - 0.6 * some(i, 14), 1]),
  ...Array.from({ length: 26 }, (_, i) => [(i % 2 ? 1 : -1) * (4.6 + 0.75 * (i >> 1)), 0, -6 + 0.9 * (some(i, 8) - 0.5), 0]),
].map(([x, y, z, round], id) => ({ x, z, y: round ? topAt(x) : y, tilt: round ? -x * 0.16 : 0, id: some(id, 9), k: id }));
// Where they've scratched it: [how fat the tube is, x, z, round it (0 on top), m long, along x?]
const MARKS = [[SPINE, 0, 1, -0.95, 5, 0], [SPINE, 0, -7.5, -1.05, 6.4, 0], [SPINE, 0, -14.5, -0.9, 4.6, 0], [SPINE, 0, 6.5, 0.95, 4.2, 0], [SPINE, 0, -3, 1.05, 5.6, 0], [SPINE, 0, -12, 1, 6, 0], [SPINE, 0, 8.4, -1.1, 3.4, 0],
  [SPINE, 0, -17.5, 1.05, 3, 0], [SPINE, 0, 4, 1.5, 3, 0], [SPINE, 0, -1.5, -1.5, 3.2, 0], [2.1, 13.4, -6, 0.75, 2.6, 1], [2.1, -13.4, -6, 0.75, 2.6, 1],
  [2.1, 9.6, -6, 0.75, 5, 1], [2.1, -9.6, -6, 0.75, 5, 1], [2.1, 9.4, -6, -0.8, 4.6, 1], [2.1, -9.4, -6, -0.8, 4.6, 1], [2.7, 0, -51, -1, 4.6, 0], [2.7, 0, -57.5, 1, 5, 0], [2.7, 0, -52, 1.05, 3.8, 0], [2.7, 0, -58, -0.95, 4.4, 0]];

// The last shot of it: [s, where from, looking at], and smooth in between
const OVER = [
  [0, 3.3, 2.1, 17.6, 0.2, 0.2, 7], [2.3, 1.2, 7, -5, 0, -2, -30], [4.3, 2, 7.2, -33, 0.4, 0.6, -60], [5, 2.7, 6.9, -44, 0, 0.8, -66], [6, 4.4, 5, -56, 0, 1.6, -68.5], [7.5, 7.6, 4.8, -69, 0, 1.9, -68.5],
  [9.1, 4, 6.6, -79.5, 0, 1, -58], [10.6, 0.4, 8.8, -82, 0, -1, -42], [13.8, 0, 7.6, -77.5, 0, -0.8, -38],
];
const ALONG = [[0, 8.4, 1, 14, 0, -1.4, 3], [2, 5.4, 0.2, 5.4, -0.4, -0.6, -6], [3.7, 4.6, 2, -3.2, 0.2, 0, -18], [5.6, 2.6, 1.6, -14.5, 0, 0.5, -33]]; // (and in among them)
// From behind the rocket, on past it, and all the way to the cake
const COME = [[0, -196, 72, -120, -120, 30, -100], [2.4, -170, 64, -98, -60, 14, -50], [4.6, -84, 30, -40, 0, 0, 0], [6.2, -20, 9, 2, 0, 1, 0], [7.4, 1, 3.1, 7.2, 0, 1.6, 0]];
export function fly(keys, s, at) {
  const n = Math.max(0, Math.min(keys.length - 2, keys.findLastIndex((k) => s >= k[0])));
  const [a, b, c, d] = [keys[Math.max(0, n - 1)], keys[n], keys[n + 1], keys[Math.min(keys.length - 1, n + 2)]];
  const h = c[0] - b[0];
  const u = clamp((s - b[0]) / h);
  const one = (i) => {
    const m0 = n ? ((c[i] - a[i]) / (c[0] - a[0])) * h : 0;
    const m1 = d === c ? 0 : ((d[i] - b[i]) / (d[0] - b[0])) * h;
    return (2 * u ** 3 - 3 * u * u + 1) * b[i] + (u ** 3 - 2 * u * u + u) * m0 + (3 * u * u - 2 * u ** 3) * c[i] + (u ** 3 - u * u) * m1;
  };
  return V(one(at), one(at + 1), one(at + 2));
}

export class Opening {
  constructor(game, { title = false } = {}) {
    this.game = game;
    this.root = new THREE.Group();
    this.root.position.copy(HOME);
    if (!title) game.scene.add(this.root);
    // (what game.js asks a Scenery for)
    this.gated = new Map();
    this.wave = null;
    this.escortV = 0;
    const paint = (this.paint = game.lambert({ vertexColors: true, side: THREE.DoubleSide }));
    const lab = (this.lab = Object.assign(Object.create(Lab.prototype), { game, root: this.root, mats: new Map(), parts: new Map() }));
    const slab = (name, x0, x1, y0, y1, z0, z1, s = 2.4, to = this.root) => {
      const m = new THREE.Mesh(worldBox({ x: x0, y: y0, z: z0 }, { x: x1, y: y1, z: z1 }, s), lab.mat(name));
      to.add(m);
      return m;
    };
    this.slab = slab;
    // the rocket, on its own, with nothing it was stood on
    const R = (this.rocket = Object.assign(Object.create(Rocket.prototype), { game, lab, paint, space: new THREE.Group() }));
    if (!title) {
      this.ship = new THREE.Group().add(R.build());
      for (const b of R.boosters) b.visible = false;
      // (the hatch in the side of it: what it docks by. HATCH up it, and out along its own X)
      this.ship.add(new Bits().add(new THREE.CylinderGeometry(2.7, 3.1, 1.6, 14).rotateZ(-Math.PI / 2).translate(4.1, HATCH, 0), '#8d949c').add(new THREE.TorusGeometry(2.5, 0.28, 6, 16).rotateY(Math.PI / 2).translate(4.95, HATCH, 0), '#d9a81e').mesh(paint));
      this.inside = new THREE.Group();
      this.bay = new Bay({ game, paint, slab }, this.inside);
      this.root.add(this.ship, this.inside);
    }
    R.buildSpace();
    this.space = R.space;
    this.space.visible = true;
    this.space.position.set(0, 0, 0); // (this one's where we are)
    R.earth.visible = R.halo.visible = false; // (a bigger one: buildEarth)
    this.buildEarth();
    this.cake = R.cake;
    this.root.add(this.space, this.cake);
    this.buildStation();
    this.buildMarks();
    this.flock = FLOCK.map((o) => ({ ...o, yaw: o.tilt === 0 && o.z < DECK.z1 && o.z > DECK.z0 ? Math.atan2(-o.x, DECK.mid - o.z) : Math.PI + (o.id - 0.5) * 0.6, look: new THREE.Quaternion(), reach: 0, bow: 0, size: SMALL * (0.92 + 0.16 * some(o.k, 17)) }));
    this.devoted = new Devoted(game, FLOCK.length + 1);
    if (!title) this.buildLords();
    this.root.add(this.devoted.root);
    this.buildFire();
    this.lights = Array.from({ length: 4 }, () => new THREE.PointLight(0xffffff, 0, 10));
    this.sun = new THREE.DirectionalLight(0xfff1dc, 0);
    this.root.add(...this.lights, this.sun, this.sun.target);
    if (title) return;
    // in and out of the dark
    this.cover = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false }));
    this.cover.renderOrder = 99;
    this.cover.visible = false;
    game.scene.add(this.cover);
    this.root.visible = false;
  }

  dispose() {
    this.cover?.removeFromParent();
    this.lab.dispose();
  }
  powerOut() {
    return false;
  }
  powerOn() {
    return [];
  }
  air() {
    return [0x030409, 900, 1800];
  }
  skyLight() {
    return [0, 0.3];
  }

  // --- The space station ---
  buildStation() {
    const g = (this.station = new THREE.Group());
    const lam = (map, o = {}) => this.game.lambert({ map, ...o });
    const tile = (map, x, y) => ((map.wrapS = map.wrapT = THREE.RepeatWrapping), map.repeat.set(x, y), map);
    const hull = lam(tile(picture(64, 64, (c) => {
      c.fillStyle = '#b9bdc2', c.fillRect(0, 0, 64, 64);
      for (let i = 0; i < 64; i += 16) (c.fillStyle = '#7e848d'), c.fillRect(i, 0, 1, 64), c.fillRect(0, i, 64, 1), (c.fillStyle = '#d6d9db'), c.fillRect(i + 1, 0, 1, 64), c.fillRect(0, i + 1, 64, 1);
      c.fillStyle = '#5a606a';
      for (let i = 0; i < 64; i += 16) for (let j = 0; j < 64; j += 16) for (const [a, b] of [[3, 3], [13, 3], [3, 13], [13, 13]]) c.fillRect(i + a, j + b, 1, 1);
      c.fillStyle = '#8d8f8a', c.fillRect(18, 34, 12, 12), (c.fillStyle = '#3c424c'), c.fillRect(20, 36, 8, 2), c.fillRect(20, 40, 8, 2);
    }), 1, 1));
    const sail = picture(64, 64, (c) => {
      for (let y = 0; y < 64; y += 16) for (let x = 0; x < 64; x += 16) {
        c.fillStyle = ['#d6912e', '#e0a03a', '#cd8827', '#e6aa44'][(x * 3 + y * 7) / 16 % 4], c.fillRect(x, y, 16, 16);
        c.fillStyle = '#8a5214', c.fillRect(x, y, 2, 16), c.fillRect(x, y, 16, 2);
        c.fillStyle = '#f6cc6e', c.fillRect(x + 4, y + 4, 4, 2);
      }
    });
    const gold = lam(tile(sail, 1, 1), { side: THREE.DoubleSide, emissive: 0x4a2a06, emissiveMap: sail });
    this.hull = hull;
    const parts = { hull: [], gold: [] };
    // a tube of it, along z or along x
    const tube = (r, long, x, y, z, across = false) => {
      const c = new THREE.CylinderGeometry(r, r, long, 14, Math.ceil(long / 3)).toNonIndexed();
      const u = c.attributes.uv;
      for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 6, (u.getY(i) * long) / 3.2);
      if (across) c.rotateZ(Math.PI / 2);
      else c.rotateX(Math.PI / 2);
      parts.hull.push(c.translate(x, y, z));
      const n = Math.max(2, Math.round(long / 7));
      for (let k = 0; k <= n; k++) {
        const o = -long / 2 + (k * long) / n;
        const band = new THREE.CylinderGeometry(r * 1.035, r * 1.035, 0.3, 14);
        if (across) band.rotateZ(Math.PI / 2);
        else band.rotateX(Math.PI / 2);
        b.add(band.translate(x + (across ? o : 0), y, z + (across ? 0 : o)), '#767d87');
      }
    };
    const b = new Bits();
    const lit = new Bits();
    tube(SPINE, PORT - DECK.z1 + 1, 0, -SPINE, (PORT + DECK.z1 - 1) / 2);
    tube(2.7, DECK.z0 - LAB - 11, 0, -2.7, (DECK.z0 + LAB + 9) / 2);
    tube(2.1, 30, 0, -2.1, -6, true);
    tube(1.5, 9, -10.5, -5.4, -6), tube(1.5, 9, 10.5, -5.4, -6);
    for (const x of [-9, 0, 9]) for (const z of [-42, -33, -24]) b.box(x - 0.5, x + 0.5, -3.2, -0.8, z - 0.5, z + 0.5, '#5f666f');
    // the port: what you dock on
    b.add(new THREE.CylinderGeometry(1.9, 2.6, 1.4, 14).rotateX(Math.PI / 2).translate(0, -SPINE, PORT + 0.7), '#8d949c').add(new THREE.TorusGeometry(1.8, 0.18, 6, 16).translate(0, -SPINE, PORT + 1.4), '#d9a81e');
    // girders: the long arm the sails are on, either side
    const girder = (x0, x1, y, z, w) => {
      const h = w / 2;
      for (const p of [-h, h]) for (const q of [-h, h]) b.bar(V(x0, y + p, z + q), V(x1, y + p, z + q), 0.13, '#a4aab1');
      const n = Math.round(Math.abs(x1 - x0) / w);
      for (let i = 0; i <= n; i++) {
        const x = mix(x0, x1, i / n);
        for (const s of [-h, h]) b.bar(V(x, y - h, z + s), V(x, y + h, z + s), 0.08, '#8f959d').bar(V(x, y + s, z - h), V(x, y + s, z + h), 0.08, '#8f959d');
        if (i < n) for (const s of [-h, h]) b.bar(V(x, y + (i % 2 ? -h : h), z + s), V(mix(x0, x1, (i + 1) / n), y + (i % 2 ? h : -h), z + s), 0.06, '#7c828c');
      }
    };
    girder(-13, 13, -2.6, DECK.mid - 6, 2), girder(-13, 13, -2.6, DECK.mid + 6, 2);
    girder(-50, 50, -5.6, -15, 2.2), girder(-50, 50, -5.6, -52, 2.2);
    // and there's a lot more of it: another row across, two long ones underneath, tanks, and dishes
    girder(-86, -50, -5.6, -15, 2.2), girder(50, 86, -5.6, -15, 2.2), girder(-86, -50, -5.6, -52, 2.2), girder(50, 86, -5.6, -52, 2.2);
    tube(2.2, 44, 0, -4.6, -52, true);
    for (const x of [-18, 18]) tube(2.6, 52, x, -9.5, -30), tube(1.7, 7, x, -6, -52), tube(1.8, 12, x * 1.32, -9.5, -12, true), tube(1.5, 10, x * 1.4, -9.5, -40, true);
    tube(3.4, 30, 0, -11, -26), tube(1.6, 34, 0, -11, -20, true);
    for (const [x, z] of [[-24, -52], [24, -52], [-18, -58], [18, -58], [-18, -2], [18, -2]]) b.add(new THREE.SphereGeometry(2.1, 9, 7).translate(x, -7.4, z), '#c4c9ce').add(new THREE.TorusGeometry(2.12, 0.12, 4, 12).rotateX(Math.PI / 2).translate(x, -7.4, z), '#6d747d');
    for (const [x, z, s] of [[-15.4, -6, 1], [15.4, -6, -1], [-22, -52, 1], [22, -52, -1]]) b.bar(V(x, -2, z), V(x, 2.2, z), 0.12, '#a4aab1').add(new THREE.CylinderGeometry(1.9, 0.25, 0.8, 11, 1, true).rotateZ(s * 0.8).translate(x + s * 0.3, 2.7, z), '#d5dadd');
    // its windows, all dark; little ones, so you can tell how big it is
    for (const x of [-18, 18]) for (let z = -54; z < -6; z += 2.4) for (const e of [-1, 1]) b.box(x + e * 2.56 - 0.06, x + e * 2.56 + 0.06, -9.6, -9.2, z, z + 0.7, '#10141a');
    const panel = (x, y, z, w, l) => {
      for (const s of [-1, 1]) {
        const p = new THREE.PlaneGeometry(w, l, 2, 8).toNonIndexed();
        const u = p.attributes.uv;
        for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i), (u.getY(i) * l) / w);
        parts.gold.push(p.rotateY(0.35).translate(x + s * (w / 2 + 0.3) * Math.cos(0.35), y, z - s * (w / 2 + 0.3) * Math.sin(0.35)));
      }
      b.bar(V(x, y - l / 2 - 0.6, z), V(x, y + l / 2 + 0.6, z), 0.18, '#a4aab1');
    };
    for (const z of [-15, -52]) for (const x of [-80, -66, -45, -31, 31, 45, 66, 80]) panel(x, 7.4, z, 4.4, 21), panel(x, -18.6, z, 4.4, 21);
    // radiators, white, hung under the middle
    for (const x of [-20, 20]) for (let k = 0; k < 4; k++) b.box(x - 2.6, x + 2.6, -19 + k * 3, -16.2 + k * 3, -15.06, -14.94, k % 2 ? '#dfe4e6' : '#eef1f2');
    // handrails, yellow, all the way along
    for (let z = 10; z > DECK.z1 + 3; z -= 6) for (const s of [-1, 1]) {
      const [x, y] = [s * 2.35, topAt(2.35)];
      b.bar(V(x, y + 0.2, z), V(x, y + 0.2, z - 2.4), 0.05, '#ffc42e');
      for (const q of [0, -2.4]) b.bar(V(x, y - 0.05, z + q), V(x, y + 0.2, z + q), 0.04, '#ffc42e');
    }
    // the deck in the middle
    const { z0, z1, w } = DECK;
    b.box(-w, w, -0.8, 0, z0, z1, '#7d838c');
    for (let x = -w + 0.05; x < w - 1; x += 4) for (let z = z0 + 0.05; z < z1 - 1; z += 3.7) b.box(x + 0.08, x + 3.85, 0, 0.03, z + 0.08, z + 3.55, (Math.round(x + z) & 1) ? '#8d939b' : '#868c95');
    for (const s of [-1, 1]) b.box(s * w - 0.14, s * w + 0.14, 0, 0.3, z0, z1, '#5f666f');
    // the module on the far side: a white drum with nobody near it; and an arm, with an empty cradle on the end of it, lit up violet
    b.add(new THREE.CylinderGeometry(2.4, 2.4, 6, 14).rotateX(Math.PI / 2).translate(0, -2.4, LAB + 6), '#e9edf0');
    for (const z of [LAB + 3.1, LAB + 8.9]) b.add(new THREE.CylinderGeometry(2.55, 2.55, 0.4, 14).rotateX(Math.PI / 2).translate(0, -2.4, z), '#4a4f63');
    b.box(-1.5, 1.5, -0.02, 0.35, LAB + 4, LAB + 7.6, '#c9ced4').box(-0.35, 0.35, 0.3, 1.5, LAB + 5.2, LAB + 5.9, '#767d87');
    for (const s of [-1, 1]) b.box(s * 1.05 - 0.14, s * 1.05 + 0.14, 1.5, 3, LAB + 5.35, LAB + 5.75, '#59636c').box(s * 0.75 - 0.35, s * 0.75 + 0.35, 1.4, 1.62, LAB + 5.3, LAB + 5.8, '#59636c'), lit.box(s * 1.05 - 0.17, s * 1.05 + 0.17, 2.9, 3.1, LAB + 5.3, LAB + 5.8, '#c07aff').box(s * 1.2 - 0.08, s * 1.2 + 0.08, 0.35, 0.5, LAB + 4.2, LAB + 7.4, '#a838ff');
    // windows, and nobody at them
    for (const [x, z] of [[-6, -6], [5, -6], [11, -6], [-12, -6]]) for (const k of [0, 1.1]) b.add(new THREE.CircleGeometry(0.34, 8).translate(x + k, -2, z + 2.16), '#14181f');
    const weld = (list, m) => g.add(new THREE.Mesh(mergeGeometries(list.map((q) => (q.deleteAttribute('normal'), q.computeVertexNormals(), q))), m));
    weld(parts.hull, hull), weld(parts.gold, gold);
    g.add(b.mesh(this.paint), lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })));
    this.root.add(g);
    // the sun, coming up behind it: rings of it, and no more than a few
    this.dawn = new THREE.Group();
    for (const [r, o] of [[44, 0.05], [28, 0.09], [16, 0.18], [9, 0.4], [5, 1]]) this.dawn.add(new THREE.Mesh(new THREE.CircleGeometry(r, 24), new THREE.MeshBasicMaterial({ color: o === 1 ? 0xfffbe8 : 0xffb458, transparent: true, opacity: o, blending: o === 1 ? THREE.NormalBlending : THREE.AdditiveBlending, depthWrite: false, fog: false })));
    this.dawn.children.forEach((m, n) => (m.position.z = n * 0.2));
    this.rays = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, map: picture(128, 128, (c) => {
      c.translate(64, 64);
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * 6.2832;
        const wide = i % 2 ? 0.05 : 0.09;
        const g = c.createRadialGradient(0, 0, 6, 0, 0, i % 2 ? 44 : 63);
        g.addColorStop(0, '#ffd890a0'), g.addColorStop(1, '#ffb04000');
        c.fillStyle = g;
        c.beginPath(), c.moveTo(0, 0), c.lineTo(Math.cos(a - wide) * 64, Math.sin(a - wide) * 64), c.lineTo(Math.cos(a + wide) * 64, Math.sin(a + wide) * 64), c.fill();
      }
    }) }));
    this.dawn.add(this.rays);
    this.root.add(this.dawn);
  }

  // --- What they've scratched into it: a hotdog, as if it were something holy ---
  buildMarks() {
    const draw = (go = 1, n = 256) => {
      const o = hotdogMark(go, n);
      this.tip = o.tip;
      return o.map;
    };
    const metal = (map) => new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    this.hot = metal(draw());
    // wrapped round a tube
    const wrap = (r, x, z, a, long, across, off = 1.05) => {
      const wide = long / 2;
      const g = new THREE.PlaneGeometry(1, 1, 8, 8);
      const [p, u] = [g.attributes.position, g.attributes.uv];
      for (let i = 0; i < p.count; i++) {
        const t = a + ((u.getY(i) - 0.5) * wide) / r * (a < 0 ? 1 : -1);
        const o = (u.getX(i) - 0.5) * long;
        const [q, y] = [Math.sin(t) * r * off, Math.cos(t) * r * off - r];
        if (across) p.setXYZ(i, x + o, y, z + q);
        else p.setXYZ(i, x + q, y, z + o * (a < 0 ? 1 : -1));
      }
      return g;
    };
    const all = MARKS.map(([r, x, z, a, long, across]) => wrap(r, x, z, a, long, across));
    this.marks = new THREE.Mesh(mergeGeometries(all), this.hot);
    // the great one, on the deck
    this.great = new THREE.Mesh(new THREE.PlaneGeometry(17, 8.5).rotateX(-Math.PI / 2).translate(0, 0.07, DECK.mid), this.hot.clone());
    // round it: circles, and a line out from it to each of them
    const ring = picture(512, 512, (g) => {
      g.translate(256, 256);
      const ell = (k, w, c) => ((g.strokeStyle = c), (g.lineWidth = w), g.beginPath(), g.ellipse(0, 0, 250 * k, 240 * k, 0, 0, 7), g.stroke());
      for (const k of [0.99, 0.94, 0.66]) ell(k, 8, 'rgba(1,5,12,0.7)'), ell(k, 3.2, '#2f9ccc'), ell(k, 1.2, '#a8e8ff');
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * 6.2832;
        const [c, d] = i % 4 ? [0.95, 0.985] : [0.67, 0.93];
        for (const [w, col] of [[6, 'rgba(1,5,12,0.6)'], [2.2, '#2f9ccc']]) (g.strokeStyle = col), (g.lineWidth = w), g.beginPath(), g.moveTo(Math.cos(a) * 250 * c, Math.sin(a) * 240 * c), g.lineTo(Math.cos(a) * 250 * d, Math.sin(a) * 240 * d), g.stroke();
      }
    });
    this.circle = new THREE.Mesh(new THREE.PlaneGeometry(27, 25).rotateX(-Math.PI / 2).translate(0, 0.06, DECK.mid), metal(ring));
    this.station.add(this.circle);
    // and the one you see them do: a bit more of it every time they scratch
    this.steps = Array.from({ length: 13 }, (_, n) => ({ map: draw(n / 12, 256), tip: this.tip?.slice() }));
    this.fresh = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), metal(this.steps[0].map));
    this.panel = new THREE.Mesh(new THREE.PlaneGeometry(52, 21, 16, 9).translate(0, 1, 0), this.hull.clone());
    this.panel.geometry.attributes.uv.array.forEach((v, i, a) => (a[i] = v * (i % 2 ? 4.2 : 10.4)));
    // (and each one's ghost, coming away from it)
    this.haze = new THREE.MeshBasicMaterial({ map: this.hot.map, color: 0x2a86b0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
    this.ghosts = new THREE.Mesh(mergeGeometries(MARKS.map((m) => wrap(...m, 1.12))), this.haze);
    // the light on the module: you can see it from the other end
    this.beacon = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xb060ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, map: picture(64, 64, (g) => {
      const b = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      for (const [t, c] of [[0, '#ffffff'], [0.07, '#ffffff'], [0.12, '#ffffff70'], [0.25, '#ffffff2c'], [0.5, '#ffffff0c'], [0.8, '#ffffff00']]) b.addColorStop(t, c);
      g.fillStyle = b, g.fillRect(0, 0, 64, 64);
      for (const [w, a] of [[30, '30'], [20, '50'], [10, 'a0']]) (g.fillStyle = '#ffffff' + a), g.fillRect(32 - w, 31, w * 2, 2), g.fillRect(31, 32 - w * 0.6, 2, w * 1.2);
    }) }));
    this.beacon.position.set(0, 3.2, LAB + 5.5);
    this.station.add(this.beacon);
    this.risen = [0.45, 1, 1.7].map((y, n) => {
      const m = new THREE.Mesh(this.great.geometry, this.haze.clone());
      m.userData = { y, n };
      this.station.add(m);
      return m;
    });
    this.wisp = new THREE.Mesh(this.fresh.geometry, this.haze.clone());
    this.root.add(this.wisp);
    this.station.add(this.marks, this.great, this.ghosts);
    this.root.add(this.panel, this.fresh);
    // sparks: where they're at it
    this.sparks = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.09, 0.09), new THREE.MeshBasicMaterial({ color: 0x9fe6ff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide }), 180);
    this.sparks.frustumCulled = false;
    this.root.add(this.sparks);
  }
  // spots: [x, y, z] being scratched at
  spark(spots, time, size = 1) {
    const q = this.game.camera.quaternion;
    for (let i = 0; i < 180; i++) {
      const at = spots[i % spots.length];
      const life = 0.35 + 0.4 * some(i, 41);
      const n = Math.floor(time / life + some(i, 42));
      const t = (time / life + some(i, 42)) % 1;
      const on = at && Math.sin(time * 9 + (i % spots.length) * 2) > -0.3;
      _w.setScalar(on ? size * (1 - t) * (0.6 + some(i, 43)) : 0);
      const a = some(i + n * 7, 44) * 6.283;
      const v = (0.5 + 1.5 * some(i + n * 3, 45)) * t * life * 2 * size;
      if (at) _v.set(at[0] + Math.cos(a) * v, at[1] + (0.6 + Math.sin(a)) * v, at[2] + 0.5 * v * (some(i, 46) - 0.2));
      this.sparks.setMatrixAt(i, _m.compose(_v, q, _w));
    }
    this.sparks.instanceMatrix.needsUpdate = true;
  }

  // The air it's coming down through: a glow under it, and streaks past it, and bits off it
  buildFire() {
    const glow = picture(64, 64, (g) => {
      const b = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      for (const [t, c] of [[0, '#fff0c0'], [0.2, '#ffb040'], [0.45, '#c8481088'], [0.7, '#60180840'], [1, '#00000000']]) b.addColorStop(t, c);
      g.fillStyle = b, g.fillRect(0, 0, 64, 64);
    });
    const add = (o) => new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide, ...o });
    this.burning = new THREE.Group();
    this.halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), add({ map: glow }));
    // (a bowl of fire, ahead of it and under it)
    this.bow = [2.5, 2.9, 3.4].map((r, n) => {
      const g = new THREE.SphereGeometry(r, 12, 6, 0, Math.PI * 2, 0, 1.25);
      const [p, c] = [g.attributes.position, []];
      for (let i = 0; i < p.count; i++) {
        const k = Math.max(0, (p.getY(i) / r - 0.3) / 0.7);
        c.push(k * [0.9, 0.55, 0.3][n], k * k * [0.5, 0.22, 0.08][n], k ** 3 * [0.2, 0.05, 0.02][n]);
      }
      g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
      const m = new THREE.Mesh(g, add({ vertexColors: true }));
      this.burning.add(m);
      return m;
    });
    this.streaks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.03, 1), add({ color: 0xffa040 }), STREAKS);
    this.streaks.frustumCulled = false;
    this.crumbs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.17, 0.13, 0.15), new THREE.MeshBasicMaterial({ fog: false }), CRUMBS);
    this.crumbs.frustumCulled = false;
    const k = new THREE.Color();
    for (let i = 0; i < CRUMBS; i++) this.crumbs.setColorAt(i, k.set(['#ffe9c8', '#ff9a40', '#fff4e0', '#ff5a24', '#ffc070'][i % 5]));
    this.root.add(this.burning, this.halo, this.streaks, this.crumbs);
  }

  // Turn somebody's head: y round to their left, x down
  nod(f, x, y) {
    const b = f.bones.get('Head');
    if (!b) return;
    f.root.updateMatrixWorld(true);
    if (!f.was.has(b)) f.was.set(b, b.quaternion.clone()); // (as in rocketbay.js turn)
    b.parent.getWorldQuaternion(_a);
    f.root.getWorldQuaternion(_b);
    _c.copy(_b).multiply(_d.setFromEuler(_e.set(x, y, 0, 'YXZ'))).multiply(_b.invert());
    b.quaternion.premultiply(_a).premultiply(_c).premultiply(_a.invert());
  }

  // --- Each frame ---
  update(d, dt, time) {
    const on = d.st === 'space';
    this.root.visible = on;
    if (!on) {
      if (this.on) (this.on = false), this.bay.ashore(), (this.cover.visible = false), (this.T = undefined);
      return;
    }
    // (its own clock, kept near the host's: snapshots come in steps)
    this.T = this.T === undefined || Math.abs(this.T + dt - d.t) > 0.35 ? d.t : this.T + dt;
    if (!this.on) (this.on = true), this.bay.board();
    const T = this.T;
    const shot = (this.shot = shotAt(T));
    const s = (this.s = T - O[shot]);
    const cult = ['near', 'crawl', 'attack', 'lords', 'rise', 'above', 'faces', 'turn', 'dock', 'across'].includes(shot);
    this.space.visible = shot !== 'plan';
    this.ship.visible = ['come', 'low', 'near', 'dock', 'across'].includes(shot);
    this.ship.scale.setScalar(cult ? SHIP : 1);
    this.cake.visible = ['come', 'low', 'rise', 'above', 'faces'].includes(shot);
    this.station.visible = cult;
    this.devoted.root.visible = cult || shot === 'etch' || shot === 'taken';
    this.inside.visible = shot === 'plan';
    this.dawn.visible = ['near', 'crawl', 'attack', 'rise', 'dock'].includes(shot);
    for (const m of this.last) m.root.visible = shot === 'taken';
    for (const f of this.franks) f.root.visible = false;
    this.dawn.scale.setScalar(1), (this.rays.visible = false);
    this.fresh.visible = shot === 'etch', (this.panel.visible = shot === 'etch' || shot === 'taken');
    this.devoted.blaze.value = this.devoted.first.value = 1;
    this.sparks.visible = shot === 'crawl' || shot === 'etch' || shot === 'taken';
    this.burning.visible = this.halo.visible = this.streaks.visible = this.crumbs.visible = shot === 'low' || shot === 'come';
    if (['rise', 'above', 'faces'].includes(shot)) this.halo.visible = true;
    this.cake.scale.setScalar(CAKE / 0.6);
    // (what's scratched in it glows, in time with them)
    this.beat = ((T - CHANT.from) / (CHANT.beat / 2)) % 1;
    const throb = 0.55 + 0.45 * Math.exp(-3.2 * Math.max(0, this.beat)) * (chantAt(T) > 0 ? 1 : 0);
    this.hot.color.setScalar(throb * 1.15), this.great.material.color.setScalar(throb * 1.3), this.circle.material.color.setScalar(throb * 0.95);
    this.haze.color.set(0x2a86b0).multiplyScalar(throb);
    for (const m of this.risen) {
      const { y, n } = m.userData;
      const k = (time * 0.22 + n / 3) % 1;
      m.position.set(0.12 * Math.sin(time * 0.8 + n), 0.15 + k * 2.2, (-k * 0.04) * DECK.mid + 0.1 * Math.cos(time * 0.7 + n));
      m.scale.set(1 + 0.05 * k, 1, 1 + 0.04 * k);
      m.material.color.set(0x2f96c4).multiplyScalar(throb * (1 - k) * Math.min(1, k * 6) * 0.75);
    }
    this.beacon.quaternion.copy(this.game.camera.quaternion);
    this.beacon.scale.setScalar(shot === 'dock' || shot === 'across' ? (5 + 6 * Math.max(0, Math.sin(time * 3.2)) ** 3) * (shot === 'dock' ? 1.6 : mix(1.3, 0.35, soft((s - 3) / 3))) : 2.5);
    this.wisp.visible = shot === 'etch';
    if (cult) this.lords_(T, time, shot), this.hunt(s, time, shot === 'attack');
    this[shot](s, time, dt, T);
    const loud = chantAt(T);
    chant(this.game.sound, loud, loud < 0.4 ? 500 + 3500 * loud : 9000, T - CHANT.from);
    // (the fire; and after that hardly anything, a long way down: but you'd miss it. Till they stop)
    roar(this.game.sound, T > CHANT.stop ? 0 : { come: 0.04 + 0.3 * soft((s - 3) / 4), low: 0.34, plan: 0.13 }[shot] ?? 0.1, { come: 90 + 510 * soft((s - 3) / 4), low: 600, plan: 170 }[shot] ?? 95);
  }

  // --- The ones who aren't Kneelers, and who they're after ---
  buildLords() {
    const cult = (this.cult = new Cult(this.game));
    const on = (kind, size) => cult.add(kind, size, this.station);
    // at the head of the deck: the one who leads the singing, one either side of it, and the Choir in front
    this.lord = { choirmaster: on('choirmaster', 0.9), carver: on('carver', 0.94), starer: on('starer', 0.92) };
    this.choir = [0, 1, 2, 3, 4].map(() => on('chorister', 0.72));
    this.bearers = [[-7.4, -44.6], [7.4, -44.6], [-12.9, -21.2], [12.9, -21.2], [-1.5, 6.4], [1.6, 3.9]].map(([x, z], n) => Object.assign(on('bearer', 0.66), { x, z, n }));
    this.watchers = [0, 1, 2].map((n) => {
      const o = on('watcher', 1.05);
      const cone = new THREE.CylinderGeometry(0.22, 1.7, 9, 14, 5, true).rotateX(-Math.PI / 2).translate(0, 0, 4.9);
      // (gone by the end of it; and there's nothing to see from inside it)
      const [q, c] = [cone.attributes.position, []];
      for (let i = 0; i < q.count; i++) c.push(...[0.5, 0.83, 0.96].map((v) => v * Math.max(0, 1 - q.getZ(i) / 9.3) ** 1.3));
      cone.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
      const beam = new THREE.Mesh(cone, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
      o.root.add(beam);
      return Object.assign(o, { n, beam });
    });
    this.runners = Array.from({ length: 10 }, () => on('runner', 0.56));
    this.men = ['#d8482c', '#3a78c8', '#d8a01e', '#3a9a5a'].map((c) => new Spaceman(this.game, c));
    for (const m of this.men) this.station.add(m.root);
    // (his line, and it's come away)
    this.line = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(24 * 3), 3)), new THREE.LineBasicMaterial({ color: 0xffa03a, fog: false }));
    this.line.frustumCulled = false;
    this.station.add(this.line);
    // the one who's right in front of you
    this.last = ['#d8482c', '#3a78c8', '#d8a01e'].map((c) => new Spaceman(this.game, c));
    // what's scratched on each of them; and what it turns them into: level 1's Franks, with it still on them
    const chest = (w) => new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), this.fresh.material.clone());
    for (const m of this.last) m.mark = chest(0.66), m.mark.position.set(0, 0.33, 0.296), m.body.add(m.mark), this.root.add(m.root), m.root.add((m.gore = new Gore(this.game, this.last.indexOf(m))).root);
    const frank = castModel('frank');
    this.franks = Array.from({ length: frank ? 4 : 0 }, () => {
      const f = this.game.crewFigure(frank);
      f.bones = new Map(), (f.was = new Map());
      f.root.traverse((o) => ((o.userData.shared = true), o.isBone && f.bones.set(o.name.replace(/\W/g, ''), o)));
      f.mark = chest(0.56);
      f.mark.material.map = this.steps[12].map;
      f.mark.position.set(0, 0.74, 0.3);
      f.root.add(f.mark);
      f.root.updateMatrixWorld(true);
      f.bones.get('Spine')?.attach(f.mark);
      this.root.add(f.root);
      return f;
    });
  }
  lords_(T, time, shot) {
    const { choirmaster: M, carver: K, starer: Z } = this.lord;
    this.cult.time.value = time;
    const beat = Math.sin(((T - CHANT.from) / CHANT.beat) * Math.PI * 2);
    const loud = chantAt(T) > 0 ? 1 : 0;
    const put = (o, x, y, z, yaw, tip = 0, roll = 0) => (o.root.position.set(x, y, z), o.root.rotation.set(tip, yaw, roll, 'YXZ'));
    put(M, 0, 0, -43.9, 0.05 * Math.sin(time * 0.6), 0.03 * beat * loud), (M.sway.value = 0.55 * beat * loud);
    put(K, -4.5, 0, -43.2, 0.32 + 0.06 * Math.sin(time * 0.5), 0.02 * beat, 0.03 * Math.sin(time * 0.9)), (K.sway.value = -0.22 * beat * loud);
    // (the Starer: always at you)
    const eye = _u.copy(this.game.camera.position).sub(HOME);
    put(Z, 4.5, 0.03 * Math.sin(time), -43.2, Math.max(-1.2, Math.min(1.2, Math.atan2(eye.x - 4.5, eye.z + 43.2))), 0, 0.03 * Math.sin(time * 0.7));
    // (one after another, and round again: who's singing)
    const turn = Math.floor(((T - CHANT.from) / CHANT.beat) * 4) % 5;
    this.choir.forEach((o, n) => {
      const sings = loud && n === (turn + 5) % 5;
      put(o, (n - 2) * 1.12, sings ? 0.07 : 0, -40.9 + 0.22 * Math.abs(n - 2), -(n - 2) * 0.08, sings ? -0.16 : 0.1);
      for (const e of o.eyes) e.material.color.set(sings ? 0xffffff : 0x1c5a78), e.scale.setScalar(e.userData.size * (sings ? 1.25 : 0.5));
    });
    this.bearers.forEach((o) => put(o, o.x, o.z > -20 ? topAt(o.x) : 0, o.z, (o.z > -20 ? 0 : Math.atan2(-o.x, DECK.mid - o.z)) + 0.2 * Math.sin(time * 0.4 + o.n * 2), 0, 0.02 * Math.sin(time + o.n)));
    this.watchers.forEach((o) => {
      const a = time * (0.16 + 0.03 * o.n) + o.n * 2.3;
      const [cx, cy, cz, rx, rz] = [[0, 4.6, 2, 7.5, 7], [-3, 7.6, -31, 14, 9], [4, 4.8, -55, 8, 7]][o.n];
      put(o, cx + Math.cos(a) * rx, cy + 0.5 * Math.sin(time * 0.9 + o.n), cz + Math.sin(a) * rz, 0);
      _v.set(cx + Math.cos(a + 0.9) * rx * 0.35 + 1.5 * Math.sin(time * 0.7 + o.n), 0, cz + Math.sin(a + 0.9) * rz * 0.6);
      o.root.lookAt(_w.copy(_v).add(HOME));
      o.root.rotateZ(time * 0.3);
      o.beam.visible = o.root.position.distanceTo(eye) > 15 || shot === 'attack'; // (not across the front of everything)
      o.root.visible = shot !== 'above' && !(shot === 'across' && this.s > 9);
    });
  }
  // Out on the hull, by the port: four of them, and what's after them
  // One of the ones they've turned. bent: how far over; up: his head
  frank(f, dt, x, y, z, yaw, size, bent = 0, head = 0) {
    for (const [b, q] of f.was) b.quaternion.copy(q);
    f.was.clear();
    f.root.visible = true;
    f.root.position.set(x, y, z), f.root.rotation.set(0, yaw, 0), f.root.scale.setScalar(size);
    f.update(dt);
    f.root.updateMatrixWorld(true);
    if (bent) this.bay.turn(f, 'Spine', bent, 0);
    if (head) this.nod(f, head, 0);
    f.mark.material.color.setScalar(0.75 + 0.35 * Math.sin(this.game.time * 5.2 + x));
  }
  // Four of them stood on the hull by the port, where there used to be astronauts
  waiting(s, time, dt) {
    [[-0.95, 11.6, 0.35], [0.7, 10.4, -0.2], [-0.25, 8.9, 0.1], [1.15, 12.3, 0.5]].forEach(([x, z, yaw], n) => this.franks[n] && this.frank(this.franks[n], dt, x, topAt(x), z, yaw + 0.15 * Math.sin(time * 0.6 + n * 2), SMALL * 1.1, 0.12, 0.1 * Math.sin(time * 0.9 + n)));
  }
  hunt(s, time, on) {
    const [A, B, C, D] = this.men;
    for (const m of this.men) m.root.visible = on;
    this.runners.forEach((o) => (o.root.visible = on));
    this.line.visible = on;
    if (!on) return;
    for (const m of this.men) m.root.scale.setScalar(SMALL * 1.06);
    const put = (o, x, z, yaw, y = 0, tip = 0, roll = 0) => (o.root.position.set(x, topAt(x) + y, z), o.root.rotation.set(tip, yaw, roll, 'YXZ'));
    const run = (o, x, z, yaw = 0, y = 0, tip = 0) => put(o, x, z, yaw, y + 0.05 * Math.abs(Math.sin(time * 17 + z * 5)), tip + 0.1 * Math.sin(time * 17 + z * 5));
    const R = this.runners;
    // the first: he's nearly here. And then they're on him, and he's gone, back the way he came
    const hit = 2.5;
    const down = soft((s - hit) / 0.35);
    const away = Math.max(0, s - hit - 0.85);
    const az = 5.4 + 1.75 * Math.min(s, hit) + 0.5 * down - 2.4 * away ** 1.7;
    if (s < hit) A.run(time * 13), put(A, 0.15, az, 0.12 * Math.sin(time * 6), 0.03 * Math.abs(Math.sin(time * 13)));
    else {
      A.pose([[2.7 + 0.2 * Math.sin(time * 15), 0.25, 0.15 + 0.3 * Math.max(0, Math.sin(time * 9))], [2.5 + 0.3 * Math.sin(time * 13), 0.3, 0.3]], [[0.2 * Math.sin(time * 14), 0.1, 0.5 + 0.4 * Math.sin(time * 12)], [-0.2 * Math.sin(time * 11), 0.1, 0.5 + 0.4 * Math.sin(time * 15)]], [-0.75, 0.2 * Math.sin(time * 8)]);
      put(A, 0.15, az - 0.45 * down, 0.1 * Math.sin(time * 9), 0.02, 1.48 * down);
    }
    [[-0.3, 1.5, 0.12], [0.55, 2.0, -0.1], [0.1, 2.7, 0], [-0.75, 3.1, 0.1]].forEach(([x, back, yaw], n) => {
      const o = R[n];
      const jump = clamp((s - hit + 0.35 - n * 0.16) / 0.45);
      o.gait.value = s < hit - 0.35 ? 1 : 0.5;
      const z = s < hit - 0.35 + n * 0.16 ? az - back * (1.6 - 0.24 * s) : mix(az - back * 0.95, az - 0.55 - 0.32 * n, soft(jump));
      run(o, mix(x * 1.3, x * 0.75, jump), z, yaw + (n % 2 ? -1 : 1) * 0.35 * jump, 0.75 * Math.sin(jump * Math.PI) + (n < 2 ? 0.24 * jump : 0), -0.4 * Math.sin(jump * Math.PI * 2));
    });
    // the second's down already
    B.flail(time), put(B, -1.35, 6.1 - 0.12 * s, 2.4, 0.08, -1.45, 0.1);
    [[-1.75, 6.6, 2.2], [-1.0, 5.7, -1.2], [-1.8, 5.6, 0.9]].forEach(([x, z, yaw], n) => (R[4 + n].gait.value = 0.35, run(R[4 + n], x + 0.05 * Math.sin(time * 9 + n), z - 0.12 * s, yaw, 0.05 + 0.06 * Math.max(0, Math.sin(time * 7 + n * 2)), 0.25 * Math.sin(time * 7 + n * 2))));
    // the third's come off altogether
    C.flail(time * 0.7, 0.8);
    C.root.position.set(1.75 + 0.16 * s, 1.0 + 0.24 * s, 5.6 + 0.1 * s), C.root.rotation.set(0.6 + s * 0.8, 0.5 + s * 0.35, 0.9 + s * 0.5);
    const p = this.line.geometry.attributes.position;
    for (let i = 0; i < 24; i++) {
      const k = i / 23;
      const wave = 0.22 * Math.sin(k * 11 - time * 5) * k;
      p.setXYZ(i, C.root.position.x - k * (1.1 + 0.3 * s) + wave, C.root.position.y + 0.45 - k * (0.9 + 0.3 * s) + 0.5 * wave, C.root.position.z - 0.9 * k + wave);
    }
    p.needsUpdate = true;
    // (and there's one looking at him)
    const w = this.watchers[0];
    w.root.position.set(5.5 - 0.12 * s, 3.5, 3.2), w.root.lookAt(_w.copy(C.root.position).add(HOME)), w.root.rotateZ(time * 0.5);
    // and the fourth: the knife's for him
    const lift = soft((s - 0.8) / 2);
    D.pose([[2.8, 0.3, 0.6], [2.8, 0.3, 0.6]], [[0.9, 0.1, 1.7], [0.9, 0.1, 1.7]], [0.35, 0]);
    put(D, 1.05, 3.2, -1.2, -0.2, 0.15);
    const [, , , , , K] = this.bearers;
    put(K, 0.35, 2.7, 0.75, 0, -0.18 * lift, 0.35 * lift);
    [[-2.2, 1.2], [1.9, 1.6], [-0.6, 0.2]].forEach(([x, z0], n) => (R[7 + n].gait.value = 1, run(R[7 + n], x, z0 + 0.9 * s, 0.1 * (n - 1))));
  }

  // How far down on its face one of them is, just going through the motions: down on “hot”, up again by the end of “dog”
  pray(o, T) {
    const t = ((((T - CHANT.from) / CHANT.beat) % 2) + 2) % 2;
    const late = 0.12 * o.id;
    return soft((t - late) / 0.3) * (1 - soft((t - 1.05 - late) / 0.5));
  }
  // bow(o), reach(o), and to: where it's looking (a Vector3), with how far round its head'll go
  move(T, to, bow, reach, far = 1.3) {
    for (const o of this.flock) {
      o.bow = bow(o), (o.reach = reach(o));
      _v.copy(to).sub(_w.set(o.x, o.y + (1.6 - o.bow) * SMALL, o.z));
      const off = Math.atan2(_v.x, _v.z) - o.yaw;
      const turn = Math.max(-far, Math.min(far, Math.atan2(Math.sin(off), Math.cos(off))));
      const up = Math.max(-0.4, Math.min(1.2, Math.atan2(_v.y, Math.hypot(_v.x, _v.z))));
      o.look.setFromEuler(_e.set(mix(-up * 0.85, 1.25, soft(o.bow * 1.2)), o.yaw + turn * (1 - o.bow), 0.05 * Math.sin(T * 1.3 + o.id * 30), 'YXZ'));
    }
    this.devoted.draw(this.flock, T, _u.copy(this.game.camera.position).sub(HOME));
  }

  // Quiet, and there's a spark, a long way ahead
  come(s, time) {
    this.low(s - (O.low - O.come), time, 0, 0, true);
  }
  // It's skimming the top of the air, and it's starting to burn
  low(s, time, dt, T, before = false) {
    const shake = 0.05;
    this.cake.position.set(shake * Math.sin(time * 41), shake * Math.sin(time * 53), 0);
    this.cake.rotation.set(0.28 + 0.05 * Math.sin(time * 2.1), 0.5 + s * 0.16, -0.2 + 0.04 * Math.sin(time * 1.7));
    this.burning.position.copy(this.cake.position);
    this.burning.quaternion.setFromUnitVectors(_y, _v.set(0.72, -0.68, 0.1).normalize());
    this.bow.forEach((m, n) => m.scale.set(1 + 0.05 * Math.sin(time * (31 + n * 7)), 1 + 0.09 * Math.sin(time * (23 + n * 11)), 1 + 0.05 * Math.sin(time * (29 + n * 5))));
    this.halo.position.copy(this.cake.position).add(_v.set(0.9, -1, -1.2));
    this.halo.scale.setScalar(13 + 0.8 * Math.sin(time * 19));
    this.halo.quaternion.copy(this.game.camera.quaternion);
    this.halo.material.color.setScalar(0.7 + 0.12 * Math.sin(time * 27));
    // (streaks, back past it)
    _q.setFromUnitVectors(_z, _v.set(-0.72, 0.5, -0.1).normalize());
    for (let i = 0; i < STREAKS; i++) {
      const t = (time * (1.3 + some(i, 51)) + some(i, 52)) % 1;
      const r = 1.2 + 3.4 * some(i, 53) ** 2;
      const a = some(i, 54) * 6.283;
      _w.set(4 - 17 * t, -2.8 + 11.5 * t, -1.6 * t).add(_v.set(Math.cos(a) * r * 0.5, Math.cos(a) * r * 0.7, Math.sin(a) * r));
      this.streaks.setMatrixAt(i, _m.compose(_w, _q, _v.set(1, 1, (0.7 + 2.6 * some(i, 55)) * Math.min(1, t * 6) * (1 - t))));
    }
    this.streaks.instanceMatrix.needsUpdate = true;
    // (and bits of it are coming off)
    for (let i = 0; i < CRUMBS; i++) {
      const t0 = 1.3 + 4.6 * some(i, 71);
      const t = s - t0;
      const a = some(i, 72) * 6.283;
      if (t < 0) this.crumbs.setMatrixAt(i, _m.makeScale(0, 0, 0));
      else {
        _u.set(Math.cos(a) * (0.7 + some(i, 73)) - t * t * 5 - t, some(i, 74) * 2.6 - 1.2 + t * t * 3.6, Math.sin(a) * (0.7 + some(i, 73)) - t * t * 0.7);
        this.crumbs.setMatrixAt(i, _m.compose(_u, _q.setFromEuler(_e.set(t * 9 + i, t * 7, i)), _w.setScalar((0.5 + some(i, 75)) * (1 + 0.6 * some(i, 76)))));
      }
    }
    this.crumbs.instanceMatrix.needsUpdate = true;
    // (and there you are, coming after it, once you've seen what's what)
    const far = before ? s * 2.6 : 0;
    const come = before ? 0 : soft((s - 1.5) / 5);
    this.ship.position.set(mix(-150, -52, come) + far * 0.77, mix(52, 14, come) - far * 0.25, mix(-108, -66, come) + far * 0.55);
    this.ship.quaternion.setFromUnitVectors(_y, _v.set(0.8, -0.28, 0.55).normalize());
    // (it's a spark, from back there)
    if (before) this.halo.scale.multiplyScalar(1 + 1.6 * soft((-s - 1.4) / 3)), this.halo.material.color.multiplyScalar(1 + 0.8 * soft((-s - 1.4) / 3));
    this.earth(before ? 26 : 64, 0.1, 0, 1, [0, 0, 0]);
  }

  // All of you, round the magnet
  plan(s, time, dt) {
    this.bay.update(time, dt, { shut: true, float: 0.6 });
    const { held, crew } = this.bay;
    if (held) held.position.set(0.015 * Math.sin(time * 0.6), 1.5 + 0.02 * Math.sin(time * 0.9), -0.25), held.rotation.set(0.05 * Math.sin(time * 0.5), 0.75 * (1 - soft(s / 4.6)) + 0.09 * Math.sin(time * 0.7), 0.12 * Math.sin(time * 0.3));
    // Jamal's at the back, in the middle; everybody else either side of him, and round; and the rest of you over their heads
    const him = crew.find((f) => f.a === castModel('groom')) ?? crew[0];
    crew.filter((f) => f !== him).forEach((f, i) => {
      const row = i < 8 ? 0 : 1;
      const e = i % 2 ? 1 : -1;
      const t = e * (0.72 + 0.44 * ((i % 8) >> 1));
      const r = 1.72 + row * 0.35;
      f.root.position.set(Math.sin(t) * r * 1.08, 0.05 + row * 0.85 + 0.08 * some(i, 31) + 0.04 * Math.sin(time * 0.8 + i * 2), -0.25 - Math.cos(t) * r);
      f.root.rotation.set(0.05 * Math.sin(time * 0.45 + i), -t, 0.06 * Math.sin(time * 0.37 + i));
    });
    if (him) him.root.position.set(0, 0.02 + 0.02 * Math.sin(time * 0.8), -2.02), him.root.rotation.set(0, 0, 0.02 * Math.sin(time * 0.5));
    for (const f of crew) {
      f.root.updateMatrixWorld(true);
      for (const e of ['L', 'R']) this.bay.turn(f, 'UpperArm' + e, 0.1, e === 'L' ? -0.45 : 0.45);
      const look = (x, z) => {
        const y = Math.atan2(x - f.root.position.x, z - f.root.position.z) - f.root.rotation.y;
        return Math.max(-1.1, Math.min(1.1, Math.atan2(Math.sin(y), Math.cos(y))));
      };
      // (at the magnet; at Jamal, while he's talking; and he's looking at the magnet)
      const his = him && f !== him ? soft((s - 1) / 0.4) : 0;
      if (f === him) this.nod(f, mix(0.2, 0.02, soft((s - 3.6) / 0.6)), 0.05 * Math.sin(time * 0.6)); // (at the magnet; and then at you)
      else this.nod(f, mix(0.2, 0.02, his), mix(look(0, 0), him ? look(him.root.position.x, him.root.position.z) : 0, his));
    }
  }

  // Up behind the rocket, and there it is, dark
  near(s, time, dt, T) {
    const k = s / (O.crawl - O.near);
    // (from over on the other side of you, so it goes by behind)
    this.ship.position.set(37, mix(-4.5, -6, k), mix(90, 10, k));
    this.ship.quaternion.setFromUnitVectors(_y, _v.set(0, 0.02, -1).normalize());
    this.ship.rotateY(1.2 + 0.06 * s);
    this.dawn.position.set(-205, 24, -80), this.dawn.rotation.set(0, 1.2, 0);
    this.move(T, _u.set(0, 60, -200).clone(), (o) => this.pray(o, T), () => 0.3);
    this.earth(58, 0.16, Math.PI / 2, 0.62, [30, 0, 20]);
  }

  // Along the outside of it. They're all over it
  crawl(s, time, dt, T) {
    this.dawn.position.set(-80, 26, -222), this.dawn.rotation.set(0, 0, 0);
    this.move(T, _u.set(20, 50, -160).clone(), (o) => (o.k % 4 ? this.pray(o, T) : 0.55 + 0.12 * Math.sin(time * 9 + o.id * 40)), (o) => (o.k % 4 ? 0.3 : 0.5 * Math.sin(time * 9 + o.id * 40)));
    // (every fourth one of them's scratching at it)
    this.spark(this.flock.filter((o) => o.k % 4 === 0 && o.z > -22).map((o) => [o.x + Math.sin(o.yaw) * 0.8, o.y + 0.1, o.z + Math.cos(o.yaw) * 0.8]), time, 0.6);
    this.earth(48, 0.12, 0, 0.6);
  }

  attack(s, time, dt, T) {
    this.dawn.position.set(-60, 30, -226), this.dawn.rotation.set(0, 0, 0);
    this.move(T, _u.set(0, 50, -160).clone(), (o) => this.pray(o, T), () => 0.3);
    this.earth(48, 0.12, 0, 0.6);
  }
  // The last of them, up against the hull, and there's nowhere left to go
  taken(s, time, dt, T) {
    this.panel.position.set(0, 1.9, -0.8);
    const eye = this.game.camera.position;
    const spots = [];
    this.grab ??= Array.from({ length: 7 }, (_, k) => ({ id: some(k, 91), look: new THREE.Quaternion(), tilt: 0 }));
    const put = (k, o) => {
      Object.assign(this.grab[k], { bow: 0, size: 1.02 }, o);
      this.grab[k].look.setFromEuler(_e.set(o.nod ?? 0.1, o.yaw + (o.turn ?? 0), 0.15 * Math.sin(time * 4 + k * 2), 'YXZ'));
    };
    this.last.forEach((m, n) => {
      const x = [0, -1.85, 1.85][n];
      // (the one in the middle first, and then either side of him)
      const t = s - [0, 0.45, 0.8][n];
      const got = soft((s - 0.95) / 0.3);
      const done = clamp((t - 1.5) / 1.8); // how much of it's on him
      const swell = soft((t - 3.35) / 0.85);
      const boom = t - TURNS;
      const rip = t - SPLITS;
      const shiver = 0.012 * got + 0.03 * swell;
      const w = (f, p) => Math.sin(time * f + p + n * 2);
      m.root.position.set(x + shiver * w(41, 0), 0.12, 1.1 + shiver * w(37, 1)), m.root.rotation.set(-0.12 * swell, 0.05 * w(2, 0), 0);
      // (one after another they go the wrong way: this elbow, that knee, the other elbow, and his neck)
      const snap = (a) => soft((t - a) / 0.07);
      const [e1, k1, e2, neck, k2] = [snap(3.55), snap(4.0), snap(4.35), snap(5.1), snap(5.5)];
      const kick = 0.35 * got * (1 - 0.4 * swell);
      m.pose([[mix(0.5, 0.15, got) + 0.12 * got * w(13, 0), mix(0.4, 1.35, got) + 0.25 * e1, mix(mix(0.9, 0.25, got) + 0.15 * got * w(11, 1), -2.0 + 0.2 * w(19, 0), e1)], [mix(0.6, 0.15, got) + 0.12 * got * w(12, 2), mix(0.4, 1.35, got) + 0.25 * e2, mix(mix(1, 0.25, got) + 0.15 * got * w(14, 3), -2.2 + 0.2 * w(21, 0), e2)]],
        [[0.1 + kick * Math.max(0, w(11, 0)), 0.1 + 0.35 * k1, mix(0.2 + kick * Math.max(0, w(11, 0)), -1.5, k1)], [0.1 + kick * Math.max(0, w(11, 3)), 0.1 + 0.3 * k2, mix(0.2 + kick * Math.max(0, w(11, 3)), -1.7, k2)]],
        [mix(mix(0.05, 0.42, soft((t - 1.4) / 0.4)), -0.6, swell) + 0.12 * swell * w(29, 0), (s < 0.95 ? 0.75 * Math.sin(s * 5.2 + n) : 0.16 * w(16, 0) * (1 + 2 * swell)) + 2.5 * neck]);
      // (it fills up, in there)
      const full = soft((rip + 0.75) / 0.5);
      m.visor.material.color.set(0xffb52e).lerp(_red, full), m.visor.material.emissive.set(0x6a3c06).lerp(_dark, full);
      m.burst(boom, swell * (rip < 0 ? 1 : 0.5));
      m.torso.visible = rip < 0;
      m.gore.update(rip, TURNS - SPLITS, time);
      const step = Math.floor(done * 12 + 0.001);
      const o = this.steps[step];
      m.mark.visible = done > 0 && rip < 0;
      m.mark.position.z = 0.305 + 0.125 * swell, m.mark.scale.setScalar(1 + 0.25 * swell); // (it stays on the outside of him)
      if (m.mark.material.map !== o.map) m.mark.material.map = o.map;
      m.mark.material.color.setScalar(1.15 + 1.5 * swell);
      const [tx, ty] = o.tip ? [(o.tip[0] / 256 - 0.5) * 0.66, 1.37 - (o.tip[1] / 128 - 0.5) * 0.33] : [0, 1.37];
      if (done > 0 && done < 1) spots.push([x + tx, ty, 1.42]);
      // the one who does it, from in front of him; and who's holding him
      const come = soft((t - 0.95) / 0.45);
      const back = soft((t - 3.3) / 0.4); // (it's done: and down on their faces to him)
      const low = soft((boom - 0.05) / 0.4);
      put(n, { x: x + tx - 0.44 - 0.3 * back, y: -1.1 - 1.4 * (1 - come) - 0.25 * back, z: 1.94 + 0.25 * back, yaw: Math.PI, reach: mix(1 + (ty - 1.37) / 0.42 + 0.05 * w(33, 0), 0, back), nod: -0.4, bow: 0.9 * low });
      if (n) put(4 + n, { x: x + (n === 1 ? -1.02 : 1.02), y: 0.02 - 2.1 * (1 - got) - 0.5 * low, z: 0.92, yaw: n === 1 ? 0.9 : -0.9, reach: mix(0.55, 0.1, got) - 0.4 * low, nod: 0.15, bow: 0.95 * low });
      // and there's no astronaut
      const f = this.franks[n];
      if (!f || rip < 0.45) return;
      const color = (k) => f.root.traverse((o) => o.isSkinnedMesh && [o.material].flat().forEach((q) => q.color.setRGB(1, k, k)));
      if (boom < 0) {
        // (in there, and pushing: a bit more of it every time)
        const k = [0.5, 0.95, 1.35, 1.7].reduce((a, q) => a + 0.25 * soft((rip - q) / 0.14), 0);
        const size = mix(0.3, 0.86, k) * (1 + 0.03 * w(31, 0));
        color(0.35);
        this.frank(f, dt, x + 0.03 * w(27, 1), 0.12 + (1 - size) * 1.05, 1.02 + 0.16 * k, 0.12 * w(9, 0), size, 0.25 * w(7, 0), -0.35 * k + 0.2 * w(17, 0));
        f.root.scale.x *= 0.72 + 0.28 * k;
        f.mark.visible = false;
        f.struck = false;
        return;
      }
      // and there's no astronaut
      f.mark.visible = true;
      color(mix(0.35, 0.62, soft(boom / 2)));
      const wake = soft((boom - 0.65 - 0.12 * n) / 0.35);
      if (n === 0 && boom > 1.25 && !f.moving && !f.struck) (f.struck = true), f.play('Claw', 0.9);
      this.frank(f, dt, x, 0.12, 1.02 + (n ? 0.2 : 1.5) * soft((boom - 1.15) / 0.8), 0, 1 + 0.22 * Math.exp(-boom * 7), mix(0.75, 0.05, wake), mix(0.7, -0.05, wake));
    });
    // (either side of the one in the middle)
    const held = soft((s - 0.75) / 0.4);
    const off = soft((s - TURNS - 0.1) / 0.5);
    put(3, { x: -0.98 - 0.1 * off, y: 0.05 - 2.2 * (1 - held) - 0.75 * off, z: 0.88 + 0.2 * off, yaw: 0.85, reach: mix(0.6, 0.12, held) - 0.4 * off, nod: 0.12, bow: 0.95 * off });
    put(4, { x: 0.98 + 0.1 * off, y: 0.02 - 2.2 * (1 - soft((s - 0.9) / 0.4)) - 0.75 * off, z: 0.88 + 0.2 * off, yaw: -0.85, reach: mix(0.6, 0.08, held) - 0.4 * off, nod: 0.12, bow: 0.95 * off });
    this.spark(spots, time, 0.55);
    this.devoted.draw(this.grab, T, this.lent ? this.lent.worldToLocal(_u.copy(eye)) : _u.copy(eye).sub(HOME));
    this.earth(60, 0, 0, 0.6);
  }

  // One of them, at it: a stroke at a time
  etch(s, time, dt, T) {
    const n = Math.max(0, Math.min(12, Math.floor(1 + s * 3.7)));
    const o = this.steps[n];
    if (this.fresh.material.map !== o.map) this.fresh.material.map = o.map;
    this.fresh.position.set(0, 1.9, 0.03);
    if (this.wisp.material.map !== o.map) this.wisp.material.map = o.map;
    const out = (time * 0.6) % 1;
    this.wisp.position.set(0.03 * Math.sin(time * 3), 1.9 + 0.1 * out, 0.06 + 0.5 * out), this.wisp.scale.setScalar(1 + 0.05 * out);
    this.wisp.material.color.set(0x3aa4d2).multiplyScalar((1 - out) * 0.8);
    this.panel.position.set(0, 1.9, 0);
    this.fresh.material.color.setScalar(n === 12 ? 1 + 0.9 * Math.exp(-(s - 3) * 2.5) : 0.95);
    // (where the last of it got to)
    const [x, y] = o.tip ? [(o.tip[0] / 256 - 0.5) * 4.4, 1.9 - (o.tip[1] / 128 - 0.5) * 2.2] : [0, 1.9];
    this.spark(n < 12 ? [[x, y, 0.1]] : [], time, 0.9);
    const done = soft((s - 3.05) / 0.5);
    this.claw = this.claw === undefined || s < 0.1 ? [x, y] : [mix(this.claw[0], x, Math.min(1, dt * 14)), mix(this.claw[1], y, Math.min(1, dt * 14))];
    const [hx, hy] = this.claw;
    const up = Math.max(-1.6, Math.min(1.7, (hy - 2.08) / 0.46)); // (how far it's got to reach)
    const base = [[hx * 0.86 - 0.42, 0.05, 0.72, Math.PI], [2.35, 0, 1.75, Math.PI + 0.45], [-2.7, 0, 1.6, Math.PI - 0.5], [1.5, -0.1, 2.5, Math.PI + 0.2]];
    this.few ??= base.map((_, k) => ({ id: some(k, 61), look: new THREE.Quaternion() }));
    this.few.forEach((f, k) => {
      const [bx, by, bz, yaw] = base[k];
      // (then down they go, all of them, in front of it)
      Object.assign(f, { x: bx, y: by, z: bz + done * 0.8, yaw, tilt: 0, bow: k ? mix(this.pray(f, T) * 0.5, 1, done) : done, reach: k ? 0.3 : mix(up + 0.1 * Math.sin(time * 31), 0.2, done) });
      f.look.setFromEuler(_e.set(mix(-0.25, 1.2, soft(f.bow)), yaw + (k ? 0 : -x * 0.12), 0.08 * Math.sin(time * 3 + k), 'YXZ'));
    });
    this.devoted.draw(this.few, T);
    this.earth(60, 0, 0, 0.6);
  }

  // Where the cake is, in each of the shots of it: coming, z from here to there, over them; k: how far through the shot
  over(k, z0, z1, y0, y1) {
    this.cake.position.set(mix(2.4, -0.6, k), mix(y0, y1, k), mix(z0, z1, k));
    this.cake.rotation.set(0.2, 0.6 + this.T * 0.4, 0.12 * Math.sin(this.T * 0.9));
    this.halo.position.copy(this.cake.position);
    this.halo.quaternion.copy(this.game.camera.quaternion);
    this.halo.scale.setScalar(10), this.halo.material.color.setScalar(0.34);
  }
  worship(T, up = 0) {
    const C = this.cake.position;
    this.move(T, C, (o) => {
      // (flat on their faces as it goes over them, and a wave of it from one end to the other; and up, reaching after it)
      const near = 1 - soft((Math.abs(C.z - o.z + 6) - 12) / 16);
      return Math.max(this.pray(o, T) * (1 - up), near * (1 - up)) * (up ? 1 - up : 1);
    }, (o) => mix(0.5 + 0.4 * clamp(1 - Math.abs(C.z - o.z) / 70), 0.85 + 0.15 * Math.sin(T * 5.236 + o.id * 2), up), up ? 3.14 : 1.3);
  }
  // The ones who lead them, from down among the Choir
  lords(s, time, dt, T) {
    this.move(T, _u.set(0, 60, -200).clone(), (o) => this.pray(o, T), () => 0.4);
    this.earth(46, 0.4, 0, 0.6, [0, 0, DECK.mid]);
  }
  rise(s, time, dt, T) {
    const k = s / (O.above - O.rise);
    this.over(k ** 1.15, -92, -40, mix(-7, 9.5, soft(k * 1.5)), mix(9, 8.6, k));
    // (further off than it looks: so it's bigger than it is)
    this.cake.scale.setScalar((CAKE / 0.6) * mix(2.9, 1.7, k));
    this.halo.scale.setScalar(26), this.halo.material.color.setScalar(0.3);
    // and there's the sun, right behind it
    _u.copy(this.game.camera.position).sub(HOME);
    this.dawn.position.copy(this.cake.position).sub(_u).normalize().multiplyScalar(235).add(_u);
    this.dawn.lookAt(_w.copy(this.game.camera.position));
    this.dawn.scale.setScalar(mix(1.5, 2.3, soft(k)));
    this.rays.visible = true, (this.rays.rotation.z = time * 0.05);
    this.worship(T);
    this.earth(46, 0.43, 0, 0.7, [0, 0, DECK.mid]);
  }
  above(s, time, dt, T) {
    this.over(s / (O.faces - O.above), -51, -17, 8.6, 8.6);
    this.cake.scale.setScalar((CAKE / 0.6) * 1.35), this.halo.scale.setScalar(13), this.halo.material.color.setScalar(0.2);
    this.worship(T);
    this.earth(100, 0, 0, 0.6, [0, 0, DECK.mid]); // (high enough to see all of New Zealand past the edge of it)
  }
  faces(s, time, dt, T) {
    this.over(s / (O.turn - O.faces), -36, 34, 9, 12);
    this.worship(T, soft((s - 0.3) / 1));
    this.earth(46, 0.43, 0, 0.7, [0, 0, DECK.mid]);
  }

  // It's gone, and they've all gone back to it. All but one
  turn(s, time, dt, T) {
    // (in jerks, as if there's a bone in it)
    const steps = [0, 0.5, 0.95, 1.35, 1.7, 2].map((t) => soft((s - 1.3 - t) / 0.16));
    const round = steps.reduce((a, b) => a + b, 0) / steps.length;
    this.move(T, _u.set(0, 50, -200).clone(), (o) => this.pray(o, T), () => 0.4);
    const o = (this.one ??= { id: 0.61, look: new THREE.Quaternion(), tilt: 0, size: SMALL });
    Object.assign(o, { x: ONE[0], y: 0, z: ONE[1], yaw: Math.PI, bow: 0, reach: 0.25 });
    o.look.setFromEuler(_e.set(-0.25 * (1 - round) + 0.08 * round, Math.PI + round * Math.PI, 0.22 * Math.sin(round * Math.PI), 'YXZ'));
    this.devoted.draw([o, ...this.flock.filter((q) => Math.hypot(q.x - ONE[0], q.z - ONE[1] - 0.6) > 0.95)], T, _u.set(ONE[0], 1, ONE[1] + 0.5));
    this.devoted.first.value = 1 + 0.5 * soft((s - 3.7) / 0.25) + 0.08 * Math.sin(time * 31) * clamp(s - 4); // (and it just looks)
    this.earth(46, 0.4, 0, 0.7, [0, 0, DECK.mid]);
  }

  // Alongside, stood up, with its side to the port. off: m still to go
  berth(off) {
    this.ship.position.set(0, -SPINE - HATCH * SHIP, PORT + 1.5 + 5 * SHIP + off);
    this.ship.rotation.set(0, Math.PI / 2, 0);
  }
  dock(s, time, dt, T) {
    const k = soft(s / 3);
    this.berth(mix(5.6, 0, k));
    this.dawn.position.set(-120, 20, -190), this.dawn.rotation.set(0, 0.5, 0);
    this.move(T, _u.set(0, 80, -60).clone(), (o) => this.pray(o, T), () => 0.4);
    this.waiting(s, time, dt);
    this.earth(46, 0.12, 0.5, 0.62);
  }

  // Over every one of them; and then they know you're there
  across(s, time, dt, T) {
    this.berth(0);
    const hush = T - CHANT.stop;
    this.waiting(s, time, dt);
    this.devoted.blaze.value = 1 + 1.7 * soft((hush - 1) / 1.6);
    const you = _u.copy(this.game.camera.position).sub(HOME).clone();
    // (it stops dead, wherever they'd got to. Up they come, one after another; and every one of them's looking at you)
    const seen = (o) => soft((hush - 0.7 - 0.5 * o.id - clamp((o.z + 66) / 90) * 0.5) / 0.35);
    if (hush < 0) this.move(T, _u.set(0, 80, -60).clone(), (o) => this.pray(o, T), () => 0.4);
    else this.move(T, you, (o) => this.pray(o, CHANT.stop) * (1 - seen(o)) + 0.0, (o) => 0.4 * (1 - seen(o)) - 0.5 * seen(o), 3.14 );
    // (they've all looked up; and there's one a lot nearer than you'd thought)
    const boo = soft((hush - 2.1) / 0.16);
    if (boo > 0) {
      const o = (this.boo ??= { id: 0.37, look: new THREE.Quaternion(), tilt: 0.12, size: 1 });
      _v.set(0, 0, -1).applyQuaternion(this.game.camera.quaternion);
      Object.assign(o, { x: you.x + _v.x * 1.95 + 0.06, y: you.y - 1.78 - 2.4 * (1 - boo) + _v.y * 1.95, z: you.z + _v.z * 1.95, yaw: Math.PI, bow: 0, reach: -0.1 + 0.7 * boo });
      o.look.setFromEuler(_e.set(-0.05 + 0.05 * Math.sin(T * 40), Math.PI - 0.1, -0.35, 'YXZ'));
      this.devoted.draw([o, ...this.flock], T, you);
      this.devoted.first.value = mix(1, 0.32 + 5 * soft((hush - 2.6) / 0.5) ** 2, boo);
    }
    this.earth(80, 0, 0, 0.62, [0, 0, DECK.mid]);
  }

  // It's still going on, in there: the same again, behind the window in the airlock (airlock.js). to: where, or nothing, to have it all back
  lend(to) {
    if (this.lent === to) return;
    this.lent = to;
    for (const m of this.last) m.gore.glass = to ? 1.62 : undefined;
    for (const o of [this.sparks, this.devoted.root, ...this.last.map((m) => m.root), ...this.franks.map((f) => f.root)]) (to ?? this.root).add(o), (o.visible = true);
  }
  again(s, time, dt) {
    for (const f of this.franks) f.root.visible = false;
    this.devoted.blaze.value = this.devoted.first.value = 1;
    this.taken(s, time, dt, s);
  }

  // The Earth as it is from up here: too big to see round, and going by underneath
  buildEarth() {
    this.home = new Facing({ drift: 0.004 }); // (earth.js)
    this.globe = new THREE.Group();
    this.globe.add(new THREE.Mesh(new THREE.SphereGeometry(WORLD, 96, 44, 0, Math.PI * 2, 0, 1.2), earthMaterial(this.home)));
    // the air: a thin bright line at the edge of it, and thinner further out. (A ring, stood exactly where the edge is from wherever you're looking: rim)
    const g = new THREE.BufferGeometry();
    const [p, c, k] = [[], [], new THREE.Color()];
    const bands = [[0.992, '#cdf2ff', 1], [1.004, '#8fd4ff', 1], [1.012, '#3f94f0', 0.75], [1.026, '#2360c8', 0.5], [1.05, '#143a92', 0.3], [1.085, '#0a1c50', 0.12], [1.14, '#000000', 0]];
    for (let i = 0; i < 160; i++) for (let n = 0; n + 1 < bands.length; n++) for (const [q, m] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]]) {
      const a = ((i + q) / 160) * 6.28319;
      p.push(Math.cos(a) * bands[n + m][0], 0, Math.sin(a) * bands[n + m][0]);
      k.set(bands[n + m][1]).multiplyScalar(bands[n + m][2]), c.push(k.r, k.g, k.b);
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)), g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    this.rim = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    this.rim.frustumCulled = false;
    this.rim.renderOrder = -1;
    this.root.add(this.rim);
    this.root.add(this.globe);
  }
  // clear: m from here (at) to the ground; tilt: how far the edge of it's lifted, the way you're facing (way: 0 is -Z, a quarter turn is -X); dim: night
  earth(clear, tilt, way, dim = 1, at = [0, 0, 0]) {
    _v.set(Math.sin(way) * Math.sin(tilt), Math.cos(tilt), Math.cos(way) * Math.sin(tilt));
    this.globe.quaternion.setFromUnitVectors(_y, _v);
    this.globe.position.set(at[0], at[1], at[2]).addScaledVector(_v, -(WORLD + clear));
    this.globe.children[0].material.uniforms.light.value.setRGB(dim * (0.55 + 0.45 * dim), dim * (0.7 + 0.3 * dim), dim);
  }

  horizon(cam) {
    // the edge of the Earth, from here
    _v.copy(cam.position).sub(HOME).sub(this.globe.position);
    const up = _v.length();
    _v.divideScalar(up);
    this.rim.quaternion.setFromUnitVectors(_y, _v);
    this.rim.position.copy(this.globe.position).addScaledVector(_v, (WORLD * WORLD) / up);
    this.rim.scale.setScalar(WORLD * Math.sqrt(1 - (WORLD / up) ** 2));
    // and New Zealand, where you can see it. (A jump, or a turn no camera makes, is a cut)
    const dt = this.T - (this.homeT ?? -9);
    (this.eye ??= V(0, 0, 0)), (this.gaze ??= new THREE.Quaternion());
    const cut = dt < 0 || dt > 0.5 || this.eye.distanceTo(cam.position) > 6 || this.gaze.angleTo(cam.quaternion) > 0.4;
    (this.homeT = this.T), this.eye.copy(cam.position), this.gaze.copy(cam.quaternion);
    this.home.update(cam, _v.copy(this.globe.position).add(HOME), WORLD, dt, { cut, track: 4, ...this.where });
  }

  // sun: [colour, how bright, from x, y, z]; lights: [colour, how bright, how far, x, y, z] each
  light(sky, sun, lights = []) {
    const { scene, moon } = this.game;
    moon.intensity = 0;
    this.game.sky.intensity = sky;
    scene.fog.color.set(0x030409), (scene.fog.near = 900), (scene.fog.far = 1800);
    if (scene.background?.isColor) scene.background.set(0x030409);
    this.sun.color.set(sun[0]), (this.sun.intensity = sun[1]), this.sun.position.set(sun[2], sun[3], sun[4]);
    this.lights.forEach((l, n) => {
      const o = lights[n];
      l.intensity = o ? o[1] : 0;
      if (o) l.color.set(o[0]), (l.distance = o[2]), l.position.set(o[3], o[4], o[5]);
    });
  }

  // The camera, for game.js cutCamera: true while it's on
  film(d, dt) {
    if (d?.st !== 'space' || !this.on) return false;
    const { game, shot, s, T } = this;
    const cam = game.camera;
    game.hud.setCinematic(true);
    document.body.classList.add('filming');
    game.weapon.visible = false;
    for (const o of game.remote.values()) o.group.visible = false;
    const time = game.time;
    const m = game.motion ?? 1;
    const at = (p, to, k = 0) => {
      const q = k * m;
      cam.up.set(0, 1, 0);
      cam.position.set(p[0] + q * Math.sin(time * 37), p[1] + q * Math.sin(time * 43 + 1), p[2] + q * Math.sin(time * 31 + 2)).add(HOME);
      cam.lookAt(HOME.x + to[0], HOME.y + to[1], HOME.z + to[2]);
    };
    const C = this.cake.position;
    let fov = 60;
    if (shot === 'come') {
      cam.up.set(0, 1, 0);
      cam.position.copy(fly(COME, s, 1)).add(HOME);
      cam.lookAt(fly(COME, s, 4).add(HOME));
      const f = 1 + 0.2 * Math.sin(time * 33) + 0.12 * Math.sin(time * 51);
      this.light(0.4, [0xfff1dc, 1.9, -30, 50, 40], [[0xff7a20, 120 * f, 24, 3.4, -3.4, 2], [0xff5010, 60 * f, 24, 1, -4, 4]]);
      fov = mix(52, 44, soft((s - 3.5) / 3.5));
    } else if (shot === 'low') {
      // the two of them on the top; and back, and back, till you see what they're on, and what's under it
      // (it never quite stops: out, and round to the side of it)
      const k = 1 - (1 - clamp(s / 7.4)) ** 2.2;
      // (on from where the last one had got to: it's all one)
      const from = fly(COME, O.low - O.come, 1);
      at([mix(from.x, 7.4, k), mix(from.y, 2.2, k), mix(from.z, 10.6, k)], [mix(0, -1.6, k), mix(1.55, -0.2, k), 0], 0.03 * k);
      const f = 1 + 0.2 * Math.sin(time * 33) + 0.12 * Math.sin(time * 51);
      this.light(0.55, [0xfff1dc, 1.6, -30, 50, 40], [[0xff7a20, 120 * f, 24, 3.4, -3.4, 2], [0xff5010, 60 * f, 24, 1, -4, 4]]);
      fov = mix(44, 56, k);
    } else if (shot === 'plan') {
      const k = s / (O.near - O.plan);
      const go = soft(s / 5);
      at([mix(1.75, 0.02, go), mix(0.95, 1.56, go), mix(2.75, 1.5, go) - 0.16 * k], [0, mix(1.35, 1.58, go), mix(-0.6, -2, go)], 0.006);
      const f = 0.8 + 0.2 * Math.sin(time * 1.9);
      this.light(0.45, [0xffffff, 0, 0, 1, 0], [[0xa848ff, 7 * f, 6, 0, 1.4, 0.4], [0xe8ecff, 9, 10, 0.5, 2.6, 0.9], [0xff8a40, 3.5 + 2 * Math.sin(time * 23) * Math.sin(time * 7), 8, 0, 2, BACK + 0.9]]);
      fov = mix(62, 37, go);
    } else if (shot === 'near') {
      const P = this.ship.position;
      const k = s / (O.crawl - O.near);
      at([mix(66, 51.5, k ** 2.2), mix(9, 7, k), P.z - mix(2, 23, k)], [0, mix(-3, -1.5, k), P.z - mix(42, 36, k)], 0.015);
      this.light(0.2, [0xffc48a, 1.5, -60, 22, 6], [[0xdfe8ff, 520, 44, P.x + 14, P.y + 16, P.z - 20], [0x4fbdea, 90 * this.hot.color.r, 30, 7, 2, -10]]);
      fov = 58;
    } else if (shot === 'crawl') {
      // low, along the side of it, right in among them
      const k = s / (O.etch - O.crawl);
      cam.up.set(0, 1, 0);
      cam.position.copy(fly(ALONG, s, 1)).add(HOME);
      cam.lookAt(fly(ALONG, s, 4).add(HOME));
      this.light(0.2, [0xffc48a, 1.5, -40, 26, -70], [[0x4fbdea, 34 * this.hot.color.r, 22, 11, 3, mix(8, -20, k)], [0x9db8ff, 50, 26, 7, 6, mix(8, -18, k)]]);
      fov = 64;
    } else if (shot === 'attack') {
      // low down, with him coming at you; and you can't do a thing
      const k = s / (O.taken - O.attack);
      const bump = 0.05 * Math.exp(-(((s - 2.75) / 0.2) ** 2));
      at([mix(1.15, 0.5, k), mix(0.62, 0.8, k), mix(12.6, 11.9, k)], [mix(0.1, 0.1, k), mix(0.75, 0.55, soft(k * 1.4)), 5], 0.008 + bump);
      this.light(0.24, [0xffc48a, 1.8, -30, 22, -50], [[0xdfe8ff, 60, 13, 2.4, 4.6, 11], [0x7fd4f4, 40, 10, 3, 2.6, 4], [0x4fbdea, 40 * this.hot.color.r, 16, -4, 1.4, 3]]);
      fov = 50;
    } else if (shot === 'taken') {
      // in, while it's being done to him; and back, for all three of them
      const go = soft((s - 0.6) / 2.4);
      const out = soft((s - TURNS + 0.25) / 1.1);
      const jolt = [3.55, 4, 4.35, SPLITS, SPLITS + 0.5, SPLITS + 0.95, TURNS].reduce((a, q) => a + Math.exp(-(((s - q) / 0.1) ** 2)), 0);
      const shake = 0.008 * soft((s - 3.3) / 0.7) * (1 - out) + 0.035 * jolt;
      const near = soft((s - 3.3) / 1.6) * (1 - out);
      at([mix(mix(0.3, 0.5, go), 0.15, out), mix(mix(1.72, 1.62, go), 1.45, out), mix(mix(3.6, 3.05, go), 5.1, out) + 0.1 * near], [mix(0, 0.05, go) * (1 - out), mix(1.5, 1.3, out) - 0.18 * near, 1], 0.004 + shake);
      const lit = clamp((s - 1.5) / 1.8);
      const boom = Math.exp(-Math.max(0, s - TURNS) * 4) * (s > TURNS ? 1 : 0);
      this.light(0.24 + 0.2 * boom, [0xbfd2ff, 0.6, 20, 30, 40], [[0xdfe8ff, 11, 9, 1.6, 2.9, 3.4], [0x5fc8f0, 0.9 * lit + 2.6 * soft((s - 3.35) / 0.8) * (1 - soft((s - SPLITS) / 0.2)) + 8 * boom, 6, 0.6, 1.2, 2.2], [0xffd8b8, 9 * soft((s - SPLITS) / 0.4), 8, -1.6, 2.4, 3.8]]);
      fov = cam.aspect < 1.2 ? 62 : 42;
    } else if (shot === 'etch') {
      const k = soft(s / 4.2);
      at([mix(3.1, 0.6, k), mix(2.7, 2.3, k), mix(2.5, 5.6, k)], [mix(-0.5, 0, k), mix(2.15, 1.72, k), 0], 0.01);
      const f = this.sparks.visible ? 1 + 0.3 * Math.sin(time * 41) : 1;
      this.light(0.13, [0xbfd2ff, 0.4, 20, 30, 40], [[0x5fc8f0, (7 + 13 * soft((s - 3) / 0.2)) * f, 11, 0, 2, 1], [0x9db8ff, 5, 14, 3, 4, 5]]);
      fov = cam.aspect < 1.2 ? 66 : 52;
    } else if (shot === 'lords') {
      const k = s / (O.rise - O.lords);
      at([mix(-2.9, 2.6, k), mix(0.5, 0.75, k), mix(-37.6, -37.1, k)], [mix(-1.2, 0.9, k), mix(2.3, 2.9, soft(k)), -43.5], 0.006);
      this.light(0.16, [0xbfd2ff, 0.7, -30, 30, -60], [[0x4fbdea, 90 * this.great.material.color.r, 24, 0, 1.4, -35], [0x9db8ff, 40, 16, 0, 7, -38]]);
      fov = cam.aspect < 1.2 ? 70 : 60;
    } else if (shot === 'rise') {
      const k = s / (O.above - O.rise);
      at([mix(-1.8, -0.4, k), mix(1.7, 1.35, k), mix(-17.4, -20.3, k)], [mix(0.3, 0, k), mix(2.2, 4.6, soft(k)), -50], 0.008 * k);
      this.light(0.2, [0xffd8a0, 0.5 + 1.6 * soft(k * 1.5), 6, 16, -60], [[0xffe2b0, 160, 50, C.x, C.y - 2.5, C.z + 4], [0x4fbdea, 60 * this.great.material.color.r, 24, 0, 1.4, DECK.mid]]);
      fov = mix(50, 56, k);
    } else if (shot === 'above') {
      // from right over it, turning
      const k = s / (O.faces - O.above);
      const turn = mix(-0.25, 0.35, k);
      cam.up.set(Math.sin(turn), 0, -Math.cos(turn));
      cam.position.set(HOME.x, HOME.y + mix(27, 21, soft(k)), HOME.z + DECK.mid - 0.6);
      cam.lookAt(HOME.x, HOME.y, HOME.z + DECK.mid);
      this.light(0.28, [0xffe2b8, 0.8, 30, 40, -60], [[0xffc890, 46, 26, C.x, C.y - 2.6, C.z], [0x4fbdea, 110 * this.great.material.color.r, 30, 0, 3, DECK.mid]]);
      fov = 56;
    } else if (shot === 'faces') {
      const k = s / (O.turn - O.faces);
      at([mix(-0.9, 0.6, k), mix(1.15, 3.6, soft(k)), mix(-22.4, -18.4, k)], [0, mix(1.4, 0.9, k), DECK.mid - 4], 0.01);
      this.light(0.2, [0xffe2b8, 0.7, 0, 30, 30], [[0xffe2b0, 200, 40, C.x, C.y - 2.5, C.z - 4], [0x4fbdea, 90 * this.great.material.color.r, 26, 0, 1.6, DECK.mid]]);
      fov = 60;
    } else if (shot === 'turn') {
      const k = soft(s / 4.2);
      const [x, z] = ONE;
      at([x - 0.4 + 0.16 * k, 1.02 - 0.06 * k, z + mix(1.3, 0.84, k)], [x + 0.01, 0.92, z], 0.004 * clamp(s - 4));
      this.light(0.2, [0xffe2b8, 0.9, -30, 24, -50], [[0x4fbdea, 60 * this.great.material.color.r, 22, 0, 1.4, DECK.mid], [0xa8e8ff, 6 * soft((s - 4.2) / 1), 6, x, 1, z + 0.6]]);
      fov = 44;
    } else if (shot === 'dock') {
      const k = s / (O.across - O.dock);
      at([mix(17, 7.4, soft((k - 0.3) / 0.65)), mix(-0.5, 6.4, soft((k - 0.35) / 0.6)), mix(27, 25, soft(k))], [mix(1, 0, k), mix(-3, -0.4, soft((k - 0.35) / 0.6)), mix(15.5, -30, soft((k - 0.4) / 0.55))], 0.08 * Math.exp(-(((s - 3.1) / 0.22) ** 2)) + 0.004);
      this.light(0.2, [0xffc48a, 1.1, -50, 26, -30], [[0x4fbdea, 60, 26, 5, 2, 2], [0xdfe8ff, 90, 24, 9, 3, 24], [0xffe6cc, 26, 10, 1, 3, 13]]);
      fov = 58;
    } else {
      // from your end of it to the other, over all of them; round; and up, and back at them: that's what's in between
      cam.up.set(0, 1, 0);
      cam.position.copy(fly(OVER, s, 1)).add(HOME);
      cam.lookAt(fly(OVER, s, 4).add(HOME));
      const seen = soft((T - CHANT.stop - 0.9) / 0.8);
      this.light(0.22, [0xffc48a, 1, -50, 30, mix(-30, -90, soft((s - 5) / 3))], [[0x4fbdea, 190 * this.great.material.color.r, 30, 0, 2, DECK.mid], [0xb060ff, 16, 12, 0, 3.4, LAB + 3], s < 3 ? [0xffe6cc, 34, 12, 2.4, 3, 14.5] : [0x9fe4ff, 50 * seen, 26, 0, 3, LAB + 12]]);
      fov = mix(66, 40, soft((T - CHANT.stop + 2.5) / 4.5));
    }
    // (the sky goes with you: it's the same way off wherever you are)
    for (const m of this.space.children.slice(0, 2)) m.position.copy(cam.position).sub(HOME);
    this.space.children[0].material.color.set(shot === 'low' || shot === 'come' ? 0x071338 : 0x04050c); // (you're nearly in the air, there)
    this.globe.visible = this.rim.visible = shot !== 'plan';
    this.where = { spot: along(VIEWS[shot] ?? STRIP, s), lean: VIEWS[shot] === STRIP ? 0.9 : 0 };
    this.horizon(cam);
    fov = Math.min(100, cam.aspect < 1.2 ? fov * 1.35 : fov);
    if (Math.abs(cam.fov - fov) > 0.05) (cam.fov = fov), cam.updateProjectionMatrix();
    // up out of black; and at the end of it, into the light in the last one's face. (leapslook.js comes out of that, in the airlock)
    const white = soft((T - O.end + 0.25) / 0.2);
    const dark = Math.max(1 - soft(T / 1.6), white);
    this.cover.material.color.set(white > 0 ? 0xffffff : 0x000000);
    this.cover.visible = dark > 0.005;
    this.cover.material.opacity = dark;
    this.cover.position.copy(cam.position).add(_v.set(0, 0, -0.3).applyQuaternion(cam.quaternion));
    this.cover.quaternion.copy(cam.quaternion);
    // (game.js cutCamera puts your own eyes back after)
    game.filmed = true;
    game.cutT = T, (game.cutOut = undefined);
    game.cutPos = cam.position.clone(), (game.cutQuat = cam.quaternion.clone());
    return true;
  }
}
const [_a, _b, _c, _d] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()];
const [_red, _dark] = [new THREE.Color(0x7a0508), new THREE.Color(0x2c0204)];
const [_v, _w, _u, _y, _z, _e, _m, _q] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0), V(0, 1, 0), V(0, 0, 1), new THREE.Euler(), new THREE.Matrix4(), new THREE.Quaternion()];
