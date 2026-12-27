#!/usr/bin/env node
// Level 3: somebody else falls, and the magnet pulls them back. In a browser, on a bot: what another player sees of it, and what the TV does
// (js/hauled.js). No network: each is a game of its own, side by side, and the TV's is one with its camera put on.
// NODE_PATH as for test-m1.mjs. SHOTS=<folder>: pictures. BUILT=1: don't build first
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const { SHOTS } = process.env;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
if (!process.env.BUILT) execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'ignore' });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = normalize(join(out, path.endsWith('/') ? `${path}index.html` : path));
  if (!file.startsWith(out) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
let failed = 0;
const errors = [];
const check = (name, ok, detail = '') => { if (!ok) failed++; console.log(`${ok ? 'ok ' : 'BAD'} ${name}${detail ? `  (${detail})` : ''}`); };
const views = async (name, tv) => {
  const p = await (await browser.newContext({ viewport: { width: 640, height: 360 } })).newPage();
  p.on('pageerror', (e) => errors.push(`${name}: ${String(e.stack).slice(0, 300)}`));
  const until = (f, arg) => p.waitForFunction(f, arg, { timeout: 20000, polling: 50 });
  await p.goto(`${base}?level=3&cp=24`);
  await until(() => window.__game?.stats.frames > 1);
  await p.evaluate(() => document.querySelector('[data-action="solo"]').click());
  await until(() => window.__game.net?.world?.dir.lv);
  await p.evaluate(() => { __game.net.world.dir.t = 40; __game.bots.add('dj'); });
  await until(() => !__game.net.world.dir.lv.lock && [...__game.remote.values()].some((o) => o.flyer));
  const rail = await p.evaluate((tv) => {
    const g = window.__game;
    const { leaps } = g.scenery;
    const A = (window.A = [...g.remote.keys()].find((id) => id !== g.net.myId));
    const rail = leaps.J.RAILS[1];
    // (it does as it's told; you're at the checkpoint, looking at it)
    const idle = { f: 0, s: 0, yaw: 0, pitch: 0, dt: 1 / 60 };
    for (const b of g.bots.bots.values()) (b.brain.input = () => ({ ...idle })), (b.human = { input: () => ({ ...idle }), hands: (i) => i });
    if (tv) { const step = g.bots.step.bind(g.bots); g.bots.step = (dt) => { g.net.input(idle), step(dt); }; } // (nobody else is running the world for it)
    window.put = (id, m) => { const q = g.net.world.players.get(id); Object.assign(q.m, { vx: 0, vy: 0, vz: 0 }, m), (q.lv.rail = 1); };
    put(g.net.myId, { x: rail[0] + 2.2, y: rail[1], z: rail[2] + 0.5, g: 1 });
    const seen = (window.seen = []);
    const haul = leaps.haul.bind(leaps);
    leaps.haul = (dt) => {
      haul(dt);
      const o = g.remote.get(A);
      if (o?.haul) seen.push({ t: o.haul.t, at: o.group.position.toArray(), lean: -o.body.rotation.x, drag: o.flyer.haul, shown: o.group.visible && o.body.visible });
      if (!o || g.obs) return;
      const [x, y, z] = ['x', 'y', 'z'].map((k) => o.group.position[k] - g.pos[k]);
      (g.yaw = Math.atan2(-x, -z)), (g.pitch = Math.atan2(y - 0.6, Math.hypot(x, z)));
    };
    const draw = leaps.points.update.bind(leaps.points);
    leaps.points.update = (...q) => { draw(...q); if (g.remote.get(A)?.haul) seen.at(-1).lines = leaps.points.field.n; };
    // (a picture, of the very frame)
    const render = g.render.bind(g);
    g.render = (...q) => { render(...q); if (!window.shot && g.remote.get(A)?.haul?.t > window.at) window.shot = g.renderer.domElement.toDataURL(); };
    if (tv) g.obs = { ...tv, at: g.pos.clone(), head: g.pos.clone(), ahead: g.pos.clone().set(0, 0, 0), heat: new Map(), seen: new Map() }, document.body.classList.add('observer');
    return rail;
  }, tv && { id: null, a: 0, goal: 0, slope: 0.4, slopeGoal: 0.4, dist: 5, shot: 0, think: 0, cutAt: 0 });
  for (const at of SHOTS ? [0.1, 0.4, 0.85] : [0.5]) {
    // (off the side of it, a moment before the host says that's far enough down)
    await p.evaluate(([r, at]) => {
      const { low } = __game.net.world.dir.lv;
      put(A, { x: r[0] + 5, y: Math.min(low[r[4]], low[r[4] + 1] ?? 99) - 12.5, z: r[2] + 9, g: 0, ju: 1, fu: 0 });
      (window.from = seen.length), (window.at = at), (window.shot = null);
    }, [rail, at]);
    await until(() => seen.length > from && !__game.remote.get(A).haul && !(__game.net.world.players.get(A).lv.out > 0));
    const shot = SHOTS && (await p.evaluate(() => window.shot));
    if (shot) writeFileSync(join(SHOTS, `${tv ? 'tv' : 'player'}-${at}.png`), Buffer.from(shot.split(',')[1], 'base64'));
  }
  const s = await p.evaluate(() => window.seen);
  const next = s.findIndex((o, i) => i && o.t < s[i - 1].t);
  const one = s.slice(0, next < 0 ? undefined : next);
  const off = one.map((o) => Math.hypot(...o.at.map((v, i) => v - rail[i])));
  check(`${name} sees them pulled in`, one.length > 2 && one.every((o) => o.shown) && off.every((v, i) => !i || v <= off[i - 1] + 0.01) && off[0] > 12 && off.at(-1) < 1.5, `${one.length} frames, from ${off[0]?.toFixed(1)} m to ${off.at(-1)?.toFixed(1)} m`);
  check(`${name} sees them dragged, with its lines on them`, one.some((o) => o.drag > 0.9 && o.lean > 0.1) && one.some((o) => o.lines > 150), `leaning ${Math.max(...one.map((o) => o.lean)).toFixed(2)}, ${Math.max(...one.map((o) => o.lines ?? 0))} pieces of line`);
  const [end, still, mine] = await p.evaluate(() => { const o = __game.remote.get(A); return [o.group.position.toArray(), o.flyer.haul, __game.scenery.leaps.points.mine]; });
  check(`${name} sees them back at it, and let go`, Math.hypot(...end.map((v, i) => v - rail[i])) < 3 && !still);
  // (and then it films them as ever: it used to be shut up tight against them, all over level 3. js/tvroom.js)
  if (tv) check(`${name} stands back from them`, await until(() => !__game.obs.pull && __game.obs.dist > 2).then(() => true, () => false), `${(await p.evaluate(() => __game.obs.dist)).toFixed(1)} m`);
  check(`${name} isn’t pulled anywhere themselves`, mine === null);
};
try {
  await Promise.all([views('another player', false), views('the TV', true)]);
  check('no page errors', !errors.length, errors.join(' | '));
} catch (e) {
  check('it ran', false, String(e.stack).match(/test-hauled\.mjs:\d+/g)?.slice(0, 2).join() + ' ' + String(e.message).slice(0, 200) + errors.join(' | '));
} finally {
  await browser.close(), server.close();
}
process.exit(failed ? 1 : 0);
