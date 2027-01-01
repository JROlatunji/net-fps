// What comes out of Fûtlong's eye when it burns (the Groom, Jan 1: “Have his beam be the same scary face projectile that the choir fires, but magenta”): the wailing head off level 3's jumps (hymns.js), and all that trails off it, in the
// colour his eye goes. One down every line he's marked (gaze.js): as big as you are for one of you, and three times that for a lot of you together. Out of his eye, down on to the deck, and along it. The size of them's Claude's.
import * as THREE from 'three';
import { Hymns } from './hymns.js';
import { BURNING, G } from './gaze.js';
import { TIERS, Z } from './tiers.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const [_to, _was] = [new THREE.Vector3(), new THREE.Vector3()];

export class GazeFaces extends Hymns {
  constructor(foes) {
    const { game, view } = foes;
    const colour = new THREE.Color(BURNING);
    super({ J: { GUN: [] }, root: foes.root, game, jet: null, mats: new Map(), look: { neon: BURNING }, lamp: () => ({ p: new THREE.Vector3(), c: new THREE.Color() }), uni: { res: game.ps1.res, time: view.L.clock, neon: { value: colour } } }, []);
    this.zoom = 1;
    for (const l of this.lots) foes.keep(l.geometry), foes.keep(l.material);
  }
  // (all of it's as big as the one it belongs to)
  stand(p, d, x, y = x, z = x) { super.stand(p, d, x * this.zoom, y * this.zoom, z * this.zoom); }
  // lines: [{ a: which way, many }]; from: his eye
  loose(lines, eye) {
    this.all = lines.map(({ a, many }, n) => {
      const p = eye.clone().set(eye.x - Math.sin(a) * 0.6, eye.y, eye.z - Math.cos(a) * 0.6);
      const d = new THREE.Vector3(-Math.sin(a), 0, -Math.cos(a));
      return { id: n, from: p.clone(), v: d.clone().multiplyScalar(G.v), d: d.clone(), flat: d, p, age: 0, ends: G.far / G.v, lands: false, seed: ((n * 0.618) % 1) + 0.01, dead: -1, big: many ? 2.5 + 0.12 * Math.min(8, many) : 1, far: 0, y0: p.y };
    });
  }
  update(dt, time) {
    for (const l of this.lots) l.count = 0;
    for (const b of this.all) {
      b.age += dt, (b.far = b.age * G.v);
      _was.copy(b.p);
      // (down out of his eye, and then along over the deck, whichever tier that is)
      const u = clamp(b.far / 11);
      _to.copy(b.p).addScaledVector(b.flat, G.v * dt);
      const deck = (TIERS.findLast((t) => Z(t[2]) >= _to.z) ?? TIERS[0])[4] + 0.35 + 0.72 * b.big;
      b.deck = (b.deck ?? deck) + (deck - (b.deck ?? deck)) * Math.min(1, dt * 12);
      _to.y = b.y0 + (b.deck - b.y0) * u * u * (3 - 2 * u);
      b.p.copy(_to), b.d.copy(b.p).sub(_was).normalize();
      // (what trails off it is straight back along where it's going)
      b.v.copy(b.d).multiplyScalar(G.v), b.from.copy(b.p).addScaledVector(b.v, -b.age);
      (this.zoom = b.big), this.flying(b);
    }
    this.zoom = 1;
    this.all = this.all.filter((b) => b.age < b.ends);
    for (const l of this.lots) if ((l.visible = l.count > 0)) (l.instanceMatrix.needsUpdate = true), (l.puff.needsUpdate = true);
  }
}
