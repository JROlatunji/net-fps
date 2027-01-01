// Your gun in front of you, and both your arms, in level 3's last fight (guns.js has the rules). Which gun, what turns on it, how it's loaded, and the gauntlet are the other agent's Wedding
// Arsenal's (arsenal.js); how it all moves with you (the kick, the sway, looking down it, the lunge) is its combat.js, number for number: `update`, `view` and `pose`. What's ours is what drives
// them: that had keys and targets of its own, and this has you, and what the host says you've fired.
import * as THREE from 'three';
import { build } from './arsenal.js';
import { PAINTS, plated, ringed } from './ringpaint.js';
import { forged } from './forge.js';
import { ARMS, KNEELER_AT, along, fan, faceOf, stepTrigger } from './guns.js';
import { rayWall } from './geo.js';
import { Shield } from './shield.js';
import { drawn, join, movers, under } from './whittle.js';

const { PI, sin, cos, exp, min, max } = Math;
const clamp = (x, l = 0, h = 1) => min(h, max(l, x));
const ease = (x, a, b) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const damp = (x, y, s, d) => x + (y - x) * (1 - exp(-s * d));
export const HEAVY = [2, 3, 7, 8, 10, 12];

// One of them, whole: `set` puts it as it is just now. pose(root): puts all of it, and gives the rest of how you're stood (combat.js pose); t: s; k: how hard it's just kicked, 1 to 0; spent: how
// many it's fired; p: how far through loading it, 0 to 1 (1: it isn't). Gives where your left palm is, from the camera
const parts = new Map();
const REST = { age: 99, combo: 0, aspect: 1, ads: 0, gait: 0, kick: 0 };
export function makeArm(game, i) {
  const it = ringed(build(i), ARMS[i].who);
  const set = (pose, t, k, spent, p) => {
    const action = pose(it.root);
    it.root.updateMatrix();
    for (const fn of it.moving) fn(t, k, spent);
    const palm = it.animate(p, true, action);
    if (it.cork) {
      const age = (p - 0.212) * ARMS[i].reload;
      it.cork.visible = age > 0 && age < 0.63;
      it.cork.position.set(-it.L - age * 3.8, age * 4.5 - 6.1 * age ** 2, age * 0.74);
      it.cork.rotation.z = age * 11;
    }
    return palm;
  };
  // (which bits of it move is the same every time: worked out once)
  if (!parts.has(i)) {
    const still = (o) => (root) => (root.scale.setScalar(0.152), root.rotation.set(0.027 + 0.1 * (o.kick ?? 0), -PI / 2 + 0.2, -0.093, 'YXZ'), root.position.set(0.276, -0.257, -0.72 + 0.05 * (o.kick ?? 0)), { ...REST, ...o });
    const moments = [[{}, 0, 0, 0, 1], [{ kick: 1 }, 0.37, 0.6, 1, 1], [{ ads: 1 }, 1.9, 0, 2, 1], ...[0, 1, 2].flatMap((combo) => [0.06, 0.15, 0.22, 0.3, 0.45, 0.6].map((age) => [{ age, combo }, 2, 0, 2, 1])), ...Array.from({ length: 40 }, (_, n) => [{}, 0.1 * n, 0, 3, n / 40])];
    const all = under([it.root]);
    const m = movers([it.root], moments, ([o, ...q]) => set(still(o), ...q));
    parts.set(i, { which: all.map((o) => m.has(o)), geometry: plated(join([it.root], all.filter((o) => m.has(o))).geometry, ARMS[i].who) });
  }
  const { which, geometry } = parts.get(i);
  const nodes = [it.root, ...under([it.root]).filter((_, n) => which[n])];
  const mesh = drawn({ geometry, nodes }, forged(game, ARMS[i].colours, PAINTS[ARMS[i].who]?.gun));
  mesh.material.emissive.setScalar(2.1); // (there's not much light out there)
  mesh.userData.shared = true;
  return { ...it, mesh, geometry, nodes, set: (...a) => { const palm = set(...a); mesh.pose(); return palm; } };
}
// Just the gun, still, in one piece, pointing along -z: for whoever else has one (regalia.js)
const still = new Map();
export function heldArm(game, i) {
  if (!still.has(i)) {
    const it = ringed(build(i), ARMS[i].who);
    it.animate(1, false, REST);
    for (const fn of it.moving) fn(0, 0, 0);
    if (it.cork) it.cork.visible = false;
    const gone = [];
    it.root.traverse((o) => !o.visible && gone.push(o));
    for (const o of gone) o.removeFromParent();
    it.root.position.set(0, 0, 0), it.root.rotation.set(0, 0, 0), it.root.updateMatrixWorld(true);
    const geometry = plated(join([it.root], []).geometry, ARMS[i].who);
    geometry.deleteAttribute('skinIndex'), geometry.deleteAttribute('skinWeight');
    still.set(i, [geometry.rotateY(-PI / 2).scale(0.16, 0.16, 0.16), it.L * 0.16]);
  }
  const [geometry, long] = still.get(i);
  const mesh = new THREE.Mesh(geometry, forged(game, ARMS[i].colours, PAINTS[ARMS[i].who]?.gun));
  (mesh.userData.shared = mesh.userData.suit = true), (mesh.userData.tip = -long - 0.01);
  return mesh;
}

