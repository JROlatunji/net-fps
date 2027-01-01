// What comes out of Fûtlong's eye when it burns (the Groom, Jan 1: “Have his beam be the same scary face projectile that the choir fires, but magenta”): the wailing head off level 3's jumps (hymns.js), and all that trails off it, in the
// colour his eye goes. One down every line he's marked (gaze.js): as big as you are for one of you, and three times that for a lot of you together. Out of his eye, down on to the deck, and along it. The size of them's Claude's.
import * as THREE from 'three';
import { Hymns } from './hymns.js';
import { BURNING, G, bigOf, heightAt } from './gaze.js';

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
      return { id: n, from: p.clone(), v: d.clone().multiplyScalar(G.v), d: d.clone(), flat: d, p, age: 0, ends: G.far / G.v, lands: false, seed: ((n * 0.618) % 1) + 0.01, dead: -1, big: bigOf({ many }), far: 0, y0: p.y };
    });
  }
  // (the host says: it's got to something)
  off(n, p) {
    const b = this.all.find((q) => q.id === n && q.dead < 0);
    if (b) b.p.set(...p), this.break(b);
  }
  update(dt, time) {
    for (const l of this.lots) l.count = 0;
    for (const b of this.all) {
      if (b.dead >= 0) { (b.dead += dt), (this.zoom = b.big), this.broken(b); continue; }
      b.age += dt, (b.far = b.age * G.v);
      _was.copy(b.p);
      // (down out of his eye, and then along over the deck, whichever tier that is)
      _to.copy(b.p).addScaledVector(b.flat, G.v * dt), (_to.y = heightAt(b.y0, b.far, _to.z, b.big));
      b.p.copy(_to), b.d.copy(b.p).sub(_was).normalize();
      // (what trails off it is straight back along where it's going)
      b.v.copy(b.d).multiplyScalar(G.v), b.from.copy(b.p).addScaledVector(b.v, -b.age);
      (this.zoom = b.big), this.flying(b);
    }
    this.zoom = 1;
    this.all = this.all.filter((b) => b.dead < 0.75 && b.age < b.ends);
    for (const l of this.lots) if ((l.visible = l.count > 0)) (l.instanceMatrix.needsUpdate = true), (l.puff.needsUpdate = true);
  }
}
