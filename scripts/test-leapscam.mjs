// The TV's camera on level 3's jumps (js/leapscam.js), over bots playing the whole of them, no browser: never in anything, never anything between it and whoever it's on, through their
// eyes where there's no room, and no flicking between the two:   node scripts/test-leapscam.mjs
import assert from 'node:assert/strict';
import { rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';

const js = fileURLToPath(new URL('../js/', import.meta.url));
const out = join(tmpdir(), `leapscam-${process.pid}.mjs`);
await build({
  stdin: {
    contents: `export { Game } from './game.js'; export * as THREE from 'three'; export * as sim from './sim.js'; export { BotTeam } from './bot.js';
      export { leaps } from './leaps.js'; export { layGarden } from './garden.js'; export { newShot } from './downcam.js'; export { STATION, LEAPS_CP } from './level3.js';`,
    resolveDir: js,
  },
  bundle: true, format: 'esm', platform: 'node', outfile: out, define: { PLAYTEST: 'false' }, logLevel: 'error',
});
globalThis.document = { createElement: () => ({ style: {}, getContext: () => null, addEventListener() {} }) };
const { Game, THREE, sim, BotTeam, leaps, layGarden, newShot, STATION, LEAPS_CP } = await import(pathToFileURL(out)).finally(() => rmSync(out, { force: true }));
const { TICK, createWorld, tickWorld, worldEntities } = sim;
const J = leaps();
const DT = 1 / 60;

// is that in something? (worked out here from leaps.js, not by the camera's own sums)
const within = (all, x, y, z, e = 0) => all.some((b) => x > b.x0 - e && x < b.x1 + e && y > b.y0 - e && y < b.y1 + e && z > b.z0 - e && z < b.z1 + e) || J.CYL.some((c) => y > c.y0 && y < c.y1 && Math.hypot(x - c.x, z - c.z) < c.r + e);

// next(): the next 1/30 s of it: { view, secs: who's in which section }, or null, that's the end; or false, not that one
function film(name, next) {
  const g = Object.assign(Object.create(Game.prototype), {
    city: { userData: { trim: [] } }, mapN: STATION, camera: new THREE.PerspectiveCamera(58, 16 / 9, 0.03, 400), remote: new Map(), dogs: new Map(), time: 0, shake: 0, motion: 1, pos: new THREE.Vector3(), stackNames() {}, obs: newShot(),
  });
  const by = {}; // section → [frames, through their eyes]
  const track = []; // (for looking at it drawn: TRACK=folder)
  let [frames, eyes, inIt, hidden, cuts, was, since, short, tight, tightEyes] = [0, 0, 0, 0, 0, null, 0, 0, 0, 0];
  const took = [];
  const bad = [];
  for (let o; (o = next()) !== null; ) {
    if (!o) continue;
    const { view, secs } = o;
    for (const id of Object.keys(secs)) {
      const m = view[id];
      if (!g.remote.has(id)) g.remote.set(id, { group: new THREE.Group(), name: id }), g.remote.get(id).group.position.set(m.x, m.y, m.z);
      const { group } = g.remote.get(id);
      group.visible = true;
      group.position.lerp(new THREE.Vector3(m.x, m.y, m.z), 1 - Math.exp(-20 * TICK)); // (as game.js draws them)
      group.rotation.y = m.yaw;
    }
    g.time += TICK;
    const n = performance.now();
    g.observe(view, TICK);
    took.push(performance.now() - n);
    const { lp } = view['d:0'];
    const { id, eyes: through } = g.obs;
    const c = g.camera.position;
    const at = g.remote.get(id).group.position;
    const all = J.solids(lp.T, Boolean(lp.o), J.all, Boolean(lp.h)).filter((b) => b.x0 < at.x + 9 && b.x1 > at.x - 9 && b.z0 < at.z + 9 && b.z1 > at.z - 9 && b.y0 < at.y + 9 && b.y1 > at.y - 9);
    const where = `${c.toArray().map((v) => v.toFixed(1))} on ${id} at ${at.toArray().map((v) => v.toFixed(1))}, ${lp.T.toFixed(1)} s, ${through ? 'eyes' : 'outside'}`;
    frames++;
    assert.ok([c.x, c.y, c.z, ...g.camera.quaternion].every(Number.isFinite), `nowhere: ${where}`);
    if (within(all, c.x, c.y, c.z, through ? 0 : 0.2)) inIt++, bad.push('in: ' + where);
    if (through) assert.equal(g.remote.get(id).group.visible, false, 'not in their own way');
    else {
      const d = c.distanceTo(at);
      for (let q = 0.05; q < 1; q += 0.1 / d) if (within(all, at.x + (c.x - at.x) * q, at.y + 0.9 + (c.y - at.y - 0.9) * q, at.z + (c.z - at.z) * q)) { hidden++, bad.push('hidden: ' + where); break; }
      assert.ok(c.distanceTo(new THREE.Vector3(at.x, at.y + 1.4, at.z)) > 2.2, `on top of them: ${where}`);
    }
    const s = (by[secs[id]] ??= [0, 0]);
    s[0]++, (s[1] += through ? 1 : 0), (eyes += through ? 1 : 0);
    // (a corridor there's barely room for one of you in: a roof, and walls close on both sides. Seen going into it from outside is fine; it's the camera that's not to go in)
    const narrow = (x, y, z) => within(all, x, y + 1.3, z) && ((within(all, x - 0.8, y, z) && within(all, x + 0.8, y, z)) || (within(all, x, y, z - 0.8) && within(all, x, y, z + 0.8)));
    if (narrow(c.x, c.y, c.z) && narrow(at.x, at.y + 1.2, at.z)) tight++, (tightEyes += through ? 1 : 0), through || bad.push('tight: ' + where);
    since += TICK;
    const now = `${id} ${through}`;
    // (from outside to their eyes, or back, on the same person)
    if (was && was !== now) { cuts++; if (was.split(' ')[0] === id && since < 1) short++, bad.push(`quick, ${since.toFixed(1)} s: ${where}`); since = 0; }
    was = now;
    if (process.env.TRACK && frames % 10 === 0) track.push({ T: lp.T, lp, c: c.toArray(), q: g.camera.quaternion.toArray(), fov: g.camera.fov, p: at.toArray(), id, eyes: through, sec: secs[id] });
  }
  if (process.env.TRACK) writeFileSync(join(process.env.TRACK, `${name}.json`), JSON.stringify(track));
  const secs = frames * TICK;
  console.log(`${name}: ${secs.toFixed(0)} s, ${((100 * eyes) / frames).toFixed(0)}% through their eyes (by section: ${Object.entries(by).map(([k, [n, e]]) => `${k}: ${((100 * e) / n).toFixed(0)}%`).join(', ')}); where it's tight, ${tightEyes} of ${tight}; ${cuts} cuts, ${short} of them quick; ${took.sort((a, b) => a - b)[Math.floor(took.length * 0.99)].toFixed(1)} ms at the 99th in a hundred`);
  if (process.env.WHERE) console.log([...new Set(bad)].slice(0, 30).join('\n'));
  assert.equal(inIt, 0, 'never in anything: ' + bad.find((b) => b.startsWith('in')));
  assert.ok(hidden < frames * 0.005, `something in front of them in ${hidden} of ${frames}: ${bad.find((b) => b.startsWith('hid'))}`);
  assert.ok(tight > 10 && tightEyes > tight * 0.9, `through their eyes where it's tight: ${tightEyes} of ${tight}`);
  assert.ok(eyes < frames * 0.3, 'and from outside where there is room');
  assert.ok(short <= cuts * 0.2 && cuts / secs < 1 / 3, `no flicking: ${cuts} cuts in ${secs.toFixed(0)} s, ${short} of them quick`);
  return by;
}

// three bots, falling off and going through the wrong portals and all
{
  const w = createWorld({ seed: 9, map: STATION, startCp: LEAPS_CP });
  const team = new BotTeam({ world: w, isHost: true, observer: true, myId: null, roster: () => ({}) });
  for (const c of ['bestman', 'dj', 'maid']) team.add(c);
  film('bots', () => {
    if (w.dir.stage !== 'leaps' || w.time > 600) return null;
    team.step(DT), team.step(DT), tickWorld(w, TICK);
    if (w.dir.stage !== 'leaps' || w.dir.lv.lock) return false;
    return { view: worldEntities(w), secs: Object.fromEntries([...w.players.values()].map((p) => [p.id, J.RAILS[p.lv?.rail ?? 0][4]])) };
  });
  assert.notEqual(w.dir.stage, 'leaps', 'they got to the end');
}
// and one person doing all of it right, with nobody else to cut to: every section; and the world through the portal's new each time (garden.js)
for (const seed of [3, 11, 58]) {
  // (out over the hole, and straight down: the route's own cuts the corner, through the ground)
  const route = layGarden(seed).route.flatMap((o) => (o[1] === 'drop' ? [[o[0], 'walk', [o[2][0], -32, o[2][2]]], o] : [o]));
  const run = J.run({ way: 3, route });
  let [t, m] = [0, null];
  const by = film(`route, garden ${seed}`, () => {
    if ((t += TICK) >= run.long) return null;
    const { p, s } = J.where(run, t);
    const [vx, vz] = m ? [(p[0] - m.x) / TICK, (p[2] - m.z) / TICK] : [0, 0];
    const v = Math.hypot(vx, vz);
    const to = v > 0.5 && v < 40 ? Math.atan2(-vx, -vz) : s.look ? Math.atan2(-(s.look[0] - p[0]), -(s.look[2] - p[2])) : m?.yaw ?? 0;
    const was = m?.yaw ?? to;
    const yaw = was + Math.max(-6 * TICK, Math.min(6 * TICK, Math.atan2(Math.sin(to - was), Math.cos(to - was)))); // (nobody turns round in an instant)
    m = { x: p[0], y: p[1], z: p[2], vx: v < 40 ? vx : 0, vy: 0, vz: v < 40 ? vz : 0, yaw, pitch: 0, g: s.kind === 'jump' ? 0 : 1 };
    return { view: { a: m, 'c:a': {}, 'd:0': { st: 'leaps', lp: { T: t, g: seed, h: 0.01, o: 1, r: Array(40).fill(0.01) } } }, secs: { a: s.sec } };
  });
  assert.equal(Object.keys(by).length, 11, 'all of it');
}
