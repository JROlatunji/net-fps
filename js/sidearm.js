// Jamal's rifle (guns.js has the rules): what the cake makes of his champagne. The neck of the bottle's the barrel, foil and all, with its label on the side; the rest's purple, ivory and gold, like
// what he's got on (regalia.js). makeGun is the rifle, for his hand in ceremony.js; Sidearm's it in front of you, with your own arms round it: up it comes, it hangs there and breathes, swings as
// you walk, goes down across you at a run, and kicks. Claude's design, NOT approved.
import * as THREE from 'three';
import { CRYSTAL, DEEP, FOIL, Forge, GLOW, GOLD, GREEN, LABEL, PURPLE, RUBBER, SILVER, TRIM, WEAVE, along, forged } from './forge.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
export const TIP = -0.985; // (where the end of it is: forwards is -z)
const down = (x, y) => new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(x, y, 0); // (up a loft's along the barrel; and up is still up)

let cut = null;
function shapes() {
  if (cut) return cut;
  const f = new Forge();
  // the bottle's neck
  f.on(0, down(0, 0.012)).loft([[0.5, 0.074, 0.074, 0, 0, GREEN], [0.66, 0.074, 0.074, 0, 0, GREEN], [0.78, 0.042, 0.042, 0, 0, FOIL], [0.93, 0.036, 0.036, 0, 0, GOLD], [0.94, 0.05, 0.05, 0, 0, GOLD], [0.972, 0.05, 0.05]], 8, GREEN);
  // round it: ivory over purple, with vents down the side
  f.on(0).block(-0.105, -0.005, [0.05, 0.14, 0, -0.5], [0.074, 0.16, 0, -0.5], PURPLE).block(-0.005, 0.066, [0.074, 0.125, 0, -0.475], [0.05, 0.1, 0, -0.46], SILVER, SILVER, PURPLE);
  for (const y of [-0.095, 0.1]) f.box(0, y, -0.625, 0.03, 0.022, 0.03, GOLD);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) f.box(0.072 * s, -0.03, -0.4 - i * 0.062, 0.012, 0.045, 0.026, i % 2 ? RUBBER : CRYSTAL);
  // the middle of it: black, gold at each end, and his label
  f.block(-0.105, 0.075, [0.06, 0.18, 0, -0.2], [0.066, 0.18, 0, -0.2], DEEP, DEEP, RUBBER);
  for (const z of [-0.36, -0.045]) f.block(-0.112, 0.085, [0.068, 0.014, 0, z], [0.074, 0.014, 0, z], TRIM);
  for (const s of [-1, 1]) f.quad([0.0655 * s, -0.075, -0.2 + 0.07 * s], [0.0655 * s, -0.075, -0.2 - 0.07 * s], [0.0685 * s, 0.06, -0.2 - 0.07 * s], [0.0685 * s, 0.06, -0.2 + 0.07 * s], LABEL);
  // the handle on top, and what you look along
  for (const z of [-0.33, -0.14]) f.block(0.07, 0.135, [0.014, 0.022, 0, z], [0.012, 0.016, 0, z - 0.012], GOLD);
  f.block(0.13, 0.152, [0.02, 0.13, 0, -0.245], [0.014, 0.12, 0, -0.245], SILVER, GOLD);
  // the grip, what it's fed from (another bottle, on its side), and the butt
  f.block(-0.25, -0.1, [0.028, 0.034, 0, -0.08], [0.03, 0.045, 0, -0.12], RUBBER).block(-0.13, 0.06, [0.045, 0.1, 0, 0.09], [0.05, 0.1, 0, 0.09], PURPLE);
  // what shines: along the left of it, a glass tube, with rings round it; and the end of the barrel
  const g = new Forge();
  g.on(0, down(-0.098, 0.012)).loft([[0.07, 0.036, 0.036], [0.34, 0.036, 0.036]], 6, GLOW);
  g.on(0, down(0, 0.012)).loft([[0.955, 0.032, 0.032], [0.977, 0.032, 0.032]], 6, GLOW);
  g.on(0).box(0, 0.082, -0.245, 0.05, 0.006, 0.08, GLOW);
  f.on(0, down(-0.098, 0.012));
  for (let i = 0; i < 5; i++) f.loft([[0.06 + i * 0.066, 0.045, 0.045], [0.078 + i * 0.066, 0.045, 0.045]], 6, i % 2 ? PURPLE : GOLD);
  // the bit that jumps back
  const b = new Forge();
  b.box(0.078, 0.03, -0.2, 0.03, 0.036, 0.1, SILVER).box(0.1, 0.03, -0.17, 0.05, 0.02, 0.022, GOLD);
  // your arms: the left under the front of it, the right round the grip
  const a = new Forge();
  const arm = (hand, elbow, s) => {
    const long = hand.distanceTo(elbow);
    a.on(0, along(hand, elbow));
    a.loft([[-0.02, 0.05, 0.05], [0.05, 0.052, 0.052]], 6, WEAVE);
    for (const [y0, y1, r, sw] of [[0.04, 0.085, 0.064, SILVER], [0.085, 0.13, 0.071, PURPLE], [0.13, 0.175, 0.078, SILVER], [0.175, 0.195, 0.073, GLOW], [0.195, long * 0.62, 0.088, DEEP], [long * 0.62, long * 0.68, 0.1, TRIM], [long * 0.68, long, 0.104, PURPLE]]) a.loft([[y0, r * 0.93, r * 0.93], [y1, r, r]], 6, sw);
    a.blade([[0.02 * s, 0.13, 0.07, 0.02, 0.01], [0.04 * s, 0.24, 0.105, 0.04, 0.02], [0.08 * s, 0.42, 0.1, 0.001, 0.001]], [1, 0, 0.2], GOLD);
  };
  // (a glove: the back of the hand, a gold knuckle for each finger, and the fingers round it)
  const fist = (m) => {
    a.on(0, m).block(-0.05, 0.03, [0.05, 0.05], [0.046, 0.046], RUBBER);
    for (let i = 0; i < 4; i++) a.box(-0.036 + i * 0.024, 0.036, 0.022, 0.021, 0.03, 0.055, RUBBER, WEAVE).box(-0.036 + i * 0.024, 0.044, 0.046, 0.018, 0.022, 0.014, i === 3 ? GOLD : SILVER);
  };
  arm(V(-0.08, -0.14, -0.5), V(-0.47, -0.3, -0.06), -1), fist(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.15, -1.45, 0.45)).setPosition(-0.055, -0.12, -0.55));
  arm(V(0.03, -0.24, -0.02), V(0.2, -0.52, 0.34), 1), fist(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.2, 1.4, -0.2)).setPosition(0.022, -0.19, -0.09));
  return (cut = { body: f.geometry(false), glow: g.geometry(false), bolt: b.geometry(false), arms: a.geometry(false) });
}

