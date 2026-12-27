// The ways in and out of the station on level 3's jumps, torn (the Groom, Dec 26: what's solid can be square; what you see has to be a rend). Each one's a ragged gash cut out of the wall itself,
// wider than the way through, that runs off into cracks; and down inside it, layer after layer of bent hull, as far as the way through. leapslook.js cuts the wall by the same numbers.
import * as THREE from 'three';

export const AROUND = 56; // corners to each of them
export const DEEP = 1.06; // m into the wall
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;

// [middle of the bottom of it, how wide, how high, which way it was blown out (level)]: the ones leaps.js puts a light round, and the ones it doesn't
export function ways(J) {
  const list = J.FRAME.map(([[x, y, z], w, h, way], i) => {
    const s = [0, 5, 6].includes(i) ? 1 : -1; // (the ones you come out of, and the ones you go in at)
    const [f] = J.WAY[way];
    const n = [f[0] * s, f[1] * s];
    return { at: [x - n[0] * 0.05, y, z - n[1] * 0.05], w, h, n, first: i === 0 };
  });
  const D = J.DOOR;
  const M = J.MACH;
  list.push(
    { at: [-7.8, -9, -60], w: 1, h: 2.1, n: [0, -1] }, // out of the corridor in 2
    { at: [M.at[0], -34.4, M.at[2] + 10], w: 1, h: 2.1, n: [0, 1] }, // into the machine
    { at: [242, -32, -120], w: 2.4, h: 2.8, n: [1, 0] }, // into the garden
    { at: [343, -88, -98.2], w: 1.8, h: 2.6, n: [-1, 0] }, // the bottom of the leap of faith
    { at: [D.x0 - 0.1, D.y0, (D.z0 + D.z1) / 2], w: D.z1 - D.z0, h: D.y1 - D.y0, n: [-1, 0], last: true }, // and the last one, that isn't there till it goes
  );
  return list;
}

