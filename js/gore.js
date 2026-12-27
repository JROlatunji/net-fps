// What it looks like, being turned into a hotdog (opening.js taken; the Groom, Dec 26: “more grotesque... body horror, screaming, blood and guts”): the suit
// splits down the front, his ribs open, his insides come out, and they're sausages. One of these to an astronaut. His feet are at 0, and he's facing +Z.

import * as THREE from 'three';
import { picture } from './lab.js';
import { Bits } from './office.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const DROPS = 150;
const LINKS = 30; // of him, in three strings
let splat = null;

export class Gore {
  constructor(game, seed = 0) {
    this.seed = seed;
    this.root = new THREE.Group();
    const wet = (o = {}) => game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x2a0204, ...o });
    const paint = wet();
    // the front of the suit, in two, each on a hinge at the back of him; and red all down the inside
    this.halves = [1, -1].map((s) => {
      const b = new Bits();
      const from = s > 0 ? 0 : Math.PI;
      const half = (r, color) => b.add(new THREE.CylinderGeometry(r, r * 0.86, 0.66, 5, 1, true, from, Math.PI).scale(1, 1, 0.86).translate(0, 1.13, 0.17), color);
      half(0.29, '#dfe3e6'), half(0.272, '#7a0c10');
      // (torn, all down the edge of it)
      for (let k = 0; k < 7; k++) b.add(new THREE.ConeGeometry(0.045, 0.1 + 0.08 * some(k, 3), 3).rotateZ(s * -1.3).translate(s * -0.02, 0.85 + k * 0.095, 0.17 + 0.25), k % 2 ? '#dfe3e6' : '#8a1014');
      const m = b.mesh(paint);
      m.position.z = -0.17;
      this.root.add(m);
      return m;
    });
    // what's in there
    const flesh = new Bits();
    for (let k = 0; k < 15; k++) flesh.add(new THREE.IcosahedronGeometry(0.075 + 0.06 * some(k, 5), 0).scale(1, 1.25, 0.75).translate(0.32 * (some(k, 6) - 0.5), 0.86 + 0.56 * some(k, 7), 0.02 + 0.1 * some(k, 8)), ['#8e1518', '#b32a28', '#6a0a10', '#c9584a'][k % 4]);
    this.flesh = flesh.mesh(paint);
    this.root.add(this.flesh);
    // his ribs, open like a gate
    this.ribs = [1, -1].map((s) => {
      const b = new Bits();
      for (let k = 0; k < 5; k++) b.add(new THREE.TorusGeometry(0.2 - 0.012 * k, 0.017, 4, 7, 1.75).rotateX(Math.PI / 2).rotateY(s > 0 ? 0.1 : Math.PI - 0.1 - 1.75 + 1.75).scale(1, 1, s > 0 ? -1 : 1).translate(0, 1.38 - k * 0.085, 0.13), k % 2 ? '#e6d8bc' : '#d8b9a0');
      const m = b.mesh(paint);
      m.position.z = -0.1;
      this.root.add(m);
      return m;
    });
    // and the rest of him: links
    const link = new THREE.CapsuleGeometry(0.052, 0.09, 2, 6).toNonIndexed();
    link.computeVertexNormals();
    this.guts = new THREE.InstancedMesh(link, game.lambert({ emissive: 0x3a0608 }), LINKS);
    this.guts.frustumCulled = false;
    for (let i = 0; i < LINKS; i++) this.guts.setColorAt(i, _k.set(['#c4483c', '#a8302c', '#d86a58', '#8e2024'][i % 4]));
    this.root.add(this.guts);
    this.drops = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ fog: false }), DROPS);
    this.drops.frustumCulled = false;
    for (let i = 0; i < DROPS; i++) this.drops.setColorAt(i, _k.set(['#8a0608', '#b00c0e', '#5e0306', '#c81a16'][i % 4]));
    this.root.add(this.drops);
    // up the wall behind him
    splat ??= picture(128, 128, (g) => {
      const dab = (x, y, r) => (g.beginPath(), g.arc(x, y, r, 0, 7), g.fill());
      for (const [c, k0] of [['#4a0205', 1.16], ['#8c0a0c', 1]]) {
        g.fillStyle = c;
        for (let i = 0; i < 64; i++) {
          const a = some(i, 11) * 6.283;
          const d = 8 + 48 * some(i, 12) ** 1.4;
          const r = (9 - d * 0.13) * (0.5 + some(i, 13)) * k0;
          dab(64 + Math.cos(a) * d, 52 + Math.sin(a) * d * 0.8, Math.max(1, r));
          // (and it runs)
          if (i % 4 === 0) g.fillRect(63 + Math.cos(a) * d, 52 + Math.sin(a) * d * 0.8, 2 * k0, 14 + 34 * some(i, 14));
        }
        dab(64, 52, 20 * k0);
      }
    });
    splat.userData = { shared: true };
    this.wall = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 2.7), new THREE.MeshBasicMaterial({ map: splat, side: THREE.DoubleSide, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
    this.wall.position.set(0.12 * (seed - 1), 1.75, -1.86);
    this.root.add(this.wall);
    this.root.visible = false;
  }

  // t: s since the suit split; off: s from that till there's nothing left of him but this
  update(t, off, time) {
    this.root.visible = t > -0.75;
    if (!this.root.visible) return;
    const here = t >= 0 && t < off;
    const beat = 1 + 0.06 * Math.sin(time * 14 + this.seed);
    // (in jerks)
    const jerk = (a, b) => soft((t - a) / 0.12) * 0.5 + soft((t - b) / 0.12) * 0.5;
    const open = 0.25 * soft(t / 0.1) + 0.75 * jerk(0.35, 0.8);
    this.halves.forEach((m, n) => ((m.visible = here), (m.rotation.y = (n ? -1 : 1) * (1.55 * open + 0.05 * Math.sin(time * 23 + n)))));
    this.flesh.visible = here, this.flesh.scale.set(beat, 1, (0.6 + 0.9 * soft(t / 0.9)) * beat * (1 - 0.75 * soft((t - 1.2) / 0.3))); // (and out of the way of his face)
    this.ribs.forEach((m, n) => ((m.visible = here && t > 0.1), (m.rotation.y = (n ? -1 : 1) * 1.25 * jerk(0.5, 0.95))));
    // out they come; and when he's gone, down they go
    const run = soft((t - 0.55) / 1.1);
    const fall = clamp((t - off) / 0.5) ** 2;
    this.guts.visible = t > 0.5;
    for (let i = 0; i < LINKS; i++) {
      const [n, k] = [i % 3, Math.floor(i / 3)];
      const at = (u, to) => {
        const y = 0.98 - 0.06 * n - 0.95 * Math.max(0, u - 0.1) ** 1.35 - fall * 0.95;
        const lies = Math.max(0, 0.06 - y);
        return to.set((n - 1) * (0.1 + 0.16 * u) + 0.07 * Math.sin(time * 6 + u * 5 + n * 2) * u * (1 - fall) + lies * (n - 1) * 0.6 + 0.12 * Math.sin(k * 2.4 + n) * Math.min(1, lies * 4), Math.max(0.06, y), 0.2 + 0.32 * (1 - Math.exp(-u * 3.2)) + lies * 0.3);
      };
      const u = k * 0.135 * run;
      at(u, _v), at(u + 0.05, _w);
      _q.setFromUnitVectors(_y, _w.sub(_v).normalize());
      this.guts.setMatrixAt(i, _m.compose(_v, _q, _s.setScalar(run > 0.02 ? (1 - 0.03 * k) * beat : 0)));
    }
    this.guts.instanceMatrix.needsUpdate = true;
    // blood: one lot in his helmet first, then every time something gives
    const when = [0, 0.4, 0.85, off];
    for (let i = 0; i < DROPS; i++) {
      const b = i % 5 > 2 ? 3 : i % 5;
      const life = t - when[b] - 0.12 * some(i, 21);
      const a = some(i, 22) * 6.283;
      const v = (0.5 + 2 * some(i, 23)) * (b === 3 ? 1.25 : 0.8);
      const y = 1.15 + 0.4 * (some(i, 24) - 0.5) + (0.9 + 1.8 * some(i, 25)) * life - 2.4 * life * life;
      const size = life > 0 ? (0.014 + 0.036 * some(i, 26) ** 2) * (y > 0.02 ? 1 : 1.6) : 0;
      _v.set(Math.cos(a) * v * life * 0.9, Math.max(0.015, y), Math.min(this.glass ?? 99, 0.25 + (0.3 + Math.sin(a)) * v * life * 0.7)); // (glass: how far in front of him there's a window. It stops at that)
      this.drops.setMatrixAt(i, _m.compose(_v, _q.identity(), _s.set(size, y > 0.02 ? size * (1 + 1.5 * some(i, 27)) : size * 0.2, size)));
    }
    this.drops.instanceMatrix.needsUpdate = true;
    this.wall.visible = t > 0.05 && this.glass === undefined; // (no wall behind him, then)
    this.wall.scale.setScalar(0.6 * soft((t - 0.05) / 0.08) + 0.75 * soft((t - off) / 0.08));
    if (this.seed % 2) this.wall.scale.x *= -1;
  }
}
const [_v, _w, _s, _y, _q, _m, _k] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0), V(0, 1, 0), new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Color()];
