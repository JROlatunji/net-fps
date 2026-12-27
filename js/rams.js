// What shoves you off the ledges on level 3's jumps (leaps.js PUSH): it was a tidy block with a border. It's a lump of the station's own insides, jammed in a hole that's been torn round
// it, and what's behind it is what the cult's full of (the Groom, Dec 27: jagged, and part of the ship; no white blocks; and what blows out is the same ethereal blue as the rest). A second
// before it goes, that starts to leak out all round it. What's solid is still leaps.js's, and what you see is never further out than that, but for a hand's width.
import * as THREE from 'three';
import { NOISE, SNAP } from './devoted.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const clamp = (v) => Math.max(0, Math.min(1, v));
const SEEN = 130; // m
const PROUD = 0.27; // m it sticks out of the wall while it's waiting

export class Rams {
  // pushers: leapsview.js moving: [{ o, k: the plain block, soon: the white one }]
  constructor(look, pushers) {
    this.look = look;
    const hull = new THREE.Color(look.look.hull);
    const uni = { res: look.uni.res, time: look.uni.time, neon: look.uni.neon };
    const vert = (more, by) => `uniform vec2 res; uniform float time; uniform float e; ${more} varying vec3 vL; void main() { vec3 p = position; vL = p; ${by} gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); ${SNAP} }`;
    this.list = pushers.map(({ o, k, soon }, i) => {
      const g = k.parent;
      k.removeFromParent(), soon.removeFromParent();
      const e = { value: 0 };
      const own = (m) => (look.mats.set(m.uuid, m), m);
      const rim = this.rim(o, i);
      const ram = look.add(this.lump(o, i, rim, hull), (look.torn ??= look.stone({ ROUND: 1 })), 0, 0, 0, g);
      ram.userData.moves = true;
      look.add(this.torn(o, i, rim, hull), look.torn, 0, 0, 0, g);
      // the hole round it: black, with that in the back of it
      look.add(this.hole(rim), own(new THREE.ShaderMaterial({ uniforms: { ...uni, e }, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexShader: vert('', ''), fragmentShader: `uniform float time; uniform float e; uniform vec3 neon; varying vec3 vL; ${NOISE}
        void main() { float q = n3(vec3(vL.xy * 2.6, time * (.5 + e * 3.))) * .6 + n3(vec3(vL.xy * 7., time * (1. + e * 6.))) * .4; float a = smoothstep(.62 - .42 * e, .8 - .3 * e, q); a = floor(a * 5. + .5) / 5.; gl_FragColor = vec4(vec3(.006, .01, .018) + neon * a * (.35 + 1.1 * e) + vec3(.35, .5, .5) * step(.95, a) * e, 1.); }` })), 0, 0, 0.012, g);
      // and what leaks out of it: tongues, all round, further and further
      const licks = look.add(this.licks(rim, i), own(new THREE.ShaderMaterial({ uniforms: { ...uni, e }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        vertexShader: vert('attribute vec4 way; varying float vA;', 'float f = .55 + .45 * sin(time * (17. + way.w * 13.) + way.w * 40.); vA = uv.y; p += way.xyz * uv.y * e * e * f + vec3(sin(time * 21. + way.w * 30. + uv.y * 4.), cos(time * 18. + way.w * 50.), 0.) * .1 * uv.y * e; vL = p;'),
        fragmentShader: `uniform float time; uniform float e; uniform vec3 neon; varying vec3 vL; varying float vA; ${NOISE} void main() { float q = n3(vec3(vL.xy * 5., vL.z * 3. - time * 11.)); float a = (1. - vA) * 1.35 - q * .8; if (a < .1 || e < .02) discard; a = floor(a * 5.) / 5.; gl_FragColor = vec4((neon * (.45 + .75 * a) + vec3(.55, .75, .7) * step(.75, a)) * e, 1.); }` })), 0, 0, 0, g);
      licks.frustumCulled = false;
      const lamp = look.lamp(V(...o.c).add(V(o.n[0] * 1.2, o.h * 0.6, o.n[1] * 1.2)), look.look.neon, 5 + o.w * 0.35, 1.7);
      lamp.k = 0;
      return { o, g, ram, licks, e, lamp };
    });
  }

