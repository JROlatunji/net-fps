// Pathfinding for hotdogs (and the test bot), as plain numbers (no three.js):
// a 1 m grid of columns over each region (the city, the ferry, the island);
// each column can hold several walkable surfaces (the street, a floor, a
// stair, a roof). Edges join neighbouring surfaces you can walk between
// (≤ 0.5 m up or down), climb (up to 1.3 m: hotdogs climb ledges) or drop
// (down to 4.5 m, one way). For each target (a player, the cart) a
// distance field is grown outward from the target's surface, so every
// hotdog finds its next step with a look at its neighbours.
//
// The grid is built the first time a region is used, and looked at again
// around a gate when it opens or shuts (the police barriers, the train).

import { SEG } from './labmaze.js';
import { eachBox, groundBase, live } from './geo.js';
import { MAP, NAV_REGIONS } from './level1.js';
import { CHURCH, FLOOR, PEW, pewUnder } from './pewplan.js';

const WALK = 0.5; // m up or down that's just walking
const CLIMB = 1.3; // m a hotdog can climb
const DROP = 4.5; // m it will drop
const CLEAR = 1.7; // m of headroom a surface needs
const PAD = 0.25; // m kept from walls at a column's centre
const CUTOFF = 120; // a field stops growing this far (in path metres)
const PEWTOP = { pew: true }; // the top of a pew: in level 2's church there could be one anywhere (pewplan.js)

const scratch = [];
const near = (x0, z0, x1, z1, all = false) => {
  scratch.length = 0;
  eachBox(x0, z0, x1, z1, (b) => {
    if (!b.people) scratch.push(b); // (one that only stops people doesn't stop them)
  }, all);
  return scratch.slice();
};

class Region {
  constructor(r) {
    Object.assign(this, r);
    this.w = r.maxX - r.minX;
    this.d = r.maxZ - r.minZ;
    this.built = false;
    this.fields = new Map();
  }

  col(x, z) {
    const cx = Math.floor(x - this.minX);
    const cz = Math.floor(z - this.minZ);
    if (cx < 0 || cz < 0 || cx >= this.w || cz >= this.d) return -1;
    return cz * this.w + cx;
  }

  colCentre(c) {
    return [this.minX + (c % this.w) + 0.5, this.minZ + ((c / this.w) | 0) + 0.5];
  }

  // The heights in column c that could ever be walked on: the ground, and
  // the tops of boxes under the column's centre (a step can be narrower
  // than the column), gated boxes included; the tops of whole buildings are
  // out of reach. Each with the box it's the top of (or null: the ground).
  candidates(c) {
    const [x, z] = this.colCentre(c);
    const out = [[groundBase(x, z), null]];
    for (const b of near(x - 0.15, z - 0.15, x + 0.15, z + 0.15, true)) {
      if (b.kind === 'building' || b.pew !== undefined) continue;
      if (x >= b.min.x - 0.15 && x <= b.max.x + 0.15 && z >= b.min.z - 0.15 && z <= b.max.z + 0.15) out.push([b.max.y, b]);
    }
    if (MAP.seed === -2 && x > CHURCH.x0 && x < CHURCH.x1 && z > CHURCH.z0 && z < CHURCH.z1) out.push([FLOOR + PEW.h, PEWTOP]);
    out.sort((a, b) => a[0] - b[0]);
    return out.filter((t, i) => i === 0 || t[0] - out[i - 1][0] >= 0.05);
  }

  // Is node k walkable now: its box there (gates), and headroom above it
  validNode(k) {
    const src = this.src[k];
    const h = this.h[k];
    const [x, z] = this.colCentre(this.nodeCol[k]);
    if (src === PEWTOP ? pewUnder(x, z) < 0 : src && !live(src)) return false;
    for (const b of near(x - PAD, z - PAD, x + PAD, z + PAD)) {
      // (a box up to a step higher is a step, not in the way)
      if (b.max.y > h + WALK && b.min.y < h + CLEAR) return false;
    }
    return true;
  }

  // Can a hotdog get across from surface (ax, az, ha) to (bx, bz, hb)?
  // Samples along the way, clear of anything solid from the higher surface
  // up to head height
  passable(ax, az, ha, bx, bz, hb) {
    const top = Math.max(ha, hb);
    for (const t of [0.25, 0.5, 0.75]) {
      const x = ax + (bx - ax) * t;
      const z = az + (bz - az) * t;
      let hit = false;
      eachBox(x - 0.12, z - 0.12, x + 0.12, z + 0.12, (b) => {
        if (b.people) return false;
        if (b.max.y > top + WALK && b.min.y < top + 1.6) return (hit = true);
        return false;
      });
      if (hit) return false;
      if (groundBase(x, z) > top + 0.1) return false;
    }
    return true;
  }

