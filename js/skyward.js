// The cake going into orbit, at the end of level 1, once it's out of the street (his, the Groom, Dec 29: “the camera following it up into orbit and flying past the international space station”). The street's scenery.js launchCake, and game.js
// cutCamera asks for this from DEATH.sky on. It's the city out of level 3's lost scene (doom.js, liberty.js), and the station out of its opening (opening.js), before anybody'd got to it. All of it's worked out from T alone (s into the scene: director.js
// DEATH), so everybody sees the same. How it's shot, and the man outside, are Claude's, NOT approved.
import * as THREE from 'three';
import { DEATH as D } from './director.js';
import { Doom, uniforms } from './doom.js';
import { NOISE, V, clamp, mix, soft, some } from './doomkit.js';
import { Liberty } from './liberty.js';
import { Bits } from './office.js';
import { Opening } from './opening.js';
import { Rescue } from './rescue.js';
import { Spaceman } from './spaceman.js';

const HIM = V(1.05, -0.12, 1.6); // where he is, on top of the station
// Where she goes, up there: [x, y, z], round the station, and over the top of it, and away
const PAST = new THREE.CatmullRomCurve3([[-34, -48, 118], [-17, -17, 62], [-6.4, 0.6, 30], [-2.4, 3.1, 14], [-0.9, 3, 2.5], [0.6, 3.9, -9], [6, 8.5, -34], [26, 24, -100], [78, 58, -240], [170, 105, -470]].map((p) => V(...p)), false, 'centripetal');
// and when: [s since the start of it, how far along]
const GOES = [[0, 0], [1.7, 0.145], [2.9, 0.262], [3.9, 0.352], [4.7, 0.43], [5.6, 0.56], [7.8, 1]];
const along = (t) => { const n = Math.max(0, Math.min(GOES.length - 2, GOES.findLastIndex(([s]) => t >= s))); const [a, b, c, d] = [GOES[Math.max(0, n - 1)], GOES[n], GOES[n + 1], GOES[Math.min(GOES.length - 1, n + 2)]]; const h = c[0] - b[0], u = clamp((t - b[0]) / h); const m0 = n ? ((c[1] - a[1]) / (c[0] - a[0])) * h : c[1] - b[1], m1 = d === c ? c[1] - b[1] : ((d[1] - b[1]) / (d[0] - b[0])) * h; return clamp((2 * u ** 3 - 3 * u * u + 1) * b[1] + (u ** 3 - 2 * u * u + u) * m0 + (3 * u * u - 2 * u ** 3) * c[1] + (u ** 3 - u * u) * m1); };

