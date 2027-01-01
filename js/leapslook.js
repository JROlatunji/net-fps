// How level 3's jumps look (docs/level-3-visual-handoff.md): the same shapes in the same places as leapsview.js, as a station that's being overrun, in the dark, in the opening's own
// colours (the Groom, Dec 26: the same colour scheme as the intro, universally). Nothing in here is anywhere, or does anything: it's only what you see. (?look=0: the plain blocks)
import * as THREE from 'three';
import { Airlock } from './airlock.js';
import { cut } from './rounddoors.js';
import { Checkpoints, FAR, PULL } from './checkpoints.js';
import { Cult } from './cultists.js';
import { NOISE, SNAP } from './devoted.js';
import { picture } from './lab.js';
import { EARTH, Facing } from './earth.js';
import { rayWall } from './geo.js';
import { Flybys } from './flybys.js';
import { Hub } from './hub.js';
import { WayOn } from './roundway.js';
import { Ahead } from './ahead.js';
import { garden, layGarden } from './garden.js';
import { Answers } from './answersview.js';
import { Otherworld, otherworldly } from './otherworld.js';
import { roar } from './roar.js';
import { Flyer } from './flying.js';
import { Haul } from './hauled.js';
import { Implosions, gulp } from './implode.js';
import { CHASING, CHOIR, CLIMBING, CULTIST, STAGGERED, WINDING } from './horde.js';
import { ChoirMob, Palmed } from './palmedview.js';
import { Plunge } from './plungeview.js';
import { Ringed } from './ringedview.js';
import { POURED, Pours } from './pours.js';
import { Jets } from './jets.js';
import { Puffs } from './puffs.js';
import { Hymns } from './hymns.js';
import { Jetstream, jetOf } from './jetstream.js';
import { LOCK } from './level3.js';
import { Horror, roof } from './leapshorror.js';
import { bite, Rams } from './rams.js';
import { Rends } from './rends.js';
import { Swarm } from './leapsswarm.js';
import { outOfReach } from './outofreach.js';
import { suitHands, suitUp } from './spacesuit.js';
import { Spaceman } from './spaceman.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;

// low, mid, top: the mist, under you, level with you and over you. sun: what's lighting it up. key: what falls on the hull from there. land: the pale metal of what YOU CAN LAND on, and nothing
// else is ever that colour. earth, rim: the Earth, and the edge of it. inner: what's burning inside the station. hot: torn metal, sparks and fire. warn: what's about to hit you
// The numbers are opening.js's and hotdogmark.js's
const LOOK = { fill: 0x1d2338, lamp: 0x2a9ad8, earth: 0x0f2b6c, green: 0x223212, rim: 0x8fd4ff, low: 0x03060f, mid: 0x081a2c, top: 0x020308, sun: 0x1c5f8c, key: 0xb4c4ec, hull: 0x9298ac, neon: 0x18aef4, inner: 0xff9a34, hot: 0xffb458, warn: 0xffffff, sail: 0x8a3a08, disc: 1, side: [-0.35, 0.12, -1] };
const LAMPS = 14;
const _home = V(0, 0, 0);
const STAND = new Set(['lit', 'black', 'lip', 'dome']);
const FLOOR = new Set(['floor', 'moss', 'bed', 'hedge']);

const AIR = `
  uniform vec3 low; uniform vec3 mid; uniform vec3 high; uniform vec3 sunC; uniform vec3 sunD; uniform float thick;
  vec3 haze(vec3 v) {
    vec3 c = mix(low, mid, smoothstep(-.75, .02, v.y));
    c = mix(c, high, smoothstep(.02, .62, v.y));
    float s = max(dot(v, sunD), 0.);
    return c + sunC * (pow(s, 6.) * .12 + pow(s, 40.) * .3);
  }
  vec3 mist(vec3 c, vec3 w, float most) {
    vec3 v = w - cameraPosition; float d = length(v);
    return mix(c, haze(v / d), (1. - exp(-pow(d / thick, 1.5))) * most);
  }`;

const VERT = `
  uniform vec2 res;
  varying vec3 vW; varying vec3 vN; varying vec3 vS; varying vec3 vH; varying vec3 vO; varying vec4 vT;
  #ifdef SOLO
    uniform vec4 uTone;
  #else
    attribute vec4 tone;
  #endif
  #ifdef MOVES
    attribute vec3 stir; uniform float time;
  #endif
  void main() {
    #ifdef USE_INSTANCING
      mat4 m = modelMatrix * instanceMatrix;
    #else
      mat4 m = modelMatrix;
    #endif
    vec3 k = vec3(length(m[0].xyz), length(m[1].xyz), length(m[2].xyz));
    vec3 n = mat3(m) * (normal / (k * k));
    vN = normalize(n); vO = normal;
    vH = k * .5;
    #ifdef ROUND
      vS = vec3(uv, 0.);
    #else
      vS = position * k;
    #endif
    #ifdef SOLO
      vT = uTone;
    #else
      vT = tone;
    #endif
    vec4 w = m * vec4(position, 1.);
    #ifdef MOVES
      // (in and out, and never further out than where the wall is)
      float t = time * stir.y + stir.z * 6.283;
      w.xyz += normalize(m[1].xyz) * stir.x * (.5 + .5 * clamp(sin(t) * 2.2, -1., 1.));
    #endif
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
    ${SNAP}
  }`;
// tone.w: 0, the hull; 1, land here; 2, a solar panel; 3, something that'll hit you; 4, a floor; 5, a body; under 0: torn, and how hot
const FRAG = (cut) => `
  ${cut}
  uniform sampler2D map; uniform float time; uniform vec3 keyC; uniform vec3 neon; uniform vec3 inner; uniform vec3 hot; uniform vec3 warn; uniform vec3 sail; uniform vec3 fill;
  uniform vec4 lampP[${LAMPS}]; uniform vec3 lampC[${LAMPS}];
  varying vec3 vW; varying vec3 vN; varying vec3 vS; varying vec3 vH; varying vec3 vO; varying vec4 vT;
  ${AIR}
  float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + vec2(1., 1.)), f.x), f.y); }
  void main() {
    vec3 n = normalize(gl_FrontFacing ? vN : -vN);
    vec2 q; float e = 9.; vec2 half_ = vec2(9.);
    #ifdef ROUND
      q = vS.xy;
    #else
      vec3 a = abs(vO), d3 = vH - abs(vS);
      if (a.y > .5) q = vS.xz, half_ = vH.xz, e = min(d3.x, d3.z);
      else if (a.x > .5) q = vS.zy, half_ = vH.zy, e = min(d3.z, d3.y);
      else q = vS.xy, half_ = vH.xy, e = min(d3.x, d3.y);
    #endif
    float far = distance(vW, cameraPosition);
    float kind = floor(vT.w + .02) < 0. ? vT.w : floor(vT.w + .5);
    vec3 c = vT.rgb, glow = vec3(0.);
    float scorched = 9.;
    #ifndef MOVES
      // (torn right out of the wall: rends.js)
      if (kind == 0.) { scorched = rend(vW); if (scorched < 0.) discard; }
    #endif
    if (kind > 1.5 && kind < 2.5) {
      // two blankets of cells with a gap up the middle, in lengths, and some of it torn away
      bool wide = half_.x > half_.y; vec2 s = wide ? q.yx : q; vec2 hs = wide ? half_.yx : half_;
      float len = mod(s.y + hs.y, 7.);
      vec2 cell = floor(vec2(s.x, s.y) / 1.);
      if (hs.x > 1. && (abs(s.x) < .5 || len < .5 || h2(cell + floor(hs)) > (abs(s.x) > hs.x - 1.6 ? .62 : .93))) discard;
      vec2 g = abs(fract(s) - .5);
      c = max(g.x, g.y) > .43 ? vec3(.42, .24, .07) : vec3(.075, .04, .03) * (.7 + .6 * h2(cell));
      if (sail.r > 0.) c = max(g.x, g.y) > .43 ? sail * .25 : sail * (.8 + .5 * h2(cell)), glow = c * .3;
    } else {
      float t = texture2D(map, q / 3.2).r;
      vec2 cell = floor(q / 1.6);
      float p = h2(cell);
      float big = h2(floor(q / vec2(6.4, 4.8)) + 3.);
      c *= t * (.45 + .4 * p + .45 * big);
      if (p > .93 && kind < .5) c *= .16;
      if (scorched < 1.6) c *= .16 + .84 * smoothstep(.05, 1.1, scorched + .7 * (n2(q * 2.3) - .5));
      // (light at a few of the windows still)
      vec2 w = abs(fract(q / 1.6) - .5);
      #ifndef MOVES
      if (sail.r == 0. && kind == 0. && p < .028 && w.x < .3 && w.y < .14) glow += inner * .75 * (.6 + .4 * step(.2, fract(time * (.3 + p * 20.) + p * 99.)));
      #endif
      if (e < .09 && kind < .5) c *= 1.7;
    }
    vec3 light = mix(low * .55 + mid * .12, high + mid * .1, n.y * .5 + .5) + fill * (.75 + .5 * n.y);
    vec3 shine = vec3(0.), eyeward = normalize(cameraPosition - vW);
    light += keyC * max(0., dot(n, normalize(sunD + vec3(0., .25, 0.)))) * .22;
    for (int i = 0; i < ${LAMPS}; i++) {
      vec3 l = lampP[i].xyz - vW; float d = length(l);
      if (d > lampP[i].w) continue;
      float f = max(0., 1. - d / lampP[i].w);
      l /= max(d, .01);
      light += lampC[i] * f * f * (.25 + .75 * max(0., dot(n, l)));
      float s = max(0., dot(n, normalize(l + eyeward)));
      shine += lampC[i] * f * s * s * s * s * s * s * s * s * s * s;
    }
    if (kind == 0. || kind < 0.) light *= .72; // (the rest of it's darker than where you land, whatever's shining on it)
    if (kind == 1. || kind == 4.) light /= 1. + dot(light, vec3(.2, .5, .3)) * .9, shine /= 1. + shine.b;
    c *= light;
    float most = 1.;
    if (kind == 1. || kind == 4.) {
      // Where you land: metal, paler than the rest of the station and just as dirty. It doesn't glow. What light there is on it is the candles' (leapshorror.js), and it's wet, so it shines
      // in it. From a long way off there's more of that than there ought to be, or you'd never find it
      vec2 g = vW.xz + vW.y * .37;
      float grain = texture2D(map, q / 3.2).r;
      float pool = smoothstep(.25, .75, n2(g * .45) * .65 + n2(g * 1.6) * .35);
      float away = smoothstep(14., 40., far);
      c *= kind == 1. ? 2.1 : 1.25;
      c += neon * grain * away * (.12 + .5 * pool) * (vO.y > .5 ? 1. : .45) * (kind == 1. ? 1. : .3);
      c += shine * (kind == 1. ? .8 : .4) * (.3 + .7 * grain) * smoothstep(.3, .7, n2(g * 2.1));
      most = .6;
    }
    // (a body: nothing but the light that's on it, and a bit, so you can tell what it is)
    if (kind == 5.) c = vT.rgb * (light * 1.5 + .06);
    if (kind == 3.) {
      // (what's about to hit you)
      // (no border to it: cracks, all over, with the cult's own light in them. The Groom, Dec 27)
      float m = n2(q * .9 + 3.) * .65 + n2(q * 2.7) * .35;
      float k = 1. - smoothstep(.0, .035 + far * .0015, abs(m - .5));
      c = c * (.75 + .6 * n2(q * 1.9)) * mix(.35, 1., smoothstep(.02, .3, e + n2(q * 3.1) * .3 - .12)) + (neon * 1.1 + vec3(.25)) * k * (.55 + .45 * sin(time * 5. + m * 40. + q.x));
      most = .7;
    }
    if (kind < 0.) {
      c = c * 1.5 + shine * .35; // (bare metal)
      float k = -kind;
      glow += hot * (pow(k, 3.) * 1.5 + pow(k, 10.) * 1.5);
    }
    gl_FragColor = vec4(mist(c, vW, 1.) + glow * mix(1., exp(-pow(far / thick, 1.5)), kind == 1. ? .35 : .8), 1.);
  }`;

