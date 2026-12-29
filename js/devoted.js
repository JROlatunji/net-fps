// The Devoted (docs/level-3.md): the hotdog cult. What lives out in the dark, and has started worshipping the cake. Kneelers, all of them so far, drawn in one go
// however many there are: pure black, no light on them; one white light for a face; and the rest of them coming apart into pale blue, and drifting off.
// The look's the Groom's (Dec 26: “not black enough”, the Taken, and nothing white on them). scripts/concept/level-3 is where it was worked out.

import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
export const NECK = V(0, 1.5, -0.12); // what its head turns on
const HIP = V(0, 0.36, -0.3); // and what it goes down on its face about
export const DOWN = 1.42; // how far it goes over, all the way down
export const UP = 0.78; // and how much taller it is stood up (bow: less than nothing), with its robe all the way down to the floor

// Part of a body: rings along a line, r across. fade: how far gone each ring is (0 all there, 1 nothing but light); arm: how much of the lift of its arms it gets
class Shape {
  constructor() {
    Object.assign(this, { p: [], s: [], f: [] });
  }
  loft(pts, r, n, fade = null, arm = null, fold = null) {
    let up = V(0, 0, 1);
    const rings = pts.map((p, i) => {
      const t = (pts[i + 1] ?? p).clone().sub(pts[i - 1] ?? p).normalize();
      if (Math.abs(t.dot(up)) > 0.95) up = Math.abs(t.y) > 0.9 ? V(0, 0, 1) : V(0, 1, 0);
      const side = t.clone().cross(up).normalize();
      up = side.clone().cross(t).normalize();
      const [a, b] = [r[i]].flat().length > 1 ? r[i] : [r[i], r[i]];
      return Array.from({ length: n }, (_, k) => p.clone().addScaledVector(side, Math.cos((k / n) * 6.283) * a).addScaledVector(up, Math.sin((k / n) * 6.283) * b));
    });
    const put = (i, k) => {
      const v = k === null ? pts[i] : rings[i][k % n];
      this.p.push(v.x, v.y, v.z);
      const d = k === null ? V(0, 0, 0) : v.clone().sub(pts[i]).normalize();
      this.s.push(d.x, d.y, d.z);
      this.f.push(fade?.[i] ?? 0, arm?.[i] ?? 0, fold?.[i] ?? 0);
    };
    for (let i = 0; i + 1 < pts.length; i++) for (let k = 0; k < n; k++) put(i, k), put(i + 1, k), put(i, k + 1), put(i, k + 1), put(i + 1, k), put(i + 1, k + 1);
    for (const i of [0, pts.length - 1]) for (let k = 0; k < n; k++) put(i, null), put(i, k + (i ? 1 : 0)), put(i, k + (i ? 0 : 1));
    return this;
  }
  geometry() {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('sm', new THREE.Float32BufferAttribute(this.s, 3));
    g.setAttribute('fade', new THREE.Float32BufferAttribute(this.f, 3));
    return g;
  }
}

