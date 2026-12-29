// What you turn into, all of you, for level 4: one giant, 18 m tall, and every limb of it's one of you (his, the Groom, Dec 29: “I want the player characters to combine like this”, and a picture of a robot made out of five others). It's
// their own armour's plates and colours (forge.js, guns.js ARMS), and their own heads: on its feet, its fists and its shoulders. The cake's its heart. If there aren't enough of you, the cake makes up the rest, in icing.
// Called the Plus One: the name, and how it looks, are Claude's, NOT approved. Nothing uses it yet: it's for the start of level 4 (docs/level-4.md)
import * as THREE from 'three';
import { V, clamp, mix, soft } from './doomkit.js';
import { BLACK, CLOTH, CRYSTAL, DEEP, FOIL, Forge, GLOW, GOLD, PURPLE, RUBBER, SATIN, SHIRT, SILVER, TRIM, WEAVE, forged } from './forge.js';
import { ARMS, gunOf } from './guns.js';

const ICING = [0xb98a63, 0xf3e6d6, 0xfffaf0, 0xd8324a, 0xffd75a];
// Who's what, in the order you joined (the groom's first, if he's in it): the first five are what it can't stand up without. or: whose colours it's in till there's somebody for it
export const PARTS = [
  { id: 'body', name: 'the body, and the head on it' }, { id: 'armR', name: 'the arm with the knife in it' }, { id: 'armL', name: 'the arm with the bottle in it' }, { id: 'legR', name: 'a leg' }, { id: 'legL', name: 'the other leg' },
  { id: 'wings', or: 'body' }, { id: 'padR', or: 'armR' }, { id: 'padL', or: 'armL' }, { id: 'blade', or: 'body' }, { id: 'kneeR', or: 'legR' }, { id: 'kneeL', or: 'legL' }, { id: 'crest', or: 'body' }, { id: 'belt', or: 'body' },
];
const HIPS = 8.3;

