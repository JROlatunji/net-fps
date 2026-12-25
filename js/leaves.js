// The tables in the wedding's bar pulling out (three.js), for chemlab.js: a robot (movers.js) hauls a leaf out of the end of each row, till they meet in the middle or
// it's up against the wall, and then it's laid. Which are out, and when they're solid: tables.js.

import * as THREE from 'three';
import { CHEM, GLASS, UP } from './level2.js';
import { Bits } from './office.js';
import { LEAF, LEAVES, ROWS, TABLES } from './tables.js';
import { Movers } from './movers.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const CLOTH = ['#e9e2d4', '#ddd4c4', '#f0eadf'];
const [HER, HIS] = ['#b8405c', '#35568c'];
const DEEP = CHEM.bench.deep / 2 - 0.1; // (it has to go away inside the table it comes out of)
const TOP = 0.88;

export class Leaves {
  // tables: the whole ones, three.js groups, by their number in CHEM.benches
  constructor(room, paint, game, tables) {
    this.tables = tables;
    this.movers = new Movers(room, game);
    this.was = null;
    this.list = [];
    let seed = 21;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (const [n, x0, x1, from] of LEAVES) this.list.push(this.leaf(room, paint, n, x0, x1, ROWS[n].z, from, rnd));
  }

  leaf(room, paint, row, x0, x1, z, from, rnd) {
    const color = (x0 + x1) / 2 < GLASS ? HER : HIS;
    const b = new Bits();
    const pane = (a, c, y0, y1, f, hue) => b.add(new THREE.PlaneGeometry(c - a, y1 - y0).translate((a + c) / 2, (y0 + y1) / 2, f), hue);
    b.box(x0, x1, UP + TOP - 0.05, UP + TOP, z - DEEP, z + DEEP, CLOTH[0]);
    for (let x = x0; x < x1 - 0.01; x += 0.42) for (const s of [-1, 1]) {
      const w = Math.min(0.42, x1 - x);
      const f = z + s * (DEEP + 0.012 + 0.012 * Math.sin(x * 7.5));
      pane(x, x + w, UP + 0.04 + 0.08 * rnd(), UP + TOP - 0.01, f, CLOTH[Math.floor(rnd() * 3)]);
      pane(x, x + w, UP + TOP - 0.26 - 0.04 * Math.sin(x * 3.1), UP + TOP - 0.004, f + s * 0.012, color);
    }
    // (the end it leads with: a brass rail, and the wheel it runs on)
    const lead = from < 0 ? x1 : x0;
    b.box(lead - 0.03, lead + 0.03, UP + 0.02, UP + TOP + 0.012, z - DEEP - 0.012, z + DEEP + 0.012, '#d9a441');
    for (const e of [-1, 1]) b.add(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 9).rotateX(Math.PI / 2).translate(lead - Math.sign(lead - (x0 + x1) / 2) * 0.16, UP + 0.07, z + e * (DEEP - 0.08)), '#30383a');
    const g = new THREE.Group();
    g.add(b.mesh(paint));
    // what's on it, once it's out: a place for everybody
    const laid = new Bits();
    for (let x = x0 + 0.45, k = 0; x < x1 - 0.3; x += 0.62, k++) for (const s of [-1, 1]) {
      const y = 0;
      const at = z + s * 0.3;
      if ((k + (s > 0)) % 2) {
        laid.add(new THREE.CylinderGeometry(0.13, 0.1, 0.02, 10).translate(x, y + 0.012, at), '#f4efe6');
        laid.add(new THREE.OctahedronGeometry(0.05, 0).scale(1, 0.7, 1).translate(x, y + 0.05, at), ['#a6e034', '#ff5fa8', '#4aa8ff'][k % 3]);
      } else {
        laid.bar(V(x, y, at), V(x, y + 0.13, at), 0.009, '#dfe9e6').add(new THREE.ConeGeometry(0.075, 0.1, 6).rotateX(Math.PI).translate(x, y + 0.18, at), ['#ffc93a', '#b070ff', '#ff7a3a'][k % 3]);
      }
    }
    const things = laid.mesh(paint);
    things.position.y = UP + TOP;
    g.add(things);
    room.add(g);
    g.visible = false;
    return { g, things, row, away: from * (x1 - x0 + 0.12), k: 0 };
  }

  // out: which rows (a bit each) are on their way out, or out already
  update(out, dt) {
    // (some have to move? In they come. But if you've only just walked in on it, or it's all over, it's as it is)
    if (out !== this.was) {
      const goes = (row) => ((out ^ this.was) & (1 << row)) !== 0;
      if (this.was === null || !out) this.movers.off();
      else this.movers.come([...TABLES.flatMap((t, k) => (goes(4 + k) && out & (16 << k) ? t.of.map((n) => ({ table: this.tables[n], n, wait: t.wait })) : [])), ...LEAVES.flatMap((leaf, n) => (goes(leaf[0]) ? [{ leaf, o: this.list[n], out: Boolean(out & (1 << leaf[0])) }] : []))]);
      TABLES.forEach((t, k) => t.of.forEach((n) => ((this.tables[n].visible = Boolean(out & (16 << k))), (this.tables[n].position.y = 0))));
      for (const o of this.list) if (this.was === null || !out || !goes(o.row)) o.k = out & (1 << o.row) ? 1 : 0;
      this.was = out;
    }
    this.movers.update(dt);
    for (const o of this.list) {
      o.g.visible = o.k > 0;
      if (!o.g.visible) continue;
      o.g.position.x = o.away * (1 - o.k);
      o.laid = Math.max(0, Math.min(1, (o.laid ?? 0) + (o.k === 1 ? dt * 5 : -dt * 9)));
      o.things.scale.set(1, Math.max(0.001, o.laid * (1.25 - 0.25 * o.laid)), 1);
      o.things.visible = o.laid > 0;
    }
  }
}
