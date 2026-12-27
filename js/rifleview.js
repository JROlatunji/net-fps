// Level 3's rifles, in your hands (rifles.js has the rules, riflemesh.js what each one looks like): yours, made of what you were holding, held in the armoured hands the cake's magic gave you
// (battlesuit.js). Lit by nothing, so they read the same in the dark of the station. It sways behind where you look and bobs as you walk; each shot kicks it back and up, a little to one side,
// and the end of it flares. The pulse rifle's three lights go out one at a time through a burst. game.js updateWeapon shows it in place of the bottle, from the fight on, and kicks the camera
// with each shot. Its look, and how much it all moves, are Claude's, NOT approved.
import * as THREE from 'three';
import { AUTO } from './rifles.js';
import { rifleModel } from './riflemesh.js';
import { colours } from './battlesuit.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const AT = V(0.21, -0.235, -0.66); // (where it's held, in front of the camera: right hand, low; turned in a bit, so you see its side)
const TURN = 0.16;
const KICK = { [AUTO]: { back: 0.032, up: 0.05, side: 0.02, back_: 22, flare: 0.9 }, 2: { back: 0.06, up: 0.09, side: 0.01, back_: 13, flare: 1.4 } };
let star = null;
// (the flare at the end of it: a star of light, soft in the middle)
function flareMap() {
  if (star) return star;
  const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
  const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, a] of [[0, 1], [0.2, 0.9], [0.5, 0.25], [1, 0]]) r.addColorStop(at, `rgba(255,255,255,${a})`);
  (g.fillStyle = r), g.fillRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(255,255,255,0.8)';
  for (let k = 0; k < 4; k++) g.save(), g.translate(32, 32), g.rotate((k / 4) * Math.PI), g.beginPath(), g.moveTo(-32, 0), g.lineTo(0, -2.2), g.lineTo(32, 0), g.lineTo(0, 2.2), g.fill(), g.restore();
  return (star = new THREE.CanvasTexture(c));
}

