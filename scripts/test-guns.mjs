// Jamal's rifle, (js/guns.js): node scripts/test-guns.mjs. Who has one, what it does, what's in the way of it, and that with ?guns=0 there's nothing of it.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const OFF = process.argv[2] === 'off';
globalThis.location = { search: OFF ? '?guns=0' : '' };
const { DECKS, DECKS_CP } = await import('../js/deckplan.js');
const { PLAYER_IDS } = await import('../js/cast.js');
const { ARMS, DRESSING, G, gunOf } = await import('../js/guns.js');
const { KNEELER, spawnHotdog } = await import('../js/horde.js');
const { NEAR, STATION } = await import('../js/level3.js');
const { addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } = await import('../js/sim.js');

const DT = 1 / 60;
const make = (who) => {
  const w = createWorld({ seed: 4, map: STATION, startCp: DECKS_CP });
  who.forEach((c, i) => addPlayer(w, 'p' + i, undefined, c));
  const run = (s, input = () => ({})) => { for (let n = 0; n < s * 60; n++) { for (const id of w.players.keys()) applyInput(w, id, parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT, ...input(id) })); tickWorld(w, DT); } };
  const scene = () => { let t = 0; while (w.dir.stage === 'nearly' && t < 60) run(0.1), (t += 0.1); return t; };
  // in the fight, with nobody else there, facing down it
  const fight = () => {
    scene(), run(0.3);
    [...w.players.values()].forEach((p, i) => (Object.assign(p.m, { x: i * 3, y: 0, z: DECKS[0].z1 - 3, vx: 0, vy: 0, vz: 0, g: 1 }), (p.c.invincible = true)));
    w.dir.dk.hit = true, run(0.1), clear();
  };
  const clear = () => { const h = w.horde; for (let i = 0; i < h.used; i++) if (h.on[i]) (h.on[i] = 0), h.alive--; Object.assign(w.dir.dk, { next: 1e9, cakeIn: 1e9, bossIn: 1e9, singIn: 1e9, watchIn: 1e9 }), (w.dir.dk.lords = []), (w.dir.dk.act = 'fight'); };
  const one = (x, z) => { const i = spawnHotdog(w.horde, KNEELER, { kind: 'walk', x, y: 0, z, yaw: Math.PI, spread: 0 }, false, w.rand); return i; };
  return { w, run, scene, fight, one, P: (i) => w.players.get('p' + i) };
};
const near = (a, b, by, what) => assert.ok(Math.abs(a - b) <= by, `${what}: ${a}, not ${b}`);

if (OFF) {
  const g = make(['groom', 'maid']);
  near(g.scene(), NEAR.end, 0.3, 'the scene is as long as it was');
  g.run(0.5, () => ({ atk: true }));
  assert.ok(!g.P(0).c.gun && !worldEntities(g.w)['c:p0'].gun, 'nobody has one');
  assert.ok(!g.w.log.some((e) => e.what === 'shot'));
  assert.ok(g.w.horde.alive < G.crowd.pray, 'and the crowd is as it was');
  process.exit(0);
}
// everybody has one, and their own; and it's the transformation, and not the scene there was
{
  const all = PLAYER_IDS;
  const g = make(all);
  near(g.scene(), DRESSING, 0.3, 'the transformation, and nothing else');
  assert.ok(!g.w.log.some((e) => /^near/.test(e.id ?? '')), 'and nobody says what they did in the old one');
  g.run(0.2);
  all.forEach((c, i) => assert.equal(ARMS[g.P(i).c.gun - 1].who, c));
  assert.equal(new Set(all.map((_, i) => g.P(i).c.gun)).size, all.length);
}
// each of them: it goes off as often as it should, in bursts if it does; it runs out, and loads itself; it kills; and it isn't what they had before
for (const who of PLAYER_IDS) {
  const g = make([who]);
  g.fight();
  const a = ARMS[gunOf(who) - 1];
  const i = g.one(0, DECKS[0].z1 - 12);
  const id = g.w.horde.id[i];
  const seen = [];
  let from = g.w.seq;
  const look = () => { for (const e of g.w.log) if (e.seq > from) (from = e.seq), seen.push(e); };
  const every = a.burst > 1 ? ((a.burst - 1) / a.rate + G.gap) / a.burst : 1 / a.rate;
  const long = every * a.holds + a.reload * 0.5;
  for (let n = 0; n < long * 10; n++) g.run(0.1, () => ({ atk: true, pitch: -0.07 })), look();
  const shots = seen.filter((e) => e.what === 'shot');
  near(shots.length, a.holds, 0, who + ': all that was in it');
  assert.ok(shots.every((e) => e.to.length === a.pellets));
  assert.ok(g.P(0).c.rl > 0, who + ': and then it loads');
  assert.ok(worldEntities(g.w)['c:p0'].rl > 0);
  assert.ok(seen.some((e) => e.k === 'kill' && e.id === id && e.cause === 'gun'), who + ': it is dead');
  assert.ok(!seen.some((e) => e.k === 'swing' || e.k === 'cork'), 'and no bottle');
  g.run(a.reload * 0.6);
  assert.equal(g.P(0).c.am, a.holds, who + ': full again');
  // R loads it too, and only if there's any point
  g.run(0.1, () => ({ sw: 1 }));
  assert.ok(!(g.P(0).c.rl > 0));
  g.run(every + 0.05, () => ({ sw: 1, atk: true })), g.run(0.7, () => ({ sw: 1 })), g.run(0.1, () => ({ sw: 2 }));
  assert.ok(g.P(0).c.rl > 0, who + ': R');
}
// nothing goes through what's solid, and you've got to be pointing at them
{
  const g = make(['groom']);
  g.fight();
  Object.assign(g.P(0).m, { x: -10.6, z: -203 }); // (a tall bit of cover: deckplan.js COVER)
  const i = g.one(-10.6, -211);
  g.w.horde.frozen[i] = 99;
  g.run(1, () => ({ atk: true, pitch: -0.06 }));
  assert.equal(g.w.horde.hp[i], 100, 'behind cover');
  Object.assign(g.P(0).m, { x: 0, z: -190 });
  const j = g.one(8, -200);
  g.w.horde.frozen[j] = 99;
  g.run(1, () => ({ atk: true }));
  assert.equal(g.w.horde.hp[j], 100, 'off to one side');
}
execFileSync(process.execPath, [fileURLToPath(import.meta.url), 'off'], { stdio: 'inherit' });
console.log('ok   guns');
