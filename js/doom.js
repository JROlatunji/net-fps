// What happens if the clock runs out, in level 3's last fight. His (the Groom, Dec 29): it's New York. The cake's its normal size, red hot; it goes through the Statue of Liberty, into the city, and up that goes; it comes out of the
// other side of the Earth, with pieces of it; and the last you see is from the station, with everybody stood watching. (From his first go at it: the streak in the night sky, people screaming and burning, a wave of fire.) How it's shot is Claude's, NOT approved.
// Here: the city, and the cake. liberty.js: the harbour, and what's in it. brink.js: the far side, and from the station.
// Everything's worked out from T alone (s since the clock ran out), so everybody sees the same. tiersview.js films it; none of it's anywhere near the fight, and nothing's made till it's wanted. m, with where it goes into the road at 0; the sea's at -z.
import * as THREE from 'three';
import { Brink } from './brink.js';
import { NOISE, V, clamp, mix, soft, some } from './doomkit.js';
import { D } from './doomed.js';
import { Liberty } from './liberty.js';
import { CAKE } from './opening.js';

const EYE = 19; // m down the avenue the street's seen from
const HOLE = 285; // m across, half of it, once it's gone up
const ACROSS = V(0.02, 0.27, -0.96).normalize(); // the way it comes down the avenue
// How fast it seems to go: flat out, and then you get to see it. t: s before or after it gets there; gives m
const slowly = (t, slow, fast) => slow * t + fast * t ** 3;
// The ring of fire. From the road, out along the avenue to you; and then over all of it, and the water
const wave = (T) => { const t = T - D.cave - 0.12; return t < 0 ? 0 : T < D.wave ? 0.6 + (EYE + 2) * (t / (D.wave - D.cave - 0.3)) ** 1.7 : mix(260, 1770, clamp((T - D.wave) / (D.under - D.wave - 0.15)) ** 1.25); };

// What all of these shaders are told, to begin with
export const uniforms = (game) => ({ T: { value: 0 }, heat: { value: 0 }, fire: { value: V(0, 900, 0) }, hole: { value: 0 }, wave: { value: 0 }, cool: { value: 0 }, voice: { value: 0 }, mid: { value: V() }, axis: { value: V(0, 1, 0) }, wide: { value: 1 }, res: game.ps1?.res ?? { value: new THREE.Vector2(1, 1) } });

