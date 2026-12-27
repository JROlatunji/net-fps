// Bits of the station, torn off it, going past you and into it (the Groom, Dec 27): with the cult all over them, blowing holes in them, and the hotdogs who were in there pouring out. All the way round the
// jumps, and near you, and one every few seconds; and there's nowhere you can go that's near one of them, or whoever's on it (flights.js: worked out beforehand). Only to look at and to
// listen to: it's all worked out from the clock everybody shares, so everybody sees the same one hit at the same moment. How often, how fast and how it looks are Claude's, NOT approved.
import * as THREE from 'three';
import { bakeClip, CAST_FPS, CastCrowd, castModel, frameAt } from './cast.js';
import { NOISE, SNAP } from './devoted.js';
import { FLIGHTS } from './flights.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const mod = (a, n) => ((a % n) + n) % n;
const clamp = (v) => Math.max(0, Math.min(1, v));

const EVERY = 13; // s, at each place along the way: and there are always two or three of those near you
const SPEED = 17; // m/s
const FROM = 112; // m off, when you first see it
const HIT = FROM / SPEED; // s till it hits, or comes nearest
const LAST = 12.6; // s, and there's nothing left of it
const NEAR = 78; // m: further off than that, from where it hits, and it isn't drawn
const MOST = 5; // of them at once
const DOGS = 30; // out of each
const BITS = 26;
const SPARKS = 34;
const PUFFS = 11;

// Who comes out: Franks, and only Franks (his, Dec 27: the enemies, not food, and none of the others), alive and kicking. [model, walk, what else it does, how many in 30, m up its middle is]
const WHO = [['frank', 'Walk', 'Claw', 30, 0.9]];
const KIND = WHO.flatMap(([, , , n], k) => Array(n).fill(k));

