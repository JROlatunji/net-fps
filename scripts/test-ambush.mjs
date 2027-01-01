// How you get from the jumps to the last fight (js/ambush.js): how it goes, what's said, and that you come to in the middle of them: node scripts/test-ambush.mjs
import assert from 'node:assert/strict';
import { A, AMBUSH_NOISES, AMBUSH_SAYS, DRESS_SAYS, FRONT, SONG } from '../js/ambush.js';
import { DECKS_CP } from '../js/deckplan.js';
import { restartDirector } from '../js/director.js';
import { LINES, lineTime } from '../js/grace.js';
import { ARMING, DRESSING } from '../js/guns.js';
import { KNEELER } from '../js/horde.js';
import { STATION } from '../js/level3.js';
import { DOOR } from '../js/tiers.js';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld } from '../js/sim.js';

const DT = 1 / 60;
// nobody talks over anybody, and it's all said before it's over; and nobody has to drink
AMBUSH_SAYS.forEach(([t, id], n) => {
  assert.ok(LINES[id], id);
  assert.ok(t + lineTime(id) <= (AMBUSH_SAYS[n + 1]?.[0] ?? A.end) + 0.01, `${id} is done before the next`);
  assert.ok(!/hot-?dog/i.test(LINES[id][1]), id);
});
for (const [t, id] of DRESS_SAYS) assert.ok(LINES[id] && t + lineTime(id) < DRESSING - ARMING - 0.3 + 2.05, `${id} is done before the gun`);
assert.ok(AMBUSH_NOISES.every(([t]) => t < A.end));
// (there's nobody there, till it's all gone quiet; and then there's time to be dragged all the way back)
assert.ok(A.swarm - A.quiet > 1.9 && A.mark - A.drag > 5);
const times = Object.values(A);
// the song: as the cake comes up on you, and your gun's still there on the first beat of a bar of it (2 s)
assert.ok(SONG > A.turn && SONG < A.turn + 0.6);
const gun = A.end - SONG + DRESSING - ARMING - 0.3 + 2.05; // (arming.js REVEAL)
assert.ok(Math.abs(gun / 2 - Math.round(gun / 2)) < 0.06, `${gun} s into it`);
assert.ok(times.every((t, n) => !n || t > times[n - 1]), 'one after another');

for (const many of [1, 4, 16]) {
  const w = createWorld({ seed: 4, map: STATION, startCp: DECKS_CP });
  for (let n = 0; n < many; n++) addPlayer(w, 'p' + n, undefined, ['groom', 'maid', 'dj', 'bestman'][n % 4]);
  const all = [...w.players.values()];
  const seen = [];
  let from = 0;
  const run = (s, input = {}) => { for (let n = 0; n < Math.round(s * 60); n++) { for (const p of all) applyInput(w, p.id, parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT, ...input })); tickWorld(w, DT); for (const e of w.log) if (e.seq > from) (from = e.seq), seen.push(e); } };
  run(1), assert.equal(w.dir.stage, 'ambush');
  const at = all.map((p) => [p.m.x, p.m.z]);
  run(A.end - 2, { f: 1, atk: true });
  assert.equal(w.dir.stage, 'ambush'), all.forEach((p, n) => assert.ok(Math.hypot(p.m.x - at[n][0], p.m.z - at[n][1]) < 0.01, 'nobody can go anywhere'));
  run(1.2), assert.equal(w.dir.stage, 'nearly', 'and then you transform');
  assert.deepEqual(seen.filter((e) => e.k === 'say').map((e) => e.id), AMBUSH_SAYS.map(([, id]) => id));
  for (let t = 0; t < DRESSING + 1 && w.dir.stage === 'nearly'; t += DT) run(DT);
  assert.equal(w.dir.stage, 'decks'), assert.deepEqual(seen.filter((e) => e.k === 'say').map((e) => e.id).slice(AMBUSH_SAYS.length), DRESS_SAYS.map(([, id]) => id));
  // you come to where they had you, on your feet, out of the way in, with a gun, and there's nobody there: they come at you from in front, a couple of seconds later (his, Dec 29)
  run(0.1);
  const near = () => { const h = w.horde; const l = []; for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === KNEELER) l.push(i); return l; };
  // (and they're all there already, on that tier, Dec 29: but there's nobody near you, and for a couple of seconds nobody moves)
  assert.equal(w.dir.dk.act, 'fight'), run(0.1);
  for (const p of all) assert.ok(p.m.g && p.m.z < DOOR - 3 && Math.hypot(p.m.x - FRONT[0], p.m.z - FRONT[1]) < 5 && p.c.gun, 'stood there');
  const there = near(), was = there.map((i) => [w.horde.x[i], w.horde.z[i]]);
  assert.ok(there.length >= 3, 'there they are');
  for (let i = 0; i < w.horde.used; i++) if (w.horde.on[i]) assert.ok(Math.min(...all.map((p) => Math.hypot(p.m.x - w.horde.x[i], p.m.z - w.horde.z[i]))) > 4.4, `nobody round you: ${w.horde.kind[i]}`);
  run(1), there.forEach((i, k) => assert.ok(Math.hypot(w.horde.x[i] - was[k][0], w.horde.z[i] - was[k][1]) < 1.2, 'a moment to look about'));
  assert.ok(!seen.some((e) => e.what === 'bolt'), 'and nobody shoots');
  // (there's a mob of them in front of you, and they come for you; and most of the rest are in the bubbles, and stop there. His, Dec 31)
  const far = () => { const h = w.horde; const l = new Map(); for (let i = 0; i < h.used; i++) if (h.on[i]) l.set(h.id[i], Math.min(...all.map((p) => Math.hypot(p.m.x - h.x[i], p.m.z - h.z[i])))); return l; };
  const first = far(); run(9); const then = far();
  // (the light of the cake's only talked about once you've had it: the Groom, Jan 1)
  assert.ok(!AMBUSH_SAYS.some(([t, id]) => t < A.lift && /light/i.test(LINES[id][1])));
  assert.equal(seen.filter((e) => e.k === 'say' && e.id === 'five1').length, 1, 'once');
  assert.ok([...then].some(([id, d]) => first.get(id) - d > 3 || (!first.has(id) && d < 14)), 'and then they come');
  run(5);
  // and if you've got to start again, you don't have to watch it again; but there you are
  // (stood there like that you're likely all dead by now, and it's starting you again by itself: so let it)
  if (w.wipeT > 0) run(w.wipeT + 0.1);
  else restartDirector(w, w.checkpoint);
  run(4);
  assert.ok(w.dir.stage === 'decks' && w.dir.dk.act === 'fight' && near().length);
}
console.log('ok  from the jumps to the last fight');
