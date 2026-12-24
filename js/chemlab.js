// Level 2's chemistry lab as the player sees it (three.js), for lab.js: long benches of glassware with a way round each, the
// stand the concoction brews on, and the sealed door it eats through a bit more with every one you pour. Where everything is:
// level2.js CHEM. The rules: chem.js.

import * as THREE from 'three';
import { CHEM, LABS, UP, WARD } from './level2.js';
import { Bits } from './office.js';
import { worldBox } from './scenery.js';
import { layTheToast } from './chemtoast.js';

let seed = 5;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const GREEN = 0x9dff3a;

// A flask of it: a cone of thick glass, a neck, a cork, and the stuff itself, which glows
export function flask(size = 1) {
  const g = new THREE.Group();
  const stuff = new THREE.MeshBasicMaterial({ color: GREEN, fog: false });
  const glass = new THREE.MeshBasicMaterial({ color: 0xcff5dc, transparent: true, opacity: 0.32, depthWrite: false });
  const cork = new THREE.MeshBasicMaterial({ color: 0x8a6238 });
  const add = (geo, m, y) => {
    const o = new THREE.Mesh(geo, m);
    o.position.y = y;
    g.add(o);
    return o;
  };
  add(new THREE.CylinderGeometry(0.07, 0.15, 0.17, 9), stuff, 0.09);
  add(new THREE.CylinderGeometry(0.05, 0.18, 0.27, 9), glass, 0.135);
  add(new THREE.CylinderGeometry(0.05, 0.05, 0.13, 8), glass, 0.33);
  add(new THREE.CylinderGeometry(0.056, 0.046, 0.06, 8), cork, 0.42);
  g.userData.stuff = stuff;
  g.userData.bubbles = [0, 1, 2, 3].map((n) => add(new THREE.IcosahedronGeometry(0.02, 0), new THREE.MeshBasicMaterial({ color: 0xe8ffc0, fog: false }), 0.1 + n * 0.02));
  g.scale.setScalar(size);
  return g;
}
// left: s till it goes off, or Infinity. Harder and harder, and white at the end
export function fizz(g, left, time) {
  const k = left > 8 ? 0 : 1 - left / 8;
  const beat = 0.5 + 0.5 * Math.sin(time * (4 + 26 * k * k));
  g.userData.stuff.color.setHex(GREEN).lerp(WHITE, k * k * beat);
  g.userData.bubbles.forEach((b, n) => {
    const t = (time * (0.6 + 2.4 * k) + n / 4) % 1;
    b.position.set(0.06 * Math.sin(n * 2.1 + time * 3), 0.08 + 0.34 * t, 0.06 * Math.cos(n * 2.1 + time * 2));
  });
  return beat * k;
}
const WHITE = new THREE.Color(0xffffff);

