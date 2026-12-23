// The random city (js/level1.js setMap): many of them, checked for what would
// break a game. node scripts/test-city.mjs [--cities 200] [--from 1]
//   the same number always grows the same city; nothing stands where players
//   start, the arena is whole, every place hotdogs come from can walk to the
//   cake's way, and a cart steered along it gets from the start to the end
//   through real cabs without touching a wall
import assert from 'node:assert/strict';
import { BOXES, CART, CART_RUN, CHECKPOINTS, CITY, CORNERS, LINE, MAP, PICKUPS, BOTTLES, ROUTE, SPAWNS, STANDS, setMap } from '../js/level1.js';
import { eachBox, setGates } from '../js/geo.js';
import { pathDist } from '../js/nav.js';
import { TICK, addPlayer, applyInput, createWorld, parseInput, tickWorld } from '../js/sim.js';
import { cartSteer } from '../js/level1.js';
import { clearHorde } from '../js/horde.js';

const arg = (name, or) => (process.argv.includes('--' + name) ? Number(process.argv[process.argv.indexOf('--' + name) + 1]) : or);
const FROM = arg('from', 1);
const MANY = arg('cities', 60);

const hit = (x, z, r, low = 0.3, high = 1.7) => {
  let b = null;
  eachBox(x - r, z - r, x + r, z + r, (o) => (o.max.y > low && o.min.y < high ? ((b = o), true) : false));
  return b;
};
const shape = () => JSON.stringify([BOXES, SPAWNS.block, LINE, STANDS, PICKUPS, CITY.lamps]);

setMap(0);
const plain = shape();
setMap(FROM);
const one = shape();
setMap(FROM + 1);
assert.notEqual(shape(), one, 'another number, another city');
setMap(FROM);
assert.equal(shape(), one, 'the same number, the same city');
setMap(0);
assert.equal(shape(), plain, 'the block as it was');

let [hits, slow, lens] = [0, 0, []];
for (let seed = FROM; seed < FROM + MANY; seed++) {
  const w = createWorld({ seed, startCp: 1, map: seed });
  const at = `city ${seed}: `;
  assert.equal(MAP.seed, seed);
  lens.push(CART_RUN.len);
  assert.ok(ROUTE.length >= 3, at + 'it turns at least one corner');
  assert.equal(STANDS.length, 10);
  STANDS.forEach((s, k) => assert.ok(!k || s.s > STANDS[k - 1].s, at + 'stands in order'));
  // (as it is on the block, and as it is in the fight)
  setGates({ ...w.gates, barriers: 0, door1: 0, plaza: 0 });
  for (const list of [SPAWNS.block, SPAWNS.franken]) for (const s of list) assert.ok(!hit(s.x, s.z, 0.25), at + `hotdogs come up in something at ${s.x.toFixed(1)}, ${s.z.toFixed(1)}: ${hit(s.x, s.z, 0.25)?.kind}`);
  for (const p of [...CORNERS, ...BOTTLES, ...PICKUPS, CHECKPOINTS[9]]) assert.ok(!hit(p.x, p.z, 0.3), at + `something's in the way at ${p.x.toFixed(1)}, ${p.z.toFixed(1)}: ${hit(p.x, p.z, 0.3)?.kind}`);
  assert.ok(SPAWNS.block.length >= 12 && SPAWNS.franken.length >= 4, at + 'enough places for them to come from');
  for (const s of SPAWNS.block) {
    const d = Math.min(...STANDS.map((q) => pathDist('t' + q.k, s.x, 0, s.z, q.x, 0, q.z, seed * 10)));
    assert.ok(d < 115, at + `no way from ${s.x.toFixed(0)}, ${s.z.toFixed(0)} to the cake (${d})`);
  }
  assert.ok(Number.isFinite(pathDist('c' + seed, CORNERS[2].x, 0, CORNERS[2].z, STANDS[7].x, 0, STANDS[7].z, seed * 10)), at + 'the arena opens');
  // the drive
  const p = addPlayer(w, 'a', undefined, 'groom');
  const b = addPlayer(w, 'b', undefined, 'dj');
  for (let i = 0; i < 400 && w.dir.wait >= 0; i++) {
    for (const q of w.players.values()) Object.assign(q.m, { x: 0, y: 0, z: 42.8 });
    tickWorld(w, TICK);
  }
  const c = w.cart;
  tickWorld(w, TICK);
  w.run.next = w.run.plan.length;
  Object.assign(p.m, { x: c.x, y: 0, z: c.z + 1.5 });
  const seen = new Set();
  let i = 0;
  let was = { x: c.x, z: c.z };
  let still = 0;
  for (; i < 300 / TICK && w.dir.stage === 'block'; i++) {
    clearHorde(w.horde);
    w.dir.queue.length = 0;
    c.hp = 1000;
    p.c.hp = b.c.hp = 150;
    p.c.kd = 0;
    Object.assign(b.m, { x: 0, y: 0, z: 50 });
    const go = cartSteer(c.x, c.z, w.taxis);
    applyInput(w, 'a', parseInput({ f: -go.z, s: go.x, yaw: 0, pitch: 0, use: true, dt: TICK }));
    tickWorld(w, TICK);
    for (const e of w.log) if (e.k === 'cartcrash' && !seen.has(e.seq)) { seen.add(e.seq); hits++; if (process.argv.includes('-v')) console.log(at, 'cab', c.x.toFixed(1), c.z.toFixed(1), w.taxis.map((t) => [t.ax, t.x | 0, t.z | 0, t.dir])); }
    still = Math.hypot(c.x - was.x, c.z - was.z) < 0.005 ? still + TICK : 0;
    was = { x: c.x, z: c.z };
    assert.ok(still < 40, at + `the cart's stuck at ${c.x.toFixed(1)}, ${c.z.toFixed(1)} (${w.run.at.toFixed(0)} of ${CART_RUN.len.toFixed(0)} m)`);
    assert.ok(!hit(c.x, c.z, 0.62, 0.3, 1.3), at + 'the cart in a wall');
    assert.ok(!hit(p.m.x, p.m.z, 0.3, 0.3, 1.3), at + `its pusher in a ${hit(p.m.x, p.m.z, 0.3)?.kind} at ${p.m.x.toFixed(1)}, ${p.m.z.toFixed(1)}`);
  }
  assert.equal(w.dir.stage, 'franken', at + `the cart gets there (${w.run.at.toFixed(0)} of ${CART_RUN.len.toFixed(0)} m)`);
  slow = Math.max(slow, i * TICK);
}
assert.ok(hits <= MANY * 0.05, `bots drive it clear of the cabs (${hits} hits in ${MANY} cities)`);
setMap(0);
console.log(`Random cities ${FROM} to ${FROM + MANY - 1}: all whole; the way through is ${Math.min(...lens).toFixed(0)} to ${Math.max(...lens).toFixed(0)} m; ${hits} cabs hit the cake; the longest drive ${slow.toFixed(0)} s; the cart does ${CART.speed} m/s here`);
