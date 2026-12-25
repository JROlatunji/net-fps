// The rows of tables that shut while you're carrying the concoction (three.js), for leaves.js. The rules are in walls.js, and this only draws what it says:
//
//   waiting   a robot's legs hang out of the ceiling over the end of each piece, and the gap's marked out on the floor
//   going     down it comes, and hauls it across
//   shut      another lot of tables is thrown on top, upside down: too high to jump, and you can see through the legs. And it's back up, to watch
//   open      off they go, and it slides back

import * as THREE from 'three';
import { CHEM, UP } from './level2.js';
import { Bits } from './office.js';
import { stands } from './tables.js';
import { ROWS, WALL } from './walls.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const HANG = UP + 1.95; // where its feet are, waiting
const GONE = CHEM.top + 0.6;
const TOP = 0.88; // the table's
const [WOOD, STEEL, BRASS] = ['#c98a4e', '#e6ecea', '#f0b84a'];

export class WallView {
  // list: leaves.js's, one for each piece: { row, x0, x1, from, z, k: how far out }
  constructor(room, paint, list, movers) {
    Object.assign(this, { list, movers });
    for (const o of list) {
      const b = new Bits();
      const [x0, x1] = [o.x0 + 0.06, o.x1 - 0.06];
      const n = Math.max(1, Math.round((x1 - x0) / 1.45));
      for (let k = 0; k < n; k++) {
        const [a, c] = [x0 + ((x1 - x0) * k) / n + 0.05, x0 + ((x1 - x0) * (k + 1)) / n - 0.05];
        // (each a bit crooked: they were thrown up there)
        const [skew, up] = [0.05 * Math.sin(k * 7 + x0), UP + TOP + 0.16];
        b.box(a, c, up, up + 0.06, o.z - 0.5 + skew, o.z + 0.5 + skew, WOOD);
        for (const x of [a + 0.07, c - 0.07]) for (const s of [-0.43, 0.43]) b.bar(V(x, up + 0.05, o.z + s + skew), V(x + 0.04 * Math.sin(k * 5 + s), UP + WALL.h - 0.03, o.z + s + skew), 0.055, STEEL);
        for (const s of [-0.43, 0.43]) b.bar(V(a + 0.07, UP + WALL.h - 0.2, o.z + s + skew), V(c - 0.07, UP + WALL.h - 0.2 + 0.05 * Math.sin(k * 3), o.z + s + skew), 0.045, BRASS);
        b.bar(V(a + 0.07, up + 0.1, o.z - 0.43 + skew), V(c - 0.07, UP + WALL.h - 0.24, o.z + 0.43 + skew), 0.03, STEEL);
      }
      o.stack = b.mesh(paint);
      o.stack.visible = false;
      room.add(o.stack);
      Object.assign(o, { y: GONE, up: 0, shutT: 9, was: -1 });
    }
    // the gap, marked out on the floor
    this.marks = ROWS.flatMap(({ gaps, z }, row) => gaps.map(([x0, x1]) => {
      const g = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: 0xffc21a, transparent: true, opacity: 0.8, depthWrite: false, fog: false });
      for (let x = x0 + 0.1; x < x1 - 0.35; x += 0.62) {
        const s = new THREE.Shape([[0, -0.62], [0.32, -0.62], [0.62, 0.62], [0.3, 0.62]].map(([a, b]) => new THREE.Vector2(Math.min(x1, x + a), b)));
        const m = new THREE.Mesh(new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2), mat);
        m.position.set(0, UP + 0.085, z);
        g.add(m);
      }
      g.visible = false;
      room.add(g);
      return { g, mat, row };
    }));
  }
  // walls: walls.js packWalls
  update(walls, dt, time) {
    for (const { g, mat, row } of this.marks) {
      const k = walls?.[row] ?? -1;
      g.visible = k >= 0 && k < WALL.shuts * 100;
      if (!g.visible) continue;
      mat.color.setHex(k > 0 ? 0xff3a1a : 0xffc21a);
      mat.opacity = k > 0 ? 0.55 + 0.4 * Math.sin(time * 16) : 0.4 + 0.25 * Math.sin(time * 2.5);
    }
    this.list.forEach((o, n) => {
      const k = walls?.[o.row] ?? -1;
      const [waits, going, shut] = [k === 0, k > 0 && k < WALL.shuts * 100, k >= WALL.shuts * 100 && k <= 100];
      const [x, z] = stands([o.row, o.x0, o.x1, o.from], o.k);
      if (going && !(o.was > 0)) this.movers.bits(x, CHEM.top - 0.3, z, 8);
      // the table: over to where it says, and quickly back
      const to = going || shut ? k / 100 : 0;
      const old = o.k;
      o.k += Math.max(-4 * dt, Math.min(2.2 * dt, to - o.k));
      if (shut && !(o.was >= WALL.shuts * 100)) (o.shutT = 0), this.movers.jolt((o.x0 + o.x1) / 2, o.z, 0.45);
      if (k === 200 && o.was >= 0 && o.was <= 100) this.movers.bits((o.x0 + o.x1) / 2, UP + 0.8, o.z, 7);
      o.was = k;
      o.shutT += dt;
      // and the ones on top
      o.up = shut ? Math.min(1, o.up + dt / 0.28) : Math.max(0, o.up - dt / 0.2);
      if (shut && o.up >= 1 && !o.thud) (o.thud = true), this.movers.bits((o.x0 + o.x1) / 2, UP + TOP, o.z, 8), this.movers.jolt((o.x0 + o.x1) / 2, o.z, 0.35);
      if (!shut) o.thud = false;
      o.stack.visible = o.up > 0;
      if (o.up > 0) o.stack.position.y = shut ? (CHEM.top - UP - TOP) * (1 - o.up ** 2) : (1 - o.up) * (CHEM.top - UP - TOP);
      // the robot: hanging there, down for it, and up again once it's done
      const fig = k < 0 && o.y > GONE - 0.05 ? o.fig : (o.fig ??= this.movers.figure());
      if (!fig) return;
      const at = going || (shut && o.shutT < 0.9) ? UP : waits || shut ? HANG : GONE;
      const fall = at < o.y;
      const wasY = o.y;
      o.y = fall ? Math.max(at, o.y - 9 * dt) : Math.min(at, o.y + 5 * dt);
      if (o.y === UP && wasY > UP) this.movers.jolt(x, z, 0.35), this.movers.bits(x, UP + 0.2, z, 7), (o.landT = 0);
      o.landT = (o.landT ?? 9) + dt;
      fig.root.visible = fig.shade.visible = o.y < GONE - 0.02;
      if (!fig.root.visible) return;
      const way = -o.from * Math.sign(o.k - old); // (which way it's hauling: 1 east)
      o.lean = (o.lean ?? 0) + ((going && o.y === UP ? way : 0) - (o.lean ?? 0)) * Math.min(1, dt * 9);
      fig.place(x + (waits ? 0.05 * Math.sin(time * 1.7 + n) : 0), o.y + (at === HANG && o.y === HANG ? 0.08 * Math.sin(time * 2.2 + n * 1.3) : 0), z, Math.max(0, 1 - o.landT / 0.2), o.lean);
      if (shut && o.shutT < 0.9) fig.play('Slam', 1.4, true);
      else if (going && o.y === UP) fig.play('Walk', 1.7);
      else fig.play('Idle', 1.5);
      fig.step(dt);
    });
  }
}
