// Level 3's checkpoints (the Groom, Dec 26): a small one of the holster that's on the module for experiments (opening.js buildStation). Get to one and the space magnet's plugged into
// it, and that's what pulls you back when you fall. Yours is on your own screen: whichever you got to last. When and where you come back is leapsrun.js; this is only what you see and hear.
import * as THREE from 'three';
import { castModel } from './cast.js';
import { Lines } from './fieldlines.js';
import { picture } from './lab.js';
import { Bits } from './office.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const SIZE = 0.36; // of the one on the module
const HIGH = 2.3 * SIZE; // m up it, where the magnet goes
const PLUG = 0.55; // s it takes to go in
const PULL = 0.9; // s it takes to pull you back (leapsrun.js BACK)
const FAR = 150; // m: further than that you're just there
const VIOLET = 0xa838ff;
const soft = (v) => ((v = Math.max(0, Math.min(1, v))), v * v * (3 - 2 * v));

export class Checkpoints {
  // rails: [x, y, z, yaw] of each of them
  constructor(game, to, rails) {
    Object.assign(this, { game, rails, at: 0, t: 9, mine: null });
    this.root = new THREE.Group();
    to.add(this.root);
    const body = new Bits().box(-1.5, 1.5, 0, 0.35, -1.5, 1.5, '#c9ced4').box(-0.35, 0.35, 0.3, 1.5, -0.35, 0.35, '#767d87');
    const lit = new Bits();
    for (const s of [-1, 1]) {
      body.box(s * 1.05 - 0.14, s * 1.05 + 0.14, 1.5, 3, -0.2, 0.2, '#59636c').box(s * 0.75 - 0.35, s * 0.75 + 0.35, 1.4, 1.62, -0.25, 0.25, '#59636c');
      lit.box(s * 1.05 - 0.17, s * 1.05 + 0.17, 2.9, 3.1, -0.25, 0.25, '#ffffff').box(s * 1.2 - 0.08, s * 1.2 + 0.08, 0.35, 0.5, -1.3, 1.3, '#ffffff');
    }
    this.mats = [game.lambert({ vertexColors: true, emissive: 0x20242c }), new THREE.MeshBasicMaterial({ fog: false })];
    const all = [body, lit].map((b, k) => {
      const m = new THREE.InstancedMesh(b.mesh(this.mats[0]).geometry, this.mats[k], rails.length);
      m.frustumCulled = false;
      this.root.add(m);
      return m;
    });
    this.lights = all[1];
    rails.forEach(([x, y, z, yaw], i) => {
      _m.compose(_v.set(x, y, z), _q.setFromAxisAngle(V(0, 1, 0), yaw), _s.setScalar(SIZE));
      for (const m of all) m.setMatrixAt(i, _m);
    });
    const glow = (o) => { const m = new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, ...o }); this.mats.push(m); return m; };
    // the magnet, and the light of it
    this.held = new THREE.Group();
    this.root.add(this.held);
    const model = castModel('magnet');
    if (model) {
      const o = model.scene.clone(true);
      const box = new THREE.Box3();
      o.updateMatrixWorld(true);
      o.traverse((q) => {
        if (!q.isMesh) return;
        q.userData.shared = true;
        if (/Line|Field/.test(q.name) || q.parent?.name === 'Field') return void (q.visible = false);
        this.mats.push((q.material = game.lambert({ map: q.material.map ?? null, color: q.material.color ?? 0xffffff, side: THREE.DoubleSide, emissive: 0x2a1038 })));
        box.union(new THREE.Box3().setFromObject(q));
      });
      const size = box.getSize(V(0, 0, 0));
      const k = 0.62 / Math.max(size.x, size.y, size.z);
      o.scale.multiplyScalar(k), o.position.sub(box.getCenter(V(0, 0, 0)).multiplyScalar(k));
      this.held.add(o);
    }
    // Their numbers, while he's choosing which to cut (his, Dec 27). TAKE THIS OUT once he has
    this.numbers = rails.map(([x, y, z], i) => {
      const map = picture(64, 64, (g) => {
        g.fillStyle = '#12041e', g.beginPath(), g.arc(32, 32, 31, 0, 7), g.fill();
        g.strokeStyle = '#c060ff', (g.lineWidth = 4), g.beginPath(), g.arc(32, 32, 28, 0, 7), g.stroke();
        g.fillStyle = '#ffffff', (g.font = 'bold 38px sans-serif'), (g.textAlign = 'center'), (g.textBaseline = 'middle'), g.fillText(i + 1, 32, 35);
      });
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, fog: false }));
      this.mats.push(m.material, map);
      m.position.set(x, y + 1.75, z), m.scale.setScalar(0.6);
      this.root.add(m);
      return m;
    });
    const map = (this.map = picture(32, 32, (g) => {
      const b = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      for (const [t, c] of [[0, '#ffffff'], [0.15, '#c4c4c4'], [0.45, '#383838'], [1, '#000000']]) b.addColorStop(t, c);
      (g.fillStyle = b), g.fillRect(0, 0, 32, 32);
    }));
    this.halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glow({ color: VIOLET, map }));
    this.halo.frustumCulled = false, (this.halo.userData.moves = true); // (moves: leapsview.js leaves it alone)
    this.root.add(this.halo);
    // its field: the lines the bride's magnet has round it in level 2 (his, Dec 26; fieldlines.js), and what it's got hold of you by: up to 8 of you at once
    this.field = new Lines(this.root, game, 900);
    for (const m of this.field.both) m.userData.moves = true;
    this.lines = Array.from({ length: 8 }, () => ({ t: 9 }));
    this.color();
  }
  // where the magnet goes, on one of them
  spot(n, out = V(0, 0, 0)) {
    const [x, y, z] = this.rails[n] ?? this.rails[0];
    return out.set(x, y + HIGH, z);
  }
  color() {
    this.rails.forEach((_, i) => this.lights.setColorAt(i, _c.set(VIOLET).multiplyScalar(i === this.at ? 1.6 : i < this.at ? 0.12 : 0.55)));
    this.lights.instanceColor.needsUpdate = true;
  }
  // You've got to one: in it goes
  reach(n, quietly = false, again = false) {
    if (!(n >= 0) || (n === this.at && !quietly && !again)) return;
    (this.at = n), (this.t = quietly ? 9 : 0);
    this.color();
    if (quietly) return;
    const { sound } = this.game;
    sound.sfx('clang', 0.8, PLUG * 0.8, 0.6), sound.sfx('ready', 0.6, PLUG, 0.6);
  }
  // (it's not in yet: held up over it)
  lift() {
    this.t = 0;
  }
  // Somebody's fallen. who: gives back where they are now, or null for you
  fell(n, who) {
    const o = this.lines.find((q) => q.t > PULL) ?? this.lines[0];
    Object.assign(o, { t: 0, n: n ?? this.at, who });
    if (who) return;
    this.mine = { t: 0, n: n ?? this.at, from: this.game.camera.position.clone(), turn: this.game.camera.quaternion.clone() };
    this.game.sound.sfx('sdRumble', 0.5, 0, 1.6), this.game.sound.sfx('ready', 0.4, 0.1, 0.4);
  }
  back() {
    this.mine = null;
  }
  update(time, dt) {
    const { camera } = this.game;
    this.t += dt;
    // (as big as you can read from the ledge before; and out of your way, once you're stood at it)
    for (const m of this.numbers) { const d = m.position.distanceTo(camera.position); m.visible = d < 70 && d > 1.1, m.scale.setScalar(Math.max(0.45, d * 0.075)); }
    const k = soft(this.t / PLUG);
    this.spot(this.at, this.held.position).y += 0.55 * (1 - k) + 0.012 * Math.sin(time * 2.2);
    this.held.rotation.y = (this.rails[this.at]?.[3] ?? 0) + 2.4 * (1 - k);
    this.halo.position.copy(this.held.position);
    this.halo.quaternion.copy(camera.quaternion);
    const flash = this.t > PLUG ? Math.exp(-(this.t - PLUG) * 3.5) : 0;
    const pulling = this.lines.some((o) => o.t < PULL) ? 1 : 0;
    this.halo.material.depthTest = !pulling; // (you can see what's got you, whatever's in the way)
    this.halo.scale.setScalar(1.3 + 0.15 * Math.sin(time * 3.2) + 3.2 * flash + 3 * pulling);
    this.field.begin();
    if (this.held.visible) this.knot(this.held.position, 0.42 + 0.5 * flash + 0.35 * pulling, time, Math.max(flash, 0.5 * pulling), k);
    for (const [n, o] of this.lines.entries()) {
      o.t += dt;
      const to = o.t < PULL ? (o.who ? o.who() : this.mine && _w.copy(camera.position).add(_s.set(0, -0.7, 0))) : null;
      if (to && this.spot(o.n, _v).distanceTo(_c3.set(to.x, to.y + (o.who ? 1 : 0), to.z)) < FAR) this.tie(_v, _c3, time, n, o.who ? 2 : 4);
    }
    this.field.end();
  }
  // Loops of it, out of the top of the magnet and in again at the bottom, going round and round (fieldview.js knot)
  knot(at, size, time, white, on) {
    for (let i = 0; i < 9; i++) {
      const spin = (i / 9) * Math.PI * 2 + time * 3;
      const r = size * on * (i % 2 ? 1 : 0.65);
      const spot = (t, to) => { const out = 0.06 + r * Math.sin(t) ** 1.4; return to.set(at.x + out * Math.cos(spin), at.y + Math.cos(t) * r * 1.3, at.z + out * Math.sin(spin)); };
      for (let j = 0; j < 10; j++) this.field.link(spot((j / 10) * Math.PI, _a), spot(((j + 1) / 10) * Math.PI, _b), 0.55, Lines.shade(0.5 + 0.5 * Math.sin(j - time * 20 + i), white * 0.8));
    }
  }
  // And from it to somebody: strands of it, winding round each other all the way there
  tie(from, to, time, k, strands) {
    _x.subVectors(to, from);
    const long = _x.length();
    _x.divideScalar(long || 1);
    _y.set(0, 1, 0).cross(_x);
    if (_y.lengthSq() < 0.01) _y.set(1, 0, 0);
    _y.normalize(), _z.crossVectors(_x, _y);
    const many = 34;
    for (let i = 0; i < strands; i++) {
      const spot = (t, out) => {
        const a = t * long * 0.9 - time * 9 + (i / strands) * Math.PI * 2 + k;
        const r = 0.75 * Math.sin(Math.PI * t) ** 0.6;
        return out.copy(from).addScaledVector(_x, t * long).addScaledVector(_y, Math.cos(a) * r).addScaledVector(_z, Math.sin(a) * r);
      };
      for (let j = 0; j < many; j++) this.field.link(spot(j / many, _a), spot((j + 1) / many, _b), 1.3 * (1 - 0.78 * (j / many) ** 1.5), Lines.shade(0.5 + 0.5 * Math.sin(j * 1.2 - time * 15 + i), 0.15));
    }
  }
  // After the camera's where you are: and you're on your way back to it
  reel(dt) {
    const o = this.mine;
    if (!o) return;
    if ((o.t += dt) > PULL + 0.4) return void (this.mine = null);
    const { camera } = this.game;
    const to = this.spot(o.n, _v);
    if (o.from.distanceTo(to) > FAR) return;
    const k = Math.min(1, o.t / PULL) ** 2.4;
    camera.position.copy(o.from).lerp(_s.copy(to).setY(to.y - HIGH + 1.6), k * 0.985);
    _m.lookAt(camera.position, to, camera.up);
    camera.quaternion.copy(o.turn).slerp(_q.setFromRotationMatrix(_m), soft(o.t / 0.3));
    camera.updateMatrixWorld();
  }
  dispose() {
    for (const m of [...this.mats, ...this.field.both.map((q) => q.material)]) m.dispose();
    this.map.dispose();
  }
}
const [_a, _b, _w, _x, _y, _z] = Array.from({ length: 6 }, () => V(0, 0, 0));
const [_m, _q, _v, _s, _c, _c3] = [new THREE.Matrix4(), new THREE.Quaternion(), V(0, 0, 0), V(1, 1, 1), new THREE.Color(), V(0, 0, 0)];
