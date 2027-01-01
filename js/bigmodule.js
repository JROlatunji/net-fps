// The experimental module, in level 3's last fight. It's the one you saw from the other end of the station in the opening (opening.js: a white drum with dark hoops round it, and a holster for the magnet: a base, a post,
// and two prongs with violet lights), and every checkpoint on the jumps has a small one of that holster (checkpoints.js). The same here, only bigger and souped up (all the Groom's, Jan 1; how is Claude's, NOT approved):
// coils round the drum, that come on one at a time as the magnet charges; horns either side of it; and another pair of prongs on the top, far bigger, with what it's got going across between them.
import * as THREE from 'three';
import { Bits } from './office.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const VIOLET = 0xb65cff;
const R = 9.9; // the drum: how big round, and how high up the middle of it is
const UP = 7.6;
const DEEP = 24;
const TOP = { y: UP + R, z: -5.5, s: 2 }; // the pair on the top: on the drum, so far back, and how many times as big as the opening's
export const FRONT = { y: 4, z: 0.46, s: 1.45 }; // and the one you plug it into
export const SEAT = FRONT.y + 2.3 * FRONT.s; // how high up that the magnet goes
const COILS = [-2.6, -4, -5.4, -6.8].map((z, n) => [z, 10.95 - 0.12 * n]);

const [WHITE, PALE, DARK, SEAM] = ['#f1f4f6', '#c9ced4', '#4a4f63', '#8f97a3']; // (the opening's own)
// The drum, and what's on it. From the front of it (0) back (-DEEP)
function drum(b) {
  const can = (r, z0, z1, c, y = UP, x = 0) => b.add(new THREE.CylinderGeometry(r, r, z1 - z0, 44).rotateX(Math.PI / 2).translate(x, y, (z0 + z1) / 2), c);
  can(R, -DEEP, -0.06, WHITE);
  // the hoops, and the first of them stands out round the front like a rim
  for (const [z0, z1] of [[-1.5, -0.2], [-9.4, -8.1], [-16, -14.8], [-DEEP - 0.2, -DEEP + 1.1]]) b.add(new THREE.CylinderGeometry(R + 0.42, R + 0.42, z1 - z0, 44, 1, true).rotateX(Math.PI / 2).translate(0, UP, (z0 + z1) / 2), DARK), b.add(new THREE.RingGeometry(R - 0.2, R + 0.42, 44).translate(0, UP, z1), DARK);
  b.add(new THREE.TorusGeometry(R + 0.05, 0.34, 8, 52).translate(0, UP, -0.1), '#5d6379');
  // the front: a dark plate in the middle of it, and ribs out from that to the rim; and the seams between the panels
  b.add(new THREE.CylinderGeometry(4.7, 5, 0.16, 40).rotateX(Math.PI / 2).translate(0, SEAT, -0.02), '#343a4c');
  b.add(new THREE.RingGeometry(7.3, 7.42, 48).translate(0, UP, -0.03), SEAM);
  for (let i = 0; i < 16; i++) b.add(new THREE.BoxGeometry(i % 2 ? 0.34 : 0.1, 3.9, i % 2 ? 0.24 : 0.1).translate(0, 7.7, 0).rotateZ(((i + 0.5) / 16) * 6.2832).translate(0, UP, 0), i % 2 ? DARK : SEAM);
  for (let i = 0; i < 20; i++) b.add(new THREE.BoxGeometry(0.08, 0.06, DEEP - 2).translate(0, R, -DEEP / 2).rotateZ((i / 20) * 6.2832).translate(0, UP, 0), SEAM);
  for (const e of [-1, 1]) {
    // pipes off the top of it, like the back of a hot rod; a tank down each side; and a mast
    for (let k = 0; k < 4; k++) {
      const a = e * (0.5 + 0.17 * k);
      const [x, y] = [Math.sin(a) * R, UP + Math.cos(a) * R];
      const pipe = (g, c) => b.add(g.rotateX(-0.5).rotateZ(-a).translate(x, y, -11.4), c);
      pipe(new THREE.CylinderGeometry(0.42, 0.34, 3.2, 12).translate(0, 1.4, 0), PALE), pipe(new THREE.CylinderGeometry(0.52, 0.52, 0.5, 12).translate(0, 2.9, 0), DARK);
    }
    can(1.5, -19.5, -4.5, PALE, UP - 3.4, e * (R + 1.5)), can(1.62, -5, -4.3, DARK, UP - 3.4, e * (R + 1.5));
    b.add(new THREE.CylinderGeometry(0.07, 0.12, 6, 6).translate(e * 6.4, UP + R - 0.4, -17), SEAM);
  }
}

