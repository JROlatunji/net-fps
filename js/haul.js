// What the magnet's doing to the cake while it charges, in level 3's last fight: the same purple lines, going round and round, as it's had since it was on the bride's finger (vortex.js), from the module to the cake, so you can see it's
// got hold of her (the Groom, Dec 29). The more it's charged the more of them there are, and the tighter and the quicker they go. How they look here is Claude's, NOT approved.
import * as THREE from 'three';

const [ROPES, BITS] = [8, 30];
const UP = new THREE.Vector3(0, 1, 0);
const [_a, _b, _c, _d, _s] = Array.from({ length: 5 }, () => new THREE.Vector3());
const [_q, _m, _k] = [new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Color()];

export class Haul {
  constructor(root) {
    this.mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 5, 1, true), new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }), ROPES * BITS);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(ROPES * BITS * 3), 3);
    (this.mesh.frustumCulled = false), (this.mesh.visible = false), (this.mesh.renderOrder = 4), (this.mesh.userData.moves = true), root.add(this.mesh);
    (this.on = 0), (this.turn = 0);
  }
  // from the plug (a) to the cake (b, and how big it is); k: how far on it is, 0 to 1; on: it's pulling; back: it's going the wrong way
  update(a, b, size, { k, on, back, show }, dt, time) {
    this.on += ((show ? (on ? 1 : 0.35) : 0) - this.on) * (1 - Math.exp(-5 * dt));
    this.mesh.visible = this.on > 0.02;
    if (!this.mesh.visible) return;
    this.turn += dt * (back ? -2 : 1.6 + 4.5 * k) * (0.4 + 0.6 * this.on);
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
      this.mesh.setColorAt(n++, _k.set(back ? 0xff5a20 : 0xb040ff).multiplyScalar(lit * this.on));
    }
    (this.mesh.count = n), (this.mesh.instanceMatrix.needsUpdate = true), (this.mesh.instanceColor.needsUpdate = true);
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose(), this.mesh.removeFromParent();
  }
}
