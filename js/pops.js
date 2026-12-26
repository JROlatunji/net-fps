// The magnet's last go doesn't go off: it goes off in *her* (three.js; the Groom, Dec 26). Little explosions, from the ring, down her arm, and into her chest, one after
// another; the last's the biggest, and that's what sets the flux off. For herend.js. When: bridecut.js POPS. How they look is Claude's, NOT approved
import * as THREE from 'three';
import { POPS } from './bridecut.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const [_a, _b, _c, _s] = [V(), V(), V(), V()];
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _m = new THREE.Matrix4();
const _k = new THREE.Color();
const UPWARD = V(0, 1, 0);
const some = (n, k) => (((Math.sin(n * 91.7 + k * 47.3) * 43758.5453) % 1) + 1) % 1;
const [WHITE, YELLOW, ORANGE, RED, SMOKE] = ['#ffffff', '#ffe27a', '#ff8a24', '#d8320e', '#4a4048'].map((c) => new THREE.Color(c));
const BALLS = 5;
const BITS = 9;
const PUFFS = 3;
const LINE = ['RingSocket', 'Hand.R', 'Forearm.R', 'UpperArm.R', 'Chest'];

export class Pops {
  constructor(church) {
    this.church = church;
    const many = (geo, opts, n) => {
      const m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ fog: false, ...opts }), n * POPS.length);
      m.frustumCulled = m.visible = false;
      m.setColorAt(0, WHITE);
      church.root.add(m);
      return m;
    };
    this.balls = many(new THREE.IcosahedronGeometry(1, 0), {}, BALLS);
    this.glow = many(new THREE.IcosahedronGeometry(1, 1), { transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }, 1);
    this.bits = many(new THREE.CylinderGeometry(1, 0.3, 1, 4), {}, BITS);
    this.puffs = many(new THREE.IcosahedronGeometry(1, 0), { transparent: true, opacity: 0.45, depthWrite: false }, PUFFS);
    this.at = V();
    this.bright = 0;
  }
  // T: s into her end; -1: there aren't any
  update(T) {
    const on = T >= POPS[0][0] && T < POPS.at(-1)[0] + 1.3;
    const sets = [this.balls, this.glow, this.bits, this.puffs];
    for (const m of sets) m.visible = on;
    this.bright = 0;
    if (!on) return;
    const line = LINE.map((n) => this.church.bone(n).getWorldPosition(V()));
    const count = [0, 0, 0, 0];
    const put = (n, at, q, x, y, z, color) => {
      sets[n].setMatrixAt(count[n], _m.compose(at, q, _s.set(x, y, z)));
      sets[n].setColorAt(count[n]++, color);
    };
    POPS.forEach(([t, down, much], i) => {
      const big = much * 1.5;
      const s = T - t;
      if (s < 0 || s > 1.2) return;
      // (on her skin, this side of her, wherever that bit of her's got to)
      const n = Math.min(LINE.length - 2, Math.floor(down));
      _a.lerpVectors(line[n], line[n + 1], down - n);
      _a.x += (some(i, 1) - 0.5) * 0.5 * big, (_a.y += (some(i, 2) - 0.5) * 0.4 * big), (_a.z += down > 3.4 ? 0.85 : 0.3);
      const k = clamp(s / 0.34);
      const hot = 1 - k;
      if (hot * big > this.bright) (this.bright = hot * big), this.at.copy(_a);
      if (k < 1) {
        _k.copy(ORANGE).lerp(RED, k);
        put(1, _a, _q.identity(), ...Array(3).fill(big * (0.5 + 0.9 * k) * (1 - k * k)), _k);
        for (let j = 0; j < BALLS; j++) {
          const r = big * (0.12 + 0.5 * Math.sqrt(k)) * (j ? 1 : 0);
          _b.set(some(i * 7 + j, 3) - 0.5, some(i * 7 + j, 4) - 0.4, some(i * 7 + j, 5) - 0.3).normalize().multiplyScalar(r).add(_a);
          _k.copy(k < 0.12 ? WHITE : YELLOW).lerp(k < 0.35 ? ORANGE : RED, clamp(0.25 + k * 1.6 - 0.12 * j));
          put(0, _b, _q.setFromEuler(_e.set(j + s * 5, i, j * 2)), ...Array(3).fill(big * (j ? 0.24 : 0.36) * Math.sin(Math.PI * Math.min(1, 0.25 + k * 0.75))), _k);
        }
      }
      if (s < 0.6) for (let j = 0; j < BITS; j++) {
        const u = s / 0.6;
        _c.set(some(i * 13 + j, 6) - 0.5, some(i * 13 + j, 7) - 0.3, some(i * 13 + j, 8) - 0.25).normalize();
        _b.copy(_a).addScaledVector(_c, big * 2 * (1 - (1 - u) ** 2));
        _b.y -= 2.4 * s * s;
        put(2, _b, _q.setFromUnitVectors(UPWARD, _c), 0.03 * big, 0.34 * big * (1 - u), 0.03 * big, j % 2 ? YELLOW : ORANGE);
      }
      for (let j = 0; j < PUFFS; j++) {
        const u = clamp((s - 0.12) / 1.05);
        if (!u || u === 1) continue;
        _b.copy(_a).add(_c.set((some(i * 5 + j, 9) - 0.5) * big, 0.3 + 1.3 * u, (some(i * 5 + j, 10) - 0.5) * big));
        put(3, _b, _q.setFromEuler(_e.set(j, i + s, j)), ...Array(3).fill(big * 0.42 * Math.sin(Math.PI * (0.2 + 0.8 * u))), SMOKE);
      }
    });
    sets.forEach((m, n) => ((m.count = count[n]), (m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true)));
  }
}