export function makeGun(game, arms = false) {
  const { body, glow, bolt, arms: both } = shapes();
  const m = forged(game);
  const root = new THREE.Group();
  const lit = new THREE.MeshBasicMaterial({ map: m.map, fog: false, side: THREE.DoubleSide });
  const o = { root, body: new THREE.Mesh(body, m), glow: new THREE.Mesh(glow, lit), bolt: new THREE.Mesh(bolt, m), lit };
  root.add(o.body, o.glow, o.bolt);
  if (arms) root.add(new THREE.Mesh(both, m));
  root.traverse((q) => q.isMesh && (q.userData.shared = true, (q.frustumCulled = false)));
  return o;
}

// A burst of light, in hard pixels: n points to it, some of them longer
const stars = new Map();
export function star(n, seed = 1) {
  const key = n + ':' + seed;
  if (stars.has(key)) return stars.get(key);
  const S = 32;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const d = g.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const [u, v] = [x - 15.5, y - 15.5];
    const r = Math.hypot(u, v) / 15.5;
    const a = Math.atan2(v, u) + seed;
    const k = Math.floor(((a / (Math.PI * 2) + 2) % 1) * n);
    const arm = Math.abs(Math.cos((a * n) / 2)) ** 5 * (0.55 + 0.45 * Math.abs(Math.sin(k * 12.9 + seed * 7)));
    const q = Math.max(0, 1 - r / (0.3 + 0.7 * arm));
    const l = Math.floor(Math.min(1, q * 2.4) * 4) / 4;
    d.data.set([255 * l, 255 * l, 255 * l, 255], (y * S + x) * 4);
  }
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c);
  (t.magFilter = t.minFilter = THREE.NearestFilter), (t.generateMipmaps = false), (t.colorSpace = THREE.SRGBColorSpace);
  stars.set(key, t);
  return t;
}
export const light = (map, color) => new THREE.MeshBasicMaterial({ map, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });

