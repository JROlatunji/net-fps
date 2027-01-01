// Level 3's jumps: what Grace says as each of you gets into the room at the bottom (js/leapsrun.js CHK and came). node scripts/test-came.mjs
import assert from 'node:assert/strict';
import { LINES, lineTime, saysHotdog } from '../js/grace.js';
import { leaps } from '../js/leaps.js';
import { LEAPS_CP, STATION } from '../js/level3.js';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld } from '../js/sim.js';

const DT = 1 / 60;
const J = leaps();
const CAME = Object.keys(LINES).filter((id) => /^came\d$/.test(id));
assert.equal(CAME.length, 8);
for (const id of CAME) assert.ok(LINES[id][0] === 'Grace' && !saysHotdog(id) && lineTime(id) < 6, id);

const w = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
const N = 11;
for (let i = 0; i < N; i++) addPlayer(w, 'p' + i, undefined, i ? 'mother' : 'groom');
const ids = [...w.players.keys()];
const said = [];
let seq = 0;
const run = (s) => { for (let i = 0; i < s * 60; i++) { for (const id of ids) applyInput(w, id, parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT })); if (i % 2) { tickWorld(w, DT * 2); for (const e of w.log) if (e.seq > seq) (seq = e.seq), e.k === 'say' && said.push(e.id); } } };
while (w.dir.lv.lock) run(1);
w.dir.lv.calm = true;
run(3);
assert.deepEqual(said.filter((id) => /^chk/.test(id)), ['chk1'], 'the magnet, with no answer');
// everybody at the last checkpoint but one, as if they'd got that far: then into the room, one at a time
const L = J.RAILS.length - 1;
for (const p of w.players.values()) (p.lv.rail = L - 1), (w.dir.lv.said = 10);
const last = J.RAILS[L];
for (const id of ids.slice(0, -1)) {
  Object.assign(w.players.get(id).m, { x: last[0], y: last[1], z: last[2], vx: 0, vy: 0, vz: 0, g: 1 });
  run(5);
}
const got = said.filter((id) => /^(chk|came)/.test(id)).slice(1);
assert.equal(got[0], 'chk11', 'the first one in');
assert.ok(!said.includes('chk11b'), 'and nobody answers it');
const next = got.slice(1);
assert.equal(next.length, N - 2, 'one for each after the first: ' + got);
assert.deepEqual([...new Set(next.slice(0, 8))].sort(), [...CAME].sort(), 'every one before any again');
console.log('ok');
