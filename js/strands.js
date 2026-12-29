// Something running from one of the cult to another, in level 3's last fight: from the veil to Vurst's back (vurstview.js), and from a Chaperone to whoever it's looking after (foesview.js). It hangs, and light runs along it, the way
// it's going: so you can see which end it's coming from. What it looks like is Claude's, NOT approved.
import * as THREE from 'three';

const N = 14; // lengths in each
const Z = new THREE.Vector3(0, 0, 1);
const [_a, _b, _c, _s] = Array.from({ length: 4 }, () => new THREE.Vector3());
const [_q, _m, _k] = [new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Color()];

export class Strands {
  constructor(root, most = 12) {
    const g = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true).rotateX(Math.PI / 2);
    this.mesh = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }), most * N);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(most * N * 3), 3);
    (this.mesh.frustumCulled = false), (this.mesh.count = 0), (this.mesh.renderOrder = 4), (this.mesh.userData.moves = true);
    (this.most = most * N), root.add(this.mesh);
  }
  begin() {
    this.n = 0;
  }
  // from a to b. r: m thick; sag: m; k: how bright; t: s, for the light that runs along it
  put(a, b, { color, r = 0.07, sag = 0, k = 1, t = 0, speed = 1.1, seed = 0 }) {
    for (let i = 0; i < N && this.n < this.most; i++) {
      const at = (u, o) => o.lerpVectors(a, b, u).setY(a.y + (b.y - a.y) * u - 4 * sag * u * (1 - u) + 0.12 * Math.sin(u * 9 + t * 3 + seed));
      at(i / N, _a), at((i + 1) / N, _b);
      const p = 1 - ((((i / N) * 1.6 - t * speed + seed) % 1) + 1) % 1; // (brightest at the front of each, and trailing off behind)
      const lit = 0.28 + 1.1 * (1 - p) ** 3;
      _q.setFromUnitVectors(Z, _c.copy(_b).sub(_a).normalize());
      this.mesh.setMatrixAt(this.n, _m.compose(_c.copy(_a).add(_b).multiplyScalar(0.5), _q, _s.set(r * (0.7 + 0.9 * lit), r * (0.7 + 0.9 * lit), _a.distanceTo(_b) * 1.04)));
      this.mesh.setColorAt(this.n++, _k.set(color).multiplyScalar(k * lit));
    }
  }
  end() {
    (this.mesh.count = this.n), (this.mesh.instanceMatrix.needsUpdate = true), (this.mesh.instanceColor.needsUpdate = true);
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose(), this.mesh.removeFromParent();
  }
}