  // The edge of the lump, going round: nowhere near straight, and never more than what's solid
  rim(o, id) {
    const n = Math.round((o.w + o.h) * 2 / 0.3);
    const [w, h] = [o.w / 2, o.h];
    return Array.from({ length: n }, (_, i) => {
      let s = (i / n) * 2 * (o.w + h);
      const [x, y, a, b] = s < o.w ? [-w + s, 0, 0, 1] : (s -= o.w) < h ? [w, s, -1, 0] : (s -= h) < o.w ? [w - s, h, 0, -1] : [-w, h - (s - o.w), 1, 0];
      const q = id * 61 + i;
      // (big bites and little ones; and hardly any off the bottom, that's down by your feet)
      const bite = (0.04 + 0.16 * some(q, 1) + 0.24 * some(Math.floor(i / 3) + id * 17, 2) ** 2) * (b === 1 ? 0.3 : 1);
      return { x: Math.max(-w + 0.02, Math.min(w - 0.02, x + a * bite)), y: Math.max(0.02, Math.min(h - 0.02, y + b * bite)), a, b, q };
    });
  }

  make(tris) {
    const [p, u, t] = [[], [], []];
    for (const [vs, tone] of tris) for (const v of vs) p.push(v.x, v.y, v.z), u.push(v.x + v.z * 0.7, v.y), t.push(...tone);
    const g = new THREE.BufferGeometry();
    for (const [k, v, n] of [['position', p, 3], ['uv', u, 2], ['tone', t, 4]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
    g.computeVertexNormals();
    return g;
  }

  // The lump itself: plates, broken off at all sorts of angles, ribs and pipes, and its sides, as far back as it comes out
  lump(o, id, rim, hull) {
    const out = [];
    const tone = (d, bare) => [hull.r * d, hull.g * d, hull.b * d, bare ? -0.04 : 0];
    const tri = (a, b, c, t) => out.push([[a, b, c], t]);
    const [w, h] = [o.w / 2, o.h];
    const back = -o.far - 0.3;
    // the front: what's between the corners of a crooked grid, each piece at its own depth
    const [nx, ny] = [Math.max(4, Math.round(o.w / 0.55)), Math.max(4, Math.round(h / 0.5))];
    const at = (i, j) => { const q = id * 97 + i * 13 + j * 7; const inn = i > 0 && i < nx && j > 0 && j < ny; return V(-w + 0.16 + ((o.w - 0.32) * (i + (inn ? 0.75 * (some(q, 11) - 0.5) : 0.5 * (some(q, 13) - 0.5) * (j % ny ? 0 : 1)))) / nx, 0.07 + ((h - 0.16) * (j + (inn ? 0.75 * (some(q, 12) - 0.5) : 0))) / ny, 0); };
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const q = id * 211 + i * 31 + j * 17;
      const deep = 0.03 + 0.2 * some(q, 14);
      const c = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)].map((v, k) => v.setZ(Math.min(PROUD, deep + 0.13 * (some(q + k, 15) - 0.4))));
      const t = some(q, 16) > 0.82 ? tone(0.2) : tone(0.55 + 0.6 * some(q, 17), some(q, 18) > 0.6);
      if (some(q, 19) > 0.5) tri(c[0], c[1], c[2], t), tri(c[0], c[2], c[3], tone(0.4 + 0.6 * some(q, 20), some(q, 21) > 0.5));
      else tri(c[0], c[1], c[3], t), tri(c[1], c[2], c[3], tone(0.4 + 0.6 * some(q, 20), some(q, 21) > 0.5));
      // (and the broken edges of each, back into the dark)
      for (let k = 0; k < 4; k++) { const [a, b] = [c[k], c[(k + 1) % 4]]; const [d, f] = [a.clone().setZ(-0.1), b.clone().setZ(-0.1)]; tri(a, d, b, tone(0.5, true)), tri(b, d, f, tone(0.12)); }
    }
    // the sides of it: crumpled
    const L = [0.1, -0.16 * o.far, -0.34 * o.far, -0.55 * o.far, -0.78 * o.far, back];
    const side = rim.map((r, i) => L.map((z, l) => { const k = (l ? (l % 2 ? 0.04 : 0.2) + 0.16 * some(r.q + l * 41, 22) : 0.05 * some(r.q, 22)) * (o.h > 2.5 ? 1.3 : 1); return V(r.x + r.a * k, Math.max(0.015, r.y + r.b * k), z + (l === 0 ? 0.12 * (some(r.q, 23) - 0.4) : 0)); }));
    const n = rim.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      for (let l = 0; l < 5; l++) { const t = tone(0.25 + 0.8 * some(i * 5 + l * 7 + id * 9, 24), some(i + l * 3, 25) > 0.45); tri(side[i][l], side[i][l + 1], side[j][l], t), tri(side[j][l], side[i][l + 1], side[j][l + 1], t); }
      // (from the edge in to the plates)
      const m = V(0, h / 2, 0.02);
      tri(side[i][0], side[j][0], side[i][0].clone().lerp(m, Math.min(0.3, 0.4 / o.w * 2)).setZ(0), tone(0.3)), tri(side[j][0], side[j][0].clone().lerp(m, Math.min(0.3, 0.4 / o.w * 2)).setZ(0), side[i][0].clone().lerp(m, Math.min(0.3, 0.4 / o.w * 2)).setZ(0), tone(0.24));
    }
    // ribs, snapped off, and pipes
    const bar = (a, b, r, t) => { const d = b.clone().sub(a).normalize(); const x = V(0, 0, 1).cross(d).normalize().multiplyScalar(r); const z = V(0, 0, r); const c = [a, b].map((p) => [p.clone().add(x), p.clone().add(z), p.clone().sub(x), p.clone().sub(z)]); for (let k = 0; k < 4; k++) { const m = (k + 1) % 4; tri(c[0][k], c[1][k], c[0][m], t), tri(c[0][m], c[1][k], c[1][m], t); } tri(c[1][0], c[1][1], c[1][2], tone(0.2)), tri(c[0][0], c[0][1], c[0][2], tone(0.2)); };
    for (let i = 0; i < Math.round(2 + o.w * 1.1); i++) {
      const q = id * 37 + i;
      const [x, y] = [(some(q, 31) - 0.5) * (o.w - 0.9), 0.35 + (h - 0.7) * some(q, 32)];
      const a = some(q, 33) > 0.5 ? 1.57 + 0.7 * (some(q, 34) - 0.5) : 0.8 * (some(q, 34) - 0.5);
      const l = 0.3 + 0.45 * some(q, 35);
      const end = (s) => V(Math.max(-w + 0.08, Math.min(w - 0.08, x + Math.cos(a) * l * s)), Math.max(0.1, Math.min(h - 0.08, y + Math.sin(a) * l * s)), PROUD - 0.09 + 0.05 * s * (some(q, 36) - 0.5));
      bar(end(-1), end(1), 0.035 + 0.04 * some(q, 37), tone(0.8 + 0.5 * some(q, 38), some(q, 39) > 0.4));
    }
    return this.make(out);
  }

  // how far the hole goes, past the lump, at each corner of it
  gap(r) {
    return 0.1 + 0.2 * some(r.q, 41) + (some(r.q, 42) > 0.8 ? 0.5 * some(r.q, 43) : 0);
  }
  hole(rim) {
    const p = [];
    const n = rim.length;
    const o = rim.map((r) => V(r.x - r.a * this.gap(r), Math.max(0.01, r.y - r.b * this.gap(r)), 0));
    const m = rim.map((r) => V(r.x + r.a * 0.3, Math.max(0.01, r.y + r.b * 0.3), 0));
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; for (const v of [o[i], o[j], m[i], o[j], m[j], m[i]]) p.push(v.x, v.y, v.z); }
    return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  }
  // The wall round the hole, bent out of the way: by the last time it went, and the time before
  torn(o, id, rim, hull) {
    const out = [];
    rim.forEach((r, i) => {
      if (r.b === 1 || some(r.q, 51) < 0.45) return; // (none of it on the floor)
      const s = rim[(i + 1 + Math.floor(2 * some(r.q, 52))) % rim.length];
      if (s.b === 1) return;
      const far = (q, by) => V(q.x - q.a * (this.gap(q) + by), q.y - q.b * (this.gap(q) + by), 0.015);
      const [a, b] = [far(r, 0), far(s, 0)];
      const long = 0.14 + 0.38 * some(r.q, 53);
      const lift = 0.05 + 0.17 * some(r.q, 54);
      const c = far(r, long * 0.6).setZ(lift), d = far(s, long * 0.5).setZ(lift * 0.9);
      const tip = c.clone().lerp(d, some(r.q, 55)).add(V(-r.a, -r.b, 0).multiplyScalar(long * 0.6)).setZ(lift * 0.4 + 0.02);
      const t = (k, bare) => [hull.r * k, hull.g * k, hull.b * k, bare ? -0.04 : 0];
      out.push([[a, b, c], t(0.3, true)], [[b, d, c], t(0.55, true)], [[c, d, tip], t(0.95, true)]);
    });
    return this.make(out);
  }
  licks(rim, id) {
    const [p, u, way] = [[], [], []];
    rim.forEach((r, i) => {
      if (some(r.q, 61) < 0.3) return;
      const at = V(r.x - r.a * 0.07, r.y - r.b * 0.07, 0.03);
      const long = 0.5 + 1.1 * some(r.q, 62);
      const to = V(-r.a * (0.15 + 0.5 * some(r.q, 63)), -r.b * 0.4 + 0.15, 1).normalize().multiplyScalar(long);
      const w = 0.07 + 0.09 * some(r.q, 64);
      // (two blades, crossed, so there's something of it from wherever you are)
      for (const [x, y] of [[r.b || 0.2, r.a || 0.2], [r.a * 0.7 + 0.2, r.b * 0.7 + 0.5]]) for (const [s, t] of [[-1, 0], [1, 0], [0, 1]]) p.push(at.x + x * w * s, at.y + y * w * s, at.z), u.push(s, t), way.push(to.x, to.y, to.z, some(r.q, 65));
    });
    const g = new THREE.BufferGeometry();
    for (const [k, v, n] of [['position', p, 3], ['uv', u, 2], ['way', way, 4]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
    return g;
  }

  // T: the clock everything moves by
  update(T) {
    const eye = this.look.game.camera.position;
    for (const [i, { o, g, ram, licks, e, lamp }] of this.list.entries()) {
      // (from the other end of the station there's nothing of it to see, and a phone's got enough to draw)
      if (!(g.visible = Math.hypot(o.c[0] - eye.x, o.c[1] - eye.y, o.c[2] - eye.z) < SEEN)) { lamp.k = 0; continue; }
      const { frost, out } = this.look.J.push(i, T);
      const p = (((T - o.late) % o.every) + o.every) % o.every;
      const go = o.every - o.hold - 0.6;
      const soon = frost ? clamp(p - (go - 1)) : 0;
      e.value = Math.max(0.12 + 0.05 * Math.sin(T * 2 + i), soon, out > 0 ? 0.5 + 0.5 * out : 0);
      // (it strains at it, before it goes)
      ram.position.z = o.far * out + soon * soon * 0.05 * (0.5 + 0.5 * Math.sin(T * 70 + i));
      licks.visible = soon > 0.02 || out > 0.02;
      lamp.k = Math.max(soon * soon * (0.75 + 0.25 * Math.sin(T * 45)), out);
    }
  }
}

// And the machine's slabs and jaws (his, Dec 27: jagged too): the same sort of thing, torn on every side of it, with teeth along the edge that comes at you. w, h, d: how big what's solid
// is, and it's never outside that; lead: which way it bites, [x, y]; tooth: m long, at most. In the middle of itself
export function bite(look, w, h, d, id, lead, tooth = 0.7) {
  const hull = new THREE.Color(look.look.hull);
  const tone = (k, kind = 3) => [hull.r * k, hull.g * k, hull.b * k, kind];
  const [p, u, t] = [[], [], []];
  const tri = (a, b, c, q) => { for (const v of [a, b, c]) p.push(v.x, v.y, v.z), u.push(v.x + v.z, v.y), t.push(...q); };
  const [nx, ny] = [Math.max(4, Math.round(w / 1.05)), Math.max(4, Math.round(h / 1.05))];
  // where each corner of the plates is: the same from both sides at the edges of it, so there's no seeing in
  const at = (i, j, side) => {
    const q = id * 131 + i * 17 + j * 29;
    const [l, r, b, a] = [i === 0, i === nx, j === 0, j === ny];
    const edge = l || r || b || a;
    let [x, y] = [-w / 2 + (w * i) / nx, -h / 2 + (h * j) / ny];
    if (!edge) return V(x + (0.75 * (some(q + side * 7, 71) - 0.5) * w) / nx, y + (0.75 * (some(q + side * 7, 72) - 0.5) * h) / ny, 0);
    const inn = (front, k) => (front ? (k % 2 ? 0.03 + 0.08 * some(q, 73) : tooth * (0.46 + 0.54 * some(q, 74))) : 0.04 + 0.3 * some(q, 75));
    if (l || r) x += (l ? 1 : -1) * inn(lead[0] === (r ? 1 : -1), j);
    else x += (0.5 * (some(q, 76) - 0.5) * w) / nx;
    if (b || a) y += (b ? 1 : -1) * inn(lead[1] === (a ? 1 : -1), i);
    else y += (0.5 * (some(q, 77) - 0.5) * h) / ny;
    return V(x, y, 0);
  };
  const deep = Math.min(0.26, d * 0.28);
  for (const side of [-1, 1]) for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const q = id * 311 + i * 37 + j * 19 + (side > 0 ? 5000 : 0);
    const down = some(q, 81) * deep;
    const c = [at(i, j, side), at(i + 1, j, side), at(i + 1, j + 1, side), at(i, j + 1, side)].map((v, k) => v.setZ(side * (d / 2 - Math.min(deep, Math.max(0, down + 0.16 * (some(q + k, 82) - 0.4))))));
    const [f, g] = [some(q, 83) > 0.86 ? tone(0.22) : tone(0.5 + 0.6 * some(q, 84), some(q, 85) > 0.75 ? -0.04 : 3), tone(0.4 + 0.6 * some(q, 86), some(q, 87) > 0.7 ? -0.04 : 3)];
    if (some(q, 88) > 0.5) tri(c[0], c[1], c[2], f), tri(c[0], c[2], c[3], g);
    else tri(c[0], c[1], c[3], f), tri(c[1], c[2], c[3], g);
    // (its broken edges, back into the middle; and round the outside that's all the side of it there is)
    for (let k = 0; k < 4; k++) { const [a, b] = [c[k], c[(k + 1) % 4]]; const [e, m] = [a.clone().setZ(0), b.clone().setZ(0)]; tri(a, e, b, tone(0.55, -0.04)), tri(b, e, m, tone(0.3, -0.04)); }
  }
  const g = new THREE.BufferGeometry();
  for (const [k, v, n] of [['position', p, 3], ['uv', u, 2], ['tone', t, 4]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
  g.computeVertexNormals();
  return g;
}