export class RifleView {
  // weapon: game.js's group, in front of the camera; layer: the one it's drawn in, over everything
  constructor(weapon, layer) {
    this.root = new THREE.Group();
    this.root.position.copy(AT);
    this.root.visible = false;
    weapon.add(this.root);
    Object.assign(this, { weapon, layer, on: false, kick: 0, up: 0, side: 0, shots: 0, glow: 0, fired: 0, sway: V(), look: null, who: null });
    const add = () => new THREE.MeshBasicMaterial({ map: flareMap(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
    this.flare = new THREE.Group();
    this.flares = [0, 1, 2].map((k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), add()); m.rotation.set(k === 2 ? 0 : Math.PI / 2, k === 1 ? Math.PI / 2 : 0, 0); this.flare.add(m); return m; });
    this.flare.visible = false;
    this.root.add(this.flare);
  }
  // Yours, for who you are: both kinds, and your two hands
  build(char) {
    if (this.who === char) return;
    for (const g of Object.values(this.guns ?? {})) this.root.remove(g.root);
    this.hands?.removeFromParent();
    this.who = char;
    const solid = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
    const glow = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, toneMapped: false });
    this.guns = { [AUTO]: rifleModel(AUTO, char, { solid, glow, shade: 0.36 }), 2: rifleModel(2, char, { solid, glow, shade: 0.36 }) };
    for (const g of Object.values(this.guns)) this.root.add(g.root), (g.root.visible = false);
    this.hands = this.gloves(char);
    this.root.add(this.hands);
    this.root.traverse((o) => o.layers.set(this.layer));
  }
  // Your hands, in armour: the right on the grip, the left under the front of it, and your forearms going back out of sight
  gloves(char) {
    const [plate, plate2, dark, gold] = colours(char);
    const g = new THREE.Group();
    const m = (c, k = 1) => new THREE.MeshBasicMaterial({ color: c.clone().multiplyScalar(k), fog: false });
    const [P, P2, D, G] = [m(plate), m(plate2, 0.9), m(dark), m(gold)];
    const box = (w, h, d, x, y, z, mat, r = [0, 0, 0], to = g) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); o.position.set(x, y, z), o.rotation.set(...r); to.add(o); return o; };
    // (the right: round the grip, its fingers forward on the trigger guard)
    const right = new THREE.Group();
    right.position.set(0.005, -0.085, 0.05), right.rotation.set(0.25, 0, 0);
    box(0.075, 0.085, 0.09, 0, 0, 0, P, undefined, right);
    box(0.08, 0.028, 0.07, 0, 0.045, -0.005, P2, undefined, right); // (the back of the hand)
    for (let k = 0; k < 3; k++) box(0.078, 0.02, 0.022, 0, -0.02 + k * 0.022, -0.055, D, undefined, right); // its fingers
    box(0.085, 0.09, 0.03, 0, -0.005, 0.06, G, undefined, right); // the cuff
    box(0.085, 0.085, 0.32, 0.015, -0.03, 0.22, P, [0.1, -0.12, 0], right); // the forearm
    box(0.09, 0.02, 0.2, 0.015, 0.02, 0.2, D, [0.1, -0.12, 0], right);
    g.add(right);
    // (the left: under the front of it, palm up)
    const left = new THREE.Group();
    left.position.set(-0.01, -0.03, -0.22), left.rotation.set(0.15, 0.2, -0.35);
    box(0.09, 0.05, 0.1, 0, -0.025, 0, P, undefined, left);
    for (let k = 0; k < 3; k++) box(0.02, 0.07, 0.024, 0.045, 0.0, -0.035 + k * 0.03, D, undefined, left); // its fingers, round the side
    box(0.02, 0.04, 0.06, -0.05, 0.0, 0.0, P2, undefined, left); // the thumb
    box(0.1, 0.06, 0.03, 0, -0.03, 0.065, G, undefined, left);
    box(0.09, 0.085, 0.34, -0.06, -0.08, 0.23, P, [0.35, 0.45, 0], left);
    g.add(left);
    return g;
  }
  // Every frame. c: your combat state (combat.js packCombat). True while it's out (so nothing else in your hands is drawn). Then fired: how many shots since the last frame
  show(c, dt, time, bob = 0, cam = null) {
    const want = c.gun && !c.down ? c.gun : 0;
    this.fired = 0;
    if (!want) {
      if (this.on) {
        this.on = false;
        this.bloom = 0;
        this.root.visible = false;
        for (const o of this.stowed ?? []) o.visible = true;
        this.stowed = null;
      }
      return false;
    }
    this.build(c.role ?? 'groom');
    if (!this.on) {
      this.on = true;
      this.stowed = this.weapon.children.filter((o) => o !== this.root && o.visible);
      this.shots = c.shots ?? 0;
      this.look = cam ? [cam.rotation.y, cam.rotation.x] : null;
    }
    for (const o of this.weapon.children) if (o !== this.root) o.visible = false;
    this.root.visible = true;
    for (const [k, g] of Object.entries(this.guns)) g.root.visible = Number(k) === want;
    const g = this.guns[want];
    const K = KICK[want];
    // (a shot, or more, since the last frame: it kicks back and up, a bit to one side, and flares)
    const n = (c.shots ?? 0) - this.shots;
    this.shots = c.shots ?? 0;
    if (n > 0) {
      this.fired = n;
      this.kick = Math.min(1.6, this.kick + K.back * 22 * Math.min(n, 2));
      this.up = Math.min(1.6, this.up + K.up * 14 * Math.min(n, 2));
      this.side += (Math.random() - 0.5) * K.side * 30;
      this.glow = 1;
      this.bloom = Math.min(1, (this.bloom ?? 0) + (want === AUTO ? 0.22 : 0.45) * n);
      this.spin = Math.random() * Math.PI;
      this.big = K.flare * (0.8 + 0.4 * Math.random());
    }
    this.bloom = (this.bloom ?? 0) * Math.exp(-7 * dt); // (the crosshair opens out as you fire: game.js)
    const back = Math.exp(-K.back_ * dt);
    (this.kick *= back), (this.up *= Math.exp(-(K.back_ * 0.7) * dt)), (this.side *= Math.exp(-10 * dt)), (this.glow *= Math.exp(-26 * dt));
    // (it lags behind where you look, and catches up)
    if (cam) {
      const [yaw, pitch] = this.look ?? [cam.rotation.y, cam.rotation.x];
      const dy = Math.atan2(Math.sin(cam.rotation.y - yaw), Math.cos(cam.rotation.y - yaw));
      this.sway.x += (Math.max(-0.05, Math.min(0.05, -dy * 0.35)) - this.sway.x) * Math.min(1, dt * 14);
      this.sway.y += (Math.max(-0.04, Math.min(0.04, -(cam.rotation.x - pitch) * 0.35)) - this.sway.y) * Math.min(1, dt * 14);
      this.look = [cam.rotation.y, cam.rotation.x];
    }
    const breathe = Math.sin(time * 1.7) * 0.004;
    this.root.position.set(AT.x + this.sway.x + Math.sin(time * 7.3) * 0.002 * bob, AT.y + breathe + this.sway.y + bob * 0.012 - 0.012 * this.kick, AT.z + K.back * this.kick);
    this.root.rotation.set(0.03 + 0.1 * this.up + this.sway.y * 1.5, TURN + this.sway.x * 1.2 + 0.03 * this.side, 0.02 * this.side - this.sway.x * 0.6);
    // the flare
    this.flare.visible = this.glow > 0.06;
    if (this.flare.visible) {
      this.flare.position.copy(g.tip).add(_v.set(0, 0, -0.05 - 0.05 * this.glow));
      this.flare.rotation.z = this.spin;
      this.flare.scale.setScalar(0.12 + 0.26 * this.glow * this.big);
      for (const m of this.flares) m.material.color.set(g.look.glow).lerp(_c.set(0xffffff), 0.4).multiplyScalar(1.6 * this.glow);
      this.flares[2].scale.set(1, 1, 1), this.flares[0].scale.set(0.6, 2.2, 1), this.flares[1].scale.set(0.6, 2.2, 1);
    }
    g.lit.material.color.setScalar(0.85 + 0.5 * this.glow);
    // (the pulse rifle: a light for each shot of a burst, out as it goes, and back once it can fire again)
    this.since = n > 0 ? 0 : (this.since ?? 9) + dt;
    const left = c.gb > 0 ? c.gb : this.since < 0.36 ? 0 : 3;
    g.dots.forEach((d, i) => (d.visible = i < left));
    return true;
  }
}
const _v = new THREE.Vector3();
const _c = new THREE.Color();