const WALL = new Set(['hull', 'inside', 'blocks', 'wall', 'pale', 'green', 'rock']);
export class Rends {
  constructor(look, J) {
    this.list = ways(J);
    const near = (o) => J.B.filter((b) => WALL.has(b.m) && b.x0 < o.at[0] + 6 && b.x1 > o.at[0] - 6 && b.z0 < o.at[2] + 6 && b.z1 > o.at[2] - 6 && b.y0 < o.at[1] + 8 && b.y1 > o.at[1] - 3);
    const data = new Float32Array(AROUND * this.list.length * 4);
    this.list.forEach((o, k) => {
      const walls = near(o);
      const mid = V(o.at[0], o.at[1] + o.h * 0.5, o.at[2]);
      const n = V(o.n[0], 0, o.n[1]);
      const x = V(o.n[1], 0, -o.n[0]); // (to the right, as you look at it)
      Object.assign(o, { mid, dir: n, x, R: [] });
      const solid = (p) => walls.some((b) => p.x > b.x0 && p.x < b.x1 && p.y > b.y0 && p.y < b.y1 && p.z > b.z0 && p.z < b.z1);
      const lean = (some(k, 1) - 0.5) * 1.6; // (it's gone further one way than the other)
      for (let i = 0; i < AROUND; i++) {
        const a = (i / AROUND) * 6.28319;
        const [c, s] = [Math.cos(a), Math.sin(a)];
        const edge = Math.min(o.w / 2 / Math.max(1e-6, Math.abs(c)), o.h / 2 / Math.max(1e-6, Math.abs(s)));
        const id = k * 97 + i;
        // (wide in the middle and drawn out at the ends of it, with cracks running off)
        const crack = some(id, 2) > 0.8 ? 0.7 + 1.5 * some(id, 3) : 0;
        const want = edge + 0.12 + 0.42 * some(id, 4) + 0.35 * some(Math.floor(i / 5) + k * 31, 5) + crack + 0.55 * Math.abs(Math.cos(a - 0.9 - lean)) ** 6;
        // as far as there's any wall to tear, and not under your feet
        let r = edge;
        const p = V(0, 0, 0);
        while (r < want) {
          p.copy(mid).addScaledVector(x, c * (r + 0.1)).addScaledVector(n, -0.12);
          p.y += s * (r + 0.1);
          if (p.y < o.at[1] - 0.02 || !solid(p)) break;
          r += 0.05;
        }
        o.R.push([r, edge]);
        data[(k * AROUND + i) * 4] = Math.max(edge - 0.02, r - 0.03);
      }
    });
    const map = (this.map = new THREE.DataTexture(data, AROUND, this.list.length, THREE.RGBAFormat, THREE.FloatType));
    (map.minFilter = map.magFilter = THREE.NearestFilter), (map.needsUpdate = true);
    this.uniforms = {
      rendR: { value: map },
      rendP: { value: this.list.map((o) => new THREE.Vector4(o.mid.x, o.mid.y, o.mid.z, o.last || o.first ? 0 : 1)) }, // (w: whether it's there)
      rendN: { value: this.list.map((o) => o.dir.clone()) },
    };
    // (in the wall's own shader. Gives back how far it is from the edge of the nearest one: under 0, and there's no wall there)
    this.glsl = `
      uniform sampler2D rendR; uniform vec4 rendP[${this.list.length}]; uniform vec3 rendN[${this.list.length}];
      float rend(vec3 w, out float glowing) {
        float best = 9.; glowing = 0.;
        for (int i = 0; i < ${this.list.length}; i++) {
          if (rendP[i].w < .5) continue;
          vec3 d = w - rendP[i].xyz; float deep = -dot(d, rendN[i]);
          if (deep < -.12 || deep > ${DEEP.toFixed(2)} || dot(d, d) > 30.) continue;
          vec2 p = vec2(dot(d, vec3(rendN[i].z, 0., -rendN[i].x)), d.y);
          float a = fract(atan(p.y, p.x) / 6.28319 + 1.) * ${AROUND}.; int k = int(a);
          float r = mix(texelFetch(rendR, ivec2(k % ${AROUND}, i), 0).r, texelFetch(rendR, ivec2((k + 1) % ${AROUND}, i), 0).r, fract(a));
          best = min(best, length(p) - r);
        }
        return best;
      }`;
  }