export class Doom {
  constructor(view, cake) {
    Object.assign(this, { view, game: view.game, own: [], on: false, was: -1 });
    this.root = new THREE.Group();
    (this.root.visible = false), view.game.scene.add(this.root);
    this.u = uniforms(view.game);
    this.city = new THREE.Group(), this.root.add(this.city);
    this.sky(), this.ground(), this.towers(), this.people(), this.burning(), this.falling(cake), this.road();
    this.brink = new Brink(this);
    this.todo = [() => (this.liberty = new Liberty(this)), ...this.brink.steps(), () => this.settle()];
  }
  settle() {
    const { game } = this;
    this.root.traverse((o) => { (o.userData.moves = true), (o.userData.shared = true), (o.frustumCulled = false); });
    game.renderer.compile?.(this.root, game.camera, game.scene);
  }
  // A bit of it a frame, while it's going over your heads, so nothing jumps. all: whatever's left, now
  prepare(all) {
    if (!this.todo.length && !all && this.brink.changed()) this.todo = [...this.brink.crew(), () => this.settle()];
    do this.todo.shift()?.(this.todo); while (all && this.todo.length);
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
    this.dome = this.put(new THREE.SphereGeometry(6500, 32, 20), this.shade({ side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float T, heat; uniform vec3 fire; varying vec3 p; ${NOISE}
      void main() { vec3 d = normalize(p); float up = max(d.y, 0.);
        vec3 c = mix(vec3(.05, .07, .14), vec3(.008, .012, .04), pow(up, .5));
        vec3 cell = floor(d * 160.); float s = step(.9965, h1(cell)) * step(.03, d.y); c += s * (1. - heat) * vec3(.8, .85, 1.) * (.4 + .6 * h1(cell + 3.));
        // (from high up: what's under you, a long way down, with its lights on; and the air, along the edge of it)
        if (d.y < 0.) { vec2 g = d.xz / max(-d.y, .02); float land = smoothstep(.46, .56, fbm(vec3(g * .7, 5.))); c = mix(vec3(.01, .02, .05), vec3(.016, .024, .024), land); c += land * vec3(1., .66, .3) * step(.83, n3(vec3(g * 34., 2.))) * step(.52, n3(vec3(g * 4., 9.))) * .8 * smoothstep(-.06, -.2, d.y); c = mix(c, vec3(.06, .09, .15), .5 * smoothstep(.5, .7, fbm(vec3(g * 1.6 + 3., 1.)))); }
        c += vec3(.1, .32, .75) * exp(-abs(d.y + .01) * 38.) * .7 * (1. - heat);
        float near = max(dot(d, normalize(fire)), 0.);
        float cloud = fbm(d * vec3(5., 13., 5.) + vec3(0., T * .12, 0.));
        c += heat * (hot(pow(near, 5.) * .85 + .22 * cloud * heat) * (.35 + .8 * pow(near, 3.)) + vec3(.3, .07, .02) * cloud);
        gl_FragColor = vec4(floor(c * 22. + .5) / 22., 1.); }` }), this.city, -5);
  }
  ground() {
    // (round and round, closer together in the middle: it's got to bend)
    const g = new THREE.BufferGeometry();
    const [N, R] = [120, 80];
    const at = [];
    const ix = [];
    for (let j = 0; j <= R; j++) for (let i = 0; i <= N; i++) { const r = 6000 * (j / R) ** 2.4; const a = (i / N) * Math.PI * 2; at.push(Math.sin(a) * r, 0, Math.cos(a) * r); }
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
        // (and past the edge of it, water: with the city in it, and whatever's burning)
        float sea = smoothstep(985., 990., length(p.xz - vec2(0., -60.)) + 24. * n3(p * .02));
        float chop = n3(vec3(p.x * .12, p.z * .5, T * 1.6)) * .6 + n3(vec3(p.x * .4, p.z * 1.3, T * 2.3)) * .4; float glint = smoothstep(.56, .74, chop);
        vec3 water = vec3(.008, .018, .04) + glint * (vec3(.05, .07, .1) + vec3(1., .66, .3) * .5 * step(.55, n3(vec3(p.x * .05, 1., 1.))) * smoothstep(1900., 1000., r) * (1. - heat)) + heat * vec3(1., .36, .08) * (.1 + .9 * glint) * smoothstep(3600., 900., r);
        col = mix(col, water, sea * (1. - burnt));
        if (in_ > 0.) { float m = fbm(vec3(p.xz * .03, T * .9)); float vein = 1. - abs(n3(vec3(p.xz * .06, T * .5)) * 2. - 1.); col = hot(.25 + .75 * smoothstep(0., .55, in_) * (.35 + .9 * m) + .5 * smoothstep(.8, 1., vein)); }
        gl_FragColor = vec4(floor(col * 26. + .5) / 26., 1.); }` }));
  }
  towers() {
    const list = [];
    for (let i = -20; i < 20; i++) for (let j = -14; j <= 11; j++) {
      const [x, z] = [22 + 44 * i + (i < 0 ? -20 : 20), 70 * j]; // (the avenue's wider than the rest)
      if (Math.hypot(x, z + 60) > 950 || Math.hypot(x - 118, z + 300) < 44) continue; // (it's an island; and there's room for the Empire State)
      for (let k = 0; k < 2; k++) {
        const id = i * 97 + j * 31 + k * 7;
        const mid = Math.exp(-(((x / 330) ** 2) + ((z + 380) / 190) ** 2)) + Math.exp(-(((x + 60) / 300) ** 2 + ((z + 830) / 150) ** 2)); // (midtown, down the avenue; and downtown, on the water)
        // (lower, along by where you're stood: so there's some sky)
        const h = 14 + (z > EYE - 200 && Math.abs(x) < 130 ? 16 : 34) * some(id) ** 2 + mid * (60 + 150 * some(id, 2) ** 2);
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
      const x = (some(n, 1) - 0.5) * (row ? 34 : 17);
      const z = row ? EYE - 14 - 62 * some(n, 2) : EYE - 4.6 - 8 * some(n, 2);
      if (Math.abs(x - 0.5) < 2.2) continue; // (not right in front of you, nor where it goes in)
      if (x > 1.9 && x < 5.8 && z > EYE - 9.5) continue; // (nor the man with the cart)
      who.push([x, z, 0.9 + 0.2 * some(n, 3), some(n, 4), D.street + 0.8 + 0.9 * some(n, 5), 5.2 + 2.6 * some(n, 6)]);
    }
    g.setAttribute('at', new THREE.InstancedBufferAttribute(new Float32Array(who.flatMap((o) => o.slice(0, 4))), 4)), g.setAttribute('go', new THREE.InstancedBufferAttribute(new Float32Array(who.flatMap((o) => o.slice(4))), 2));
    g.instanceCount = who.length;
    this.crowd = this.put(g, this.shade({ side: THREE.DoubleSide, vertexShader: `uniform float T, wave; attribute vec3 limb; attribute vec4 at; attribute vec2 go; varying vec3 n; varying vec3 w; varying float kind; varying float seed; varying float ash; varying vec3 own;
      mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
      void main() { kind = limb.z; seed = at.w; own = position; vec3 p = position; n = normal;
        float t0 = go.x; float run = smoothstep(0., .45, T - t0); float t = max(0., T - t0);
        vec2 where = at.xy;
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
        ash = wave > 0. ? clamp((wave - length(q.xz - p.xz) + 3.5) / 3.5, 0., 1.) : 0.;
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
    const cars = [[-6.4, -11, 0.06, 0xf0b400], [5.6, -26, -0.1, 0xf0b400], [-4.9, -32, 0.35, 0x2c3e5e], [5.6, -47, 0.1, 0xf0b400], [-5.4, -58, -0.05, 0xf0b400], [2.4, -66, 0.7, 0x26452f]];
    const lam = (color) => this.keep(this.game.lambert({ color }));
    this.cars = new THREE.Group();
    for (const [x, z, yaw, color] of cars) {
      const o = new THREE.Group();
      const box = (w, h, d, y, zz, m) => { const q = new THREE.Mesh(this.view.L.cube, m); q.position.set(0, y, zz), q.scale.set(w, h, d), o.add(q); return q; };
      box(1.85, 0.62, 4.5, 0.62, 0, lam(color)), box(1.6, 0.55, 2.3, 1.2, -0.2, lam(0x14181f)), box(1.55, 0.06, 2.1, 1.49, -0.2, lam(color)), box(1.9, 0.5, 0.75, 0.32, 1.4, lam(0x0c0c0e)), box(1.9, 0.5, 0.75, 0.32, -1.4, lam(0x0c0c0e));
      if (color === 0xf0b400) box(0.7, 0.24, 0.3, 1.64, -0.2, this.keep(new THREE.MeshBasicMaterial({ color: 0xfff0b0, fog: false }))); // (a cab)
      const lamp = this.keep(new THREE.MeshBasicMaterial({ color: 0xffe9b8, fog: false })); box(1.5, 0.14, 0.06, 0.7, 2.27, lamp);
      o.position.set(x, 0, EYE + z), (o.rotation.y = yaw), this.cars.add(o);
    }
    this.city.add(this.cars);
    this.lights = [new THREE.HemisphereLight(0x5a6f9a, 0x2a2018, 0.9), new THREE.DirectionalLight(0xff8a3a, 0)];
    this.lights[1].position.copy(ACROSS), this.city.add(...this.lights);
  }
  // --- What comes out: a wall of it ---
  burning() {
    const g = new THREE.CylinderGeometry(1, 1, 1, 150, 16, true).translate(0, 0.5, 0);
    this.walls = [0, 1, 2].map((k) => {
      const m = this.put(g, this.shade({ side: THREE.DoubleSide, transparent: k > 0, depthWrite: k === 0, uniforms: { k: { value: k } }, vertexShader: `uniform float T, wave, k; varying vec3 p; varying float up; ${NOISE}
        void main() { up = position.y; vec3 d = vec3(position.x, 0., position.z); float h = (34. + .16 * wave) * (1. + .25 * k); float b = fbm(vec3(d.xz * wave * .028, T * 1.6 + k * 5.));
          float s = min(1., wave / 60.); float r = wave - 5. * k * s + s * (9. + .03 * wave) * sin(min(up * 1.25, 1.) * 3.14) * (.5 + b) - s * up * up * (22. + 10. * k);
          p = d * max(r, .01) + vec3(0., up * h * (.45 + 1.1 * b), 0.); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
      fragmentShader: `uniform float T, k, wave; varying vec3 p; varying float up; ${NOISE}
        void main() { float q = fbm(vec3(p.x * .07, p.y * .06 - T * 2.6, p.z * .07) + k * 9.); float a = q + .62 - up * (1.05 + .1 * k); if (a < .42) discard;
          float e = fbm(vec3(p.x * .16, p.y * .13 - T * 4.2, p.z * .16)); vec3 c = hot(.06 + 1.25 * e * e * 1.6 + .32 * smoothstep(.62, .42, a) + .3 * smoothstep(.25, 0., up) * q); gl_FragColor = vec4(c, k > .5 ? .5 : 1.); }` }), this.city, 2 + k);
      m.visible = false;
      return m;
    });
    // (and up out of the middle)
    this.column = this.put(new THREE.CylinderGeometry(1, 1, 1, 40, 24, true).translate(0, 0.5, 0), this.shade({ side: THREE.DoubleSide, uniforms: { up: { value: 0 }, fury: { value: 0 } }, vertexShader: `uniform float T, up; varying vec3 p; varying float y; ${NOISE}
      void main() { y = position.y; float b = fbm(vec3(position.xz * 1.5, y * 4. - T * 1.4)); float r = (30. + 190. * smoothstep(.6, .84, y) * sqrt(max(0., 1. - pow(max(0., y - .8) / .2, 2.))) + 30. * (1. - y)) * (.5 + 1. * b) * min(1., up * 1.5); p = vec3(position.x * r, y * 700. * up - 60., position.z * r); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform float T, fury; varying vec3 p; varying float y; ${NOISE}
      void main() { float q = fbm(vec3(p.x, p.y - T * 150., p.z) * .013); float e = fbm(vec3(p.x, p.y - T * 190., p.z) * .03); vec3 c = mix(hot(.9 * q + .7 * e * e + .12 - .5 * y), vec3(.09, .05, .05) * (.5 + 1.4 * q), smoothstep(.3, .95, y + .3 * q) * (1. - .75 * fury)); c += fury * hot(.25 + 1.1 * e) * .7; gl_FragColor = vec4(floor(c * 22. + .5) / 22., 1.); }` }), this.city, 1);
  }
  // Lumps of whatever it's just been through, thrown up along its own +y from its own middle. t0: when; k: how much of it (1: a city's worth); fall: whether they come down again; out: how wide
  lumps(to, { t0, k, fall = 1, out = 1, n: N = 420 }) {
    const g = new THREE.InstancedBufferGeometry();
    const b = new THREE.IcosahedronGeometry(1, 0);
    g.setAttribute('position', b.attributes.position);
    g.setAttribute('go', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: N }, (_, n) => { const a = some(n) * 6.283; const wide = (14 + 78 * some(n, 2)) * out; return [Math.sin(a) * wide, 70 + 120 * some(n, 3) ** 1.5, Math.cos(a) * wide, some(n, 4)]; }).flat()), 4));
    g.instanceCount = N;
    return this.put(g, this.shade({ uniforms: { k: { value: k } }, vertexShader: `uniform float T, k; attribute vec4 go; varying float age; varying vec3 q; void main() { float t = (T - ${t0.toFixed(2)}) / ${Math.sqrt(k).toFixed(3)} - go.w * .5; age = t * ${Math.sqrt(k).toFixed(3)}; float s = t > 0. ? 2.5 + 7. * fract(go.w * 9.1) : 0.; vec3 r = position; float a = t * (3. + 4. * go.w); r.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * r.xy; q = position;
      vec3 p = r * s + go.xyz * max(t, 0.) - vec3(0., 27. * t * t * ${fall.toFixed(1)}, 0.); gl_Position = projectionMatrix * modelViewMatrix * vec4(p * k, 1.); }`, fragmentShader: `varying float age; varying vec3 q; ${NOISE} void main() { gl_FragColor = vec4(hot(1.05 - age * .3 + .5 * (n3(q * 3. + age) - .5)), 1.); }` }), to, 2);
  }
  // Where it's gone into the road: a hole the size of a cake, and what that does to a road
  road() {
    this.bore = this.put(new THREE.CircleGeometry(17, 40).rotateX(-Math.PI / 2).translate(0, 0.05, 0), this.shade({ transparent: true, depthWrite: false, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float T; varying vec3 p; ${NOISE}
      void main() { float r = length(p.xz); float t = T - ${D.hit.toFixed(2)}; float a = atan(p.x, p.z);
        float e = ${(CAKE * 0.56).toFixed(2)} * (1. + .18 * (n3(vec3(sin(a) * 3., cos(a) * 3., 2.)) - .5)); float reach = 4. + 14. * smoothstep(0., .7, t);
        float jag = a * 2.55 + .8 * n3(vec3(p.xz * .7, 4.)) + .5 * n3(vec3(p.xz * 2., 1.)); float crack = smoothstep(.14, .03, abs(fract(jag) - .5) * r / 4.) * smoothstep(reach, reach * .4, r);
        float swell = .75 + .5 * smoothstep(.35, .7, t);
        vec4 c = vec4(vec3(.012), .8 * smoothstep(5.5, 2., r)); c = mix(c, vec4(hot(swell * (.95 - .5 * r / reach)), 1.), crack);
        c = mix(c, vec4(hot(swell * 1.1 * exp(-(r - e) * .9)), 1.), smoothstep(e + 1.3, e, r));
        c = mix(c, vec4(hot(.25 + swell * .75 * n3(vec3(p.xz * 2., T * 6.))), 1.), step(r, e)); if (c.a < .05) discard; gl_FragColor = c; }` }), this.city, 1);
    this.spray = this.lumps(this.city, { t0: D.hit, k: 0.03, n: 90 }), (this.up = this.lumps(this.city, { t0: D.cave + 0.1, k: 0.12, n: 170 })), (this.rock = this.lumps(this.city, { t0: D.wave - 0.6, k: 4.5 }));
  }
  // --- And her ---
  falling(cake) {
    // (1 across: whoever's using it says how big. red hot: the front of it's nearly white)
    this.cake = new THREE.Group();
    if (cake) {
      const c = cake.clone(true);
      c.traverse((o) => { (o.visible = true); if (o.isMesh) (o.userData = { shared: true }), (o.material = this.redHot(o.material)); });
      c.position.set(0, 0, 0), c.rotation.set(0, 0, 0), c.scale.setScalar(1), c.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(c);
      const s = 1 / Math.max(b.max.x - b.min.x, 1e-3);
      const lean = new THREE.Group(); // (over on one side a bit: so you can see what it is)
      (this.lean = lean), this.cake.add(lean);
      const mid = b.getCenter(V());
      c.scale.setScalar(s), c.position.copy(mid).multiplyScalar(-s), lean.add(c);
    }
    // what it's pushing in front of it, and what it's leaving behind. (Its own -y is the way it's going)
    const add = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide };
    this.bow = this.put(new THREE.SphereGeometry(1, 28, 18), this.shade({ ...add, vertexShader: 'varying vec3 p; varying vec3 n; varying vec3 v; void main() { p = position; vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }', fragmentShader: `uniform float T, heat, cool; varying vec3 p; varying vec3 n; varying vec3 v; ${NOISE} void main() { float f = 1. - abs(dot(normalize(n), normalize(v))); float q = fbm(vec3(p.xz * 4., p.y * 2. + T * 5.)); float k = smoothstep(.45, -1., p.y) * (.02 + .95 * f * f) * (.45 + q); gl_FragColor = vec4(hot(k) * (.1 + k) * (1. - cool), 1.); }` }), this.cake, 6);
    this.bow.scale.set(0.8, 0.72, 0.8), (this.bow.position.y = -0.04);
    this.tail = this.put(new THREE.CylinderGeometry(1.5, 0.75, 1, 26, 22, true).translate(0, 0.5, 0), this.shade({ ...add, vertexShader: `uniform float T; varying float y; varying vec3 p; ${NOISE} void main() { y = position.y; p = position; vec3 q = position; q.xz *= .8 + .6 * n3(vec3(position.xz * 2., y * 7. - T * 9.)); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`, fragmentShader: `uniform float T, cool; varying float y; varying vec3 p; ${NOISE} void main() { float q = fbm(vec3(p.xz * 3., y * 9. - T * 11.)); float k = (1. - y) * (q + .22) * smoothstep(0., .06, y) - .1 - .9 * cool; if (k < .04) discard; gl_FragColor = vec4(hot(k * 1.15) * min(.8, k * 1.7), 1.); }` }), this.cake, 5);
    this.tail.scale.set(0.42, 7, 0.42), (this.tail.position.y = 0.25);
    this.city.add(this.cake);
    // (and what comes off it while it's saying something)
    this.aura = this.put(new THREE.SphereGeometry(1.12, 28, 18), this.shade({ ...add, side: THREE.BackSide, vertexShader: 'varying vec3 n; varying vec3 v; void main() { vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }', fragmentShader: 'uniform float voice; varying vec3 n; varying vec3 v; void main() { float f = abs(dot(normalize(n), normalize(v))); float k = floor(pow(f, 3.6) * 12. * voice + .5) / 12.; if (k <= 0.) discard; gl_FragColor = vec4(vec3(1., .68, .28) * k * .55, 1.); }' }), this.cake, 4);
    // (and what it looks like from so far off that that's all there is)
    this.glare = [0, 1].map(() => { const s = new THREE.Sprite(this.keep(new THREE.SpriteMaterial({ map: this.view.L.cult.flare, color: 0xffa040, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }))); (s.renderOrder = 7), this.city.add(s); return s; });
  }
  redHot(m) {
    const map = m.map ?? null;
    return this.shade({ side: THREE.DoubleSide, vertexColors: Boolean(m.vertexColors), uniforms: { map: { value: map }, tint: { value: m.color ?? new THREE.Color(1, 1, 1) } }, vertexShader: `varying vec2 at; varying vec3 c; varying vec3 w; varying vec3 v; void main() { at = uv; c = vec3(1.);
      #ifdef USE_COLOR
        c = color.rgb;
      #endif
      vec4 q = modelMatrix * vec4(position, 1.); w = position; v = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }`, fragmentShader: `uniform float T, cool, voice, wide; uniform vec3 mid, axis; uniform sampler2D map; uniform vec3 tint; varying vec2 at; varying vec3 c; varying vec3 w; varying vec3 v; ${NOISE}
      void main() { vec3 n = cross(dFdx(v), dFdy(v)); vec3 b = c * tint${map ? ' * texture2D(map, at).rgb' : ''}; float l = dot(b, vec3(.3, .5, .2)); float q = fbm(w * 5. + vec3(0., T * 2., 0.)); float shade = .5 + .5 * dot(normalize(n), normalize(vec3(-.5, .75, -.45)));
        // (cool: how much of it's still a wedding cake. It goes from the bottom, where it's pushing; and it shines, with what it's saying)
        float left = smoothstep(-.12, .12, cool * 2.1 - .75 + .85 * dot(v - mid, axis) / wide + .5 * (q - .5)); vec3 red = hot(.2 + .3 * l + .26 * shade + .34 * (q - .5));
        gl_FragColor = vec4(mix(red + hot(1.) * smoothstep(.0, .5, left) * step(.001, cool), sqrt(b) * (.42 + .6 * shade), left) + vec3(1., .74, .36) * voice * (.18 + .3 * shade), 1.); }` });
  }
  // Put it somewhere: how big across, m; back: the way it's come from; and how fat what's behind it looks, from where you are
  throw_(at, wide, back, T, trail = 1, long = trail) {
    this.cake.visible = true;
    this.cake.position.copy(at), this.cake.scale.setScalar(wide);
    this.u.mid.value.copy(at), this.u.axis.value.copy(back).normalize(), (this.u.wide.value = wide);
    this.cake.quaternion.setFromUnitVectors(V(0, 1, 0), _back.copy(back).normalize()).multiply(_turn.setFromAxisAngle(V(0, 1, 0), T * 2.2));
    this.aura.visible = this.u.voice.value > 0;
    this.tail.scale.set(0.42 * trail, 7 * long, 0.42 * trail);
  }
  // (what it looks like when it's too far off to be anything but a light)
  shine(cam, much, big = 1) {
    const d = this.cake.position.distanceTo(cam.position);
    this.glare.forEach((s, n) => { (s.visible = much > 0), s.position.copy(this.cake.position), s.scale.setScalar(d * big * (n ? 0.03 : 0.11)), s.material.color.set(n ? 0xfff0d0 : 0xff5a18), (s.material.opacity = much * (n ? 1 : 0.8)); });
  }

  // One frame of it. T: s since the clock ran out. Gives how white, or how black, the screen is: [css colour, how much]
  film(T, dt) {
    const { u, game } = this;
    const cam = game.camera;
    if (this.todo.length) this.prepare(true);
    this.root.visible = true;
    const sp = T < D.ride || T >= D.under;
    (u.cool.value = 0), (u.voice.value = 0), (T >= D.under && T < D.space ? this.brink.under : T < D.ride ? this.brink.space : this.city).add(this.cake);
    (this.city.visible = !sp), this.brink.show(T);
    if (!this.far) this.far = [cam.near, cam.far];
    const near = T < D.ride || T >= D.space ? 0.3 : 0.4;
    if (cam.far !== 14000 || cam.near !== near) (cam.far = 14000), (cam.near = near), cam.updateProjectionMatrix();
    cam.up.set(0, 1, 0);
    const tall = cam.aspect < 1.2;
    const lens = (deg) => { const fov = tall ? Math.min(100, deg * 1.35) : deg; if (Math.abs(cam.fov - fov) > 0.02) (cam.fov = fov), cam.updateProjectionMatrix(); };
    const shake = (k) => cam.position.add(V((some(Math.floor(T * 30), 1) - 0.5) * k, (some(Math.floor(T * 30), 2) - 0.5) * k, (some(Math.floor(T * 30), 3) - 0.5) * k));
    this.noises(T);
    u.T.value = T;
    this.lights.forEach((l) => (l.visible = !sp));
    if (sp) return this.brink.film(T, dt, cam, lens, shake);
    const street = T >= D.street && T < D.wave;
    const up = T >= D.wave;
    const down = T >= D.hit;
    (u.wave.value = wave(T)), (u.hole.value = up ? HOLE : 0);
    this.walls.forEach((m) => (m.visible = u.wave.value > 0)), (this.column.visible = up);
    this.bore.visible = street && down, (this.spray.visible = street && down), (this.up.visible = street), (this.rock.visible = up);
    this.cars.visible = this.crowd.visible = street;
    this.cake.visible = false, this.glare.forEach((s) => (s.visible = false));
    this.stand(T, dt, street);
    this.liberty.film(T), this.dome.position.set(0, 0, 0);
    let flash = 0;
    if (T < D.liberty || up) flash = this.liberty.shoot(T, cam, lens, shake);
    else if (T < D.street) this.liberty.pierced(T, cam, lens, shake);
    else {
      // the avenue. Down it comes, over everybody's roofs; into the road; and that's all, for a moment
      const t = T - D.street;
      const s = slowly(T - D.hit, 46, 190);
      const gone = clamp((T - D.hit) / 0.5);
      const near = clamp(1 + s / 700);
      const at = ACROSS.clone().multiplyScalar(-s);
      const after = T - D.hit;
      cam.position.set(1.1 - 0.12 * t, 1.55, EYE - 0.35 * t);
      this.throw_(at, CAKE, ACROSS, T, mix(3.4, 1, clamp(near * 1.4 - 0.4)));
      this.cake.visible = after < 0.09;
      if (!down) this.shine(cam, 1 - near ** 8, 1.1);
      const burst = clamp((T - D.cave) / 0.5);
      u.heat.value = down ? 0.16 + 0.9 * burst : 0.03 + 0.45 * near ** 5;
      u.fire.value.copy(down ? V(0, 1 + 26 * burst, 0) : at).add(V(0, 0.5, 0));
      // (you follow it down)
      const look = at.clone().sub(cam.position).setLength(20).add(cam.position);
      look.y = Math.max(look.y, mix(4.5, 0.2, clamp(near * 9 - 8)));
      if (down) look.set(0, mix(0.2, 6, soft(burst)), 0);
      cam.lookAt(look), lens(mix(64, 50, down ? 1 : soft((near - 0.8) / 0.2)) + 14 * burst), shake(0.015 + 0.03 * near + (down ? 0.9 * Math.exp(-after * 6) + 0.05 + 0.5 * burst : 0));
      flash = down ? Math.exp(-after * 14) * 0.9 : 0;
      this.lights[1].color.set(0xff8a3a);
      const over = clamp((T - (D.wave - 0.22)) / 0.2);
      if (over > 0) return ['#ffc060', over];
    }
    this.lights[1].intensity = 5 * u.heat.value, this.lights[1].position.copy(u.fire.value).normalize();
    // (straight from one flash of it into the next)
    const start = up ? clamp(1 - (T - D.wave) / 0.3) : 0;
    const over = clamp((T - (D.under - 0.4)) / 0.36);
    return start > 0 ? ['#fff0c8', start] : over > 0 ? ['#fff6e2', over] : flash > 0.02 ? ['#fff6e2', Math.min(1, flash)] : ['#000', 0];
  }
  // The man with the cart. He's in this one, too
  stand(T, dt, on) {
    if (this.man === undefined) {
      const o = this.view.tiers?.extras?.(this.city) ?? null;
      this.man = o;
    }
    if (!this.man) return;
    const { cart, man, nod } = this.man;
    if (cart) (cart.o.visible = on), cart.o.position.set(4.6, 0, EYE - 7.4), (cart.o.rotation.y = -0.5);
    if (man) (man.o.visible = on && T < D.cave + 0.5), man.o.position.set(3.3, 0, EYE - 7.2), (man.o.rotation.y = Math.PI + 0.45), man.mixer.update(dt), nod?.rotateX(-0.85 * soft((T - D.street - 0.5) / 0.5));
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
    this.stop(), this.brink.dispose(), this.root.removeFromParent();
    for (const o of this.own) o.dispose?.();
  }
}
const [_back, _turn] = [V(), new THREE.Quaternion()];
const SOUNDS = [
  [D.over + 0.05, 'flood', 0.7, 0.35], [D.ride - 0.5, 'sdRumble', 0.6, 0.35],
  // (not over her: she's got something to say)
  [D.ride, 'flood', 0.4, 0.45], [D.ride + 1.9, 'burn', 0.5, 0.5], [D.ride + 3, 'flood', 0.6, 0.6], [D.ride + 5.2, 'burn', 1.1, 0.7], [D.ride + 5.3, 'sdRumble', 0.9, 0.6],
  [D.sky + 0.1, 'sdRumble', 0.35, 0.4], [D.sky + 2, 'flood', 0.5, 0.35],
  [D.liberty + 0.3, 'flood', 0.8, 1.1], [D.pierce, 'clang', 2, 0.4], [D.pierce, 'sdCrash', 1.6, 0.7], [D.pierce + 0.04, 'bell', 1.5, 0.35], [D.pierce + 0.25, 'splat', 0.9, 0.5], [D.pierce + 0.5, 'burn', 1, 0.7],
  [D.street + 0.05, 'sdRumble', 0.8, 0.55], [D.street + 0.8, 'scream', 0.7, 1.1], [D.street + 1.1, 'scream', 0.7, 1.35], [D.street + 1.2, 'flood', 1.3, 0.9], [D.street + 1.45, 'scream', 0.9, 0.95],
  [D.hit, 'sdLand', 2, 0.6], [D.hit, 'crash', 1.6, 0.7], [D.hit + 0.02, 'splat', 1.4, 0.45], [D.hit + 0.35, 'sdRumble', 1.6, 0.35],
  [D.cave, 'sdCrash', 2, 0.4], [D.cave, 'thunder', 2, 0.35], [D.cave + 0.03, 'bomberBurst', 1.8, 0.4], [D.cave + 0.1, 'scream', 0.9, 1.05], [D.cave + 0.25, 'scream', 0.9, 1.3], [D.cave + 0.4, 'burn', 2, 0.5],
  [D.wave, 'grenade', 2, 0.25], [D.wave + 0.05, 'thunder', 2, 0.25], [D.wave + 0.5, 'sdRumble', 2, 0.3], [D.wave + 1.2, 'flood', 1.8, 0.4],
  // (nothing at all; and then)
  [D.out, 'sdLand', 1.6, 0.8], [D.out, 'crash', 1.2, 0.8], [D.out + 0.22, 'sdCrash', 2, 0.4], [D.out + 0.25, 'grenade', 1.8, 0.4],
  // (and up there you can't hear a thing. Nearly)
  [D.space + 0.25, 'sdRumble', 0.7, 0.25], [D.space + 2.2, 'sdRumble', 0.5, 0.2], [D.lost + 0.1, 'fizzing', 0.5, 1.6], [D.lost + 0.75, 'fizzing', 0.6, 1.1], [D.lost + 0.9, 'bell', 0.4, 1.6], [D.knees + 0.55, 'sdLand', 0.5, 0.8], [D.knees + 0.85, 'sdLand', 0.45, 0.7], [D.last, 'sdRumble', 0.6, 0.22], [D.last + 0.3, 'bell', 0.5, 0.3],
];
