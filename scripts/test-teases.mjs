// Level 3's jumps: Grace, when the magnet's had to pull you back to the same place too many times (js/teases.js). node scripts/test-teases.mjs
import assert from 'node:assert/strict';
import { LINES, lineTime, saysHotdog } from '../js/grace.js';
import { leaps } from '../js/leaps.js';
import { LEAPS_CP, STATION } from '../js/level3.js';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld } from '../js/sim.js';
import { HIS, TEASE, TEASES } from '../js/teases.js';

const DT = 1 / 60;
const J = leaps();
const ALL = [...TEASES, ...HIS];
for (const id of ALL) assert.ok(LINES[id]?.[0] === 'Grace' && !saysHotdog(id) && lineTime(id) < 6, id);
assert.equal(new Set(ALL).size, Object.keys(LINES).filter((id) => /^fell\d/.test(id)).length, 'every one of them can come up');

function game(roles, bot) {
  const w = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
  roles.forEach((r, i) => addPlayer(w, 'p' + i, undefined, r));
  if (bot) for (const p of w.players.values()) p.bot = true;
  const ids = [...w.players.keys()];
  const said = [];
  let seq = 0;
  const run = (s) => { for (let i = 0; i < s * 60; i++) { for (const id of ids) applyInput(w, id, parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT })); if (i % 2) { tickWorld(w, DT * 2); for (const e of w.log) if (e.seq > seq) (seq = e.seq), e.k === 'say' && said.push({ ...e, t: w.time }); } } };
  while (w.dir.lv.lock) run(1);
  w.dir.lv.calm = true;
  run(12); // (and what they say as you set off)
  // off the edge, and back
  const fall = (id) => { Object.assign(w.players.get(id).m, { y: -200, g: 0 }); run(1.2); };
  return { w, run, fall, teased: () => said.filter((e) => ALL.includes(e.id)), said };
}

{
  const g = game(['mother', 'groom']);
  for (let i = 1; i < TEASE.first; i++) g.fall('p0');
  assert.equal(g.teased().length, 0, 'not for a few');
  g.fall('p0');
  assert.deepEqual(g.teased().map((e) => e.to), ['p0'], 'and then she does, to them and nobody else');
  // not again at once, to anybody
  for (let i = 0; i < 8; i++) g.fall('p0'), g.fall('p1');
  assert.equal(g.teased().length, 1, 'and leaves it for a bit');
  g.run(TEASE.gap), g.fall('p1');
  assert.deepEqual(g.teased().map((e) => e.to), ['p0', 'p1']);
  // somewhere new, and it's forgotten
  g.run(TEASE.gap);
  const at = J.RAILS[3];
  Object.assign(g.w.players.get('p1').m, { x: at[0], y: at[1], z: at[2], vx: 0, vy: 0, vz: 0, g: 1 }), g.run(12);
  assert.ok(g.w.players.get('p1').lv.rail === 3 && g.w.players.get('p1').lv.back === 0);
  for (let i = 1; i < TEASE.first; i++) g.fall('p1');
  assert.equal(g.teased().length, 2, 'a new checkpoint, and you start again');
  // what the story's got to say goes ahead of it, and is never lost
  g.fall('p1');
  assert.equal(g.teased().length, 3);
  const next = J.RAILS[4];
  Object.assign(g.w.players.get('p0').m, { x: next[0], y: next[1], z: next[2], vx: 0, vy: 0, vz: 0, g: 1 }), g.run(10);
  const chk = g.said.filter((e) => /^chk/.test(e.id)).slice(-2);
  assert.ok(chk[0].id === 'chk5' && chk[0].cut && chk[1].id === 'chk5b', 'a checkpoint’s lines talk over it: ' + JSON.stringify(chk));
}
// every one before any of them again; and his are only for him
for (const [role, list] of [['mother', TEASES], ['groom', ALL]]) {
  const g = game([role]);
  while (g.teased().length < list.length + 1) g.run(TEASE.gap / 3), g.fall('p0');
  const ids = g.teased().map((e) => e.id);
  assert.deepEqual([...ids.slice(0, list.length)].sort(), [...list].sort(), role);
}
{
  const g = game(['mother'], true);
  for (let i = 0; i < 12; i++) g.fall('p0'), g.run(5);
  assert.equal(g.teased().length, 0, 'never to a bot');
}
console.log('ok');
