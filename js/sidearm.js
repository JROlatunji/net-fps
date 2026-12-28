// Your gun in front of you, and both your hands on it, in level 3's last fight (guns.js has the rules). Which gun, how it kicks, what turns on it, and how it's loaded are the other agent's
// Wedding Arsenal (arsenal.js), number for number out of its firing range; only that ran on a timer, and this runs on what you've really fired.
import * as THREE from 'three';
import { build, foley } from './arsenal.js';
import { forged } from './forge.js';
import { ARMS } from './guns.js';
import { drawn, join, movers, under } from './whittle.js';

const { PI, sin, exp } = Math;
const soft = (v) => ((v = Math.max(0, Math.min(1, v))), v * v * (3 - 2 * v));

// One of them, whole: `set` puts it as it is just now. t: s; k: how hard it's just kicked, 1 to 0; spent: how many it's fired; p: how far through loading it, 0 to 1 (1: it isn't)
const parts = new Map();
export function makeArm(game, i, aspect = 1.6) {
  const it = build(i);
  const cam = { aspect };
  const set = (t, k, spent, p) => {
    const { root } = it;
    const wide = Math.min(1, cam.aspect);
    root.scale.setScalar(0.153);
    root.rotation.set(0.025, -PI / 2 + 0.201 * wide, -0.093 - 0.055 * k, 'YXZ');
    root.position.set(0.276 * wide, -0.257 + 0.005 * sin(5 * t), -0.72 + 0.042 * k);
    for (const fn of it.moving) fn(t, k, spent);
    it.animate(p, true, cam);
    if (it.cork) {
      const age = (p - 0.212) * ARMS[i].reload;
      it.cork.visible = age > 0 && age < 0.63;
      it.cork.position.set(-it.L - age * 3.8, age * 4.5 - 6.1 * age ** 2, age * 0.74);
      it.cork.rotation.z = age * 11;
    }
  };
  // (which bits of it move is the same every time: worked out once)
  if (!parts.has(i)) {
    const moments = [[0, 0, 0, 1], [0.37, 0.6, 1, 1], [1.9, 0, 2, 1], ...Array.from({ length: 40 }, (_, n) => [0.1 * n, 0, 3, n / 40])];
    const all = under([it.root]);
    const m = movers([it.root], moments, (q) => set(...q));
    parts.set(i, { which: all.map((o) => m.has(o)), geometry: join([it.root], all.filter((o) => m.has(o))).geometry });
  }
  const { which, geometry } = parts.get(i);
  const nodes = [it.root, ...under([it.root]).filter((_, n) => which[n])];
  const mesh = drawn({ geometry, nodes }, forged(game, ARMS[i].colours));
  mesh.material.emissive.setScalar(2.1); // (there's not much light out there)
  mesh.userData.shared = true;
  return { ...it, cam, mesh, set: (...a) => (set(...a), mesh.pose()) };
}
// Just the gun, still, in one piece, pointing along -z: for whoever else has one (regalia.js)
const still = new Map();
export function heldArm(game, i) {
  if (!still.has(i)) {
    const it = build(i);
    it.animate(1, false, { aspect: 1.6 });
    for (const fn of it.moving) fn(0, 0, 0);
    if (it.cork) it.cork.visible = false;
    const gone = [];
    it.root.traverse((o) => !o.visible && gone.push(o));
    for (const o of gone) o.removeFromParent();
    it.root.position.set(0, 0, 0), it.root.rotation.set(0, 0, 0), it.root.updateMatrixWorld(true);
    const { geometry } = join([it.root], []);
    geometry.deleteAttribute('skinIndex'), geometry.deleteAttribute('skinWeight');
    still.set(i, [geometry.rotateY(-PI / 2).scale(0.16, 0.16, 0.16), it.L * 0.16]);
  }
  const [geometry, long] = still.get(i);
  const mesh = new THREE.Mesh(geometry, forged(game, ARMS[i].colours));
  (mesh.userData.shared = mesh.userData.suit = true), (mesh.userData.tip = -long - 0.01);
  return mesh;
}

