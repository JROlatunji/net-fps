// Jamal's plasma rifle (guns.js has the rules; the Groom, Dec 28: “I want it to be a sci fi gun so lasers or plasma”): four prongs with the plasma held in the air between them, and purple, ivory
// and gold, like what he's got on (regalia.js). makeGun is the rifle, for his hand in ceremony.js; Sidearm's it in front of you, with your own arms round it. **The rifle's Claude's; how it moves is the other
// agent's Royal Vows scene, number for number** (royalvows.js; the Groom, Dec 28: “use the retro rifle you made but use the other agents ANIMATIONS”). Only that scene ran on a timer, and this
// runs on you: what `t` was is the game's clock, and what `age` was is how long ago you fired.
import * as THREE from 'three';
import { CRYSTAL, DEEP, Forge, GLOW, GOLD, PINK, PLASMA, PURPLE, RUBBER, SILVER, TRIM, VENT, WEAVE, along, forged } from './forge.js';
import { cos, exp, min, s, sin } from './royalvows.js'; // (how it moves)

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const TIP = -0.985; // (where the end of it is: forwards is -z)
const down = (x, y) => new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(x, y, 0); // (up a loft's along the barrel; and up is still up)

let cut = null;
function shapes() {
  if (cut) return cut;
  const f = new Forge();
  // the front of it: three prongs, one under and one either side, gold at the ends, with the plasma held between them and nothing over it, so you can see it
  f.on(0);
  for (const [x, y] of [[-1, 0], [1, 0], [0, -1]]) {
    const at = (z, r) => [x * r, 0.012 + y * r, z];
    f.blade([[...at(-0.6, 0.066), 0.03, 0.014], [...at(-0.74, 0.088), 0.032, 0.015], [...at(-0.9, 0.078), 0.022, 0.012]], [y, x, 0], SILVER, PURPLE).blade([[...at(-0.88, 0.08), 0.026, 0.017], [...at(-0.95, 0.07), 0.02, 0.014], [...at(-1.0, 0.04), 0.003, 0.003]], [y, x, 0], GOLD);
    f.box(...at(-0.74, 0.1), x ? 0.02 : 0.05, x ? 0.05 : 0.02, 0.05, GOLD);
  }
  // round it: ivory over purple, with vents down the side
  f.on(0).block(-0.105, -0.005, [0.05, 0.14, 0, -0.5], [0.074, 0.16, 0, -0.5], PURPLE).block(-0.005, 0.066, [0.074, 0.125, 0, -0.475], [0.05, 0.1, 0, -0.46], SILVER, SILVER, PURPLE);
  for (const y of [-0.095, 0.1]) f.box(0, y, -0.625, 0.03, 0.022, 0.03, GOLD);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) f.box(0.072 * s, -0.03, -0.4 - i * 0.062, 0.012, 0.045, 0.026, i % 2 ? RUBBER : CRYSTAL);
  // the middle of it: black, gold at each end, with slots down the side
  f.block(-0.105, 0.075, [0.06, 0.18, 0, -0.2], [0.066, 0.18, 0, -0.2], DEEP, DEEP, RUBBER);
  for (const z of [-0.36, -0.045]) f.block(-0.112, 0.085, [0.068, 0.014, 0, z], [0.074, 0.014, 0, z], TRIM);
  for (const s of [-1, 1]) f.quad([0.0655 * s, -0.075, -0.2 + 0.07 * s], [0.0655 * s, -0.075, -0.2 - 0.07 * s], [0.0685 * s, 0.06, -0.2 - 0.07 * s], [0.0685 * s, 0.06, -0.2 + 0.07 * s], VENT);
  // the handle on top, and what you look along
  for (const z of [-0.33, -0.14]) f.block(0.07, 0.135, [0.014, 0.022, 0, z], [0.012, 0.016, 0, z - 0.012], GOLD);
  f.block(0.13, 0.152, [0.02, 0.13, 0, -0.245], [0.014, 0.12, 0, -0.245], SILVER, GOLD);
  // the grip, and the butt
  f.block(-0.25, -0.1, [0.028, 0.034, 0, -0.08], [0.03, 0.045, 0, -0.12], RUBBER).block(-0.13, 0.06, [0.045, 0.1, 0, 0.09], [0.05, 0.1, 0, 0.09], PURPLE);
  // what shines: along the left of it, a glass tube, with rings round it; and the plasma, between the prongs
  const g = new Forge();
  g.on(0, down(-0.098, 0.012)).loft([[0.07, 0.036, 0.036], [0.34, 0.036, 0.036]], 6, GLOW);
  g.on(0, down(0, 0.014)).loft([[0.6, 0.03, 0.03, 0, 0, PLASMA], [0.68, 0.052, 0.052, 0, 0, PLASMA], [0.8, 0.044, 0.044, 0, 0, PLASMA], [0.9, 0.012, 0.012]], 6, PLASMA);
  g.on(0, down(0, 0.014)).loft([[0.9, 0.004, 0.004, 0, 0, PINK], [0.935, 0.034, 0.034, 0, 0, PINK], [0.975, 0.003, 0.003]], 4, PINK);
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

