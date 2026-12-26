// Flux, squirting (three.js): out of the pump and all over whoever's in there (pumproom.js), and out of her mouth after Dr Quench (outandabout.js). It comes in
// spurts, in long wobbly gobs, and lands on whoever it's aimed at. The Groom's ask, Dec 26; how it goes is Claude's, NOT approved.
import * as THREE from 'three';

export const FLUX = ['#c23cff', '#f0a8ff', '#c23cff', '#7a1fc0'];
const G = 9;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const [_m, _p, _v, _q, _s, UPWARD] = [new THREE.Matrix4(), V(0, 0, 0), V(0, 0, 0), new THREE.Quaternion(), V(1, 1, 1), V(0, 1, 0)];

export class Squirt {
  // n: how many gobs; thick: how big they are; lasts: s it goes on for; spurts: how many goes at it
  constructor(root, { n = 340, lasts = 2.2, spurts = 6, thick = 1, floor }) {
    Object.assign(this, { n, lasts, spurts, floor });
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 5), new THREE.MeshBasicMaterial({ fog: false }), n);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    let seed = 11;
    const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    this.gobs = Array.from({ length: n }, (_, k) => {
      this.mesh.setColorAt(k, new THREE.Color(FLUX[k % 4]));
      // (at: when it sets off, bunched up into spurts)
      const u = k / n;
      const go = Math.floor(u * spurts);
      return { at: ((go + 0.62 * (u * spurts - go)) / spurts) * lasts, off: [r() - 0.5, r() - 0.5, r() - 0.5], big: thick * (0.035 + 0.075 * r() ** 2), loose: r() < 0.16 ? 4.5 : 1 };
    });
    root.add(this.mesh);
  }
  // t: s into it. jets: [{ from, to: [x, y, z], s: how long it takes to get there, wide: times as spread out }], turn about. It thins out just in front of eye
  update(t, jets, eye) {
    const on = t >= 0 && t < this.lasts + 1.6 && jets.length > 0;
    this.mesh.visible = on;
    if (!on) return;
    this.gobs.forEach((o, k) => {
      const jet = jets[k % jets.length];
      const age = t - o.at;
      const w = (jet.wide ?? 1) * o.loose * (0.22 + 0.12 * Math.sin(o.at * 9));
      const T = jet.s;
      const v = [0, 1, 2].map((i) => (jet.to[i] + o.off[i] * w - jet.from[i]) / T + (i === 1 ? 0.5 * G * T : 0));
      _p.set(jet.from[0] + v[0] * age, jet.from[1] + v[1] * age - 0.5 * G * age * age, jet.from[2] + v[2] * age);
      const live = age > 0 && age < 1.6 && _p.y > this.floor;
      _v.set(v[0], v[1] - G * age, v[2]);
      const fast = _v.length();
      _q.setFromUnitVectors(UPWARD, _v.normalize());
      // (a long one while it's going, and it breaks up as it slows)
      const near = eye ? Math.min(1, Math.max(0, (_p.distanceTo(eye) - 0.6) / 1.8)) : 1; // (or it's all you'd see)
      const b = live ? o.big * Math.min(1, age * 9) * near : 0;
      _s.set(b, b * (1 + 0.13 * fast), b);
      this.mesh.setMatrixAt(k, _m.compose(_p, _q, _s));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
