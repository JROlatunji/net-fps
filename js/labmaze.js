// The stores (level 2's second room): a maze for each side, made out of a number, so every machine that's told the number
// has the same one. No three.js and nothing of the map's in here: level2.js lays every rack there could be, and which of
// them are there just now is SEG (geo.js live). ward.js picks the number, new every go.
//
// `cols` across from the outside wall to the glass, `rows` from the way in to the room at the end; w and d: a cell's size
// (m); thick: a rack's. You come in by the glass (last column, row 0), and the way out's by the outside wall (first
// column, last row).

export const MAZE = { cols: 5, rows: 16, w: 2.79, d: 2.8, thick: 0.6, ceiling: 2.6 };
const { cols: C, rows: R } = MAZE;
const V = R * (C - 1); // racks between columns, then the ones between rows
export const PER_SIDE = V + (R - 1) * C;
export const SEG = { on: new Uint8Array(PER_SIDE * 2), seed: 0, version: 0, sides: null };
export const START = C - 1;
export const EXIT = (R - 1) * C;

// Rack i of a side: which two cells it's between (row * cols + column)
export const between = (i) => (i < V ? [Math.floor(i / (C - 1)) * C + (i % (C - 1)), Math.floor(i / (C - 1)) * C + (i % (C - 1)) + 1] : [i - V, i - V + C]);
const RACKS = Array.from({ length: PER_SIDE }, (_, i) => between(i));
const NEXT = Array.from({ length: R * C }, () => []); // cell → [the cell next door, the rack there'd be between them]
RACKS.forEach(([a, b], i) => (NEXT[a].push([b, i]), NEXT[b].push([a, i])));

const random = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// How many cells it is from cell `from` to every other, round the racks in `on`
export function walk(on, from) {
  const far = new Int16Array(R * C).fill(-1);
  far[from] = 0;
  const queue = [from];
  for (const a of queue) for (const [b, i] of NEXT[a]) if (!on[i] && far[b] < 0) (far[b] = far[a] + 1), queue.push(b);
  return far;
}

function carve(rand) {
  const on = new Uint8Array(PER_SIDE).fill(1);
  const been = new Uint8Array(R * C);
  const path = [START];
  been[START] = 1;
  let last = 0;
  while (path.length) {
    const a = path.at(-1);
    const ways = NEXT[a].filter(([b]) => !been[b]);
    if (!ways.length) {
      path.pop();
      continue;
    }
    // (it'd rather carry on the way it was going: corridors, not a wiggle)
    const on_ = ways.find(([b]) => b - a === last);
    const [b, i] = on_ && rand() < 0.45 ? on_ : ways[Math.floor(rand() * ways.length)];
    last = b - a;
    on[i] = 0;
    been[b] = 1;
    path.push(b);
  }
  // and a few ways through, so that there's more than one way round, and they can come at you from both ends of a corridor
  for (let n = 0; n < 9; ) {
    const i = Math.floor(rand() * PER_SIDE);
    if (on[i]) (on[i] = 0), n++;
  }
  return on;
}

// The maze a number makes. For each side: which racks are there, and how far each cell is from the way out
export function makeMaze(seed) {
  const rand = random(seed);
  return [0, 1].map(() => {
    let best = null;
    // (not a stroll, and not a trek: the best of a few)
    for (let k = 0; k < 14; k++) {
      const on = carve(rand);
      const far = walk(on, EXIT);
      const off = Math.abs(far[START] - 34);
      if (!best || off < best.off) best = { on, far, off, length: far[START] };
      if (off <= 4) break;
    }
    return best;
  });
}

// Put it up
export function layMaze(seed) {
  if (SEG.seed === seed) return;
  SEG.seed = seed;
  SEG.sides = makeMaze(seed);
  SEG.sides.forEach(({ on }, s) => SEG.on.set(on, s * PER_SIDE));
  SEG.version++;
}
