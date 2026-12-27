// The room inside the rocket (rocket.js has the rest of it): what you walk into, and where you are for the launch (liftoff.js). Its middle is at 0 and
// its floor's at 0; the way in is at +Z. What's solid is PAD.bay in level2.js. Nothing in here is drawn in the same place as anything else, or it flickers.

import * as THREE from 'three';
import { PAD } from './level2.js';
import { Bits } from './office.js';
import { castModel } from './cast.js';
import { picture } from './lab.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const B = PAD.bay;
export const HALF = (B.x1 - B.x0) / 2;
export const BACK = B.z0 - PAD.z;
export const FRONT = B.z1 - PAD.z;
const TOP = B.h - 0.12; // the ceiling, clear of the bottom of what's over it
export const WINDOW = [0, 2.05]; // the porthole in the back wall: x, y

// Out of the porthole, once you're up there
const above = () => picture(64, 64, (g) => {
  g.fillStyle = '#05060f';
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = '#ffffff';
  for (let k = 0; k < 22; k++) g.fillRect((k * 37) % 64, (k * 23) % 40, 1, 1);
  for (const [r, c] of [[70, '#7cc4ff'], [68, '#2a66a8'], [66, '#1c4a86']]) {
    g.fillStyle = c;
    g.beginPath();
    g.arc(40, 108, r, 0, 7);
    g.fill();
  }
  g.fillStyle = '#4c7f3c';
  g.fillRect(24, 50, 15, 5);
  g.fillRect(29, 55, 17, 6);
  g.fillStyle = '#e8f2ff';
  g.fillRect(42, 47, 13, 2);
  g.fillRect(12, 57, 12, 2);
});

