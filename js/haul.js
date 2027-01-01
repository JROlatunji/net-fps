// What the magnet's doing to the cake while it charges, in level 3's last fight: the same purple lines, going round and round, as it's had since it was on the bride's finger (vortex.js), from the module to the cake, so you can see it's
// got hold of her (the Groom, Dec 29). The more it's charged the more of them there are, and the tighter and the quicker they go. How they look here is Claude's, NOT approved.
// And when Ghrill jams it (concert.js, gunfight.js stops), she's got hold of them as they go over her: and they go orange, from her hands out, both ways (his, Jan 2: “a visual connection between Ghrill and her jamming the magnet”).
import * as THREE from 'three';
import { Strands } from './strands.js';

const [ROPES, BITS] = [8, 30];
const UP = new THREE.Vector3(0, 1, 0);
const JAM = 0xff7a14;
const clamp = (v) => Math.max(0, Math.min(1, v));
const [_a, _b, _c, _d, _s] = Array.from({ length: 5 }, () => new THREE.Vector3());
const [_q, _m, _k] = [new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Color()];

export class Haul {
  constructor(root) {
    this.mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 5, 1, true), new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }), ROPES * BITS);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(ROPES * BITS * 3), 3);
    (this.mesh.frustumCulled = false), (this.mesh.visible = false), (this.mesh.renderOrder = 4), (this.mesh.userData.moves = true), root.add(this.mesh);
    (this.on = 0), (this.turn = 0), (this.jam = 0), (this.hands = new Strands(root, 6));
  }
  // from the plug (a) to the cake (b, and how big it is); k: how far on it is, 0 to 1; on: it's pulling; back: it's going the wrong way
  update(a, b, size, { k, on, back, show, her }, dt, time) {
    // (her: where she is, if she's jamming it)
    this.jam = clamp(this.jam + (her ? dt / 0.9 : -dt / 0.35)), her && (this.her = [her.x, her.y, her.z]);
    this.hands.begin();
    this.on += ((show ? (on ? 1 : 0.35) : 0) - this.on) * (1 - Math.exp(-5 * dt));
    this.mesh.visible = this.on > 0.02;
    if (!this.mesh.visible) return this.hands.end();
    this.turn += dt * (back ? -2 : 1.6 + 4.5 * k) * (0.4 + 0.6 * this.on) * (1 - 0.92 * this.jam); // (jammed: it all but stops, and strains)
    // (out, up over the front of it, and away to her)
    const far = a.distanceTo(b);
    const over = _d.set(a.x, a.y + 8 + 0.1 * far, a.z + 9);
    const at = (rope, u, to) => {
      const v = 1 - u;
      to.set(0, 0, 0).addScaledVector(a, v * v).addScaledVector(over, 2 * u * v).addScaledVector(b, u * u);
      const w = rope * ((Math.PI * 2) / ROPES) + u * (5 + 5 * k) - this.turn;
      const r = 0.35 + (size * 0.42 - 0.35) * u ** 1.5 + 1.3 * Math.sin(Math.PI * u) * (1.3 - 0.6 * k);
      return to.set(to.x + Math.cos(w) * r, to.y + Math.sin(w) * r * 0.8, to.z + Math.sin(w) * r * 0.45);
    };
    const many = 4 + Math.round((ROPES - 4) * k);
    // (where on them is over her)
    let grab = 0.2;
    if (this.jam > 0 && this.her) {
      for (let u = 0.02, near = 1e9; u < 0.9; u += 0.02) { const v = 1 - u, z = a.z * v * v + over.z * 2 * u * v + b.z * u * u, d = Math.abs(z - this.her[2]); if (d < near) (near = d), (grab = u); }
      const shake = 0.25 * Math.sin(time * 41);
      for (const e of [-1, 1]) for (const i of [0, 1]) at((i * 2 + (e > 0 ? 1 : 0)) % many, grab + 0.03 * e * (1 + i), _b), this.hands.put(_a.set(this.her[0] + 1.9 * e, this.her[1] + 5.4 + shake, this.her[2]), _b, { color: JAM, r: 0.13, sag: 0.3, k: 1.5 * this.jam, t: time, speed: 2.4, seed: i * 0.4 + e });
    }
    this.hands.end();
    let n = 0;
    for (let i = 0; i < many; i++) for (let j = 0; j < BITS; j++) {
      const [u, v] = [(j / BITS) ** 1.25, ((j + 1) / BITS) ** 1.25];
      at(i, u, _a), at(i, v, _b);
      const long = _a.distanceTo(_b);
      _q.setFromUnitVectors(UP, _c.subVectors(_b, _a).divideScalar(long || 1));
      // (light, running down it, the way it's pulling: from her to here)
      const run = (((u * 3.2 + time * (back ? -1.6 : 1.2 + 1.6 * k) + i * 0.37) % 1) + 1) % 1;
      const lit = 0.32 + 1.3 * run ** 5 + (k > 0.85 && time % 0.18 < 0.09 ? 0.5 : 0);
      const r = (0.05 + (0.1 + 0.004 * far) * u) * (0.8 + 0.7 * lit) * (0.75 + 0.6 * k);
      this.mesh.setMatrixAt(n, _m.compose(_c.addVectors(_a, _b).multiplyScalar(0.5), _q, _s.set(r, long * 1.05, r)));
      const held = this.jam > 0 && Math.abs(u - grab) < 1.05 * this.jam;
      this.mesh.setColorAt(n++, _k.set(held ? JAM : back ? 0x3c9cff : 0xb040ff).multiplyScalar(lit * this.on));
    }
    (this.mesh.count = n), (this.mesh.instanceMatrix.needsUpdate = true), (this.mesh.instanceColor.needsUpdate = true);
  }
  dispose() {
    this.hands.dispose(), this.mesh.geometry.dispose(), this.mesh.material.dispose(), this.mesh.removeFromParent();
  }
}
