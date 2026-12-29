// A look at level 4, before there is one: all of you turning into the Plus One (plusone.js), and Dogithuluru (leviathan.js), on the way down to Earth (falling.js), showing what each of them can do. ?level=3&cp=25&duel=1 plays it, round and round.
// Nothing in it's a rule: what the fight's going to be is docs/level-4.md. The shots and the times are Claude's, NOT approved.
import * as THREE from 'three';
import { NOISE, V, clamp, mix, soft, some } from './doomkit.js';
import { L4 } from './duel-times.js';
import { Falling } from './falling.js';
import { GotCake } from './gotcake.js';
import { Leviathan } from './leviathan.js';
import { POSES, PlusOne, between } from './plusone.js';
import { Rescue } from './rescue.js';

const CAST = ['groom', 'bestman', 'dj', 'maid', 'caterer', 'flower', 'ring', 'ex', 'photo'];
const HERE = V(-14, 0, 0); // where it stands. (On nothing: it's got wings)
const shotAt = (T) => Object.keys(L4).findLast((k) => T >= L4[k]);

export class Duel extends Rescue {
  constructor(view, cake) {
    super(view, cake);
    this.todo = [() => this.sky(), () => this.lamps(), () => this.cake_(cake), this.board(0), () => (this.foe = new Leviathan(this)), () => this.giant(), () => this.shots(), () => (this.fall = new Falling(this)), () => this.settle()];
  }
  // (whoever's playing; and, since it's only to look at, somebody for every place there is that's left)
  board(n) {
    const { game } = this;
    const here = Object.values(game.net?.roster?.() ?? {}).map((o) => o?.char).filter(Boolean);
    const all = [...new Set([...here, ...CAST])].slice(0, Math.max(9, here.length));
    this.people ??= Object.assign(Object.create(GotCake.prototype), { view: this.view, game: Object.assign(Object.create(game), { net: { roster: () => all.map((char) => ({ char })) } }), root: this.root, crew: this.crew });
    return super.board(n);
  }
  lamps() {
    this.lights = [new THREE.HemisphereLight(0xb4ccf4, 0x7a4a34, 1.15), new THREE.DirectionalLight(0xffe9c8, 2.1), new THREE.PointLight(0xffcf7a, 0, 60)];
    this.lights[1].position.set(0.35, 0.7, 0.8), this.root.add(...this.lights);
  }
  giant() {
    this.one = new PlusOne(this, this.crew, this.cake.children[0]);
    this.root.add(this.one.root), (this.one.root.rotation.y = 0);
    this.root.add(this.foe.root);
  }
  // Lines of it, both ways, and what happens where they land
  shots() {
    const glow = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    const jet = (a, b) => { const u = { much: { value: 0 }, A: { value: new THREE.Color(a) }, B: { value: new THREE.Color(b) } }; const m = this.put(new THREE.CylinderGeometry(1, 1, 1, 14, 30, true).translate(0, 0.5, 0), this.shade({ ...glow, side: THREE.DoubleSide, uniforms: u, vertexShader: `uniform float T, much; varying float y; varying vec3 p; ${NOISE} void main() { y = position.y; p = position; vec3 q = position; q.xz *= (.55 + .7 * n3(vec3(position.xz * 2., y * 16. - T * 22.))) * smoothstep(0., .05, y + .02); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`, fragmentShader: `uniform float T, much; uniform vec3 A, B; varying float y; varying vec3 p; ${NOISE} void main() { if (y > much) discard; float k = n3(vec3(p.xz * 3., y * 26. - T * 30.)); gl_FragColor = vec4(floor(mix(A, B, smoothstep(.35, .75, k)) * (.35 + .8 * k) * 9. + .5) / 9., 1.); }` }), this.root, 5); m.userData.u = u; return m; };
    (this.mustard = jet(0xffa000, 0xfff27a)), (this.fizz = jet(0xffc86a, 0xffffff));
    this.flash = [0, 1].map((n) => { const s = new THREE.Sprite(this.keep(new THREE.SpriteMaterial({ map: this.view.L.cult.flare, color: n ? 0xffffff : 0xffb04a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false, fog: false }))); (s.renderOrder = 9), this.root.add(s); return s; });
    // (bits of whatever's been hit)
    const N = 90;
    this.spat = new THREE.InstancedMesh(this.keep(new THREE.IcosahedronGeometry(1, 0)), this.keep(new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false })), N), this.root.add(this.spat);
    this.streak = this.crew.map((o) => { const m = this.put(new THREE.CylinderGeometry(0.5, 0.05, 1, 8, 1, true).translate(0, -0.5, 0), this.keep(new THREE.MeshBasicMaterial({ color: 0xffd75a, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }))); void o; return m; });
  }
  jet(m, from, to, wide, much) { m.visible = much > 0; if (!m.visible) return; _d.copy(to).sub(from); m.position.copy(from), m.scale.set(wide, _d.length(), wide), m.quaternion.setFromUnitVectors(_up, _d.normalize()), (m.userData.u.much.value = much); }
  // t: s since something hit something, there
  hit(at, t, big, color = 0xffd98a) {
    const on = t >= 0 && t < 1.3;
    (this.spat.visible = on), this.flash.forEach((s, n) => { (s.visible = on), s.position.copy(at), s.scale.setScalar(big * (n ? 1.6 : 4) * Math.exp(-t * (n ? 9 : 5))); });
    if (!on) return 0;
    this.spat.material.color.set(color);
    for (let k = 0; k < 90; k++) { const a = some(k, 111) * 6.283, y = some(k, 112) * 2 - 1, r = Math.sqrt(1 - y * y), v = big * (0.6 + 2.6 * some(k, 113)); _m.compose(_p.set(at.x + Math.cos(a) * r * v * t, at.y + y * v * t, at.z + Math.sin(a) * r * v * t), _q.setFromAxisAngle(_up, k + t * 6), _s.setScalar(big * 0.055 * (0.4 + some(k, 114)) * (1 - t / 1.3))), this.spat.setMatrixAt(k, _m); }
    this.spat.instanceMatrix.needsUpdate = true;
    return Math.exp(-t * 6);
  }
  film(T0, dt, time) {
    const { game, u } = this;
    if (this.todo.length) this.prepare(true);
    const T = ((T0 % L4.end) + L4.end) % L4.end;
    const cam = game.camera, one = this.one, J = one.J;
    this.root.visible = true;
    if (!this.far) this.far = [cam.near, cam.far];
    if (cam.far !== 14000 || cam.near !== 0.3) (cam.far = 14000), (cam.near = 0.3), cam.updateProjectionMatrix();
    cam.up.set(0, 1, 0);
    const tall = cam.aspect < 1.2 ? 1.5 : 1;
    const lens = (deg) => { if (Math.abs(cam.fov - deg) > 0.02) (cam.fov = deg), cam.updateProjectionMatrix(); };
    const shake = (k) => cam.position.add(_s.set((some(Math.floor(T * 30), 1) - 0.5) * k, (some(Math.floor(T * 30), 2) - 0.5) * k, (some(Math.floor(T * 30), 3) - 0.5) * k));
    this.sounds(T);
    u.T.value = T0;
    const shot = shotAt(T), s = T - L4[shot];
    for (const m of [this.beam, this.wave, this.rays]) m.visible = false;
    this.mustard.visible = this.fizz.visible = this.spat.visible = false, this.flash.forEach((q) => (q.visible = false));
    const joined = T >= L4.join, foe = T >= L4.foe;
    (one.root.visible = joined), (this.foe.root.visible = foe), one.face(joined);
    this.streak.forEach((m) => (m.visible = false));
    this.lights[2].intensity = 0;
    one.root.position.set(HERE.x, 0.35 * Math.sin(T0 * 1.4), 0);
    if (!joined) return this.ringed({ T, s: T - L4.ring, cam, lens, shake, tall, time });
    this.cake.visible = this.aura.visible = T < L4.heart + 1;
    one.heart.visible = T >= L4.heart + 0.9;
    const bang = one.join(T - L4.join);
    const breathe = 0.03 * Math.sin(T0 * 1.7);
    let pose = POSES.stand, much = 0;
    let night = 0;
    if (T < L4.foe) {
      // the pieces of it; and then what they make
      const t = T - L4.join, long = L4.heart - L4.join;
      const home = _a.set(HERE.x, 11.4 + one.root.position.y, 1.5);
      const k = soft((T - L4.heart) / 0.95);
      this.her(mix(HERE.x, home.x, k), mix(27, home.y - 0.6, k), mix(7, home.z, k), T0 * 1.5, 0.55 + 0.6 * k);
      const lit = Math.exp(-Math.max(0, T - L4.heart - 0.95) * 2) * (T > L4.heart + 0.95);
      this.lights[2].position.set(HERE.x, 12, 9), (this.lights[2].intensity = 900 * lit + 200 * bang);
      const wake = T - L4.wake;
      pose = between(POSES.stand, POSES.high, soft((T - L4.wake - 0.25) / 0.7) * (1 - 0));
      if (T < L4.heart) {
        const a = mix(-0.75, 0.6, t / long), d = mix(25, 31, t / long) * tall;
        cam.position.set(HERE.x + Math.sin(a) * d, mix(3.5, 9.5, t / long), Math.cos(a) * d), cam.lookAt(HERE.x, mix(5.5, 9.6, soft(t / long * 1.4)), 0), lens(50), shake(1.1 * bang);
      } else if (T < L4.wake) cam.position.set(HERE.x + 3.4, 11.5, 13 * tall), cam.lookAt(HERE.x, 11.9, 0), lens(50), shake(1.4 * lit);
      else if (wake < 1.2) cam.position.set(HERE.x - 2.6 + wake, 13.4, 9.5 * tall), cam.lookAt(HERE.x, 15.4, 0), lens(44), shake(0.05);
      else { const q = (T - L4.stand) / (L4.foe - L4.stand); const a = mix(-0.55, 0.35, q); cam.position.set(HERE.x + Math.sin(a) * 27 * tall, 1.5 + 1.5 * q, Math.cos(a) * 27 * tall), cam.lookAt(HERE.x + 0.6, 12, 0), lens(54), shake(0.7 * Math.exp(-Math.max(0, q) * 9)); }
      J.torso.rotation.x += breathe;
    } else {
      // and now there's two of them
      const facing = 1.25; // (round to its right, where it is)
      let move = 'idle', t = s, turn = 1;
      this.foe.target.set(HERE.x, 10, 0);
      if (shot === 'foe') { move = s > 0.7 ? 'roar' : 'idle', (t = s - 0.7), (turn = soft((s - 0.4) / 0.9)), (pose = between(POSES.high, POSES.guard, turn)); }
      if (shot === 'lash') (move = 'lash'), (pose = between(POSES.guard, POSES.block, soft((s - 0.65) / 0.4) * (1 - soft((s - 2.1) / 0.4))));
      if (shot === 'cut') { const k = soft((s - 0.15) / 0.45) * (1 - soft((s - 0.72) / 0.14)), c = soft((s - 0.72) / 0.14) * (1 - soft((s - 1.5) / 0.5)); (pose = between(between(POSES.guard, POSES.high, k), POSES.cut, c)), (move = s > 0.84 ? 'reel' : 'lash'), (t = s > 0.84 ? s - 0.84 : 1.4 + 0.1 * s), one.root.position.x += 9 * soft((s - 0.55) / 0.3) * (1 - soft((s - 1.5) / 0.6)); }
      if (shot === 'spit') { (move = 'spit'), (pose = between(POSES.guard, POSES.block, 0.4 * soft((s - 0.8) / 0.3))); const k = soft((s - 0.95) / 0.3) * (1 - soft((s - 2.3) / 0.5)); one.root.position.z += 8.5 * k, (one.root.position.y -= 1.5 * k), (one.root.rotation.z = 0.35 * k); }
      if (shot === 'fire') { pose = between(POSES.guard, POSES.fire, soft((s - 0.2) / 0.5) * (1 - soft((s - 2.5) / 0.4))), (move = s > 1.2 ? 'reel' : 'stare'), (t = s > 1.2 ? Math.max(0, (s - 1.2) * 0.55) : s); }
      if (shot === 'bite') (move = 'bite'), (pose = between(POSES.guard, POSES.high, soft((s - 0.4) / 0.6)));
      if (shot === 'last') { (move = s < 0.5 ? 'bite' : 'die'), (t = s < 0.5 ? 2.1 : s - 0.5), (pose = between(POSES.high, POSES.cut, soft((s - 0.3) / 0.16))), one.root.position.x += 7 * soft((s - 0.25) / 0.25), (one.root.position.y += 5 * Math.sin(clamp(s / 0.55) * Math.PI)); }
      if (shot !== 'spit') one.root.rotation.z = 0;
      one.root.rotation.y = facing * turn;
      this.foe.act(T0, move, t);
      const mouth = this.foe.at;
      // a line of mustard, over there
      if (shot === 'spit') { const k = clamp((s - 1.05) / 0.25), off = clamp((s - 2.3) / 0.3); this.jet(this.mustard, mouth, _b.set(HERE.x - 45, 8, -6), 1.7 * (1 - off), k * (1 - off)), (much = 0.5 * k * (1 - off)); }
      if (shot === 'fire') { one.pose(pose), one.root.updateMatrixWorld(true), J.handL.getWorldPosition(_a); const k = clamp((s - 0.85) / 0.2), off = clamp((s - 2.35) / 0.25); this.jet(this.fizz, _a, mouth, 1.5 * (1 - off), k * (1 - off)), (much = 0.45 * k * (1 - off)); if (k >= 1 && off < 1) this.flash.forEach((q, n) => { (q.visible = true), q.position.copy(mouth), q.scale.setScalar((n ? 9 : 24) * (1 + 0.2 * Math.sin(T * 50))); }); }
      if (shot === 'lash') much = Math.max(much, 2.2 * this.hit(_b.copy(this.foe.claws[0]), s - 1.38, 5, 0xbfe6ff));
      if (shot === 'cut') much = Math.max(much, 2 * this.hit(_b.set(11, 14, 5), s - 0.84, 8, 0x9a1420));
      if (shot === 'last') much = Math.max(much, 3 * this.hit(_b.copy(mouth).add(_s.set(-3, 0, 2)), s - 0.44, 13, 0xfff0c0)), (night = s > 0.44 && s < 0.7 ? ['#fff', 0.85 * (1 - (s - 0.44) / 0.26)] : clamp((T - L4.end + 0.4) / 0.35));
      // where from
      const mid = 10;
      if (shot === 'foe') { const k = s / 3.4; cam.position.set(mix(-31, -2, soft(k * 1.2)), mix(12, 7, k), mix(17, 74, soft(k * 1.2)) * tall), cam.lookAt(mix(14, mid, k), mix(15, 11, k), 0), lens(54); }
      else if (shot === 'lash') cam.position.set(mid - 8, 5, 60 * tall), cam.lookAt(mid - 5, 14, 0), lens(52);
      else if (shot === 'cut') cam.position.set(mid - 26 + 5 * s, 9 + s, 46 * tall), cam.lookAt(mid - 4, 12, 0), lens(54);
      else if (shot === 'spit') cam.position.set(HERE.x - 25, 17, 25 * tall), cam.lookAt(mid, 9.5, 0), lens(56);
      else if (shot === 'fire') cam.position.set(mid + 2 - 2 * s, 4, 64 * tall), cam.lookAt(mid, 12, 0), lens(52);
      else if (shot === 'bite') cam.position.set(HERE.x - 13 + s, 13 + s, 15 * tall), cam.lookAt(12, 13, 0), lens(60);
      else cam.position.set(mid - 14 + 4 * s, 6, (50 + 10 * s) * tall), cam.lookAt(mid - 3, 12 - 1.5 * s, 0), lens(54);
      shake(0.12 + much + (shot === 'foe' && s > 1.3 ? 0.9 * Math.exp(-(s - 1.3)) : 0));
    }
    if (T < L4.foe) one.root.rotation.set(0, 0, 0);
    // (whoever isn't a head on it's inside it)
    for (const o of this.crew) if (!o.lent) o.f.root.visible = false;
    one.pose(pose), (J.torso.rotation.x += breathe), (J.back.rotation.x = 0.08 * Math.sin(T0 * 2.2));
    one.heart.rotation.y = T0 * 0.8;
    this.after(cam, T, T > L4.heart ? _a.set(one.root.position.x, 8 + one.root.position.y, one.root.position.z) : null, foe ? _b.copy(this.foe.at).add(_s.set(9, -3, 0)) : null);
    return Array.isArray(night) ? night : ['#000', night];
  }
  // Everybody, round the cake, out over nothing; and up they go
  ringed({ T, s, cam, lens, shake, tall, time }) {
    this.one.face(false);
    const up = soft((T - L4.rise) / (L4.join - L4.rise)) ** 2;
    const n = this.crew.length, r = this.ring() * mix(1, 0.25, up);
    this.crew.forEach((o, i) => {
      if (o.f.root.parent !== this.root) this.root.add(o.f.root);
      const a = (i / n) * 6.283 + 0.55 + up * 5;
      o.f.root.scale.setScalar(1), (o.f.root.visible = true), o.kit?.show(true);
      this.stood(o, HERE.x + Math.sin(a) * r, 8 + 20 * up + 0.12 * Math.sin(T * 2 + i), 7 + Math.cos(a) * r, a + Math.PI);
      const k = soft((s - 0.4) / 0.8);
      this.limbs(o, { spine: [-0.12, 0, 0], head: [-0.35 * k, 0, 0], arm: [-1.5 * k - 0.4 * up, mix(-0.2, 0.15, k)], fore: [-0.18, 0], thigh: [-0.12, 0.12], shin: [0.3, 0.3] });
      const m = this.streak[i]; (m.visible = up > 0.02), m.position.copy(o.f.root.position).setY(o.f.root.position.y + 1.2), m.scale.set(0.8, 26 * up, 0.8), m.material.color.set(this.one.paint(['body', 'armR', 'armL', 'legR', 'legL'][i] ?? 'body') ? 0xffd75a : 0xffffff);
    });
    (this.cake.visible = this.aura.visible = true), this.her(HERE.x, 9.1 + 18 * up, 7, time * 0.8, 0.5 + 1.2 * up);
    cam.position.set(HERE.x + 3.5 - s * 0.6, 8.2, 7 + (7.5 + 5 * up) * tall), cam.lookAt(HERE.x, 9.6 + 13 * up, 7), lens(54), shake(0.4 * up);
    this.after(cam, T, null, null);
    return ['#fff6da', Math.max(clamp(1 - s / 0.3), clamp((T - L4.join + 0.12) / 0.12))];
  }
  after(cam, T, one, two) {
    this.fall.at(cam, T / L4.end, one, two), (this.stars.visible = this.air.visible = false), cam.updateMatrixWorld();
    this.facing.q = this.facing.want(cam, this.globe.position, this.globe.scale.x), this.facing.uniforms.earthTurn.value.setFromMatrix4(_m.makeRotationFromQuaternion(this.facing.q));
  }
  sounds(T) {
    if (T < this.was || T - this.was > 0.5) this.was = T - 0.03;
    for (const [at, name, level, rate] of HEARD) if (at > this.was && at <= T) this.view.hear(name, level, 0, rate);
    this.was = T;
  }
  dispose() { this.one?.face(false), super.dispose(); }
}
const HEARD = [
  [0.2, 'bell', 0.8, 1.2], [L4.rise, 'flood', 1, 1.4], ...[0.98, 1.4, 1.7, 1.95, 2.2, 2.5, 2.8, 3.2, 3.9, 4.2, 4.6, 5.2, 5.7, 6.4].map((t, n) => [L4.join + t, 'clang', 1.1, 0.4 + 0.05 * (n % 5)]), [L4.join + 1, 'sdLand', 1.2, 0.5], [L4.join + 6.4, 'bell', 0.8, 0.8],
  [L4.heart + 0.95, 'thunder', 1.4, 0.9], [L4.heart + 0.95, 'bell', 1.4, 0.7], [L4.wake + 0.1, 'ready', 1, 0.6], [L4.wake + 0.6, 'clang', 1.2, 0.9], [L4.stand, 'sdLand', 1.4, 0.5], [L4.stand + 0.4, 'cheers', 0.9, 1],
  [L4.foe + 1.3, 'sdRoar', 2, 0.35], [L4.foe + 1.3, 'scream', 1.3, 0.3], [L4.lash + 0.4, 'sdRumble', 1, 0.6], [L4.lash + 1.38, 'clang', 1.8, 0.35], [L4.lash + 1.4, 'sdCrash', 1.4, 0.6], [L4.cut + 0.6, 'flood', 1, 1.8], [L4.cut + 0.84, 'splat', 1.8, 0.5], [L4.cut + 0.95, 'scream', 1.2, 0.35],
  [L4.spit + 0.6, 'sdRumble', 1.2, 0.8], [L4.spit + 1.05, 'flood', 1.6, 0.8], [L4.fire + 0.85, 'grenade', 1.2, 0.6], [L4.fire + 0.9, 'fizzing', 1.6, 0.7], [L4.fire + 1.2, 'scream', 1.2, 0.33], [L4.bite + 0.3, 'sdRumble', 1.4, 0.5], [L4.bite + 1.4, 'sdRoar', 1.8, 0.4], [L4.last + 0.44, 'sdCrash', 2, 0.4], [L4.last + 0.46, 'splat', 2, 0.35], [L4.last + 0.7, 'scream', 1.6, 0.25],
];
const [_a, _b, _d, _p, _s, _up] = [V(), V(), V(), V(), V(), V(0, 1, 0)];
const [_m, _q] = [new THREE.Matrix4(), new THREE.Quaternion()];