  // Is there a surface in column c above `low` (by more than a step) up to `high`?
  floorBetween(c, low, high) {
    for (let k = this.colStart[c]; k < this.colStart[c + 1]; k++) {
      const h = this.h[k];
      if (h > low + WALK && h <= high + 0.05 && (!this.src[k] || (this.src[k] === PEWTOP ? this.valid[k] : live(this.src[k])))) return true;
    }
    return false;
  }

  build() {
    this.fields.clear();
    const n = this.w * this.d;
    const start = new Int32Array(n + 1);
    const hs = [];
    const src = [];
    for (let c = 0; c < n; c++) {
      start[c] = hs.length;
      for (const [h, b] of this.candidates(c)) {
        hs.push(h);
        src.push(b);
      }
    }
    start[n] = hs.length;
    this.colStart = start;
    this.h = Float32Array.from(hs);
    this.src = src;
    this.nodeCol = new Int32Array(hs.length);
    for (let c = 0; c < n; c++) for (let k = start[c]; k < start[c + 1]; k++) this.nodeCol[k] = c;
    this.valid = new Uint8Array(hs.length);
    for (let k = 0; k < hs.length; k++) this.valid[k] = this.validNode(k) ? 1 : 0;
    this.out = Array.from({ length: hs.length }, () => []);
    this.into = Array.from({ length: hs.length }, () => []);
    for (let a = 0; a < hs.length; a++) this.linkNode(a);
    this.built = true;
  }

