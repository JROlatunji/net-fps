// What the bride's got up in the air (three.js), for church.js: the fridge and the rest of it, with the magnet's field lines all round it and
// back to the ring on her hand; where it's going to land; and round the edge of your own screen when it's you it's after. Rules: fling.js

import * as THREE from 'three';
import { FLING as F, HEAPS, flungAt, handAt, homeTime, unpackFling } from './fling.js';
import { BRIDE as K, UP } from './level2.js';
import { Bits } from './office.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => v * v * (3 - 2 * v);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const [_a, _b, _c, _d, _e, _f] = Array.from({ length: 6 }, () => V(0, 0, 0));
const _q = new THREE.Quaternion();
const _s = V(1, 1, 1);
const _m = new THREE.Matrix4();
const _k = new THREE.Color();
const UPWARD = V(0, 1, 0);
const VIOLET = new THREE.Color(0xa838ff);
const PALE = new THREE.Color(0xe0a0ff);
const WHITE = new THREE.Color(0xffffff);
const MOST = 8; // things up at once, that there are lines for
const RINGS = 9; // field lines round each: loops, out of one end of it and in at the other
const TURN = 16; // pieces of a loop
const TIES = 5; // and lines from it to her hand
const TIE = 14;
const SHARDS = 90;
const BIG = 1.5; // times life size: you've got to see what it is from the far end of a church (not the pew: that's as wide as what it hits)
const SPAN = { pew: 2.7 }; // m from its middle to its end, if it isn't 1.5
const FIGHT = new Set(['hurt', 'vortex', 'ray', 'belly', 'ready', 'held', 'fly', 'open']);