// Sat back on its heels, its arms out for it
// (far: the same shape with next to nothing in it, for the ones at the back)
export function body(far = false) {
  const o = new Shape();
  o.loft([V(0, 0.24, -0.36), V(0, 0.6, -0.26), V(0, 0.98, -0.12), V(0, 1.26, -0.14), V(0, 1.44, -0.17), V(0, 1.62, -0.13)], [[0.25, 0.18], [0.15, 0.12], [0.24, 0.17], [0.29, 0.16], [0.09, 0.08], [0.07, 0.07]], far ? 4 : 6, null, null, [0, 0.55, 1, 1, 1, 1]);
  for (const s of [-1, 1]) {
    o.loft([V(s * 0.17, 0.36, -0.34), V(s * 0.3, 0.12, 0.34), V(s * 0.24, 0.08, -0.5), V(s * 0.28, 0.05, -0.74)], [0.13, 0.1, 0.08, 0.05], far ? 3 : 5, [0, 0, 0.45, 0.9]);
    // (long arms, and too many joints' worth of reach)
    const wrist = V(s * 0.42, 1.72, 0.5);
    o.loft([V(s * 0.28, 1.32, -0.14), V(s * 0.56, 1.16, 0.14), V(s * 0.5, 1.46, 0.34), wrist], [0.085, 0.07, 0.055, 0.04], far ? 3 : 5, [0, 0, 0.25, 0.6], [0, 0.2, 0.6, 1], [1, 1, 1, 1]);
    if (far) o.loft([wrist, wrist.clone().add(V(0, 0.32, 0.04))], [[0.13, 0.03], [0.09, 0.02]], 3, [0.6, 0.9], [1, 1.1], [1, 1]);
    else for (let k = 0; k < 4; k++) {
      const a = (k - 1.5) * 0.09;
      o.loft([wrist, wrist.clone().add(V(a * 0.9, 0.14, 0.03)), wrist.clone().add(V(a * 1.9, 0.33 - Math.abs(k - 1.5) * 0.04, 0.02 + 0.06 * (k % 2)))], [0.035, 0.024, 0.008], 3, [0.6, 0.8, 1], [1, 1.05, 1.15], [1, 1, 1]);
    }
  }
  return o.geometry();
}
// Its head: a black hood, and where the light is there's nothing. (About its neck)
export function head() {
  const s = 0.46;
  const at = (x, y, z) => V(x * s, y * s + 0.32, z * s + 0.04);
  const o = new Shape();
  o.loft([at(0, -0.62, -0.12), at(0, -0.38, -0.06), at(0, 0.05, -0.08), at(0, 0.42, -0.16), at(0, 0.86, -0.4)], [0.18, 0.36, 0.46, 0.36, 0.05].map((r) => r * s), 7);
  for (const x of [-1, 1]) o.loft([at(x * 0.3, -0.52, 0.1), at(x * 0.42, -0.05, 0.3), at(x * 0.2, 0.42, 0.26)], [0.06, 0.1, 0.03].map((r) => r * s), 4);
  return o.geometry();
}
export const FACE = V(0, 0.33, 0.24); // (its light, from its neck)

export const SNAP = 'if (gl_Position.w > 0.) { vec2 g = res * .5; gl_Position.xy = floor(gl_Position.xy / gl_Position.w * g + .5) / g * gl_Position.w; }';
export const NOISE = `
  float h(vec3 p) { return fract(sin(dot(p, vec3(12.98, 78.23, 37.72))) * 43758.54); }
  float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float drift(vec3 p) { return n3(p * vec3(5., 2.4, 5.) - vec3(0., time * 1.1, 0.)) * .65 + n3(p * vec3(13., 6., 13.) - vec3(0., time * 2.3, 0.)) * .35; }`;
const VERT = (out) => `
  attribute vec3 sm; attribute vec3 fade; attribute vec3 who; uniform vec2 res; uniform float time;
  varying vec3 vN; varying vec3 vP; varying vec3 vL; varying float vF;
  void main() {
    vec3 p = position;
    p.y += fade.y * (who.x * .42 + .05 * sin(time * 1.3 + who.y * 40.));
    p.z += fade.y * (who.x * .12 + .04 * sin(time * .9 + who.y * 23.));
    vL = p + who.y * 9.;
    // down on its face: everything above its hips goes over, and its arms go out along the ground
    vec3 q = sm;
    if (who.z < 0.) { float k = smoothstep(.06, .55, position.y); p.y -= who.z * ${UP.toFixed(2)} * k; p.z = mix(p.z, p.z * .45 - .05, -who.z * (1. - k)); p.x *= 1. + .25 * who.z * (1. - k); vL.y += k * who.z * .3; }
    if (fade.z > 0. && who.z > .001) {
      p.y += fade.y * who.z * .3;
      float a = who.z * fade.z * ${DOWN.toFixed(3)};
      float c = cos(a), s = sin(a);
      p -= vec3(0., ${HIP.y.toFixed(2)}, ${HIP.z.toFixed(2)});
      p.yz = vec2(p.y * c - p.z * s, p.y * s + p.z * c);
      p += vec3(0., ${HIP.y.toFixed(2)}, ${HIP.z.toFixed(2)});
      q.yz = vec2(sm.y * c - sm.z * s, sm.y * s + sm.z * c);
      p.y = max(p.y, .03);
    }
    mat4 m = modelMatrix * instanceMatrix;
    vec3 n = length(q) > .001 ? normalize(mat3(m) * q) : vec3(0., 1., 0.);
    vec4 w = m * vec4(p, 1.);
    w.xyz += n * length(m[0].xyz) * ${out};
    vec4 v = viewMatrix * w;
    vP = v.xyz; vN = mat3(viewMatrix) * n; vF = fade.x;
    gl_Position = projectionMatrix * v;
    ${SNAP}
  }`;