export class Sidearm {
  // weapon: game.js's group in front of the camera; layer: the one it's drawn in, over everything
  constructor(game, weapon, layer) {
    Object.assign(this, { game, weapon, layer, on: false, shots: 0, last: 1, arms: new Map(), palm: new THREE.Vector3(), trig: null });
    Object.assign(this, { t: 0, ads: 0, kick: 0, side: 0, sway: 0, tilt: 0, shake: 0, walk: 0, foot: 0, shot: -10, cast: -10, combo: 0, drawAt: -2, attack: 0, ground: true, yaw: 0, pitch: 0 });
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
  take(n) {
    if (!this.arms.has(n)) {
      const arm = makeArm(this.game, n);
      arm.mesh.layers.set(this.layer), this.root.add(arm.mesh);
      // (and what's round your arms: shield.js)
      arm.shield = new Shield(this.game, [arm.mesh], { own: true });
      for (const m of arm.shield.meshes) m.layers.set(this.layer), this.root.add(m);
      this.arms.set(n, arm);
    }
    for (const [i, a] of this.arms) (a.mesh.visible = i === n), a.shield.show(i === n);
    const [pale, light] = [new THREE.Color(0xffffff), new THREE.Color(ARMS[n].colours[4])];
    this.star.children.forEach((g, j) => (g.material.color.copy(n === 0 ? pale.set(0xfff2bb) : j % 2 ? pale : light), (g.scale.x = 0.26 + (n % 4) * 0.064 + 0.13 * sin(j * 3 + n))));
    return (this.n = n), (this.arm = this.arms.get(n));
  }

  // --- What you do ---
  // Which way you're really looking down it, with the kick: what's sent to the host, so what's in the middle of the screen's what you hit
  get kicked() {
    return this.on ? [0.013 * this.side, 0.018 * this.kick] : [0, 0];
  }
  // How far you turn for the same push of the mouse: as much less as it's closer to
  get steady() {
    return this.on ? 1 - this.ads * (this.n === 8 ? 0.5 : 0.27) : 1;
  }
  // Every step of yours, before the host's heard about it. Only for somebody who isn't the host: you hear and see your own gun at once, and what the host says about it later is only what it hit
  step(input) {
    const c = this.game.combat;
    if (!c?.gun || c.down || this.game.net?.isHost) return void (this.trig = null);
    if (this.trig && this.trig.gun !== c.gun) this.trig = null;
    const T = (this.trig ??= { gun: c.gun, am: c.am, rl: c.rl === undefined ? 0 : ARMS[c.gun - 1].reload * (1 - c.rl), ca: c.ca ?? 9, co: c.co ?? 0, landed: true, quiet: 9 });
    const busy = T.rl > 0 || T.left > 0 || T.ca < 0.7;
    // (it's been quiet long enough for the host to have caught up: what it says goes)
    if (busy || input.atk) T.quiet = 0;
    else if ((T.quiet += input.dt) > 0.6 && c.rl === undefined) T.am = c.am;
    for (const what of stepTrigger(T, input)) this.guns?.mine(what, what === 'shot' ? { g: T.gun, am: T.am, b: T.left, ends: this.guess(input, T) } : { g: T.gun, n: T.co });
  }
  // Where they'll have gone, from here
  guess(input, T) {
    const { pos, dogs } = this.game;
    const o = [pos.x, pos.y + 1.6, pos.z];
    return Array.from({ length: ARMS[T.gun - 1].pellets }, (_, n) => {
      const [y, u] = fan(n, T.fo);
      const d = along(input.yaw + y, input.pitch + u);
      let far = rayWall(...o, ...d, 44);
      for (const g of dogs.values()) {
        if (g.kind < KNEELER_AT) continue;
        const v = faceOf(g.x, g.y - 0.3, g.z, g.yaw).map((q, k) => q - o[k]);
        const t = v[0] * d[0] + v[1] * d[1] + v[2] * d[2];
        if (t > 0.4 && t < far && Math.hypot(v[0] - d[0] * t, v[1] - d[1] * t, v[2] - d[2] * t) < 0.7) far = t;
      }
      return o.map((q, k) => q + d[k] * far);
    });
  }
  // It's gone off; or it's a strike
  fired(i) {
    const heavy = HEAVY.includes(i);
    this.shot = this.t;
    this.kick = min(1.8, this.kick + (heavy ? 1.55 : 0.84));
    this.side += (Math.random() - 0.5) * 0.9;
    this.shake += heavy ? 0.44 : 0.12;
  }
  struck(combo) {
    (this.cast = this.t), (this.combo = combo);
  }

  // --- How it moves (arsenal/combat.js update, view and pose) ---
  update(dt, c, reloading) {
    const { game } = this;
    this.t += dt;
    const u = this.t - this.cast;
    this.attack = ease(u, 0.04, 0.225) - ease(u, 0.32, 0.65);
    this.focus = Boolean((this.trig ?? c).fo) && !reloading && u > 0.67; // (guns.js stepTrigger)
    // (up quick, and down again in its own time)
    this.ads = damp(this.ads, this.focus ? 1 : 0, this.focus ? 16 : 7, dt);
    this.kick *= exp(-dt * 15);
    this.side *= exp(-dt * 13);
    // (their pointer, out of how far you've turned)
    const [dy, dp] = [Math.atan2(sin(game.yaw - this.yaw), cos(game.yaw - this.yaw)), game.pitch - this.pitch];
    (this.yaw = game.yaw), (this.pitch = game.pitch);
    this.sway = clamp(this.sway - dy * 0.159, -0.055, 0.055) * exp(-dt * 9);
    this.tilt = clamp(this.tilt - dp * 0.136, -0.04, 0.04) * exp(-dt * 9);
    this.shake *= exp(-dt * 13);
    const speed = Math.hypot(game.vel.x, game.vel.z);
    if (game.onGround && !this.ground) this.shake = max(this.shake, 0.56);
    this.ground = game.onGround;
    this.walk = damp(this.walk, min(1, speed / 4) * (this.ground ? 1 : 0), 10, dt);
    this.foot += dt * speed * 2.65;
  }
  // The camera with it, once it's where it's going to be. (Your steps, up and down, are the game's own: game.js syncCamera)
  view(cam) {
    const { t, attack, shake, kick, side, ads, walk } = this;
    const m = this.game.motion ?? 1;
    cam.rotateY(0.013 * side), cam.rotateX(0.018 * kick + 0.011 * m * shake * sin(t * 147)), cam.rotateZ(m * (0.014 * shake * cos(111 * t) - 0.025 * attack));
    if (attack > 0.001) {
      const [x, y, z] = [-sin(this.game.yaw), 0, -cos(this.game.yaw)];
      const far = max(0, min(0.44, rayWall(cam.position.x, cam.position.y, cam.position.z, x, y, z, 0.8) - 0.3));
      cam.position.x += x * far * attack, (cam.position.z += z * far * attack);
    }
    const tall = cam.aspect < 1.2 ? 12 : 0; // (a phone held upright)
    cam.fov = 65 + tall - ads * (this.n === 8 ? 34 : 18) + m * (attack * 7 + walk * 2);
    cam.updateProjectionMatrix(), cam.updateMatrixWorld(true);
    // (and what's in your hands is seen the same way: it's got a camera of its own)
    const own = this.game.fpCam;
    if (own) (this.was ??= own.fov), (own.fov = cam.fov), own.updateProjectionMatrix();
  }
  back() {
    if (this.was === undefined) return;
    (this.game.fpCam.fov = this.was), this.game.fpCam.updateProjectionMatrix(), (this.was = undefined);
    this.game.resize();
  }
  pose(root) {
    const { t, walk, ads, foot, side, tilt, sway, kick, combo } = this;
    const aspect = this.game.camera.aspect;
    const u = t - this.cast,
      punch = ease(u, 0, 0.17) - ease(u, 0.38, 0.71),
      draw = 1 - ease(t - this.drawAt, 0, 0.37);
    const bob = walk * (1 - 0.8 * ads),
      s = min(1, aspect);
    root.scale.setScalar(0.152);
    root.rotation.set(
      0.027 + side * 0.045 - 0.63 * punch - 0.39 * draw + tilt,
      -PI / 2 + (0.201 - 0.177 * ads) * s + sway + 0.23 * punch,
      -0.093 + 0.071 * ads - 0.074 * kick + 0.036 * bob * sin(foot) + 0.36 * punch + 0.43 * draw,
      'YXZ',
    );
    root.position.set(
      (0.276 - 0.235 * ads + 0.021 * bob * sin(foot) + punch * 0.25) * s - sway,
      -0.257 + 0.04 * ads + 0.005 * sin(5 * t) + 0.017 * bob * cos(2 * foot) - 0.17 * punch - 0.29 * draw + tilt,
      -0.72 + 0.057 * kick - 0.09 * ads,
    );
    // (struck out of loading: down from wherever it had got to, not there at once)
    const { held } = this;
    const k = held && !this.loading ? 1 - ease(t - held.t, 0, 0.17) : 0;
    if (k > 0) root.position.addScaledVector(held.at, k), (root.rotation.x += held.turn[0] * k), (root.rotation.y += held.turn[1] * k), (root.rotation.z += held.turn[2] * k);
    this.rest = { at: root.position.clone(), turn: root.rotation.toArray() };
    return { age: u, combo, aspect: s, ads, gait: bob * sin(foot), kick };
  }

  // Every frame. c: your combat state (combat.js packCombat). True while it's out, and so nothing else in your hands is drawn
  show(c, dt) {
    const want = Boolean(c.gun) && !c.down;
    if (!want) {
      if (this.on) (this.on = this.root.visible = false), this.stowed.forEach((o) => (o.visible = true)), (this.stowed = null), (this.last = 1), this.back();
      return false;
    }
    if (!this.on) (this.on = true), (this.stowed = this.weapon.children.filter((o) => o !== this.root && o.visible)), (this.drawAt = this.t), (this.cast = -10), (this.yaw = this.game.yaw), (this.pitch = this.game.pitch);
    for (const o of this.weapon.children) if (o !== this.root) o.visible = false;
    this.root.visible = true;
    const arm = this.n === c.gun - 1 ? this.arm : this.take(c.gun - 1);
    const of = ARMS[this.n];
    // (yours, as you've got it, if you aren't the host; or run on between what the host says)
    const T = this.trig;
    const at = T ? (T.rl > 0 ? 1 - T.rl / of.reload : undefined) : c.rl;
    const p = at === undefined ? 1 : this.last < 1 && Math.abs(this.last + dt / of.reload - at) < 0.12 ? min(0.999, this.last + dt / of.reload) : at;
    if (p < 1) this.guns?.mix?.reload(this.n, p, this.last < 1 ? this.last : -1);
    this.last = p;
    (this.am = T ? T.am : c.am ?? of.holds), (this.loading = p < 1);
    this.update(dt, c, p < 1);
    const age = this.t - this.shot;
    const palm = arm.set((root) => this.pose(root), this.t, exp(-age * 20), of.holds - this.am, p);
    // (how far loading it has moved it: pose)
    if (p < 1) this.held = { t: this.t, at: arm.root.position.clone().sub(this.rest.at), turn: [arm.root.rotation.x, arm.root.rotation.y, arm.root.rotation.z].map((v, j) => v - this.rest.turn[j]) };
    if (palm) this.palm.copy(palm);
    const did = arm.shield.step(c.hp, c.maxHp, dt, this.t);
    if (did) this.guns?.shield(did);
    this.star.visible = age < 0.092;
    arm.root.localToWorld(this.star.position.set(-arm.L - 0.08, 0, 0));
    this.star.rotation.z = this.n * 0.413 + this.t * 1.5;
    this.star.scale.setScalar(0.32 * (0.46 + 1.32 * exp(-age * 20)));
    return true;
  }
  // Where the end of it is, out there in the world, and your left palm (both cameras see the same: view)
  muzzle(cam, out) {
    return cam.localToWorld(out.set(-this.arm.L - 0.08, 0, 0).applyMatrix4(this.arm.root.matrixWorld));
  }
  hand(cam, out) {
    return cam.localToWorld(out.copy(this.palm));
  }
}
