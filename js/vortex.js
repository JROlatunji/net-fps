// What the magnet on the bride's finger does (three.js), for church.js. The vortex: everything in the church that isn't held down, round and
// round and up to her hand. (What it does when it goes is quench.js.) Rules: bride.js. Twice more, and it's his both times (the Groom, Dec 26): in her end, when
// she tries it again and it peters out; and when it's yours, and it's the great round one in the wall that's on the other end of it (haul)

import * as THREE from 'three';
import { BRIDE as K, GLASS, UP, WARD } from './level2.js';
import { Bits } from './office.js';
import { END, chargeAt, waits } from './bridecut.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => v * v * (3 - 2 * v);
let seed = 29;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UPWARD = V(0, 1, 0);
const _a = V(0, 0, 0);
const _b = V(0, 0, 0);
const _c = V(0, 0, 0);
const _s = V(1, 1, 1);
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _m = new THREE.Matrix4();
const _k = new THREE.Color();
const [X0, X1] = [WARD.x[0][0], WARD.x[1][1]];

const FILINGS = 380;
const ROPES = 7; // field lines, wound round it all
const ROPE = 18; // pieces of each

// What there is flying about in a church with a wedding in it, and most of it metal
export function junk() {
  const one = (fn) => {
    const b = new Bits();
    fn(b);
    return b;
  };
  const STEEL = '#c9d0d4';
  return [
    one((o) => { o.box(-0.05, 0.05, -0.6, 0.15, -0.03, 0.03, STEEL).box(-0.16, 0.16, 0.15, 0.27, -0.03, 0.03, STEEL); for (const x of [-0.13, -0.045, 0.045, 0.13]) o.box(x - 0.025, x + 0.025, 0.27, 0.6, -0.025, 0.025, STEEL); }), // a fork
    one((o) => o.box(-0.045, 0.045, -0.6, 0.2, -0.03, 0.03, STEEL).add(new THREE.SphereGeometry(0.2, 7, 5).scale(0.85, 1.25, 0.3).translate(0, 0.38, 0), '#dfe5e8')),
    one((o) => o.add(new THREE.CylinderGeometry(0.62, 0.5, 0.07, 12), '#b8c0c4').add(new THREE.TorusGeometry(0.6, 0.04, 4, 14).rotateX(Math.PI / 2).translate(0, 0.05, 0), '#eef2f4')), // a tray
    one((o) => { o.box(-0.35, 0.35, 0.42, 0.48, -0.35, 0.35, '#e9dfc6').box(-0.35, 0.35, 0.8, 1.1, -0.36, -0.3, '#e9dfc6'); for (const x of [-0.3, 0.3]) o.bar(V(x, 0, 0.3), V(x, 1.1, -0.33), 0.035, '#8f9a9e').bar(V(x, 0, -0.3), V(x, 0.45, 0.3), 0.035, '#8f9a9e'); }), // a folding chair
    one((o) => { o.add(new THREE.CylinderGeometry(0.05, 0.07, 0.9, 6), '#d8b04a').add(new THREE.CylinderGeometry(0.26, 0.3, 0.08, 9).translate(0, -0.45, 0), '#b8923a'); for (const x of [-0.32, 0, 0.32]) o.add(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 6).translate(x, 0.55 + (x ? 0 : 0.14), 0), '#f4efe6').add(new THREE.ConeGeometry(0.05, 0.14, 5).translate(x, 0.78 + (x ? 0 : 0.14), 0), '#ffb84a'); o.box(-0.34, 0.34, 0.33, 0.39, -0.03, 0.03, '#d8b04a'); }), // a candlestick
    one((o) => { o.add(new THREE.ConeGeometry(0.2, 0.6, 7).rotateX(Math.PI).translate(0, -0.2, 0), '#f4efe6'); for (let k = 0; k < 9; k++) o.add(new THREE.OctahedronGeometry(0.15, 0).translate(0.24 * Math.cos(k * 2.4) * (k % 3 ? 1 : 0.3), 0.2 + 0.1 * (k % 2), 0.24 * Math.sin(k * 2.4) * (k % 3 ? 1 : 0.3)), ['#e88aa4', '#f0b8c6', '#c8324e'][k % 3]); }), // a bouquet
    one((o) => o.box(-0.4, 0.4, -0.32, 0.32, -0.4, 0.4, '#8a5fc0').box(-0.41, 0.41, -0.33, 0.33, -0.07, 0.07, '#f4e08a').box(-0.07, 0.07, -0.33, 0.33, -0.41, 0.41, '#f4e08a').box(-0.24, 0.24, 0.32, 0.46, -0.1, 0.1, '#f4e08a')), // a present
    one((o) => o.box(-0.42, 0.42, -0.28, 0.28, -0.2, 0.2, STEEL).box(-0.44, 0.44, -0.34, -0.26, -0.22, 0.22, '#2a2a2e').box(-0.3, 0.3, 0.26, 0.42, -0.12, -0.05, '#c98a4a').box(-0.3, 0.3, 0.26, 0.42, 0.05, 0.12, '#c98a4a').box(0.42, 0.5, -0.02, 0.06, -0.05, 0.05, '#2a2a2e')), // and what was in it: a toaster
    one((o) => o.box(-0.3, 0.3, -0.4, 0.4, -0.07, 0.07, '#5a2130').box(-0.27, 0.31, -0.37, 0.37, -0.05, 0.05, '#f0e8d2').box(-0.05, 0.05, -0.2, 0.22, 0.06, 0.09, '#d8b04a').box(-0.14, 0.14, 0.04, 0.12, 0.06, 0.09, '#d8b04a')), // a hymn book
    one((o) => o.box(-0.9, 0.9, -0.07, 0.07, -0.3, 0.3, '#7a4a2c').box(-0.9, -0.8, -0.6, 0.1, -0.3, 0.3, '#5a3320')), // some of a pew
    one((o) => { for (let k = 0; k < 9; k++) { const a = -0.4 + (k / 8) * 3.94; o.add(new THREE.BoxGeometry(0.17, 0.2, 0.12).rotateZ(a).translate(0.36 * Math.cos(a), 0.36 * Math.sin(a), 0), k < 1 || k > 7 ? '#f3eee7' : '#d61f26'); } }), // a horseshoe magnet: it's got friends
  ];
}

