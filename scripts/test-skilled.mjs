// Is level 2 hard enough for people who are GOOD at it? (clumsy.mjs is the other end. The Groom, Dec 25: “still way too easy.
// I think I didn't take damage even one time”: it had only ever been tuned on clumsy ones.)
// Everyone's played by the bots' own brain (js/bot.js: it never panics, never misses, kites and pops its cork), but counts as
// a person. They fight and never press anything, so what's measured is the fight.
// node scripts/test-skilled.mjs [how many] [games] [room: 1 or 2]
import { createWorld, addPlayer, applyInput, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { Bot } from '../js/bot.js';
import { PACKED, CLUNG } from '../js/horde.js';
import { clearLine } from '../js/geo.js';
import { LAB, WARD_CP, sideOf } from '../js/level2.js';
import { wardGoal } from '../js/ward.js';

const n = Number(process.argv[2]) || 4;
const games = Number(process.argv[3]) || 4;
const room = Number(process.argv[4]) || 1;
const T = 1 / 30;
const cast = ['groom', 'bestman', 'maid', 'manager', 'crasher', 'dj', 'bartender', 'ex'];
export function play(seed) {
  const w = createWorld({ map: LAB, seed, startCp: WARD_CP + (room === 2 ? 4 : 1) });
  const who = Array.from({ length: n }, (_, i) => [addPlayer(w, 'p' + i, undefined, cast[i % 8]), new Bot({ nav: 'skilled' + i, spread: i * 2.4 })]);
  const at = {}; // part of it → { t, hurt, downs }
  let seq = 0;
  let over = '';
  for (let t = 0; t < 400 && !over; t += T) {
    const q = w.dir.q;
    const view = worldEntities(w);
    const d = view['d:0'];
    const horde = view['h:0']?.a ?? [];
    const team = who.map(([p]) => ({ id: p.id, x: p.m.x, y: p.m.y, z: p.m.z, down: Boolean(p.c.down), sauce: 0, hp: p.c.hp, maxHp: p.c.maxHp }));
    for (const [p, b] of who) {
      const dogs = [];
      for (let k = 0; k < horde.length; k += PACKED) {
        const [x, z] = [horde[k + 2] / 100, horde[k + 3] / 100];
        if (sideOf(x) !== p.side || horde[k + 6] >= CLUNG) continue;
        if (room === 2 && Math.hypot(x - p.m.x, z - p.m.z) < 3 && !clearLine(p.m.x, p.m.y + 1.2, p.m.z, x, p.m.y + 1.2, z)) continue;
        for (let j = 0; j < PACKED; j++) dogs.push(horde[k + j]);
      }
      const goal = q ? wardGoal(w, p, who.map(([o]) => o)) : null;
      b.lead = null;
      applyInput(w, p.id, parseInput(b.input({ me: view[p.id], c: view[`c:${p.id}`], horde: dogs, d: { ...d, goal: goal ?? d.goal }, id: p.id, team, hunt: true }, T)));
    }
    tickWorld(w, T);
    const part = !q || q.calm ? 'before' : q.act === 'walk' ? 'maze' + Math.min(...q.met.map((o) => o.k)) : q.act === 'hunt' ? (q.wave.rest > 0 ? 'rest' : 'wave' + (q.wave.n + 1)) : q.act;
    const o = (at[part] ??= { t: 0, hurt: 0, downs: 0, about: 0 });
    o.t += T;
    o.about = Math.max(o.about, w.horde.alive);
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'hurt') o.hurt += e.dmg ?? 0;
      if (e.k === 'down') o.downs++;
      if (e.k === 'wipe') over = part;
    }
  }
  return { at, over, heat: w.dir.heat };
}
const all = Array.from({ length: games }, (_, k) => play(k + 1));
const parts = [...new Set(all.flatMap((o) => Object.keys(o.at)))].filter((k) => !['before', 'rest', 'sit'].includes(k));
console.log(`${n} skilled people, room ${room}. It ended in: ${all.map((o) => o.over || 'never').join(', ')}; heat ${all.map((o) => o.heat?.toFixed(1)).join(', ')}`);
for (const k of parts) {
  const got = all.map((o) => o.at[k]).filter(Boolean);
  const m = (f) => got.reduce((a, o) => a + f(o), 0) / got.length;
  console.log(`  ${k}: ${m((o) => o.t).toFixed(0)} s; each lost ${(m((o) => o.hurt) / n).toFixed(0)} health; ${m((o) => o.downs).toFixed(1)} went down; ${m((o) => o.about).toFixed(0)} about at most`);
}
