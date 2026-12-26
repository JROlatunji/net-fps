// The title screen's backdrop when "Start from" is set to any part of level 2 (the Groom, Dec 26: the same as the hotdogs' flyby,
// attract.js, with “interns running riot in a wedding themed laboratory”): a lap of Dr Quench's bar, with the Interns wrecking it.
// The room's the real one (chemlab.js), without the rest of the level. Nothing's simulated, and level1.js's MAP isn't touched: the Interns
// are made up here, in the shape of a snapshot, and only drawn.
//
// The camera goes round and round (LOOP s), always the way it's facing, after a runaway cake with Interns on it: up her side of the tables,
// across in front of the door, down his side, and back past the still.
import * as THREE from 'three';
import { bakeClip } from './cast.js';
import { Lab, picture } from './lab.js';
import { ChemLab } from './chemlab.js';
import { warmUp } from './costume-clips.js';
import { CHASING, CLUNG, DRESSED, DRUNK, INTERN, KINDS, LEAPING, PSYCHO, RECOVERING, SHAMBLING, WINDING } from './horde.js';
import { CHEM, GLASS, UP } from './level2.js';
import { Bits } from './office.js';

const LOOP = 46; // s for a lap
const AHEAD = 4.7; // m the cake is in front of the camera
const EYE = 2.05; // m up
const SWING = 0.9; // s an attack's swing plays after its wind-up
const AIR = [0x1a1218, 7, 48]; // the bar's, a bit clearer than in play: [colour, near, far]
const NEAR = 17; // m from the camera that things are worth breaking
const FLOOR = UP + 0.06;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Round the ends of the first row, through the gap in the next, round the third, and across the back
const HERS = [[13.5, -191.6], [5, -191.4], [1.7, -193.2], [1.7, -196.6], [4.4, -198.8], [10.6, -199.2], [12.6, -202.6], [10.8, -206.6], [4.4, -207.2], [1.7, -209.2], [1.7, -213], [4.6, -215.3]];
const PATH = [...HERS, [13.5, -215.6], ...HERS.slice(1).reverse().map(([x, z]) => [2 * GLASS - x, z])];

const face = (x, z, tx, tz) => Math.atan2(x - tx, z - tz); // the face of (x, z) toward (tx, tz), as a yaw (they face -sin, -cos)

