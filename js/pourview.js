// The punch being made, as you see it (three.js), for church.js: glass pipes from the six buttons to the funnel over the bowl, an empty jar standing under it, and
// once you've hit three, what comes out of those three goes along the pipes and fills it up. When and how long: pour.js. The jar's the same one it is once it's
// made (goo.js), so chemlab.js takes over from here and nobody sees the join. The look's Claude's, NOT approved.

import * as THREE from 'three';
import { BRIDE as K, UP } from './level2.js';
import { FLASK } from './bride.js';
import { Bits } from './office.js';
import { GREEN, Goo, WRONG } from './goo.js';
import { JAR, pourRate, pouredBy } from './pour.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => v * v * (3 - 2 * v);
const S = K.stand;
const SIZE = 1.05; // (chemlab.js: the same as the real one)
const R = 0.27; // the goo, in the jar
const NOZZLE = UP + 2.9;
// Of the whole time it takes: how long it is getting here from the furthest button, when the last of it leaves, and when it's all in
const RUN = 0.26;
const OFF = 0.66;
const FALL = 0.03;
const FULL = OFF + RUN + FALL;
const DROPS = 6;
const _y = V(0, 1, 0);

// From each button: up, along, and over to the funnel
const PATHS = K.buttons.map((o) => {
  const s = Math.sign(o.x - S.x);
  const [wall, high] = [K.z1 - 0.16, UP + 3.85];
  const at = [V(o.x, UP + 3.1, wall), V(o.x, high, wall), V(S.x + s * (K.in.w + 0.7), high, wall), V(S.x + s * 0.2, UP + 3.6, S.z)];
  const legs = at.slice(1).map((b, n) => ({ a: at[n], b, long: b.distanceTo(at[n]) }));
  let from = 0;
  for (const l of legs) (l.from = from), (from += l.long), (l.way = l.b.clone().sub(l.a).normalize()), (l.turn = new THREE.Quaternion().setFromUnitVectors(_y, l.way));
  return { fit: o.fit, legs, long: from };
});
const LONG = Math.max(...PATHS.map((p) => p.long));