const VARY = 'uniform float time; varying vec3 vN; varying vec3 vP; varying vec3 vL; varying float vF;';

// The light, and a puff of icing sugar: both from the concept pictures, a few steps of brightness and no more
function dots(n, f) {
  const c = Object.assign(document.createElement('canvas'), { width: n, height: n });
  const g = c.getContext('2d');
  const d = g.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) d.data.set(f(((x + 0.5) / n) * 2 - 1, ((y + 0.5) / n) * 2 - 1), (y * n + x) * 4);
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
export const flare = () => dots(64, (x, y) => {
  const R = Math.hypot(x, y);
  let v = Math.max(0, 1 - R * 1.9) ** 3 + Math.max(0, 0.05 - Math.abs(y)) * 15 * Math.max(0, 1 - Math.abs(x)) ** 1.3 + Math.max(0, 0.04 - Math.abs(x)) * 9 * Math.max(0, 1 - Math.abs(y) * 1.6);
  if (R < 0.17) v = 1.3;
  v = Math.floor(v * 7) / 7;
  return [Math.min(255, 293 * v * v), Math.min(255, 257 * v), Math.min(255, 300 * v), 255];
});
export const puff = (k = 0) => dots(32, (x, y) => {
  const a = 3 + k * 7;
  const q = 0.5 + 0.25 * Math.sin(x * 7 + a + 2.4 * Math.sin(y * 3 + a)) + 0.25 * Math.sin(y * 9 - x * 5 + a * 1.7 + 2 * Math.sin(x * 4));
  let v = Math.max(0, (1 - Math.hypot(x * 1.25, y)) * 1.5) * Math.max(0, q - 0.28) * 1.7;
  v = Math.floor(Math.min(1, v) * 4) / 4;
  return [150 * v, 215 * v, 240 * v, 255];
});

