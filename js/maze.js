// Level 2's second room as the player sees it (three.js), for lab.js: the stores. A maze of racks under a low ceiling for
// each side, in the dark (he's turned the lights off: it's bad luck to see the bride), and the room with the buttons at
// the end of it. The glass, the airlock and what's under it are the same as the first room's (office.js); where everything
// is, level2.js MAZE_AT and RACKS; which racks there are this time, labmaze.js; the rules, ward.js. The lights are lab.js
// lightMaze.

import * as THREE from 'three';
import { Bits, Office, V, reseed, rnd } from './office.js';
import { worldBox } from './scenery.js';
import { picture } from './lab.js';
import { DZ, HALLS, MAZE_AT, RACKS, UP, WARD, cellAt, inFrom } from './level2.js';
import { MAZE, PER_SIDE, SEG, between, layMaze } from './labmaze.js';

const BOXES = ['#6b5638', '#5a4a33', '#7a6344', '#4a4f46', '#3f4a52', '#6d3038', '#53483a'];

const KINDS = 7; // different racks, over and over
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _one = new THREE.Vector3(1, 1, 1);
const _at = new THREE.Vector3();
const UPWARD = new THREE.Vector3(0, 1, 0);

export class Maze extends Office {
  constructor(lab) {
    super(lab, 1);
  }
  build() {
    this.buildRacks();
    this.buildTrap();
    this.buildCeiling();
    this.buildGlass();
    this.buildButtons();
    this.buildPit();
    this.buildLamps();
  }

  // One rack: along x, its middle at the origin. Shelves, and what's on them: boxes, reels of superconductor, gas bottles,
  // and gaps you can see something through
  rack(n) {
    const b = new Bits();
    const [long, deep, top] = [MAZE.w + 0.02, MAZE.thick, MAZE.ceiling];
    const slab = (t0, t1, w0, w1, y0, y1, color) => b.box(t0 - long / 2, t1 - long / 2, y0, y1, w0 - deep / 2, w1 - deep / 2, color);
    for (const t of [0.0, long / 2 - 0.03, long - 0.06]) for (const w of [0.02, deep - 0.08]) slab(t, t + 0.06, w, w + 0.06, 0, top, '#4d5a60');
    if (n === 5) {
      // (gas bottles, chained up)
      for (let k = 0; k < 7; k++) {
        const x = 0.24 + k * 0.385 - long / 2;
        const c = ['#7a2f2a', '#2f5a4a', '#8a8f90', '#3a4a6a'][Math.floor(rnd() * 4)];
        for (const z of [-0.14, 0.14]) {
          b.add(new THREE.CylinderGeometry(0.13, 0.13, 1.5, 8).translate(x, 0.75, z), c);
          b.add(new THREE.CylinderGeometry(0.05, 0.13, 0.2, 8).translate(x, 1.6, z), c).add(new THREE.CylinderGeometry(0.04, 0.04, 0.14, 6).translate(x, 1.76, z), '#b0a060');
        }
      }
      for (const y of [0.6, 1.25]) slab(0, long, -0.01, 0.02, y, y + 0.05, '#5a4636'), slab(0, long, deep - 0.02, deep + 0.01, y, y + 0.05, '#5a4636');
      slab(0, long, 0, deep, 2.0, 2.05, '#39444a');
      for (let t = 0.1; t < long - 0.5; t += 0.55) slab(t, t + 0.45, 0.06, deep - 0.06, 2.05, 2.25 + rnd() * 0.25, BOXES[Math.floor(rnd() * BOXES.length)]);
      return b;
    }
    for (const h of [0.12, 0.8, 1.45, 2.06, top - 0.05]) slab(0, long, 0, deep, h, h + 0.04, '#39444a');
    if (n === 2 || n === 6) {
      // a sheet hung over it, as if that made it a wedding
      for (let k = 0; k < 9; k++) for (const [w, q] of [[-0.05, 0], [deep + 0.02, 1]]) {
        const d = 0.03 * ((k + q) % 2) * (q ? 1 : -1);
        slab((long * k) / 9, (long * (k + 1)) / 9, w + d, w + d + 0.03, 0.08 + 0.3 * rnd(), top, ['#b9b0a2', '#a89f92', '#c4bbad'][(k + q) % 3]);
      }
      return b;
    }
    for (const h of [0.16, 0.84, 1.49, 2.1]) for (let t = 0.1; t < long - 0.4; ) {
      const e = Math.min(long - 0.1, t + 0.35 + rnd() * 0.5);
      const kind = rnd();
      if (kind < 0.62) slab(t, e - 0.04, 0.05, deep - 0.05, h, h + Math.min(0.46, 0.2 + rnd() * 0.3), BOXES[Math.floor(rnd() * BOXES.length)]);
      else if (kind < 0.8) for (const [q, r, col] of [[-0.12, 0.22, '#2f3638'], [0, 0.165, '#a8622c'], [0.12, 0.22, '#2f3638']]) b.add(new THREE.CylinderGeometry(r, r, q ? 0.03 : 0.2, 9).rotateZ(Math.PI / 2).translate((t + e) / 2 - long / 2 + q, h + 0.22, 0), col);
      t = e;
    }
    return b;
  }

