// Level 4's way in (the Groom, Jan 2; beehive.js has when): the rocket's on its way home from the station, with Yog-Sausoth wound round the Earth. It roars, and spews toxic hotdog asteroids down at you.
// You dodge them as you come down through the air, but they come down all over Wellington, and out of them come Franks and Fran-Kthulus, and the city burns. The jets go on to land, one of them clips
// you, and round and round you go, into the Beehive. Nothing new in it but what burns: the rocket, the Earth and the stars are rescue.js's, Yog-Sausoth's yogsausoth.js's, Wellington is Codex's
// (eastbourne.js, beehiveview.js puts it here), the asteroids and what comes out of them are the Franks and Fran-Kthulus of level 1 (models/roster). Worked out from T alone (s in), so everybody sees the
// same. Nobody says anything, as at the end of level 3. How it's shot is Claude's, NOT approved.
import * as THREE from 'three';
import { castModel, CastFigure } from './cast.js';
import { NOISE, V, clamp, mix, soft, some } from './doomkit.js';
import { hotdogMark } from './hotdogmark.js';
import { Rescue } from './rescue.js';
import { YogSausoth } from './yogsausoth.js';
import { DOWN as D } from './beehiveplan.js';

// Fire, and smoke going up (steam, if id's under 0): a card each, always turned to you, with the shape of it eaten out by noise (beehiveview.js uses them too). scale: [half as wide, as high]; T, burn (0 to 1), id
export const CARD = new THREE.PlaneGeometry(2, 1).translate(0, 0.5, 0);
const TURNED = `varying vec2 p; void main() { p = position.xy; vec4 c = modelViewMatrix * vec4(0., 0., 0., 1.); vec3 up = (viewMatrix * vec4(0., 1., 0., 0.)).xyz;
  gl_Position = projectionMatrix * vec4(c.xyz + vec3(1., 0., 0.) * p.x * length(modelMatrix[0].xyz) + up * p.y * length(modelMatrix[1].xyz), 1.); }`;
export const FLAME = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: TURNED,
  fragmentShader: `uniform float T, burn, id; varying vec2 p; ${NOISE}
    void main() { vec2 q = floor(p * vec2(14., 26.) + .5) / vec2(14., 26.); float n = fbm(vec3(q.x * 2.2 + id * 9., q.y * 3. - T * 2.6, id * 7. + T * .5));
      float a = (1. - abs(q.x) * (1. + .5 * q.y)) * 1.5 + n * 1.5 - .95 - q.y * 1.3; a = clamp(a * 1.2, 0., 1.) * burn; gl_FragColor = vec4(hot(a) * a * 1.25, 1.); }` };
export const SMOKE = { transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: TURNED,
  fragmentShader: `uniform float T, burn, id; varying vec2 p; ${NOISE}
    void main() { vec2 q = floor(p * vec2(16., 40.) + .5) / vec2(16., 40.); q.x += .25 * q.y * sin(q.y * 4. + id * 6. - T * .5); float in_ = clamp(1. - abs(q.x) / mix(.4, .95, q.y), 0., 1.);
      float n = fbm(vec3(q.x * 1.8 + id * 5., q.y * 4. - T * .5, id * 7.)); float a = smoothstep(.3, .62, n + .3 * in_ - .12) * smoothstep(0., .5, in_) * (1. - q.y) * smoothstep(0., .1, q.y) * .85 * burn;
      gl_FragColor = vec4(id < 0. ? vec3(.82, .87, .9) : mix(vec3(.62, .36, .2), vec3(.26, .23, .24), smoothstep(0., .25, q.y)), a); }` };

const SHOTS = ['away', 'roar', 'spew', 'entry', 'dodge', 'city', 'spill', 'jets', 'clip', 'spin', 'crash'];
const WORLD = 1000; // m, the Earth, out in space (as at the end of level 3: birth.js)
const LOW = 60000; // and once you're in the air: big enough to be flat under you
const ROCKS = 12; // close enough to be Fran-Kthulus, curled up, on fire
const FAR = 160; // and a long way off, only lights
const PACK = 26; // Franks, out of the one you see up close
const BIG = 3; // and Fran-Kthulus
// Where they come down in the city, in the Beehive's own terms (beehiveview.js: it's at 0, and the harbour's -z): [x, y, z, s into 'city', m across]. On the road round the harbour, the station and the stadium,
// the offices behind the Beehive, its lawn, the hills and the water
const HIT = [[-300, 0, -80, 0.5, 22], [-60, 21, -170, 0.9, 26], [-150, -1, -280, 1.2, 30], [80, 56, -60, 1.5, 20], [-130, 0.9, -132, 1.9, 30], [0, 24, -160, 2.3, 24], [150, 0, 80, 2.6, 34], [60, -0.2, -95, 3, 18],
  [40, -1, -320, 3.3, 28], [-220, 0.8, -118, 3.6, 22], [110, 0, -110, 3.9, 26], [-100, 24.5, 40, 4.2, 26], [-350, -1, -240, 4.6, 24], [90, 0, 10, 5, 20]];
const CRATER = V(HIT[4][0], HIT[4][1], HIT[4][2]); // (the one that's filmed up close, once they're out)
// and what of the street round it they set alight: [x, y, z, s into 'spill', half as wide, as high]
const ALIGHT = [[-104, 2, -149, 0.6, 7, 13], [-88, 9, -150, 1.3, 6, 12], [-122, 1, -155, 2.1, 6, 15], [-100, 1, -72, 1.7, 8, 15], [-118, 6, -66, 2.8, 7, 12], [-78, 12, -148, 3.4, 7, 14]];
// The people of Wellington, running for it up the road: where from (m from the hole), which way, when it gets them if it does (s), and what colour they've got on
const PEOPLE = [[-7, -3.5, -0.1, 0, 0xffffff], [-9, 2.5, 0.12, 2.3, 0xc2d2ff], [-5, 5.5, 0.3, 0, 0xffd8ce], [-12, -0.5, 0.02, 3.1, 0xe4e0c8], [-6, -6.5, -0.28, 1.7, 0xe6d0f4], [-10, 6, 0.2, 0, 0xfff0c8], [-4, 1, 0.05, 3.9, 0xbcbcbc]];
const FLEE = 4.1; // m/s
// When each goes by you, on the way down (s into 'dodge'), and which side you get out of the way to
const PASSES = [[0.7, 1], [2.1, -1], [3.6, 1], [4.8, -1]];