const PUFFS = 5; // each
const FINE = 40; // how many of the nearest have fingers,
const SHELLS = 56; // how many of the nearest have the ragged glow round them,
const SMOKING = 50; // and how many have the smoke coming off them
export class Devoted {
  // n: how many, at most
  constructor(game, n) {
    this.n = n;
    this.root = new THREE.Group();
    this.time = { value: 0 };
    const { res } = game.ps1;
    const { time } = this;
    const uniforms = { res, time };
    const dark = new THREE.ShaderMaterial({ uniforms, side: THREE.DoubleSide, vertexShader: VERT('0.'), fragmentShader: `${VARY}${NOISE}
      vec3 glow(float a) { return a < .34 ? vec3(0.) : a < .5 ? vec3(.006,.06,.13) : a < .66 ? vec3(.04,.25,.42) : a < .86 ? vec3(.1,.42,.6) : vec3(.24,.66,.82); }
      void main() {
        float f = 1. - abs(dot(normalize(vN), normalize(-vP)));
        float q = drift(vL);
        if (q < (vF - .35) * .78) discard;
        vec3 g = normalize(cross(dFdx(vP), dFdy(vP)));
        float edge = smoothstep(.55, 1., f) * .8 + (q - .5) * .5;
        float gone = vF * (.62 + .5 * abs(g.y) + .25 * abs(g.x)) + (q - .5) * .95 * min(1., vF * 3.);
        gl_FragColor = vec4(glow(max(f > .6 ? edge : 0., vF > .01 ? gone : 0.)), 1.);
      }` });
    const shell = new THREE.ShaderMaterial({ uniforms, side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: VERT('(.02 + .07 * fract(sin(dot(floor(position * 9.), vec3(12.9, 78.2, 37.7))) * 43758.5))'), fragmentShader: `${VARY}${NOISE}
      void main() {
        float q = drift(vL + 3.);
        float t = .5 + .13 * sin(vL.y * 4. + vL.x * 3.);
        if (q < t) discard;
        gl_FragColor = vec4(q > t + .22 ? vec3(.16,.5,.66) : q > t + .09 ? vec3(.05,.24,.36) : vec3(.01,.06,.11), 1.);
      }` });
    // turned to face you, wherever you are. (The light only shows from in front)
    const face = new THREE.ShaderMaterial({ uniforms: { res, map: { value: flare() }, blaze: (this.blaze = { value: 1 }), first: (this.first = { value: 1 }) }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `
      uniform float blaze; uniform float first; varying vec2 vU;
      void main() {
        mat4 m = modelViewMatrix * instanceMatrix;
        vec4 c = m * vec4(${FACE.x.toFixed(2)}, ${FACE.y.toFixed(2)}, ${FACE.z.toFixed(2)}, 1.);
        float on = smoothstep(-.12, .35, dot(normalize(mat3(m) * vec3(0., 0., 1.)), normalize(-c.xyz)));
        c.xy += position.xy * 1.15 * length(m[0].xyz) * on * (gl_InstanceID == 0 ? blaze * first : blaze); // (first: only the nearest)
        c.xyz += normalize(-c.xyz) * .12 * length(m[0].xyz);
        vU = uv; gl_Position = projectionMatrix * c;
      }`, fragmentShader: 'uniform sampler2D map; varying vec2 vU; void main() { gl_FragColor = vec4(texture2D(map, vU).rgb, 1.); }' });
    const sugar = new THREE.ShaderMaterial({ uniforms: { res, time, map: { value: puff() } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `
      attribute vec4 from; uniform vec2 res; uniform float time; varying vec2 vU; varying float vA;
      void main() {
        float t = fract(time * (.22 + .12 * from.w) + from.w * 7.3);
        float big = length(instanceMatrix[0].xyz);
        vec4 c = viewMatrix * modelMatrix * instanceMatrix * vec4(from.xyz + vec3(.12 * sin(from.w * 50. + time), t * .85, -.25 * t), 1.);
        c.xy += position.xy * vec2(.3 + .4 * t, .7 + .7 * t) * big;
        vU = uv; vA = min(1., t * 5.) * (1. - t); gl_Position = projectionMatrix * c;
      }`, fragmentShader: 'uniform sampler2D map; varying vec2 vU; varying float vA; void main() { gl_FragColor = vec4(vec3(.42, .74, .88) * floor(texture2D(map, vU).b * vA * 6.) / 6., 1.); }' });
    // (who: [how far up its arms are, a number of its own, how far down on its face it is])
    const who = (this.who = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3));
    const make = (geo, material, count = n) => {
      const m = new THREE.InstancedMesh(geo, material, count);
      m.frustumCulled = false;
      this.root.add(m);
      return m;
    };
    const [b, h] = [body(), head()];
    b.setAttribute('who', who), h.setAttribute('who', who);
    const quad = () => new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1));
    this.bodies = [make(b, dark, Math.min(n, FINE)), make(b, shell, Math.min(n, SHELLS))];
    // (the rest of them)
    this.rest = Math.max(1, n - FINE);
    const l = body(true);
    this.who2 = new THREE.InstancedBufferAttribute(new Float32Array(this.rest * 3), 3);
    l.setAttribute('who', this.who2);
    this.crowd = make(l, dark, this.rest);
    this.heads = [make(h, dark), make(h, shell, Math.min(n, SHELLS)), make(quad(), face)];
    const from = new Float32Array(n * PUFFS * 4);
    const spots = [[0, 1.5, -0.2], [0.42, 1.9, 0.5], [-0.42, 1.9, 0.5], [0, 1.95, -0.1], [0.26, 0.2, -0.6]];
    for (let i = 0; i < n * PUFFS; i++) from.set([...spots[i % PUFFS], some(i, 5)], i * 4);
    this.sugar = make(quad().setAttribute('from', new THREE.InstancedBufferAttribute(from, 4)), sugar, Math.min(n, SMOKING) * PUFFS);
    this.heads[2].renderOrder = 6; // (over anything else that glows)
    for (const m of [...this.bodies, this.crowd, ...this.heads, this.sugar]) m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.list = [];
  }

  // Everybody who's there: [{ x, y, z, yaw, tilt (which way the hull slopes under it), look: the way its head's turned (a Quaternion, in the world's terms), reach, bow (0 to 1: how far down on its face) }]. The nearest get the most: a crowd of them a long way off is only light
  draw(all, time, eye) {
    this.time.value = time;
    const list = eye ? all.map((o) => ((o.far = (o.x - eye.x) ** 2 + (o.y - eye.y) ** 2 + (o.z - eye.z) ** 2), o)).sort((a, b) => a.far - b.far) : all;
    const n = Math.min(this.n, list.length);
    for (let i = 0; i < n; i++) {
      const o = list[i];
      const big = _one.setScalar(o.size ?? 1);
      _q.setFromEuler(_e.set(0, o.yaw, o.tilt ?? 0, 'ZYX'));
      _m.compose(_p.set(o.x, o.y, o.z), _q, big);
      if (i < FINE) this.bodies[0].setMatrixAt(i, _m);
      else this.crowd.setMatrixAt(i - FINE, _m), this.who2.setXYZ(i - FINE, o.reach ?? 0, o.id ?? 0.5, o.bow ?? 0);
      if (i < SHELLS) this.bodies[1].setMatrixAt(i, _m);
      if (i < SMOKING) for (let k = 0; k < PUFFS; k++) this.sugar.setMatrixAt(i * PUFFS + k, _m);
      const bow = o.bow ?? 0;
      _p.copy(NECK).sub(HIP).applyAxisAngle(_x, Math.max(0, bow) * DOWN).add(HIP), (_p.y += Math.max(0, -bow) * UP);
      _h.compose(_p.applyMatrix4(_m), o.look, big);
      this.heads.forEach((h, k) => (k !== 1 || i < SHELLS) && h.setMatrixAt(i, _h));
      this.who.setXYZ(i, o.reach ?? 0, o.id ?? some(i), bow);
    }
    this.who.needsUpdate = true;
    for (const m of [...this.bodies, ...this.heads]) (m.count = n), (m.instanceMatrix.needsUpdate = true);
    this.bodies[0].count = Math.min(n, FINE), (this.crowd.count = Math.max(0, n - FINE)), (this.crowd.instanceMatrix.needsUpdate = this.who2.needsUpdate = true);
    this.bodies[1].count = this.heads[1].count = Math.min(n, SHELLS);
    this.sugar.count = Math.min(n, SMOKING) * PUFFS;
    this.sugar.instanceMatrix.needsUpdate = true;
  }
}
const _x = V(1, 0, 0);
const [_q, _e, _p, _one, _m, _h] = [new THREE.Quaternion(), new THREE.Euler(), V(0, 0, 0), V(1, 1, 1), new THREE.Matrix4(), new THREE.Matrix4()];