export class Sidearm {
  // weapon: game.js's group in front of the camera; layer: the one it's drawn in, over everything
  constructor(game, weapon, layer) {
    Object.assign(this, { game, weapon, layer, on: false, up: 0, shots: 0, age: 9, last: 1, arms: new Map() });
    this.root = new THREE.Group();
    this.root.visible = false;
    weapon.add(this.root);
    // what comes off the end of it: ten splinters of light
    this.star = new THREE.Group();
    const one = new THREE.OctahedronGeometry(1);
    for (let j = 0; j < 10; j++) { const g = new THREE.Mesh(one, new THREE.MeshBasicMaterial({ fog: false })); g.scale.set(0.35 + 0.19 * sin(j * 6), 0.034, 0.035), (g.rotation.z = (j * PI) / 10), this.star.add(g); }
    this.root.add(this.star);
    this.root.traverse((o) => o.layers.set(layer));
  }
  get kick() {
    return exp(-this.age * 20);
  }
  take(n) {
    if (!this.arms.has(n)) {
      const arm = makeArm(this.game, n);
      arm.mesh.layers.set(this.layer), this.root.add(arm.mesh);
      this.arms.set(n, arm);
    }
    for (const [i, a] of this.arms) a.mesh.visible = i === n;
    const [pale, light] = [new THREE.Color(0xffffff), new THREE.Color(ARMS[n].colours[4])];
    this.star.children.forEach((g, j) => (g.material.color.copy(n === 0 ? pale.set(0xfff2bb) : j % 2 ? pale : light), (g.scale.x = 0.26 + (n % 4) * 0.064 + 0.13 * sin(j * 3 + n))));
    return (this.n = n), (this.arm = this.arms.get(n));
  }
  // Every frame. c: your combat state (combat.js packCombat). True while it's out, and so nothing else in your hands is drawn
  show(c, dt, t) {
    const want = Boolean(c.gun) && !c.down;
    if (!want) {
      if (this.on) (this.on = this.root.visible = false), this.stowed.forEach((o) => (o.visible = true)), (this.stowed = null), (this.up = 0);
      return false;
    }
    if (!this.on) (this.on = true), (this.stowed = this.weapon.children.filter((o) => o !== this.root && o.visible)), (this.shots = c.shots ?? 0);
    for (const o of this.weapon.children) if (o !== this.root) o.visible = false;
    this.root.visible = true;
    const arm = this.n === c.gun - 1 ? this.arm : this.take(c.gun - 1);
    const of = ARMS[this.n];
    this.age += dt;
    if ((c.shots ?? 0) !== this.shots) this.age = 0;
    this.shots = c.shots ?? 0;
    this.up += dt;
    // (loading: run on between what the host says)
    const at = c.rl;
    const p = at === undefined ? 1 : (this.p = this.last < 1 && Math.abs(this.last + dt / of.reload - at) < 0.12 ? Math.min(0.999, this.last + dt / of.reload) : at);
    const jet = this.game.scenery?.decks?.L?.jet;
    if (p < 1 && jet?.ready) foley(jet.ready, jet.out(jet.ready), this.n, p, this.last < 1 ? this.last : p - 0.01);
    this.last = p;
    arm.cam.aspect = this.game.camera.aspect;
    this.root.position.y = -0.32 * (1 - soft(this.up / 0.5));
    arm.set(t, this.kick, of.holds - (c.am ?? of.holds), p);
    this.star.visible = this.age < 0.092;
    arm.root.localToWorld(this.star.position.set(-arm.L - 0.08, 0, 0));
    this.star.rotation.z = this.n * 0.413 + t * 1.5;
    this.star.scale.setScalar(0.32 * (0.46 + 1.32 * this.kick));
    return true;
  }
  // And the camera with it, once it's where it's going to be
  view(cam) {
    cam.rotateX(0.016 * this.kick);
    const fov = 62 + (cam.aspect < 1.2 ? 14 : 0); // (a phone held upright)
    if (Math.abs(cam.fov - fov) > 0.01) (cam.fov = fov), cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);
  }
  // Where the end of it is, out there in the world: it's drawn by a camera of its own, so what comes out of it has to be lined up with that
  muzzle(eye, own, out) {
    this.root.updateWorldMatrix(true, false);
    out.set(-this.arm.L - 0.08, 0, 0).applyMatrix4(this.arm.root.matrixWorld).applyMatrix4(this.root.matrixWorld).project(own ?? eye);
    return out.set(out.x, out.y, 0.5).unproject(eye).sub(eye.position).normalize().multiplyScalar(1.2).add(eye.position);
  }
}

// What a shot sounds like, and what it hits: the range's too, out through the game's own
export function gunSound(jet, what, i, level = 1, wait = 0) {
  const audio = jet?.ready;
  if (!audio || level < 0.02) return;
  const a = audio.currentTime + wait;
  const out = jet.out(audio);
  for (let j = 0; j < 3; j++) {
    const osc = audio.createOscillator(), env = audio.createGain(), n = a + j * 0.008;
    osc.type = ['sine', 'triangle', 'sawtooth'][j];
    const freq = what === 'hit' ? 1180 : 235 + i * 19;
    osc.frequency.setValueAtTime(freq * [1, 2, 4][j], n), osc.frequency.exponentialRampToValueAtTime(54 + j * 39, n + 0.115);
    env.gain.setValueAtTime(((what === 'hit' ? 0.05 : 0.32) * level) / (j + 1), n), env.gain.exponentialRampToValueAtTime(0.0001, n + 0.21);
    osc.connect(env).connect(out), osc.start(n), osc.stop(n + 0.23);
  }
}

