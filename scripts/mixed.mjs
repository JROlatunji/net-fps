// some real (clumsy) people with bots: node scripts/mixed.mjs <how many> <of them real> <games> <starts | ahead | idle>
import { addPlayer, applyInput, createWorld, parseInput, tickWorld } from '../js/sim.js';
import { BotTeam } from '../js/bot.js';
import { CHEM, CHEM_CP, LAB, UP } from '../js/level2.js';
import { chemInput, chemJob, switchBy, switches } from '../js/chem.js';
import { RAT } from '../js/horde.js';
import { nextStep } from '../js/nav.js';
import { legOf, shutNow } from '../js/tables.js';
import { over } from '../js/crew.js';
import { Clumsy } from './clumsy.mjs';
const [n, real, games, how] = [Number(process.argv[2]) || 4, Number(process.argv[3]) || 1, Number(process.argv[4]) || 4, process.argv[5] || 'starts'];
const T = 1 / 30;
const CAST = ['groom', 'crasher', 'bartender', 'photo', 'ex', 'flower'];
const out = [];
for (let seed = 1; seed <= games; seed++) {
  const w = createWorld({ map: LAB, seed, startCp: CHEM_CP });
  const who = Array.from({ length: real }, (_, i) => [addPlayer(w, 'me' + i, undefined, CAST[i]), new Clumsy(seed * 7 + i), {}]);
  const bots = new BotTeam({ world: w, observer: false, isHost: true, myId: 'me0', roster: () => Object.fromEntries(who.map(([p], i) => [p.id, { char: CAST[i] }])) });
  const roster = {}; bots.session.roster = () => roster; who.forEach(([p], i) => (roster[p.id] = { char: CAST[i] }));
  for (const c of ['bestman', 'maid', 'dj', 'caterer', 'manager', 'photo', 'ring']) if (w.players.size < n) bots.add(c);
  const at = [0, 0, 0, 0, 0]; let t = 0; let wait = 0; const had = new Set();
  for (; t < 420 && !w.dir.c?.done && w.dir.stage !== 'bride'; t += T) {
    bots.step(T);
    const c = w.dir.c;
    if (c) for (const [p, brain, o] of who) {
      if (p.c.down) { applyInput(w, p.id, parseInput({ dt: T })); continue; }
      const rows = shutNow(w);
      let job = { at: [p.m.x, UP, p.m.z], job: 'fight' };
      if (c.act === 'mix') { const s = switches(w.players.size); const k = who.findIndex(([q]) => q === p); job = { at: [s[k][0], UP, s[k][1]], job: 'switch' }; }
      else if (how !== 'idle' && c.act === 'ready') {
        const i = who.findIndex(([q]) => q === p);
        const go = how === 'starts' && i === 0 ? 0 : how === 'ahead' || i ? Math.min(rows.length, 1 + ((i + seed) % Math.max(1, rows.length))) : 0;
        if (!p.mut && go === 0) job = c.t > 7 ? { at: [CHEM.stand.x, UP, CHEM.stand.z - 1.1], job: 'take' } : { at: [CHEM.stand.x, UP, CHEM.stand.z - 1.6], job: 'fight' };
        else if (!p.mut && rows.length) job = { at: [i % 2 ? 20 : 7, UP, rows[go - 1].z - 1.8], job: 'catch' };
      } else if (c.act === 'held' && c.by === p.id) job = legOf(p.m.z, rows) < rows.length ? { ...over(w, c, p, rows), job: 'carry' } : chemJob(w, p);
      else if (how !== 'idle' && (c.act === 'held' || c.act === 'fly')) { const h = w.players.get(c.by); if (p.mut || !rows.length || legOf(p.m.z, rows) <= legOf(h.m.z, rows)) job = { at: [h.m.x + 1, UP, h.m.z + 1], job: 'fight', guard: h.id }; }
      if (c.act === 'held' && c.by === p.id) had.add(c.poured);
      const foes = []; const h = w.horde; const from = job.guard ? w.players.get(job.guard) : p;
      if (job.job !== 'carry' && job.job !== 'take') for (let k = 0; k < h.used; k++) if (h.on[k] && h.kind[k] === RAT && !(h.cling[k] && h.cling[k] < 4) && Math.hypot(h.x[k] - from.m.x, h.z[k] - from.m.z) < 3.2) foes.push({ id: h.id[k], x: h.x[k], z: h.z[k] });
      let m = p.m; let climb = false;
      for (let k = 0; k < 3; k++) { const s = nextStep('mx' + p.id, m.x, m.y, m.z, ...job.at, w.time); if (!s) break; m = s; if (s.climb > 0.5) { climb = true; break; } }
      const r = Math.hypot(m.x - p.m.x, m.z - p.m.z) || 1; const far = Math.hypot(job.at[0] - p.m.x, job.at[2] - p.m.z); const k = Math.max(1, 2 / r);
      const inp = brain.input(p.m, foes, far < 2 ? { x: job.at[0], z: job.at[2] } : { x: p.m.x + (m.x - p.m.x) * k, z: p.m.z + (m.z - p.m.z) * k }, T, { rush: job.job !== 'fight' });
      inp.sprint = !brain.fight; o.jam = inp.f && Math.hypot(p.m.x - o.x, p.m.z - o.z) < 0.03 ? (o.jam ?? 0) + T : 0; [o.x, o.z] = [p.m.x, p.m.z]; inp.jump = climb || o.jam > 0.4;
      applyInput(w, p.id, parseInput(chemInput(w, p, job.job === 'carry' && c.t < 0.9 ? { ...job, to: null } : job, inp)));
    }
    tickWorld(w, T);
    if (c) at[Math.min(4, c.poured)] += T;
    if (process.env.LOG && c && t >= Number(process.env.LOG) && Math.floor(t / 2) !== Math.floor((t - T) / 2)) console.log(t.toFixed(0), c.poured, c.act, 'mix', c.mix?.toFixed(2), (c.on ?? []).join(''), 'by', c.by, 'st', c.starter, JSON.stringify(c.posts ?? {}), [...w.players.values()].map((p) => `${p.id}${p.side ? 'g' : 'b'}${p.mut ? 'M' : ''} ${p.m.x.toFixed(0)},${p.m.z.toFixed(0)} ${p.c.hp | 0}${p.c.down ? 'D' : ''}`).join(' | '), 'rats', w.horde.alive, process.env.JOBS ? [...w.players.values()].filter((p) => p.bot).map((p) => { const j = chemJob(w, p); return p.id + ':' + j.job + (j.guard ? '>' + j.guard : '') + '@' + j.at.map(Math.round).filter((_, i) => i !== 1) + (p.c.useHeld ? ' USE' : '') + (p.hung ? '+' + p.hung : ''); }).join(' ') : '');
  }
  out.push({ done: Boolean(w.dir.c?.done || w.dir.stage === 'bride'), t, run: (w.dir.c?.poured ?? 3) + 1, at: at.map(Math.round), had: had.size });
}
const ok = out.filter((o) => o.done);
console.log(`${n}, ${real} real (${how}): ${ok.length} of ${games} through${ok.length ? ` in ${Math.round(ok.reduce((a, o) => a + o.t, 0) / ok.length)} s` : ''}; s on each run ${[1, 2, 3].map((k) => Math.round(out.reduce((a, o) => a + o.at[k], 0) / games)).join('/')}; the others got to run ${out.filter((o) => !o.done).map((o) => o.run).join(',') || '-'}; a real person had it on ${(out.reduce((a, o) => a + o.had, 0) / games).toFixed(1)} runs`);
