// Level 3's portals: after three wrong ones Grace says to listen, once you're back out, and every third after that (js/leapsrun.js GUESSES). node scripts/test-sing.mjs
import assert from 'node:assert/strict';
import { ROUND } from '../js/answers.js';
import { LINES, lineTime, saysHotdog } from '../js/grace.js';
import { leaps } from '../js/leaps.js';
import { behind } from '../js/leapsrun.js';
import { LEAPS_CP, STATION } from '../js/level3.js';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld } from '../js/sim.js';

const DT = 1 / 60;
const J = leaps();
assert.ok(LINES.sing1[0] === 'Grace' && !saysHotdog('sing1') && lineTime('sing1') < 8);

const w = createWorld({ seed: 5, map: STATION, startCp: LEAPS_CP });
for (const id of ['a', 'b']) addPlayer(w, id, undefined, 'mother');
addPlayer(w, 'bot', undefined, 'mother').bot = true;
const P = (id) => w.players.get(id);
assert.ok(P('bot').bot && !P('a').bot);
const V = w.dir.lv;
const said = [];
let seq = 0;
const step = (n, each = () => {}) => { for (let i = 0; i < n; i++) { for (const id of ['a', 'b', 'bot']) applyInput(w, id, parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT })); if (i % 2) tickWorld(w, DT * 2); for (const e of w.log) if (e.seq > seq) (seq = e.seq), e.k === 'say' && e.id === 'sing1' && said.push({ ...e, out: !['a', 'b'].some((id) => away(P(id))) }); each(); } };
step(12), (V.lock = false), (V.hatch = 0.01), (V.said = 99), (V.vow = 5), (V.calm = true);

// Through a portal, all of them at once; out the other side; and then whatever it let out is gone
const away = (p) => p.m.pl || p.m.pm || p.m.vd;
function go(ids, pick) {
  (V.raid = null), (w.dir.t = (Math.ceil(w.dir.t / ROUND) + 1) * ROUND + 6);
  for (let i = 0; i < w.horde.used; i++) w.horde.on[i] = 0;
  const o = J.PORTAL[pick];
  for (const id of ['a', 'b', 'bot']) (P(id).lv = { rail: 7, out: 0, den: 0, falls: 0 }), (P(id).c.hp = P(id).c.maxHp);
  for (const id of ids) P(id).m = { ...P(id).m, pl: 0, pm: 0, vd: 0, x: o.c[0], y: o.c[1], z: o.c[2], vx: 0, vy: 0, vz: 0, g: 0, T: w.dir.t, rd: 0 };
  const before = said.length;
  step(2);
  assert.ok(pick === V.way || V.raid, 'it let them out');
  let t = 0;
  while (ids.some((id) => away(P(id))) && (t += 2) < 60 * 20) step(2);
  assert.ok(t < 60 * 20, 'and out again');
  step(60 * 5, () => ['a', 'b'].forEach((id) => (P(id).c.hp = P(id).c.maxHp)));
  return said.length - before;
}
// (what's through the third, the sixth and the ninth: one of each)
const KINDS = ['ring', 'fall', 'palm', 'palm', 'ring', 'fall', 'fall', 'palm', 'ring'];
const wrong = (n) => J.PORTAL.findIndex((_, i) => i !== V.way && behind(V, i) === KINDS[n]);
const gots = [];
for (let n = 0; n < KINDS.length; n++) {
  // (the first is both of you at once: that's one guess, not two. And one by a bot, and the right one, aren't any)
  if (n === 1) assert.equal(go(['bot'], wrong(7)), 0);
  if (n === 2) assert.equal(go(['a'], V.way), 0);
  gots.push(go(n ? ['a'] : ['a', 'b'], wrong(n)));
}
console.log('said, after each: ' + JSON.stringify(gots));
assert.deepEqual(gots, [0, 0, 1, 0, 0, 1, 0, 0, 1], 'every third');
assert.ok(said.every((e) => e.out), 'and not while you are still in there');
assert.ok(said.every((e) => e.to === undefined), 'to everybody');
console.log('ok');