// Half of a module: a drum, bands round it, a hatch, a stub of a solar wing, and where it's come apart, torn. end: which half
function half(end) {
  const [p, t, uv] = [[], [], []];
  const put = (g, tone, [u, v] = [1, 1]) => {
    const q = g.index ? g.toNonIndexed() : g;
    const a = q.attributes.position;
    for (let i = 0; i < a.count; i++) p.push(a.getX(i), a.getY(i), a.getZ(i)), uv.push(q.attributes.uv ? q.attributes.uv.getX(i) * u : 0.75, q.attributes.uv ? q.attributes.uv.getY(i) * v : 0.75), t.push(...(typeof tone === 'function' ? tone(a.getX(i), a.getY(i), a.getZ(i)) : tone));
  };
  const R = 2.1;
  const L = 4.4;
  const N = 14;
  const [WHITE, GREY, DARK] = [[0.95, 0.98, 1.05, 0], [0.42, 0.45, 0.52, 0], [0.05, 0.055, 0.07, 0]];
  // (as far as the tear, that's different all the way round; and the same on both halves, so they fit till they don't)
  const tear = (i) => 0.9 * (some(i % N, 3) - 0.5) + 0.5 * (some(Math.floor((i % N) / 3), 4) - 0.5);
  const ring = (i, r, x) => V(x, Math.cos((i / N) * 6.2832) * r, Math.sin((i / N) * 6.2832) * r);
  const quad = (a, b, c, d, tone, u0, u1, long) => {
    const g = new THREE.BufferGeometry().setFromPoints([a, b, c, b, d, c]);
    g.setAttribute('uv', new THREE.Float32BufferAttribute([u0, 0, u1, 0, u0, long, u1, 0, u1, long, u0, long], 2));
    put(g, tone);
  };
  for (let i = 0; i < N; i++) {
    const [a, b] = [tear(i), tear(i + 1)];
    const [u0, u1] = [(i / N) * 13, ((i + 1) / N) * 13];
    quad(ring(i, R, end * L), ring(i + 1, R, end * L), ring(i, R, a), ring(i + 1, R, b), WHITE, u0, u1, L);
    // inside it: black, and alight at the edge
    quad(ring(i, R * 0.93, a), ring(i + 1, R * 0.93, b), ring(i, R * 0.88, end * L * 0.8), ring(i + 1, R * 0.88, end * L * 0.8), DARK, 0.75, 0.75, 0);
    const hot = -(0.35 + 0.6 * some(i, 5));
    quad(ring(i, R, a), ring(i + 1, R, b), ring(i, R * 0.93, a), ring(i + 1, R * 0.93, b), [0.3, 0.3, 0.3, hot], 0.75, 0.75, 0);
    // and a piece peeled back, here and there
    if (some(i, 6) > 0.45) {
      const [c, d] = [ring(i, R * (1.25 + 0.3 * some(i, 7)), a + end * -0.5), ring(i + 1, R * (1.15 + 0.3 * some(i, 8)), b + end * -0.3)];
      quad(ring(i, R, a), ring(i + 1, R, b), c, d, (x, y, z) => [0.24, 0.25, 0.28, Math.hypot(y, z) > R * 1.1 ? -0.7 * some(i, 9) - 0.04 : -0.04], 0.75, 0.75, 0);
    }
  }
  const across = (r0, r1, h, x) => new THREE.CylinderGeometry(r1, r0, h, N).rotateZ(-Math.PI / 2).translate(x, 0, 0);
  for (const x of [1.4, 2.9, 4.2]) put(across(R * 1.04, R * 1.04, 0.28, end * x), GREY, [13, 0.3]);
  put(across(end > 0 ? R : 1.1, end > 0 ? 1.1 : R, 0.9, end * (L + 0.45)), GREY, [9, 1]), put(across(1.15, 1.15, 0.6, end * (L + 1.1)), WHITE, [6, 0.6]), put(across(0.85, 0.85, 0.1, end * (L + 1.42)), DARK);
  // what's left of a wing: orange, like the rest of them
  for (const s of end > 0 ? [1] : [-1, 1]) {
    put(new THREE.BoxGeometry(0.16, 1.4, 0.16).translate(end * 2.2, s * (R + 0.6), 0), GREY);
    put(new THREE.BoxGeometry(1.9, 2.1 + 0.9 * s, 0.07).translate(end * 2.2, s * (R + 2.2), 0).rotateX(0.12 * s), [0.4, 0.12, 0.02, 5]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)), g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)), g.setAttribute('tone', new THREE.Float32BufferAttribute(t, 4));
  g.computeVertexNormals();
  return g;
}

