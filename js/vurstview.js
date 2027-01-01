// What's round Vurst (vurst.js has the rules, vurstpose.js how he moves): the veil's own light, on him like a skin; and what he does to the deck. (There were strands of it, too, from the veil to his back, till the Groom had them taken off: Dec 29.) The Groom, Dec 28: there's to be “a clear connection between Vurst
// and the wall, visually. possibly through a force shield colour”. So it's the same stuff, the same colour and the same pattern (tiersview.js VEIL), and each third of him takes a third of it down. Claude's, NOT approved.
import * as THREE from 'three';
import { Z } from './tiers.js';
import { U } from './vurst.js';
import { bellow } from './bellow.js';
import { Warnings } from './warnings.js';
import { Armour } from './vurstarmour.js';
import { CHEST, HEAD, rigOf } from './troupe.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const BLUE = 0x6bccff;
const [_a, _b, _s] = [V(), V(), V()];
const [_m, _q, _e] = [new THREE.Matrix4(), new THREE.Quaternion(), new THREE.Euler()];

export class VurstView {
  constructor(foes) {
    Object.assign(this, { foes, t: 0, on: 0, shook: 0, later: [] });
    (this.warn = new Warnings(foes.root));
    // what comes up out of the deck along a rent: teeth of it
    this.teeth = new THREE.InstancedMesh(foes.keep(new THREE.ConeGeometry(0.42, 2.6, 4).translate(0, 1.2, 0)), foes.keep(new THREE.MeshBasicMaterial({ color: 0x3f9be0, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })), 420);
    (this.teeth.frustumCulled = false), (this.teeth.count = 0), (this.teeth.renderOrder = 4), foes.root.add(this.teeth);
    this.rents = [];
  }
  // b: what's packed of him (foesview.js); g: where he is; o: what he's doing, and for how long
  update(b, g, o, dt, time) {
    this.t += dt;
    const { foes } = this;
    if (b?.what !== 'vurst') this.warn.clear(); // (he's gone, or it's a new go)
    this.warn.update(dt, time);
    this.later = this.later.filter((q) => (q.t -= dt) > 0 || q.go());
    const here = b?.what === 'vurst' && g && o;
    this.shook = Math.max(0, this.shook - dt * 5);
    if (here) this.eats(g, o, dt, b.shield ?? 0); else (this.meal = null), (this.ate = 0), this.armour?.hide(), (this.much = 0);
    // --- the teeth ---
    let n = 0;
    for (const r of this.rents) {
      r.t += dt;
      for (const [k, a] of r.lanes.entries()) for (let d = 1.4; d < U.rend.long && n < 420; d += 1.15) {
        // (up all at once, down to about two thirds, and there they stay, shivering, for as long as they hurt: then back down)
        const u = r.t - d * 0.007, left = U.rend.stay - r.t;
        if (u < 0 || left < -0.25) continue;
        const j = Math.sin(d * 13 + k * 5);
        const h = (u < 0.11 ? u / 0.11 : 0.62 + 0.38 * Math.max(0, 1 - (u - 0.11) / 0.35) + 0.05 * Math.sin(time * 17 + d * 9 + k)) * clamp((left + 0.25) / 0.25);
        _e.set(0.3 * j, d * 3, 0.35 * Math.sin(d * 7 + k));
        this.teeth.setMatrixAt(n++, _m.compose(_a.set(r.x - Math.sin(a) * d + Math.cos(a) * 0.4 * j, r.y - 0.2, r.z - Math.cos(a) * d - Math.sin(a) * 0.4 * j), _q.setFromEuler(_e), _s.set(1, Math.max(0.01, h * (0.8 + 0.35 * j)), 1)));
      }
    }
    if (b?.what !== 'vurst' || o?.do === 'dying') for (const r of this.rents) r.t = Math.max(r.t, U.rend.stay); // (they go when he does)
    this.rents = this.rents.filter((r) => r.t < U.rend.stay + 0.25);
    (this.teeth.count = n), (this.teeth.instanceMatrix.needsUpdate = true);
    // (every step of his)
    if (here && (o.do === 'go' || (o.do === 'emerge' && o.t < 2.3))) {
      const step = Math.floor((o.do === 'go' ? o.ph * 0.42 : o.t * 6.6) / Math.PI);
      if (step !== this.step && this.step !== undefined) foes.hear('sdLand', 0.7, 0, 0.55, g), foes.jolt(g, 0.16);
      this.step = step;
    }
  }
  // What he's after, and what he does with it (the Groom, Dec 31: “It's not obvious that Vurst steals shields”): a line of its light from it to his chest while he's looking at it; and once he's got hold of it, all of it's going down his throat
  //   And then where it goes: out from his chest and down him, and it sets (vurstarmour.js)
  eats(g, o, dt, shield) {
    const { foes } = this;
    const troupe = foes.troupes.carver;
    const orb = this.meal && foes.orbs.where(this.meal);
    const [sx, sz] = [-Math.sin(g.yaw), -Math.cos(g.yaw)];
    const big = 1 + 0.06 * Math.min(5, this.ate ?? 0);
    this.big = (this.big ?? 1) + (big - (this.big ?? 1)) * (1 - Math.exp(-3 * dt));
    const mouth = (this.mouth ??= V()), chest = (this.chest ??= V());
    if (troupe.count) troupe.at(0, HEAD, mouth.set(0, this.jaw ??= rigOf('carver').bones[HEAD][0].y + 0.25, 0.5)), troupe.at(0, CHEST, chest.set(0, this.jaw - 0.85, 0.35));
    const eating = o.do === 'eat';
    const G = U.eat.gulp;
    if (eating && orb) {
      const u = clamp(o.t / G);
      this.worth = U.share(orb.R);
      foes.orbs.gulp(this.meal, mouth, u);
      // (streams of it, off every side, all going in)
      const [cx, cz] = [orb.position.x, orb.position.z];
      if (o.t > 0.3) for (let n = 0; n < 6; n++) {
        const w = (this.t * 1.5 + n / 6) % 1;
        const a = n * 1.05 + this.t * 1.6, r = orb.R * (1 - 0.5 * u);
        _a.set(cx + Math.sin(a) * r, g.y + 0.3 + 0.9 * (n % 3), cz + Math.cos(a) * r);
        foes.beam(_a, mouth, 0.03 + 0.05 * u, 0.3 + 0.35 * u, BLUE);
        const s = foes.spot();
        if (s) s.position.copy(_a).lerp(mouth, w * w), s.scale.setScalar(1.1 - 0.5 * w), s.material.color.set(0xbfe9ff);
      }
      const s = foes.spot();
      if (s) s.position.copy(mouth), s.scale.setScalar(1 + 2.6 * u + 0.4 * Math.sin(this.t * 37)), s.material.color.set(0xdff4ff);
    }
    // his armour: how much of it there is. While it's going on, it's as far as the light's got
    const set = eating ? clamp((o.t - G * 0.55) / (G * 0.45 + 1)) : 1;
    const much = eating ? (this.worth ?? 1) * set * (orb || shield > 0 ? 1 : 0) : shield;
    let set_ = 0;
    this.much = much; // (and the bar over his health: decksview.js)
    const next = (this.armour ??= new Armour(foes)).update(troupe, troupe.count ? much : 0, dt, eating, Math.max(this.shook, g.flash ?? 0), (on, p, k) => {
      if (on) { if (set_++ < 2) foes.hear('clang', 0.45, 0, 0.8 + 0.7 * k, g), foes.crumble(p, [BLUE, 0xffffff], 3, 3, 0.09); }
      else foes.crumble(p, [0x2f7fc0, BLUE, 0xffffff], 7, 6, 0.2), set_++ < 1 && foes.hear('shieldBreak', 0.5, 0, 1.5, g);
    });
    if (eating && o.t > G * 0.55 && set < 1) {
      const s = foes.spot();
      if (s) s.position.copy(chest), s.scale.setScalar(2.6 + 0.6 * Math.sin(this.t * 29)), s.material.color.set(0xffffff);
      next.forEach((p, n) => {
        foes.beam(chest, p, 0.05, 1, BLUE);
        const q = foes.spot();
        if (q) q.position.copy(chest).lerp(p, (this.t * 4 + n * 0.3) % 1), q.scale.setScalar(0.9), q.material.color.set(0xffffff);
      });
    }
    // (looking at the next one: and its light's running to him already)
    if (orb && (o.do === 'stun' || o.do === 'charge')) {
      _b.set(orb.position.x, orb.position.y + orb.high, orb.position.z);
      foes.beam(_b, chest, 0.06 + 0.02 * Math.sin(this.t * 24), 0.5 + 0.2 * Math.sin(this.t * 17), BLUE);
      const far = Math.max(1, _b.distanceTo(chest));
      for (let n = 0; n < 7; n++) { const s = foes.spot(); if (s) s.position.copy(_b).lerp(chest, ((this.t * 9) / far + n / 7) % 1), s.scale.setScalar(1.3), s.material.color.set(0xbfe9ff); }
    }
  }
  react(e, at, g) {
    const { foes } = this;
    const hear = (...a) => foes.hear(...a);
    const dust = (p, n, v, s) => foes.crumble(p.clone().setY(p.y + 0.3), [0x8fa3b5, 0x4e5d6c, 0xdfeaf2], n, v, s);
    switch (e.what) {
      case 'emerge': hear('sdRumble', 1.4, 0, 0.45), hear('thunder', 0.7, 0, 0.5), hear('organ', 0.7, 0.2, 0.5); return true;
      case 'grip': hear('sdFlinch', 1, 0, 0.5, g), hear('shieldBreak', 0.5, 0, 0.5, g), foes.jolt(at, 0.4); return true;
      case 'rip': hear('sdRoar', 1.7, 0, 0.55, g), hear('shieldBreak', 1.6, 0, 0.45, g), hear('crash', 1, 0.05, 0.6, g), foes.crumble(V(U.at, 5, Z(26.8)), [BLUE, 0xffffff, 0x2f7fc0], 60, 9, 0.18), foes.jolt(at, 0.8); return true;
      // (a bubble, gone down in one: all the light of it, in to him)
      case 'marked': this.meal = e.id; return false;
      case 'eating': (this.meal = e.orb), hear('sdRoar', 1.3, 0, 0.6, g), hear('sdFlinch', 1.3, 0.35, 0.4, g), hear('sour', 1.2, 0.4, 0.5, g), hear('sdRumble', 1.3, 0.5, 0.9, g), foes.jolt(at, 0.5); return true;
      case 'eaten': (this.meal = null), (this.ate = (this.ate ?? 0) + 1), hear('sdRoar', 1.6, 0, 0.7, e), hear('splat', 1.4, 0.05, 0.5, e), hear('shieldBreak', 1.3, 0.05, 0.45, e), foes.ring(V(e.x, e.y + 0.2, e.z), BLUE, 9, 0.4), foes.crumble(V(e.x, e.y + 2.2, e.z), [BLUE, 0xffffff, 0x2f7fc0], 40, 9, 0.2), foes.jolt(e, 0.9); return true;
      case 'shielded': hear('ready', 1.2, 0, 0.45, g), hear('bell', 0.8, 0, 0.8, g), (this.shook = 1); return true;
      case 'smacked': { const me = !foes.game.obs && e.p === foes.game.net?.myId; hear('clang', 1.5, 0, 0.4, e), hear('hurt', me ? 1 : 0.5, 0, 0.7), hear('throw', 1.3, 0.03, 0.4, e), foes.ring(V(e.x, e.y + 0.9, e.z), 0xffffff, 3.2, 0.25), dust(V(e.x, e.y, e.z), 18, 9, 0.2), me && (foes.game.shake = 1); return true; }
      case 'warn': return this.telegraph(e, at, g), true;
      case 'toll': {
        const go = () => (hear('grenade', 1.4, 0, 0.5, e), hear('sdLand', 1.7, 0, 0.35, e), hear('thunder', 0.8, 0, 0.6), foes.ring(V(e.x, e.y + 0.12, e.z), 0xff8a1c, e.far, e.far / e.v), foes.ring(V(e.x, e.y + 0.3, e.z), 0xffe0b0, e.far * 0.98, e.far / e.v + 0.02), dust(V(e.x, e.y, e.z), 40, 9, 0.26), foes.jolt(e, 1));
        if (e.wait) this.later.push({ t: e.wait, go: () => (go(), false) }); else go();
        return true;
      }
      case 'rent': hear('crash', 1.5, 0, 0.5, g), hear('sdRoar', 0.9, 0, 0.8, g), hear('shieldBreak', 0.7, 0, 0.6, g), foes.jolt(at, 0.8); if (this.next) this.rents.push({ ...this.next, t: 0 }); return true;
      case 'swept_': hear('throw', 1.6, 0, 0.45, g), hear('sdRoar', 0.7, 0, 0.9, g), foes.jolt(at, 0.4); return true;
      case 'bare': {
        this.warn.clear();
        hear('shieldBreak', 2, 0, 0.55, e), hear('crash', 1.4, 0, 1.2, e), hear('sdRoar', 1, 0.1, 1.1, e);
        for (let n = 0; n < 7; n++) { const a = n * 0.9; foes.crumble(V(e.x + Math.sin(a) * 1.8, e.y + 1 + 0.7 * n, e.z + Math.cos(a) * 1.8), [BLUE, 0xffffff, 0x2f7fc0], 12, 7, 0.2); }
        foes.ring(V(e.x, e.y + 0.2, e.z), BLUE, 6, 0.5), foes.jolt(e, 0.8), hear('sdLand', 1.6, 0.62, 0.4, e);
        return true;
      }
      case 'getup': hear('sdRoar', 1.8, 0.95, 0.6, g); return true;
      case 'third': hear('shieldBreak', 1.4, 0, 0.8, { x: U.at, z: Z(26.8) }), hear('bell', 0.9, 0.05, 0.7); return false;
      case 'dying': if (foes.boss?.what !== 'vurst') return false; bellow(foes.game.sound, { long: 2.3 }), hear('sdRumble', 1.4, 0.2, 0.5), hear('sdLand', 1.8, 2.5, 0.35, g), foes.jolt(at, 1); return true;
    }
    return false;
  }
  // Before any of it lands
  telegraph(e, at, g) {
    const { foes, warn } = this;
    const base = { x: e.x, y: e.y, z: e.z, a: e.a, long: e.long };
    const follow = (out = 0) => () => { const q = foes.game.dogs.get(e.id); return q ? [q.x - Math.sin(q.yaw) * out, q.z - Math.cos(q.yaw) * out, q.yaw] : null; };
    if (e.w === 'wind') warn.add('lane', { ...base, far: U.charge.long, wide: U.charge.wide, follow: follow(), lock: e.lock }), foes.hear('sdRoar', 1, 0, 0.8, g), foes.hear('sdRumble', 0.8, 0.45, 1.2, g);
    if (e.w === 'raise') warn.add('disc', { ...base, far: U.slam.under + 0.2, follow: follow(1.7), lock: 0.3 }), foes.hear('sdRumble', 0.9, 0, 0.8, g), foes.hear('organ', 0.35, 0, 1.4, g);
    if (e.w === 'again') warn.add('disc', { ...base, far: U.slam.under + 0.2, follow: follow(1.7), lock: 0.3 }), foes.hear('sdRoar', 0.9, 0, 0.9, g);
    if (e.w === 'sweep') warn.add('slice', { ...base, far: U.sweep.near, arc: U.sweep.arc, follow: follow(), lock: 0.2 }), foes.hear('sdFlinch', 1.2, 0, 0.6, g);
    if (e.w === 'rend') { this.next = { x: e.x, y: e.y, z: e.z, lanes: e.lanes }; for (const a of e.lanes) warn.add('lane', { ...base, a, far: U.rend.long, wide: U.rend.wide }); foes.hear('crash', 0.9, 0.48, 0.6, g), foes.hear('sdRumble', 1, 0.5, 1.1, g); }
    if (e.w === 'leap') warn.add('disc', { ...base, far: U.leap.under + 0.3 }), foes.hear('sdRoar', 1.1, 0, 0.7, g);
  }
  dispose() {
    this.warn.dispose();
  }
}
