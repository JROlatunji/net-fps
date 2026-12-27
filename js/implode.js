// How one of the cult dies (the Groom, Dec 27): it goes into its own eye. All of it, as black as it was and the same light round the edge of it, is drawn into the white light it's got for a
// face, the nearest of it first and its hands and feet last; that's all there is left; it flashes; and it's gone.
// And it's alive while that happens (his, too): the blow knocks it back and bends it over, its arms fly out, and then it's clawing at its own face and kicking, all the way in. (Not a black hole: that was the first go, and he turned it down)
// Any of them, whatever they're made of (cultists.js, and the Kneelers in devoted.js): the bigger it is the longer it takes. leapslook.js has the only ones there are to kill, so far.
// All of it's worked out from how long ago it was. How long, how big and the noise of it are Claude's, NOT approved.
import * as THREE from 'three';
import { NECK, NOISE, SNAP, FACE, body, head } from './devoted.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const HURT = 0.44; // s that it only takes the blow, before it starts to go in, for the ones on all fours
export const SHUT = 0.78; // s from then till there's only its eye left
export const FLASH = 0.46; // s, and most of it's in the first third
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));

// t: 0 when it's hit, 1 when it's all gone in. eye: where its light is; axis: which way it's facing; far: how far off the furthest of it is
const PULL = `
  uniform vec2 res; uniform float t; uniform vec3 eye; uniform vec3 axis; uniform float far;
  vec3 drawn(vec3 w, out float k) {
    vec3 d = w - eye;
    float r = min(1., length(d) / far);
    k = clamp((t - .1 - .42 * r) / (.46 + .02 * r), 0., 1.);
    k = k * k * (1.6 - .6 * k);
    // (wrung a bit, as it goes)
    float a = 1.5 * k * k;
    d = d * cos(a) + cross(axis, d) * sin(a) + axis * dot(axis, d) * (1. - cos(a));
    return eye + d * (1. - k);
  }`;
// What it does about it. age: s since it was hit (slower, the bigger it is); base: what it bends about; stem: from there to its eye; bow: which way it's bent, and how far
const REACT = `
  uniform float age; uniform vec3 base; uniform vec3 stem; uniform vec4 bow;
  vec3 rot(vec3 d, vec3 x, float a) { return d * cos(a) + cross(x, d) * sin(a) + x * dot(x, d) * (1. - cos(a)); }
  // (at: whatever it's fixed to, that it bends with)
  float bent(vec3 at) { return bow.w * clamp(dot(at - base, stem) / dot(stem, stem), 0., 1.); }`;
// (an arm: flung wide by it, and then both hands to its own face, and shaking. A leg: kicking. A knife: dropped)
const LIMBS = `
  attribute vec4 limb; attribute vec3 tip;
  void alive(inout vec3 p, inout vec3 n) {
    vec3 at = p;
    if (limb.w > .5) {
      at = limb.xyz;
      vec3 d = p - at, a = tip - at;
      float l = min(1.3, length(d) / length(a)), seed = at.x * 31. + at.y * 17. + at.z * 7., side = at.x < 0. ? -1. : 1.;
      if (limb.w < 1.5) {
        vec3 e = normalize(base + stem - at), x = cross(normalize(a), e);
        float s = length(x), r = atan(s, dot(normalize(a), e)); x = s > .05 ? x / s : vec3(1., 0., 0.);
        r *= (.8 * smoothstep(.17, .42, age) - .55 * smoothstep(0., .08, age) * (1. - smoothstep(.13, .34, age))) * (.75 + .25 * min(l, 1.));
        d = rot(d, x, r); n = rot(n, x, r);
        x = normalize(vec3(.5, .6 * side, .6)); r = smoothstep(.02, .2, age) * (.62 + .3 * min(1., age)) * l * (.7 * sin(age * 21. + seed) + .3 * sin(age * 34. + seed * 2.));
        d = rot(d, x, r); n = rot(n, x, r);
      } else if (limb.w < 2.5) {
        float r = smoothstep(0., .1, age) * l * (.85 * sin(age * 18. + seed) - .15);
        d = rot(d, vec3(1., 0., 0.), r); n = rot(n, vec3(1., 0., 0.), r);
      } else {
        d = rot(d, normalize(vec3(.3, .2, 1.)), -4.5 * age * age); d += vec3(.7 * age, -1.1 * age * age, .5 * age);
      }
      p = at + d;
    }
    float r = bent(at);
    p = base + rot(p - base, bow.xyz, r); n = rot(n, bow.xyz, r);
  }`;
