// The cake going into orbit, at the end of level 1 (his, the Groom, Dec 29: you see it off from the street till it's gone, and then it “needs to show the cake passing through the clouds, then orbit, then past the space station”; you're there each
// time, you don't follow it up). The street's scenery.js launchCake, and game.js cutCamera asks for this from DEATH.clouds on. The station's out of level 3's opening (opening.js), before anybody'd got to it. All of it's worked out from T alone (s into
// the scene: director.js DEATH), so everybody sees the same. How it's shot, and the man outside, are Claude's, NOT approved.
import * as THREE from 'three';
import { DEATH as D } from './director.js';
import { NOISE, V, clamp, mix, soft, some } from './doomkit.js';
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
    this.over = new Set();
    this.high = new THREE.Group(), (this.there = new THREE.Group()), (this.sky_ = new THREE.Group()), this.root.add(this.high, this.sky_), this.high.add(this.there);
    this.todo = [() => this.her_(cake), () => this.weather(), () => this.orbit(), () => this.station(), () => this.him(), () => this.settle()];
  }
  // Her: as she is in the street, on her own
  her_(cake) {
    this.cake = new THREE.Group(), this.root.add(this.cake);
    const c = cake.clone(true);
    c.traverse((o) => { if (o.isPoints) (o.visible = false); if (!o.isMesh) return; (o.material = this.keep([o.material].flat()[0].clone())), o.material.color?.setScalar(1.15), (o.material.fog = false), (o.visible = o.name !== 'Linen'), (o.userData = { shared: true }); });
    c.visible = true, c.position.set(0, cake.showTiers ? -0.85 : -0.5, 0), c.rotation.set(0, 0, 0), c.scale.setScalar(cake.showTiers ? 0.48 : 1), this.cake.add(c);
  }
  // The clouds she comes up through, over the city, with the moon on them
  weather() {
    const to = this.sky_;
    this.put(new THREE.SphereGeometry(900, 24, 16), this.shade({ side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 p; void main() { p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 p; void main() { float h = p.y; vec3 c = mix(vec3(.2, .26, .44), vec3(.035, .045, .12), smoothstep(-.04, .5, h)); c = mix(c, vec3(.5, .34, .2), .5 * smoothstep(.02, -.3, h)); gl_FragColor = vec4(floor(c * 40. + .5) / 40., 1.); }' }), to, -20);
    const sheet = this.keep(new THREE.PlaneGeometry(1, 1));
    // (id: which one it is; thin: how much of it's left)
    const cloud = (id, pale) => this.shade({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { id: { value: id }, thin: { value: 0 }, pale: { value: pale } }, vertexShader: 'varying vec2 at; void main() { at = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float T, id, thin, pale; varying vec2 at; ${NOISE} float d(vec2 a) { vec2 q = a * 2. - 1.; return fbm(vec3(a * vec2(3.2, 2.2) + id * 3.7, id + T * .05)) * 1.5 + .28 - dot(q, q) * 1.05 - thin; } void main() { float a = d(at); if (a < .06) discard; float lit = clamp((a - d(at + vec2(.05, .1))) * 2.6 + .2 + pale + .75 * (at.y - .5), 0., 1.); vec3 c = mix(vec3(.1, .12, .25), vec3(.66, .73, .94), floor(lit * 7. + .5) / 7.); gl_FragColor = vec4(c, min(1., floor(a * 9. + .5) / 5.)); }` });
    const add = (n, pale = 0) => { const m = new THREE.Mesh(sheet, cloud(n, pale)); to.add(m); return m; };
    // [where, how big]: a floor of them, going back a long way
    this.floor = Array.from({ length: 46 }, (_, n) => { const m = add(n), z = 5 - 95 * (n / 46) ** 1.5, wide = 9 + 0.62 * (12 - z); m.position.set((some(n, 201) * 2 - 1) * wide, -4.6 - 1.6 * some(n, 202) - 0.02 * Math.max(0, z) * 40, z), m.scale.set(15 + 15 * some(n, 203) - z * 0.12, 7 + 4 * some(n, 204) - z * 0.05, 1); return m; });
    // what she throws up as she comes out of it, and a couple she goes behind, higher up
    this.puffs = Array.from({ length: 16 }, (_, n) => add(60 + n, 0.38));
    // and what's between you and her, till she's out of it
    this.front = [[-7, -3.3, 4.6, 19, 7.4], [6.5, -3.5, 4.9, 18, 7.6], [0.2, -3.2, 4.2, 15, 6.6], [-1, -3.9, 5.6, 21, 6.4]].map(([x, y, z, w, h], n) => { const m = add(80 + n, 0.1); m.position.set(x, y, z), m.scale.set(w, h, 1); return m; });
    this.wisps = [[-3, 9.5, 2.5, 13, 3], [5, 13, 1.5, 15, 3.4], [-7, 15.5, -4, 18, 4]].map(([x, y, z, w, h], n) => { const m = add(90 + n); m.position.set(x, y, z), m.scale.set(w, h, 1), (m.material.uniforms.thin.value = 0.3); return m; });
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
    this.place.buildStation(), (this.place.dawn.visible = false), this.there.add(this.place.root);
    // (there's somebody in: a light in some of its windows)
    const lit = new Bits();
    for (const x of [-18, 18]) for (let z = -54; z < -6; z += 2.4) if (some(z + x, 3) > 0.45) for (const e of [-1, 1]) lit.box(x + e * 2.62 - 0.04, x + e * 2.62 + 0.04, -9.6, -9.2, z, z + 0.7, '#ffe2a0');
    for (const [x, z] of [[-6, -6], [5, -6], [11, -6], [-12, -6]]) for (const k of [0, 1.1]) lit.add(new THREE.CircleGeometry(0.34, 8).translate(x + k, -2, z + 2.19), '#ffe2a0');
    this.there.add(lit.mesh(this.keep(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false }))));
    this.lights = [new THREE.HemisphereLight(0x8fa4d8, 0x2a2436, 0.75), new THREE.DirectionalLight(0xffe6c0, 1.7)];
    this.lights[1].position.set(0.55, 0.5, -0.35), this.root.add(...this.lights);
  }
  // The one man outside, mending something. He's got a spanner
  him() {
    this.man = new Spaceman(this.game), this.there.add(this.man.root);
    const b = new Bits();
    b.box(-0.34, 0.34, -0.35, 0.1, -0.3, 0.3, '#8d949c').box(-0.28, 0.28, 0.1, 0.13, -0.24, 0.24, '#c9ced4').box(-0.2, 0.02, 0.13, 0.17, -0.14, 0.14, '#23282e').box(0.08, 0.2, 0.13, 0.17, -0.14, -0.04, '#e8a81c');
    this.box = b.mesh(this.paint), this.box.position.copy(HIM).add(V(-0.42, 0.42, 0.62)), this.there.add(this.box);
    this.spanner = new Bits().box(-0.03, 0.03, -0.42, 0, -0.015, 0.015, '#cfd5da').box(-0.07, 0.07, -0.5, -0.4, -0.02, 0.02, '#cfd5da').mesh(this.paint), this.there.add(this.spanner);
    this.line = this.put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[1.05, 0.85, 1.3], [1.7, 1.25, 0.6], [2.1, 0.7, -0.6], [2.3, -0.75, -1.4]].map((p) => V(...p))), 16, 0.025, 4), this.keep(new THREE.MeshBasicMaterial({ color: 0xe8e2c8, fog: false })), this.there);
  }

  // Everybody's screen, every frame from D.space on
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
    u.T.value = T;
    const where = T < D.orbit ? 0 : T < D.space ? 1 : 2;
    (this.sky_.visible = !where), (this.high.visible = where > 0), (this.there.visible = where > 1), (this.star.visible = false), (this.cake.visible = true);
    if (where) this.high.add(this.stars); else this.sky_.add(this.stars);
    [this.through, this.round, this.past][where].call(this, T - [D.clouds, D.orbit, D.space][where], cam, lens, shake, tall);
    cam.updateMatrixWorld();
    this.stars.position.copy(cam.position), (this.facing.q = this.facing.want(cam, this.globe.position, this.globe.scale.x)), this.facing.uniforms.earthTurn.value.setFromMatrix4(_m.makeRotationFromQuaternion(this.facing.q));
    return clamp((T - (D.end - 0.32)) / 0.28);
  }
  // Up out of the clouds, and past you, and on
  through(t, cam, lens, shake, tall) {
    const out = 0.6; // she's through
    const f = t - out, y = -1 + 8.5 * f + (f > 0 ? 3 * f ** 3 : 0);
    this.cake.position.set(0.3 * f, y, 2.6 - 0.8 * f), this.cake.rotation.set(0.35 + 0.5 * t, t * 4, 0.3 * Math.sin(t * 3)), this.cake.scale.setScalar(1.7);
    cam.position.set(1.6, 0.9, tall ? 13 : 10.5), cam.lookAt(0.2, mix(-0.6, Math.min(y, 40), soft((t - 0.45) / 1.0) * 0.9), 0), lens(62), shake(0.16 * soft(1 - Math.abs(f - 0.1) / 0.5));
    for (const m of this.floor) m.quaternion.identity();
    this.puffs.forEach((m, n) => {
      const g = f + 0.12 - 0.2 * some(n, 211);
      m.visible = g > 0 && g < 1.9;
      if (!m.visible) return;
      const a = n * 2.4, far = (1.2 + 5.5 * some(n, 212)) * (1 - Math.exp(-2.2 * g));
      m.position.set(Math.cos(a) * far, -2.6 + (Math.sin(a) > 0 ? 1.3 : 2 + 4 * some(n, 213)) * (1 - Math.exp(-1.9 * g)) - 0.7 * g * g, 1.4 + Math.sin(a) * far * 0.7 - (Math.sin(a) > 0 ? 0 : 0.8)), m.scale.setScalar((1.8 + 2.2 * some(n, 214)) * (0.5 + 0.9 * (1 - Math.exp(-2 * g)))), (m.material.uniforms.thin.value = 0.02 + 0.85 * (g / 1.9) ** 1.3), m.quaternion.copy(cam.quaternion);
    });
    this.wisps.forEach((m) => m.quaternion.copy(cam.quaternion));
    this.lights[0].intensity = 1.1, (this.lights[1].intensity = 1.2);
  }
  // In orbit: all by herself, and the whole Earth going round under her
  round(t, cam, lens, shake, tall) {
    this.globe.scale.setScalar(4000), this.globe.position.set(-900, -5000, -1900), (this.globe.visible = true);
    const k = t / (D.space - D.orbit);
    this.cake.position.set(mix(-4.6, 2.3, k), mix(-1.9, 0.9, soft(k)), mix(3, -1.5, k)), this.cake.rotation.set(0.5 + 0.7 * t, 1.2 * t, 0.4 + 0.25 * t), this.cake.scale.setScalar(1);
    cam.position.set(mix(-0.6, 0.5, k), 1.4, 8), _look.set(mix(-1.3, 1.6, soft(k)), -1.1, -2), cam.lookAt(_look), lens(tall ? 62 : 56);
    this.sun.forEach((s, n) => { s.position.set(cam.position.x + (tall ? 1700 : 4300), cam.position.y - 1700, cam.position.z - 8600 + n * 4), s.lookAt(cam.position); });
    this.lights[0].intensity = 0.8, (this.lights[1].intensity = 1.7);
  }
  // And there she goes: over the top of it, and him, and off
  past(t, cam, lens, shake, tall) {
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
  // (and once you're up there you can't hear a thing. Nearly)
  [D.clouds + 0.45, 'flood', 1, 1.2], [D.clouds + 1, 'flood', 0.7, 0.7], [D.orbit + 0.05, 'bell', 0.35, 1.3],
  [D.space + 0.2, 'bell', 0.35, 1.5], [D.space + 1.5, 'clang', 0.12, 1.6], [D.space + 1.95, 'clang', 0.12, 1.7], [D.space + 2.4, 'clang', 0.14, 1.6], [D.space + 3.3, 'clang', 0.14, 1.7], [D.space + 4.8, 'fizzing', 0.3, 0.6], [D.star + 0.05, 'bell', 0.7, 2],
];
