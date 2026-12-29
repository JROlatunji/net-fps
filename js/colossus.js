// Dogithuluru, a second go at it, to be fought (the Groom, Dec 29: “another version… that is more fightable in the next level as we descend to earth”). It stands up, and it looks at you, and the whole of it and the whole of the giant (plusone.js)
// go in one picture. What you'd aim at is plain to see, and so is what it's about to do: SPOTS and POSES. It's what's in dogithuluru.js, still: a sausage, split, with light in it; the bun, made out of the station, that it wears; eyes for
// seeds; that mouth. The wings are the station's sails. Nothing uses it yet, and there are no rules: docs/level-4.md. (The first one's leviathan.js.) The look's Claude's, NOT approved.
import * as THREE from 'three';
import { NOISE, V, clamp, mix, soft, some } from './doomkit.js';
import { Dogithuluru, LIT, SEED } from './dogithuluru.js';

export const TALL = 41; // m, from the bottom of its tail to the tops of its horns. (The giant's 18)
// What there is to hit: what, where it is (on its body, or its head), and how big, m
export const SPOTS = [
  { id: 'heart', on: 'body', at: [0, 10.6, 5], r: 2.2 }, // in the split down its front. Only while that's open
  { id: 'bunL', on: 'body', at: [6.8, 10, 1], r: 5 }, { id: 'bunR', on: 'body', at: [-6.8, 10, 1], r: 5 }, // each half comes off
  { id: 'eyes', on: 'head', at: [0, 2.2, 4], r: 2.4 }, { id: 'mouth', on: 'head', at: [0, -1.7, 4.6], r: 2.2 },
  { id: 'fork', on: 'handR', at: [0, 0, 0], r: 2 }, { id: 'claw', on: 'handL', at: [0, 0, 0], r: 2.4 },
];
const HIP = 13; // m up
const N = 18 * 15; // (links: dogithuluru.js arms)

// How it's stood. turn: its body; nod: its head; R, L: where its hands are, from its hips; point: which way the fork goes; heart: how far open it is down the front; mouth; wings: up; bun: how far the halves stand off it
const at = (o) => ({ turn: [0.06, 0, 0], nod: [0.1, 0, 0], R: [-15, 9, 9], L: [14.5, 9.5, 9], point: [0.12, 1, 0.1], heart: 0.12, mouth: 0.12, wings: 0.25, bun: 0.2, ...o });
export const POSES = {
  stand: at({}),
  // (each of these is what you'd see coming, and then it)
  lift: at({ turn: [-0.18, -0.42, 0.08], R: [-15, 25, -3], L: [12, 8, 12], point: [-0.1, 0.45, -1], wings: 0.6 }),
  stab: at({ turn: [0.32, 0.42, -0.05], R: [-3, 7, 21], L: [15, 11, -2], point: [0.1, -0.12, 1], wings: 0.1 }),
  reach: at({ turn: [-0.05, 0.5, -0.08], R: [-15, 7, 3], L: [18, 21, 1], point: [-0.35, 1, 0], wings: 0.5 }),
  swipe: at({ turn: [0.2, -0.45, 0.05], R: [-16, 9, -1], L: [-2, 5, 19], point: [-0.5, 1, -0.2] }),
  breathe: at({ turn: [-0.12, 0, 0], nod: [-0.32, 0, 0], R: [-18, 12, 1], L: [18, 12, 1], point: [-0.4, 1, 0], mouth: 0.95, wings: 0.95, bun: 0.45, heart: 0.3 }),
  gaze: at({ turn: [0.1, 0, 0], nod: [0.18, 0, 0], R: [-17, 5, 6], L: [17, 5, 6], wings: 1, bun: 0.75 }),
  // hurt: its arms down, its head back, and its heart out. That's when
  open: at({ turn: [0.3, 0.1, 0.1], nod: [-0.75, 0.35, 0.25], R: [-15, 0, 7], L: [15, -1, 6], point: [-0.9, 0.25, 0.6], heart: 1, mouth: 0.35, wings: -0.35, bun: 1 }),
};
export const between = (a, b, k) => Object.fromEntries(Object.keys(a).map((n) => [n, Array.isArray(a[n]) ? a[n].map((v, i) => mix(v, b[n][i], k)) : mix(a[n], b[n], k)]));

