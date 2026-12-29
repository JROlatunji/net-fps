// What happens if the clock runs out, in level 3's last fight. All his (the Groom, Dec 29): “The cake enters earth's atmosphere like a meteor. From the perspective of a city on earth, a streak in the night sky grows larger... until it
// fills the sky with terror as the cake plunges into the heart of the city, people scream and incinerate as the ground caves in around the impact crater. Lava explodes as the earth implodes into the crater and spreads out like a fiery
// wave; zooming back out to space, the entire planet collapses into the impact crater. Armageddon.” How it's shot, and what's left at the end of it, is Claude's, NOT approved.
// Everything's worked out from T alone (s since the clock ran out), so everybody sees the same. tiersview.js films it; none of it's anywhere near the fight, and nothing's made till it's wanted. m, with the crater at 0.
import * as THREE from 'three';
import { D } from './doomed.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const EYE = 640; // m down the avenue the street's seen from
const HOLE = 285; // m across, half of it
const PATH = V(190, 1500, -2750); // the way it comes in, from a long way off
const cakeAt = (T) => { const u = clamp((D.hit - T) / (D.hit - D.sky)); return PATH.clone().multiplyScalar(1.9 * u ** 1.4 + 0.03 * u); };
const wave = (T) => { const t = (T - D.cave - 1.1) / (D.space - D.cave - 1.4); return t < 0 ? 0 : HOLE * 0.94 + (EYE + 6 - HOLE * 0.94) * t ** 1.15; }; // (from the edge of the hole, out)
const NOISE = `float h1(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y), mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p) { return .5 * n3(p) + .3 * n3(p * 2.1 + 7.) + .2 * n3(p * 4.3 + 3.); }
  vec3 hot(float k) { k = floor(clamp(k, 0., 1.) * 9. + .5) / 9.; return k < .3 ? mix(vec3(.05, .01, .01), vec3(.55, .06, .01), k / .3) : k < .65 ? mix(vec3(.55, .06, .01), vec3(1., .42, .05), (k - .3) / .35) : mix(vec3(1., .42, .05), vec3(1., .95, .7), (k - .65) / .35); }`;

