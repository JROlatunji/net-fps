// The bride's stomach (three.js), for belly.js: she's built out of the lab, and the magnet's holding everything in her up, till somebody smacks Dr Quench out of
// the flux pump and it all lands (the Groom's, Dec 26, off four rounds of pictures: images/level-2/stomach-concepts/concept-d in docs). The rules, and where
// everybody floats: fluxpump.js. What comes in and how you get out: gullet.js. Who's in there: horde.js's, like anybody else.

import * as THREE from 'three';
import { BELLY as B, UP, inBelly } from './level2.js';
import { DOCS } from './bride.js';
import { Bits } from './office.js';
import { CastFigure, castModel } from './cast.js';
import { junk } from './vortex.js';
import { canvas, words } from './belly.js';
import { FLUX, Squirt } from './squirt.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => v * v * (3 - 2 * v);
const TAU = Math.PI * 2;
const [X, Z] = [B.x, B.z];
const [PX, PZ] = B.pump;
const S = 1.45; // the pump's size, as it was drawn
const [CY, R] = [1.86, 0.94]; // its wheel: how high up, and how big
const MELT = 0.75; // s a cable's eaten away for, before it goes
const BITS = 7; // what's left of the middle of it
let seed = 5;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
// How far out her wall is, going round at a: square, with its corners well rounded off (level2.js fills them in)
const out = (a) => 1 / (Math.abs(Math.cos(a)) ** 4.4 + Math.abs(Math.sin(a)) ** 4.4) ** (1 / 4.4);

export class PumpRoom {
  constructor(belly) {
    this.game = belly.game;
    this.paint = belly.paint;
    this.meat = belly.meat;
    this.root = belly.root;
    this.k = 1; // how much of the magnet's still on in here
    this.buildRoom();
    this.buildCables();
    this.buildPump();
    this.buildField();
  }
  add(bits, material, to = this.root) {
    const m = bits.mesh(material);
    to.add(m);
    return m;
  }
  glow(opacity = 1) {
    return new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
  }