export class Colossus {
  // set: whoever's got keep, shade, put, game and mark (rescue.js)
  constructor(set) {
    this.set = set;
    this.root = new THREE.Group();
    const joint = (to, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z), to.add(g); return g; };
    this.body = joint(this.root, 0, HIP, 0), (this.head = joint(this.body, 0, 17.4, 1.6)), (this.wing = [-1, 1].map((e) => joint(this.body, e * 3, 13.4, -5.6)));
    const S = (this.S = Object.assign(Object.create(Dogithuluru.prototype), { set, root: this.root, C: [] }));
    S.u = { C: { value: Array.from({ length: 40 }, () => new THREE.Vector4()) }, grown: { value: 1 }, open: { value: 0.1 }, spread: { value: 0 }, sa: { value: new THREE.Vector2() }, hurt: { value: 0 }, inner: { value: 0 }, wake: { value: 1 }, lamp: { value: 1 }, glow: { value: 1 }, sun: { value: V(-0.45, 0.55, 0.7).normalize() },
      headAt: { value: V(0, -1.7, 2.9) }, headX: { value: V(1, 0, 0) }, headY: { value: V(0, 0.97, -0.24) }, headZ: { value: V(0, 0.24, 0.97).normalize() }, headR: { value: 1.75 }, split: { value: 0 }, off: { value: new THREE.Vector2(1, 1) } };
    this.u = S.u;
    this.trunk(), this.bun(), this.skull(), this.sails(), this.fork();
    (S.root = this.head), S.mouth(), (S.root = this.root), S.arms();
  }
  put(geo, o, to, order = 0) { return this.set.put(geo, this.set.shade({ ...o, uniforms: { ...this.u, ...o.uniforms } }), to, order); }
  // --- Its body: two links, one on the other, and split from its throat to its belly
  trunk() {
    this.put(this.S.sheet(90, 64), { side: THREE.DoubleSide, vertexShader: `uniform float T, split; varying vec2 q; varying vec3 w; varying float cut; ${NOISE} ${TRUNK}
      void main() { q = position.xy; float s = q.x, a = q.y * 6.28318, f = atan(sin(a), cos(a)); float ragged = .1 * sin(s * 31.) + .12 * (n3(vec3(s * 19., 2., 1.)) - .5) * 2.; float gape = (.1 + .62 * split) * smoothstep(.16, .4, s) * smoothstep(.97, .78, s); cut = abs(f - ragged) / max(gape, .001);
        float k = 1. + .02 * sin(T * 1.6 - s * 5.) + .07 * (n3(vec3(s * 13., sin(a) * 2.6, cos(a) * 2.6)) - .5) + .03 * n3(vec3(s * 50., a * 7., 2.)); k += (.06 + .12 * split) * exp(-pow(cut - 1.16, 2.) * 12.) * step(.002, gape); if (cut < 1.) k -= (.1 + .36 * split) * sqrt(1. - cut * cut);
        vec4 m = modelMatrix * vec4(trunk(s, a, k), 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`,
    fragmentShader: `uniform float split; varying vec2 q; varying vec3 w; varying float cut; ${LIT}
      void main() { float s = q.x, a = q.y * 6.28318; vec3 p = vec3(s * 11., sin(a) * 3., cos(a) * 3.); float m = fbm(p * 1.2), v = 1. - abs(n3(p * vec3(2.2, 2., 2.)) * 2. - 1.); vec3 c = mix(vec3(.36, .08, .045), vec3(.82, .27, .12), m); c = mix(c, vec3(.08, .02, .03), smoothstep(.56, .86, fbm(p * .55 + 9.))); c += vec3(.34, .06, .12) * smoothstep(.9, 1., v) * .5;
        // (it's been on the grill)
        float bar = smoothstep(.42, .47, abs(fract(s * 8. + .12 * sin(a * 2.)) - .5)); c = mix(c, vec3(.05, .015, .015), bar * .75 * step(1.25, cut)); c = lit(c, w, 1.);
        if (cut < 1.) { float f = fbm(vec3(s * 24., cut * 2.4, T * .8)); float rib = pow(abs(sin(s * 44.)), 8.) * smoothstep(.25, .7, cut); c = mix(vec3(.6, .03, .08), mix(vec3(.12, .5, 1.), vec3(.9, .98, 1.), f), smoothstep(.95, .05, cut)) * (.35 + .9 * f) * glow; c = mix(c, vec3(.95, .85, .66) * .8, rib * .9); }
        else c += vec3(.1, .45, .95) * exp(-(cut - 1.) * 3.) * .5 * glow;
        // the mustard, down each side of the front of it: writing
        float f = abs(atan(sin(a), cos(a))) - 1.05, z = abs(fract(s * 7.) * 2. - 1.) * .62 - .31; float must = smoothstep(.125, .085, abs(f - z)) * smoothstep(.1, .16, s) * smoothstep(.95, .9, s); c = mix(c, vec3(1., .72, .08) * (.6 + .5 * glow * (.6 + .4 * sin(T * 3. + s * 12.))), must); gl_FragColor = vec4(c, 1.); }` }, this.body);
    // and in there: its heart
    this.heart = this.put(new THREE.IcosahedronGeometry(1, 3), { vertexShader: `uniform float T; varying vec3 w; varying vec3 p; ${NOISE} void main() { p = position; float beat = pow(max(0., sin(T * 5.2)), 6.) + .6 * pow(max(0., sin(T * 5.2 - .9)), 8.); vec3 q = position * (1. + .13 * beat + .22 * (n3(position * 2.4 + 3.) - .5)); vec4 m = modelMatrix * vec4(q, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`, fragmentShader: `varying vec3 w; varying vec3 p; ${LIT} void main() { float v = 1. - abs(n3(p * 3.2) * 2. - 1.); vec3 c = mix(vec3(1., .5, .08), vec3(1., .95, .7), smoothstep(.75, 1., v)) * (.75 + .45 * pow(max(0., sin(T * 5.2)), 6.)); gl_FragColor = vec4(floor(c * 20. + .5) / 20., 1.); }` }, this.body);
    this.heart.position.set(0, 10.6, 3.5);
  }
  // --- The bun. Half each side of it, over its shoulders, like a coat; toasted, with the station's plates in it. off: [its left, its right], 1 it's on, 0 it's gone
  bun() {
    const g = this.S.sheet(46, 30);
    const seeds = [];
    for (const e of [0, 1]) for (let n = 0; n < 17; n++) seeds.push(0.12 + 0.8 * some(n + e * 40, 161), 0.1 + 0.62 * some(n + e * 40, 162), e, some(n + e * 40, 163));
    for (const e of [1, -1]) for (const thick of [1, 0]) this.put(g, { side: THREE.DoubleSide, uniforms: { e: { value: e }, thick: { value: thick } }, vertexShader: `uniform float T, e, thick; varying vec2 q; varying vec3 w; ${NOISE} ${TRUNK} ${SHELL} void main() { q = position.xy; float torn = .05 * (n3(vec3(q.x * 13., e * 3., q.y)) - .5) * step(.48, abs(q.y - .5)); vec4 m = modelMatrix * vec4(shell(q.x, clamp(q.y + torn, 0., 1.), e, thick * (.85 + .3 * n3(vec3(q * vec2(9., 6.), e)))), 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`,
      fragmentShader: `uniform float e, thick; uniform vec2 off; varying vec2 q; varying vec3 w; ${LIT}
      void main() { float on = e > 0. ? off.x : off.y; if (fbm(vec3(q * vec2(9., 7.), e + 3.)) > on * 1.3 - .05) discard; vec2 p = q * vec2(9., 7.); float n = fbm(vec3(p * .8, e)); vec2 f = abs(fract(p) - .5); float seam = step(.455, max(f.x, f.y)), id = h1(vec3(floor(p), e + 2.)); vec3 crust = mix(vec3(.5, .24, .07), vec3(.98, .64, .27), n); crust = mix(crust, vec3(.16, .06, .03), smoothstep(.52, .8, fbm(vec3(p * .45, 4. + e)))); vec3 plate = mix(vec3(.26, .29, .35), vec3(.46, .49, .56), id) * (1. - .7 * seam); vec3 c = mix(crust, plate, step(.66, id) * .85);
        if (thick < .5) c = mix(vec3(.62, .5, .36), vec3(.4, .26, .18), n); c = lit(c, w, .3); if (thick > .5) c += vec3(.12, .55, 1.) * seam * step(.78, id) * glow * .8 * (.5 + .5 * sin(T * 2. + id * 20.)); gl_FragColor = vec4(c, 1.); }` }, this.body);
    // (and its seeds)
    const b = new THREE.SphereGeometry(1, 12, 9), s = new THREE.InstancedBufferGeometry();
    (s.index = b.index), s.setAttribute('position', b.attributes.position), s.setAttribute('on', new THREE.InstancedBufferAttribute(new Float32Array(seeds), 4)), (s.instanceCount = seeds.length / 4);
    this.put(s, { vertexShader: `uniform float T; uniform vec2 off; attribute vec4 on; varying vec3 o; varying vec3 w; varying float id; varying vec3 e1; ${TRUNK} ${SHELL} void main() { float e = on.z > .5 ? -1. : 1.; id = on.w; o = position; e1 = vec3(0., 0., 1.); vec3 c = shell(on.x, on.y, e, 1.), x = normalize(shell(on.x + .02, on.y, e, 1.) - shell(on.x - .02, on.y, e, 1.)), y = normalize(shell(on.x, on.y + .02, e, 1.) - shell(on.x, on.y - .02, e, 1.)); vec3 z = normalize(cross(x, y)); if (dot(z, vec3(c.x, 0., c.z)) < 0.) z = -z; float big = (.45 + .75 * on.w * on.w) * step(.45, e > 0. ? off.x : off.y); vec4 m = modelMatrix * vec4(c + (x * position.x * 1.5 + y * position.y + z * position.z * .8) * big, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`, fragmentShader: SEED }, this.body);
  }
  // --- Its head: the end of a sausage, with a brow on it; two big eyes that go where you do, and four little ones; horns
  skull() {
    this.put(this.S.sheet(40, 40), { side: THREE.DoubleSide, vertexShader: `uniform float T; varying vec2 q; varying vec3 w; varying vec3 o; ${NOISE} void main() { q = position.xy; float t = q.x * 3.14159, a = q.y * 6.28318; vec3 d = vec3(sin(t) * sin(a), cos(t), sin(t) * cos(a)); vec3 r = vec3(4., 4.7, d.z > 0. ? 3.9 : 5.); o = d * r; o.y += .5; float brow = exp(-pow((d.y - .56 - .34 * abs(d.x)) / .13, 2.)) * smoothstep(.05, .5, d.z); o += d * (brow * 1.45 + .5 * (n3(d * 3.) - .5) + .16 * n3(d * 13.)); o.z -= .9 * exp(-pow((d.y - .28) / .17, 2.)) * smoothstep(.3, .8, d.z); vec4 m = modelMatrix * vec4(o, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }`,
      fragmentShader: `varying vec2 q; varying vec3 w; varying vec3 o; ${LIT} void main() { float m = fbm(o * .5), v = 1. - abs(n3(o * .9) * 2. - 1.); vec3 c = mix(vec3(.36, .08, .045), vec3(.82, .27, .12), m); c = mix(c, vec3(.08, .02, .03), smoothstep(.56, .86, fbm(o * .28 + 9.))); c += vec3(.34, .06, .12) * smoothstep(.9, 1., v) * .5; c = lit(c, w, 1.); float z = abs(fract(o.z * .32 + 4.) * 2. - 1.) * 1.1 - .55; float must = smoothstep(.42, .28, abs(o.x - z)) * smoothstep(3.6, 4.2, o.y); c = mix(c, vec3(1., .72, .08) * (.7 + .4 * glow), must); gl_FragColor = vec4(c, 1.); }` }, this.head);
    this.eye = { value: V(0, 0, 1) };
    const ball = new THREE.SphereGeometry(1, 18, 14);
    this.eyes = [[-1.7, 1.55, 2.95, 1.3, 0.3], [1.7, 1.55, 2.95, 1.3, 0.34], [-3.05, 2.95, 2, 0.6, 0.6], [3.05, 2.95, 2, 0.6, 0.7], [-0.95, 4.35, 2.85, 0.5, 0.45], [0.95, 4.35, 2.85, 0.5, 0.55]].map(([x, y, z, r, id]) => {
      const m = this.put(ball, { uniforms: { me: { value: id } }, vertexShader: 'uniform float me; varying vec3 o; varying vec3 w; varying float id; varying vec3 e1; void main() { o = position; id = me; e1 = vec3(0., 0., 1.); vec4 m = modelMatrix * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }', fragmentShader: SEED.replace('.74 * lid', '.5 * lid').replace('mix(vec3(.85, .72, .45), vec3(.6, .42, .2), id)', 'mix(vec3(.4, .08, .05), vec3(.62, .16, .09), step(.5, fract(o.y * 5.)))') }, this.head);
      m.position.set(x, y, z), m.scale.set(r * 1.15, r, r * 0.85), (m.userData.at = [Math.sign(x) * 0.12, r]);
      return m;
    });
    const bone = (pts, r) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), g = this.S.sheet(18, 8), P = g.attributes.position; const f = c.computeFrenetFrames(18), q = V(); for (let i = 0; i < P.count; i++) { const t = P.getX(i), a = P.getY(i) * 6.28318, k = Math.round(t * 18); c.getPoint(t, q), q.addScaledVector(f.normals[k], Math.cos(a) * r * (1 - t) ** 0.8).addScaledVector(f.binormals[k], Math.sin(a) * r * (1 - t) ** 0.8), P.setXYZ(i, q.x, q.y, q.z); } g.computeVertexNormals(); return g; };
    this.bone = bone;
    const horn = { side: THREE.DoubleSide, vertexShader: 'varying vec3 w; varying vec3 o; void main() { o = position; vec4 m = modelMatrix * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }', fragmentShader: `varying vec3 w; varying vec3 o; ${LIT} void main() { float k = smoothstep(3.5, 9.5, o.y); vec3 c = mix(vec3(.16, .1, .1), vec3(.82, .72, .52), k) * (.75 + .35 * step(.5, fract(o.y * 1.1 + .3 * n3(o)))); gl_FragColor = vec4(lit(c, w, .8), 1.); }` };
    for (const e of [-1, 1]) this.put(bone([[e * 2.4, 4, 0.4], [e * 5.2, 5.2, 0.2], [e * 6.4, 7.6, 1.2], [e * 5, 10.6, 3]], 1.15), horn, this.head), this.put(bone([[e * 3.4, 2.4, -1.4], [e * 6, 2.6, -2.4], [e * 7.6, 4.2, -2.8]], 0.7), horn, this.head);
  }
  // --- Its wings: the station's sails, on the station's girders
  sails() {
    const TIPS = [[6, 22], [17, 19], [25, 10.5], [24.5, -0.5], [15.5, -9.5]];
    this.wing.forEach((g, i) => {
      const e = i ? 1 : -1;
      const P = [], U = [], n = 10;
      const tip = ([x, y], k) => V(e * x * k, y * k, -2.4 * k * k * 2);
      for (let f = 0; f + 1 < TIPS.length; f++) for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {
        const pt = (u, v) => { const sag = 1 - 0.24 * Math.sin(u * Math.PI) * v ** 2; return tip(TIPS[f], v * sag).lerp(tip(TIPS[f + 1], v * sag), u); };
        for (const [p, q] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { const [u, v] = [(a + p) / n, 0.08 + 0.92 * ((b + q) / n)]; const w = pt(u, v); P.push(w.x, w.y, w.z), U.push(u * 4 + f * 7, v * 9); }
      }
      const s = new THREE.BufferGeometry();
      s.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)), s.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
      this.put(s, { side: THREE.DoubleSide, vertexShader: 'uniform float T; varying vec2 q; varying vec3 w; void main() { q = uv; vec3 p = position; p.z += .5 * sin(T * 6. + uv.y * 1.3 + uv.x) * uv.y / 9.; vec4 m = modelMatrix * vec4(p, 1.); w = m.xyz; gl_Position = projectionMatrix * viewMatrix * m; }',
        fragmentShader: `varying vec2 q; varying vec3 w; ${LIT} void main() { if (fbm(vec3(q * .8, ${i ? 5 : 2}.)) > .75 - .016 * q.y) discard; vec2 f = fract(q); float line = step(.92, max(f.x, f.y)) + step(max(1. - f.x, 1. - f.y), .0); float id = h1(vec3(floor(q), 3.)); vec3 c = mix(vec3(.62, .32, .07), vec3(.95, .6, .18), id); c = mix(c, vec3(.12, .14, .2), line); if (id > .86) c = vec3(.05, .05, .07); c = lit(c, w, .5) + c * .12; c += vec3(.12, .55, 1.) * line * step(.55, id) * glow * .5; gl_FragColor = vec4(c, 1.); }` }, g);
      const iron = this.set.keep(this.set.game.lambert({ color: 0x8a909c, emissive: 0x14181f, flatShading: true }));
      for (const [x, y] of TIPS) { const to = tip([x, y], 1.04), m = new THREE.Mesh(this.set.keep(new THREE.CylinderGeometry(0.1, 0.42, to.length(), 5)), iron); m.position.copy(to).multiplyScalar(0.5), m.quaternion.setFromUnitVectors(_up, to.normalize()), g.add(m); }
    });
  }
  // --- What it's got in its hand: what you'd carve a roast with, 24 m long. And what the other hand's got on the ends of it
  fork() {
    const { set } = this;
    const steel = set.keep(set.game.lambert({ color: 0xcfd8ea, emissive: 0x1c2a48, flatShading: true })), wood = set.keep(set.game.lambert({ color: 0x5a3018, flatShading: true })), gold = set.keep(set.game.lambert({ color: 0xe0a32c, emissive: 0x3a2404, flatShading: true }));
    const add = (to, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(set.keep(geo), m); o.position.set(x, y, z), to.add(o); return o; };
    const g = (this.tool = new THREE.Group());
    add(g, new THREE.CylinderGeometry(0.5, 0.62, 11, 7), wood, 0, -3.5), add(g, new THREE.CylinderGeometry(0.8, 0.8, 0.8, 8), gold, 0, 2.2), add(g, new THREE.CylinderGeometry(0.8, 0.5, 1.2, 8), gold, 0, -9.3), add(g, new THREE.CylinderGeometry(0.34, 0.5, 5, 7), steel, 0, 5);
    add(g, new THREE.BoxGeometry(4.6, 0.9, 0.8), steel, 0, 7.7);
    for (const e of [-1, 0, 1]) add(g, new THREE.CylinderGeometry(0.04, 0.42, e ? 7 : 8, 5), steel, e * 2, e ? 11.4 : 11.9);
    this.root.add(g);
    this.nails = Array.from({ length: 5 }, () => { const m = add(this.root, new THREE.ConeGeometry(0.42, 2.2, 5), steel); return m; });
  }

  // T: the clock; p: a pose (POSES, or between two of them); off: how much there is left of each half of the bun; to: where the giant is, for it to look at (or nothing: straight ahead); hurt: 0 to 1
  pose(T, p, { off = [1, 1], to = null, hurt = 0, glow = 1 } = {}) {
    const { u, body, head } = this;
    const breathe = Math.sin(T * 1.6);
    body.rotation.set(p.turn[0] + 0.015 * breathe, p.turn[1] + 0.03 * Math.sin(T * 0.7), p.turn[2] + 0.02 * Math.sin(T * 0.9), 'YXZ'), (body.position.y = HIP + 0.35 * breathe);
    head.rotation.set(p.nod[0] - p.turn[0] * 0.5, p.nod[1] - p.turn[1] * 0.7, p.nod[2], 'YXZ');
    (u.split.value = p.heart), (u.open.value = clamp(p.mouth + 0.03 * breathe)), (u.spread.value = p.bun), u.off.value.set(...off), (u.hurt.value = hurt), (u.glow.value = glow + 0.5 * p.heart);
    this.heart.scale.setScalar(1.7 + 0.9 * p.heart), (this.heart.position.z = mix(2.3, 3.9, p.heart));
    this.wing.forEach((g, i) => g.rotation.set(0.1, (i ? 1 : -1) * (0.5 - 0.45 * p.wings + 0.05 * Math.sin(T * 2.4)), (i ? 1 : -1) * (0.55 * p.wings - 0.2 + 0.05 * Math.sin(T * 2.4 + 1))));
    this.root.updateMatrixWorld(true);
    _inv.copy(this.root.matrixWorld).invert();
    this.eyes.forEach((m) => { const [side] = m.userData.at; if (to) { m.parent.worldToLocal(_v.copy(to)).sub(m.position).normalize(); m.quaternion.setFromUnitVectors(_z, _v.set(clamp(_v.x, -0.5, 0.5) + side * 0.5, clamp(_v.y, -0.5, 0.4), Math.max(0.6, _v.z)).normalize()); } else m.rotation.set(0.05, side, 0); m.rotateZ(Math.sign(side) * 0.5); });
    // --- everything that's links: two arms, a hand, a tail, a beard, and what's behind it
    let n = 0;
    const link = (a, b, r, f, square = 1) => { if (n >= N) return; _d.copy(b).sub(a); const long = _d.length(); _q.setFromUnitVectors(_up, _d.divideScalar(long || 1)), _m.compose(_c.copy(a).lerp(b, 0.5), _q, _s.set(r, long / 3.3, r * square)); const e = _m.elements, M = this.S.mats; M[0].setXYZW(n, e[0], e[1], e[2], some(n, 83)), M[1].setXYZW(n, e[4], e[5], e[6], 0), M[2].setXYZW(n, e[8], e[9], e[10], 0), M[3].setXYZW(n, e[12], e[13], e[14], f), n++; };
    const from = (g, x, y, z) => g.localToWorld(V(x, y, z)).applyMatrix4(_inv);
    const string = (a, b, c, many, r0, r1, f = 0) => { const pt = (k) => a.clone().multiplyScalar((1 - k) ** 2).addScaledVector(b, 2 * k * (1 - k)).addScaledVector(c, k * k); let last = a; for (let j = 1; j <= many; j++) { const q = pt(j / many); link(last, q, mix(r0, r1, (j - 0.5) / many), f * (j / many)), (last = q); } return last; };
    const hands = [p.R, p.L].map(([x, y, z], i) => V(x, HIP + y, z).add(V(0.4 * Math.sin(T * 1.1 + i), 0.5 * Math.sin(T * 1.3 + i * 2), 0.4 * Math.cos(T * 0.9 + i))));
    this.hands = hands;
    hands.forEach((h, i) => {
      const e = i ? 1 : -1;
      const s = from(body, e * 6.2, 14.6, 0);
      const el = s.clone().lerp(h, 0.5).add(V(e * 5.2, -4.2, -2.5)); // (its elbow)
      link(s.clone().add(V(-e * 1.6, 0.4, 0)), s.clone().add(V(e * 1.4, -0.4, 0)), 2.7, 0);
      const mid = s.clone().multiplyScalar(0.25).addScaledVector(el, 0.5).addScaledVector(h, 0.25);
      string(s, s.clone().lerp(el, 0.6), mid, 2, 2.25, 1.75), string(mid, el.clone().lerp(h, 0.42), h, 3, 1.75, 2.15);
      _d.copy(h).sub(mid).normalize();
      if (i) {
        // (a claw: five short ones, and what's on the ends of them)
        link(h.clone().addScaledVector(_d, -0.4), h.clone().addScaledVector(_d, 1.8), 2, 0.4);
        const f = _d.clone(), side = V().crossVectors(f, _up).normalize(), up = V().crossVectors(side, f);
        for (let k = 0; k < 5; k++) { const a = k === 4 ? -1.5 : (k - 1.5) * 0.62; const o = side.clone().multiplyScalar(Math.sin(a)).addScaledVector(up, k === 4 ? -0.75 : 0.55); const p0 = h.clone().addScaledVector(f, 1.5).addScaledVector(o, 1.3), p1 = p0.clone().addScaledVector(f, 1.9).addScaledVector(o, 1.1), p2 = p1.clone().addScaledVector(f, 1.9).addScaledVector(o, -0.7); link(p0, p1, 0.72, 0.6), link(p1, p2, 0.6, 0.8); const m = this.nails[k]; _d.copy(p2).sub(p1).addScaledVector(o, -0.8).normalize(), m.quaternion.setFromUnitVectors(_up, _d), m.position.copy(p2).addScaledVector(_d, 0.9); }
      } else {
        this.tool.position.copy(h), this.tool.quaternion.setFromUnitVectors(_up, _d.set(...p.point).normalize());
        const o = _d.clone(), out = V(e, 0, 0.4).addScaledVector(o, -o.dot(V(e, 0, 0.4))).normalize(), fwd = V().crossVectors(o, out);
        for (let k = 0; k < 4; k++) { const c = h.clone().addScaledVector(o, (k - 1.5) * 1.15); link(c.clone().addScaledVector(out, 1.1).addScaledVector(fwd, -0.9), c.clone().addScaledVector(out, 0.8).addScaledVector(fwd, 1.25), 0.66, 0.5); }
        link(h.clone().addScaledVector(out, 1.2).addScaledVector(o, -1.6), h.clone().addScaledVector(out, 1.2).addScaledVector(o, 1.6), 1.5, 0.3);
      }
    });
    // (it's got no legs. It's got the rest of the string: and you're all falling, so it's streaming up behind it)
    { let a = from(body, 0, 1.6, 0); const w = 0.5 * Math.sin(T * 1.2); const pts = [[0, -4.6, 0.4], [1 + w, -8.6, -0.8], [2.6 + w, -11.3, -4.6], [3 + 2 * w, -10.6, -9.6], [0.8 + 3 * w, -6.6, -13.4], [-2.6 + 3 * w, -0.6, -15.6], [-3.6 + 4 * w, 6.4, -17], [-1.6 + 4 * w, 13, -18.4], [1.4 + 5 * w, 19, -19.4]]; pts.forEach(([x, y, z], j) => { const b = V(x, HIP + y, z); link(a, b, mix(4.1, 0.9, (j / 8) ** 0.8), j / 9), (a = b); }); }
    for (let k = 0; k < 9; k++) {
      // its beard, round its mouth. (It comes up out of the way when that opens)
      const a = (k / 8 - 0.5) * 3.5, lift = p.mouth;
      const x = Math.sin(a), y = -Math.cos(a);
      const s = from(head, x * 2.5, -1.7 + y * 2.2, 3), long = 6.4 - 1.2 * Math.abs(k - 4) * 0.5;
      const e = from(head, x * (3 + 4.5 * lift) + 0.7 * Math.sin(T * 2 + k * 1.7), -1.7 + y * 2.4 - long * (1 - 0.75 * lift), 5 + 1.2 * Math.sin(T * 1.7 + k * 2.3) + 2 * lift);
      string(s, from(head, x * 3.6, -1.9 + y * 3, 6.4), e, 6, 0.62, 0.24, 1);
    }
    for (let k = 0; k < 6; k++) {
      // and out from behind it, looking for something to do
      const e = k % 2 ? 1 : -1, j = k >> 1;
      const s = from(body, e * 3.2, 4 + j * 3.6, -5);
      const c = V(e * (19 + 2.5 * j) + 2.5 * Math.sin(T * 0.9 + k * 2), HIP + 0.5 + j * 9 + 3 * Math.sin(T * 1.1 + k), -5 + 4 * Math.cos(T * 0.8 + k * 1.3));
      string(s, V(e * 10, HIP - 3 + j * 6 + 2 * Math.sin(T * 0.7 + k), -12), c, 13, 0.95, 0.3, 1);
    }
    for (; n < N; ) link(_far, _far, 0, 0);
    for (const a of this.S.mats) a.needsUpdate = true;
  }
}
// Where its body is: s up it, a round it (0's the front), k how far out
const TRUNK = `vec3 trunk(float s, float a, float k) { float r = 5.9 * (1. - pow(abs(s * 1.06 - .56) / .62, 3.4) * .62); r *= 1. - .2 * exp(-pow((s - .36) / .055, 2.)); r += .9 * exp(-pow((s - .72) / .2, 2.)); vec2 o = vec2(sin(a) * 1.06, cos(a) * .86) * r * k; return vec3(o.x, s * 18.2, o.y + .9 * sin(s * 3.4) + .5 * exp(-pow((s - .2) / .14, 2.))); }`;
const SHELL = `uniform float spread; vec3 shell(float s, float b, float e, float thick) { float a = e * mix(.6 + .36 * spread, 3.0, b); float ends = sqrt(max(0., 1. - pow(abs(s * 2. - 1.), 4.))); float lip = 1. - b; float k = 1.1 + (.42 * thick + .13) * ends + .2 * spread * lip * ends + .3 * smoothstep(.5, .84, s) * ends; vec3 p = trunk(mix(.05, .95, s), a, k); p.x += e * spread * (.4 + 1.5 * lip); return p; }`;
const [_v, _d, _c, _s, _up, _z, _far] = [V(), V(), V(), V(), V(0, 1, 0), V(0, 0, 1), V(0, -9999, 0)];
const [_q, _m, _inv] = [new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Matrix4()];
void soft;