export class Vortex {
  constructor(church) {
    this.church = church;
    this.game = church.game;
    const glow = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, fog: false, transparent: opacity < 1, opacity, depthWrite: opacity === 1, blending: opacity < 1 ? THREE.AdditiveBlending : THREE.NormalBlending });
    const many = (geo, mat, n) => {
      const m = new THREE.InstancedMesh(geo, mat, n);
      m.frustumCulled = false;
      m.visible = false;
      church.root.add(m);
      return m;
    };
    this.iron = many(new THREE.BoxGeometry(0.05, 1, 0.05), new THREE.MeshBasicMaterial({ color: 0xffffff }), FILINGS);
    this.ropes = many(new THREE.CylinderGeometry(0.06, 0.06, 1, 5, 1, true), glow(0xc060ff, 0.75), ROPES * ROPE);
    this.bits = Array.from({ length: FILINGS }, (_, n) => {
      this.iron.setColorAt(n, _k.set(n % 4 === 0 ? 0xd890ff : ['#2a262e', '#6a6670', '#3c3844'][n % 3]));
      return this.start(n, 1.1 + 1.2 * rnd());
    });
    this.things = junk().map((b, t) => {
      const mesh = b.mesh(this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x1a1020 }));
      const m = many(mesh.geometry, mesh.material, 7);
      m.userData.list = Array.from({ length: 7 }, (_, n) => ({ ...this.start(n * 11 + t, 2 + 1.5 * rnd()), sx: 3 + 5 * rnd(), sy: 2 + 5 * rnd(), size: 0.8 + 0.5 * rnd() }));
      return m;
    });
    this.core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 1), glow(0xf0c8ff, 0.7));
    church.root.add(this.core);
    this.core.visible = false;
    this.hand = V(...K.vortex.hand);
  }
  // Somewhere to come from: off the floor, off the pews, out of the bunting. every: s it takes
  start(n, every) {
    return { x: X0 + 1 + rnd() * (X1 - X0 - 2), y: UP + (n % 3 ? 0.2 + 2.5 * rnd() : 3 + 6 * rnd()), z: K.z1 - 1 - rnd() * 27, every, at: rnd(), turn: 6 + 6 * rnd(), wide: 2 + 3.5 * rnd() };
  }
  // Where o is, k of the way to her hand
  along(o, k, to) {
    const u = k ** 1.8;
    const h = this.hand;
    const r = o.wide * Math.sin(Math.PI * Math.min(1, k * 1.02)) ** 0.8;
    const a = o.turn * k * k + o.x;
    return to.set(o.x + (h.x - o.x) * u + Math.cos(a) * r, Math.max(UP + 0.1, o.y + (h.y - o.y) * u + Math.sin(a) * r * 0.8), o.z + (h.z - o.z) * u);
  }

  update(br, act, T, time) {
    const hand = this.church.bone?.('RingSocket');
    if (hand && act) hand.getWorldPosition(this.hand);
    this.suck(br, act, T, time);
    if (act === 'go' && br.dr !== undefined) this.haul(waits(br.dr), time);
  }

  suck(br, act, T, time) {
    // (it goes on a moment after her hand shuts)
    const last = act === 'fall' && T > END.raise && T < END.dead;
    const on = last ? soft(chargeAt(T)) : act === 'vortex' ? soft(clamp(T / (T + (br.bl ?? 0) || 1))) * clamp(T / 0.6) : act === 'belly' && br.u ? clamp(1 - T / 0.5) : 0;
    const show = on > 0.01;
    for (const m of [this.iron, this.ropes, this.core, ...this.things]) m.visible = show;
    if (!show) return;
    const full = act === 'vortex' && br.bl === 0;
    // (watching somebody go in? Then nothing's to fly past the end of your nose)
    const eye = this.game.again || last ? this.game.camera.position : null;
    const clear = (p) => (eye ? clamp((p.distanceTo(eye) - (last ? 5 : 2.6)) / 2) : 1);
    this.iron.count = Math.round(FILINGS * (0.25 + 0.75 * on));
    for (let i = 0; i < this.iron.count; i++) {
      const o = this.bits[i];
      const k = (time / (o.every * (full ? 0.75 : 1.4)) + o.at) % 1;
      this.along(o, k, _a);
      this.along(o, Math.min(1, k + 0.02), _b);
      _q.setFromUnitVectors(UPWARD, _c.subVectors(_b, _a).normalize());
      const s = Math.min(1, k * 8) * (1 - 0.6 * k);
      this.iron.setMatrixAt(i, _m.compose(_a, _q, _s.set(1.2 * s, (0.35 + 1.1 * k) * s, 1.2 * s)));
    }
    this.iron.instanceMatrix.needsUpdate = true;
    // the field lines, wound round it: tight at her hand, and as wide as the church at our end
    let n = 0;
    const rope = (i, s, to) => {
      const a = i * ((Math.PI * 2) / ROPES) + s * 6.5 - time * (3 + 4 * on);
      const r = 0.25 + 6.2 * on * s ** 0.85;
      return to.set(this.hand.x + (GLASS - this.hand.x) * s + Math.cos(a) * r, Math.max(UP + 0.12, this.hand.y + (UP + 3.6 - this.hand.y) * Math.min(1, s * 1.6) + Math.sin(a) * r * 0.75), this.hand.z + 27 * s);
    };
    for (let i = 0; i < ROPES; i++) for (let j = 0; j < ROPE; j++) {
      rope(i, (j / ROPE) ** 1.3, _a);
      rope(i, ((j + 1) / ROPE) ** 1.3, _b);
      n = this.link(this.ropes, n, (0.6 + 1.2 * (1 - j / ROPE)) * (0.8 + 0.4 * Math.sin(time * 9 + i + j)) * clear(_a));
    }
    this.ropes.count = n;
    this.ropes.instanceMatrix.needsUpdate = true;
    this.ropes.material.color.set((last ? on : br.k) > 0.85 && time % 0.18 < 0.09 ? 0xffffff : 0xc060ff);
    for (const m of this.things) {
      m.userData.list.forEach((o, i) => {
        const k = (time / (o.every * (full ? 0.75 : 1.5)) + o.at) % 1;
        this.along(o, k, _a);
        const late = i / 7 > on ? 0 : 1; // (a few of them, and then all of them)
        _q.setFromEuler(_e.set(time * o.sx, time * o.sy, o.x));
        m.setMatrixAt(i, _m.compose(_a, _q, _s.setScalar(clear(_a) * late * o.size * Math.min(1, k * 7) * (1 - 0.75 * k ** 4))));
      });
      m.instanceMatrix.needsUpdate = true;
    }
    this.core.position.copy(this.hand);
    // (it'd be in front of her mouth, just when there's something to see)
    this.core.scale.setScalar((eye ? 0.4 : 1) * on * (0.9 + 1.1 * (last ? on : br.k ?? 1) + 0.25 * Math.sin(time * 21)));
    this.core.rotation.set(time * 5, time * 7, 0);
  }
  // Yours, and the one in the wall: the same lines, from the magnet over your hand (or whoever's) to all the way round that one, and whatever's loose off the wall
  // coming back down them. on: how hard, 0 to 1
  haul(on, time) {
    const { ring, hatch } = this.church;
    if (on < 0.01 || !ring) return;
    const [from, to] = [ring.root.position, hatch.position];
    const eye = this.game.camera.position;
    // (in your own hand it starts right in front of you: thin there, or it's all you'd see)
    const thin = (p) => clamp(0.07 + p.distanceTo(eye) / 8);
    for (const m of [this.iron, this.ropes]) m.visible = true;
    let n = 0;
    const rope = (i, s, at) => {
      const a = i * ((Math.PI * 2) / ROPES) + s * 5 - time * (3 + 4 * on);
      const r = 0.1 + 4.7 * s ** 0.8 + 1.3 * Math.sin(Math.PI * s);
      at.lerpVectors(from, to, s);
      return at.set(at.x + Math.cos(a) * r, Math.max(UP + 0.1, at.y + Math.sin(a) * r * 0.85), at.z);
    };
    // (they reach out to it, and then they've got it)
    const out = soft(clamp(on * 1.3));
    for (let i = 0; i < ROPES; i++) for (let j = 0; j < ROPE; j++) {
      rope(i, out * (j / ROPE) ** 1.2, _a);
      rope(i, out * ((j + 1) / ROPE) ** 1.2, _b);
      n = this.link(this.ropes, n, (1.1 + 0.6 * (j / ROPE)) * (0.8 + 0.4 * Math.sin(time * 9 + i + j)) * thin(_a));
    }
    this.ropes.count = n;
    this.ropes.instanceMatrix.needsUpdate = true;
    this.ropes.material.color.set(on > 0.95 && time % 0.18 < 0.09 ? 0xf0d0ff : 0xc060ff);
    this.iron.count = Math.round(240 * on);
    const speck = (o, i, k, at) => {
      const [a, r] = [i * 2.4 + 5 * k * k, 4.8 * Math.sqrt((i % 37) / 37) * (1 - k) ** 0.7];
      at.lerpVectors(to, from, k ** 1.6);
      return at.set(at.x + Math.cos(a) * r, Math.max(UP + 0.1, at.y + Math.sin(a) * r), at.z);
    };
    for (let i = 0; i < this.iron.count; i++) {
      const o = this.bits[i];
      const k = (time / (o.every * 0.8) + o.at) % 1;
      speck(o, i, k, _a), speck(o, i, Math.min(1, k + 0.02), _b);
      _q.setFromUnitVectors(UPWARD, _c.subVectors(_b, _a).normalize());
      const s = Math.min(1, k * 8) * (1 - 0.6 * k) * thin(_a);
      this.iron.setMatrixAt(i, _m.compose(_a, _q, _s.set(1.4 * s, (0.4 + 1.1 * k) * s, 1.4 * s)));
    }
    this.iron.instanceMatrix.needsUpdate = true;
  }
  // One piece, from _a to _b
  link(m, n, thick) {
    _c.subVectors(_b, _a);
    const long = _c.length();
    _q.setFromUnitVectors(UPWARD, _c.divideScalar(long || 1));
    m.setMatrixAt(n, _m.compose(_a.lerp(_b, 0.5), _q, _s.set(thick, long * 1.05, thick)));
    return n + 1;
  }
}
