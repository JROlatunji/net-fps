// After Shub-Dogoth: the cake goes into orbit, and everyone takes the subway to the
// launch pad (js/director.js leave, js/level1.js METRO). node scripts/test-leave.mjs
import assert from 'node:assert/strict';
import { STEP_DT, TICK, addPlayer, applyInput, createWorld, parseInput, replay, spawnState, stepPlayer, tickWorld, worldEntities } from '../js/sim.js';
import { Bot } from '../js/bot.js';
import { MASS } from '../js/horde.js';
import { STATION } from '../js/level3.js';
import { BEEHIVE } from '../js/beehiveplan.js';
import { LAB } from '../js/level2.js';
import { MAP, METRO, aboard, metroSpot, setMap } from '../js/level1.js';
import { setGates, solidAt, groundUnder } from '../js/geo.js';

const WHO = ['groom', 'bestman', 'manager', 'crasher', 'photo', 'caterer', 'dj', 'maid', 'flower', 'ring', 'bartender', 'ex', 'mother'];
const over = (size, map, bots = []) => {
  const w = createWorld({ seed: 3, map, startCp: 9 });
  for (let i = 0; i < size; i++) addPlayer(w, 'p' + i, undefined, WHO[i % WHO.length]).bot = bots.includes(i);
  w.dir.told.add('mass0');
  for (let i = 0; i < 30; i++) tickWorld(w, TICK);
  w.horde.hp[w.horde.id.indexOf(w.dir.bossId)] = 0;
  Object.assign(w.horde.mass, { ph: MASS.DYING, t: 0, jump: null });
  return w;
};
// (who: which of them play themselves; the rest stand there)
const play = (w, secs, who, stop = () => false) => {
  const heard = [];
  const ids = [...w.players.keys()];
  const brains = new Map(who.map((i) => ['p' + i, new Bot({ nav: 'p' + i, lead: null, spread: i * 2.4 })]));
  let seq = w.log.at(-1)?.seq ?? 0;
  for (let t = 0; t < secs && !stop(); t += TICK) {
    const v = worldEntities(w);
    const team = ids.map((id) => { const p = w.players.get(id); return { id, x: p.m.x, y: p.m.y, z: p.m.z, down: Boolean(p.c.down), sauce: 0, hp: p.c.hp, maxHp: p.c.maxHp }; });
    for (const id of ids) {
      const b = brains.get(id);
      applyInput(w, id, b ? { ...parseInput(b.input({ me: v[id], c: v['c:' + id], horde: v['h:0'].a, d: v['d:0'], id, team }, STEP_DT * 2)), dt: STEP_DT * 2 } : parseInput({ dt: STEP_DT * 2 }));
    }
    tickWorld(w, TICK);
    for (const e of w.log) if (e.seq > seq) { seq = e.seq; if (e.k === 'say') heard.push([Math.round(w.dir.t), e.id]); }
  }
  return heard;
};

// the station's all there, in every city, whichever way round its arena is
const ways = new Set();
for (const n of [7, 9, 12, 20, 22, 25, 31, 4242]) {
  setMap(n);
  setGates({ metro: 1, metroDoors: 0 });
  const y = (x, z, top) => { const p = metroSpot(x, z); return groundUnder(p.x, p.z, top); };
  const G = METRO.stairs;
  const mid = (G.x0 + G.x1) / 2;
  for (let z = G.z1 + 2; z > METRO.platform.z0 - 2; z -= 0.25) {
    const floor = Math.max(METRO.y, Math.min(0, -Math.ceil((G.z1 - z) / (10 / 15) - 1e-6) * 0.4));
    const at = metroSpot(z > METRO.platform.z0 ? mid : METRO.doors[3], z);
    assert.ok(Math.abs(groundUnder(at.x, at.z, floor + 0.3) - floor) < 0.45, `city ${n}: a way down at ${z}`);
    assert.ok(!solidAt(at.x, floor + 1.2, at.z), `city ${n}: clear at ${z}`);
  }
  assert.ok(Math.abs(y(0, -59, 1)) < 0.03, 'the street over the platform holds');
  assert.equal(y(18.9, -65, -3), METRO.y);
  // straight in under the sign and back out, however fast the screen: the lip of the stairs doesn't hold you
  for (const dt of [1 / 30, 1 / 60, 1 / 144]) for (const f of [1, -1]) {
    const from = metroSpot(mid, G.z1 + (f > 0 ? 2 : -11));
    let s = { ...spawnState(from.x, from.z, 0, 0), y: f > 0 ? 0 : METRO.y };
    const past = metroSpot(mid, G.z1 - 2 * f).z;
    let t = 0;
    while ((s.z - past) * f > 0 && t < 5) (s = stepPlayer(s, parseInput({ f, dt }))), (t += dt);
    assert.ok(t < (f > 0 ? 1.2 : 3), `city ${n}: ${f > 0 ? 'down' : 'up'} the stairs at ${Math.round(1 / dt)} a second takes ${t.toFixed(1)} s`);
  }
  ways.add(metroSpot(1, 0).x > metroSpot(0, 0).x);
}
assert.equal(ways.size, 2);

