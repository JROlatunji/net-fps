// The tables in the wedding's bar pull out, between one bar melting and the next (rules, with no three.js: chem.js runs it, js/leaves.js draws it).
// The Groom, Dec 26: “You can change the layout or the layout between runs… to meet your goal of making the level more cooperative”.
//
// His robots do it (the Groom, Dec 26: “a better reason for tables to be rearranged… robots spawn in and move things around”): people always leave Dr
// Quench's dos early, so his surgeons, who are all the waiters he's got, come down through the ceiling and haul a leaf out of each end of a row till it's
// shut right across the room, and push back the ones that aren't wanted (movers.js draws them). It was already so that anybody can jump the tables but whoever's
// carrying the concoction, who can't jump at all. So now there's no walking it to the door: somebody has to be over there first, to catch it, and
// it takes one more of you for every row. (As many rows as there are enough of you for. Rats and the Breakthrough climb over.)

import { CHEM, UP } from './level2.js';
import { damageHotdog } from './horde.js';

// The rows with a gap to shut, nearest the taps first: the gate, how far down the room, and the gaps [x from, to]. h: how high a leaf is; lip:
// how much further it sticks out than the table, either side (less, and nav.js finds no way over two of them: its grid just misses the top); after,
// late: s after a bar melts that they start, and at the latest, if he's something to say first; takes: s till they're shut, from there: lands: s a
// robot takes to come down; grip: s it takes to get hold; and the rest of it's hauling. crush: m from where one comes down it hurts, and by how much
export const LEAF = { h: 1, lip: 0.12, after: 1.2, late: 10, takes: 4.2, lands: 0.5, grip: 0.4, crush: 1.3, dmg: 10 };
export const ROWS = [
  { gate: 'leafA', z: CHEM.benches[0][2], gaps: [[CHEM.x0, CHEM.benches[0][0]], [CHEM.benches[0][1], CHEM.x1]] },
  { gate: 'leafB', z: CHEM.benches[1][2], gaps: [[CHEM.benches[1][1], CHEM.benches[2][0]]] },
  { gate: 'leafC', z: CHEM.benches[3][2], gaps: [[CHEM.x0, CHEM.benches[3][0]], [CHEM.benches[3][1], CHEM.x1]] },
  { gate: 'leafD', z: CHEM.benches[4][2], gaps: [[CHEM.benches[4][1], CHEM.benches[5][0]]] },
];

// Which are shut for the run after `poured` bars, with n of you (ROWS): none for the first two; then two, and then nearly all of them, so with four of
// you everybody has to have it. (Not the same ones again: he moves them about. And on the last the bar's own ends are, so whoever starts throws it
// straight over the bar, and can jump it and look after the next one. Further to go first, and they'd be on their own with it.) Fewer, for fewer of you
const shut = (poured, n) => (poured < 2 || n < 2 ? [] : poured < 3 ? (n < 3 ? [1] : [1, 3]) : n < 3 ? [1] : n < 4 ? [0, 2] : n < 8 ? [0, 2, 3] : [0, 1, 2, 3]);
export const SHUTS = { only: null, set(rows) { this.only = rows; } }; // (for scripts/test-together.mjs, to try others)
export const shutFor = (poured, n) => (SHUTS.only ?? shut(poured, n)).map((k) => ROWS[k]);
export const shutNow = (w) => (w.dir.c && !w.dir.c.room && !w.dir.c.done ? shutFor(w.dir.c.poured, w.players.size) : []);

// The leaves, one to a robot: [row, x from, x to, which way it comes out of: -1 the west]. From both sides, where there's a table each side of the
// gap; or out to the wall
export const LEAVES = ROWS.flatMap(({ gaps }, n) => gaps.flatMap(([x0, x1]) => {
  const [west, east, mid] = [x0 > CHEM.x0 + 0.1, x1 < CHEM.x1 - 0.1, (x0 + x1) / 2];
  return west && east ? [[n, x0, mid, -1], [n, mid, x1, 1]] : [[n, x0, x1, west ? -1 : 1]];
}));
// Where the robot for one stands, on the door's side of it, looking back at you over it. k: how far out the leaf is (0 to 1)
export const OFF = 1.05; // m off the middle of the table
export function stands([n, x0, x1, from], k) {
  const lead = from < 0 ? x0 + (x1 - x0) * k : x1 - (x1 - x0) * k;
  return [Math.min(CHEM.x1 - 1.3, Math.max(CHEM.x0 + 1.3, lead + from * 0.9)), ROWS[n].z - OFF];
}

