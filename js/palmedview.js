// What you see through another of the wrong portals (palmed.js; the Groom, Dec 27): Ghrill's hand, with you in it; her, impossibly large, and her head coming down to you till there's nothing
// but her eye; and then all of it in pieces, going past you. Her eye's the one she's always had, the white light (his: “she already has an eye”). The rest of how it looks is Claude's, NOT approved.
import * as THREE from 'three';
import { STAGGERED, RECOVERING, WINDING } from './horde.js';
import { PALM, onPalm } from './palmed.js';
import { roar } from './roar.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const BIG = 58; // times as big as you'd make her: 300 m of her
// where her eye is, from the middle of her palm: to begin with; and at the end of it
const [FAR, NEAR] = [V(22, 74, 96), V(0, 1.75, 4.2)];
// her left arm: where it's on her; and how long each half of it is, and how thick, once she's that big
const SHOULDER = V(0.52, 3.5, 0).multiplyScalar(BIG);
const [UPPER, FORE] = [[66, 7.2], [64, 5]];
const HAND = 6;
const SHARDS = 170;
const BITS = 2.1; // s, till the last of them's past you

export class Palmed {
  constructor(look) {
    this.look = look;
    this.game = look.game;
    this.root = new THREE.Group();
    this.root.visible = false;
    look.root.add(this.root);
    const own = (m) => (look.mats.set(m.uuid, m), m);
    this.hand = look.cult.add('palm', HAND, this.root);
    this.hand.root.position.set(PALM.x, PALM.y, PALM.z), (this.hand.root.rotation.y = -1.95); // (it's her left: across in front of her, with her fingers up on one side of you, and her arm on the other)
    this.her = look.cult.add('holder', BIG, this.root);
    this.arm = [0, 1].map(() => look.cult.add('limb', 1, this.root));
    this.hand.root.updateMatrixWorld(true);
    this.wrist = V(0, -0.5, 1.72).applyMatrix4(this.hand.root.matrixWorld);
    this.face = this.her.eyes[0].position.clone().multiplyScalar(BIG);
    // (the same light, but it's going to be all you can see: so it's round, and not in squares)
    const map = look.cult.flare.clone();
    (map.magFilter = map.minFilter = THREE.LinearFilter), (map.generateMipmaps = false), (map.needsUpdate = true);
    this.her.eyes[0].material.map = map;
    look.mats.set('hereye', map);
    // whoever's in there with her: only their lights
    const p = new Float32Array(700 * 3);
    for (let i = 0; i < 700; i++) { const [a, d] = [some(i, 1) * 6.283, 90 + 230 * Math.sqrt(some(i, 2))]; p.set([PALM.x + d * Math.cos(a), PALM.y - 60 + 45 * some(i, 3) + d * 0.12, PALM.z + d * Math.sin(a)], i * 3); }
    const crowd = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3)), own(new THREE.PointsMaterial({ color: 0xbfe9ff, size: 2, sizeAttenuation: false, fog: false })));
    crowd.frustumCulled = false;
    this.root.add(crowd);
    // the pieces of it
    this.shards = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(1, 0).scale(1, 1, 0.12), own(new THREE.MeshBasicMaterial({ fog: false, side: THREE.DoubleSide })), SHARDS);
    for (let i = 0; i < SHARDS; i++) this.shards.setColorAt(i, _c.set([0x01040a, 0x061a2c, 0x18aef4, 0xdff7ff, 0x030812][i % 5]));
    (this.shards.visible = false), (this.shards.frustumCulled = false);
    look.root.add(this.shards);
    (this.gone = 9), (this.t = 0);
    for (const o of [this.root, this.shards]) o.traverse((q) => (q.userData.moves = true));
  }
  here(p) {
    return onPalm(p.x, p.y - 1.5, p.z);
  }
  react(e, mine) {
    const { sound } = this.game;
    if (!mine) return;
    if (e.what === 'palm') (this.game.pitch = 0.3), (this.look.plunge.flash = 1), sound.sfx('flood', 0.8, 0, 0.5), sound.sfx('sdRumble', 1, 0.1, 0.45);
    if (e.what === 'burst') {
      (this.gone = 0), (this.look.plunge.flash = 1), (this.game.shake = 0.6);
      sound.sfx('grenade', 1.3, 0, 0.45), sound.sfx('thunder', 1, 0.02, 0.6), sound.sfx('boxBreak', 1.1, 0, 0.6), sound.sfx('boxBreak', 0.9, 0.08, 1.4), sound.sfx('clang', 0.7, 0.05, 1.7), sound.sfx('flood', 0.8, 0.05, 1.3);
    }
  }

  // True, if you're in there
  update(time, dt) {
    const { game } = this;
    const eye = game.camera.position;
    this.pieces(dt, eye);
    const on = this.here(eye);
    if (this.root.visible !== on) (this.root.visible = on), (this.t = 0);
    if (!on) return false;
    // (whoever's eyes these are: yours, or whoever the TV's with)
    const m = (!game.obs && game.leaper?.pm ? game.leaper : null) ?? Object.values(game.lastView ?? {}).find((q) => q?.pm);
    this.t = m ? m.pt : this.t + dt;
    const k = clamp(this.t / (m?.pe ?? 10));
    // slowly, and then not slowly at all
    const s = 0.8 * ease(k * 1.04) + 0.2 * k ** 6;
    const at = _a.lerpVectors(FAR, NEAR, 1 - (1 - s) ** 1.9);
    at.x += 5 * (1 - k) * Math.sin(time * 0.5), (at.y += 3 * (1 - k) * Math.sin(time * 0.37));
    at.add(_b.set(PALM.x, PALM.y, PALM.z));
    const { root, sway } = this.her;
    root.rotation.set(0.12 + 0.5 * s, Math.PI, 0.06 * Math.sin(time * 0.4) * (1 - k), 'YXZ');
    root.position.copy(at).sub(_b.copy(this.face).applyEuler(root.rotation));
    sway.value = 0.35 * Math.sin(time * 0.8);
    this.reach(root);
    // (brighter, the nearer she gets, till it's all there is)
    this.her.eyes[0].scale.setScalar(this.her.eyes[0].userData.size * (1 + 0.04 * Math.sin(time * 7) + 1.6 * k ** 8));
    if (k > 0.94) this.look.plunge.flash = Math.max(this.look.plunge.flash, (k - 0.94) / 0.06);
    game.shake = Math.max(game.shake ?? 0, 0.3 * ease((k - 0.55) * 2.2));
    roar(game.sound, 0.25 + 0.75 * k * k, 90 + 260 * k * k);
    return true;
  }
  // Her arm, from her shoulder to your wrist of it: two halves, and the elbow wherever it has to be for that, down and out to the side
  reach(root) {
    const from = _a.copy(SHOULDER).applyEuler(root.rotation).add(root.position);
    const to = _b.copy(this.wrist);
    const d = Math.min(from.distanceTo(to), (UPPER[0] + FORE[0]) * 0.995);
    const way = _w.copy(to).sub(from).normalize();
    const along = (d * d + UPPER[0] ** 2 - FORE[0] ** 2) / (2 * d);
    const off = Math.sqrt(Math.max(0, UPPER[0] ** 2 - along * along));
    _o.set(-0.75, -0.65, 0.1).addScaledVector(way, -_o.dot(way)).normalize();
    const elbow = _l.copy(from).addScaledVector(way, along).addScaledVector(_o, off);
    for (const [o, p, q, r] of [[this.arm[0], from, elbow, UPPER[1]], [this.arm[1], elbow, to, FORE[1]]]) {
      const long = p.distanceTo(q);
      o.root.position.copy(p), o.root.quaternion.setFromUnitVectors(UP, _d.copy(q).sub(p).divideScalar(long)), o.root.scale.set(r, long, r);
    }
  }
  pieces(dt, eye) {
    if (this.gone > BITS) return void (this.shards.visible = false);
    _q.copy(this.game.camera.quaternion);
    this.gone += dt;
    this.shards.visible = true;
    const t = this.gone;
    for (let i = 0; i < SHARDS; i++) {
      // (all over what you were looking at, and out past you)
      const [a, r] = [some(i, 11) * 6.283, 0.3 + 3.4 * Math.sqrt(some(i, 12))];
      _a.set(Math.cos(a) * r * (1 + 1.5 * t), Math.sin(a) * r * (1 + 1.5 * t), -3.4 - 2.5 * some(i, 17) + 2.6 * t * (0.35 + some(i, 13))).applyQuaternion(_q).add(eye);
      _e.set(i + t * 7 * (some(i, 14) - 0.5), i * 2 + t * 9 * (some(i, 15) - 0.5), i);
      this.shards.setMatrixAt(i, _m.compose(_a, _r.setFromEuler(_e), _b.setScalar((0.2 + 0.75 * some(i, 16) ** 2) * (1 - ease((t - 1.2) / 0.9)))));
    }
    this.shards.instanceMatrix.needsUpdate = true;
  }
}
const UP = V(0, 1, 0);
const [_w, _o, _l, _d] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
const [_a, _b, _q, _r, _e, _m, _c] = [V(0, 0, 0), V(0, 0, 0), new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Euler(), new THREE.Matrix4(), new THREE.Color()];