// The holster, as it is in the opening: a base, a post, and two prongs with lights on the ends. flat: how deep the base is, if there's somebody stood in front of it
function holster(body, lit, { y, z, s }, flat = 1.5) {
  const q = (x0, x1, y0, y1, z0, z1, c, to = body) => to.box(x0 * s, x1 * s, y + y0 * s, y + y1 * s, z + z0 * s, z + z1 * s, c);
  q(-1.5, 1.5, 0, 0.35, -flat, flat, '#c9ced4'), q(-0.35, 0.35, 0.3, 1.5, -Math.min(0.35, flat), Math.min(0.35, flat), '#767d87');
  for (const e of [-1, 1]) {
    const b = (a, c, ...o) => q(e < 0 ? -c : a, e < 0 ? -a : c, ...o);
    b(0.91, 1.19, 1.5, 3, -0.2, 0.2, '#59636c'), b(0.4, 1.1, 1.4, 1.62, -0.25, 0.25, '#59636c'), b(0.88, 1.22, 2.9, 3.1, -0.24, 0.24, '#ffffff', lit);
    b(1.12, 1.28, 0.35, 0.5, -flat * 0.87, flat * 0.87, '#ffffff', lit);
    // (the souped up bits: a jacket on each prong, a light up the front of it, and a ram to hold it)
    b(0.84, 1.26, 1.9, 2.5, -0.27, 0.27, '#e8a81c'), b(1.0, 1.1, 1.66, 2.86, 0.2, 0.29, '#ffffff', lit), b(1.19, 1.42, 0.35, 1.9, -0.12, 0.12, '#8d949c');
  }
}

