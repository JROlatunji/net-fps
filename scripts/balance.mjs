#!/usr/bin/env node
// Level 3's last fight, played over and over by pretend people (test-gunfight-people.mjs), one attempt at a time, to set js/cakebalance.js by. An attempt ends when it's won, when everybody's down, or when the clock runs out.
//   node scripts/balance.mjs check [attempts each]          what there is in cakebalance.js, 1 to 8 players (ONLY=1,2 for some)
//   node scripts/balance.mjs tune [minutes] [out.json]      looks for better numbers: enemies and boss health, to win in 3:50, and as often as it can
// SKILL=ordinary|good|clumsy. WORKERS=4. LOG=file: every attempt, a line each.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { appendFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { BALANCE } from '../js/cakebalance.js';

export const PARTS = ['bottom', 'vurst', 'middle', 'futlong', 'hill'];
const AT = { bottom: 0, vurst: 1, middle: 2, futlong: 3, plug: 4, hill: 4 };
export const TARGET = 230; // s

if (!isMainThread) {
  const { play } = await import('./test-gunfight-people.mjs');
  const { BALANCE: live } = await import('../js/cakebalance.js');
  const { KINDS } = await import('../js/horde.js');
  const boss = (k) => ['carver', 'starer', 'master'].includes(KINDS[k]?.id ?? KINDS[k]?.name);
  parentPort.on('message', ({ n, row, seed, skill }) => {
    live[n] = row;
    const seen = new Set();
    const foes = [0, 0, 0, 0, 0];
    const hp = [0, 0, 0];
    const end = { n, seed, won: false, t: 0, at: 'bottom', why: 'limit', foes, hp };
    try {
      play(n, seed, skill, 'smart', 600, (w) => {
        const V = w.dir.dk;
        if (!V) return;
        const h = w.horde;
        const bosses = V.boss && !V.boss.dead ? V.boss : null;
        if (bosses) hp[['vurst', 'futlong', 'ghrill'].indexOf(bosses.what)] = bosses.max + (bosses.full ?? 0) * 3;
        for (let i = 0; i < h.used; i++) if (h.on[i] && !seen.has(h.id[i])) { seen.add(h.id[i]); if (h.id[i] !== bosses?.id) foes[AT[V.leg]]++; }
        (end.t = 300 - V.clock), (end.at = V.leg);
        if (V.act === 'clear') throw Object.assign(end, { won: true, why: 'won' });
        if (V.act === 'late') throw Object.assign(end, { why: 'late', t: 300 });
        if (w.wipeT > 0) throw Object.assign(end, { why: 'wiped' });
      });
    } catch (e) {
      if (e !== end) throw e;
    }
    void boss;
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
    return { runs: all.length, win: won.length / all.length, time: mean(won.map((r) => r.t)), foes: PARTS.map((_, i) => mean(won.map((r) => r.foes[i]))), hp: [0, 1, 2].map((i) => Math.max(0, ...won.map((r) => r.hp[i]))), where: all.filter((r) => !r.won).reduce((o, r) => ((o[`${r.why} ${r.at}`] = (o[`${r.why} ${r.at}`] ?? 0) + 1), o), {}) };
  };
  const show = (n, s, row) => console.log(`${n}: ${s.runs} runs, won ${(100 * s.win).toFixed(0)}%, ${Math.floor(s.time / 60)}:${String(Math.round(s.time % 60)).padStart(2, '0')}, foes ${s.foes.map((q) => q.toFixed(0)).join('/')}, hp ${s.hp.join('/')}  ${row ? JSON.stringify(row) : ''} ${JSON.stringify(s.where)}`);
  const [what = 'check', amount, out = 'balance.json'] = process.argv.slice(2);
  const counts = (process.env.ONLY ?? '1,2,3,4,5,6,7,8').split(',').map(Number);
  if (what === 'check') {
    await Promise.all(counts.map(async (n) => show(n, sum(await batch(n, BALANCE[n], Number(amount) || 100, 100000)))));
  } else {
    // Win as often as TRY says (more enemies, or fewer), in TARGET (more on the bosses, or less): a step each way after each lot, smaller as it goes
    const until = Date.now() + 60000 * (Number(amount) || 60);
    const TRY = Number(process.env.TRY ?? 0.7);
    const found = {};
    const tidy = (v) => Math.round(Math.max(0.15, Math.min(3, v)) * 100) / 100;
    await Promise.all(counts.map(async (n) => {
      let row = structuredClone(BALANCE[n]);
      for (let round = 0; Date.now() < until; round++) {
        const s = sum(await batch(n, row, BATCH, 1 + round * BATCH));
        show(n, s, row);
        const off = Math.abs(s.win - TRY) * 100 + Math.abs(s.time - TARGET);
        if (round > (process.env.FROM ? 0 : 3) && s.win > 0.3 && (!found[n] || off < found[n].off)) (found[n] = { off, row: structuredClone(row), ...s }), writeFileSync(out, JSON.stringify(found, null, 1));
        const step = Math.max(0.12, 1 / (1 + (round + Number(process.env.FROM ?? 0)) * 0.3)); // (FROM: it's near already)
        const harder = s.win - TRY; // (winning too often: more of them)
        const longer = s.win > 0.05 ? (TARGET - s.time) / TARGET : 0;
        // (where it goes wrong most, fewest there)
        const lost = PARTS.map((p, i) => Object.entries(s.where).filter(([k]) => AT[k.split(' ')[1]] === i).reduce((a, [, v]) => a + v, 0));
        const all = Math.max(1, lost.reduce((a, v) => a + v, 0));
        row = { foes: row.foes.map((v, i) => tidy(v * Math.exp(step * harder * (0.4 + 3 * (lost[i] / all) * (harder < 0 ? 1 : 0) + (harder > 0 ? 0.6 : 0))))), boss: row.boss.map((v, i) => tidy(v * Math.exp(step * (1.6 * longer + 0.25 * harder - (harder < -0.2 ? 0.5 * (lost[[1, 3, 4][i]] / all) : 0))))) };
      }
    }));
  }
  for (const w of free) w.terminate();
}
