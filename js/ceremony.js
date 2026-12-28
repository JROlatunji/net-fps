// Jamal's given what he needs for it (the Groom, Dec 28: transformation animations like the ones another agent made, in the game's own look). Straight after nearly.js, with ?guns=1 and somebody
// playing him: out over the Earth, on a plate of the station. His champagne goes up in gold; rings come up round him and ribbons of light; a flash, and his spacesuit's gone and he's off the floor
// with his arms out; the armour flies in, feet first (regalia.js has what lands when); a last burst for his bow tie; down he comes; and what was in the bottle's in his hand again, only
// now it's a rifle (sidearm.js). Nobody says anything. The camera, the times and what happens are Claude's, after the other agent's, NOT approved.
import * as THREE from 'three';
import { castModel } from './cast.js';
import { DEEP, Forge, GLOW, GOLD, RUBBER, SATIN, TRIM, forged } from './forge.js';
import { DRESSING } from './guns.js';
import { HOME } from './opening.js';
import { DRIFT, LANDS, dress } from './regalia.js';
import { light, makeGun, star } from './sidearm.js';
import { suitUp } from './spacesuit.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const { sin, cos, exp, PI } = Math;
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (a, b, v) => ((v = clamp((v - a) / (b - a))), v * v * (3 - 2 * v));
const wave = (t, a, b, c, d) => soft(a, b, t) * (1 - soft(c, d, t));
const bell = (v) => exp(-v * v);
const some = (n, k = 1) => (((sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const clean = (n) => n.replace(/\W/g, '');
const P = V(0, 70, 120); // where it is, off the station
const [GOLDEN, VIOLET, PALE] = [0xffc84e, 0xb45cff, 0xffffff];
const T = { gone: 2.24, last: 4.95, land: 6.35, gun: 7.35 }; // s: the flash; the last of it; his feet on the floor; and the rifle

export class Ceremony {
  constructor(station) {
    Object.assign(this, { station, game: station.game, own: [], on: false });
    this.root = new THREE.Group();
    this.root.position.copy(P), (this.root.visible = false);
    station.root.add(this.root);
    // --- what he's stood on: twelve plates and a rim, and rings let into it
    const f = new Forge();
    const n = 12;
    const at = (r, i, y) => [r * sin((i / n) * 2 * PI), y, r * cos((i / n) * 2 * PI)];
    for (let i = 0; i < n; i++) {
      f.quad(at(0.5, i, 0), at(0.5, i + 1, 0), at(0.02, i + 1, 0), at(0.02, i, 0), DEEP).quad(at(1.5, i, 0), at(1.5, i + 1, 0), at(0.56, i + 1, 0), at(0.56, i, 0), i % 2 ? RUBBER : SATIN);
      f.quad(at(0.56, i, 0), at(0.56, i + 1, 0), at(0.5, i + 1, 0), at(0.5, i, 0), TRIM).quad(at(1.58, i, 0), at(1.58, i + 1, 0), at(1.5, i + 1, 0), at(1.5, i, 0), TRIM);
      f.quad(at(2.1, i, -0.05), at(2.1, i + 1, -0.05), at(1.58, i + 1, 0), at(1.58, i, 0), i % 3 ? RUBBER : DEEP).quad(at(2.1, i, -0.2), at(2.1, i + 1, -0.2), at(2.1, i + 1, -0.05), at(2.1, i, -0.05), GOLD);
      f.quad(at(1.2, i, -0.9), at(1.2, i + 1, -0.9), at(2.1, i + 1, -0.2), at(2.1, i, -0.2), DEEP);
    }
    this.root.add(new THREE.Mesh(this.keep(f.geometry(false)), this.keep(forged(this.game))));
    // --- the light: rings, ribbons, sparks, and stars
    const glow = (color) => this.keep(new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }));
    this.rings = [0, 1, 2].map((i) => {
      const g = new Forge();
      const m = 20;
      const q = (r, k, y = 0) => [r * sin((k / m) * 2 * PI), y, r * cos((k / m) * 2 * PI)];
      for (let k = 0; k < m; k++) g.quad(q(1, k), q(1, k + 1), q(0.955, k + 1), q(0.955, k), GLOW), k % 2 || g.quad(q(0.92, k - 0.12), q(0.92, k + 0.12), q(k % 4 ? 0.87 : 0.78, k + 0.12), q(k % 4 ? 0.87 : 0.78, k - 0.12), GLOW);
      // (standing up on its edge as well, so you still see it from the side)
      for (let k = 0; k < m; k++) g.quad(q(1, k, -0.012), q(1, k + 1, -0.012), q(1, k + 1, 0.012), q(1, k, 0.012), GLOW);
      const o = new THREE.Mesh(this.keep(g.geometry(false)), glow(i === 1 ? GOLDEN : 0xc9a0ff));
      this.root.add(o);
      return o;
    });
    this.ribbons = Array.from({ length: 6 }, (_, j) => {
      const g = this.keep(new THREE.BufferGeometry());
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(RIB * 6), 3));
      g.setIndex(Array.from({ length: RIB - 1 }, (_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3]).flat());
      const o = new THREE.Mesh(g, glow(j % 2 ? GOLDEN : VIOLET));
      o.frustumCulled = false;
      this.root.add(o);
      return o;
    });
    this.sparks = new THREE.InstancedMesh(this.keep(new THREE.OctahedronGeometry(1, 0)), glow(PALE), 420);
    this.stars = new THREE.InstancedMesh(this.keep(new THREE.PlaneGeometry(1, 1)), this.keep(light(star(4, 0), PALE)), 60);
    for (const o of [this.sparks, this.stars]) (o.frustumCulled = false), (o.renderOrder = 6), this.root.add(o);
    this.gun = makeGun(this.game);
    this.root.add(this.gun.root);
  }
  keep(o) {
    this.own.push(o);
    return o;
  }

  // Him, in what he had on, with all of it ready
  board() {
    const a = castModel('groom');
    if (!a) return;
    const f = (this.jamal = this.game.crewFigure(a));
    f.root.traverse((o) => ((o.userData.shared = true), o.name === 'Rage' && (o.visible = false)));
    f.update(0.01);
    this.suit = suitUp(f, this.game, 'groom');
    f.root.traverse((o) => o.isSkinnedMesh && (o.userData.suit ? (this.cloth = o) : (this.skin ??= o)));
    this.kit = dress(f, this.game);
    // (each of his bones, as he's made: so he can be turned about his own up, across and forwards, whichever way they point)
    const { bones, boneInverses } = this.skin.skeleton;
    this.bones = {};
    const q = boneInverses.map((m) => new THREE.Quaternion().setFromRotationMatrix(m.clone().invert()));
    bones.forEach((b, i) => { const up = bones.indexOf(b.parent); if (up >= 0) this.bones[clean(b.name)] = { b, q: q[i], back: q[i].clone().invert(), rest: q[up].clone().invert().multiply(q[i]), size: b.scale.clone() }; });
    this.root.add(f.root);
  }
  turn(name, x, y = 0, z = 0) {
    const o = this.bones[name];
    if (o) o.b.quaternion.copy(o.rest).multiply(o.back).multiply(_q.setFromEuler(_e.set(x, y, z, 'YXZ'))).multiply(o.q);
  }

  update(t, dt, time) {
    const S = this.station;
    if (!this.on) (this.on = true), S.lend(), this.board();
    this.t = t;
    S.root.visible = this.root.visible = true;
    for (const o of [S.ship, S.inside, S.dawn, S.fresh, S.panel, S.wisp, S.sparks, S.burning, S.streaks, S.crumbs, S.station, S.devoted.root, S.cake, S.halo]) o.visible = false;
    for (const o of [...S.last, ...S.franks]) o.root.visible = false;
    S.space.visible = true;
    S.earth(120, 0.5, 0.25, 0.42, P.toArray());
    if (!this.jamal) return;
    this.body(t);
    this.armour(t);
    this.root.updateMatrixWorld(true);
    this.shine(t);
    this.sound(t);
    void dt, time;
  }
  leave() {
    if (!this.on) return;
    (this.on = false), (this.root.visible = false), (this.last = undefined);
    this.station.sun.target.position.set(0, 0, 0);
    this.jamal?.root.removeFromParent(), this.jamal?.dispose();
    this.jamal = this.suit = this.kit = this.cloth = this.skin = null;
  }

  // --- What he does ---
  body(t) {
    const off = soft(1.7, 2.75, t); // off the floor,
    const fall = soft(5.85, T.land, t); // and down on to it again
    const air = off * (1 - fall ** 2);
    const land = wave(t, T.land - 0.06, T.land + 0.04, T.land + 0.12, T.land + 0.65);
    const wide = off * (1 - soft(5.7, 6.4, t)); // arms out
    const hold = soft(T.gun - 0.55, T.gun - 0.05, t); // the rifle hand coming up for it
    const look = wave(t, 0.25, 0.8, 1.35, 2.1); // at the bottle
    const { root } = this.jamal;
    this.lift = 0.5 * air + 0.04 * air * sin(t * 4);
    root.position.y = this.lift - 0.07 * land + 0.012 * off;
    // (he starts side on, and comes round to face you as it takes him)
    root.rotation.y = 0.42 * (1 - soft(1.6, 2.6, t)) - 0.22 * hold;
    this.turn('Spine', 0.03 * sin(3 * t) - 0.16 * wide + 0.3 * land, 0.12 * (1 - wide) * (1 - hold) - 0.1 * hold, 0);
    this.turn('Neck', 0, 0, 0);
    this.turn('Head', 0.34 * look - 0.14 * wide + 0.3 * land + 0.02 - 0.06 * hold, -0.4 * look + 0.05 * sin(2 * t) + 0.26 * hold, 0.05 * sin(2 * t));
    for (const [e, s] of [['L', 1], ['R', -1]]) {
      const r = s < 0;
      const up = r ? look : 0;
      const g = r ? hold : 0;
      this.turn('UpperArm' + e, (0.14 - 0.4 * up - 0.1 * wide) * (1 - g) + 0.12 * g, 0, s * (-0.36 + (0.9 + 0.1 * sin(t * 4 + s)) * wide + 0.12 * land - 0.0 * g));
      this.turn('Forearm' + e, (-0.24 - 1.1 * up - 0.2 * wide) * (1 - g) - 2.05 * g, 0.05 * s, s * (-0.12 + 0.2 * wide));
      this.turn('Hand' + e, 0, 0, 0);
      // (one knee up, the other leg trailing; and down on both, bent)
      this.turn('Thigh' + e, -0.03 - (0.32 + 0.3 * s) * air - 0.55 * land, 0, s * (0.07 + 0.09 * soft(5.9, 6.4, t) + 0.03 * wide));
      this.turn('Shin' + e, 0.05 + (0.5 + 0.35 * s) * air + 0.95 * land, 0, -s * 0.04);
      this.turn('Foot' + e, 0.5 * air - 0.03 - 0.4 * land, 0, 0);
    }
    const b = this.bones.Bottle;
    if (b) b.b.scale.copy(b.size).multiplyScalar(Math.max(0.0001, 1 - soft(1.75, 2.15, t)));
    this.air = air;
  }
  // --- What he's got on ---
  armour(t) {
    const { kit, cloth, suit } = this;
    const done = t > T.gone;
    cloth.visible = !done, (suit.hat.visible = !done && t < T.gone - 0.02);
    kit.under.visible = kit.over.visible = done;
    kit.hang(t, 0.25 + 1.1 * this.air, 0.35 * this.air + 0.5 * wave(t, 5.9, 6.2, 6.35, 6.9));
    for (const [n, when] of Object.entries(LANDS)) {
      const o = kit.pieces[n];
      const k = soft(when - 0.62, when, t);
      const r = 1 - k;
      const d = DRIFT[n];
      // (its own way's the same way as his: across, up and forwards. It tumbles in, a bit too big, and snaps shut)
      _v.set(...d).multiplyScalar(r * 1.25).applyQuaternion(o.q);
      o.bone.position.copy(o.p).add(_v.multiply(o.s));
      o.bone.quaternion.copy(o.q).multiply(_q.setFromEuler(_e.set(r * 2.6, r * 4.4 * (d[0] < 0 ? -1 : 1), r * 1.2)));
      const shut = 1 + 0.16 * bell((t - when - 0.03) / 0.07);
      o.bone.scale.copy(o.s).multiplyScalar(k <= 0.001 ? 0.0001 : (0.25 + 0.75 * soft(0, 0.6, k)) * shut);
    }
    // (white hot, and cooling)
    const hot = 1 + 5 * bell((t - T.last) / 0.16) + 1.6 * wave(t, 2.5, 3.2, 4.6, 5.6) * (0.5 + 0.5 * sin(t * 17)) * 0.3;
    kit.material.emissive.setScalar(hot + 3.5 * bell((t - T.gone - 0.1) / 0.18));
    // the rifle: out of the light, in the hand that had the bottle; barrel up, by his shoulder
    const g = soft(T.gun - 0.05, T.gun + 0.16, t);
    this.gun.root.visible = g > 0.01;
    if (this.gun.root.visible) {
      const { b } = this.bones.HandR;
      this.jamal.root.updateMatrixWorld(true);
      b.getWorldPosition(_v), this.root.worldToLocal(_v);
      this.gun.root.quaternion.setFromEuler(_e.set(1.18, 0.35 + PI, 0.16 + (1 - g) * 3, 'YXZ'));
      this.gun.root.scale.setScalar(0.92 * g);
      // (the grip's in his fist)
      this.gun.root.position.copy(_v).add(_w.set(0, 0.1, 0.12).multiplyScalar(0.92 * g).applyQuaternion(this.gun.root.quaternion)).add(_w.set(0, 0.03, 0.03));
      this.gun.lit.color.setScalar(1 + 3 * bell((t - T.gun - 0.1) / 0.2) + 1.4 * bell((t - 8.45) / 0.14));
    }
  }

  // --- The light ---
  flare(p, color, w, k, h = w) {
    if (k < 0.02 || this.stars.count >= 60) return;
    this.stars.setColorAt(this.stars.count, _c.set(color).multiplyScalar(k));
    this.stars.setMatrixAt(this.stars.count++, _m.compose(p, this.look, _s.set(w, h, 1)));
  }
  mote(p, color, r, k) {
    if (k < 0.02 || this.sparks.count >= 420) return;
    this.sparks.setColorAt(this.sparks.count, _c.set(color).multiplyScalar(k));
    this.sparks.setMatrixAt(this.sparks.count++, _m.compose(p, _i, _s.set(r, r * 2.2, r)));
  }
  shine(t) {
    this.look ??= new THREE.Quaternion();
    this.look.copy(this.game.camera.quaternion);
    this.stars.count = this.sparks.count = 0;
    const on = wave(t, 0.45, 1.7, 4.9, 6);
    const [one, two, three, four] = [T.gone, T.last, T.land, T.gun + 0.05].map((s) => bell((t - s) / 0.15));
    const mid = V(0, 1.26 + this.lift, 0.24);
    const hand = this.root.worldToLocal(this.bones.HandR.b.getWorldPosition(V()));
    const [fx, fy] = [hand, V()];
    // the bottle, going up in gold
    const lit = wave(t, 0.34, 1.4, 1.95, 2.35);
    this.flare(fx, GOLDEN, 0.7 + 0.1 * sin(t * 30), lit * 0.9), this.flare(fx, 0xfff0b0, 1.5, lit * 0.7, 0.07);
    for (let j = 0; j < 46; j++) { const f = (some(j) + t * 0.9) % 1; const a = j * 2.39 + f * 3; this.mote(fy.copy(hand).add(_w.set(cos(a) * 0.26 * f, f * 0.55, sin(a) * 0.24 * f)), j % 3 ? GOLDEN : PALE, 0.011, lit * (1 - f)); }
    // round him, all the way up
    for (let j = 0; j < 110; j++) {
      const f = (some(j + 43) + t * (0.25 + 0.4 * some(j + 5))) % 1;
      const a = 2.4 * j + t * 1.9;
      const r = 0.5 + 1.15 * some(j + 8) * (0.45 + 0.5 * f);
      this.mote(fy.set(r * sin(a), f * 3.2, r * cos(a)), j % 3 ? VIOLET : GOLDEN, 0.007 + 0.009 * some(2 * j), sin(f * PI) * on);
    }
    this.ribbons.forEach((o, j) => {
      const q = t - 0.6 - j * 0.1;
      const life = wave(q, 0, 0.6, 3.9, 4.8);
      if (!(o.visible = life > 0.02)) return;
      o.material.opacity = life * (j < 2 ? 1 : 0.65);
      const list = o.geometry.attributes.position;
      for (let i = 0; i < RIB; i++) {
        const f = i / (RIB - 1);
        const a = (q - 0.68 * f) * (j < 3 ? 6.15 : 4.37) + (j * 2 * PI) / 3;
        const h = 0.04 + 2.7 * soft(0, 4.6, q - 0.89 * f) + 0.16 * sin(a + j);
        const d = (0.72 + 0.14 * sin(j * 3 + q * 4) + 0.14 * f) * (0.25 + 0.75 * soft(0, 0.7, q)) + 0.5 * soft(3.8, 4.8, q);
        for (const k of [0, 1]) list.setXYZ(i * 2 + k, d * cos(a), h + (k - 0.5) * 0.045 * (1 - f), d * sin(a));
        if (!i) this.flare(fy.set(d * cos(a), h, d * sin(a)), j % 2 ? GOLDEN : VIOLET, 0.3, life);
      }
      list.needsUpdate = true;
    });
    this.rings.forEach((o, j) => {
      const f = soft(0.75 + j * 0.28, 5 + j * 0.14, t);
      let k = 0.8 + j * 0.17 + 0.2 * sin(PI * f) + 0.5 * soft(4.9, 6, t);
      let a = on * 0.9 * (1 - soft(4.85, 5.7, t));
      o.position.y = 0.03 + (j === 1 ? f * 2.6 : j === 2 ? 0.46 + 0.48 * sin(f * 3) : 0);
      // (and out along the floor, as he lands)
      if (!j && t > 6) (k = 0.4 + 2.2 * soft(T.land - 0.03, T.land + 0.55, t)), (a = wave(t, T.land - 0.03, T.land, T.land + 0.15, T.land + 0.6) * 1.2);
      o.scale.setScalar(k), (o.rotation.y = t * (j === 1 ? -1 : 1)), (o.material.opacity = a), (o.visible = a > 0.01);
    });
    // each piece, as it lands
    for (const [n, when] of Object.entries(LANDS)) {
      const g = wave(t, when - 0.5, when - 0.25, when - 0.05, when + 0.14);
      const k = bell((t - when) / 0.07);
      if (g < 0.02 && k < 0.02) continue;
      const p = this.root.worldToLocal(this.kit.pieces[n].bone.getWorldPosition(V()));
      p.z += 0.12;
      this.flare(p, VIOLET, 0.45, g * 0.8), this.flare(p, n === 'bow' ? GOLDEN : 0xffe4ff, n === 'bow' ? 1.1 : 0.55, k);
    }
    // the bursts
    for (const [when, color, at, many] of [[T.gone, GOLDEN, mid, 90], [T.last, VIOLET, mid, 110], [T.land, GOLDEN, V(0, 0.07, 0.19), 80], [T.gun + 0.05, 0x7ff4ff, hand, 60]]) {
      const u = t - when;
      const k = bell(u / 0.17);
      const low = when === T.land;
      this.flare(at, color, low ? 2 : 3, k), this.flare(at, 0xfff0c4, 4.6, k, 0.16);
      if (u < 0 || u > 1.2) continue;
      for (let i = 0; i < many; i++) {
        const f = some(i + 14);
        const r = (1 - exp(-3 * u)) * (0.42 + 1.6 * f) * (when > 7 ? 0.55 : 1);
        const a = i * 2.4;
        fy.set(r * cos(a), low ? Math.max(0, (f * 2.9 - 4 * u) * u) : r * sin(a) - 0.48 * u * u, r * (some(i * 4) - 0.5) * (low ? 2 : 1.3)).add(at);
        this.mote(fy, i % 3 ? color : 0xffeab0, 0.007 + 0.012 * some(i), 1 - soft(0.08, 0.5 + 0.6 * f, u));
      }
    }
    // a glint: off his bow tie, and off the end of the rifle
    const bow = this.root.worldToLocal(this.kit.pieces.bow.bone.getWorldPosition(V()));
    bow.z += 0.06;
    this.flare(bow, 0xfff2b8, 0.9, bell((t - 5.55) / 0.13)), this.flare(bow, 0xfff2b8, 1.7, bell((t - 5.55) / 0.13), 0.08);
    if (t > T.gun + 0.2) this.flare(this.root.worldToLocal(this.gun.root.localToWorld(V(0, 0, -1))), 0xbffcff, 0.8, bell((t - 8.45) / 0.13));
    this.tint = one > 0.05 ? 0xfff0d8 : two > 0.05 ? 0xb884ff : three > 0.05 ? 0xffc870 : 0x7fe4ff;
    this.bright = Math.max(one, 0.42 * two, 0.06 * three, 0.1 * four);
    for (const o of [this.stars, this.sparks]) (o.instanceMatrix.needsUpdate = true), o.instanceColor && (o.instanceColor.needsUpdate = true);
    this.glow = { on, one, two, three, four, lit };
  }

  // --- What it sounds like: what's in the game already, once each ---
  sound(t) {
    const was = this.last ?? t;
    this.last = t;
    const s = this.game.sound;
    const at = (when, ...list) => { if (was < when && t >= when) for (const [n, l, d, r] of list) s.sfx(n, l, d ?? 0, r ?? 1); };
    at(0.45, ['bell', 0.4, 0, 1.5], ['bell', 0.35, 0.35, 1.9], ['bell', 0.35, 0.7, 2.25]);
    at(T.gone, ['thunder', 0.8, 0, 0.9], ['bell', 0.6, 0, 0.75]);
    for (const [n, when] of Object.entries(LANDS)) at(when - 0.02, [/wing|chest/.test(n) ? 'crash' : 'clang', /wing|chest/.test(n) ? 0.5 : 0.35, 0, 0.9 + 0.5 * some(when * 9)]);
    at(T.last, ['thunder', 0.7, 0, 1.2], ['bell', 0.6, 0, 1.5], ['bell', 0.5, 0.08, 1.9]);
    at(T.land, ['thunder', 0.8, 0, 0.6], ['clang', 0.8, 0, 0.5]);
    at(T.gun, ['clang', 0.6, 0, 1.3], ['clang', 0.5, 0.16, 1.7], ['bell', 0.5, 0, 1.1]);
  }

  // --- The camera, for nearly.js: true while it's on ---
  film(cam, black) {
    const { t, game, station: S } = this;
    const up = this.lift ?? 0;
    const air = this.air ?? 0;
    const end = soft(6.7, 7.5, t);
    // (round him, low, and further back while he's up there; in on his face as he takes the rifle)
    const a = 0.36 * cos(t * 0.8) + 0.1 + 0.05 * (1 - end) - 0.45 * end;
    const d = 3.55 + 0.45 * air - 0.6 * soft(6.6, 9, t) - 0.35 * wave(t, 0.4, 1.2, 1.5, 2.1);
    cam.position.set(d * sin(a), 0.95 + 0.5 * sin(t * 0.8 + 0.4) * (1 - end) - 0.12 * end + 0.75 * air, d * cos(a)).add(P).add(HOME);
    const jolt = 0.05 * bell((t - T.land - 0.05) / 0.12) + 0.03 * bell((t - T.gone) / 0.1);
    _w.set(0, 1.02 + up * 0.92 + 0.22 * end + jolt * sin(t * 90), 0).add(P).add(HOME);
    cam.lookAt(_w);
    const fov = cam.aspect < 1 ? 62 : 38;
    if (Math.abs(cam.fov - fov) > 0.05) (cam.fov = fov), cam.updateProjectionMatrix();
    const g = this.glow ?? { on: 0, one: 0, two: 0, three: 0, four: 0, lit: 0 };
    const [x, y, z] = P.toArray();
    S.light(1.25, [0xdfe4ff, 1.7, x - 3, y + 5, z + 6], [
      [0xb070ff, 5 + 22 * g.on + 80 * g.two, 9, x + 1.8, y + 1.4, z + 1.4],
      [0xffc860, 4 + 14 * g.lit + 90 * g.one + 40 * g.three, 9, x - 1.6, y + 1 + up, z + 1.5],
      [0x4fb8ff, 26, 9, x + 0.5, y + 2.6 + up, z - 1.6],
      [0x8af4ff, 50 * g.four, 6, x - 0.8, y + 1.7, z + 1],
    ]);
    S.sun.target.position.copy(P);
    for (const m of S.space.children.slice(0, 2)) m.position.copy(cam.position).sub(HOME);
    S.space.children[0].material.color.set(0x120d33);
    S.globe.visible = S.rim.visible = true;
    S.horizon(cam);
    const dark = Math.max(1 - soft(0, 0.45, t), soft(DRESSING - 0.4, DRESSING - 0.02, t));
    if (dark > 0.005) black(dark);
    else black(Math.min(1, this.bright ?? 0), this.tint);
    game.filmed = true;
    (game.cutT = t), (game.cutOut = undefined);
    (game.cutPos = cam.position.clone()), (game.cutQuat = cam.quaternion.clone());
    return true;
  }
  dispose() {
    this.leave();
    this.root.removeFromParent();
    this.sparks.dispose(), this.stars.dispose();
    for (const o of this.own) o.dispose();
  }
}
const RIB = 26;
const [_v, _w, _s] = [V(), V(), V()];
const [_q, _i, _e, _m, _c] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Euler(), new THREE.Matrix4(), new THREE.Color()];