export class Riot {
  constructor(game) {
    this.game = game;
    this.t = 0;
    let seed = 23;
    const rand = (this.rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647);
    // as much of the lab as the bar needs (lab.js builds the whole level)
    const lab = (this.lab = Object.assign(Object.create(Lab.prototype), { game, root: new THREE.Group(), mats: new Map(), parts: new Map() }));
    game.scene.add(lab.root);
    lab.puff = picture(32, 32, (g) => {
      const r = g.createRadialGradient(16, 16, 2, 16, 16, 16);
      r.addColorStop(0, 'rgba(255,255,255,0.9)');
      r.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = r;
      g.fillRect(0, 0, 32, 32);
    });
    lab.buildFits();
    lab.buildLights();
    this.bar = new ChemLab(lab);
    this.bar.voice = () => {}; // (not a word out of the concoction on the menu)
    this.cm = { a: 1, b: 1, sw: [], p: 0, o: 0, f: 0, at: [CHEM.stand.x, UP + 0.98, CHEM.stand.z], tb: 1, wl: null };

    this.path = new THREE.CatmullRomCurve3(PATH.map(([x, z]) => V(x, UP, z)), true, 'centripetal');
    this.path.arcLengthDivisions = 400;
    this.long = this.path.getLength();
    this.buildCake();
    this.buildBottles();

    // who's where. Ids matter: two in five never get up off the floor (horde.js crawls)
    let id = 1;
    const next = (up) => {
      while (up && id % 5 < 2) id++;
      return id++;
    };
    // wreckers, at the tables from both sides, and a few up on top of them
    this.wreckers = [];
    const wrecker = (x, z, tx, tz, y = UP, up = false) => this.wreckers.push({ id: next(up), kind: rand() < 0.12 ? PSYCHO : INTERN, x, y, z, yaw: face(x, z, tx, tz), tx, tz, period: 1.4 + rand() * 1.4, phase: rand() * 3, last: 0 });
    CHEM.benches.forEach(([x0, x1, z], n) => {
      if (n > 3) return; // (the last row's lost in the murk)
      for (const s of [-1, 1]) for (let x = x0 + 1.2 + rand(); x < x1 - 0.8; x += 2.6 + rand() * 2.4) wrecker(x, z + s * (n ? 1.12 : 1.45), x + (rand() - 0.5) * 0.5, z);
      for (let x = x0 + 2 + rand() * 2; n && x < x1 - 1; x += 4.5 + rand() * 3) {
        const s = rand() < 0.5 ? 1 : -1;
        wrecker(x, z + s * 0.44, x + (rand() - 0.5) * 3, z + s * 3, UP + 1.05, true);
      }
    });
    // on the cake, and after it (placed each frame)
    this.riders = [-0.34, 0.36].map((dx, k) => ({ id: next(true), dx, dz: k ? -0.1 : 0.12, period: 1.2 + k * 0.35, phase: k * 0.6, last: 0, kind: INTERN }));
    this.pack = Array.from({ length: 7 }, (_, k) => ({ id: next(true), kind: k % 3 === 2 ? PSYCHO : INTERN, side: (k % 2 ? 1 : -1) * (1.15 + rand() * 0.5), back: -1.5 + k * 0.6 })); // (either side of it, so you can see it)
    // a conga, in everything he dressed them up in, round the third row the other way
    this.conga = [1, 2, 8, 4, 16, 32, 8].map((fit, k) => ({ id: next(true), fit, k }));
    // on the ceiling
    this.climbers = Array.from({ length: 7 }, () => ({ id: next(true), x: 3 + rand() * 21, z: -190 - rand() * 28, r: 1.4 + rand() * 2, v: (rand() < 0.5 ? -1 : 1) * (0.5 + rand() * 0.5), a: rand() * 6 }));
    // over the tables, one side to the other, and back
    this.jumpers = [[6.5, 1], [19, 1], [21, 3], [8, 3], [5, 2], [22, 2]].map(([x, n], k) => {
      const row = [0, -202.9, -202.9, -211.1][n];
      return { id: next(true), x, z: row, every: 3.2 + k * 0.37, phase: rand() * 3 };
    });
    // and the ones who've had too much, in pairs
    this.drunks = [[7.6, -189.2], [20, -190.2], [8.6, -205], [20.6, -204.9], [16.4, -217.4], [9.4, -217.6]].flatMap(([x, z], n) => [0, 1].map((k) => ({ id: next(true), x: x + k * 1.15, z, yaw: k ? Math.PI / 2 : -Math.PI / 2, every: 7 + n * 0.7, phase: n * 1.9 + k * 1.4, last: 0 })));
    this.packed = [];
    game.wornBy = new Map(this.conga.map((o) => [o.id, o.fit])); // (so each moves the way its costume does)
    game.director = null; // (the last game's)
  }