export class Bay {
  constructor(church, hull) {
    this.game = church.game;
    const g = (this.root = new THREE.Group());
    const slab = (name, x0, x1, y0, y1, z0, z1, s = 1.6) => church.slab(name, x0, x1, y0, y1, z0, z1, s, g);
    const w = HALF;
    // floor, walls and ceiling: steel, with a padded band round it
    slab('steel', -w - 0.05, w + 0.05, -0.012, 0.03, BACK, FRONT + 0.75);
    slab('steel', -w - 0.12, w + 0.12, 0, TOP + 0.08, BACK - 0.12, BACK, 2.4);
    for (const s of [-1, 1]) slab('steel', Math.min(s * w, s * (w + 0.12)), Math.max(s * w, s * (w + 0.12)), 0, TOP + 0.08, BACK, FRONT + 0.7, 2.4);
    slab('steel', -w, w, TOP, TOP + 0.08, BACK, FRONT + 0.75);
    const [b, lit] = [new Bits(), new Bits()];
    // harnesses down both walls: a pad to lean on, two straps and a buckle
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
      const z = BACK + 0.85 + k * 1.15;
      const x = (a, c) => [Math.min(s * (w - a), s * (w - c)), Math.max(s * (w - a), s * (w - c))];
      b.box(...x(0.1, 0.004), 0.35, 2.2, z - 0.36, z + 0.36, '#39434b');
      b.box(...x(0.16, 0.104), 0.95, 2.1, z - 0.24, z - 0.12, '#d9762a').box(...x(0.16, 0.104), 0.95, 2.1, z + 0.12, z + 0.24, '#d9762a');
      b.box(...x(0.18, 0.105), 0.8, 0.94, z - 0.28, z + 0.28, '#c9ced2');
    }
    // ribs, and a rail to hold on to
    for (const z of [BACK + 0.12, BACK + 1.43, BACK + 2.58, BACK + 3.73]) for (const s of [-1, 1]) b.box(Math.min(s * w, s * (w - 0.07)) + 0.001, Math.max(s * w, s * (w - 0.07)) - 0.001, 0.03, TOP, z - 0.07, z + 0.07, '#7d888e');
    for (const s of [-1, 1]) b.bar(V(s * (w - 0.3), 2.5, BACK + 0.1), V(s * (w - 0.3), 2.5, FRONT), 0.035, '#d9a81e');
    // the porthole's rim, and a net either side of it, coarse enough to see
    b.add(new THREE.TorusGeometry(0.6, 0.09, 6, 16).translate(WINDOW[0], WINDOW[1], BACK + 0.05), '#aab4ba');
    for (const s of [-1, 1]) {
      const at = (u, v) => V(s * (0.85 + u * 0.5), 0.35 + v * 0.55, BACK + 0.07);
      for (let u = 0; u < 3; u++) for (let v = 0; v < 4; v++) b.bar(at(u, v), at(u + 1, v + 1), 0.026, '#c9a56a').bar(at(u + 1, v), at(u, v + 1), 0.026, '#b08f58');
    }
    // what it's all for has a cradle in the middle of the back wall
    b.box(-0.62, 0.62, 0.03, 0.5, BACK + 0.12, BACK + 0.95, '#8a6a45').box(-0.68, 0.68, 0.5, 0.58, BACK + 0.08, BACK + 1, '#a8804f');
    for (const s of [-1, 1]) b.box(s * 0.5 - 0.06, s * 0.5 + 0.06, 0.58, 0.95, BACK + 0.42, BACK + 0.66, '#59636c');
    // the edge you step over
    for (let k = 0; k < 10; k++) b.box(-w + k * 0.52, -w + (k + 1) * 0.52, 0.031, 0.045, FRONT + 0.35, FRONT + 0.6, k % 2 ? '#14171a' : '#d9a81e');
    g.add(b.mesh(church.paint));
    // the lamps: white; and red, once they've shut you in
    for (const z of [-1.3, 0.9]) lit.box(-1.3, 1.3, TOP - 0.09, TOP - 0.02, z - 0.16, z + 0.16, '#ffffff');
    for (const s of [-1, 1]) for (const z of [BACK + 0.3, FRONT - 0.2]) lit.box(s * (w - 0.18) - 0.09, s * (w - 0.18) + 0.09, TOP - 0.3, TOP - 0.05, z - 0.09, z + 0.09, '#ffffff');
    this.lamps = lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
    g.add(this.lamps);
    this.pane = new THREE.Mesh(new THREE.CircleGeometry(0.58, 16).translate(WINDOW[0], WINDOW[1], BACK + 0.03), new THREE.MeshBasicMaterial({ color: 0x33404f, fog: false }));
    this.sky = above();
    g.add(this.pane);
    const m = castModel('magnet');
    if (m) {
      this.magnet = m.scene.clone(true);
      this.magnet.traverse((o) => {
        if (!o.isMesh) return;
        if (/Line|Field/.test(o.name) || o.parent?.name === 'Field') return void (o.visible = false);
        o.material = church.game.lambert({ map: o.material.map ?? null, color: o.material.color ?? 0xffffff, side: THREE.DoubleSide });
        o.userData.shared = true;
      });
      // (only what you can see of it: its field lines reach a long way out)
      const box = new THREE.Box3();
      this.magnet.updateMatrixWorld(true);
      this.magnet.traverse((o) => o.isMesh && o.visible && box.union(new THREE.Box3().setFromObject(o)));
      const size = box.getSize(V(0, 0, 0));
      const k = 0.95 / Math.max(size.x, size.y, size.z);
      this.magnet.scale.multiplyScalar(k);
      this.magnet.position.sub(box.getCenter(V(0, 0, 0)).multiplyScalar(k));
      this.held = new THREE.Group().add(this.magnet);
      g.add(this.held);
    }
    hull.add(g);
    this.crew = [];
  }

  // Everybody who's here, you too: made as the bay shuts, and gone when it's over
  board() {
    if (this.crew.length) return;
    const { net } = this.game;
    const all = Object.entries(net?.roster?.() ?? {}).slice(0, 16);
    // (down both sides, facing in, and then along the back)
    all.forEach(([, info], n) => {
      const a = castModel(info?.char) ?? castModel('groom');
      if (!a) return;
      const f = this.game.crewFigure(a);
      f.root.traverse((o) => (o.userData.shared = true));
      const s = n % 2 ? 1 : -1;
      const row = n >> 1;
      const at = row < 4 ? [s * (HALF - 0.62), BACK + 2 + (row % 4) * 1.15 - (row === 3 ? 4.35 : 0), -s * (Math.PI / 2 - 0.45)] : [s * (0.55 + (row - 4) * 0.45), BACK + 1.45 + (row - 4) * 0.35, 0];
      f.at = at;
      f.n = n;
      f.bones = new Map();
      f.root.traverse((o) => {
        if (o.isBone) f.bones.set(o.name.replace(/\W/g, ''), o);
        else if (o.name === 'Rage') o.visible = false; // (the Mother of the Groom's other self)
      });
      f.was = new Map();
      this.root.add(f.root);
      this.crew.push(f);
    });
  }
  ashore() {
    for (const f of this.crew) f.root.removeFromParent(), f.dispose();
    this.crew = [];
  }

  // shake: 0 to 1, how hard it's going; float: 0 to 1, how weightless you all are
  update(time, dt, { shut = false, red = 0, shake = 0, float = 0, out = null }) {
    const blink = red ? 0.35 + 0.65 * red : 1;
    this.lamps.material.color.set(red ? 0xff3020 : 0xfff2d0).multiplyScalar(blink);
    this.pane.material.color.set(out ?? (float ? 0xffffff : 0x33404f));
    const map = float ? this.sky : null;
    if (this.pane.material.map !== map) (this.pane.material.map = map), (this.pane.material.needsUpdate = true);
    if (this.held) {
      this.held.visible = shut;
      this.held.position.set(0.012 * shake * Math.sin(time * 47), 1.02 + 0.45 * float + 0.07 * float * Math.sin(time * 0.9), BACK + 0.62 + 0.5 * float);
      this.held.rotation.set(0.5 * float * Math.sin(time * 0.5), float * time * 0.5, 0.35 * float);
    }
    for (const f of this.crew) {
      const [x, z, yaw] = f.at;
      const w = f.n * 1.9;
      const j = shake * 0.022;
      // (as their clip has them, and not as we left them)
      for (const [b, q] of f.was) b.quaternion.copy(q);
      f.was.clear();
      f.update(dt);
      const up = float * (0.42 + 0.2 * Math.sin(w) + 0.13 * Math.sin(time * 0.8 + w));
      f.root.position.set(x * (1 - 0.18 * float) + j * Math.sin(time * 53 + w), 0.03 + up - 0.05 * shake + j * Math.sin(time * 71 + w), z + j * Math.sin(time * 61 + w));
      f.root.rotation.set(float * 0.4 * Math.sin(time * 0.45 + w), yaw + float * 0.35 * Math.sin(time * 0.33 + w * 2), float * 0.55 * Math.sin(time * 0.37 + w * 1.3));
      // arms and legs: out and drifting once there's no weight on them; braced, and heads thrown about, while it's going
      f.root.updateMatrixWorld(true);
      for (const [name, s] of [['L', 1], ['R', -1]]) {
        this.turn(f, 'UpperArm' + name, -0.5 * float - 0.75 * shake, s * (float * (1 + 0.25 * Math.sin(time * 0.9 + w)) + 0.25 * shake));
        this.turn(f, 'Thigh' + name, -float * (0.45 + 0.3 * Math.sin(time * 0.7 + w + s)) - 0.2 * shake, s * 0.12 * float);
        this.turn(f, 'Shin' + name, float * 0.7 + 0.3 * shake, 0);
      }
      this.turn(f, 'Head', -0.15 * float + shake * (0.12 * Math.sin(time * 23 + w) - 0.1), shake * 0.1 * Math.sin(time * 19 + w * 2));
    }
  }
  // Turn a joint about its owner's own axes: x tips it forward, z out to their left
  turn(f, name, x, z) {
    const b = f.bones.get(name);
    if (!b) return;
    // (the first turn of the frame only: a second one would keep the first's, and round and round it'd go)
    if (!f.was.has(b)) f.was.set(b, b.quaternion.clone());
    b.parent.getWorldQuaternion(_p);
    f.root.getWorldQuaternion(_r);
    _q.copy(_r).multiply(_e.setFromEuler(_u.set(x, 0, z))).multiply(_r.invert());
    b.quaternion.premultiply(_p).premultiply(_q).premultiply(_p.invert());
    b.updateMatrixWorld(true);
  }
}
const [_p, _q, _r, _e, _u] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Euler()];
