// The tables in the wedding's bar, and the robots who see to them (rules, with no three.js: chem.js runs it, js/leaves.js draws it). The Groom, Dec 26: “robots
// spawn in and move things around”; and there's nothing but the bar in there for the practice: once a bar's melted Dr Quench's surgeons, who are all the
// waiters he's got, come down through the ceiling WITH the tables, and some of them stay, and come for you. The rows they shut while you're carrying it: walls.js.

import { CHEM, UP } from './level2.js';
import { solidAt } from './geo.js';
import { ROBOT, damageHotdog, spawnHotdog } from './horde.js';
import { ROWS } from './walls.js';

// after, late: s after a bar melts that they come, and at the latest, if he's something to say first; lands: s one takes to come down; look: s it stands back
// from the table it's brought; crush: m from where one comes down it hurts, and by how much
export const LEAF = { after: 1.2, late: 10, lands: 0.5, look: 1.3, crush: 1.3, dmg: 10 };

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

// The tables themselves: not the bar, but every other row of them: the gate, which of CHEM.benches, and s after the first that it comes down
export const TABLES = [{ gate: 'tableB', of: [1, 2], wait: 0 }, { gate: 'tableC', of: [3], wait: 0.5 }, { gate: 'tableD', of: [4, 5], wait: 1 }];
export const tableOf = (n) => TABLES.findIndex((t) => t.of.includes(n));
const under = (n) => [(CHEM.benches[n][0] + CHEM.benches[n][1]) / 2, CHEM.benches[n][2] - OFF]; // (the robot that brings it)
const laid = (c) => c.poured > 0; // (none in the practice)

// The robots that stay, once it's done: how many, by how many bars and how many of you; s after it's finished that they turn on you. Claude's, NOT approved
export const STAFF = { stay: (k, n) => (n < 3 ? [0, 1, 1, 1] : n < 6 ? [0, 2, 1, 2] : [0, 3, 3, 4])[Math.min(3, k)], after: 0.35, hp: 170 };

// Every tick: once a bar's melted, in they come. (As he says so, if he's going to)
const CUE = { tab1: 0.9, tab5: 1.2, tab3: 2.2 }; // s into what he's saying
function cue(w, c) {
  const d = w.dir;
  const id = ['', 'tab1', 'tab5', 'tab3'][Math.min(3, c.poured)];
  if (d.talking?.id === id && w.time < d.talkTill) return w.time - d.talkFrom > CUE[id];
  return !d.lines.some((l) => l.id === id) && c.t > LEAF.after;
}
export function setTables(w) {
  const { c } = w.dir;
  const put = () => TABLES.forEach(({ gate }) => (w.gates[gate] = laid(c) ? 1 : 0));
  if (c.slid !== c.poured) {
    const bring = laid(c) && !w.gates.tableB;
    if (laid(c) && c.act === 'mix' && c.t < LEAF.late && !cue(w, c)) return;
    c.slid = c.poured;
    c.jobs = null;
    // (they've already made one, or it's all over? Too late to wait)
    if (!laid(c) || c.act !== 'mix' || c.done) return put();
    // (no tables to bring? Then the ones that stay just come)
    if (!bring) return put(), staff(w, STAFF.stay(c.poured, w.players.size));
    c.jobs = TABLES.flatMap((t) => t.of.map((n) => ({ gate: t.gate, at: under(n), bench: CHEM.benches[n], lands: LEAF.lands + t.wait, free: LEAF.lands + t.wait + LEAF.look })));
    // (the ones that stay: spread about, so they're not all in the one place)
    const n = Math.min(c.jobs.length, STAFF.stay(c.poured, w.players.size));
    for (let k = 0; k < n; k++) c.jobs[Math.floor(((k + 0.5) * c.jobs.length) / n)].stays = true;
    c.slidAt = w.time;
    w.events.push({ k: 'tables', x: CHEM.door, y: UP + 1, z: -207, n: c.jobs.length });
  }
  if (!c.jobs) return;
  const t = w.time - c.slidAt;
  for (const j of c.jobs) {
    if (!j.landed && t >= j.lands) (j.landed = true), (w.gates[j.gate] = 1), land(w, ...j.at), drop(w, j.bench);
    if (!j.freed && t >= j.free) (j.freed = true), j.stays && arrive(w, { kind: 'walk', x: j.at[0], y: UP, z: j.at[1], spread: 0, yaw: Math.PI });
  }
  if (c.jobs.every((j) => j.freed)) (c.jobs = null), put();
}
function arrive(w, spawn) {
  const i = spawnHotdog(w.horde, ROBOT, spawn, true, w.rand);
  if (i >= 0) (w.horde.hp[i] = STAFF.hp), w.events.push({ k: 'staff', x: spawn.x, y: UP + 1.5, z: spawn.z });
}
function staff(w, n) {
  const spots = CHEM.bands.slice(1).flatMap((z) => [5, 13.5, 22].map((x) => [x, z])).filter(([x, z]) => !solidAt(x, UP + 0.5, z));
  for (let k = 0; k < n && spots.length; k++) {
    const [[x, z]] = spots.splice(Math.floor(w.rand() * spots.length), 1);
    arrive(w, { kind: 'drop', x, y: UP, z, from: CHEM.top - UP - 0.2, spread: 0 });
  }
}
// A whole table, coming down on you: it hurts, and you're out from under it, whichever side's nearer
function drop(w, [x0, x1, z]) {
  const deep = CHEM.bench.deep / 2 + 0.4;
  for (const p of w.players.values()) if (p.m.x > x0 - 0.4 && p.m.x < x1 + 0.4 && Math.abs(p.m.z - z) < deep && p.m.y < UP + CHEM.bench.h) {
    if (!p.c.down) w.hurt(p, LEAF.dmg, p.m.x, z, true);
    p.m.z = z + (p.m.z < z ? -deep : deep) * 1.02;
  }
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.x[i] > x0 && h.x[i] < x1 && Math.abs(h.z[i] - z) < deep) damageHotdog(h, i, 400, h.x[i], z, 1, 4, w.events, null, 'boom', w.time);
}
function land(w, x, z) {
  for (const p of w.players.values()) if (!p.c.down && Math.hypot(p.m.x - x, p.m.z - z) < LEAF.crush) w.hurt(p, LEAF.dmg, x, z, true);
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && Math.hypot(h.x[i] - x, h.z[i] - z) < LEAF.crush) damageHotdog(h, i, 400, x, z, 1, 4, w.events, null, 'boom', w.time);
}
// For everyone's screens: are they out
export const packTables = (c) => (c.slid > 0 ? 1 : 0);