export class Flybys {
  constructor(look) {
    this.look = look;
    this.game = look.game;
    const L = look.look;
    const mine = (this.mine = []);
    const many = (g, m, n) => { const o = new THREE.InstancedMesh(g, m, n); (o.frustumCulled = false), (o.count = 0); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); look.root.add(o), mine.push(o); return o; };
    const own = (m) => (mine.push(m), m);
    this.halves = [-1, 1].map((e) => many(half(e), look.stone({ ROUND: 1 }), MOST));
    this.dogs = WHO.map(([id, walk, act, n, mid]) => {
      const a = castModel(id);
      if (!a) return null;
      const crowd = new CastCrowd(a, n * MOST, (o) => this.game.lambert({ ...o, emissive: 0x7a7068, emissiveMap: o.map ?? null }), look.root);
      for (const m of crowd.meshes) (m.userData.shared = true), (m.userData.moves = true);
      return { crowd, mid, n: 0, clips: [bakeClip(a, walk), act && bakeClip(a, act)].filter(Boolean) };
    });
    this.bits = many(look.cube, look.stone({ SOLO: 1 }, { uTone: { value: new THREE.Vector4(0.3, 0.32, 0.36, 5) } }), MOST * BITS);
    this.sparks = many(new THREE.BoxGeometry(0.07, 0.07, 1), own(new THREE.MeshBasicMaterial({ color: L.hot, fog: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })), MOST * SPARKS);
    const ball = new THREE.IcosahedronGeometry(1, 1);
    this.ages = new THREE.InstancedBufferAttribute(new Float32Array(MOST * PUFFS * 2), 1);
    ball.setAttribute('age', this.ages);
    this.puffs = many(ball, own(new THREE.ShaderMaterial({ uniforms: look.uni, vertexShader: `uniform vec2 res; attribute float age; varying float vA; varying vec3 vN; varying vec3 vP; varying vec3 vL; void main() { vec4 v = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); vL = position + instanceMatrix[3].xyz; vP = v.xyz; vA = age; vN = mat3(viewMatrix) * mat3(modelMatrix * instanceMatrix) * normal; gl_Position = projectionMatrix * v; ${SNAP} }`, fragmentShader: `uniform float time; uniform vec3 hot; varying float vA; varying vec3 vN; varying vec3 vP; varying vec3 vL; ${NOISE}
      void main() { float f = abs(dot(normalize(vN), normalize(-vP))); float q = drift(vL * .7) * 1.1 + f * .5 - vA * .62; if (q < .42) discard;
        gl_FragColor = vec4(q > .72 ? mix(hot, vec3(1.), .8) * 1.3 : q > .56 ? hot : q > .48 ? hot * vec3(.6, .25, .2) : hot * vec3(.1, .05, .045), 1.); }` })), MOST * PUFFS * 2);
    this.lamps = Array.from({ length: 3 }, () => Object.assign(look.lamp(V(0, -9999, 0), L.hot, 30, 2.6), { k: 0, first: 34 }));
    this.places = FLIGHTS.map((o, k) => ({ at: V(...o.at), fly: o.fly.filter((f, i, all) => !(f[0] > 322 && Math.abs(f[2] + 98) < 40) || all.every((q) => q[0] > 322)).map((f) => ({ p: V(f[0], f[1], f[2]), d: V(f[3], f[4], f[5]), n: V(f[6], f[7], f[8]), hits: Boolean(f[9]) })), late: ((k * 5.3) % EVERY) + 1.3 * some(k, 1) }));
    // (none of them into the end of the leap of faith, or in front of it: there's a speck of light down there, and nothing's to get in the way of it. hub.js)
    this.places = this.places.filter((o) => !o.fly.every((f) => f.p.x > 322));
    this.heard = new Map();
  }

  // Which one's on, at one place, and how long it's been. (T: the clock everybody shares)
  now(o, k, T) {
    const n = Math.floor((T - o.late) / EVERY);
    return { t: mod(T - o.late, EVERY), id: k * 53 + n, f: o.fly[mod(n * 5 + k, o.fly.length)] };
  }
  // Where it is, t s in
  path(f, t, out) {
    return out.copy(f.p).addScaledVector(f.d, FROM - SPEED * t);
  }

  update(T, time, swarm) {
    const eye = this.game.camera.position;
    const on = [];
    this.places.forEach((o, k) => {
      const e = { ...this.now(o, k, T), k };
      const far = e.f.p.distanceTo(eye);
      if (far < NEAR && e.t < LAST) on.push(Object.assign(e, { far }));
    });
    on.sort((a, b) => a.far - b.far);
    for (const o of this.dogs) if (o) o.n = 0;
    const at = { h: 0, b: 0, s: 0, p: 0 };
    const flash = [];
    for (const e of on.slice(0, MOST)) this.one(e, T, at, flash, swarm);
    for (const h of this.halves) (h.count = at.h), (h.instanceMatrix.needsUpdate = true);
    for (const [m, n] of [[this.bits, at.b], [this.sparks, at.s], [this.puffs, at.p]]) (m.count = n), (m.instanceMatrix.needsUpdate = true);
    for (const o of this.dogs) o?.crowd.finish(o.n);
    this.ages.needsUpdate = true;
    this.lamps.forEach((l, i) => ((l.k = flash[i]?.k ?? 0), flash[i] && l.p.copy(flash[i].p)));
    this.hear(on);
  }

  // (anything of it that's right in front of you isn't: you're looking for somewhere to land)
  shy(p) {
    return clamp((p.distanceTo(this.game.camera.position) - 3) / 5);
  }

  one({ t, id, f, far }, T, at, flash, swarm) {
    // (one that hits something, hits it. One that doesn't, they blow in two, as it's nearest)
    const end = f.hits ? HIT : HIT - 0.4 + 0.8 * some(id, 2);
    const holes = [end * (0.5 + 0.1 * some(id, 3)), end * (0.74 + 0.08 * some(id, 4)), end]; // when each of the bangs is
    const since = t - end;
    // the way it's turning over
    _axis.set(some(id, 5) - 0.5, some(id, 6) - 0.5, some(id, 7) - 0.5).normalize();
    _turn.setFromAxisAngle(_axis, some(id, 8) * 6.28 + Math.min(t, end) * (0.35 + 0.5 * some(id, 9)));
    this.path(f, Math.min(t, end), _at);
    const v = _v.copy(f.d).multiplyScalar(-SPEED);
    // where it ends up: into the wall and crumpled, and then off it and away; or on, in two pieces
    const [fall, stuck] = [Math.max(0, since - 2.6), f.hits && since > 0];
    if (stuck) _at.addScaledVector(f.d, -0.9 * clamp(since * 6)).addScaledVector(f.n, 1.1 * fall ** 1.5).y -= 0.9 * fall * fall;
    this.halves.forEach((h, i) => {
      const s = i ? 1 : -1;
      const apart = since > 0 ? (f.hits ? 0.5 * clamp(since * 4) + 0.7 * fall : 2.4 * since) : 0;
      _x.set(s, 0, 0).applyQuaternion(_turn);
      _p.copy(_at).addScaledVector(_x, apart);
      if (since > 0 && !f.hits) _p.addScaledVector(v, since * 0.75);
      _q.setFromAxisAngle(_y.set(some(id + i, 11) - 0.5, 1, some(id + i, 12) - 0.5).normalize(), since > 0 ? s * (f.hits ? 0.25 * clamp(since * 5) + 0.35 * fall : 0.7 * since) : 0).multiply(_turn);
      // (crushed, where it's hit. And gone, a long way down)
      const k = clamp((LAST - t) / 0.8);
      _s.set(1.25 * k * (stuck ? 1 - 0.35 * clamp(since * 7) : 1), 1.25 * k, 1.25 * k);
      h.setMatrixAt(at.h, _m.compose(_p, _q, _s));
    });
    at.h++;
    // the cult, all over it, till it goes. (They hang on: and it's them that's doing it)
    if (since < 0.05) for (let i = 0; i < 8; i++) {
      const s = i % 2 ? 1 : -1;
      const a = some(id + i, 21) * 6.283 + 0.5 * Math.sin(T * 1.3 + i * 2);
      const along = s * (0.9 + 4 * some(id + i, 22) + 0.5 * Math.sin(T * 1.7 + i));
      _n.set(0, Math.cos(a), Math.sin(a)).applyQuaternion(_turn);
      _p.set(along, Math.cos(a) * 2.68, Math.sin(a) * 2.68).applyQuaternion(_turn).add(_at);
      _x.set(some(id + i, 23) > 0.5 ? 1 : -1, 0.6 * Math.sin(T * 2 + i), 0.4).applyQuaternion(_turn);
      swarm.put(_p, _x, _n, 1.15, 0.9, some(id + i, 24));
    }
    // hotdogs, out of the holes in it: a few, and then a lot, and then all the rest of them
    for (let i = 0; i < DOGS; i++) {
      if (far > 46 && i % 2) continue; // (a long way off, half of them's plenty: a phone's got to draw them)
      const who = this.dogs[KIND[(i * 7) % DOGS]];
      if (!who) continue;
      const n = i < 5 ? 0 : i < 13 ? 1 : 2;
      const go = holes[n] + 1.1 * some(id + i, 31) * (n < 2 ? 1 : 0.35);
      const u = t - go;
      if (u < 0) continue;
      this.path(f, Math.min(go, end), _p);
      _d.set(some(id + i, 32) - 0.5, some(id + i, 33) - 0.5, some(id + i, 34) - 0.5).normalize();
      if (n === 2 && f.hits) _d.addScaledVector(f.n, 0.9).normalize();
      const fast = (n === 2 ? 5 + 9 * some(id + i, 35) : 2.5 + 4 * some(id + i, 35));
      const slow = (1 - Math.exp(-0.45 * u)) / 0.45;
      _p.addScaledVector(_d, 1.4 + fast * slow).addScaledVector(v, (n === 2 && f.hits ? 0 : 0.72) * slow).y -= 0.12 * u * u;
      _q.setFromAxisAngle(_y.set(some(id + i, 36) - 0.5, some(id + i, 37) - 0.5, some(id + i, 38) - 0.5).normalize(), some(id + i, 41) * 6 + u * (0.7 + 2 * some(id + i, 39)));
      const big = (1.4 + 0.3 * some(id + i, 40)) * clamp(u * 9) * clamp((LAST - t) / 0.7) * this.shy(_p);
      if (big < 0.02) continue;
      // (about its middle, not its feet; and running on nothing, or having a go at whatever's nearest)
      _m.compose(_p.add(_n.set(0, -who.mid * big, 0).applyQuaternion(_q)), _q, _s.setScalar(big));
      const clip = who.clips[some(id + i, 42) > 0.6 ? who.clips.length - 1 : 0];
      who.crowd.set(who.n++, _m, clip, frameAt(clip, u * (1.5 + some(id + i, 43)) + i / CAST_FPS, true), 0);
    }
    // each of the bangs: fire, sparks and bits. The last one's the big one
    holes.forEach((when, n) => {
      const u = t - when;
      const big = n === 2 ? 1 : 0.45;
      if (u < 0 || u > (n === 2 ? 5 : 1.6)) return;
      this.path(f, Math.min(when, end), _c);
      if (n < 2) _c.addScaledVector(v, u * 0.9);
      flash.push({ p: V(0, 0, 0).copy(_c).addScaledVector(f.hits ? f.n : UP, 2.5), k: big * Math.exp(-u * (n === 2 ? 1.1 : 3)) });
      const count = n === 2 ? PUFFS : 4;
      for (let i = 0; i < count && u < 2.4; i++) {
        const j = id * 3 + n * 40 + i;
        _d.set(some(j, 51) - 0.5, some(j, 52) - 0.5, some(j, 53) - 0.5).normalize();
        if (n === 2 && f.hits) _d.addScaledVector(f.n, 0.5).normalize();
        this.ages.setX(at.p, u * (n === 2 ? 0.8 : 1.3));
        this.puffs.setMatrixAt(at.p++, _m.compose(_p.copy(_c).addScaledVector(_d, big * (1.2 + 5 * (1 - Math.exp(-2.6 * u)) * some(j, 54))), _q.identity(), _s.setScalar(big * (1.3 + 1.8 * some(j, 55)) * Math.min(1, u * 9))));
      }
      if (n < 2) return;
      // (and it burns a bit, where it's stuck)
      if (stuck && since > 0.9 && fall < 0.6) for (let i = 0; i < 4; i++) this.ages.setX(at.p, 0.25 + 0.5 * mod(T * 1.7 + i * 0.27, 1)), this.puffs.setMatrixAt(at.p++, _m.compose(_p.copy(_c).addScaledVector(f.n, 0.6 + 1.6 * mod(T * 1.7 + i * 0.27, 1)).add(_d.set(2.6 * (some(id + i, 56) - 0.5), 1.6 * mod(T * 1.7 + i * 0.27, 1) + some(id + i, 57) - 0.5, 2.6 * (some(id + i, 58) - 0.5))), _q.identity(), _s.setScalar(0.9)));
      const fly = (v0, drag) => (v0 * (1 - Math.exp(-drag * u))) / drag;
      for (let i = 0; i < SPARKS; i++) {
        const life = 0.7 + 2 * some(id + i, 61);
        if (u > life) continue;
        _d.set(some(id + i, 62) - 0.5, some(id + i, 63) - 0.5, some(id + i, 64) - 0.5).normalize();
        if (f.hits) _d.addScaledVector(f.n, 0.6).normalize();
        this.sparks.setMatrixAt(at.s++, _m.compose(_p.copy(_c).addScaledVector(_d, fly(11 + 24 * some(id + i, 65), 1.5)), _q.setFromUnitVectors(_z, _d), _s.set(1, 1, 0.3 + 1.6 * Math.exp(-u * 1.6) * (1 - u / life))));
      }
      for (let i = 0; i < BITS; i++) {
        _d.set(some(id + i, 71) - 0.5, some(id + i, 72) - 0.5, some(id + i, 73) - 0.5).normalize();
        if (f.hits) _d.addScaledVector(f.n, 0.7).normalize();
        const s = (0.25 + 1.3 * some(id + i, 74) ** 2) * clamp((5 - u) / 0.8);
        _p.copy(_c).addScaledVector(_d, fly(4 + 13 * some(id + i, 75), 0.55));
        if (!f.hits) _p.addScaledVector(v, 0.6 * u);
        const k = this.shy(_p);
        this.bits.setMatrixAt(at.b++, _m.compose(_p, _q.setFromEuler(_e.set(u * 4 * some(id + i, 76) + i, u * 3 * some(id + i, 77), i)), _s.set(s * k, 0.09 * k, k * s * (0.4 + 0.6 * some(id + i, 78)))));
      }
    });
  }

  // Each of them, as it goes by and as it goes: how loud's how near. (Under your jets and the steam: those you've got to be able to hear)
  hear(on) {
    const { sound, camera } = this.game;
    for (const { t, id, f, far } of on) {
      const was = this.heard.get(id) ?? t;
      this.heard.set(id, t);
      const near = clamp(1 - far / 80) ** 1.4;
      const at = (when) => was < when && t >= when;
      const play = (list) => { sound.place?.(f.p.x, f.p.z); for (const [n, l, d, r] of list) sound.sfx(n, l * near, d, r); sound.place?.(null); };
      if (at(HIT * 0.55)) play([['sdRumble', 0.55, 0, 0.7], ['boxBreak', 0.4, 0, 0.6]]);
      if (at(HIT * 0.78)) play([['grenade', 0.35, 0, 0.8], ['clang', 0.3, 0.05, 0.4]]);
      if (!at(HIT)) continue;
      play(f.hits ? [['grenade', 1, 0, 0.45], ['thunder', 0.8, 0.04, 0.55], ['clang', 0.6, 0.03, 0.25], ['boxBreak', 0.6, 0.1, 0.5]] : [['grenade', 0.7, 0, 0.6], ['clang', 0.4, 0.05, 0.35]]);
      // (and what it's hit is what you're stood on. Only a shiver: you're trying to jump)
      if (f.hits && !this.game.obs && f.p.distanceTo(camera.position) < 40) this.game.shake = Math.max(this.game.shake ?? 0, 0.16 * (1 - f.p.distanceTo(camera.position) / 40));
    }
    if (this.heard.size > 60) for (const id of [...this.heard.keys()].slice(0, 30)) this.heard.delete(id);
  }
  dispose() {
    for (const o of this.mine) o.dispose?.();
    for (const o of this.dogs) o?.crowd.texture?.dispose(), o?.crowd.meshes.forEach((m) => (m.dispose(), m.material.dispose()));
  }
}
const [_at, _v, _p, _c, _d, _x, _n, _s, _axis, _y] = Array.from({ length: 10 }, () => V(0, 0, 0));
const _z = V(0, 0, 1);
const [_q, _turn, _m, _e] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Euler()];