// everyone goes: a few seconds, no nagging, nobody hurt; then the scorecard
let w = over(5, 25);
let heard = play(w, 60, [0, 1, 2, 3, 4], () => w.dir.go !== undefined);
assert.ok(w.dir.go !== undefined, 'they find their own way aboard');
assert.deepEqual(heard.map((h) => h[1]).filter((id) => /^space[3457]/.test(id)), [], 'nobody who heard is told again');
assert.ok(heard.some((h) => h[1] === 'space1') && heard.some((h) => h[1] === 'space2'));
assert.equal(w.gates.metroDoors, 1);
play(w, METRO.gone + 1, []);
assert.equal(w.dir.stage, 'demo');
assert.ok(worldEntities(w)['d:0'].sc.r.length === 5);
// behind the card, New York goes and the lab's laid out; and it waits for everybody's machine
play(w, 1, []);
const sc = () => worldEntities(w)['d:0'].sc;
assert.ok(MAP.seed === LAB && worldEntities(w)['d:0'].map === LAB && sc().n && !sc().g && sc().r.length === 5);
const say = (ids) => { for (const id of ids) applyInput(w, id, parseInput({ rd: true, dt: 0.02 })); tickWorld(w, TICK); };
say(['p0', 'p1', 'p2', 'p3']);
assert.ok(!sc().g, 'not without everybody');
say(['p4']);
assert.ok(sc().g, 'ready');
// Keep going: the train, the first line, everybody as new, and no city left over
w.kills = 9;
replay(w);
const same = (a, b) => assert.deepEqual([a.dir.stage, a.checkpoint, a.kills, a.cart, a.gates, a.dir.told.size, a.pickups.length], [b.dir.stage, b.checkpoint, b.kills, b.cart, b.gates, b.dir.told.size, b.pickups.length]);
const fresh = () => { const f = createWorld({ map: LAB, seed: 3 }); for (let k = 0; k < 5; k++) addPlayer(f, 'p' + k); return f; };
same(w, fresh());
assert.ok(w.dir.stage === 'lab' && !sc() && [...w.players.values()].every((p) => p.m.z > 0 && Math.abs(p.m.y) < 0.1 && p.side === undefined), 'on the train');
heard = play(w, 8, []).map((h) => h[1]);
assert.ok(heard.includes('lab1'), 'Grace says why you are here: ' + heard);
// and on to level 3, once that's over, the same way: from nothing, not from where you got to
Object.assign(w.dir, { stage: 'demo', t: 0, cut: 4 });
w.dir.told.add('wedding');
Object.assign(w.gates, { apse: 0, pews: 0 });
for (const p of w.players.values()) p.side = 1;
play(w, 2, []);
assert.ok(MAP.seed === STATION && worldEntities(w)['d:0'].map === STATION && sc().n && !sc().g, 'level 3, behind the card');
say(['p0', 'p1', 'p2', 'p3', 'p4']);
assert.ok(sc().g, 'and everybody has it');
replay(w);
const station = createWorld({ map: STATION, seed: 3 });
for (let k = 0; k < 5; k++) addPlayer(station, 'p' + k);
same(w, station);
assert.ok(w.dir.stage === 'space' && !sc(), 'its opening');
// and then level 4's start, and there's nothing after that: that one again
Object.assign(w.dir, { stage: 'demo', t: 0 });
play(w, 2, []);
assert.ok(sc().n && MAP.seed === BEEHIVE, 'level 4’s start, behind the card');
say(['p0', 'p1', 'p2', 'p3', 'p4']);
replay(w);
assert.equal(w.dir.stage, 'descent');
Object.assign(w.dir, { stage: 'demo', t: 0 });
play(w, 2, []);
assert.ok(sc().r && !sc().n && MAP.seed === BEEHIVE, 'nothing after that');
replay(w);
assert.equal(w.dir.stage, 'descent');
assert.ok(w.dir.cut === undefined && [...w.players.values()].every((p) => p.side === undefined));
// a machine that never says so doesn't hold it up for ever
w = over(2, 25);
play(w, 60, [0, 1], () => w.dir.go !== undefined);
play(w, METRO.gone + 2 + 20, []);
assert.ok(sc().n && !sc().g);
play(w, 8, []);
assert.ok(sc().g);

// nobody goes: told where it is at 15 s, 45 s, and every 30 s after; and it never goes without anybody
w = over(3, 7);
heard = play(w, 14.4 + 160, []).filter((h) => /^space[2-7]/.test(h[1]));
assert.deepEqual(heard.map((h) => h[1]), ['space2', 'space3', 'space4', 'space5', 'space5', 'space5']);
const gaps = heard.slice(1).map((h, i) => h[0] - heard[i][0]);
assert.ok(gaps[0] >= 14 && gaps[0] <= 17 && gaps.slice(1).every((g) => g >= 29 && g <= 32), gaps.join());
assert.equal(w.dir.stage, 'leave');

// one goes: the rest are called, and brought along
w = over(3, 12);
heard = play(w, 70, [1], () => w.dir.go !== undefined).map((h) => h[1]);
assert.ok(heard.includes('space6') && heard.includes('space7'), heard.join());
assert.ok(w.dir.t - w.dir.first >= METRO.board - 0.1);
assert.ok([...w.players.values()].every((p) => aboard(p.m)), 'nobody left behind');

// bots neither set it off nor hold it up
w = over(3, 9, [1, 2]);
play(w, 50, [1, 2]);
assert.equal(w.dir.go, undefined, 'it waits for the one person there is');
w = over(3, 9, [1, 2]);
play(w, 40, [0], () => w.dir.go !== undefined);
assert.ok(w.dir.go !== undefined && w.dir.t - w.dir.first < 3, 'and goes when they are on');
console.log('Leaving New York: the station in eight cities, Grace’s reminders, boarding, nobody left behind');
