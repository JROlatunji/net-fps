// Can clumsy people (clumsy.mjs) get through Quarantine, and is there enough going on?
// node scripts/test-people.mjs [how many] [games]   (ROOM=2: only the steriliser)
// (to try numbers out: TUNE='{"dmg":4,"dressedrun":3.5,"slots":2,"hunt":[3,2.5]}')
import { LAB, BUTTONS, QUARANTINE, WARD_CP, hallOf, sideOf } from '../js/level2.js';
import { setMap } from '../js/level1.js';
import { addPlayer, applyInput, createWorld, tickWorld } from '../js/sim.js';
import { DRESSED, INTERN, kindsNow } from '../js/horde.js';
import { wardGoal } from '../js/ward.js';
import { Clumsy } from './clumsy.mjs';

setMap(LAB);
if (process.env.TUNE) {
  const t = JSON.parse(process.env.TUNE);
  for (const k of ['dmg', 'run', 'windup']) if (t[k]) kindsNow()[INTERN][k] = t[k];
  if (t.dressedrun) kindsNow()[DRESSED].run = t.dressedrun;
  if (t.dresseddmg) kindsNow()[DRESSED].dmg = t.dresseddmg;
  for (const k of ['slots', 'every', 'low', 'most', 'charge', 'dressed', 'start', 'quiet']) if (t[k]) QUARANTINE[k] = t[k];
  if (t.tough) QUARANTINE.tough = (n) => t.tough[0] + t.tough[1] * n;
  if (t.hunt) QUARANTINE.hunt = (n) => Math.round(t.hunt[0] + t.hunt[1] * n);
}
const T = 1 / 30;
const LIMIT = 420;
export function play(n, seed) {
  const w = createWorld({ map: LAB, seed, startCp: WARD_CP + (Number(process.env.ROOM) || 0) });
  const cast = ['groom', 'bestman', 'maid', 'manager', 'crasher', 'dj', 'bartender', 'ex'];
  const who = Array.from({ length: n }, (_, i) => [addPlayer(w, 'p' + i, undefined, cast[i % 8]), new Clumsy(seed * 31 + i)]);
  const out = { downs: 0, wipes: 0, hurt: 0, kills: 0, t: 0, done: false, about: 0, swings: 0, quiet: 0, rooms: [], turns: [], hand: 0 };
  let fried = -9;
  let turnAt = 0;
  let ticks = 0;
  let seq = 0;
  let began = 0;
  const last = new Map();
  for (let t = 0; t < LIMIT + 30; t += T) {
    const q = w.dir.q;
    const h = w.horde;
    for (const [p, c] of who) {
      const foes = [];
      for (let i = 0; i < h.used; i++) if (h.on[i] && sideOf(h.x[i]) === p.side && Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) < 8) foes.push({ id: h.id[i], x: h.x[i], z: h.z[i] });
      const g = q && !q.calm ? wardGoal(w, p, []) : null;
      // (hurt, and nothing better to do: the nearest health)
      const aid = p.c.hp < 60 ? w.pickups.filter((k) => !k.used && sideOf(k.x) === p.side && hallOf(k.z) === hallOf(p.m.z)).sort((a, b) => Math.hypot(a.x - p.m.x, a.z - p.m.z) - Math.hypot(b.x - p.m.x, b.z - p.m.z))[0] : null;
      let chased = false;
      for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === DRESSED && sideOf(h.x[i]) === p.side && Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) < 6) chased = true;
      const goal = aid ? { x: aid.x, z: aid.z } : g ? { x: g[0], z: g[2] } : null;
      applyInput(w, p.id, c.input(p.m, foes, goal, T, { rush: chased || Boolean(aid), hit: q && q.on[1 - p.side] > 0 && q.charge[1 - p.side] >= 1 ? BUTTONS[p.side] : null }));
    }
    tickWorld(w, T);
    if (!began && q && !q.calm) began = t;
    if (began && out.rooms.length < q.room) out.rooms.push(t - began);
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'quiet') turnAt = t;
      if (e.k === 'fried' && e.ok) fried = t;
      if (e.k === 'turnwon' && turnAt) out.turns.push(t - turnAt), (turnAt = 0), (out.hand += t - fried > 0.2);
      if (e.k === 'down') out.downs++;
      if (e.k === 'wipe') out.wipes++;
      if (e.k === 'hurt') (out.hurt += e.dmg ?? 0), last.set(e.p, t);
      if (e.k === 'kill') out.kills++;
      if (e.k === 'windup' && began && q?.phase !== 'turn') out.swings++;
    }
    if (began) {
      // (how many are after each of them, and how long anybody's left alone)
      let after = 0;
      for (let i = 0; i < h.used; i++) if (h.on[i]) after++;
      if (q.phase !== 'turn') {
        out.about += after / n; // (in somebody's turn it's meant to be quiet)
        ticks++;
      }
      for (const [p] of who) out.quiet = Math.max(out.quiet, t - (last.get(p.id) ?? began));
    }
    out.t = t - began;
    if (q?.over) {
      out.done = true;
      break;
    }
    if (began && t - began > LIMIT) break;
  }
  out.about /= ticks || 1;
  out.busy = ticks * T || 1;
  return out;
}
const n = Number(process.argv[2]) || 4;
const games = Number(process.argv[3]) || 5;
const all = Array.from({ length: games }, (_, k) => play(n, k + 1));
const mean = (f) => all.reduce((a, o) => a + f(o), 0) / games;
const through = all.filter((o) => o.done).length;
console.log(`${n} clumsy people: ${through} of ${games} got through, in ${mean((o) => o.t).toFixed(0)} s (the reception at ${mean((o) => o.rooms[0] ?? 999).toFixed(0)}, the steriliser at ${mean((o) => o.rooms[1] ?? 999).toFixed(0)}); turns ${mean((o) => o.turns.reduce((a, v) => a + v, 0) / (o.turns.length || 1)).toFixed(0)} s, longest ${Math.max(...all.flatMap((o) => o.turns)).toFixed(0)}; ${(mean((o) => o.hand / (o.turns.length || 1)) * 100).toFixed(0)}% of them won by beating it to death; each: ${(mean((o) => o.downs) / n).toFixed(1)} downs, ${mean((o) => o.wipes).toFixed(1)} wipes, ${mean((o) => (o.hurt / n / o.t) * 60).toFixed(0)} health lost a minute; ${mean((o) => o.kills).toFixed(0)} killed, ${mean((o) => o.about).toFixed(1)} after each at a time, ${mean((o) => (o.swings / n / o.busy) * 60).toFixed(0)} swings at each a minute, longest left alone ${mean((o) => o.quiet).toFixed(0)} s`);
if (mean((o) => o.turns.reduce((a, v) => a + v, 0) / (o.turns.length || 1)) > 32) {
  console.log('the turns drag');
  process.exit(1);
}
if (through < games * 0.8 || mean((o) => o.downs / n / (o.t / 60)) > 1 || mean((o) => o.wipes) > 2) {
  console.log('too hard for real people');
  process.exit(1);
}
// (and too quiet's as broken as too hard)
if (mean((o) => o.about) < 2.5 || mean((o) => (o.swings / n / o.busy) * 60) < 15) {
  console.log('nothing happening');
  process.exit(1);
}