  buildRacks() {
    const W = WARD;
    const M = MAZE_AT;
    this.root.add(new THREE.Mesh(worldBox({ x: W.x[0][0], y: UP - 0.06, z: W.z0 }, { x: W.x[1][1], y: UP, z: M.z1 }, 2.4), this.lab.mat('wardfloor')));
    reseed(31);
    // every rack there could be: a few kinds, drawn wherever this maze has them (see layOut)
    this.racks = Array.from({ length: KINDS }, (_, n) => {
      const geo = this.rack(n).mesh(this.paint).geometry;
      const m = new THREE.InstancedMesh(geo, this.paint, Math.ceil((PER_SIDE * 2) / KINDS) + 1);
      m.frustumCulled = false;
      this.root.add(m);
      return m;
    });
    // and a post wherever racks meet
    this.posts = new THREE.InstancedMesh(new Bits().box(-0.3, 0.3, 0, MAZE.ceiling, -0.3, 0.3, '#59666b').box(-0.31, 0.31, 0, 0.5, -0.31, 0.31, '#a8862a').mesh(this.paint).geometry, this.paint, (MAZE.cols + 1) * (MAZE.rows + 1) * 2);
    this.posts.frustumCulled = false;
    this.root.add(this.posts);
    const b = new Bits();
    const top = UP + MAZE.ceiling;
    for (const s of [0, 1]) {
      const X = (u) => inFrom(s, u);
      // petals trodden all through it, a few coats nobody came back for, and something dragged
      for (let k = 0; k < 200; k++) b.add(new THREE.PlaneGeometry(0.1, 0.08).rotateX(-Math.PI / 2).rotateY(rnd() * 6).translate(X(0.3 + rnd() * 13.3), UP + 0.012 + rnd() * 0.01, M.z1 - 0.5 - rnd() * 44), ['#c87a90', '#d0a0ac', '#cfc8ba', '#a84058'][k % 4]);
      for (const k of [7, 16, 28, 39, 52, 61, 70, 78]) {
        const [u, z] = cellAt(k);
        if (k % 2) b.add(new THREE.ConeGeometry(0.42, 0.24, 5).scale(1.3, 1, 0.8).rotateY(rnd() * 6).translate(X(u - 0.5), UP + 0.12, z + 0.6), '#a7a59b');
        else for (let q = 0; q < 6; q++) b.add(new THREE.CircleGeometry(0.18 + rnd() * 0.3, 7).rotateX(-Math.PI / 2).translate(X(u + 0.3 * Math.sin(q)), UP + 0.008 + q * 0.0008, z - 1 + q * 0.4), '#3a1013');
      }
      // the low ceiling, with its ribs, pipes along it and things hanging off it
      b.box(X(0), X(13.95), top, top + 0.1, M.z0, M.z1, '#2c3336');
      for (let u = 0.7; u < 13.9; u += MAZE.w / 2) b.box(X(u), X(u + 0.1), top - 0.05, top, M.z0, M.z1, '#3d474b');
      for (const [u, d, r, c] of [[0.5, 0.09, 0.06, '#5a4c40'], [6, 0.08, 0.05, '#3f5a52'], [13.3, 0.09, 0.06, '#5a4c40']]) b.bar(V(X(u), top - d, M.z0), V(X(u), top - d, M.z1), r, c);
      for (let k = 0; k < 46; k++) {
        const [u, z] = [0.6 + rnd() * 12.8, M.z1 - 0.6 - rnd() * 43.6];
        b.bar(V(X(u), top, z), V(X(u) + (rnd() - 0.5) * 0.3, top - 0.2 - rnd() * 0.4, z + (rnd() - 0.5) * 0.4), 0.012, '#15181a');
      }
      // the wall at the end, with the shutter in the corner of it
      b.box(X(MAZE.w - 0.3), X(13.95), UP, W.top, M.z0, M.z0 + MAZE.thick, '#4b5659').box(X(0), X(MAZE.w - 0.3), top, W.top, M.z0, M.z0 + MAZE.thick, '#4b5659');
      for (let u = MAZE.w; u < 13.8; u += 1.4) b.box(X(u), X(u + 0.08), UP, W.top, M.z0 - 0.03, M.z0 + MAZE.thick + 0.03, '#39444a');
      // (yellow and black round it, so you know it when you find it)
      for (let k = 0; k < 9; k++) b.box(X(0.02 + k * 0.27), X(0.02 + (k + 1) * 0.27), top - 0.24, top - 0.1, M.z0 + MAZE.thick, M.z0 + MAZE.thick + 0.03, k % 2 ? '#14171a' : '#d9a81e');
    }
    this.root.add(b.mesh(this.paint));
    this.laid = -1;
  }