const VERT = (out) => `
  attribute vec3 sm; attribute float fade; uniform mat4 pose; uniform vec2 gait; uniform float froze;
  varying vec3 vN; varying vec3 vP; varying vec3 vL; varying float vF; varying vec2 vU; ${PULL} ${REACT} ${LIMBS}
  void main() {
    vec3 p = position;
    // (on all fours: how its legs were, when it was hit. leapsswarm.js)
    float low = clamp((.86 - p.y) / .86, 0., 1.) * gait.x;
    float ph = froze * 13. + gait.y * 50. + (p.z > 0. ? 0. : 2.6) + sign(p.x) * .5;
    p.z += low * .42 * sin(ph);
    p.y += low * .3 * max(0., cos(ph));
    vL = p + gait.y * 9.; vU = uv;
    vec3 n = length(sm) > .0001 ? sm : normal;
    alive(p, n);
    n = normalize(mat3(pose) * n);
    vec4 w = pose * vec4(p, 1.);
    w.xyz += n * length(pose[0].xyz) * ${out};
    float k; w.xyz = drawn(w.xyz, k);
    vec4 v = viewMatrix * w;
    vP = v.xyz; vN = mat3(viewMatrix) * n; vF = max(fade, k * .5);
    gl_Position = projectionMatrix * v;
    ${SNAP}
  }`;
// What each of them bends about, when it's hit: its hips, or its hem
const BASE = { runner: [0, 0.92, -0.6], kneeler: [0, 0.36, -0.3], bearer: [0, 1.02, -0.05], watcher: [0, 0, -0.5], chorister: [0, 0, 0], carver: [0, 1.75, 0], starer: [0, 2.5, 0], choirmaster: [0, 0.4, 0] };

