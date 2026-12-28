// The cosmic shield round everybody in level 3's last fight (the Groom, Dec 28: it “tightly hugs the body”, “shatters when on low health, but repairs for the recharge mechanism”). It's what
// your health is, in there: leave off being hurt for a while and it comes back (decks.js D.shield). It's cut out of whatever they've got on, but smooth, and a couple of inches off it, in plates. You only see it when it's hit,
// and while it's coming back; the rest of the time it's faded away. Whole, there's
// a bright blue edge to it, wisps and triangles, and you can see them through the middle (his picture of what it's to be like, Dec 28: “it should come just off it like this”); a hit lights it up; the lower you get, the more it cracks; at LOW it bursts off you; and as you get it back, the plates fly in again, one after
// another, till it's whole. How it breaks and mends is Claude's, NOT approved.
import * as T from 'three';

export const LOW = 0.3; // how much you've got left when it goes
const GONE = 0.75; // s that the bits of it are in the air
const SEEN = { hold: 0.9, fade: 0.8 }; // s you can see it after a hit (or once it's whole again), and s it takes to go (his, Dec 28: “appears only when taking damage otherwise it fades away”)
const VERT = `
  uniform vec2 res; uniform float age; uniform float mend; uniform float hug; uniform float throwing; uniform float small; uniform float t;
  attribute vec3 mid; attribute vec3 out_; attribute float luck; attribute vec3 corner; attribute float sheet;
  varying vec3 vN; varying vec3 vF; varying vec3 vE; varying vec3 vC; varying float vLuck; varying float vIn; varying vec3 vL;
  #include <common>
  #include <skinning_pars_vertex>
  void main() {
    #include <skinbase_vertex>
    mat4 S = bindMatrixInverse * (boneMatX * skinWeight.x + boneMatY * skinWeight.y + boneMatZ * skinWeight.z + boneMatW * skinWeight.w) * bindMatrix;
    mat4 M = modelMatrix * S;
    vec3 p = (M * vec4(position, 1.)).xyz, c = (M * vec4(mid, 1.)).xyz;
    vec3 n = normalize(mat3(M) * normal + 1e-5), o = normalize(mat3(M) * out_ + 1e-5);
    // (a cloak's got no outside: it's the side you're on)
    if (sheet > .5 && dot(n, cameraPosition - p) < 0.) n = -n;
    // off them, all round, and never quite still
    float off = hug * (1. + .16 * sin(t * 2.3 + p.y * 7. + p.x * 5.));
    p += n * off, c += o * off;
    vIn = 1.;
    if (age >= 0. && mend <= 0.) {
      // off it goes: outwards, tumbling, and down
      float a = age * (.75 + .5 * luck), w = a * (5. + 9. * luck);
      vec3 r = p - c;
      r = r * cos(w) + cross(o.yzx, r) * sin(w);
      p = c + r * mix(small, 1., exp(-9. * age)) + throwing * (o * (1.2 + 2.4 * luck) * a * (1. - .35 * a) - vec3(0., 2.6 * a * a, 0.));
      vIn = (1. - smoothstep(.45, ${GONE.toFixed(2)}, age)) * small;
    } else if (age >= 0.) {
      // and back: each from a bit further off, in its turn
      float q = clamp((mend * 1.22 - luck) / .2, 0., 1.); q = q * q * (3. - 2. * q);
      p = c + (p - c) * q + o * (1. - q) * throwing * (.5 + .4 * luck) + cross(o, vec3(0., 1., 0.)) * throwing * .3 * sin(3.1416 * q) * (luck - .5);
      vIn = step(.02, q);
    }
    vN = n; vF = abs(out_); vE = cameraPosition - p; vC = corner; vLuck = luck; vL = position * scaleOf;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
    vec2 g = res * .5; gl_Position.xy = floor(gl_Position.xy / gl_Position.w * g + .5) / g * gl_Position.w;
  }`;
