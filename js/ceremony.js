// You're given what you need for it (the Groom, Dec 28), in place of the scene after the jumps: whoever you're playing, out over the Earth, on a plate of the station. Everybody else is round behind you, doing theirs. **How it goes is the other
// agent's, number for number** (his: “Use the animations as they're uploaded”): what you do, when each piece comes and from where, the light, and the camera, out of transform.js in
// animations/party-transformations/src, on claude/party-transformations. It was eight seconds in there, shown in six, and it's six here; and then there's ours, arming.js. What it's done to is ours: regalia.js. So don't tidy
// what's between the lines below: that way what they change can be brought over again. **Why anybody turns into this hasn't been worked out yet: he's asked for it to be left.**
import * as THREE from 'three';
import { castModel } from './cast.js';
import { DEEP, Forge, GOLD, RUBBER, SATIN, TRIM, forged } from './forge.js';
import { CakeRings } from './finemark.js';
import { Arming, REVEAL } from './arming.js';
import { ARMING, ARMS, DRESSING } from './guns.js';
import { outfit } from './party-view.js';
import { guestRole } from './party.js';
import { HOME } from './opening.js';
import { dress } from './regalia.js';
import { suitUp } from './spacesuit.js';

const V = (...a) => new THREE.Vector3(...a);
const { sin, cos, exp, PI, max, min, floor, abs } = Math;
const tau = PI * 2;
const mix = (a, b, t) => a + (b - a) * t;
const sat = (x) => max(0, min(1, x));
const s = (a, b, x) => { const u = sat((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const wave = (t, a, b, c, d) => s(a, b, t) * (1 - s(c, d, t));
const bell = (x) => exp(-x * x);
const frac = (x) => x - floor(x);
const rnd = (i) => frac(sin(i * 34.676 + 78.25) * 27632.813);
const clean = (n) => n.replace(/\W/g, '');
const P = V(0, 70, 120); // where it is, off the station
const LONG = 6; // s, for the eight of it
const PROPS = /^(Bottle|Speech|Cheque|Flail|Tray|Grenade|Bag|Mixer|Camera|Flash|Speaker|Lead|Cable|Coil|Tip|Basket|Bouquet|Mug|Balloon)$/;
const goldLight = 0xffce59;

export class Ceremony {
  constructor(station) {
    Object.assign(this, { station, game: station.game, own: [], on: false });
    this.root = new THREE.Group();
    this.root.position.copy(P), (this.root.visible = false);
    station.root.add(this.root);
    // --- what you're stood on: twelve plates and a rim, and rings let into it
    const f = new Forge();
    const n = 12;
    const at = (r, i, y) => [r * sin((i / n) * 2 * PI), y, r * cos((i / n) * 2 * PI)];
    for (let i = 0; i < n; i++) {
      f.quad(at(0.5, i, 0), at(0.5, i + 1, 0), at(0.02, i + 1, 0), at(0.02, i, 0), DEEP).quad(at(1.5, i, 0), at(1.5, i + 1, 0), at(0.56, i + 1, 0), at(0.56, i, 0), i % 2 ? RUBBER : SATIN);
      f.quad(at(0.56, i, 0), at(0.56, i + 1, 0), at(0.5, i + 1, 0), at(0.5, i, 0), TRIM).quad(at(1.58, i, 0), at(1.58, i + 1, 0), at(1.5, i + 1, 0), at(1.5, i, 0), TRIM);
      f.quad(at(2.1, i, -0.05), at(2.1, i + 1, -0.05), at(1.58, i + 1, 0), at(1.58, i, 0), i % 3 ? RUBBER : DEEP).quad(at(2.1, i, -0.2), at(2.1, i + 1, -0.2), at(2.1, i + 1, -0.05), at(2.1, i, -0.05), GOLD);
      f.quad(at(1.2, i, -0.9), at(1.2, i + 1, -0.9), at(2.1, i + 1, -0.2), at(2.1, i, -0.2), DEEP);
    }
    (this.disc = this.keep(f.geometry(false))), (this.stuff = this.keep(forged(this.game)));
    this.root.add(new THREE.Mesh(this.disc, this.stuff));
    // --- the light
    const glow = (color, map = null) => this.keep(new THREE.MeshBasicMaterial({ color, map, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }));
    this.circles = [0, 1, 2].map((j) => {
      const g = new Forge().on(0);
      const n = 24;
      const q = (r, k, y = 0) => [r * sin((k / n) * tau), y, r * cos((k / n) * tau)];
      for (let k = 0; k < n; k++) g.quad(q(1.005, k), q(1.005, k + 1), q(0.985, k + 1), q(0.985, k), 0), g.quad(q(1, k, -0.008), q(1, k + 1, -0.008), q(1, k + 1, 0.008), q(1, k, 0.008), 0), g.quad(q(0.925 + (k % 3 ? 0.017 : 0.047), k - 0.07), q(0.925 + (k % 3 ? 0.017 : 0.047), k + 0.07), q(0.925 - (k % 3 ? 0.017 : 0.047), k + 0.07), q(0.925 - (k % 3 ? 0.017 : 0.047), k - 0.07), 0);
      const m = new THREE.Mesh(this.keep(g.geometry(false)), glow(j === 1 ? 0xffcd6d : 0xc89aff));
      return this.root.add(m), m;
    });
    this.arcs = Array.from({ length: 6 }, (_, j) => {
      const g = this.keep(new THREE.BufferGeometry());
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((RIB + 1) * 6), 3));
      g.setIndex(Array.from({ length: RIB }, (_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3]).flat());
      const o = new THREE.Mesh(g, glow(j % 2 ? 0xffdf82 : 0xffffff));
      return (o.frustumCulled = false), this.root.add(o), o;
    });
    this.halos = new THREE.InstancedMesh(this.keep(new THREE.PlaneGeometry(1, 1)), glow(0xffffff, this.keep(round())), 1400);
    this.flecks = new THREE.InstancedMesh(this.keep(new THREE.OctahedronGeometry(1)), glow(0xffffff), 900);
    for (const o of [this.halos, this.flecks]) (o.frustumCulled = false), (o.renderOrder = 7), this.root.add(o);
  }
  keep(o) {
    this.own.push(o);
    return o;
  }

  // You, in the middle; on the TV, Jamal, or the first of you. And everybody else round behind, each doing it as they do it, so you see them all change
  board() {
    const { game } = this;
    const all = Object.entries(game.net?.roster?.() ?? {}).map(([id, o]) => ({ id, char: guestRole(o?.char) })).filter((o) => ARMS.some((a) => a.who === o.char));
    const me = (!game.obs && all.find((o) => o.id === game.net?.myId)) || all.find((o) => o.char === 'groom') || all[0] || { char: 'groom' };
    if (!game.obs && ARMS.some((a) => a.who === game.combat?.role)) me.char = game.combat.role;
    this.cast = [me, ...all.filter((o) => o !== me)].slice(0, 16).map(({ char }, n) => this.actor(char, n)).filter(Boolean);
    this.use(this.cast[0]);
    if (this.fx) this.arcs.forEach((o, j) => j % 2 || o.material.color.set(this.fx));
  }
  actor(char, n) {
    const { game } = this;
    const a = castModel(char);
    if (!a) return null;
    const f = game.crewFigure(a);
    f.root.traverse((o) => ((o.userData.shared = true), o.name === 'Rage' && (o.visible = false)));
    f.update(0.01);
    // (its arms can reach for things: arming.js. What it'd be holding in the game isn't wanted)
    outfit(f, char);
    for (const o of [f.guest?.prop, f.basket]) if (o) o.visible = false;
    f.root.traverse((o) => (o.userData.shared = true));
    const suit = suitUp(f, game, char);
    let skin, cloth;
    f.root.traverse((o) => o.isSkinnedMesh && (o.userData.suit ? (cloth = o) : (skin ??= o)));
    const kit = dress(f, game, char);
    const { bones: list, boneInverses } = skin.skeleton;
    const bones = {};
    const q = boneInverses.map((m) => new THREE.Quaternion().setFromRotationMatrix(m.clone().invert()));
    list.forEach((b, i) => { const up = list.indexOf(b.parent); if (up >= 0) bones[clean(b.name)] = { b, q: q[i], back: q[i].clone().invert(), rest: q[up].clone().invert().multiply(q[i]), size: b.scale.clone() }; });
    // (where they are: either side of you and behind, out over nothing: they're off the floor for most of it anyway)
    const [side, row] = [n % 2 ? 1 : -1, Math.floor((n - 1) / 6)];
    const k = Math.ceil(((n - 1) % 6 + 1) / 2);
    const spot = n ? V(side * (0.55 + 1.35 * k + 0.5 * row), 0, -1.5 - 0.35 * k - 2 * row) : V(0, 0, 0);
    f.root.position.copy(spot);
    this.root.add(f.root);
    if (n) { const o = new THREE.Mesh(this.disc, this.stuff); o.position.copy(spot), o.scale.setScalar(0.42), this.root.add(o), (this.discs ??= []).push(o); }
    return { f, suit, cloth, kit, bones, spot, id: kit.id, fx: ARMS[kit.id - 1].colours[4], arm: new Arming(game, f, char, kit), late: n ? 0.12 * ((n * 5) % 7) : 0 };
  }
  use(o) {
    if (o) Object.assign(this, { f: o.f, suit: o.suit, cloth: o.cloth, kit: o.kit, bones: o.bones, id: o.id, fx: o.fx, spot: o.spot });
  }
  spin(name, x, y, z) {
    const o = this.bones[name];
    if (o) o.b.quaternion.copy(o.rest).multiply(o.back).multiply(_q.setFromEuler(_e.set(x, y, z, 'YXZ'))).multiply(o.q);
  }

  update(T, dt, time) {
    const S = this.station;
    if (!this.on) (this.on = true), S.lend(), this.board();
    this.T = T;
    const t = min(8, (T / LONG) * 8);
    S.root.visible = this.root.visible = true;
    for (const o of [S.ship, S.inside, S.dawn, S.fresh, S.panel, S.wisp, S.sparks, S.burning, S.streaks, S.crumbs, S.station, S.devoted.root, S.cake, S.halo]) o.visible = false;
    for (const o of [...S.last, ...S.franks]) o.root.visible = false;
    S.space.visible = true;
    S.earth(120, 0.5, 0.25, 0.42, P.toArray());
    if (!this.f) return;
    // (everybody else first, and you last, so that what's left here's yours)
    for (const o of [...this.cast].reverse()) {
      const own = o === this.cast[0] ? t : max(0, t - o.late);
      this.use(o), this.animate(own);
      o.arm.pose(T - LONG - (o === this.cast[0] ? 0 : o.late * 0.6));
      o.kit.material.emissive.setScalar(1 + 5 * this.shine);
      o.own = own;
    }
    this.shoot(t);
    this.root.updateMatrixWorld(true);
    this.magic(t);
    this.sound(t);
    this.cakes(t, T);
    if (T > LONG) this.cast[0].arm.close(this.game.camera, T - LONG, V().copy(P).add(HOME)), this.cast[0].arm.show(T - LONG);
    void dt, time;
  }
  // And hers, round all of it (the Groom, Dec 28: the wrong portal's rings of hotdogs, only cakes): in on you, as your suit goes; and again, as the last of the armour's on; and then in on what you're holding, till it's
  // a gun. (Ours, not theirs. finemark.js)
  cakes(t, T) {
    this.rings ??= new CakeRings(this.game, this.root);
    const dim = s(0, 0.3, T);
    const go = (rings, c, from, to, u, o, more = {}) => {
      const v = u - to;
      const near = s(from, to, u);
      // (all the way in, and off it goes)
      const out = v > 0 ? 1 - exp(-5 * v) : 0;
      rings.update({ c, r: [o.wide, o.tight + (v > 0 ? out * o.fling : 0)], near, size: o.size.map((q) => q * (1 + 0.9 * out)), tall: o.tall, k: dim * s(from, from + 0.5, u) * (v > 0 ? exp(-4.2 * v) : 0.75 + 0.25 * near), hot: 0.85 + 0.35 * near + 0.8 * bell(v / 0.12), turn: 0.8 * u + 0.55 * max(0, u - from) ** 2, over: 0.02, close: o.close ?? 1.6, ...more });
    };
    const you = { wide: 2.5, tight: 0.74, size: [0.62, 0.36], tall: 2.5, fling: 2.2, close: 2.6 };
    const mid = _v.set(0, 1.05 + this.floorLift, 0).clone();
    if (T < LONG + 0.15) {
      if (t < 3.05) go(this.rings, mid, 0.15, 2.22, t, you);
      else go(this.rings, mid, 3.05, 4.52, t, you);
    } else go(this.rings, this.cast[0].arm.at.clone(), LONG + 0.2, LONG + REVEAL, T, { wide: 1.05, tight: 0.3, size: [0.27, 0.15], tall: 0.9, fling: 1.5, close: 1.4 });
    // (one each, for everybody else)
    this.others ??= this.cast.slice(1, 9).map(() => new CakeRings(this.game, this.root, 1, 10));
    this.others.forEach((r, n) => {
      const o = this.cast[n + 1];
      if (!o) return r.hide();
      if (T < LONG + 0.15) go(r, o.spot.clone().setY(1.05 + this.floorLift), o.own < 3.05 ? 0.3 : 3.05, o.own < 3.05 ? 2.22 : 4.52, o.own, { ...you, wide: 1.5, tight: 0.7, size: [0.42, 0.3], fling: 1 });
      else go(r, o.arm.at.clone().add(o.spot), LONG + 0.3, LONG + REVEAL + o.late * 0.6, T, { wide: 0.9, tight: 0.3, size: [0.2, 0.13], tall: 0.3, fling: 0.8 });
    });
  }
  leave() {
    if (!this.on) return;
    (this.on = false), (this.root.visible = false), (this.last = undefined);
    this.rings?.hide(), this.others?.forEach((o) => o.hide());
    this.station.sun.target.position.set(0, 0, 0);
    for (const o of this.cast ?? []) o.arm.dispose(), o.f.root.removeFromParent(), o.f.dispose();
    for (const o of this.discs ?? []) o.removeFromParent();
    this.cast = this.discs = this.f = this.suit = this.kit = this.cloth = null;
  }

  // ------------------------------------------------ theirs, from here ------------------------------------------------
  animate(t) {
    const { id, kit } = this;
    const short = kit.slim < 1;
    const flight = s(1, 2.7, t) * (1 - s(5.38, 6.52, t)),
      power = s(1.42, 2.55, t) * (1 - s(4.85, 6.51, t)),
      dressed = s(2.08, 2.36, t),
      land = s(6.32, 6.52, t) * (1 - s(6.52, 6.98, t));
    const spin = (...a) => this.spin(...a);
    this.flight = flight, (this.power = power);
    this.floorLift = 0.53 * flight + 0.043 * flight * sin(t * 4);
    this.f.root.position.y = this.floorLift + mix(0.004, 0.017, dressed) - 0.012 * land + 0.002 * sin(t * 3);
    spin('Spine', 0.03 * sin(3 * t) - 0.13 * power + 0.16 * land, 0.12 * (1 - power), 0);
    spin(
      'Head',
      0.36 * s(0.3, 0.93, t) * (1 - s(1.23, 2.33, t)) - 0.24 * power + 0.23 * land + 0.01,
      -0.39 * s(0.32, 0.87, t) * (1 - s(1.4, 2.09, t)) + 0.07 * sin(2 * t),
      0.06 * sin(2 * t),
    );
    for (const i of [-1, 1]) {
      const side = i > 0 ? 'L' : 'R',
        look = i > 0 ? 0 : s(0.25, 0.88, t) * (1 - s(1.33, 2.1, t));
      spin('UpperArm' + side, 0.16 - 0.35 * look - 0.11 * power, 0, i * ((short ? -0.19 : -0.42) + (0.76 + 0.165 * sin(id * 4 + i)) * power + 0.08 * land));
      spin('Forearm' + side, -0.26 - 1.14 * look - 0.23 * power, 0.05 * i, i * (-0.14 + 0.18 * power));
      spin('Thigh' + side, -0.04 - (0.23 + 0.19 * i) * power - 0.16 * land, 0, i * ((short ? 0.15 : 0.069) + 0.091 * dressed + 0.04 * power));
      spin('Shin' + side, 0.063 + (0.22 + 0.18 * i) * flight + 0.33 * land, 0, -i * 0.038);
      spin('Foot' + side, 0.36 * flight - 0.036 - 0.17 * land, -i * 0.07, 0);
    }
    for (const [n, o] of Object.entries(this.bones)) if (PROPS.test(n)) o.b.scale.copy(o.size).multiplyScalar(max(0.0001, 1 - s(1.7, 2.2, t)));
    this.suit.hat.visible = t < 2.23;
    this.cloth.visible = t < 2.24;
    kit.show(!this.cloth.visible);
    for (const { o, delay, drift, side, p, q, s: size } of kit.pieces) {
      const a = s(delay - 0.72, delay + 0.17, t),
        r = 1 - a;
      o.position.copy(p).add(_v.copy(drift).multiplyScalar(r).applyQuaternion(q).multiply(size));
      o.quaternion.copy(q).multiply(_q.setFromEuler(_e.set(r * 1.44, side * r * 3.3, side * r * 0.72, 'XYZ')));
      o.scale.copy(size).multiplyScalar(a > 0.001 ? 0.16 + 0.84 * s(0, 0.73, a) : 0.0001);
    }
    this.shine = 0.018 * power;
    kit.move(t, flight);
  }
  magic(t) {
    const { halos, flecks, floorLift, fx, kit } = this;
    halos.count = flecks.count = 0;
    const flare = (at, col, w, strength, h = w) => {
      if (strength < 0.01 || w < 0.0002 || halos.count >= 1400) return;
      halos.setColorAt(halos.count, _c.set(col).multiplyScalar(min(2, strength)));
      halos.setMatrixAt(halos.count++, _m.compose(at, this.game.camera.quaternion, _s.set(w, max(h, 0.03), 1)));
    };
    const mote = (at, col, r, power) => {
      if (power < 0.01 || flecks.count >= 900) return;
      flecks.setColorAt(flecks.count, _c.set(col).multiplyScalar(min(1.5, power * 2)));
      flecks.setMatrixAt(flecks.count++, _m.compose(at, _i, _s.set(max(r, 0.004), max(r, 0.004) * 2.27, max(r, 0.004)))); // (nothing smaller than you can see)
      if (r > 0.004) flare(at, col, r * 13, power * 0.76);
    };
    const inside = (o) => this.root.worldToLocal(o.getWorldPosition(V()));
    const a = wave(t, 0.45, 1.74, 4.81, 5.94),
      b = bell((t - 2.24) / 0.149),
      c = bell((t - 4.52) / 0.16),
      shock = bell((t - 6.52) / 0.16);
    const mid = V(0, 1.26 + floorLift, 0.24),
      hand = inside(this.bones.HandR.b);
    this.burst = 0.68 * b + 0.39 * c + 0.07 * shock;
    this.shine += 0.32 * b + 0.21 * c;
    const focus = wave(t, 0.34, 1.56, 1.84, 2.41);
    flare(hand, goldLight, 0.91, focus * 1.8);
    flare(hand, 0xfff1b9, 1.9, focus, 0.026);
    for (let j = 0; j < 100; j++) {
      const f = frac(rnd(j) + t * 0.85),
        theta = j * 2.39 + f * 3;
      mote(hand.clone().add(V(cos(theta) * 0.23 * f, f * 0.38, sin(theta) * 0.22 * f)), goldLight, 0.0052, focus * (1 - f));
    }
    for (let j = 0; j < 220; j++) {
      const f = frac(rnd(j + 43) + t * (0.25 + 0.39 * rnd(j + 5))),
        theta = 2.4 * j + t * 1.89,
        r = 0.43 + 1.1 * rnd(j + 8) * (0.45 + 0.51 * f);
      mote(V(r * sin(theta), f * 3.37, r * cos(theta)), j % 3 ? fx : goldLight, 0.002 + 0.006 * rnd(2 * j), sin(f * PI) * (0.009 + 0.53 * a));
    }
    this.arcs.forEach((o, j) => {
      const q = t - 0.59 - j * 0.104,
        life = wave(q, 0, 0.61, 3.86, 4.67),
        att = o.geometry.attributes.position;
      o.visible = life > 0.001;
      if (!o.visible) return;
      o.material.opacity = life * (j < 2 ? 0.89 : 0.51);
      for (let i = 0; i <= RIB; i++) {
        const f = i / RIB,
          theta = (q - 0.68 * f) * (j < 3 ? 6.15 : 4.37) + (j * tau) / 3;
        const h = 0.04 + 2.89 * s(0, 4.42, q - 0.89 * f) + 0.16 * sin(theta + j);
        const d = (0.64 + 0.16 * sin(j * 3 + q * 4) + 0.14 * f) * (0.25 + 0.75 * s(0, 0.7, q)) + 0.42 * s(3.74, 4.6, q);
        const x = d * cos(theta),
          z = d * sin(theta);
        for (let k = 0; k < 2; k++) att.setXYZ(i * 2 + k, x, h + (k - 0.5) * 0.03 * (1 - f), z);
        flare(V(x, h, z), j % 2 ? goldLight : fx, 0.114, life * 0.48 * (1 - f));
      }
      att.needsUpdate = true;
    });
    this.circles.forEach((o, j) => {
      const f = s(0.75 + j * 0.28, 4.72 + j * 0.14, t);
      o.position.y = 0.027 + (j === 1 ? f * 2.82 : j === 2 ? 0.46 + 0.48 * sin(f * 3) : 0);
      const k = 0.73 + j * 0.158 + 0.19 * sin(PI * f) + s(4.48, 5.6, t) * 0.48;
      o.scale.setScalar(k);
      o.rotation.y = t * (j === 1 ? -1 : 1);
      o.material.opacity = a * 0.89 * (1 - s(4.43, 5.3, t));
      if (!j) o.scale.setScalar(k * (1 - shock) + 1.1 * shock), (o.material.opacity += shock);
    });
    for (const { o, delay } of kit.pieces) {
      const g = wave(t, delay - 0.62, delay - 0.31, delay + 0.04, delay + 0.35);
      if (!g) continue;
      const pos = inside(o);
      pos.z += 0.099;
      flare(pos, fx, 0.75, g * 1.31);
      flare(pos, 0xffe4ff, 0.19, g);
    }
    for (const [when, col] of [[2.22, goldLight], [4.52, fx], [6.52, goldLight]]) {
      const u = t - when,
        env = bell(u / 0.17),
        at = when === 6.52 ? V(0, 0.066, 0.19) : mid;
      flare(at, col, 4.2, env * 1.9);
      flare(at, 0xfff0c4, 4.8, env * 2, 0.104);
      if (u < 0 || u > 1.29) continue;
      for (let i = 0; i < 144; i++) {
        const f = rnd(i + 14),
          r = (1 - exp(-3 * u)) * (0.42 + 1.61 * f),
          ang = i * 2.4;
        const pos = at.clone().add(V(r * cos(ang), when === 6.52 ? max(0, (f * 2.9 - 4 * u) * u) : r * sin(ang) - 0.48 * u * u, r * (rnd(i * 4) - 0.5) * 1.3));
        mote(pos, i % 3 ? col : 0xffeab0, 0.002 + 0.007 * rnd(i), 1 - s(0.08, 0.5 + 0.78 * f, u));
      }
    }
    // (and a bit of it for everybody else: each piece, as it comes, and the two flashes)
    for (const o of this.cast.slice(1)) {
      for (const { o: at, delay } of o.kit.pieces) {
        const g = wave(o.own, delay - 0.62, delay - 0.31, delay + 0.04, delay + 0.35);
        if (g > 0.05) flare(inside(at), o.fx, 0.55, g);
      }
      const at = o.spot.clone().setY(1.26 + floorLift);
      flare(at, goldLight, 3, bell((o.own - 2.22) / 0.17) * 1.6), flare(at, o.fx, 3, bell((o.own - 4.52) / 0.17) * 1.6);
    }
    // (and then what they were carrying: arming.js)
    if (this.T > LONG) for (const o of this.cast) o.arm.light(this.T - LONG - (o === this.cast[0] ? 0 : o.late * 0.6), { flare, mote, inside, main: o === this.cast[0] }), o === this.cast[0] && (this.burst += 0.5 * bell((this.T - LONG - REVEAL) / 0.1));
    const gem = inside(kit.chest);
    gem.z += 0.255;
    const star = bell((t - 5.37) / 0.16) + bell((t - 7.21) / 0.17);
    flare(gem, 0xffed96, 0.52, star);
    flare(gem, 0xffebad, 0.92, star * 1.9, 0.017);
    kit.material.emissive.setScalar(1 + 5 * this.shine);
    for (const o of [halos, flecks]) (o.instanceMatrix.needsUpdate = true), o.instanceColor && (o.instanceColor.needsUpdate = true);
    this.lit = { a, b, c, shock, focus };
  }
  // (where the camera is)
  shoot(t) {
    const { id, power, flight, floorLift } = this;
    const cam = this.game.camera;
    const a = (id % 2 ? 1 : -1) * 0.34 * cos(t * 0.94) + 0.08 + 0.32 * sin(id) * power;
    const d = 4.19 + 1.32 * flight - 0.29 * s(6.58, 8, t);
    cam.up.set(0, 1, 0);
    cam.position.set(d * sin(a), 1.14 + 0.58 * sin(t * 0.89 + 0.48), d * cos(a)).add(P).add(HOME);
    cam.lookAt(_v.set(0, (this.kit.slim < 1 ? 0.946 : 1) + floorLift * 0.82, 0).add(P).add(HOME));
    const fov = cam.aspect < 1 ? 56 : 34;
    if (abs(cam.fov - fov) > 0.01) (cam.fov = fov), cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);
  }
  // ------------------------------------------------ to here ----------------------------------------------------------

  // What it sounds like (theirs is silent): what's in the game already
  sound(t) {
    const was = this.last ?? t;
    this.last = t;
    const at = (when, ...list) => { if (was < when && t >= when) for (const [n, l, d, r] of list) this.game.sound.sfx(n, l * 0.4, d ?? 0, r ?? 1); }; // (under the music, not over it)
    at(0.45, ['bell', 0.4, 0, 1.5], ['bell', 0.35, 0.35, 1.9], ['bell', 0.35, 0.7, 2.25]);
    at(2.22, ['thunder', 0.8, 0, 0.9], ['bell', 0.6, 0, 0.75]);
    this.kit.pieces.forEach(({ delay }, i) => at(delay, ['clang', 0.3, 0, 0.9 + 0.5 * rnd(i)]));
    at(4.52, ['thunder', 0.7, 0, 1.2], ['bell', 0.6, 0, 1.5], ['bell', 0.5, 0.08, 1.9]);
    at(6.52, ['thunder', 0.8, 0, 0.6], ['clang', 0.8, 0, 0.5]);
  }

  // For nearly.js, once the camera's its: true while it's on
  film(cam, black) {
    const { game, station: S, T } = this;
    if (this.f) this.shoot(min(8, (T / LONG) * 8));
    if (this.f && T > LONG) this.cast[0].arm.close(cam, T - LONG, V().copy(P).add(HOME));
    const l = this.lit ?? { a: 0, b: 0, c: 0, shock: 0, focus: 0 };
    const up = this.floorLift ?? 0;
    const [x, y, z] = P.toArray();
    S.light(1.45, [0xffe1be, 1.9, x + 2, y + 3, z + 4], [
      [this.fx ?? 0xffffff, 3 + 20 * l.a + 70 * l.c, 9, x + 1.8, y + 1.4, z + 1.4],
      [goldLight, 3 + 14 * l.focus + 80 * l.b + 36 * l.shock, 9, x - 1.6, y + 1 + up, z + 1.5],
      [0x95c1ff, 26, 9, x - 1.6, y + 1.8 + up, z - 2.2],
    ]);
    S.sun.target.position.copy(P);
    for (const m of S.space.children.slice(0, 2)) m.position.copy(cam.position).sub(HOME);
    S.space.children[0].material.color.set(0x120d33);
    S.globe.visible = S.rim.visible = true;
    S.horizon(cam);
    const dark = max(1 - s(0, 0.3, T), s(LONG + ARMING, DRESSING - 0.03, T));
    if (dark > 0.005) black(dark);
    else black(min(1, this.burst ?? 0), 0xfff1ff);
    game.filmed = true;
    (game.cutT = T), (game.cutOut = undefined);
    (game.cutPos = cam.position.clone()), (game.cutQuat = cam.quaternion.clone());
    return true;
  }
  dispose() {
    this.leave();
    this.root.removeFromParent();
    this.halos.dispose(), this.flecks.dispose(), this.rings?.dispose(), this.others?.forEach((o) => o.dispose());
    for (const o of this.own) o.dispose();
  }
}
const RIB = 32;
// A soft round light, in hard pixels
function round() {
  const S = 32;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const d = g.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const r = Math.hypot(x - 15.5, y - 15.5) / 16;
    const k = r < 0.09 ? 1 : r < 0.24 ? mix(0.88, 0.41, (r - 0.09) / 0.15) : r < 0.56 ? mix(0.41, 0.13, (r - 0.24) / 0.32) : max(0, mix(0.13, 0, (r - 0.56) / 0.44));
    const v = 255 * k;
    d.data.set([v, v, v, 255], (y * S + x) * 4);
  }
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c);
  (t.magFilter = t.minFilter = THREE.NearestFilter), (t.generateMipmaps = false), (t.colorSpace = THREE.SRGBColorSpace);
  return t;
}
const [_v, _s] = [V(), V()];
const [_q, _i, _e, _m, _c] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Euler(), new THREE.Matrix4(), new THREE.Color()];
