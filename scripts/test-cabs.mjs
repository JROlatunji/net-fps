// Cabs come one at a time: never two abreast or close behind each other on a
// street, nor two meeting at a corner of the random city, so there's always
// time to get out of the way of one before the next.
//   node scripts/test-cabs.mjs [--cities 12]
import assert from 'node:assert/strict';
import { TICK, addPlayer, createWorld, tickWorld } from '../js/sim.js';
import { CART_RUN, ROUTE, TAXI, routeAt } from '../js/level1.js';
import { clearHorde } from '../js/horde.js';

const n = process.argv.includes('--cities') ? Number(process.argv[process.argv.indexOf('--cities') + 1]) : 12;
const report = process.argv.includes('--report');
// (which of the cake's streets a cab's on: the one whose middle it's within a lane of)
const street = (t) => (t.ax === 'x' ? 'x' + ROUTE.find((g) => g.dx && Math.abs(g.z - t.z) < 3).z : 'z' + ROUTE.find((g) => !g.dx && Math.abs(g.x - t.x) < 3).x);
let [closest, meet, came, streets] = [Infinity, Infinity, 0, 0];
for (let map = 0; map <= n; map++) {
  const w = createWorld({ seed: map + 1, startCp: 1, map });
  for (const id of ['a', 'b']) addPlayer(w, id, undefined, id === 'a' ? 'groom' : 'dj');
  for (let i = 0; i < 400 && w.dir.wait >= 0; i++) {
    for (const p of w.players.values()) Object.assign(p.m, { x: 0, y: 0, z: 42.8 });
    tickWorld(w, TICK);
  }
  const passed = new Map(); // corner → when a cab was last in it, by street
  const known = new Set();
  const secs = 110;
  for (let i = 0; i < secs / TICK && w.dir.stage === 'block'; i++) {
    clearHorde(w.horde);
    w.dir.queue.length = 0;
    if (w.run) w.run.next = w.run.plan.length;
    w.dir.cheers = 0;
    // (the cart goes up the sidewalk at its own pace, out of the cabs' way)
    const at = Math.min(CART_RUN.len - 3, (i * TICK * CART_RUN.len) / secs);
    const { x, z, head } = routeAt(at, 5);
    Object.assign(w.cart, { x, z, head, hp: 1000 });
    for (const p of w.players.values()) Object.assign(p.m, { x: 0, y: 0, z: 50 }), (p.c.hp = 150);
    tickWorld(w, TICK);
    const on = w.taxis.map((t) => ({ t, ax: t.ax ?? 'z', at: (t.ax === 'x' ? t.x : t.z), street: street(t) }));
    for (const a of on) {
      if (!known.has(a.t)) { known.add(a.t); came++; }
      for (const b of on) if (a !== b && a.street === b.street) closest = Math.min(closest, Math.abs(a.at - b.at));
      for (const g of ROUTE.slice(1)) {
        if (Math.hypot(a.t.x - g.x, a.t.z - g.z) > 7) continue;
        const k = `${map},${g.x},${g.z}`;
        const was = passed.get(k);
        if (was && was.street !== a.street) meet = Math.min(meet, w.time - was.time);
        passed.set(k, { street: a.street, time: w.time });
      }
    }
  }
  streets += ROUTE.length;
}
const say = `${came} cabs down ${streets} streets: never closer than ${closest.toFixed(0)} m (${(closest / TAXI.speed).toFixed(1)} s) one after another; at a corner, ${Number.isFinite(meet) ? meet.toFixed(1) + ' s empty between them' : 'never from both streets'}`;
if (report) console.log(say);
else {
  assert.ok(closest >= 38, say);
  assert.ok(meet >= 2.3, say); // (from one leaving the corner to the next coming into it)
  assert.ok(came > (n + 1) * 12, 'and they still come: ' + say);
  console.log(say);
}
