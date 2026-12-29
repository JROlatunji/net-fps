// You've won level 3's last fight, and got the cake back (homeward.js has when; tiersview.js asks for it, once it's been hauled in). His (the Groom, Dec 29): it's the size it was in level 1. You're in a ring, arms out, and it floats down between you;
// the cult closes in, and the light of the cake goes off, and they fall to their knees; you run it back to the airlock and the ship, and that lets go and starts for home. (And what's behind you: birth.js.) How it's shot is Claude's, NOT approved.
// It's all on a set of its own: the opening's station (opening.js), with whoever's playing in it. Worked out from T alone (s since you won), so everybody sees the same.
import * as THREE from 'three';
import { Birth } from './birth.js';
import { Devoted } from './devoted.js';
import { NOISE, V, clamp, mix, soft, some } from './doomkit.js';
import { Facing, earthMaterial } from './earth.js';
import { GotCake } from './gotcake.js';
import { CAKE_1, W } from './homeward.js';
import { hotdogMark } from './hotdogmark.js';
import { Lab } from './lab.js';
import { Bits } from './office.js';
import { DECK, Opening } from './opening.js';
import { Rocket } from './rocket.js';

const MID = DECK.mid;
const LOCK = [7.4, 12.4]; // the airlock: from and to, along the top of the station
const BERTH = 18.6, SHIP = 0.62, HATCH = 20; // where the ship is, how big, and how far up it the hatch is (as in opening.js)
const CREW = 170; // how many of them come
const R = 1000; // the Earth, m. (It isn't, but from here you'd never know)
export const SHOTS = ['circle', 'swarm', 'light', 'awe', 'run', 'leave', 'aboard', 'loom', 'change', 'born'];

