// The rows of tables that shut while you're carrying the concoction, in level 2's bar (rules, with no three.js: chem.js runs it, js/wallview.js draws it).
// The Groom, Dec 26: “tables that slowly come in and block off the player with the concoction from a section so it requires them to throw it”.
//
//   wait   his robots hang over the row they're going to shut, so you can see which, and get people past it before anybody picks it up
//   going  it's been picked up: they drag it shut, timed to get there just before whoever's carrying it does. Free hands are quicker, if they go at once
//   shut   stacked too high for anybody to jump (his: yes). You can throw over it, and see through it
//   open   it's landed on the other side, so it opens again (his: yes) and everybody can catch up; and the next one's going
//
// Lose the concoction and they all open, and wait again.

import { CHEM, UP } from './level2.js';
import { pathDist } from './nav.js';

// All Claude's numbers, NOT approved. h: m high; lip: m it sticks out past the table, either side; shuts: how far over it is that it's solid (0 to 1); slow:
// s it takes with nobody carrying it near; quick: s it takes at the least; ahead: s before whoever's carrying it gets there that it's shut; near: m from you
// that somebody has to be, or you're on your own
export const WALL = { h: 1.85, lip: 0.12, shuts: 0.85, slow: 6, quick: 1, ahead: 0.6, near: 7 };
export const ROWS = [
  { gate: 'leafA', z: CHEM.benches[0][2], gaps: [[CHEM.x0, CHEM.benches[0][0]], [CHEM.benches[0][1], CHEM.x1]] },
  { gate: 'leafB', z: CHEM.benches[1][2], gaps: [[CHEM.benches[1][1], CHEM.benches[2][0]]] },
  { gate: 'leafC', z: CHEM.benches[3][2], gaps: [[CHEM.x0, CHEM.benches[3][0]], [CHEM.benches[3][1], CHEM.x1]] },
  { gate: 'leafD', z: CHEM.benches[4][2], gaps: [[CHEM.benches[4][1], CHEM.benches[5][0]]] },
];
// Which, by how many bars and how many of you: none in the practice, then one, two and three; and never more than there are of you to get past them.
// (Not the bar's own ends: you're there in two seconds)
const plan = (k, n) => (k < 1 || n < 2 ? [] : k < 2 || n < 3 ? [1] : k < 3 ? [1, 3] : n < 4 ? [1, 2] : [1, 2, 3]);
export const SHUTS = { only: null, set(rows) { this.only = rows; } }; // (for scripts/test-together.mjs, to try others)
export const wallsFor = (poured, n) => (SHUTS.only ?? plan(poured, n)).map((k) => ROWS[k]);
// This run's, the ones that have opened again as well
export const shutNow = (w) => (w.dir.c && !w.dir.c.room && !w.dir.c.done ? w.dir.c.walls ?? wallsFor(w.dir.c.poured, w.players.size) : []);
// How many still to get it over, from z
const left = (c, z) => (c.walls ?? []).filter((r) => r.state !== 'open' && z > r.z).length;

// How many of the rows are behind you, on the way to the door
export const legOf = (z, rows) => rows.reduce((n, r) => n + (z < r.z ? 1 : 0), 0);
// How many of you it takes to get it there, nobody twice
export const hands = (rows) => Math.max(2, rows.length + 1);
// Which bit of the room you're in, by what's shut just now
export const section = (w, z) => ROWS.reduce((n, r) => n + (w.gates[r.gate] && z < r.z ? 1 : 0), 0);
// Are you by yourself: nobody on their feet near you, with none of the rows between you (shut, or about to be)? Fewer rats, then: there's nobody to help
export function alone(w, p) {
  const all = w.dir.c?.walls;
  if (!all?.length) return false;
  const rows = all.filter((r) => r.state !== 'open');
  return ![...w.players.values()].some((o) => o !== p && !o.c.down && legOf(o.m.z, rows) === legOf(p.m.z, rows) && Math.hypot(o.m.x - p.m.x, o.m.z - p.m.z) < WALL.near);
}

// Could the ones who aren't green still get it there from here?
export function canFinish(w) {
  const { c } = w.dir;
  const clean = [...w.players.values()].filter((p) => !p.mut).length;
  if (c.act === 'held') return clean - 1 >= left(c, w.players.get(c.by)?.m.z ?? 0);
  if (c.act === 'fly' || c.act === 'floor') return clean >= left(c, c.land[2]) + 1;
  return clean >= Math.min(w.players.size, Math.max(2, (c.walls ?? wallsFor(c.poured, w.players.size)).length + 1));
}

