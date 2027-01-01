#!/usr/bin/env node
// Level 3's last fight, played over and over by pretend people (test-gunfight-people.mjs), to set js/cakebalance.js by. Only how many there are, and how much the bosses have, is ever changed (the Groom, Dec 29).
//   node scripts/balance.mjs check [parties each]             whole parties, from the first go till they win: how many goes, and which tier they lose them on
//   node scripts/balance.mjs tune [minutes] [out.json]        looks for numbers that take a party `GOES`, on average (4.5: “winnable after about 4-5 tries”), with nearly half of them lost to Vurst. BATCH: parties a round
// ONLY=1,2 for some sizes. SKILL=ordinary|good|clumsy. WORKERS=4. LOG=file: every attempt, a line each.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { appendFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { BALANCE, EASE, easeOf } from '../js/cakebalance.js';

const PARTS = ['bottom', 'vurst', 'middle', 'futlong', 'hill'];
const BOSSES = ['vurst', 'futlong', 'ghrill'];
const LAST = (n) => (n > 1 ? [42, 44, 35] : [32, 38, 22]); // s each of them ought to be there, once he's in (not so long, on your own)
const LOST = [1.0, 1.4, 1.1]; // goes lost on each tier, for a party that takes 4.5 of them. (Fewer on the first than you'd think: he says he dies there far more than these do, Dec 31. So there it's got to be them that have it easy)
const SPONGE = 50; // s: however little he's killing anybody, he's never given more health to make up for it once he's lasting this long

if (!isMainThread) {
  const { play } = await import('./test-gunfight-people.mjs');
  const { BALANCE: live } = await import('../js/cakebalance.js');
  parentPort.on('message', ({ n, row, seed, skill, tier = 0 }) => {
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
      }, tier);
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
  // A party, from its first go till it wins: every go lost makes the tier it was lost on easier, and only that (cakebalance.js EASE, gunfight.js layFive)
  const TIER = { bottom: 0, vurst: 0, middle: 1, futlong: 1, hill: 2 };
  const MOST = 14;
  const party = async (n, row, seed) => {
    const lost = [0, 0, 0], all = [];
    let tier = 0; // (it's the one you got to that you start from)
    for (let go = 1; go <= MOST; go++) {
      const e = lost.map(easeOf);
      const r = await attempt({ n, row: { foes: row.foes.map((p, t) => p.map((q) => Math.max(1, Math.round(q * e[t])))), boss: row.boss.map((q, t) => q * e[t]) }, go, seed: seed * 100 + go, skill, tier });
      r.from = tier;
      all.push(r);
      if (r.won) return { goes: go, lost, all };
      (tier = TIER[r.at]), lost[tier]++;
    }
    return { goes: MOST + 1, lost, all };
  };
  const meet = async (n, row, each, seed) => {
    const P = await Promise.all(Array.from({ length: each }, (_, k) => party(n, row, seed + k)));
    const all = P.flatMap((p) => p.all);
    return { P, all, s: sum(all), goes: mean(P.map((p) => p.goes)), lost: [0, 1, 2].map((t) => mean(P.map((p) => p.lost[t]))), before: all.filter((r) => !r.won && r.at === 'bottom').length / each };
  };
  const say = (n, m) => `${n}: ${m.goes.toFixed(1)} goes (${m.P.map((p) => p.goes).sort((a, b) => a - b).join(' ')}); lost ${m.lost.map((q) => q.toFixed(1)).join(' / ')} on the three tiers, ${m.before.toFixed(1)} of them before Vurst; bosses ${m.s.boss.map((b) => `${b.long.toFixed(0)}s(${b.killed}/${b.met})`).join(' ')}; won in ${clock(m.s.time)}, most ${m.s.most}`;
  if (what === 'check') await Promise.all(counts.map(async (n) => console.log(say(n, await meet(n, BALANCE[n], Number(amount) || 20, 5000)))));
  else {
    // `GOES`, on average; and where they ought to be lost: nearly half on the first tier, and the rest on the other two
    const goal = (Number(process.env.GOES ?? 4.5) - 1) / 3.5;
    const until = Date.now() + 60000 * (Number(amount) || 60);
    const each = Number(process.env.BATCH ?? 8);
    const found = {};
    const states = counts.map((n) => ({ n, foes: BALANCE[n].foes.map((p) => [...p]), boss: [...BALANCE[n].boss], past: [] }));
    for (let round = 0; Date.now() < until; round++) await Promise.all(states.map(async (S) => {
      const m = await meet(S.n, S, each, 1 + round * each);
      console.log(`${say(S.n, m)}  ${JSON.stringify(S.foes.map((p) => p.map(Math.round)))} ${JSON.stringify(S.boss.map((q) => +q.toFixed(3)))}`);
      S.past.push({ foes: S.foes.map((p) => [...p]), boss: [...S.boss] });
      const step = Math.max(0.3, 1 / (1 + round * 0.2));
      const want = LOST.map((q) => q * goal);
      // (too much lost on it: less of it. On the first, whoever's in the bubbles is what kills you before he's there, and he's what does after)
      const off = m.lost.map((q, t) => Math.max(-0.35, Math.min(0.35, 0.22 * (want[t] - q))) * step);
      const early = Math.max(-0.3, Math.min(0.12, 0.35 * (0.35 * goal - m.before))) * step;
      S.foes = S.foes.map((p, t) => p.map((q, k) => (t || k ? Math.max(1, q * Math.exp(t ? off[t] : early)) : q)));
      S.boss = S.boss.map((q, t) => { const b = m.s.boss[t]; const long = b.met >= 4 ? 0.35 * Math.log(LAST(S.n)[t] / Math.max(5, b.long)) * step : 0; const by = off[t] + Math.max(-0.35, Math.min(0.35, long)); return Math.max(0.05, q * Math.exp(b.long > SPONGE - 6 * t ? Math.min(0, by) : by)); });
      const some = [...S.past.slice(-2), S];
      found[S.n] = { foes: S.foes.map((p, i) => p.map((_, k) => Math.round(mean(some.map((o) => o.foes[i][k]))))), boss: S.boss.map((_, i) => +mean(some.map((o) => o.boss[i])).toFixed(3)), goes: m.goes };
      writeFileSync(out, JSON.stringify(found, null, 1));
    }));
  }
  for (const w of free) w.terminate();
}
