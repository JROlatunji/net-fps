// Can pretend people get through level 3's last fight (js/gunfight.js), and is it the clever ones who do? node scripts/test-gunfight-people.mjs [how many] [games] [ordinary | clumsy | good] [smart | nearest]
// They know where to go (js/fivebot.js), with aim, nerves and feet of their own: how good those are is Claude's guess, so this is for comparing one set of numbers with another, and not for saying how hard it is.
// SHOW=1: what happened, as it goes. TUNE='{"T":{},"P":{},"B":{}}': to try numbers out.
import { fileURLToPath } from 'node:url';
import { STATION } from '../js/level3.js';
import { DECKS_CP } from '../js/deckplan.js';
import { KINDS } from '../js/horde.js';
import { nextStep } from '../js/nav.js';
import { T } from '../js/gunfight.js';
import { P } from '../js/foes.js';
import { B } from '../js/bosses.js';
import { flight, jumpRing, place, skirt, target } from '../js/fivebot.js';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld } from '../js/sim.js';

const merge = (a, b) => { for (const [k, v] of Object.entries(b)) if (v && typeof v === 'object' && !Array.isArray(v)) merge(a[k], v); else a[k] = v; };
if (process.env.TUNE) { const t = JSON.parse(process.env.TUNE); for (const [k, o] of Object.entries({ T, P, B })) if (t[k]) merge(o, t[k]); }
const DT = 1 / 30;
const CAST = ['groom', 'caterer', 'maid', 'bestman', 'crasher', 'dj', 'bartender', 'photo'];
// aim: rad they're off by; slow: s to notice something new; fire: how much of the time they've got their finger on it when they should; turn: rad a second
const SKILL = { clumsy: { aim: 0.05, slow: 0.65, fire: 0.62, turn: 3.2 }, ordinary: { aim: 0.028, slow: 0.4, fire: 0.8, turn: 5 }, good: { aim: 0.013, slow: 0.22, fire: 0.93, turn: 8 } };
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function play(n, seed, skill = 'ordinary', how = 'smart', limit = 1500, watch = null, tier = 0) {
  const w = createWorld({ map: STATION, seed, startCp: DECKS_CP + tier });
  let s = seed * 7919 + 13;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const S = SKILL[skill];
  const who = Array.from({ length: n }, (_, i) => ({ p: addPlayer(w, 'p' + i, undefined, CAST[i % 8]), yaw: 0, pitch: 0, ox: 0, oy: 0, t: 0, id: 0, wait: 0 }));
  while (['ambush', 'nearly'].includes(w.dir.stage)) (w.dir.t = 99), tickWorld(w, 1 / 60);
  const out = { goes: 1, done: false, t: 0, downs: 0, falls: 0, legs: {}, left: 0, by: {}, wipes: 0, late: 0, most: 0, hill: 0 };
  let seq = 0;
  let last = '';
  for (let t = 0; t < limit; t += DT) {
    const V = w.dir.dk;
    const h = w.horde;
    for (const [k, o] of who.entries()) {
      const { p } = o;
      const { m, c } = p;
      const input = { f: 0, s: 0, yaw: o.yaw, pitch: o.pitch, sprint: false, atk: false, use: false, jump: false, dt: DT };
      if (V && !c.down) {
        const friend = who.find((q) => q !== o && q.p.c.down && Math.hypot(q.p.m.x - m.x, q.p.m.z - m.z) < 14 && Math.abs(q.p.m.y - m.y) < 1);
        if ((o.t -= DT) <= 0 || !o.job) (o.t = 0.3 + 0.5 * rnd()), (o.job = V.act === 'in' ? { at: [(k % 4) - 1.5, 0, -186] } : V.act === 'fight' ? place(w, V, p, k, n, how) : { at: [m.x, m.y, m.z] });
        // (and nobody gets everybody stood in just the right place: they're all a bit off, and the same way, each time he looks)
        if (o.job?.job === 'gather' && V.boss && !o.job.off) { const e = ((Math.sin((V.boss.n + 1) * 12.9898 + seed * 78.233) * 43758.5453) % 1) * { clumsy: 2.4, ordinary: 1.3, good: 0.6 }[skill]; o.job = { ...o.job, off: 1, at: [o.job.at[0] + e, o.job.at[1], o.job.at[2]] }; }
        // (nobody gets out of the way of everything: whatever Vurst's about to do, some of the time they don't see it till it's too late)
        if (V.act === 'fight' && V.boss?.what === 'vurst' && !V.boss.meal && ['wind', 'raise', 'sweep', 'rend', 'leap', 'again'].includes(V.boss.do)) { if (o.saw !== V.boss.n) (o.saw = V.boss.n), (o.slow = rnd() < { clumsy: 0.6, ordinary: 0.35, good: 0.12 }[skill]); if (o.slow && o.job?.job === 'dodge') o.job = { at: [m.x + 2 * Math.sin(k * 2 + V.spent), m.y, m.z + 2 * Math.cos(k * 2 + V.spent)] }; }
        let to = o.job.at;
        if (friend && c.hp > 35 && k % 2 === (friend.p.id.charCodeAt(1) + 1) % 2) to = [friend.p.m.x, friend.p.m.y, friend.p.m.z], input.use = Math.hypot(to[0] - m.x, to[2] - m.z) < 1.8;
        const aim = V.act === 'fight' ? target(w, V, p, how) : null;
        if (aim && h.id[aim.i] !== o.id) (o.id = h.id[aim.i]), (o.wait = S.slow * (0.6 + 0.8 * rnd()));
        o.wait -= DT;
        o.ox += (rnd() - 0.5) * S.aim * 0.9 - o.ox * 0.12, (o.oy += (rnd() - 0.5) * S.aim * 0.9 - o.oy * 0.12);
        if (aim) {
          const [x, y, z] = aim.at;
          const yaw = Math.atan2(-(x - m.x), -(z - m.z));
          const pitch = Math.atan2(y - m.y - 1.6, Math.hypot(x - m.x, z - m.z));
          const off = wrap(yaw - o.yaw);
          o.yaw += Math.max(-S.turn * DT, Math.min(S.turn * DT, off)), (o.pitch += Math.max(-S.turn * DT, Math.min(S.turn * DT, pitch - o.pitch)));
          input.atk = o.wait <= 0 && Math.abs(off) < 0.09 && rnd() < S.fire;
          if (aim.d < 5 && h.kind[aim.i] === 36 && rnd() < 0.06) o.ml = (o.ml ?? 0) + 1;
        }
        input.ml = o.ml ?? 0;
        (input.yaw = o.yaw + o.ox), (input.pitch = o.pitch + o.oy);
        const air = o.job.fly && V.act === 'fight' ? flight(p, o.job.fly) : null;
        if (air?.dir) { const [sin, cos] = [Math.sin(input.yaw), Math.cos(input.yaw)]; (input.f = -air.dir[0] * sin - air.dir[1] * cos), (input.s = air.dir[0] * cos - air.dir[1] * sin), (input.sprint = true), (input.jump = air.jump); applyInput(w, p.id, parseInput(input)); continue; }
        if (m.g && V.act === 'fight' && jumpRing(V, m) && (o.ringT ??= rnd()) > { clumsy: 0.6, ordinary: 0.35, good: 0.12 }[skill]) input.jump = !m.jh; else if (!V.f?.waves?.length) o.ringT = undefined;
        const far = Math.hypot(to[0] - m.x, to[2] - m.z);
        if (far > 0.6) {
          const step = far > 2.5 || Math.abs(to[1] - m.y) > 1 ? nextStep('go' + k, m.x, m.y, m.z, ...to, w.time) : null;
          const [x, z] = skirt(V, m, ...(step ? [step.x - m.x, step.z - m.z] : [to[0] - m.x, to[2] - m.z]), to);
          const l = Math.hypot(x, z) || 1;
          const [sin, cos] = [Math.sin(input.yaw), Math.cos(input.yaw)];
          (input.f = (-x * sin - z * cos) / l), (input.s = (x * cos - z * sin) / l);
          // (up against something: hop, and go round it a bit)
          if (Math.hypot(m.x - (o.wx ?? 0), m.z - (o.wz ?? 0)) > 0.25) (o.wx = m.x), (o.wz = m.z), (o.stuck = 0);
          else if ((o.stuck = (o.stuck ?? 0) + DT) > 0.5) (input.jump = m.g || m.vy < 1), (input.s += o.stuck % 2 < 1 ? 0.8 : -0.8);
          if ((step?.climb ?? 0) > 0.3) input.jump = m.g && rnd() < 0.3;
          input.sprint = o.job.run || (far > 9 && !input.atk);
        }
      }
      // (knocked off it, or going to be: back towards the middle, on the jets, as soon as they've got their wits back)
      if (V?.act === 'fight' && !c.down && !m.g && !o.job?.fly && !(p.blown > 0) && Math.abs(m.x) > 29.5 && m.z > -209) { if ((o.off = (o.off ?? 0) + DT) > S.slow) (input.yaw = (Math.sign(m.x) * Math.PI) / 2), Object.assign(input, { f: 1, s: 0, sprint: true, atk: false, jump: o.off % 0.8 > 0.07 }); } else o.off = 0;
      applyInput(w, p.id, parseInput(input));
    }
    tickWorld(w, DT);
    watch?.(w, who, t, DT); // (fun.mjs)
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'down') out.downs++;
      if (e.k === 'wipe') out.wipes++;
      if (e.k === 'restart') out.goes++;
      if (e.k === 'deck' && e.what === 'late') out.late++;
      if (e.k === 'deck' && e.what === 'fell') out.falls++;
      if (process.env.SHOW && e.k === 'deck' && ['third', 'plug', 'pull', 'charged', 'late', 'widow', 'jam', 'glass', 'smash', 'fell'].includes(e.what)) console.log('   ', t.toFixed(0), e.what, e.who ?? '', e.n ?? '');
    }
    const D = w.dir.dk;
    if (D && w.dir.stage === 'decks') {
      const now = D.act + ' ' + D.leg;
      if (now !== last) { last = now; (out.legs[out.goes + ':' + (D.act === 'fight' ? D.leg : D.act)] = Math.round(D.clock ?? 0)); if (process.env.SHOW) { const k = {}; for (let i = 0; i < h.used; i++) if (h.on[i]) { const q = KINDS[h.kind[i]].name; k[q] = (k[q] ?? 0) + 1; } console.log(t.toFixed(0), now, 'clock', D.clock?.toFixed(0), 'go', out.goes, JSON.stringify(k)); } }
      out.most = Math.max(out.most, h.alive);
      if (D.act === 'clear') { (out.done = true), (out.left = D.clock), (out.t = t); break; }
    }
    out.t = t;
  }
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [n, games, skill, how] = [Number(process.argv[2]) || 4, Number(process.argv[3]) || 6, process.argv[4] ?? 'ordinary', process.argv[5] ?? 'smart'];
  const all = Array.from({ length: games }, (_, k) => play(n, k + 1, skill, how));
  const mean = (f) => (all.reduce((a, o) => a + f(o), 0) / games).toFixed(1);
  const by = (g) => all.filter((o) => o.done && o.goes <= g).length;
  console.log(`${n} ${skill}, ${how}: in by go 1 ${by(1)}, 2 ${by(2)}, 3 ${by(3)}, 5 ${by(5)} of ${games} | ${mean((o) => o.goes)} goes, ${mean((o) => o.wipes)} wipes, ${mean((o) => o.late)} late, ${mean((o) => o.downs)} downs, ${mean((o) => o.falls)} falls, ${mean((o) => o.left)} s left, most ${Math.max(...all.map((o) => o.most))}`);
  if (process.env.LEGS) for (const o of all) console.log('  ', JSON.stringify(o.legs));
}
