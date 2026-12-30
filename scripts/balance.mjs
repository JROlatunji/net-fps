#!/usr/bin/env node
// Level 3's last fight, played over and over by pretend people (test-gunfight-people.mjs), to set js/cakebalance.js by. Only how many there are, and how much the bosses have, is ever changed (the Groom, Dec 29).
//   node scripts/balance.mjs check [attempts each]            the first go, second, and so on, each on its own: how often it's won, and how many goes that comes to
//   node scripts/balance.mjs tune [minutes] [out.json]        looks for numbers that are won `GOES` goes in, on average (4.5: “winnable after about 4-5 tries”)
// ONLY=1,2 for some sizes. SKILL=ordinary|good|clumsy. WORKERS=4. LOG=file: every attempt, a line each.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { appendFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { BALANCE, EASE, easeOf } from '../js/cakebalance.js';

const PARTS = ['bottom', 'vurst', 'middle', 'futlong', 'hill'];
const BOSSES = ['vurst', 'futlong', 'ghrill'];
const LAST = (n) => (n > 1 ? [30, 25, 35] : [16, 22, 20]); // s each of them ought to be there, once he's in (not so long, on your own)
const WHERE = [0.12, 0.13, 0.25, 0.15, 0.35]; // and where it ought to go wrong, when it does: late, more than early