  // --- Her ---
  buildRoom() {
    const [b, lit, flesh] = [new Bits(), new Bits(), new Bits()];
    const h = B.h + 0.1;
    const [nu, nv] = [64, 16];
    const reds = ['#6a1c2c', '#a02c3c', '#c4505a'].map((c) => new THREE.Color(c));
    // (up the wall, and over: v, 0 at the floor to 1 at the top)
    const wall = (a, v) => {
      const over = v < 0.5 ? 1 : Math.cos(((v - 0.5) / 0.5) * 1.5);
      return V(X + Math.cos(a) * out(a) * B.w * over, UP + (v < 0.5 ? v * 1.24 * h : h * (0.62 + 0.38 * Math.sin(((v - 0.5) / 0.5) * 1.57))), Z + Math.sin(a) * out(a) * B.d * over);
    };
    const skin = (i, j) => {
      const [a, v] = [(i / nu) * TAU, j / nv];
      const p = wall(a, v);
      const f = 0.22 * (0.6 + 0.4 * Math.sin(a * 11 + 2 * Math.sin(v * 7)) + 0.4 * Math.sin(v * 19 + a * 3));
      return p.lerp(V(X, p.y, Z), f / 8);
    };
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const g = new THREE.BufferGeometry();
      const q = [skin(i, j), skin(i + 1, j), skin(i + 1, j + 1), skin(i, j), skin(i + 1, j + 1), skin(i, j + 1)];
      g.setAttribute('position', new THREE.Float32BufferAttribute(q.flatMap((o) => o.toArray()), 3));
      const t = 0.5 + 0.5 * Math.sin((i / nu) * TAU * 11 + 2 * Math.sin((j / nv) * 7));
      flesh.add(g, reds[0].clone().lerp(t > 0.8 ? reds[2] : reds[1], 0.25 + 0.75 * t).multiplyScalar(0.94 + 0.1 * rnd()));
    }
    flesh.add(new THREE.PlaneGeometry(2 * B.w + 1, 2 * B.d + 1).rotateX(-Math.PI / 2).translate(X, UP - 0.32, Z), '#4a1826');
    // a grating to stand on, and what's underneath it
    for (let k = -12; k <= 12; k++) b.box(X + k * 0.66 - 0.035, X + k * 0.66 + 0.035, UP - 0.09, UP, Z - B.d, Z + B.d, '#3a4048').box(X - B.w, X + B.w, UP - 0.1, UP - 0.01, Z + k * 0.66 - 0.035, Z + k * 0.66 + 0.035, '#4a525a');
    for (const [x, z, r] of [[-6, 0.5, 1.6], [6.2, -1.4, 1.5], [-1.6, 3, 1.7], [3, 5.2, 1.6], [-4.4, 6, 1.2], [1.6, -0.6, 1.1]]) for (const [k, c] of [[1, '#6fae22'], [0.62, '#a4e23c']]) lit.add(new THREE.CircleGeometry(r * k, 11).rotateX(-Math.PI / 2).translate(X + x + 0.2 * r * (1 - k), UP - 0.3 + 0.03 * (1 - k), Z + z), c);
    // copper for ribs, three to each, up the wall and over
    for (let k = 0; k < 8; k++) for (const d of [-0.045, 0, 0.045]) {
      let was = null;
      for (let n = 0; n <= 14; n++) {
        const p = wall((k + 0.5) * (TAU / 8) + (k % 2 ? 0.12 : -0.12) + d, n / 14).lerp(V(X, UP + 3, Z), 0.045);
        if (was) b.bar(was, p, 0.085, d ? '#b8703a' : '#e09a54');
        was = p;
      }
    }
    this.add(b, this.paint), this.add(flesh, this.meat), this.add(lit, this.glow());
  }

  // Her four cables, down out of her back and into the pump. Each one's lit while it's on; and once it's melted, there's only the ends of it (cuts)
  buildCables() {
    this.cables = [[-7.6, 6.2, -1.2, -5.9, 5.2, -2.6, -3.7, 3.6, -4.2, -1.3, 1.9], [-4.4, 8.4, -5.2, -4.2, 7, -5.4, -3.2, 5.2, -5.8, -1.0, 3.4], [4.4, 8.4, -5.2, 4.2, 7, -5.4, 3.2, 5.2, -5.8, 1.0, 3.4], [7.6, 6.2, -1.2, 5.9, 5.2, -2.6, 3.7, 3.6, -4.2, 1.3, 1.9]].map((q) => {
      const at = (n, z = q[n + 2]) => V(X + q[n], UP + q[n + 1], Z + z);
      const way = new THREE.CatmullRomCurve3([at(0), at(3), at(6), at(9, PZ - Z - 0.5)]);
      const [whole, bands, drips] = [new Bits(), new Bits(), new Bits()];
      whole.add(new THREE.TubeGeometry(way, 18, 0.38, 7), '#231c2a');
      const band = (u, to, c) => {
        const p = way.getPointAt(u);
        to.add(new THREE.TorusGeometry(0.4, 0.05, 4, 10).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), way.getTangentAt(u))).translate(p.x, p.y, p.z), c);
      };
      for (let k = 1; k < 12; k++) band(k / 12, bands, k % 2 ? FLUX[0] : FLUX[1]);
      const [on, off] = [new THREE.Group(), new THREE.Group()];
      this.root.add(on, off);
      // the two ends of it, each hung from where it still joins on, so it can swing
      const ends = [[0, 0.3, 1], [1, 0.78, -1]].map(([from, to, e]) => {
        const o = new Bits();
        const pin = way.getPointAt(from);
        const g = new THREE.Group();
        g.position.copy(pin);
        const pts = Array.from({ length: 5 }, (_, k) => way.getPointAt(from + ((to - from) * k) / 4).sub(pin));
        o.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 9, 0.36, 7), '#17131a');
        const p = pts[4];
        const d = way.getTangentAt(to).multiplyScalar(e * 0.55);
        for (let k = 0; k < 8; k++) o.bar(p.clone().add(V((rnd() - 0.5) * 0.4, (rnd() - 0.5) * 0.3, 0)), p.clone().add(d).add(V((rnd() - 0.5) * 0.7, -0.3 * rnd(), (rnd() - 0.5) * 0.7)), 0.035, '#b8703a');
        this.add(o, this.paint, g);
        off.add(g);
        const q = way.getPointAt(to);
        drips.add(new THREE.SphereGeometry(0.17, 6, 4).translate(q.x, q.y, q.z), '#9dff3a');
        for (let k = 1; k < 4; k++) drips.add(new THREE.SphereGeometry(0.1 - 0.015 * k, 5, 4).scale(1, 1.8, 1).translate(q.x + (rnd() - 0.5) * 0.2, q.y - 0.42 * k, q.z), '#9dff3a');
        return { g, e };
      });
      this.add(whole, this.paint, on);
      const hum = this.add(bands, this.glow(), on);
      const drip = this.add(drips, this.glow(), off);
      // and what's eating it: acid, along the middle of it
      const acid = Array.from({ length: 9 }, (_, k) => {
        const m = new THREE.Mesh(this.blob ??= new THREE.SphereGeometry(1, 7, 5), k % 3 ? (this.green ??= new THREE.MeshBasicMaterial({ color: 0x9dff3a, fog: false })) : (this.pale ??= new THREE.MeshBasicMaterial({ color: 0xe6ffb0, fog: false })));
        m.position.copy(way.getPointAt(0.3 + (0.48 * k) / 8));
        m.visible = false;
        this.root.add(m);
        return m;
      });
      // and what comes off it when it goes
      const bits = Array.from({ length: BITS }, (_, k) => {
        const u = 0.31 + (0.46 * k) / BITS;
        const p = way.getPointAt(u);
        const o = new Bits();
        o.add(new THREE.CylinderGeometry(0.36, 0.33, 0.5, 7), '#231c2a').add(new THREE.CylinderGeometry(0.2, 0.2, 0.56, 6), '#b8703a').add(new THREE.TorusGeometry(0.38, 0.05, 4, 9).rotateX(Math.PI / 2), '#6a4a7a');
        const m = this.add(o, this.paint);
        m.visible = false;
        return { m, p, q: new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), way.getTangentAt(u)), v: [(rnd() - 0.5) * 5, 1.5 + 3 * rnd(), 1 + 3.4 * rnd()], spin: [6 * rnd(), 5 * rnd(), 6 * rnd()], land: 0.2 + 0.1 * rnd() };
      });
      return { on, off, hum, ends, drip, acid, bits, t: 99 };
    });
  }
  // n: which; dt. It hisses and shakes while it's eaten through, end to end; bang; the middle of it's all over the floor, and both ends swing (the Groom, Dec 26)
  melt(c, n, cut, dt, time) {
    if (cut && !c.cut && this.live) (c.t = 0), this.game.soundAt?.('acid', X, Z + 2, 1.6);
    if (cut !== c.cut) c.cut = cut, cut && !this.live && (c.t = 99);
    if (!cut) c.t = 99;
    const was = c.t;
    c.t += dt;
    const [t, s] = [c.t, c.t - MELT];
    if (was < MELT && t >= MELT && t < 90) {
      this.game.soundAt?.('crash', X, Z + 2, 1.5), this.game.soundAt?.('clang', X, Z + 2, 1.6);
      if (!this.game.obs) this.game.shake = Math.max(this.game.shake, 0.45);
    }
    const going = cut && s < 0;
    c.on.visible = !cut || going, c.off.visible = cut && !going;
    c.on.position.set(going ? 0.07 * Math.sin(time * 71) * (t / MELT) : 0, going ? 0.06 * Math.sin(time * 83) * (t / MELT) : 0, 0);
    c.acid.forEach((m, k) => {
      // (from the end nearest her back, and along; and then a splash)
      const on = clamp(t / MELT * 2.2 - k * 0.14);
      m.visible = cut && on > 0 && s < 0.28;
      if (m.visible) m.scale.setScalar(on * (0.42 + 0.08 * Math.sin(time * 29 + k * 2)) * (s > 0 ? 1 + 7 * s : 1));
    });
    c.ends.forEach(({ g, e }, k) => {
      const swing = s < 0 || s > 9 ? 0 : Math.exp(-0.75 * s) * Math.sin(4.6 * s + k * 0.5);
      g.rotation.set(0.55 * swing, 0, 0.85 * swing * e * (n < 2 ? 1 : -1));
    });
    c.drip.visible = s > 3.4 || s > 90;
    for (const o of c.bits) {
      o.m.visible = cut && s >= 0 && s < 7;
      if (!o.m.visible) continue;
      // (down on to the grating, one bounce, and then it melts away)
      const fall = (q) => o.p.y + o.v[1] * q - 9 * q * q;
      const down = (o.v[1] + Math.sqrt(o.v[1] ** 2 + 36 * (o.p.y - UP - o.land))) / 18;
      const b = s - down;
      const q = Math.min(s, down + 0.45);
      o.m.position.set(Math.max(X - B.w + 1, Math.min(X + B.w - 1, o.p.x + o.v[0] * q)), b < 0 ? fall(s) : UP + o.land + (b < 0.45 ? 6 * b * (0.45 - b) * 1.6 : 0), Math.min(Z + B.d - 1.5, o.p.z + o.v[2] * q));
      o.m.quaternion.setFromEuler(_e.set(o.spin[0] * q, o.spin[1] * q, o.spin[2] * q)).multiply(o.q);
      o.m.scale.setScalar(1 - soft(clamp((s - 5) / 2)));
    }
  }

  // --- The pump ---
  buildPump() {
    const g = (this.pump = new THREE.Group());
    g.position.set(PX, UP, PZ);
    g.scale.setScalar(S);
    this.root.add(g);
    const [b, flesh] = [new Bits(), new Bits()];
    b.box(-1.35, 1.35, 0, 0.16, -0.75, 0.75, '#4a4f56').box(-1.35, 1.35, 0.16, 0.34, -0.7, 0.7, '#e8b02a');
    for (let k = 0; k < 11; k++) b.add(new THREE.BoxGeometry(0.12, 0.185, 0.02).translate(-1.22 + k * 0.245, 0.25, 0.71), '#1c1418');
    b.add(new THREE.CylinderGeometry(R + 0.06, R + 0.06, 0.7, 20, 1, true).rotateX(Math.PI / 2).translate(0, CY, -0.35), '#8a5a30').add(new THREE.CircleGeometry(R + 0.06, 20).translate(0, CY, -0.68), '#3a2028');
    for (const e of [-1, 1]) b.bar(V(e * 1.15, 0.3, -0.4), V(e * 0.72, CY - 0.75, -0.4), 0.1, '#8a9098');
    // the horn it all comes out of
    const pipe = (pts, r, to, c, n = 14) => to.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), n, r, 7), c);
    pipe([[1.1, 0.5, 0.1], [1.6, 0.55, 0.1], [1.9, 1.1, 0.2], [1.95, 1.5, 0.4]], 0.15, b, '#b06a34');
    b.add(new THREE.CylinderGeometry(0.36, 0.16, 0.36, 10).rotateX(0.6).translate(1.96, 1.68, 0.5), '#d6924a');
    // where she's grown round the bottom of it
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * TAU;
      flesh.add(new THREE.SphereGeometry(0.2 + 0.13 * rnd(), 7, 5).scale(1.1, 0.8, 1).translate(Math.cos(a) * 1.5, 0.05, Math.sin(a) * 1.1), ['#b8434a', '#8f2636', '#d8656a'][k % 3]);
    }
    this.add(b, this.paint, g), this.add(flesh, this.meat, g);
    // the pipe it's backed up in: full, and then not
    const [full, empty] = [new Bits(), new Bits()];
    const way = [[-2.3, 2.6, -0.6], [-1.95, 1.5, -0.5], [-1.75, 0.6, -0.1], [-1.2, 0.45, 0.2]];
    pipe(way, 0.2, full, FLUX[0]), pipe(way, 0.14, empty, '#7a4a86');
    const path = new THREE.CatmullRomCurve3(way.map((p) => V(...p)));
    for (let k = 1; k < 5; k++) { const p = path.getPointAt(k / 5); full.add(new THREE.SphereGeometry(0.29, 8, 6).translate(p.x, p.y, p.z), FLUX[1]); }
    this.full = this.add(full, this.glow(), g), this.empty = this.add(empty, this.paint, g);
    // what it says on it
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.36), new THREE.MeshBasicMaterial({ fog: false, map: canvas(345, 84, (q, w, h) => {
      q.fillStyle = '#8a6a24';
      q.fillRect(0, 0, w, h);
      q.fillStyle = '#fff3dc';
      q.fillRect(8, 8, w - 16, h - 16);
      words(q, 'FLUX PUMP', w / 2, h / 2 + 3, w - 32, h - 20, '#8a2fd0');
    }) }));
    plate.position.set(0, 0.5, 0.74);
    g.add(plate);
    // the wheel: a rim, spokes, and horseshoe magnets all round it
    const wheel = (this.wheel = new THREE.Group());
    wheel.position.y = CY;
    g.add(wheel);
    const [w, spokes, bent] = [new Bits(), new Bits(), new Bits()];
    w.add(new THREE.TorusGeometry(R, 0.1, 6, 24).translate(0, 0, 0.05), '#c98a4a');
    spokes.add(new THREE.CylinderGeometry(0.2, 0.2, 0.3, 10).rotateX(Math.PI / 2).translate(0, 0, 0.05), '#d6dade');
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU;
      spokes.bar(V(Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0.05), V(Math.cos(a) * R, Math.sin(a) * R, 0.05), 0.05, '#b06a34');
      bent.bar(V(Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0.18), V(Math.cos(a) * R, Math.sin(a) * R, 0.05), 0.05, '#b06a34');
    }
    // (they've gone round him)
    for (const [[ax, ay], [bx, by]] of [[[-0.92, 0.12], [0.9, -0.3]], [[-0.62, -0.72], [0.25, -0.92]]]) {
      const m = V((ax + bx) / 2, (ay + by) / 2, 0.62);
      bent.bar(V(ax, ay, 0.08), m, 0.055, '#b06a34').bar(m, V(bx, by, 0.08), 0.055, '#b06a34');
    }
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * TAU;
      const at = (q) => q.rotateZ(a - Math.PI / 2).translate(Math.cos(a) * (R + 0.27), Math.sin(a) * (R + 0.27), 0.05);
      w.add(at(new THREE.TorusGeometry(0.17, 0.075, 5, 8, Math.PI).rotateZ(Math.PI)), '#d8202e');
      for (const e of [-1, 1]) w.add(at(new THREE.BoxGeometry(0.15, 0.16, 0.15).translate(e * 0.17, 0.08, 0)), '#d8202e').add(at(new THREE.BoxGeometry(0.15, 0.13, 0.155).translate(e * 0.17, 0.22, 0)), '#eef0f2');
    }
    this.add(w, this.paint, wheel);
    this.spokes = this.add(spokes, this.paint, wheel), this.bent = this.add(bent, this.paint, wheel);
    // and who's in it
    const him = castModel('quench');
    if (him) {
      this.him = new CastFigure(him, (o) => this.game.lambert({ ...o, emissive: 0xffffff, emissiveMap: o.map ?? null, emissiveIntensity: 0.3 }));
      this.him.root.position.y = -0.95; // (about his middle)
      this.tip = new THREE.Group();
      this.tip.add(this.him.root);
      this.tip.scale.setScalar(1.36);
      g.add(this.tip);
    }
    // what it does to you
    this.squirt = new Squirt(this.root, { n: 600, thick: 1.6, floor: UP + 0.04 });
    const pool = new Bits();
    for (let k = 0; k < 8; k++) pool.add(new THREE.CircleGeometry(0.6 + 0.7 * rnd(), 10).rotateX(-Math.PI / 2).translate(PX + 0.4 + (rnd() - 0.5) * 3.6, UP + 0.02 + 0.004 * k, PZ + 2.2 + (rnd() - 0.5) * 1.8), FLUX[k % 2]);
    this.pool = this.add(pool, this.glow());
  }

  // Its field, round and round it; and what else she's had off the floor of the church, that's caught in it
  buildField() {
    this.lines = Array.from({ length: 6 }, (_, k) => {
      const b = new Bits();
      const r = 1.9 + k * 0.72;
      for (const e of [-1, 1]) {
        const pts = Array.from({ length: 15 }, (_, n) => {
          const a = 0.12 + (n / 14) * (Math.PI - 0.24);
          return V(PX + e * r * Math.sin(a) * 1.2, Math.max(UP + 0.15, UP + CY * S + 0.3 + r * 0.92 * Math.cos(a) * (0.62 + 0.07 * k)), PZ + 0.9 + 0.36 * k * Math.sin(a));
        });
        b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.02, 4), k % 2 ? FLUX[0] : FLUX[3]);
      }
      return this.add(b, this.glow(0.9));
    });
    const mat = this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x1a1020 });
    const all = junk();
    this.bits = [10, 6, 3, 5, 0, 1, 4, 9, 2, 10, 8, 9].map((n, k) => {
      const m = this.add(all[n], mat);
      const a = 0.9 + k * 2.4;
      const far = 5.5 + 1.1 * Math.sin(k * 3.7);
      // (up near the walls, out of the way of the ones it matters to see; and where it lands)
      return { m, a, far, y: 2.2 + ((k * 0.618) % 1) * 5, z: 1.4 * Math.sin(k * 1.9), on: [X + Math.cos(a) * 6.2, Z + 1 + Math.sin(a) * 5.2], t: 9 };
    });
  }

  // hq: where Dr Quench is [DOCS, s of that]; gone: how many cables are melted
  update(hq, gone, time, dt) {
    const [at, s] = [DOCS[hq?.[0] ?? 0], hq?.[1] ?? 9];
    // (a clock of its own: snapshots come in steps)
    if (at !== this.at) (this.at = at), (this.s = s);
    else this.s = Math.abs(this.s + dt - s) > 0.35 ? s : this.s + dt;
    const t = this.s;
    const jam = at !== 'out';
    this.k += ((jam ? 1 : 0) - this.k) * Math.min(1, dt * (jam ? 9 : 5));
    const k = this.k;
    this.meat.color.setRGB(1 - 0.52 * k, 1 - 0.62 * k, 1 + 0.25 * k);
    // (is it something you're here to see, or was it like that when you got here?)
    this.live = time - (this.seen ?? -9) < 0.5;
    this.seen = time;
    this.cables.forEach((c, n) => {
      this.melt(c, n, n < gone, dt, time);
      // (it runs down them to her)
      c.hum.material.color.setScalar(jam ? 0.7 + 0.3 * Math.sin(time * 7 + n * 1.6) : 0.28);
    });
    this.full.visible = jam, this.empty.visible = !jam;
    this.full.scale.setScalar(1 + 0.02 * Math.sin(time * 11));
    this.spokes.visible = !jam, this.bent.visible = jam;
    // the wheel: it's trying; and then there's no stopping it
    if (jam) this.wheel.rotation.z = 0.07 * Math.sin(time * 23) * clamp(Math.sin(time * 2.1) * 3), (this.v = 0);
    else (this.v = Math.min(9, (this.v ?? 0) + dt * 14)), (this.wheel.rotation.z -= this.v * dt);
    this.himself(at, t, time, dt);
    this.lines.forEach((m, n) => {
      m.visible = k > 0.03;
      m.material.opacity = k * (0.45 + 0.45 * Math.sin(time * 3 - n * 0.9));
    });
    for (const o of this.bits) {
      const [x, z] = o.on;
      o.t = jam ? 0 : o.t + dt;
      o.a += dt * 0.16 * k;
      const fall = clamp(o.t / 0.75) ** 2;
      const h = o.y + 0.25 * Math.sin(time * 0.9 + o.far * 9);
      const [fx, fz] = [X + Math.cos(o.a) * o.far, Z - 1 + Math.sin(o.a) * o.far * 0.8 + o.z];
      const lie = soft(clamp(o.t / 0.75));
      o.m.position.set(fx + (x - fx) * lie, UP + 0.22 + (h - 0.22) * (1 - fall), fz + (z - fz) * lie);
      if (jam) o.m.rotation.set(time * 0.3 + o.far * 5, time * 0.4 + o.y, o.z * 2);
      else if (o.t < 0.75) o.m.rotation.x += (1.45 - o.m.rotation.x % TAU) * Math.min(1, dt * 8), (o.m.rotation.z *= 1 - Math.min(1, dt * 8));
    }
    this.spray(at === 'out' ? t : 99);
  }
  // Dr Quench: stuck; and then up her throat, head first
  himself(at, t, time, dt) {
    if (!this.him) return;
    const go = at === 'out' ? t / 0.85 : at === 'back' ? -1 : 0;
    this.tip.visible = go >= 0 && go < 1;
    if (!this.tip.visible) return;
    const f = this.him;
    if (!this.on) f.mixer.stopAllAction(), f.mixer.clipAction(f.a.clips.get('Struggle')).reset().play(), (this.on = true);
    f.mixer.update(dt * (go ? 2.4 : 1.1));
    const k = clamp(go);
    const from = [0.05, CY - 0.12, 0.22];
    const to = [(B.gullet[0] - PX) / S, (B.lip + 1.6) / S, (B.gullet[1] - PZ) / S];
    const u = k ** 0.8;
    this.tip.position.set(from[0] + (to[0] - from[0]) * u - 0.8 * Math.sin(Math.PI * k), from[1] + (to[1] - from[1]) * u, from[2] + (to[2] - from[2]) * soft(k) + 0.5 * Math.sin(Math.PI * k));
    this.tip.rotation.set(0.55 * (1 - k), 0.1 + 5 * k * k, (go ? 0 : 0.62 + 0.05 * Math.sin(time * 13)) + (go ? 0.62 * (1 - k) + 0.9 * Math.sin(Math.PI * k) : 0), 'ZXY');
  }
  // All over you: out of the horn, and out of the wheel, in spurts, at whoever's in there
  spray(t) {
    const dry = t < 0.5 ? 0 : 1 - clamp((t - 10) / 6);
    this.pool.visible = dry > 0;
    this.pool.material.color.setScalar(0.4 + 0.6 * dry);
    this.pool.scale.setScalar(1);
    // (the whole thing heaves, every time)
    const heave = t < 2.2 ? Math.max(0, Math.sin(((t * 6) / 2.2) * TAU)) * (1 - t / 3) : 0;
    this.pump.scale.set(S * (1 + 0.05 * heave), S * (1 - 0.05 * heave), S * (1 + 0.05 * heave));
    if (t > 5) return this.squirt.update(-1, []);
    const { game } = this;
    const all = [...(!game.obs && inBelly(game.pos) ? [game.pos] : []), ...[...(game.remote?.values() ?? [])].map((o) => o.group.position).filter((p) => inBelly(p))].map((p) => [p.x, Math.max(UP, p.y) + 1.45, p.z]);
    const at = all.length ? all : [[PX, UP + 1.2, PZ + 5]];
    const wide = 2.6 * Math.sin(t * 5);
    const horn = [PX + 1.96 * S, UP + 1.85 * S, PZ + 0.6 * S];
    const hub = [PX, UP + CY * S, PZ + 0.35 * S];
    this.squirt.update(t, [
      // (right at you, and all round you)
      ...at.flatMap((to) => [{ from: horn, to, s: 0.55, wide: 5 }, { from: hub, to, s: 0.45, wide: 6 }]),
      // (up, and over; and round and about, like a hose somebody's let go of)
      { from: hub, to: [PX + 1.5 * wide, UP, PZ + 3.2], s: 1.3, wide: 2 },
      { from: horn, to: [PX + 3 + wide, UP, PZ + 4], s: 1.2, wide: 2 }, { from: hub, to: [PX - 2 - wide, UP, PZ + 4.4], s: 0.8, wide: 2 },
    ], game.obs ? null : game.camera.position);
  }
}
const _e = new THREE.Euler();