// (the middle of each at 0, 0, 0)
function heavies() {
  const one = (fn) => {
    const b = new Bits();
    fn(b);
    return b;
  };
  const STEEL = '#c9d0d4';
  const DARK = '#2c2a30';
  const cyl = (r, h, x, y, z, n = 10, r2 = r) => new THREE.CylinderGeometry(r, r2, h, n).translate(x, y, z);
  return {
    // off the wedding list, with the ribbon still on
    fridge: one((o) => {
      o.box(-0.5, 0.5, -1.02, 1.02, -0.42, 0.4, '#e6ebe6').box(-0.5, 0.5, -1.0, 0.32, 0.41, 0.48, '#f6f8f4').box(-0.5, 0.5, 0.36, 1.0, 0.41, 0.48, '#f6f8f4').box(0.34, 0.41, -0.3, 0.24, 0.48, 0.56, STEEL).box(0.34, 0.41, 0.44, 0.8, 0.48, 0.56, STEEL);
      o.box(-0.52, 0.52, -0.5, -0.36, -0.44, 0.5, '#d8486a').box(-0.27, -0.13, -1.04, 1.04, -0.44, 0.5, '#d8486a').box(-0.45, 0.05, 1.02, 1.2, 0.0, 0.14, '#f07a94').box(-0.27, -0.13, 1.02, 1.26, -0.2, 0.3, '#f07a94');
      o.box(-0.42, -0.24, 0.6, 0.78, 0.485, 0.5, '#f2d25a').box(0.02, 0.22, 0.5, 0.74, 0.485, 0.5, '#8ac4e0');
    }),
    washer: one((o) => {
      o.box(-0.52, 0.52, -0.62, 0.62, -0.48, 0.46, '#eceeea').box(-0.5, 0.5, 0.36, 0.58, 0.46, 0.5, '#b8c0c4').add(new THREE.TorusGeometry(0.33, 0.07, 6, 16).translate(0, -0.12, 0.49), STEEL).add(new THREE.CircleGeometry(0.3, 14).translate(0, -0.12, 0.5), '#28364a');
      o.box(0.2, 0.42, 0.42, 0.52, 0.5, 0.54, '#d8486a').box(-0.54, 0.54, -0.08, 0.06, -0.5, 0.48, '#e8c04a').box(-0.24, 0.24, 0.62, 0.8, -0.1, 0.1, '#e8c04a');
    }),
    // his: liquid helium, for a magnet
    dewar: one((o) => {
      o.add(cyl(0.44, 1.3, 0, -0.18, 0, 14), '#d4dadc').add(cyl(0.445, 0.24, 0, -0.05, 0, 14), '#3a78c8').add(new THREE.SphereGeometry(0.44, 12, 6, 0, 6.29, 0, 1.57).scale(1, 0.6, 1).translate(0, 0.47, 0), '#c2cacc').add(cyl(0.15, 0.4, 0, 0.86, 0), STEEL).add(cyl(0.26, 0.05, 0, 1.06, 0), '#8f9a9e');
      o.bar(V(0.1, 0.8, 0), V(0.5, 0.95, 0), 0.04, '#c98a4a').add(new THREE.TorusGeometry(0.5, 0.045, 5, 16).rotateX(Math.PI / 2).translate(0, 0.42, 0), DARK).add(new THREE.TorusGeometry(0.47, 0.06, 5, 16).rotateX(Math.PI / 2).translate(0, -0.85, 0), DARK);
    }),
    // the tea
    urn: one((o) => {
      o.add(cyl(0.5, 1.1, 0, 0.1, 0, 14, 0.42), STEEL).add(cyl(0.54, 0.09, 0, 0.66, 0, 14), '#eef2f4').add(new THREE.SphereGeometry(0.42, 12, 5, 0, 6.29, 0, 1.57).scale(1, 0.5, 1).translate(0, 0.7, 0), '#dfe5e8').add(new THREE.SphereGeometry(0.08, 6, 5).translate(0, 0.96, 0), DARK);
      o.add(cyl(0.3, 0.3, 0, -0.6, 0, 10, 0.5), '#8f9a9e').bar(V(0, -0.2, 0.4), V(0, -0.2, 0.72), 0.06, DARK).bar(V(0, -0.36, 0.7), V(0, -0.1, 0.7), 0.04, '#d8486a');
      for (const e of [-1, 1]) o.add(new THREE.TorusGeometry(0.16, 0.04, 5, 10).translate(e * 0.58, 0.25, 0), DARK);
    }),
    candles: one((o) => {
      const GOLD = '#d8b04a';
      o.add(cyl(0.09, 1.7, 0, 0, 0, 7), GOLD).add(cyl(0.42, 0.14, 0, -0.88, 0, 12, 0.5), '#b8923a').add(new THREE.SphereGeometry(0.17, 8, 6).translate(0, 0.1, 0), '#b8923a');
      for (let k = 0; k < 5; k++) {
        const x = (k - 2) * 0.34;
        const y = 0.9 - Math.abs(k - 2) * 0.12;
        if (k !== 2) o.bar(V(0, 0.45, 0), V(x, y - 0.1, 0), 0.05, GOLD);
        o.add(cyl(0.11, 0.06, x, y - 0.06, 0, 8), GOLD).add(cyl(0.055, 0.36, x, y + 0.14, 0, 6), '#f4efe6').add(new THREE.ConeGeometry(0.06, 0.17, 5).translate(x, y + 0.4, 0), '#ffb84a');
      }
    }),
    // some of the organ
    pipes: one((o) => {
      for (let k = 0; k < 4; k++) {
        const [x, h] = [(k - 1.5) * 0.36, 2.2 - 0.26 * k];
        o.add(cyl(0.17, h, x, -1 + h / 2 + 0.2, 0, 9), k % 2 ? '#a89a6a' : '#c4b47c').add(cyl(0.17, 0.3, x, -0.95, 0, 9, 0.04), '#8a7d52').box(x - 0.09, x + 0.09, -0.6, -0.42, 0.14, 0.18, '#17130e');
      }
      o.box(-0.78, 0.78, 0, 0.12, -0.2, 0.2, '#6a4a34').box(-0.78, 0.78, -0.75, -0.63, -0.2, 0.2, '#6a4a34');
    }),
    pew: one((o) => {
      const h = F.pew.half;
      o.box(-h, h, -0.12, 0, -0.34, 0.3, '#7a4a2c').box(-h, h, -0.02, 0.62, -0.38, -0.28, '#8a5634').box(-h, h, 0.62, 0.72, -0.42, -0.24, '#5a3320');
      for (const x of [-h, -h / 3, h / 3, h]) o.box(x - 0.07, x + 0.07, -0.55, x === h || x === -h ? 0.74 : 0, -0.4, 0.34, '#4a4650'); // (iron, or she couldn't)
      for (const e of [-1, 1]) for (let k = 0; k < 5; k++) o.add(new THREE.OctahedronGeometry(0.13, 0).translate(e * (h + 0.1), 0.5 + 0.13 * Math.cos(k * 1.3), 0.13 * Math.sin(k * 1.3)), ['#e88aa4', '#f4efe6', '#c8324e'][k % 3]);
    }),
  };
}

