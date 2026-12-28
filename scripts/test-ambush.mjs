// How you get from the jumps to the last fight (js/ambush.js): how it goes, what's said, and that you come to in the middle of them: node scripts/test-ambush.mjs
import assert from 'node:assert/strict';
import { A, AMBUSH_NOISES, AMBUSH_SAYS, DRESS_SAYS, FRONT, SONG } from '../js/ambush.js';
import { DECKS_CP } from '../js/deckplan.js';
import { restartDirector } from '../js/director.js';
import { DAZED, ringed } from '../js/gunfight.js';
import { LINES, lineTime } from '../js/grace.js';
import { ARMING, DRESSING } from '../js/guns.js';
import { KNEELER, STAGGERED } from '../js/horde.js';
import { STATION } from '../js/level3.js';
import { BLOCKS, CRATES, DOOR } from '../js/tiers.js';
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
  // you come to where they had you, on your feet, out of the way in, with a gun, and they're all round you and not over it yet
  run(0.1);
  const near = () => { const h = w.horde; const l = []; for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === KNEELER) l.push(i); return l; };
  assert.equal(w.dir.dk.act, 'fight'), assert.ok(near().length >= 3);
  for (const p of all) assert.ok(p.m.g && p.m.z < DOOR - 3 && Math.hypot(p.m.x - FRONT[0], p.m.z - FRONT[1]) < 5 && p.c.gun, 'stood there');
  for (const i of near()) assert.ok(w.horde.state[i] === STAGGERED && Math.min(...all.map((p) => Math.hypot(p.m.x - w.horde.x[i], p.m.z - w.horde.z[i]))) > 1.5 && Math.hypot(w.horde.x[i] - FRONT[0], w.horde.z[i] - FRONT[1]) < 10, 'close, but not on top of you');
  run(DAZED[0] - 0.3), assert.ok(all.every((p) => p.c.hp === p.c.maxHp), 'a moment to look round');
  run(DAZED[1] + 5), assert.ok(all.some((p) => p.c.hp < p.c.maxHp || p.c.down), 'and then they are on you');
  // and if you've got to start again, you don't have to watch it again; but there you are
  // (stood there like that you're likely all dead by now, and it's starting you again by itself: so let it)
  if (w.wipeT > 0) run(w.wipeT + 0.1);
  else restartDirector(w, w.checkpoint), run(0.1);
  assert.ok(w.dir.stage === 'decks' && w.dir.dk.act === 'fight' && near().length);
}
for (const of of [2, 5, 9, 17, 30]) for (let n = 0; n < of; n++) { const [x, z] = ringed(n, of); assert.ok(!CRATES.concat(BLOCKS).some(([a, b, c, d]) => x > a && x < b && DOOR - z > c && DOOR - z < d), 'not in a crate'); }
console.log('ok  from the jumps to the last fight');
