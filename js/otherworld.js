// What's through the right portal, on level 3's jumps (leaps.js, section 9): a slice of another world (the Groom, Dec 27: not part of the station; beautiful and ethereal, with motes of
// light, and in the middle of it a great shadow crystal of a hotdog. Awe; and the hole you've got to find well hidden, and still findable). How it looks is Claude's, NOT approved.
// You step out into a cave, and its mouth's the first you see of it. While you're in there the station isn't (`elsewhere`), and it's back as you drop down the hole.
// What shows you the way: every mote of light there is comes down out of the crystal, sooner or later, and goes the same way, over behind the rocks, and down.
// It's laid out new every go (his, Dec 27): what's solid is garden.js's: the flat ground, three mounds, rocks against one of the edges with the hole behind them, and the edge of it, that you can't see till you're nearly touching it.
import * as THREE from 'three';
import { NOISE, SNAP } from './devoted.js';
import { MID as MIDDLE, POOL, WIDE, X0, X1, Y, Z0, Z1, garden } from './garden.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
let salt = 0; // (a different number, a different garden)
const some = (n, k = 1) => (((Math.sin((n + salt) * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;

const MID = V(MIDDLE[0], Y, MIDDLE[1]);
const HIGH = 9.4; // m up, the middle of the crystal: well over anybody's head, however they jump
const LONG = 5; // m, from the middle of it to the end
const TILT = 0.3;
// how the motes go: up round the crystal, over the pool, round the end of the rocks and down
const WAYS = 8;
function flow(G) {
  // (from over the pool, the shortest way there is to the way in)
  const path = [...G.path];
  const [x, z] = path.at(-1);
  const [px, pz] = path.length > 2 ? path.at(-2) : [mix(MID.x, x, 0.7), mix(MID.z, z, 0.7)];
  const [hx, hz] = G.at;
  return [[MID.x, -25, MID.z], [mix(MID.x, px, 0.4), -28.6, mix(MID.z, pz, 0.4)], [mix(px, x, 0.35), -30.3, mix(pz, z, 0.35)], [x, -30.7, z], [...G.way].toSpliced(1, 0, -30.6), [mix(G.way[0], hx, 0.7), -31.2, mix(G.way[1], hz, 0.7)], [hx, -32.4, hz], [hx, -36.6, hz]].map((p) => V(...p));
}

// What this part of leaps.js is: 'gone', it's drawn here; 'husk', the outside of it, for when you're somewhere else; 'shaft', the way down; or it's nothing to do with here
export function otherworldly(b) {
  if (b.y1 < -40 || b.x0 < 229.5 || b.z1 < -133 || b.z0 > -107) return null;
  if (['moss', 'bed', 'hedge'].includes(b.m)) return 'gone';
  if (b.x1 <= 242.01 || b.m === 'green') return 'husk';
  if (b.x1 <= 278.01 && b.y1 <= -31.9 && ['inside', 'floor'].includes(b.m)) return 'shaft';
  return null;
}

// The sky, whichever way you look: and it's in the pool as well
const SKY = `${NOISE}
  float q2(vec2 u, float s, float t, float k) { return n3(vec3(u * s + k, t)); }
  vec3 sky(vec3 d) {
    float y = d.y;
    vec2 u = normalize(d.xz + 1e-5);
    vec3 c = mix(vec3(.07, .24, .33), vec3(.055, .05, .2), smoothstep(-.02, .34, y));
    c = mix(c, vec3(.016, .01, .07), smoothstep(.3, .95, y));
    // (it's always just before dawn)
    c += vec3(.5, .27, .42) * exp(-abs(y - .015) * 8.) * (.55 + .45 * dot(u, normalize(vec2(1., -.35))));
    // stars, thick as frost
    vec3 g = d * 74.; vec3 i = floor(g); float s = h(i);
    if (y > .02 && s > .972) { float r = length(fract(g) - .5); c += (vec3(.7, .85, 1.) + vec3(.3, -.05, -.1) * h(i + 3.)) * smoothstep(.42, .05, r) * (.35 + .65 * abs(sin(time * (.4 + s * 3.) + s * 900.))) * smoothstep(.02, .3, y); }
    float neb = n3(d * 3.1 + 4.) * .6 + n3(d * 8.) * .4;
    c += vec3(.16, .07, .26) * smoothstep(.48, .8, neb) * smoothstep(0., .5, y);
    // curtains of light, that never keep still
    for (int k = 0; k < 2; k++) {
      float f = float(k);
      float v = y - (.17 + .17 * q2(u, 1.4, time * .035, f * 7.)) - f * .1;
      float a = smoothstep(0., .035, v) * exp(-v * (6.5 - f * 1.5)) * (.3 + .7 * q2(u, 17., time * .22, f * 3.)) * smoothstep(.34, .72, q2(u, 1.7, time * .05, 9. + f * 5.));
      c += mix(vec3(.12, .85, .8), vec3(.6, .3, .95), clamp(v * 3.4 + f * .3, 0., 1.)) * a * (.8 - f * .2);
    }
    // the great world this one goes round, and its rings
    vec3 P = normalize(vec3(.8, .43, -.36)); float z = dot(d, P);
    if (z > .5) {
      vec3 A = normalize(cross(P, vec3(.35, 1., 0.))), B = cross(A, P);
      vec2 q = vec2(dot(d, A), dot(d, B)) / z; float r = length(q);
      float e = length(vec2(q.x, q.y * 4.2));
      float ring = step(.36, e) * step(e, .66) * (.35 + .65 * n3(vec3(e * 46., 1., 1.))) * (1. - .8 * step(.485, e) * step(e, .505));
      vec3 rc = vec3(.62, .74, .9) * ring * .62;
      if (q.y > 0.) c += rc * step(.27, r);
      if (r < .27) {
        vec3 n = vec3(q / .27, sqrt(1. - r * r / .0729));
        float day = smoothstep(-.12, .75, dot(n, normalize(vec3(-.7, .45, .45))));
        float band = n3(vec3(n.y * 7. + n3(n * 3.) * .8, 2., 2.));
        c = mix(c * .5, mix(vec3(.2, .42, .62), vec3(.86, .74, .86), band), .06 + .94 * day);
        c += vec3(.35, .8, 1.) * pow(r / .27, 9.) * (.15 + .5 * day);
      } else c += vec3(.12, .32, .5) * exp(-(r - .27) * 16.);
      if (q.y <= 0.) c = mix(c, rc * 1.25, ring * .75);
    }
    // a small moon
    float m = acos(clamp(dot(d, normalize(vec3(.35, .5, .8))), -1., 1.));
    c += vec3(1., .93, .86) * (smoothstep(.052, .046, m) * (.75 + .25 * n3(d * 60.)) + .22 * exp(-m * 13.));
    // hills, one behind another, and the light lying between them
    for (int k = 0; k < 3; k++) {
      float f = float(k);
      float t = .125 - f * .045 + (.13 - f * .03) * (n3(vec3(u * (2.6 + f * 1.7), 3. + f * 4.)) - .5) + .035 * (n3(vec3(u * (11. + f * 6.), f)) - .5);
      if (y < t) c = mix(vec3(.1, .27, .38), vec3(.045, .1, .19), f * .5) + vec3(.2, .2, .28) * exp(-(t - y) * 34.) * (1. - f * .28);
    }
    return c;
  }`;
const BLAZE = 'vec3 haze(vec3 v) { return mix(vec3(.03, .09, .15), vec3(.15, .2, .33), smoothstep(-.25, .06, v.y) * smoothstep(.7, .05, v.y)); }';

export class Otherworld {
  constructor(look) {
    this.look = look;
    this.game = look.game;
    this.root = new THREE.Group();
    look.root.add(this.root);
    this.P = [], (this.T = []), (this.W = []);
    this.mine = [];
    const clock = look.uni.time;
    const a = LONG * Math.cos(TILT);
    const crys = { value: V(MID.x, Y + HIGH, MID.z) };
    this.axis = { value: V(a / LONG, Math.sin(TILT), 0) };
    this.uni = { res: look.uni.res, time: clock, crys, axis: this.axis, near: (this.nearer = { value: 0 }) };
    this.uni.hole = { value: new THREE.Vector2() };
    this.sky(), this.pool(), this.crystal(), this.motes(), this.edge(), this.down(), this.plant();
    this.since = 0;
  }
  own(o) {
    this.mine.push(o);
    return o;
  }
  mesh(geo, mat, order = 0) {
    const m = new THREE.Mesh(geo, this.own(mat));
    (m.frustumCulled = false), (m.renderOrder = order), (m.userData.moves = true);
    this.root.add(m);
    return m;
  }

  // --- Building it: everything that keeps still, and what only sways, in one go. t: [r, g, b, how much of it's its own light]; w: how far it sways ---
  tri(a, b, c, ta, tb = ta, tc = ta, wa = 0, wb = wa, wc = wa) {
    for (const v of [a, b, c]) this.P.push(v.x, v.y, v.z);
    this.T.push(...ta, ...tb, ...tc), this.W.push(wa, wb, wc);
  }
  // a rock. moss: how much of the top's grown over
  rock(at, size, id, moss = 0.6, tone = [0.2, 0.22, 0.34]) {
    const g = new THREE.IcosahedronGeometry(1, 1);
    const p = g.attributes.position;
    const move = (i) => { const v = V(p.getX(i), p.getY(i), p.getZ(i)); const q = Math.round(v.x * 50) * 7 + Math.round(v.y * 50) * 31 + Math.round(v.z * 50) * 57 + id * 13; const k = 0.74 + 0.38 * some(q, 1); return v.multiplyScalar(k).multiply(size).applyAxisAngle(UP, id).add(at); };
    for (let i = 0; i < p.count; i += 3) {
      const [a, b, c] = [move(i), move(i + 1), move(i + 2)];
      const n = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
      const k = 0.7 + 0.6 * some(i + id * 41, 2);
      const green = n.y > 0.45 && some(i + id * 17, 3) < moss;
      this.tri(a, b, c, green ? [0.06 * k, 0.3 * k, 0.3 * k, 0.12] : [tone[0] * k, tone[1] * k, tone[2] * k, 0]);
    }
  }
  // along some points: how fat at each of them
  tube(points, fat, tone, n = 6, sway = 0) {
    const rings = points.map((p, i) => {
      const d = (points[i + 1] ?? p).clone().sub(points[i - 1] ?? p).normalize();
      const x = V(0, 0, 0).crossVectors(d, Math.abs(d.y) > 0.9 ? V(1, 0, 0) : UP).normalize();
      const z = V(0, 0, 0).crossVectors(x, d);
      return Array.from({ length: n }, (_, k) => { const a = (k / n) * 6.283 + i * 0.3; return p.clone().addScaledVector(x, Math.cos(a) * fat[i]).addScaledVector(z, Math.sin(a) * fat[i]); });
    });
    for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < n; k++) {
      const m = (k + 1) % n;
      const q = 0.75 + 0.5 * some(i * 7 + k * 3 + points[0].x * 9, 4);
      const t = [tone[0] * q, tone[1] * q, tone[2] * q, tone[3] ?? 0];
      this.tri(rings[i][k], rings[i][m], rings[i + 1][k], t, t, t, sway * i, sway * i, sway * (i + 1)), this.tri(rings[i][m], rings[i + 1][m], rings[i + 1][k], t, t, t, sway * i, sway * (i + 1), sway * (i + 1));
    }
  }
  // a string of leaves, hanging, with light in them
  strand(at, long, id, tone, size = 0.13) {
    const n = Math.max(3, Math.round(long / 0.3));
    const a = some(id, 5) * 6.283;
    const s = V(Math.cos(a), 0, Math.sin(a));
    const dark = [tone[0] * 0.25, tone[1] * 0.25, tone[2] * 0.25, 0.1];
    const down = (i) => V(at.x + 0.05 * Math.sin(i * 1.7 + id), at.y - (long * i) / n, at.z + 0.05 * Math.cos(i * 1.3 + id));
    for (let i = 0; i < n; i++) {
      const [p, q] = [down(i), down(i + 1)];
      const [w0, w1] = [(i / n) * long * 0.09, ((i + 1) / n) * long * 0.09];
      this.tri(p.clone().addScaledVector(s, 0.012), p.clone().addScaledVector(s, -0.012), q, dark, dark, dark, w0, w0, w1);
      for (const e of [-1, 1]) {
        const l = size * (0.7 + 0.7 * some(id * 9 + i, 6 + e)) * (1 - 0.45 * (i / n));
        const o = q.clone().addScaledVector(s, e * l).add(V(0, -l * 0.6, e * l * 0.5 * (some(id + i, 9) - 0.5)));
        const k = 0.65 + 0.7 * some(id * 5 + i, 10 + e);
        this.tri(q, q.clone().addScaledVector(s, e * l * 0.5).add(V(0, l * 0.32, 0)), o, [tone[0] * k * 0.5, tone[1] * k * 0.5, tone[2] * k * 0.5, 0.5], [tone[0] * k, tone[1] * k, tone[2] * k, 0.75], [tone[0] * k, tone[1] * k, tone[2] * k, 1], w1);
      }
    }
  }
  // one of the great pale trees, leaning in over you: what's hanging off it is over your head
  tree(at, high, id, tone) {
    const lean = V(MID.x - at.x, 0, MID.z - at.z).normalize();
    const side = V(-lean.z, 0, lean.x).multiplyScalar(some(id, 11) - 0.5);
    const at_ = (t) => at.clone().addScaledVector(lean, 3.2 * t * t).addScaledVector(side, 2.6 * Math.sin(t * 2.6)).add(V(0, high * t, 0));
    const bark = [0.42, 0.42, 0.56, 0.05];
    const list = [0, 0.05, 0.16, 0.34, 0.54, 0.75, 1].map(at_);
    this.tube(list, [0.95, 0.62, 0.45, 0.36, 0.28, 0.2, 0.08].map((r) => r * (0.8 + high / 40)), bark, 7);
    for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283 + id; const d = V(Math.cos(a), 0, Math.sin(a)); this.tube([at.clone().add(V(0, 0.9, 0)).addScaledVector(d, 0.3), at.clone().add(V(0, 0.25, 0)).addScaledVector(d, 1), at.clone().add(V(0, -0.25, 0)).addScaledVector(d, 1.7 + some(id + k, 12))], [0.26, 0.17, 0.06], bark, 5); }
    for (let k = 0; k < 9; k++) {
      const t = 0.5 + 0.5 * (k / 8);
      const a = k * 2.4 + id;
      const d = V(Math.cos(a), 0.35, Math.sin(a)).normalize();
      const l = high * (0.34 - 0.16 * (t - 0.5));
      const pts = [0, 0.4, 0.75, 1].map((s) => at_(t).addScaledVector(d, l * s).add(V(0, -0.9 * s * s * l * 0.35, 0)));
      this.tube(pts, [0.13, 0.09, 0.05, 0.02], bark, 4);
      for (let i = 0; i < 9; i++) {
        const s = 0.25 + 0.75 * some(id * 90 + k * 11 + i, 13);
        const p = at_(t).addScaledVector(d, l * s).add(V(0.5 * (some(i + k, 14) - 0.5), -0.9 * s * s * l * 0.35, 0.5 * (some(i + k, 15) - 0.5)));
        const long = Math.min(p.y - (Y + 4.4), 1.3 + 3.6 * some(id * 30 + k * 9 + i, 16));
        if (long > 0.5) this.strand(p, long, id * 500 + k * 20 + i, tone, 0.17);
      }
    }
  }
  // a fan of them, out of the ground
  fern(at, size, id, tone, n = 7) {
    for (let k = 0; k < n; k++) {
      const a = (k / n) * 6.283 + id + 0.5 * some(id + k, 17);
      const d = V(Math.cos(a), 0, Math.sin(a));
      const s = V(-d.z, 0, d.x);
      const l = size * (0.7 + 0.6 * some(id * 7 + k, 18));
      const p = (t) => at.clone().addScaledVector(d, l * t).add(V(0, l * (1.05 * t - 1.15 * t * t), 0));
      const wide = (t) => l * 0.2 * Math.sin(Math.min(1, t + 0.12) * 3.14) ** 0.8;
      for (let i = 0; i < 4; i++) {
        const [t0, t1] = [i / 4, (i + 1) / 4];
        const [u, v] = [p(t0), p(t1)];
        const c = (t, g) => { const k_ = 0.45 + 0.75 * t; return [tone[0] * k_, tone[1] * k_, tone[2] * k_, g]; };
        for (const e of [-1, 1]) { const [o, q] = [u.clone().addScaledVector(s, e * wide(t0)).add(V(0, wide(t0) * 0.35, 0)), v.clone().addScaledVector(s, e * wide(t1)).add(V(0, wide(t1) * 0.35, 0))]; this.tri(u, v, o, c(t0, 0.05), c(t1, 0.1), c(t0, 0.5), t0 * 0.05, t1 * 0.05, t0 * 0.05), this.tri(v, q, o, c(t1, 0.1), c(t1, 0.6), c(t0, 0.5), t1 * 0.05, t1 * 0.05, t0 * 0.05); }
      }
    }
  }
  flower(at, size, id) {
    const tone = [[0.75, 0.95, 1], [0.95, 0.68, 0.95], [1, 0.86, 0.62]][Math.floor(some(id, 19) * 3)];
    const top = at.clone().add(V(0.12 * (some(id, 20) - 0.5), size, 0.12 * (some(id, 21) - 0.5)));
    this.tri(at.clone().add(V(0.012, 0, 0)), at.clone().add(V(-0.012, 0, 0)), top, [0.05, 0.2, 0.2, 0.1], [0.05, 0.2, 0.2, 0.1], [0.1, 0.4, 0.4, 0.3], 0, 0, 0.05);
    for (let k = 0; k < 5; k++) { const p = (q, r, h) => top.clone().add(V(Math.cos(q) * r * size, h * size, Math.sin(q) * r * size)); const a = (k / 5) * 6.283 + id; this.tri(top, p(a - 0.45, 0.26, 0.2), p(a + 0.45, 0.26, 0.2), [...tone.map((v) => v * 0.5), 1.2], [...tone, 0.7], [...tone, 0.7], 0.05), this.tri(p(a - 0.45, 0.26, 0.2), p(a, 0.44, 0.34), p(a + 0.45, 0.26, 0.2), [...tone, 0.7], [...tone, 0.95], [...tone, 0.7], 0.05); }
  }
  // six sides and a point
  shard(at, d, long, fat, tone) {
    const x = V(0, 0, 0).crossVectors(d, Math.abs(d.y) > 0.9 ? V(1, 0, 0) : UP).normalize();
    const z = V(0, 0, 0).crossVectors(x, d);
    const c = (r, t) => Array.from({ length: 5 }, (_, k) => at.clone().addScaledVector(d, long * t).addScaledVector(x, Math.cos(k * 1.2566) * r).addScaledVector(z, Math.sin(k * 1.2566) * r));
    const [a, b, tip] = [c(fat * 0.8, 0), c(fat, 0.7), at.clone().addScaledVector(d, long)];
    for (let k = 0; k < 5; k++) { const m = (k + 1) % 5; const t = [...tone.slice(0, 3).map((v) => v * (0.5 + 0.9 * some(k + long * 90, 22))), tone[3]]; this.tri(a[k], a[m], b[k], t), this.tri(a[m], b[m], b[k], t), this.tri(b[k], b[m], tip, t, t, [...tone.slice(0, 3).map((v) => v * 1.6), tone[3] * 1.6]); }
  }

  hill(x, z) {
    // (level as far as the edge, all but a hand's width of it; and then away down into the light)
    const out = Math.max(X0 - x, x - X1, Z0 - z, z - Z1, 0);
    const lump = 0.02 * Math.sin(x * 1.7) * Math.cos(z * 1.3);
    if (!out) return Y - 0.015 + lump;
    return Y + lump - 0.05 * out - 0.012 * out * out + soft(out / 7) * (2.6 * Math.sin(x * 0.21 + 1) * Math.cos(z * 0.17) + 1.1 * Math.sin(x * 0.53 + z * 0.4));
  }
  high(b, x, z) {
    const out = Math.max(b.x0 - x, x - b.x1, b.z0 - z, z - b.z1);
    const rag = 0.13 * Math.sin(x * 3.1 + z * 1.7) + 0.09 * Math.sin(z * 5.3 - x * 2.2);
    return b.y1 + 0.02 * Math.sin(x * 5 + z * 4) - (b.y1 - b.y0 + 0.1) * soft((out + 0.16 + rag) / 0.55);
  }

  // Whatever garden it is this time (garden.js): everything in it that isn't the same every go
  plant() {
    const G = (this.of = garden());
    this.uni.hole.value.set(...G.at);
    this.way.value = flow(G);
    this.glow.position.set(G.at[0], Y - 0.45, G.at[1]);
    this.P = [], (this.T = []), (this.W = []);
    salt = G.seed % 9973;
    this.world(G);
    salt = 0;
  }
  world(G) {
    const { beds, rocks, hole: H } = G;
    // the ground, near and far. (The hole's cut out of it in the shader)
    const N = 58;
    const at = (i, j) => { const w = (k) => { const u = (k / N) * 2 - 1; return Math.abs(u) < 0.62 ? (u / 0.62) * 13.5 : Math.sign(u) * (13.5 + ((Math.abs(u) - 0.62) / 0.38) ** 1.4 * 34); }; const [x, z] = [MID.x + w(i), MID.z + w(j)]; return V(x, this.hill(x, z), z); };
    const turf = (v) => { const k = 0.6 + 0.8 * some(Math.round(v.x * 3) * 17 + Math.round(v.z * 3) * 31, 23); const g = Math.sin(v.x * 0.8 + 1.4 * Math.sin(v.z * 0.6)) > 0.75 ? 0.5 : 0; return [mix(0.05, 0.04, g) * k, mix(0.13, 0.42, g) * k, mix(0.19, 0.44, g) * k, 0.03 + 0.22 * g]; };
    const cave = (v) => v.x < X0 + 0.02 && v.x > 229 && Math.abs(v.z + 120) < 2.4;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const c = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]; if (c.some(cave)) c.forEach((v) => (v.y = Math.min(v.y, Y - 0.02))); this.tri(c[0], c[3], c[1], turf(c[0]), turf(c[3]), turf(c[1])), this.tri(c[1], c[3], c[2], turf(c[1]), turf(c[3]), turf(c[2])); }
    // the mounds, thick with flowers
    beds.forEach((b, k) => {
      const e = 0.55;
      const [nx, nz] = [Math.round((b.x1 - b.x0 + 2 * e) / 0.3), Math.round((b.z1 - b.z0 + 2 * e) / 0.3)];
      const p = (i, j) => { const [x, z] = [b.x0 - e + ((b.x1 - b.x0 + 2 * e) * i) / nx, b.z0 - e + ((b.z1 - b.z0 + 2 * e) * j) / nz]; return V(x, this.high(b, x, z), z); };
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const c = [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)]; if (c.every((v) => v.y < Y - 0.02)) continue; this.tri(c[0], c[3], c[1], ...[c[0], c[3], c[1]].map(turf)), this.tri(c[1], c[3], c[2], ...[c[1], c[3], c[2]].map(turf)); }
      const n = Math.round((b.x1 - b.x0) * (b.z1 - b.z0) * 5);
      for (let i = 0; i < n; i++) { const [x, z] = [mix(b.x0 + 0.2, b.x1 - 0.2, some(i + k * 300, 24)), mix(b.z0 + 0.2, b.z1 - 0.2, some(i + k * 300, 25))]; this.flower(V(x, this.high(b, x, z) - 0.02, z), 0.24 + 0.3 * some(i, 26), i + k * 300); }
      for (let i = 0; i < 5; i++) this.fern(V(mix(b.x0, b.x1, some(i + k * 9, 27)), Y + 0.35, mix(b.z0, b.z1, some(i + k * 9, 28))), 0.7, i + k * 9, [0.1, 0.55, 0.6]);
    });
    this.grass([...beds, ...rocks], H);
    this.thicket(rocks, G.gap);
    this.rim();
    // the shadow of it, coming up through the ground: more of them, and bigger, the nearer you are to the way on
    for (let i = 0; i < 30; i++) {
      const t = i / 30;
      const [a, r] = [some(i, 29) * 6.283, 0.7 * some(i, 30)];
      const [door, from] = [G.path.at(-1), G.path.length > 2 ? G.path.at(-2) : [MID.x, MID.z]];
      const p = t < 0.55 ? [mix(from[0], door[0], 0.45 + 0.4 * (t / 0.55)), mix(from[1], door[1], 0.45 + 0.4 * (t / 0.55))] : [mix(H.x0 - 1.1, H.x1 + 1.2, some(i, 31)), mix(H.z0 - 1.6, H.z1 + 1.5, some(i, 32))];
      const [x, z] = [p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r];
      if (x > H.x0 - 0.25 && x < H.x1 + 0.25 && z > H.z0 - 0.25 && z < H.z1 + 0.25) continue;
      if (x < X0 + 0.2 || x > X1 - 0.2 || z < Z0 + 0.2 || z > Z1 - 0.2 || Math.hypot(x - MID.x, z - MID.z) < POOL + 0.2) continue;
      if ([...beds, ...rocks].some((b) => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) || Math.abs((x - G.way[0]) * G.gap.n[1] - (z - G.way[1]) * G.gap.n[0]) < 0.35) continue;
      for (let k = 0; k < 3; k++) this.shard(V(x + 0.1 * k, Y - 0.05, z + 0.06 * k), V(some(i + k, 33) - 0.5, 1.3, some(i + k, 34) - 0.5).normalize(), (0.13 + 0.42 * t) * (0.6 + 0.6 * some(i * 3 + k, 35)), 0.035 + 0.04 * t, [0.03, 0.09, 0.14, 0.25]);
    }
    // all over the way down: you'd walk right past it
    const [hx, hz] = G.at;
    const big = WIDE / 1.4;
    for (let i = 0; i < 11; i++) { const a = (i / 11) * 6.283; const e = (0.92 * big) / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); this.fern(V(hx + Math.cos(a) * e, Y - 0.04, hz + Math.sin(a) * e), (0.72 + 0.2 * some(i, 36)) * big, i * 3.1, [0.06, 0.32, 0.38], 6); }

    salt = 0;
    this.cave();

    const g = new THREE.BufferGeometry();
    for (const [k, v, n] of [['position', this.P, 3], ['tone', this.T, 4], ['sway', this.W, 1]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
    g.computeVertexNormals();
    this.count = this.P.length / 9;
    this.P = this.T = this.W = null;
    if (this.ground) return this.ground.geometry.dispose(), void (this.ground.geometry = g);
    this.ground = this.mesh(g, new THREE.ShaderMaterial({
      uniforms: this.uni, side: THREE.DoubleSide,
      vertexShader: `uniform vec2 res; uniform float time; attribute vec4 tone; attribute float sway; varying vec3 vW; varying vec3 vN; varying vec4 vT;
        void main() { vec4 w = modelMatrix * vec4(position, 1.); w.xyz += sway * vec3(sin(time * .8 + w.x * .5 + w.y * .35), .25 * sin(time * 1.3 + w.x), cos(time * .67 + w.z * .5 + w.y * .3)); vW = w.xyz; vN = normal; vT = tone; gl_Position = projectionMatrix * viewMatrix * w; ${SNAP} }`,
      fragmentShader: `uniform float time; uniform vec3 crys; uniform vec2 hole; varying vec3 vW; varying vec3 vN; varying vec4 vT; ${NOISE} ${BLAZE}
        void main() {
          vec3 to = vW - cameraPosition; float far = length(to); to /= far;
          vec2 in_ = abs(vW.xz - hole);
          if (vW.y < ${(Y + 0.012).toFixed(3)} && vW.y > ${(Y - 0.2).toFixed(2)} && max(in_.x, in_.y) < ${(WIDE / 2).toFixed(2)} - .16 * n3(vW * 5.)) discard;
          vec3 n = normalize(gl_FrontFacing ? vN : -vN);
          vec3 c = vT.rgb * (.6 + .5 * n3(vW * 1.7) + .35 * n3(vW * 7.));
          float d = distance(vW, crys);
          vec3 light = vec3(.15, .2, .38) * (.75 + .35 * n.y) + vec3(.8, .66, .85) * .62 * max(0., dot(n, normalize(vec3(.8, .5, -.36)))) + vec3(.35, .3, .5) * max(0., dot(n, normalize(vec3(.35, .5, .8))));
          // (what's coming off the crystal; and the shadow it lies in)
          light += vec3(.15, .8, 1.) * .9 * (9. / (9. + d * d * .55)) * (.6 + .4 * dot(n, normalize(crys - vW)));
          light += vec3(.3, .45, .7) * pow(1. - abs(dot(n, to)), 3.) * .5;
          vec3 o = c * light + vT.rgb * vT.w * (.62 + .38 * sin(time * 1.1 + vW.x * 1.3 + vW.z * .9 + vW.y));
          gl_FragColor = vec4(mix(o, haze(to) * 1.15, 1. - exp(-pow(far / 40., 2.2))), 1.);
        }`,
    }));
  }
  grass(J, H) {
    const inside = (x, z, e) => J.some((b) => x > b.x0 - e && x < b.x1 + e && z > b.z0 - e && z < b.z1 + e);
    for (let id = 0; id < 2500; id++) {
      const away = id > 1950; // (and some of it out past the edge)
      const [x, z] = away ? [MID.x + (some(id, 41) - 0.5) * 44, MID.z + (some(id, 42) - 0.5) * 44] : [mix(X0, X1, some(id, 41)), mix(Z0, Z1, some(id, 42))];
      if (away && x > X0 - 0.3 && x < X1 && z > Z0 && z < Z1) continue;
      if (x < X0 + 0.1 && Math.abs(z + 120) < 3) continue;
      if (inside(x, z, 0.1) || Math.hypot(x - MID.x, z - MID.z) < POOL + 0.1) continue;
      if (x > H.x0 - 0.1 && x < H.x1 + 0.1 && z > H.z0 - 0.1 && z < H.z1 + 0.1) continue;
      const wild = away ? 1 : Math.max(inside(x, z, 0.6) ? 0.8 : 0, clamp(1 - Math.min(x - X0, X1 - x, z - Z0, Z1 - z) / 2), some(Math.floor(x / 2.4) * 7 + Math.floor(z / 2.4) * 13, 43) > 0.7 ? 0.6 : 0);
      const y = away ? this.hill(x, z) : Y - 0.02;
      for (let k = 0; k < 4 + 3 * wild; k++) {
        const q = id * 9 + k;
        const a = some(q, 44) * 6.283;
        const h = (0.13 + 0.17 * some(q, 45)) * (1 + 1.9 * wild);
        const o = V(x + 0.17 * Math.cos(a * 3) * some(q, 46), y, z + 0.17 * Math.sin(a * 3) * some(q, 46));
        const s = V(Math.cos(a), 0, Math.sin(a)).multiplyScalar(0.018 + 0.016 * some(q, 47));
        const tip = o.clone().add(V(-Math.sin(a) * h * 0.5, h, Math.cos(a) * h * 0.5));
        const d = 0.6 + 0.7 * some(q, 48);
        const lit = some(q, 49);
        const t = lit > 0.9 ? [0.75, 0.62, 0.95, 0.95] : [0.16 * d, 0.68 * d, 0.7 * d, 0.32 + 0.5 * lit * lit];
        const root = [0.02 * d, 0.1 * d, 0.13 * d, 0.02];
        this.tri(o.clone().add(s), o.clone().sub(s), tip, root, root, t, 0, 0, h * 0.14);
      }
    }
    for (let i = 0; i < 150; i++) { const [x, z] = [mix(X0 + 0.4, X1 - 0.4, some(i, 50)), mix(Z0 + 0.4, Z1 - 0.4, some(i, 51))]; if (!inside(x, z, 0.1) && !(x > H.x0 && x < H.x1 && z > H.z0 && z < H.z1) && Math.hypot(x - MID.x, z - MID.z) > POOL + 0.2 && Math.abs(z + 120) > 0.8) this.flower(V(x, Y - 0.02, z), 0.2 + 0.2 * some(i, 52), i + 900); }
  }
  // The rocks: exactly as big as what's solid, and nobody'd think there was anything behind them
  thicket(list, { at: [gx, gz], n: [nx, nz] }) {
    list.forEach((b, k) => {
      const [w, h, d] = [b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0];
      const n = V(Math.max(2, Math.round(w / 0.55)), 5, Math.max(2, Math.round(d / 0.55)));
      const rag = (v) => { const q = (s) => some(Math.round(v.x * 40) * 3 + Math.round(v.y * 40) * 11 + Math.round(v.z * 40) * 23, s) - 0.5; return V(v.x + 0.26 * q(53), Math.min(b.y1 + 0.03, v.y + 0.22 * q(54)), v.z + 0.26 * q(55)); };
      const face = (o, u, v, a, c) => { for (let i = 0; i < a; i++) for (let j = 0; j < c; j++) { const p = (s, t) => rag(o.clone().addScaledVector(u, s / a).addScaledVector(v, t / c)); const [e, f, g, m] = [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)]; const top = v.y === 0; const z = 0.6 + 0.8 * some(i * 7 + j * 13 + k * 50 + o.x, 56); const t = top || some(i * 3 + j * 5 + o.z, 57) > 0.9 ? [0.05 * z, 0.27 * z, 0.29 * z, 0.12] : [0.19 * z, 0.21 * z, 0.34 * z, 0]; this.tri(e, f, g, t), this.tri(e, g, m, t); } };
      face(V(b.x0, b.y0, b.z0), V(w, 0, 0), V(0, h, 0), n.x, n.y), face(V(b.x0, b.y0, b.z1), V(w, 0, 0), V(0, h, 0), n.x, n.y), face(V(b.x0, b.y0, b.z0), V(0, 0, d), V(0, h, 0), n.z, n.y), face(V(b.x1, b.y0, b.z0), V(0, 0, d), V(0, h, 0), n.z, n.y), face(V(b.x0, b.y1, b.z0), V(w, 0, 0), V(0, 0, d), n.x, n.z);
      for (let i = 0; i < Math.round(w * d * 7); i++) { const p = V(mix(b.x0, b.x1, some(i + k * 70, 58)), b.y1 - 0.03, mix(b.z0, b.z1, some(i + k * 70, 59))); i % 3 ? this.flower(p, 0.2 + 0.22 * some(i, 60), i + 1300 + k * 90) : this.fern(p, 0.5, i + k * 70, [0.1, 0.52, 0.55], 6); }
      // (boulders, let into it: so it's no more a wall than the rest of them are)
      for (let i = 0; i < Math.round((w + d) * 1.5); i++) { const e = i % 2 ? 1 : -1; const p = w > d ? V(mix(b.x0, b.x1, some(i + k * 30, 111)), 0, e > 0 ? b.z1 : b.z0) : V(e > 0 ? b.x1 : b.x0, 0, mix(b.z0, b.z1, some(i + k * 30, 111))); const r = 0.45 + 0.75 * some(i + k * 30, 112); p.y = Y + 2.3 * some(i + k * 30, 113) ** 1.5; const inn = Math.min(w, d) * 0.5 * 0; const back = r - 0.24 - 0.14 * some(i, 114); w > d ? (p.z -= e * (back + inn)) : (p.x -= e * (back + inn)); if (p.y + r * 0.9 > b.y1 + 0.15) p.y = b.y1 + 0.15 - r * 0.9; this.rock(p, V(r, r * 0.9, r), i + 400 + k * 60, 0.8, [0.17, 0.19, 0.31]); }
      // (and hanging down the front of it)
      const round = 2 * (w + d);
      for (let i = 0; i < Math.round(round * 5); i++) { let s = ((i + 0.6 * some(i, 61)) / Math.round(round * 5)) * round; const p = s < w ? [b.x0 + s, b.z0 - 0.08] : (s -= w) < d ? [b.x1 + 0.08, b.z0 + s] : (s -= d) < w ? [b.x1 - s, b.z1 + 0.08] : [b.x0 - 0.08, b.z1 - (s - w)]; this.strand(V(p[0], b.y1 + 0.04, p[1]), 0.6 + 1.7 * some(i + k * 80, 62), i + 7000 + k * 200, some(i, 63) > 0.7 ? [0.85, 0.6, 0.95] : [0.3, 0.85, 0.9], 0.11); }
    });
    // and right across the gap at the end of it, from a bough: you go through them
    const [ax, az] = [Math.abs(nz), Math.abs(nx)]; // (across it)
    const over = (t, k = 0) => [gx + ax * t + nx * k, gz + az * t + nz * k];
    const bough = (t, y) => { const [x, z] = over(t); return V(x, Y + y, z); };
    const e = ax * (gx - MID.x) + az * (gz - MID.z) > 0 ? 1 : -1; // (which way the edge is)
    this.tube([bough(-1.3 * e, 2.5), bough(0.07 * e, 3.05), bough(1.25 * e, 2.9)], [0.16, 0.13, 0.12], [0.42, 0.42, 0.56, 0.05], 5);
    for (let i = 0; i < 17; i++) { const [x, z] = over(e * mix(-0.7, 0.85, i / 16), 0.5 * some(i, 64) - 0.25); this.strand(V(x, Y + 2.95, z), 2 + 0.75 * some(i, 65), i + 9000, i % 3 ? [0.3, 0.85, 0.9] : [0.85, 0.6, 0.95], 0.12); }
  }
  // The edge of it: rocks and great trees, and in between them it goes on for ever
  rim() {
    const run = [];
    for (let s = 0; s < 96; s += 2.05) { const k = Math.floor(s / 24); const t = s % 24; run.push(k === 0 ? [X0 + t, Z0, 0, -1] : k === 1 ? [X1, Z0 + t, 1, 0] : k === 2 ? [X1 - t, Z1, 0, 1] : [X0, Z1 - t, -1, 0]); }
    run.forEach(([x, z, a, b], i) => {
      if (x < X0 + 1 && Math.abs(z + 120) < 5.5) return;
      const big = some(i, 66);
      const size = V(0.75 + 0.7 * some(i, 67), 0.45 + 1.9 * big ** 3, 0.7 + 0.6 * some(i, 68));
      const out = Math.max(size.x, size.z) * 0.72;
      this.rock(V(x + a * out, Y + size.y * 0.25, z + b * out), size, i + 1, 0.75);
      if (some(i, 69) > 0.45) this.fern(V(x + a * 0.1, Y, z + b * 0.1), 0.75, i, [0.1, 0.5, 0.58]);
    });
    for (const [x, z, high, id, tone] of [[238.4, -129.5, 13, 1, [0.95, 0.66, 0.92]], [247.5, -137, 15, 2, [0.4, 0.88, 0.98]], [262.5, -136, 12, 3, [0.92, 0.62, 0.95]], [270, -127, 14, 4, [0.5, 0.92, 0.96]], [270.5, -109.5, 13, 5, [0.98, 0.7, 0.9]], [250.5, -103.2, 14, 6, [0.45, 0.9, 1]], [238.8, -109.6, 12.5, 7, [0.96, 0.74, 0.86]]]) { const [u, v] = [2.4 * (some(id, 115) * 2 - 1), 2.4 * (some(id, 116) * 2 - 1)]; const p = z < Z0 - 2 || z > Z1 + 2 ? [x + u, z] : x > X1 ? [x, z + v] : [x - Math.abs(u) / 2, z]; this.tree(V(p[0], this.hill(...p) - 0.2, p[1]), high * (0.88 + 0.24 * some(id, 117)), id, tone); }
    // islands, that don't come down; and the light runs off them
    [[284, -13, -128, 4.5], [291, -21, -112, 3], [277, -9, -146, 3.4], [259, -12, -158, 4], [246, -14, -84, 4.2], [270, -8, -88, 3]].forEach(([x, y, z, r], i) => {
      this.rock(V(x, y - r * 0.5, z), V(r, r * 0.95, r * 0.9), i + 80, 0, [0.2, 0.21, 0.36]), this.rock(V(x, y + 0.1, z), V(r * 1.15, r * 0.28, r * 1.05), i + 90, 1);
      for (let k = 0; k < 9; k++) this.strand(V(x + r * (some(i * 9 + k, 70) - 0.5) * 1.7, y - 0.2, z + r * (some(i * 9 + k, 71) - 0.5) * 1.7), 2.5 + 4 * some(k + i, 72), 9500 + i * 20 + k, k % 2 ? [0.5, 0.92, 1] : [0.95, 0.7, 0.95], 0.34);
    });
  }
  // Where you come in: low and dark, and all you can see of anything is the far end of it
  cave() {
    const N = 11;
    const [x0, x1] = [229.7, 242.15];
    const ring = (i, out = 0) => {
      const x = mix(x0, x1, i / 12);
      return Array.from({ length: N + 1 }, (_, k) => {
        const a = mix(-0.12, 3.26, k / N);
        const e = 1 / (Math.abs(Math.cos(a)) ** 3.4 + Math.abs(Math.sin(a)) ** 3.4) ** (1 / 3.4);
        const q = 0.12 * (some(i * 13 + k * 7, 73) - 0.35) + out;
        return V(x + (out ? 0.25 * some(k, 74) : 0), Math.max(Y - 0.05, Y + 0.05 + Math.sin(a) * e * (2.78 + q)), -120 + Math.cos(a) * e * (1.24 + q));
      });
    };
    const dark = (k, i) => { const v = (0.45 + 0.7 * some(i * 5 + k, 75)) * (0.35 + 0.65 * (i / 12)); return [0.13 * v, 0.15 * v, 0.26 * v, 0]; };
    for (let i = 0; i < 12; i++) { const [a, b] = [ring(i), ring(i + 1)]; for (let k = 0; k < N; k++) this.tri(a[k], b[k], a[k + 1], dark(k, i)), this.tri(b[k], b[k + 1], a[k + 1], dark(k, i + 3)); const f = (p, l) => V(p.x, Y + 0.004, -120 + l * 1.35); const g = [0.05, 0.12, 0.16, 0.05 * i * 0.2]; this.tri(f(a[0], 1), f(b[0], 1), f(a[0], -1), g), this.tri(f(b[0], 1), f(b[0], -1), f(a[0], -1), g); }
    { const a = ring(0); for (let k = 0; k < N; k++) this.tri(a[k], a[k + 1], V(x0, Y + 1.2, -120), [0.02, 0.05, 0.08, 0]); }
    // It's a hill with a hole in it, not a pipe (the Groom, Dec 27: it looked naked from outside): a thick skin of rock over the whole length of it, down into the ground, and all the way
    // round the mouth, with boulders let into it
    const skin = Array.from({ length: 13 }, (_, i) => ring(i).map((p, k) => {
      const [y, z] = [p.y - Y, p.z + 120];
      const thick = i === 12 ? 0.75 + 0.35 * some(k, 121) : 1 + 0.9 * some(i * 17 + k, 122);
      const l = Math.hypot(y * 0.6, z) || 1;
      return V(p.x - (i === 12 ? 0.1 * some(k, 123) : 0), k === 0 || k === N ? Y - 4 : p.y + (y * 0.6 / l) * thick, p.z + (z / l) * thick);
    }));
    const crag = (a, b, c, id) => { const q = 0.7 + 0.6 * some(id, 124); const up = Math.abs(b.clone().sub(a).cross(c.clone().sub(a)).normalize().y); this.tri(a, b, c, up > 0.5 && some(id, 125) < 0.7 ? [0.06 * q, 0.3 * q, 0.3 * q, 0.12] : [0.2 * q, 0.22 * q, 0.34 * q, 0]); };
    for (let i = 0; i < 12; i++) for (let k = 0; k < N; k++) { const [a, b] = [skin[i], skin[i + 1]]; crag(a[k], a[k + 1], b[k], i * 40 + k * 2), crag(b[k], a[k + 1], b[k + 1], i * 40 + k * 2 + 1); }
    { const [a, b] = [ring(12), skin[12]]; for (let k = 0; k < N; k++) crag(a[k], b[k], a[k + 1], 600 + k * 2), crag(a[k + 1], b[k], b[k + 1], 601 + k * 2); }
    // (big ones along it; and smaller, close together, round the mouth: never as far in as where you walk)
    const by = (x, a, r, size, id) => { const e = 1 / (Math.abs(Math.cos(a)) ** 3.4 + Math.abs(Math.sin(a)) ** 3.4) ** (1 / 3.4); this.rock(V(x, Y + Math.sin(a) * (e * 2.8 + r), -120 + Math.cos(a) * (e * 1.3 + r)), size, id, 0.75); };
    for (let i = 0; i < 44; i++) { const r = 0.8 + 0.8 * some(i, 126); by(mix(230.5, 240.6, (i + some(i, 127)) / 44), mix(0, Math.PI, some(i, 128)), 0.55 + r * 0.75, V(r, r * 0.85, r), i + 700); }
    for (let i = 0; i < 17; i++) { const r = 0.42 + 0.3 * some(i, 129); by(X0 + 0.4 - 1.12 * r - 0.1 * some(i, 130), mix(0.04, Math.PI - 0.04, i / 16), r * 1.12, V(r, r, r), i + 800); }
    // crystals in the walls of it, a few, lit; and more the nearer you are to the way out
    for (let i = 0; i < 26; i++) { const t = some(i, 76) ** 0.6; const s = i % 2 ? 1 : -1; const y = 0.1 + 2.3 * some(i, 77); this.shard(V(mix(231, 241.8, t), Y + y, -120 + s * 1.27), V(0.3 * (some(i, 78) - 0.5), 0.35 * (some(i, 79) - 0.4), -s).normalize(), 0.12 + 0.1 * some(i, 80), 0.035, [0.25, 0.8, 0.95, 0.75]); }
    // the outside of it: rock, right up either side and over
    for (let i = 0; i < 30; i++) { const a = mix(-0.05, 3.2, some(i, 81)); const r = 2.4 + 3.2 * some(i, 82); const size = V(1.1 + some(i, 83), 0.9 + 0.9 * some(i, 84), 1 + 0.9 * some(i, 85)); const p = V(X0 - size.x * 0.78 - 0.1, Y + 0.3 + Math.sin(a) * r * 1.05, -120 + Math.cos(a) * r * 1.1); if (p.y - size.y < Y + 2.9 && Math.abs(p.z + 120) - size.z < 1.3) continue; this.rock(p, size, i + 120, 0.7); }
    for (let i = 0; i < 26; i++) { const z = -120 + (i / 25 - 0.5) * 7; const low = Math.abs(z + 120) < 1.2; this.strand(V(X0 + 0.1 + 0.25 * some(i, 86), Y + 3.1 + 1.2 * some(i, 87) + (low ? 0 : 0.6), z), low ? 0.55 + 0.5 * some(i, 88) : 1.4 + 2 * some(i, 88), 9800 + i, i % 3 ? [0.35, 0.88, 0.95] : [0.92, 0.65, 0.95], 0.12); }
  }

  sky() {
    // (nothing past it: it's drawn first, and over whatever's there)
    const m = this.mesh(new THREE.SphereGeometry(200, 24, 16), new THREE.ShaderMaterial({ uniforms: this.uni, side: THREE.BackSide, depthWrite: false, depthTest: false, vertexShader: 'varying vec3 vD; void main() { vec4 w = modelMatrix * vec4(position, 1.); vD = w.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: `uniform float time; varying vec3 vD; ${SKY} void main() { gl_FragColor = vec4(sky(normalize(vD)), 1.); }` }), -7);
    m.position.copy(MID);
    this.dome = m;
  }
  // Under it, still water: with all of that in it, and the crystal
  pool() {
    const n = 40;
    const p = [];
    const rim = (i) => { const a = (i / n) * 6.283; const r = POOL * (0.93 + 0.06 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 7)); return [Math.cos(a) * r, 0, Math.sin(a) * r]; };
    for (let i = 0; i < n; i++) p.push(0, 0, 0, ...rim(i + 1), ...rim(i));
    const m = this.mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)), new THREE.ShaderMaterial({ uniforms: this.uni, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, vertexShader: 'varying vec3 vW; varying vec2 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vP = position.xz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: `uniform float time; uniform vec3 crys; uniform vec3 axis; varying vec3 vW; varying vec2 vP; ${SKY}
      void main() {
        vec3 v = normalize(vW - cameraPosition); float r = length(vP);
        // (something drops into the middle of it, every now and then)
        float t = mod(time, 5.); float w = sin((r - t * 1.1) * 16.) * exp(-abs(r - t * 1.1) * 3.) * exp(-t * .7);
        vec2 n2_ = vec2(n3(vec3(vP * 2.2, time * .3)), n3(vec3(vP * 2.2 + 9., time * .3))) - .5;
        vec3 n = normalize(vec3(n2_.x * .06 + vP.x / max(r, .1) * w * .12, 1., n2_.y * .06 + vP.y / max(r, .1) * w * .12));
        vec3 d = reflect(v, n); d.y = abs(d.y);
        vec3 c = sky(d) * .9;
        // how near that goes to the crystal
        vec3 o = vW - crys; float b = dot(d, axis), e = dot(d, o), f = dot(axis, o); float k = 1. - b * b;
        float s = clamp((f - b * e) / max(k, .001), -${LONG.toFixed(1)}, ${LONG.toFixed(1)}); float u = max(0., s * b - e);
        float q = length(o + d * u - axis * s);
        c = mix(c, vec3(.008, .012, .03), smoothstep(1.62, 1.5, q));
        c += vec3(.25, .85, 1.) * (exp(-abs(q - 1.56) * 8.) * .9 + .2 * exp(-max(0., q - 1.5) * 1.2)) + vec3(.6, .9, 1.) * exp(-q * 7.) * .8;
        float fres = .25 + .75 * pow(1. - max(0., -v.y), 2.);
        c = mix(vec3(.012, .06, .1), c, fres);
        c += vec3(.3, .9, 1.) * smoothstep(.3, .0, ${POOL.toFixed(1)} * .95 - r) * .12;
        gl_FragColor = vec4(c, 1.);
      }` }));
    m.position.set(MID.x, Y + 0.02, MID.z);
  }

  // The shadow crystal: a hotdog, as big as a bus, cut out of black glass, with something awake in the middle of it
  crystal() {
    const p = [];
    const kind = [];
    const facet = (a, b, c, k) => { for (const v of [a, b, c]) p.push(v.x, v.y, v.z), kind.push(k); };
    // round about the x axis, from a0 to a1; cut: how rough. (Few sides, and flat: it's a stone)
    const body = (long, fat, [y, z], k, id, { a0 = 0, a1 = 6.283, n = 9, m = 9, squash = 1, inner = 0 } = {}) => {
      const at = (i, j, r_ = 1) => {
        const t = -Math.cos((i / m) * Math.PI) * 0.8 + ((i / m) * 2 - 1) * 0.2; // (closer together at the ends: they're round)
        const e = Math.min(1, Math.max(0, (1 - Math.abs(t)) * long / fat));
        const r = fat * Math.sqrt(1 - (1 - e) ** 2) * r_;
        const a = mix(a0, a1, j / n) + (i % 2) * ((a1 - a0) / n) * 0.5 * (a1 - a0 > 6 ? 1 : 0);
        const q = i * 13 + (a1 - a0 > 6 ? j % n : j) * 7 + id;
        const g = 1 + 0.13 * (some(q, 91) - 0.5);
        return V(t * long * (1 + 0.015 * (some(q, 92) - 0.5)), y + Math.cos(a) * r * g * squash, z + Math.sin(a) * r * g);
      };
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
        const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)];
        (i + j) % 2 ? (facet(a, c, b, k), facet(b, c, d, k)) : (facet(a, c, d, k), facet(a, d, b, k));
      }
      // (a bun's got an inside, and a lip)
      if (inner) for (let i = 0; i < m; i++) { for (let j = 0; j < n; j++) { const [a, b, c, d] = [at(i, j, inner), at(i + 1, j, inner), at(i, j + 1, inner), at(i + 1, j + 1, inner)]; facet(a, b, c, k), facet(b, d, c, k); } for (const j of [0, n]) { const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i, j, inner), at(i + 1, j, inner)]; facet(a, b, c, k), facet(b, d, c, k); } }
    };
    body(LONG, 0.98, [0.36, 0], 0, 1, { n: 9, m: 11 });
    body(LONG * 0.8, 1.32, [-0.12, 0.62], 1, 200, { a0: 0.35, a1: 3.4, n: 6, m: 9, inner: 0.7 }), body(LONG * 0.8, 1.32, [-0.12, -0.62], 1, 400, { a0: 2.88, a1: 5.93, n: 6, m: 9, inner: 0.7 });
    // down the top of it, back and forth: the only light it's got of its own
    const zig = Array.from({ length: 57 }, (_, i) => { const t = (i / 56) * 2 - 1; const z = 0.36 * Math.sin(i * 0.785); return V(t * LONG * 0.8, 0.36 + Math.sqrt(0.98 ** 2 - z * z) - 0.12 * Math.abs(t) ** 6, z); });
    for (let i = 0; i < 56; i++) { const [a, b] = [zig[i], zig[i + 1]]; const d = b.clone().sub(a).normalize(); const s = V(0, 0, 0).crossVectors(d, UP).normalize().multiplyScalar(0.085); const h = V(0, 0.12, 0); facet(a.clone().add(s), b.clone().add(s), a.clone().add(h), 2), facet(b.clone().add(s), b.clone().add(h), a.clone().add(h), 2), facet(a.clone().sub(s), a.clone().add(h), b.clone().sub(s), 2), facet(b.clone().sub(s), a.clone().add(h), b.clone().add(h), 2); }
    // and what's still growing out of it
    for (let i = 0; i < 26; i++) {
      const [t, a] = [(some(i, 93) * 2 - 1) * 0.8, 1.9 + 2.5 * some(i, 94)];
      const d = V(0.5 * (some(i, 95) - 0.5), Math.cos(a), Math.sin(a)).normalize();
      const at = V(t * LONG, -0.12 + Math.cos(a) * 1.1, Math.sin(a) * 1.6);
      const x = V(1, 0, 0).cross(d).normalize(), z = d.clone().cross(x);
      const [l, r] = [0.35 + 0.95 * some(i, 96), 0.09 + 0.1 * some(i, 97)];
      const c = Array.from({ length: 5 }, (_, k) => at.clone().addScaledVector(x, Math.cos(k * 1.2566) * r).addScaledVector(z, Math.sin(k * 1.2566) * r));
      const e = c.map((v) => v.clone().addScaledVector(d, l * 0.68));
      const tip = at.clone().addScaledVector(d, l);
      for (let k = 0; k < 5; k++) { const m = (k + 1) % 5; facet(c[k], c[m], e[k], 1), facet(c[m], e[m], e[k], 1), facet(e[k], e[m], tip, 1); }
    }
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)).setAttribute('kind', new THREE.Float32BufferAttribute(kind, 1));
    g.computeVertexNormals();
    this.stone = this.mesh(g, new THREE.ShaderMaterial({ uniforms: this.uni, side: THREE.DoubleSide, vertexShader: `uniform vec2 res; attribute float kind; varying vec3 vW; varying vec3 vN; varying vec3 vL; varying float vK; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vL = position; vK = kind; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; ${SNAP} }`, fragmentShader: `uniform float time; varying vec3 vW; varying vec3 vN; varying vec3 vL; varying float vK; ${SKY}
      void main() {
        vec3 v = normalize(vW - cameraPosition); vec3 n = normalize(gl_FrontFacing ? vN : -vN);
        float f = 1. - abs(dot(n, v));
        if (vK > 1.5) { float p = .75 + .25 * sin(time * 1.6 - vL.x * 1.7); gl_FragColor = vec4(mix(vec3(.35, .85, 1.), vec3(1.), .55 * p + .3 * f) * (.75 + .5 * p), 1.); return; }
        // black, and what's behind it bent and drowned in it; smoke, going round and round, deep down
        vec3 through = sky(normalize(refract(v, n, .72)));
        float q = n3(vL * 1.3 + vec3(time * .12, 0., time * .07) - n * .5) * .6 + n3(vL * 3.4 - vec3(0., time * .2, 0.)) * .4;
        vec3 c = vK < .5 ? vec3(.07, .012, .075) : vec3(.012, .03, .06);
        c += through * (.1 + .12 * smoothstep(.45, .7, q)) + vec3(.1, .22, .5) * pow(smoothstep(.45, .85, q), 2.) * .55;
        // each face of it catches the light in turn
        vec3 r = reflect(v, n);
        c += sky(vec3(r.x, abs(r.y), r.z)) * (.1 + .55 * f * f);
        float g = max(0., dot(r, normalize(vec3(.8, .43, -.36))));
        c += vec3(.75, .9, 1.) * pow(g, 26.) * 1.3;
        c += vec3(.2, .8, 1.) * pow(f, 3.2) * .95;
        gl_FragColor = vec4(c, 1.);
      }` }));
    // (where the faces of it meet: a thread of light)
    const lines = new THREE.LineSegments(new THREE.EdgesGeometry(g, 12), this.own(new THREE.LineBasicMaterial({ color: 0x3fb4d8, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })));
    (lines.frustumCulled = false), this.stone.add(lines), (lines.renderOrder = 1);
    this.edges = lines;
    // light, let down through it to the water; and round it
    const beams = [];
    for (let i = 0; i < 9; i++) { const [a, r] = [(i / 9) * 6.283, 0.5 + 1.7 * some(i, 98)]; const w = 0.2 + 0.45 * some(i, 99); const [x, z] = [Math.cos(a) * r, Math.sin(a) * r]; const [sx, sz] = [-Math.sin(a * 2) * w, Math.cos(a * 2) * w]; for (const [px, py, pz] of [[x - sx, 0, z - sz], [x + sx, 0, z + sz], [x * 0.6 - sx * 0.5, 1, z * 0.6 - sz * 0.5], [x + sx, 0, z + sz], [x * 0.6 + sx * 0.5, 1, z * 0.6 + sz * 0.5], [x * 0.6 - sx * 0.5, 1, z * 0.6 - sz * 0.5]]) beams.push(px, py, pz, i); }
    const bg = new THREE.InterleavedBuffer(new Float32Array(beams), 4);
    const b = this.mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.InterleavedBufferAttribute(bg, 3, 0)).setAttribute('id', new THREE.InterleavedBufferAttribute(bg, 1, 3)), new THREE.ShaderMaterial({ uniforms: this.uni, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'attribute float id; varying float vY; varying float vI; void main() { vY = position.y; vI = id; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float time; varying float vY; varying float vI; void main() { gl_FragColor = vec4(vec3(.16, .5, .62) * vY * smoothstep(1., .9, vY) * (.12 + .16 * sin(time * .5 + vI * 2.4)), 1.); }' }), 3);
    b.position.set(MID.x, Y, MID.z), b.scale.set(1, HIGH - 0.6, 1);
    this.halo = this.mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: this.uni, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 vU; void main() { vU = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float time; varying vec2 vU; void main() { float r = length(vU); float a = max(0., 1. - r); gl_FragColor = vec4(vec3(.12, .45, .62) * a * a * (.42 + .06 * sin(time * .8)), 1.); }' }), 1);
    this.halo.position.set(MID.x, Y + HIGH, MID.z), this.halo.scale.setScalar(19);
  }

  // Motes: some of them just hang about, twinkling. The rest are on their way
  motes() {
    const n = 1100;
    const [pos, id] = [new Float32Array(n * 3), new Float32Array(n * 4)];
    for (let i = 0; i < n; i++) {
      const wander = i < 560;
      pos.set(wander ? [mix(X0 - 6, X1 + 6, some(i, 101)), Y + 0.2 + 9 * some(i, 102) ** 1.7, mix(Z0 - 6, Z1 + 6, some(i, 103))] : [some(i, 101) - 0.5, some(i, 102) - 0.5, some(i, 103) - 0.5], i * 3);
      id.set([some(i, 104), wander ? 0 : 1, some(i, 105), some(i, 106)], i * 4);
    }
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3)).setAttribute('id', new THREE.BufferAttribute(id, 4));
    const m = new THREE.Points(g, this.own(new THREE.ShaderMaterial({
      uniforms: { ...this.uni, way: (this.way = { value: Array.from({ length: WAYS }, () => V(0, 0, 0)) }), more: (this.more = { value: 0.4 }) }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `uniform float time; uniform vec2 res; uniform vec3 way[${WAYS}]; uniform float more; uniform vec3 crys; attribute vec4 id; varying float vA; varying vec3 vC;
        vec3 along(float t) { float f = t * ${(WAYS - 1).toFixed(1)}; int i = min(int(f), ${WAYS - 2}); f -= float(i); vec3 a = way[max(i - 1, 0)], b = way[i], c = way[i + 1], d = way[min(i + 2, ${WAYS - 1})]; return .5 * (2. * b + (c - a) * f + (2. * a - 5. * b + 4. * c - d) * f * f + (3. * b - a - 3. * c + d) * f * f * f); }
        void main() {
          vec3 p = position; float a = 1.;
          if (id.y < .5) { p += vec3(sin(time * .31 + id.x * 40.), .6 * sin(time * .43 + id.z * 30.), cos(time * .27 + id.w * 50.)) * (.5 + id.x); }
          else {
            float t = fract(id.x + time * (.018 + .012 * id.z));
            // (first round and round the crystal, and then off, in a thread that gets thinner)
            float go = smoothstep(.0, .3, t);
            float s = t * 26. + id.w * 6.283;
            vec3 ring = crys + vec3(cos(s) * (3.6 + id.z * 1.4), (id.w - .5) * 2.6, sin(s) * (2. + id.z * 1.4));
            vec3 th = along(clamp((t - .16) / .84, 0., 1.)) + position * mix(2.6, .5, smoothstep(.2, .75, t)) + .16 * vec3(sin(time * 1.1 + s), cos(time * .9 + s), sin(time + s * 2.));
            p = mix(ring, th, go);
            a = smoothstep(0., .05, t) * smoothstep(1., .97, t) * (id.w < more ? 1. : step(t, .3)) * 1.25;
          }
          vec4 v = viewMatrix * vec4(p, 1.);
          float tw = pow(.5 + .5 * sin(time * (1.2 + 3. * id.z) + id.x * 90.), 3.);
          vA = a * (.45 + 1.3 * tw) * smoothstep(.25, 1.1, -v.z);
          vC = id.w > .82 ? vec3(1., .78, .95) : id.w > .7 ? vec3(1., .9, .7) : vec3(.55, .92, 1.);
          gl_Position = projectionMatrix * v; gl_PointSize = clamp(res.y * (.03 + .045 * id.z * tw) / max(.4, -v.z) * 1.7, 2.2, 17.);
        }`,
      fragmentShader: 'varying float vA; varying vec3 vC; void main() { vec2 q = abs(gl_PointCoord - .5) * 2.; float r = length(q); float a = max(0., 1. - r); a = a * a + .55 * max(0., 1. - q.x * 7.) * max(0., 1. - q.y) + .55 * max(0., 1. - q.y * 7.) * max(0., 1. - q.x); gl_FragColor = vec4(mix(vC, vec3(1.), a * .5) * a * vA, 1.); }',
    })));
    (m.frustumCulled = false), (m.renderOrder = 4), (m.userData.moves = true);
    this.root.add(m);
  }

  // Where it stops. Nothing there, till you're nearly touching it; and then light runs away over it from where you are
  edge() {
    const p = [];
    const quad = (a, b, y0, y1) => p.push(a[0], y0, a[1], b[0], y0, b[1], a[0], y1, a[1], b[0], y0, b[1], b[0], y1, b[1], a[0], y1, a[1]);
    const e = 0.02;
    quad([X0, Z0 + e], [X1, Z0 + e], Y, Y + 16), quad([X0, Z1 - e], [X1, Z1 - e], Y, Y + 16), quad([X1 - e, Z0], [X1 - e, Z1], Y, Y + 16), quad([X0 + e, Z0], [X0 + e, -121.2], Y, Y + 16), quad([X0 + e, -118.8], [X0 + e, Z1], Y, Y + 16), quad([X0 + e, -121.2], [X0 + e, -118.8], Y + 2.8, Y + 16);
    this.mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)), new THREE.ShaderMaterial({ uniforms: this.uni, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying vec3 vW; void main() { vW = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }', fragmentShader: `uniform float time; varying vec3 vW; ${NOISE} void main() { float d = distance(vW, cameraPosition + vec3(0., -.4, 0.)); if (d > 3.) discard; float a = smoothstep(3., .5, d); float q = n3(vW * 2.4 + time * .5); float r = .5 + .5 * sin(d * 9. - time * 5. + q * 5.); gl_FragColor = vec4(mix(vec3(.2, .8, 1.), vec3(.75, .55, 1.), q) * a * a * (.12 + .5 * pow(r, 5.)), 1.); }` }), 2);
  }

  // The way down: rock to begin with, and a light at the bottom of it that comes and goes
  down() {
    this.glow = this.mesh(new THREE.PlaneGeometry(WIDE - 0.06, WIDE - 0.06).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: this.uni, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 vU; void main() { vU = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float time; varying vec2 vU; void main() { float a = max(0., 1. - length(vU)); gl_FragColor = vec4(vec3(.25, .8, 1.) * a * (.62 + .3 * sin(time * 1.1)), 1.); }' }), 2);
  }

  // Are you in it? (Once you're down the hole you're back on the station, though you can still see up out of it)
  here(p) {
    return p.x > 229.4 && p.x < 266.6 && p.z > -132.6 && p.z < -107.4 && p.y > -33.3 && p.y < -8;
  }
  update(time, dt) {
    const eye = this.game.camera.position;
    const on = this.here(eye);
    // (from the bottom of it, only if you're looking up: both of them at once is a lot to draw)
    const see = on || (Math.abs(eye.x - this.of.at[0]) < 2.4 && eye.y < -33 && eye.y > -39 && Math.abs(eye.z - this.of.at[1]) < 2.8 && (eye.y > -34.6 || _d.set(0, 0, -1).applyQuaternion(this.game.camera.quaternion).y > 0.12));
    if (this.root.visible !== see) this.root.visible = see;
    if (on !== this.on) (this.on = on), (this.since = 0);
    this.sound(on, dt);
    if (!see) return on;
    this.since += dt;
    // (the longer it takes you, the more of them there are to follow)
    this.more.value = 0.38 + 0.62 * soft((this.since - 25) / 60);
    // (it comes round to you, wherever you are: side on, and leaning over to look)
    const want = Math.atan2(eye.x - MID.x, eye.z - MID.z);
    this.turn = this.turn === undefined || !dt ? want : this.turn + Math.atan2(Math.sin(want - this.turn), Math.cos(want - this.turn)) * (1 - Math.exp(-0.5 * dt));
    const turn = this.turn + 0.3 * Math.sin(time * 0.21);
    this.stone.position.set(MID.x, Y + HIGH + 0.22 * Math.sin(time * 0.5), MID.z);
    _q.setFromAxisAngle(UP, turn).multiply(_r.setFromAxisAngle(_z, TILT)).multiply(_r.setFromAxisAngle(_x, 1.98 + 0.1 * Math.sin(time * 0.23)));
    this.stone.quaternion.copy(_q);
    this.axis.value.set(1, 0, 0).applyQuaternion(_q), this.uni.crys.value.copy(this.stone.position);
    this.halo.quaternion.copy(this.game.camera.quaternion);
    return on;
  }

  // A chord that's hardly there, breathing; and now and then, glass, a long way up
  sound(on, dt) {
    const { ctx, bed } = this.game.sound ?? {};
    if (!ctx || !bed || ctx.state !== 'running') return;
    if (on && !this.chord) {
      const g = ctx.createGain();
      (g.gain.value = 0), g.connect(bed);
      const all = [110, 164.8, 220, 277.2, 329.6, 415.3].map((f, i) => {
        const [o, v, l, d] = [ctx.createOscillator(), ctx.createGain(), ctx.createOscillator(), ctx.createGain()];
        (o.type = i < 2 ? 'triangle' : 'sine'), (o.frequency.value = f), (o.detune.value = (i % 2 ? 1 : -1) * 4);
        (v.gain.value = 0.05 / (1 + i * 0.35)), (l.frequency.value = 0.05 + 0.031 * i), (d.gain.value = v.gain.value * 0.8);
        l.connect(d).connect(v.gain), o.connect(v).connect(g), o.start(), l.start();
        return [o, l];
      });
      this.chord = { g, all };
    }
    if (!this.chord) return;
    this.chord.g.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, on ? 1.6 : 0.5);
    if (!on) { if ((this.quiet = (this.quiet ?? 0) + dt) > 4) this.hush(); return; }
    this.quiet = 0;
    if ((this.next = (this.next ?? 1.5) - dt) > 0) return;
    this.next = 0.7 + 3.2 * Math.random();
    const t = ctx.currentTime;
    const f = [880, 1108.7, 1318.5, 1661.2, 1760, 2217.5][Math.floor(Math.random() * 6)];
    for (const [k, v] of [[1, 0.05], [2.76, 0.014]]) {
      const [o, g] = [ctx.createOscillator(), ctx.createGain()];
      o.frequency.value = f * k;
      g.gain.setValueAtTime(0.0001, t), g.gain.exponentialRampToValueAtTime(v, t + 0.01), g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6 / k);
      o.connect(g).connect(bed), o.start(t), o.stop(t + 2.7 / k), (o.onended = () => g.disconnect());
    }
  }
  hush() {
    for (const o of this.chord?.all.flat() ?? []) o.stop();
    this.chord?.g.disconnect(), (this.chord = null);
  }
  dispose() {
    this.hush();
    for (const m of this.mine) m.dispose();
  }
}
const [_x, _z, _d] = [V(1, 0, 0), V(0, 0, 1), V(0, 0, 0)];
const [_q, _r] = [new THREE.Quaternion(), new THREE.Quaternion()];