export class ChemLab {
  constructor(lab) {
    this.lab = lab;
    this.game = lab.game;
    this.root = new THREE.Group();
    lab.root.add(this.root);
    this.paint = this.game.lambert({ vertexColors: true, side: THREE.DoubleSide });
    seed = 5;
    this.build();
    this.flask = flask(1.15);
    this.root.add(this.flask);
    const puff = new THREE.MeshBasicMaterial({ map: lab.puff, color: 0x9dff6a, transparent: true, opacity: 0.4, depthWrite: false });
    this.smoke = Array.from({ length: 14 }, () => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), puff);
      m.visible = false;
      this.root.add(m);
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
    this.slab('tiles', K.x0, K.x1, UP, top, K.z0 - 6.2, K.z0 - 6);
    const b = new Bits();
    // the benches: steel legs, a worn wooden front with drawers, a black top, a gantry of shelves, and glass everywhere
    for (const [x0, x1, z] of K.benches) {
      const d = K.bench.deep / 2;
      b.box(x0, x1, UP + 0.9, UP + 0.98, z - d, z + d, '#1d2326').box(x0 + 0.05, x1 - 0.05, UP + 0.12, UP + 0.9, z - d + 0.08, z + d - 0.08, '#6d5a45');
      for (let x = x0 + 0.3; x < x1 - 0.6; x += 0.9) for (const s of [-1, 1]) {
        const f = z + s * (d - 0.075);
        b.box(x, x + 0.8, UP + 0.62, UP + 0.86, f - 0.01, f + 0.01, rnd() < 0.15 ? '#241d17' : '#80694f').box(x, x + 0.8, UP + 0.16, UP + 0.58, f - 0.01, f + 0.01, '#76614a').box(x + 0.3, x + 0.5, UP + 0.72, UP + 0.76, f - 0.03, f + 0.03, '#b8bfbe');
      }
      // (as high as you can't climb)
      for (let x = x0 + 0.2; x <= x1; x += 2.4) b.bar(V(Math.min(x, x1 - 0.1), UP + 0.98, z), V(Math.min(x, x1 - 0.1), UP + K.bench.h, z), 0.03, '#8a9596');
      b.box(x0 + 0.1, x1 - 0.1, UP + K.bench.h - 0.04, UP + K.bench.h, z - 0.22, z + 0.22, '#59666b');
      for (let x = x0 + 0.35; x < x1 - 0.3; x += 0.28 + rnd() * 0.5) {
        const s = rnd() < 0.5 ? -1 : 1;
        this.glass(b, x, UP + 0.98, z + s * (0.32 + rnd() * 0.2));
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
    b.bar(V(S.x, UP + 0.9, S.z + 0.42), V(S.x, UP + 2.5, S.z + 0.42), 0.035, '#8a9596').bar(V(S.x, UP + 2.4, S.z + 0.42), V(S.x, UP + 2.4, S.z), 0.03, '#8a9596');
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

    // the door: a slab of steel, with holes eaten in it, bigger each time, and what's still dripping down it
    this.door = new THREE.Group();
    const plate = new THREE.Mesh(worldBox({ x: K.door - 1.6, y: UP, z: K.z0 - 0.3 }, { x: K.door + 1.6, y: UP + 3.1, z: K.z0 - 0.05 }, 1.3), this.lab.mat('steel'));
    this.door.add(plate);
    this.holes = [0, 1, 2, 3].map((n) => {
      const g = new THREE.Group();
      const at = [[-0.7, 2.1], [0.75, 1.4], [-0.45, 0.8], [0.3, 2.3]][n];
      const ragged = (r, c, z) => {
        const s = new THREE.Shape();
        for (let k = 0; k <= 14; k++) {
          const a = (k / 14) * Math.PI * 2;
          const q = r * (0.75 + 0.35 * Math.abs(Math.sin(k * 2.3 + n)));
          s[k ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q * 1.15);
        }
        const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
        m.position.z = z;
        g.add(m);
      };
      ragged(0.66, 0x9dff3a, 0);
      ragged(0.56, 0x0a0d0a, 0.01);
      for (let k = 0; k < 4; k++) {
        const l = 0.3 + rnd() * 0.8;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.07, l), new THREE.MeshBasicMaterial({ color: 0x86e02a }));
        m.position.set(-0.36 + k * 0.24, -0.45 - l / 2, 0.012);
        g.add(m);
      }
      g.position.set(K.door + at[0], UP + at[1], K.z0 - 0.03);
      g.visible = false;
      this.door.add(g);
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

  event(e) {
    if (e.k === 'melted') this.gone = this.game.time;
    if (e.k === 'chemboom') this.bang = { x: e.x, y: e.y, z: e.z, t: this.game.time };
  }

  update(cm, time, dt, eye) {
    this.root.visible = eye.z < WARD.z0 + 4 - 60;
    if (!this.root.visible) return;
    this.holes.forEach((g, n) => (g.visible = Boolean(cm) && n < cm.p));
    // (it slumps, once it's had enough)
    const k = cm?.o ? Math.min(1, (this.gone === undefined ? 9 : time - this.gone) / 1.6) : 0;
    this.door.visible = k < 1;
    this.door.scale.y = 1 - k * 0.97;
    this.door.position.y = UP * k * 0.97;
    const at = cm?.at;
    const mine = cm?.h && cm.h === this.game.net?.myId && !this.game.obs;
    this.flask.visible = Boolean(at) && !mine;
    let hot = 0;
    if (at) {
      hot = fizz(this.flask, cm.a === 2 ? cm.f : Infinity, time);
      this.flask.position.lerp(_v.set(at[0], at[1] - (cm.a === 1 ? 0.14 : 0.2), at[2]), this.flask.userData.seen ? 1 - Math.exp(-22 * dt) : 1);
      if (cm.a === 3) this.flask.rotation.set(time * 9, 0, time * 5);
      else this.flask.rotation.set(0, time, 0);
    }
    this.flask.userData.seen = Boolean(at);
    // smoke off it, off the stand while there's one on the way, and off the door
    const from = at ? [at[0], at[1] + 0.3, at[2]] : cm && !cm.o ? [CHEM.stand.x, UP + 1.3, CHEM.stand.z] : null;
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