const AT = V(0.25, -0.27, -0.24);
export class Sidearm {
  // weapon: game.js's group in front of the camera; layer: the one it's drawn in, over everything
  constructor(game, weapon, layer) {
    Object.assign(this, { game, weapon, on: false, up: 0, kick: 0, vel: 0, roll: 0, run: 0, shots: 0, since: 9, fall: 0 });
    this.gun = makeGun(game, true);
    this.root = this.gun.root;
    const plane = new THREE.PlaneGeometry(1, 1);
    this.flash = [star(5, 1), star(6, 2.2), star(4, 4)].map((m) => new THREE.Mesh(plane, light(m, 0xffffff)));
    this.core = new THREE.Mesh(plane, light(star(4, 0.78), 0xffffff));
    // (and out sideways along the barrel, so it isn't flat)
    this.side = [0, Math.PI / 2].map((a) => { const o = new THREE.Mesh(plane.clone().rotateY(Math.PI / 2).rotateZ(a), light(star(4, 0), 0x8af4ff)); return o; });
    for (const o of [...this.flash, this.core, ...this.side]) (o.visible = false), (o.position.z = TIP - 0.03), (o.position.y = 0.012), (o.renderOrder = 9), this.root.add(o);
    this.root.visible = false;
    weapon.add(this.root);
    this.root.traverse((o) => o.layers.set(layer));
  }
  // Every frame. c: your combat state (combat.js packCombat). True while it's out, and so nothing else in your hands is drawn
  show(c, dt, time, cam, vel) {
    const want = Boolean(c.gun) && !c.down;
    if (!want) {
      if (this.on) (this.on = this.root.visible = false), this.stowed.forEach((o) => (o.visible = true)), (this.stowed = null), (this.up = 0);
      return false;
    }
    if (!this.on) (this.on = true), (this.stowed = this.weapon.children.filter((o) => o !== this.root && o.visible)), (this.shots = c.shots ?? 0);
    for (const o of this.weapon.children) if (o !== this.root) o.visible = false;
    this.root.visible = true;
    const n = (c.shots ?? 0) - this.shots;
    this.shots = c.shots ?? 0;
    this.since += dt;
    if (n > 0) {
      this.since = 0, this.count = (this.count ?? 0) + 1;
      this.vel += 15, (this.roll = (this.count % 2 ? 1 : -1) * (0.4 + 0.6 * Math.random()));
      this.turn = Math.random() * 6;
      if (cam) cam.punch = Math.max(cam.punch ?? 0, 0.9);
    }
    // (a spring: hard back, and most of the way forward again before the next)
    for (let t = dt; t > 0; t -= 1 / 120) { const s = Math.min(t, 1 / 120); this.vel += (-420 * this.kick - 30 * this.vel) * s, (this.kick += this.vel * s); }
    this.kick = Math.max(-0.2, Math.min(1.1, this.kick));
    this.up = Math.min(1, this.up + dt / 0.55);
    const speed = Math.hypot(vel?.x ?? 0, vel?.z ?? 0);
    this.run += ((speed > 7 && this.since > 0.35 ? 1 : 0) - this.run) * (1 - Math.exp(-11 * dt));
    const go = Math.min(1, speed / 5.5);
    const [k, up, run] = [this.kick, soft(this.up), this.run];
    const step = cam?.phase ?? time * 9;
    this.root.position.set(
      AT.x + 0.006 * Math.sin(time * 1.3) + 0.012 * go * Math.cos(step) - 0.06 * run,
      AT.y + 0.005 * Math.sin(time * 2.1) - 0.012 * go * Math.abs(Math.sin(step)) - 0.42 * (1 - up) - 0.07 * run - 0.004 * k,
      AT.z + 0.105 * k + 0.1 * (1 - up),
    );
    this.root.rotation.set(0.05 + 0.095 * k - 0.9 * (1 - up) - 0.18 * run, 0.1 + 0.008 * Math.sin(time * 1.1) + 0.012 * this.roll * k + 0.62 * run, -0.06 + 0.035 * this.roll * k + 0.02 * Math.sin(time * 1.6) + 0.25 * run + 0.5 * (1 - up), 'YXZ');
    this.gun.bolt.position.z = 0.055 * clamp(1 - this.since / 0.07);
    this.gun.lit.color.setScalar(0.72 + 0.12 * Math.sin(time * 5) + 0.9 * Math.exp(-this.since * 14));
    const lit = this.since < 0.045;
    this.flash.forEach((o, i) => { o.visible = lit && i === (this.count ?? 0) % 3; if (o.visible) o.scale.setScalar(0.42 + 0.12 * Math.abs(this.roll)), (o.rotation.z = this.turn), o.material.color.set(this.count % 3 ? 0x86f2ff : 0xffd98a); });
    (this.core.visible = lit), this.core.scale.setScalar(0.2);
    for (const o of this.side) (o.visible = lit), o.scale.set(0.2, 0.2, 0.5), (o.position.z = TIP - 0.15);
    return true;
  }
  // Where the end of it looks to be, out there in the world: it's drawn by a camera of its own, so what comes out of it has to be lined up with that
  muzzle(eye, own, out) {
    this.root.updateWorldMatrix(true, false);
    out.set(0, 0.012, TIP).applyMatrix4(this.root.matrixWorld).project(own ?? eye);
    return out.set(out.x, out.y, 0.5).unproject(eye).sub(eye.position).normalize().multiplyScalar(1.05).add(eye.position);
  }
}

