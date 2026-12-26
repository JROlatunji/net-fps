// The cart guy, from when the cart's yours to push (three.js), for scenery.js; and the scene 5 m up the street (spill.js has when and
// where): he fills up, he opens, and what comes out is links. They run right round you along the street, and they stand up.
// His insides are level 3's (gore.js). The shots and how it looks are Claude's, NOT approved.

import * as THREE from 'three';
import { BLOCK_CART } from './level1.js';
import { bakeClip, groundSpeed } from './cast.js';
import { Gore } from './gore.js';
import { hotdogMark } from './hotdogmark.js';
import { chant } from './chant.js';
import { SPILL as S, middle, ringOf } from './spill.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const LINKS = 58; // to a string: there are two
const GAP = 0.35; // m from one to the next
const POOLS = 90;
const MEAT = ['#c4483c', '#a8302c', '#d86a58', '#8e2024'];
const MOST = 18; // of them (spill.js)
const APRON = 0xb23a26;
const STEPS = 16; // to the mark on him
const SPARKS = 26;

export class SpillView {
  constructor(scenery) {
    this.scenery = scenery;
    this.game = scenery.game;
    this.glow = 0;
    this.at = null; // where he's got to
  }

  // Each frame, before his clips are run. True while he's this file's
  update(d, dt, time) {
    const guy = this.scenery.castGuy;
    this.glow = 0;
    const on = !d.explore && (d.st === 'stroll' || Boolean(d.sp));
    if (!on || !guy) {
      if (this.root) this.root.visible = false;
      if (on !== this.on && this.was) this.straight();
      this.on = false;
      this.T = this.at = null;
      return false;
    }
    this.on = true;
    guy.root.visible = true;
    if (d.st === 'stroll') this.stroll(d, dt, guy);
    else this.scene(d, dt, time, guy);
    return true;
  }

  // Along in front of the cart, once it's moving
  stroll(d, dt, guy) {
    this.at ??= { x: BLOCK_CART.x - 1.54, z: BLOCK_CART.z, yaw: 0 };
    const at = this.at;
    const gone = Boolean(d.op) || (d.run?.[0] ?? 0) > 0.05;
    const c = d.cart ? { x: d.cart[0] / 100, z: d.cart[2] / 100 } : at;
    // (past the end of the cart, and then across to the front of it)
    const to = !gone ? at : at.z > c.z - 1.6 ? { x: at.x, z: c.z - 3 } : { x: Math.max(-2.6, Math.min(2.6, c.x + 0.5)), z: c.z - 3.2 };
    const [dx, dz] = [to.x - at.x, to.z - at.z];
    const far = Math.hypot(dx, dz);
    const speed = far > 0.15 ? Math.min(2.6, 1 + far) : 0;
    if (speed) {
      const step = Math.min(far, speed * dt);
      at.x += (dx / far) * step;
      at.z += (dz / far) * step;
    }
    const want = speed ? Math.atan2(dx, dz) : gone ? Math.PI : 0;
    at.yaw += Math.atan2(Math.sin(want - at.yaw), Math.cos(want - at.yaw)) * Math.min(1, dt * 7);
    this.pace ??= groundSpeed(bakeClip(guy.a, 'Walk'), ['Foot.L', 'Foot.R']) || 1;
    if (speed) {
      if (guy.name !== 'Walk') guy.play('Walk', 0, 1, true);
      guy.current.action.timeScale = Math.min(3, speed / this.pace);
    } else if (guy.name !== 'Idle') guy.play('Idle', 0, 1, true);
    guy.update(dt);
    guy.root.position.set(at.x, 0, at.z);
    guy.root.rotation.set(0, at.yaw, 0);
    guy.root.scale.setScalar(1);
  }