  // His cake: three tiers on a trolley, and a flask of something on the top
  buildCake() {
    const b = new Bits();
    const steel = '#a8b2b4';
    for (const y of [0.24, 0.62]) b.box(-0.62, 0.62, y, y + 0.05, -0.5, 0.5, steel);
    for (const x of [-0.58, 0.58]) for (const z of [-0.45, 0.45]) b.bar(V(x, 0.1, z), V(x, 0.64, z), 0.025, steel).add(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 9).rotateZ(Math.PI / 2).translate(x, 0.08, z), '#23282a');
    for (const x of [-0.58, 0.58]) b.bar(V(x, 0.64, 0.45), V(x, 1.05, 0.62), 0.022, steel);
    b.bar(V(-0.58, 1.05, 0.62), V(0.58, 1.05, 0.62), 0.028, '#d9a441');
    [[0.46, 0.3], [0.33, 0.26], [0.2, 0.22]].reduce((y, [r, h], l) => {
      b.add(new THREE.CylinderGeometry(r, r, h, 14).translate(0, y + h / 2, 0), '#f4efe6').add(new THREE.TorusGeometry(r, 0.035, 4, 16).rotateX(Math.PI / 2).translate(0, y + 0.03, 0), l % 2 ? '#a9c3dd' : '#e88aa4');
      // (the icing's run, and it's not a colour icing comes in)
      for (let k = 0; k < 9; k++) {
        const long = 0.06 + 0.1 * this.rand();
        const a = k * 0.698 + l;
        b.add(new THREE.BoxGeometry(0.07, long, 0.03).rotateY(a).translate(Math.sin(a) * r, y + h - long / 2, Math.cos(a) * r), '#a6e034');
      }
      b.add(new THREE.CylinderGeometry(r * 1.02, r * 1.02, 0.03, 14).translate(0, y + h, 0), '#a6e034');
      return y + h;
    }, 0.67);
    b.add(new THREE.CylinderGeometry(0.035, 0.12, 0.2, 8).translate(0, 1.57, 0), '#ff5fa8').add(new THREE.CylinderGeometry(0.035, 0.035, 0.12, 8, 1, true).translate(0, 1.72, 0), '#dfeeea');
    this.cake = b.mesh(this.game.lambert({ vertexColors: true, side: THREE.DoubleSide }));
    this.lab.root.add(this.cake);
  }

  // Flasks, thrown from one side of the room to the other
  buildBottles() {
    this.bottles = Array.from({ length: 9 }, (_, k) => {
      const color = ['#4aa8ff', '#ff5fa8', '#ffc93a', '#a6e034', '#b070ff'][k % 5];
      const b = new Bits();
      b.add(new THREE.CylinderGeometry(0.03, 0.12, 0.2, 7), color).add(new THREE.CylinderGeometry(0.035, 0.035, 0.12, 6).translate(0, 0.15, 0), '#dfeeea');
      const m = b.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }));
      m.visible = false;
      this.lab.root.add(m);
      return { m, t: -k * 0.4, long: 1 };
    });
  }

  dispose() {
    this.game.wornBy = null;
    this.lab.dispose();
  }

  // Bits off something: glass, and whatever was in it
  smash(x, y, z, count, v = 2) {
    const g = this.game;
    if (Math.hypot(x - g.camera.position.x, z - g.camera.position.z) > NEAR) return;
    for (let n = 0; n < count && g.chunks.length < 500; n++) {
      const a = Math.random() * Math.PI * 2;
      const w = v * Math.random();
      g.chunks.push({ x, y, z, vx: Math.cos(a) * w, vy: 1 + Math.random() * 2.6, vz: Math.sin(a) * w, life: 0.8 + Math.random() * 0.8, spin: Math.random() * 9, size: 0.35 + Math.random() * 0.75, floor: FLOOR,
        color: n % 3 ? g.confettiFrom + Math.floor(Math.random() * 5) : g.acidFrom + Math.floor(Math.random() * 4) });
    }
  }

  // Where a wreck's swing is: wind-up, the blow (hit once as it lands), then idle (as attract.js)
  swing(a, t) {
    const windup = KINDS[a.kind].windup;
    const p = (t + a.phase) % a.period;
    const n = Math.floor((t + a.phase) / a.period);
    if (p < windup) return { st: WINDING, hit: false };
    const hit = p < windup + SWING && a.last !== n;
    if (hit) a.last = n;
    return { st: RECOVERING, hit };
  }

  // u: how far round (m); side: m off to the right of it. [x, z, yaw]
  along(u, side = 0) {
    const k = (((u / this.long) % 1) + 1) % 1;
    this.path.getPointAt(k, _p);
    this.path.getTangentAt(k, _d);
    return [_p.x - _d.z * side, _p.z + _d.x * side, Math.atan2(-_d.x, -_d.z)];
  }

  // one frame: the camera, the room, the Interns, and what they've broken
  update(dt) {
    const g = this.game;
    const t = (this.t += dt);
    warmUp(g.dogKinds, bakeClip); // (the conga's steps, one a frame)
    const cam = g.camera;
    const at = (t / LOOP) * this.long;
    // round the lap; or held still, looking along her side of the first two rows, for those who asked for less camera motion (Settings)
    if (g.motion > 0) {
      const [x, z] = this.along(at);
      const [ax, az] = this.along(at + AHEAD * 0.9);
      cam.position.set(x, UP + EYE + 0.12 * Math.sin(t * 0.6), z);
      cam.lookAt(ax, UP + 1.15, az);
      if (cam.aspect > 1.2) cam.rotateY(0.15); // (a bit to one side, so the menu isn't on top of the cake)
      cam.rotation.z += Math.sin(t * 0.5) * 0.025 * g.motion;
    } else {
      cam.position.set(16.6, UP + 2.1, -198.3);
      cam.lookAt(6, UP + 0.9, -199.6);
    }
    const fov = cam.aspect < 1 ? 88 : 68;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }

    const packed = this.packed;
    packed.length = 0;
    const put = (id, kind, x, z, y, yaw, st) => packed.push(id, kind, Math.round(x * 100), Math.round(z * 100), Math.round(y * 100), Math.round(yaw * 100), st);

    // the cake, bouncing off the corners; two on it, and the rest after it
    const u = at + AHEAD + 0.5 * Math.sin(t * 0.9);
    const [cx, cz, turn] = this.along(u, 0.12 * Math.sin(t * 2.1));
    const kick = (this.kick = Math.max(0, (this.kick ?? 0) - dt * 3));
    this.cake.position.set(cx, UP + 0.03 * Math.abs(Math.sin(t * 13)), cz);
    this.cake.rotation.set(0, turn + 0.1 * Math.sin(t * 2.7), 0.04 * Math.sin(t * 8) + 0.06 * kick * Math.sin(t * 30), 'YXZ');
    for (const r of this.riders) {
      const st = this.swing(r, t);
      const [s, c] = [Math.sin(turn), Math.cos(turn)];
      if (st.hit) (this.kick = 1), this.smash(cx, UP + 1.3, cz, 5, 3);
      put(r.id, r.kind, cx + r.dx * c + r.dz * s, cz - r.dx * s + r.dz * c, UP + 0.68, turn + (r.dx < 0 ? -0.9 : 0.9), st.st);
    }
    for (const p of this.pack) {
      const [x, z, yaw] = this.along(u - p.back - 0.35 * Math.sin(t * 1.3 + p.id), p.side);
      put(p.id, p.kind, x, z, UP, yaw, CHASING);
    }

    for (const a of this.wreckers) {
      const st = this.swing(a, t);
      if (st.hit) this.smash(a.x + (a.tx - a.x) * 0.6, a.y + 1.05, a.z + (a.tz - a.z) * 0.6, 5);
      put(a.id, a.kind, a.x, a.z, a.y, a.yaw, st.st);
    }

    // the conga: round and round the third row
    const [x0, x1, bz] = CHEM.benches[3];
    const [w, d] = [x1 - x0 + 2.2, 3];
    for (const o of this.conga) {
      let s = (t * 1.9 - o.k * 1.25) % (2 * (w + d));
      if (s < 0) s += 2 * (w + d);
      const [l, r, n, f] = [x0 - 1.1, x1 + 1.1, bz - d / 2, bz + d / 2];
      const [x, z, yaw] = s < w ? [l + s, f, -Math.PI / 2] : s < w + d ? [r, f - (s - w), 0] : s < 2 * w + d ? [r - (s - w - d), n, Math.PI / 2] : [l, n + (s - 2 * w - d), Math.PI];
      put(o.id, DRESSED, x, z, UP, yaw, SHAMBLING);
    }

    // on the ceiling, in circles
    for (const o of this.climbers) {
      const a = o.a + (t * o.v * 1.3) / o.r;
      put(o.id, INTERN, o.x + o.r * Math.cos(a), o.z + o.r * Math.sin(a), CHEM.top - 0.3, Math.atan2(Math.sin(a) * Math.sign(o.v), -Math.cos(a) * Math.sign(o.v)), CHASING + CLUNG);
    }

    // over the tables: crouched, across, and a moment to turn round
    for (const o of this.jumpers) {
      const n = Math.floor((t + o.phase) / o.every);
      const p = ((t + o.phase) % o.every) / o.every;
      const s = n % 2 ? 1 : -1;
      const k = Math.min(1, Math.max(0, (p - 0.35) / 0.25));
      put(o.id, PSYCHO, o.x, o.z + s * 1.7 * (1 - 2 * k), UP + 5.6 * k * (1 - k) + 0.4 * Math.sin(k * Math.PI), s > 0 ? 0 : Math.PI, p < 0.2 ? RECOVERING : p < 0.35 ? WINDING : k < 1 ? LEAPING : SHAMBLING);
    }

    // the drunk ones: one's sick on the other, and gets it back
    const sick = [];
    for (const o of this.drunks) {
      const p = (t + o.phase) % o.every;
      const n = Math.floor((t + o.phase) / o.every);
      if (p > 0.9 && p < 1.5 && o.last !== n) (o.last = n), sick.push(o);
      put(o.id, DRUNK, o.x + 0.07 * Math.sin(t + o.id), o.z + 0.09 * Math.sin(t * 0.7 + o.id), UP, o.yaw, p < 2.5 ? WINDING : SHAMBLING);
    }

    g.updateHorde(packed, dt);
    for (const o of sick) {
      const dog = g.dogs.get(o.id);
      if (dog) dog.puke = 1.15;
    }
    for (const o of this.conga) {
      const dog = g.dogs.get(o.id);
      if (dog) (dog.fit = o.fit), (dog.shown = true);
    }
    this.lab.updateFits(null, true);

    this.throwBottles(t, dt);
    // (what they've been sick with, and everything else off them, lands on this floor and not the street's, 3 m down)
    for (const c of g.chunks) c.floor ??= FLOOR;
    g.updateChunks(dt);
    this.bar.update(this.cm, t, dt, cam.position);
    this.bar.light(this.lab.lights, this.cm, t, cam.position);
    // (the lamps by you turned down, or whoever's under them is a white blur; and the still's goes along behind the cake)
    const L = this.lab.lights;
    for (const l of L.slice(0, 4)) l.intensity *= Math.min(1, 0.25 + Math.min(l.position.distanceTo(cam.position), l.position.distanceTo(this.cake.position)) / 9);
    L[4].position.set((cx + cam.position.x) / 2, UP + 1.7, (cz + cam.position.z) / 2);
    L[4].intensity = 5;

    const { fog, background } = g.scene;
    fog.color.set(AIR[0]);
    background.set(AIR[0]);
    [fog.near, fog.far] = [AIR[1], AIR[2]];
    [g.moon.intensity, g.sky.intensity] = [0.1, 0.95];
  }

  // Always a flask or two in the air in front of you
  throwBottles(t, dt) {
    const cam = this.game.camera;
    cam.getWorldDirection(_d);
    for (const o of this.bottles) {
      o.t += dt;
      if (o.t < 0) continue;
      if (!o.m.visible) {
        // from one side of what you can see to the other
        const far = 5 + 7 * Math.random();
        const s = Math.random() < 0.5 ? 1 : -1;
        const spot = (k, y) => V(Math.min(CHEM.x1 - 0.4, Math.max(CHEM.x0 + 0.4, cam.position.x + _d.x * far - _d.z * k)), y, cam.position.z + _d.z * far + _d.x * k);
        o.from = spot(s * (3 + 3 * Math.random()), UP + 1.6);
        o.to = spot(-s * (1.5 + 4 * Math.random()), UP + 0.2 + 1.2 * Math.random());
        o.long = 0.75 + 0.35 * Math.random();
        o.m.visible = true;
        o.t = 0;
      }
      const k = o.t / o.long;
      o.m.position.lerpVectors(o.from, o.to, k);
      o.m.position.y += 2.6 * k * (1 - k);
      o.m.rotation.set(t * 9, 0, t * 7);
      if (k < 1) continue;
      this.smash(o.to.x, o.to.y, o.to.z, 12, 3.2);
      o.m.visible = false;
      o.t = -0.3 - Math.random() * 2.2;
    }
  }
}

const _p = new THREE.Vector3();
const _d = new THREE.Vector3();
