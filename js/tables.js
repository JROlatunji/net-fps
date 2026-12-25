// The tables in the wedding's bar pull out, between one bar melting and the next (rules, with no three.js: chem.js runs it, js/leaves.js draws it).
// The Groom, Dec 26: “You can change the layout or the layout between runs… to meet your goal of making the level more cooperative”.
//
// A leaf slides out of each end of a row till it's shut right across the room. It was already so that anybody can jump the tables but whoever's
// carrying the concoction, who can't jump at all. So now there's no walking it to the door: somebody has to be over there first, to catch it, and
// it takes one more of you for every row. (As many rows as there are enough of you for. Rats and the Breakthrough climb over.)

import { CHEM, UP } from './level2.js';

// The rows with a gap to shut, nearest the taps first: the gate, how far down the room, and the gaps [x from, to]. h: how high a leaf is; lip:
// how much further it sticks out than the table, either side (less, and nav.js finds no way over two of them: its grid just misses the top)
export const LEAF = { h: 1, lip: 0.12 };
export const ROWS = [
  { gate: 'leafA', z: CHEM.benches[0][2], gaps: [[CHEM.x0, CHEM.benches[0][0]], [CHEM.benches[0][1], CHEM.x1]] },
  { gate: 'leafB', z: CHEM.benches[1][2], gaps: [[CHEM.benches[1][1], CHEM.benches[2][0]]] },
  { gate: 'leafC', z: CHEM.benches[3][2], gaps: [[CHEM.x0, CHEM.benches[3][0]], [CHEM.benches[3][1], CHEM.x1]] },
  { gate: 'leafD', z: CHEM.benches[4][2], gaps: [[CHEM.benches[4][1], CHEM.benches[5][0]]] },
];

// Which are shut for the run after `poured` bars, with n of you: none for the first two. Then one (two, for four of you or more). And on the last,
// as many as there are of you to get it over: with up to five of you, everybody has to have it
const SHUT = [[], [1], [1, 3], [1, 2, 3], [0, 1, 2, 3]];
const rowsFor = (poured, n) => (poured < 2 ? 0 : poured < 3 ? (n < 2 ? 0 : n < 4 ? 1 : 2) : Math.max(0, Math.min(4, n - 1)));
export const SHUTS = { only: null, set(rows) { this.only = rows; } }; // (for scripts/test-together.mjs, to try others)
export const shutFor = (poured, n) => (SHUTS.only ?? SHUT[rowsFor(poured, n)]).map((k) => ROWS[k]);
export const shutNow = (w) => (w.dir.c && !w.dir.c.room && !w.dir.c.done ? shutFor(w.dir.c.poured, w.players.size) : []);

// How many shut rows are behind you, on the way to the door
export const legOf = (z, rows) => rows.reduce((n, r) => n + (z < r.z ? 1 : 0), 0);
// How many of you it takes to get it there: they've to be on one side and then the other, and nobody twice
export const hands = (rows) => Math.max(2, rows.length + 1);
export function longest(players) {
  const clean = [0, 1].map((s) => players.filter((p) => p.side === s && !p.mut).length);
  return 2 * Math.min(...clean) + (clean[0] === clean[1] ? 0 : 1);
}

// Every tick: the gates, as they should be
export function setTables(w) {
  const rows = shutNow(w);
  for (const r of ROWS) w.gates[r.gate] = rows.includes(r) ? 1 : 0;
}

// (level2.js layLab: as solid as the rest of the table)
export function layLeaves(box) {
  for (const { gate, z, gaps } of ROWS) for (const [x0, x1] of gaps) box('lab', x0, x1, UP, UP + LEAF.h, z - CHEM.bench.deep / 2 - LEAF.lip, z + CHEM.bench.deep / 2 + LEAF.lip, { gate });
}
