// Do the rats swarm you in the wedding's bar (js/chem.js, js/swarm.js), and are they in the way? Run by run: how many are about, how many are
// right on whoever's carrying it, and what it costs. Played by the bots' brain, which never panics: people have it harder.
// node scripts/test-swarm.mjs [rules | how many] [games]
// (to try numbers out: TUNE='{"thin":2,"pack":[[5,2],[6,3],[7,4]],"gap":[4,3,2],"most":[[5,4],[6,6],[7,8]],"slots":[3,4,4],"every":[1.4,1.2,1]}')
import assert from 'node:assert/strict';
import { addPlayer, createWorld, tickWorld } from '../js/sim.js';
import { BotTeam } from '../js/bot.js';
import { CHEM, CHEM_CP, LAB, UP } from '../js/level2.js';
import { BREAKER, LEAPING, RAT, spawnHotdog } from '../js/horde.js';
import { SWARM } from '../js/swarm.js';
import { ON, RUN } from '../js/ratrun.js';

if (process.argv[2] === 'rules') {
  // four of them, one with it in their hands, a long way from the rest
  const w = createWorld({ map: LAB, seed: 4, startCp: CHEM_CP });
  delete w.dir.c.show; // (not the scene as you walk in: barcut.js)
  for (let i = 0; i < 4; i++) addPlayer(w, 'p' + i, undefined, ['groom', 'bestman', 'maid', 'dj'][i]);
  const ps = [...w.players.values()];
  const h = w.horde;
  const spots = [[13.5, -198.8], [2, -224.3], [25, -224.3], [25, -190.8]];
  let held = 0;
  const go = (s, each) => {
    for (let t = 0; t < s; t += 1 / 30) {
      ps.forEach((p, k) => (Object.assign(p.m, { x: spots[k][0], y: UP, z: spots[k][1], vx: 0, vz: 0 }), (p.c.hp = p.c.maxHp), (p.c.down = 0)));
      const c = w.dir.c;
      if (held !== null) Object.assign(c, { act: 'held', by: ps[held].id, fuse: 8 });
      tickWorld(w, 1 / 30);
      if (each?.()) return true;
    }
    return false;
  };
  const rats = () => [...h.kind].map((k, i) => (i < h.used && h.on[i] && k === RAT ? i : -1)).filter((i) => i >= 0);
  const mean = (p) => rats().reduce((a, i) => a + Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z), 0) / rats().length;
  go(0.3);
  h.on.fill(0), (h.alive = 0);
  go(9);
  assert.equal(rats().length, 0, 'the practice: none');
  w.dir.c.poured = 1;
  w.dir.c.next = 0;
  assert(go(3, () => rats().length >= SWARM.runs[1].pack(4)), 'a whole pack, at once');
  const [x, z] = [w.log.findLast((e) => e.k === 'ratpack')].map((e) => [e.x, e.z])[0];
  assert(z < ps[0].m.z + 1, 'between them and the door');
  assert(rats().filter((i) => Math.hypot(h.x[i] - x, h.z[i] - z) < 5).length > 6, 'all in one place');
  w.dir.c.next = 99;
  go(5);
  assert(mean(ps[0]) < 3, 'all round whoever’s got it');
  // (they've thrown it: every one of them's off after whoever has it now, though there's nobody nearer than the first)
  spots[0] = [2, -190.8];
  held = 3;
  go(8); // (some of them were hanging on: they've to let go first, and it's right across the room)
  const by = rats().filter((i) => Math.hypot(h.x[i] - ps[3].m.x, h.z[i] - ps[3].m.z) < 4).length;
  assert(by >= rats().length * 0.7, 'and then whoever’s got it next'); // (but for any that had somebody right in front of them)
  // somebody in the way
  spots[1] = [19, -190.8];
  h.on.fill(0), (h.alive = 0);
  held = 0;
  for (let k = 0; k < 4; k++) spawnHotdog(h, RAT, { kind: 'walk', x: 20 + k * 0.5, y: UP, z: -190.8, spread: 0 }, true, w.rand);
  w.dir.c.next = 99;
  w.log.length = 0;
  go(1.5);
  assert(w.log.some((e) => e.k === 'hurt' && e.p === 'p1'), 'stand in their way, and it’s you');
  // over the tables: one the other side of the bar comes over the top, not round the end
  const none = () => (h.on.fill(0), (h.alive = 0), (w.dir.c.pack = null), (w.dir.c.next = 99), (w.log.length = 0));
  spots.splice(0, 4, [13.5, -192.5], [2, -224.3], [25, -224.3], [2, -215]);
  go(0.2);
  none();
  spawnHotdog(h, RAT, { kind: 'walk', x: 13.5, y: UP, z: -197.5, spread: 0 }, true, w.rand);
  let high = 0;
  assert(go(3, () => ((high = Math.max(high, h.y[rats()[0]] - UP)), h.z[rats()[0]] > -193.6)) && high > CHEM.bench.h, 'over the bar');
  // all together: with a lot of them round you, a good few are in the air at once
  none();
  w.dir.c.poured = 3;
  spots[0] = [13.5, -198.8];
  go(0.2);
  none();
  for (let k = 0; k < 14; k++) spawnHotdog(h, RAT, { kind: 'walk', x: 18 + (k % 5) * 0.8, y: UP, z: -199.8 + Math.floor(k / 5), spread: 0 }, true, w.rand);
  let most = 0;
  go(2, () => ((most = Math.max(most, rats().filter((i) => h.state[i] === LEAPING).length)), false));
  assert(most >= 5, `all at once (${most})`);
  // along the ceiling and both walls, and off them at whoever's got it
  for (const [on, x] of [[1, 13.5], [2, CHEM.x0], [3, CHEM.x1]]) {
    none();
    spots[0] = [on === 1 ? 13.5 : on === 2 ? 2.4 : 24.6, -207];
    go(0.1);
    none();
    for (let k = 0; k < 5; k++) spawnHotdog(h, RAT, { kind: 'cling', on, x, y: UP, z: -220 - k, from: CHEM.top - UP, spread: 0 }, true, w.rand);
    go(0.8);
    assert(rats().every((i) => h.cling[i] === on), 'still up there');
    assert(go(5, () => rats().every((i) => !h.cling[i] || h.cling[i] >= ON)), 'and off it'); // (onto them, some of them)
    go(1);
    assert(rats().every((i) => h.y[i] < UP + 1.5 && Math.hypot(h.x[i] - ps[0].m.x, h.z[i] - ps[0].m.z) < 6), 'at them');
    assert(w.log.some((e) => e.k === 'hurt' && e.p === 'p0'), 'and it hurts');
  }
  console.log('ok');
  process.exit();
}
const n = Number(process.argv[2]) || 4;
const games = Number(process.argv[3]) || 4;
const T = 1 / 30;
if (process.env.TUNE) {
  const { thin, run, ...rest } = JSON.parse(process.env.TUNE);
  Object.assign(RUN, run); // (ratrun.js)
  if (thin) SWARM.thin = () => thin;
  for (const [k, list] of Object.entries(rest)) list.forEach((v, i) => ((k === 'slots' || k === 'every' ? CHEM.runs : SWARM.runs)[i + 1][k] = Array.isArray(v) ? (x) => v[0] + v[1] * x : v));
}
export function play(seed) {
  const world = createWorld({ map: LAB, seed, startCp: CHEM_CP });
  delete world.dir.c.show; // (not the scene as you walk in: barcut.js)
  const bots = new BotTeam({ world, observer: true, isHost: true, myId: null, roster: () => ({}) });
  for (const c of ['groom', 'bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager'].slice(0, n)) bots.add(c);
  const w = world;
  const runs = [0, 1, 2, 3].map(() => ({ t: 0, about: 0, hurt: 0, downs: 0, kills: 0, carry: 0, near: 0, ahead: 0, thick: 0, peak: 0, bitten: 0, lost: {}, wipes: 0 }));
  let seq = 0;
  let t = 0;
  for (; t < 600 && !w.dir.c?.done && w.dir.stage !== 'bride'; t += T) {
    bots.step(T);
    tickWorld(w, T);
    const c = w.dir.c;
    if (!c) continue;
    const r = runs[Math.min(3, c.poured)];
    const h = w.horde;
    r.t += T;
    for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === RAT) assert(h.y[i] > UP - 0.1 && h.x[i] > CHEM.x0 - 0.1 && h.x[i] < CHEM.x1 + 0.1, 'none of them out through a wall');
    r.peak = Math.max(r.peak, h.alive);
    let close = 0;
    const p = c.act === 'held' && w.players.get(c.by);
    if (p) r.carry += T;
    for (let i = 0; i < h.used; i++) {
      if (!h.on[i] || (h.kind[i] !== RAT && h.kind[i] !== BREAKER)) continue;
      r.about += T;
      const d = p ? Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) : 99;
      if (d < 4) (r.near += T), close++;
      if (d < 10 && h.z[i] < p.m.z - 1) r.ahead += T;
    }
    if (close >= 4) r.thick += T;
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'hurt') (r.hurt += e.dmg ?? 0), p && e.p === p.id && (r.bitten += e.dmg ?? 0);
      if (e.k === 'down') r.downs++;
      if (e.k === 'kill') r.kills++;
      if (e.k === 'wipe') r.wipes++;
      if (e.k === 'chemboom') r.lost[e.why] = (r.lost[e.why] ?? 0) + 1;
    }
  }
  return { runs, t, done: Boolean(w.dir.c?.done) };
}
const all = Array.from({ length: games }, (_, k) => play(k + 1));
console.log(`${n} of them, ${games} games: ${all.map((o) => (o.done ? o.t.toFixed(0) + ' s' : 'NOT through')).join(', ')}`);
for (const k of [1, 2, 3]) {
  const sum = (f) => all.reduce((a, o) => a + f(o.runs[k]), 0);
  const why = {};
  for (const o of all) for (const [y, v] of Object.entries(o.runs[k].lost)) why[y] = (why[y] ?? 0) + v;
  const [t, carry] = [sum((r) => r.t), sum((r) => r.carry) || 1];
  console.log(`  run ${k + 1}: ${(t / games).toFixed(0)} s; ${(sum((r) => r.about) / t).toFixed(1)} about (${Math.max(...all.map((o) => o.runs[k].peak))} at most); round the carrier ${(sum((r) => r.near) / carry).toFixed(1)}, 4 or more ${((100 * sum((r) => r.thick)) / carry).toFixed(0)}% of the time, ahead ${(sum((r) => r.ahead) / carry).toFixed(1)}; each lost ${(sum((r) => r.hurt) / n / games).toFixed(0)} health, carriers ${(sum((r) => r.bitten) / carry).toFixed(1)} a s; ${(sum((r) => r.downs) / games).toFixed(1)} down, ${(sum((r) => r.kills) / games).toFixed(0)} killed, ${sum((r) => r.wipes)} wipes; went off ${JSON.stringify(why)}`);
}
