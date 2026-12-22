// The title screen's backdrop: a camera flyby up Broadway (Level 1's block)
// while the hotdogs wreck it. Everything here is the game's own: the block,
// its parked cars and shop fronts, the taxi and car models (props.js), the
// roster hotdogs and their clips (drawn through game.updateHorde) and the
// kill chunks. Nothing is simulated: the horde is made up here, in the shape
// of a snapshot, and only drawn.
//
// The camera flies north down the street at head height behind a taxi with
// hotdogs on its roof, past cars and shops under attack, then climbs at the
// north end and drifts back south over the street, always looking north, so
// it never has to turn round. One loop is LOOP seconds.
import * as THREE from 'three';
import { BOXES } from './level1.js';
import { fitted } from './props.js';
import { BRUISER, CHASING, FRANK, KINDS, LASSO, RECOVERING, SHAMBLING, SHIELD, WIENER, WINDING } from './horde.js';

const LOOP = 40; // s for the camera's round trip
const TAXI_SPEED = 4.2; // m/s, a little ahead of the camera's low pass
const SWING = 0.9; // s an attack's swing plays after its wind-up

// The camera's path, and where it looks from each point (both closed loops,
// north is -Z). Low up the street, then up and back over it.
const PATH = [
  [0.4, 9.5, 40, -0.5, 1, 22],
  [1.2, 5, 31, -1.5, 1.2, 17],
  [0.5, 2.4, 20, 0.5, 1.4, 6],
  [0.4, 2.6, 8, -2, 1.2, -6],
  [-0.4, 2.9, -3, -6, 1.6, -5],
  [-2.4, 3.1, -14, 2.5, 1, -17],
  [-1.6, 4.2, -25, 3.5, 1.2, -30],
  [0.2, 8.5, -32, -3, 1, -40],
  [-1.5, 13.5, -22, 0, 1, -36],
  [1.2, 15, -2, 0, 1, -18],
  [0.8, 12.5, 24, 0, 1, 4],
];

// a parked car's shell for the ones we move (props.js vehicles)
function car(kind, mat) {
  const m = new THREE.Mesh(fitted(kind, 1.9, kind === 'van' ? 2 : 1.45, 4.4), mat);
  m.matrixAutoUpdate = true;
  return m;
}

// the face of (x, z) toward (tx, tz) as a hotdog's yaw (they face -sin, -cos)
const face = (x, z, tx, tz) => Math.atan2(x - tx, z - tz);

