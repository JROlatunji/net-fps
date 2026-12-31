// The bubbles in level 3's last fight: something of theirs grown round its own heart (the Groom, Dec 29: “It's not obvious this is the way to destroy them because they're not ethereal looking”. It was a glass cake dome). Dark, torn, and
// drifting, with threads of light running up it. A shot sinks into it and it closes over. What says “go in”: you can see the heart going in the middle, and the light on the deck's all being drawn in
// under it. Nothing gets in from outside but you (foes.js guard). The look's Claude's, NOT approved.
import * as THREE from 'three';
import { TIERS, Z } from './tiers.js';

const NOISE = `float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }`;
const SHROUD_V = `uniform float time, suck; uniform vec3 to; varying vec3 vN, vP, vL;
  void main() { vL = position; vec3 q = position * (1. + .035 * sin(position.y * 6. + time * 1.7 + position.x * 4.) * (1. - .5 * position.y));
    // (going down somebody's throat: whatever's nearest goes first, and it winds up as it goes)
    if (suck > 0.) { float d = distance(q, to) / (length(to) + 1.); float t = clamp(suck * 2.1 - 1.1 * d, 0., 1.); t = t * t * (3. - 2. * t); vec3 p = q - to; float a = 2.6 * t * suck, c = cos(a), s = sin(a); p = vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c); q = to + p * (1. - .97 * t) + vec3(0., .16 * sin(t * 3.14) , 0.); }
    vec4 v = modelViewMatrix * vec4(q, 1.); vP = v.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * v; }`;
const SHROUD_F = `uniform float time, beat, inn, k, seed, size; uniform vec4 hits[4]; varying vec3 vN, vP, vL; ${NOISE}
  void main() {
    vec3 p = vL + seed;
    float slow = noise(p * 1.9 + vec3(0., -time * .16, time * .05));
    float n = .66 * noise(p * 3.1 + slow * 1.6 + vec3(0., -time * .34, 0.)) + .34 * noise(p * 7. + vec3(0., -time * .6, 0.));
    float rim = pow(1. - abs(dot(normalize(vN), normalize(-vP))), 5.);
    // (right down to the deck, all the way round: the Groom, Dec 30, of the gaps there were. And it glows there, which he likes: a band of light, m high however big it is, with a ragged top to it)
    float a = atan(vL.x, vL.z);
    float hem = vL.y * size / clamp(size / 7.5, .55, 1.) - .3 - .26 * sin(a * 5. + time * .7) - .16 * sin(a * 13. - time * 1.6);
    float thread = smoothstep(.006 + .022 * slow, 0., abs(n - .5)) * smoothstep(.25, .6, slow) + .06 * smoothstep(.09, 0., abs(n - .5));
    float glow = .5 * rim * (1. - inn) + thread * (.55 + .6 * beat) + (.95 * smoothstep(.3, 0., hem) + .35 * smoothstep(1.5, 0., hem)) * mix(1., .6, inn);
    float hole = smoothstep(.62, .7, n);
    // (where it's been shot: it goes in, and it closes up)
    for (int i = 0; i < 4; i++) { float d = distance(vL, hits[i].xyz), t = hits[i].w; if (t < 1.) glow += (1. - t) * (1.1 * smoothstep(.09, 0., abs(d - t * .6)) + .8 * smoothstep(.16, 0., d) * step(t, .3)); }
    glow = floor(min(glow, 1.3) * 9. + .12) / 9.;
    float solid = mix(.62, .3, hole) * mix(1., .6, inn) * k; // (thin enough to see who's in there, and count them: the Groom's plan, Dec 31. It was a lot darker)
    // (the light's added on top of the dark: it's light, and not milk)
    vec3 dark = mix(vec3(.0, .004, .014), vec3(.012, .045, .085), slow);
    gl_FragColor = vec4(dark * solid + mix(vec3(.16, .6, 1.), vec3(.8, .96, 1.), smoothstep(.35, 1.1, glow)) * glow * mix(1., .6, inn) * k, solid);
  }`;
// On the deck: threads of light, all going in
const FLOOR_F = `uniform float time, beat, k; varying vec2 vU; ${NOISE}
  void main() {
    float r = length(vU), a = atan(vU.x, vU.y);
    if (r > 1.) discard;
    float lane = noise(vec3(cos(a) * 7., sin(a) * 7., 3.));
    float run = fract(r * 1.5 + time * .55 + lane * 5.);
    float s = smoothstep(.62, .7, noise(vec3(cos(a) * 11., sin(a) * 11., 1.))) * smoothstep(.45, .0, run) + .6 * smoothstep(.05, 0., abs(r - .56)) * (.5 + .5 * beat) + .3 * smoothstep(.56, .0, r);
    s *= smoothstep(1., .72, r) * k;
    gl_FragColor = vec4(vec3(.42, .8, 1.) * floor(s * 8. + .5) / 8., 1.);
  }`;