const DEEP = CHEM.bench.deep / 2 + WALL.lip;
// How long till they could be there, at a walk (s)
function eta(w, p, row) {
  const n = ROWS.findIndex((r) => r.gate === row.gate);
  const all = row.gaps.map(([x0, x1], k) => {
    const x = Math.min(x1 - 0.6, Math.max(x0 + 0.6, p.m.x));
    const far = pathDist(`gap${n}${k}`, (x0 + x1) / 2, UP, row.z, p.m.x, p.m.y, p.m.z, w.time) - (x1 - x0) / 2;
    return Math.max(Number.isFinite(far) ? far : 0, Math.hypot(x - p.m.x, row.z - p.m.z) - DEEP);
  });
  return Math.min(...all) / CHEM.brisk;
}
// Nobody's left stood in it: out the nearer side; but whoever's got it, back the way they came
function clear(w, row, holder) {
  for (const p of w.players.values()) {
    if (Math.abs(p.m.z - row.z) >= DEEP + 0.36 || p.m.y > UP + WALL.h || !row.gaps.some(([a, b]) => p.m.x > a - 0.4 && p.m.x < b + 0.4)) continue;
    p.m.z = row.z + (p !== holder && p.m.z < row.z + 0.3 ? -1 : 1) * (DEEP + 0.4);
  }
}
const set = (w, c) => {
  c.walls = c.done ? [] : wallsFor(c.poured, w.players.size).map((r) => ({ ...r, k: 0, state: 'wait' }));
  c.wallKey = `${c.poured} ${w.players.size}`;
  for (const r of ROWS) w.gates[r.gate] = 0;
};
// Every tick. go(): the first one's started
export function stepWalls(w, c, dt, go) {
  const still = c.act === 'mix' || c.act === 'ready';
  if (!c.walls || c.done || (still && (c.wallKey !== `${c.poured} ${w.players.size}` || c.walls.some((r) => r.state !== 'wait')))) set(w, c);
  if (still || c.done) return;
  const holder = c.act === 'held' ? w.players.get(c.by) : null;
  const at = holder ? holder.m.z : c.act === 'floor' ? c.at[2] : null;
  for (const r of c.walls) {
    if (r.state === 'open') continue;
    if (at !== null && at < r.z - DEEP) {
      // (it's over: open again)
      if (w.gates[r.gate]) w.events.push({ k: 'rowopen', x: CHEM.door, y: UP + 1, z: r.z });
      Object.assign(r, { state: 'open', k: 0 });
      w.gates[r.gate] = 0;
      continue;
    }
    if (r.state === 'wait') (r.state = 'going'), w.events.push({ k: 'rowgo', x: CHEM.door, y: UP + 1, z: r.z }), go();
    if (r.state === 'going') {
      const by = holder ? Math.max(0.05, eta(w, holder, r) - WALL.ahead) : Infinity;
      r.k = Math.min(1, r.k + dt * Math.min(1 / WALL.quick, Math.max(1 / WALL.slow, (WALL.shuts - r.k) / by)));
      if (r.k >= WALL.shuts) {
        r.state = 'shut';
        w.gates[r.gate] = 1;
        clear(w, r, holder);
        w.events.push({ k: 'rowshut', x: CHEM.door, y: UP + 1, z: r.z });
      }
    } else r.k = Math.min(1, r.k + dt / WALL.quick);
    return; // (one at a time)
  }
}
// For everyone's screens, a number for each of ROWS: -1 it's not one of them, 0 they're waiting, up to 100 how far over it is, 200 it's open again
export const packWalls = (c) => ROWS.map((r) => {
  const o = c.walls?.find((q) => q.gate === r.gate);
  return !o ? -1 : o.state === 'open' ? 200 : Math.round(o.k * 100);
});

// (level2.js layLab: solid, once they're shut)
export function layWalls(box) {
  for (const { gate, z, gaps } of ROWS) for (const [x0, x1] of gaps) box('lab', x0, x1, UP, UP + WALL.h, z - DEEP, z + DEEP, { gate });
}
