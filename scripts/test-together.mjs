// Can you get through the wedding's bar (js/chem.js) ONLY if you work together? (The Groom, Dec 26: “make cooperation essential to completing the
// level”. docs/level-2.md: “Teamwork you can't skip… nobody can do it alone”)
// node scripts/test-together.mjs [how many] [games] [together | passing | apart | all] [skilled | good | clumsy | all] [just this run: 2 to 4]
//   together  whoever isn't carrying it keeps the rats off whoever is, is there to catch it, and gets people up
//   passing   they're there to catch it, but nobody looks after anybody: they fight what's nearest to them
//   apart     nor that. They pull their taps, and they'll throw it to whoever's about
//   skilled   played by the bots' own brain, which never panics and never misses
//   good      as good in a fight, but it takes them as long as it takes people: a while to sort out who's going where, and a second to throw it
//   clumsy    scripts/clumsy.mjs: slow to turn, late to notice, and flailing (but they've a big swing and a special, and sometimes use them)
// Together has to get through, clumsy or not. The others mustn't, however good they are.
// (to try numbers out: TUNE='{"SWARM":{"taps":8},"HANG":{"dmg":2},"RUN":{"bite":3},"CHEM":{"round":60},"runs":{"pack":[[0,3],[0,5],[1,6]]}}')
import { addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { Bot } from '../js/bot.js';
import { CHEM, CHEM_CP, LAB } from '../js/level2.js';
import { chemInput, chemJob } from '../js/chem.js';
import { PACKED } from '../js/horde.js';
import { nextStep } from '../js/nav.js';
import { foes as bother } from '../js/crew.js';
import { charge } from '../js/party.js';
import { SWARM } from '../js/swarm.js';
import { HANG, RUN } from '../js/ratrun.js';
import { SHUTS } from '../js/tables.js';
import { Clumsy } from './clumsy.mjs';

const T = 1 / 30;
const CAST = ['groom', 'bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager', 'flower', 'bartender', 'ex', 'ring', 'maid', 'dj', 'crasher', 'caterer'];
const LIMIT = Number(process.env.LIMIT) || 420; // s: past this, they're not getting through
if (process.env.TUNE) {
  const { runs = {}, shut, ...rest } = JSON.parse(process.env.TUNE);
  if (shut) SHUTS.set(shut); // (which rows, whatever run it is: tables.js ROWS)
  for (const [k, v] of Object.entries(rest)) Object.assign({ SWARM, HANG, RUN, CHEM }[k], v);
  for (const [k, list] of Object.entries(runs)) list.forEach((v, i) => ((k === 'slots' || k === 'every' ? CHEM.runs : SWARM.runs)[i + 1][k] = Array.isArray(v) ? (x) => v[0] + v[1] * x : v));
}

// A bit further along the way there than the next step, as you'd look; and whether there's something to climb first
function ahead(key, m, goal, time) {
  let at = m;
  let climb = false;
  for (let k = 0; k < 4 && Math.hypot(at.x - m.x, at.z - m.z) < 1.8; k++) {
    const on = nextStep(key, at.x, at.y, at.z, ...goal, time);
    if (!on || (on.climb > 0.5 && k > 1)) break;
    at = on;
    if (on.climb > 0.5) {
      climb = on.y > m.y + 0.5;
      break;
    }
  }
  // (well past it, or they'd think they were there)
  const r = Math.hypot(at.x - m.x, at.z - m.z) || 1;
  const k = Math.max(1, 2 / r);
  return { x: m.x + (at.x - m.x) * k, z: m.z + (at.z - m.z) * k, climb };
}

export function play(n, seed, how, skill, each, only = 0) {
  const w = createWorld({ map: LAB, seed, startCp: CHEM_CP });
  const who = Array.from({ length: n }, (_, i) => {
    const p = addPlayer(w, 'p' + i, undefined, CAST[i]);
    p.bot = true; // (so the crew's plan has them down for things. It makes them no weaker in here)
    return [p, skill === 'clumsy' ? new Clumsy(seed * 31 + i) : new Bot({ nav: 'tog' + i, spread: i * 2.4 }), {}];
  });
  const runs = [0, 1, 2, 3].map(() => ({ t: 0, hurt: 0, downs: 0, lost: {}, wipes: 0, about: 0, near: 0, carry: 0, under: 0, throws: 0 }));
  let seq = 0;
  let t = 0;
  let dice = seed * 7717 + 5;
  const rnd = () => ((dice = (dice * 16807) % 2147483647) % 10000) / 10000;
  // (only: just the one run, from the taps)
  const start = only && (() => (Object.assign(w.dir, { practised: true }), Object.assign(w.dir.c, { poured: only - 1, made: true }), w.horde.on.fill(0), (w.horde.alive = 0)));
  for (; t < LIMIT && !w.dir.c?.done && w.dir.stage !== 'bride' && !(only && w.dir.c?.poured >= only); t += T) {
    if (start && w.dir.c && w.dir.c.poured < only - 1) start();
    const view = worldEntities(w);
    const d = view['d:0'];
    const packed = view['h:0'].a;
    const c = w.dir.c;
    const team = who.map(([p]) => ({ id: p.id, x: p.m.x, y: p.m.y, z: p.m.z, down: Boolean(p.c.down), sauce: 0, hp: p.c.hp, maxHp: p.c.maxHp }));
    if (c) for (const [p, brain, o] of who) {
      if (p.c.down) {
        applyInput(w, p.id, parseInput({ dt: T, yaw: p.m.yaw }));
        continue;
      }
      let job = chemJob(w, p, how);
      if (skill !== 'skilled') {
        // (a while to work out who's going where, and nobody picks it up till they've stopped shouting)
        const last = (o.sort ??= { act: null });
        if (last.act !== c.act) (last.act = c.act), (last.go = 1.5 + 5 * rnd()), (last.up = 9 + 9 * rnd());
        if (c.act === 'ready' && ((job.job === 'catch' && c.t < last.go) || (job.job === 'take' && c.t < last.up))) job = { at: [CHEM.stand.x + 2 * Math.sin(p.id.charCodeAt(1)), p.m.y, CHEM.stand.z - 2], job: 'fight' };
      }
      const busy = job.job !== 'fight';
      const dogs = bother(w, p, job, packed);
      const goal = job.at;
      let input;
      if (skill === 'clumsy') {
        const far = Math.hypot(goal[0] - p.m.x, goal[2] - p.m.z);
        const on = far > 2 ? ahead('clumsy' + p.id, p.m, goal, w.time) : { x: goal[0], z: goal[2] };
        const foes = [];
        for (let k = 0; k < dogs.length; k += PACKED) foes.push({ id: dogs[k], x: dogs[k + 2] / 100, z: dogs[k + 3] / 100 });
        input = brain.input(p.m, foes, on, T, { rush: busy });
        // (they run when there's nothing on them; and they jump what they've walked into, when they've noticed)
        input.sprint = !brain.fight;
        o.step = on.climb ? (o.step ?? 0) + T : 0;
        // (or they've been pushing at something for a moment and got nowhere)
        o.jam = input.f && Math.hypot(p.m.x - (o.x ?? 1e9), p.m.z - (o.z ?? 1e9)) < 0.03 ? (o.jam ?? 0) + T : Math.max(0, (o.jam ?? 0) - T * 0.5);
        [o.x, o.z] = [p.m.x, p.m.z];
        input.jump = o.step > 0.35 || o.jam > 0.4;
        // (three or more on them: a big swing, not a tap. And their special, once it's ready and there's a crowd, when they remember it)
        const crowd = foes.filter((f) => Math.hypot(f.x - p.m.x, f.z - p.m.z) < 2.8).length;
        o.big = crowd >= 3 || (o.big && o.wind % 1 > 0.05) ? 1 : 0;
        o.wind = ((o.wind ?? 0) + T) % 1;
        if (o.big && job.job !== 'switch') input.atk = o.wind < 0.72;
        if (p.c.fizz >= charge(p.c.role).min && foes.filter((f) => Math.hypot(f.x - p.m.x, f.z - p.m.z) < 6).length >= 4 && brain.rnd() < T * 0.8) o.sw = (o.sw ?? 0) + 1;
        input.sw = o.sw ?? 0;
      } else input = brain.input({ me: view[p.id], c: view['c:' + p.id], horde: dogs, d: { ...d, goal }, id: p.id, team: how !== 'together' || job.job === 'carry' || job.job === 'catch' ? [] : team, hunt: true }, T);
      // (it takes them a moment to see who to throw it to)
      const slow = skill !== 'skilled' && job.job === 'carry' && c.t < 0.9 ? { ...job, to: null, mark: null } : job;
      applyInput(w, p.id, parseInput(chemInput(w, p, slow, input)));
    }
    tickWorld(w, T);
    each?.(w, t);
    if (!w.dir.c) continue;
    const r = runs[Math.min(3, w.dir.c.poured)];
    r.t += T;
    r.about += w.horde.alive * T;
    const got = w.dir.c.act === 'held' && w.players.get(w.dir.c.by);
    if (got) {
      r.carry += T;
      if (got.under) r.under += T;
      for (let i = 0; i < w.horde.used; i++) if (w.horde.on[i] && Math.hypot(w.horde.x[i] - got.m.x, w.horde.z[i] - got.m.z) < 3) r.near += T;
    }
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'hurt') r.hurt += e.dmg ?? 0;
      if (e.k === 'down') r.downs++;
      if (e.k === 'wipe') r.wipes++;
      if (e.k === 'chemthrow') r.throws++;
      if (e.k === 'chemboom') r.lost[e.why] = (r.lost[e.why] ?? 0) + 1;
    }
  }
  return { t, done: Boolean(w.dir.c?.done || w.dir.stage === 'bride' || (only && w.dir.c?.poured >= only)), at: (w.dir.c?.poured ?? 0) + 1, runs };
}

