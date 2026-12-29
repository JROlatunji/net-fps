// The end of it, when the clock runs out (doom.js): the far side of the Earth, where it's the middle of a nice day; and then from the station, with everybody stood on the edge of the deck, watching. His (the Groom, Dec 29): it goes right through,
// and blows pieces of it out into space, and the last of it's from up here. How it's done is Claude's, NOT approved.
import * as THREE from 'three';
import { NOISE, V, clamp, mix, soft, some } from './doomkit.js';
import { D } from './doomed.js';
import { EARTH, earthMap, towardsNewYork } from './earth.js';
import { Forsaken } from './forsaken.js';
import { GotCake } from './gotcake.js';
import { CAKE, DECK, Opening } from './opening.js';

// Where it goes in, on the Earth (which has its +z to you, and +x to your right): New York, just over the edge. It's from this side so that north's up, and New Zealand's in front of you till it goes (earth.js)
const IN = V(0.93, 0.22, -0.2).normalize();
const OUT = IN.clone().negate();
const HERE = V(-0.39, -0.09, 0.92).normalize(); // New Zealand
const R = 1000; // m, and how far off: it isn't, but from here you'd never know
const FAR = 3500;
const EDGE = DECK.w - 1; // where they stand
const EXIT = D.space + 0.35; // (you see it come out again, from up here)

const [_to, _from, _look, _ahead] = [V(), V(), V(), V()];

