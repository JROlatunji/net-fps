// What's out of the windows in the room at the bottom of level 3's jumps (the Groom, Jan 1): the deck the last fight's on, and the experimental module at the far end of it, where they really are from there; and not a soul
// on it, so it looks as if the way's clear. Only to look at, and only there while you're in the room. How it looks is Claude's, NOT approved. (The windows: leaps.js section 11, hub.js.)
import * as THREE from 'three';
import { BigModule } from './bigmodule.js';
import { Bits } from './office.js';
import { BLOCKS, COLUMNS, CRATES, FLIGHTS, LOW, MODULE, ORGANS, TABLE, TALL, TIERS, TUNNEL } from './tiers.js';

const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const floorOf = (z) => TIERS.findLast((t) => z >= t[2])[4];

export class Ahead {
  // at: the end of the way out to it, on the floor, in the middle
  constructor(look, [x, y, z]) {
    this.own = [];
    const { game } = look;
    const keep = (o) => (this.own.push(o), o);
    const g = (this.root = new THREE.Group());
    g.position.set(x, y, z), (g.rotation.y = -Math.PI / 2), look.root.add(g);
    const [b, lit] = [new Bits(), new Bits()];
    // (everything's as it is on the plan, tiers.js: m in from the door)
    const box = (x0, x1, y0, y1, z0, z1, c, to = b) => to.box(x0, x1, y0, y1, -z1, -z0, c);
    const shade = (k) => '#' + new THREE.Color(0x66708a).multiplyScalar(k).getHexString();
    for (const [x0, x1, z0, z1, top] of TIERS) {
      box(x0, x1, top - 1.6, top - 0.12, z0, z1, shade(0.35));
      for (let a = x0; a < x1 - 0.1; a += 4) for (let c = z0; c < z1 - 0.1; c += 4) if (!(top === 2 && a + 4 > TUNNEL.x0 && a < TUNNEL.x1 && c + 4 > TUNNEL.open && c < TUNNEL.up)) box(a + 0.06, Math.min(x1, a + 3.94), top - 0.12, top, c + 0.06, Math.min(z1, c + 3.94), shade(0.62 + 0.4 * some(a * 3 + c)));
      box(x0, x1, top - 0.1, top + 0.03, z0 - 0.06, z0 + 0.14, '#2fb4ff', lit);
      for (const e of [x0, x1]) box(e - 0.06, e + 0.06, top - 0.1, top + 0.03, z0, z1, '#1b6f9e', lit);
    }
    for (const [x0, x1, n] of FLIGHTS) for (let k = 0; k < 10; k++) box(x0, x1, TIERS[n][4], TIERS[n][4] + 0.2 * (k + 1), TIERS[n][3] - 5 + 0.5 * k, TIERS[n][3] - 4.5 + 0.5 * k, shade(k % 2 ? 0.7 : 0.9));
    for (const [list, h] of [[CRATES, LOW], [BLOCKS, TALL], [[TABLE], LOW], [ORGANS, 3]]) for (const [x0, x1, z0, z1] of list) box(x0, x1, floorOf(z0), floorOf(z0) + h, z0, z1, shade(0.5)), box(x0 - 0.06, x1 + 0.06, floorOf(z0) + h - 0.1, floorOf(z0) + h + 0.02, z0 - 0.06, z1 + 0.06, shade(1.25));
    for (const [x0, x1, z0, z1] of COLUMNS) box(x0, x1, 0, 5.4, z0, z1, shade(0.75));
    // (what it's hung from, and wings either side of it)
    for (const m of [13, 39]) b.add(new THREE.CylinderGeometry(4.6, 4.6, 74, 16).rotateZ(Math.PI / 2).translate(0, -7.6, -m), shade(0.5));
    for (const e of [-1, 1]) for (const m of [18, 52]) b.add(new THREE.BoxGeometry(34, 0.2, 9).rotateX(0.9).translate(e * 78, 6, -m), '#8a5a24'), box(e < 0 ? -62 : 36, e < 0 ? -36 : 62, 2, 2.5, m - 0.2, m + 0.2, shade(0.7));
    const paint = keep(game.lambert({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x1a2030 }));
    for (const [o, m] of [[b, paint], [lit, keep(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }))]]) { const q = o.mesh(m); keep(q.geometry), g.add(q); }
    this.module = new BigModule(game, g, -MODULE.z0, keep);
    // (half as big again as it is: it's what you're here for, and it's a long way off)
    this.module.root.scale.setScalar(1.5), this.module.root.position.set(0, -2, 0.5 * MODULE.z0);
    g.traverse((o) => (o.userData.moves = true));
  }
  update(on, time) {
    if (this.root.visible !== on) this.root.visible = on;
    if (on) this.module.update(0, { ready: true }, time);
  }
  dispose() {
    for (const o of this.own) o.dispose();
  }
}