const FRAG = `
  uniform float t; uniform float age; uniform float mend; uniform float hit; uniform float crack; uniform float whole; uniform float level;
  varying vec3 vN; varying vec3 vF; varying vec3 vE; varying vec3 vC; varying float vLuck; varying float vIn; varying vec3 vL;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(12.99, 78.23, 37.72))) * 43758.55); }
  float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  // the outlines of triangles, here and there
  float tris(vec2 p) {
    p = vec2(p.x - p.y * .577, p.y * 1.155); vec2 i = floor(p), f = fract(p); float up = step(1., f.x + f.y); if (up > .5) f = 1. - f;
    float e = min(min(f.x, f.y), 1. - f.x - f.y);
    return step(.62, hash(vec3(i, up) + floor(t * .7 + hash(vec3(i, up)) * 3.))) * smoothstep(.04, .09, e) * (1. - smoothstep(.14, .2, e));
  }
  void main() {
    if (vIn < .01) discard;
    float loose = age >= 0. ? 1. : 0.;
    // (about to go: plates of it blink out)
    if (loose < .5 && vLuck < crack * .45 && fract(t * (3. + 4. * vLuck) + vLuck * 9.) < .5) discard;
    float f = 1. - abs(dot(normalize(vN), normalize(vE)));
    float rim = smoothstep(.5, .95, f), soft = f * f;
    float edge = 1. - smoothstep(.03, .1, min(vC.x, min(vC.y, vC.z)));
    // (wisps of it, always on the move)
    float w = n3(vL * vec3(1., .6, 1.) + vec3(0., -t * .9, t * .35)), wisp = pow(1. - abs(2. * w - 1.), 7.);
    vec2 face = vF.x > vF.y && vF.x > vF.z ? vL.zy : vF.y > vF.z ? vL.xz : vL.xy;
    vec3 blue = mix(vec3(.01, .1, .95), vec3(.05, .34, 1.), w), white = vec3(.42, .78, 1.);
    float sweep = whole * smoothstep(.25, 0., abs(fract(vL.y * .08) - whole));
    vec3 c = blue * (.05 + .5 * soft) + mix(blue, white, rim) * rim * .9;
    c += mix(blue, white, .3) * wisp * (.16 + .7 * soft) + blue * tris(face * 1.1) * .5 * (1. - rim);
    c += white * edge * .6 * crack + white * (hit * (.12 + .5 * soft + .5 * wisp) + whole * .25 + sweep);
    c += loose * (mix(blue, white, .5) * edge * .5 + blue * (.1 + .3 * vLuck));
    gl_FragColor = vec4(c * vIn * level, 1.);
  }`;