export class PlusOne {
  // people: GotCake's crew (gotcake.js), in order; set: whoever's got keep (rescue.js)
  constructor(set, people, cake) {
    Object.assign(this, { set, people, parts: [] });
    this.root = new THREE.Group();
    const joint = (to, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z), to.add(g); return g; };
    const J = (this.J = {});
    J.hips = joint(this.root, 0, HIPS, 0), (J.torso = joint(J.hips, 0, 0.5, 0)), (J.head = joint(J.torso, 0, 6.35, 0.1)), (J.back = joint(J.torso, 0, 4.6, -1.5));
    for (const [k, e] of [['R', -1], ['L', 1]]) (J['arm' + k] = joint(J.torso, e * 3.75, 5, 0)), (J['fore' + k] = joint(J['arm' + k], 0, -2.9, 0)), (J['hand' + k] = joint(J['fore' + k], 0, -3.1, 0)), (J['thigh' + k] = joint(J.hips, e * 1.45, -0.3, 0)), (J['shin' + k] = joint(J['thigh' + k], 0, -3.6, 0)), (J['foot' + k] = joint(J['shin' + k], 0, -3.85, 0));
    this.stuff = new Map();
    this.build();
    // the cake, in its chest
    (this.heart = joint(J.torso, 0, 1.95, 2.1)).scale.setScalar(1.25);
    if (cake) { const c = cake.clone(true); c.position.set(0, 0, 0), c.rotation.set(0, 0, 0), this.heart.add(c); }
    this.heads();
  }
  who(id) { const n = PARTS.findIndex((p) => p.id === id); return this.people[n] ?? (PARTS[n].or ? this.who(PARTS[n].or) : null); }
  paint(id) {
    const o = this.who(id);
    const key = o?.char ?? '';
    if (!this.stuff.has(key)) this.stuff.set(key, this.set.keep(forged(this.set.game, !o ? ICING : o.char === 'groom' ? undefined : ARMS[gunOf(o.char) - 1]?.colours)));
    return this.stuff.get(key);
  }
  // One piece of it. id: whose; on: what it's hung from; from: which way it comes in, and turned how far; when: s after the first of them
  part(id, on, make, from = [0, -12, 0], spin = [0, 0, 0], when = 0) {
    const f = new Forge().on(0);
    make(f);
    const m = new THREE.Mesh(this.set.keep(f.geometry(false)), this.paint(id));
    (m.userData.shared = true), (m.frustumCulled = false);
    const g = new THREE.Group();
    g.add(m), this.J[on].add(g), this.parts.push({ id, on, g, m, from: V(...from), spin: new THREE.Euler(...spin), when });
    return g;
  }
  build() {
    // --- The body: the waist, a chest like the front of a cathedral, and a window in it
    this.part('body', 'hips', (f) => f.loft([[-1.1, 1.5, 1.1], [-0.4, 2.15, 1.35], [0.5, 1.9, 1.25]], 8, DEEP).plate([[-0.8, 0.55], [0.8, 0.55], [0.55, -1.1], [0, -1.9], [-0.55, -1.1]], 1.1, 0.5, CRYSTAL, GOLD).loft([[0.4, 1.5, 1], [1.1, 1.45, 0.95]], 8, RUBBER), [0, -16, 0], [0, 3, 0], 0);
    this.part('belt', 'hips', (f) => { f.loft([[0.25, 2.12, 1.45, 0, 0, TRIM], [0.75, 2.05, 1.4]], 8, GOLD, false); for (const s of [-1, 1]) f.plate([[0.05 * s, 0.95], [0.75 * s, 0.95], [0.95 * s, 0.5], [0.75 * s, 0.05], [0.05 * s, 0.05]], 1.35, 0.32, GLOW, FOIL, 0.6); }, [0, 0, 12], [0, 0, 3], 2.6);
    this.part('body', 'torso', (f) => {
      f.loft([[0.2, 1.5, 1.05, 0, 0, WEAVE], [1.2, 1.75, 1.15, 0, 0, SILVER], [1.7, 2.5, 1.45, 0, 0, PURPLE], [3.4, 3.35, 1.7, 0, 0, PURPLE], [5, 3.2, 1.6, 0, 0, SILVER], [5.7, 2.1, 1.2]], 8, PURPLE);
      // (the frame of the window; and his lapels, one each side of it)
      f.loft([[1.55, 1.15, 1.1, 0, 1.75, GOLD], [1.9, 1.15, 1.1, 0, 1.75]], 8, GOLD);
      for (const s of [-1, 1]) {
        f.plate([[0.95, 1.5], [1.6, 2.3], [1.95, 3.7], [2.75, 3.9], [2.3, 4.5], [2.9, 5.5], [1.2, 5.7], [0.95, 4.6]].map(([x, y]) => [x * s, y]), 1.45, 0.65, SATIN, TRIM, 0.88);
        f.box(2.35 * s, 2.5, 1.35, 0.8, 0.28, 0.5, GLOW).box(2.45 * s, 2, 1.15, 0.6, 0.28, 0.5, GLOW), f.block(3.2, 5.6, [0.8, 0.5, 1.3 * s, -1.7], [0.6, 0.35, 1.3 * s, -1.7], DEEP, DEEP, GLOW);
      }
      f.box(0, 4.75, 1.75, 1.7, 0.35, 0.5, GOLD);
    }, [0, -22, -4], [0, -3, 0], 0.4);
    // --- Its head. A bow tie under it: it's still a wedding
    this.part('body', 'head', (f) => {
      f.loft([[-0.6, 0.6, 0.55, 0, 0, RUBBER], [0, 0.85, 0.85, 0, 0, SILVER], [0.7, 1.12, 1.1, 0, 0, DEEP], [1.55, 1.08, 1.12, 0, 0, PURPLE], [2.15, 0.62, 0.7]], 8, DEEP);
      f.plate([[-0.62, 0.72], [0.62, 0.72], [0.5, 0.1], [0.22, -0.28], [-0.22, -0.28], [-0.5, 0.1]], 0.78, 0.42, SILVER, SILVER, 0.8);
      for (const s of [-1, 1]) f.quad([0.1 * s, 0.86, 1.33], [0.92 * s, 1.02, 1.02], [0.95 * s, 1.36, 1], [0.1 * s, 1.1, 1.34], GLOW), f.quad([0.92 * s, 1.02, 1.02], [0.1 * s, 0.86, 1.33], [0.1 * s, 1.1, 1.34], [0.95 * s, 1.36, 1], GLOW), f.block(0.2, 1.4, [0.16, 0.45, 1.16 * s, 0], [0.2, 0.55, 1.2 * s, 0], GOLD);
      f.plate([[0.12, -0.72], [0.95, -1.12], [1.1, -0.72], [0.95, -0.32], [0.12, -0.6]], 1, 0.3, FOIL, GOLD).plate([[-0.12, -0.72], [-0.95, -1.12], [-1.1, -0.72], [-0.95, -0.32], [-0.12, -0.6]], 1, 0.3, FOIL, GOLD).box(0, -0.7, 1.25, 0.34, 0.42, 0.35, GLOW);
    }, [0, 18, 0], [0, 6, 0], 4.2);
    this.part('crest', 'head', (f) => { f.blade([[0, 1.2, 1.15, 0.28, 0.16], [0, 2.1, 1.2, 0.32, 0.18], [0, 3.6, 0.5, 0.02, 0.02]], [0, -0.3, 1], GOLD); for (const s of [-1, 1]) f.blade([[0.55 * s, 1.45, 0.95, 0.3, 0.14], [1.35 * s, 2.15, 0.75, 0.3, 0.13], [1.85 * s, 3.5, 0.3, 0.02, 0.02]], [s, -0.6, 0], CRYSTAL, GOLD); }, [0, 14, 6], [2, 0, 0], 4.7);
    // --- Arms
    for (const [k, e] of [['R', -1], ['L', 1]]) {
      const id = 'arm' + k;
      this.part(id, id, (f) => f.loft([[-3, 0.62, 0.62, 0, 0, RUBBER], [-2.6, 0.78, 0.78, 0, 0, SILVER], [-0.4, 0.95, 0.95], [0.4, 0.7, 0.7]], 8, SILVER).box(0.95 * e, -1.6, 0, 0.2, 1.5, 0.7, GLOW), [e * 22, -4, 0], [0, 0, e * 4], e < 0 ? 1.2 : 1.6);
      this.part(id, 'fore' + k, (f) => {
        f.loft([[-3.2, 0.85, 0.85, 0, 0, GOLD], [-2.8, 1.15, 1.15, 0, 0, DEEP], [-0.9, 1.35, 1.35, 0, 0, TRIM], [-0.5, 1.4, 1.4, 0, 0, DEEP], [0.35, 0.8, 0.8]], 8, DEEP);
        f.plate([[-0.8, -0.4], [0.8, -0.4], [0.95, -1.4], [0.5, -2.8], [-0.5, -2.8], [-0.95, -1.4]], 1, 0.55, PURPLE, SILVER, 0.76).box(0, -1.6, 1.62, 0.35, 1.5, 0.2, GLOW), f.blade([[1.1 * e, -2.4, 0, 0.5, 0.16], [1.9 * e, -1.2, -0.1, 0.55, 0.18], [2.2 * e, 0.8, -0.4, 0.02, 0.02]], [0, 0, 1], GOLD, SILVER);
      }, [e * 26, 6, 0], [0, 4, e * 3], e < 0 ? 1.5 : 1.9);
      this.part(id, 'hand' + k, (f) => { f.loft([[-0.1, 0.7, 0.7], [0.3, 0.75, 0.75]], 8, RUBBER); if (e < 0) f.block(-1.3, 0, [0.62, 0.8], [0.72, 0.85], SILVER, SILVER, BLACK).block(-1.2, -0.2, [0.2, 0.3, 0.7, 0.5], [0.2, 0.3, 0.7, 0.4], RUBBER).box(0, -0.6, 0.86, 1.1, 0.25, 0.12, GOLD); else f.loft([[-0.5, 1.25, 1.25, 0, 0, GOLD], [-0.1, 1.35, 1.35]], 8, GOLD); }, [e * 30, 0, 0], [0, 0, 0], e < 0 ? 1.8 : 2.2);
      // (its shoulders: like the top of a cake)
      this.part('pad' + k, id, (f) => { f.loft([[-0.5, 1.75, 1.7, 0.45 * e, 0, SHIRT], [-0.15, 1.8, 1.75, 0.45 * e, 0, PURPLE], [0.9, 1.65, 1.6, 0.45 * e, 0, GOLD], [1.1, 1.6, 1.55, 0.45 * e, 0, PURPLE], [1.75, 1.05, 1, 0.45 * e, 0]], 8, PURPLE); for (let i = 0; i < 3; i++) f.blade([[(1.2 + 0.1 * i) * e, 1 + 0.2 * i, 0.9 - 0.9 * i, 0.4, 0.14], [2.6 * e, 2 + 0.25 * i, 0.9 - 0.95 * i, 0.4, 0.13], [3.4 * e, 3.4 + 0.3 * i, 0.6 - i, 0.02, 0.02]], [0.2, 0, 1], CRYSTAL, SILVER); f.plate([[-0.75, 0.75], [0.75, 0.75], [0.85, 0.05], [0, -0.55], [-0.85, 0.05]].map(([x, y]) => [x + 0.45 * e, y + 0.3]), 1.62, 0.3, CLOTH, GOLD); }, [e * 12, 16, 0], [0, 0, e * 5], 2.9 + (e > 0 ? 0.2 : 0));
      // --- Legs
      const leg = 'leg' + k;
      this.part(leg, 'thigh' + k, (f) => f.loft([[-3.7, 0.75, 0.75, 0, 0, RUBBER], [-3.2, 0.95, 0.95, 0, 0, SILVER], [-1, 1.25, 1.2, 0.1 * e, 0, SILVER], [0.2, 0.95, 0.95]], 8, SILVER).plate([[-0.7, -0.5], [0.7, -0.5], [0.85, -1.8], [0.5, -3], [-0.5, -3], [-0.85, -1.8]], 0.9, 0.42, DEEP, SILVER), [e * 5, -18, 0], [0, e * 3, 0], e < 0 ? 0.7 : 0.95);
      this.part(leg, 'shin' + k, (f) => { f.loft([[-3.9, 1.35, 1.45, 0, 0.1, GOLD], [-3.4, 1.6, 1.65, 0, 0.1, PURPLE], [-1.2, 1.5, 1.45, 0, 0, TRIM], [-0.8, 1.42, 1.4, 0, 0, PURPLE], [0.4, 0.95, 0.95]], 8, PURPLE); f.plate([[-0.85, -0.7], [0.85, -0.7], [1.05, -2.2], [0.8, -3.5], [-0.8, -3.5], [-1.05, -2.2]], 1.25, 0.5, DEEP, SILVER, 0.8).box(0, -2.1, 1.85, 0.4, 1.9, 0.2, GLOW), f.blade([[1.4 * e, -3.4, -0.4, 0.5, 0.2], [2.1 * e, -1.8, -0.7, 0.5, 0.18], [2.2 * e, 0.6, -1.2, 0.02, 0.02]], [0, 0, 1], GOLD, SILVER); }, [e * 8, -24, 0], [0, e * 5, 0], e < 0 ? 0.9 : 1.15);
      this.part(leg, 'foot' + k, (f) => f.block(-0.65, 0.35, [1.35, 1.7, 0, 0.3], [1.15, 1.2, 0, 0], DEEP).block(-0.65, -0.3, [1.5, 0.7, 0, 2.1], [1.4, 0.6, 0, 2.05], GOLD).loft([[0.1, 1.25, 1.1, 0, 1.5, TRIM], [0.4, 1.1, 0.95, 0, 1.5]], 8, SILVER), [e * 10, -28, 8], [2, 0, 0], e < 0 ? 1.1 : 1.35);
      this.part('knee' + k, 'shin' + k, (f) => f.plate([[0, 1.5], [0.85, 0.5], [0.7, -0.6], [0, -1.15], [-0.7, -0.6], [-0.85, 0.5]], 1, 0.75, CRYSTAL, GOLD, 0.66).blade([[0, 0.3, 1.7, 0.3, 0.2], [0, 1.4, 2.2, 0.02, 0.02]], [1, 0, 0], SILVER), [0, 0, 16], [0, 0, 4], 3.2);
    }
    // --- On its back: wings, six of them, and what holds it up
    this.part('wings', 'back', (f) => { for (const e of [-1, 1]) for (const [x, y, z, w, sw] of [[8.6, 6.4, -1.6, 1.15, CRYSTAL], [9.4, 2.4, -2, 1, PURPLE], [7, -1.8, -1.9, 0.8, SILVER]]) f.blade([[0.7 * e, 0, 0, 0.5, 0.25], [x * 0.45 * e, y * 0.62 + 0.6, z * 0.6, w, 0.24], [x * 0.8 * e, y * 0.9 + 0.3, z * 0.9, w * 0.8, 0.16], [x * e, y, z, 0.02, 0.02]], [0.3 * e, -1, 0.1], sw, GOLD); f.loft([[-1.6, 0.9, 0.5, 0, 0, BLACK], [1.2, 1.1, 0.6, 0, 0]], 6, DEEP); }, [0, 4, -20], [3, 0, 0], 3.6);
    // --- And what it's holding: a cake knife; and, on the other side, somebody's champagne
    this.part('blade', 'handR', (f) => {
      f.on(0, new THREE.Matrix4().makeTranslation(0, -0.65, 0).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)));
      f.loft([[-1.9, 0.34, 0.34, 0, 0, GOLD], [-1.6, 0.3, 0.3, 0, 0, RUBBER], [1.1, 0.3, 0.3]], 6, RUBBER).box(0, 1.25, 0, 2.6, 0.4, 0.6, GOLD).box(0, 1.25, 0, 0.6, 0.7, 0.75, GLOW);
      f.blade([[0, 1.4, 0, 0.75, 0.16], [0, 5, 0, 1.05, 0.17], [0.1, 9, 0, 1.15, 0.15], [0.35, 11.6, 0, 0.75, 0.1], [0.9, 13.4, 0, 0.02, 0.02]], [1, 0, 0], SILVER, SHIRT);
      for (let i = 0; i < 9; i++) f.tri([-0.95 - 0.01 * i, 3.6 + i * 0.85, 0.02], [-1.5, 4.05 + i * 0.85, 0], [-0.98 - 0.01 * i, 4.4 + i * 0.85, 0.02], [0, 0], [1, 0], [0.5, 1], GOLD).tri([-0.98, 4.4 + i * 0.85, -0.02], [-1.5, 4.05 + i * 0.85, 0], [-0.95, 3.6 + i * 0.85, -0.02], [0, 0], [1, 0], [0.5, 1], GOLD);
      f.box(0, 5.4, 0.16, 0.3, 6.6, 0.05, GLOW).box(0, 5.4, -0.16, 0.3, 6.6, 0.05, GLOW);
    }, [-6, 30, 0], [0, 0, 8], 5.4);
  }
  // Their heads, where the animals' would be: a foot each, the fist that isn't holding anything, and the two shoulders. Each is part of the piece it's on, and comes in with it: never by itself (his: heads floating about in space are
  // “illogical”)
  heads() {
    const put = [['armR', 'padR', 'armR', [-0.45, 0.62, 1.95], 5.4, [0, 0, 0]], ['armL', 'armL', 'handL', [0, -1, 0.2], 8.2, [-1.45, 0, 0]], ['legR', 'legR', 'footR', [0, 0.55, 2], 7.6, [-0.12, 0, 0]], ['legL', 'legL', 'footL', [0, 0.55, 2], 7.6, [-0.12, 0, 0]], ['padL', 'padL', 'armL', [0.45, 0.62, 1.95], 5, [0, 0, 0]]];
    this.faces = [];
    for (const [id, piece, on, at, big, turn] of put) {
      const n = PARTS.findIndex((p) => p.id === id);
      const o = this.people[n];
      const of = this.parts.find((p) => p.id === piece && p.on === on);
      if (!o || !of) continue;
      const g = new THREE.Group(), h = new THREE.Group();
      g.position.set(...at), g.rotation.set(...turn), g.scale.setScalar(big), g.add(h), of.g.add(g);
      this.faces.push({ o, g, h, n });
    }
  }
  // (theirs: the head they've already got, and nothing else of them). on: it's one of its now
  face(on) {
    for (const { o, h } of this.faces) {
      if (on === o.lent) continue;
      o.lent = on;
      o.kit?.show(!on), on && o.kit?.bare(), o.cloth && (o.cloth.visible = false), o.suit && (o.suit.hat.visible = false);
      if (on) {
        h.add(o.f.root), o.f.root.position.set(0, 0, 0), o.f.root.rotation.set(0, 0, 0), o.f.root.scale.setScalar(1), o.f.root.updateMatrixWorld(true);
        const at = h.worldToLocal(o.bones.Head.b.getWorldPosition(_v));
        o.f.root.position.copy(at).multiplyScalar(-1).add(_w.set(0, -0.06, 0)), (o.f.root.visible = true);
      }
    }
  }
  // t: s since the first piece of it came in. Everything flies in, turning, and goes home with a bang. Gives how hard the last one just did
  join(t) {
    let bang = 0;
    for (const p of this.parts) {
      const k = clamp((t - p.when) / 1.05);
      const e = 1 - (1 - k) ** 3, far = 1 - e;
      p.g.visible = k > 0;
      // (round, on the way, and a bit past; and then it's in)
      p.g.position.copy(p.from).multiplyScalar(far * 1.5), (p.g.position.x += 5 * Math.sin(far * 3) * far), p.g.rotation.set(p.spin.x * far * 2, p.spin.y * far * 2, p.spin.z * far * 2), p.g.scale.setScalar(0.25 + 0.75 * soft(k * 1.6));
      p.m.material.emissive.setScalar(1);
      if (k >= 0.93) bang = Math.max(bang, Math.exp(-(t - p.when - 0.98) * 7));
    }
    return bang;
  }
  // How it's stood. Everything's in rad, [x, y, z]; anything not said's straight
  pose(o) { for (const [k, j] of Object.entries(this.J)) { const r = o[k] ?? ZERO; j.rotation.set(r[0], r[1], r[2]); } this.J.hips.position.y = HIPS + (o.lift ?? 0); }
}
const ZERO = [0, 0, 0];
// (between two of them)
export const between = (a, b, k) => { const o = { lift: mix(a.lift ?? 0, b.lift ?? 0, k) }; for (const n of new Set([...Object.keys(a), ...Object.keys(b)])) if (n !== 'lift') { const [p, q] = [a[n] ?? ZERO, b[n] ?? ZERO]; o[n] = p.map((v, i) => mix(v, q[i], k)); } return o; };
export const POSES = {
  stand: { armR: [0.05, 0, -0.32], armL: [0.05, 0, 0.32], foreR: [-0.35, 0, 0], handR: [-1.05, 0, -0.25], foreL: [-0.3, 0, 0], thighR: [0, 0, -0.14], thighL: [0, 0, 0.14], footR: [0, 0, 0.14], footL: [0, 0, -0.14] },
  // (turned a bit, knees bent, knife up)
  guard: { lift: -0.7, torso: [0.06, -0.35, 0], head: [0, 0.3, 0], armR: [-0.7, 0.3, -0.45], foreR: [-1.2, 0, 0.2], handR: [0.75, 0, 0], armL: [-0.8, 0, 0.4], foreL: [-1.15, 0.2, 0], thighR: [-0.2, 0, -0.3], shinR: [0.55, 0, 0], footR: [-0.35, 0, 0.3], thighL: [-0.62, 0, 0.2], shinL: [0.85, 0, 0], footL: [-0.23, 0, -0.2] },
  high: { torso: [-0.12, 0.4, 0], head: [0, -0.3, 0], armR: [-3.0, 0, -0.25], foreR: [-0.25, 0, 0], handR: [1.6, 0, 0], armL: [-0.3, 0, 0.75], foreL: [-0.6, 0, 0], thighR: [0.12, 0, -0.26], thighL: [-0.3, 0, 0.26], shinL: [0.35, 0, 0], footR: [-0.1, 0, 0.26], footL: [-0.05, 0, -0.26] },
  cut: { lift: -1.5, torso: [0.42, -0.75, 0], head: [-0.25, 0.6, 0], armR: [-0.75, -0.5, 0.45], foreR: [-0.2, 0, 0], handR: [0.6, 0, 0], armL: [0.7, 0, 0.7], foreL: [-0.7, 0, 0], thighR: [0.6, 0, -0.2], shinR: [0.7, 0, 0], footR: [-0.9, 0, 0.2], thighL: [-1.15, 0, 0.15], shinL: [1.05, 0, 0], footL: [0.1, 0, -0.15] },
  block: { lift: -1.2, torso: [0.2, 0.5, 0], head: [-0.2, -0.4, 0], armL: [-1.75, 0, -0.35], foreL: [-1.3, 0, -0.3], armR: [-0.95, 0, 0.1], foreR: [-1.5, 0, 0.5], handR: [1.3, 0, 0], thighR: [0.35, 0, -0.3], shinR: [0.6, 0, 0], footR: [-0.75, 0, 0.3], thighL: [-0.85, 0, 0.3], shinL: [1.1, 0, 0], footL: [-0.25, 0, -0.3] },
  fire: { lift: -0.9, torso: [0.05, 0.75, 0], head: [0, -0.6, 0], armL: [-1.52, -0.7, 0.05], foreL: [-0.05, 0, 0], armR: [0.4, 0, -0.6], foreR: [-1.1, 0, 0], thighR: [0.45, 0, -0.35], shinR: [0.35, 0, 0], footR: [-0.6, 0, 0.35], thighL: [-0.7, 0, 0.3], shinL: [0.95, 0, 0], footL: [-0.25, 0, -0.3] },
};
const [_v, _w] = [V(), V()];
void V;
