// What's through the round window in the airlock (the Groom, Dec 27: “pandemonium”, and it goes on after you've been given control): a great hall in the station, with the crew being hunted
// down in it. Nobody can get in there or out of it, and nothing in it's anything but a picture: all of it's put together from the clock, so it goes round and round for as long as you look.
// The three right up against the glass are the opening's (opening.js again). The rest's here.
import * as THREE from 'three';
import { castModel } from './cast.js';
import { Devoted } from './devoted.js';
import { Spaceman } from './spaceman.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const mod = (a, b) => ((a % b) + b) % b;
// (x: into it, away from you; z: across it. The rocket's end of it is z1)
export const HALL = { x0: -28, x1: -3.4, z0: 1, z1: 35, top: 10 };
const { x0, z0, z1, top } = HALL;
const CYCLE = 13.5; // s for the three at the glass to go from crew to Franks, and the next three to be there
const BOOM = 0.55; // (that long before it comes round, something goes up in front of them)
// Tables they've got somebody on; and heaps of them on somebody who's down. [x, z]
const TABLES = [[-9.5, 22.6], [-11, 11.5], [-17, 25.5]];
const HEAPS = [[-8.2, 13.6], [-14, 19.4], [-19.5, 13]];
// Up and down the hall, somebody running for it and what's after him. [x, which way, m/s, where he starts, how many after him]
const RUNS = [[-7.6, -1, 4.6, 0, 3], [-12.6, 1, 5, 15, 3], [-15.6, -1, 5.4, 24, 2], [-20.5, 1, 4.8, 6, 3]];
const [DROPS, FIRE, SPARKS] = [150, 84, 90];

// As many astronauts as you like, for the price of one: posed one at a time, and drawn all at once
class Men {
  constructor(game, n) {
    this.rig = new Spaceman(game);
    this.from = [];
    this.rig.root.traverse((o) => o.isMesh && this.from.push(o));
    this.root = new THREE.Group();
    this.parts = this.from.map((o) => {
      const m = new THREE.InstancedMesh(o.geometry, o.material, n);
      (m.frustumCulled = false), this.root.add(m);
      return m;
    });
  }
  begin() {
    this.n = 0;
  }
  put(x, y, z, yaw, pose, { tip = 0, roll = 0, size = 1 } = {}) {
    const { root } = this.rig;
    pose(this.rig);
    root.position.set(x, y, z), root.rotation.set(tip, yaw, roll, 'YXZ'), root.scale.setScalar(size);
    root.updateMatrixWorld(true);
    this.parts.forEach((m, i) => m.setMatrixAt(this.n, this.from[i].matrixWorld));
    this.n++;
  }
  end() {
    for (const m of this.parts) (m.count = this.n), (m.instanceMatrix.needsUpdate = true);
  }
}