export class Flyby {
  constructor(game) {
    this.game = game;
    this.t = 0;
    let seed = 11;
    const rand = (this.rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647);
    this.cam = new THREE.CatmullRomCurve3(PATH.map((p) => new THREE.Vector3(p[0], p[1], p[2])), true, 'centripetal');
    this.aim = new THREE.CatmullRomCurve3(PATH.map((p) => new THREE.Vector3(p[3], p[4], p[5])), true, 'centripetal');
    this.group = new THREE.Group();
    game.scene.add(this.group);
    const mat = game.scenery.painted;

    // the cars it moves: a taxi run up the street, a sedan crashed on the curb
    this.taxi = car('taxi', mat);
    this.wreck = car('sedan', mat);
    this.wreck.position.set(3.3, 0, -16);
    this.wreck.rotation.y = 0.45;
    this.group.add(this.taxi, this.wreck);
    this.cars = [
      // (the block's parked cars, level1.js, are still: their attackers only shake chunks off)
      { x: -2.75, z: 26.2, w: 0.95, l: 2.2 },
      { x: 2.75, z: 6.2, w: 0.95, l: 2.2 },
      { x: -2.75, z: -9.8, w: 0.95, l: 2.2 },
      { x: 2.75, z: -27.8, w: 0.95, l: 2.2 },
      { x: 3.3, z: -16, w: 1.1, l: 2.3, mesh: this.wreck },
    ];

    // attackers: each stands at a spot, faces a target and swings on its own clock
    this.attackers = [];
    let id = 1;
    const attacker = (kind, x, z, tx, tz, y = 0, target = null) =>
      this.attackers.push({ id: id++, kind, x, y, z, yaw: face(x, z, tx, tz), tx, tz, period: 1.5 + rand() * 1.4, phase: rand() * 3, target, last: 0 });
    const pick = () => (rand() < 0.14 ? BRUISER : rand() < 0.12 ? SHIELD : rand() < 0.1 ? LASSO : FRANK);
    // round each car, on the street side, and one up on some roofs
    for (const c of this.cars) {
      const n = c.mesh ? 6 : 4;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand() * 0.5;
        const r = 1.2 + c.l * 0.55 * Math.abs(Math.cos(a));
        const x = c.x + Math.sin(a) * r * 0.75;
        const z = c.z + Math.cos(a) * r;
        if (Math.abs(x) > 6.2) continue; // (not into the shops)
        attacker(i === 0 && c.mesh ? BRUISER : pick(), x, z, c.x, c.z, 0, c);
      }
      if (c.z !== 6.2) attacker(FRANK, c.x + (rand() - 0.5) * 0.6, c.z + (rand() - 0.5) * 1.6, c.x, c.z + 3, 1.45, c);
    }
    // at the shops: every street-level front on the block (nyc.js dresses
    // those with windows and signs), a few hotdogs at each pane
    this.shops = [];
    for (const b of BOXES) {
      if (b.kind !== 'building' || b.min.y !== 0 || b.min.z < -44 || b.max.z > 44) continue;
      if (b.min.x !== 7 && b.max.x !== -7) continue;
      const s = b.min.x === 7 ? 1 : -1;
      this.shops.push({ x: s * 7, z: (b.min.z + b.max.z) / 2, len: b.max.z - b.min.z, s });
    }
    this.shops.push({ x: -7, z: -3, len: 9, s: -1 }); // the tattoo place
    this.shops.push({ x: -7, z: -40, len: 7, s: -1 }); // the laundromat
    for (const shop of this.shops) {
      const n = 2 + Math.floor(rand() * 3);
      for (let i = 0; i < n; i++) {
        const z = shop.z + (rand() - 0.5) * Math.min(shop.len - 1.5, 6);
        const x = shop.x - shop.s * (0.75 + rand() * 0.5);
        attacker(pick(), x, z, shop.x, z + (rand() - 0.5) * 0.6, 0, shop);
      }
    }
    // the taxi's riders and the pack chasing it (placed each frame)
    this.riders = [0, 1].map((k) => ({ kind: FRANK, dx: k ? 0.35 : -0.3, dz: k ? 0.6 : -0.7, period: 1.3 + k * 0.4, phase: k * 0.7 }));
    this.pack = Array.from({ length: 7 }, (_, k) => ({ kind: k === 3 ? WIENER : k === 5 ? BRUISER : FRANK, dx: (k % 2 ? 1 : -1) * (1.2 + rand() * 0.8), dz: 2.6 + k * 0.4 + rand() * 0.6 })); // (close behind it: the camera follows)
    // a crowd coming down the street toward the camera, and a few out of the shops
    this.crowd = Array.from({ length: 18 }, (_, k) => ({
      kind: rand() < 0.15 ? WIENER : rand() < 0.1 ? BRUISER : FRANK,
      x: (k % 2 ? 1 : -1) * (4.3 + rand()), // (down the sidewalks, clear of the cars)
      z0: rand() * 84,
      v: 0.9 + rand() * 1.3,
      run: rand() < 0.3,
    }));
    this.idBase = id;
    this.lap = 0;
    this.packed = [];
  }

  show(on) {
    this.group.visible = on;
  }

  // one frame: the camera, the cars, the horde and what flies off them
  update(dt) {
    const g = this.game;
    this.t += dt;
    const t = this.t;
    const u = (t / LOOP) % 1;
    const lap = Math.floor(t / LOOP);
    const cam = g.camera;
    // camera: along the path at an even speed, or held still for those who
    // asked for less camera motion (Settings)
    if (g.motion > 0) {
      this.cam.getPointAt(u, cam.position);
      this.aim.getPointAt(u, _aim);
      cam.lookAt(_aim);
      cam.rotation.z += Math.sin(t * 0.5) * 0.02 * g.motion;
    } else {
      cam.position.set(1, 1.7, 43.1);
      cam.lookAt(-6, 4.65, 31);
    }
    // a taller view on a phone held upright, a wider one sideways
    const fov = cam.aspect < 1 ? 88 : 62;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }

    const packed = this.packed;
    packed.length = 0;
    const put = (id, kind, x, z, y, yaw, st) => packed.push(id, kind, Math.round(x * 100), Math.round(z * 100), Math.round(y * 100), Math.round(yaw * 100), st);

    // the taxi: up the street ahead of the low pass, swerving, riders pounding the roof
    // (out from under the camera at the start of the loop, then keeping ahead of it)
    const tt = t % LOOP;
    const tz = 45 - TAXI_SPEED * tt - 12 * (1 - Math.exp(-tt / 1.2));
    const on = tz > -48;
    this.taxi.visible = on;
    if (on) {
      const tx = -0.15 + Math.sin(t * 1.4) * 0.4;
      const yaw = -Math.cos(t * 1.4) * 0.08;
      this.taxi.position.set(tx, 0, tz);
      this.taxi.rotation.set(0, yaw, Math.sin(t * 19) * 0.02 * (this.taxiKick ?? 0));
      this.taxiKick = Math.max(0, (this.taxiKick ?? 0) - dt * 3);
      const ids = this.idBase + lap * 40;
      this.riders.forEach((r, k) => {
        const st = this.swing(r, t);
        if (st.hit) {
          this.taxiKick = 1;
          g.burstChunks(tx + r.dx, 1.1, tz + r.dz - 0.4, 0, -1, 4, 1.4);
        }
        put(ids + k, r.kind, tx + r.dx, tz + r.dz, 1.5, 0, st.st);
      });
      this.pack.forEach((p, k) => put(ids + 2 + k, p.kind, tx + p.dx, tz + p.dz, 0, 0, CHASING));
    }

    // attackers at the cars and the shops
    for (const a of this.attackers) {
      const st = this.swing(a, t);
      if (st.hit && a.target) {
        const s = a.target;
        if (s.mesh) s.kick = 1;
        // what comes off: a few bits back toward the street, more from a Bruiser
        const dx = a.x - a.tx;
        const dz = a.z - a.tz;
        const d = Math.hypot(dx, dz) || 1;
        g.burstChunks(a.tx + (s.s ? 0 : dx * 0.3), a.y, a.tz + (s.s ? 0 : dz * 0.3), dx / d, dz / d, a.kind === BRUISER ? 9 : 3, 1.6);
      }
      put(a.id, a.kind, a.x, a.z, a.y, a.yaw, st.st);
    }
    for (const c of this.cars) {
      if (!c.mesh) continue;
      c.kick = Math.max(0, (c.kick ?? 0) - dt * 2.5);
      c.mesh.rotation.z = Math.sin(t * 23) * 0.05 * c.kick;
      c.mesh.position.y = Math.abs(Math.sin(t * 23)) * 0.04 * c.kick;
    }

    // the crowd, walking south (+Z) from the north end, round and round
    this.crowd.forEach((c, k) => {
      const run = c.run ? 3.6 : c.v;
      const along = c.z0 + t * run;
      const n = Math.floor(along / 84);
      const z = -44 + (along % 84);
      if (z > 38) return;
      const x = c.x > 0 && Math.abs(z + 16) < 3.5 ? 5.7 : c.x; // (round the crashed car)
      put(this.idBase + 4000 + k * 1000 + n, c.kind, x, z, 0, Math.PI, c.run ? CHASING : SHAMBLING);
    });

    g.updateHorde(packed, dt);
    g.updateChunks(dt);
  }

  // where one swing is: wind-up, the blow (hit once as it lands), then idle
  swing(a, t) {
    const windup = KINDS[a.kind].windup;
    const p = (t + a.phase) % a.period;
    const n = Math.floor((t + a.phase) / a.period);
    if (p < windup) return { st: WINDING, hit: false };
    const hit = p < windup + SWING && a.last !== n;
    if (hit) a.last = n;
    return { st: RECOVERING, hit };
  }
}

const _aim = new THREE.Vector3();