// What it's cut out of: the same shape, but as if it were all one smooth thing (every corner's pushed out the way its faces lean, all together), and in plates, each face with whichever others
// are near it on the same bone. only: which corners of it to use, if not all of them
const cut = new WeakMap();
function plates(from, cell, only) {
  if (cut.has(from)) return cut.get(from);
  const g0 = from.index ? from.toNonIndexed() : from;
  const at = (n) => g0.attributes[n];
  const keep = [];
  for (let i = 0; i < at('position').count; i += 3) if (!only || only(g0, i)) keep.push(i, i + 1, i + 2);
  const pick = (a, C = a.array.constructor) => { const o = new C(keep.length * a.itemSize); keep.forEach((k, i) => { for (let j = 0; j < a.itemSize; j++) o[i * a.itemSize + j] = a.getComponent(k, j); }); return new T.BufferAttribute(o, a.itemSize); };
  const g = new T.BufferGeometry();
  const [P, I, W] = [pick(at('position'), Float32Array), pick(at('skinIndex'), Uint16Array), pick(at('skinWeight'), Float32Array)];
  g.setAttribute('position', P), g.setAttribute('skinIndex', I), g.setAttribute('skinWeight', W);
  const v = (i, o = new T.Vector3()) => o.fromBufferAttribute(P, i);
  const [a, b, c] = [new T.Vector3(), new T.Vector3(), new T.Vector3()];
  const faces = P.count / 3;
  const flat = Array.from({ length: faces }, (_, i) => { v(3 * i, a), v(3 * i + 1, b), v(3 * i + 2, c); return { mid: a.clone().add(b).add(c).divideScalar(3), n: b.clone().sub(a).cross(c.clone().sub(a)) }; });
  // which corners are the same corner; and so which faces are all one bit of it
  const corners = new Map(), who = new Array(P.count), up = Array.from({ length: faces }, (_, i) => i);
  const top = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  for (let i = 0; i < P.count; i++) {
    v(i, a);
    const key = [I.getX(i), Math.round(a.x / cell * 400), Math.round(a.y / cell * 400), Math.round(a.z / cell * 400)].join();
    const o = corners.get(key) ?? corners.set(key, { n: new T.Vector3(), f: (i / 3) | 0 }).get(key);
    (who[i] = o), (up[top((i / 3) | 0)] = top(o.f));
  }
  // (and which way's out: some of what they've got on was made inside out)
  const bits = new Map();
  flat.forEach((o, i) => { const k = top(i); const q = bits.get(k) ?? bits.set(k, { mid: new T.Vector3(), n: 0, vol: 0, area: 0 }).get(k); q.mid.add(o.mid), q.n++, (q.area += o.n.length()); });
  flat.forEach((o, i) => { const q = bits.get(top(i)); q.vol += o.n.dot(a.copy(o.mid).addScaledVector(q.mid, -1 / q.n)); });
  const sheets = new Float32Array(P.count);
  flat.forEach((o, i) => {
    const q = bits.get(top(i));
    if (q.vol < 0) o.n.negate();
    const thin = Math.abs(q.vol) < 0.05 * q.area ** 1.5;
    for (let k = 0; k < 3; k++) who[3 * i + k].n.addScaledVector(o.n, 1 / Math.max(1e-9, Math.sqrt(o.n.length()))), (sheets[3 * i + k] = thin ? 1 : 0);
  });
  const N = new Float32Array(P.count * 3);
  who.forEach((o, i) => { a.copy(o.n); if (a.lengthSq() < 1e-12) a.copy(flat[(i / 3) | 0].n); a.normalize().toArray(N, 3 * i); });
  g.setAttribute('normal', new T.BufferAttribute(N, 3)), g.setAttribute('sheet', new T.BufferAttribute(sheets, 1));
  const of = new Map();
  const which = flat.map((f, i) => {
    const n = f.n.clone().normalize();
    const key = [I.getX(3 * i), ...f.mid.toArray().map((q) => Math.floor(q / cell)), Math.round(n.x), Math.round(n.z)].join();
    const o = of.get(key) ?? of.set(key, { mid: new T.Vector3(), out: new T.Vector3(), n: 0, luck: (Math.abs(Math.sin((of.size + 1) * 91.7)) * 743.1) % 1 }).get(key);
    o.mid.add(f.mid), o.out.add(n), o.n++;
    return o;
  });
  for (const o of of.values()) o.mid.divideScalar(o.n), o.out.lengthSq() < 0.01 ? o.out.set(0, 0, 1) : o.out.normalize();
  const [mid, out, luck, corner] = [[], [], [], []];
  for (const o of which) for (let k = 0; k < 3; k++) mid.push(o.mid.x, o.mid.y, o.mid.z), out.push(o.out.x, o.out.y, o.out.z), luck.push(o.luck), corner.push(+(k === 0), +(k === 1), +(k === 2));
  for (const [name, list, size] of [['mid', mid, 3], ['out_', out, 3], ['luck', luck, 1], ['corner', corner, 3]]) g.setAttribute(name, new T.Float32BufferAttribute(list, size));
  cut.set(from, g);
  return g;
}
const ARMS = (g, i) => g.attributes.limb?.getX(i) > 0;
// (just the head of somebody: the rest of them's under their armour)
const headOf = (m) => { const on = m.skeleton.bones.map((b) => /head|neck|hair|lock/i.test(b.name)); return (g, i) => on[g.attributes.skinIndex.getX(i)]; };