export class Pandemonium {
  constructor(look, part) {
    this.look = look;
    this.game = look.game;
    this.root = new THREE.Group();
    this.hall(part);
    const { cult } = look;
    this.mob = [];
    this.devoted = new Devoted(this.game, 64);
    this.men = new Men(this.game, 16);
    this.root.add(this.devoted.root, this.men.root);
    this.bearers = TABLES.map(() => cult.add('bearer', 1.05, this.root));
    this.runners = RUNS.map(() => cult.add('runner', 0.95, this.root));
    this.carver = cult.add('carver', 1.25, this.root);
    this.watcher = cult.add('watcher', 0.9, this.root);
    const lots = (geo, n, o = {}) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ fog: false, ...o }), n); (m.frustumCulled = false), this.root.add(m); return m; };
    this.drops = lots(new THREE.BoxGeometry(1, 1, 1), DROPS, { color: 0xa00c0e });
    this.fire = lots(new THREE.IcosahedronGeometry(1, 0), FIRE);
    this.sparks = lots(new THREE.BoxGeometry(0.03, 0.03, 0.2), SPARKS, { color: 0xffd890 });
    for (let i = 0; i < FIRE; i++) this.fire.setColorAt(i, _c.set(0xffffff));
    // (red, going round; the cult's; what's on fire; and a white one over the three at the glass)
    const lamp = (x, y, z, c, r, k, more = {}) => Object.assign(look.lamp(V(x, y, z), c, r, k), { first: 30, ...more });
    this.white = lamp(-5.6, 3.4, 17.95, 0xcfe6ff, 7, 3, { first: 60 });
    this.red = [[-9, 7, 10], [-14, 7, 24]].map(([x, y, z]) => lamp(x, y, z, 0xff2010, 17, 3));
    this.blue = [[-13, 2.4, 17], [-24, 5, 18]].map(([x, y, z]) => lamp(x, y, z, look.look.neon, 13, 2.6, { burn: 3 + z }));
    this.burning = lamp(-18, 2, 30, 0xff7a20, 15, 3, { burn: 9 });
    // (what's left of the lights in there: they come and go)
    this.mains = [[-11, 8, 17], [-20, 8, 21]].map(([x, y, z]) => lamp(x, y, z, 0xdfeaff, 17, 2.4));
    this.lamps = [this.white, ...this.mains, ...this.red, ...this.blue, this.burning];
    this.root.traverse((o) => (o.userData.moves = true));
  }
  // The room: a long way back, with a gallery round it, pillars, and everything knocked over
  hall(part) {
    const stone = (k) => this.look.stone({ SOLO: 1 }, { uTone: { value: new THREE.Vector4(0.34 * k, 0.36 * k, 0.42 * k, 0) } });
    const [wall, pale, dark] = [stone(1), stone(1.7), stone(0.5)];
    const box = (...a) => { const t = typeof a.at(-1) === 'number' ? wall : a.pop(); return part(...a, t, this.root); };
    box(x0, -3.42, -0.3, 0.08, z0, z1), box(x0, -3.42, top, top + 0.3, z0, z1), box(x0 - 0.3, x0, -0.3, top + 0.3, z0, z1);
    box(x0, -3.42, -0.3, top + 0.3, z0 - 0.3, z0), box(x0, -3.42, -0.3, top + 0.3, z1, z1 + 0.3), box(-5.4, -3.42, 0, top, 21.6, z1), box(-3.7, -3.42, 7, top, z0, z1);
    // the gallery, and its rail; pillars; and ducts along the top of it
    box(x0, x0 + 3.4, 4, 4.3, z0, z1, pale), box(x0 + 3.3, x0 + 3.4, 5.2, 5.3, z0, z1, pale);
    for (let z = z0 + 1; z < z1; z += 2.6) box(x0 + 3.3, x0 + 3.4, 4.3, 5.2, z, z + 0.1, pale);
    for (const z of [6, 14.6, 23, 30.5]) box(-13.4, -12.6 - 0.1, 0, top, z, z + 0.8, pale), box(x0, -3.5, top - 0.7, top - 0.2, z, z + 0.5, dark);
    box(-10.4, -9.6, 8.2, 9, z0, z1, dark), box(-20, -19, 8, 9, z0, z1, pale);
    // where they run in and out; and the way on, at the back, that you'd have gone
    for (const [x] of RUNS) box(x - 0.9, x + 0.9, 0.05, 2.7, z0, z0 + 0.03, dark), box(x - 0.9, x + 0.9, 0.05, 2.7, z1 - 0.03, z1, dark);
    box(x0, x0 + 0.06, 0.05, 3.2, 16, 19.6, dark), box(x0, x0 + 0.12, 3.2, 3.5, 15.7, 19.9, pale);
    // tables, desks, and crates all over
    for (const [x, z] of TABLES) box(x - 0.5, x + 0.5, 0, 0.92, z - 1.1, z + 1.1, pale);
    for (let i = 0; i < 16; i++) {
      const [x, z, s] = [-8 - 17 * some(i, 1), 3 + 30 * some(i, 2), 0.35 + 0.55 * some(i, 3)];
      if (RUNS.some(([q]) => Math.abs(q - x) < 1.2) || (x > -9 && Math.abs(z - 18) < 4)) continue;
      const m = box(x - s, x + s, 0.05, 0.05 + s * 1.5, z - s, z + s, i % 3 ? pale : dark);
      m.rotation.set(0.5 * (some(i, 4) - 0.5), 6 * some(i, 5), 0.7 * (some(i, 6) - 0.5));
    }
    const beam = box(-17, -16.4, 0, 9.4, 27, 27.6, pale); // (that's come down)
    beam.position.y = 3.2, beam.rotation.set(0.95, 0.4, 0);
  }

  board() {
    if (this.franks) return;
    const a = castModel('frank');
    this.franks = Array.from({ length: a ? 6 : 0 }, () => {
      const f = this.game.crewFigure(a);
      f.root.traverse((o) => (o.userData.shared = true));
      this.root.add(f.root);
      return f;
    });
    // up the glass, from the inside: once one of them's hit it
    const { map } = this.game.scenery?.last?.[0]?.gore?.wall?.material ?? {};
    if (!map) return;
    this.smear = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide }));
    this.smear.position.set(-3.17, 1.5, 17.15), (this.smear.rotation.y = Math.PI / 2);
    this.root.add(this.smear);
  }
  ashore() {
    for (const f of this.franks ?? []) f.root.removeFromParent(), f.dispose();
    if (this.smear) this.smear.removeFromParent(), this.smear.geometry.dispose(), this.smear.material.dispose(), (this.smear = null);
    this.franks = null;
  }

  // on: whether anybody could see it; T: s since you came in; from: when, in that, the three at the glass started
  update(on, T, from, time, dt) {
    this.root.visible = on;
    for (const o of this.lamps) o.off = !on;
    if (!on) return void (this.franks && (this.ashore(), this.game.scenery?.lend?.()));
    this.board();
    const { men, mob, devoted } = this;
    const eye = this.game.camera.position;
    men.begin(), (mob.length = 0);
    const spots = []; // (where there's blood: [x, y, z, s since, how much])
    const one = (x, y, z, yaw, reach, bow = 0, nod = -0.1, size = 1) => {
      const id = some(mob.length, 71);
      const o = (this.pool ??= [])[mob.length] ?? (this.pool[mob.length] = { look: new THREE.Quaternion(), tilt: 0 });
      Object.assign(o, { x, y, z, yaw, reach, bow, size, id });
      o.look.setFromEuler(_e.set(nod + 0.1 * Math.sin(T * 5 + id * 30), yaw + 0.3 * Math.sin(T * 3 + id * 20), 0.15 * Math.sin(T * 4 + id * 9), 'YXZ'));
      mob.push(o);
    };
    const inside = (z) => z > z0 + 0.4 && z < z1 - 0.4;
    // running for it
    RUNS.forEach(([x, way, v, late, many], n) => {
      const at = (behind) => mod(T * v + late * 1.7 - behind, z1 - z0 + 12) - 6;
      const place = (behind) => (way > 0 ? z0 + at(behind) : z1 - at(behind));
      const yaw = way > 0 ? 0 : Math.PI;
      const z = place(0);
      if (inside(z)) men.put(x + 0.25 * Math.sin(T * 2 + n), 0.08, z, yaw, (m) => m.run(T * 11 + n * 2, 1.2), { tip: 0.12 });
      for (let k = 0; k < many; k++) { const q = place(1.7 + k * 1.1); if (inside(q)) one(x + (k % 2 ? 0.6 : -0.5) + 0.2 * Math.sin(T * 3 + k), 0.08 + 0.12 * Math.abs(Math.sin(T * 9 + k)), q, yaw, 0.25 + 0.2 * Math.sin(T * 8 + k), 0.18); }
      const r = this.runners[n];
      const q = place(6);
      (r.root.visible = inside(q)), r.root.position.set(x + 0.4, 0.08, q), (r.root.rotation.y = yaw), (r.gait.value = 1);
      const f = this.franks[n];
      if (!f) return;
      const e = place(8);
      f.root.visible = inside(e), f.root.position.set(x - 0.3, 0.08, e), (f.root.rotation.y = yaw);
      if (f.root.visible) f.locomote(v), f.update(dt);
    });
    // on the tables: down it comes, and down it comes
    TABLES.forEach(([x, z], n) => {
      const t = mod(T + n * 0.37, 1.1);
      const down = soft(t / 0.16) * (1 - soft((t - 0.35) / 0.5));
      men.put(x, 1.12, z + 0.9, Math.PI, (m) => m.flail(T * 1.3 + n * 3, 1), { tip: -Math.PI / 2 });
      const b = this.bearers[n];
      b.root.position.set(x - 1.1, 0.08, z), b.root.rotation.set(0.1 + 0.5 * down, Math.PI / 2, 0, 'YXZ'), (b.sway.value = 0.4 * down);
      one(x + 0.2, 0.08, z - 1.6, 0, 0.1), one(x + 0.2, 0.08, z + 1.7, Math.PI, 0.1);
      spots.push([x, 1.2, z, t - 0.12, 1]);
    });
    // down, and they're all over him; with a Frank in there as well
    HEAPS.forEach(([x, z], n) => {
      men.put(x, 0.24, z + 0.8, Math.PI, (m) => m.flail(T * 1.5 + n * 5, 1.1), { tip: -Math.PI / 2, roll: 0.2 * Math.sin(T * 6 + n) });
      for (let k = 0; k < 4; k++) { const a = k * 1.35 + n; one(x + 1.05 * Math.sin(a), 0.08, z + 1.05 * Math.cos(a), a + Math.PI, 0.2 + 0.5 * Math.abs(Math.sin(T * 7 + k * 2 + n)), 0.45 + 0.15 * Math.sin(T * 7 + k), 0.5); }
      spots.push([x, 0.5, z, mod(T * 1.2 + n * 0.4, 0.9), 0.8]);
      const f = this.franks[4 + n];
      if (!f) return;
      f.root.visible = true, f.root.position.set(x + 1.5, 0.08, z - 0.7), (f.root.rotation.y = -1.1);
      if (!f.moving) f.play('Claw', 1.1);
      f.update(dt);
    });
    // off by the feet, through the way on
    for (const n of [0, 1]) {
      const x = -7 - mod(T * 1.5 + n * 10, 20);
      const z = n ? 16.9 : 18.8;
      men.put(x, 0.22, z, Math.PI / 2, (m) => m.flail(T * 1.2 + n * 7, 1), { tip: -Math.PI / 2, size: soft((-7 - x) / 0.6) });
      one(x - 2.1, 0.08, z - 0.3, Math.PI / 2, 0.1, 0.35), one(x - 2.1, 0.08, z + 0.4, Math.PI / 2, 0.1, 0.3);
    }
    // over the rail
    for (const n of [0, 1, 2]) {
      const t = mod(T + n * 1.9, 5.7);
      const z = [10, 21, 28][n] + 0.5 * n;
      const fly = clamp((t - 1.2) / 1.45);
      const over = soft((t - 0.6) / 0.5);
      const x = t < 1.2 ? x0 + 2.4 + 0.6 * over : x0 + 3 + 6.4 * fly;
      const y = t < 1.2 ? 4.35 + 0.8 * over : 5.15 + 3.4 * fly - 8.3 * fly * fly;
      if (t < 5) men.put(x, y, z, Math.PI / 2, (m) => (t < 2.7 ? m.flail(T * 1.8 + n, 1.2) : m.pose([[0.3, 1.4, 0.4], [2.6, 0.9, 0.3]], [[0.2, 0.5, 0.9], [0, 0.4, 0.3]], [0.5, 0.8])), { tip: t < 1.2 ? 0.4 * over : t < 2.65 ? 0.4 + 5 * fly : -Math.PI / 2, size: 1 - soft((t - 4.6) / 0.35) });
      one(x0 + 1.8, 4.3, z - 0.5, Math.PI / 2, 0.8 * over), one(x0 + 1.8, 4.3, z + 0.5, Math.PI / 2, 0.8 * over);
      spots.push([x0 + 9.4, 0.15, z, t - 2.65, 1.4]);
    }
    // the rest of them, that are only pleased about it
    for (let k = 0; k < 9; k++) one(x0 + 2.4, 4.3 + 0.16 * Math.abs(Math.sin(T * 4 + k)), 3.5 + k * 3.4, Math.PI / 2, 0.75 + 0.25 * Math.sin(T * 5 + k * 2), 0, -0.4);
    this.carver.root.position.set(-23, 0.08, 14.5 + 2 * Math.sin(T * 0.35)), (this.carver.root.rotation.y = Math.PI / 2 + 0.35 * Math.sin(T * 0.7)), (this.carver.sway.value = 0.6 * Math.sin(T * 2.4));
    this.watcher.root.position.set(-20 + 3.5 * Math.cos(T * 0.5), 6.6 + 0.5 * Math.sin(T * 1.3), 17 + 10 * Math.sin(T * 0.5)), this.watcher.root.lookAt(-14, 0, 18 + 5 * Math.sin(T * 0.9)), this.watcher.root.rotateZ(T * 0.4);
    men.end();
    devoted.blaze.value = 1;
    devoted.draw(mob, T, eye);
    // --- what's flying about
    for (let i = 0; i < DROPS; i++) {
      const [x, y, z, t0, k] = spots[i % spots.length];
      const t = t0 - 0.1 * some(i, 21);
      const [a, v] = [some(i, 22) * 6.283, k * (0.6 + 1.6 * some(i, 23))];
      const h = y + (1.4 + 2.2 * some(i, 25)) * k * t - 4 * t * t;
      const s = t > 0 && t < 1.6 ? (0.03 + 0.06 * some(i, 26) ** 2) * k : 0;
      this.drops.setMatrixAt(i, _m.compose(_v.set(x + Math.cos(a) * v * t, Math.max(0.1, h), z + Math.sin(a) * v * t), _q.identity(), _s.set(s, h > 0.1 ? s * 1.6 : s * 0.3, s)));
    }
    this.drops.instanceMatrix.needsUpdate = true;
    // (three fires; and every so often something goes up: once a time round, right in front of the glass)
    const round = mod(T - from, CYCLE);
    const bang = round > CYCLE - BOOM ? round - (CYCLE - BOOM) : T > from + 1 ? round + BOOM : 9;
    const far = mod(T, 4.3);
    const spot = Math.floor(T / 4.3);
    const [fx, fz] = [-13 - 9 * some(spot, 81), 6 + 24 * some(spot, 82)];
    for (let i = 0; i < FIRE; i++) {
      let [x, y, z, s, hot] = [0, 0, 0, 0, 0];
      if (i < 26) {
        const k = clamp(bang / 1.5);
        const a = i * 2.4;
        const d = (0.5 + 1.9 * some(i, 31)) * (1 - (1 - Math.min(1, bang / 0.4)) ** 2);
        (x = -4.75 - 0.5 * some(i, 33)), (z = 17.95 + Math.cos(a) * d), (y = 1.7 + Math.sin(a) * d * 0.75 + k * 1.2), (s = (0.75 + 0.5 * some(i, 32)) * soft(bang / 0.25) * (1 - soft((bang - 0.75) / 0.75))), (hot = 1 - bang / 0.8);
      } else if (i < 48) {
        const a = i * 2.4;
        const d = 2.6 * (0.3 + some(i, 34)) * (1 - (1 - Math.min(1, far / 0.5)) ** 2);
        (x = fx + Math.cos(a) * d), (z = fz + Math.sin(a) * d), (y = 0.8 + 2.2 * some(i, 35) * Math.min(1, far) + far), (s = 0.9 * soft(far / 0.15) * (1 - soft((far - 0.5) / 0.9))), (hot = 1 - far / 0.9);
      } else {
        const n = i % 3;
        const t = mod(T * (0.7 + 0.5 * some(i, 36)) + some(i, 37), 1);
        (x = [-18, -10.5, -24][n] + 1.3 * (some(i, 38) - 0.5)), (z = [30, 5, 8.5][n] + 1.3 * (some(i, 39) - 0.5)), (y = 0.2 + 2.8 * t), (s = 0.5 * (1 - t) * Math.min(1, t * 6)), (hot = 1 - t);
      }
      this.fire.setMatrixAt(i, _m.compose(_v.set(x, y, z), _q.setFromEuler(_e.set(i, T + i, 0)), _s.setScalar(Math.max(0, s))));
      this.fire.setColorAt(i, hot > 0.75 ? _c.set(0xffe9a8) : hot > 0.45 ? _c.set(0xff9428) : hot > 0.15 ? _c.set(0xb83a10) : _c.set(0x231d1c));
    }
    this.fire.instanceMatrix.needsUpdate = this.fire.instanceColor.needsUpdate = true;
    // (and what's left of the wiring)
    for (let i = 0; i < SPARKS; i++) {
      const n = i % 3;
      const t = mod(T * 1.4 + some(i, 51) * 0.5, 1.1);
      const lit = Math.sin(T * 2.3 + n * 2.1) > -0.2 ? 1 : 0;
      const a = some(i, 52) * 6.283;
      this.sparks.setMatrixAt(i, _m.compose(_v.set([-7.4, -13, -20][n] + Math.cos(a) * t * 1.4, 7.6 - 0.6 * t - 4.4 * t * t, [14.8, 25, 11][n] + Math.sin(a) * t * 1.4), _q.setFromEuler(_e.set(1.2, a, 0)), _s.setScalar(lit * (1 - t / 1.1))));
    }
    this.sparks.instanceMatrix.needsUpdate = true;
    // --- the lights: an alarm going round, and the mains going
    this.red.forEach((o, n) => (o.k = 0.15 + 1.2 * Math.max(0, Math.sin(T * 4.2 + n * 2.4)) ** 2));
    this.white.k = Math.sin(T * 31) * Math.sin(T * 7.3) > 0.72 ? 0.25 : 1 + 1.5 * Math.max(0, 1 - bang / 0.5);
    this.mains.forEach((o, n) => (o.k = Math.sin(T * (23 + n * 6)) * Math.sin(T * (3.1 + n)) > 0.62 ? 0.15 : 1));
    if (this.smear) this.smear.visible = T > from + 7.6;
    // the three at the glass
    const { scenery } = this.game;
    scenery?.lend?.(this.glass), scenery?.again?.(mix(0.6, 1, clamp(T - from)) + (T < from ? 0 : round), time, dt);
    if (this.booms !== undefined && this.booms !== Math.floor((T - from + BOOM) / CYCLE)) this.noise('grenade', 0.55, 0.6), this.noise('thunder', 0.4, 0.7);
    this.booms = Math.floor((T - from + BOOM) / CYCLE);
    // (through the glass, and not over anybody who's talking: a scream, something breaking, a Frank)
    if ((this.next -= dt) > 0) return;
    this.next = 0.35 + 0.9 * Math.random();
    const [name, level, rate] = NOISES[Math.floor(Math.random() * NOISES.length)];
    this.noise(name, level, rate * (0.85 + 0.3 * Math.random()));
  }
  next = 0;
  noise(name, level, rate) {
    const { sound, camera } = this.game;
    const near = clamp(1 - Math.hypot(camera.position.x + 3.4, camera.position.z - 17.95) / 22);
    if (near <= 0) return;
    sound.place?.(-6, 17.95), sound.sfx(name, level * (0.3 + 0.7 * near), 0, rate), sound.place?.(null);
  }
}
// [what, how loud, how high]. Lower than they'd be, for the wall in between
const NOISES = [['scream', 0.4, 0.8], ['scream', 0.3, 1], ['hurt', 0.35, 0.6], ['frankGo', 0.4, 0.7], ['frankIdle', 0.35, 0.7], ['boxBreak', 0.4, 0.6], ['splat', 0.4, 0.6], ['clang', 0.25, 0.5], ['sdLand', 0.4, 0.6], ['squirt', 0.3, 0.5]];
const [_v, _s, _q, _m, _e, _c] = [V(0, 0, 0), V(1, 1, 1), new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Euler(), new THREE.Color()];
