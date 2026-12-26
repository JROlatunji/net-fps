// The rocket, close to (level 2's end; church.js has it): the rocks behind the church, the pad, the rocket, and where it goes. The room inside it
// is rocketbay.js, and the launch is liftoff.js. The one you see from the train (lab.js) is this one a long way off.

import * as THREE from 'three';
import { BRIDE, GLASS, PAD, UP } from './level2.js';
import { Bits } from './office.js';
import { castModel } from './cast.js';
import { Bay } from './rocketbay.js';
import { Liftoff } from './liftoff.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
export const SPACE = V(0, 4000, 0); // where space is
const EARTH = 150;

export class Rocket {
  constructor(church) {
    this.game = church.game;
    this.lab = church.lab;
    seed = 11;
    this.ground = new THREE.Group();
    this.ship = new THREE.Group();
    this.space = new THREE.Group();
    church.lab.root.add(this.ground, this.ship, this.space);
    this.paint = this.game.lambert({ vertexColors: true, side: THREE.DoubleSide });
    this.buildGround(church);
    this.body = this.build();
    this.ship.add(this.body);
    this.bay = new Bay(church, this.body);
    this.ship.position.set(PAD.x, UP, PAD.z);
    this.buildSpace();
    const puff = (color) => new THREE.MeshBasicMaterial({ map: this.lab.puff, color, transparent: true, opacity: 0.5, depthWrite: false, fog: false });
    this.steam = Array.from({ length: 60 }, (_, n) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), puff(n % 3 ? 0xe8e4e0 : 0xffd2a0));
      m.visible = false; // (till there's somewhere for it to be: update)
      this.ground.add(m);
      return m;
    });
    this.liftoff = new Liftoff(this);
  }

  buildGround(church) {
    const b = new Bits();
    church.slab('wardfloor', PAD.x0 - 1, PAD.x1 + 1, UP - 0.08, UP - 0.02, PAD.z - 6, BRIDE.z0 - 0.9, 3, this.ground);
    // rocks, either side and round the back, wet and black
    const rock = (x, y, z, r) => {
      const g = new THREE.IcosahedronGeometry(r, 0);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const k = 0.8 + 0.35 * Math.abs(Math.sin(p.getX(i) * 5.1 + p.getY(i) * 3.7 + p.getZ(i) * 4.3 + x));
        p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 1.1, p.getZ(i) * k);
      }
      b.add(g.translate(x, y, z), ['#2c3238', '#363d44', '#252a30'][Math.floor(rnd() * 3)]);
    };
    for (let z = BRIDE.z0 - 3; z > PAD.z - 8; z -= 2.6) for (const s of [-1, 1]) for (let k = 0; k < 2; k++) rock(GLASS + s * (8.4 + k * 3.4 + rnd()), UP + 0.2 - k * 1.1, z + rnd(), 1.8 + rnd() * 1.4 + k);
    for (let k = 0; k < 9; k++) rock(GLASS - 11 + k * 2.8, UP - 0.5, PAD.z - 9 - rnd() * 2, 2.4 + rnd());
    // the way to it: lamps, and stripes on the ground
    for (let z = -289.3; z > PAD.bay.z1 + 1; z -= 5) for (const s of [-1, 1]) b.box(GLASS + s * 5 - 0.07, GLASS + s * 5 + 0.07, UP, UP + 1.1, z - 0.07, z + 0.07, '#59636c');
    for (let k = 0; k < 14; k++) b.box(GLASS - 3.5 + k * 0.5, GLASS - 3 + k * 0.5, UP - 0.02, UP + 0.015, PAD.bay.z1 + 0.8, PAD.bay.z1 + 1.3, k % 2 ? '#14171a' : '#d9a81e');
    // the tower, and its arms
    const iron = '#59636c';
    const [tx, tz] = [PAD.x + 9.5, PAD.z - 3];
    for (const x of [-1.6, 1.6]) for (const z of [-1.6, 1.6]) b.bar(V(tx + x, UP - 1, tz + z), V(tx + x, UP + 40, tz + z), 0.17, iron);
    for (let y = 0; y < 40; y += 4) for (const [p, q] of [[[-1.6, -1.6], [1.6, -1.6]], [[1.6, -1.6], [1.6, 1.6]], [[1.6, 1.6], [-1.6, 1.6]], [[-1.6, 1.6], [-1.6, -1.6]]]) b.bar(V(tx + p[0], UP + y, tz + p[1]), V(tx + q[0], UP + y + 4, tz + q[1]), 0.09, '#4b545c').bar(V(tx + p[0], UP + y + 4, tz + p[1]), V(tx + q[0], UP + y + 4, tz + q[1]), 0.12, iron);
    // (the arms are on hinges, and swing out of its way)
    this.arms = [14, 25, 33].map((y) => {
      const m = new Bits().box(PAD.x + 3.6 - tx, -1.6, 0, 0.6, -0.6, 0.6, '#8c4a32').box(PAD.x + 3.45 - tx, PAD.x + 4.1 - tx, -0.35, 0.95, -0.85, 0.85, '#6a3f2f').mesh(this.paint);
      m.position.set(tx, UP + y, tz);
      this.ground.add(m);
      return m;
    });
    const lit = new Bits();
    for (let z = -289.3; z > PAD.bay.z1 + 1; z -= 5) for (const s of [-1, 1]) lit.add(new THREE.OctahedronGeometry(0.16, 0).translate(GLASS + s * 5, UP + 1.22, z), '#ffd9a0');
    lit.add(new THREE.OctahedronGeometry(0.4, 0).translate(tx, UP + 41, tz), '#ff3a24');
    this.ground.add(b.mesh(this.paint), lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })));
  }

  // Its middle at 0, its feet on the floor, its bay open to +Z
  build() {
    const g = new THREE.Group();
    const [b, lit] = [new Bits(), new Bits()];
    const [white, black, red] = ['#e6eaec', '#2b2f33', '#b8323a'];
    const B = PAD.bay;
    const w = (B.x1 - B.x0) / 2;
    const R = 4.3;
    const gap = Math.asin((w + 0.25) / R);
    // the bottom of it, open at the front, and round the bay
    const skirt = (r0, r1, y0, y1, color) => b.add(new THREE.CylinderGeometry(r1, r0, y1 - y0, 16, 1, true, gap, Math.PI * 2 - gap * 2).translate(0, (y0 + y1) / 2, 0), color);
    skirt(R, R, 0.1, B.h, white);
    skirt(R + 0.03, R + 0.03, 0.5, 0.9, red);
    const tube = (r0, r1, y0, y1, color, x = 0, z = 0, n = 16) => b.add(new THREE.CylinderGeometry(r1, r0, y1 - y0, n).translate(x, (y0 + y1) / 2, z), color);
    tube(R, R - 0.3, B.h, 7, white);
    tube(R - 0.28, R - 0.28, 6.4, 7.2, black);
    tube(R - 0.3, 3.5, 7.2, 9, white);
    tube(3.5, 3.5, 9, 24, white);
    for (const [y0, y1, c] of [[12, 13.6, black], [20, 20.8, red], [23, 24.1, black]]) tube(3.54, 3.54, y0, y1, c);
    tube(3.5, 2.8, 24, 26.4, black);
    tube(2.8, 2.8, 26.4, 33, white);
    tube(2.84, 2.84, 31.6, 32.2, red);
    tube(2.8, 1.7, 33, 36.6, white);
    tube(1.7, 0.2, 36.6, 40, red);
    // the boosters: each on its own, for they come off
    this.boosters = [[-5.2, -1.6], [5.2, -1.6], [-2.6, -5.2], [2.6, -5.2]].map(([x, z]) => {
      const o = new Bits();
      const t = (r0, r1, y0, y1, color) => o.add(new THREE.CylinderGeometry(r1, r0, y1 - y0, 10).translate(0, (y0 + y1) / 2, 0), color);
      t(1.35, 1.35, 1.6, 14, white), t(1.35, 0.12, 14, 17.6, red), t(1.39, 1.39, 11, 11.8, black), t(1.1, 0.7, 0.2, 1.6, black);
      const m = o.mesh(this.paint);
      m.position.set(x, 0, z);
      m.userData.at = [x, z];
      g.add(m);
      return m;
    });
    // the fins, between them: all of it outside (they used to come through the walls of the bay)
    for (const a of [2.3, 3.98]) b.add(new THREE.BoxGeometry(0.3, 6, 2.2).translate(0, 3.6, 5.3).rotateY(a), red);
    for (const y of [28, 29.6]) for (const a of [-0.5, 0, 0.5]) lit.add(new THREE.CircleGeometry(0.32, 10).translate(0, y, 2.86).rotateY(a), '#ffe2a0');
    g.add(b.mesh(this.paint), lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));
    // the bay's door, down from above
    const door = new Bits();
    door.add(new THREE.CylinderGeometry(R + 0.02, R + 0.02, B.h, 8, 1, true, -gap - 0.02, gap * 2 + 0.04).translate(0, B.h / 2, 0), white).add(new THREE.CylinderGeometry(R + 0.05, R + 0.05, 0.4, 8, 1, true, -gap - 0.02, gap * 2 + 0.04).translate(0, 0.7, 0), red);
    this.door = door.mesh(this.paint);
    g.add(this.door);
    return g;
  }

  buildSpace() {
    const s = this.space;
    s.position.copy(SPACE);
    const at = [];
    for (let k = 0; k < 900; k++) {
      const [a, y] = [rnd() * Math.PI * 2, rnd() * 2 - 1];
      const r = Math.sqrt(1 - y * y);
      at.push(Math.cos(a) * r * 330, y * 330, Math.sin(a) * r * 330);
    }
    const stars = new THREE.BufferGeometry();
    stars.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
    s.add(new THREE.Mesh(new THREE.SphereGeometry(345, 12, 8), new THREE.MeshBasicMaterial({ color: 0x04050c, side: THREE.BackSide, fog: false })));
    s.add(new THREE.Points(stars, (this.stars = new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false }))));
    // home: sea, land, cloud, and the edge of the air
    const c = Object.assign(document.createElement('canvas'), { width: 512, height: 256 });
    const g = c.getContext('2d');
    g.fillStyle = '#1c4a86';
    g.fillRect(0, 0, 512, 256);
    for (let k = 0; k < 26; k++) {
      const [x, y] = [rnd() * 512, 24 + rnd() * 208];
      for (let q = 0; q < 70; q++) (g.fillStyle = ['#3f7a3a', '#4c7f3c', '#5a8a42', '#8a7a4a'][q % 4]), g.fillRect(x + (rnd() + rnd() - 1) * 46, y + (rnd() + rnd() - 1) * 26, 3 + rnd() * 11, 2 + rnd() * 6);
    }
    for (let k = 0; k < 60; k++) {
      const [x, y] = [rnd() * 512, rnd() * 256];
      for (let q = 0; q < 16; q++) (g.fillStyle = `rgba(240,246,255,${0.25 + rnd() * 0.5})`), g.fillRect(x + (rnd() + rnd() - 1) * 34, y + (rnd() + rnd() - 1) * 7, 4 + rnd() * 15, 1 + rnd() * 2);
    }
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.magFilter = map.minFilter = THREE.NearestFilter;
    this.earth = new THREE.Mesh(new THREE.SphereGeometry(EARTH, 28, 18), new THREE.MeshBasicMaterial({ map, fog: false }));
    this.earth.position.set(40, -178, -120);
    const air = (this.halo = new THREE.Mesh(new THREE.SphereGeometry(EARTH + 3, 28, 18), new THREE.MeshBasicMaterial({ color: 0x6ab4ff, transparent: true, opacity: 0.2, side: THREE.BackSide, depthWrite: false, fog: false })));
    air.position.copy(this.earth.position);
    s.add(this.earth, air);
    // and what this has all been about: a cake's size, next to a rocket (the Groom, Dec 26)
    const cake = castModel('cake')?.clone(true);
    this.cake = new THREE.Group();
    if (cake) {
      cake.traverse((o) => {
        if (!o.isMesh) return;
        o.material = [o.material].flat().map((m) => new THREE.MeshBasicMaterial({ map: m.map ?? null, color: m.map ? 0xffffff : m.color, fog: false, side: THREE.DoubleSide }));
        if (o.material.length === 1) o.material = o.material[0];
        o.userData.shared = true;
      });
      const box = new THREE.Box3().setFromObject(cake);
      const size = box.getSize(V(0, 0, 0));
      cake.scale.setScalar(0.6 / Math.max(size.x, size.y, size.z));
      cake.position.copy(box.getCenter(V(0, 0, 0)).multiplyScalar(-cake.scale.x));
      this.cake.add(cake);
    }
    s.add(this.cake);
    s.visible = false;
  }

  update(act, T, time, eye, dt = 0) {
    const flying = act === 'launch';
    const near = flying || act === 'loot' || act === 'go' || eye.z < BRIDE.z0 + 2;
    this.ground.visible = this.ship.visible = near;
    this.space.visible = false;
    this.steam.forEach((m, n) => {
      // (a wisp or two, till it's lit)
      m.visible = near && !flying && n % 6 === 0;
      if (!m.visible) return;
      const t = (time * 0.16 + n / this.steam.length) % 1;
      const a = n * 2.4;
      const r = 5.6 + 3 * t;
      m.position.set(PAD.x + Math.cos(a) * r, UP + 0.6 + 3 * t * t + (n % 4), PAD.z + Math.sin(a) * r);
      m.scale.setScalar(1 + 2.4 * t);
      m.material.opacity = 0.25 * (1 - t);
      m.quaternion.copy(this.game.camera.quaternion);
    });
    this.liftoff.update(flying ? T : -1, time, dt);
  }
}
