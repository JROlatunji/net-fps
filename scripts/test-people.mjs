// Can clumsy people (clumsy.mjs) get through Quarantine? node scripts/test-people.mjs [how many] [games]
import { DOORS, LAB, QUARANTINE, WARD_CP, sideOf } from '../js/level2.js';
import { addPlayer, applyInput, createWorld, tickWorld } from '../js/sim.js';
import { DRESSED, INTERN, kindsNow } from '../js/horde.js';
import { Clumsy } from './clumsy.mjs';

// (to try numbers out: TUNE='{"dmg":4,"slots":2,"hunt":[2,2.5],"breather":5}')
if (process.env.TUNE) {
  const t = JSON.parse(process.env.TUNE);
  for (const k of ['dmg', 'run', 'windup']) if (t[k]) kindsNow()[INTERN][k] = t[k];
  for (const k of ['slots', 'every', 'breather', 'most', 'rate', 'stray']) if (t[k]) QUARANTINE[k] = t[k];
  for (const k of ['hunt', 'packs']) if (t[k]) QUARANTINE[k] = (n) => Math.round(t[k][0] + t[k][1] * n);
}
const T = 1 / 30;
const LIMIT = 240;
export function play(n, seed) {
  const w = createWorld({ map: LAB, seed, startCp: WARD_CP });
  const cast = ['groom', 'bestman', 'maid', 'manager', 'crasher', 'dj', 'bartender', 'ex'];
  const who = Array.from({ length: n }, (_, i) => [addPlayer(w, 'p' + i, undefined, cast[i % 8]), new Clumsy(seed * 31 + i)]);
  const out = { downs: 0, wipes: 0, wrong: 0, hurt: 0, kills: 0, t: 0, go: 0, done: false, about: 0, swings: 0, quiet: 0 };
  let ticks = 0;
  const last = new Map(); // when each was last swung at (somebody near them winding up)
  let seq = 0;
  let began = 0;
  for (let t = 0; t < LIMIT + 30; t += T) {
    const q = w.dir.q;
    const h = w.horde;
    for (const [p, c] of who) {
      const foes = [];
      let prey = null;
      for (let i = 0; i < h.used; i++) {
        if (!h.on[i] || sideOf(h.x[i]) !== p.side) continue;
        const o = h.kind[i] === DRESSED ? q?.who.get(h.id[i]) : null;
        if (o) { if (o.n >= 0 && (q.since[p.side] > 4 || q.since[p.side] < 0) && !prey) prey = { id: h.id[i], x: h.x[i], z: h.z[i] }; }
        else if (Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) < 8) foes.push({ id: h.id[i], x: h.x[i], z: h.z[i] });
      }
      // (hurt, they make for the nearest health in their ward)
      const aid = p.c.hp < 60 ? w.pickups.filter((k) => !k.used && sideOf(k.x) === p.side).sort((a, b) => Math.hypot(a.x - p.m.x, a.z - p.m.z) - Math.hypot(b.x - p.m.x, b.z - p.m.z))[0] : null;
      if (aid) prey = { id: 'aid', x: aid.x, z: aid.z };
      // (told who to get, they go for that one once it's in reach)
      const got = prey && !aid && Math.hypot(prey.x - p.m.x, prey.z - p.m.z) < 3.2;
      applyInput(w, p.id, c.input(p.m, q?.calm ? [] : got ? [prey] : aid ? [] : foes, q?.calm ? null : prey ?? { x: DOORS[p.side ?? 0], z: -58 }, T));
    }
    tickWorld(w, T);
    if (!began && q && !q.calm) began = t;
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'down') out.downs++;
      if (e.k === 'wipe') out.wipes++;
      if (e.k === 'wrongone') out.wrong++;
      if (e.k === 'hurt') out.hurt += e.dmg ?? 0;
      if (e.k === 'kill') out.kills++;
      if (e.k === 'windup' && began) out.swings++;
      if (e.k === 'hurt') last.set(e.p, t);
    }
    if (began) {
      // (how many are really after each of them, and how long anybody's left alone)
      let after = 0;
      for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === INTERN && !h.lead[i]) after++;
      out.about += after / n;
      ticks++;
      for (const [p] of who) out.quiet = Math.max(out.quiet, t - (last.get(p.id) ?? began));
    }
    out.go = Math.max(out.go, q?.go ?? 0);
    out.t = t - began;
    if (q?.over) { out.done = true; break; }
    if (began && t - began > LIMIT) break;
  }
  out.about /= ticks || 1;
  return out;
}
const n = Number(process.argv[2]) || 4;
const games = Number(process.argv[3]) || 5;
const all = Array.from({ length: games }, (_, k) => play(n, k + 1));
const mean = (f) => all.reduce((a, o) => a + f(o), 0) / games;
const through = all.filter((o) => o.done).length;
console.log(`${n} clumsy people, ${games} games: ${through} got through, in ${mean((o) => o.t).toFixed(0)} s, to go ${all.map((o) => o.go + 1).join('')}; each: ${(mean((o) => o.downs) / n).toFixed(1)} downs, ${(mean((o) => o.wrong)).toFixed(1)} wrong ones, ${mean((o) => o.wipes).toFixed(1)} wipes, ${(mean((o) => (o.hurt / n / o.t) * 60)).toFixed(0)} health lost a minute, ${mean((o) => o.kills).toFixed(0)} killed, ${mean((o) => o.about).toFixed(1)} after each at a time, longest left alone ${mean((o) => o.quiet).toFixed(0)} s`);
if (through < games * 0.8 || mean((o) => o.downs) / n > 2.5) {
  console.log('too hard for real people');
  process.exit(1);
}
// (and too quiet's as broken as too hard)
if (mean((o) => o.about) < 2.5 || mean((o) => (o.swings / n / o.t) * 60) < 15) {
  console.log('nothing happening');
  process.exit(1);
}