const HEART_F = `uniform float time, beat, k; varying vec2 vU;
  void main() {
    float r = length(vU), a = atan(vU.x, vU.y);
    float ray = pow(abs(sin(a * 4. + time * .5)), 18.) + .6 * pow(abs(sin(a * 7. - time * .8)), 26.);
    float s = 1.6 * smoothstep(.2 + .05 * beat, .1, r) + .5 * pow(max(0., 1. - r), 3.) * (.7 + beat) + ray * .34 * pow(max(0., 1. - r), 2.) * (.5 + beat);
    s = floor(s * k * smoothstep(1., .75, r) * 8. + .5) / 8.;
    gl_FragColor = vec4(mix(vec3(.4, .8, 1.), vec3(1.), min(1., s)) * s, 1.);
  }`;
const [_a, _b, _c, _y] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(0, 1, 0)];
const thump = (t) => { const p = t % 1.15; return Math.exp(-7 * p) + 0.7 * (p > 0.24 ? Math.exp(-8 * (p - 0.24)) : 0); };
const ease = (v) => 1 - (1 - Math.min(1, Math.max(0, v))) ** 3;

export class VeilOrbs {
  constructor(foes, many = 3) {
    const { L } = foes.view;
    const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    const dome = foes.keep(new THREE.SphereGeometry(1, 26, 11, 0, Math.PI * 2, 0, Math.PI * 0.5));
    const flat = foes.keep(new THREE.PlaneGeometry(2, 2));
    const uv = 'varying vec2 vU; void main() { vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
    const card = 'varying vec2 vU; void main() { vU = position.xy; vec4 v = modelViewMatrix * vec4(0., 0., 0., 1.); v.xy += position.xy * length(modelMatrix[0].xyz); v.xyz *= 1. - 1. / max(2., length(v.xyz)); gl_Position = projectionMatrix * v; }';
    const rod = foes.keep(new THREE.CylinderGeometry(1, 1, 1, 6, 1, true));
    const light = foes.keep(new THREE.MeshBasicMaterial({ color: 0xbfe9ff, ...add, side: THREE.DoubleSide, fog: false }));
    this.all = Array.from({ length: many }, (_, n) => {
      const u = { time: L.clock, beat: { value: 0 }, inn: { value: 0 }, k: { value: 1 }, seed: { value: n * 7.3 }, size: { value: 1 }, suck: { value: 0 }, to: { value: new THREE.Vector3() }, hits: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 9, 0, 1)) } };
      const root = new THREE.Group();
      const part = (geo, vertexShader, fragmentShader, order, more) => { const m = new THREE.Mesh(geo, foes.keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader, fragmentShader, ...more }))); (m.renderOrder = order), (m.frustumCulled = false), root.add(m); return m; };
      // (the far side of it, and then the near one. Its heart's drawn a metre nearer than it is: it's what's holding it that would hide it)
      for (const [side, order] of [[THREE.BackSide, 4], [THREE.FrontSide, 6]]) part(dome, SHROUD_V, SHROUD_F, order, { side, transparent: true, depthWrite: false, premultipliedAlpha: true });
      const floor = part(flat, uv, FLOOR_F, 3, { ...add, side: THREE.DoubleSide });
      floor.rotation.x = -Math.PI / 2, (floor.position.y = 0.012), floor.scale.setScalar(1.8);
      const heart = part(flat, card, HEART_F, 7, add);
      (root.visible = false), foes.root.add(root);
      const feed = new THREE.Group();
      for (let q = 0; q < 3; q++) { const m = new THREE.Mesh(rod, light); (m.frustumCulled = false), (m.renderOrder = 5), feed.add(m); }
      (feed.visible = false), foes.root.add(feed);
      return Object.assign(root, { floor, feed, fed: 0, u, heart, who: null, used: false, shut: null });
    });
    this.t = 0;
  }
  begin(t) {
    this.t = t;
    for (const o of this.all) o.used = false;
  }
  // t: s since it started to open; y0: the deck; y: its heart
  // fed: the wall's holding it up. Three threads of light, from that to the top of it
  put(id, x, y0, z, R, y, t, fed = 0) {
    const o = this.all.find((q) => q.who === id) ?? this.all.find((q) => q.who === null);
    if (!o) return;
    (o.who = id), (o.used = true), (o.shut = null), (o.visible = true), (o.u.suck.value = 0), o.floor.scale.setScalar(1.8);
    o.R = R, (o.u.size.value = R);
    const k = ease(t / 1.05);
    o.position.set(x, y0, z), o.scale.setScalar(R * Math.max(0.02, k));
    (o.high = y - y0), o.heart.position.set(0, o.high / R, 0), o.heart.scale.setScalar(3 / R + 1.4 * (1 - k));
    o.u.k.value = Math.min(1, t * 3);
    (o.fed += (fed - o.fed) * 0.12), (o.feed.visible = o.fed > 0.02);
    if (o.feed.visible) for (const [n, m] of o.feed.children.entries()) {
      _a.set(x + (n - 1) * 3.4, y0 + 4.6 + 1.1 * (n % 2), Z(TIERS[0][3] - 0.2)), _b.set(x + (n - 1) * R * 0.42, y0 + R * 0.84, z - R * 0.3);
      m.position.copy(_a).lerp(_b, 0.5), m.quaternion.setFromUnitVectors(_y, _c.copy(_b).sub(_a).normalize()), m.scale.set((0.11 + 0.05 * Math.sin(this.t * 7 + n * 2)) * o.fed, _a.distanceTo(_b), (0.11 + 0.05 * Math.sin(this.t * 7 + n * 2)) * o.fed);
    }
  }
  // A shot's gone into it, at p
  hit(id, p) {
    const o = this.all.find((q) => q.who === id);
    if (!o) return;
    const h = o.u.hits.value;
    const n = (o.next = ((o.next ?? 0) + 1) % 4);
    h[n].set((p.x - o.position.x) / o.R, (p.y - o.position.y) / o.R, (p.z - o.position.z) / o.R, 0);
  }
  // One of the bosses has got his eye on it: its heart goes like mad, and light runs all over it, for t s
  mark(id, t) {
    const o = this.all.find((q) => q.who === id);
    if (o) o.marked = this.t + t;
  }
  // Something's eating it (vurst.js): at: his mouth; u: how far it's gone, 0 to 1. It strains towards him, and then it's drawn out of the deck and in
  gulp(id, at, u) {
    const o = this.all.find((q) => q.who === id);
    if (o) (o.gulped = { at, u });
  }
  where(id) { return this.all.find((q) => q.who === id && q.used) ?? null; }
  // Its heart's gone: what's left of it falls in on where that was
  end(dt, eye) {
    for (const o of this.all) {
      if (o.who === null) continue;
      if (!o.used && o.gulped) { (o.gulped = null), (o.who = null), (o.visible = o.feed.visible = false), (o.fed = 0); continue; } // (it's all inside him)
      if (!o.used) {
        (o.feed.visible = false), (o.fed = 0);
        o.shut = (o.shut ?? 0) + dt;
        const k = 1 - Math.min(1, o.shut / 0.34);
        if (k <= 0) { (o.who = null), (o.visible = false); continue; }
        const small = o.R * Math.max(0.04, k * k);
        o.scale.setScalar(small), (o.u.k.value = k), o.heart.position.set(0, o.high / small, 0), o.heart.scale.setScalar((3 + 3 * (1 - k)) / small);
      }
      const mad = o.marked > this.t;
      if (!mad) o.marked = 0;
      o.u.beat.value = mad ? 1.6 + 1.2 * Math.sin(this.t * 34) : thump(this.t + o.u.seed.value);
      if (o.gulped) {
        const { at, u } = o.gulped;
        // (it strains, and then it's off the deck and in; and its heart's the last of it to go)
        o.u.to.value.copy(at).sub(o.position).divideScalar(o.R), (o.u.suck.value = Math.max(0.001, u ** 1.9));
        const last = Math.max(0, (u - 0.55) / 0.45) ** 2;
        o.heart.position.set(0, o.high / o.R, 0).lerp(o.u.to.value, last), o.heart.scale.setScalar(((3 + 2.4 * u) * (1 - 0.55 * last) + 0.5 * Math.sin(this.t * 41)) / o.R);
        o.floor.scale.setScalar(1.8 * (1 - u) + 0.01);
        o.u.beat.value = 2.2 + Math.sin(this.t * 46), (o.u.k.value = 1), (o.gulped = u < 1 ? o.gulped : null);
        for (const h of o.u.hits.value) h.w = Math.min(1, h.w + dt * 1.8);
        o.u.inn.value = 0;
        continue;
      }
      o.u.inn.value = eye.distanceTo(o.position) < o.R ? 1 : 0;
      if (o.u.inn.value && o.used) o.heart.scale.setScalar(1.7 / o.R); // (in there with it, it's not to blind you)
      for (const h of o.u.hits.value) h.w = Math.min(1, h.w + dt * 1.8);
    }
  }
}
