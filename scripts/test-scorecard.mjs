// The scorecard after Shub-Dogoth (js/drinks.js): who gives, who drinks, giving,
// and what a real game played by bots counts. node scripts/test-scorecard.mjs
import { HEAP } from '../js/names.js';
import assert from 'node:assert/strict';
import { STEP_DT, TICK, addPlayer, applyInput, createWorld, parseInput, replay, tickWorld, worldEntities } from '../js/sim.js';
import { CARD, columnsOf, scoreRows } from '../js/drinks.js';
import { LAB } from '../js/level2.js';
import { STATION } from '../js/level3.js';
import { damageHotdog } from '../js/horde.js';
import { Bot } from '../js/bot.js';

const party = (list, bots = []) => {
  const w = createWorld({ seed: 1, startCp: 9 });
  w.horde.dealt = new Map();
  list.forEach(([kills, dealt, ups, downs], i) => {
    const p = addPlayer(w, 'p' + i, undefined, 'dj');
    p.c.kills = kills;
    Object.assign(p, { ups, downs, bot: bots.includes(i) });
    w.horde.dealt.set('p' + i, dealt);
  });
  return w;
};
const out = (w) => Object.fromEntries(scoreRows(w).map((r) => [r[0], r.slice(2, 4)]));

// (the mock-up the Groom approved: Sam, Alex and Tom give; Dave, Jamal and Ben drink)
let w = party([[41, 9, 1, 4], [66, 14, 2, 1], [58, 6, 0, 2], [72, 11, 1, 0], [29, 24, 1, 2], [35, 12, 6, 1], [18, 15, 2, 2], [47, 9.1, 3, 1]]);
assert.deepEqual(out(w), { p3: [1, 0], p5: [1, 0], p4: [1, 0], p1: [0, 0], p7: [0, 0], p2: [0, 1], p0: [0, 1], p6: [0, 1] });
assert.deepEqual(scoreRows(w).map((r) => r[0]), ['p3', 'p5', 'p4', 'p1', 'p7', 'p2', 'p0', 'p6'], 'givers at the top, drinkers at the bottom');
// ties all count; nobody, when they're all the same; no gold for nought
assert.deepEqual(out(party([[5, 1, 0, 2], [5, 1, 0, 2], [3, 1, 0, 0]])), { p0: [1, 1], p1: [1, 1], p2: [0, 1] });
assert.deepEqual(out(party([[5, 1, 0, 0], [5, 1, 0, 0]])), { p0: [0, 0], p1: [0, 0] });
// from ten players, two at each end
const ten = Array.from({ length: 10 }, (_, i) => [i + 1, i + 1, 0, 0]);
assert.deepEqual(out(party(ten)), { p9: [2, 0], p8: [2, 0], p7: [0, 0], p6: [0, 0], p5: [0, 0], p4: [0, 0], p3: [0, 0], p2: [0, 0], p1: [0, 2], p0: [0, 2] });
// bots aren't on it, unless there's only you; alone, there's no card
assert.deepEqual(Object.keys(out(party([[1, 1, 1, 1], [2, 2, 2, 2], [9, 9, 9, 9]], [2]))).sort(), ['p0', 'p1']);
assert.equal(Object.keys(out(party([[1, 1, 1, 1], [2, 2, 2, 2]], [1]))).length, 2);
assert.equal(scoreRows(party([[1, 1, 1, 1]])), null);

// giving: once the pick's open, not to yourself, not more than you have; then it's settled
w = party([[9, 1, 0, 1], [5, 9, 0, 0], [1, 5, 0, 0]]);
w.dir.stage = 'demo';
w.dir.t = 0;
const run = (s) => { for (let t = 0; t < s; t += TICK) tickWorld(w, TICK); };
const sc = () => worldEntities(w)['d:0'].sc;
const send = (from, to) => applyInput(w, from, parseInput({ gift: to, dt: 1 / 60 }));
run(CARD.at - 0.5);
assert.equal(sc(), undefined, 'not up yet');
run(1);
assert.ok(sc().r.length === 3 && !sc().p);
send('p0', 'p2');
assert.equal(sc().s.length, 0, 'everyone gets to read it first');
run(CARD.pick - CARD.at);
assert.equal(sc().p, 1);
send('p0', 'p0');
send('p2', 'p0');
send('p0', 'nobody');
assert.equal(sc().s.length, 0);
send('p0', 'p2');
send('p0', 'p1');
assert.deepEqual(sc().s, [['p0', 'p2']]);
run(0.2);
assert.ok(!sc().o, 'p1 still has one');
send('p1', 'p2');
run(0.2);
assert.equal(sc().o, 1, 'all given: settled');
replay(w);
assert.equal(sc(), undefined);
assert.deepEqual([...w.players.values()].map((p) => [p.c.kills, p.ups, p.downs]), [[0, 0, 0], [0, 0, 0], [0, 0, 0]]);
assert.equal(w.horde.dealt.size, 0);
// somebody not picking doesn't hold it up for ever
w = party([[9, 1, 0, 1], [5, 1, 0, 0]]);
w.dir.stage = 'demo';
w.dir.t = 0;
run(CARD.end + 0.5);
assert.ok(sc().o && !sc().s.length);

