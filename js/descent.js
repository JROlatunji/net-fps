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

const SHOTS = ['away', 'roar', 'spew', 'entry', 'dodge', 'city', 'spill', 'jets', 'clip', 'spin', 'crash'];
const WORLD = 1000; // m, the Earth, out in space (as at the end of level 3: birth.js)
const LOW = 60000; // and once you're in the air: big enough to be flat under you
const ROCKS = 12; // close enough to be Fran-Kthulus, curled up, on fire
const FAR = 160; // and a long way off, only lights
const PACK = 26; // Franks, out of the one you see up close
const BIG = 3; // and Fran-Kthulus
// Where they come down in the city, in the Beehive's own terms (beehiveview.js: it's at 0, and the harbour's -z): [x, y, z, s into 'city', m across]. On the road round the harbour, the station and the stadium,
// the offices behind the Beehive, its lawn, the hills and the water
const HIT = [[-300, 0, -60, 0.5, 22], [-60, 21, -150, 0.9, 26], [-150, -1, -260, 1.2, 30], [80, 56, -40, 1.5, 20], [-130, 0.9, -112, 1.9, 30], [0, 24, -140, 2.3, 24], [150, 30, 100, 2.6, 34], [60, -0.2, -75, 3, 18],
  [40, -1, -300, 3.3, 28], [-220, 0.8, -98, 3.6, 22], [200, 40, -50, 3.9, 30], [-100, 39, 60, 4.2, 26], [-350, -1, -220, 4.6, 24], [90, 0, 30, 5, 20]];
