// You've won level 3's last fight. A placeholder, as he asked for it (the Groom, Dec 29: “The cake is pulled from orbit and we stand around it, celebrating”): it hauls her down on to the top of the place, and there's everybody round
// her, jumping about. The host has how long it is (gunfight.js T.won); tiersview.js asks for it; s: since you won. Everything about how it's done is Claude's, NOT approved.
import * as THREE from 'three';
import { castModel } from './cast.js';
import { guestRole } from './party.js';
import { outfit } from './party-view.js';
import { ARMS } from './guns.js';
import { dress } from './regalia.js';
import { suitUp } from './spacesuit.js';
import { Z } from './tiers.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const clean = (s) => s.replace(/\W/g, '');
export const GOT = { from: 2.6, down: 4.7, round: 5.6, end: 13 };
const AT = V(0, 4, Z(51.5)); // where she lands
const WIDE = 5.4; // m across
const [_q, _e, _m, _s, _k] = [new THREE.Quaternion(), new THREE.Euler(), new THREE.Matrix4(), V(), new THREE.Color()];

export class GotCake {
  constructor(view, cake) {
    Object.assign(this, { view, game: view.game, crew: [], was: 0 });
    this.root = new THREE.Group();
    (this.root.userData.moves = true), view.game.scene.add(this.root);
    this.cake = new THREE.Group();
    if (cake) {
      const c = cake.clone(true);
      c.traverse((o) => { (o.visible = true), o.isMesh && (o.userData = { shared: true }); });
      c.position.set(0, 0, 0), c.rotation.set(0, 0, 0), c.scale.setScalar(1), c.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(c);
      const s = WIDE / Math.max(b.max.x - b.min.x, 1e-3);
      const mid = b.getCenter(V());
      this.high = (b.max.y - b.min.y) * s;
      c.scale.setScalar(s), c.position.set(-mid.x * s, -b.min.y * s, -mid.z * s), this.cake.add(c);
    }
    this.root.add(this.cake);
    this.lights = [new THREE.HemisphereLight(0xdfe8ff, 0x6a4a70, 1.5), new THREE.DirectionalLight(0xffe3bd, 1.6)];
    this.lights[1].position.set(8, 14, 16), this.root.add(...this.lights);
    // paper, coming down on all of it
    this.paper = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.16, 0.1), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false }), 420);
    for (let n = 0; n < 420; n++) this.paper.setColorAt(n, _k.set([0xff5a8a, 0xffd75a, 0x7fe0ff, 0xb14bff, 0xffffff, 0x7dff9a][n % 6]));
    (this.paper.frustumCulled = false), (this.paper.visible = false), this.root.add(this.paper);
    this.board();
  }
  // Everybody, as they've been since the cake chose them, in a ring round her
  // (only: just the one of them, by number. Gives how many there are)
  board(only) {
    const { game } = this;
    const all = Object.values(game.net?.roster?.() ?? {}).map((o) => guestRole(o?.char)).filter((c) => ARMS.some((a) => a.who === c)).slice(0, 16);
    if (!all.length) all.push('groom');
    all.sort((a, b) => (b === 'groom') - (a === 'groom'));
    all.forEach((char, n) => {
      if (only !== undefined && n !== only) return;
      const a = castModel(char);
      if (!a) return;
      const f = game.crewFigure(a);
      f.root.traverse((o) => ((o.userData.shared = true), o.name === 'Rage' && (o.visible = false)));
      f.update(0.01), outfit(f, char);
      for (const o of [f.guest?.prop, f.basket]) if (o) o.visible = false;
      const suit = suitUp(f, game, char);
      let skin, cloth;
      f.root.traverse((o) => o.isSkinnedMesh && (o.userData.suit ? (cloth = o) : (skin ??= o)));
      const kit = suit && cloth ? dress(f, game, char) : null;
      if (kit) { (suit.hat.visible = cloth.visible = false), kit.show(true); for (const { o, p, q } of kit.pieces) o.position.copy(p), o.quaternion.copy(q); }
      const bones = {};
      const { bones: list, boneInverses } = skin.skeleton;
      const qs = boneInverses.map((m) => new THREE.Quaternion().setFromRotationMatrix(m.clone().invert()));
      list.forEach((b, i) => { const up = list.indexOf(b.parent); if (up >= 0) bones[clean(b.name)] = { b, q: qs[i], back: qs[i].clone().invert(), rest: qs[up].clone().invert().multiply(qs[i]) }; });
      f.root.traverse((o) => (o.userData.shared = true));
      // (the first of them's nearest the camera, to begin with, and the rest go off round to either side; all the way round, if there are enough of them)
      const step = Math.min(0.72, (Math.PI * 2) / all.length);
      const t = (n % 2 ? 1 : -1) * Math.ceil(n / 2) * step;
      f.root.position.set(AT.x + Math.sin(t) * (WIDE / 2 + 1.5), AT.y, AT.z + Math.cos(t) * (WIDE / 2 + 1.5));
      this.root.add(f.root), this.crew.push({ f, bones, t, n, char, kit, suit, cloth });
    });
    return all.length;
  }
  spin(o, name, x, y, z) {
    const a = o.bones[name];
    if (a) a.b.quaternion.copy(a.rest).multiply(a.back).multiply(_q.setFromEuler(_e.set(x, y, z, 'YXZ'))).multiply(a.q);
  }
  film(s, dt, time) {
    const { game } = this;
    const cam = game.camera;
    const tall = cam.aspect < 1.2;
    this.root.visible = true;
    const hear = (at, name, level, rate) => { if (this.was < at && s >= at) this.view.hear(name, level, 0, rate); };
    hear(GOT.from + 0.05, 'sdRumble', 1, 0.6), hear(GOT.down, 'sdLand', 2, 0.35), hear(GOT.down, 'thunder', 1.2, 0.5), hear(GOT.down + 0.02, 'splat', 1.5, 0.5);
    for (const t of [0.5, 0.9, 1.7, 2.3, 3.6, 4.4, 5.5]) hear(GOT.down + t, 'pop', 1.3, 0.8 + 0.4 * some(t * 10));
    for (const t of [0.6, 2.6, 4.8]) hear(GOT.down + t, 'cheers', 1.4, 1);
    this.was = s;
    // down she comes; and she sits
    const u = clamp((s - GOT.from) / (GOT.down - GOT.from));
    const after = Math.max(0, s - GOT.down);
    this.cake.position.set(AT.x, AT.y + 26 * (1 - u ** 2.2), AT.z), this.cake.rotation.set(0.12 * (1 - u), 0.5 * (s - GOT.down) * (after ? 0 : 1), 0.1 * (1 - u));
    const squash = after ? 0.16 * Math.exp(-5 * after) * Math.cos(after * 17) : 0;
    this.cake.scale.set(1 + 0.5 * squash, 1 - squash, 1 + 0.5 * squash);
    for (const o of this.crew) {
      const w = time * (5.2 + 1.5 * some(o.n, 2)) + o.n * 2.1;
      const party = soft((s - GOT.down - 0.25 - 0.4 * some(o.n, 3)) / 0.4);
      const hop = Math.max(0, Math.sin(w)) * party;
      o.f.root.position.y = AT.y + 0.42 * hop + (after < 0.4 ? 0.25 * Math.sin((after / 0.4) * Math.PI) : 0);
      // (looking up at her; and then round, to whoever's watching, and back)
      o.f.root.rotation.y = o.t + Math.PI + party * (Math.PI * soft(0.5 + 0.9 * Math.sin(time * 0.7 + o.n * 1.7)) + 0.3 * Math.sin(w * 0.5));
      const pump = 0.35 * Math.sin(w * 2 + o.n);
      this.spin(o, 'Spine', -0.12 * party + 0.12 * hop, 0.15 * Math.sin(w * 0.5) * party, 0.1 * Math.sin(w) * party), this.spin(o, 'Head', -0.5 * (1 - party) - 0.2 * party, 0, 0.14 * Math.sin(w) * party);
      for (const e of [-1, 1]) {
        const side = e > 0 ? 'L' : 'R';
        // (both arms in the air, or the one, going)
        const up = party * (o.n % 3 === 1 && e > 0 ? 0.35 : 1);
        this.spin(o, `UpperArm${side}`, -0.3 * up, 0, e * (-0.25 + (2.75 + 0.5 * pump) * up)), this.spin(o, `Forearm${side}`, -0.25 - 0.35 * up, 0, e * 0.3 * (0.5 + pump) * up);
        this.spin(o, `Thigh${side}`, -0.7 * hop * (e > 0 ? 1 : 0.6), 0, e * 0.09), this.spin(o, `Shin${side}`, 1.15 * hop * (e > 0 ? 1 : 0.7), 0, 0);
      }
    }
    this.paper.visible = after > 0.3;
    if (this.paper.visible) {
      for (let n = 0; n < 420; n++) {
        const fall = 1.3 + 0.9 * some(n, 4);
        const t = after - 0.3 - 1.2 * some(n, 5);
        const y = 11 - ((((t * fall) % 11) + 11) % 11);
        _m.compose(_s.set(AT.x + (some(n) - 0.5) * 17 + 0.4 * Math.sin(time * 2 + n), t < 0 ? -90 : AT.y + y, AT.z + (some(n, 2) - 0.5) * 15), _q.setFromEuler(_e.set(time * 4 + n, time * 3 * some(n, 6) + n, n)), V(1, 1, 1));
        this.paper.setMatrixAt(n, _m);
      }
      this.paper.instanceMatrix.needsUpdate = true;
    }
    // from low down, looking up at her coming; and then round the lot of you
    cam.up.set(0, 1, 0);
    const far = tall ? 1.55 : 1;
    if (s < GOT.round) cam.position.set(AT.x - 5.5 * far, AT.y + 1.1, AT.z + 9.5 * far), cam.lookAt(AT.x, mix(AT.y + 13, AT.y + 2.6, soft((s - GOT.from - 0.6) / 1.7)), AT.z);
    else { const a = -0.55 + 0.17 * (s - GOT.round); cam.position.set(AT.x + Math.sin(a) * 11.5 * far, AT.y + 3 + 0.22 * (s - GOT.round), AT.z + Math.cos(a) * 11.5 * far), cam.lookAt(AT.x, AT.y + 2.3, AT.z); }
    const jolt = after ? 0.5 * Math.exp(-4 * after) : 0;
    if (jolt > 0.01) cam.position.add(_s.set((Math.random() - 0.5) * jolt, (Math.random() - 0.5) * jolt, 0));
    const fov = tall ? 72 : 52;
    if (Math.abs(cam.fov - fov) > 0.05) (cam.fov = fov), cam.updateProjectionMatrix();
    void dt;
    return Math.max(clamp(1 - (s - GOT.from) / 0.25), clamp((s - GOT.end + 0.6) / 0.6));
  }
  dispose() {
    this.root.removeFromParent();
    for (const { f } of this.crew) f.dispose();
    this.paper.geometry.dispose(), this.paper.material.dispose(), this.paper.dispose();
  }
}