  // The cart, coming round to point up the street when it's taken (it's parked side on). Undefined once it has
  swing(d, dt) {
    if (d.st !== 'stroll') return void (this.turned = undefined);
    const gone = Boolean(d.op) || (d.run?.[0] ?? 0) > 0.05;
    this.turned ??= 0;
    this.turned = Math.min(1, this.turned + (gone ? dt / 0.6 : 0));
    return this.turned < 1 ? soft(this.turned) * Math.PI / 2 : undefined;
  }

  build() {
    const { game, scenery } = this;
    this.root = new THREE.Group();
    scenery.scene.add(this.root);
    this.bones = new Map();
    this.was = new Map();
    scenery.castGuy.root.traverse((o) => o.isBone && (this.bones.set(o.name.replace(/\W/g, ''), o), this.was.set(o, [o.quaternion.clone(), o.scale.clone()])));
    this.gore = new Gore(game, 1);
    this.root.add(this.gore.root);
    // (what splits is his apron, not a spacesuit)
    for (const m of this.gore.halves) {
      const c = m.geometry.attributes.color;
      for (let i = 0; i < c.count; i++) if (c.getY(i) > 0.4) _k.set(APRON), c.setXYZ(i, _k.r, _k.g, _k.b);
      c.needsUpdate = true;
    }
    // his belly, and there are things in it
    const wet = (o = {}) => game.lambert({ emissive: 0x240204, ...o });
    this.belly = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), game.lambert({ color: APRON }));
    this.lumps = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.62, 1.5, 2, 6), game.lambert({ color: APRON }), 7);
    this.root.add(this.belly, this.lumps);
    // the cult's mark, on the front of him: the same as they scratch into people in level 3. (A bit of a ball, so it stretches as he does)
    this.steps = Array.from({ length: STEPS + 1 }, (_, k) => hotdogMark(k / STEPS, 256));
    const bent = new THREE.SphereGeometry(1, 14, 8, Math.PI / 2 - 0.95, 1.9, Math.PI / 2 - 0.5, 1).translate(0, 0, -1);
    const lit = (o) => new THREE.Mesh(bent, new THREE.MeshBasicMaterial({ map: this.steps[0].map, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8, ...o }));
    this.mark = lit({});
    this.wisp = lit({ blending: THREE.AdditiveBlending });
    this.mark.renderOrder = 3, this.wisp.renderOrder = 4;
    this.sparks = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.02, 0.02), new THREE.MeshBasicMaterial({ color: 0x9fe6ff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }), SPARKS);
    this.sparks.frustumCulled = false;
    this.root.add(this.mark, this.wisp, this.sparks);
    // what comes out of it
    const link = new THREE.CapsuleGeometry(0.125, 0.2, 2, 7).toNonIndexed();
    link.computeVertexNormals();
    this.links = new THREE.InstancedMesh(link, wet(), LINKS * 2);
    for (let i = 0; i < LINKS * 2; i++) this.links.setColorAt(i, _k.set(MEAT[i % 4]));
    // what they turn into, on the way to being Franks
    const big = new THREE.CapsuleGeometry(0.24, 1.15, 3, 9).toNonIndexed();
    big.computeVertexNormals();
    this.big = new THREE.InstancedMesh(big, wet(), MOST);
    for (let i = 0; i < MOST; i++) this.big.setColorAt(i, _k.set(MEAT[i % 3]));
    // and what it all leaves on the road
    this.pools = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 9).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.86, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), POOLS);
    for (let i = 0; i < POOLS; i++) this.pools.setColorAt(i, _k.set(['#3a0406', '#4e0709', '#2c0305'][i % 3]));
    for (const m of [this.links, this.big, this.pools, this.lumps]) m.frustumCulled = false, this.root.add(m);
  }

  // His bones as they came
  straight() {
    for (const [o, [q, s]] of this.was) o.quaternion.copy(q), o.scale.copy(s);
    this.scenery.castGuy.play('Idle', 0, 1, true);
  }

  lay(d) {
    const [cx, cz, x, z, n] = d.sp;
    const key = d.sp.join();
    if (key === this.key) return;
    this.key = key;
    const c = { x: cx / 100, z: cz / 100 };
    this.guy = { x: x / 100, z: z / 100 };
    this.mid = middle(c);
    this.ring = ringOf(c, n);
    // each string's way: out of him, down onto the road, and round by where they'll stand up, till it meets the other behind you
    this.ways = [1, -1].map((side) => {
      const g = this.guy;
      const pts = [V(g.x + side * 0.05, 1.02, g.z + 0.24), V(g.x + side * 0.1, 0.62, g.z + 0.5), V(g.x + side * 0.22, 0.09, g.z + 0.72), V(g.x + side * 0.9, 0.09, g.z + 0.75)];
      for (const q of this.ring) if (q.side === side) pts.push(V(q.x, 0.09, q.z));
      const way = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      way.arcLengthDivisions = 300;
      return { way, long: way.getLength() };
    });
  }

  scene(d, dt, time, guy) {
    if (!this.root) this.build();
    this.root.visible = true;
    this.lay(d);
    // (its own clock, near the host's; and after it, it's all over)
    const T = d.st === 'spill' ? d.t : S.end;
    this.T = this.T === null || Math.abs(this.T - T) > 0.3 ? T : Math.min(S.end, this.T + dt);
    this.pose(this.T, dt, time, guy);
    this.spread(this.T, time);
  }

  // Him
  pose(T, dt, time, guy) {
    const { x, z } = this.guy;
    const w = (f, p = 0) => Math.sin(time * f + p);
    const swell = soft((T - S.swell) / (S.split - S.swell));
    const hurt = soft((T - 0.7) / 0.6);
    const rip = T - S.split;
    const empty = soft((T - S.gone) / 0.55); // (there's nothing in there to hold him up)
    for (const [o, [q, s]] of this.was) o.quaternion.copy(q), o.scale.copy(s);
    if (guy.name !== 'Idle') guy.play('Idle', 0, 1, true);
    guy.update(dt);
    const turn = (name, rx, ry = 0, rz = 0) => this.bones.get(name)?.quaternion.multiply(_q.setFromEuler(_e.set(rx, ry, rz)));
    const snap = (t) => soft((T - t) / 0.07);
    const [a, b, neck] = S.snaps.map(snap);
    // (bent over it, both hands on it; then right back, as far as he goes, and past that)
    const back = soft((T - S.swell - 0.2) / 1);
    turn('Spine', mix(0.3 * hurt, -0.5, back) + 0.05 * swell * w(31), 0.04 * swell * w(23, 1), 0.05 * swell * w(27, 2));
    turn('Head', mix(0.4 * hurt, -0.55, back) + 0.1 * swell * w(37), 1.9 * neck, 0.35 * neck);
    for (const [side, s, broke] of [['L', 1, a], ['R', -1, b]]) {
      turn('UpperArm' + side, mix(-0.55 * hurt, 0.2, back), 0, s * (mix(0, 0.85, back) + 0.12 * swell * w(19, s)));
      turn('Forearm' + side, mix(-1.25 * hurt, 1.9, broke) + 0.12 * broke * w(29, s), 0, mix(-s * 0.7 * hurt, 0, back));
    }
    turn('ThighL', -0.12 * hurt, 0, 0.12 * hurt), turn('ThighR', -0.12 * hurt, 0, -0.12 * hurt), turn('ShinL', 0.24 * hurt), turn('ShinR', 0.24 * hurt);
    const shiver = 0.02 * swell * (1 - empty);
    guy.root.position.set(x + shiver * w(43), 0.015 * empty, z + shiver * w(39, 1));
    guy.root.rotation.set(0, 0, 0);
    guy.root.scale.set(1 + 0.35 * empty, 1 - 0.965 * empty, 1 + 0.5 * empty);
    // his belly, till it goes
    const full = soft((T - S.swell + 0.4) / 1.9);
    const big = rip < 0 && full > 0.01;
    this.belly.visible = this.lumps.visible = big;
    let r = 0;
    if (big) {
      const beat = 1 + 0.05 * w(17) * full + 0.04 * w(41);
      r = mix(0.12, 0.26, full) * beat;
      const [by, bz] = [mix(1.08, 1.04, full), z + mix(0.02, 0.13, full)];
      this.belly.position.set(x + shiver * w(43), by, bz), this.belly.scale.set(r * 1.02, r * 1.12, r);
      this.belly.material.color.set(APRON).lerp(_k.set(0xd8604a), soft((full - 0.45) / 0.55)); // (stretched)
      this.lumps.material.color.copy(this.belly.material.color);
      for (let i = 0; i < 7; i++) {
        // (they go round in there, and push)
        const p = time * (1.1 + 0.5 * some(i)) * (i % 2 ? 1 : -1) + i * 2.4;
        _v.set(Math.sin(p) * 0.8, Math.sin(time * (1.7 + some(i, 2)) + i) * 0.75, 0.75 + 0.2 * w(3, i)).normalize().multiplyScalar(r * (0.82 + 0.14 * w(7 + i, i)));
        this.lumps.setMatrixAt(i, _m.compose(_v.add(this.belly.position), _q.setFromEuler(_e.set(0.4 * w(5, i), 0, p)), _s.setScalar(r * (0.34 + 0.12 * some(i, 3)))));
      }
      this.lumps.instanceMatrix.needsUpdate = true;
    }
    this.brand(T, time, full, r);
    this.gore.root.position.set(guy.root.position.x, 0, guy.root.position.z + 0.06);
    this.gore.update(T < S.end ? rip : 99, S.gone - S.split, time);
    this.gore.guts.visible = rip > 0.5 && T < S.gone; // (after that they're all off round you)
    this.gore.wall.visible = false; // (there isn't one)
    const { cartGlow } = this.scenery;
    this.glow = T < S.end ? 9 * soft(T / 0.4) * (1 - soft((T - S.end + 0.8) / 0.8)) + 14 * Math.exp(-Math.max(0, rip) * 5) * (rip > 0 ? 1 : 0) : 0;
    cartGlow.position.set(x + 1.1, 2.3, z + 2.3);
    cartGlow.color.set(0xffd8b0).lerp(_k.set(0xff5040), rip > 0 ? 0.45 : 0.3 * swell);
    if (rip < 0) cartGlow.color.lerp(_k.set(0x4fbdea), 0.55 * soft((T - S.mark) / 0.8) * (1 - 0.4 * swell));
    cartGlow.distance = 11;
    if (T > S.gone + 0.8 && T < S.end) {
      // (over all of you, once it's round you)
      cartGlow.position.set(this.mid.x, 4.6, this.mid.z);
      cartGlow.color.set(0xffc8a8);
      cartGlow.distance = 16;
      this.glow *= 7;
    }
  }

  // The mark, coming up through his apron from the inside, a line at a time; and then it lights up, and goes the way his belly goes
  brand(T, time, full, r) {
    const on = T >= S.mark && T < S.split;
    this.mark.visible = this.wisp.visible = this.sparks.visible = on;
    // (them, a long way off. It has to be told when it's over, too)
    if (T < S.end) chant(this.game.sound, 0.35 * soft((T - S.mark) / 1.5) * (1 - soft((T - S.split) / 0.5)), 900, T);
    if (!on) return;
    const go = clamp((T - S.mark) / (S.lit - S.mark));
    const o = this.steps[Math.floor(go * STEPS + 0.001)];
    for (const m of [this.mark, this.wisp]) if (m.material.map !== o.map) m.material.map = o.map;
    const flare = T < S.lit ? 0 : Math.exp(-(T - S.lit) * 2);
    const { camera } = this.game;
    // on his chest to start with, however he's bent; and then it's on the front of all that
    const spine = this.bones.get('Spine');
    this.scenery.castGuy.root.updateMatrixWorld(true);
    spine.matrixWorld.decompose(_v, _q, _s);
    _v.add(_w.set(0, 0.17, 0.19).applyQuaternion(_q));
    const k = soft(full * 1.3);
    _w.set(this.belly.position.x, this.belly.position.y + 0.06, this.belly.position.z + r * 1.12);
    _v.lerp(_w, k);
    _q.slerp(_turn.identity(), k);
    const wide = mix(0.27, 0.34, k) * (1 + 0.04 * k * Math.sin(time * 17));
    for (const m of [this.mark, this.wisp]) {
      m.position.copy(_v), m.quaternion.copy(_q), m.scale.set(wide, wide * 0.82, mix(0.1, r * 1.05, k));
      m.material.depthTest = k < 0.6; // (what's in there pushes out past it, and it's still on him)
    }
    this.mark.material.color.setScalar(1 + 1.6 * flare + 0.25 * soft((T - S.lit) / 0.3) * (1 + Math.sin(time * 21)));
    // (and it comes off him, like smoke)
    const rise = (time * 0.7) % 1;
    this.wisp.position.z += 0.02 + 0.16 * rise, (this.wisp.position.y += 0.1 * rise);
    this.wisp.material.color.set(0x3aa4d2).multiplyScalar(soft((T - S.lit) / 0.3) * (1 - rise) * Math.min(1, rise * 6) * 0.9);
    const [tx, ty] = o.tip ? [(o.tip[0] / 256 - 0.5) * wide * 1.6, (0.5 - o.tip[1] / 128) * wide * 0.8] : [0, 0];
    _w.set(tx, ty, 0.03).applyQuaternion(_q).add(_v);
    for (let i = 0; i < SPARKS; i++) {
      const life = 0.25 + 0.3 * some(i, 51);
      const beat = time / life + some(i, 52);
      const t = beat % 1;
      const a = some(i + Math.floor(beat) * 7, 53) * 6.283;
      const v = (0.08 + 0.22 * some(i, 54)) * t;
      _s.setScalar(go > 0 && go < 1 ? (1 - t) * (0.6 + some(i, 55)) : 0);
      this.sparks.setMatrixAt(i, _m.compose(_v.set(_w.x + Math.cos(a) * v, _w.y + Math.sin(a) * v - 0.2 * t * t, _w.z + 0.1 * t), camera.quaternion, _s));
    }
    this.sparks.instanceMatrix.needsUpdate = true;
  }

  // What was in him
  spread(T, time) {
    const out = soft((T - S.run + 0.55) / 0.8) * 0.12 + 0.88 * mix(clamp((T - S.run) / (S.round - S.run)), soft((T - S.run) / (S.round - S.run)), 0.5);
    const up = this.ring.map((q) => (T - q.t) / S.up);
    let pool = 0;
    this.ways.forEach(({ way, long }, n) => {
      const side = n ? -1 : 1;
      const head = T > S.split + 0.35 ? long * out : 0;
      const mine = this.ring.map((q, k) => [q, k]).filter(([q]) => q.side === side);
      const point = (s, to) => {
        way.getPointAt(clamp(s / long), to);
        const free = clamp((s - 1) / 1.5);
        // (they swim. And they're still at it when they've stopped)
        const go = T < S.round ? 1 : 0.25;
        const off = 0.17 * free * go * Math.sin(s * 3.1 - time * 9 + n) + 0.12 * free * Math.sin(s * 1.3 + n * 2);
        const a = Math.atan2(to.x - this.mid.x, to.z - this.mid.z);
        to.x += Math.sin(a) * off, to.z += Math.cos(a) * off;
        return to;
      };
      for (let i = 0; i < LINKS; i++) {
        const s = head - i * GAP;
        let size = s > 0 && T < S.end ? Math.min(1, s / 0.3) * (1 + 0.14 * Math.sin(time * 11 + i * 1.7)) : 0;
        if (size) {
          point(s, _v), point(s + 0.06, _w);
          // (the ones nearest whoever's getting up are what he's getting up out of)
          for (const [q, k] of mine) if (up[k] > 0 && Math.hypot(_v.x - q.x, _v.z - q.z) < 1.15) size *= 1 - soft(up[k] * 1.4);
          if (T > S.turn) size *= 1 - soft((T - S.turn) / 0.8);
          _w.sub(_v);
          _q.setFromUnitVectors(_y, _w.lengthSq() > 1e-8 ? _w.normalize() : _y);
        }
        this.links.setMatrixAt(n * LINKS + i, _m.compose(_v, _q, _s.setScalar(size)));
      }
      // it's wet, where they've been
      for (let i = 0; i < 38; i++) {
        const s = 1.3 + ((long - 1.3) * i) / 37;
        const r = head > s ? (0.1 + 0.26 * some(i, 31 + n)) * soft((head - s) / 1.2) : 0;
        if (r) way.getPointAt(clamp(s / long), _v);
        _v.y = 0.02 + 0.0006 * i;
        this.pools.setMatrixAt(pool++, _m.compose(_v.set(_v.x + 0.3 * (some(i, 32) - 0.5), _v.y, _v.z + 0.3 * (some(i, 33) - 0.5)), _q.setFromAxisAngle(_y, some(i, 34) * 6), _s.set(r * 1.3, 1, r)));
      }
    });
    // and under him
    for (let i = 0; pool < POOLS; i++, pool++) {
      const a = some(i, 41) * 6.283;
      const far = 0.7 * some(i, 42);
      const r = (0.18 + 0.4 * some(i, 43)) * (0.5 * soft((T - S.split - 0.2) / 0.8) + 0.8 * soft((T - S.gone) / 0.5));
      this.pools.setMatrixAt(pool, _m.compose(_v.set(this.guy.x + Math.cos(a) * far, 0.05 + 0.0006 * i, this.guy.z + 0.3 + Math.sin(a) * far), _q.identity(), _s.set(r, 1, r * 0.8)));
    }
    // up they get
    for (let k = 0; k < MOST; k++) {
      const q = this.ring[k];
      const u = q ? up[k] : -1;
      const left = u > 1 ? 1 - soft((u - 1.1) / 0.35) : 1; // (and he's out of it)
      const grown = u > 0 && left > 0 ? soft(u) : 0;
      if (grown) {
        const tip = (1 - soft(u * 1.15)) * 1.5 + 0.09 * Math.sin(time * 27 + k) * (1 - clamp(u - 0.8));
        _q.setFromEuler(_e.set(tip * Math.cos(k * 2.1), 0, tip * Math.sin(k * 2.1)));
        const h = mix(0.25, 1, grown) * mix(0.55, 1, left);
        _v.set(q.x, 0.1 + 0.74 * h * Math.cos(tip * 0.9), q.z);
        this.big.setMatrixAt(k, _m.compose(_v, _q, _s.set(mix(0.35, 1.12 + 0.1 * Math.sin(time * 19 + k), grown) * left, h, mix(0.35, 1.12, grown) * left)));
      } else this.big.setMatrixAt(k, _m.makeScale(0, 0, 0));
    }
    this.links.visible = this.big.visible = T < S.end;
    for (const m of [this.links, this.big, this.pools]) m.instanceMatrix.needsUpdate = true;
  }

  // Something's happened (spill.js)
  beat(e) {
    const g = this.game;
    const shake = { snap: 0.16, howl: 0.2, rip: 0.5, gone: 0.3, turn: 0.35 }[e.what];
    if (shake) g.shake = Math.max(g.shake, shake);
    if (e.what === 'stand') g.burstChunks(e.x, 0.5, e.z, 0, 0, 9, 3, true);
  }

  // The camera, for game.js cutCamera: true while it's on
  film(d, dt) {
    if (d?.st !== 'spill' || d.explore || !this.on || this.T === null || !this.guy) return false;
    const { game, guy: G, mid: C, T } = this;
    const cam = game.camera;
    game.hud.setCinematic(true);
    document.body.classList.add('filming');
    game.weapon.visible = false;
    const tall = cam.aspect < 1.2;
    const m = game.motion ?? 1;
    const q = (Math.min(1, game.shake / 0.3) ** 2 * 0.07 + 0.006) * m;
    const j = (f) => q * Math.sin(game.time * f);
    const at = (p, to) => (cam.up.set(0, 1, 0), cam.position.set(p[0] + j(37), p[1] + j(43), p[2] + j(31)), cam.lookAt(...to));
    let fov = 50;
    if (T < S.swell - 0.2) {
      // over your heads at him; and in
      const k = soft(T / (S.swell - 0.4));
      at([G.x + mix(1.3, 0.3, k), mix(1.75, 1.42, k), G.z + mix(3.4, 1.5, k)], [G.x, mix(1.3, 1.24, k), G.z]);
    } else if (T < S.split) {
      const k = clamp((T - S.swell + 0.2) / (S.split - S.swell + 0.2));
      at([G.x - mix(1.15, 0.85, k), mix(0.85, 0.95, k), G.z + mix(1.75, 1.5, k)], [G.x, mix(1.12, 1.24, k), G.z]);
      fov = 52;
    } else if (T < S.run - 0.1) {
      const k = clamp((T - S.split) / (S.run - 0.1 - S.split));
      at([G.x + mix(0.25, 0.4, k), mix(1.1, 1, k), G.z + mix(1.9, 2.45, k)], [G.x, mix(1.2, 1, k), G.z]);
      fov = 54;
    } else if (T < S.gone + 0.8) {
      // down on the road, with it coming at you
      const k = (T - S.run + 0.1) / (S.gone + 0.9 - S.run);
      at([G.x + mix(0.5, 0.2, k), mix(0.42, 0.3, k), G.z + mix(2.6, 2.95, k)], [G.x + mix(0.05, 0, k), mix(0.75, 0.32, soft(k)), G.z]);
      fov = 56;
    } else if (T < S.stand + 0.35) {
      // from up there: what they're doing
      const k = clamp((T - S.gone - 0.8) / (S.stand - S.gone - 0.45));
      at([C.x + mix(0.8, -0.8, k), mix(7.4, 8.6, k) + (tall ? 4 : 0), Math.min(43.2, C.z + 3.4)], [C.x, 0, C.z - 0.2]);
      fov = 68;
    } else if (T < S.turn - 0.05) {
      // and from right in the middle of it, round and round
      const k = clamp((T - S.stand - 0.35) / (S.turn - 0.4 - S.stand));
      const a = mix(-0.5, 4.1, k * 0.6 + 0.4 * soft(k));
      at([C.x - Math.sin(a) * 0.7, 2.5, C.z + Math.cos(a) * 0.7], [C.x + Math.sin(a) * RING_AT, 0.85, C.z - Math.cos(a) * RING_AT]);
      fov = 58;
    } else {
      const k = clamp((T - S.turn) / (S.end - S.turn));
      at([C.x + mix(4.2, 3.7, k), mix(3.4, 3, k), Math.min(43.3, C.z + mix(5.2, 4.8, k))], [C.x - 0.4, 0.8, C.z - 0.8]);
      fov = 60;
    }
    fov = Math.min(100, tall ? fov * 1.35 : fov);
    if (Math.abs(cam.fov - fov) > 0.05) (cam.fov = fov), cam.updateProjectionMatrix();
    // (game.js cutCamera puts your own eyes back after)
    game.filmed = true;
    game.cutT = T, (game.cutOut = undefined);
    game.cutAt = undefined;
    game.cutPos = cam.position.clone(), (game.cutQuat = cam.quaternion.clone());
    return true;
  }
}
const RING_AT = 5;
const [_v, _w, _s, _y, _q, _m, _k, _e] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0), V(0, 1, 0), new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Color(), new THREE.Euler()];
const _turn = new THREE.Quaternion();