// The Choir, when it's them who've been let out (creepers.js): one figure each, that draws it in, and throws it at you
export class ChoirMob {
  constructor(look) {
    Object.assign(this, { look, all: [], by: new Map() });
  }
  update(dogs, lost, time) {
    for (const o of this.all) o.on = false;
    for (const [id, d] of dogs) if (!(this.look.game.time - lost?.get(id) < 2)) this.put(id, d, time);
    for (const o of this.all) if (!o.on && o.id !== null) this.by.delete(o.id), (o.id = null), (o.it.root.visible = false);
  }
  put(id, d, time) {
    let o = this.by.get(id);
    if (!o) {
      o = this.all.find((q) => q.id === null);
      if (!o) this.all.push((o = { it: this.look.cult.add('chorister', 1.4, this.look.root), k: 0, kick: 0 })), o.it.root.traverse((q) => (q.userData.moves = true));
      (o.id = id), (o.k = o.kick = 0), (o.was = d.state), this.by.set(id, o);
    }
    o.on = true;
    const { root, eyes } = o.it;
    if (d.state === RECOVERING && o.was === WINDING) o.kick = 1;
    o.was = d.state;
    o.k += ((d.state === WINDING ? 1 : 0) - o.k) * 0.09, (o.kick *= 0.9);
    d.flash = Math.max(0, (d.flash ?? 0) - 0.08);
    root.visible = true;
    root.position.set(d.x, d.y + 0.05 + 0.05 * Math.sin(time * 1.4 + id) + 0.25 * o.k, d.z);
    root.rotation.set(-0.22 * o.k + 0.45 * o.kick - 0.4 * d.flash - (d.state === STAGGERED ? 0.25 : 0), d.yaw + Math.PI, 0.05 * Math.sin(time + id), 'YXZ');
    for (const e of eyes) e.scale.setScalar(e.userData.size * (0.8 + 1.2 * o.k + 1.2 * o.kick));
  }
  // where one of them was, and how it was stood
  pose(id, d) {
    const root = this.by.get(id)?.it.root;
    if (root) return root.updateMatrixWorld(), root.matrixWorld.clone();
    return new THREE.Matrix4().makeRotationY((d.yaw ?? 0) + Math.PI).scale(_b.setScalar(1.4)).setPosition(d.x, d.y, d.z);
  }
}