if (process.argv[1].endsWith('test-together.mjs') || process.argv[1].endsWith('tt.mjs')) {
  const n = Number(process.argv[2]) || 4;
  const games = Number(process.argv[3]) || 6;
  const hows = ['together', 'passing', 'apart'].filter((h) => !process.argv[4] || process.argv[4] === 'all' || process.argv[4] === h);
  const only = Number(process.argv[6]) || 0;
  const skills = ['skilled', 'good', 'clumsy'].filter((s) => !process.argv[5] || process.argv[5] === 'all' || process.argv[5] === s);
  for (const how of hows) for (const skill of skills) {
    const all = Array.from({ length: games }, (_, k) => play(n, k + 1, how, skill, null, only));
    const through = all.filter((o) => o.done);
    console.log(`${n} ${skill}, ${how}${only ? `, run ${only}` : ''}: ${through.length} of ${games} got through${through.length ? ` in ${Math.round(through.reduce((a, o) => a + o.t, 0) / through.length)} s` : ''}${only ? `; went off ${(all.reduce((a, o) => a + Object.values(o.runs[only - 1].lost).reduce((x, y) => x + y, 0), 0) / games).toFixed(1)} times each, ${(all.reduce((a, o) => a + o.runs[only - 1].downs, 0) / games).toFixed(1)} down, ${all.reduce((a, o) => a + o.runs[only - 1].wipes, 0)} wipes` : through.length < games ? `; the rest got as far as run ${all.filter((o) => !o.done).map((o) => o.at).join(', ')}` : ''}`);
    if (process.env.MORE) for (const k of [1, 2, 3]) {
      const sum = (f) => all.reduce((a, o) => a + f(o.runs[k]), 0);
      const why = {};
      for (const o of all) for (const [y, v] of Object.entries(o.runs[k].lost)) why[y] = (why[y] ?? 0) + v;
      const [t, carry] = [sum((r) => r.t) || 1, sum((r) => r.carry) || 1];
      console.log(`    run ${k + 1}: ${(t / games).toFixed(0)} s; ${(sum((r) => r.about) / t).toFixed(0)} about, ${(sum((r) => r.near) / carry).toFixed(1)} on the carrier, buried ${((100 * sum((r) => r.under)) / carry).toFixed(0)}% of the time; each lost ${(sum((r) => r.hurt) / n / games).toFixed(0)}; ${(sum((r) => r.downs) / games).toFixed(1)} down, ${sum((r) => r.wipes)} wipes, ${(sum((r) => r.throws) / games).toFixed(1)} thrown; went off ${JSON.stringify(why)}`);
    }
  }
}