export class Doom {
  constructor(view, cake) {
    Object.assign(this, { view, game: view.game, own: [], on: false, was: -1 });
    this.root = new THREE.Group();
    (this.root.visible = false), view.game.scene.add(this.root);
    this.u = { T: { value: 0 }, heat: { value: 0 }, fire: { value: V(0, 900, 0) }, hole: { value: 0 }, wave: { value: 0 }, res: view.game.ps1?.res ?? { value: new THREE.Vector2(1, 1) } };
    this.city = new THREE.Group(), (this.space = new THREE.Group()), this.root.add(this.city, this.space);
    this.sky(), this.ground(), this.towers(), this.people(), this.burning(), this.lava(), this.falling(cake), this.planet();
    this.root.traverse((o) => { (o.userData.moves = true), (o.userData.shared = true), (o.frustumCulled = false); });
  }
  keep(o) {
    this.own.push(o);
    return o;
  }
  shade(o) {
    // (what's written here is how it ought to look; what's drawn gets brightened, later on, with everything else)
    if (!o.blending) o.fragmentShader = o.fragmentShader.replace(/\}\s*$/, ' gl_FragColor.rgb = pow(max(gl_FragColor.rgb, 0.), vec3(1.9)); }');
    return this.keep(new THREE.ShaderMaterial({ fog: false, ...o, uniforms: { ...this.u, ...o.uniforms } }));
  }
  put(geo, mat, to = this.city, order = 0) {
    const m = new THREE.Mesh(this.keep(geo), mat);
    (m.renderOrder = order), to.add(m);
    return m;
  }
  // --- The city ---
  sky() {
    this.put(new THREE.SphereGeometry(6500, 32, 20), this.shade({ side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float T, heat; uniform vec3 fire; varying vec3 p; ${NOISE}
      void main() { vec3 d = normalize(p); float up = max(d.y, 0.);
        vec3 c = mix(vec3(.05, .07, .14), vec3(.008, .012, .04), pow(up, .5));
        vec3 cell = floor(d * 160.); float s = step(.9965, h1(cell)) * step(.03, d.y); c += s * (1. - heat) * vec3(.8, .85, 1.) * (.4 + .6 * h1(cell + 3.));
        float near = max(dot(d, normalize(fire)), 0.);
        float cloud = fbm(d * vec3(5., 13., 5.) + vec3(0., T * .12, 0.));
        c += heat * (hot(pow(near, 5.) * .85 + .22 * cloud * heat) * (.35 + .8 * pow(near, 3.)) + vec3(.3, .07, .02) * cloud);
        gl_FragColor = vec4(floor(c * 22. + .5) / 22., 1.); }` }), this.city, -5);
  }
  ground() {
    // (round and round, closer together in the middle: it's got to bend)
    const g = new THREE.BufferGeometry();
    const [N, R] = [120, 70];
    const at = [];
    const ix = [];
    for (let j = 0; j <= R; j++) for (let i = 0; i <= N; i++) { const r = 1500 * (j / R) ** 1.7; const a = (i / N) * Math.PI * 2; at.push(Math.sin(a) * r, 0, Math.cos(a) * r); }
    for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; ix.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)), g.setIndex(ix);
    this.put(g, this.shade({ side: THREE.DoubleSide, vertexShader: `uniform float T, hole; varying vec3 p; varying float in_; ${NOISE}
      void main() { p = position; float r = length(p.xz); float e = hole * (1. + .16 * (n3(p * .03) - .5)); in_ = hole > 1. ? 1. - r / e : -1.;
        vec3 q = p; if (in_ > 0.) q.y -= (30. + .72 * hole) * smoothstep(0., .5, in_) + 9. * n3(p * .06) ; else if (hole > 1.) q.y += 22. * exp(in_ * 16.) * n3(p * .04 + 2.);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,
    fragmentShader: `uniform float T, heat, hole, wave; varying vec3 p; varying float in_; ${NOISE}
      void main() { float r = length(p.xz);
        // (the streets: the same grid as the buildings are on)
        float px = abs(p.x) < 27. ? p.x * .26 : p.x - sign(p.x) * 20.; vec2 c = abs(vec2(mod(px + 22., 44.) - 22., mod(p.z + 35., 70.) - 35.));
        float road = max(step(c.x, 7.), step(c.y, 6.));
        float line = step(c.x, .25) * step(.5, fract(p.z / 6.)) + step(5.9, c.x) * step(c.x, 6.1);
        vec3 col = mix(vec3(.05, .05, .06), vec3(.028, .028, .036), road) + line * road * vec3(.16, .14, .08);
        // (and the lamps along them)
        vec2 l = vec2(abs(c.x - 6.5), mod(p.z, 24.) - 12.); col += vec3(1., .55, .2) * .24 * exp(-dot(l, l) * .03) * (1. - heat * .6);
        col += heat * vec3(.75, .24, .06) * (.12 + .16 * n3(p * .2));
        float burnt = smoothstep(0., 30., wave - r);
        float crack = 1. - abs(n3(vec3(p.xz * .045, 1.)) * 2. - 1.); crack = smoothstep(.955, 1., crack) * step(1., hole) * smoothstep(hole * 2.4 + 60., hole, r);
        col = mix(col, vec3(.03, .015, .012) + hot(.45 * fbm(vec3(p.xz * .05, T * .5))), burnt);
        col += hot(.85) * crack;
        if (in_ > 0.) { float m = fbm(vec3(p.xz * .03, T * .9)); float vein = 1. - abs(n3(vec3(p.xz * .06, T * .5)) * 2. - 1.); col = hot(.25 + .75 * smoothstep(0., .55, in_) * (.35 + .9 * m) + .5 * smoothstep(.8, 1., vein)); }
        gl_FragColor = vec4(floor(col * 26. + .5) / 26., 1.); }` }));
  }
  towers() {
    const list = [];
    for (let i = -20; i < 20; i++) for (let j = -13; j <= 13; j++) {
      const [x, z] = [22 + 44 * i + (i < 0 ? -20 : 20), 70 * j]; // (the avenue's wider than the rest)
      if (Math.hypot(x, z) > 930) continue;
      for (let k = 0; k < 2; k++) {
        const id = i * 97 + j * 31 + k * 7;
        const mid = Math.exp(-((Math.hypot(x, z) / 260) ** 2));
        // (lower, along by where you're stood: so there's some sky)
        const h = 14 + (z > EYE - 260 && Math.abs(x) < 130 ? 12 : 34) * some(id) ** 2 + mid * (60 + 150 * some(id, 2) ** 2);
        const [w, d] = [24 + 5 * some(id, 3), 25 + 3 * some(id, 4)];
        list.push([x, z + (k ? 14.4 : -14.4), w, h, d, some(id, 5)]);
        if (h > 80 && some(id, 6) < 0.6) list.push([x, z + (k ? 14.4 : -14.4), w * 0.55, h * 1.32, d * 0.55, some(id, 7)]);
      }
    }
    const g = new THREE.InstancedBufferGeometry();
    const b = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    (g.index = b.index), g.setAttribute('position', b.attributes.position), g.setAttribute('normal', b.attributes.normal);
    g.setAttribute('at', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((o) => [o[0], o[1], o[5]])), 3)), g.setAttribute('size', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((o) => [o[2], o[3], o[4]])), 3));
    g.instanceCount = list.length;
    this.put(g, this.shade({ vertexShader: `uniform float T, hole, wave; attribute vec3 at; attribute vec3 size; varying vec3 p; varying vec3 w; varying vec3 n; varying float seed; varying float burnt;
      mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
      void main() { p = position * size; n = normal; seed = at.z; float r = length(at.xy); vec2 out_ = at.xy / max(r, 1.);
        vec3 q = p; vec3 ax = vec3(out_.x, 0., out_.y);
        // the ground goes from under it, and it leans in after it; or what's coming out knocks it down the other way
        float t = r < ${HOLE.toFixed(1)} * (.92 + .16 * seed) ? max(0., (hole - r) / 95.) : 0.;
        float over = max(0., (wave - r) / 190.); burnt = clamp((wave - r + 12.) / 30., 0., 1.);
        float a = t > 0. ? .34 * min(t, 2.2) * (.6 + .8 * seed) : -min(1.15, over * over * (2.2 + 2. * seed));
        float along = dot(q, ax); vec2 m = turn(a) * vec2(along, q.y); q += ax * (m.x - along); q.y = m.y;
        n = normalize(n + ax * -a * n.y);
        q.y -= 34. * t * t + (t > 0. ? 0. : 8. * over); q.xz += at.xy;
        w = q; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,
    fragmentShader: `uniform float T, heat, wave; uniform vec3 fire; varying vec3 p; varying vec3 w; varying vec3 n; varying float seed; varying float burnt; ${NOISE}
      void main() { vec3 base = mix(vec3(.1, .075, .07), vec3(.085, .09, .11), step(.5, seed)) * (.6 + .7 * fract(seed * 7.));
        float side = abs(n.x) > .5 ? p.z : p.x; float wall = 1. - step(.5, abs(n.y));
        vec2 g = vec2(side / 2.7 + .5, p.y / 3.5); vec2 c = floor(g), f = fract(g); float pane = step(.22, f.x) * step(f.x, .78) * step(.25, f.y) * step(f.y, .8) * wall * step(3.6, p.y);
        float on = step(.62, h1(vec3(c, seed * 91.)));
        vec3 l = normalize(fire - w); float lit = max(dot(normalize(n), l), 0.);
        vec3 col = base * (.32 + .1 * n.y) + base * heat * vec3(5.2, 1.9, .55) * (lit * 1.15 + .12);
        col = mix(col, mix(vec3(.015, .02, .03) + heat * lit * vec3(1., .42, .12) * .8, vec3(1., .74, .36) * (.5 + .5 * h1(vec3(c, 3.))), on * (1. - burnt)), pane);
        // (a shop or two, at the bottom)
        col += (1. - burnt) * wall * step(p.y, 3.4) * step(.4, h1(vec3(floor(side / 7.), seed, 1.))) * mix(vec3(.5, .3, .12), vec3(.12, .3, .45), step(.6, h1(vec3(floor(side / 7.), seed, 5.)))) * step(.12, fract(side / 7.)) * .8;
        col = mix(col, vec3(.02, .012, .01) + hot(.62 * smoothstep(.45, .85, fbm(vec3(p.x, p.y - T * 9., p.z) * .11 + seed * 9.))), burnt);
        gl_FragColor = vec4(floor(col * 26. + .5) / 26., 1.); }` }));
  }
  // --- Whoever's in the street. Blocks, like everybody: a head, a body, and four limbs that bend where they're hung from ---
  people() {
    const part = (x, y, z, w, h, d, limb, hang, kind, narrow = 1) => {
      const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
      const q = g.attributes.position;
      for (let i = 0; i < q.count; i++) { const k = q.getY(i) < 0 ? narrow : 1; q.setXYZ(i, q.getX(i) * k + x, q.getY(i) + y, q.getZ(i) * k + z); }
      return { g, limb, hang, kind };
    };
    const parts = [part(0, 1.62, 0.01, 0.2, 0.25, 0.22, 1, 1.5, 0), part(0, 1.74, -0.02, 0.23, 0.1, 0.25, 1, 1.5, 3), part(0, 1.2, 0, 0.42, 0.56, 0.24, 0, 0, 1, 0.8), part(0, 0.9, 0, 0.33, 0.14, 0.22, 0, 0, 2)];
    for (const e of [-1, 1]) parts.push(part(e * 0.27, 1.19, 0, 0.12, 0.52, 0.13, e < 0 ? 2 : 3, 1.44, 1, 0.8), part(e * 0.27, 0.87, 0, 0.09, 0.14, 0.1, e < 0 ? 2 : 3, 1.44, 0), part(e * 0.1, 0.46, 0, 0.16, 0.82, 0.18, e < 0 ? 4 : 5, 0.86, 2, 0.7), part(e * 0.1, 0.04, 0.04, 0.13, 0.09, 0.27, e < 0 ? 4 : 5, 0.86, 3));
    const g = new THREE.InstancedBufferGeometry();
    const flat = (f) => new THREE.Float32BufferAttribute(parts.flatMap(f), f.n);
    const all = (n, f) => new THREE.Float32BufferAttribute(parts.flatMap(f), n);
    void flat;
    g.setAttribute('position', all(3, (o) => [...o.g.attributes.position.array])), g.setAttribute('normal', all(3, (o) => [...o.g.attributes.normal.array]));
    g.setAttribute('limb', all(3, (o) => Array.from({ length: o.g.attributes.position.count }, () => [o.limb, o.hang, o.kind]).flat()));
    // [x, z, how tall, a number of its own]; and [when it turns and runs, how fast]
    const who = [];
    for (let n = 0; n < 74; n++) {
      const row = n < 16 ? 0 : 1;
      const x = (some(n, 1) - 0.5) * (row ? 34 : 13);
      const z = row ? EYE - 14 - 62 * some(n, 2) : EYE - 4.6 - 8 * some(n, 2);
      if (Math.abs(x - 0.9) < 1.1 && z > EYE - 9) continue; // (not right in front of you)
      if (x > 1.9 && x < 5.8 && z > EYE - 9.5) continue; // (nor the man with the cart)
      who.push([x, z, 0.9 + 0.2 * some(n, 3), some(n, 4), D.street + 1.35 + 1.1 * some(n, 5), 5.2 + 2.6 * some(n, 6)]);
    }
    g.setAttribute('at', new THREE.InstancedBufferAttribute(new Float32Array(who.flatMap((o) => o.slice(0, 4))), 4)), g.setAttribute('go', new THREE.InstancedBufferAttribute(new Float32Array(who.flatMap((o) => o.slice(4))), 2));
    g.instanceCount = who.length;
    this.crowd = this.put(g, this.shade({ side: THREE.DoubleSide, uniforms: { again: { value: 0 } }, vertexShader: `uniform float T, wave, again; attribute vec3 limb; attribute vec4 at; attribute vec2 go; varying vec3 n; varying vec3 w; varying float kind; varying float seed; varying float ash; varying vec3 own;
      mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
      void main() { kind = limb.z; seed = at.w; own = position; vec3 p = position; n = normal;
        float t0 = again > .5 ? ${(D.wave - 0.6).toFixed(2)} : go.x; float run = smoothstep(0., .45, T - t0); float t = max(0., T - t0);
        // (the second time you see them they've been running a while: from further off)
        vec2 where = at.xy; if (again > .5) where.y = ${EYE.toFixed(1)} - 9. - (${EYE.toFixed(1)} - at.y) * 1.25;
        float ph = t * (8.5 + 3. * seed) + seed * 40.; float stare = 1. - run;
        float a = 0.; if (limb.x == 1.) a = -.62 * stare * smoothstep(-.4, .5, T - ${D.street.toFixed(1)} + seed) + .12 * run;
        if (limb.x == 2.) a = mix(.05 * sin(T * 1.4 + seed * 9.) - 1.9 * step(.72, seed) * smoothstep(.6, 1.1, T - ${D.street.toFixed(1)}), seed > .45 ? -2.75 + .35 * sin(ph) : 1.05 * sin(ph), run);
        if (limb.x == 3.) a = mix(-.05 * sin(T * 1.3 + seed * 7.), seed > .45 ? -2.65 - .35 * sin(ph) : -1.05 * sin(ph), run);
        if (limb.x == 4.) a = -.95 * sin(ph) * run; if (limb.x == 5.) a = .95 * sin(ph) * run;
        p.y -= limb.y; p.yz = turn(a) * p.yz; n.yz = turn(a) * n.yz; p.y += limb.y;
        p.yz = turn(.2 * run) * p.yz; p.y += .07 * abs(sin(ph)) * run;
        // it's coming from behind them. (They face it, till they don't)
        float yaw = mix(3.14159 + .5 * (seed - .5), .35 * (seed - .5), run); p.xz = turn(yaw) * p.xz; n.xz = turn(yaw) * n.xz;
        p *= at.z; vec3 q = vec3(where.x + .8 * run * sin(t * .8 + seed * 9.), 0., where.y + run * go.y * max(0., t - .1)) + p;
        ash = clamp((wave - (q.z - p.z) + 5.) / 5., 0., 1.);
        q += ash * ash * vec3(1.6 * sin(p.y * 9. + seed * 30.), 1.4 * p.y * fract(p.y * 3.7 + seed), 3.4 * fract(p.y * 5.3 + p.x * 9.));
        w = q; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,
    fragmentShader: `uniform float T, heat; uniform vec3 fire; varying vec3 n; varying vec3 w; varying float kind; varying float seed; varying float ash; varying vec3 own; ${NOISE}
      vec3 cloth(float s) { s = fract(s * 7.3); return s < .2 ? vec3(.5, .1, .1) : s < .4 ? vec3(.12, .2, .42) : s < .55 ? vec3(.55, .5, .42) : s < .7 ? vec3(.13, .34, .24) : s < .85 ? vec3(.62, .44, .1) : vec3(.3, .16, .4); }
      void main() { float q = n3(own * 13. + seed * 40.); if (q < ash * 1.15 - .12) discard;
        vec3 c = kind < .5 ? mix(vec3(.72, .5, .37), vec3(.3, .18, .12), step(.5, fract(seed * 5.1))) : kind < 1.5 ? cloth(seed) : kind < 2.5 ? cloth(seed + .37) * .45 : mix(vec3(.05, .04, .04), vec3(.3, .2, .1), step(.6, fract(seed * 9.)));
        float lit = max(dot(normalize(n), normalize(fire - w)), 0.);
        vec3 col = c * (.2 + .16 * max(n.y, 0.)) + c * heat * vec3(3.4, 1.35, .45) * (lit * 1.1 + .1) + c * vec3(.5, .3, .14) * .35 * (1. - heat);
        col = mix(col, vec3(.02, .01, .01), smoothstep(0., .3, ash)); col += hot(.95) * smoothstep(.16, 0., q - ash * 1.15 + .12) * step(.02, ash);
        gl_FragColor = vec4(floor(col * 26. + .5) / 26., 1.); }` }));
    // cars, left where they were
    const cars = [[-5.2, -9, 0.06, 0x8a1f1c], [4.9, -22, -0.1, 0xd8a020], [-4.6, -30, 0.35, 0x2c3e5e], [5.6, -44, 0.1, 0xb9bcc2], [-5.4, -55, -0.05, 0xd8a020], [1.4, -62, 0.7, 0x26452f]];
    const lam = (color) => this.keep(this.game.lambert({ color }));
    this.cars = new THREE.Group();
    for (const [x, z, yaw, color] of cars) {
      const o = new THREE.Group();
      const box = (w, h, d, y, zz, m) => { const q = new THREE.Mesh(this.view.L.cube, m); q.position.set(0, y, zz), q.scale.set(w, h, d), o.add(q); return q; };
      box(1.85, 0.62, 4.5, 0.62, 0, lam(color)), box(1.6, 0.55, 2.3, 1.2, -0.2, lam(0x14181f)), box(1.55, 0.06, 2.1, 1.49, -0.2, lam(color)), box(1.9, 0.5, 0.75, 0.32, 1.4, lam(0x0c0c0e)), box(1.9, 0.5, 0.75, 0.32, -1.4, lam(0x0c0c0e));
      const lamp = this.keep(new THREE.MeshBasicMaterial({ color: 0xffe9b8, fog: false })); box(1.5, 0.14, 0.06, 0.7, 2.27, lamp);
      o.position.set(x, 0, EYE + z), (o.rotation.y = yaw), this.cars.add(o);
    }
    this.city.add(this.cars);
    this.lights = [new THREE.HemisphereLight(0x5a6f9a, 0x2a2018, 0.9), new THREE.DirectionalLight(0xff8a3a, 0)];
    this.lights[1].position.copy(PATH).normalize(), this.city.add(...this.lights);
  }
  // --- What comes out: a wall of it ---
  burning() {
    const g = new THREE.CylinderGeometry(1, 1, 1, 150, 16, true).translate(0, 0.5, 0);
    this.walls = [0, 1, 2].map((k) => {
      const m = this.put(g, this.shade({ side: THREE.DoubleSide, transparent: k > 0, depthWrite: k === 0, uniforms: { k: { value: k } }, vertexShader: `uniform float T, wave, k; varying vec3 p; varying float up; ${NOISE}
        void main() { up = position.y; vec3 d = vec3(position.x, 0., position.z); float h = (34. + .16 * wave) * (1. + .25 * k); float b = fbm(vec3(d.xz * wave * .028, T * 1.6 + k * 5.));
          float r = wave - 5. * k + (9. + .03 * wave) * sin(min(up * 1.25, 1.) * 3.14) * (.5 + b) - up * up * (22. + 10. * k);
          p = d * max(r, .01) + vec3(0., up * h * (.45 + 1.1 * b), 0.); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
      fragmentShader: `uniform float T, k, wave; varying vec3 p; varying float up; ${NOISE}
        void main() { float q = fbm(vec3(p.x * .07, p.y * .06 - T * 2.6, p.z * .07) + k * 9.); float a = q + .62 - up * (1.05 + .1 * k); if (a < .42) discard;
          float e = fbm(vec3(p.x * .16, p.y * .13 - T * 4.2, p.z * .16)); vec3 c = hot(.06 + 1.25 * e * e * 1.6 + .32 * smoothstep(.62, .42, a) + .3 * smoothstep(.25, 0., up) * q); gl_FragColor = vec4(c, k > .5 ? .5 : 1.); }` }), this.city, 2 + k);
      m.visible = false;
      return m;
    });
    // (and up out of the middle)
    this.column = this.put(new THREE.CylinderGeometry(1, 1, 1, 40, 24, true).translate(0, 0.5, 0), this.shade({ side: THREE.DoubleSide, uniforms: { up: { value: 0 } }, vertexShader: `uniform float T, up; varying vec3 p; varying float y; ${NOISE}
      void main() { y = position.y; float b = fbm(vec3(position.xz * 1.5, y * 4. - T * 1.4)); float r = (30. + 190. * smoothstep(.6, .84, y) * sqrt(max(0., 1. - pow(max(0., y - .8) / .2, 2.))) + 30. * (1. - y)) * (.5 + 1. * b) * min(1., up * 1.5); p = vec3(position.x * r, y * 700. * up - 60., position.z * r); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform float T; varying vec3 p; varying float y; ${NOISE}
      void main() { float q = fbm(vec3(p.x, p.y - T * 150., p.z) * .013); float e = fbm(vec3(p.x, p.y - T * 190., p.z) * .03); vec3 c = mix(hot(.9 * q + .7 * e * e + .12 - .5 * y), vec3(.09, .05, .05) * (.5 + 1.4 * q), smoothstep(.3, .95, y + .3 * q)); gl_FragColor = vec4(floor(c * 22. + .5) / 22., 1.); }` }), this.city, 1);
  }
  lava() {
    const g = new THREE.InstancedBufferGeometry();
    const b = new THREE.IcosahedronGeometry(1, 0);
    g.setAttribute('position', b.attributes.position);
    const N = 420;
    g.setAttribute('go', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: N }, (_, n) => { const a = some(n) * 6.283; const out = 14 + 78 * some(n, 2); return [Math.sin(a) * out, 70 + 120 * some(n, 3) ** 1.5, Math.cos(a) * out, some(n, 4)]; }).flat()), 4));
    g.instanceCount = N;
    this.rock = this.put(g, this.shade({ vertexShader: `uniform float T; attribute vec4 go; varying float age; varying vec3 q; void main() { float t = T - ${D.hit.toFixed(2)} - go.w * 1.8; age = t; float s = t > 0. ? 2.5 + 7. * fract(go.w * 9.1) : 0.; vec3 r = position; float a = t * (3. + 4. * go.w); r.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * r.xy; q = position;
      vec3 p = r * s + go.xyz * vec3(1.25, 1., 1.25) * max(t, 0.) - vec3(0., 27. * t * t + 25., 0.); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`, fragmentShader: `varying float age; varying vec3 q; ${NOISE} void main() { gl_FragColor = vec4(hot(1.05 - age * .17 + .4 * (n3(q * 3. + age) - .5)), 1.); }` }), this.city, 2);
  }
  // --- And her ---
  falling(cake) {
    this.cake = new THREE.Group();
    if (cake) {
      const c = cake.clone(true);
      c.traverse((o) => { (o.visible = true), o.isMesh && (o.userData = { shared: true }); });
      c.position.set(0, 0, 0), c.rotation.set(0, 0, 0), c.scale.setScalar(1), c.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(c);
      const s = 300 / Math.max(b.max.x - b.min.x, 1e-3);
      const lean = new THREE.Group(); // (over on one side a bit: so you can see what it is)
      (this.lean = lean), this.cake.add(lean);
      const mid = b.getCenter(V());
      c.scale.setScalar(s), c.position.copy(mid).multiplyScalar(-s), lean.add(c);
    }
    // what it's pushing in front of it, and what it's leaving behind. (Its own -y is the way it's going)
    const add = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide };
    this.bow = this.put(new THREE.SphereGeometry(1, 28, 18), this.shade({ ...add, vertexShader: 'varying vec3 p; varying vec3 n; varying vec3 v; void main() { p = position; vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }', fragmentShader: `uniform float T, heat; varying vec3 p; varying vec3 n; varying vec3 v; ${NOISE} void main() { float f = 1. - abs(dot(normalize(n), normalize(v))); float q = fbm(vec3(p.xz * 4., p.y * 2. + T * 5.)); float k = smoothstep(.45, -1., p.y) * (.02 + .95 * f * f) * (.45 + q); gl_FragColor = vec4(hot(k) * (.1 + k), 1.); }` }), this.cake, 6);
    this.bow.scale.set(225, 205, 225), (this.bow.position.y = -10);
    this.tail = this.put(new THREE.CylinderGeometry(1.5, 0.75, 1, 26, 22, true).translate(0, 0.5, 0), this.shade({ ...add, vertexShader: `uniform float T; varying float y; varying vec3 p; ${NOISE} void main() { y = position.y; p = position; vec3 q = position; q.xz *= .8 + .6 * n3(vec3(position.xz * 2., y * 7. - T * 9.)); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`, fragmentShader: `uniform float T; varying float y; varying vec3 p; ${NOISE} void main() { float q = fbm(vec3(p.xz * 3., y * 9. - T * 11.)); float k = (1. - y) * (q + .22) * smoothstep(0., .06, y) - .1; if (k < .04) discard; gl_FragColor = vec4(hot(k * 1.15) * min(.8, k * 1.7), 1.); }` }), this.cake, 5);
    this.tail.scale.set(150, 1700, 150), (this.tail.position.y = 120);
    this.city.add(this.cake);
    // (and what it looks like from so far off that that's all there is)
    this.glare = [0, 1].map(() => { const s = new THREE.Sprite(this.keep(new THREE.SpriteMaterial({ map: this.view.L.cult.flare, color: 0xffa040, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }))); (s.renderOrder = 7), this.city.add(s); return s; });
  }
  // --- From space ---
  planet() {
    const at = V(-0.2, 0.3, 1).normalize();
    this.at = at;
    const stars = new THREE.BufferGeometry();
    stars.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 900 }, (_, n) => { const [a, y] = [some(n) * 6.283, some(n, 2) * 2 - 1]; const r = Math.sqrt(1 - y * y); return [Math.sin(a) * r * 3000, y * 3000, Math.cos(a) * r * 3000]; }).flat(), 3));
    const dots = new THREE.Points(this.keep(stars), this.keep(new THREE.PointsMaterial({ color: 0xc9d6ff, size: 2, sizeAttenuation: false, fog: false })));
    this.space.add(dots);
    const uniforms = { at: { value: at }, run: { value: 0 }, fold: { value: 0 }, deep: { value: 0 } };
    this.earthU = uniforms;
    // (everything goes to the one place: what's nearest it first. Before that, the hole; and it buckles)
    const FOLD = `uniform vec3 at; uniform float run, fold, deep, T; varying vec3 p; varying float far; varying vec3 w; varying float in_; ${NOISE}
      vec3 folded(vec3 d) { float a = acos(clamp(dot(d, at), -1., 1.)) / 3.14159; far = a; float dent = deep * (exp(-a * a * 90.) - .22 * exp(-pow((a - .15) * 16., 2.))); float k = smoothstep(0., .62, fold * 1.66 - a * 1.04); in_ = k;
        float r = 1. - .55 * dent - .06 * fold * (n3(d * 5. + 2.) + n3(d * 11.) * .6) * 2.; vec3 q = d * r; vec3 to = at * (.5 - .3 * fold); vec3 s = q - to; float tw = k * 2.4; vec3 u = normalize(cross(at, vec3(0., 1., 0.))); vec3 v = cross(at, u); float x = dot(s, u), y = dot(s, v), z = dot(s, at); float c = cos(tw), n = sin(tw); s = u * (x * c - y * n) + v * (x * n + y * c) + at * z;
        return to + s * (1. - .97 * k); }`;
    this.earth = this.put(new THREE.IcosahedronGeometry(1, 40), this.shade({ uniforms, vertexShader: `${FOLD} void main() { p = normalize(position); vec3 q = folded(p); w = (modelMatrix * vec4(q, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,
      fragmentShader: `uniform vec3 at; uniform float run, fold, T; varying vec3 p; varying float far; varying vec3 w; varying float in_; ${NOISE}
      void main() { float land = smoothstep(.5, .53, fbm(p * 2.1 + 4.) + .12 * n3(p * 9.)); vec3 n = normalize(cross(dFdx(w), dFdy(w))); if (!gl_FrontFacing) n = -n;
        float day = smoothstep(-.1, .5, dot(p, normalize(vec3(-.95, .35, .15))));
        vec3 c = mix(vec3(.015, .05, .14), mix(vec3(.07, .16, .06), vec3(.3, .26, .14), n3(p * 7.)), land) * (.12 + 1.5 * day);
        float cloud = smoothstep(.52, .72, fbm(p * vec3(3., 6., 3.) + vec3(0., 0., T * .02))); c = mix(c, vec3(.75) * (.1 + 1. * day), cloud * .75);
        c += land * (1. - day) * vec3(1., .66, .28) * step(.72, n3(p * 34.)) * step(.5, n3(p * 9. + 8.)) * .9;
        float front = run - far; float on = smoothstep(0., .015, front); float edge = exp(-abs(front) * 55.) * step(.001, run);
        vec3 pw = p + .16 * vec3(fbm(p * 7.), fbm(p * 7. + 9.), fbm(p * 7. + 21.)); float vein = 1. - abs(n3(pw * 11. + 3.) * 2. - 1.); vein = max(vein, 1. - abs(n3(pw * 23.) * 2. - 1.) - .05); float m = fbm(p * 5. + T * .25);
        vec3 lava = mix(vec3(.06, .02, .015), hot(.95), smoothstep(.86, 1., vein)) + hot(.65 * m) * .55; c = mix(c, lava, on); c += hot(1.) * edge * 1.3;
        // (where it went in: a hole, with the light of the middle of it coming up)
        c = mix(c, vec3(.05, .015, .01), smoothstep(.16, .1, far) * step(.02, run)); c = mix(c, hot(.75 + .5 * m), smoothstep(.1, .03, far) * step(.02, run));
        // (cracks, out ahead of it)
        c += hot(.9) * smoothstep(.965, 1., vein) * smoothstep(.34, 0., -front) * step(.001, run) * (1. - on);
        c *= .75 + .5 * max(dot(n, normalize(vec3(.2, .4, 1.))), 0.); c += hot(.4 + .6 * in_) * in_ * .9;
        gl_FragColor = vec4(floor(c * 26. + .5) / 26., 1.); }` }), this.space);
    this.air = this.put(new THREE.SphereGeometry(1.045, 48, 32), this.shade({ uniforms, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, vertexShader: 'varying vec3 n; varying vec3 v; void main() { n = normalMatrix * normal; vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; gl_Position = projectionMatrix * q; }', fragmentShader: 'uniform float run, fold; varying vec3 n; varying vec3 v; void main() { float f = pow(max(0., dot(normalize(n), normalize(v))), 2.2) * 3.; vec3 c = mix(vec3(.12, .36, .9), vec3(1., .3, .06), smoothstep(0., .5, run)); gl_FragColor = vec4(floor(c * f * (1. - smoothstep(.0, .35, fold)) * 14. + .5) / 14., 1.); }' }), this.space, 1);
    // bits of it, going round, and in
    const g = new THREE.InstancedBufferGeometry();
    const b = new THREE.TetrahedronGeometry(1, 0);
    g.setAttribute('position', b.attributes.position);
    const N = 340;
    g.setAttribute('at_', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: N }, (_, n) => { const [a, y] = [some(n, 5) * 6.283, some(n, 6) * 2 - 1]; const r = Math.sqrt(1 - y * y); return [Math.sin(a) * r, y, Math.cos(a) * r, some(n, 7)]; }).flat()), 4)), (g.instanceCount = N);
    this.bits = this.put(g, this.shade({ uniforms, vertexShader: `uniform vec3 at; uniform float T, fold; attribute vec4 at_; varying float k; varying float s_; void main() { float a = acos(clamp(dot(at_.xyz, at), -1., 1.)) / 3.14159; float t = clamp(fold * 1.6 - a * .7, 0., 1.); k = t; s_ = at_.w; vec3 to = at * .25; vec3 o = at_.xyz * (1. + .55 * sin(min(t * 2.2, 1.) * 3.14) * (.4 + at_.w)); vec3 d = o - to; float tw = t * t * 5.; vec3 u = normalize(cross(at, vec3(0., 1., 0.))); vec3 v = cross(at, u); float x = dot(d, u), y = dot(d, v), z = dot(d, at); d = u * (x * cos(tw) - y * sin(tw)) + v * (x * sin(tw) + y * cos(tw)) + at * z;
      vec3 q = to + d * (1. - t * t * t) + position * (.012 + .035 * at_.w) * step(.01, t) * (1. - t); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`, fragmentShader: `varying float k; varying float s_; ${NOISE} void main() { gl_FragColor = vec4(mix(vec3(.1, .05, .04), hot(.9), step(.45, fract(s_ * 7. + k))), 1.); }` }), this.space, 1);
    this.star = [0, 1].map((n) => { const s = new THREE.Sprite(this.keep(new THREE.SpriteMaterial({ map: this.view.L.cult.flare, color: n ? 0xffffff : 0xff9a3c, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false, fog: false }))); (s.renderOrder = 8), this.space.add(s); return s; });
    // and what's left: one of her candles, still going
    this.candle = new THREE.Group();
    const wax = this.keep(new THREE.MeshBasicMaterial({ color: 0xf2dfe4, fog: false }));
    const red = this.keep(new THREE.MeshBasicMaterial({ color: 0xc83a52, fog: false }));
    for (let k = 0; k < 8; k++) { const m = new THREE.Mesh(this.view.L.cube, k % 2 ? red : wax); m.scale.set(0.034, 0.042, 0.034), (m.position.y = -0.17 + 0.042 * k), (m.rotation.y = 0.2 * k), this.candle.add(m); }
    this.wick = new THREE.Sprite(this.keep(new THREE.SpriteMaterial({ map: this.view.L.cult.flare, color: 0xffb648, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false })));
    (this.wick.position.y = 0.2), this.candle.add(this.wick), this.space.add(this.candle);
  }

  // One frame of it. T: s since the clock ran out. Gives how white, or how black, the screen is: [css colour, how much]
  film(T, dt) {
    const { u, game } = this;
    const cam = game.camera;
    const tall = cam.aspect < 1.2;
    this.root.visible = true;
    const sp = T >= D.space;
    (this.city.visible = !sp), (this.space.visible = sp);
    if (!this.far) this.far = [cam.near, cam.far];
    if (cam.far !== 14000 || cam.near !== (sp ? 0.05 : 0.4)) (cam.far = 14000), (cam.near = sp ? 0.05 : 0.4), cam.updateProjectionMatrix();
    cam.up.set(0, 1, 0);
    const lens = (deg) => { const fov = tall ? Math.min(100, deg * 1.35) : deg; if (Math.abs(cam.fov - fov) > 0.02) (cam.fov = fov), cam.updateProjectionMatrix(); };
    const shake = (k) => cam.position.add(V((some(Math.floor(T * 30), 1) - 0.5) * k, (some(Math.floor(T * 30), 2) - 0.5) * k, (some(Math.floor(T * 30), 3) - 0.5) * k));
    this.noises(T);
    u.T.value = T;
    if (sp) return this.above(T, cam, lens, shake);
    const p = cakeAt(T);
    const near = clamp((T - D.sky) / (D.hit - D.sky));
    const down = T >= D.hit;
    u.heat.value = down ? 1 : clamp(0.05 + 1.05 * near ** 2.6);
    u.fire.value.copy(down ? V(0, 360, 0) : p).add(V(0, 1, 0));
    u.hole.value = T < D.hit + 0.03 ? 0 : HOLE * soft((T - D.hit - 0.02) / 2.1) ** 0.55, (u.wave.value = wave(T));
    this.walls.forEach((m) => (m.visible = T > D.cave + 0.02)), (this.column.visible = T > D.hit), (this.column.material.uniforms.up.value = clamp((T - D.hit) / 2.4) ** 0.6), (this.rock.visible = T > D.hit);
    this.crowd.material.uniforms.again.value = T >= D.wave - 0.6 ? 1 : 0;
    this.cake.visible = T < D.hit + 0.25;
    this.cake.position.copy(p).setY(p.y + 60);
    // (from the street she's as big as she feels)
    const loom = T < D.air ? near ** 3.2 : 0;
    this.cake.scale.setScalar(1 + 2.7 * loom), (this.cake.position.y += 560 * loom), this.lean && (this.lean.rotation.x = T < D.air ? 1.02 : 0.62);
    if (T >= D.hit) this.cake.position.y = 60 - 700 * (T - D.hit);
    this.cake.quaternion.setFromUnitVectors(V(0, 1, 0), PATH.clone().normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), T * 0.5));
    const d = p.distanceTo(V(0, 0, EYE));
    this.glare.forEach((s, n) => { (s.visible = !down), s.position.copy(this.cake.position), s.scale.setScalar(d * (n ? 0.022 : 0.08) * (1 - 0.75 * near ** 2) + (n ? 0 : 300 * near)), s.material.color.set(n ? 0xfff2d8 : 0xff8a30), (s.material.opacity = n ? clamp(1.4 - 2 * near) : 0.75 - 0.45 * near); });
    this.lights[1].intensity = 5 * u.heat.value, this.lights[1].position.copy(u.fire.value).normalize();
    this.cars.visible = this.crowd.visible = T < D.air || T >= D.wave;
    this.stand(T, dt);
    if (T < D.street) {
      // a light in the sky. Nobody's seen it yet
      const t = T - D.sky;
      cam.position.set(-1.4, 1.65, EYE + 3 - 0.5 * t);
      cam.lookAt(V(mix(-6, 3, soft(t / 3)), mix(16, 44, soft(t / 2.4)), EYE - 100)), lens(mix(60, 50, soft(t / 3)));
    } else if (T < D.air) {
      const t = T - D.street;
      cam.position.set(1 - 0.25 * t, 1.42 - 0.1 * t, EYE + 0.6 * t);
      const to = V(0, 2, EYE - 60).lerp(p.clone().sub(cam.position).setLength(60).add(cam.position), 0.5 + 0.12 * soft(t / 2.6)); to.y = Math.max(to.y, 14);
      cam.lookAt(to), lens(66), shake(0.012 + 0.09 * clamp((t - 0.8) / 2) ** 2);
    } else if (T < D.wave) {
      const t = T - D.air;
      const k = soft((T - D.hit) / 2.2);
      cam.position.set(mix(-640, -520, k), mix(270, 600, k), mix(700, 600, k)), cam.lookAt(V(0, mix(190, -30, k), 0)), lens(54), shake(down ? 7 * Math.exp(-(T - D.hit) * 1.1) + 1 : 0.6 * t);
    } else {
      const t = T - D.wave;
      cam.position.set(0.6, 1.5, EYE + 1.2 * t), cam.lookAt(V(0, 10 + 4 * t, EYE - 50)), lens(62), shake(0.05 + 0.09 * t);
    }
    // (the flash of it; and then, in the street, it gets to you)
    const flash = down ? Math.exp(-(T - D.hit) * 5) * 1.3 : 0;
    const over = clamp((T - (D.space - 0.42)) / 0.3);
    return flash > 0.02 ? ['#fff6e2', Math.min(1, flash)] : over > 0 ? ['#ffb050', over] : ['#000', 0];
  }
  // The man with the cart. He's in this one, too
  stand(T, dt) {
    if (this.man === undefined) {
      const o = this.view.tiers?.extras?.(this.city) ?? null;
      this.man = o;
    }
    if (!this.man) return;
    const { cart, man, nod } = this.man;
    const on = (T >= D.street && T < D.air) || T >= D.wave;
    if (cart) (cart.o.visible = on), cart.o.position.set(3.7, 0, EYE - 5.4), (cart.o.rotation.y = -0.5);
    if (man) (man.o.visible = on && T < D.space - 0.55), man.o.position.set(2.5, 0, EYE - 5.2), (man.o.rotation.y = Math.PI + 0.45), man.mixer.update(dt), nod?.rotateX(-0.85 * soft((T - D.street - 0.5) / 0.5));
  }
  above(T, cam, lens, shake) {
    const t = T - D.space;
    const E = this.earthU;
    E.run.value = clamp(0.012 + 0.99 * (t / 3.3) ** 1.5, 0, 1.2), (E.deep.value = soft(t / 1.6)), (E.fold.value = clamp((T - D.fold) / (D.gone - D.fold - 0.1)) ** 1.5);
    const gone = T >= D.gone;
    this.earth.visible = this.bits.visible = !gone, (this.air.visible = !gone);
    const k = soft(t / 4.2);
    // (from right over it; and back, and round to the side, so you can see which way it's all going)
    const a = -1.02 * soft((t - 0.3) / 4);
    cam.position.copy(this.at).applyAxisAngle(V(0, 1, 0), a).multiplyScalar(mix(1.7, 3.5, k)), cam.position.y += mix(0.1, 0.35, k), cam.lookAt(this.at.clone().multiplyScalar(0.35 * soft((T - D.fold) / 1.5))), lens(46);
    if (!gone) shake(0.006 + 0.02 * E.fold.value);
    const hot = this.at.clone().multiplyScalar(gone ? 0.2 : 1.02 - 0.5 * E.deep.value * 0.4 - 0.5 * E.fold.value);
    const bang = gone ? Math.exp(-(T - D.gone) * 3.2) : 0;
    this.star.forEach((s, n) => { s.position.copy(hot), s.scale.setScalar(gone ? (n ? 3 : 9) * bang : (n ? 0.1 : 0.42) * (1 + 0.6 * Math.sin(T * 21) * 0.3) + 2.6 * E.fold.value ** 3 * (n ? 0.4 : 1)), (s.material.opacity = 1); });
    // one candle, going by; and then it goes out
    const c = T - D.gone - 0.25;
    this.candle.visible = c > 0;
    if (c > 0) {
      const side = V(1, 0, 0).applyQuaternion(cam.quaternion), upw = V(0, 1, 0).applyQuaternion(cam.quaternion), fwd = V(0, 0, -1).applyQuaternion(cam.quaternion);
      this.candle.position.copy(cam.position).addScaledVector(fwd, 1.25).addScaledVector(side, mix(0.34, -0.06, clamp(c / 1.4))).addScaledVector(upw, mix(-0.13, -0.01, clamp(c / 1.4)));
      this.candle.quaternion.copy(cam.quaternion).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0.3, 0.2, 0.5 + 0.35 * c)));
      const lit = c < 0.95 ? 1 : 0;
      (this.wick.visible = lit > 0), this.wick.scale.setScalar(0.2 + 0.03 * Math.sin(T * 33)), this.candle.traverse((o) => o.isMesh && (o.material.color.g !== undefined));
      this.candle.visible = c < 1.05;
    }
    const start = clamp(1 - t / 0.35);
    return start > 0 ? ['#ffb050', start] : gone && bang > 0.25 ? ['#fff', clamp((bang - 0.25) * 1.3)] : ['#000', 0];
  }
  // What you hear. [when, what, how loud, how high]
  noises(T) {
    if (T < this.was || T - this.was > 0.5) this.was = T - 0.03;
    for (const [at, name, level, rate] of SOUNDS) if (at > this.was && at <= T) this.view.hear(name, level, 0, rate);
    this.was = T;
  }
  stop() {
    if (!this.root.visible) return;
    this.root.visible = false;
    const cam = this.game.camera;
    if (this.far) ([cam.near, cam.far] = this.far), (this.far = null), cam.updateProjectionMatrix();
  }
  dispose() {
    this.stop(), this.root.removeFromParent();
    for (const o of this.own) o.dispose?.();
  }
}
const SOUNDS = [
  [D.sky + 0.1, 'sdRumble', 0.35, 0.4], [D.sky + 1.6, 'sdRumble', 0.5, 0.5],
  [D.street + 0.05, 'sdRumble', 0.8, 0.55], [D.street + 1, 'thunder', 0.8, 0.5], [D.street + 1.3, 'scream', 0.7, 1.1], [D.street + 1.6, 'scream', 0.6, 1.35], [D.street + 1.7, 'sdRumble', 1.2, 0.6], [D.street + 1.95, 'scream', 0.8, 0.95], [D.street + 2.2, 'scream', 0.6, 1.5], [D.street + 2.4, 'flood', 1.1, 0.5], [D.street + 2.55, 'scream', 0.8, 1.2],
  [D.air + 0.05, 'flood', 1.2, 0.4],
  [D.hit, 'sdCrash', 2, 0.4], [D.hit, 'thunder', 2, 0.35], [D.hit + 0.03, 'bomberBurst', 1.8, 0.4], [D.hit + 0.05, 'splat', 1.6, 0.35], [D.cave, 'sdRumble', 1.8, 0.35], [D.cave + 0.5, 'crash', 1.4, 0.45], [D.cave + 0.8, 'burn', 1.5, 0.4], [D.cave + 1.1, 'crash', 1.3, 0.6], [D.cave + 1.5, 'grenade', 1.4, 0.4],
  [D.wave - 0.05, 'burn', 1.8, 0.5], [D.wave, 'scream', 0.9, 1.05], [D.wave + 0.25, 'scream', 0.9, 1.3], [D.wave + 0.5, 'scream', 0.8, 0.9], [D.wave + 0.7, 'flood', 1.6, 0.45], [D.wave + 0.8, 'scream', 0.9, 1.45], [D.wave + 1.2, 'burn', 2, 0.35],
  // (and up there you can't hear a thing. Nearly)
  [D.space + 0.1, 'sdRumble', 0.4, 0.25], [D.fold, 'sdRumble', 0.9, 0.3], [D.fold + 1, 'crash', 0.6, 0.25], [D.fold + 1.6, 'thunder', 0.8, 0.25], [D.gone, 'sdCrash', 1.3, 0.25], [D.gone, 'bell', 0.9, 0.3], [D.gone + 1.2, 'fizzing', 0.35, 1.4],
];