export class Sidearm {
  // weapon: game.js's group in front of the camera; layer: the one it's drawn in, over everything
  constructor(game, weapon, layer) {
    Object.assign(this, { game, weapon, on: false, up: 0, shots: 0, age: 9 });
    this.root = new THREE.Group();
    // (what moves; and in it the rifle, a bit further off than theirs was, or its own handle's in the way of the barrel)
    this.gun = new THREE.Group();
    const { root, lit } = makeGun(game, true);
    this.lit = lit;
    root.position.set(0.013, -0.056, -0.157), this.gun.add(root);
    this.flash = new THREE.PointLight(0x73edff, 0, 2);
    this.flash.position.z = -1;
    this.gun.add(this.flash);
    this.root.add(this.gun);
    this.root.visible = false;
    weapon.add(this.root);
    this.root.traverse((o) => ((o.frustumCulled = false), o.layers.set(layer)));
  }
  get kick() {
    return exp(-this.age * 22);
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
    this.age += dt;
    if ((c.shots ?? 0) !== this.shots) this.age = 0;
    this.shots = c.shots ?? 0;
    this.up += dt;
    const { gun, kick } = this;
    gun.position.set(0.237 + 0.009 * sin(9 * t), -0.214 + 0.009 * cos(11 * t) - 0.17 * (1 - s(0, 0.6, this.up)), -0.083 + 0.046 * kick);
    gun.rotation.set(0.076 + 0.066 * kick, 0.112 + 0.009 * sin(7 * t), -0.075 + 0.032 * sin(6 * t));
    this.flash.intensity = 0.46 * kick;
    this.lit.color.setScalar(0.62 + 0.38 * min(1, this.age / 0.22) + 1.2 * kick); // (it's spent, and fills up again)
    return true;
  }
  // And the camera with it, once it's where it's going to be. going: 0 to 1, how fast you're moving
  view(cam, t, going) {
    const { kick } = this;
    cam.rotateX(0.021 * kick), cam.rotateZ(0.017 * going * sin(6 * t) + 0.009 * kick);
    const wide = cam.aspect < 1.2 ? 14 : 0; // (a phone held upright)
    cam.fov = 62 + wide + 6 * s(0, 0.62, 0.62 - this.up) + 1.1 * kick;
    cam.updateProjectionMatrix(), cam.updateMatrixWorld(true);
  }
  // Where the end of it is, out there in the world: it's drawn by a camera of its own, so what comes out of it has to be lined up with that
  muzzle(eye, own, out) {
    out.set(0.013, 0.012 - 0.056, TIP - 0.157).applyMatrix4(this.gun.matrixWorld).project(own ?? eye);
    return out.set(out.x, out.y, 0.5).unproject(eye).sub(eye.position).normalize().multiplyScalar(1).add(eye.position);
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
    // (plasma: a note that drops right down, two of them not quite together, with a thump under it and a hiss after)
    shot: [0.94, 1, 1.06].map((f) => make(0.36, (d) => { const [n, m] = [noise(180, 1300), noise(2600, 8200)]; for (let i = 0; i < d.length; i++) { const t = i / R; const saw = Math.tanh(2.4 * fall(t, 150 * f, 1750, 0.055)) + Math.tanh(2.4 * fall(t, 157 * f, 1690, 0.06)); d[i] = 0.5 * saw * Math.exp(-t * 13) * (0.8 + 0.2 * Math.sin(t * 420)) + 1.1 * fall(t, 55, 190, 0.02) * Math.exp(-t * 18) + 1 * n() * Math.exp(-t * 36) + 0.4 * m() * Math.exp(-t * 15); } })),
    hit: [0.92, 1.08].map((f) => make(0.32, (d) => { const [n, m] = [noise(140, 700), noise(2600, 8000)]; for (let i = 0; i < d.length; i++) { const t = i / R; d[i] = 2.2 * n() * Math.exp(-t * 22) + 0.9 * m() * Math.exp(-t * 13) * (0.6 + 0.4 * Math.sin(t * 700)) + 0.5 * fall(t, 120 * f, 900, 0.03) * Math.exp(-t * 20); } })),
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
