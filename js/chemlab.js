// Level 2's chemistry lab as the player sees it (three.js), for lab.js: long benches of glassware with a way round each, the
// stand the concoction brews on, and the sealed door it eats through a bit more with every one you pour. Where everything is:
// level2.js CHEM. The rules: chem.js.

import * as THREE from 'three';
import { CHEM, LABS, UP, WARD } from './level2.js';
import { Bits } from './office.js';
import { worldBox } from './scenery.js';
import { Goo, mood } from './goo.js';
import { switches } from './chem.js';
import { layTheToast } from './chemtoast.js';

let seed = 5;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export class ChemLab {
  constructor(lab) {
    this.lab = lab;
    this.game = lab.game;
    this.root = new THREE.Group();
    lab.root.add(this.root);
    this.paint = this.game.lambert({ vertexColors: true, side: THREE.DoubleSide });
    seed = 5;
    this.build();
    // (the concoction, its smoke and its bang: in the reactor hall too, so not part of the room)
    this.fx = new THREE.Group();
    lab.root.add(this.fx);
    this.goo = new Goo(1.05);
    this.fx.add(this.goo.root);
    this.buildSwitches();
    const puff = new THREE.MeshBasicMaterial({ map: lab.puff, color: 0x9dff6a, transparent: true, opacity: 0.4, depthWrite: false });
    this.smoke = Array.from({ length: 14 }, () => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), puff);
      m.visible = false;
      this.fx.add(m);
      return m;
    });
    this.root.visible = false;
  }

  slab(name, x0, x1, y0, y1, z0, z1, s = 2.4) {
    const m = new THREE.Mesh(worldBox({ x: x0, y: y0, z: z0 }, { x: x1, y: y1, z: z1 }, s), this.lab.mat(name));
    this.root.add(m);
    return m;
  }

  build() {
    const K = CHEM;
    const top = WARD.top;
    const far = LABS.z0;
    this.slab('wardfloor', K.x0, K.x1, UP - 0.06, UP, far, K.z1 + 0.35);
    this.slab('slab', K.x0, K.x1, top, top + 0.1, far, K.z1, 3);
    for (const [a, b] of [[K.x0 - 0.2, K.x0], [K.x1, K.x1 + 0.2]]) {
      this.slab('tiles', a, b, UP, UP + 2.2, far, K.z1);
      this.slab('slab', a, b, UP + 2.2, top, far, K.z1, 3);
    }
    for (const [a, b] of [[K.x0, K.door - 1.6], [K.door + 1.6, K.x1]]) {
      this.slab('tiles', a, b, UP, UP + 2.2, K.z0 - 0.4, K.z0);
      this.slab('slab', a, b, UP + 2.2, top, K.z0 - 0.4, K.z0, 3);
    }
    this.slab('slab', K.door - 1.6, K.door + 1.6, UP + 3.1, top, K.z0 - 0.4, K.z0, 3);
    // (and through it, a passage to the reactor hall)
    for (const e of [-1, 1]) this.slab('tiles', K.door + e * 1.6 - (e < 0 ? 0.2 : 0), K.door + e * 1.6 + (e > 0 ? 0.2 : 0), UP, UP + 3.1, far, K.z0 - 0.4);
    this.slab('slab', K.door - 1.6, K.door + 1.6, UP + 3.1, UP + 3.2, far, K.z0 - 0.4);
    const b = new Bits();
    // the benches: steel legs, a worn wooden front with drawers, a black top, a gantry of shelves, and glass everywhere
    for (const [x0, x1, z] of K.benches) {
      const d = K.bench.deep / 2;
      b.box(x0, x1, UP + 0.9, UP + 0.98, z - d, z + d, '#cfc6b6').box(x0 + 0.05, x1 - 0.05, UP + 0.12, UP + 0.9, z - d + 0.08, z + d - 0.08, '#6d5a45');
      for (let x = x0 + 0.3; x < x1 - 0.6; x += 0.9) for (const s of [-1, 1]) {
        const f = z + s * (d - 0.075);
        b.box(x, x + 0.8, UP + 0.62, UP + 0.86, f - 0.01, f + 0.01, rnd() < 0.15 ? '#241d17' : '#80694f').box(x, x + 0.8, UP + 0.16, UP + 0.58, f - 0.01, f + 0.01, '#76614a').box(x + 0.3, x + 0.5, UP + 0.72, UP + 0.76, f - 0.03, f + 0.03, '#b8bfbe');
      }
      // (as high as you can't climb)
      for (let x = x0 + 0.2; x <= x1; x += 2.4) b.bar(V(Math.min(x, x1 - 0.1), UP + 0.98, z), V(Math.min(x, x1 - 0.1), UP + K.bench.h, z), 0.03, '#8a9596');
      b.box(x0 + 0.1, x1 - 0.1, UP + K.bench.h - 0.04, UP + K.bench.h, z - 0.22, z + 0.22, '#59666b');
      for (let x = x0 + 0.35; x < x1 - 0.3; x += 0.28 + rnd() * 0.5) {
        const s = rnd() < 0.5 ? -1 : 1;
        this.glass(b, x, UP + 1.03, z + s * (0.32 + rnd() * 0.2));
        if (rnd() < 0.6) this.glass(b, x + 0.1, UP + K.bench.h, z + (rnd() - 0.5) * 0.2, 0.7);
      }
    }
    // broken glass and spills on the floor, green and brown; petals, as everywhere
    for (let n = 0; n < 160; n++) b.add(new THREE.CircleGeometry(0.03 + rnd() * 0.05, 3).rotateX(-Math.PI / 2).rotateY(rnd() * 6).translate(K.x0 + rnd() * 28, UP + 0.015, K.z1 - 1 - rnd() * 43), ['#cfe9df', '#a8c8bc', '#d088a0', '#e8d0d8'][n % 4]);
    for (let n = 0; n < 16; n++) b.add(new THREE.CircleGeometry(0.4 + rnd() * 0.8, 9).rotateX(-Math.PI / 2).translate(K.x0 + 1 + rnd() * 26, UP + 0.008 + n * 0.0006, K.z1 - 3 - rnd() * 40), n % 3 ? '#2f3a22' : '#5d7a2a');
    // cupboards along the walls, a fume hood or two, a shower nobody got to in time
    for (const [x, s] of [[K.x0, 1], [K.x1, -1]]) for (const z of [-151, -160.6, -169, -177, -185.6]) {
      b.box(x, x + s * 0.5, UP, UP + 2, z - 1.3, z + 1.3, '#4d6166');
      for (const e of [-0.65, 0.65]) b.box(x + s * 0.5, x + s * 0.53, UP + 0.1, UP + 1.9, z + e - 0.6, z + e + 0.6, '#9db4b0');
      b.box(x, x + s * 0.52, UP + 2, UP + 2.08, z - 1.35, z + 1.35, '#39474b');
    }
    // the stand: a rusty table, a burner, a coil and a dripping tap over it
    const S = K.stand;
    b.box(S.x - 0.45, S.x + 0.45, UP + 0.86, UP + 0.95, S.z - 0.45, S.z + 0.45, '#7a4a2a');
    for (const x of [-0.38, 0.38]) for (const z of [-0.38, 0.38]) b.box(S.x + x - 0.04, S.x + x + 0.04, UP, UP + 0.88, S.z + z - 0.04, S.z + z + 0.04, '#5a4636');
    b.add(new THREE.CylinderGeometry(0.2, 0.24, 0.08, 10).translate(S.x, UP + 0.99, S.z), '#30383a');
    b.bar(V(S.x - 0.42, UP + 0.9, S.z), V(S.x - 0.42, UP + 2.5, S.z), 0.035, '#8a9596').bar(V(S.x - 0.42, UP + 2.4, S.z), V(S.x, UP + 2.4, S.z), 0.03, '#8a9596');
    for (let k = 0; k < 5; k++) b.add(new THREE.TorusGeometry(0.16, 0.025, 5, 12).rotateX(Math.PI / 2).translate(S.x, UP + 1.9 + k * 0.09, S.z), '#b06a35');
    b.add(new THREE.CylinderGeometry(0.34, 0.2, 0.5, 10).translate(S.x, UP + 2.75, S.z), '#6f7f82').bar(V(S.x, UP + 3, S.z), V(S.x, top, S.z), 0.08, '#6f7f82');
    // stripes round it, and in front of the door
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      b.add(new THREE.RingGeometry(1.5, 1.72, 3, 1, a, Math.PI / 8).rotateX(-Math.PI / 2).translate(S.x, UP + 0.02, S.z), k % 2 ? '#14171a' : '#a6d934');
    }
    for (let k = 0; k < 12; k++) b.box(K.door - 1.8 + k * 0.3, K.door - 1.5 + k * 0.3, UP, UP + 0.02, K.z0 + 1.7, K.z0 + 1.95, k % 2 ? '#14171a' : '#a6d934');
    // the frame of the way out, and the wall you can see through it once it's gone
    for (const e of [-1, 1]) b.box(K.door + e * 1.6 - 0.12, K.door + e * 1.6 + 0.12, UP, UP + 3.2, K.z0 - 0.45, K.z0 + 0.08, '#7a4a2a');
    b.box(K.door - 1.72, K.door + 1.72, UP + 3.1, UP + 3.3, K.z0 - 0.45, K.z0 + 0.08, '#7a4a2a');
    // pipes and strip lights along the ceiling
    for (const [x, c] of [[3, '#5a4c40'], [3.4, '#3f5a52'], [24.6, '#5a4c40']]) b.bar(V(x, top - 0.2, K.z0), V(x, top - 0.2, K.z1), 0.09, c);
    const lit = new Bits();
    const flat = new Bits();
    layTheToast({ b, lit, flat, root: this.root });
    this.inParts(b);
    // (drawn as if nearer than the floor, or it comes through: as the office's runner)
    this.root.add(flat.mesh(this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })));
    for (const z of K.bands) for (const x of [7, 20]) if ((x + z) % 2.2 > 0.5) lit.box(x - 1.1, x + 1.1, top - 0.14, top - 0.08, z - 0.12, z + 0.12, '#e6f4dc');
    this.root.add(lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true })));

    // the door: steel, and across it the bars he's put up, with a bow on each. One melts every time
    this.door = new THREE.Group();
    this.door.add(new THREE.Mesh(worldBox({ x: K.door - 1.6, y: UP, z: K.z0 - 0.3 }, { x: K.door + 1.6, y: UP + 3.1, z: K.z0 - 0.1 }, 1.3), this.lab.mat('steel')));
    this.bars = [0, 1, 2, 3].map((n) => {
      const g = new THREE.Group();
      const c = new Bits();
      c.box(-1.95, 1.95, -0.15, 0.15, -0.09, 0.09, '#4a5358').box(-1.95, 1.95, -0.05, 0.05, 0.09, 0.115, '#6d787d');
      for (const x of [-1.8, -1.2, 1.2, 1.8]) c.add(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 6).rotateX(Math.PI / 2).translate(x, 0, 0.12), '#a8b2b4');
      for (const e of [-1, 1]) c.add(new THREE.ConeGeometry(0.16, 0.34, 4).rotateZ((e * Math.PI) / 2).translate(e * 0.16, 0, 0.14), '#c8324e').add(new THREE.BoxGeometry(0.07, 0.42, 0.02).rotateZ(e * 0.3).translate(e * 0.1, -0.26, 0.13), '#a3202c');
      g.add(c.mesh(this.paint));
      const goo = new THREE.Group();
      for (let k = 0; k < 9; k++) {
        const l = 0.12 + 0.3 * rnd();
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.3 + 0.2 * rnd(), l, 0.04), new THREE.MeshBasicMaterial({ color: k % 3 ? 0x9dff3a : 0x6fc424 }));
        m.position.set(-1.7 + k * 0.42, 0.12 - l / 2, 0.14);
        goo.add(m);
      }
      goo.visible = false;
      g.add(goo);
      g.userData.goo = goo;
      g.userData.n = n;
      this.root.add(g);
      return g;
    });
    this.root.add(this.door);
  }

  // In lengths of the room, so what's behind you or lost in the murk isn't drawn
  inParts(b) {
    const parts = new Map();
    for (let i = 0; i < b.p.length; i += 9) {
      const n = Math.floor((b.p[i + 2] + b.p[i + 5] + b.p[i + 8]) / 3 / 9) * 2 + (b.p[i] > 13.5 ? 1 : 0);
      if (!parts.has(n)) parts.set(n, new Bits());
      const o = parts.get(n);
      for (let k = 0; k < 9; k++) o.p.push(b.p[i + k]), o.c.push(b.c[i + k]);
    }
    for (const o of parts.values()) this.root.add(o.mesh(this.paint));
  }

  // Something made of glass, with something in it: a flask, a beaker, a rack of tubes, a retort
  glass(b, x, y, z, s = 1) {
    const kind = Math.floor(rnd() * 5);
    const in_ = ['#7fb83a', '#c86a3a', '#4a8fb0', '#b04a78', '#d8c25a', '#5a4a3a'][Math.floor(rnd() * 6)];
    const g = '#b9d8d2';
    if (kind === 0) b.add(new THREE.CylinderGeometry(0.03 * s, 0.11 * s, 0.2 * s, 6, 1, true).translate(x, y + 0.1 * s, z), in_).add(new THREE.CylinderGeometry(0.03 * s, 0.03 * s, 0.1 * s, 6).translate(x, y + 0.24 * s, z), g);
    else if (kind === 1) b.add(new THREE.CylinderGeometry(0.08 * s, 0.08 * s, 0.1 * s, 8).translate(x, y + 0.05 * s, z), in_).add(new THREE.CylinderGeometry(0.085 * s, 0.085 * s, 0.07 * s, 8, 1, true).translate(x, y + 0.135 * s, z), g);
    else if (kind === 2) {
      b.box(x - 0.16 * s, x + 0.16 * s, y, y + 0.05 * s, z - 0.04, z + 0.04, '#8a6a45');
      for (let k = 0; k < 5; k++) b.add(new THREE.CylinderGeometry(0.018 * s, 0.018 * s, 0.2 * s, 3, 1, true).translate(x + (-0.12 + k * 0.06) * s, y + 0.13 * s, z), k % 2 ? in_ : g);
    } else if (kind === 3) b.add(new THREE.SphereGeometry(0.1 * s, 6, 4).translate(x, y + 0.12 * s, z), in_).add(new THREE.CylinderGeometry(0.02, 0.03, 0.26 * s, 5).rotateZ(1).translate(x + 0.14 * s, y + 0.22 * s, z), g);
    else b.add(new THREE.CylinderGeometry(0.05 * s, 0.1 * s, 0.2 * s, 7).rotateZ(1.5).translate(x, y + 0.07, z), g);
  }

  // The switches: a post for each of you, a lever, a tank of something over it, and a hose to the stand
  buildSwitches() {
    this.switches = Array.from({ length: 16 }, (_, k) => {
      const g = new THREE.Group();
      const b = new Bits();
      b.box(-0.16, 0.16, 0, 0.05, -0.16, 0.16, '#30383a').box(-0.07, 0.07, 0.05, 0.98, -0.07, 0.07, '#7f878a').box(-0.17, 0.17, 0.86, 1.1, -0.11, 0.11, '#d9a81e').box(-0.13, 0.13, 0.9, 1.06, -0.125, -0.1, '#23282a');
      // (the tank's beside the post, below your eyes: over it, it was all you could see)
      b.add(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 9).translate(-0.24, 0.22, 0), '#5a6468').add(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 9).translate(-0.24, 0.8, 0), '#5a6468').box(-0.12, -0.05, 0.46, 0.54, -0.03, 0.03, '#7f878a');
      const post = b.mesh(this.paint);
      const color = [0xff6f9a, 0x6fd3ff, 0xffd23a, 0xb98aff][k % 4];
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.54, 9).translate(0, 0.27, 0), new THREE.MeshBasicMaterial({ color }));
      tank.position.set(-0.24, 0.24, 0);
      const lever = new THREE.Group();
      lever.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.05).translate(0, 0.17, 0), new THREE.MeshBasicMaterial({ color: 0xb8bfbe })), new THREE.Mesh(new THREE.IcosahedronGeometry(0.075, 0).translate(0, 0.36, 0), new THREE.MeshBasicMaterial({ color: 0xd8242e })));
      lever.position.set(0, 1, -0.13);
      const lamp = new THREE.Mesh(new THREE.IcosahedronGeometry(0.06, 0), new THREE.MeshBasicMaterial({ color: 0x3a1010 }));
      lamp.position.set(0.12, 1.16, -0.05);
      // (the hose lies along the floor to the stand, and what's going down it)
      const long = CHEM.ring - 0.5;
      const hose = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, long).translate(0, 0.05, -long / 2 - 0.1), new THREE.MeshBasicMaterial({ color: 0x2a3336 }));
      const blobs = [0, 1, 2, 3, 4].map(() => new THREE.Mesh(new THREE.IcosahedronGeometry(0.075, 0), new THREE.MeshBasicMaterial({ color })));
      g.add(post, tank, lever, lamp, hose, ...blobs);
      Object.assign(g.userData, { tank, lever, lamp, blobs, long, k: 0 });
      g.visible = false;
      this.root.add(g);
      return g;
    });
  }
  updateSwitches(cm, time, dt) {
    const n = cm && !cm.o ? cm.sw?.length || this.many || 0 : 0;
    if (cm?.sw?.length) this.many = cm.sw.length;
    const at = n ? switches(n) : [];
    this.switches.forEach((g, k) => {
      g.visible = k < n;
      if (!g.visible) return;
      const o = g.userData;
      const [x, z] = at[k];
      g.position.set(x, UP, z);
      g.rotation.y = Math.atan2(x - CHEM.stand.x, z - CHEM.stand.z); // (you stand outside it, facing in)
      const on = cm.a === 0 && cm.sw[k];
      const all = cm.a === 0 && cm.sw.every(Boolean);
      o.k += ((on ? 1 : 0) - o.k) * Math.min(1, dt * 14);
      o.lever.rotation.x = 0.6 - 1.7 * o.k;
      o.lamp.material.color.setHex(on ? 0x6dff5a : cm.a === 0 && Math.sin(time * 6 + k) > 0 ? 0xff3a2a : 0x3a1010);
      o.tank.scale.y = cm.a === 0 ? 1 - 0.8 * cm.b : 0.2 + 0.8 * Math.min(1, cm.p / 9 + 0.5);
      o.blobs.forEach((b, i) => {
        b.visible = Boolean(all);
        const t = (time * 1.7 + i / 5) % 1;
        b.position.set(0, 0.1, -0.1 - o.long * t);
      });
    });
  }

  event(e) {
    if (e.k === 'poured') this.eaten = { n: e.n - 1, t: this.game.time };
    if (e.k === 'melted') this.gone = this.game.time;
    if (e.k === 'chemboom') this.bang = { x: e.x, y: e.y, z: e.z, t: this.game.time };
  }

  update(cm, time, dt, eye) {
    this.fx.visible = eye.z < WARD.z0 + 4 - 60;
    this.root.visible = this.fx.visible && eye.z > LABS.z0 - 0.5;
    if (!this.fx.visible) return;
    if (this.root.visible) this.updateSwitches(cm, time, dt);
    // the bars: as many as it takes. The one it's just been poured on sags, runs, and it's gone
    const need = cm?.n ?? 3;
    this.bars.forEach((g, n) => {
      const since = this.eaten?.n === n ? time - this.eaten.t : 99;
      const k = cm && n < cm.p ? Math.min(1, since / 2.2) : 0;
      g.visible = n < need && k < 1;
      if (!g.visible) return;
      g.position.set(CHEM.door, UP + 0.55 + ((need - 1 - n) * 2.1) / Math.max(1, need - 1) - 0.5 * k * k, CHEM.z0 + 0.14);
      g.rotation.z = (n % 2 ? -1 : 1) * (0.07 + 0.25 * k * k);
      g.scale.y = 1 - 0.9 * k * k;
      g.userData.goo.visible = k > 0;
    });
    // and then it goes up
    const k = cm?.o ? Math.min(1, (this.gone === undefined ? 9 : Math.max(0, time - this.gone - 1.4)) / 1.2) : 0;
    this.door.visible = k < 1;
    this.door.position.y = 3.1 * k;
    const at = cm?.at;
    const mine = cm?.h && cm.h === this.game.net?.myId && !this.game.obs;
    this.goo.root.visible = Boolean(at) && !mine;
    let hot = 0;
    if (at) {
      const left = cm.a === 2 ? cm.f : Infinity;
      hot = left > 8 ? 0 : 1 - left / 8;
      const how = mood(cm.a, left, Math.hypot(eye.x - at[0], eye.z - at[2]) < 4);
      const g = this.goo.root;
      if (this.goo.update(how, left, time) && !mine && Math.hypot(eye.x - at[0], eye.z - at[2]) < 16) this.voice(how, 0.5);
      g.position.lerp(_v.set(at[0], at[1] - (cm.a === 1 ? 0 : 0.35), at[2]), this.seen ? 1 - Math.exp(-22 * dt) : 1);
      // (it always looks at you. In the air it's head over heels)
      g.rotation.set(cm.a === 3 ? time * 8 : 0, Math.atan2(eye.x - g.position.x, eye.z - g.position.z), 0);
    }
    this.seen = Boolean(at);
    // smoke off it, off the stand while there's one on the way, and off the door
    const from = at ? [at[0], at[1] + 0.5, at[2]] : cm && !cm.o && this.root.visible ? [CHEM.stand.x, UP + 1.3, CHEM.stand.z] : null;
    const boom = this.bang && time - this.bang.t < 1.1 ? this.bang : null;
    this.smoke.forEach((m, n) => {
      const o = boom ? [boom.x, boom.y, boom.z] : from;
      m.visible = Boolean(o) && !(mine && !boom);
      if (!m.visible) return;
      const t = boom ? (time - boom.t) / 1.1 : (time * (0.5 + hot) + n / 14) % 1;
      const a = n * 2.4;
      const r = boom ? 4 * Math.sqrt(t) : 0.1 + 0.3 * t;
      m.position.set(o[0] + Math.cos(a) * r, o[1] + (boom ? 1.6 * t * (n % 3) : 1.1 * t), o[2] + Math.sin(a) * r);
      m.scale.setScalar(boom ? 1.2 + 3 * t : (0.15 + 0.5 * t) * (1 - t * 0.6));
      m.quaternion.copy(this.game.camera.quaternion);
    });
  }

  // It's got a voice, too
  voice(how, loud) {
    const [name, rate] = { peek: ['sdGrope', 2], smug: ['sdGloat', 1.9], giggly: ['sdSlurp', 2.1], worried: ['sdGag', 1.9], angry: ['sdRear', 1.7], screaming: ['scream', 1.6], whee: ['sdGloat', 2.4] }[how] ?? [];
    if (name) this.game.sound.sfx(name, loud, 0, rate);
  }

  // Its light: cold and green, a lamp or two over the benches, and whatever that flask's doing
  light(L, cm, time, eye) {
    const put = (l, color, power, far, x, y, z) => {
      l.color.set(color);
      l.intensity = power;
      l.distance = far;
      l.position.set(x, y, z);
    };
    const near = [...CHEM.bands].sort((a, b) => Math.abs(a - eye.z) - Math.abs(b - eye.z));
    const flick = Math.sin(time * 19) * Math.sin(time * 5.3) > 0.5 ? 0.45 : 1;
    put(L[0], 0xffe6c4, 26, 15, 6.5, UP + 3, near[0]);
    put(L[1], 0xffe0b0, 26 * flick, 15, 20.5, UP + 3, near[0]);
    put(L[2], 0xd8ecd0, 22, 15, 13.5, UP + 3, near[1]);
    put(L[3], 0xffd8a8, 20, 14, near[1] % 2 ? 22 : 5, UP + 3, near[1]);
    put(L[4], 0x8fe05a, 16 + 4 * Math.sin(time * 3), 10, CHEM.stand.x, UP + 2.2, CHEM.stand.z);
    put(L[5], cm?.o ? 0xffe2b8 : 0x8fe05a, 14 + 4 * Math.sin(time * 2.2), 11, CHEM.door, UP + 2.3, CHEM.z0 + 1.6);
    const at = cm?.at;
    if (at) put(L[6], 0x9dff3a, 9 + (cm.a === 2 ? 14 * (1 - cm.f / 8) * (0.5 + 0.5 * Math.sin(time * (6 + 22 * (1 - cm.f / 8)))) : 0), 8, at[0], at[1] + 0.5, at[2]);
    else L[6].intensity = 0;
  }
}
const _v = new THREE.Vector3();
