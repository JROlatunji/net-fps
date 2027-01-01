// The board at the bottom of level 3's jumps: everybody's time and falls, in order (js/leapstimes.js). node scripts/test-board.mjs
import assert from 'node:assert/strict';
import { leaps } from '../js/leaps.js';
import { carrier, quickest } from '../js/leapstimes.js';
import { LEAPS_CP, STATION } from '../js/level3.js';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';

const DT = 1 / 60;
const J = leaps();
const w = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
const ids = ['a', 'b', 'c'];
for (const id of ids) addPlayer(w, id, undefined, 'mother');
const P = (id) => w.players.get(id);
const run = (s, who = ids) => { for (let i = 0; i < Math.round(s * 60); i++) { for (const id of who) applyInput(w, id, parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT })); if (i % 2) tickWorld(w, DT * 2); } };
const board = () => worldEntities(w)['d:0'].lp.tb;
const into = (id, z = 0) => { const [x, y, q] = J.RAILS.at(-1); Object.assign(P(id).m, { x, y, z: q + z, vx: 0, vy: 0, vz: 0, g: 1 }); };
while (w.dir.lv.lock) run(0.5);
w.dir.lv.calm = true;
const t0 = P('a').lv.from;
assert.ok(t0 >= 0 && board() === undefined, 'nobody in there, and nothing to send');
run(20);
// one falls twice, properly: off the edge, and back
for (let n = 0; n < 2; n++) (P('b').m.y = -60), (P('b').m.g = 0), run(4);
assert.equal(P('b').lv.falls, 2);
into('a'), run(1);
const near = (v, want) => assert.ok(Math.abs(v - want) < 0.5, `${v}, for ${want}`);
let tb = board();
assert.equal(tb[0][0], 'a'), near(tb[0][1], w.dir.t - 1 - t0), assert.equal(tb[0][2], 0);
assert.ok(tb.length === 3 && tb.slice(1).every(([, v]) => v < 0), 'the others are still at it');
near(-tb[1][1], t0);
assert.equal(tb.find(([id]) => id === 'b')[2], 2, 'and their falls are up there already');
// your time stops when you get in, whatever you do after; and somebody who joins late starts late
const mine = tb[0][1];
run(10);
addPlayer(w, 'late', undefined, 'mother'), ids.push('late'), run(5);
assert.equal(board()[0][1], mine);
into('b', 1), run(3), into('late', -1), run(0.5);
tb = board();
assert.deepEqual(tb.map(([id]) => id), ['late', 'a', 'b', 'c'], 'quickest first: ' + JSON.stringify(tb));
assert.ok(tb[0][1] < 10 && tb[2][2] === 2 && tb[3][1] < 0);
assert.ok(JSON.stringify(tb).length < 120, 'not much to send');
// and who gets the magnet, if Jamal's not with you: whoever was quickest, and nobody's bot if there's anybody real
assert.equal(quickest(w), 'late');
P('late').bot = true, assert.equal(quickest(w), 'a'), delete P('late').bot;
w.dir.lead = 'b', assert.equal(carrier(w), 'b', 'the magnet, on the way to the last fight');
w.groom = 'c', assert.equal(carrier(w), 'c', 'but Jamal, if he is here'), (w.groom = 'gone'), assert.equal(carrier(w), 'b'), (w.dir.lead = 'gone'), assert.equal(carrier(w), 'a', 'and there is always somebody'), (w.groom = undefined);
// never more than eight on it
for (let n = 0; n < 6; n++) addPlayer(w, 'more' + n, undefined, 'mother'), ids.push('more' + n);
run(0.5);
assert.ok(w.players.size === 10 && board().length === 8 && board()[0][0] === 'late');
console.log('ok', JSON.stringify(tb));