export class Rescue {
  constructor(view, cake) {
    Object.assign(this, { view, game: view.game, own: [], was: -1, on: false });
    this.root = new THREE.Group();
    (this.root.visible = false), view.game.scene.add(this.root);
    this.u = { T: { value: 0 }, res: view.game.ps1?.res ?? { value: new THREE.Vector2(1, 1) } };
    this.mark = this.keep(hotdogMark(1, 256).map);
    this.crew = [];
    this.todo = [() => this.sky(), () => this.station(), () => this.cake_(cake), () => this.ship_(), () => this.cult(), () => this.cabin(), () => (this.birth = new Birth(this)), this.board(0), () => this.settle()];
  }
  keep(o) { this.own.push(o); return o; }
  // (as in doom.js: what's written is how it ought to look)
  shade(o) {
    if (!o.blending) o.fragmentShader = o.fragmentShader.replace(/\}\s*$/, ' gl_FragColor.rgb = pow(max(gl_FragColor.rgb, 0.), vec3(1.9)); }');
    return this.keep(new THREE.ShaderMaterial({ fog: false, ...o, uniforms: { ...this.u, ...o.uniforms } }));
  }
  put(geo, mat, to = this.root, order = 0) {
    const m = new THREE.Mesh(this.keep(geo), mat);
    (m.renderOrder = order), to.add(m);
    return m;
  }
  // A bit of it a frame, while it's being hauled in, so nothing jumps. all: whatever's left, now
  prepare(all) { do this.todo.shift()?.(this.todo); while (all && this.todo.length); }
  board(n) {
    return (todo) => {
      this.people ??= Object.assign(Object.create(GotCake.prototype), { view: this.view, game: this.game, root: this.root, crew: this.crew });
      if (n + 1 < this.people.board(n)) todo.unshift(this.board(n + 1));
    };
  }
  settle() {
    this.root.traverse((o) => { (o.userData.moves = true), (o.userData.shared = true), (o.frustumCulled = false); });
    this.game.renderer.compile?.(this.root, this.game.camera, this.game.scene);
  }
  sky() {
    const stars = new THREE.BufferGeometry();
    stars.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 1300 }, (_, n) => { const [a, y] = [some(n) * 6.283, some(n, 2) * 2 - 1]; const r = Math.sqrt(1 - y * y); return [Math.sin(a) * r * 11000, y * 11000, Math.cos(a) * r * 11000]; }).flat(), 3));
    this.root.add((this.stars = new THREE.Points(this.keep(stars), this.keep(new THREE.PointsMaterial({ color: 0xc9d6ff, size: 1.6, sizeAttenuation: false, fog: false })))));
    this.facing = new Facing();
    this.globe = this.put(new THREE.IcosahedronGeometry(1, 24), this.keep(earthMaterial(this.facing)));
    this.air = this.put(new THREE.SphereGeometry(1.05, 40, 28), this.shade({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, vertexShader: 'varying vec3 n; varying vec3 v; void main() { n = normalMatrix * normal; vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; gl_Position = projectionMatrix * q; }', fragmentShader: 'varying vec3 n; varying vec3 v; void main() { float f = pow(max(0., dot(normalize(n), normalize(v))), 2.2) * 3.; gl_FragColor = vec4(floor(vec3(.12, .36, .9) * f * 14. + .5) / 14., 1.); }' }), this.globe, 1);
  }
  // Where it is, and how big
  earth(x, y, z, r = R) { this.globe.position.set(x, y, z), this.globe.scale.setScalar(r), (this.globe.visible = true); }
  station() {
    const { game } = this;
    const paint = (this.paint = this.keep(game.lambert({ vertexColors: true, side: THREE.DoubleSide })));
    this.place = Object.assign(Object.create(Opening.prototype), { game, paint, root: new THREE.Group() });
    this.place.buildStation(), (this.place.dawn.visible = false), this.root.add(this.place.root);
    // the great mark on the deck, where they do it
    const lines = this.keep(new THREE.MeshBasicMaterial({ map: this.mark, color: 0x8a8a8a, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    this.great = this.put(new THREE.PlaneGeometry(17, 8.5).rotateX(-Math.PI / 2).translate(0, 0.07, MID), lines);
    // the airlock, on the top of it, by where the ship is: a tube, lit inside, with a round door
    this.lock = new THREE.Group(), this.root.add(this.lock);
    const b = new Bits();
    const [z0, z1] = LOCK;
    const ring = (r0, r1, z, long, c) => { const g = new THREE.CylinderGeometry(r1, r1, long, 16, 1, true).rotateX(Math.PI / 2).translate(0, 1.35, z); b.add(g, c); if (r0) b.add(new THREE.RingGeometry(r0, r1, 16).translate(0, 1.35, z - long / 2), c); };
    ring(0, 1.95, (z0 + z1) / 2, z1 - z0, '#aeb4bb'), ring(1.5, 2.12, z0, 0.4, '#d9a81e'), ring(1.5, 2.05, (z0 + z1) / 2, 0.3, '#767d87'), b.box(-1.3, 1.3, -0.4, 0.02, z0 - 0.4, z1, '#7d838c');
    this.lock.add(b.mesh(paint));
    const warm = new Bits();
    warm.add(new THREE.CylinderGeometry(1.88, 1.88, z1 - z0, 16, 1, true).rotateX(Math.PI / 2).translate(0, 1.35, (z0 + z1) / 2), '#caa56a').add(new THREE.CircleGeometry(1.88, 16).rotateY(Math.PI).translate(0, 1.35, z1), '#ffe6b0');
    for (const z of [z0 + 1, z0 + 2.6]) warm.add(new THREE.TorusGeometry(1.8, 0.07, 4, 16).translate(0, 1.35, z), '#fff6dc');
    this.lock.add(warm.mesh(this.keep(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false }))));
    const door = new Bits().add(new THREE.CylinderGeometry(1.55, 1.55, 0.18, 16).rotateX(Math.PI / 2), '#c4c9ce').add(new THREE.TorusGeometry(1.1, 0.1, 5, 16).translate(0, 0, -0.12), '#d9a81e').box(-1.2, 1.2, -0.1, 0.1, -0.2, -0.08, '#59636c');
    (this.door = door.mesh(paint)), this.lock.add(this.door);
    this.lights = [new THREE.HemisphereLight(0x8fa4d8, 0x2a2436, 0.6), new THREE.DirectionalLight(0xffe6c0, 1), new THREE.PointLight(0xffcf7a, 0, 30)];
    this.lights[1].position.set(-0.8, 0.6, 0.5), this.root.add(...this.lights);
  }
  // Her: the size she was
  cake_(cake) {
    this.cake = new THREE.Group(), this.root.add(this.cake);
    if (cake) {
      const c = cake.clone(true);
      c.traverse((o) => { (o.visible = true), o.isMesh && (o.userData = { shared: true }); });
      c.position.set(0, 0, 0), c.rotation.set(0, 0, 0), c.scale.setScalar(1), c.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(c);
      const s = CAKE_1 / Math.max(b.max.x - b.min.x, 1e-3);
      const mid = b.getCenter(V());
      (this.high = (b.max.y - b.min.y) * s), c.scale.setScalar(s), c.position.set(-mid.x * s, -b.min.y * s, -mid.z * s), this.cake.add(c);
    }
    // her light: round her, and what goes out from her when it goes off
    const glow = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    this.auraU = { much: { value: 0 } };
    this.aura = this.put(new THREE.SphereGeometry(1, 28, 18), this.shade({ ...glow, side: THREE.BackSide, uniforms: this.auraU, vertexShader: 'varying vec3 n; varying vec3 v; void main() { vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }', fragmentShader: 'uniform float much; varying vec3 n; varying vec3 v; void main() { float f = abs(dot(normalize(n), normalize(v))); float k = floor(pow(f, 3.2) * 12. * much + .5) / 12.; if (k <= 0.) discard; gl_FragColor = vec4(vec3(1., .74, .36) * k, 1.); }' }), this.root, 4);
    this.rays = this.put(new THREE.PlaneGeometry(2, 2), this.shade({ ...glow, depthTest: false, side: THREE.DoubleSide, uniforms: this.auraU, vertexShader: 'varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float T, much; varying vec2 p; ${NOISE} void main() { float r = length(p), a = atan(p.y, p.x); float k = n3(vec3(cos(a) * 5., sin(a) * 5., T * .5)) * n3(vec3(cos(a) * 13. + 4., sin(a) * 13., -T * .8)); k = smoothstep(.16, .5, k) * pow(max(0., 1. - r), 1.4) + pow(max(0., 1. - r * 1.6), 4.); k = floor(k * much * 10.) / 10.; if (k <= 0.) discard; gl_FragColor = vec4(mix(vec3(1., .66, .25), vec3(1., .97, .85), min(1., k)) * k, 1.); }` }), this.root, 7);
    this.beam = this.put(new THREE.CylinderGeometry(0.9, 1.5, 40, 20, 1, true).translate(0, 20, 0), this.shade({ ...glow, side: THREE.DoubleSide, uniforms: this.auraU, vertexShader: 'varying float y; varying float a; void main() { y = position.y / 40.; a = atan(position.z, position.x); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float T, much; varying float y; varying float a; ${NOISE} void main() { float k = (.4 + .6 * n3(vec3(cos(a) * 3., sin(a) * 3., T * .6 + y * 3.))) * (1. - y) * much * .34; gl_FragColor = vec4(vec3(.72, .42, 1.) * floor(k * 16. + .5) / 16., 1.); }` }), this.root, 3);
    this.wave = this.put(new THREE.CylinderGeometry(1, 1, 1, 90, 1, true).translate(0, 0.5, 0), this.shade({ ...glow, side: THREE.DoubleSide, uniforms: { k: { value: 0 } }, vertexShader: 'varying vec2 q; void main() { q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float T, k; varying vec2 q; ${NOISE} void main() { float a = pow(1. - q.y, 1.6) * (.5 + .8 * n3(vec3(q.x * 70., q.y * 3. - T * 3., 1.))) * k; gl_FragColor = vec4(vec3(1., .82, .45) * floor(a * 12. + .5) / 12., 1.); }` }), this.root, 5);
  }
  ship_() {
    const { game, paint } = this;
    const lab = Object.assign(Object.create(Lab.prototype), { game, root: this.root, mats: new Map(), parts: new Map() });
    const rocket = Object.assign(Object.create(Rocket.prototype), { game, lab, paint, space: new THREE.Group() });
    this.ship = new THREE.Group();
    const body = rocket.build();
    for (const b of rocket.boosters) b.visible = false;
    body.position.y = -HATCH; // (it turns about its middle)
    this.ship.add(body), this.ship.scale.setScalar(SHIP), this.root.add(this.ship);
    this.ship.add(new Bits().add(new THREE.CylinderGeometry(2.7, 3.1, 1.6, 14).rotateZ(-Math.PI / 2).translate(4.1, 0, 0), '#8d949c').add(new THREE.TorusGeometry(2.5, 0.28, 6, 16).rotateY(Math.PI / 2).translate(4.95, 0, 0), '#d9a81e').mesh(paint));
    this.flameU = { much: { value: 0 } };
    this.flame = this.put(new THREE.CylinderGeometry(2.4, 0.2, 26, 14, 8, true).translate(0, -13, 0), this.shade({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: this.flameU, vertexShader: `uniform float T, much; varying float y; varying vec3 p; ${NOISE} void main() { y = -position.y / 26.; p = position; vec3 q = position; q.y *= much; q.xz *= .8 + .5 * n3(vec3(position.xz, y * 8. - T * 14.)); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`, fragmentShader: `uniform float T, much; varying float y; varying vec3 p; ${NOISE} void main() { float k = (1. - y) * (.55 + .8 * n3(vec3(p.xz, y * 9. - T * 16.))) * min(1., much * 3.); if (k < .05) discard; gl_FragColor = vec4(mix(vec3(.15, .4, 1.), vec3(1., .85, .6), smoothstep(.4, 1., k)) * floor(k * 9. + .5) / 9., 1.); }` }), this.ship, 4);
    this.flame.position.y = 0.4 - HATCH;
    const puff = this.keep(new THREE.IcosahedronGeometry(1, 0));
    const smoke = this.keep(new THREE.MeshBasicMaterial({ color: 0xdfe6f2, transparent: true, opacity: 0.7, depthWrite: false, fog: false }));
    this.puffs = Array.from({ length: 26 }, () => { const m = new THREE.Mesh(puff, smoke); this.root.add(m); return m; });
  }
  cult() {
    this.devoted = new Devoted(this.game, CREW), this.root.add(this.devoted.root);
    this.flock = Array.from({ length: CREW }, (_, k) => {
      const a = k * 2.39996 + 0.3 * some(k, 41);
      const row = Math.floor(k / 17); // (seventeen to a ring, near enough)
      const near = 4.7 + row * 1.35 + 0.7 * some(k, 42);
      return { k, id: some(k, 43), a, near, late: 0.2 * row + 1.1 * some(k, 44), size: 0.94 + 0.2 * some(k, 45), look: new THREE.Quaternion(), tilt: 0 };
    });
  }
  // Inside: a round room, and one big window. (It's really out there, and that's really the station behind it)
  cabin() {
    this.room = new THREE.Group(), this.root.add(this.room);
    const { paint } = this;
    const b = new Bits();
    b.add(new THREE.RingGeometry(1.75, 6, 28, 1).translate(0, 1.95, -3.4), '#8d959f').add(new THREE.TorusGeometry(1.78, 0.13, 6, 28).translate(0, 1.95, -3.34), '#d9a81e').add(new THREE.TorusGeometry(2.05, 0.07, 5, 28).translate(0, 1.95, -3.36), '#59636c');
    for (let k = 0; k < 14; k++) { const a = (k / 14) * 6.283; b.add(new THREE.SphereGeometry(0.06, 6, 4).translate(Math.cos(a) * 1.92, 1.95 + Math.sin(a) * 1.92, -3.33), '#e6eaec'); }
    b.box(-3.6, 3.6, -0.1, 0, -3.4, 5, '#5f666f').box(-3.6, 3.6, 3.75, 3.85, -3.4, 5, '#7e858e');
    for (const s of [-1, 1]) { b.box(s * 3.6 - 0.06, s * 3.6 + 0.06, 0, 3.8, -3.4, 5, '#a4aab1'); for (let z = -2.8; z < 5; z += 1.5) b.box(s * 3.5 - 0.09, s * 3.5 + 0.09, 0, 3.8, z - 0.09, z + 0.09, '#6d747d').box(s * 3.44 - 0.05, s * 3.44 + 0.05, 1.1, 1.6, z + 0.3, z + 1.1, '#d9762a'); }
    for (let z = -2.6; z < 5; z += 1.3) b.box(-3.5, 3.5, 0.001, 0.02, z, z + 0.06, '#42484f');
    const lit = new Bits();
    for (const s of [-1, 1]) lit.box(s * 2.2 - 0.12, s * 2.2 + 0.12, 3.7, 3.76, -3, 4.6, '#fff0cc');
    // (streamers: somebody'd got it ready)
    const flags = new Bits(); const C = ['#ff5a8a', '#ffd75a', '#7fe0ff', '#b14bff', '#ffffff', '#7dff9a'];
    for (const z of [-2.9, 0.4]) for (let k = 0; k < 17; k++) { const x = -3.3 + k * 0.41; const y = 3.55 - 0.5 * Math.sin((k / 16) * Math.PI); flags.add(new THREE.ConeGeometry(0.13, 0.3, 3).scale(1, 1, 0.12).rotateX(Math.PI).translate(x, y, z), C[k % 6]); }
    this.room.add(b.mesh(paint), lit.mesh(this.keep(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false }))), flags.mesh(paint));
    this.inside = [new THREE.HemisphereLight(0xfff2d8, 0x6a5a70, 1.5), new THREE.DirectionalLight(0xffe3bd, 1.1)];
    this.inside[1].position.set(2, 5, 6), this.room.add(...this.inside);
    this.paper = new THREE.InstancedMesh(this.keep(new THREE.PlaneGeometry(0.07, 0.045)), this.keep(new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false })), 260);
    for (let n = 0; n < 260; n++) this.paper.setColorAt(n, _k.set(C[n % 6]));
    this.room.add(this.paper);
  }

  // --- Each frame. T: s since you won. Gives how white, or how black: [css colour, how much] ---
  film(T, dt, time) {
    const { game, u } = this;
    if (this.todo.length) this.prepare(true);
    const cam = game.camera;
    this.root.visible = true;
    if (!this.far) this.far = [cam.near, cam.far];
    if (cam.far !== 14000 || cam.near !== 0.25) (cam.far = 14000), (cam.near = 0.25), cam.updateProjectionMatrix();
    cam.up.set(0, 1, 0);
    const tall = cam.aspect < 1.2;
    const lens = (deg) => { const fov = tall ? Math.min(100, deg * 1.35) : deg; if (Math.abs(cam.fov - fov) > 0.02) (cam.fov = fov), cam.updateProjectionMatrix(); };
    const shake = (k) => cam.position.add(_s.set((some(Math.floor(T * 30), 1) - 0.5) * k, (some(Math.floor(T * 30), 2) - 0.5) * k, (some(Math.floor(T * 30), 3) - 0.5) * k));
    this.noises(T);
    u.T.value = T;
    const shot = SHOTS.findLast((n) => T >= W[n]) ?? 'circle';
    const s = T - W[shot];
    const deck = ['circle', 'swarm', 'light', 'awe', 'run'].includes(shot);
    const far = ['leave', 'aboard', 'loom', 'change', 'born'].includes(shot);
    this.lock.visible = deck || shot === 'leave', this.great.visible = deck, this.place.root.visible = shot !== 'born';
    this.devoted.root.visible = deck, this.ship.visible = far || shot === 'run';
    this.room.visible = shot === 'aboard';
    this.beam.visible = shot === 'circle' || shot === 'swarm', this.aura.visible = deck, this.rays.visible = shot === 'light' || shot === 'awe', (this.wave.visible = shot === 'light' || shot === 'awe');
    this.puffs.forEach((m) => (m.visible = false)), (this.flameU.much.value = 0), (this.flame.visible = far);
    this.cake.visible = deck || shot === 'aboard';
    for (const { f } of this.crew) f.root.visible = deck || shot === 'aboard';
    this.lights[0].intensity = 0.6, (this.lights[1].intensity = 1), (this.lights[2].intensity = 0), this.lights.forEach((l) => (l.visible = shot !== 'aboard'));
    const night = this[shot]({ T, s, time, dt, cam, lens, shake, tall }) ?? 0;
    this.birth.film(T, shot, s);
    this.stars.position.copy(cam.position);
    cam.updateMatrixWorld();
    this.facing.q = this.facing.want(cam, this.globe.position, this.globe.scale.x), this.facing.uniforms.earthTurn.value.setFromMatrix4(_m.makeRotationFromQuaternion(this.facing.q));
    const start = clamp(1 - (T - W.circle) / 0.35);
    return start > 0 ? ['#fff', start] : Array.isArray(night) ? night : ['#000', night];
  }
  // Where each of them stands. at: [x, y, z, yaw]
  stood(o, x, y, z, yaw) { o.f.root.position.set(x, y, z), (o.f.root.rotation.y = yaw); }
  limbs(o, { spine = [0, 0, 0], head = [0, 0, 0], arm = [-0.05, -0.2], fore = [-0.2, 0], thigh = [0, 0], shin = [0, 0], out = 0.08 }) {
    const P = this.people;
    P.spin(o, 'Spine', ...spine), P.spin(o, 'Head', ...head);
    [1, -1].forEach((e, i) => {
      const k = e > 0 ? 'L' : 'R';
      const [a, b] = Array.isArray(arm[0]) ? arm[i] : arm, [c, d] = Array.isArray(fore[0]) ? fore[i] : fore;
      P.spin(o, `UpperArm${k}`, a, 0, e * b), P.spin(o, `Forearm${k}`, c, 0, e * d), P.spin(o, `Thigh${k}`, thigh[i], 0, e * out), P.spin(o, `Shin${k}`, shin[i], 0, 0);
    });
  }
  ring() { const n = this.crew.length; return Math.max(2.1, (n * 1.25) / 6.283); }
  // All of them, round her. inwards: 1 facing her, 0 facing out
  round({ T, y, inwards = 1, reach = 1, guard = 0, back = 0 }) {
    const n = this.crew.length, r = this.ring() - 0.35 * guard + back;
    this.crew.forEach((o, i) => {
      const a = (i / n) * 6.283 + 0.55;
      const turn = soft(inwards * 1.6 - 0.6 * some(i, 51));
      const breathe = Math.sin(T * 1.6 + i * 2.1);
      this.stood(o, Math.sin(a) * r, 0, MID + Math.cos(a) * r, a + Math.PI * turn);
      const up = clamp(Math.atan2(y - 1.4, r), -0.2, 1.2) * turn;
      const k = reach * soft(1.3 - 0.3 * some(i, 52));
      this.limbs(o, { spine: [-0.1 * up + 0.12 * guard + 0.02 * breathe, 0, 0], head: [-0.75 * up, guard * 0.4 * Math.sin(T * 1.3 + i * 2), 0], arm: [mix(mix(-0.05, -0.7, guard), -1.45 - 0.55 * up + 0.05 * breathe, k), mix(mix(-0.2, 0.15, guard), 0.12, k)], fore: [mix(mix(-0.2, -1.5, guard), -0.18, k), 0], thigh: [-0.16 * guard, 0.1 * guard], shin: [0.22 * guard, 0.12 * guard], out: 0.08 + 0.1 * guard });
    });
  }
  // The cult, all round. k: how close they've got; stand: 1 stood up, 0 on their knees; bow, reach: devoted.js
  crowd({ T, close, stand, bow = () => 0, reach = () => 0.9, eye }) {
    for (const o of this.flock) {
      const c = Math.cos(o.a), n = Math.sin(o.a);
      const edge = Math.min(13.4 / Math.max(Math.abs(n), 1e-3), 12.6 / Math.max(Math.abs(c), 1e-3));
      const k = clamp(close(o));
      const r = mix(edge + 2.4, Math.min(o.near, edge - 0.6 * o.id), k);
      const sway = 0.12 * Math.sin(T * 5 + o.id * 40) * (k < 1 ? 1 : 0.3) * stand(o);
      (o.x = n * r + c * sway), (o.z = MID + c * r - n * sway), (o.y = r > edge ? -2.3 * soft((r - edge) / 1.6) : 0), (o.yaw = o.a + Math.PI);
      const low = bow(o), up = stand(o);
      (o.bow = up > 0.01 ? -up : low), (o.reach = reach(o));
      _v.copy(eye).sub(_w.set(o.x, o.y + 1.6 + 0.8 * up - low, o.z));
      o.look.setFromEuler(_e.set(mix(-clamp(Math.atan2(_v.y, Math.hypot(_v.x, _v.z)), -0.4, 1.1) * 0.9, 1.25, soft(low * 1.2)), o.yaw + 0.12 * Math.sin(T * 3 + o.id * 50) * up, 0.1 * Math.sin(T * 2.3 + o.id * 30) * up, 'YXZ'));
    }
    this.devoted.draw(this.flock, T, this.game.camera.position);
  }
  her(x, y, z, turn, much, tip = 0) {
    this.cake.position.set(x, y, z), this.cake.rotation.set(tip, turn, tip * 0.6);
    this.auraU.much.value = much;
    const cam = this.game.camera;
    this.aura.position.set(x, y + 0.65, z), this.aura.scale.setScalar(1.35 + 0.8 * much), this.rays.position.copy(this.aura.position), this.rays.quaternion.copy(cam.quaternion), this.rays.scale.setScalar(2.5 + 7 * much), this.beam.position.set(x, y + 0.4, z);
    this.lights[2].position.set(x, y + 1.2, z), (this.lights[2].intensity = 14 * much), (this.lights[2].distance = 12 + 26 * much);
  }

  // Down she comes, between you
  circle({ T, s, cam, lens, shake, tall }) {
    const long = W.swarm - W.circle;
    const k = clamp(s / (long - 1));
    const y = mix(12.5, 1.15, 1 - (1 - k) ** 1.9) + 0.05 * Math.sin(T * 1.7);
    this.earth(500, -1300, -2600);
    this.round({ T, y: y + 0.5, reach: soft((s - 1.1) / 1.5) });
    const r = this.ring();
    const p = soft((s - 0.5) / 4.6);
    const a = mix(0.35, 1.15, p);
    const d = (r + mix(8.5, 4, p)) * (tall ? 1.35 : 1);
    cam.position.set(Math.sin(a) * d, mix(0.7, 2.3, p), MID + Math.cos(a) * d), cam.lookAt(0, Math.max(1.35, y * 0.5 + 0.5), MID), lens(mix(66, 50, p));
    this.her(0, y, MID, s * 0.7, 0.3 + 0.05 * Math.sin(T * 3), 0.07 * Math.sin(T * 1.1) * (1 - k));
    this.crowd({ T, close: () => 0, stand: () => 1, eye: _u.set(0, 2, MID) }), (this.devoted.root.visible = false);
    void shake;
  }
  // And here they come
  swarm({ T, s, cam, lens, shake, tall }) {
    const long = W.light - W.swarm;
    this.earth(500, -1300, -2600);
    const y = 1.15 + 0.05 * Math.sin(T * 1.7);
    this.round({ T, y, inwards: 1 - soft((s - 1.2) / 0.5), reach: 1 - soft((s - 1) / 0.5), guard: soft((s - 1.3) / 0.6), back: -0.35 * soft((s - 2.4) / 1.6) });
    this.her(0, y, MID, (W.swarm - W.circle + s) * 0.7, 0.3 - 0.16 * soft((s - 1) / 3));
    this.lights[0].intensity = mix(0.6, 0.3, soft(s / 3)), this.lights[1].intensity = mix(1, 0.35, soft(s / 3));
    this.crowd({ T, close: (o) => ((s - 0.15 - 0.5 * o.late) / (long - 0.9 - 0.2 * o.late)) ** 0.85 || 0, stand: () => 1, reach: (o) => 0.35 + 0.65 * soft((s - 1.5 - o.id) / 1.5), eye: _u.set(0, 1.4, MID) });
    if (s < 2.5) {
      // from over the heads of the first of them, as they come up over the edge
      const k = s / 2.5;
      cam.position.set(9.6 - 1.4 * k, 5.4 - 1 * k, MID + 12.6 - 1.4 * k), cam.lookAt(0, 0.9, MID), lens(tall ? 58 : 48);
    } else {
      // in amongst you
      const k = (s - 2.5) / (long - 2.5);
      const a = 2.6 + 0.5 * k;
      const d = this.ring() + 5.2 - 1.7 * k;
      cam.position.set(Math.sin(a) * d, 4.9 - 0.7 * k, MID + Math.cos(a) * d), cam.lookAt(0, 1.1, MID), lens(56), shake(0.05 * k);
    }
    return s > long - 0.12 ? ['#fff6da', clamp((s - long + 0.12) / 0.12)] : 0;
  }
  // The light of her
  light(o) {
    const { T, s, cam, lens, shake, tall } = o;
    this.earth(500, -1300, -2600);
    const lift = soft(s / 1.6);
    const y = 1.15 + 1.75 * lift + 0.05 * Math.sin(T * 1.7);
    const much = shotOf(T) === 'light' ? 1.5 : mix(1.5, 0.55, soft((T - W.awe) / 1.6));
    const t = T - W.light;
    this.round({ T, y: y + 0.5, inwards: soft((t - 0.5) / 0.7), reach: soft((t - 1.1) / 0.8), guard: 1 - soft((t - 0.4) / 0.6), back: -0.35 * (1 - soft(t / 1.5)) });
    this.her(0, 1.15 + 1.75 * soft(t / 1.6) + 0.05 * Math.sin(T * 1.7), MID, 8 + t * 1.6, much);
    const r = 1 + 19 * t ** 0.8;
    this.wave.position.set(0, 0, MID), this.wave.scale.set(r, 5 * Math.exp(-t * 0.9) + 0.6, r), (this.wave.material.uniforms.k.value = 2 * Math.exp(-t * 1.3));
    // (it stops them dead; their arms come up; and down they go, from the middle out)
    const hit = (q) => t - q.near / 17 - 0.25 * q.id;
    this.crowd({ T, close: (q) => 1 + 0.08 * soft(hit(q) / 0.3), stand: (q) => 1 - soft((hit(q) - 0.75) / 0.45), reach: (q) => mix(1, 1.25, soft(hit(q) / 0.3)) * (1 - soft((hit(q) - 2.6) / 0.8)) + 0.05 * Math.sin(T * 2 + q.id * 20), bow: (q) => 0.92 * soft((hit(q) - 2.2 - 0.8 * q.id) / 0.7), eye: _u.set(0, y + 0.6, MID) });
    this.devoted.blaze.value = 1 + 0.8 * Math.exp(-t * 1.5);
    this.lights[1].intensity = 0.6;
    const d = (this.ring() + 5.2 + 1.5 * t) * (tall ? 1.3 : 1);
    if (t < W.awe - W.light) cam.position.set(Math.sin(3.1) * d, 2.3, MID + Math.cos(3.1) * d), cam.lookAt(0, 2, MID), lens(58), shake(0.25 * Math.exp(-t * 3));
    else { const k = (T - W.awe) / (W.run - W.awe); const a = 0.55 + 0.35 * k; const h = mix(3, 9.5, soft(k * 1.15)); const e = mix(this.ring() + 4.2, 13.5, soft(k * 1.15)) * (tall ? 1.25 : 1); cam.position.set(Math.sin(a) * e, h, MID + Math.cos(a) * e), cam.lookAt(0, mix(2.3, 0.6, soft(k)), MID), lens(54); }
    return ['#fff6da', clamp(1.25 * Math.exp(-t * 5.5))];
  }
  awe(o) { return this.light({ ...o, s: o.T - W.light }); }
  // Run for it
  run({ T, s, cam, lens, shake, tall }) {
    const long = W.leave - W.run;
    this.earth(-900, -1500, 2600);
    const n = this.crew.length;
    // (she's carried: two or four of you have got her, and everybody else is round you)
    const z = mix(MID + 9, LOCK[0] + 3.2, clamp(s / (long - 0.9)) ** 1.08);
    const spots = n === 1 ? [[0, -0.98, 1]] : n === 2 ? [[0.98, 0, 1], [-0.98, 0, 1]] : [[0.95, 0.45, 1], [-0.95, 0.45, 1], [0.8, -0.8, 1], [-0.8, -0.8, 1]];
    const pace = 9.6;
    this.crew.forEach((o, i) => {
      const [x, back, holds] = spots[i] ?? [((i % 2 ? 1 : -1) * (0.55 + 0.3 * some(i, 53))), -2.1 - 1.25 * Math.floor((i - 4) / 2) - 0.4 * some(i, 54), 0];
      const at = z + back;
      const w = T * pace + i * 1.7;
      const inside = at > LOCK[0] - 0.4 ? 1 - 0.55 * soft((at - LOCK[0] + 0.4) / 2) : 1;
      this.stood(o, x * inside, 0.07 * Math.abs(Math.sin(w)) + (Math.abs(x) > 0.6 && at > DECK.z1 && at < LOCK[0] ? -0.1 : 0), at, 0.06 * Math.sin(w * 0.5));
      const joy = !holds && soft((s - 1.2 - 0.3 * i) / 0.5) * (i % 3 ? 1 : 0);
      this.limbs(o, { spine: [0.24, 0.1 * Math.sin(w), 0], head: [-0.2, holds ? -0.4 * Math.sign(x) * (0.5 + 0.5 * Math.sin(T * 1.1 + i)) : 0, 0], thigh: [-0.95 * Math.sin(w) - 0.15, 0.95 * Math.sin(w) - 0.15], shin: [0.75 + 0.75 * Math.cos(w), 0.75 - 0.75 * Math.cos(w)],
        arm: holds ? (n === 1 ? [-1.25, 0.1] : x > 0 ? [[-0.9, -0.1], [-1.1, -0.65]] : [[-1.1, -0.65], [-0.9, -0.1]]) : joy ? [-0.2, 2.5 + 0.2 * Math.sin(w)] : [[0.9 * Math.sin(w), 0.1], [-0.9 * Math.sin(w), 0.1]], fore: holds ? [-0.35, 0] : joy ? [-0.2, 0.3] : [-1.2, 0] });
    });
    this.her(0, 0.95 + 0.05 * Math.abs(Math.sin(T * pace)), z, 0.4 * Math.sin(T * 2), 0.3, 0.05 * Math.sin(T * pace));
    // (they're down on both sides of you, all the way along; and as she goes by, up they look)
    this.flock.forEach((q, k) => {
      const e = k % 2 ? 1 : -1;
      const i = k >> 1;
      if (i < 38) { const at = DECK.z1 + 1.2 + i * 0.72 + 0.25 * q.id; const x = e * (1.95 + 0.5 * q.id); Object.assign(q, { x, z: at, y: Math.sqrt(3.2 ** 2 - x * x) - 3.2, tilt: -x * 0.16, yaw: Math.atan2(-x, z - at) }); if (at > LOCK[0] - 1.2) q.y = -40; }
      else { const a = k * 2.39996; const r = 4 + 9 * some(k, 55); Object.assign(q, { x: clamp(e * (2.6 + 10 * some(k, 56)), -13.2, 13.2), z: MID + 12 * (some(k, 57) * 2 - 1), y: 0, tilt: 0 }), (q.yaw = Math.atan2(-q.x, z - q.z)); void a, void r; }
      const by = Math.exp(-(((q.z - z) / 4.2) ** 2));
      (q.bow = 0.9 * (1 - by)), (q.reach = 1.1 * by);
      q.look.setFromEuler(_e.set(mix(-0.25, 1.25, soft(q.bow * 1.2)), q.yaw, 0, 'YXZ'));
    });
    this.devoted.blaze.value = 1, this.devoted.draw(this.flock, T, cam.position);
    this.berth(0);
    // the door: shut behind you
    const shut = soft((s - long + 1.05) / 0.5);
    this.door.position.set(3.2 * (1 - shut), 1.35, LOCK[0] - 0.34);
    if (s < 3) { const k = s / 3; cam.position.set(mix(2.9, 1.7, k), mix(1.3, 1.9, k), z + mix(5.6, 4.2, k) * (tall ? 1.25 : 1)), cam.lookAt(0, 1.05, z - 0.6), lens(56); }
    else { const k = (s - 3) / (long - 3); cam.position.set(mix(-2.1, -1.2, k), 2.7, Math.min(z - 6.2, LOCK[0] - 6.4) + 0.4 * k), cam.lookAt(0, 1.25, z + 3), lens(58); }
    shake(0.05);
    return clamp((s - long + 0.18) / 0.16);
  }
  berth(off) { this.ship.position.set(0, -3.2, BERTH + off), this.ship.rotation.set(0, Math.PI / 2, 0), (this.door.position.x = 0); }
  // And she lets go
  leave({ T, s, cam, lens, shake, tall }) {
    this.berth(0), this.door.position.set(0, 1.35, LOCK[0] - 0.34);
    this.earth(-2300, -1500, 2300);
    const off = s < 0.7 ? 0 : 0.9 * (s - 0.7) + 1.5 * Math.max(0, s - 1.6) ** 2;
    const tip = soft((s - 1.6) / 2.1);
    const burn = 9 * Math.max(0, s - 2.9) ** 2;
    this.ship.quaternion.setFromEuler(_e.set(0, Math.PI / 2, 0, 'YXZ')).premultiply(_q.setFromAxisAngle(_v.set(1, 0, 0.12).normalize(), 2.05 * tip));
    this.ship.position.set(0, -3.2, BERTH + Math.min(off, 9)).addScaledVector(_v.set(0, 1, 0).applyQuaternion(this.ship.quaternion), burn);
    this.flameU.much.value = soft((s - 2.5) / 0.7) * (1 + 0.1 * Math.sin(T * 40));
    // (what holds it on, letting go)
    this.puffs.forEach((m, k) => { const t = s - 0.55 - 0.25 * some(k, 58); m.visible = t > 0 && t < 1.7; const a = (k / 26) * 6.283; m.position.set(Math.cos(a) * (1.7 + 2.6 * t), -3.2 + Math.sin(a) * (1.7 + 2.6 * t), 15.6 + 0.6 * t * (some(k, 59) - 0.3)), m.scale.setScalar(0.45 * Math.sin(Math.min(1, t / 1.7) * Math.PI) + 0.01), (m.rotation.x = t * 3 + k); });
    cam.position.set(27 * (tall ? 1.3 : 1), 4 + 0.7 * s, 9 - 1.5 * s), cam.lookAt(-2, -4 - 3 * tip, 19 + 10 * tip), lens(56), shake(0.35 * Math.exp(-Math.abs(s - 0.6) * 6) + 0.12 * this.flameU.much.value);
    return Math.max(clamp(1 - s / 0.2), clamp((s - (W.aboard - W.leave) + 0.15) / 0.14));
  }
  // Everybody's in there with her. And there's a window
  aboard({ T, s, time, cam, lens, shake, tall }) {
    const long = W.loom - W.aboard;
    const off = 46 + 5 * s;
    const at = _at.set(0, -24 - 4 * s, off);
    this.room.position.copy(at), (this.room.rotation.x = 0.36);
    this.room.updateMatrixWorld(true);
    this.earth(-3000, -2600, 2500), (this.ship.visible = false);
    const n = this.crew.length;
    const put = (x, y, z) => this.room.localToWorld(_p.set(x, y, z));
    const wide = Math.min(2.6, 1.15 + n * 0.16);
    this.crew.forEach((o, i) => {
      const w = time * (5.4 + 1.3 * some(i, 2)) + i * 2.1;
      const hop = Math.max(0, Math.sin(w));
      const a = (i / n) * 6.283 + 0.6;
      put(Math.sin(a) * wide, 0.34 * hop, -0.4 + Math.cos(a) * wide * 0.8), o.f.root.position.copy(_p), o.f.root.rotation.set(0.36, a + Math.PI + 0.9 * Math.sin(time * 0.8 + i * 1.7), 0, 'XYZ');
      const pump = 0.35 * Math.sin(w * 2 + i);
      const one = i % 3 === 1;
      this.limbs(o, { spine: [-0.1 + 0.12 * hop, 0.15 * Math.sin(w * 0.5), 0.1 * Math.sin(w)], head: [-0.2, 0, 0.14 * Math.sin(w)], arm: [[-0.3, one ? 0.7 : 2.5 + 0.5 * pump], [-0.3, 2.5 + 0.5 * pump]], fore: [-0.5, 0.3 * (0.5 + pump)], thigh: [-0.7 * hop, -0.42 * hop], shin: [1.15 * hop, 0.8 * hop] });
    });
    put(0, 0.35 + 0.03 * Math.sin(T * 2), -0.4), this.cake.position.copy(_p), this.cake.rotation.set(0.36, s * 0.8, 0, 'XYZ');
    for (let k = 0; k < 260; k++) { const t = s + 3 * some(k, 5); const y = 3.6 - ((t * (0.5 + 0.5 * some(k, 4))) % 3.6); _m.compose(_p.set((some(k) - 0.5) * 6.4 + 0.2 * Math.sin(time * 2 + k), y, some(k, 2) * 7 - 3), _q.setFromEuler(_e.set(time * 4 + k, time * 3 * some(k, 6) + k, k)), _s.set(1, 1, 1)), this.paper.setMatrixAt(k, _m); }
    this.paper.instanceMatrix.needsUpdate = true;
    // (it's them you're looking at; and then it's past them)
    const k = soft((s - 2) / 2.4);
    put(mix(1.5, 0.15, k), mix(1.75, 2.4, k), mix(4.7, 2.6, k) * (tall ? 1.2 : 1)), cam.position.copy(_p), put(0, mix(1.35, 2.1, k), -3.4), cam.lookAt(_p), lens(mix(60, 48, k)), shake(0.015 + 0.03 * k);
    return Math.max(clamp(1 - s / 0.2), clamp((s - long + 0.2) / 0.18));
  }
  // (the rest of it's all birth.js's)
  loom(o) { return this.birth.loom(o); }
  change(o) { return this.birth.change(o); }
  born(o) { return this.birth.born(o); }

  noises(T) {
    if (T < this.was || T - this.was > 0.5) this.was = T - 0.03;
    for (const [at, name, level, rate] of SOUNDS) if (at > this.was && at <= T) this.view.hear(name, level, 0, rate);
    if (this.was < W.name && T >= W.name) this.game.hud.title('Dogithuluru');
    this.was = T;
  }
  dispose() {
    this.root.removeFromParent();
    for (const { f, kit } of this.crew) f.dispose(), kit?.material.dispose();
    this.place?.root.traverse((o) => { if (o.isMesh) o.geometry.dispose(), o.material.map?.dispose(), o.material.dispose(); });
    for (const o of this.own) o.dispose?.();
    const cam = this.game.camera;
    if (this.far) ([cam.near, cam.far] = this.far), (this.far = null), cam.updateProjectionMatrix();
  }
}
const shotOf = (T) => SHOTS.findLast((n) => T >= W[n]);
const [_v, _w, _u, _s, _p, _at] = Array.from({ length: 6 }, () => V());
const [_e, _q, _m, _k] = [new THREE.Euler(), new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Color()];
const SOUNDS = [
  [W.circle + 0.1, 'sdRumble', 0.6, 0.8], [W.circle + 1.2, 'bell', 0.6, 1.2], [W.circle + 4.8, 'bell', 0.5, 1.6],
  [W.swarm + 0.1, 'sdRumble', 1.1, 0.5], [W.swarm + 0.6, 'scream', 0.6, 0.6], [W.swarm + 1.4, 'scream', 0.7, 0.5], [W.swarm + 2.3, 'scream', 0.7, 0.72], [W.swarm + 3, 'sdRumble', 1.3, 0.6], [W.swarm + 3.4, 'scream', 0.8, 0.55],
  [W.light, 'sdCrash', 1.6, 0.8], [W.light, 'thunder', 1.6, 0.8], [W.light + 0.03, 'bell', 1.4, 0.8], [W.light + 0.1, 'flood', 1.2, 1.3], [W.light + 1.2, 'bell', 0.8, 1.2], [W.awe + 0.5, 'sdLand', 0.6, 0.7], [W.awe + 1.3, 'bell', 0.6, 1.6],
  ...[0.2, 0.9, 1.6, 2.3, 3, 3.7].map((t) => [W.run + t, 'sdLand', 0.35, 1.3 + 0.2 * (t % 1)]), [W.run + 1.3, 'cheers', 1, 1], [W.leave - 0.75, 'clang', 1.3, 0.6],
  [W.leave + 0.55, 'clang', 1.2, 0.45], [W.leave + 0.6, 'fizzing', 1, 0.8], [W.leave + 2.5, 'burn', 1.3, 0.7], [W.leave + 2.6, 'flood', 1, 0.6],
  [W.aboard + 0.1, 'cheers', 1.4, 1], [W.aboard + 0.4, 'pop', 1.2, 1], [W.aboard + 0.9, 'pop', 1.2, 1.2], [W.aboard + 2.1, 'cheers', 0.8, 1.05], [W.aboard + 3, 'sdRumble', 0.8, 0.35],
  [W.loom, 'sdRumble', 1.4, 0.3], [W.loom + 1.2, 'scream', 0.35, 0.4], [W.loom + 2.4, 'bell', 0.8, 0.3], [W.loom + 3.6, 'bell', 1, 0.25],
  [W.change, 'sdCrash', 1.4, 0.35], [W.change + 0.9, 'clang', 1.2, 0.3], [W.change + 1.7, 'splat', 1.5, 0.35], [W.change + 2.6, 'crash', 1.5, 0.35], [W.change + 3.6, 'splat', 1.7, 0.28], [W.change + 4.6, 'sdRumble', 1.8, 0.3], [W.change + 5.6, 'splat', 1.6, 0.4], [W.change + 6.4, 'crash', 1.4, 0.3],
  [W.born, 'thunder', 2, 0.25], [W.born + 0.2, 'sdRumble', 2, 0.25], [W.born + 2.7, 'sdRoar', 2, 0.35], [W.born + 2.75, 'scream', 1.6, 0.28], [W.born + 2.9, 'bomberBurst', 1.4, 0.3], [W.name, 'sdCrash', 2, 0.3], [W.born + 6.4, 'sdRoar', 1.6, 0.27], [W.end - 0.75, 'sdCrash', 1.6, 0.25],
];