export const dressed = (LeapsView) => class extends LeapsView {
  prep() {
    const { game } = this;
    const L = (this.look = LOOK);
    const C = (v) => ({ value: new THREE.Color(v) });
    this.clock = { value: 0 };
    this.airGlsl = AIR; // (decksview.js)
    this.air_ = { low: C(L.low), mid: C(L.mid), high: C(L.top), sunC: C(L.sun), sunD: { value: V(...L.side).normalize() }, thick: { value: 95 } };
    this.lampP = { value: Array.from({ length: LAMPS }, () => new THREE.Vector4(0, -9999, 0, 1)) };
    this.lampC = { value: Array.from({ length: LAMPS }, () => new THREE.Color(0)) };
    const map = picture(64, 64, (c) => {
      const f = (s, ...r) => ((c.fillStyle = s), c.fillRect(...r));
      f('#c4c4c4', 0, 0, 64, 64);
      for (let i = 0; i < 900; i++) f(i % 3 ? '#0000000c' : '#ffffff10', some(i, 2) * 64, some(i, 3) * 64, 2, 1 + some(i, 4) * 4);
      for (let i = 0; i < 64; i += 32) f('#303030', i, 0, 2, 64), f('#303030', 0, i, 64, 2), f('#ffffff', i + 2, 0, 1, 64), f('#ffffff', 0, i + 2, 64, 1);
      for (const [x, y] of [[5, 5], [28, 5], [5, 28], [28, 28], [37, 37], [60, 37], [37, 60], [60, 60]]) f('#4a4a4a', x, y, 2, 2);
      f('#6a6a6a', 10, 40, 14, 14), f('#2c2c2c', 12, 43, 10, 2), f('#2c2c2c', 12, 48, 10, 2), f('#8a8a8a', 42, 8, 3, 18), f('#8a8a8a', 48, 8, 3, 18);
    });
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    (map.minFilter = THREE.NearestMipmapLinearFilter), (map.generateMipmaps = true);
    this.map = map;
    this.uni = { res: game.ps1.res, map: { value: map }, time: this.clock, keyC: C(L.key), neon: C(L.neon), inner: C(L.inner), hot: C(L.hot), warn: C(L.warn), earth: C(L.earth), green: C(L.green), sail: C(L.sail), disc: { value: L.disc }, fill: C(L.fill), rim: C(L.rim), lampP: this.lampP, lampC: this.lampC, ...this.air_ };
    this.rends = new Rends(this, this.J);
    Object.assign(this.uni, this.rends.uniforms);
    this.stone = (defines, more = {}, o = {}) => { const m = new THREE.ShaderMaterial({ defines, uniforms: { ...this.uni, ...more }, vertexShader: VERT, fragmentShader: FRAG(this.rends.glsl), side: THREE.DoubleSide, ...o }); this.mats.set(m.uuid, m); return m; };
    this.lamps = [];
    this.rounds = { p: [], n: [], u: [], t: [] };
  }
  lamp(p, color, r, k = 1) {
    const o = { p, c: new THREE.Color(color).multiplyScalar(k), r, k: 1 };
    this.lamps.push(o);
    return o;
  }
  // (what the moving things ask for, by the plain blocks' colours)
  mat(color, o = {}) {
    const L = this.look;
    if (color === 0xffffff && o.see === 0.1) return this.steam(); // (plain to see, and you can still see past it)
    if (o.flat) return super.mat({ 0xffb52e: L.neon, 0x59d3e8: 0x9fe6ff, 0x2f9fb8: 0x0c4a78 }[color] ?? color, o);
    const kind = { 0xf2ead6: 1, 0x9fc0d8: 1, 0xe8693f: 3 }[color] ?? 0;
    const k = 'solo' + kind;
    if (!this.mats.has(k)) { const c = new THREE.Color(kind === 1 ? 0x8b8f92 : L.hull); this.mats.set(k, this.stone({ SOLO: 1 }, { uTone: { value: new THREE.Vector4(c.r, c.g, c.b, kind) } })); }
    return this.mats.get(k);
  }
  // Somewhere to land: a piece that's been torn off something. Flat on top and just as high as it is, with its edges bitten in by a hand's width here and there (never out: you can
  // stand on all of what you see), and rough underneath. Where it's joined on to something there's no gap
  chunk(b, tone) {
    const x = b.x1 - b.x0 >= b.z1 - b.z0;
    const [a0, a1, c0, c1] = x ? [b.x0, b.x1, b.z0, b.z1] : [b.z0, b.z1, b.x0, b.x1];
    const id = Math.abs(b.x0 * 7.3 + b.z0 * 3.1 + b.y1);
    const [long, wide] = [a1 - a0, c1 - c0];
    const n = Math.max(3, Math.round(long / 0.65));
    const by = Math.min(0.24, wide * 0.13);
    const at = (a, y, c) => (x ? V(a, y, c) : V(c, y, a));
    const joined = (a, c) => { const p = at(a, 0, c); return this.J.B.some((o) => o !== b && p.x > o.x0 && p.x < o.x1 && p.z > o.z0 && p.z < o.z1 && o.y1 > b.y1 - 0.35 && o.y0 < b.y1); };
    const rows = Array.from({ length: n + 1 }, (_, i) => {
      const q = id + i * 2.7;
      let a = a0 + (long * i) / n;
      const e = i === 0 ? -1 : i === n ? 1 : 0;
      const bite = (k) => by * some(q, k) ** 0.7;
      const [l, r] = [c0 + (joined(a - e * 0.1, c0 - 0.12) ? 0 : bite(221)), c1 - (joined(a - e * 0.1, c1 + 0.12) ? 0 : bite(222))];
      const end = e && !joined(a + e * 0.12, (c0 + c1) / 2);
      const [al, ar] = [a - e * (end ? bite(223) : 0), a - e * (end ? bite(224) : 0)];
      const deep = 0.3 + (0.25 + 0.3 * Math.min(2.5, wide)) * some(q, 225) * (e ? 0.4 : 1);
      const [il, ir] = [0.08 + 0.26 * some(q, 226), 0.08 + 0.26 * some(q, 227)].map((v) => v * wide);
      return [at(al, b.y1, l), at(ar, b.y1, r), at(al - e * 0.15, b.y1 - deep, l + il), at(ar - e * 0.15, b.y1 - deep * (0.6 + 0.6 * some(q, 228)), r - ir)];
    });
    const face = (p, q, r, s, flat) => {
      const g = new THREE.BufferGeometry().setFromPoints([p, q, r, p, r, s]);
      g.setAttribute('uv', new THREE.Float32BufferAttribute([p, q, r, p, r, s].flatMap((v) => (flat ? [v.x, v.z] : [v.x + v.z, v.y - b.y1])), 2));
      this.round(g, tone);
    };
    const up = (p, q, r, s, flat) => (V(0, 0, 0).crossVectors(q.clone().sub(p), r.clone().sub(p)).y > 0 ? face(p, q, r, s, flat) : face(p, s, r, q, flat));
    for (let i = 0; i < n; i++) {
      const [p, q] = [rows[i], rows[i + 1]];
      up(p[0], p[1], q[1], q[0], true);
      face(p[2], q[2], q[3], p[3], true), face(p[0], q[0], q[2], p[2]), face(p[1], p[3], q[3], q[1]);
    }
    for (const e of [rows[0], rows[n]]) face(e[0], e[2], e[3], e[1]);
  }
  // Something that isn't a box, for good. tone(i): [r, g, b, kind] at each corner of it; long: m, along it and round it
  round(geo, tone, [u, v] = [1, 1]) {
    const wall = geo.type === 'CylinderGeometry' ? geo.groups[0].count : 1e9; // (past that it's the ends of it, that are as wide as each other both ways)
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.computeVertexNormals();
    const R = this.rounds;
    R.p.push(...g.attributes.position.array), R.n.push(...g.attributes.normal.array);
    for (let i = 0; i < g.attributes.position.count; i++) R.u.push(g.attributes.uv ? g.attributes.uv.getX(i) * (i < wall ? u : u / 3) : 0, g.attributes.uv ? g.attributes.uv.getY(i) * (i < wall ? v : u / 3) : 0), R.t.push(...(typeof tone === 'function' ? tone(i) : tone));
  }

  still() {
    this.prep();
    const { J, look: L } = this;
    const hull = new THREE.Color(L.hull);
    const tone = (k, kind = 0) => [hull.r * k, hull.g * k, hull.b * k, kind];
    const list = [];
    const [husk, shaft] = [[], []];
    const put = (m, t) => list.push([m, t]);
    const box = (b, t) => put(new THREE.Matrix4().compose(V((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2), new THREE.Quaternion(), V(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0)), t);
    const beam = (a, b, w, d, t) => { const [p, q] = [V(...a), V(...b)]; put(new THREE.Matrix4().compose(p.clone().lerp(q, 0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize()), V(w, p.distanceTo(q), d)), t); };
    // What's hanging off the underneath of somewhere you can land, so it's a piece of something and not a tile: ribs, plates, and what's left of what it was joined to.
    // (all of it lower than your feet by a good way and hardly wider than it is, so there's nothing there to think you can stand on)
    const wreck = (b, id) => {
      const [w, d] = [b.x1 - b.x0, b.z1 - b.z0];
      const n = Math.min(26, Math.max(5, Math.round((w * d) / 1.6)));
      for (let i = 0; i < n; i++) {
        const q = id * 13 + i;
        const [u, v] = [some(q, 201), some(q, 202)];
        const rim = i % 3 === 0; // (along the edges of it, torn)
        const x = b.x0 + w * (rim && w <= d ? Math.round(u) : u);
        const z = b.z0 + d * (rim && w > d ? Math.round(v) : v);
        const long = (0.35 + 1.1 * some(q, 203)) * (rim ? 0.8 : 1);
        const thin = 0.07 + 0.12 * some(q, 204);
        const top = b.y1 - 0.24 - 0.1 * some(q, 205);
        const lean = 0.3 * (some(q, 206) - 0.5);
        beam([x, top, z], [x + lean, top - long, z + 0.3 * (some(q, 207) - 0.5)], rim ? 0.3 + 0.35 * some(q, 208) : thin * 2, thin, tone(0.35 + 0.4 * some(q, 209)));
      }
    };
    for (const b of J.B.flatMap(cut)) {
      if (b.m === 'cap' || b.m === 'can') continue;
      if (b.m === 'glass') { this.add(this.cube, super.mat(0x0c3450, { flat: 1, see: 0.09 }), (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2).scale.set(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0); continue; }
      const other = otherworldly(b); // (through the portal: otherworld.js)
      if (other === 'gone') continue;
      if (other) { (other === 'husk' ? husk : shaft).push([b, tone(0.6, 0)]); continue; }
      const kind = STAND.has(b.m) ? 1 : FLOOR.has(b.m) ? 4 : b.m === 'panel' ? 2 : 0;
      // (the airlock's ours, and it's been looked after)
      const ours = b.z1 > -3.05 && b.z0 < 20.5 && Math.abs(b.x0) < 3.5 && Math.abs(b.x1) < 3.5 && b.y1 > -3 && b.y1 < 7.1;
      if (ours) { box(b, tone(kind === 4 ? 0.8 : 1.5, 0)); continue; }
      if (kind === 1) this.chunk(b, b.m === 'black' && b.y1 === -88 ? tone(0.8, 4) : tone(1, 1)); // (the bottom of the leap: dark, but for the lamp. hub.js)
      else box(b, tone({ inside: 0.8, blocks: 0.7, post: 0.9, pale: 1.2, rock: 0.5, moss: 0.8 }[b.m] ?? 1, kind));
      const green = kind !== 1 && { bed: [0.16, 0.09, 0.05] }[b.m];
      if (green) list.at(-1)[1] = [...green, kind];
      if (kind !== 1) continue;
      wreck(b, list.length);
    }
    Airlock.fit((x0, x1, y0, y1, z0, z1, c) => box({ x0, x1, y0, y1, z0, z1 }, [...c, 0]), (...a) => this.round(...a), tone(1.5));
    // (and the rest of it, that you can't get to)
    const { parts } = outOfReach();
    for (const [x0, x1, y0, y1, z0, z1] of parts) box({ x0, x1, y0, y1, z0, z1 }, tone(0.95));
    for (const c of [...J.CAPS.filter((q) => q.on), ...parts.map(roof)]) {
      const g = new THREE.CylinderGeometry(1, 1, c.long, 12, 1, false, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2).scale(c.half, c.high, 1);
      if (!c.along) g.rotateY(Math.PI / 2);
      this.round(g.translate(c.x, c.y, c.z), tone(0.9), [c.half * 3, c.long]);
    }
    for (const [what, a, b, k] of J.DRESS) {
      if (what === 'can') {
        const [p, q] = [V(...a), V(...b)];
        const long = p.distanceTo(q);
        const turn = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize());
        const at = p.clone().lerp(q, 0.5);
        this.round(new THREE.CylinderGeometry(k, k, long, 16).applyQuaternion(turn).translate(...at.toArray()), tone(1), [k * 6.4, long]);
        // (rings round it)
        for (let i = 0; i <= Math.round(long / 7); i++) this.round(new THREE.CylinderGeometry(k * 1.03, k * 1.03, 0.45, 16).translate(0, -long / 2 + (i * long) / Math.round(long / 7), 0).applyQuaternion(turn).translate(...at.toArray()), tone(0.45), [k * 6.4, 0.45]);
      } else if (what === 'girder') {
        // (four rails, and what's between them: inside where it's solid)
        const [p, q] = [V(...a), V(...b)];
        const turn = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize());
        const long = p.distanceTo(q), h = k * 0.6;
        const at = (x, y, z) => V(x, y, z).applyQuaternion(turn).add(p).toArray();
        for (const x of [-h, h]) for (const z of [-h, h]) beam(at(x, 0, z), at(x, long, z), 0.22, 0.22, tone(0.8));
        const n = Math.round(long / (k * 2));
        for (let i = 0; i < n; i++) { const [y0, y1] = [(i * long) / n, ((i + 1) * long) / n]; const s = i % 2 ? 1 : -1; for (const z of [-h, h]) beam(at(-h * s, y0, z), at(h * s, y1, z), 0.13, 0.13, tone(0.6)); for (const x of [-h, h]) beam(at(x, y0, h * s), at(x, y1, -h * s), 0.13, 0.13, tone(0.6)); }
      } else beam(a, b, 0.5, 0.5, tone(0.8)), beam(a, b, k * 2, 0.12, tone(1, 2));
    }
    for (const [[x, y, z], [a, b]] of J.SHAFT) beam([x - a * 7, y - 27, z - b * 7], [x + a * 8, y + 31, z + b * 8], 2.6, 2.6, tone(0.9));
    for (const c of J.CYL) this.round(new THREE.CylinderGeometry(c.r, c.r, c.y1 - c.y0, 40).translate(c.x, (c.y0 + c.y1) / 2, c.z), tone(1), [105, c.y1 - c.y0]);
    for (const o of J.RING) this.round(new THREE.CylinderGeometry(o.r1, o.r1, 0.3, 40).translate(o.x, o.y - 0.15, o.z), tone(1, 1), [1, 1]);
    this.points = new Checkpoints(this.game, this.root, J.RAILS);
    this.pointLamp = this.lamp(this.points.spot(0), 0xa838ff, 5, 1.6);
    this.machine(tone);
    this.holes(tone);
    this.hub = new Hub(this, tone);
    { const D = J.DOOR; this.wayOn = new WayOn(this, [D.x0 - 0.1, D.y0, (D.z0 + D.z1) / 2]), (this.ahead = new Ahead(this, [386.3, D.y0, (D.z0 + D.z1) / 2])); } // (the way on to the module, out of the room in there)
    // all of it, in two goes
    const g = this.cube.clone();
    g.setAttribute('tone', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(([, t]) => t)), 4));
    const m = new THREE.InstancedMesh(g, this.stone({}), list.length);
    list.forEach(([o], i) => m.setMatrixAt(i, o));
    m.frustumCulled = false;
    this.root.add(m);
    this.weld(this.rounds);
    // (the outside of the place you go to through the portal, and the way down out of it)
    const lump = (l) => {
      const h = this.cube.clone();
      h.setAttribute('tone', new THREE.InstancedBufferAttribute(new Float32Array(l.flatMap(([, t]) => t)), 4));
      const o = new THREE.InstancedMesh(h, m.material, l.length);
      l.forEach(([b], i) => o.setMatrixAt(i, new THREE.Matrix4().compose(V((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2), new THREE.Quaternion(), V(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0))));
      o.frustumCulled = false;
      this.root.add(o);
      return o;
    };
    this.husk = lump(husk);
    // (the way down's somewhere else every go: garden.js. The ones in J.B are the first there was)
    this.dig = () => { const old = this.shaft; this.shaft = lump(garden().shaft.map((b) => [b, shaft[0][1]])); if (old) old.removeFromParent(), old.geometry.dispose(), old.dispose(); };
    this.dig();
    this.living();
    this.airlock = new Airlock(this);
    this.horror = new Horror(this);
    this.flybys = new Flybys(this);
    this.other = new Otherworld(this);
    this.airGlsl = AIR;
    this.plunge = new Plunge(this);
    this.palmed = new Palmed(this);
    this.ringed = new Ringed(this);
    this.choir = new ChoirMob(this);
    this.specks();
  }

  weld(R) {
    const g = new THREE.BufferGeometry();
    for (const [k, v, n] of [['position', R.p, 3], ['normal', R.n, 3], ['uv', R.u, 2], ['tone', R.t, 4]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
    const m = this.add(g, (this.torn ??= this.stone({ ROUND: 1 })));
    m.frustumCulled = false;
    return m;
  }

  // The belly of the machine: its walls are slabs, that go back into it and come out again as far as where the wall really is, with something burning behind them
  machine(tone) {
    const { J, look: L } = this;
    const M = J.MACH;
    const flat = M.half / Math.SQRT2;
    const [ms, ts, st] = [[], [], []];
    const back = new THREE.ShaderMaterial({ uniforms: this.uni, vertexShader: 'varying vec3 vW; uniform vec2 res; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: `${NOISE.replace('float drift', 'uniform float time; float drift')} varying vec3 vW; uniform vec3 neon; ${AIR} void main() { float q = n3(vW * .35 + vec3(0., 0., time * .5)); gl_FragColor = vec4(mist(neon * (.05 + 1.3 * q * q * q), vW, 1.), 1.); }`, side: THREE.DoubleSide });
    this.mats.set('back', back);
    [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([x, y], k) => {
      const turn = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), Math.atan2(y, x) - Math.PI / 2);
      for (const [a, b] of k === 3 ? [[M.from, M.open[0]], [M.open[1], M.to]] : k === 2 ? [[M.from, M.shut[0]], [M.shut[1], M.to]] : [[M.from, M.to]]) {
        const at = (u, h, z) => V(u, h, 0).applyQuaternion(turn).add(V(M.at[0], M.at[1], M.at[2] + z));
        const p = this.add(this.cube, back, ...at(0, flat + 2, (a + b) / 2).toArray());
        p.quaternion.copy(turn), p.scale.set(flat * 2 + 3, 0.2, b - a);
        const [nu, nz] = [7, Math.round((b - a) / 2.6)];
        const [w, l] = [(flat * 2) / nu, (b - a) / nz];
        for (let i = 0; i < nu; i++) for (let j = 0; j < nz; j++) {
          const id = i * 31 + j * 7 + k * 101;
          const deep = k === 2 ? 0.12 : 1.25; // (what you slide down hardly goes back at all: you're on it)
          ms.push(new THREE.Matrix4().compose(at(-flat + (i + 0.5) * w, flat + 0.8, a + (j + 0.5) * l), turn, V(w - 0.14, 1.6, l - 0.14)));
          ts.push(...tone(0.55 + 0.6 * some(id, 3)));
          st.push(deep * some(id, 4), 0.5 + 1.1 * some(id, 5), some(id, 6));
        }
      }
    });
    const g = this.cube.clone();
    g.setAttribute('tone', new THREE.InstancedBufferAttribute(new Float32Array(ts), 4));
    g.setAttribute('stir', new THREE.InstancedBufferAttribute(new Float32Array(st), 3));
    const m = new THREE.InstancedMesh(g, this.stone({ MOVES: 1 }), ms.length);
    ms.forEach((o, i) => m.setMatrixAt(i, o));
    m.frustumCulled = false;
    this.root.add(m);
    // where the bottom of it's torn open: metal, bent out the way everything went
    const out = V(1, -1, 0).normalize();
    const low = V(M.at[0], M.at[1] - M.half, 0);
    const side = V(M.at[0] + M.half, M.at[1], 0);
    const [z0, z1] = [M.at[2] + M.open[0], M.at[2] + M.shut[0]];
    for (const [p, away] of [[low, V(-1, -1, 0)], [side, V(1, 1, 0)]]) this.shards(Array.from({ length: 40 }, (_, i) => [V(p.x, p.y, z0 + ((z1 - z0) * (i + some(i, 61))) / 40), away.clone().normalize(), V(0, 0, 1)]), out, 2.6, 71);
    for (const z of [z0, z1]) this.shards(Array.from({ length: 9 }, (_, i) => [low.clone().lerp(side, (i + 0.5) / 9).setZ(z), V(0, 0, z === z0 ? -1 : 1), V(1, 1, 0).normalize()]), out, 2.4, 73);
    for (const f of [18, 36, 54, 70, 88]) this.lamp(V(M.at[0] - 1, M.at[1] + 5.5, M.at[2] + f), L.lamp, 12, 0.55);
    this.under = J.FLAP.map((o) => Object.assign(this.lamp(V((o.x0 + o.x1) / 2, o.y + 1.1, (o.z0 + o.z1) / 2), L.neon, 8.5, 3), { first: 60 })); // (what comes out from behind it when it swings up)
  }

  // Torn metal, round the edge of a hole. at: [a point on the edge, which way's away from the hole, which way the edge goes]; n: which way it's been bent
  shards(at, n, size, seed) {
    const hull = new THREE.Color(this.look.hull).multiplyScalar(0.85);
    at.forEach(([p, away, along], i) => {
      const s = size * (0.35 + 0.65 * some(i, seed));
      const w = size * (0.16 + 0.2 * some(i, seed + 1));
      const lean = 0.6 * (some(i, seed + 2) - 0.5) * s;
      const mid = p.clone().addScaledVector(away, s * 0.3).addScaledVector(n, s * 0.45).addScaledVector(along, lean * 0.4);
      const tip = p.clone().addScaledVector(away, s * (0.5 + 0.5 * some(i, seed + 3))).addScaledVector(n, s * 0.8).addScaledVector(along, lean);
      const [a, b, c, d] = [p.clone().addScaledVector(along, -w), p.clone().addScaledVector(along, w), mid.clone().addScaledVector(along, -w * 0.6), mid.clone().addScaledVector(along, w * 0.7)];
      const g = new THREE.BufferGeometry().setFromPoints([a, b, d, a, d, c, c, d, tip]);
      g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0.5, 2], 2));
      const heat = some(Math.floor(i / 3), seed + 4) > 0.68 ? 0.45 + 0.35 * some(i, seed + 5) : 0;
      const h = [heat, heat * 0.8, 0.25, heat, 0.25, 0.35, 0.35, 0.25, 0.75 * heat];
      this.round(g, (k) => [hull.r, hull.g, hull.b, -h[k] - 0.04]);
    });
  }
  // A hole blown in the hull, w by h: at p, facing n. What's in it is really there to look into (worked out for each dot of it), though there's nothing behind it
  hole(p, n, w, h, seed, deep = 9) {
    const g = new THREE.Group();
    g.position.copy(p), g.lookAt(p.clone().add(n)), g.updateMatrixWorld(true);
    const N = 15;
    const rim = Array.from({ length: N }, (_, i) => { const a = (i / N) * 6.2832; const k = 0.62 + 0.42 * some(i, seed) + (some(i, seed + 3) > 0.72 ? 0.55 : 0); return V(Math.cos(a) * w * k * 0.5, Math.sin(a) * h * k * 0.5, 0.06); });
    const s = new THREE.Shape(rim.map((v) => new THREE.Vector2(v.x, v.y)));
    const m = new THREE.ShaderMaterial({ uniforms: { ...this.uni, size: { value: V(w * 0.62, h * 0.62, deep) } }, side: THREE.DoubleSide, vertexShader: `uniform vec2 res; varying vec3 vL; varying vec3 vE; varying vec3 vW; void main() { vL = position; vE = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${SNAP} }`, fragmentShader: `
      uniform vec3 size; uniform vec3 inner; uniform vec3 hot; uniform float time; varying vec3 vL; varying vec3 vE; varying vec3 vW; ${AIR}
      void main() {
        vec3 d = normalize(vL - vE); d.z = min(d.z, -.001);
        vec3 t = (vec3(d.x > 0. ? size.x : -size.x, d.y > 0. ? size.y : -size.y, -size.z) - vL) / d;
        float k = min(t.x, min(t.y, t.z)); vec3 p = vL + d * k;
        vec2 q = k == t.z ? p.xy : k == t.x ? p.zy : p.zx;
        vec2 g = abs(fract(q / 1.5) - .5);
        float rib = max(g.x, g.y) > .42 ? .25 : 1.;
        float lamp = 1. / (.35 + .12 * dot(p - vec3(0., size.y * .5, -size.z * .72), p - vec3(0., size.y * .5, -size.z * .72)));
        float f = .75 + .25 * step(.3, fract(time * 1.7)) * step(.2, fract(time * .37));
        vec3 c = inner * rib * lamp * .55 * f;
        if (k == t.z && abs(p.x) < size.x * .55 && abs(p.y - size.y * .1) < size.y * .4) c += inner * .55 * f;
        gl_FragColor = vec4(mist(c, vW, .8), 1.);
      }` });
    this.mats.set(m.uuid, m);
    const face = new THREE.Mesh(new THREE.ShapeGeometry(s), m);
    g.add(face);
    this.root.add(g);
    // black, all round it
    const [cp, cc] = [[], []];
    for (let i = 0; i < N; i++) {
      const [a, b] = [rim[i], rim[(i + 1) % N]];
      const [c, d] = [a, b].map((v, j) => v.clone().multiplyScalar(1.12 + 0.25 * some((i + j) % N, seed + 7)).setZ(0.05));
      for (const [v, o] of [[a, 0.95], [b, 0.95], [d, 0], [a, 0.95], [d, 0], [c, 0]]) cp.push(v.x, v.y, v.z), cc.push(0, 0, 0, o);
    }
    const soot = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(cp, 3)).setAttribute('color', new THREE.Float32BufferAttribute(cc, 4));
    if (!this.mats.has('soot')) this.mats.set('soot', new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
    g.add(new THREE.Mesh(soot, this.mats.get('soot')));
    this.shards(rim.map((v, i) => { const q = v.clone().applyMatrix4(g.matrixWorld); const o = v.clone().setZ(0).normalize(); return [q, o.clone().transformDirection(g.matrixWorld), V(-o.y, o.x, 0).transformDirection(g.matrixWorld)]; }), n.clone(), Math.min(w, h) * 0.26, seed + 11);
    this.lamp(p.clone().addScaledVector(n, 1.2), this.look.inner, Math.max(w, h) * 1.3, 0.7);
    return g;
  }

  // Where they are. (For the pictures: the rest of the level's to come)
  holes() {
    // the end of the station, past where you're going in 3, and over it: it goes while you're stood on the thin one. (Nobody can get anywhere near it)
    this.bang = { p: V(-20, -31, -202), n: V(0, 0, 1) };
    // (nothing there till it goes)
    const was = this.rounds;
    this.rounds = { p: [], n: [], u: [], t: [] };
    const hole = this.hole(this.bang.p.clone().addScaledVector(this.bang.n, 0.02), this.bang.n, 12, 10, 21, 11);
    this.blown = [hole, this.weld(this.rounds)], (this.blownLamp = this.lamps.at(-1));
    this.rounds = was;
    this.hole(V(-18, -29, -123.98), V(0, 0, 1), 3.6, 3.6, 33, 8); // (in the middle of the end of it)
    this.hole(V(38, -47, -185.98), V(0, 0, 1), 4.4, 3.4, 41, 8);
    // Every way in and out: torn (rends.js). None of them's there till it goes: till then it's more of the wall
    const hull = new THREE.Color(this.look.hull);
    this.rends.list.forEach((o, k) => {
      const mine = this.rounds;
      this.rounds = { p: [], n: [], u: [], t: [] };
      this.rends.build(o, k, (g, t) => this.round(g, t), hull);
      (o.mesh = this.weld(this.rounds)), (o.mesh.userData.moves = true), (this.rounds = mine);
      o.seen = o.mid.clone();
      o.lamp = this.lamp(o.mid.clone().addScaledVector(o.dir, 0.9), this.look.inner, 5, 0.5);
    });
  }

  living() {
    const { game } = this;
    this.cult = new Cult(game);
    this.swarm = new Swarm(game, this.cult, 230, { uniforms: this.air_, glsl: AIR });
    this.swarm.safe = outOfReach().safe;
    this.root.add(this.swarm.root);
    this.ends = new Implosions(this.cult, this.root, 2);
    this.endLamps = [0, 1].map(() => Object.assign(this.lamp(V(0, -9999, 0), 0x9fe0ff, 14, 2), { k: 0 }));
    this.men = ['#d8482c', '#3a78c8', '#d8a01e'].map((c) => new Spaceman(game, c));
    for (const m of this.men) this.root.add(m.root);
    // the ones who don't go anywhere: over the tiny hole, and in the room behind some of the portals
    const { CULT, DEN } = this.J;
    this.stood = [...CULT.map((p) => [p, 'chorister']), ...Array.from({ length: 9 }, (_, i) => [[DEN[0] + 4.6 * Math.cos(i * 0.7), DEN[1], DEN[2] + 4.6 * Math.sin(i * 0.7)], i % 3 ? 'chorister' : 'bearer'])].map(([p, kind], i) => {
      const o = this.cult.add(kind, i < 3 ? 1.55 : 0.95, this.root);
      o.root.position.set(...p);
      o.root.rotation.y = Math.PI;
      o.den = i > 2;
      return o;
    });
    this.fire();
  }

  // One of them going up: fire, sparks and bits of it, all worked out from how long ago it was, so that it's the same for everybody
  fire() {
    const { look: L } = this;
    const N = (this.sparksN = 160);
    this.sparks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.05, 1), new THREE.MeshBasicMaterial({ color: L.hot, fog: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), N);
    this.bits = new THREE.InstancedMesh(this.cube, this.stone({ SOLO: 1 }, { uTone: { value: new THREE.Vector4(...new THREE.Color(L.hull).multiplyScalar(0.7).toArray(), 0) } }), 46);
    this.ball = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: { ...this.uni, age: (this.age = { value: 0 }) }, transparent: true, vertexShader: `uniform vec2 res; varying vec3 vN; varying vec3 vP; varying vec3 vL; void main() { vec4 v = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); vL = position + instanceMatrix[3].xyz; vP = v.xyz; vN = mat3(viewMatrix) * mat3(modelMatrix * instanceMatrix) * normal; gl_Position = projectionMatrix * v; ${SNAP} }`, fragmentShader: `uniform float time; uniform float age; uniform vec3 hot; uniform vec3 low; varying vec3 vN; varying vec3 vP; varying vec3 vL; ${NOISE}
      void main() { float f = abs(dot(normalize(vN), normalize(-vP))); float q = drift(vL * .9) * 1.1 + f * .5 - age * .62; if (q < .42) discard;
        vec3 c = q > .72 ? mix(hot, vec3(1.), .8) * 1.3 : q > .56 ? hot : q > .48 ? hot * vec3(.6, .25, .2) : hot * vec3(.12, .06, .05); gl_FragColor = vec4(c, 1.); }` }), 13);
    for (const m of [this.sparks, this.bits, this.ball]) (m.frustumCulled = false), (m.userData.moves = true), this.root.add(m), this.mats.set(m.uuid, m.material);
    this.flashLamp = this.lamp(this.bang.p.clone().addScaledVector(this.bang.n, 3), L.hot, 17, 2);
  }
  burst(t, { p, n, k = 1 } = this.bang) {
    const on = t >= 0 && t < 6;
    for (const m of [this.sparks, this.bits, this.ball]) m.visible = on;
    // (k: how big. The fire's gone sooner out of a small one: you've got to be able to see through it)
    const put = (m, i) => (k !== 1 && (_v.setFromMatrixPosition(_m).sub(p).multiplyScalar(k).add(p), _m.scale(_s.setScalar(k)).setPosition(_v)), m.setMatrixAt(i, _m));
    this.flashLamp.p.copy(p).addScaledVector(n, 3 * k);
    this.flashLamp.k = on ? Math.exp(-t * 1.6) : 0;
    if (!on) return;
    const a = V(0, 1, 0).cross(n).normalize();
    const b = n.clone().cross(a);
    const way = (i, wide, k) => { const q = some(i, k) * 6.2832; const r = wide * Math.sqrt(some(i, k + 1)); return n.clone().addScaledVector(a, Math.cos(q) * r).addScaledVector(b, Math.sin(q) * r).normalize(); };
    const go = (v, drag) => (v * (1 - Math.exp(-drag * t))) / drag;
    for (let i = 0; i < this.sparksN; i++) {
      const d = way(i, 1.5, 81);
      const life = 0.6 + 2 * some(i, 83);
      const far = go(10 + 24 * some(i, 84), 1.6);
      _m.compose(p.clone().addScaledVector(d, far).addScaledVector(a, 3 * (some(i, 85) - 0.5)), _q.setFromUnitVectors(_z, d), _s.set(1, 1, t < life ? 0.25 + 1.3 * Math.exp(-t * 1.5) * (1 - t / life) : 0));
      put(this.sparks, i);
    }
    for (let i = 0; i < 46; i++) {
      const d = way(i, 1.2, 91);
      const big = 0.25 + 1.1 * some(i, 93) ** 2;
      _m.compose(p.clone().addScaledVector(d, go(3 + 15 * some(i, 94), 0.9)), _q.setFromEuler(_e.set(t * 3 * some(i, 95) + i, t * 4 * some(i, 96), i)), _s.set(big, 0.1, big * (0.5 + some(i, 97))));
      put(this.bits, i);
    }
    this.age.value = t / k ** 1.4;
    for (let i = 0; i < 13; i++) {
      const d = way(i, 1.1, 101);
      _m.compose(p.clone().addScaledVector(d, go(1.5 + 7 * some(i, 103), 2)).addScaledVector(a, 5.4 * Math.sin(i * 2.4)).addScaledVector(b, 4.8 * Math.cos(i * 2.4)), _q.identity(), _s.setScalar((0.7 + 1.1 * some(i, 104)) * Math.min(1, t * 7) * (1 + t * 0.35)));
      put(this.ball, i);
    }
    for (const m of [this.sparks, this.bits, this.ball]) m.instanceMatrix.needsUpdate = true;
  }

  // Bits in the air, all round you, wherever you go: so you can tell how fast you're falling
  specks() {
    const N = 420;
    const p = new Float32Array(N * 3).map((_, i) => some(i, 111) * 44);
    const m = new THREE.ShaderMaterial({ uniforms: this.uni, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'uniform float time; varying float vA; void main() { vec3 q = position + vec3(.25, .12, .1) * time; q = mod(q - cameraPosition, 44.) - 22.; float d = length(q); vA = smoothstep(22., 10., d) * smoothstep(1.5, 4., d); gl_Position = projectionMatrix * viewMatrix * vec4(q + cameraPosition, 1.); gl_PointSize = d < 7. ? 2. : 1.; }', fragmentShader: 'uniform vec3 sunC; varying float vA; void main() { gl_FragColor = vec4(sunC * vA * .4, 1.); }' });
    this.mats.set('specks', m);
    this.add(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3)), m).removeFromParent();
    const o = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3)), m);
    o.frustumCulled = false;
    this.root.add(o);
  }

  // What blows out with a block: torn into streaks, going out as fast as it does. All of where it is, is where it gets you
  steam() {
    if (!this.mats.has('steam')) this.mats.set('steam', new THREE.ShaderMaterial({ uniforms: this.uni, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: `uniform vec2 res; varying vec3 vL; varying vec3 vK; void main() { vK = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz)); vL = position; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); ${SNAP} }`, fragmentShader: `uniform float time; uniform vec3 neon; varying vec3 vL; varying vec3 vK; ${NOISE}
      void main() {
        vec3 p = vL * vK; float out_ = vL.z + .5;
        float q = n3(vec3(p.x * 1.4, p.y * 1.4, p.z * .32 - time * 9.)) * .65 + n3(vec3(p.x * 4., p.y * 4., p.z * .9 - time * 17.)) * .35;
        float a = smoothstep(.36, .8, q) * (1. - out_ * .75) + .025;
        // (the same as what's in the candles, and in the cult; and with no edges to it)
        a *= smoothstep(.5, .28, abs(vL.y) + (q - .5) * .4) * smoothstep(1., .7, out_ + (q - .5) * .5);
        a = floor(a * 7. + .5) / 7.;
        gl_FragColor = vec4(neon * a * (.3 + .6 * a) + vec3(.25, .5, .6) * step(.7, a) * a * .5, 1.);
      }` }));
    return this.mats.get('steam');
  }
  moving() {
    super.moving();
    this.rams = new Rams(this, this.pushers);
    this.puffs = new Puffs(this, this.blasts); // (what goes off on the shafts)
    this.hymns = new Hymns(this, this.bolts); // (and what the Choir over the tiny hole sing at you there)
    // (and the machine's slabs and jaws. rams.js)
    const jag = (m, id, lead, tooth) => { const { x, y, z } = m.scale; (m.geometry = bite(this, x, y, z, id, lead, tooth)), (m.material = this.torn), m.scale.setScalar(1); };
    this.beams.forEach(({ k }, i) => jag(k.children[0], 3 + i, [1, 0]));
    this.gates.forEach(({ up, low }, i) => (jag(up, 11 + i, [0, -1], 1.9), low && jag(low, 21 + i, [0, 1], 1.9)));
    // (the last way out isn't a door: it's more of the wall, till it goes)
    const D = this.J.DOOR;
    this.door.material = this.mat(0x111111);
    const [first, last] = [this.rends.list.find((o) => o.first), this.rends.list.find((o) => o.last)];
    this.wayOut = { rend: last, at: { p: V(D.x0, (D.y0 + D.y1) / 2, (D.z0 + D.z1) / 2), n: V(1, 0, 0) }, t: 99 };
    // (the first of all of them's a round door, that opens: rounddoors.js. So there's no hole torn there, ever)
    first.t = -1;
    // (and all the rest: breaches.js has when. But for where the portal comes out: that isn't the station, and nothing's going to blow up)
    for (const o of this.rends.list) {
      if (o.first || o.last) continue;
      if (o.door || Math.abs(o.at[0] - 242) < 0.5) { o.still = true; continue; } // (nor the round door at the bottom of the leap: hub.js)
      o.plug = this.add(this.cube, this.mat(0x111111), ...o.mid.clone().addScaledVector(o.dir, -0.27).toArray());
      o.plug.scale.set(o.dir.x ? 0.5 : o.w + 0.04, o.h + 0.04, o.dir.x ? o.w + 0.04 : 0.5), (o.plug.userData.moves = true);
      o.plug.updateMatrix(), (o.plug.matrixAutoUpdate = true);
      o.boom = { p: o.mid.clone(), n: o.dir.clone(), k: 0.62 };
    }
    this.pours = new Pours(this.rends.list, this.J);
    // (the machine's: it's their own light that goes on when they're level, and blinks before they go)
    const c = new THREE.Color(0x8b8f92);
    for (const f of this.flaps) {
      const slab = f.k.children[0];
      f.glow = { value: new THREE.Vector4(c.r, c.g, c.b, 1) };
      slab.material = this.stone({ SOLO: 1 }, { uTone: f.glow });
    }
  }

  // The mist, what's behind it, and the Earth: a long way down, and dark, with a bright edge to it
  sky() {
    const g = (this.far = new THREE.Group());
    this.root.add(g);
    // (all of it a tenth of the size and right round your head, or it'd be further off than the game draws)
    const all = { uniforms: this.uni, depthWrite: false, depthTest: false, fog: false };
    const vert = 'varying vec3 vD; void main() { vec4 w = modelMatrix * vec4(position, 1.); vD = w.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * w; }';
    const dome = new THREE.ShaderMaterial({ ...all, side: THREE.BackSide, vertexShader: vert, fragmentShader: `varying vec3 vD; uniform float disc; ${AIR} ${NOISE.replace('float drift', 'uniform float time; float drift')}
      void main() { vec3 v = normalize(vD); float q = n3(v * 3.5 + vec3(0., time * .01, 0.)) * .6 + n3(v * 9.) * .4; vec3 c = haze(v) * (.55 + .9 * q);
        float a = degrees(acos(clamp(dot(v, sunD), -1., 1.)));
        vec3 amber = vec3(1., .456, .098);
        if (disc > 0.) c += amber * ((a < 11.3 ? .05 : 0.) + (a < 7.3 ? .09 : 0.) + (a < 4.2 ? .2 : 0.) + (a < 2.4 ? .5 : 0.)), c = a < 1.3 ? vec3(1., .96, .8) : c;
        gl_FragColor = vec4(c, 1.); }` });
    this.home = new Facing();
    const world = new THREE.ShaderMaterial({ ...all, uniforms: { ...this.uni, ...this.home.uniforms }, vertexShader: `varying vec3 vD; varying vec3 vN; void main() { vec4 w = modelMatrix * vec4(position, 1.); vD = w.xyz - cameraPosition; vN = normalize(position); gl_Position = projectionMatrix * viewMatrix * w; }`, fragmentShader: `varying vec3 vD; varying vec3 vN; uniform vec3 earth; uniform vec3 green; uniform vec3 rim; ${EARTH}
      void main() { float f = 1. - max(0., dot(vN, -normalize(vD))); vec3 g = ground(normalize(vN)); float land = step(g.b, max(g.r, g.g) * 1.02); vec3 c = mix(earth * (.25 + 1.6 * g.b), green * (.35 + 6. * g.g), land) ; c = mix(c, earth * 1.1 + rim * .07, clouds(normalize(vN)) * .8); c += rim * (pow(f, 16.) * .95 + pow(f, 5.) * .12); gl_FragColor = vec4(c, 1.); }` });
    this.mats.set('dome', dome), this.mats.set('world', world);
    this.add(new THREE.SphereGeometry(900, 32, 24), dome, 0, 0, 0, g).renderOrder = -9;
    this.globe = this.add(new THREE.SphereGeometry(2400, 96, 60), world, 0, -2600, 0, g);
    (this.globe.renderOrder = -8), (this.globe.userData.moves = true);
    const n = 500;
    const p = new Float32Array(3 * n);
    for (let i = 0; i < n; i++) { const u = some(i, 21) * 1.1 - 0.1; const a = some(i, 22) * 6.283; const q = Math.sqrt(1 - u * u); p.set([q * Math.cos(a) * 3000, u * 3000, q * Math.sin(a) * 3000], i * 3); }
    const st = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3)), new THREE.PointsMaterial({ color: 0x8a94a8, size: 1, sizeAttenuation: false, fog: false, depthWrite: false, depthTest: false }));
    (st.frustumCulled = false), (st.renderOrder = -8.5);
    g.add(st);
    for (const o of g.children) o.frustumCulled = false;
    g.scale.setScalar(0.1);
  }

  // Everybody who isn't you. t: s since the bang, for now
  // time: the clock everybody shares; bang: s since the wall in 3 went (under 0: it hasn't)
  play(time, bang, dt = 0) {
    const { swarm: S } = this;
    S.begin();
    // 3: one of the crew, and what's after him
    // (along the end of the station, with the Sun behind them, every 14 s)
    const run = ((time % 14) + 14) % 14;
    const gone = -54 + run * 6.2;
    const him = this.men[0].root;
    const top = -24 + 3.5;
    him.visible = gone < 1;
    if (him.visible) this.men[0].run(time * 12), him.position.set(gone, top - 0.1, -209), (him.rotation.y = Math.PI / 2), him.scale.setScalar(1.25);
    [[0.6, 2.6], [-0.9, 3.9], [1.3, 5.6], [-0.2, 7]].forEach(([z, back], i) => gone - back > -55 && gone - back < 1 && S.put(V(gone - back, top - 0.12, -209 + z), V(1, 0, 0), V(0, 1, 0), 1.3, 1, some(i, 5)));
    // 6: all over the inside of the machine
    const M = this.J.MACH;
    const flat = M.half / Math.SQRT2;
    // (only along the very top of it, over your head, and well past where you come in)
    for (let i = 0; i < 30; i++) {
      const k = i % 2;
      const out = V(k ? -1 : 1, 1, 0).normalize();
      const side = V(-out.y, out.x, 0);
      const f = 35 + ((i * 2.45 + time * (0.8 + some(i, 12))) % 73);
      const u = (k ? -1 : 1) * (3.3 + 2.6 * some(i, 13) + 0.3 * Math.sin(time * 0.6 + i));
      S.put(V(M.at[0], M.at[1], M.at[2] + f).addScaledVector(out, flat - 0.02).addScaledVector(side, u), V(0, 0, some(i, 14) > 0.3 ? -1 : 1).addScaledVector(side, 0.5 * (some(i, 15) - 0.5)), out.clone().negate(), 0.95, 0.8, some(i, 16));
    }
    const pull = 37 + ((time * 1.6) % 58);
    const m1 = this.men[1];
    m1.flail(time);
    m1.root.position.set(M.at[0] - 0.6, M.at[1] + 6.4, M.at[2] + pull), m1.root.rotation.set(2.5, 0.5, 0.3);
    [[0.6, 1.2, pull + 1], [-1.9, 0.9, pull + 1.4]].forEach(([x, y, f], i) => S.put(V(M.at[0] + x * 0.5 - 0.2, M.at[1] + 7.6 + y * 0.3, M.at[2] + f), V(0.3, 0.2, 1), V(x > -2 ? -0.5 : 0.7, -0.7, 0).normalize(), 1, 0.9, 0.3 + i * 0.3));
    // and out of the hole, after him
    const t = bang;
    const m2 = this.men[2];
    m2.root.visible = t >= 0 && t < 5;
    // (and the last of the walls between you and the rest of it: that one goes away from you)
    const W = this.wayOut;
    const last = this.rends.list.reduce((a, o) => (o.boom && o.t >= 0 && o.t < Math.min(5, a?.t ?? 9) && !(t >= 0 && t < o.t) ? o : a), null);
    if (last) this.burst(last.t, last.boom);
    else if (W.t >= 0 && W.t < 5) this.burst(W.t, W.at);
    else this.burst(t);
    for (const o of this.blown) o.visible = t >= 0;
    this.blownLamp.k = t >= 0 ? 1 : 0;
    if (t >= 0) {
      const { p, n } = this.bang;
      // (off to the right and up a bit: never over to where anybody's jumping)
      const way = V(0.3, 0.12, 1).normalize();
      const on = (k) => p.clone().addScaledVector(way, k);
      const back = clamp((t - 2.4) / 2.2);
      const out = 10.5 * (1 - Math.exp(-1.7 * t)) - 13 * back * back * (3 - 2 * back); // (and they drag him in again)
      m2.flail(time * 1.1), m2.root.position.copy(on(out)).add(_v.set(0, -0.9, 0)), m2.root.rotation.set(0.5, -0.9, 0.5), m2.root.scale.setScalar(1.15);
      [[1.5, -0.55, -0.5], [2.9, 0.7, 0.25], [4.5, -0.9, 0.3], [6, 0.9, -0.4], [7.6, -0.3, 0.6]].forEach(([k, x, y], i) => t < 5 && out - k > -0.8 && S.put(on(out - k).add(_v.set(x, y - 0.8, 0)), way.clone().add(V(-x * 0.25, 0.25 - y * 0.2, 0)), V(-0.5 + 0.2 * i, 1, -0.2).normalize(), 1.15, 1, some(i, 18)));
      for (let i = 0; i < 7; i++) { const a = [0.2, 1.1, 2, 2.75, 3.7, 4.6, 5.5][i]; const o = V(Math.cos(a), Math.sin(a), 0); const r = 6.3 + (i % 3) * 0.9; S.put(p.clone().addScaledVector(o, r).addScaledVector(n, 0.05), o.clone().addScaledVector(n, 0.4), n.clone(), 1.1, 1, some(i, 19)); }
    }
    // out of whatever's just gone; and the ones that are after you
    this.rends.list.forEach((o, k) => o.t >= 0 && o.t < POURED && o.mid.distanceTo(this.game.camera.position) < 90 && this.pours.put(k, o.t, S));
    for (const [id, d] of this.game.dogs) if (d.kind === CULTIST && !(this.game.time - this.lost?.get(id) < 2)) this.creeper(S, id, d, time);
    this.choir.update([...this.game.dogs].filter(([, d]) => d.kind === CHOIR), this.lost, time);
    this.horror.crawl(time, S);
    this.ends.update(dt);
    const lit = this.ends.all.filter((o) => o.on);
    this.endLamps.forEach((l, i) => ((l.k = lit[i]?.k ?? 0), lit[i] && l.p.copy(lit[i].at)));
    if (this.lockT === undefined || this.lockT > LOCK.end) this.flybys.update(time, time, S);
    S.end();
  }

  // One of them that's come for you (creepers.js)
  creeper(S, id, d, time) {
    (this.seen ??= new Map()).set(id, d); // (for killed: by the time you hear about it, it's not in game.dogs)
    if (this.seen.size > 24) this.seen.delete(this.seen.keys().next().value);
    const f = _w.set(-Math.sin(d.yaw), 0, -Math.cos(d.yaw));
    const at = _v.set(d.x, d.y + 0.02, d.z);
    const k = (d.rear = (d.rear ?? 0) + ((d.state === WINDING ? 1 : 0) - (d.rear ?? 0)) * 0.3);
    d.flash = Math.max(0, d.flash - 0.08);
    if (d.state === CLIMBING) S.put(at, _u.set(0, 1, 0), _n.copy(f).negate(), 1.2, 1, some(id, 5), true);
    else S.put(at, _u.copy(f).add(_n.set(0, 0.9 * k, 0)), _n.set(0, 1, 0).addScaledVector(f, -0.9 * k - 0.6 * d.flash).normalize(), 1.2 + 0.15 * k, d.state === CHASING ? 1 : k > 0.3 ? 0.5 + 0.5 * Math.sin(time * 30) : d.state === STAGGERED ? 0.9 : 0.1, some(id, 5), true);
  }

  // One of them's dead: hit, or over the edge (implode.js)
  killed(e) {
    const { game } = this;
    const d = game.dogs.get(e.id) ?? this.seen?.get(e.id);
    (this.lost ??= new Map()).set(e.id, game.time); // (it can still be in what the host sends for a moment)
    game.dogs.delete(e.id);
    const o = { x: e.x, y: e.y, z: e.z, yaw: 0, state: STAGGERED, ...d, flash: 0 };
    const v = e.what === 'lost' ? V(0, -9, 0) : V((e.dx ?? 0) * 2.8, 0.6, (e.dz ?? 0) * 2.8);
    if (e.kind === CHOIR || d?.kind === CHOIR) return void this.gulped(this.ends.go('chorister', this.choir.pose(e.id, o), { gait: 0, id: some(e.id, 5), v }));
    let how = null;
    this.creeper({ put: (at, way, up, size, gait, id) => (how = [this.swarm.pose(at, way, up, size).clone(), gait, id]) }, e.id, o, this.clock.value);
    this.gulped(this.ends.go('runner', how[0], { gait: how[1], id: how[2], v }));
  }
  gulped(it) {
    const { game } = this;
    const near = clamp(1 - it.at.distanceTo(game.camera.position) / 32);
    if (this.jet?.ready) gulp(this.jet.ready, this.jet.out(this.jet.ready), this.jet.ready.currentTime + 0.01, 0.9 * near, it.slow);
  }

  hud() {
    // (everything that isn't there while you're through the portal: all of it, but that and your own checkpoint)
    this.hull = new THREE.Group();
    this.hull.userData.moves = true;
    for (const o of [...this.root.children]) if (![this.other.root, this.points.root, this.shaft, this.plunge.root, this.palmed.root, this.palmed.shards, this.ringed.root, this.ringed.over].includes(o)) this.hull.add(o);
    this.root.add(this.hull);
    super.hud();
    // (the edge of your own helmet)
    this.visor = document.createElement('div');
    this.visor.style.cssText = 'position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse 72% 88% at 50% 50%,transparent 74%,#0a182855 84%,#050b14cc 94%,#02040a 100%),linear-gradient(115deg,transparent 12%,#bfe4ff12 16%,#bfe4ff08 21%,transparent 24%)';
    this.el.prepend(this.visor);
  }
  // Everybody's jets: yours, and whoever's near you
  hear(d, time) {
    const { game } = this;
    this.jet ??= new Jets(game.sound);
    const all = game.lastView ?? {};
    const eye = game.camera.position;
    const ids = new Set();
    for (const [id, m] of Object.entries(all)) {
      if (!m?.lp || id.includes(':')) continue;
      const me = id === game.net?.myId && !game.obs;
      const p = me ? game.leaper ?? m : m;
      const level = me ? 0.85 : 0.55 * Math.max(0, 1 - Math.hypot(p.x - eye.x, p.y - eye.y, p.z - eye.z) / 32) ** 1.5;
      ids.add(id), this.jet.update(id, p, Math.max(0, p.fu ?? this.J.P.fuel) / this.J.P.fuel, d.lp?.k ? 0 : level, time);
    }
    this.jet.keep(ids);
  }
  // Whoever the magnet's got (hauled.js)
  haul(dt) {
    for (const [id, o] of this.game.remote) if (o.haul && !o.haul.update(this.game.lastView?.[id] ?? o.haul.to, dt)) o.haul = null;
  }
  // Off the ground: what everybody looks like (flying.js), and what yours feel like from in there
  fly(d, dt, time) {
    const { game } = this;
    this.glows ??= Array.from({ length: 3 }, () => Object.assign(this.lamp(V(0, -9999, 0), this.look.neon, 7, 1.5), { k: 0 }));
    let n = 1;
    const eye = game.camera.position;
    const left = (m) => Math.max(0, m.fu ?? this.J.P.fuel) / this.J.P.fuel;
    const near = [];
    for (const [id, o] of game.remote) {
      const m = game.lastView?.[id];
      if (!o.flyer || !m) continue;
      o.flyer.stream = this.stream; // (they can outlast a level)
      o.flyer.update(o.haul ? { lp: 1, g: 0 } : m, dt, time, left(m), eye); // (hauled: their jets are out)
      if (o.flyer.lit > 0.05) near.push([o.group.position.distanceToSquared(eye), o]);
    }
    // (there are only lights for the nearest two)
    for (const [, o] of near.sort((a, b) => a[0] - b[0]).slice(0, 2)) this.glows[n].p.copy(o.group.position), this.glows[n].c.copy(o.flyer.color).multiplyScalar(1.5), (this.glows[n++].k = Math.min(1, o.flyer.lit));
    const me = game.obs ? null : game.leaper;
    const lit = me && !me.g && !d.lp?.k;
    if (lit && me.ju && !this.pushed) (this.kicked = 1), (this.puffed = false), (game.shake = Math.max(game.shake ?? 0, 0.2));
    this.pushed = Boolean(me?.ju);
    this.kicked = (this.kicked ?? 0) * Math.exp(-3 * dt);
    if (lit && me.fl) game.shake = Math.max(game.shake ?? 0, 0.045);
    this.glows[0].p.copy(game.camera.position).y -= 1.5;
    this.glows[0].k = lit ? Math.max(this.kicked, me.fl ? 0.55 + 0.15 * Math.sin(time * 40) : 0) : 0;
    for (; n < 3; n++) this.glows[n].k = 0;
    this.mine(lit ? me : null, dt);
    this.stream.update(dt);
  }
  // Yours, from in there: your colour, on what's under you and on what's left of them (only ever the one colour on that, even if you've two jets: his), and your own smoke behind you
  mine(me, dt) {
    const { game, stream: S } = this;
    const hue = game.obs ? null : jetOf(game.combat?.role);
    if (hue !== null && this.hue !== hue) (this.hue = hue), (this.own = new THREE.Color(hue)), (this.own2 = new THREE.Color(jetOf(game.combat?.role, 1))), this.glows[0].c.copy(this.own).multiplyScalar(1.5), (this.fill.style.background = `#${this.own.getHexString()}`);
    const on = me ? Math.max(this.kicked > 0.12 ? this.kicked * 1.6 : 0, me.fl ? 0.8 : me.bu ? 0.4 : 0) : 0;
    if (on <= 0.05) return void (this.vents = null);
    this.vents ??= [{}, {}];
    const [sin, cos] = [Math.sin(me.yaw), Math.cos(me.yaw)];
    _v.set(0, -1, 0);
    this.vents.forEach((o, i) => { const e = (i ? 1 : -1) * 0.14; S.trail(o, _w.copy(game.camera.position).add(_u.set(sin * 0.4 + cos * e, -0.75, cos * 0.4 - sin * e)), _v, i ? this.own2 : this.own, on, dt); });
    if (this.puffed === false) (this.puffed = true), S.ring(_w.copy(game.camera.position).setY(_w.y - 1.2), this.own, 10, 3.4, 0.22, 2.2, this.own2);
  }
  // One of the ways through goes
  boom(o) {
    const { sound, camera } = this.game;
    const near = clamp(1 - o.mid.distanceTo(camera.position) / 70);
    sound.place?.(o.mid.x, o.mid.z);
    sound.sfx('grenade', 1.2 * near, 0, 0.5), sound.sfx('thunder', 0.9 * near, 0.04, 0.6), sound.sfx('boxBreak', 0.7 * near, 0.08, 0.5), sound.sfx('clang', 0.6 * near, 0.3, 0.35);
    sound.place?.(null);
    if (!this.game.obs) this.game.shake = Math.max(this.game.shake ?? 0, 0.32 * near ** 2);
  }
  // Everybody you can see has got theirs on
  suits() {
    for (const o of this.game.remote.values()) if (o.figure && !o.suit) {
      o.suit = suitUp(o.figure, this.game, o.char) ?? 1;
      if (o.suit.jets) o.flyer = new Flyer(o, o.suit, this.uni, this.stream);
      // (their outline, through walls: made again, round the suit. Now, and not next frame: in the last fight they're about to be given their armour and gun (decksview.js arm), and it's not to be made of those)
      for (const e of o.echo ?? []) e.removeFromParent();
      o.echo = this.game.addEcho(o);
      for (const e of o.echo) e.visible = false; // (till game.js says so)
    }
    suitHands(this.game, true);
  }
  // The camera, for the start of it (game.js cutCamera): true while it's on
  film(d) {
    const T = this.lockT;
    this.jets.style.visibility = T !== undefined && T < LOCK.end ? 'hidden' : '';
    if (d?.st !== 'leaps' || T === undefined || T >= LOCK.end || !this.airlock.shot) return this.dark(0);
    const { game } = this;
    game.hud.setCinematic(true);
    document.body.classList.add('filming');
    for (const o of game.remote.values()) o.group.visible = false;
    game.weapon.visible = false;
    this.airlock.film(game.camera, T, game.time, game.baseFov);
    this.dark(1 - soft(T / 0.7)); // (out of the light in its face: opening.js)
    (game.filmed = true), (game.cutT = T), (game.cutOut = undefined);
    (game.cutPos = game.camera.position.clone()), (game.cutQuat = game.camera.quaternion.clone());
    return true;
  }
  dark(k) {
    const { cover } = this.game.scenery ?? {};
    if (cover && this.root.visible) {
      cover.visible = k > 0.01, cover.material.color.set(0xffffff), (cover.material.opacity = Math.min(1, k));
      cover.position.copy(this.game.camera.position).add(new THREE.Vector3(0, 0, -0.3).applyQuaternion(this.game.camera.quaternion)), cover.quaternion.copy(this.game.camera.quaternion);
    }
    return false;
  }
  react(e) {
    super.react(e);
    const { game, points: P } = this;
    const mine = e.p !== undefined && e.p === game.net?.myId && !game.obs;
    if (e.what === 'start') P.reach(0, true), (this.plugged = false);
    this.plunge.react(e, mine), this.palmed.react(e, mine), this.ringed.react(e, mine);
    if (e.what === 'landed') { const near = Math.max(0, 1 - Math.hypot(e.x - game.camera.position.x, e.y - game.camera.position.y, e.z - game.camera.position.z) / 30); game.sound.sfx('sdLand', 0.6 * near, 0, 1.2), game.sound.sfx('splat', 0.4 * near, 0.02, 0.9); }
    if (e.what === 'letout') { const o = this.points.spot(7).distanceTo(game.camera.position) < 60 ? 1 : 0.25; game.sound.sfx('sdRoar', 0.8 * o, 0, 0.7), game.sound.sfx('thunder', 0.7 * o, 0.1, 0.6); }
    if (e.what === 'rail' && (mine || (game.obs && e.n > P.at))) P.reach(e.n);
    // (only your own checkpoints: where anybody else has got to is their business. But being pulled back to it, everybody sees: hauled.js)
    if (e.what === 'fell' && mine) P.fell(e.n, null);
    else if (e.what === 'fell') {
      const av = game.remote.get(e.p);
      const to = this.J.RAILS[e.n];
      // (too far to be anything but a blur? They're just there)
      if (av && to && av.group.position.distanceTo(P.spot(e.n)) < FAR) (av.haul = new Haul(av, to, PULL)), P.fell(e.n, () => (game.remote.get(e.p) === av ? av.haul?.chest : null));
    }
    const hear = (n, l, w, r) => (game.sound.place?.(e.x, e.z), game.sound.sfx(n, l * Math.max(0, 1 - _v.set(e.x, e.y, e.z).distanceTo(game.camera.position) / 30), w, r), game.sound.place?.(null));
    if (e.what === 'bolt') this.hymns.sing(e);
    if (e.what === 'hit') this.hymns.hit(e.b, mine);
    if (e.what === 'creep') hear('clang', 0.45, 0, 0.8), hear('clang', 0.3, 0.35, 1.1), hear('clang', 0.35, 0.7, 0.95);
    if (e.what === 'lost') this.killed(e);
    if (e.what === 'rear') hear('sdRumble', 0.6, 0, 1.9);
    if (e.what === 'back' && mine) P.back();
  }
  // (once the camera's where you are: game.js)
  reel(dt) {
    if (this.root.visible) this.points.reel(dt);
  }
  dispose() {
    suitHands(this.game, false);
    this.jet?.keep(null), this.stream?.dispose();
    this.rends.dispose(), this.airlock.dispose(), this.points.dispose(), this.swarm.dispose(), this.ends.dispose(), this.horror.dispose(), this.flybys.dispose(), this.other.dispose();
    super.dispose();
  }

  // (earth.js; the decks and the scene before them have this Earth too. It's only somewhere else altogether when you are)
  turnHome(dt) {
    const eye = this.game.camera.position;
    const cut = (this.homeEye ??= V(0, 1e6, 0)).distanceTo(eye) > 25;
    // (every so often: is there something in front of New Zealand? Then it's on its way to where there isn't)
    if (cut || (this.homeLook = (this.homeLook ?? 0) - dt) < 0) (this.homeLook = 0.4), (this.homeTo = this.home.clear(this.game.camera, _home.set(eye.x, -2600, eye.z), 2400, (o, w) => rayWall(o.x, o.y, o.z, w.x, w.y, w.z, 120) < 120) ?? undefined);
    this.home.update(this.game.camera, _home.set(eye.x, -2600, eye.z), 2400, dt, { cut, go: Boolean(this.homeTo), spot: this.homeTo });
    this.homeEye.copy(eye);
  }

  update(d, dt, time) {
    super.update(d, dt, time);
    if (!this.root.visible) return d.st === 'decks' ? undefined : (this.jet?.keep(null), void suitHands(this.game, false)); // (the decks have the same suits: decksview.js)
    { const k = this.rends.list.findIndex((o) => o.door); const when = d.lp?.r?.[k]; this.hub.update(when ? Math.max(0, (this.T ?? 0) - when) : -1); }
    this.wayOn.update(d.lp?.of > 0 && d.lp.n >= d.lp.of, dt, this.game.camera.position.distanceTo(this.wayOn.root.position) < 60);
    { const p = this.game.camera.position; this.ahead.update(p.x > 346 && p.y < -80 && p.y > -92, time); }
    const clock = this.game.leaper?.T !== undefined && !this.game.obs ? this.game.leaper.T + this.game.stepAcc : this.T;
    // (it's night down there by the time you get to the leap of faith: all there is to see is one small light)
    { const n = clamp((this.game.camera.position.x - 279) / 22); const k = 1 - 0.9 * n * n * (3 - 2 * n); for (const c of ['earth', 'green', 'rim']) this.uni[c].value.set(this.look[c]).multiplyScalar(k); }
    { const M = this.J.MACH; const near = Math.hypot(this.game.camera.position.x - M.at[0], this.game.camera.position.z - M.at[2] - 60) < 170; for (const { k } of this.beams) k.visible = near; for (const { up, low } of this.gates) (up.visible = near), low && (low.visible = near); }
    this.rams.update(clock), this.puffs.update(clock, this.jet), this.hymns.update(dt, time, this.stood);
    for (const f of this.flaps) (f.glow.value.w = f.lit.visible ? 1 : 0), (f.lit.visible = false);
    this.flaps.forEach((f, i) => (this.under[i].k = f.glow.value.w ? 1 : 0.08));
    this.far.position.copy(this.game.camera.position);
    this.globe.position.y = -2600 - this.game.camera.position.y;
    this.turnHome(dt);
    const W = this.wayOut;
    if (!d.lp?.o) W.t = -1;
    else if (W.t < 0) (W.t = 0), this.game.sound.sfx('grenade', 1.2, 0, 0.5), this.game.sound.sfx('thunder', 0.8, 0.05, 0.6);
    else W.t += dt;
    this.door.visible = W.t < 0;
    W.rend.t = W.t;
    this.rends.list.forEach((o, k) => {
      if (o.plug) {
        const when = d.lp?.r?.[k];
        const was = o.t;
        (o.t = when ? Math.max(0, (this.T ?? 0) - when) : -1), (o.plug.visible = o.t < 0);
        if (was === -1 && o.t >= 0 && o.t < 1.5) this.boom(o);
      }
      if (o.still) return void ((o.mesh.visible = false), (o.lamp.off = true));
      (o.mesh.visible = o.t >= 0 && o.mid.distanceTo(this.game.camera.position) < 120), (o.lamp.off = o.t < 0), (this.rends.uniforms.rendP.value[k].w = o.t >= 0 ? 1 : 0);
    });
    // (how it starts: in the airlock)
    const lock = d.lp?.k ? this.T : undefined;
    this.lockT = lock;
    this.airlock.update(lock, time, dt, this.T, d.lp?.h ? this.T - d.lp.h : -1);
    if (lock !== undefined && lock >= LOCK.plug + 0.6 && !this.plugged) (this.plugged = true), this.points.reach(0, false, true);
    if (lock !== undefined && lock < LOCK.plug + 0.6) (this.plugged = false), this.points.lift();
    this.points.held.visible = this.points.halo.visible = lock === undefined || lock >= LOCK.plug; // (somebody's carrying it, till then)
    this.stream ??= new Jetstream(this.root, this.uni);
    this.suits();
    this.haul(dt);
    this.fly(d, dt, time);
    this.hear(d, time);
    const down = lock === undefined ? 1 : Math.max(0, Math.min(1, (lock - LOCK.turn - 0.1) / 0.55));
    const visor = this.game.obs ? (this.game.obs.eyes ? 1 : 0) : down; // (the TV: only through somebody's eyes, leapscam.js)
    if (this.visorAt !== visor) (this.visorAt = visor), (this.visor.style.transform = `translateY(${-110 * (1 - visor) ** 2}%)`);
    if (d.lp?.g) layGarden(d.lp.g);
    if (this.other.of !== garden()) this.dig(), this.other.plant();
    const away = (this.elsewhere = this.other.update(time, dt));
    const falling = [this.plunge, this.palmed, this.ringed].map((o) => o.update(time, dt)).some(Boolean); // (through one of the wrong ones: plungeview.js, palmedview.js, ringedview.js)
    this.hull.visible = !away && !falling, (this.husk.visible = !this.other.root.visible && !falling);
    if (away) roar(this.game.sound, 0, 90);
    else if (falling); // (there's nobody but them)
    else this.horror.update(this.T ?? time, time, dt);
    (this.answers ??= new Answers(this)).update(this.T ?? time, d, away, this.horror.lords[2]); // (which of the portals it is)
    this.points.update(time, dt), this.points.spot(this.points.at, this.pointLamp.p);
    this.clock.value = time;
    this.cult.time.value = time;
    if (d.lp?.b && !this.heard && this.T - d.lp.b < 1 && this.T >= d.lp.b) (this.heard = true), this.game.sound.sfx('grenade', 1, 0, 0.5), this.game.sound.sfx('thunder', 0.7, 0.05, 0.6);
    if (!d.lp?.b) this.heard = false;
    if (!away && !falling) this.play(this.T ?? time, this.bangAt ?? (d.lp?.b ? (this.T ?? 0) - d.lp.b : -1), dt);
    const { x, z } = this.game.camera.position;
    for (const o of this.stood) {
      o.root.visible = Math.hypot(o.root.position.x - x, o.root.position.z - z) < 75;
      if (o.den) o.root.rotation.y = Math.atan2(x - o.root.position.x, z - o.root.position.z);
    }

    // the lights that matter most from where you are
    const eye = this.game.camera.position;
    for (const o of this.lamps) {
      if (o.burn) o.k = 0.82 + 0.12 * Math.sin(time * 7 + o.burn) + 0.1 * Math.sin(time * 17.3 + o.burn * 3) * Math.sin(time * 1.9 + o.burn);
      o.s = o.k > 0.02 && !o.off ? eye.distanceTo(o.p) - o.r * 1.5 - (o.first ?? 0) : 1e9;
    }
    this.lamps.sort((a, b) => a.s - b.s);
    for (let i = 0; i < LAMPS; i++) { const o = this.lamps[i]; this.lampP.value[i].set(o.p.x, o.p.y, o.p.z, o.r), this.lampC.value[i].copy(o.c).multiplyScalar(o.s < 1e9 ? o.k : 0); }
  }
};
const [_w, _u, _n] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
const [_m, _q, _s, _e, _v, _z] = [new THREE.Matrix4(), new THREE.Quaternion(), V(1, 1, 1), new THREE.Euler(), V(0, 0, 0), V(0, 0, 1)];
