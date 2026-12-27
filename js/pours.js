// The cult, pouring out of a hole that's just been blown in the station (the Groom, Dec 27): out of it one after another, off over the wall every way there is, and round the edge of it and
// out of sight. All of it from how long ago it went, so it's the same for everybody. Only to look at: the ones that'll come for you are creepers.js.
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const clamp = (v) => Math.max(0, Math.min(1, v));
const MANY = 16; // out of each
const FAR = 22; // m over a wall at most, before it's found another way in
const ROUND = 5; // m on, once it's round the edge
export const POURED = 8; // s, and they've all gone

const WALL = new Set(['hull', 'inside', 'blocks', 'wall', 'pale', 'green', 'rock']);
export class Pours {
  // list: rends.js; J: leaps.js
  constructor(list, J) {
    this.list = list.map((o, k) => {
      const walls = J.B.filter((b) => WALL.has(b.m) && Math.hypot((b.x0 + b.x1) / 2 - o.mid.x, (b.z0 + b.z1) / 2 - o.mid.z) < 90);
      const at = (p) => walls.some((b) => p.x > b.x0 && p.x < b.x1 && p.y > b.y0 && p.y < b.y1 && p.z > b.z0 && p.z < b.z1);
      const ways = [];
      for (let i = 0; i < 40; i++) {
        const a = (i / 40) * 6.283;
        if (Math.sin(a) < -0.12) continue; // (there's a floor there)
        const d = o.x.clone().multiplyScalar(Math.cos(a)).addScaledVector(UP, Math.sin(a));
        const from = Math.min(o.w / 2 / Math.max(1e-6, Math.abs(Math.cos(a))), o.h / 2 / Math.max(1e-6, Math.abs(Math.sin(a))));
        let r = from + 0.3;
        // (there's wall under it, and nothing stood in the way)
        while (r < FAR && at(_p.copy(o.mid).addScaledVector(d, r).addScaledVector(o.dir, -0.25)) && !at(_p.addScaledVector(o.dir, 0.8))) r += 0.25;
        if (r - from > 1.4) ways.push({ d, from, r, edge: r < FAR });
      }
      return { o, ways, who: Array.from({ length: ways.length ? MANY : 0 }, (_, i) => { const id = k * 40 + i; return { w: ways[Math.floor(some(id, 1) * ways.length)], go: 0.12 + i * 0.13 + 0.1 * some(id, 2), v: 6 + 3.5 * some(id, 3), id: some(id, 4), big: 1.05 + 0.25 * some(id, 5), wag: some(id, 6) * 6 }; }) };
    });
  }
  // k: which; t: s since it went
  put(k, t, swarm) {
    const { o, who } = this.list[k];
    for (const c of who) {
      const s = (t - c.go) * c.v;
      if (s < 0) continue;
      const { d, from, r, edge } = c.w;
      const wide = r - from;
      // out through the hole, to its rim; over the wall; and round the edge
      const inside = 1.6;
      _side.crossVectors(d, o.dir);
      if (s < inside) swarm.put(_p.copy(o.mid).addScaledVector(d, from * (0.35 + 0.65 * (s / inside))).addScaledVector(o.dir, -(inside - s)), _w.copy(o.dir).addScaledVector(d, 0.6), _n.copy(d).negate().addScaledVector(o.dir, 0.4 + s / inside).normalize(), c.big, 1, c.id, true);
      else if (s < inside + wide) {
        const u = s - inside;
        const wag = Math.min(1, u) * Math.min(1, (wide - u) / 2);
        const gone = edge ? 1 : clamp((wide - u) / 1.5);
        if (gone > 0.05) swarm.put(_p.copy(o.mid).addScaledVector(d, from + u).addScaledVector(_side, 0.35 * wag * Math.sin(u * 1.1 + c.wag)).addScaledVector(o.dir, 0.05), _w.copy(d).addScaledVector(_side, 0.4 * wag * Math.cos(u * 1.1 + c.wag)), o.dir, c.big * gone, 1, c.id, true);
      } else if (edge && s < inside + wide + ROUND) {
        const u = s - inside - wide;
        swarm.put(_p.copy(o.mid).addScaledVector(d, r + 0.05).addScaledVector(o.dir, -u), _w.copy(o.dir).negate(), d, c.big * clamp((ROUND - u) / 1.2), 1, c.id, true);
      }
    }
  }
}
const [_p, _w, _n, _side] = Array.from({ length: 4 }, () => V(0, 0, 0));