// How many shut rows are behind you, on the way to the door
export const legOf = (z, rows) => rows.reduce((n, r) => n + (z < r.z ? 1 : 0), 0);
// How many of you it takes to get it there: they've to be on one side and then the other, and nobody twice
export const hands = (rows) => Math.max(2, rows.length + 1);
export function longest(players) {
  const clean = [0, 1].map((s) => players.filter((p) => p.side === s && !p.mut).length);
  return 2 * Math.min(...clean) + (clean[0] === clean[1] ? 0 : 1);
}

// Every tick: the gates, as they should be. (He pulls them out as he says so, if he's going to; and one's not in your way till it's out)
const CUE = { tab1: 0.9, tab3: 2.2 }; // s into what he's saying that they start
function cue(w, c) {
  const d = w.dir;
  const id = c.poured < 3 ? 'tab1' : 'tab3';
  if (d.talking?.id === id && w.time < d.talkTill) return w.time - d.talkFrom > CUE[id];
  return !d.lines.some((l) => l.id === id) && c.t > LEAF.after;
}
export function setTables(w) {
  const { c } = w.dir;
  const rows = shutNow(w);
  if (c.slid !== c.poured) {
    const same = ROWS.every((r) => Boolean(w.gates[r.gate]) === rows.includes(r));
    if (!same && c.act === 'mix' && c.t < LEAF.late && !cue(w, c)) return;
    c.slid = c.poured;
    // (whatever they're all doing, nobody's shut in till it's there. Unless they've already made one: too late to wait)
    const haul = !same && rows.length > 0 && c.act === 'mix';
    c.slidAt = haul ? w.time : -99;
    if (haul) {
      c.moving = ROWS.filter((r) => Boolean(w.gates[r.gate]) !== rows.includes(r)).map((r) => ROWS.indexOf(r));
      w.events.push({ k: 'tables', x: CHEM.door, y: UP + 1, z: rows.at(-1).z, n: rows.length });
    }
  }
  const t = w.time - c.slidAt;
  // (and mind out from under them)
  if (c.moving && t >= LEAF.lands) {
    for (const leaf of LEAVES) if (c.moving.includes(leaf[0])) land(w, ...stands(leaf, rows.includes(ROWS[leaf[0]]) ? 0 : 1));
    c.moving = null;
  }
  if (t >= LEAF.takes) for (const r of ROWS) w.gates[r.gate] = rows.includes(r) ? 1 : 0;
}
function land(w, x, z) {
  for (const p of w.players.values()) if (!p.c.down && Math.hypot(p.m.x - x, p.m.z - z) < LEAF.crush) w.hurt(p, LEAF.dmg, x, z, true);
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && Math.hypot(h.x[i] - x, h.z[i] - z) < LEAF.crush) damageHotdog(h, i, 400, x, z, 1, 4, w.events, null, 'boom', w.time);
}
// For everyone's screens: which are out, or on their way (a bit each)
export const packTables = (c, n) => (c.done || c.room || c.slid === undefined ? 0 : shutFor(c.slid, n).reduce((a, r) => a | (1 << ROWS.indexOf(r)), 0));

// (level2.js layLab: as solid as the rest of the table)
export function layLeaves(box) {
  for (const { gate, z, gaps } of ROWS) for (const [x0, x1] of gaps) box('lab', x0, x1, UP, UP + LEAF.h, z - CHEM.bench.deep / 2 - LEAF.lip, z + CHEM.bench.deep / 2 + LEAF.lip, { gate });
}