export class BigModule {
  // f: the front of it; keep: what's ours, to get rid of after
  constructor(game, root, f, keep) {
    Object.assign(this, { game, f, seed: 0 });
    const g = (this.root = new THREE.Group());
    root.add(g);
    const [body, lit, shell] = [new Bits(), new Bits(), new Bits()];
    drum(shell);
    holster(body, lit, FRONT, 0.3);
    holster(body, lit, TOP);
    // horns, either side of where it goes in: up off the floor, out, and in again over the top of it
    for (const e of [-1, 1]) {
      const way = [[3.3, 4.02], [3.9, 5.6], [4.1, 7.2], [3.7, 8.7], [2.9, 9.7]].map(([x, y]) => V(e * x, y, 0.34));
      for (let i = 1; i < way.length; i++) { const [a, b] = [way[i - 1], way[i]]; body.add(new THREE.BoxGeometry(0.62 - 0.08 * i, a.distanceTo(b) + 0.16, 0.5).rotateZ(Math.atan2(a.x - b.x, b.y - a.y)).translate((a.x + b.x) / 2, (a.y + b.y) / 2, 0.3), i % 2 ? '#8d949c' : '#59636c'), lit.add(new THREE.BoxGeometry(0.12, a.distanceTo(b) * 0.7, 0.08).rotateZ(Math.atan2(a.x - b.x, b.y - a.y)).translate((a.x + b.x) / 2, (a.y + b.y) / 2, 0.58), '#ffffff'); }
      body.box(e * 3.3 - 0.55, e * 3.3 + 0.55, 4, 4.4, 0, 0.66, '#c9ced4'), lit.add(new THREE.SphereGeometry(0.26, 10, 8).translate(e * 2.75, 9.84, 0.34), '#ffffff');
      // (and a fat cable from each, along the floor and up into the back of the holster)
      body.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(e * 2.9, 4.2, 0.3), V(e * 2.5, 4.9, 0.5), V(e * 1.6, 5.4, 0.42), V(e * 0.5, 5.3, 0.3)]), 12, 0.1, 6), '#2a2f36');
    }
    this.lit = keep(new THREE.MeshBasicMaterial({ color: VIOLET, fog: false }));
    this.metal = keep(game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x2c2a3a }));
    const paint = keep(game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x3c4048 })); // (lit up: it's white, and it's dark out there)
    for (const [b, m] of [[body, this.metal], [lit, this.lit], [shell, paint]]) { const o = b.mesh(m); keep(o.geometry), (o.position.z = f), g.add(o); }
    // the coils
    this.coils = COILS.map(([z, r]) => { const o = new THREE.Mesh(keep(new THREE.TorusGeometry(r, 0.2, 6, 56)), keep(new THREE.MeshBasicMaterial({ color: VIOLET, fog: false }))); o.position.set(0, UP, f + z), g.add(o); return o; });
    // what jumps across between the ones on the top: three forks of it
    const glow = (this.glow = keep(new THREE.MeshBasicMaterial({ color: 0xd9a8ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })));
    this.forks = [0, 1, 2].map(() => { const o = new THREE.Mesh(keep(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(9 * 18), 3))), glow); (o.frustumCulled = false), (o.renderOrder = 4), g.add(o); return o; });
  }

  // k: how far on it is, 0 to 1; on: it's charging; back: it's going the wrong way; ready: it's waiting for you
  // (orange: Ghrill's jammed it. Blue: the cult's at the plug)
  update(k, { on, back, jam, ready }, time) {
    const c = jam ? 0xff7a20 : back ? 0x3c9cff : VIOLET;
    this.lit.color.set(c).multiplyScalar(on ? 1 + 0.25 * Math.sin(time * (8 + 14 * k)) : ready ? 0.75 + 0.45 * Math.sin(time * 5) : 0.8);
    this.coils.forEach((o, n) => { const u = Math.max(0, Math.min(1, k * 4 - n)); const run = on ? 0.25 * Math.max(0, Math.sin(time * 9 - n * 1.5)) : 0; o.material.color.set(c).multiplyScalar(0.16 + 1.0 * u + run), o.scale.setScalar(1 + 0.012 * u * Math.sin(time * 30 + n)); });
    // (a new one 14 times a second)
    const beat = Math.floor(time * 14);
    const live = on ? 1 + Math.floor(2.99 * k) : 0;
    this.forks.forEach((o, n) => (o.visible = n < live && (beat * 7 + n * 3) % 5 !== 0));
    if (beat === this.beat || !live) return;
    this.beat = beat;
    const [x, y, z] = [1.05 * TOP.s, TOP.y + 3 * TOP.s, this.f + TOP.z];
    const r = (i) => { const q = Math.sin(beat * 12.9898 + i * 78.233) * 43758.5453; return q - Math.floor(q) - 0.5; };
    this.forks.forEach((o, n) => {
      const p = Array.from({ length: 10 }, (_, i) => { const u = i / 9; const w = Math.sin(Math.PI * u); return V(-x + 2 * x * u, y + w * (0.5 + n * 0.8 + 1.5 * r(i + n * 20)), z + w * 1.1 * r(i + n * 20 + 50)); });
      const a = o.geometry.attributes.position;
      for (let i = 0; i < 9; i++) { const t = 0.05 + 0.05 * (1 - n / 3); const [b, d] = [p[i], p[i + 1]]; a.array.set([b.x, b.y - t, b.z, d.x, d.y - t, d.z, d.x, d.y + t, d.z, b.x, b.y - t, b.z, d.x, d.y + t, d.z, b.x, b.y + t, b.z], i * 18); }
      a.needsUpdate = true;
    });
  }
}
