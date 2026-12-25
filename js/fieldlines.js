// Field lines (three.js): purple, glowing, and drawn a piece at a time, for whatever the bride's magnet has got hold of (js/congregation.js, js/fieldview.js).

import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const [_c, _d] = [V(0, 0, 0), V(0, 0, 0)];
const _q = new THREE.Quaternion();
const _s = V(1, 1, 1);
const _m = new THREE.Matrix4();
const _k = new THREE.Color();
const UPWARD = V(0, 1, 0);
export const VIOLET = new THREE.Color(0xa838ff);
export const PALE = new THREE.Color(0xe0a0ff);
export const WHITE = new THREE.Color(0xffffff);
export const glow = (opacity, color = 0xffffff) => new THREE.MeshBasicMaterial({ color, fog: false, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });

export class Lines {
  // most: pieces, at most
  constructor(root, game, most) {
    this.game = game;
    this.most = most;
    const many = (r, opacity) => {
      const m = new THREE.InstancedMesh(new THREE.CylinderGeometry(r, r, 1, 5, 1, true), glow(opacity), most);
      for (let i = 0; i < most; i++) m.setColorAt(i, WHITE);
      m.frustumCulled = false;
      m.visible = false;
      root.add(m);
      return m;
    };
    this.both = [many(0.032, 0.95), many(0.11, 0.3)];
    this.n = 0;
  }
  // run: how bright this bit is (0 to 1); white: how near it is to going off
  static shade(run, white = 0) {
    return _k.copy(VIOLET).lerp(PALE, run).lerp(WHITE, white);
  }
  begin() {
    this.n = 0;
  }
  // From a to b. (Thinner right in front of you: not a fat white bar across your own screen)
  link(a, b, thick, color) {
    if (this.n >= this.most) return;
    _c.subVectors(b, a);
    const long = _c.length();
    if (long < 1e-4) return;
    _q.setFromUnitVectors(UPWARD, _c.divideScalar(long));
    const s = thick * Math.max(0, Math.min(1, (a.distanceTo(this.game.camera.position) - 0.4) / 3));
    _m.compose(_d.lerpVectors(a, b, 0.5), _q, _s.set(s, long * 1.08, s));
    for (const m of this.both) m.setMatrixAt(this.n, _m), m.setColorAt(this.n, color);
    this.n++;
  }
  end() {
    for (const m of this.both) {
      m.count = this.n;
      m.visible = this.n > 0;
      if (this.n) m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true;
    }
  }
}
