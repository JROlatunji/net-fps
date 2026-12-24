// Level 2's second room as the player sees it (three.js), for lab.js: the stores. A long low
// corridor for each side, back and forth between racks, in the dark (he's turned the lights off: it's bad luck to see
// the bride), and the room with the buttons at the end of it. The glass, the airlock and what's under it are the same
// as the first room's (office.js); where everything is, level2.js SNAKE; the rules, ward.js. The lights are lab.js
// lightMaze.

import * as THREE from 'three';
import { Bits, Office, V, reseed, rnd } from './office.js';
import { worldBox } from './scenery.js';
import { picture } from './lab.js';
import { DZ, HALLS, RACKS, SNAKE, UP, WARD, inFrom, lane } from './level2.js';

const BOXES = ['#6b5638', '#5a4a33', '#7a6344', '#4a4f46', '#3f4a52', '#6d3038', '#53483a'];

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

  buildRacks() {
    const W = WARD;
    this.root.add(new THREE.Mesh(worldBox({ x: W.x[0][0], y: UP - 0.06, z: W.z0 }, { x: W.x[1][1], y: UP, z: W.z1 }, 2.4), this.lab.mat('wardfloor')));
    const b = new Bits();
    reseed(31);
    const top = UP + SNAKE.ceiling;
    for (const s of [0, 1]) {
      const X = (u) => inFrom(s, u);
      RACKS.forEach(([a, c, z0, z1], n) => {
        const along = c - a > z1 - z0; // (which way it runs)
        const long = along ? c - a : z1 - z0;
        const at = (t, w) => (along ? [X(a + t), z0 + w] : [X(a + w), z0 + t]);
        const deep = SNAKE.thick;
        const slab = (t0, t1, w0, w1, y0, y1, color) => {
          const [x0, za] = at(t0, w0);
          const [x1, zb] = at(t1, w1);
          b.box(Math.min(x0, x1), Math.max(x0, x1), y0, y1, Math.min(za, zb), Math.max(za, zb), color);
        };
        // posts, and four shelves
        for (const t of [0.03, long * 0.25, long * 0.5, long * 0.75, long - 0.09]) for (const w of [0.02, deep - 0.08]) slab(t, t + 0.06, w, w + 0.06, UP, top, '#4d5a60');
        for (const h of [0.12, 0.8, 1.45, 2.06]) slab(0, long, 0, deep, UP + h, UP + h + 0.04, '#39444a');
        slab(0, long, 0, deep, top - 0.05, top, '#39444a');
        // a sheet hung over one in three, tied up with a bow, as if that made it a wedding
        const draped = n % 3 === 1;
        if (draped) {
          for (let k = 0; k < 18; k++) {
            const [t0, t1] = [(long * k) / 18, (long * (k + 1)) / 18];
            const w = 0.03 * (k % 2);
            slab(t0, t1, -0.05 - w, -0.02 - w, UP + 0.1 + 0.25 * rnd(), top + 0.02, ['#b9b0a2', '#a89f92', '#c4bbad'][k % 3]);
            slab(t0, t1, deep + 0.02 + w, deep + 0.05 + w, UP + 0.1 + 0.25 * rnd(), top + 0.02, ['#b9b0a2', '#a89f92', '#c4bbad'][(k + 1) % 3]);
          }
        } else for (const h of [0.16, 0.84, 1.49, 2.1]) {
          // boxes, reels of superconductor, and gaps you can see something through
          for (let t = 0.12; t < long - 0.5; ) {
            const w = 0.35 + rnd() * 0.5;
            const e = Math.min(long - 0.12, t + w);
            const kind = rnd();
            if (kind < 0.62) slab(t, e - 0.04, 0.05, deep - 0.05, UP + h, UP + h + Math.min(0.46, 0.2 + rnd() * 0.3), BOXES[Math.floor(rnd() * BOXES.length)]);
            else if (kind < 0.8) {
              const [x, z] = at((t + e) / 2, deep / 2);
              const r = 0.22;
              for (const [q, rr, col] of [[-0.12, r, '#2f3638'], [0, r * 0.75, '#a8622c'], [0.12, r, '#2f3638']]) {
                const g = new THREE.CylinderGeometry(rr, rr, q ? 0.03 : 0.2, 9).rotateZ(Math.PI / 2);
                if (!along) g.rotateY(Math.PI / 2);
                b.add(g.translate(x + (along ? q : 0), UP + h + r, z + (along ? 0 : q)), col);
              }
            }
            t = e;
          }
        }
      });
      // petals trodden all through it, a few coats nobody came back for, and something dragged
      for (let k = 0; k < 120; k++) b.add(new THREE.PlaneGeometry(0.1, 0.08).rotateX(-Math.PI / 2).rotateY(rnd() * 6).translate(X(0.3 + rnd() * 13.3), UP + 0.012 + rnd() * 0.01, W.z1 - 0.5 - rnd() * 21), ['#c87a90', '#d0a0ac', '#cfc8ba', '#a84058'][k % 4]);
      for (const [k, a] of [[1, 0.5], [3, 0.8], [4, 0.3], [6, 0.6]]) {
        const [u, z] = lane(k, a);
        b.add(new THREE.ConeGeometry(0.42, 0.24, 5).scale(1.3, 1, 0.8).rotateY(rnd() * 6).translate(X(u), UP + 0.12, z + 0.7), '#a7a59b');
      }
      // (dragged)
      for (const [k, a] of [[0, 0.7], [2, 0.4], [4, 0.6], [6, 0.8]]) {
        const [u, z] = lane(k, a);
        for (let q = 0; q < 6; q++) b.add(new THREE.CircleGeometry(0.18 + rnd() * 0.3, 7).rotateX(-Math.PI / 2).translate(X(u + q * 0.4), UP + 0.008 + q * 0.0008, z + 0.3 * Math.sin(q)), '#3a1013');
      }
      // the low ceiling, with its ribs, pipes along it and things hanging off it
      b.box(X(0), X(13.95), top, top + 0.1, SNAKE.z, W.z1, '#2c3336');
      for (let u = 0.8; u < 13.9; u += 1.7) b.box(X(u), X(u + 0.1), top - 0.05, top, SNAKE.z, W.z1, '#3d474b');
      for (let k = 0; k < SNAKE.lanes; k++) {
        const z = lane(k, 0)[1];
        b.bar(V(X(0), top - 0.09, z + 0.95), V(X(13.95), top - 0.09, z + 0.95), 0.06, '#5a4c40');
        b.bar(V(X(0), top - 0.07, z - 0.98), V(X(13.95), top - 0.07, z - 0.98), 0.035, '#3f5a52');
        for (let q = 0; q < 4; q++) {
          const u = 1 + rnd() * 12;
          b.bar(V(X(u), top, z), V(X(u) + (rnd() - 0.5) * 0.3, top - 0.25 - rnd() * 0.35, z + (rnd() - 0.5) * 0.4), 0.012, '#15181a');
        }
      }
      // where the corridor ends: a wall over the shutter, up to the room's own ceiling
      b.box(X(0), X(13.95), top, W.top, SNAKE.z, SNAKE.z + SNAKE.thick, '#4b5659');
    }
    this.root.add(b.mesh(this.paint));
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
    sign.position.set(13.5, UP + 3.1, WARD.z1 + 0.33);
    this.root.add(sign);
  }

  update(q, time, dt, zone, near) {
    super.update(q, time, dt, zone, near);
    if (!this.root.visible) return;
    for (const o of this.bulbs) {
      const f = Math.sin(time * 31 + o.fit) * Math.sin(time * 5.3 + o.fit * 3 + o.s);
      o.on = f > 0.55 ? 0.15 : 1;
      o.m.material.color.setRGB(o.on, 0.62 * o.on, 0.34 * o.on);
    }
  }
}