export class Shield {
  // meshes: what they've got on (skinned); heads: them, for that; own: they're your own arms, in front of the camera
  constructor(game, meshes, { own = false, heads = [] } = {}) {
    Object.assign(this, { broken: false, age: -1, mend: 0, hit: 0, whole: 0, seen: 0, hp: null, on: true, full: own ? 0.55 : 1 });
    this.u = { res: game.ps1.res, t: { value: 0 }, age: { value: -1 }, mend: { value: 0 }, hit: { value: 0 }, crack: { value: 0 }, whole: { value: 0 }, hug: { value: own ? 0.011 : 0.05 }, throwing: { value: own ? 0.28 : 1 }, small: { value: own ? 0.4 : 1 }, level: { value: 0 } };
    const how = { uniforms: this.u, vertexShader: VERT.replace('scaleOf', own ? '2.2' : '9.'), fragmentShader: FRAG, side: T.DoubleSide, transparent: true };
    // (where it is, first; and then only the outside of it's drawn, however many bits it's in)
    this.first = new T.ShaderMaterial({ ...how, colorWrite: false });
    this.material = new T.ShaderMaterial({ ...how, depthWrite: false, blending: T.AdditiveBlending });
    this.meshes = [...meshes.map((m) => [m, own ? ARMS : null]), ...heads.map((m) => [m, headOf(m)])].flatMap(([m, only]) => [this.first, this.material].map((material, k) => {
      const s = new T.SkinnedMesh(plates(m.geometry, own ? 0.55 : 0.13, only), material);
      (s.bindMode = m.bindMode), s.bind(m.skeleton, m.bindMatrix);
      s.position.copy(m.position), s.quaternion.copy(m.quaternion), s.scale.copy(m.scale);
      (s.frustumCulled = false), (s.renderOrder = 4 + k), (s.userData.suit = s.userData.shared = s.userData.moves = true), (s.userData.of = m);
      return s;
    }));
  }
  show(on) {
    this.on = on;
    if (!on) for (const m of this.meshes) m.visible = false;
  }
  // How much they've got left. Gives 'break', 'mend' or 'whole' as it does
  step(hp, max, dt, time) {
    const f = Math.max(0, Math.min(1, hp / Math.max(1, max)));
    let did = null;
    if (this.hp !== null && hp < this.hp - 0.5) (this.hit = 1), (this.seen = SEEN.hold + SEEN.fade);
    const up = this.hp !== null && hp > this.hp;
    this.hp = hp;
    if (f <= LOW && (!this.broken || this.mend > 0.2)) (did = 'break'), (this.broken = true), (this.age = 0), (this.mend = 0);
    if (this.broken) {
      this.age += dt;
      const to = f <= LOW || this.age < GONE ? 0 : Math.max(0.02, (f - LOW) / (1 - LOW));
      if (to && !this.mend && up) did = 'mend';
      this.mend = to ? this.mend + (to - this.mend) * (1 - Math.exp(-14 * dt)) : 0;
      if (f > 0.995 && this.mend > 0.97) (this.broken = false), (this.age = -1), (this.mend = 0), (this.whole = 1), (this.seen = SEEN.hold + SEEN.fade), (did = 'whole');
    }
    this.hit *= Math.exp(-7 * dt), (this.whole = Math.max(0, this.whole - dt * 1.8));
    const { u } = this;
    (u.t.value = time % 1000), (u.age.value = this.broken ? this.age : -1), (u.mend.value = this.mend), (u.hit.value = this.hit), (u.whole.value = this.whole);
    u.crack.value = this.broken ? 0 : 1 - Math.max(0, Math.min(1, (f - LOW) / 0.45));
    this.seen = Math.max(0, this.seen - dt);
    const lit = this.broken ? 1 : Math.min(1, this.seen / SEEN.fade);
    u.level.value = this.full * lit * lit;
    const seen = this.on && (this.broken ? this.age < GONE || this.mend > 0 : lit > 0.03);
    for (const m of this.meshes) m.visible = seen;
    return did;
  }
  dispose() {
    this.material.dispose(), this.first.dispose();
    for (const m of this.meshes) m.removeFromParent();
  }
}
