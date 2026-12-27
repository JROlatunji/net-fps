// The garden on level 3's jumps (leaps.js, section 9). It was metal tiles painted green, with boxes for beds: it's grass, and earth, and a hedge that's got away from somebody (the Groom,
// Dec 27: nothing neat). Nothing's planted in it yet (PLANTED, below).
// Only what you see: what you stand on is the same flat floor and beds as ever, and nothing here's in your way.
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
export const inGarden = (b) => ['moss', 'bed', 'hedge'].includes(b.m) && b.y1 > -40;
const [ROW, STEP] = [0.78, 0.66]; // m between the rows, and along them
const PLANTED = false; // (the hands: he turned them down, Dec 27, and there's a new brief coming. The beds are bare till then)
const SEEN = 40; // m
const SKIN = [0.7, 0.47, 0.41];

export class Garden {
  constructor(look) {
    Object.assign(this, { look, mine: [], n: 0 });
    const B = look.J.B.filter(inGarden);
    this.beds = B.filter((b) => b.m === 'bed');
    this.P = [], (this.T = []);
    this.earth(), this.grass(B.filter((b) => b.m === 'moss'), B), this.hedge(B.filter((b) => b.m === 'hedge')), this.tools();
    const g = this.geometry(this.P, this.T);
    const m = look.add(g, (look.torn ??= look.stone({ ROUND: 1 })));
    m.frustumCulled = false;
    if (PLANTED) this.fingers();
    // (what light there is, is on them)
    for (const b of this.beds) look.lamp(V((b.x0 + b.x1) / 2, b.y1 + 3.4, (b.z0 + b.z1) / 2), 0xc4dcd8, 6.5, 1.5);
  }
  geometry(p, t) {
    const g = new THREE.BufferGeometry();
    for (const [k, v, n] of [['position', p, 3], ['tone', t, 4], ['uv', new Float32Array((p.length / 3) * 2), 2]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
    g.computeVertexNormals();
    return g;
  }
  tri(a, b, c, ta, tb = ta, tc = ta) {
    for (const v of [a, b, c]) this.P.push(v.x, v.y, v.z);
    this.T.push(...ta, ...tb, ...tc);
  }
  // how high the earth is in a bed: heaped up in rows, and run out over the grass at the edges
  high(b, x, z) {
    const out = Math.max(b.x0 - x, x - b.x1, b.z0 - z, z - b.z1); // (over 0: past the edge of it)
    const rag = 0.16 * Math.sin(x * 3.1 + z * 1.7) + 0.1 * Math.sin(z * 5.3 - x * 2.2);
    const row = 0.05 * Math.cos(((z - b.z0) / ROW) * 6.283 + Math.PI);
    return b.y1 - 0.01 + row + 0.03 * Math.sin(x * 9 + z * 4) - (b.y1 - b.y0 + 0.12) * soft((out + 0.22 + rag) / 0.55);
  }
  earth() {
    for (const [k, b] of this.beds.entries()) {
      const e = 0.6;
      const [nx, nz] = [Math.round((b.x1 - b.x0 + 2 * e) / 0.24), Math.round((b.z1 - b.z0 + 2 * e) / 0.155)];
      const at = (i, j) => { const [x, z] = [b.x0 - e + ((b.x1 - b.x0 + 2 * e) * i) / nx, b.z0 - e + ((b.z1 - b.z0 + 2 * e) * j) / nz]; return V(x, this.high(b, x, z), z); };
      const tone = (v) => { const q = Math.round(v.x * 7) * 13 + Math.round(v.z * 7) * 29 + k; const wet = 0.5 + 0.9 * some(q, 1); return [0.17 * wet, 0.085 * wet, 0.06 * wet, 6]; };
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const c = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
        if (c.every((v) => v.y < b.y0 - 0.02)) continue;
        this.tri(c[0], c[3], c[1], ...[c[0], c[3], c[1]].map(tone)), this.tri(c[1], c[3], c[2], ...[c[1], c[3], c[2]].map(tone));
      }
    }
  }
  grass(floors, all) {
    const inside = (x, z, e) => all.some((b) => b.m !== 'moss' && x > b.x0 - e && x < b.x1 + e && z > b.z0 - e && z < b.z1 + e);
    let id = 0;
    for (const b of floors) for (let n = Math.round((b.x1 - b.x0) * (b.z1 - b.z0) * 4); n > 0; n--) {
      id++;
      const [x, z] = [b.x0 + 0.1 + (b.x1 - b.x0 - 0.2) * some(id, 11), b.z0 + 0.1 + (b.z1 - b.z0 - 0.2) * some(id, 12)];
      if (inside(x, z, 0.1)) continue;
      // (long at the walls and round the beds, where nobody's been walking)
      const wild = Math.max(inside(x, z, 0.7) ? 1 : 0, clamp(1 - Math.min(x - 242, 266 - x, z + 132, -108 - z) / 1.6), some(Math.floor(x / 2.2) * 7 + Math.floor(z / 2.2) * 13, 13) > 0.72 ? 0.6 : 0);
      const blades = 4 + Math.round(3 * wild);
      for (let k = 0; k < blades; k++) {
        const q = id * 9 + k;
        const a = some(q, 14) * 6.283;
        const h = (0.12 + 0.15 * some(q, 15)) * (1 + 1.6 * wild);
        const [o, w] = [V(x + 0.16 * Math.cos(a * 3) * some(q, 16), -32, z + 0.16 * Math.sin(a * 3) * some(q, 16)), 0.028 + 0.02 * some(q, 17)];
        const side = V(Math.cos(a) * w, 0, Math.sin(a) * w);
        const tip = o.clone().add(V(-Math.sin(a) * h * 0.55, h, Math.cos(a) * h * 0.55));
        // (grey, and no healthier than it ought to be)
        const d = 0.6 + 0.7 * some(q, 18);
        this.tri(o.clone().add(side), o.clone().sub(side), tip, [0.07 * d, 0.1 * d, 0.055 * d, 6], [0.07 * d, 0.1 * d, 0.055 * d, 6], [0.33 * d, 0.42 * d, 0.3 * d, 6]);
      }
    }
  }
  // Leaves all over it, every way up
  hedge(list) {
    let id = 0;
    for (const b of list) {
      const [w, h, d] = [b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0];
      const sides = [[V(b.x0, b.y0, b.z0), V(0, 0, d), V(0, h, 0), V(-1, 0, 0)], [V(b.x1, b.y0, b.z0), V(0, 0, d), V(0, h, 0), V(1, 0, 0)], [V(b.x0, b.y0, b.z0), V(w, 0, 0), V(0, h, 0), V(0, 0, -1)], [V(b.x0, b.y0, b.z1), V(w, 0, 0), V(0, h, 0), V(0, 0, 1)], [V(b.x0, b.y1, b.z0), V(w, 0, 0), V(0, 0, d), UP]];
      for (const [o, u, v, n] of sides) for (let k = Math.round(u.length() * v.length() * 26); k > 0; k--) {
        id++;
        const p = o.clone().addScaledVector(u, some(id, 21)).addScaledVector(v, some(id, 22)).addScaledVector(n, 0.02 + 0.1 * some(id, 23));
        const a = V(some(id, 24) - 0.5, some(id, 25) - 0.5, some(id, 26) - 0.5).normalize().multiplyScalar(0.1 + 0.12 * some(id, 27));
        const c = n.clone().multiplyScalar(0.5).add(V(some(id, 28) - 0.5, some(id, 29) - 0.3, some(id, 30) - 0.5)).cross(a).normalize().multiplyScalar(0.06 + 0.06 * some(id, 31));
        const t = 0.35 + 1.1 * some(id, 32) ** 1.6;
        this.tri(p.clone().sub(a), p.clone().add(c), p.clone().add(a), [0.09 * t, 0.17 * t, 0.075 * t, 6], [0.13 * t, 0.24 * t, 0.11 * t, 6]);
      }
    }
  }
  // What somebody's left out: a can, with the last of what they've been watering them with; and a marker at the end of each row
  tools() {
    const solid = (g, t) => { const q = g.index ? g.toNonIndexed() : g; const a = q.attributes.position; for (let i = 0; i < a.count; i += 3) this.tri(...[0, 1, 2].map((k) => V(a.getX(i + k), a.getY(i + k), a.getZ(i + k))), typeof t === 'function' ? t(a.getY(i)) : t); };
    const [zinc, red] = [[0.4, 0.44, 0.47, 5], [0.22, 0.008, 0.01, 5]];
    if (!PLANTED) return;
    const turn = new THREE.Matrix4().makeRotationY(0.7).setPosition(253, -32, -124.2);
    const add = (g, t) => solid(g.applyMatrix4(turn), t);
    add(new THREE.CylinderGeometry(0.17, 0.2, 0.36, 9, 1, true).translate(0, 0.18, 0), zinc), add(new THREE.CircleGeometry(0.17, 9).rotateX(-1.571).translate(0, 0.31, 0), red);
    add(new THREE.TorusGeometry(0.17, 0.02, 4, 9, 3.14).translate(0, 0.36, 0), zinc);
    add(new THREE.CylinderGeometry(0.025, 0.04, 0.5, 5).rotateZ(-0.95).translate(0.36, 0.28, 0), zinc), add(new THREE.CylinderGeometry(0.09, 0.03, 0.07, 7).rotateZ(-0.95).translate(0.58, 0.44, 0), zinc);
    add(new THREE.CylinderGeometry(0.012, 0.008, 0.36, 4).translate(0.62, 0.22, 0), red), add(new THREE.CircleGeometry(0.17, 8).rotateX(-1.571).scale(1.3, 1, 0.8).translate(0.66, 0.015, 0), red);
    if (PLANTED) for (const [k, b] of this.beds.entries()) for (let z = b.z0 + ROW * 0.5, r = 0; z < b.z1; z += ROW, r++) {
      const q = k * 40 + r;
      const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.25 * (some(q, 41) - 0.5), 1.57 + 0.6 * (some(q, 42) - 0.5), 0.3 * (some(q, 43) - 0.5))).setPosition(b.x0 + 0.16, b.y1 - 0.05, z);
      // (cut out of a suit: white, a bit of the orange, and it's been in the wet)
      solid(new THREE.BoxGeometry(0.025, 0.3, 0.02).translate(0, 0.15, 0).applyMatrix4(m), [0.2, 0.15, 0.1, 5]);
      solid(new THREE.BoxGeometry(0.17, 0.11, 0.012).translate(0, 0.31, 0).applyMatrix4(m), some(q, 44) > 0.6 ? [0.55, 0.24, 0.08, 5] : [0.62, 0.62, 0.6, 5]);
    }
  }

  // --- What's coming up ---
  fingers() {
    const { look } = this;
    this.all = [], (this.hands = []);
    this.beds.forEach((b, k) => {
      let r = 0;
      for (let z = b.z0 + ROW * 0.5; z < b.z1 - 0.1; z += ROW, r++) for (let x = b.x0 + 0.5, i = 0; x < b.x1 - 0.25; x += STEP, i++) {
        const id = k * 900 + r * 40 + i;
        if (some(id, 51) > 0.93) continue; // (one that didn't take)
        const [px, pz] = [x + 0.09 * (some(id, 52) - 0.5), z + 0.07 * (some(id, 53) - 0.5)];
        // (some of them well up, and some only just showing: a finger or two)
        const grown = 0.45 + 0.55 * some(id, 54) ** 0.6;
        const size = 1.25 + 0.4 * some(id, 55);
        const hand = { x: px, z: pz, yaw: some(id, 57) * 6.283, id: some(id, 58), wave: x * 0.8 + z * 0.5, side: some(id, 59) > 0.5 ? 1 : -1, near: undefined };
        this.hands.push(hand);
        // four of them side by side, and a thumb
        for (let f = 0; f < 5; f++) {
          if (grown < 0.62 && (f === 0 || f === 4 || some(id + f, 60) > 0.7)) continue;
          const thumb = f === 4;
          this.all.push({
            hand, f, thumb, x: (thumb ? 0.068 : (f - 1.5) * 0.034) * size * hand.side, down: (thumb ? 0.035 : [0.02, 0, 0.004, 0.024][f]) * size,
            long: (thumb ? 0.15 : [0.17, 0.205, 0.195, 0.155][f]) * size * (0.55 + 0.45 * grown), fat: (thumb ? 0.0185 : 0.0155) * size, splay: (thumb ? 0.75 : (f - 1.5) * 0.1) * hand.side, ph: some(id * 5 + f, 61), p: V(0, 0, 0),
          });
        }
      }
    });
    // one joint: fat at the knuckle. And the last one, with the nail
    const make = (last) => {
      const [p, t] = [[], []];
      const rings = last ? [[-0.05, 1.12], [0.2, 0.92], [0.65, 0.86], [0.9, 0.62], [1.02, 0.1]] : [[-0.06, 1.1], [0.06, 1.22], [0.3, 0.9], [0.75, 0.86], [1, 1.14]];
      const N = 7;
      const at = (l, i) => { const a = (i / N) * 6.283; return V(Math.sin(a) * rings[l][1], rings[l][0], Math.cos(a) * rings[l][1] * (last ? 0.86 : 1)); };
      // (red in the creases, and at the end)
      const col = (l) => { const k = last ? [0.8, 1, 1, 1.05, 1.05][l] : [0.62, 0.78, 1, 1, 0.8][l]; const red = last && l > 2 ? 0.8 : l === 0 ? 0.75 : 1; return [SKIN[0] * k, SKIN[1] * k * red, SKIN[2] * k * red, 5]; };
      for (let l = 0; l < rings.length - 1; l++) for (let i = 0; i < N; i++) { const [a, b, c, d] = [at(l, i), at(l, i + 1), at(l + 1, i), at(l + 1, i + 1)]; for (const v of [a, b, c, b, d, c]) p.push(v.x, v.y, v.z); t.push(...col(l), ...col(l), ...col(l + 1), ...col(l), ...col(l + 1), ...col(l + 1)); }
      if (last) for (const [v, c] of [[[[-0.52, 0.42, -0.83], [0.52, 0.42, -0.83], [-0.5, 0.98, -0.74]], [0.82, 0.74, 0.6, 5]], [[[0.52, 0.42, -0.83], [0.5, 0.98, -0.74], [-0.5, 0.98, -0.74]], [0.72, 0.62, 0.48, 5]], [[[-0.5, 0.98, -0.74], [0.5, 0.98, -0.74], [0, 1.2, -0.62]], [0.2, 0.09, 0.05, 5]]]) for (const q of v) p.push(...q), t.push(...c);
      const o = new THREE.InstancedMesh(this.geometry(p, t), look.torn, this.all.length * (last ? 1 : 2));
      (o.frustumCulled = false), o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      look.root.add(o), this.mine.push(o);
      return o;
    };
    this.parts = [make(false), make(true)];
  }

  ground(x, z) {
    const b = this.beds.find((q) => x > q.x0 && x < q.x1 && z > q.z0 && z < q.z1);
    return this.high(b, x, z);
  }
  // All of them, very slowly, as if there were a wind; till you come near. Then they stop, and turn round, and lean, and one or two of them beckon
  update(time, dt) {
    if (!this.parts) return;
    const eye = this.look.game.camera.position;
    const on = Math.abs(eye.y + 30) < 14 && Math.hypot(eye.x - 254, eye.z + 120) < SEEN;
    for (const o of this.parts) o.visible = on;
    // (every other frame's plenty)
    if (!on || (this.n++ % 2 && dt)) return;
    for (const h of this.hands) {
      const [x, z] = [eye.x - h.x, eye.z - h.z];
      const want = soft((6.5 - Math.hypot(x, z)) / 3);
      h.near = h.near === undefined || !dt ? want : h.near + (want - h.near) * Math.min(1, dt * (1.2 + 2.5 * h.id) * 2);
      const to = Math.atan2(x, z) + Math.PI + 0.5 * (h.id - 0.5); // (the backs of them to you, and the nails: they're calling you over)
      h.turn = h.yaw + Math.atan2(Math.sin(to - h.yaw), Math.cos(to - h.yaw)) * h.near;
      h.calls = h.id > 0.62 ? h.near : 0;
    }
    this.all.forEach((o, i) => {
      const { hand: h } = o;
      const k = h.near;
      // (each a bit behind the one next to it. Close to, they go stiff, and tremble; and some of them say come here)
      const s = 0.5 + 0.5 * Math.sin(time * 0.9 + h.wave - o.f * 0.55 + h.id * 3);
      const come = h.calls * (0.5 + 0.5 * Math.sin(time * 3.2 - o.f * 0.45 + h.id * 9));
      const curl = 0.16 + (0.18 + 0.5 * s) * (1 - k) + k * (0.1 + 0.16 * o.ph + 0.025 * Math.sin(time * 23 + i)) + come * 0.75;
      _t.setFromAxisAngle(UP, h.turn);
      _p.set(o.x, 0, 0).applyQuaternion(_t), (_p.x += h.x), (_p.z += h.z);
      (o.ground ??= this.ground(h.x, h.z)), (_p.y = o.ground - 0.02 - o.down);
      let a = -0.12 + 0.2 * o.ph + 0.1 * Math.sin(time * 0.7 + h.wave * 1.3) * (1 - k);
      for (let j = 0; j < 3; j++) {
        const l = o.long * [0.44, 0.31, 0.25][j];
        const r = o.fat * [1.1, 1, 0.88][j];
        _q.setFromAxisAngle(_x, a).premultiply(_r.setFromAxisAngle(_z, -o.splay)).premultiply(_t);
        (j < 2 ? this.parts[0] : this.parts[1]).setMatrixAt(j < 2 ? i * 2 + j : i, _m.compose(_p, _q, _s.set(r, l, r)));
        _p.add(_d.set(0, l, 0).applyQuaternion(_q));
        a += curl * (j ? 0.9 : 1.1);
      }
    });
    for (const o of this.parts) o.instanceMatrix.needsUpdate = true;
  }
  dispose() {
    for (const o of this.mine) o.dispose();
  }
}
const _x = V(1, 0, 0);
const _z = V(0, 0, 1);
const _r = new THREE.Quaternion();
const [_p, _s, _d] = [V(0, 0, 0), V(1, 1, 1), V(0, 0, 0)];
const [_q, _t, _m] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Matrix4()];
