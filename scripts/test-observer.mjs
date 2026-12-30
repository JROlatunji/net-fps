// The TV's camera (js/game.js observe) over a match played by bots, no browser:
// never inside a wall, a building's trim or the ground, never a wall between it
// and whoever it's on, and always on to somebody else before long.
//   node scripts/test-observer.mjs
import assert from 'node:assert/strict';
import { rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';

const js = fileURLToPath(new URL('../js/', import.meta.url));
const out = join(tmpdir(), `observer-${process.pid}.mjs`);
await build({
  stdin: {
    contents: `export { Game } from './game.js'; export * as THREE from 'three'; export * as sim from './sim.js';
      export { Bot } from './bot.js'; export { snug } from './geo.js'; export { buildBlock } from './nyc.js';
      export { BAR_TRIM } from './bartrim.js'; export { CHEM, CHEM_CP, LAB, UP } from './level2.js';`,
    resolveDir: js,
  },
  bundle: true, format: 'esm', platform: 'node', outfile: out, define: { PLAYTEST: 'false' }, logLevel: 'error',
});
// (just enough of a page for the street's signs to be painted on)
const put = (t, k, v) => { t[k] = v; return true; };
const ctx = new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => ({ addColorStop() {}, data: [], width: 1 })), set: put });
globalThis.document = { createElement: () => ({ style: {}, getContext: () => ctx, addEventListener() {} }) };
const { Game, THREE, sim, Bot, snug, buildBlock, BAR_TRIM, CHEM, CHEM_CP, LAB, UP } = await import(pathToFileURL(out)).finally(() => rmSync(out, { force: true }));
const { STEP_DT, TICK, addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } = sim;
const city = buildBlock(new THREE.Scene());
const { trim } = city.userData;
assert.ok(trim.length > 20, 'the awnings and signs are known to the camera');
const HOLD = 11; // s on one person at most, with others there

function film(size, cp, secs, seed) {
  const w = createWorld({ seed, startCp: cp });
  const bots = Array.from({ length: size }, (_, i) => {
    addPlayer(w, `p${i}`, undefined, ['dj', 'bestman', 'photo', 'ring'][i % 4]);
    return new Bot({ nav: `p${i}`, lead: i ? 'p0' : null, spread: i * 2.4 });
  });
  const g = Object.assign(Object.create(Game.prototype), {
    city, camera: new THREE.PerspectiveCamera(58, 16 / 9, 0.03, 400), remote: new Map(), dogs: new Map(), time: 0, shake: 0, motion: 1, pos: new THREE.Vector3(), stackNames() {},
    obs: { id: null, a: 0, goal: 0, slope: 0.4, slopeGoal: 0.4, dist: 5, shot: 0, think: 0, at: new THREE.Vector3(), head: new THREE.Vector3(), cutAt: 0, ahead: new THREE.Vector3(), seen: new Map(), heat: new Map() },
  });
  const seen = new Set();
  let [acc, frames, behind, since, longest, last] = [0, 0, 0, 0, 0, null];
  for (let t = 0; t < secs && w.dir.stage !== 'demo'; t += STEP_DT) {
    const v = worldEntities(w);
    const team = [...w.players.values()].map((p) => ({ id: p.id, x: p.m.x, y: p.m.y, z: p.m.z, down: !!p.c.down, sauce: p.sauce || 0 }));
    bots.forEach((b, i) => applyInput(w, `p${i}`, parseInput(b.input({ me: v[`p${i}`], c: v[`c:p${i}`], horde: v['h:0'].a, d: v['d:0'], id: `p${i}`, team }, STEP_DT))));
    if ((acc += STEP_DT) < TICK) continue;
    acc -= TICK;
    tickWorld(w, TICK);
    for (const p of w.players.values()) {
      if (!g.remote.has(p.id)) g.remote.set(p.id, { group: new THREE.Group() });
      const { group } = g.remote.get(p.id);
      group.position.set(p.m.x, p.m.y, p.m.z);
      group.rotation.y = p.m.yaw;
    }
    g.dogs.clear();
    const h = w.horde;
    for (let i = 0; i < h.used; i++) if (h.on[i]) g.dogs.set(h.id[i], { x: h.x[i], y: h.y[i], z: h.z[i], kind: h.kind[i] });
    g.time += TICK;
    g.observe(worldEntities(w), TICK);
    frames++;
    since = g.obs.id === last ? since + TICK : 0;
    last = g.obs.id;
    seen.add(last);
    longest = Math.max(longest, since);
    const c = g.camera.position;
    const where = `${c.toArray().map((n) => n.toFixed(1))} on ${last} at ${w.time.toFixed(1)} s (${w.dir.stage})`;
    assert.ok(!snug(c.x, c.y, c.z, 0.1, trim), `the lens is in something: ${where}`);
    const m = w.players.get(last).m;
    const d = Math.hypot(c.x - m.x, c.y - m.y - 1.4, c.z - m.z);
    for (let k = 0.05; k < 1; k += 0.12 / d) {
      if (snug(m.x + (c.x - m.x) * k, m.y + 1.4 + (c.y - m.y - 1.4) * k, m.z + (c.z - m.z) * k, 0, trim)) { behind++; break; }
    }
  }
  assert.ok(behind < frames * 0.005, `a wall between them in ${behind} of ${frames} frames`);
  if (size > 1) assert.ok(longest < HOLD, `${longest.toFixed(1)} s on one person`);
  assert.equal(seen.size, size, 'everyone gets a turn');
  console.log(`${size} players from checkpoint ${cp}: ${frames} frames, never in a wall; ${longest.toFixed(1)} s at most on one person, everyone shown`);
}
film(1, 1, 40, 3);
film(4, 0, 60, 5);
film(8, 1, 100, 3);
film(8, 9, 120, 3); // (eight turns of 10 s, and room for a second go at the busiest)