const CRATER = V(HIT[4][0], HIT[4][1], HIT[4][2]); // (the one that's filmed up close, once they're out)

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
    this.root.add(this.beast.root);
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
    this.heat = this.put(new THREE.SphereGeometry(1, 20, 14), this.shade({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: this.heatU,
      vertexShader: 'varying vec3 p; varying vec3 n; varying vec3 v; void main() { p = position; vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }',
      fragmentShader: `uniform float T, much; varying vec3 p; varying vec3 n; varying vec3 v; ${NOISE}
        void main() { float f = pow(1. - abs(dot(normalize(n), normalize(v))), 1.6); float front = smoothstep(-.6, 1., p.y); float k = (f * .8 + .35 * fbm(p * 3. + vec3(0., -T * 9., 0.))) * front * much;
          gl_FragColor = vec4(hot(k * 1.1) * k * 1.6, 1.); }` }));
    this.heat.visible = false;
  }
  // The asteroids up close: a Fran-Kthulu, curled up tight, in a ball of green fire with a tail of it. (Far off they're only lights: streams)
  rocks() {
    const a = castModel('franken');
    const ball = this.keep(new THREE.SphereGeometry(1, 18, 12));
    const tail = this.keep(new THREE.CylinderGeometry(1, 0.05, 1, 14, 6, true).translate(0, -0.5, 0));
    const fire = (uniforms, glsl) => this.shade({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms,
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
      const shell = new THREE.Mesh(ball, fire(u, 'float f = pow(1. - abs(dot(normalize(n), normalize(v))), 1.3); float k = (.25 + .9 * f) * (.55 + .6 * fbm(p * 2.2 + vec3(id * 9., -T * 6., 0.))) * burn; gl_FragColor = vec4(mix(tox(k), hot(k) * 1.2, smoothstep(.4, .95, f)) * k, 1.);'));
      shell.scale.setScalar(2.9), g.add(shell);
      const trail = new THREE.Mesh(tail, fire(u, 'float y = -p.y; float k = (1. - y) * (.5 + .7 * fbm(vec3(p.xz * 3., y * 5. - T * 11. + id * 7.))) * burn * smoothstep(0., .08, y); gl_FragColor = vec4(mix(hot(k * 1.2), tox(k), smoothstep(.55, .0, y) * .6) * k * 1.3, 1.);'));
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
          vec4 q = modelViewMatrix * vec4(o, 1.); gl_Position = projectionMatrix * q; gl_PointSize = k * clamp(900. / -q.z, 2., 9.) * (.7 + .6 * on.w); }`,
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
    const ball = this.keep(new THREE.SphereGeometry(1, 16, 10)), ring = this.keep(new THREE.RingGeometry(0.8, 1, 40).rotateX(-Math.PI / 2)), col = this.keep(new THREE.CylinderGeometry(0.5, 1, 1, 10, 4, true).translate(0, 0.5, 0));
    this.hits = HIT.map(([x, y, z, when, big], k) => {
      const u = { k: { value: 0 }, burn: { value: 0 }, id: { value: some(k, 31) } };
      const g = new THREE.Group();
      g.position.set(x, y, z), this.root.add(g);
      const boom = new THREE.Mesh(ball, this.shade({ ...glow, uniforms: u, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float T, k, id; varying vec3 p; ${NOISE} void main() { float f = fbm(p * 3. + vec3(id * 5., T * 2., 0.)); float a = (1. - k) * (.4 + .8 * f); gl_FragColor = vec4(mix(hot(a * 1.3), vec3(.5, 1., .25) * a, .35 * (1. - k)) * a, 1.); }` }));
      const wave = new THREE.Mesh(ring, this.shade({ ...glow, uniforms: u, vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float k; void main() { gl_FragColor = vec4(vec3(1., .75, .45) * (1. - k) * .8, 1.); }' }));
      const flames = new THREE.Mesh(col, this.shade({ ...glow, uniforms: u, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float T, burn, id; varying vec3 p; ${NOISE} void main() { float y = p.y; float f = fbm(vec3(atan(p.z, p.x) * 2., y * 4. - T * 3., id * 9.)); float a = burn * (1. - y) * (.2 + f) * smoothstep(0., .1, y); gl_FragColor = vec4(hot(a * 1.5) * a * 1.4, 1.); }` }));
      const smoke = new THREE.Mesh(col, this.shade({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: u, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float T, burn, id; varying vec3 p; ${NOISE} void main() { float f = fbm(vec3(atan(p.z, p.x) * 1.5, p.y * 2. - T * .4, id * 7.)); float a = burn * smoothstep(.35, .75, f) * (1. - p.y) * smoothstep(0., .15, p.y) * .5; gl_FragColor = vec4(vec3(.12, .1, .1), a); }` }));
      g.add(boom, wave, flames, smoke), (g.visible = false);
      return { g, boom, wave, flames, smoke, u, when, big };
    });
  }
  // What comes out of the one you see up close: Franks, running off in every direction, and Fran-Kthulus standing up out of the hole in the road
  crowd() {
    const [frank, mass] = [castModel('frank'), castModel('franken')];
    const make = (a) => (a ? new CastFigure(a, (o) => this.game.lambert(o)) : null);
    this.pack = Array.from({ length: PACK }, (_, k) => ({ f: make(frank), a: (k / PACK) * 6.283 + 0.4 * some(k, 41), far: 2 + 3 * some(k, 42), late: 0.9 * some(k, 43), pace: 3.4 + 1.6 * some(k, 44) })).filter((o) => o.f);
    this.kin = Array.from({ length: BIG }, (_, k) => ({ f: make(mass), a: (k / BIG) * 6.283 + 1, late: 0.5 + k * 0.7 })).filter((o) => o.f);
    for (const o of [...this.pack, ...this.kin]) (o.f.root.visible = false), this.root.add(o.f.root);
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
    for (const o of [...this.pack, ...this.kin]) o.f.update(dt);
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
    for (const t of [D.entry + 1.4, D.dodge + 0.7, D.dodge + 2.1, D.dodge + 3.6, D.dodge + 4.8]) at(t, () => (s.sfx('burn', 1.1, 0, 0.6), s.sfx('flood', 0.8, 0.05, 0.7)));
    for (const h of this.hits) at(D.city + h.when, () => (s.sfx('grenade', 0.6 + h.big / 60, 0.2, 0.55), s.sfx('thunder', 0.5 + h.big / 80, 0.3, 0.6)));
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
    for (const o of [...this.pack, ...this.kin]) o.f.root.visible = false;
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
    r.g.visible = true, r.g.position.copy(p), r.g.quaternion.setFromUnitVectors(_up, _d.copy(dir).negate().normalize()), r.g.scale.setScalar(big), (r.u.burn.value = burn);
    r.trail.scale.set(2.2, long * 6, 2.2), r.g.rotateY(this.T * (0.7 + some(n, 5)));
    return r;
  }

  // --- The shots: s into each ---
  away({ T, s, cam, lens, shake }) {
    this.coiled(T, 0.3 + 0.1 * Math.sin(T * 0.8));
    const k = s / (D.roar - D.away);
    // (it comes about from running, and heads in for home)
    const p = V(mix(1900, 1500, k), mix(-650, -480, k), mix(2700, 2250, k));
    const dir = V(mix(0.55, -0.45, soft(k)), mix(-0.4, -0.3, k), mix(0.75, -0.7, soft(k)));
    this.aim(p, dir, 0.62, 1.2);
    cam.position.copy(p).addScaledVector(dir.normalize(), -70).add(_s.set(mix(26, -18, k), 16, 0)), cam.lookAt(_p.copy(p).addScaledVector(dir, 30).addScaledVector(_d.copy(this.beast.u.headAt.value).sub(p).normalize(), 6 + 22 * soft(k))), lens(54), shake(1.5);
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
    cam.position.copy(p).addScaledVector(_d.copy(mouth).sub(p).normalize(), -60).add(_s.set(0, 14, 0)), cam.lookAt(_p.copy(p).lerp(mouth, 0.08)), lens(mix(58, 52, k)), shake(2 + 4 * k);
    // (and some of them right past it)
    for (let n = 0; n < 5; n++) {
      const t = clamp(k * 1.5 - n * 0.22);
      if (t <= 0 || t >= 1) continue;
      const by = _d.copy(p).add(_s.set(Math.sin(n * 2.3) * 40, Math.cos(n * 1.7) * 18 - 10, Math.cos(n * 2.9) * 30));
      const q = _p.copy(mouth).lerp(by, t * 1.25), v = _v.copy(by).sub(mouth);
      this.rockAt(n, q, v, 4 + 2 * some(n, 7), 1, 4);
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
    this.heat.position.copy(p).addScaledVector(dir, 0.6), this.heat.quaternion.copy(this.ship.quaternion), this.heat.scale.set(1.3, 2.6, 1.3), (this.heatU.much.value = soft(s / 1.2));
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
  dodge({ T, s, cam, lens, shake }) {
    const k = s / (D.city - D.dodge);
    this.earth(0, -LOW, 0, LOW);
    const y = mix(5200, 900, k);
    const roll = 0.9 * Math.sin(s * 2.1) * soft(s / 0.6) + 0.6 * Math.sin(s * 3.7 + 1);
    const p = V(mix(-300, 900, k), y, mix(2400, -300, k));
    const dir = V(0.35 + 0.35 * Math.sin(s * 1.7), -0.9, -0.6).normalize();
    this.aim(p, dir, 1, 0.8), this.ship.rotateY(roll * 2);
    this.heat.position.copy(p).addScaledVector(dir, 8), this.heat.quaternion.copy(this.ship.quaternion), this.heat.scale.set(14, 30, 14), (this.heatU.much.value = mix(1, 0.25, k));
    cam.position.copy(p).addScaledVector(dir, -70).add(_s.set(18 * Math.sin(s * 0.9), 22, 0)), cam.lookAt(_p.copy(p).addScaledVector(dir, 30)), (cam.up.set(Math.sin(roll * 0.25), 1, 0)), cam.lookAt(_p), lens(64), shake(1 + 2 * (1 - k));
    // (one after another, close enough to hear)
    for (let n = 0; n < 6; n++) {
      const t = clamp((s - n * 0.9) / 1.6);
      if (t <= 0 || t >= 1) continue;
      const side = n % 2 ? 1 : -1;
      const q = _p.copy(p).add(_s.set(side * mix(40, 26, t) + 10 * Math.sin(n), mix(160, -260, t), mix(-60, 90, t)));
      this.rockAt(n, q, _v.set(-side * 0.1, -1, 0.35), 3.2, 1, 10);
    }
    return clamp((s - (D.city - D.dodge) + 0.35) / 0.35);
  }
  // Over the city: they come down on it, one after another, and it goes up
  city({ T, s, cam, lens, shake }) {
    const k = s / (D.spill - D.city);
    this.town(T, s);
    cam.position.set(mix(-470, -380, k), mix(170, 120, k), mix(-520, -430, k)), cam.lookAt(mix(-90, -60, k), 12, mix(-60, -40, k)), lens(mix(50, 56, k)), shake(0.6 + 3 * this.jolt(s));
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
    (own.smoke.visible = false), own.flames.scale.set(4, 3 + Math.sin(T * 5), 4);
    for (const o of this.pack) {
      const t = Math.max(0, s - o.late);
      const f = o.f.root;
      f.visible = s > o.late;
      const r = o.far + t * o.pace;
      f.position.set(c.x + Math.cos(o.a) * r, c.y, c.z + Math.sin(o.a) * r), (f.rotation.y = Math.atan2(Math.cos(o.a), Math.sin(o.a)));
      o.f.locomote(o.pace, false);
    }
    for (const [n, o] of this.kin.entries()) {
      const t = s - o.late;
      const f = o.f.root;
      f.visible = t > 0;
      f.position.set(c.x + Math.cos(o.a) * 4.5, c.y + mix(-3.6, 0, soft(t / 1.4)), c.z + Math.sin(o.a) * 4.5), (f.rotation.y = Math.atan2(c.x - 30 - f.position.x, c.z - 8 - f.position.z)), f.scale.setScalar(1.35);
      if (t > 1.4 && o.f.has('TentacleLash') && !o.f.moving) o.f.play('TentacleLash', 0.9 + 0.1 * n);
    }
    const k = s / (D.jets - D.spill);
    cam.position.set(c.x + mix(-30, -22, k), c.y + mix(2.4, 3.6, k), c.z + mix(-9, -6, k)), cam.lookAt(c.x + mix(0, -3, k), c.y + mix(1.4, 2.6, k), c.z + 1), lens(58), shake(0.05 + 0.3 * clamp(1 - s / 0.8));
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
    this.smoke(p, T, 0);
    for (let n = 0; n < 2; n++) {
      const t = clamp((s - 0.5 - n * 1.2) / 1.3);
      if (t > 0 && t < 1) this.rockAt(n, _p.set(p.x + mix(-220, -40, t) + n * 90, mix(500, 0, t), p.z + mix(260, 150, t)), _v.set(0.35, -0.9, -0.2), 7, 1, 7);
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
    cam.position.set(mix(-95, -60, k), mix(70, 34, k), mix(-150, -90, k)), cam.lookAt(p.x * 0.7, p.y * 0.8, p.z * 0.7), lens(mix(48, 40, k)), shake(0.5 + 1.2 * k);
  }
  // In it goes
  crash({ T, s, cam, lens, shake }) {
    this.town(T, D.crash - D.city + s);
    const p = this.path(1 + s * 0.3);
    this.aim(p, _d.set(0.3, -0.8, 0.4), 0.62, 0);
    this.smoke(p, T, 1);
    const k = s / (D.end - D.crash);
    const b = this.hits[0];
    // (the Beehive goes up: the same fire as the rest, right where it went in)
    b.g.visible = true, b.g.position.set(0, 30, 0), b.boom.scale.setScalar(mix(6, 60, soft(k * 1.5))), (b.u.k.value = clamp(k * 1.2)), (b.u.burn.value = 1), b.wave.scale.setScalar(mix(10, 140, k)), b.flames.scale.set(30, 0, 30), b.smoke.scale.set(30, 0, 30);
    cam.position.set(-60, 30, -95), cam.lookAt(0, 20, 0), lens(44), shake(3 * Math.exp(-s * 2));
    return s < 0.12 ? ['#fff', 1] : k > 0.55 ? clamp((k - 0.55) / 0.35) : ['#fff', clamp(1 - (s - 0.12) / 0.4)];
  }

  // In the Beehive, after: only the sky, and the fires all over the city
  backdrop(time) {
    this.root.visible = true;
    for (const o of [this.globe, this.air, this.stars, this.beast.root, this.far, this.heat, this.ship]) o.visible = false;
    for (const r of this.rock) r.g.visible = false;
    for (const o of [...this.pack, ...this.kin]) o.f.root.visible = false;
    this.u.T.value = time;
    this.town(time, 40);
    for (const h of this.hits) (h.boom.visible = h.wave.visible = false);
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
      (h.smoke.visible = true), (h.u.burn.value = burn), h.flames.scale.set(h.big * 0.5, h.big * (1.3 + 0.2 * Math.sin(T * 3 + h.when)), h.big * 0.5), h.smoke.scale.set(h.big * 0.8, h.big * 7 * soft(since / 6), h.big * 0.8);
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
    const from = V(-60, 95, -250), over = V(-20, 62, -120), to = V(0, 24, 0);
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
    for (const o of [...this.pack, ...this.kin, ...this.rock]) o.f?.dispose();
  }
}
const [_p, _d, _s, _v, _up, _x, _y] = [V(), V(), V(), V(), V(0, 1, 0), V(1, 0, 0), V(0, 1, 0)];
const _m = new THREE.Matrix4();