export class Levitate {
  constructor(church) {
    this.church = church;
    this.game = church.game;
    const { root } = church;
    const paint = this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x3c3238 });
    const shape = {};
    for (const [kind, b] of Object.entries(heavies())) shape[kind] = kind === 'pew' ? b.mesh(paint).geometry : b.mesh(paint).geometry.scale(BIG, BIG, BIG);
    // (one of each, that lies about till she wants it, and comes back after)
    this.heaps = HEAPS.map(([kind, x, z], n) => {
      const m = new THREE.Mesh(shape[kind], paint);
      m.geometry.computeBoundingBox();
      m.userData = { x, z, y: UP - m.geometry.boundingBox.min.y + 0.01, yaw: kind === 'pew' ? (n % 2 ? 0.12 : -0.2) : x < K.home.x ? Math.PI / 2 : -Math.PI / 2, back: -9 };
      m.frustumCulled = false;
      m.visible = false;
      root.add(m);
      return m;
    });
    const many = (geo, mat, n) => {
      const m = new THREE.InstancedMesh(geo, mat, n);
      for (let i = 0; i < n; i++) m.setColorAt(i, WHITE);
      m.frustumCulled = false;
      m.visible = false;
      root.add(m);
      return m;
    };
    const glow = (opacity) => new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
    const each = MOST * (RINGS * TURN + TIES * TIE);
    this.lines = many(new THREE.CylinderGeometry(0.032, 0.032, 1, 5, 1, true), glow(0.95), each);
    this.haze = many(new THREE.CylinderGeometry(0.11, 0.11, 1, 6, 1, true), glow(0.3), each);
    this.bits = many(new THREE.BoxGeometry(1, 1, 1), this.game.lambert({ color: 0xffffff }), SHARDS);
    this.shards = Array.from({ length: SHARDS }, () => ({ t: 9, p: V(0, -99, 0), v: V(0, 0, 0), s: 0.1, spin: 0 }));
    this.shard = 0;
    // where it's going: a ring that fills up while it's locked, and for a pew or one that's going home, the way it'll come
    const flat = (geo, opacity) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      m.visible = false;
      m.renderOrder = 2;
      root.add(m);
      return m;
    };
    this.marks = Array.from({ length: MOST }, () => ({
      rim: flat(new THREE.RingGeometry(0.9, 1, 32).rotateX(-Math.PI / 2), 0.95), fill: flat(new THREE.CircleGeometry(1, 32).rotateX(-Math.PI / 2), 0.35), way: flat(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5), 0.3),
    }));
    this.up = new Map(); // what's in the air, by id: where it's got to on this screen
    this.hand = V(0, 0, 0);
    this.warn = document.createElement('div');
    this.warn.className = 'magnet-warn';
    this.warn.append(document.createElement('i'));
    document.body.append(this.warn);
  }

  event(e) {
    if (e.k !== 'flung') return;
    this.heaps[e.n].userData.back = this.game.time + (e.soft ? 1.5 : 5);
    if (e.soft) return;
    const pick = { pew: ['#7a4a2c', '#5a3320', '#8a5634'], candles: ['#d8b04a', '#f4efe6'], pipes: ['#c4b47c', '#6a4a34'], fridge: ['#f6f8f4', '#d8486a'], washer: ['#eceeea', '#e8c04a'] }[HEAPS[e.n][0]] ?? ['#c9d0d4', '#8f9a9e'];
    const wide = SPAN[HEAPS[e.n][0]] ?? 0.6;
    for (let k = 0; k < (e.stuck ? 8 : 22); k++) {
      const i = this.shard++ % SHARDS;
      const o = this.shards[i];
      const a = Math.random() * 6.28;
      Object.assign(o, { t: 0, s: 0.08 + 0.2 * Math.random(), spin: 4 + 9 * Math.random() });
      o.p.set(e.x + (Math.random() * 2 - 1) * wide, Math.max(UP + 0.3, e.y), e.z);
      o.v.set(Math.cos(a) * (2 + 4 * Math.random()), 2.5 + 4 * Math.random(), Math.sin(a) * (2 + 4 * Math.random()));
      this.bits.setColorAt(i, _k.set(pick[k % pick.length]));
    }
    this.bits.instanceColor.needsUpdate = true;
  }

  update(br, act, time, dt) {
    this.smash(dt);
    const list = (br?.mg ?? []).slice(0, MOST).map(unpackFling);
    const about = FIGHT.has(act);
    const ring = this.church.bone?.('RingSocket');
    if (ring) ring.getWorldPosition(this.hand);
    // lying about, where she'll find them. (Back again? Out of the roof, where the magnet had left it)
    this.heaps.forEach((m, n) => {
      const u = m.userData;
      const s = this.game.time - u.back;
      m.visible = about && !list.some((o) => o.n === n) && s > 0;
      if (!m.visible) return;
      m.position.set(u.x, u.y + 9 * Math.max(0, 1 - s / 0.5) ** 1.5, u.z);
      m.rotation.set(0, u.yaw, 0);
    });
    for (const id of this.up.keys()) if (!list.some((o) => o.id === id)) this.up.delete(id);
    this.n = 0;
    let you = null;
    list.forEach((o, k) => {
      const now = this.where(o, br.b, dt);
      const mesh = this.heaps[o.n];
      const pew = o.kind === 'pew';
      mesh.visible = true;
      mesh.position.copy(now.at);
      const shut = o.ph === 'lock' ? clamp(now.t / o.shut) : o.ph === 'up' || o.ph === 'track' ? 0 : 1; // (the lines, pulled tight)
      if (o.ph === 'lock') mesh.position.add(_a.set(Math.sin(time * 71 + k), Math.sin(time * 83), Math.sin(time * 64)).multiplyScalar(0.05 + 0.07 * shut));
      // (head over heels; but not a pew, which comes at you sideways, or anybody'd think they could get round it)
      if (o.ph === 'stuck') void 0;
      else if (pew) mesh.rotation.set(o.ph === 'fly' ? now.t * 1.5 : 0.25 * Math.sin(time * 1.7), (mesh.rotation.y % 3) * Math.exp(-4 * dt), 0.08 * Math.sin(time * 2.1) * (1 - shut));
      else if (o.ph === 'fly' || o.ph === 'back') mesh.rotation.x += 11 * dt, (mesh.rotation.z += 4 * dt);
      else if (o.ph !== 'lock') mesh.rotation.x += 0.7 * dt * clamp(now.t + (o.ph === 'track' ? 1 : 0)), (mesh.rotation.y += 1.1 * dt), (mesh.rotation.z += 0.5 * dt);
      this.field(o, now, mesh.position, shut, time, k);
      this.mark(this.marks[k], o, now, br.b, time);
      if (o.to === this.game.net?.myId && !this.game.obs && ['track', 'lock', 'fly'].includes(o.ph) && (!you || o.ph !== 'track')) you = [o, now];
    });
    for (let k = list.length; k < MOST; k++) for (const m of Object.values(this.marks[k])) m.visible = false;
    for (const m of [this.lines, this.haze]) {
      m.count = this.n;
      m.visible = this.n > 0;
      m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true;
    }
    this.yours(you, time);
  }

  // Where one is on this screen: with the host's clock, and smoothly in between
  where(o, b, dt) {
    let w = this.up.get(o.id);
    if (!w) this.up.set(o.id, (w = { ph: '', t: 0, at: V(o.x, o.y, o.z), aim: V(o.bx, 0, o.bz) }));
    if (w.ph !== o.ph || Math.abs(w.t + dt - o.t) > 0.25) (w.ph = o.ph), (w.t = o.t);
    else w.t += dt;
    const k = 1 - Math.exp(-14 * dt);
    if (o.ph === 'up' || o.ph === 'track') w.at.lerp(_a.set(o.x, o.y, o.z), k);
    else w.at.lerp(_a.set(...flungAt(o, o.ph, Math.max(0, w.t), handAt({ x: b[0], z: b[1], yaw: b[2] }))), o.ph === 'lock' ? k : 1);
    if (o.ph === 'up' || o.ph === 'track') w.at.y += 0.012 * Math.sin(this.game.time * 3 + o.id);
    w.aim.lerp(_a.set(o.bx, 0, o.bz), o.ph === 'up' || o.ph === 'track' ? k : 1);
    return w;
  }

  // The field round it: loops, out of one end and in at the other, the way they go round any magnet; and lines from it to the ring on her hand,
  // which is what's holding it up
  field(o, now, at, shut, time, k) {
    const thrown = o.ph === 'fly';
    const held = !thrown || o.mode === 'back';
    const on = o.ph === 'up' ? soft(clamp(now.t / 0.7)) : 1;
    if (on <= 0) return;
    const axis = _d.subVectors(this.hand, at);
    const far = axis.length() || 1;
    axis.divideScalar(far);
    const side = _e.crossVectors(axis, UPWARD).normalize();
    const over = _f.crossVectors(side, axis);
    const size = (SPAN[o.kind] ?? 1.5) * (1.3 - 0.25 * shut) * on * (thrown ? 0.75 : 1);
    const flash = o.ph === 'lock' ? (time % 0.14 < 0.07 ? 1 : 0.55) : 0;
    const paint = (run) => _k.copy(VIOLET).lerp(PALE, run).lerp(WHITE, flash);
    const fat = (0.9 + 0.5 * shut) * on;
    if (thrown && !held && now.t > 0.5) return;
    for (let i = 0; i < RINGS; i++) {
      const spin = (i / RINGS) * Math.PI * 2 + time * (0.8 + 1.4 * shut) + k;
      const wide = size * (i % 3 === 0 ? 1.35 : i % 3 === 1 ? 1 : 0.75) * (1 + 0.05 * Math.sin(time * 9 + i * 2));
      const [cs, sn] = [Math.cos(spin), Math.sin(spin)];
      const point = (t, to) => {
        // (from one end of it to the other, round the outside, and the outer ones well past the ends)
        const out = 0.16 + wide * Math.sin(t) ** 1.3;
        return to.copy(at).addScaledVector(axis, (size * 1.05 + 0.5 * (wide - size)) * Math.cos(t) * (1 + 0.45 * Math.sin(t) ** 2)).addScaledVector(side, out * cs).addScaledVector(over, out * sn);
      };
      for (let j = 0; j < TURN; j++) {
        point((j / TURN) * Math.PI, _a);
        point(((j + 1) / TURN) * Math.PI, _b);
        this.link(fat, paint(0.5 + 0.5 * Math.sin(j * 0.8 - time * 12 + i)));
      }
    }
    if (!held) return;
    const strong = o.mode === 'back' ? 1.9 : 1; // (this one's not letting go)
    for (let i = 0; i < TIES; i++) {
      const spin = (i / TIES) * Math.PI * 2 + time * 0.6;
      const bow = (0.5 + 0.09 * far) * (1 - 0.75 * shut) * on;
      const point = (t, to) => {
        const r = Math.sin(Math.PI * t) * bow * (1 + 0.15 * Math.sin(time * 5 + i + t * 9)) + 0.25 * (1 - t);
        return to.lerpVectors(at, this.hand, t * on).addScaledVector(side, r * Math.cos(spin + t * 2)).addScaledVector(over, r * Math.sin(spin + t * 2));
      };
      for (let j = 0; j < TIE; j++) {
        point(j / TIE, _a);
        point((j + 1) / TIE, _b);
        this.link(fat * strong, paint(0.5 + 0.5 * Math.sin(j * 1.1 - time * 15 + i)));
      }
    }
  }
  // One piece of a line, from _a to _b. (Not a fat white bar across your own screen)
  link(thick, color) {
    _c.subVectors(_b, _a);
    const long = _c.length();
    if (long < 1e-4) return;
    _q.setFromUnitVectors(UPWARD, _c.divideScalar(long));
    const s = thick * clamp((_a.distanceTo(this.game.camera.position) - 0.5) / 3);
    _m.compose(_c.lerpVectors(_a, _b, 0.5), _q, _s.set(s, long * 1.08, s));
    for (const m of [this.lines, this.haze]) m.setMatrixAt(this.n, _m), m.setColorAt(this.n, color);
    this.n++;
  }

  mark(m, o, now, b, time) {
    const y = UP + 0.06;
    const follow = o.ph === 'up' || o.ph === 'track';
    const pew = o.mode === 'pew';
    const home = o.ph === 'stuck' || o.ph === 'back';
    const color = follow ? 0xb050ff : o.ph === 'lock' && time % 0.14 < 0.07 ? 0xffffff : 0xff3a5a;
    for (const q of [m.rim, m.fill, m.way]) q.material.color.set(color);
    m.rim.visible = !pew && !home && o.ph !== 'up';
    m.fill.visible = m.rim.visible && !follow;
    m.rim.position.set(now.aim.x, y, now.aim.z);
    m.fill.position.copy(m.rim.position);
    m.rim.scale.setScalar(F.r * (follow ? 1.15 + 0.08 * Math.sin(time * 8) : 1));
    m.fill.scale.setScalar(F.r * (o.ph === 'lock' ? clamp(now.t / o.shut) : 1));
    m.way.visible = home || (pew && o.ph !== 'up');
    if (!m.way.visible) return;
    m.way.material.opacity = follow ? 0.13 : 0.34;
    if (pew) {
      const z0 = o.ph === 'fly' ? now.at.z : o.z;
      m.way.position.set(now.aim.x, y, z0);
      m.way.rotation.y = 0;
      m.way.scale.set(F.pew.half * 2, 1, Math.max(0.01, o.bz - z0));
    } else {
      const h = handAt({ x: b[0], z: b[1], yaw: b[2] });
      const gone = o.ph === 'back' ? clamp(now.t / homeTime(o, h)) : 0;
      const [dx, dz] = [h[0] - o.bx, h[2] - o.bz];
      m.way.position.set(o.bx + dx * gone, y, o.bz + dz * gone);
      m.way.rotation.y = Math.atan2(dx, dz);
      m.way.scale.set(F.body * 2, 1, Math.max(0.01, Math.hypot(dx, dz) * (1 - gone)));
    }
  }

  // It's you: purple round the edge of the screen, and an arrow to it if it's behind you; white, and move
  yours(you, time) {
    const { style, firstChild: arrow } = this.warn;
    const on = Boolean(you) && !this.game.filmed;
    style.opacity = on ? (you[0].ph === 'track' ? 0.55 + 0.2 * Math.sin(time * 9) : 1) : 0;
    if (!on) return;
    // (paused, or gone back to the menu: nobody'd be here to take it off)
    clearTimeout(this.fade);
    this.fade = setTimeout(() => (style.opacity = 0), 400);
    this.warn.classList.toggle('locked', you[0].ph !== 'track');
    const { camera } = this.game;
    _a.copy(you[1].at).sub(camera.position).applyQuaternion(_q.copy(camera.quaternion).invert());
    const seen = _a.z < 0 && Math.abs(_a.x) < -_a.z * 1.3;
    arrow.style.display = seen ? 'none' : '';
    arrow.style.transform = `rotate(${Math.atan2(_a.x, -_a.z)}rad)`;
  }

  smash(dt) {
    let any = false;
    this.shards.forEach((o, i) => {
      o.t += dt;
      const k = o.t < 1.8;
      any ||= k;
      if (k) {
        o.v.y -= 16 * dt;
        o.p.addScaledVector(o.v, dt);
        if (o.p.y < UP + 0.08) (o.p.y = UP + 0.08), (o.v.y *= -0.35), (o.v.x *= 0.6), (o.v.z *= 0.6);
      }
      _q.setFromAxisAngle(_a.set(0.6, 0.64, 0.48), o.t * o.spin);
      this.bits.setMatrixAt(i, _m.compose(o.p, _q, _s.set(o.s * 1.6, o.s, o.s * 0.5).multiplyScalar(k ? clamp((1.8 - o.t) * 3) : 0)));
    });
    this.bits.visible = any;
    this.bits.instanceMatrix.needsUpdate = any;
  }
}