  // Edges, as lists: out[a] = [b, cost, b, cost, ...]; into[b] likewise for a
  linkNode(a) {
    if (!this.valid[a]) return;
    const c = this.nodeCol[a];
    const cx = c % this.w;
    const cz = (c / this.w) | 0;
    const [ax, az] = this.colCentre(c);
    const ha = this.h[a];
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dz) continue;
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 0 || nz < 0 || nx >= this.w || nz >= this.d) continue;
        const nc = nz * this.w + nx;
        // diagonals only where both straight neighbours are walkable at about this height
        if (dx && dz && (!this.levelNear(cz * this.w + nx, ha) || !this.levelNear(nz * this.w + cx, ha))) continue;
        const bx = ax + dx;
        const bz = az + dz;
        for (let b = this.colStart[nc]; b < this.colStart[nc + 1]; b++) {
          if (!this.valid[b]) continue;
          const hb = this.h[b];
          const up = hb - ha;
          if (up > CLIMB || up < -DROP) continue;
          if (!this.passable(ax, az, ha, bx, bz, hb)) continue;
          // a drop: nothing to land on first, and nothing overhead to walk into (no floor in the column from the lower height to head height above the upper one)
          if (up < -WALK && this.floorBetween(nc, hb, ha + CLEAR)) continue;
          let cost = dx && dz ? 1.414 : 1;
          if (up > WALK) cost += 1.5; // a climb
          if (up < -WALK) cost += 0.5; // a drop
          this.out[a].push(b, cost);
          this.into[b].push(a, cost);
        }
      }
    }
  }

  // A gate opened or shut: look again at the columns around its box
  regate(b) {
    if (!this.built) return;
    const x0 = Math.max(0, Math.floor(b.min.x - this.minX) - 2);
    const x1 = Math.min(this.w - 1, Math.floor(b.max.x - this.minX) + 2);
    const z0 = Math.max(0, Math.floor(b.min.z - this.minZ) - 2);
    const z1 = Math.min(this.d - 1, Math.floor(b.max.z - this.minZ) + 2);
    if (x0 > x1 || z0 > z1) return;
    const set = [];
    for (let cz = z0; cz <= z1; cz++) {
      for (let cx = x0; cx <= x1; cx++) {
        const c = cz * this.w + cx;
        for (let k = this.colStart[c]; k < this.colStart[c + 1]; k++) set.push(k);
      }
    }
    for (const a of set) {
      const out = this.out[a];
      for (let i = 0; i < out.length; i += 2) {
        const list = this.into[out[i]];
        for (let j = 0; j < list.length; j += 2) {
          if (list[j] === a) {
            list.splice(j, 2);
            break;
          }
        }
      }
      this.out[a] = [];
    }
    for (const a of set) this.valid[a] = this.validNode(a) ? 1 : 0;
    // edges into the set from just outside it
    const inSet = new Set(set);
    for (const a of set) {
      const list = this.into[a];
      for (let j = list.length - 2; j >= 0; j -= 2) {
        if (inSet.has(list[j])) continue;
        const from = list[j];
        if (!this.valid[a]) {
          list.splice(j, 2);
          const out = this.out[from];
          for (let i = 0; i < out.length; i += 2) if (out[i] === a) {
            out.splice(i, 2);
            break;
          }
        }
      }
    }
    for (const a of set) this.linkNode(a);
    this.fields.clear();
  }

  levelNear(c, h) {
    for (let k = this.colStart[c]; k < this.colStart[c + 1]; k++) if (Math.abs(this.h[k] - h) <= WALK) return true;
    return false;
  }

  // The surface a body at (x, y, z) stands on (the highest at or a little above its feet)
  node(x, y, z) {
    const c = this.col(x, z);
    if (c < 0) return -1;
    let best = -1;
    for (let k = this.colStart[c]; k < this.colStart[c + 1]; k++) {
      if (this.h[k] <= y + 0.6 && (best < 0 || this.h[k] > this.h[best])) best = k;
    }
    if (best < 0 && this.colStart[c + 1] > this.colStart[c]) best = this.colStart[c];
    return best;
  }

  // A body's surface, or the nearest one around it (a step off the grid's edge)
  nodeNear(x, y, z) {
    let k = this.node(x, y, z);
    if (k >= 0) return k;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
      k = this.node(x + dx, y, z + dz);
      if (k >= 0) return k;
    }
    return -1;
  }

  // The next surface on the way from this one (-1: nowhere)
  onward(f, k) {
    let best = -1;
    let bestD = Infinity;
    const list = this.out[k];
    for (let i = 0; i < list.length; i += 2) {
      const d = f.dist[list[i]] + list[i + 1];
      if (d < bestD) {
        bestD = d;
        best = list[i];
      }
    }
    return best;
  }

  // Where somebody at (x, y, z) can be got at from. (Up against a thin wall, their own column's the wall's, and nothing
  // leads there: then it's the nearest one on their side of it)
  standNear(x, y, z) {
    const k = this.nodeNear(x, y, z);
    if (k < 0 || this.valid[k]) return k;
    let best = k;
    let bestD = Infinity;
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const n = this.node(x + dx, y, z + dz);
      if (n < 0 || !this.valid[n]) continue;
      const at = this.centre(n);
      const d = Math.hypot(at.x - x, at.z - z) + (this.passable(x, z, y, at.x, at.z, this.h[n]) ? 0 : 10);
      if (d < bestD) (bestD = d), (best = n);
    }
    return best;
  }

  // A surface about at height y in the columns around (x, z) that the field reaches
  reachableNear(f, x, y, z) {
    let best = -1;
    let bestD = Infinity;
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        const c = this.col(x + dx, z + dz);
        if (c < 0) continue;
        for (let k = this.colStart[c]; k < this.colStart[c + 1]; k++) {
          if (!this.valid[k] || f.dist[k] === Infinity || Math.abs(this.h[k] - y) > CLIMB) continue;
          // (never the far side of the wall you're up against, if there's anywhere else)
          const at = this.centre(k);
          const d = f.dist[k] + Math.hypot(dx, dz) + (this.passable(x, z, y, at.x, at.z, this.h[k]) ? 0 : 1000 + 100 * Math.hypot(at.x - x, at.z - z)); // (so tight to it nothing looks clear: the nearest)
          if (d < bestD) {
            bestD = d;
            best = k;
          }
        }
      }
    }
    return best;
  }

  centre(k) {
    const c = this.nodeCol[k];
    return { x: this.minX + (c % this.w) + 0.5, y: this.h[k], z: this.minZ + ((c / this.w) | 0) + 0.5 };
  }

  // The distance field to a target: grown along edges backwards from its surface
  field(id, x, y, z, time) {
    let f = this.fields.get(id);
    if (!f) {
      f = { node: -2, time: -99, dist: new Float64Array(this.h.length).fill(Infinity), seen: [] };
      this.fields.set(id, f);
    }
    const at = this.standNear(x, y, z);
    if (at === f.node && time - f.time < 1) return f;
    if (at !== f.node && time - f.time < 0.25) return f;
    f.node = at;
    f.time = time;
    for (const k of f.seen) f.dist[k] = Infinity;
    f.seen.length = 0;
    if (at < 0) return f;
    // Dijkstra with a binary heap
    const heap = [[0, at]];
    f.dist[at] = 0;
    f.seen.push(at);
    while (heap.length) {
      const [d, k] = pop(heap);
      if (d > f.dist[k] || d > CUTOFF) continue;
      const list = this.into[k];
      for (let i = 0; i < list.length; i += 2) {
        const a = list[i];
        const nd = d + list[i + 1];
        if (nd < f.dist[a]) {
          if (f.dist[a] === Infinity) f.seen.push(a);
          f.dist[a] = nd;
          push(heap, [nd, a]);
        }
      }
    }
    return f;
  }

}