  // The racks this maze has, where it has them
  layOut() {
    this.laid = SEG.version;
    const count = new Array(KINDS).fill(0);
    const met = new Set();
    for (const s of [0, 1]) RACKS.forEach(([a, c, z0, z1], i) => {
      if (!SEG.on[s * PER_SIDE + i]) return;
      const [k, l] = between(i);
      const across = l - k > 1; // (which way it runs)
      const n = (i * 5 + s * 3 + SEG.seed) % KINDS;
      if (count[n] >= this.racks[n].instanceMatrix.count) return;
      _q.setFromAxisAngle(UPWARD, across ? 0 : Math.PI / 2);
      this.racks[n].setMatrixAt(count[n]++, _m.compose(_at.set(inFrom(s, (a + c) / 2), UP, (z0 + z1) / 2), _q, _one));
      const t = MAZE.thick / 2;
      for (const [u, z] of across ? [[a + t, (z0 + z1) / 2], [c - t, (z0 + z1) / 2]] : [[(a + c) / 2, z0 + t], [(a + c) / 2, z1 - t]]) if (u > 0.2 && u < 13.75) met.add(`${inFrom(s, u).toFixed(2)},${z.toFixed(2)}`);
    });
    this.racks.forEach((m, n) => ((m.count = count[n]), (m.instanceMatrix.needsUpdate = true)));
    let n = 0;
    for (const at of met) this.posts.setMatrixAt(n++, _m.makeTranslation(Number(at.split(',')[0]), UP, Number(at.split(',')[1])));
    this.posts.count = n;
    this.posts.instanceMatrix.needsUpdate = true;
  }

  // A bulb over each button, and what's left of the lights
  buildLamps() {
    this.bulbs = HALLS[1].buttons.flatMap((row, s) => row.map((o) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 7, 5), this.basic({ color: 0xffb070 }));
      m.position.set(o.x + o.nx * 0.34, UP + 3.12, o.z + o.nz * 0.34);
      this.root.add(m);
      return { ...o, s, m, at: new THREE.Vector3(o.x + o.nx * 0.7, UP + 2.75, o.z + DZ + o.nz * 0.7) };
    }));
    const plate = picture(256, 64, (g) => {
      g.fillStyle = '#2b3a42';
      g.fillRect(0, 0, 256, 64);
      g.fillStyle = '#e6ecec';
      g.font = '700 38px Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText('STORES', 128, 45);
    });
    // (over the doors in, on the airlock's side)
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.375), new THREE.MeshLambertMaterial({ map: plate, emissive: 0x777777, emissiveMap: plate }));
    sign.position.set(13.5, UP + 3.1, MAZE_AT.z1 + 0.33);
    this.root.add(sign);
  }

  update(q, time, dt, zone, near) {
    super.update(q, time, dt, zone, near);
    if (!this.root.visible) return;
    if (q?.sd) layMaze(q.sd);
    if (this.laid !== SEG.version) this.layOut();
    for (const o of this.bulbs) {
      const f = Math.sin(time * 31 + o.fit) * Math.sin(time * 5.3 + o.fit * 3 + o.s);
      o.on = f > 0.55 ? 0.15 : 1;
      o.m.material.color.setRGB(o.on, 0.62 * o.on, 0.34 * o.on);
    }
  }
}