export class PourView {
  constructor(root, paint) {
    this.root = new THREE.Group();
    root.add(this.root);
    this.k = 0;
    this.fluid = new THREE.MeshBasicMaterial({ color: GREEN, fog: false });
    this.light = new THREE.MeshBasicMaterial({ color: 0xe8ffc0, fog: false });
    const glass = new THREE.MeshBasicMaterial({ color: 0xa8dccb, transparent: true, opacity: 0.25, depthWrite: false, side: THREE.DoubleSide });
    // the pipes: glass, with iron round the joints and wherever one's held up
    const [g, iron] = [new Bits(), new Bits()];
    const tube = (a, b) => g.add(new THREE.CylinderGeometry(0.11, 0.11, a.distanceTo(b), 8, 1, true).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(_y, b.clone().sub(a).normalize())).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), '#ffffff');
    const collar = (p, way, r = 0.135) => iron.add(new THREE.CylinderGeometry(r, r, 0.09, 8, 1, true).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(_y, way)).translate(p.x, p.y, p.z), '#56636a');
    for (const { legs: [up, , over] } of PATHS) tube(up.a, up.b), collar(up.a, up.way, 0.15), collar(up.b.clone().addScaledVector(up.way, -0.16), up.way);
    for (const e of [-1, 1]) {
      const far = PATHS.filter((p) => Math.sign(p.legs[0].a.x - S.x) === e).sort((a, b) => b.long - a.long)[0];
      const [, along, over] = far.legs;
      tube(along.a, along.b), tube(over.a, over.b);
      for (let d = 0.2; d < along.long; d += 1.3) collar(along.a.clone().addScaledVector(along.way, d), along.way);
      for (const d of [0.1, over.long / 3, (over.long * 2) / 3, over.long - 0.25]) collar(over.a.clone().addScaledVector(over.way, d), over.way);
    }
    iron.add(new THREE.CylinderGeometry(0.2, 0.09, 0.14, 10, 1, true).translate(S.x, NOZZLE + 0.05, S.z), '#56636a');
    this.root.add(iron.mesh(paint));
    const pipes = g.mesh(glass);
    pipes.renderOrder = 2;
    this.root.add(pipes);
    // what's in them: three lots at most, each as long as it's got
    const add = (geo, m, to = this.root) => {
      const o = new THREE.Mesh(geo, m);
      o.visible = false;
      to.add(o);
      return o;
    };
    const rod = new THREE.CylinderGeometry(0.078, 0.078, 1, 7);
    const knee = new THREE.SphereGeometry(0.08, 7, 5);
    const drop = new THREE.IcosahedronGeometry(0.095, 0);
    this.lots = Array.from({ length: K.kinds }, () => ({ rods: [0, 1, 2].map(() => add(rod, this.fluid)), knees: [0, 1].map(() => add(knee, this.fluid)), drops: Array.from({ length: DROPS }, () => add(drop, this.light)) }));
    this.stream = add(new THREE.CylinderGeometry(0.055, 0.04, 1, 7), this.fluid);
    this.beads = Array.from({ length: 5 }, () => add(new THREE.IcosahedronGeometry(0.05, 0), this.light));
    // the jar, and what's in it so far
    this.goo = new Goo(SIZE);
    this.goo.root.position.set(S.x, UP + JAR, S.z);
    this.root.add(this.goo.root);
    this.top = new THREE.Mesh(new THREE.CircleGeometry(1, 14).rotateX(-Math.PI / 2), this.light);
    this.goo.body.add(this.top);
    this.splash = Array.from({ length: 6 }, () => add(new THREE.IcosahedronGeometry(0.022, 0), this.light, this.goo.body));
    const { geometry } = this.goo.goo;
    this.shape = geometry.attributes.position.array.slice();
    this.rests = this.goo.garnish.map((o) => o.position.y);
  }

  // How far on it is, on this machine's own clock, kept near the host's
  update(br, cm, act, time, dt, eye) {
    const on = act === 'ready' && !cm?.at;
    if (on) {
      const told = pouredBy(br.pw[0], br.pw[1], br.t);
      const k = this.on ? Math.min(1, this.k + dt * pourRate(br.pw[0])) : told;
      this.k = Math.abs(k - told) > 0.08 ? told : k;
      if (br.l) this.lit = br.l;
    } else this.k = 0;
    this.on = on;
    this.bad = on && Boolean(br.bd);
    // (an empty one's put out for next time as soon as the last one's gone)
    const jar = act !== null && !(act === 'ready' ? !on : FLASK.includes(act)) && act !== 'show' && act !== 'launch';
    this.out = jar ? Math.min(1, (this.out ?? 1) + dt * 2.5) : 0;
    this.goo.root.visible = jar;
    this.root.visible = act !== 'show';
    this.fluid.color.setHex(this.bad ? WRONG : GREEN);
    this.light.color.setHex(this.bad ? 0xffa0c4 : 0xe8ffc0);
    const { k } = this;
    this.pipes(on, k, time);
    if (jar) this.fill(k, time, eye);
  }

  pipes(on, k, time) {
    const which = on ? PATHS.filter((p) => this.lit & p.fit) : [];
    const [head, tail] = [(k / RUN) * LONG, ((k - OFF) / RUN) * LONG];
    this.lots.forEach((o, n) => {
      const p = which[n];
      const [lo, hi] = p ? [Math.max(0, tail), Math.min(p.long, head)] : [0, 0];
      o.rods.forEach((m, i) => {
        const l = p?.legs[i];
        const [a, b] = l ? [Math.max(lo - l.from, 0), Math.min(hi - l.from, l.long)] : [0, 0];
        m.visible = b - a > 0.01;
        if (!m.visible) return;
        m.position.copy(l.a).addScaledVector(l.way, (a + b) / 2);
        m.quaternion.copy(l.turn);
        m.scale.set(1, b - a, 1);
      });
      o.knees.forEach((m, i) => {
        const l = p?.legs[i + 1];
        m.visible = Boolean(l) && lo <= l.from && hi >= l.from;
        if (m.visible) m.position.copy(l.a);
      });
      // (lighter bits going along in it, so you can see which way)
      o.drops.forEach((m, i) => {
        const d = p ? (time * 4.5 + (i * p.long) / DROPS + n) % p.long : 0;
        const l = p?.legs.find((q) => d < q.from + q.long);
        m.visible = Boolean(l) && d > lo && d < hi;
        if (m.visible) m.position.copy(l.a).addScaledVector(l.way, d - l.from), m.scale.setScalar(0.85 + 0.15 * Math.sin(time * 9 + i));
      });
    });
    this.first = which.length ? (RUN * Math.min(...which.map((p) => p.long))) / LONG : 0;
  }

  fill(k, time, eye) {
    const { goo, first } = this;
    const since = this.on ? clamp((k - first - FALL) / (FULL - first - FALL)) : 0;
    const level = 0.9 * since + 0.1 * soft(since);
    goo.update('asleep', Infinity, time, false, this.bad);
    goo.root.scale.setScalar(SIZE * soft(this.out));
    goo.root.rotation.y = Math.atan2(eye.x - S.x, eye.z - S.z);
    // (the same ball of it, cut off flat as high as it's got)
    const h = R * (2 * level - 1);
    const wide = Math.sqrt(Math.max(0, R * R - h * h));
    const at = goo.goo.geometry.attributes.position;
    if (this.level !== level) {
      const a = this.shape;
      for (let i = 0; i < a.length; i += 3) {
        const cut = a[i + 1] > h;
        const r = Math.hypot(a[i], a[i + 2]);
        const s = cut && r > wide ? wide / r : 1;
        at.array[i] = a[i] * s;
        at.array[i + 1] = cut ? h : a[i + 1];
        at.array[i + 2] = a[i + 2] * s;
      }
      at.needsUpdate = true;
      this.level = level;
    }
    goo.goo.visible = level > 0;
    const ending = clamp((k - FULL) / (1 - FULL));
    const running = this.on && k > first && k < FULL;
    this.top.visible = level > 0 && level < 1;
    this.top.position.y = 0.302 + h;
    this.top.scale.setScalar(Math.max(0.001, wide * (0.94 + (running ? 0.04 * Math.sin(time * 21) : 0))));
    // the stream: down out of the funnel, and then the last of it
    const low = goo.root.position.y + SIZE * (0.3 + h);
    const drop = NOZZLE - low;
    const [from, to] = [drop * clamp((k - OFF - RUN) / FALL), drop * clamp((k - first) / FALL)];
    this.stream.visible = running && to > from;
    if (this.stream.visible) {
      this.stream.position.set(S.x, NOZZLE - (from + to) / 2, S.z);
      this.stream.scale.set(1 + 0.16 * Math.sin(time * 27), to - from, 1 + 0.16 * Math.sin(time * 23 + 1));
    }
    this.beads.forEach((m, n) => {
      const d = ((time * 2.6 + n / 5) % 1) * drop;
      m.visible = running && d > from && d < to;
      if (m.visible) m.position.set(S.x + 0.02 * Math.sin(n * 2.4), NOZZLE - d, S.z + 0.02 * Math.cos(n * 2.4));
    });
    this.splash.forEach((m, n) => {
      const t = (time * 2.8 + n / 6) % 1;
      m.visible = running && level > 0;
      const r = Math.min(0.13, wide) * (0.3 + 0.7 * t);
      if (m.visible) m.position.set(Math.cos(n * 2.4) * r, 0.3 + h + 0.4 * t * (1 - t), Math.sin(n * 2.4) * r);
    });
    // bubbles in what there is; and the froth, its face and the trimmings once it's all there
    goo.bubbles.forEach((m) => (m.visible = ending >= 1 || (level > 0.25 && m.position.y < 0.3 + h)));
    for (const m of goo.froth) (m.visible = ending > 0), m.scale.multiplyScalar(ending);
    for (const m of goo.drips) (m.visible = ending > 0), m.scale.set(ending, m.scale.y * ending, ending);
    goo.turn.visible = ending > 0;
    goo.face.material.opacity = ending;
    goo.face.material.alphaTest = 0.4 * ending + 0.001;
    goo.garnish.forEach((o, n) => {
      const u = clamp((ending - 0.25 * n) / 0.75);
      o.visible = u > 0;
      o.position.y = this.rests[n] + 0.9 * (1 - u * u);
    });
  }
}
