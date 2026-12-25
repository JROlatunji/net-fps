// The TV's camera in the bride's fight (js/twoshot.js), over whole fights played by bots, no browser: a player and the bride both in the
// picture, nothing between it and them, never in a wall or a pew, not forever cutting, and everybody gets a turn.
//   node scripts/test-twoshot.mjs [how many bots] [seed] [how wide the picture is, for 1 high]
import assert from 'node:assert/strict';
import { rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';

const js = fileURLToPath(new URL('../js/', import.meta.url));
const out = join(tmpdir(), `twoshot-${process.pid}.mjs`);
await build({
  stdin: {
    contents: `export { Game } from './game.js'; export * as THREE from 'three'; export { tickWorld, worldEntities } from './sim.js';
      export { localSession } from './sim.js'; export { BotTeam } from './bot.js'; export { newShot } from './downcam.js'; export { herNow } from './twoshot.js';
      export { eachBox, rayWall } from './geo.js'; export { BRIDE_CP, LAB, UP } from './level2.js'; export { ACTS } from './bride.js';`,
    resolveDir: js,
  },
  bundle: true, format: 'esm', platform: 'node', outfile: out, define: { PLAYTEST: 'false' }, logLevel: 'error',
});
// (just enough of a page for it to load)
globalThis.document = { createElement: () => ({ style: {}, getContext: () => new Proxy({}, { get: (t, k) => t[k] ?? (() => ({ addColorStop() {}, data: [], width: 1 })), set: (t, k, v) => ((t[k] = v), true) }), addEventListener() {} }) };
const { Game, THREE, tickWorld, worldEntities, localSession, BotTeam, newShot, herNow, eachBox, rayWall, BRIDE_CP, LAB, UP, ACTS } = await import(pathToFileURL(out)).finally(() => rmSync(out, { force: true }));
const T = 1 / 30;
const _v = new THREE.Vector3();

function film(n, seed, aspect = 16 / 9) {
  const s = localSession({ map: LAB, char: 'groom', seed, startCp: BRIDE_CP });
  const team = new BotTeam(s);
  for (const c of ['bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager'].slice(0, n)) team.add(c);
  const w = s.world;
  w.players.delete(s.myId);
  w.dir.told.add('wedding');
  Object.assign(w.dir.c, { act: 'hurt', t: 0 });
  const g = Object.assign(Object.create(Game.prototype), {
    city: { userData: { trim: [] } }, mapN: LAB, camera: new THREE.PerspectiveCamera(58, aspect, 0.03, 400), remote: new Map(), dogs: new Map(), time: 0, shake: 0, motion: 1, pos: new THREE.Vector3(), stackNames() {}, obs: newShot(),
  });
  let [frames, both, her1, blocked, cuts, since, longest, last, worst, run] = [0, 0, 0, 0, 0, 0, 0, null, 0, 0];
  const acts = {};
  const on = new Set();
  const was = new THREE.Vector3();
  for (let t = 0; t < 600 && w.dir.stage === 'bride' && w.dir.c?.act !== 'fall'; t += T) {
    team.step(T / 2), s.step?.(T / 2), team.step(T / 2), s.step?.(T / 2);
    tickWorld(w, T);
    const view = worldEntities(w);
    for (const p of w.players.values()) {
      if (!g.remote.has(p.id)) g.remote.set(p.id, { group: new THREE.Group() });
      g.remote.get(p.id).group.position.set(p.m.x, p.m.y, p.m.z);
      g.remote.get(p.id).group.rotation.y = p.m.yaw;
    }
    g.dogs.clear();
    const h = w.horde;
    for (let i = 0; i < h.used; i++) if (h.on[i]) g.dogs.set(h.id[i], { x: h.x[i], y: h.y[i], z: h.z[i], kind: h.kind[i] });
    g.time += T;
    g.observe(view, T);
    const her = herNow(g, view);
    const c = view['c:' + g.obs.id];
    if (!her || !c || c.st) continue;
    frames++;
    on.add(g.obs.id);
    since = g.obs.id === last && [...w.players.keys()].some((id) => id !== last && !view['c:' + id].st) ? since + T : 0; // (with anybody else out there)
    last = g.obs.id;
    longest = Math.max(longest, since);
    const cam = g.camera;
    cam.updateMatrixWorld();
    if (was.distanceTo(cam.position) > 1.5) cuts++;
    was.copy(cam.position);
    const { x, y, z } = cam.position;
    let bad = false;
    eachBox(x - 0.1, z - 0.1, x + 0.1, z + 0.1, (b) => !b.people && y > b.min.y - 0.1 && y < b.max.y + 0.1 && (bad = true));
    assert.ok(!bad, `the lens is in something: ${[x, y, z].map((v) => v.toFixed(1))}, ${ACTS[view['d:0'].br.a]}, ${t.toFixed(1)} s`);
    const inIt = (a, b, d) => (_v.set(a, b, d).project(cam), Math.abs(_v.x) < 1 && Math.abs(_v.y) < 1 && _v.z < 1);
    const see = (a, b, d) => { const l = Math.hypot(a - x, b - y, d - z); return rayWall(x, y, z, a - x, b - y, d - z, l) > l - 0.1; };
    const p = g.remote.get(g.obs.id).group.position;
    const hers = inIt(her.x, UP + 3.5, her.z) && inIt(her.x, UP + 6.5, her.z);
    const theirs = inIt(p.x, p.y + 0.6, p.z) && inIt(p.x, p.y + 1.7, p.z);
    if (hers) her1++;
    if (!see(p.x, p.y + 1.4, p.z)) blocked++;
    const act = (acts[ACTS[view['d:0'].br.a]] ??= [0, 0]);
    act[1]++;
    if (hers && theirs) both++, act[0]++, (run = 0);
    else worst = Math.max(worst, (run += T));
  }
  const pc = (v) => ((v / frames) * 100).toFixed(1) + '%';
  console.log(`${n} bots, ${aspect.toFixed(2)} wide: ${Math.round(frames * T)} s; both in it ${pc(both)} (her ${pc(her1)}; the longest without ${worst.toFixed(1)} s), something between ${pc(blocked)}, ${(cuts / (frames * T / 60)).toFixed(1)} cuts a minute, ${longest.toFixed(1)} s at most on one; ${Object.entries(acts).map(([k, [a, b]]) => `${k} ${Math.round((a / b) * 100)}`).join(' ')}`);
  if (process.env.LOOK) return;
  const tall = aspect < 1; // (a phone held upright, down and watching: there's less room for the two of them)
  assert.ok(both > frames * (tall ? 0.93 : 0.97), 'a player and the bride in nearly every frame');
  assert.ok(worst < (tall ? 4 : 1.6), 'and never without for long');
  assert.ok(blocked < frames * 0.01, 'nothing between it and them');
  assert.ok(cuts / (frames * T / 60) < 20, 'not forever cutting');
  assert.ok(longest < 11, 'nobody hogs it');
  assert.equal(on.size, n, 'everybody gets a turn');
}
const only = Number(process.argv[2]);
if (only) film(only, Number(process.argv[3]) || 3, Number(process.argv[4]) || undefined);
else film(2, 3), film(4, 3), film(7, 5), film(4, 7, 9 / 19.5);
