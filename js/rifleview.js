// Level 3's rifles, in your hands (rifles.js has the rules): the plasma auto rifle, dark with a cyan strip that glows; and the pulse rifle, pale, with the station's violet.
// Blocks, as everything else in the game is, and lit by nothing, so they read the same in the dark of the station. Each shot kicks it back, and the end of it flashes.
// game.js updateWeapon shows it in place of the bottle, on the decks. Its look is Claude's, NOT approved.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { AUTO, PULSE } from './rifles.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const AT = V(0.24, -0.27, -0.52); // (where it's held, in front of the camera: right hand, low)
const LOOK = { [AUTO]: { body: 0x2b3038, trim: 0x15181d, glow: 0x6ff4ff }, [PULSE]: { body: 0xd6dbe2, trim: 0x7d8590, glow: 0xb46cff } };

export class RifleView {
  // weapon: game.js's group, in front of the camera; layer: the one it's drawn in, over everything
  constructor(weapon, layer) {
    this.root = new THREE.Group();
    this.root.position.copy(AT);
    this.guns = { [AUTO]: makeRifle(AUTO), [PULSE]: makeRifle(PULSE) };
    for (const g of Object.values(this.guns)) this.root.add(g);
    this.flash = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    this.flash.visible = false;
    this.root.add(this.flash);
    this.root.visible = false;
    weapon.add(this.root);
    this.root.traverse((o) => o.layers.set(layer));
    Object.assign(this, { weapon, on: false, kick: 0, shots: 0, glow: 0 });
  }
  // Every frame. c: your combat state (combat.js packCombat). True while it's out (so nothing else in your hands is drawn)
  show(c, dt, time, bob = 0) {
    const want = c.gun && !c.down ? c.gun : 0;
    if (!want) {
      if (this.on) {
        this.on = false;
        this.root.visible = false;
        for (const o of this.stowed ?? []) o.visible = true;
        this.stowed = null;
      }
      return false;
    }
    if (!this.on) {
      this.on = true;
      this.stowed = this.weapon.children.filter((o) => o !== this.root && o.visible);
      this.shots = c.shots ?? 0;
    }
    for (const o of this.weapon.children) if (o !== this.root) o.visible = false;
    this.root.visible = true;
    for (const [k, g] of Object.entries(this.guns)) g.visible = Number(k) === want;
    const g = this.guns[want];
    // (a shot, or more, since the last frame: it kicks, and flashes)
    const n = (c.shots ?? 0) - this.shots;
    this.shots = c.shots ?? 0;
    this.kick *= Math.exp(-(want === AUTO ? 16 : 10) * dt);
    this.glow *= Math.exp(-18 * dt);
    if (n > 0) (this.kick = Math.min(1, this.kick + (want === AUTO ? 0.55 : 0.8))), (this.glow = 1);
    this.root.position.set(AT.x, AT.y + Math.sin(time * 1.7) * 0.004 + bob * 0.01, AT.z + 0.07 * this.kick);
    this.root.rotation.set(0.12 * this.kick, 0.06, 0);
    this.flash.visible = this.glow > 0.08;
    this.flash.position.set(0, 0.01, g.userData.tip - 0.04);
    this.flash.scale.setScalar(0.6 + 1.4 * this.glow);
    this.flash.material.color.set(LOOK[want].glow).multiplyScalar(1.5 * this.glow);
    this.flash.rotation.z = time * 30;
    g.userData.glow.color.set(LOOK[want].glow).multiplyScalar(0.8 + 0.6 * this.glow);
    return true;
  }
}

export function makeRifle(kind) {
  const L = LOOK[kind];
  const g = new THREE.Group();
  const mat = (color, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), fog: false });
  const box = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; };
  const [body, trim, glow] = [mat(L.body), mat(L.trim), mat(L.glow)];
  if (kind === AUTO) {
    // (squat and heavy: a fat body, a drum under it, a short barrel in a cage)
    box(0.1, 0.11, 0.42, 0, 0, -0.06, body);
    box(0.08, 0.1, 0.12, 0, -0.1, -0.02, trim); // the drum
    box(0.05, 0.12, 0.06, 0, -0.1, 0.12, trim); // the grip
    box(0.06, 0.06, 0.22, 0, 0.01, -0.36, trim); // the barrel
    for (const z of [-0.3, -0.38, -0.46]) box(0.085, 0.085, 0.015, 0, 0.01, z, body);
    box(0.012, 0.03, 0.34, 0.052, 0.02, -0.05, glow); // the strip down its side
    box(0.03, 0.03, 0.03, 0, 0.075, 0.04, glow); // the sight
  } else {
    // (long and clean: a slim body, a long barrel, a scope on top)
    box(0.075, 0.09, 0.5, 0, 0, -0.1, body);
    box(0.045, 0.11, 0.06, 0, -0.09, 0.1, trim); // the grip
    box(0.04, 0.12, 0.05, 0, -0.08, -0.12, trim); // what it fires from
    box(0.035, 0.035, 0.3, 0, 0.005, -0.48, trim); // the barrel
    box(0.04, 0.045, 0.16, 0, 0.075, -0.06, trim); // the scope
    box(0.02, 0.02, 0.01, 0, 0.075, -0.145, glow);
    for (const z of [-0.2, -0.26, -0.32]) box(0.08, 0.02, 0.02, 0, 0.035, z, glow); // three lights: one for each in a burst
  }
  // Gold cage, luminous chamber and a stepped rear sight.
  const gold = mat(0xf4bf60);
  for (const e of [-1,1]) {
    box(.015,.056,.32,e*.047,0,-.065,trim);
    for (let j=0;j<5;j++) box(.018,.038,.018,e*.052,0,.045-j*.042,glow).rotation.x = -.32;
    box(.015,.047,.048,e*.033,.067,.085,gold);
    box(.009,.012,.05,e*.033,.093,.085,glow);
  }
  box(.09,.014,.35,0,.052,-.07,body);
  box(.07,.058,.02,0,0,.153,trim);
  box(.045,.01,.022,0,.01,.154,glow);
  for (const z of [-.24,-.205]) box(.106,.117,.012,0,0,z,gold);
  // Four draw calls per weapon even with a full wedding party.
  const pieces = g.children.slice();
  g.clear();
  for (const material of [body, trim, glow, gold]) {
    const parts = pieces.filter(m => m.material === material).map(m => {
      m.updateMatrix();
      return m.geometry.applyMatrix4(m.matrix);
    });
    g.add(new THREE.Mesh(mergeGeometries(parts), material));
  }
  g.userData = { glow, tip: kind === AUTO ? -0.48 : -0.64 };
  g.visible = false;
  return g;
}
