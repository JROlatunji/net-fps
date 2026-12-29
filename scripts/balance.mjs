#!/usr/bin/env node
// Level 3's last fight, played over and over by pretend people (test-gunfight-people.mjs), one attempt at a time, to set js/cakebalance.js by. An attempt ends when it's won, when everybody's down, or when the clock runs out.
//   node scripts/balance.mjs check [attempts each]          what there is in cakebalance.js, 1 to 8 players (ONLY=1,2 for some)
//   node scripts/balance.mjs tune [minutes] [out.json]      looks for better numbers, every part's, every sort's and every boss's, to be won 7 times in 10 (TRY) in 3:50
// SKILL=ordinary|good|clumsy. WORKERS=4. LOG=file: every attempt, a line each.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { appendFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { BALANCE, SORTS } from '../js/cakebalance.js';

export const PARTS = ['bottom', 'vurst', 'middle', 'futlong', 'hill'];
const AT = { bottom: 0, vurst: 1, middle: 2, futlong: 3, plug: 4, hill: 4 };
export const TARGET = 230; // s

if (!isMainThread) {
  const { play } = await import('./test-gunfight-people.mjs');
  const { BALANCE: live } = await import('../js/cakebalance.js');
  const H = await import('../js/horde.js');
  const sort = { [H.KNEELER]: 'kneelers', [H.SPACER]: 'franks', [H.USHER]: 'ushers', [H.WISHER]: 'wishers', [H.CANDLE]: 'candles', [H.GLUTTON]: 'gluttons', [H.PALLBEARER]: 'pallbearers' };
  parentPort.on('message', ({ n, row, seed, skill }) => {
    live[n] = row;
    const seen = new Set();
    const foes = [0, 0, 0, 0, 0];
    const hp = [0, 0, 0];
    const by = {};
    const end = { n, seed, won: false, t: 0, at: 'bottom', why: 'limit', foes, by, hp };
    try {
      play(n, seed, skill, 'smart', 600, (w) => {
        const V = w.dir.dk;
        if (!V) return;
        const h = w.horde;
        const bosses = V.boss && !V.boss.dead ? V.boss : null;
        if (bosses) hp[['vurst', 'futlong', 'ghrill'].indexOf(bosses.what)] = bosses.max + (bosses.full ?? 0) * 3;
        for (let i = 0; i < h.used; i++) if (h.on[i] && !seen.has(h.id[i])) {
          seen.add(h.id[i]);
          if (h.id[i] === bosses?.id) continue;
          foes[AT[V.leg]]++;
          const q = sort[h.kind[i]];
          if (q) by[q] = (by[q] ?? 0) + 1;
        }
        (end.t = 300 - V.clock), (end.at = V.leg);
        if (V.act === 'clear') throw Object.assign(end, { won: true, why: 'won' });
        if (V.act === 'late') throw Object.assign(end, { why: 'late', t: 300 });
        if (w.wipeT > 0) throw Object.assign(end, { why: 'wiped' });
      });
    } catch (e) {
      if (e !== end) throw e;
    }
    parentPort.postMessage(end);
  });
} else {
  const skill = process.env.SKILL ?? 'ordinary';
  const many = Number(process.env.WORKERS ?? availableParallelism());
  const free = Array.from({ length: many }, () => new Worker(fileURLToPath(import.meta.url), { workerData }));
  const waiting = [];
  const attempt = (job) => new Promise((done, fail) => {
    const go = (w) => {
      const over = (r) => (w.off('error', fail), process.env.LOG && appendFileSync(process.env.LOG, `${JSON.stringify({ ...r, row: job.row })}\n`), waiting.length ? waiting.shift()(w) : free.push(w), done(r));
      w.once('message', over), w.once('error', fail), w.postMessage(job);
    };
    free.length ? go(free.pop()) : waiting.push(go);
  });
  const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
  // (BATCH: how many a go, tuning)
  const BATCH = Number(process.env.BATCH ?? 80);
  const batch = async (n, row, count, from = 1) => Promise.all(Array.from({ length: count }, (_, k) => attempt({ n, row, seed: from + k, skill })));
  const sum = (all) => {
    const won = all.filter((r) => r.won);
    const by = Object.fromEntries(SORTS.map((q) => [q, mean(won.map((r) => r.by[q] ?? 0))]));
    return { runs: all.length, by, win: won.length / all.length, time: mean(won.map((r) => r.t)), foes: PARTS.map((_, i) => mean(won.map((r) => r.foes[i]))), hp: [0, 1, 2].map((i) => Math.max(0, ...won.map((r) => r.hp[i]))), where: all.filter((r) => !r.won).reduce((o, r) => ((o[`${r.why} ${r.at}`] = (o[`${r.why} ${r.at}`] ?? 0) + 1), o), {}) };
  };
  const show = (n, s, row) => console.log(`${n}: ${s.runs} runs, won ${(100 * s.win).toFixed(0)}%, ${Math.floor(s.time / 60)}:${String(Math.round(s.time % 60)).padStart(2, '0')}, foes ${s.foes.map((q) => q.toFixed(0)).join('/')}, hp ${s.hp.join('/')}  ${row ? JSON.stringify(row) : ''} ${JSON.stringify(s.where)}`);
  const [what = 'check', amount, out = 'balance.json'] = process.argv.slice(2);
  const counts = (process.env.ONLY ?? '1,2,3,4,5,6,7,8').split(',').map(Number);
  if (what === 'check') {
    await Promise.all(counts.map(async (n) => show(n, sum(await batch(n, BALANCE[n], Number(amount) || 100, 100000)))));
  } else {
    // Every attempt is played with all sixteen numbers shaken a bit up or down. From a lot of them: which numbers cost the most games. Then toward TRY wins (where it's too hard, the deadliest come down most; where it's too easy,
    // everything goes up alike), and the bosses toward TARGET. The answer is the average of the last few goes
    const until = Date.now() + 60000 * (Number(amount) || 60);
    const TRY = Number(process.env.TRY ?? 0.7);
    const SHAKE = 0.18;
    const names = [...PARTS, ...SORTS, 'Vurst', 'Futlong', 'Ghrill'];
    const E = PARTS.length + SORTS.length; // (how many of them are about numbers of enemies)
    const vec = (row) => [...row.foes, ...SORTS.map((q) => row.kinds[q]), ...row.boss].map(Math.log);
    const unvec = (v) => { const x = v.map((q) => Math.round(Math.exp(q) * 1000) / 1000); return { foes: x.slice(0, 5), kinds: Object.fromEntries(SORTS.map((q, i) => [q, x[5 + i]])), boss: x.slice(E) }; };
    const clip = (v, a, b) => Math.max(Math.log(a), Math.min(Math.log(b), v));
    const tidy = (v) => {
      // (the sorts even out around 1, and none under half or over double: whatever they've all got in common is the parts')
      const mid = mean(v.slice(5, E));
      return v.map((q, i) => (i < 5 ? clip(q + mid, 0.08, 3) : i < E ? clip(q - mid, 0.5, 2) : clip(q, 0.12, 1.5)));
    };
    const solve = (A, b) => { const n = b.length; for (let c = 0; c < n; c++) for (let r = c + 1; r < n; r++) { const f = A[r][c] / A[c][c]; for (let k = c; k < n; k++) A[r][k] -= f * A[c][k]; b[r] -= f * b[c]; } const x = Array(n).fill(0); for (let r = n - 1; r >= 0; r--) x[r] = (b[r] - A[r].slice(r + 1).reduce((a, q, k) => a + q * x[r + 1 + k], 0)) / A[r][r]; return x; };
    // (how much each number costs: a fit of won or not against the shakes, held near a guess)
    const fit = (X, y) => {
      const guess = [0, ...names.map((_, i) => (i < 5 ? -1.2 : i < E ? -0.6 : -0.4))];
      const w = [0, ...guess.slice(1)];
      for (let it = 0; it < 12; it++) {
        const A = w.map((_, i) => w.map((_, j) => (i === j && i ? 1 : 0)));
        const g = w.map((q, i) => (i ? q - guess[i] : 0));
        X.forEach((x, k) => {
          const row = [1, ...x];
          const p = 1 / (1 + Math.exp(-row.reduce((a, q, i) => a + q * w[i], 0)));
          row.forEach((q, i) => { g[i] += (p - y[k]) * q; row.forEach((r, j) => (A[i][j] += p * (1 - p) * q * r)); });
        });
        solve(A, g).forEach((d, i) => (w[i] -= d));
      }
      return w.slice(1);
    };
    const logit = (p) => Math.log(p / (1 - p));
    const found = {};
    let dice = 1;
    const coin = () => ((dice = (dice * 48271) % 2147483647), dice % 2 ? 1 : -1);
    const states = counts.map((n) => ({ n, v: tidy(vec(BALANCE[n])), past: [] }));
    for (let round = 0; Date.now() < until; round++) {
      // (all the team sizes at once: each round's over in one go)
      await Promise.all(states.map(async (S) => {
        const { n } = S;
        const shakes = Array.from({ length: BATCH }, () => S.v.map(() => SHAKE * coin()));
        const all = await Promise.all(shakes.map((d, k) => attempt({ n, row: unvec(S.v.map((q, i) => q + d[i])), seed: 1 + round * BATCH + k, skill })));
        const s = sum(all);
        show(n, s, unvec(S.v));
        const beta = fit(shakes, all.map((r) => (r.won ? 1 : 0))).map((q) => Math.min(-0.15, q));
        const want = logit(TRY) - logit(Math.max(0.05, Math.min(0.95, s.win)));
        const step = Math.max(0.35, 1 / (1 + round * 0.3));
        const b = beta.slice(0, E);
        const move = b.map((q) => step * (want > 0 ? (want * q) / b.reduce((a, r) => a + r * r, 0) : want / b.reduce((a, r) => a + r, 0)));
        const longer = s.win > 0.05 ? (TARGET - s.time) / TARGET : 0;
        const next = S.v.map((q, i) => q + (i < E ? Math.max(-0.3, Math.min(0.3, move[i])) : 1.5 * step * longer));
        console.log(`   ${n} costs: ${names.map((q, i) => `${q} ${(-beta[i]).toFixed(1)}`).join(', ')}`);
        S.past.push({ v: S.v, win: s.win, time: s.time });
        S.v = tidy(next);
        const late = [...S.past.slice(-2).map((p) => p.v), S.v];
        found[n] = { row: unvec(late[0].map((_, i) => mean(late.map((p) => p[i])))), rounds: round + 1, win: s.win, time: s.time };
        writeFileSync(out, JSON.stringify(found, null, 1));
      }));
    }
  }
  for (const w of free) w.terminate();
}