export class Skyward extends Rescue {
  constructor(game, cake) {
    // (nothing up here's in the street's fog)
    const own = Object.assign(Object.create(game), { lambert: (o) => game.lambert({ ...o, fog: false }) });
    super({ game: own, hear: (name, level, wait, rate) => game.sound?.sfx(name, level, wait, rate) }, cake);
    this.u = { ...this.u, ...uniforms(game), res: this.u.res };
    this.over = new Set();
    this.city = new THREE.Group(), (this.high = new THREE.Group()), this.root.add(this.city, this.high);
    const town = (this.town = Object.assign(Object.create(Doom.prototype), { game: own, view: this.view, own: this.own, root: this.root, city: this.city, u: this.u }));
    this.todo = [() => this.her_(cake), () => town.sky(), () => town.ground(), () => town.towers(), () => (this.liberty = new Liberty(town)), () => this.wisps(), () => this.orbit(), () => this.station(), () => this.him(), () => this.settle()];
  }
  // Her: as she is in the street, on her own; and what she's leaving behind her
  her_(cake) {
    this.cake = new THREE.Group(), this.root.add(this.cake);
    const c = cake.clone(true);
    c.traverse((o) => { if (o.isPoints) (o.visible = false); if (!o.isMesh) return; (o.material = this.keep([o.material].flat()[0].clone())), o.material.color?.setScalar(1.15), (o.material.fog = false), (o.visible = o.name !== 'Linen'), (o.userData = { shared: true }); });
    c.visible = true, c.position.set(0, cake.showTiers ? -0.85 : -0.5, 0), c.rotation.set(0, 0, 0), c.scale.setScalar(cake.showTiers ? 0.48 : 1), this.cake.add(c);
    // (what she's been sat in, coming off her)
    const N = 260, g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: N }, (_, k) => [some(k, 191) * 2 - 1, some(k, 192), some(k, 193) * 2 - 1]).flat(), 3)), g.setAttribute('id', new THREE.Float32BufferAttribute(Array.from({ length: N }, (_, k) => some(k, 194)), 1));
    this.trailU = { much: { value: 1 } };
    this.trail = new THREE.Points(this.keep(g), this.shade({ transparent: true, depthWrite: false, uniforms: this.trailU, vertexShader: 'uniform float T, much; uniform vec2 res; attribute float id; varying float k; varying float c; void main() { float t = fract(position.y + T * (.9 + .7 * id)); vec3 o = vec3(position.x, 0., position.z) * (.42 + 1.5 * t * (.4 + id)) + vec3(0., -.5 - t * (5. + 7. * id), 0.); k = (1. - t) * step(id, much); c = fract(id * 7.7); vec4 q = modelViewMatrix * vec4(o, 1.); gl_Position = projectionMatrix * q; gl_PointSize = k > .02 ? floor(clamp((.07 + .13 * fract(id * 13.)) * (.4 + .6 * k) * res.y * projectionMatrix[1][1] * .5 / -q.z, 1., 14.)) : 0.; }',
      fragmentShader: 'varying float k; varying float c; void main() { if (k <= .02) discard; gl_FragColor = vec4(mix(vec3(.35, .72, .1), vec3(.86, 1., .4), step(.6, c) * .8 + .2 * k), 1.); }' })), (this.trail.renderOrder = 4), this.root.add(this.trail);
  }
  // What she goes up through
  wisps() {
    const sheet = this.keep(new THREE.PlaneGeometry(1, 1));
    const cloud = this.shade({ transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec2 at; varying float id; void main() { at = uv; vec4 q = modelMatrix * vec4(position, 1.); id = modelMatrix[3].x * .013 + modelMatrix[3].z * .07; gl_Position = projectionMatrix * viewMatrix * q; }', fragmentShader: `uniform float T; varying vec2 at; varying float id; ${NOISE} void main() { vec2 q = at * 2. - 1.; float a = fbm(vec3(at * vec2(3., 4.), id)) * 1.6 - .32 - dot(q, q) * .8; if (a < .05) discard; gl_FragColor = vec4(mix(vec3(.1, .13, .24), vec3(.5, .56, .74), smoothstep(.1, .8, a + .25 * q.y)), min(.8, floor(a * 6. + .5) / 5.)); }` });
    this.clouds = Array.from({ length: 34 }, () => { const m = new THREE.Mesh(sheet, cloud); (m.renderOrder = 3), this.city.add(m); return m; });
  }
  orbit() {
    const { root } = this;
    (this.root = this.high), this.sky(), (this.root = root), this.high.add(this.stars, this.globe);
    // (the air's a thin bright line, from here: you're only just over it)
    this.air.visible = false;
    this.put(new THREE.SphereGeometry(1.014, 96, 64), this.shade({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, vertexShader: 'varying vec3 n; varying vec3 v; void main() { n = normalMatrix * normal; vec4 q = modelViewMatrix * vec4(position, 1.); v = q.xyz; gl_Position = projectionMatrix * q; }', fragmentShader: 'varying vec3 n; varying vec3 v; void main() { float f = clamp(dot(normalize(n), normalize(v)) / .166, 0., 1.); vec3 c = mix(vec3(.03, .12, .42), vec3(.55, .85, 1.), pow(f, 3.)) * pow(f, 1.5); gl_FragColor = vec4(floor(c * 16. + .5) / 16., 1.); }' }), this.globe, 1);
    // the sun, just coming round
    const flare = (color, big) => { const s = new THREE.Mesh(this.keep(new THREE.CircleGeometry(big, 28)), this.keep(new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }))); this.high.add(s); return s; };
    this.sun = [[0x2a1608, 1500], [0x4a2a10, 900], [0x8a5a24, 480], [0xfff4d8, 190]].map(([c, r]) => flare(c, r));
    // and what she comes to, in the end: a star, like any other
    const pts = [];
    for (let k = 0; k < 4; k++) for (const [r, a] of [[0.13, k - 0.35], [1, k], [0.13, k + 0.35]]) pts.push(Math.cos((a * Math.PI) / 2) * r, Math.sin((a * Math.PI) / 2) * r, 0);
    const g = this.keep(new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.star = new THREE.Mesh(g, this.keep(new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false, side: THREE.DoubleSide }))), this.high.add(this.star);
  }
  station() {
    const { game } = this;
    const paint = (this.paint = this.keep(game.lambert({ vertexColors: true, side: THREE.DoubleSide })));
    this.place = Object.assign(Object.create(Opening.prototype), { game, paint, root: new THREE.Group() });
    this.place.buildStation(), (this.place.dawn.visible = false), this.high.add(this.place.root);
    // (there's somebody in: a light in some of its windows)
    const lit = new Bits();
    for (const x of [-18, 18]) for (let z = -54; z < -6; z += 2.4) if (some(z + x, 3) > 0.45) for (const e of [-1, 1]) lit.box(x + e * 2.62 - 0.04, x + e * 2.62 + 0.04, -9.6, -9.2, z, z + 0.7, '#ffe2a0');
    for (const [x, z] of [[-6, -6], [5, -6], [11, -6], [-12, -6]]) for (const k of [0, 1.1]) lit.add(new THREE.CircleGeometry(0.34, 8).translate(x + k, -2, z + 2.19), '#ffe2a0');
    this.high.add(lit.mesh(this.keep(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false }))));
    this.lights = [new THREE.HemisphereLight(0x8fa4d8, 0x2a2436, 0.75), new THREE.DirectionalLight(0xffe6c0, 1.7)];
    this.lights[1].position.set(0.55, 0.5, -0.35), this.root.add(...this.lights);
  }
  // The one man outside, mending something. He's got a spanner
  him() {
    this.man = new Spaceman(this.game), this.high.add(this.man.root);
    const b = new Bits();
    b.box(-0.34, 0.34, -0.35, 0.1, -0.3, 0.3, '#8d949c').box(-0.28, 0.28, 0.1, 0.13, -0.24, 0.24, '#c9ced4').box(-0.2, 0.02, 0.13, 0.17, -0.14, 0.14, '#23282e').box(0.08, 0.2, 0.13, 0.17, -0.14, -0.04, '#e8a81c');
    this.box = b.mesh(this.paint), this.box.position.copy(HIM).add(V(-0.42, 0.42, 0.62)), this.high.add(this.box);
    this.spanner = new Bits().box(-0.03, 0.03, -0.42, 0, -0.015, 0.015, '#cfd5da').box(-0.07, 0.07, -0.5, -0.4, -0.02, 0.02, '#cfd5da').mesh(this.paint), this.high.add(this.spanner);
    this.line = this.put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[1.05, 0.85, 1.3], [1.7, 1.25, 0.6], [2.1, 0.7, -0.6], [2.3, -0.75, -1.4]].map((p) => V(...p))), 16, 0.025, 4), this.keep(new THREE.MeshBasicMaterial({ color: 0xe8e2c8, fog: false })), this.high);
  }

  // Everybody's screen, every frame from D.sky on
  film(T) {
    const { game, u } = this;
    if (this.todo.length) this.prepare(true);
    const cam = game.camera, { scene } = game;
    for (const o of scene.children) if (o !== this.root && o !== this.cover && o.visible) (o.visible = false), this.over.add(o);
    this.root.visible = true;
    if (!this.far) this.far = [cam.near, cam.far, cam.fov];
    if (cam.far !== 14000 || cam.near !== 0.2) (cam.far = 14000), (cam.near = 0.2), cam.updateProjectionMatrix();
    cam.up.set(0, 1, 0);
    const tall = cam.aspect < 1.2;
    const lens = (deg) => { const fov = tall ? Math.min(100, deg * 1.35) : deg; if (Math.abs(cam.fov - fov) > 0.02) (cam.fov = fov), cam.updateProjectionMatrix(); };
    const shake = (k) => cam.position.add(_s.set((some(Math.floor(T * 30), 1) - 0.5) * k, (some(Math.floor(T * 30), 2) - 0.5) * k, (some(Math.floor(T * 30), 3) - 0.5) * k));
    this.noises(T);
    u.T.value = T, (u.heat.value = 0.02), u.fire.value.set(900, 2400, 1200);
    const up = T >= D.space;
    (this.city.visible = !up), (this.high.visible = up);
    if (up) this.past(T - D.space, cam, lens, shake, tall);
    else this.climb(T - D.sky, cam, lens, shake, tall);
    cam.updateMatrixWorld();
    if (up) this.stars.position.copy(cam.position), (this.facing.q = this.facing.want(cam, this.globe.position, this.globe.scale.x)), this.facing.uniforms.earthTurn.value.setFromMatrix4(_m.makeRotationFromQuaternion(this.facing.q));
    return clamp((T - (D.end - 0.32)) / 0.28);
  }
  // Up, with the whole of New York going away underneath
  climb(t, cam, lens, shake, tall) {
    const long = D.space - D.sky, k = t / long;
    const high = 78 * Math.exp(4.25 * k ** 1.12) - 6;
    const at = _at.set(6 + 60 * k, high, 40 - 420 * k * k);
    this.cake.position.copy(at), this.cake.rotation.set(0.5 + 0.35 * Math.sin(t * 2.1), t * 3.1, 0.4 * Math.sin(t * 1.7)), this.cake.scale.setScalar(1);
    this.trail.visible = true, this.trail.position.copy(at), (this.trailU.much.value = 1 - soft((k - 0.3) / 0.45));
    // (from under her, to begin with, as you left the street; then round, and over her, to see where she's come from; and back under, for where she's going)
    const over = soft((t - 0.25) / 1.05) * (1 - soft((k - 0.72) / 0.26));
    const e = mix(-0.85, 0.72, over), a = mix(0.25, 1.15, soft(k * 1.2)), d = mix(4.4, 3.7, over) * (tall ? 1.3 : 1);
    cam.position.set(at.x + Math.sin(a) * Math.cos(e) * d, at.y + Math.sin(e) * d, at.z + Math.cos(a) * Math.cos(e) * d), cam.lookAt(at.x, at.y + mix(0.5, -0.5, over), at.z), lens(mix(58, 66, over)), shake(0.09 * (1 - k));
    this.town.dome.position.copy(cam.position), (this.liberty.her.visible = this.liberty.tall.visible = true), (this.liberty.shards.visible = this.liberty.spit.visible = this.liberty.clouds.visible = false), (this.liberty.u.cut.value = -999);
    // (the clouds are only between so high and so high; and they go by quicker the quicker you're going)
    const thick = soft((high - 260) / 260) * (1 - soft((high - 2300) / 900));
    this.clouds.forEach((m, n) => {
      m.visible = n / 34 < thick;
      if (!m.visible) return;
      const f = (((some(n, 181) - t * (0.55 + 0.35 * some(n, 182))) % 1) + 1) % 1, b = n * 2.4, r = 9 + 34 * some(n, 183);
      m.position.set(at.x + Math.cos(b) * r, at.y + mix(-120, 46, f), at.z + Math.sin(b) * r), m.scale.set(26 + 26 * some(n, 184), 13 + 9 * some(n, 185), 1), m.lookAt(cam.position);
    });
    this.lights?.forEach((l) => (l.intensity = 0.6));
  }
  // And there she goes: over the top of it, and him, and off
  past(t, cam, lens, shake, tall) {
    this.trail.visible = false;
    this.globe.position.set(-300, -4095, -500), this.globe.scale.setScalar(4000), (this.globe.visible = true);
    const k = along(t);
    PAST.getPoint(k, _at), PAST.getTangent(Math.min(0.999, k + 0.001), _d);
    this.cake.position.copy(_at), this.cake.rotation.set(0.4 + 0.5 * t, t * 1.1, 0.35 * Math.sin(t * 0.9)), this.cake.scale.setScalar(1);
    // (with her, a bit behind and to the side; till you get to him: and then you stop, and it's him you're next to)
    const stop = soft((t - 3.75) / 1.5);
    const side = _u.crossVectors(_d, _up).normalize();
    _v.copy(_at).addScaledVector(_d, -4 * (tall ? 1.3 : 1)).addScaledVector(side, mix(1.7, 2.3, soft(t / 3))).addScaledVector(_up, mix(-1.1, 0.5, soft(t / 1.6)));
    _w.set(HIM.x + 0.75, HIM.y + 1.75, HIM.z + (tall ? 4.6 : 3.3));
    cam.position.lerpVectors(_v, _w, stop), cam.position.x += 0.05 * Math.sin(t * 0.9) * stop;
    _look.copy(_at).addScaledVector(_d, 5 * (1 - stop)).sub(cam.position).setLength(4).add(cam.position), cam.lookAt(_look.lerp(_u.set(HIM.x, HIM.y + 1.25, HIM.z), stop * mix(0.66, 0.4, soft((t - 5.4) / 1.4)))), lens(mix(62, 50, stop)), shake(0.012);
    // the sun, a long way past where she's going
    this.sun.forEach((s, n) => { s.position.set(cam.position.x + 2900, cam.position.y + 1650, cam.position.z - 8600 + n * 4), s.lookAt(cam.position); });
    // him: he's busy; and then he isn't. (His head goes round after her, and what he was holding's left where it was)
    const { man } = this;
    const saw = soft((t - 4.05) / 0.35), gone = soft((t - 5.25) / 0.6);
    const [hx, hz] = [_at.x - HIM.x, _at.z - HIM.z];
    man.root.position.copy(HIM), (man.root.rotation.y = mix(0, Math.PI * 0.94, soft((t - 4.65) / 0.8))); // (and round he turns)
    const turn = Math.atan2(hx, hz) - man.root.rotation.y, far = Math.atan2(_at.y - 1.5, Math.hypot(hx, hz));
    const work = 0.35 * Math.sin(t * 7) * (1 - saw);
    man.pose([[mix(0.95 + work, 0.35, gone), mix(0.1, 0.5, gone), mix(0.6, 0.9, gone)], [mix(0.9, mix(0.5, 2.35, gone), saw), mix(0.12, 0.35, gone), mix(0.7, 0.55 + 0.25 * Math.sin(t * 9) * (t > 6.1), gone)]], [[0.1, 0.12, 0.18], [0.02, 0.12, 0.12]], [mix(0.5, clamp(-far, -0.9, 0.5), saw), saw * clamp(Math.atan2(Math.sin(turn), Math.cos(turn)), -1.35, 1.35)]);
    if (t < 4.1) { man.arms[0][1].getWorldPosition(_v), this.high.worldToLocal(_v), this.spanner.position.copy(_v).add(_u.set(0, -0.3, 0.1)), this.spanner.rotation.set(-0.8, 0, 0.3), (this.left ??= V()).copy(this.spanner.position); }
    else { const f = t - 4.1; this.spanner.position.copy(this.left ?? _v.set(0.7, 0.8, 2)).add(_u.set(-0.12 * f, 0.2 * f, 0.09 * f)), this.spanner.rotation.set(-0.8 + f * 1.3, f * 0.7, 0.3 + f * 0.5); }
    // a twinkle; and that's all there is of her
    const s = (t - (D.star - D.space)) / 0.85;
    (this.star.visible = s > 0 && s < 1), (this.cake.visible = s < 0.35);
    if (this.star.visible) this.star.position.copy(_at), this.star.quaternion.copy(cam.quaternion), this.star.rotateZ(s * 1.1), this.star.scale.setScalar(_at.distanceTo(cam.position) * 0.085 * Math.sin(Math.PI * Math.min(1, s * 1.25 + 0.06)) + 0.01);
    this.lights[0].intensity = 0.75, (this.lights[1].intensity = 1.7);
  }
  noises(T) {
    if (T < this.was || T - this.was > 0.5) this.was = T - 0.03;
    for (const [at, name, level, rate] of SOUNDS) if (at > this.was && at <= T) this.view.hear(name, level, 0, rate);
    this.was = T;
  }
  // The street, back how it was
  back() {
    for (const o of this.over) o.visible = true;
    this.over.clear(), (this.root.visible = false);
    const cam = this.game.camera;
    if (this.far) ([cam.near, cam.far, cam.fov] = this.far), (this.far = null), cam.updateProjectionMatrix();
  }
  dispose() {
    this.back(), super.dispose(), this.man?.root.traverse((o) => o.isMesh && o.geometry.dispose());
  }
}
const [_v, _w, _u, _s, _d, _at, _look, _up] = [V(), V(), V(), V(), V(), V(), V(), V(0, 1, 0)];
const _m = new THREE.Matrix4();
const SOUNDS = [
  [D.sky + 0.02, 'flood', 1, 1.3], [D.sky + 0.9, 'flood', 0.9, 0.9], [D.sky + 1.9, 'flood', 0.7, 0.6], [D.sky + 2.9, 'sdRumble', 0.4, 0.5],
  // (and then you can't hear a thing. Nearly)
  [D.space + 0.2, 'bell', 0.35, 1.5], [D.space + 1.5, 'clang', 0.12, 1.6], [D.space + 1.95, 'clang', 0.12, 1.7], [D.space + 2.4, 'clang', 0.14, 1.6], [D.space + 3.3, 'clang', 0.14, 1.7], [D.space + 4.8, 'fizzing', 0.3, 0.6], [D.star + 0.05, 'bell', 0.7, 2],
];
