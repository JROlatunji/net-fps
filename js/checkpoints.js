// Level 3's checkpoints (the Groom, Dec 26): a small one of the holster that's on the module for experiments (opening.js buildStation). Get to one and the space magnet's plugged into
// it, and that's what pulls you back when you fall. Yours is on your own screen: whichever you got to last. When and where you come back is leapsrun.js; this is only what you see and hear.
import * as THREE from 'three';
import { castModel } from './cast.js';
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
    const map = (this.map = picture(32, 32, (g) => {
      const b = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      for (const [t, c] of [[0, '#ffffff'], [0.15, '#c4c4c4'], [0.45, '#383838'], [1, '#000000']]) b.addColorStop(t, c);
      (g.fillStyle = b), g.fillRect(0, 0, 32, 32);
    }));
    this.halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glow({ color: VIOLET, map }));
    this.halo.frustumCulled = false, (this.halo.userData.moves = true); // (moves: leapsview.js leaves it alone)
    this.root.add(this.halo);
    // what it's got hold of you by: one for each of whoever's being pulled in
    const line = glow({ color: 0xb45cff, opacity: 0.8, depthTest: false });
    this.lines = Array.from({ length: 16 }, () => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 5).rotateX(Math.PI / 2).translate(0, 0, 0.5), line);
      m.visible = m.frustumCulled = false, (m.userData.moves = true);
      this.root.add(m);
      return { m, t: 9 };
    });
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
  reach(n, quietly = false) {
    if (!(n >= 0) || (n === this.at && !quietly)) return;
    (this.at = n), (this.t = quietly ? 9 : 0);
    this.color();
    if (quietly) return;
    const { sound } = this.game;
    sound.sfx('clang', 0.8, PLUG * 0.8, 0.6), sound.sfx('ready', 0.6, PLUG, 0.6);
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
    const k = soft(this.t / PLUG);
    this.spot(this.at, this.held.position).y += 0.55 * (1 - k) + 0.012 * Math.sin(time * 2.2);
    this.held.rotation.y = (this.rails[this.at]?.[3] ?? 0) + 2.4 * (1 - k);
    this.halo.position.copy(this.held.position);
    this.halo.quaternion.copy(camera.quaternion);
    const flash = this.t > PLUG ? Math.exp(-(this.t - PLUG) * 3.5) : 0;
    const pulling = this.lines.some((o) => o.t < PULL) ? 1 : 0;
    this.halo.material.depthTest = !pulling; // (you can see what's got you, whatever's in the way)
    this.halo.scale.setScalar(1.3 + 0.15 * Math.sin(time * 3.2) + 3.2 * flash + 3 * pulling);
    for (const o of this.lines) {
      o.t += dt;
      const to = o.t < PULL ? (o.who ? o.who() : this.mine && _v.copy(camera.position).add(_s.set(0, -0.5, 0))) : null;
      if ((o.m.visible = Boolean(to))) this.spot(o.n, o.m.position), o.m.lookAt(to.x, to.y, to.z), o.m.scale.set(1, 1, Math.min(FAR, o.m.position.distanceTo(_c3.set(to.x, to.y, to.z))));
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
    for (const m of this.mats) m.dispose();
    this.map.dispose();
  }
}
const [_m, _q, _v, _s, _c, _c3] = [new THREE.Matrix4(), new THREE.Quaternion(), V(0, 0, 0), V(1, 1, 1), new THREE.Color(), V(0, 0, 0)];