// What it sounds like: made here, once, a few different ones. (Claude can't hear it)
const shotsOf = new WeakMap();
export function gunSounds(ctx) {
  if (shotsOf.has(ctx)) return shotsOf.get(ctx);
  const R = ctx.sampleRate;
  const make = (long, fn) => { const b = ctx.createBuffer(1, Math.floor(long * R), R); const d = b.getChannelData(0); fn(d); let top = 0; for (const v of d) top = Math.max(top, Math.abs(v)); for (let i = 0; i < d.length; i++) d[i] = Math.tanh((d[i] / top) * 1.6) * 0.8; return b; };
  // (noise between two pitches; and a note that falls)
  const noise = (lo, hi) => { let [a, b] = [0, 0]; const [p, q] = [1 - Math.exp((-6.2832 * hi) / R), 1 - Math.exp((-6.2832 * lo) / R)]; return () => { a += p * (Math.random() * 2 - 1 - a), (b += q * (a - b)); return a - b; }; };
  const fall = (t, base, more, s) => Math.sin(6.2832 * (base * t + more * s * (1 - Math.exp(-t / s))));
  const made = {
    shot: [0.94, 1, 1.05].map((f) => make(0.34, (d) => { const [n, m] = [noise(180, 1750), noise(3200, 9200)]; for (let i = 0; i < d.length; i++) { const t = i / R; d[i] = 1.17 * fall(t, 61, 221 * f, 0.013) * Math.exp(-t * 23) + 0.6 * fall(t, 364 * f, 1800, 0.024) * Math.exp(-t * 28) + 2.2 * n() * Math.exp(-t * 31) + 1 * m() * Math.exp(-t * 71); } })),
    hit: [0.92, 1.08].map((f) => make(0.22, (d) => { const [n, m] = [noise(110, 440), noise(2300, 7000)]; for (let i = 0; i < d.length; i++) { const t = i / R; d[i] = 3 * n() * Math.exp(-t * 22) + 0.7 * m() * Math.exp(-t * 36) + 0.35 * fall(t, 90 * f, 160, 0.03) * Math.exp(-t * 26); } })),
    kill: [make(0.5, (d) => { const n = noise(60, 780); for (let i = 0; i < d.length; i++) { const t = i / R; d[i] = 0.9 * fall(t, 49, 126, 0.05) * Math.exp(-t * 9) + 1.4 * n() * Math.exp(-t * 12) + 0.22 * fall(t, 1343, 530, 0.03) * Math.exp(-t * 14); } })],
  };
  shotsOf.set(ctx, made);
  return made;
}
export function gunSound(jet, what, level, wait = 0) {
  const ctx = jet?.ready;
  if (!ctx || level < 0.02) return;
  const list = gunSounds(ctx)[what];
  const [s, g] = [ctx.createBufferSource(), ctx.createGain()];
  s.buffer = list[Math.floor(Math.random() * list.length)], (s.playbackRate.value = 0.96 + 0.08 * Math.random()), (g.gain.value = level);
  s.connect(g), g.connect(jet.out(ctx)), s.start(ctx.currentTime + wait);
}