// Level 2's bar: a low ceiling, with drapes, balloons and a rack of bottles hanging off it, which aren't solid. Four people all over it
{
  const w = createWorld({ map: LAB, seed: 3, startCp: CHEM_CP });
  delete w.dir.c.show; // (not the scene as you walk in: barcut.js)
  const g = Object.assign(Object.create(Game.prototype), {
    city: { userData: { trim: [] } }, mapN: LAB, camera: new THREE.PerspectiveCamera(58, 16 / 9, 0.03, 400), remote: new Map(), dogs: new Map(), time: 0, shake: 0, motion: 1, pos: new THREE.Vector3(), stackNames() {},
    obs: { id: null, a: 0, goal: 0, slope: 0.4, slopeGoal: 0.4, dist: 5, shot: 0, think: 0, at: new THREE.Vector3(), head: new THREE.Vector3(), cutAt: 0, ahead: new THREE.Vector3(), seen: new Map(), heat: new Map() },
  });
  for (let i = 0; i < 4; i++) addPlayer(w, `p${i}`, undefined, ['dj', 'bestman', 'photo', 'ring'][i]);
  tickWorld(w, TICK);
  let [frames, close, back] = [0, 0, 0];
  for (let t = 0; t < 90; t += TICK) {
    [...w.players.values()].forEach((p, i) => {
      if (!g.remote.has(p.id)) g.remote.set(p.id, { group: new THREE.Group() });
      // (round the stand; and then along each of the ways between the tables)
      const a = t * 0.4 + i * 1.6;
      const [x, z] = t < 30 ? [CHEM.stand.x + 3.6 * Math.sin(a), CHEM.stand.z + 3.4 * Math.cos(a)] : [13.5 + 11 * Math.sin(a), CHEM.bands[1 + ((i + Math.floor(t / 15)) % 4)]];
      g.remote.get(p.id).group.position.set(x, UP, z);
      g.remote.get(p.id).group.rotation.y = a + Math.PI / 2;
    });
    g.time += TICK;
    g.observe(worldEntities(w), TICK);
    const c = g.camera.position;
    assert.ok(!snug(c.x, c.y, c.z, 0.1, BAR_TRIM), `the lens is in something in the bar: ${c.toArray().map((n) => n.toFixed(1))} at ${t.toFixed(1)} s`);
    frames++;
    back += g.obs.dist;
    if (g.obs.dist < 1.2) close++;
  }
  assert.ok(close < frames * 0.05, `right up against them in ${close} of ${frames} frames`);
  console.log(`the bar: ${frames} frames, never in the drapes or a balloon, ${(back / frames).toFixed(1)} m back on average`);
}