// a real game, by bots: what it counts is what happened
{
  w = createWorld({ seed: 2, map: 12, startCp: 9 });
  const ids = ['a', 'b', 'c', 'd', 'e'];
  const bots = ids.map((id, i) => (addPlayer(w, id, undefined, ['groom', 'dj', 'ex', 'maid', 'photo'][i]), new Bot({ nav: id, lead: i ? 'a' : null, spread: i * 2.4 })));
  let seq = 0;
  const downs = {};
  let t = 0;
  for (; t < 420 && !w.dir.card?.at; t += TICK) {
    const v = worldEntities(w);
    const team = ids.map((id) => { const p = w.players.get(id); return { id, x: p.m.x, y: p.m.y, z: p.m.z, down: Boolean(p.c.down), sauce: p.sauce || 0, hp: p.c.hp, maxHp: p.c.maxHp }; });
    bots.forEach((b, i) => applyInput(w, ids[i], { ...parseInput(b.input({ me: v[ids[i]], c: v['c:' + ids[i]], horde: v['h:0'].a, d: v['d:0'], id: ids[i], team }, STEP_DT * 2)), dt: STEP_DT * 2 }));
    tickWorld(w, TICK);
    for (const e of w.log) if (e.seq > seq) { seq = e.seq; if (e.k === 'down') downs[e.p] = (downs[e.p] ?? 0) + 1; }
  }
  const rows = worldEntities(w)['d:0'].sc?.r;
  assert.ok(rows, `the card comes up (${w.dir.stage} at ${t.toFixed(0)} s)`);
  for (const [id, v] of rows) assert.deepEqual([v[0], v[3]], [w.players.get(id).c.kills, downs[id] ?? 0]);
  const pct = rows.reduce((a, r) => a + r[1][1], 0);
  assert.ok(pct > 96 && pct < 104, `${pct}% of the damage`);
  console.log(rows.map((r) => `${w.players.get(r[0]).char}: ${r[1].join(' ')} gives ${r[2]} drinks ${r[3]}`).join('\n'));
}
// level 2: Interns and throws, nothing of New York's (whatever was done to Shub-Dogoth doesn't count), and nobody drinks for not throwing
{
  assert.deepEqual(columnsOf(1).map((c) => c.name), ['Hotdogs', HEAP, 'Revives', 'Downs']);
  assert.deepEqual(columnsOf(2).map((c) => c.name), ['Interns', 'Throws', 'Revives', 'Downs']);
  w = createWorld({ map: LAB, seed: 1, startCp: 22 });
  [9, 5, 1].forEach((kills, i) => { addPlayer(w, 'p' + i, undefined, 'dj').c.kills = kills; });
  w.horde.dealt = new Map([['p0', 500]]);
  for (const p of ['p1', 'p1', 'p2']) w.events.push({ k: 'chemthrow', p, x: 0, y: 0, z: 0 });
  tickWorld(w, TICK);
  const rows = Object.fromEntries(scoreRows(w).map((r) => [r[0], r.slice(1)]));
  assert.deepEqual([rows.p0[0], rows.p1[0], rows.p2[0]], [[9, 0, 0, 0], [5, 2, 0, 0], [1, 1, 0, 0]]);
  assert.deepEqual([rows.p0.slice(1, 3), rows.p1.slice(1, 3), rows.p2.slice(1, 3)], [[1, 0], [1, 0], [0, 1]]);
  Object.assign(w.dir, { stage: 'demo', t: 0 });
  replay(w);
  assert.ok([...w.players.values()].every((p) => p.throws === 0), 'and from nothing the next time');
}
// level 3: the cult, the three who lead it, and who fell off (in the jumps or the last fight); nothing of New York's; and nobody drinks for falls if nobody fell
{
  assert.deepEqual(columnsOf(3).map((c) => c.name), ['Cultists', 'Bosses', 'Falls', 'Revives', 'Downs']);
  w = createWorld({ map: STATION, seed: 1, startCp: 27 });
  ['a', 'b', 'c'].forEach((id, i) => (addPlayer(w, id, undefined, 'dj').c.kills = 9 - i));
  const V = () => w.dir.dk, go = (s) => { for (let t = 0; t < s; t += TICK) { for (const p of w.players.values()) p.c.invincible = true; tickWorld(w, TICK); } };
  go(3), Object.assign(w.players.get('a').m, { x: 0, y: 4, z: -245.4 }), go(7), assert.equal(V().boss?.what, 'ghrill');
  const hit = (by, n) => { const i = w.horde.id.findIndex((id, k) => w.horde.on[k] && id === V().boss.id); damageHotdog(w.horde, i, n, 0, 0, 0, 0, w.events, by, 'gun', w.time); };
  w.horde.dealt?.clear(), hit('a', 50), assert.ok(!w.horde.dealt?.size, 'nothing got through: nothing to count');
  for (const f of [...V().f.all.values()]) if (f.stall !== undefined) V().f.all.delete(f.id);
  hit('a', 30), hit('b', 10), hit(null, 10);
  assert.deepEqual(scoreRows(w).map((r) => [r[0], r[1][2]]), [['a', 0], ['b', 0], ['c', 0]]), assert.ok(scoreRows(w).every((r) => !r[5].includes(2)));
  w.events.push({ k: 'leap', p: 'c', what: 'fell', n: 1 }, { k: 'deck', p: 'c', what: 'fell', n: 1 }), tickWorld(w, TICK);
  const rows = Object.fromEntries(scoreRows(w).map((r) => [r[0], r]));
  assert.deepEqual([rows.a[1], rows.b[1], rows.c[1]], [[9, 75, 0, 0, 0], [8, 25, 0, 0, 0], [7, 0, 2, 0, 0]]), assert.ok(rows.c[5].includes(2) && rows.a[4].includes(1));
  // (and it's level 3 that's over, and there's nothing after it)
  Object.assign(w.dir, { stage: 'demo', t: 0 }), go(1); { const q = worldEntities(w)['d:0'].sc; assert.ok(q.r.length === 3 && q.r[0][1].length === 5 && !q.n && !q.g, JSON.stringify(q)); }
  replay(w), assert.ok([...w.players.values()].every((p) => p.fell === 0) && !w.horde.dealt?.size);
}
console.log('Scorecard passed');
