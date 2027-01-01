// What you see of Fûtlong's stare (gaze.js has the rules, and the Groom's words for it): a thread of light from his eye to each of you, that does nothing but follow; where you're stood together they run into one, thicker and brighter for
// everybody who's in it; it goes from blue to what it is when it burns (the Groom, Jan 1: “it needs telegraphing with color”), stops, and the deck's marked along where it'll go; and then it burns. The look and the sounds are Claude's, NOT approved.
import * as THREE from 'three';
import { groundUnder, rayWall } from './geo.js';
import { BURNING, G, looks } from './gaze.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Y = V(0, 1, 0);
const [_a, _b, _p, _s] = [V(), V(), V(), V()];
const [_m, _q] = [new THREE.Matrix4(), new THREE.Quaternion()];
const clamp = (v) => Math.max(0, Math.min(1, v));
const [THIN, JOINED, MARK] = [0x6bccff, 0xa8e2ff, BURNING];
const _k = new THREE.Color(), _w = new THREE.Color(BURNING);
const turning = (from, u) => _k.set(from).lerp(_w, clamp((u - 0.55) / 0.45)).getHex(); // (blue while it's only looking; and it goes the colour it'll be as it gets near to it)
const MOST = 900;

export class GazeView {
  constructor(foes) {
    Object.assign(this, { foes, lines: [], t: 0, was: 0 });
    this.strip = new THREE.InstancedMesh(foes.keep(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)), foes.keep(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide })), MOST);
    (this.strip.frustumCulled = false), (this.strip.count = 0), (this.strip.renderOrder = 3), foes.root.add(this.strip);
    const rod = foes.keep(new THREE.CylinderGeometry(1, 1, 1, 9, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5));
    const solid = [BURNING, 0xffa6e6].map((color, k) => foes.keep(new THREE.MeshBasicMaterial({ color, fog: false, side: THREE.DoubleSide, transparent: true, opacity: k ? 1 : 0.86, depthWrite: false })));
    this.blasts = Array.from({ length: 34 }, (_, n) => { const m = new THREE.Mesh(rod, solid[n % 2]); (m.visible = false), (m.frustumCulled = false), (m.renderOrder = 4 + (n % 2)), (m.userData.moves = true), foes.root.add(m); return m; });
  }
  // (one of them, burning: solid, and not light on top of light, or it'd come out white and it wouldn't be the colour it's got to be)
  blast(n, from, to, r) {
    const m = this.blasts[n];
    if (!m) return;
    (m.visible = true), m.position.copy(from), m.lookAt(to), m.scale.set(r, r, from.distanceTo(to));
  }
  eye(g, a, p) { return p.set(g.x - Math.sin(a) * 0.6, g.y + 5.55, g.z - Math.cos(a) * 0.6); }
  // It's stopped: along each of them, as far as it goes, and not behind anything
  mark(b, g) {
    let n = 0;
    this.lines = b.map(([a, many]) => {
      const from = this.eye(g, a, _a);
      const [s, c] = [-Math.sin(a), -Math.cos(a)];
      const wide = (many ? G.thick : G.thin).wide;
      let end = null;
      for (let d = 2.6; d < G.far && n < MOST; d += 0.9) {
        const [x, z] = [g.x + s * d, g.z + c * d];
        const y = groundUnder(x, z, 9);
        if (y < -1) continue;
        const l = Math.hypot(d, 5 - (y - g.y));
        if (rayWall(from.x, from.y, from.z, x - from.x, y + 0.5 - from.y, z - from.z, l) < l - 1.4) continue;
        this.strip.setMatrixAt(n++, _m.compose(_p.set(x, y + 0.05, z), _q.setFromAxisAngle(Y, a), _s.set(wide * 2, 1, 0.8)));
        if (d < 34) end = V(x, y + 0.5, z);
      }
      return { a, many, end };
    });
    (this.strip.count = n), (this.strip.instanceMatrix.needsUpdate = true);
  }
  // who: [{ id, x, y, z }], everybody who's up. me: which of them's you
  update(g, o, stage, who, me, dt, many = who.length) {
    const { foes, strip } = this;
    this.t += dt;
    const what = g && o ? o.do : '';
    for (const m of this.blasts) m.visible = false;
    if (what !== 'lock' && what !== 'stare') strip.count = 0;
    if (!what) return;
    if (what === 'wind') {
      const u = clamp(o.t / G.track[Math.min(2, stage)]);
      const all = looks(who, many);
      const up = new Map(who.map((p) => [p.id, p]));
      for (const q of all) {
        const mine = q.ids.includes(me);
        const a = Math.atan2(-(q.x - g.x), -(q.z - g.z));
        const from = this.eye(g, a, _a);
        if (q.thick) {
          // (one of them; and a thread off the end of it to each of you who's making it)
          const y = q.ids.reduce((t, id) => t + up.get(id).y, 0) / q.ids.length + 1.2;
          const k = 0.6 + 0.4 * Math.sin(this.t * (10 + 22 * u));
          foes.beam(from, _b.set(q.x, y, q.z), 0.07 + 0.03 * Math.min(6, q.ids.length) + 0.06 * u, 0.4 + 0.28 * k, turning(JOINED, u));
          if (q.ids.length > 1 && q.ids.length < 9) for (const id of q.ids) { const p = up.get(id); foes.beam(_b, _p.set(p.x, p.y + 1.1, p.z), 0.03, 0.6, turning(JOINED, u)); }
          const s = foes.spot(); if (s) s.position.copy(_b), s.scale.setScalar(1.4 + 1.6 * u + 0.3 * k), s.material.color.set(turning(JOINED, u));
        } else {
          const p = up.get(q.ids[0]);
          foes.beam(from, _b.set(p.x, p.y + 1.1, p.z), (mine ? 0.035 : 0.02) + 0.02 * u, (mine ? 0.55 : 0.28) + 0.35 * u * (0.5 + 0.5 * Math.sin(this.t * (8 + 24 * u))), turning(THIN, u));
        }
      }
      // (it's climbing; and a note when you've got yourselves together)
      const joined = all.find((q) => q.thick && q.ids.length > 1)?.ids.length ?? 0;
      if (joined > this.was) foes.hear('bell', 0.7, 0, 0.8 + 0.12 * joined, g), foes.hear('ready', 0.5, 0, 0.7 + 0.1 * joined, g);
      this.was = joined;
      const beat = Math.floor(o.t / (0.42 - 0.24 * u));
      if (beat !== this.beat) (this.beat = beat), foes.hear('sour', 0.3 + 0.4 * u, 0, 0.7 + 0.9 * u, g);
      return;
    }
    this.was = 0;
    if (what === 'lock' || what === 'stare') {
      const lit = what === 'stare';
      const u = clamp(o.t / (lit ? G.fire : G.lock));
      strip.material.color.set(BURNING).multiplyScalar(lit ? 1.1 * (1 - 0.5 * u) : Math.floor(o.t * 14) % 2 ? 0.95 : 0.4 + 0.3 * u);
      for (const [n, { a, many, end }] of this.lines.entries()) {
        if (!end) continue;
        const from = this.eye(g, a, _a);
        if (!lit) foes.beam(from, end, many ? 0.06 : 0.025, 0.4 + 0.28 * (Math.floor(o.t * 14) % 2), MARK);
        else {
          const r = (many ? 0.5 + 0.04 * Math.min(8, many) : 0.13) * (1 - 0.35 * u) + 0.03 * Math.sin(this.t * 60);
          this.blast(2 * n, from, end, r), this.blast(2 * n + 1, from, end, r * 0.3);
        }
        if (lit && many) Object.assign(foes.lamps[3], { k: 1.8 }), foes.lamps[3].p.copy(end);
      }
    }
  }
}