if (!isMainThread) {
  const { play } = await import('./test-gunfight-people.mjs');
  const { BALANCE: live } = await import('../js/cakebalance.js');
  parentPort.on('message', ({ n, row, seed, skill }) => {
    live[n] = row;
    const end = { n, seed, won: false, t: 0, at: 'bottom', why: 'limit', boss: {}, most: 0, left: 0 };
    const from = {};
    try {
      play(n, seed, skill, 'smart', 420, (w) => {
        const V = w.dir.dk;
        if (!V || V.act === 'in') return;
        (end.t = V.spent), (end.at = V.leg === 'plug' ? 'hill' : V.leg), (end.most = Math.max(end.most, w.horde.alive)), (end.charge = V.charge / V.long);
        const L = V.boss;
        if (L && !['emerge', 'come'].includes(L.do)) (from[L.what] ??= V.spent), (end.boss[L.what] = [V.spent - from[L.what], L.dead || L.do === 'dying' ? 1 : 0, L.max]);
        if (V.act === 'clear') throw Object.assign(end, { won: true, why: 'won' });
        if (V.act === 'late') throw Object.assign(end, { why: 'late' });
        if (w.wipeT > 0) throw Object.assign(end, { why: 'wiped' });
      });
    } catch (e) {
      if (e !== end) throw e;
    }
    parentPort.postMessage(end);
  });
} else {
  const skill = process.env.SKILL ?? 'ordinary';
  const free = Array.from({ length: Number(process.env.WORKERS ?? availableParallelism()) }, () => new Worker(fileURLToPath(import.meta.url), { workerData }));
  const waiting = [];
  const attempt = (job) => new Promise((done, fail) => {
    const go = (w) => {
      const over = (r) => (w.off('error', fail), process.env.LOG && appendFileSync(process.env.LOG, `${JSON.stringify({ ...r, row: job.row, go: job.go })}\n`), waiting.length ? waiting.shift()(w) : free.push(w), done(r));
      w.once('message', over), w.once('error', fail), w.postMessage(job);
    };
    free.length ? go(free.pop()) : waiting.push(go);
  });
  const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
  const times = (row, k) => ({ foes: row.foes.map((p) => p.map((q) => Math.max(1, Math.round(q * k)))), boss: row.boss.map((q) => q * k) });
  const sum = (all) => {
    const won = all.filter((r) => r.won), lost = all.filter((r) => !r.won);
    return { runs: all.length, win: won.length / all.length, time: mean(won.map((r) => r.t)), most: Math.max(...all.map((r) => r.most)), where: PARTS.map((p) => lost.filter((r) => r.at === p).length / Math.max(1, lost.length)), late: all.filter((r) => r.why === 'late').length,
      boss: BOSSES.map((b) => { const a = all.map((r) => r.boss[b]).filter(Boolean); const dead = a.filter((q) => q[1]); return { met: a.length, killed: dead.length, long: mean(a.map((q) => q[0])), hp: a[0]?.[2] ?? 0 }; }) };
  };
  const clock = (t) => `${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}`;
  const show = (s) => `won ${(100 * s.win).toFixed(0)}% of ${s.runs}, ${clock(s.time)}, lost at ${s.where.map((q) => Math.round(100 * q)).join('/')}, bosses ${s.boss.map((b) => `${b.long.toFixed(0)}s(${b.killed}/${b.met})`).join(' ')}, most ${s.most}`;
  const [what = 'check', amount, out = 'balance.json'] = process.argv.slice(2);
  const counts = (process.env.ONLY ?? '1,2,3,4,5,6,7,8').split(',').map(Number);
  const EXPECT = (wins) => { let still = 1, goes = 0; for (const p of wins) (goes += still), (still *= 1 - p); return goes + still / Math.max(0.02, wins.at(-1)); };
  if (what === 'check') {
    // each go on its own, at how easy it'd be by then
    const each = Number(amount) || 60;
    await Promise.all(counts.map(async (n) => {
      const goes = await Promise.all(Array.from({ length: EASE.by + 1 }, (_, g) => Promise.all(Array.from({ length: each }, (_, k) => attempt({ n, row: times(BALANCE[n], easeOf(g)), go: g + 1, seed: 100000 + g * 1000 + k, skill })))));
      const s = goes.map(sum);
      console.log(`${n}: ${EXPECT(s.map((q) => q.win)).toFixed(1)} goes; ${s.map((q) => `${Math.round(q.win * 100)}%`).join(' ')}`);
      s.forEach((q, g) => console.log(`     go ${g + 1}: ${show(q)}`));
    }));
  } else {
    // How much of it there'd be on the go that ought to be about even: find numbers that are won half the time, there; and work back to the first go from that
    const at = easeOf(Number(process.env.GOES ?? 4.5) - 1);
    const until = Date.now() + 60000 * (Number(amount) || 60);
    const batch = Number(process.env.BATCH ?? 48);
    const found = {};
    const states = counts.map((n) => ({ n, foes: BALANCE[n].foes.map((p) => p.map((q) => q * at)), boss: BALANCE[n].boss.map((q) => q * at), past: [] }));
    for (let round = 0; Date.now() < until; round++) {
      await Promise.all(states.map(async (S) => {
        const row = times(S, 1);
        const s = sum(await Promise.all(Array.from({ length: batch }, (_, k) => attempt({ n: S.n, row, seed: 1 + round * batch + k, skill }))));
        console.log(`${S.n}: ${show(s)}  ${JSON.stringify(row.foes)} ${JSON.stringify(row.boss.map((q) => +q.toFixed(3)))}`);
        S.past.push({ foes: S.foes.map((p) => [...p]), boss: [...S.boss], win: s.win });
        const step = Math.max(0.35, 1 / (1 + round * 0.25));
        const by = Math.max(-0.5, Math.min(0.4, (s.win - 0.5) * 0.9)) * step;
        const off = [s.where[0] + s.where[1] - WHERE[0] - WHERE[1], s.where[2] + s.where[3] - WHERE[2] - WHERE[3], s.where[4] - WHERE[4]].map((q) => 0.35 * step * q * (1 - s.win));
        S.foes = S.foes.map((p, i) => p.map((q) => Math.max(1, q * Math.exp(by - off[i]))));
        S.boss = S.boss.map((q, i) => { const b = s.boss[i]; if (b.met < 6) return q; const long = i === 2 && b.killed < b.met * 0.4 ? LAST(S.n)[2] * 1.4 : b.long; return Math.max(0.05, q * Math.exp(step * Math.max(-0.5, Math.min(0.5, 0.8 * Math.log(LAST(S.n)[i] / Math.max(4, long)))))); });
        // (the last three goes at it, taken together)
        const some = [...S.past.slice(-2), S];
        found[S.n] = { foes: S.foes.map((p, i) => p.map((_, j) => Math.round(mean(some.map((o) => o.foes[i][j])) / at))), boss: S.boss.map((_, i) => +(mean(some.map((o) => o.boss[i])) / at).toFixed(3)), rounds: round + 1, win: S.past.slice(-3).map((o) => o.win) };
        writeFileSync(out, JSON.stringify(found, null, 1));
      }));
    }
  }
  for (const w of free) w.terminate();
}