// A Kneeler, in one piece, made of the same as the rest of them (devoted.js draws them all in one go, and its head separately)
function kneeler() {
  const parts = [body(), head().translate(...NECK)].map((o) => {
    const g = new THREE.BufferGeometry();
    const { position, sm, fade } = o.attributes;
    const n = position.count;
    g.setAttribute('position', position), g.setAttribute('sm', sm);
    g.setAttribute('fade', new THREE.Float32BufferAttribute(Float32Array.from({ length: n }, (_, i) => fade.getX(i)), 1));
    // (its arms, by what goes up when it reaches)
    const arm = (i) => (fade.getY(i) > 0 ? Math.sign(position.getX(i)) : 0);
    g.setAttribute('limb', new THREE.Float32BufferAttribute(Array.from({ length: n }, (_, i) => [arm(i) * 0.28, 1.32, -0.14, Math.abs(arm(i))]).flat(), 4));
    g.setAttribute('tip', new THREE.Float32BufferAttribute(Array.from({ length: n }, (_, i) => [arm(i) * 0.42, 1.72, 0.5]).flat(), 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
    g.computeVertexNormals();
    return g;
  });
  const dark = mergeGeometries(parts);
  return { geo: { dark, shell: dark }, lights: [[FACE.clone().add(NECK), 1.15, false]] };
}

export class Implosions {
  // cult: a Cult; root: what to put them in; ready: how many there'll be room for from the start
  constructor(cult, root, ready = 0) {
    Object.assign(this, { cult, root, all: [], shapes: new Map() });
    this.add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    this.quad = new THREE.PlaneGeometry(1, 1);
    for (let i = 0; i < ready; i++) this.make('runner').warm = 2; // (drawn, with nothing to see, so the first one to die doesn't hold everything up)
  }

  shape(kind) {
    if (this.shapes.has(kind)) return this.shapes.get(kind);
    const { geo, lights } = kind === 'kneeler' ? kneeler() : this.cult.shape(kind);
    const all = geo.dark.attributes.position;
    const box = new THREE.Box3().setFromBufferAttribute(all);
    const eye = lights.reduce((a, b) => (b[1] > a[1] ? b : a));
    let reach = 0;
    for (let i = 0; i < all.count; i++) reach = Math.max(reach, _p.fromBufferAttribute(all, i).distanceTo(eye[0]));
    // its lights, each a square of its own
    const g = mergeGeometries(lights.map((l) => {
      const [at, size, dim] = l;
      const q = new THREE.PlaneGeometry(1, 1);
      q.setAttribute('at', new THREE.Float32BufferAttribute([0, 1, 2, 3].flatMap(() => [...at]), 3));
      q.setAttribute('big', new THREE.Float32BufferAttribute([0, 1, 2, 3].flatMap(() => [size, dim ? 0.4 : 1, l === eye ? 1 : 0]), 3));
      return q;
    }));
    const made = { geo, lights: g, mid: box.getCenter(V(0, 0, 0)), far: box.getSize(V(0, 0, 0)).length() / 2, eye: eye[0].clone(), big: eye[1], reach };
    this.shapes.set(kind, made);
    return made;
  }

  make(kind) {
    const S = this.shape(kind);
    const { cult, add } = this;
    const u = { res: cult.res, time: cult.time, t: { value: 0 }, pose: { value: new THREE.Matrix4() }, eye: { value: V(0, -9999, 0) }, axis: { value: V(0, 1, 0) }, far: { value: 1 }, gait: { value: new THREE.Vector2() }, froze: { value: 0 }, full: { value: 1 }, age: { value: 0 }, base: { value: V(...BASE[kind]) }, stem: { value: S.eye.clone().sub(V(...BASE[kind])) }, bow: { value: new THREE.Vector4(-1, 0, 0, 0) }, wide: { value: 1 }, flash: { value: -1 }, map: { value: cult.flare } };
    const root = new THREE.Group();
    const put = (geo, material, order) => {
      const m = new THREE.Mesh(geo, material);
      (m.frustumCulled = false), (m.renderOrder = order), (m.userData.moves = true);
      root.add(m);
      return m;
    };
    const mat = (o, vertexShader, fragmentShader) => new THREE.ShaderMaterial({ uniforms: u, ...o, vertexShader, fragmentShader });
    // it, whatever it's made of
    const flesh = Object.entries(S.geo).map(([k, g]) => {
      if (cult.frag[k]) return put(g, mat(cult.frag[k][0], VERT(cult.frag[k][1]), cult.frag[k][2]), k === 'dark' ? 0 : 2);
      const c = cult[k];
      return put(g, mat({ side: THREE.DoubleSide, transparent: c.transparent, depthWrite: c.depthWrite }, VERT('0.'), `void main() { gl_FragColor = vec4(${c.color.toArray().map((v) => v.toFixed(3)).join()}, ${c.opacity.toFixed(2)}); }`), 2);
    });
    // its eye: it takes the rest of it in, and it's all that's left. (Any other lights it had go in as well)
    const lights = put(S.lights, mat(add, `
      attribute vec3 at; attribute vec3 big; uniform mat4 pose; uniform float full; varying vec2 vU; varying float vA; ${PULL} ${REACT}
      void main() {
        float k; vec4 w = pose * vec4(base + rot(at - base, bow.xyz, bent(at)), 1.);
        // (you only ever saw it from in front. Now it burns through whatever's left of its head, wherever you are)
        float on = max(smoothstep(-.35, .3, dot(normalize(mat3(pose) * vec3(0., 0., 1.)), normalize(cameraPosition - w.xyz))), smoothstep(.0, .16, t));
        w.xyz = drawn(w.xyz, k);
        vec4 c = viewMatrix * w;
        c.xy += position.xy * big.x * length(pose[0].xyz) * on * mix(1. - k, full, big.z); c.xyz += normalize(-c.xyz) * min(-c.z * .4, .15 + big.z * big.x * length(pose[0].xyz) * .5 * smoothstep(.0, .16, t));
        vU = uv; vA = big.y; gl_Position = projectionMatrix * c;
      }`, 'uniform sampler2D map; varying vec2 vU; varying float vA; void main() { gl_FragColor = vec4(texture2D(map, vU).rgb * vA, 1.); }'), 5);
    // and the flash. flash: 0 to 1
    const flash = put(this.quad, mat(add, `uniform float flash; uniform float wide; varying vec2 vU; ${PULL}
      void main() { vec4 c = viewMatrix * vec4(eye, 1.); float near = min(wide * .4, -c.z * .6); c.xyz *= 1. + near / c.z; c.xy += position.xy * wide * (1. + near / (c.z - near)) * pow(max(0., 1. - flash), 1.3); vU = uv; gl_Position = projectionMatrix * c; }`,
      `uniform sampler2D map; uniform float flash; varying vec2 vU;
      void main() { vec2 p = vU * 2. - 1.; float r = length(p); gl_FragColor = vec4(texture2D(map, vU).rgb * (2.4 - 1.2 * flash) + vec3(.2, .55, .75) * pow(max(0., 1. - r), 2.) * (1. - flash), 1.); }`), 7);
    const o = { kind, S, u, root, flesh, lights, flash, on: false, warm: 0, at: V(0, 0, 0), v: V(0, 0, 0) };
    root.visible = false, (root.userData.moves = true);
    this.root.add(root), this.all.push(o);
    return o;
  }

  // One of them's killed. pose: a Matrix4, just how it was; gait, id: as the swarm had it; v: which way it's knocked, m/s
  // Gives you { at, k: how bright it is (for a light), age, slow }
  go(kind, pose, { gait = 0, id = 0.5, v = null, at = 0 } = {}) {
    const o = this.all.find((q) => q.kind === kind && !q.on) ?? this.make(kind);
    const { u, S } = o;
    const size = pose.getMaxScaleOnAxis();
    const far = S.far * size;
    Object.assign(o, { on: true, warm: 0, age: at, from: pose.clone(), far, slow: Math.max(0.9, Math.min(1.9, Math.sqrt(far / 1.35))), k: 0 });
    o.v.set(0, 0, 0);
    if (v) o.v.copy(v);
    // (bent over the way it was knocked: hit in the face, its head goes up and back)
    const { x, y, z } = _p.set(-1, 0, 0).multiplyScalar(0.35).add(_n.copy(u.stem.value).normalize().cross(_w.copy(o.v).setY(0).normalize().transformDirection(_m.copy(pose).invert()))).normalize();
    o.bow = V(x, y, z);
    o.side = V(0, 0, 0).copy(u.stem.value).normalize().cross(o.bow).normalize();
    u.far.value = S.reach * size, (u.wide.value = Math.max(S.big * size * 5.5, far * 5)), u.gait.value.set(gait, id), (u.froze.value = this.cult.time.value);
    u.axis.value.set(0, 0, 1).transformDirection(pose);
    this.set(o);
    return o;
  }

  set(o) {
    const { u } = o;
    const s = (HURT + SHUT) * o.slow;
    const t = clamp((o.age - HURT * o.slow) / (SHUT * o.slow));
    const a = (u.age.value = o.age / o.slow);
    u.bow.value.w = soft(a / 0.1) * ((0.5 + 0.5 * Math.exp(-7 * Math.max(0, a - 0.1))) * (o.kind === 'runner' ? 0.62 * (1 - 0.95 * soft((a - 0.15) / 0.3)) : 1) + 0.2 * Math.sin(a * 24) * (1 - soft(t / 0.6))); // (the ones on all fours are knocked up off their hands, and come down again: their eye stays where you can see it)
    const gone = (1 - Math.exp(-5 * o.age)) / 5;
    u.pose.value.copy(o.from).premultiply(_m.makeTranslation(o.v.x * gone, o.v.y * gone, o.v.z * gone));
    // (and from side to side with it, wrenching at whatever's got it)
    _n.copy(o.bow).addScaledVector(o.side, 0.85 * soft((a - 0.08) / 0.12) * Math.sin(a * 15 + 0.6) * (1 - soft(t / 0.7))).normalize();
    u.bow.value.set(_n.x, _n.y, _n.z, u.bow.value.w);
    u.t.value = t;
    o.at.copy(u.stem.value).applyAxisAngle(_n, u.bow.value.w).add(u.base.value).applyMatrix4(u.pose.value);
    // (it swells as it all goes in, and shakes; and it draws itself in, before it goes)
    u.eye.value.copy(o.at);
    u.full.value = (1 + 0.5 * Math.exp(-9 * a) * soft(a / 0.04) + 0.45 * soft((t - 0.1) / 0.7) + 0.07 * Math.sin(o.age * 75) * soft(t * 2)) * (1 - 0.45 * soft((t - 0.86) / 0.14));
    const f = (o.age - s) / (FLASH * Math.sqrt(o.slow));
    u.flash.value = clamp(f);
    for (const m of o.flesh) m.visible = t < 1;
    o.lights.visible = t < 1, (o.flash.visible = f >= 0 && f < 1);
    o.k = f >= 0 ? 5 * (1 - clamp(f)) ** 2 : 0.3 + 0.5 * soft(t);
    o.root.visible = o.on = f < 1;
  }

  update(dt) {
    for (const o of this.all) {
      if (o.on) (o.age += dt), this.set(o);
      else if (o.warm > 0) (o.root.visible = true), o.warm--;
      else o.root.visible = false;
    }
  }
  dispose() {
    const own = new Set([this.quad, ...[...this.shapes].flatMap(([k, s]) => (k === 'kneeler' ? [s.lights, s.geo.dark] : [s.lights]))]);
    for (const g of own) g.dispose();
    for (const o of this.all) for (const m of [...o.flesh, o.lights, o.flash]) m.material.dispose();
  }
}

// The noise of it: all of it drawn in, higher and louder till it's cut off; and one small, bright knock. t: when, by ctx's clock; slow: as go() has it
export function gulp(ctx, out, t, level, slow = 1) {
  if (level < 0.01) return;
  const shut = t + (HURT + SHUT) * slow;
  const node = (type, f0, f1, peak, end = shut, start = t) => {
    const o = Object.assign(ctx.createOscillator(), { type });
    const g = ctx.createGain();
    o.frequency.setValueAtTime(f0, start), o.frequency.exponentialRampToValueAtTime(f1, end);
    o.connect(g).connect(out);
    o.start(start), o.stop(end + 0.03);
    o.onended = () => g.disconnect();
    return [g.gain, peak * level];
  };
  for (const [type, f0, f1, peak] of [['sine', 210, 34, 0.5], ['triangle', 70, 640, 0.16], ['sine', 73, 655, 0.16]]) {
    const [g, p] = node(type, f0, f1, peak);
    g.setValueAtTime(0.0001, t), g.exponentialRampToValueAtTime(p, shut - 0.04), g.linearRampToValueAtTime(0, shut);
  }
  const pop = shut;
  for (const [type, f0, f1, peak, s] of [['sine', 150, 38, 0.8, 0.32], ['sine', 1870, 1240, 0.13, 0.4], ['sine', 2790, 1900, 0.07, 0.3]]) {
    const [g, p] = node(type, f0, f1, peak, pop + s, pop);
    g.setValueAtTime(p, pop), g.exponentialRampToValueAtTime(0.0001, pop + s);
  }
}
const _m = new THREE.Matrix4();
const [_p, _n, _w] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
