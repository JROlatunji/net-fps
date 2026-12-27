// Can clumsy people (clumsy.mjs) get through level 3's decks, and only if they do what each of them wants?
// node scripts/test-decks-people.mjs [how many] [games] [play | mash]     CP=25, 26 or 27: from which deck
// play: they know what's wanted, a bit late, get it wrong now and then, and get each other up. mash: they hit whatever's nearest, and that mustn't be enough.
// (to try numbers out: TUNE='{"kinds":{"24":{"dmg":12}},"T":{"starer":{"stare":8}}}')
import { fileURLToPath } from 'node:url';
import { KINDS, BEARER, CLIMBING, KNEELER, packHorde } from '../js/horde.js';
import { STATION } from '../js/level3.js';
import { DECKS } from '../js/deckplan.js';
import { deckJob } from '../js/decksbot.js';
import { T as RULES, slotOf } from '../js/lords.js';
import { addPlayer, applyInput, createWorld, tickWorld } from '../js/sim.js';
import { Clumsy } from './clumsy.mjs';
import { RIFLE as GUNS } from '../js/rifles.js';

if (process.env.TUNE) {
  const t = JSON.parse(process.env.TUNE);
  for (const [k, v] of Object.entries(t.kinds ?? {})) Object.assign(KINDS[k], v);
  for (const [k, v] of Object.entries(t.T ?? {})) Object.assign(RULES[k], v);
}
const DT = 1 / 30;
const CAST = ['groom', 'bestman', 'maid', 'manager', 'crasher', 'dj', 'bartender', 'ex'];
export function play(n, seed, how, limit, cp = 25) {
  const w = createWorld({ map: STATION, seed, startCp: cp });
  if (w.dir.stage === 'nearly') (w.dir.t = 99), tickWorld(w, 1 / 60); // (the scene before the first of them)
  const who = Array.from({ length: n }, (_, i) => [addPlayer(w, 'p' + i, undefined, CAST[i % 8]), new Clumsy(seed * 31 + i), {}]);
  for (const [p] of who) p.bot = true; // (only so that deckJob sees them all as the ones who do the work)
  const out = { done: false, t: 0, wipes: 0, downs: 0, falls: 0, wrong: 0, got: 0, hurt: 0, at: [0, 0, 0], last: 0, most: 0 };
  let seq = 0;
  for (let t = 0; t < limit; t += DT) {
    const h = w.horde;
    const V = w.dir.dk;
    const packed = packHorde(h);
    for (const [p, c, mind] of who) {
      const foes = [];
      for (let i = 0; i < h.used; i++) if (h.on[i] && (h.kind[i] === KNEELER || h.kind[i] === BEARER) && h.state[i] !== CLIMBING && Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) < 8) foes.push({ id: h.id[i], x: h.x[i], z: h.z[i] });
      let goal = null;
      let hit = null;
      let jump = false;
      if (how === 'mash') {
        let best = 1e9;
        for (let i = 0; i < h.used; i++) if (h.on[i]) { const d = Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z); if (d < best) (best = d), (goal = { x: h.x[i], z: h.z[i] }), (hit = KINDS[h.kind[i]].own && d < KINDS[h.kind[i]].radius + 2 ? goal : null); }
        if (V.act !== 'fight' || !goal) goal = { x: 0, z: V.act === 'altar' ? -213 : DECKS[V.n][V.act === 'clear' ? 'z0' : 'z1'] - 5 };
      } else {
        // (they make up their minds every so often, not thirty times a second)
        if (!mind.job || (mind.left -= DT) <= 0) (mind.job = deckJob(w, p, packed)), (mind.left = 0.35 + 0.9 * c.rnd()), (mind.slip = c.rnd() < 0.1);
        const { job, at, id, hop } = mind.job;
        const i = id ? slotOf(h, id) : -1;
        goal = { x: at[0], z: at[2] };
        if (job === 'choir' && mind.slip && V.choir && !V.choir.done) { const o = V.choir.row.find((q) => q.id && q.id !== id); if (o) (goal = { x: o.x, z: o.z + 1 }), (hit = { x: o.x, z: o.z }); }
        else if (i >= 0 && Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) < KINDS[h.kind[i]].radius + 2.1) hit = { x: h.x[i], z: h.z[i] };
        if (hit && job === 'hit' && V.lords.find((L) => L.id === id)?.what === 'starer' && Math.hypot(goal.x - p.m.x, goal.z - p.m.z) > 1.6) hit = null;
        jump = Boolean(hop && hit);
        const down = who.find(([o]) => o !== p && o.c.down && Math.hypot(o.m.x - p.m.x, o.m.z - p.m.z) < 12)?.[0];
        if (down && !['cut', 'hop', 'stared'].includes(job)) (goal = { x: down.m.x, z: down.m.z }), (hit = null);
        const aid = !down && p.c.hp < 50 ? w.pickups.filter((k) => !k.used && Math.hypot(k.x - p.m.x, k.z - p.m.z) < 20)[0] : null;
        if (aid) (goal = { x: aid.x, z: aid.z }), (hit = null);
        if (down && Math.hypot(down.m.x - p.m.x, down.m.z - p.m.z) < 1.8) { applyInput(w, p.id, { ...c.input(p.m, [], null, DT), use: true, atk: false }); continue; }
      }
      const input = c.input(p.m, hit ? foes.filter((f) => Math.hypot(f.x - p.m.x, f.z - p.m.z) < 1.2) : foes, goal, DT, { hit, rush: ['cut', 'fetch', 'hop', 'stared', 'on', 'plug'].includes(mind.job?.job) });
      // (level 3's rifles: rifles.js. They pull the trigger at whatever's nearest in front of them, aiming a bit off, as they swing a bottle anywhere else; the pulse rifle a press at a time)
      if (p.c.gun) {
        const A = GUNS[p.c.gun];
        let best = null;
        for (let i = 0; i < h.used; i++) {
          if (!h.on[i] || h.state[i] === CLIMBING || h.y[i] < -1) continue;
          const L = V.lords.find((o) => o.id === h.id[i]);
          if (L && (!L.up || L.dead)) continue;
          const d = Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z);
          const off = Math.abs(Math.atan2(Math.sin(Math.atan2(-(h.x[i] - p.m.x), -(h.z[i] - p.m.z)) - input.yaw), Math.cos(Math.atan2(-(h.x[i] - p.m.x), -(h.z[i] - p.m.z)) - input.yaw)));
          if (d < A.range * 0.7 && off < 0.5 && (!best || d < best.d)) best = { i, d };
        }
        if (best) {
          const i = best.i;
          input.pitch = Math.atan2(h.y[i] + KINDS[h.kind[i]].height * 0.55 - (p.m.y + 1.6), Math.max(0.5, best.d)) + (c.rnd() - 0.5) * 0.12;
          input.atk = p.c.gun === 1 ? c.held < 0.4 : c.held < 0.1;
        } else input.atk = false;
      }
      // (big enough to hit from further off than a button is; and mashing, if they're held)
      if (!p.c.gun && hit && Math.hypot(hit.x - p.m.x, hit.z - p.m.z) < 4) input.atk = c.held < 0.1;
      if (p.c.held) input.use = c.held < 0.2;
      if (jump) input.jump = p.m.g ? c.held < 0.25 : p.m.vy > 0;
      if (jump) input.f = 0;
      applyInput(w, p.id, input);
    }
    tickWorld(w, DT);
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'wipe') out.wipes++, (out.when ??= []).push('wipe ' + Math.round(t));
      if (e.k === 'deck' && e.what === 'burnt') out.burnt = (out.burnt ?? 0) + 1;
      if (e.k === 'deck' && ['dead', 'up', 'plug'].includes(e.what)) (out.when ??= []).push(e.what + ' ' + (e.who ?? '') + ' ' + Math.round(t));
      if (e.k === 'down') out.downs++;
      if (e.k === 'hurt') (out.hurt += e.dmg ?? 0), (out.by ??= {}), (out.by[e.dmg] = (out.by[e.dmg] ?? 0) + e.dmg);
      if (e.k === 'deck' && ['wrong', 'got'].includes(e.what)) out[e.what]++;
      if (e.k === 'deck' && e.what === 'fell') out.falls++;
    }
    out.at[w.dir.dk.n] += DT, (out.most = Math.max(out.most, h.alive)), (out.t = t);
    if (w.dir.dk.act === 'on') { out.done = true; break; }
  }
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const n = Number(process.argv[2]) || 4;
  const games = Number(process.argv[3]) || 6;
  let bad = 0;
  for (const how of process.argv[4] ? [process.argv[4]] : ['play', 'mash']) {
    const all = Array.from({ length: games }, (_, k) => play(n, k + 1, how, how === 'play' ? 1200 : 420, Number(process.env.CP) || 25));
    const mean = (f) => all.reduce((a, o) => a + f(o), 0) / games;
    const through = all.filter((o) => o.done).length;
    console.log(`${n} clumsy, ${how}: ${through} of ${games} through, ${mean((o) => o.t).toFixed(0)} s (${[0, 1, 2].map((k) => mean((o) => o.at[k]).toFixed(0)).join(' + ')}), ${mean((o) => o.wipes).toFixed(1)} wipes, ${mean((o) => o.downs).toFixed(1)} downs, ${mean((o) => o.falls).toFixed(1)} falls, ${mean((o) => o.wrong).toFixed(1)} wrong, stared out ${mean((o) => o.got).toFixed(1)}, hurt ${mean((o) => o.hurt / n).toFixed(0)} each`);
    if (how === 'play' && (through < games * 0.6 || mean((o) => o.wipes) > 6)) (bad = 1), console.log('too hard for real people');
    if (how === 'play' && n > 2 && mean((o) => o.downs) < 2) (bad = 1), console.log('nothing happening');
    if (how === 'mash' && through) (bad = 1), console.log('you can get through without doing any of it');
  }
  process.exit(bad);
}