export class Descent {
  constructor(hive) {
    const game = (this.game = hive.game);
    Object.assign(this, { hive, own: [], on: false, was: -1 });
    this.root = new THREE.Group();
    (this.root.visible = false), game.scene.add(this.root);
    this.u = { T: { value: 0 }, res: game.ps1?.res ?? { value: new THREE.Vector2(1, 1) } };
    this.mark = this.keep(hotdogMark(1, 256).map);
    this.paint = this.keep(game.lambert({ vertexColors: true, side: THREE.DoubleSide }));
    // (the Earth and the stars, and the ship, as they were at the end of level 3)
    Rescue.prototype.sky.call(this);
    Rescue.prototype.ship_.call(this);
    this.beast = new YogSausoth(this);
    this.root.add(this.beast.root), this.beast.root.traverse((o) => (o.frustumCulled = false)); // (its points are only numbers: without that it's gone whenever the middle of the Earth's out of the picture)
    this.lights = [new THREE.HemisphereLight(0xa8b8e8, 0x2a2030, 0.7), new THREE.DirectionalLight(0xffe6c0, 1.2)];
    this.lights[1].position.set(0.6, 0.7, 0.4), this.root.add(...this.lights, this.lights[1].target);
    this.cover = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false }));
    (this.cover.renderOrder = 99), (this.cover.visible = false), game.scene.add(this.cover);
    this.plasma(), this.rocks(), this.streams(), this.air_(), this.fires(), this.crowd();
  }
  keep(o) { this.own.push(o); return o; }
  shade(o) {
    if (!o.blending) o.fragmentShader = o.fragmentShader.replace(/\}\s*$/, ' gl_FragColor.rgb = pow(max(gl_FragColor.rgb, 0.), vec3(1.9)); }');
    return this.keep(new THREE.ShaderMaterial({ fog: false, ...o, uniforms: { ...this.u, ...o.uniforms } }));
  }
  put(geo, mat, to = this.root, order = 0) {
    const m = new THREE.Mesh(this.keep(geo), mat);
    (m.renderOrder = order), to.add(m);
    return m;
  }
  earth(x, y, z, r) { Rescue.prototype.earth.call(this, x, y, z, r); }

  // --- What's in it ---
  // Coming in hot: a skin of fire over the front of the ship
  plasma() {
    this.heatU = { much: { value: 0 } };
    this.heat = this.put(new THREE.SphereGeometry(1, 20, 14), this.shade({ transparent: true, depthWrite: false, blending: THREE.NormalBlending, side: THREE.DoubleSide, uniforms: this.heatU,
      vertexShader: 'varying vec3 p; varying vec3 n; varying vec3 v; void main() { p = position; vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }',
      fragmentShader: `uniform float T, much; varying vec3 p; varying vec3 n; varying vec3 v; ${NOISE}
        void main() { float f = 1. - abs(dot(normalize(n), normalize(v))); float front = smoothstep(-.95, .95, p.y); float k = smoothstep(.25, .8, fbm(vec3(p.x * 3.5, p.y * 1.6 + T * 6., p.z * 3.5)) * .75 + front * .45) * (.5 + .5 * f) * (1. - smoothstep(.55, .95, f)) * front * much * 1.5;
          gl_FragColor = vec4(hot(k * .9 + .2) * 1.2, clamp(k, 0., 1.)); }` }));
    this.heat.visible = false;
  }
  // The asteroids up close: a Fran-Kthulu, curled up tight, in a ball of green fire with a tail of it. (Far off they're only lights: streams)
  rocks() {
    const a = castModel('franken');
    const ball = this.keep(new THREE.SphereGeometry(1, 18, 12));
    const tail = this.keep(new THREE.CylinderGeometry(1, 0.05, 1, 14, 6, true).translate(0, -0.5, 0));
    const fire = (uniforms, glsl) => this.shade({ transparent: true, depthWrite: false, blending: THREE.NormalBlending, side: THREE.DoubleSide, uniforms,
      vertexShader: 'varying vec3 p; varying vec3 n; varying vec3 v; void main() { p = position; vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }',
      fragmentShader: `uniform float T, burn, id; varying vec3 p; varying vec3 n; varying vec3 v; ${NOISE}
        // (toxic: green in the middle of it, and the air round it burning orange)
        vec3 tox(float k) { k = floor(clamp(k, 0., 1.) * 8. + .5) / 8.; return k < .5 ? mix(vec3(.02, .06, .01), vec3(.35, .95, .12), k * 2.) : mix(vec3(.35, .95, .12), vec3(.95, 1., .6), (k - .5) * 2.); }
        void main() { ${glsl} }` });
    this.rock = Array.from({ length: ROCKS }, (_, k) => {
      const g = new THREE.Group();
      const f = a ? new CastFigure(a, (o) => this.game.lambert(o)) : null;
      if (f) {
        f.root.position.set(0, -1.7, 0), f.root.traverse((o) => o.isSkinnedMesh && o.material && [o.material].flat().forEach((m) => m.emissive?.set(0x1f4a06)));
        if (f.has('Idle')) f.play('Idle', 0, 0.4 + some(k, 2));
        f.update(0.01), g.add(f.root);
      }
      const u = { burn: { value: 1 }, id: { value: some(k, 3) } };
      const shell = new THREE.Mesh(ball, fire(u, 'float f = 1. - abs(dot(normalize(n), normalize(v))); float w = fbm(p * 2.6 + vec3(id * 9., T * 5., 0.)); float k = clamp(smoothstep(.28, .72, w + .2 * f) * (.45 + .7 * f) * (1. - smoothstep(.5, .95, f)) * 1.6, 0., 1.) * burn; gl_FragColor = vec4(mix(tox(k), hot(k), smoothstep(.0, -.9, p.y) * .7), k * .9);'));
      shell.scale.setScalar(2.9), g.add(shell);
      const trail = new THREE.Mesh(tail, fire(u, 'float y = -p.y; float e = abs(dot(normalize(n), normalize(v))); float k = clamp((1. - y) * (1.9 * fbm(vec3(p.xz * 3., y * 6. - T * 9. + id * 7.)) - .35 * y) * smoothstep(.02, .5, e) * smoothstep(0., .06, y), 0., 1.) * burn; gl_FragColor = vec4(mix(hot(k), tox(k), smoothstep(.45, .0, y) * .85), min(1., k * 1.2));'));
      (trail.renderOrder = 2), g.add(trail);
      g.visible = false, this.root.add(g);
      return { g, f, shell, trail, u, k };
    });
  }
  // A long way off: every one it spews, a light, on its way down to the Earth from its mouth. Each has its own way there, worked out in the shader from how far it's got (go)
  streams() {
    const g = new THREE.BufferGeometry();
    const at = [], on = [];
    for (let k = 0; k < FAR; k++) at.push(0, 0, 0), on.push(some(k, 21), some(k, 22), some(k, 23), some(k, 24));
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)), g.setAttribute('on', new THREE.Float32BufferAttribute(on, 4));
    this.farU = { from: { value: V() }, to: { value: V() }, side: { value: V(1, 0, 0) }, up: { value: V(0, 1, 0) }, go: { value: 0 }, spread: { value: 1 } };
    this.far = new THREE.Points(this.keep(g), this.shade({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.farU,
      vertexShader: `uniform float T, go, spread; uniform vec3 from, to, side, up; attribute vec4 on; varying float k; varying float t;
        void main() { t = clamp(go * 1.6 - on.x * 1.3, 0., 1.); vec3 o = mix(from, to, t) + (side * (on.y - .5) + up * (on.z - .5)) * spread * (.2 + t) * 2.4; k = step(.001, t) * step(t, .999);
          vec4 q = modelViewMatrix * vec4(o, 1.); gl_Position = projectionMatrix * q; gl_PointSize = k * clamp(1500. / -q.z, 3., 13.) * (.7 + .6 * on.w); }`,
      fragmentShader: 'varying float k; varying float t; void main() { if (k <= 0.) discard; vec2 c = gl_PointCoord - .5; float r = length(c); if (r > .5) discard; gl_FragColor = vec4(mix(vec3(.5, 1., .2), vec3(1., .6, .15), t) * (1. - r * 1.6), 1.); }' }));
    (this.far.frustumCulled = false), (this.far.visible = false), this.root.add(this.far);
  }
  // Wellington's sky, with the smoke going up into it; and in the air high up, the streaks they leave
  air_() {
    this.fireAt = { value: V() };
    this.dome = this.put(new THREE.SphereGeometry(5200, 32, 18), this.shade({ side: THREE.BackSide, depthWrite: false, uniforms: { burn: { value: 0 }, at: this.fireAt },
      vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float T, burn; uniform vec3 at; varying vec3 p; ${NOISE}
        void main() { vec3 d = normalize(p); float up = max(d.y, 0.); vec3 c = mix(vec3(.62, .46, .4), vec3(.13, .17, .3), pow(up, .45));
          float s = fbm(vec3(d.xz / max(d.y + .25, .05) * 1.6 + vec2(T * .02, 0.), 3.)); c = mix(c, mix(vec3(.2, .16, .16), vec3(.5, .22, .1), burn * .6), smoothstep(.45, .75, s) * (.4 + .5 * burn));
          c += hot(.55) * pow(max(dot(d, normalize(at)), 0.), 6.) * .4 * burn; if (d.y < 0.) c = mix(c, vec3(.12, .16, .2), smoothstep(0., -.08, d.y));
          gl_FragColor = vec4(floor(c * 24. + .5) / 24., 1.); }` }), this.root, -5);
    this.dome.visible = false;
    // (and the harbour, under all of it: Codex's road has the shore, and nothing out past it)
    this.sea = new THREE.Mesh(this.keep(new THREE.PlaneGeometry(9000, 9000, 48, 48).rotateX(-Math.PI / 2).translate(0, -1.6, 0)), this.keep(this.game.lambert({ color: 0x1f3a4a })));
    (this.sea.visible = false), this.root.add(this.sea);
  }
  // Where each one's come down: it goes off, a ring out over the roofs, and then it burns, with smoke going up off it
  fires() {
    const glow = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide };
    const ball = this.keep(new THREE.SphereGeometry(1, 20, 14)), ring = this.keep(new THREE.RingGeometry(0.8, 1, 40).rotateX(-Math.PI / 2));
    const card = (kind, u) => { const m = new THREE.Mesh(CARD, this.shade({ ...kind, uniforms: u })); return (m.frustumCulled = false), m; };
    this.hits = HIT.map(([x, y, z, when, big], k) => {
      const u = { k: { value: 0 }, burn: { value: 0 }, id: { value: (y < -0.5 ? -1 : 1) * (0.1 + some(k, 31)) } };
      const g = new THREE.Group();
      g.position.set(x, y, z), this.root.add(g);
      const boom = new THREE.Mesh(ball, this.shade({ ...glow, uniforms: u, vertexShader: 'varying vec3 p; varying vec3 n; varying vec3 v; void main() { p = position; vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }', fragmentShader: `uniform float T, k, id; varying vec3 p; varying vec3 n; varying vec3 v; ${NOISE} void main() { float f = fbm(p * 3. + vec3(id * 5., T * 2., 0.)); float a = clamp((1. - k) * (smoothstep(.1 + .45 * k, .55 + .15 * k, f) * 1.6) * smoothstep(.0, .6, abs(dot(normalize(n), normalize(v)))), 0., 1.); gl_FragColor = vec4(mix(hot(a * 1.3), vec3(.5, 1., .25) * a, .35 * (1. - k)) * a, 1.); }` }));
      const wave = new THREE.Mesh(ring, this.shade({ ...glow, uniforms: u, vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float k; void main() { gl_FragColor = vec4(vec3(1., .75, .45) * (1. - k) * .45, 1.); }' }));
      const flames = card(FLAME, u), smoke = card(SMOKE, u);
      (smoke.renderOrder = 1), (flames.renderOrder = 2);
      g.add(boom, wave, flames, smoke), (g.visible = false);
      return { g, boom, wave, flames, smoke, u, when, big, at: [x, y, z], wet: y < -0.5 };
    });
    // (and the buildings round the one you see up close)
    this.alight = ALIGHT.map(([x, y, z, when, w, h], k) => {
      const u = { burn: { value: 0 }, id: { value: some(k, 33) } }, flames = card(FLAME, u), smoke = card(SMOKE, u);
      flames.position.set(x, y, z), smoke.position.set(x, y + h * 0.4, z), (smoke.renderOrder = 1), (flames.renderOrder = 2), this.root.add(smoke, flames);
      return { flames, smoke, u, when, w, h };
    });
  }
  // What comes out of the one you see up close: Franks, running off in every direction, and Fran-Kthulus standing up out of the hole in the road
  crowd() {
    const [frank, mass] = [castModel('frank'), castModel('franken')];
    const make = (a) => (a ? new CastFigure(a, (o) => this.game.lambert(o)) : null);
    this.pack = Array.from({ length: PACK }, (_, k) => ({ f: make(frank), a: (k / PACK) * 6.283 + 0.4 * some(k, 41), far: 2 + 3 * some(k, 42), late: 0.9 * some(k, 43), pace: 3.4 + 1.6 * some(k, 44) })).filter((o) => o.f);
    this.kin = Array.from({ length: BIG }, (_, k) => ({ f: make(mass), a: (k / BIG) * 6.283 + 1, late: 0.5 + k * 0.7 })).filter((o) => o.f);
    const man = castModel('cartguy');
    this.people = PEOPLE.map(([x, z, way, got]) => ({ f: make(man), x, z, way, got })).filter((o) => o.f);
    for (const [k, o] of this.people.entries()) o.f.root.traverse((m) => m.isSkinnedMesh && [m.material].flat().forEach((q) => q.color?.set(PEOPLE[k][4])));
    this.all = [...this.pack, ...this.kin, ...this.people];
    for (const o of this.all) (o.f.root.visible = false), this.root.add(o.f.root);
  }

  // --- Each frame ---
  update(d, dt) {
    const on = d.st === 'descent';
    this.root.visible = on;
    if (!on) {
      if (this.on) this.leave();
      return;
    }
    // (its own clock, kept near the host's: snapshots come in steps)
    const was = this.T;
    this.T = this.T === undefined || Math.abs(this.T + dt - d.t) > 0.35 ? d.t : this.T + dt;
    this.on = true;
    this.noises(was, this.T);
    for (const o of this.all) if (o.f.root.visible) o.f.update(dt);
  }
  leave() {
    const { game } = this;
    (this.on = false), (this.T = undefined), (this.cover.visible = false);
    if (this.near) (game.camera.near = this.near[0]), (game.camera.far = this.near[1]), game.camera.updateProjectionMatrix(), (this.near = null);
  }
  // What's heard, as the clock goes past it (and not if it's jumped, as it does when it's skipped)
  noises(was, T) {
    const s = this.game.sound;
    if (!s || was === undefined || T - was > 0.5 || T < was) return;
    const at = (t, fn) => was < t && T >= t && fn();
    at(0.2, () => (s.sfx('sdRumble', 0.8, 0, 0.6), s.sfx('flood', 0.5, 0.2, 0.5)));
    at(D.roar + 0.5, () => (s.sfx('sdRoar', 1.7, 0, 0.6), s.sfx('sdRoar', 1.2, 0.35, 0.45), s.sfx('scream', 1, 0.2, 0.4), s.sfx('thunder', 1.2, 0.5, 0.5)));
    at(D.spew, () => [0, 0.5, 1, 1.6, 2.3].forEach((t, n) => s.sfx('sdErupt', 1.1 - n * 0.12, t, 0.5 + 0.05 * n)));
    at(D.entry, () => (s.sfx('flood', 1.2, 0, 0.5), s.sfx('burn', 1.3, 0.1, 0.5), s.sfx('sdRumble', 1.1, 0.2, 0.5)));
    for (const t of [D.entry + 1.4, ...PASSES.map(([t]) => D.dodge + t - 0.15)]) at(t, () => (s.sfx('burn', 1.1, 0, 0.6), s.sfx('flood', 0.8, 0.05, 0.7)));
    for (const h of this.hits) at(D.city + h.when, () => (s.sfx('grenade', 0.6 + h.big / 60, 0.2, 0.55), s.sfx('thunder', 0.5 + h.big / 80, 0.3, 0.6)));
    at(D.city + 1, () => (s.sfx('farSiren', 1, 0.4), s.sfx('boatHorn', 0.7, 2.2), s.sfx('farHonk', 0.9, 1.3), s.sfx('farSiren', 1, 3.4, 0.9)));
    for (const [k, [, , , got]] of PEOPLE.entries()) if (got) at(D.spill + got, () => (s.sfx(k % 2 ? 'hurt' : 'hurtHigh', 0.9, 0.15, 0.95 + 0.1 * (k % 3)), s.sfx('hitClaw', 0.8, 0.1)));
    for (const [k, a] of ALIGHT.entries()) at(D.spill + a[3], () => s.sfx('burn', 0.7, 0, 0.5 + 0.06 * k));
    at(D.spill + 0.3, () => (s.sfx('sdErupt', 1.3, 0, 0.6), s.sfx('frankGo', 1.3, 0.4, 0.9), s.sfx('horde', 1, 0.6)));
    at(D.spill + 2.2, () => (s.sfx('sdRoar', 1.3, 0, 0.8), s.sfx('scream', 1.1, 0.3, 1.2), s.sfx('hurtHigh', 0.8, 0.6, 0.9)));
    at(D.jets, () => (s.sfx('flood', 1.3, 0, 0.35), s.sfx('squirt', 1, 0.05, 0.4), s.sfx('sdRumble', 1, 0.1, 0.7)));
    at(D.clip, () => (s.sfx('crash', 1.5, 0, 0.6), s.sfx('grenade', 1.3, 0.02, 0.7), s.sfx('clang', 1.2, 0.05, 0.5), s.sfx('boxBreak', 1.2, 0.1, 0.5)));
    at(D.spin + 0.5, () => [0, 0.6, 1.2, 1.9, 2.6].forEach((t, n) => s.sfx('sdRumble', 0.8 + 0.1 * n, t, 0.6 + 0.08 * n)));
    at(D.crash, () => (s.sfx('grenade', 1.8, 0, 0.45), s.sfx('thunder', 1.8, 0.03, 0.45), s.sfx('crash', 1.6, 0.05, 0.5), s.sfx('boxBreak', 1.5, 0.1, 0.45), s.sfx('clang', 1.3, 0.2, 0.4)));
  }

  // The camera's. True while it's this scene's
  film(d, dt) {
    if (d?.st !== 'descent' || !this.on) return false;
    const { game, u } = this;
    const T = this.T, cam = game.camera;
    game.hud.setCinematic(true), document.body.classList.add('filming'), (game.weapon.visible = false), (game.filmed = true);
    for (const o of game.remote.values()) o.group.visible = false;
    this.near ??= [cam.near, cam.far];
    const shot = SHOTS.findLast((n) => T >= D[n]) ?? 'away';
    const s = T - D[shot];
    const space = ['away', 'roar', 'spew'].includes(shot), air = shot === 'entry' || shot === 'dodge', town = !space && !air;
    const near = space ? 1 : air ? 2 : 0.3, far = space ? 14000 : air ? 130000 : 9000;
    if (cam.near !== near || cam.far !== far) (cam.near = near), (cam.far = far), cam.updateProjectionMatrix();
    cam.up.set(0, 1, 0);
    const tall = cam.aspect < 1.2;
    const lens = (deg) => { const fov = tall ? Math.min(100, deg * 1.35) : deg; if (Math.abs(cam.fov - fov) > 0.02) (cam.fov = fov), cam.updateProjectionMatrix(); };
    const shake = (k) => cam.position.add(_s.set((some(Math.floor(T * 30), 1) - 0.5) * k, (some(Math.floor(T * 30), 2) - 0.5) * k, (some(Math.floor(T * 30), 3) - 0.5) * k));
    u.T.value = T;
    // (what's in it this time)
    this.hive.show(town ? 'town' : 'none');
    this.globe.visible = this.air.visible = this.stars.visible = space || air;
    this.beast.root.visible = space || shot === 'entry';
    this.dome.visible = this.sea.visible = town, (this.far.visible = space || shot === 'entry');
    this.heat.visible = air, (this.ship.visible = true), (this.flame.visible = true), (this.flameU.much.value = 0);
    this.puffs.forEach((m) => (m.visible = false));
    for (const r of this.rock) r.g.visible = false;
    for (const h of this.hits) h.g.visible = false;
    for (const o of this.all) o.f.root.visible = false;
    for (const o of this.alight) o.flames.visible = o.smoke.visible = false;
    this.lights[0].intensity = 0.7, (this.lights[1].intensity = 1.2);
    const flash = this[shot]({ T, s, cam, lens, shake, tall }) ?? 0;
    cam.updateMatrixWorld();
    this.stars.position.copy(cam.position);
    if (this.globe.visible) (this.facing.q = this.facing.want(cam, this.globe.position, this.globe.scale.x, [0, -0.35])), this.facing.uniforms.earthTurn.value.setFromMatrix4(_m.makeRotationFromQuaternion(this.facing.q));
    // in and out of the white, or the dark
    const [c, k] = Array.isArray(flash) ? flash : ['#000', flash];
    this.cover.visible = k > 0.002;
    if (this.cover.visible) this.cover.material.color.set(c), (this.cover.material.opacity = clamp(k)), this.cover.position.copy(cam.position).addScaledVector(_d.set(0, 0, -1).applyQuaternion(cam.quaternion), near * 2 + 0.05), this.cover.quaternion.copy(cam.quaternion);
    return true;
  }
  // Yog-Sausoth, all of it, wound round the world: as level 3 left it, getting on with it
  coiled(T, open = 0.3, spread = 0.8) {
    this.earth(0, 0, 0, WORLD);
    this.beast.set_({ T, grown: 1, coil: 1, big: WORLD * 1.13, open, spread, wake: 1, lamp: 1, glow: 1.1, much: 1 });
    return this.beast.u;
  }
  // Which way the ship's pointing, and where; how big; and how hard the engine's going
  aim(p, dir, size, burn = 1) {
    this.ship.position.copy(p), this.ship.quaternion.setFromUnitVectors(_up, _d.copy(dir).normalize()), this.ship.scale.setScalar(size), (this.flameU.much.value = burn);
  }
  // One of the big ones, where it is, which way it's going, how big, and how much of it's alight
  rockAt(n, p, dir, big, burn = 1, long = 6) {
    const r = this.rock[n % ROCKS];
    r.g.visible = true, r.g.position.copy(p), r.g.quaternion.setFromUnitVectors(_up, _d.copy(dir).normalize()), r.g.scale.setScalar(big), (r.u.burn.value = burn);
    r.trail.scale.set(2.2, long * 6, 2.2), r.g.rotateY(this.T * (0.7 + some(n, 5)));
    return r;
  }

  // --- The shots: s into each ---
  away({ T, s, cam, lens, shake }) {
    const h = this.coiled(T, 0.3 + 0.1 * Math.sin(T * 0.8));
    const k = s / (D.roar - D.away);
    // (it comes about from running, and heads in for home: and there it is, in the way, all the way round the Earth)
    const p = V(mix(1900, 1500, k), mix(-650, -480, k), mix(2700, 2250, k));
    const dir = V(mix(0.55, -0.45, soft(k)), mix(-0.4, -0.3, k), mix(0.75, -0.7, soft(k)));
    this.aim(p, dir, 0.62, 1.2);
    const to = V(0, 0, 0).lerp(h.headAt.value, mix(0.5, 0.72, soft(k))).sub(p).normalize();
    cam.position.copy(p).addScaledVector(to, -82).add(_s.set(mix(20, -10, k), 6, mix(-16, 8, k))), cam.lookAt(_p.copy(cam.position).addScaledVector(to, 100)), lens(58), shake(1);
    return clamp(1 - s / 0.8);
  }
  roar({ T, s, cam, lens, shake }) {
    const h = this.coiled(T, 0.3 + 0.75 * soft((s - 0.3) / 0.7) - 0.15 * soft((s - 2.4) / 0.4), 0.8 + 0.2 * soft(s / 1));
    const R = h.headR.value;
    cam.position.copy(h.headAt.value).addScaledVector(h.headZ.value, R * mix(7, 5.5, soft(s / 2.8))).addScaledVector(h.headY.value, R * 1.6).addScaledVector(h.headX.value, R * 2.2);
    cam.lookAt(h.headAt.value), lens(56), shake(R * (0.02 + 0.12 * soft((s - 0.4) / 0.3) * (1 - soft((s - 2.2) / 0.6))));
    this.ship.visible = false, (this.flame.visible = false);
  }
  spew({ T, s, cam, lens, shake }) {
    const h = this.coiled(T, 0.95 - 0.2 * soft((s - 3.5) / 1));
    const k = s / (D.entry - D.spew);
    const mouth = h.headAt.value, fu = this.farU;
    // (down at the Earth, in front of the ship)
    fu.from.value.copy(mouth), fu.to.value.set(300, 650, 700), fu.go.value = k * 1.2, (fu.spread.value = h.headR.value * 0.6), fu.side.value.copy(h.headX.value), fu.up.value.copy(h.headY.value);
    const p = V(mix(1500, 1250, k), mix(-480, -100, k), mix(2250, 1900, k)), dir = V(-0.45, -0.1, -0.7);
    this.aim(p, dir, 0.62, 1.2);
    // (past the ship, and the close ones go by you)
    const to = V().copy(mouth).sub(p).normalize(), side = V(0, 1, 0).cross(to).normalize();
    cam.position.copy(p).addScaledVector(to, -66).addScaledVector(side, mix(16, 24, k)).add(_s.set(0, 6, 0)), cam.lookAt(_p.copy(cam.position).addScaledVector(to, 100).addScaledVector(side, -6)), lens(mix(56, 44, k)), shake(1 + 2.5 * k);
    // (and some of them right past it)
    for (let n = 0; n < 11; n++) {
      const t = clamp(k * 1.7 - n * 0.11);
      if (t <= 0 || t >= 1) continue;
      const by = _d.copy(p).add(_s.set(Math.sin(n * 2.3) * 40, Math.cos(n * 1.7) * 18 - 10, Math.cos(n * 2.9) * 30));
      const q = _p.copy(mouth).lerp(by, t * 1.25), v = _v.copy(by).sub(mouth);
      this.rockAt(n, q, v, 7 + 4 * some(n, 7), 1, 5);
    }
  }
  // In the air: the Earth's so big there's only the curve of it under you, and it's all fire in front of you
  entry({ T, s, cam, lens, shake }) {
    this.coiled(T);
    const k = s / (D.dodge - D.entry);
    const top = WORLD + mix(48, 18, k);
    this.earth(0, 0, 0, WORLD);
    const p = V(0, top, 0).applyAxisAngle(_x, mix(0.5, 0.46, k)).applyAxisAngle(_y, 0.6);
    const down = V().copy(p).normalize().negate(), along = V(0, 0, -1).applyAxisAngle(_y, 0.6).projectOnPlane(down).normalize();
    const dir = along.clone().addScaledVector(down, 0.55).normalize();
    this.aim(p, dir, 0.09, 0.6);
    this.heat.position.copy(p).addScaledVector(dir, 0.3), this.heat.quaternion.copy(this.ship.quaternion), this.heat.scale.set(0.85, 2.2, 0.85), (this.heatU.much.value = soft(s / 1.2));
    cam.position.copy(p).addScaledVector(dir, -5).addScaledVector(down, -1.6).add(_s.copy(along).cross(down).multiplyScalar(2.4)), cam.lookAt(_p.copy(p).addScaledVector(dir, 6)), lens(62), shake(0.05 + 0.15 * soft(s / 1));
    // (they're coming down past you, off in front)
    this.farU.from.value.copy(p).addScaledVector(down, -80).addScaledVector(along, -30), this.farU.to.value.copy(p).addScaledVector(down, 60).addScaledVector(along, 200), (this.farU.go.value = k), (this.farU.spread.value = 40);
    for (let n = 0; n < 3; n++) {
      const t = clamp(k * 1.7 - n * 0.35);
      if (t <= 0 || t >= 1) continue;
      const q = _p.copy(p).addScaledVector(down, mix(-14, 30, t)).addScaledVector(along, mix(-6, 50, t)).add(_s.copy(along).cross(down).multiplyScalar(mix(-3, -9, n / 2) * (n % 2 ? -1 : 1)));
      this.rockAt(n + 5, q, _v.copy(down).addScaledVector(along, 0.6), 0.35, 1, 8);
    }
    return s < 0.35 ? ['#fff', 0.7 * (1 - s / 0.35)] : 0;
  }
  // Down through it, with them all round you: it rolls out of the way of one, then another
  dodge({ s, cam, lens, shake }) {
    const k = s / (D.city - D.dodge);
    this.earth(0, -LOW, 0, LOW);
    const dir = V(0.3, -0.85, -0.45).normalize(), side = V(0, 1, 0).cross(dir).normalize(), up = V().copy(dir).cross(side);
    // (out of the way of each as it gets to you: one side, and then the other)
    const swerve = (t) => PASSES.reduce((o, [at, way]) => o + way * 27 * Math.exp(-(((t - at) / 0.5) ** 2)), 0);
    const off = swerve(s), going = (swerve(s + 0.02) - swerve(s - 0.02)) / 0.04;
    const base = V(mix(-300, 900, k), mix(5200, 900, k), mix(2400, -300, k));
    const p = V().copy(base).addScaledVector(side, off);
    this.aim(p, _v.copy(dir).addScaledVector(side, going * 0.006), 1, 0.8), this.ship.rotateY(off * 0.09);
    this.heat.position.copy(p).addScaledVector(dir, 4), this.heat.quaternion.copy(this.ship.quaternion), this.heat.scale.set(9.5, 24, 9.5), (this.heatU.much.value = mix(1, 0.3, k));
    cam.position.copy(base).addScaledVector(dir, -88).addScaledVector(up, 20).addScaledVector(side, off * 0.3);
    cam.up.copy(up).addScaledVector(side, off * 0.012), cam.lookAt(_p.copy(base).addScaledVector(dir, 40).addScaledVector(side, off * 0.45));
    const close = PASSES.reduce((o, [at]) => Math.max(o, Math.exp(-(((s - at) / 0.25) ** 2))), 0);
    lens(62), shake(0.8 + 3 * close);
    // (they come from behind you, straight through where you were)
    for (const [n, [at, way]] of PASSES.entries()) {
      const t = s - at;
      if (t > -0.6 && t < 2.2) this.rockAt(n, _p.copy(base).addScaledVector(side, -way * 7).addScaledVector(up, n % 2 ? 4 : -3).addScaledVector(dir, t * 260), dir, 4.2, 1, 7);
    }
    // (and more of them, further off)
    for (let n = 0; n < 6; n++) {
      const t = ((s * 0.55 + some(n, 51)) % 1) * 1.1 - 0.1;
      this.rockAt(n + 5, _p.copy(base).addScaledVector(side, (n % 2 ? 1 : -1) * (70 + 90 * some(n, 52))).addScaledVector(up, 90 * (some(n, 53) - 0.5)).addScaledVector(dir, mix(-80, 620, t)), dir, 4, 1, 9);
    }
    return clamp((s - (D.city - D.dodge) + 0.35) / 0.35);
  }
  // Over the city: they come down on it, one after another, and it goes up
  city({ T, s, cam, lens, shake }) {
    const k = s / (D.spill - D.city);
    this.town(T, s);
    cam.position.set(mix(-360, -290, k), mix(150, 105, k), mix(-450, -385, k)), cam.lookAt(mix(-70, -45, k), 22, mix(-90, -70, k)), lens(mix(43, 47, k)), shake(0.6 + 3 * this.jolt(s));
    this.ship.visible = this.flame.visible = false;
    // (and the ones still on their way down)
    for (const [n, h] of this.hits.entries()) {
      const t = (s - h.when + 1.3) / 1.3;
      if (t <= 0 || t >= 1) continue;
      const to = h.g.position;
      this.rockAt(n, _p.set(to.x + mix(-260, 0, t), to.y + mix(900, 0, t), to.z + mix(380, 0, t)), _v.set(0.26, -0.9, -0.38), h.big * 0.32, 1, 7);
    }
    return s < 0.35 ? clamp(1 - s / 0.35) : 0;
  }
  // What comes out of one, up close: the Franks run out in all directions, and Fran-Kthulus come up out of it
  spill({ T, s, cam, lens, shake }) {
    this.town(T, D.spill - D.city + s);
    const c = CRATER;
    // (this one's own smoke and fire would be all round you: only what's still burning in the hole)
    const own = this.hits[4];
    (own.smoke.visible = false), own.flames.scale.set(5, 6, 1);
    for (const o of this.alight) {
      const b = soft((s - o.when) / 1.2);
      (o.flames.visible = o.smoke.visible = b > 0), (o.u.burn.value = b), o.flames.scale.set(o.w, o.h * (0.5 + 0.5 * b), 1), o.smoke.scale.set(o.w * 1.4, o.h * 4 * b + 0.01, 1);
    }
    // where one of them's got to, t s in: [x, z], and it's still up or not
    const ran = (o, t) => { const r = FLEE * (o.got ? Math.min(t, o.got) : t); return [c.x + o.x - Math.cos(o.way) * r, c.z + o.z + Math.sin(o.way) * r]; };
    for (const o of this.people) {
      const f = o.f.root, [x, z] = ran(o, s), down = o.got ? soft((s - o.got - 0.45) / 0.45) : 0;
      (f.visible = true), f.position.set(x, c.y + 0.12 * down, z), f.rotation.set(-1.5 * down, Math.atan2(-Math.cos(o.way), Math.sin(o.way)), 0, 'YXZ');
      if (o.got && s > o.got) { o.f.locomote(0, false); if (o.f.move?.name !== 'Startle') o.f.play('Startle', 1.4); } else o.f.locomote(FLEE, false);
      if (s < 0.1) o.f.move = (o.f.move?.action.stop(), null);
    }
    const prey = this.people.filter((o) => o.got);
    for (const [n, o] of this.pack.entries()) {
      const t = Math.max(0, s - o.late), f = o.f.root;
      f.visible = s > o.late;
      const r = o.far + t * o.pace;
      let x = c.x + Math.cos(o.a) * r, z = c.z + Math.sin(o.a) * r, face = Math.atan2(Math.cos(o.a), Math.sin(o.a)), at = o.pace;
      // (two after each of the ones they get: on it just as it's caught, and then at it)
      const q = n < prey.length * 2 ? prey[n >> 1] : null;
      if (q) {
        const k = soft(s / q.got), a = q.way + (n % 2 ? 0.9 : -0.9), [px, pz] = ran(q, s), [gx, gz] = [px + Math.cos(a) * 0.85, pz - Math.sin(a) * 0.85];
        (x = mix(c.x + Math.cos(a) * 1.5, gx, k)), (z = mix(c.z - Math.sin(a) * 1.5, gz, k)), (face = Math.atan2(px - x, pz - z)), (at = s < q.got ? 4.8 : 0), (f.visible = true);
        if (s > q.got - 0.1 && (!o.f.move || o.f.move.action.time >= o.f.move.action.getClip().duration - 0.02)) o.f.play('Claw', 1.3 + 0.2 * (n % 2));
      }
      if (s < 0.1 && o.f.move) o.f.move = (o.f.move.action.stop(), null);
      f.position.set(x, c.y, z), (f.rotation.y = face), o.f.locomote(at, false);
    }
    for (const [n, o] of this.kin.entries()) {
      const t = s - o.late;
      const f = o.f.root;
      f.visible = t > 0;
      f.position.set(c.x + Math.cos(o.a) * 4.5, c.y + mix(-3.6, 0, soft(t / 1.4)), c.z + Math.sin(o.a) * 4.5), (f.rotation.y = Math.atan2(c.x - 30 - f.position.x, c.z - 8 - f.position.z)), f.scale.setScalar(1.35);
      if (t > 1.4 && o.f.has('TentacleLash') && o.f.move?.name !== 'TentacleLash') o.f.play('TentacleLash', 0.9 + 0.1 * n);
    }
    const k = s / (D.jets - D.spill);
    cam.position.set(c.x + mix(-27, -24, k), c.y + mix(2, 3, k), c.z + mix(-5, -3, k)), cam.lookAt(c.x + mix(0, -3, k), c.y + mix(2.4, 3, k), c.z + 1), lens(58), shake(0.05 + 0.3 * clamp(1 - s / 0.8));
    this.ship.visible = this.flame.visible = false;
  }
  // The harbour, and the ship coming in over it, standing up on its jets to land; and more of them coming down behind
  jets({ T, s, cam, lens, shake }) {
    this.town(T, D.jets - D.city + s);
    const k = s / (D.clip - D.jets);
    const p = this.path(0);
    const dir = V(0.05, 1, -0.12 - 0.1 * k);
    this.aim(p, dir, 0.62, 1.3);
    cam.position.set(p.x + mix(-46, -38, k), p.y + mix(-6, 2, k), p.z + mix(-64, -54, k)), cam.lookAt(p.x + 8, p.y - 6, p.z + 30), lens(50), shake(0.35);
    for (let n = 0; n < 2; n++) {
      const t = clamp((s - 0.2 - n * 1.3) / 1.5);
      if (t > 0 && t < 1) this.rockAt(n, _p.set(p.x + mix(-40, 130, t) + n * 70, mix(300, 0, t), p.z + mix(260, 190, t)), _v.set(0.5, -0.9, -0.2), 7, 1, 7);
    }
  }
  // One of them, out of nowhere, takes a bite out of its side
  clip({ T, s, cam, lens, shake }) {
    this.town(T, D.clip - D.city + s);
    const k = s / (D.spin - D.clip);
    const p = this.path(0);
    this.aim(p, _d.set(0.05 + 0.6 * k, 1, -0.2), 0.62, 1.1);
    const q = _p.copy(p).add(_s.set(mix(-60, 30, k), mix(70, -40, k), mix(-10, 10, k)));
    this.rockAt(0, q, _v.set(0.8, -1, 0.1), 5.5, 1, 5);
    cam.position.set(p.x - 38, p.y + 2, p.z - 54), cam.lookAt(p.x + 6, p.y, p.z + 20), lens(52), shake(0.4 + 5 * soft((k - 0.4) / 0.2));
    return k > 0.45 ? ['#ffe8c0', 0.9 * clamp(1 - (k - 0.45) / 0.55)] : 0;
  }
  // Round and round, down at the Beehive, with smoke pouring out of it
  spin({ T, s, cam, lens, shake }) {
    this.town(T, D.spin - D.city + s);
    const k = s / (D.crash - D.spin);
    const p = this.path(k);
    const a = s * 4.2 + s * s * 0.8;
    const dir = V(Math.sin(a) * 0.9, -0.35 - 0.25 * k, Math.cos(a) * 0.9 - 0.3);
    this.aim(p, dir, 0.62, 0.6 * Math.abs(Math.sin(s * 9)));
    this.smoke(p, T, k);
    // (after it, over the rooftops, with the Beehive coming up in front of it)
    cam.position.set(mix(-128, -78, k), mix(96, 62, k), mix(-318, -128, k)), cam.lookAt(_p.copy(p).lerp(_v.set(0, 42, 0), 0.25 + 0.45 * k)), lens(mix(50, 46, k)), shake(0.5 + 1.2 * k);
  }
  // In it goes
  crash({ T, s, cam, lens, shake }) {
    this.town(T, D.crash - D.city + s);
    // (in through the top of it, nose first, till there's only the tail of it sticking out)
    const p = this.path(1).addScaledVector(_s.set(0.05, -0.93, 0.35), 10 * soft(s / 0.5));
    this.aim(p, _d.set(0.05, -0.93, 0.35), 0.62, 0);
    this.smoke(p, T, 1);
    const k = s / (D.end - D.crash);
    const b = this.hits[0];
    // (the Beehive goes up: the same fire as the rest, right where it went in)
    (b.g.visible = b.boom.visible = b.wave.visible = b.flames.visible = b.smoke.visible = true), b.g.position.set(0, 47, -4), b.boom.scale.setScalar(mix(8, 34, soft(k * 1.5))), (b.u.k.value = clamp(k * 1.1)), (b.u.burn.value = soft(s / 0.5)), b.wave.scale.setScalar(mix(10, 140, k)), b.flames.scale.set(13, 24, 1), b.smoke.scale.set(20, 80 * soft(0.3 + k), 1);
    cam.position.set(-78, 62, -128), cam.lookAt(0, 44, 0), lens(mix(46, 42, k)), shake(4 * Math.exp(-s * 2));
    return s < 0.08 ? ['#fff', 1] : k > 0.72 ? clamp((k - 0.72) / 0.25) : ['#fff', 0.9 * clamp(1 - (s - 0.08) / 0.3)];
  }

  // In the Beehive, after: only the sky, and the fires all over the city
  backdrop(time) {
    this.root.visible = true;
    for (const o of [this.globe, this.air, this.stars, this.beast.root, this.far, this.heat, this.ship]) o.visible = false;
    for (const r of this.rock) r.g.visible = false;
    for (const o of this.all) o.f.root.visible = false;
    for (const o of this.alight) o.flames.visible = o.smoke.visible = false;
    this.u.T.value = time;
    this.town(time, 40);
    for (const h of this.hits) (h.boom.visible = h.wave.visible = false);
    this.sea.visible = false; // (beehiveview.js has the bit of it you can see from here)
    this.lights.forEach((l) => (l.intensity = 0));
  }
  // --- What the shots share ---
  // Wellington, and what's come down on it so far. t: s since the first of them
  town(T, t) {
    this.dome.visible = this.sea.visible = true;
    this.earth(0, -1e7, 0, 1); // (out of the way)
    const burn = clamp(t / 4);
    this.dome.material.uniforms.burn.value = burn, this.fireAt.value.set(60, 60, 200);
    this.lights[0].intensity = 0.8, (this.lights[1].intensity = 1), this.lights[1].color.setRGB(1, mix(0.9, 0.7, burn), mix(0.78, 0.5, burn));
    for (const h of this.hits) {
      const since = t - h.when;
      h.g.visible = since > 0;
      if (since <= 0) continue;
      const k = clamp(since / 1.6);
      h.boom.scale.setScalar(h.big * mix(0.4, 1.6, soft(k))), (h.boom.visible = k < 1), (h.u.k.value = k);
      h.wave.scale.setScalar(h.big * mix(0.5, 6, k)), (h.wave.visible = k < 1);
      const burn = soft(since / 1.2);
      h.g.position.set(h.at[0], h.at[1], h.at[2]), (h.smoke.visible = true), (h.u.burn.value = burn), (h.flames.visible = !h.wet), h.flames.scale.set(h.big * 0.55, h.big * 1.1, 1), h.smoke.scale.set(h.big * 0.75, h.big * 5 * soft(0.1 + since / 5), 1); // (the ones in the harbour only steam)
    }
  }
  // (how hard the ground's shaking, s into 'city')
  jolt(s) {
    let j = 0;
    for (const h of this.hits) { const t = s - h.when; if (t > 0) j += Math.exp(-t * 3) * h.big / 30; }
    return Math.min(1.5, j);
  }
  // Where the ship is, coming in to land and then going down, 0 to 1 over the spin (and on into the Beehive, past 1)
  path(k) {
    const from = V(-60, 95, -250), over = V(-22, 84, -130), to = V(0, 56, -6);
    return k <= 0 ? from.clone() : k < 1 ? from.clone().lerp(over, soft(Math.min(1, k * 1.6))).lerp(to, soft(k) ** 1.4) : to.clone().addScaledVector(_s.set(0.2, -1, 0.3), (k - 1) * 30);
  }
  // Smoke out of the side of it, after the bite
  smoke(p, T, k) {
    this.puffs.forEach((m, n) => {
      const age = (T * 1.6 + n / this.puffs.length) % 1;
      m.visible = k > 0 || n < 8;
      m.position.copy(p).add(_s.set(Math.sin(n * 7) * 2 * age, age * 14 * (0.3 + k), Math.cos(n * 5) * 2 * age).addScaledVector(_d.set(0.4, 0.6, 0.6), age * 30 * k)), m.scale.setScalar(1 + age * 5), m.material.color.setRGB(0.25, 0.23, 0.24);
    });
  }
  dispose() {
    this.root.removeFromParent(), this.cover.removeFromParent();
    for (const o of this.own) o.dispose?.();
    for (const o of [...this.all, ...this.rock]) o.f?.dispose();
  }
}
const [_p, _d, _s, _v, _up, _x, _y] = [V(), V(), V(), V(), V(0, 1, 0), V(1, 0, 0), V(0, 1, 0)];
const _m = new THREE.Matrix4();
