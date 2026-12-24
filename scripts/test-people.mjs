// Can clumsy people (clumsy.mjs) get through the Interns' office, and ONLY if they talk to each other?
// node scripts/test-people.mjs [how many] [games] [talk | mute | wild | all]
// talk: they shout what they've got, and in a while they know who it is. mute: they don't, so each side picks one of its
// own three. wild: they hit everything, and every button. Neither of those two may get through.
// (to try numbers out: TUNE='{"hp":100,"dmg":8,"slots":2,"every":2,"hunt":[2,3]}')
import { LAB, BUTTONS, DOORS, QUARANTINE, SCREENS, UP, WARD, WARD_CP, inFrom, sideOf } from '../js/level2.js';
import { setMap } from '../js/level1.js';
import { addPlayer, applyInput, createWorld, tickWorld } from '../js/sim.js';
import { DRESSED, INTERN, kindsNow } from '../js/horde.js';
import { wardGoal } from '../js/ward.js';
import { Clumsy } from './clumsy.mjs';

setMap(LAB);
if (process.env.TUNE) {
  const t = JSON.parse(process.env.TUNE);
  for (const k of ['hp', 'dmg', 'run', 'windup']) if (t[k]) kindsNow()[INTERN][k] = kindsNow()[DRESSED][k] = t[k];
  for (const k of ['slots', 'every', 'low', 'most', 'more', 'cap']) if (t[k]) QUARANTINE[k] = k === 'every' ? () => t[k] : t[k];
  if (t.hunt) QUARANTINE.hunt = (n) => Math.round(t.hunt[0] + t.hunt[1] * n);
}
const T = 1 / 30;
export function play(n, seed, how, limit) {
  const w = createWorld({ map: LAB, seed, startCp: WARD_CP + 1 });
  const cast = ['groom', 'bestman', 'maid', 'manager', 'crasher', 'dj', 'bartender', 'ex'];
  const who = Array.from({ length: n }, (_, i) => [addPlayer(w, 'p' + i, undefined, cast[i % 8]), new Clumsy(seed * 31 + i)]);
  const rnd = who[0][1];
  const out = { downs: 0, wipes: 0, hurt: 0, kills: 0, t: 0, done: false, about: 0, swings: 0, pits: 0, tries: 0, fight: 0 };
  let ticks = 0;
  let seq = 0;
  let q0 = null;
  let plan = [];
  for (let t = 0; t < limit; t += T) {
    const q = w.dir.q;
    const h = w.horde;
    if (q && q !== q0) {
      q0 = q;
      out.tries++;
      // when each side has seen its three and made up its mind; and what it's going for
      const at = how === 'talk' ? 24 + rnd.rnd() * 16 : 12 + rnd.rnd() * 12;
      plan = [0, 1].map((s) => ({ at: at + rnd.rnd() * 4, fit: how === 'talk' && rnd.rnd() < 0.93 ? q.common : q.sets[s][Math.floor(rnd.rnd() * 3)] }));
    }
    for (const [p, c] of who) {
      const foes = [];
      for (let i = 0; i < h.used; i++) if (h.on[i] && (q?.act === 'pit' || sideOf(h.x[i]) === p.side) && Math.abs(h.y[i] - p.m.y) < 2 && Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) < 8) foes.push({ id: h.id[i], x: h.x[i], z: h.z[i] });
      const g = q && !q.calm ? wardGoal(w, p, [...w.players.values()]) : null;
      const mates = who.filter(([o]) => o.side === p.side);
      let goal = g ? { x: g[0], z: g[2] } : null;
      let hit = null;
      let rush = false;
      const plan1 = plan[p.side ?? 0];
      if (q?.act === 'hunt' && plan1 && q.t > plan1.at && q.picks[p.side] !== plan1.fit && mates.find(([o]) => !o.c.down)?.[0] === p) {
        // (one of them goes and hits it, and doesn't stop to fight)
        const b = BUTTONS[p.side].find((o) => o.fit === plan1.fit);
        goal = { x: b.x, z: b.z + 0.8 };
        rush = true;
        if (Math.hypot(b.x - p.m.x, b.z - p.m.z) < 2.4) hit = b;
        if (how === 'wild') plan1.fit = q.sets[p.side][Math.floor(rnd.rnd() * 3)];
      }
      if (q?.act === 'out' || q?.act === 'tell' || (q?.act === 'hunt' && q.open[p.side])) rush = true;
      const down = q?.act !== 'pit' && who.find(([o]) => o !== p && o.c.down && o.side === p.side)?.[0];
      if (down && !(hit || rush && !q.open[p.side])) goal = { x: down.m.x, z: down.m.z };
      const near = down && Math.hypot(down.m.x - p.m.x, down.m.z - p.m.z) < 1.8;
      const aid = !down && !hit && p.c.hp < 50 ? w.pickups.filter((k) => !k.used && sideOf(k.x) === p.side).sort((a, b) => Math.hypot(a.x - p.m.x, a.z - p.m.z) - Math.hypot(b.x - p.m.x, b.z - p.m.z))[0] : null;
      if (aid) goal = { x: aid.x, z: aid.z };
      // (up on the platform and going somewhere past a partition: off its edge first, as anyone would)
      const u = p.side ? WARD.x[1][1] - p.m.x : p.m.x - WARD.x[0][0];
      if (goal && !hit && u < 5.3 && p.m.y > UP + 0.5 && SCREENS.some(([, , z]) => (p.m.z - z) * (goal.z - z) < 0)) goal = { x: inFrom(p.side, 6.3), z: p.m.z };
      // (and in or out of the airlock by its door, not through the wall)
      if (goal && !hit && (p.m.z - WARD.z0) * (goal.z - WARD.z0) < 0 && Math.abs(p.m.x - DOORS[p.side]) > 0.6) goal = { x: DOORS[p.side], z: WARD.z0 + (p.m.z < WARD.z0 ? -1.1 : 0.9) };
      const input = c.input(p.m, foes, goal, T, { rush: rush || Boolean(aid) || Boolean(down), hit });
      if (near) Object.assign(input, { use: true, f: 0, atk: false }); // (getting somebody up)
      applyInput(w, p.id, input);
    }
    tickWorld(w, T);
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'floor') out.pits++;
      if (e.k === 'right') out.right = (out.right ?? 0) + 1;
      if (e.k === 'down' && w.dir.q?.act !== 'pit') out.downs++;
      if (e.k === 'wipe' && w.dir.q?.act !== 'pit') out.wipes++;
      if (e.k === 'hurt' && w.dir.q?.act !== 'pit') out.hurt += e.dmg ?? 0;
      if (e.k === 'kill') out.kills++;
      if (e.k === 'windup' && w.dir.q?.act === 'hunt') out.swings++;
    }
    if (q?.act === 'hunt') {
      out.fight += T;
      out.about += h.alive / n;
      ticks++;
    }
    if (process.env.LOG && Math.floor(t) % 10 === 0 && t % 1 < T) console.log(t.toFixed(0), q?.act, q?.picks, q?.common, h.alive, who.map(([p]) => `${p.side}:${p.m.x.toFixed(0)},${p.m.z.toFixed(0)}${p.c.down ? "D" : ""} ${p.c.hp}`).join(" "));
    out.t = t;
    if (q?.over) {
      out.done = true;
      break;
    }
  }
  out.about /= ticks || 1;
  return out;
}
const n = Number(process.argv[2]) || 4;
const games = Number(process.argv[3]) || 5;
const which = process.argv[4] ?? 'all';
let bad = 0;
for (const how of which === 'all' ? ['talk', 'mute', 'wild'] : [which]) {
  const all = Array.from({ length: games }, (_, k) => play(n, k + 1, how, how === 'talk' ? 600 : 420));
  const mean = (f) => all.reduce((a, o) => a + f(o), 0) / games;
  const through = all.filter((o) => o.done).length;
  const mins = mean((o) => o.fight) / 60;
  console.log(`${n} clumsy people, ${how}: ${through} of ${games} got through, in ${mean((o) => o.t).toFixed(0)} s and ${mean((o) => o.tries).toFixed(1)} tries (${mean((o) => o.pits).toFixed(1)} down the hole, ${mean((o) => o.wipes).toFixed(1)} wiped out); each, a minute: ${(mean((o) => o.downs) / n / mins).toFixed(2)} downs, ${(mean((o) => o.hurt) / n / mins).toFixed(0)} health lost, ${(mean((o) => o.swings) / n / mins).toFixed(0)} swings at them; ${mean((o) => o.about).toFixed(1)} each about at a time, ${mean((o) => o.kills).toFixed(0)} killed`);
  if (how === 'talk' && (through < games * 0.8 || mean((o) => o.wipes) > 2)) (bad = 1), console.log('too hard for real people');
  if (how === 'talk' && mean((o) => o.swings) / n / mins < 12) (bad = 1), console.log('nothing happening');
  // (one in nine tries is a lucky guess; so now and then somebody will)
  // (guessing's one in nine every time both sides press: so out of all the times they did, no more than that, and luck)
  const tries = all.reduce((k, o) => k + o.pits + (o.right ?? 0), 0);
  const lucky = all.reduce((k, o) => k + (o.right ?? 0), 0);
  if (how !== 'talk') console.log(`  guessed right ${lucky} of ${tries} times`);
  if (how !== 'talk' && lucky > tries / 9 + 2.4 * Math.sqrt((tries * 8) / 81)) (bad = 1), console.log('you can get through without talking');
}
process.exit(bad);