function push(heap, item) {
  heap.push(item);
  let i = heap.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p][0] <= heap[i][0]) break;
    [heap[p], heap[i]] = [heap[i], heap[p]];
    i = p;
  }
}
function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length) {
    heap[0] = last;
    let i = 0;
    for (;;) {
      const l = i * 2 + 1;
      const r = l + 1;
      let m = i;
      if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
      if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
      if (m === i) break;
      [heap[m], heap[i]] = [heap[i], heap[m]];
      i = m;
    }
  }
  return top;
}

let lastGates = null; // (syncGates)
let REGIONS = [];
let mazeN = 0;
let mapN = -1; // (the map they're of: level1.js setMap)
function fresh() {
  // (level 2's maze is a new one: look at it all again, next time anybody asks)
  if (mazeN !== SEG.version) {
    mazeN = SEG.version;
    for (const r of REGIONS) r.built = false;
  }
  if (mapN === MAP.n) return;
  mapN = MAP.n;
  REGIONS = NAV_REGIONS.map((r) => new Region(r));
  lastGates = null;
}

// The region a point is in (built on first use), or null
export function regionAt(x, z) {
  fresh();
  for (const r of REGIONS) {
    if (x >= r.minX && x < r.maxX && z >= r.minZ && z < r.maxZ) {
      if (!r.built) r.build();
      return r;
    }
  }
  return null;
}

// Call each tick with the gates' state: the grid is looked at again around
// any gate that changed since the last call
export function syncGates(gates, boxes) {
  fresh();
  if (lastGates) {
    for (const name of new Set([...Object.keys(gates), ...Object.keys(lastGates)])) {
      if (Boolean(gates[name]) === Boolean(lastGates[name])) continue;
      for (const b of boxes) if (b.gate === name) for (const r of REGIONS) r.regate(b);
    }
  }
  lastGates = { ...gates };
}

// Something's moved that isn't a gate (the pews): look again at the columns round where it was, or where it is now
export function regate(box) {
  fresh();
  for (const r of REGIONS) r.regate(box);
}

// Where to head from (x, y, z) to reach target `id` at (tx, ty, tz): the
// next column centre on the shortest path, with the path's length; null if
// the target can't be reached from here (or is too far)
export function nextStep(id, x, y, z, tx, ty, tz, time) {
  const r = regionAt(x, z);
  if (!r || r !== regionAt(tx, tz)) return null;
  const f = r.field(id, tx, ty, tz, time);
  let k = r.nodeNear(x, y, z);
  // hugging a wall, the column under us can be one with no way on: use the
  // nearest one around that has
  if (k < 0 || f.dist[k] === Infinity) {
    k = r.reachableNear(f, x, y, z);
    if (k < 0) return null;
    // (and get there first, if the way on from it's through the corner of what you're up against)
    const c = r.centre(k);
    const on = r.onward(f, k);
    if (on >= 0) {
      const o = r.centre(on);
      if (Math.hypot(c.x - x, c.z - z) > 0.25 && !r.passable(x, z, y, o.x, o.z, r.h[on])) return { x: c.x, y: c.y, z: c.z, dist: f.dist[k], climb: 0 };
    }
  }
  const best = r.onward(f, k);
  if (best < 0 || f.dist[k] < 0.5) return { x: tx, y: ty, z: tz, dist: f.dist[k], climb: 0 };
  const c = r.centre(best);
  return { x: c.x, y: c.y, z: c.z, dist: f.dist[k], climb: c.y - r.h[k] };
}

// Path length from a point to a target (Infinity if out of reach)
export function pathDist(id, x, y, z, tx, ty, tz, time) {
  const r = regionAt(x, z);
  if (!r || r !== regionAt(tx, tz)) return Infinity;
  const f = r.field(id, tx, ty, tz, time);
  const k = r.nodeNear(x, y, z);
  return k < 0 ? Infinity : f.dist[k];
}

// (for tests)
export const navStats = () => (fresh(), REGIONS).map((r) => ({ id: r.id, built: r.built, nodes: r.built ? r.h.length : 0 }));
