// Been fluxed on (three.js)? Then you've got a magnet's field lines round you, purple, till you aren't marked any more (the Groom, Dec 26). For game.js: one of these
// on every figure that wants one. How it looks is Claude's, NOT approved.
import * as THREE from 'three';
import { Bits } from './office.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const COLORS = ['#c23cff', '#e9a0ff', '#8a2ae0'];
let shapes = null;
// Out of the top of your head, round, and back in at your feet: two sets of them, one inside the other
const make = () => [[5, 0.62, 0], [5, 0.98, 0.6]].map(([n, wide, turn]) => {
  const b = new Bits();
  for (let k = 0; k < n; k++) {
    const a = turn + (k / n) * Math.PI * 2;
    const pts = Array.from({ length: 13 }, (_, i) => {
      const u = (i / 12) * Math.PI;
      const r = 0.05 + wide * Math.sin(u) ** 0.8;
      return V(Math.cos(a) * r, 0.95 + (0.95 + 0.28 * wide) * Math.cos(u), Math.sin(a) * r);
    });
    b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.014, 3), COLORS[k % 3]);
  }
  return b.mesh(null).geometry;
});

export class FluxLines {
  constructor(group) {
    shapes ??= make();
    this.root = new THREE.Group();
    this.sets = shapes.map((g) => {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
      this.root.add(m);
      return m;
    });
    group.add(this.root);
  }
  // on: are they marked? n: anything, so they aren't all in step
  update(on, time, n) {
    this.root.visible = on;
    if (!on) return;
    this.sets.forEach((m, k) => {
      m.rotation.y = (k ? -0.7 : 1.1) * time + n;
      const s = 1 + 0.06 * Math.sin(time * 3.1 + n + k * 2);
      m.scale.set(s, 1, s);
      m.material.opacity = 0.55 + 0.35 * Math.sin(time * 5.3 + n * 2 + k * 2.4);
    });
  }
  dispose() {
    this.root.removeFromParent();
    this.sets.forEach((m) => m.material.dispose());
  }
}