export class Brink {
  constructor(doom) {
    this.doom = doom;
    (this.under = new THREE.Group()), (this.space = new THREE.Group()), doom.root.add(this.under, this.space);
  }
  // (in bits: doom.js prepare)
  steps() { return [() => this.sea(), () => this.planet(), () => this.deck(), ...this.crew()]; }
  who() { return Object.values(this.doom.game.net?.roster?.() ?? {}).map((o) => o?.char).join(); }
  changed() { return this.was !== this.who(); }
  crew() {
    const one = (n) => (todo) => {
      const W = this.watching;
      if (!n) { for (const { f, left } of W.crew) left.dispose(), f.root.removeFromParent(), f.dispose(); (W.crew = []), (this.was = this.who()); }
      const [had, all] = [W.crew.length, W.board(n)];
      if (W.crew.length > had) W.crew[had].left = new Forsaken(W.crew[had], had, this.doom);
      if (n + 1 < all) todo.unshift(one(n + 1));
    };
    return [one(0)];
  }
  // --- The far side ---
  sea() {
    const { doom } = this;
    const u = (this.seaU = { bulge: { value: 0 }, gap: { value: 0 } });
    doom.put(new THREE.SphereGeometry(5000, 24, 14), doom.shade({ side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float T; varying vec3 p; ${NOISE} void main() { vec3 d = normalize(p); vec3 c = mix(vec3(.72, .88, .95), vec3(.16, .46, .85), pow(max(d.y, 0.), .55)); float k = fbm(vec3(d.xz / (d.y + .12) * 1.6, 2.)); c = mix(c, vec3(1.), smoothstep(.54, .66, k) * smoothstep(.02, .2, d.y) * .9); gl_FragColor = vec4(floor(c * 24. + .5) / 24., 1.); }` }), this.under, -5);
    const g = new THREE.BufferGeometry();
    const [N, M] = [72, 60];
    const [at, ix] = [[], []];
    for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const r = 4500 * (j / M) ** 3.2; const a = (i / N) * Math.PI * 2; at.push(Math.sin(a) * r, 0, Math.cos(a) * r); }
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; ix.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)), g.setIndex(ix);
    doom.put(g, doom.shade({ side: THREE.DoubleSide, uniforms: u, vertexShader: `uniform float T, bulge, gap; varying vec3 p; varying float up; ${NOISE} void main() { p = position; float r = length(p.xz); vec3 q = p; up = bulge * exp(-r * r / (26. + 11. * bulge)); q.y += up * (.8 + .5 * n3(p * .5 + T * 3.)) + .18 * sin(p.x * .5 + T * 2.) * exp(-r * .01); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,
      fragmentShader: `uniform float T, bulge, gap; varying vec3 p; varying float up; ${NOISE} void main() { float r = length(p.xz); if (r < gap * (.8 + .4 * n3(p * .8))) discard; float w = n3(vec3(p.x * .5, T * .8, p.z * .9)) * .6 + n3(vec3(p.x * 1.7, T * 1.3, p.z * 2.3)) * .4; vec3 c = mix(vec3(.02, .32, .5), vec3(.08, .62, .7), w); c = mix(c, vec3(.1, .42, .7), smoothstep(20., 400., r)); c += step(.74, w) * .35 * smoothstep(300., 10., r); c = mix(c, vec3(.92, .97, 1.), smoothstep(.3, 1.6, up + .8 * (w - .5) * step(.1, up))); c += hot(.9) * smoothstep(gap + 3., gap, r) * step(.1, gap); gl_FragColor = vec4(floor(c * 24. + .5) / 24., 1.); }` }), this.under);
    // (somewhere, so you know it's a real place)
    const lam = (color) => doom.keep(doom.game.lambert({ color, flatShading: true }));
    const isle = new THREE.Group();
    const add = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(doom.keep(geo), m); o.position.set(x, y, z), o.rotation.set(rx, ry, rz, 'YXZ'), isle.add(o); };
    const [sand, bark, leaf] = [lam(0xf0dc9c), lam(0x7a5430), lam(0x2f8a3c)];
    add(new THREE.SphereGeometry(5, 12, 6).scale(1, 0.2, 0.8), sand, 0, -0.2, 0);
    for (let k = 0; k < 6; k++) add(new THREE.CylinderGeometry(0.2, 0.26, 1.05, 6), bark, 0.09 * k * k, 1 + 0.95 * k, 0, 0, 0, -0.16 * k * 0.5);
    for (let k = 0; k < 7; k++) { const a = k * 0.9; add(new THREE.ConeGeometry(0.5, 3, 4).scale(1, 1, 0.25).translate(0, 1.4, 0), leaf, 2.4, 6.2, 0, 1.75, a, 0); }
    isle.position.set(-11, 0, -15), this.under.add(isle);
    this.day = [new THREE.HemisphereLight(0xe8f6ff, 0x7a8a70, 2), new THREE.DirectionalLight(0xfff2d0, 2)];
    this.day[1].position.set(6, 9, 8), this.under.add(...this.day);
    // (what comes out after it)
    this.after = doom.lumps(this.under, { t0: D.out + 0.2, k: 0.17, fall: 0.3, out: 0.8, n: 300 }), (this.first = doom.lumps(this.under, { t0: D.out, k: 0.035, out: 1, n: 90 }));
    this.jet = new THREE.Mesh(doom.column.geometry, doom.column.material), (this.jet.renderOrder = 1), this.under.add(this.jet);
  }
  // --- The Earth, in pieces ---
  planet() {
    const { doom } = this;
    const stars = new THREE.BufferGeometry();
    stars.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 1100 }, (_, n) => { const [a, y] = [some(n) * 6.283, some(n, 2) * 2 - 1]; const r = Math.sqrt(1 - y * y); return [Math.sin(a) * r * 11000, y * 11000, Math.cos(a) * r * 11000]; }).flat(), 3));
    this.space.add((this.stars = new THREE.Points(doom.keep(stars), doom.keep(new THREE.PointsMaterial({ color: 0xc9d6ff, size: 1.6, sizeAttenuation: false, fog: false })))));
    this.globe = new THREE.Group();
    this.globe.position.set(EDGE + FAR, 0, DECK.mid), (this.globe.rotation.y = -Math.PI / 2), this.globe.scale.setScalar(R), this.space.add(this.globe);
    // the crust, cut up along lines of its own: every piece of it goes on its own
    const g = new THREE.IcosahedronGeometry(1, 30);
    const seeds = Array.from({ length: 230 }, (_, n) => { const y = 1 - (2 * (n + 0.5)) / 230; const a = n * 2.39996 + 0.5 * some(n, 3); const r = Math.sqrt(1 - y * y); return V(Math.cos(a) * r, y + 0.09 * (some(n, 4) - 0.5), Math.sin(a) * r).normalize(); });
    const P = g.attributes.position;
    const own = new Float32Array(P.count * 4);
    const flat = new Float32Array(seeds.flatMap((s) => [s.x, s.y, s.z]));
    const q = V();
    for (let i = 0; i < P.count; i += 3) {
      q.set(0, 0, 0); for (let k = 0; k < 3; k++) (q.x += P.getX(i + k)), (q.y += P.getY(i + k)), (q.z += P.getZ(i + k));
      q.normalize(), (q.x += 0.05 * Math.sin(q.y * 31 + q.z * 17)), (q.y += 0.05 * Math.sin(q.z * 29 + q.x * 13)), q.normalize();
      let best = 0; let d = -2; const { x, y, z } = q; for (let n = 0; n < seeds.length; n++) { const c = flat[n * 3] * x + flat[n * 3 + 1] * y + flat[n * 3 + 2] * z; if (c > d) (d = c), (best = n); }
      const s = seeds[best]; for (let k = 0; k < 3; k++) own.set([s.x, s.y, s.z, some(best, 8)], (i + k) * 4);
    }
    g.setAttribute('own', new THREE.BufferAttribute(own, 4));
    const u = (this.u = { t: { value: 0 }, into: { value: IN }, exit_: { value: OUT }, earthMap: { value: earthMap() }, earthTurn: { value: towardsNewYork(HERE, IN) } });
    const MAP = `float day(vec3 p) { return smoothstep(-.15, .5, dot(p, normalize(vec3(.55, .45, .75)))); } vec3 lit(vec3 p) { vec3 c = ground(p); float land = step(c.b, max(c.r, c.g) * 1.02); c *= .14 + 1.5 * day(p); c = mix(c, vec3(.8) * (.12 + day(p)), clouds(p) * .75); return c + land * (1. - day(p)) * vec3(1., .66, .28) * step(.72, n3(p * 34.)) * .9; }`;
    this.crust = doom.put(g, doom.shade({ side: THREE.DoubleSide, uniforms: u, vertexShader: `uniform float t; uniform vec3 into, exit_; attribute vec4 own; varying vec3 p; varying float loose; varying float away; varying float back; ${NOISE}
      void main() { p = normalize(position); vec3 s = own.xyz; float e = acos(clamp(dot(s, exit_), -1., 1.)) / 3.14159; float i = acos(clamp(dot(s, into), -1., 1.)) / 3.14159; back = i;
        // (the nearer to where it came out, the sooner it goes, and the further. And all of the rest of it comes loose, in the end)
        float when = e * 5.2 + .12 * own.w; float a = max(0., t - when); float blown = smoothstep(.34, .06, e); loose = a; away = e;
        float a2 = max(0., t - .5 - i * 6.); float bl2 = smoothstep(.16, .03, i);
        float go = a * blown * (.34 + .6 * own.w) + (1. - exp(-a * .5)) * .11 * (.35 + own.w) + a2 * bl2 * .16;
        vec3 dir = normalize(s * .8 + exit_ * blown * (.5 + .6 * own.w) + .3 * vec3(sin(own.w * 40.), sin(own.w * 71.), sin(own.w * 97.)) * blown);
        vec3 ax = normalize(cross(s, vec3(sin(own.w * 50.), cos(own.w * 33.), .4))); float r = a * blown * (.5 + 1.6 * own.w) + .1 * (1. - exp(-a * .4)) * (own.w - .5); vec3 l = p - s; l = l * cos(r) + cross(ax, l) * sin(r) + ax * dot(ax, l) * (1. - cos(r));
        l *= 1. - .1 * smoothstep(0., 2., a);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(s + dir * go + l, 1.); }`,
    fragmentShader: `uniform float t; uniform vec3 into, exit_; varying vec3 p; varying float loose; varying float away; varying float back; ${NOISE} ${EARTH} ${MAP}
      void main() { vec3 c = lit(p); float e = acos(clamp(dot(p, exit_), -1., 1.)) / 3.14159, i = acos(clamp(dot(p, into), -1., 1.)) / 3.14159;
        float vein = 1. - abs(n3((p + .1 * fbm(p * 7.)) * 13.) * 2. - 1.); float rag = .13 * (fbm(p * 5.) - .5) + .05 * (n3(p * 19.) - .5); float front = max(t * .2 - e, (t + .8) * .13 - i) + rag;
        c = mix(c, c * .35 + vec3(.05, .012, .006), smoothstep(0., .12, front)); c += hot(1.) * smoothstep(.9 - .14 * smoothstep(0., .4, front), 1., vein) * smoothstep(-.02, .04, front); c += hot(.95) * exp(-abs(front) * 60.) * .8;
        c = mix(c, hot(1.02 - i * 5.5), smoothstep(.13, .02, i)); c += vec3(1., .3, .06) * exp(-e * 9.) * clamp(t * 2., 0., 1.) * .6;
        if (!gl_FrontFacing) c = hot(.55 + .4 * n3(p * 17.) - .05 * loose);
        gl_FragColor = vec4(floor(c * 26. + .5) / 26., 1.); }` }), this.globe);
    // what's inside
    this.core = doom.put(new THREE.IcosahedronGeometry(0.955, 14), doom.shade({ uniforms: u, vertexShader: `uniform float t; uniform vec3 into, exit_; varying vec3 p; ${NOISE} void main() { p = normalize(position); float e = max(dot(p, exit_), 0.); float i = max(dot(p, into), 0.); vec3 q = position * (1. - .34 * pow(e, 9.) * smoothstep(0., .8, t) - .1 * pow(i, 60.) - .03 * n3(p * 9. + t)); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,
      fragmentShader: `uniform float T, t; uniform vec3 exit_; varying vec3 p; ${NOISE} void main() { float e = max(dot(p, exit_), 0.); float m = fbm(p * 6. + T * .3); gl_FragColor = vec4(hot(.42 + .55 * m + .4 * pow(e, 5.)), 1.); }` }), this.globe);
    this.air = doom.put(new THREE.SphereGeometry(1.05, 40, 28), doom.shade({ uniforms: u, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, vertexShader: 'varying vec3 n; varying vec3 v; void main() { n = normalMatrix * normal; vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; gl_Position = projectionMatrix * q; }', fragmentShader: 'uniform float t; varying vec3 n; varying vec3 v; void main() { float f = pow(max(0., dot(normalize(n), normalize(v))), 2.2) * 3.; vec3 c = mix(vec3(.12, .36, .9), vec3(1., .3, .06), smoothstep(.3, 4., t)); gl_FragColor = vec4(floor(c * f * 14. + .5) / 14., 1.); }' }), this.globe, 1);
    // all the small stuff, with lumps in it; and a little, going up where it went in
    const spray = (dir, n, wide, fast, t0) => {
      const b = new THREE.IcosahedronGeometry(1, 0);
      const s = new THREE.InstancedBufferGeometry();
      s.setAttribute('position', b.attributes.position), (s.instanceCount = n);
      const [x, y] = [V(0, 1, 0).cross(dir).normalize(), V()]; y.crossVectors(dir, x);
      s.setAttribute('go', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: n }, (_, k) => { const a = some(k, 11) * 6.283; const w = wide * some(k, 12) ** 0.7; const v = dir.clone().addScaledVector(x, Math.cos(a) * w).addScaledVector(y, Math.sin(a) * w).multiplyScalar(fast * (0.25 + 0.75 * some(k, 13))); return [v.x, v.y, v.z, some(k, 14)]; }).flat()), 4));
      return doom.put(s, doom.shade({ uniforms: { ...u, from: { value: dir.clone().multiplyScalar(0.93) } }, vertexShader: `uniform float t; uniform vec3 from; attribute vec4 go; varying float id; varying float age; varying vec3 q; void main() { id = go.w; q = position; float a = max(0., t - ${t0.toFixed(2)} - go.w * .5); age = a; float r = a * (1. + 3. * go.w); vec3 o = position * vec3(1., .55 + .4 * go.w, .8); o.xz = mat2(cos(r), -sin(r), sin(r), cos(r)) * o.xz; float s = a > 0. ? .01 + .085 * pow(fract(go.w * 13.7), 5.) : 0.; gl_Position = projectionMatrix * modelViewMatrix * vec4(from + go.xyz * a / (1. + .1 * a) + o * s, 1.); }`,
        fragmentShader: `varying float id; varying float age; varying vec3 q; ${NOISE} void main() { float k = n3(q * 2. + id * 40.); gl_FragColor = vec4(mix(hot(1.1 - .22 * age * (.4 + id) + .3 * (k - .5)), vec3(.16, .1, .08) * (.5 + .7 * max(q.y, 0.)), step(.52, k) * smoothstep(.3, 1.4, age)), 1.); }` }), this.globe, 1);
    };
    this.bits = [spray(OUT, 900, 0.7, 1.15, 0), spray(IN, 200, 0.9, 0.3, -0.6)];
    // light, where it's going in and coming out; and the cake, off into the dark
    const flare = (color) => { const s = new THREE.Sprite(doom.keep(new THREE.SpriteMaterial({ map: doom.view.L.cult.flare, color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }))); (s.renderOrder = 8), this.globe.add(s); return s; };
    (this.burn = flare(0xff9a3c)), (this.blow = flare(0xffb060)), (this.white = flare(0xffffff)), (this.speck = [flare(0xff5a18), flare(0xfff0d0)]);
    this.trail = doom.put(new THREE.CylinderGeometry(0.012, 0.03, 1, 8, 1, true).translate(0, 0.5, 0), doom.shade({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, uniforms: u, vertexShader: 'varying float y; void main() { y = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float t; varying float y; ${NOISE} void main() { gl_FragColor = vec4(hot(.55 + .45 * y) * (.25 + .75 * y) * clamp(1.5 - t * .3, .0, 1.), 1.); }` }), this.globe, 2);
    this.trail.quaternion.setFromUnitVectors(V(0, 1, 0), OUT);
  }
  // --- The station, and whoever's on it ---
  deck() {
    const { doom } = this;
    const { game } = doom;
    // (the opening's: opening.js draws it, and has everything it needs to)
    const paint = doom.keep(game.lambert({ vertexColors: true, side: THREE.DoubleSide }));
    this.place = Object.assign(Object.create(Opening.prototype), { game, paint, root: new THREE.Group() });
    this.place.buildStation(), (this.place.dawn.visible = false), this.space.add(this.place.root);
    // (without the sails on this side, nor what they hang on: they'd be in the way)
    const without = (g, gone) => { const P = g.attributes.position; const at = g.index ? (i) => g.index.getX(i) : (i) => i; const keep = []; for (let i = 0; i < (g.index?.count ?? P.count); i += 3) { const [a, b, c] = [at(i), at(i + 1), at(i + 2)]; if (!gone((P.getX(a) + P.getX(b) + P.getX(c)) / 3, (P.getY(a) + P.getY(b) + P.getY(c)) / 3)) keep.push(a, b, c); } g.setIndex(keep); };
    const [, sails, frame] = this.place.station.children;
    without(sails.geometry, (x) => x > 0), without(frame.geometry, (x, y) => x > 25 && (y > -4 || y < -8));
    // a rail, along the edge
    const rail = doom.keep(game.lambert({ color: 0xffc42e }));
    const bar = (w, h, d, x, y, z) => { const m = new THREE.Mesh(doom.view.L.cube, rail); m.scale.set(w, h, d), m.position.set(x, y, z), this.space.add(m); };
    for (const y of [0.62, 1.05]) bar(0.05, 0.05, DECK.z1 - DECK.z0, DECK.w - 0.1, y, DECK.mid);
    for (let z = DECK.z0; z <= DECK.z1; z += 2) bar(0.06, 1.05, 0.06, DECK.w - 0.1, 0.52, z);
    this.glow = [new THREE.HemisphereLight(0x8fa4d8, 0x2a2436, 0.55), new THREE.DirectionalLight(0xff8a3a, 0)];
    this.glow[1].position.set(1, 0.16, 0.1), this.space.add(...this.glow);
    this.watching = Object.assign(Object.create(GotCake.prototype), { view: doom.view, game, root: this.space, crew: [] });
  }
  // Stood there. (Nobody says anything)
  stand(T, dt) {
    const W = this.watching;
    const t = T - EXIT;
    const n = W.crew.length;
    W.crew.forEach((o, i) => {
      // (either side of a gap, for you to see between them)
      const side = i % 2 ? 1 : -1;
      const place = side * (0.85 + (i >> 1) * 0.98) + 0.22 * (some(i, 21) - 0.5);
      const kick = 0.5 + 0.5 * Math.sin(T * 1.5 + i * 2.2);
      const jolt = Math.max(0, 1 - Math.abs(t - 0.75 - 0.03 * i) / 0.35); // (it gets to them)
      o.f.root.position.set(EDGE - 0.12 - 0.45 * some(i, 22) - 0.05 * place * place * (n > 8 ? 0.35 : 0.6) - 0.1 * jolt, 0, DECK.mid + place), (o.f.root.rotation.y = Math.PI / 2 + 0.05 * place);
      const how = i % 4; // 0: both hands to his head; 1: just stood; 2: a hand over the mouth; 3: hold on to the rail
      // (the light goes, they look down at themselves, and then their legs do)
      const fell = o.left.down(T);
      const k = fell ** 1.7;
      const thud = fell < 1 ? 0 : Math.exp(-(T - D.knees - o.left.late * 1.6 - 0.55) * 5);
      // (as it goes: up at it, and after it; and one or two of them put a hand out)
      const gone = T < D.ride ? T - D.over : 99;
      const watch = 1 - soft((gone - 0.4) / 1.6), reach = i % 3 === 0 ? soft((gone - 1.2 - 0.3 * some(i, 25)) / 0.7) * (1 - soft((gone - 4.2) / 1)) : 0;
      const see = soft((T - D.lost - o.left.late - 0.3) / 0.4) * (1 - 0.6 * k);
      const up = soft((t - 1.1 - 0.35 * some(i, 23)) / 0.8) * (1 - soft((T - D.lost - o.left.late - 0.2) / 0.6));
      const beaten = some(i, 24); // (how far over they end up; the ones who aren't are still looking at it)
      W.spin(o, 'Spine', 0.04 + 0.02 * kick - 0.16 * jolt + (how === 3 ? 0.14 * (1 - k) : 0) + 0.1 * see + k * (0.12 + 0.34 * beaten) + 0.16 * thud, 0, 0.02 * Math.sin(T + i)), W.spin(o, 'Head', -0.1 - 0.55 * watch + 0.12 * up + 0.42 * see + k * (beaten > 0.45 ? 0.4 : -0.42) + 0.2 * thud, 0.18 * Math.sin(T * 0.5 + i * 2) * (1 - up), 0.05 * Math.sin(T * 0.6 + i));
      for (const e of [-1, 1]) {
        const s = e > 0 ? 'L' : 'R';
        const [a, b, c, d] = how === 0 ? [-0.55, 1.75, -0.5, 2.05] : how === 2 && e < 0 ? [-1.25, 0.15, -2.1, -0.35] : how === 3 ? [-0.75, 0.05, -0.35, 0] : [0.05, 0.02, -0.2, 0];
        W.spin(o, `UpperArm${s}`, a * up - 0.5 * see * (1 - k) - 0.22 * k - 1.55 * reach * (e < 0), 0, e * mix(-0.22, b, how === 1 ? 0 : up)), W.spin(o, `Forearm${s}`, mix(-0.2, c, up) - 0.75 * see * (1 - k) - 0.35 * k, 0, e * d * up);
        W.spin(o, `Thigh${s}`, -0.42 * k, 0, e * (0.08 + 0.1 * k)), W.spin(o, `Shin${s}`, 0.04 + 0.15 * jolt + 1.95 * k, 0, 0), W.spin(o, `Foot${s}`, 1.15 * k, 0, 0);
      }
      o.left.at(T), o.left.land(k);
    });
  }
  show(T) {
    (this.under.visible = T >= D.under && T < D.space), (this.space.visible = T < D.ride || T >= D.space);
  }
  film(T, dt, cam, lens, shake) {
    return T < D.ride ? this.fallen(T, dt, cam, lens, shake) : T < D.space ? this.burst(T, cam, lens, shake) : this.watch(T, dt, cam, lens, shake);
  }
  // It goes over everybody's heads, and away: all the way down to where they've come from. And there it catches
  fallen(T, dt, cam, lens, shake) {
    const { doom } = this;
    const t = T - D.over;
    const long = D.ride - D.over;
    this.u.t.value = -9;
    for (const o of [this.trail, ...this.bits, ...this.speck, this.blow, this.white]) o.visible = false;
    this.globe.position.y = 330, this.globe.updateMatrixWorld(true);
    this.glow[1].intensity = 0.7;
    this.stand(T, dt);
    const n = this.watching.crew.length;
    const wide = clamp((n - 2) / 10);
    const mid = DECK.mid;
    const back = mix(3.6, 6.8, wide) * (cam.aspect < 1.2 ? 1.3 : 1);
    // (slowly, to begin with; and then it's got hold of it)
    const to = this.globe.localToWorld(_to.copy(IN).setZ(0.42).normalize().multiplyScalar(1.01));
    const from = _from.set(EDGE - back - 5, 6.6, mid + 1.4);
    const way = to.clone().sub(from);
    const far = way.length();
    way.divideScalar(far);
    const d = Math.min(far, 4 + 6.5 * t + 0.24 * (Math.exp(1.95 * t) - 1));
    const at = from.clone().addScaledVector(way, d);
    doom.throw_(at, CAKE, V(-0.25, 1, 0.3).lerp(way.clone().negate(), soft(t / long)), T * 0.42, 0.5), (doom.u.cool.value = 1), (doom.cake.visible = d < far - 5);
    // (what it was lit up by goes with it)
    this.glow[0].intensity = 0.55 + 1.5 * (1 - soft((t - 0.6) / 2));
    // and a spark, a long way down
    const hit = clamp((d / far - 0.6) / 0.4);
    (this.burn.visible = d > 110), this.burn.position.copy(this.globe.worldToLocal(at.clone())), this.burn.scale.setScalar((0.012 + 0.06 * clamp(d / 1200) + 0.5 * hit ** 2) * (1 + 0.12 * Math.sin(T * 27)));
    // (you look up at it, and follow it down)
    const look = soft((t - 0.5) / 2.2);
    cam.position.set(EDGE - back, mix(1.7, 2.1, wide), mid + 0.1 * Math.sin(T * 0.4));
    cam.lookAt(_look.copy(at).sub(cam.position).normalize().lerp(_ahead.set(60, 5.2, -5).normalize(), mix(0.35, 0.86, look)).add(cam.position)), lens(mix(58, 46, soft(t / long))), shake(0.05 * Math.exp(-t * 1.6));
    const over = clamp((T - (D.ride - 0.3)) / 0.28);
    return over > 0 ? ['#000', over] : ['#000', 0];
  }
  burst(T, cam, lens, shake) {
    const { doom } = this;
    const t = T - D.out;
    const u = this.seaU;
    (u.bulge.value = 2.6 * soft((t + 0.3) / 0.3) * (t > 0 ? Math.max(0.3, 1 - t) : 1) + (t > 0.18 ? 6 * soft((t - 0.18) / 0.4) : 0)), (u.gap.value = t < 0 ? 0 : 1.9 + 9 * soft((t - 0.2) / 0.5));
    const y = t < 0 ? -30 : 19 * t + 150 * t ** 3;
    doom.throw_(V(0, y, 0), CAKE, V(0.05, -1, 0.02), T, 1.1);
    doom.cake.visible = t > -0.05;
    doom.glare.forEach((s) => (s.visible = false));
    (this.jet.visible = t > 0.2), (doom.column.material.uniforms.fury.value = 1), (doom.column.material.uniforms.up.value = clamp((t - 0.2) / 0.9)), this.jet.scale.setScalar(0.07), (this.jet.position.y = 2);
    const k = soft((t - 0.05) / 0.55);
    cam.position.set(6.5 + 1.2 * k, 2.3, 17 + 5 * k), cam.lookAt(-1.5 + 1.5 * k, mix(3.1, 11, k), -2), lens(mix(56, 66, k)), shake(t < 0 ? 0.03 * soft((t + 0.4) / 0.4) : 0.5 * Math.exp(-t * 5) + 0.12 + 0.6 * soft((t - 0.2) / 0.3));
    const start = clamp(1 - (T - D.under) / 0.12);
    const over = clamp((T - D.space + 0.16) / 0.15);
    return start > 0 ? ['#fff6e2', start] : over > 0 ? ['#fff0c8', over] : ['#000', 0];
  }
  watch(T, dt, cam, lens, shake) {
    const { doom } = this;
    const t = T - EXIT;
    this.u.t.value = t;
    this.trail.visible = t > 0, this.bits[0].visible = t > 0;
    this.bits[1].visible = this.burn.visible = this.blow.visible = this.white.visible = true;
    this.glow[0].intensity = 0.55, (doom.cake.visible = false);
    const go = Math.max(0, t) * 0.75;
    this.trail.position.copy(OUT).multiplyScalar(0.9), this.trail.scale.set(1, 0.1 + go, 1);
    this.speck.forEach((s, n) => { (s.visible = t > 0), s.position.copy(OUT).multiplyScalar(1 + go), s.scale.setScalar(n ? 0.045 : 0.15); });
    const wink = 1 + 0.08 * Math.sin(T * 23);
    this.burn.position.copy(IN).multiplyScalar(1.02), this.burn.scale.setScalar((0.75 + 0.1 * t) * wink), this.blow.position.copy(OUT).multiplyScalar(0.98), this.blow.scale.setScalar(t < 0 ? 0 : (0.8 + 2.4 * Math.exp(-t * 1.4)) * wink), (this.blow.material.opacity = 0.85);
    this.white.position.copy(OUT), this.white.scale.setScalar(t < 0 ? 0 : 2.6 * Math.exp(-t * 4));
    this.glow[1].intensity = 0.7 + 1.5 * soft(t / 1.2) + (t > 0 ? 3 * Math.exp(-t * 2.5) : 0) + 0.12 * Math.sin(T * 9), (this.glow[1].position.x = 1);
    this.stand(T, dt);
    const n = this.watching.crew.length;
    const tall = cam.aspect < 1.2;
    const wide = clamp((n - 2) / 10); // (the more of you there are, the further back)
    const mid = DECK.mid;
    if (T >= D.faces && T < D.last) {
      // your faces, with it on them
      const s = (T - D.faces) / (D.last - D.faces);
      const who = n === 1 ? mid - 0.85 : mid;
      const f = mix(2.1, 5.6, wide) * (tall ? 1.35 : 1);
      const low = soft((T - D.knees - 0.15) / 0.8);
      cam.position.set(EDGE + f, mix(1.45, 1.6, low), who + mix(-0.8, 0.8, soft(s)) * (1 + wide)), cam.lookAt(EDGE - 1, mix(1.5, 0.75, low), who), lens(48);
      shake(T > D.knees + 0.5 ? 0.03 * Math.exp(-(T - D.knees - 0.5) * 3) : 0);
      this.glow[1].intensity += 0.8;
    } else {
      // past them, out at it; and back, till it's them you're looking at too
      const k = T < D.faces ? soft((T - D.space - 0.5) / 2.7) : 1;
      const on = T < D.faces ? 0 : (T - D.last) / (D.end - D.last);
      const b = mix(mix(-1.4, mix(3.1, 6.5, wide), k), mix(4.6, 9, wide), on) * (tall ? 1.3 : 1);
      cam.position.set(EDGE - b, T >= D.last ? 1.2 + 0.35 * wide + 0.15 * on : mix(1.75, mix(1.7, 2.3, wide), k), mid + 0.12 * Math.sin(T * 0.4)), cam.lookAt(EDGE + 60, cam.position.y + (T >= D.last ? 2.6 : mix(0, 4.5, k)), mid), lens(mix(40, 50, k));
      shake(t > 0.75 ? 0.05 * Math.exp(-(t - 0.75) * 2.2) : 0);
    }
    this.stars.position.copy(cam.position);
    this.globe.position.y = 330;
    const start = clamp(1 - (T - D.space) / 0.25);
    const flash = t > 0 ? 0.55 * Math.exp(-t * 9) : 0;
    const over = clamp((T - (D.end - 0.7)) / 0.6);
    return start > 0 ? ['#fff0c8', start] : over > 0 ? ['#000', over] : flash > 0.02 ? ['#fff', flash] : ['#000', 0];
  }
  dispose() {
    for (const { f, left } of this.watching?.crew ?? []) left?.dispose(), f.dispose();
    this.place?.root.traverse((o) => { if (o.isMesh) o.geometry.dispose(), o.material.map?.dispose(), o.material.dispose(); });
  }
}