  // What there is in the wall where it's gone. put(geometry, tones): leapslook.js round
  build(o, k, put, hull) {
    const { mid, dir: n, x, R } = o;
    const [p, t] = [[], []];
    const at = (i, r, deep) => { const a = (i / AROUND) * 6.28319; const v = mid.clone().addScaledVector(x, Math.cos(a) * r).addScaledVector(n, -deep); v.y = Math.max(o.at[1] - 0.03, v.y + Math.sin(a) * r); return v; };
    const tri = (vs, cols) => vs.forEach((v, i) => (p.push(v.x, v.y, v.z), t.push(...cols[i])));
    // hot here and there, and not all the way round; and burnt black further in
    const col = (i, layer, edge) => {
      const patch = some(Math.floor(i / 3) + k * 13, 21) > 0.72 ? 0.45 + 0.55 * some(i + k * 7, 22) : 0;
      const dark = [0.95, 0.5, 0.8, 0.34, 0.55, 0.2][layer] * (0.55 + 0.75 * some(i * 3 + layer + k * 50, 23));
      return [hull.r * dark, hull.g * dark, hull.b * dark, -(edge ? 0.72 * patch * (some(i + layer * 9 + k * 5, 24) > 0.4 ? 1 : 0.3) : 0) - 0.001];
    };
    // five layers of it, each one torn differently; the last's the way through, with its corners gone and bits of it hanging in
    const rings = [0, 1, 2, 3, 4, 5].map((l) => R.map(([r, edge], i) => {
      const id = k * 211 + i + l * 71;
      const a = (i / AROUND) * 6.28319;
      const round = 1 / (Math.abs(Math.cos(a) / (o.w / 2)) ** 3.2 + Math.abs(Math.sin(a) / (o.h / 2)) ** 3.2) ** (1 / 3.2); // (the way through, without its corners)
      const through = Math.min(edge + 0.02, round * 1.03) - 0.1 * some(id, 31) * (Math.sin(a) > -0.75 ? 1 : 0);
      const f = [0, 0.16, 0.2, 0.55, 0.6, 1][l];
      const rag = l === 0 || l === 5 ? 0 : (some(id, 32) - 0.45) * 0.34 * Math.min(1, r - edge + 0.12);
      return at(i, l === 0 ? r + 0.05 : Math.max(through, r + (through - r) * f + rag), [-0.02, 0.05, 0.32, 0.38, 0.74, 1.06][l] + (l && l < 5 ? 0.12 * (some(id, 33) - 0.5) : 0));
    }));
    for (let l = 0; l < 5; l++) for (let i = 0; i < AROUND; i++) {
      const j = (i + 1) % AROUND;
      const [a, b, c, d] = [rings[l][i], rings[l][j], rings[l + 1][i], rings[l + 1][j]];
      const [q, s] = [l % 2 === 0, l % 2 === 1];
      tri([a, b, c], [col(i, l, s), col(j, l, s), col(i, l + 1, q)]), tri([b, d, c], [col(j, l, s), col(j, l + 1, q), col(i, l + 1, q)]);
    }
    // and what's been peeled back off the edge of it: a few great pieces, each its own way
    const many = 9 + Math.floor(5 * some(k, 41));
    for (let m = 0; m < many; m++) {
      const id = k * 61 + m;
      const i = Math.floor(((m + 0.8 * some(id, 42)) / many) * AROUND) % AROUND;
      const wide = 1 + Math.floor(3 * some(id, 43));
      const [r0] = R[i];
      const j = (i + wide) % AROUND;
      const [u, v] = [at(i, r0 + 0.04, 0), at(j, R[j][0] + 0.04, 0)];
      if (u.y < o.at[1] + 0.1 && v.y < o.at[1] + 0.1) continue;
      const a = ((i + wide / 2) / AROUND) * 6.28319;
      const out = x.clone().multiplyScalar(Math.cos(a)).add(V(0, Math.sin(a), 0));
      const long = (0.3 + 0.85 * some(id, 44) ** 1.6) * (o.w > 2 ? 1.3 : 1);
      const curl = 0.35 + 0.75 * some(id, 45);
      const twist = 0.35 * (some(id, 46) - 0.5);
      const along = v.clone().sub(u);
      const step = (q, h, f, w) => q.clone().addScaledVector(out, long * h).addScaledVector(n, long * curl * f).addScaledVector(along, w);
      const [u1, v1] = [step(u, 0.35, 0.55, 0.05 + twist), step(v, 0.25, 0.65, -0.12 + twist)];
      const [u2, v2] = [step(u, 0.85, 0.75, 0.2 + twist * 2), step(v, 0.6, 1, -0.4 + twist * 2)];
      const tip = step(u, 1.15, 0.7 + 0.5 * some(id, 47), 0.5 + twist * 3);
      const c = (d, h) => [hull.r * d, hull.g * d, hull.b * d, -h - 0.001];
      const hot = some(id, 48) > 0.7 ? 0.6 : 0;
      const [b0, b1, b2, b3] = [c(0.6, 0), c(1.25, 0), c(0.9, 0), c(0.7, hot)];
      tri([u, v, v1], [b0, b0, b1]), tri([u, v1, u1], [b0, b1, b1]), tri([u1, v1, v2], [b1, b1, b2]), tri([u1, v2, u2], [b1, b2, b2]), tri([u2, v2, tip], [b2, b2, b3]);
    }
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    // (the flat grey bit of the hull's own picture: none of it's plates any more)
    g.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from({ length: p.length / 3 }, () => [0.75, 0.75]).flat(), 2));
    put(g, (i) => t.slice(i * 4, i * 4 + 4));
  }
  dispose() {
    this.map.dispose();
  }
}
