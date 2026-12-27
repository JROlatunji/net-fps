#!/usr/bin/env node
// From level 3's opening into the airlock (js/airlock.js), as it really runs: out of the white, the Franks through the window, round to the right, and it's you; and it's still going on in there; and the door out, with its switch.
//   node scripts/test-airlock.mjs     BUILT=1: dist/ is already built
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';
import { LOCK, OPEN } from '../js/level3.js';

let bad = 0;
const check = (name, ok, detail = '') => {
  if (!ok) bad++;
  console.log(`${ok ? 'ok ' : 'BAD'} ${name}${detail ? `  (${detail})` : ''}`);
};
const { chromium, devices } = createRequire(import.meta.url)('playwright');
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
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
await Promise.all([['a laptop', { viewport: { width: 640, height: 360 } }], ['a phone, upright', devices['iPhone 13']]].map(async ([name, context]) => {
  const page = await (await browser.newContext({ ...context, deviceScaleFactor: 1 })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3`);
  await page.waitForFunction(() => window.__game?.stats.frames > 5, null, { timeout: 60000 });
  await page.evaluate(() => window.__game.startSolo({ map: -3, char: 'dj' }));
  // every frame of it, from one time to another
  const watch = (stage, from, till) => page.evaluate(([stage, from, till]) => new Promise((done) => {
    const g = window.__game;
    const frames = [];
    const by = performance.now() + 25000;
    if (g.net.world.dir.stage === stage) g.net.world.dir.t = from;
    (function look() {
      g.active = true;
      const { cover, leaps } = g.scenery;
      const d = g.net.world.dir;
      const e = g.camera.matrixWorld.elements;
      const A = leaps.airlock;
      frames.push({ st: g.director?.st, t: leaps.lockT, shot: A.shot, p: g.camera.position.toArray(), way: [-e[8], -e[10]], on: cover.visible ? cover.material.opacity : 0, c: cover.material.color.getHex(), side: A.doors.rocketLeaf.position.x, hall: A.hall.root.visible, men: A.hall.men.n, lent: Boolean(g.scenery.lent), franks: g.scenery.franks.filter((f) => f.root.visible && f.root.parent === A.hall.glass).length, home: g.scenery.last.every((m) => m.root.parent === g.scenery.root) });
      (d.stage === 'leaps' && d.t > till) || performance.now() > by ? done(frames.slice(2)) : requestAnimationFrame(look);
    })();
  }), [stage, from, till]);
  const a = await watch('space', OPEN.end - 0.5, 2.6);
  const n = a.findIndex((f) => f.st === 'leaps');
  check(`${name}: out of the white, straight into the airlock`, n > 3 && a[n].shot === 'seal' && a[n].on > 0.8 && a.every((f) => f.on < 0.05 || f.c === 0xffffff), `${n} frames, and ${a.length - n}`);
  const [first, last] = [a[n], a.at(-1)];
  check(`${name}: the rocket's door rolls shut behind you`, first.side < -2 && Math.abs(last.side) < 0.01 && last.on < 0.01 && last.way[0] > 0.8, `${first.side.toFixed(1)}, ${last.side.toFixed(1)}`);
  const b = await watch('leaps', LOCK.bang - 0.6, LOCK.bang + 0.4);
  check(`${name}: straight ahead, through the window: Franks, and a hall full of it`, b.some((f) => f.shot === 'ahead' && f.franks === 3 && f.way[0] < -0.9 && f.hall && f.men >= 11), `${b.at(-1).men} of the crew`);
  const c = await watch('leaps', LOCK.turn + 0.1, LOCK.end + 0.9);
  const jump = c.slice(1).reduce((m, f, i) => Math.max(m, Math.hypot(...f.p.map((v, k) => v - c[i].p[k]))), 0);
  check(`${name}: out of your own eyes, round to the right, to the gap`, c[0].way[0] < -0.9 && c.at(-1).way[1] < -0.95 && c.every((f) => f.way[1] < 0.1), `${c.length} frames`);
  check(`${name}: and it's you, with nothing in between`, jump < 0.1 && c.every((f) => f.on < 0.02) && c.at(-1).shot === null, `${jump.toFixed(2)} m`);
  // it goes on, and doesn't cost too much, once it's you; and then the switch
  const now = await page.evaluate(() => new Promise((done) => {
    const g = window.__game;
    const { airlock: A } = g.scenery.leaps;
    g.yaw = Math.PI / 2, (g.pitch = 0); // (at the window)
    const from = A.hall.men.parts[0].instanceMatrix.array.slice(0, 16);
    const to = g.stats.frames + 20;
    (function look() {
      g.active = true, (g.yaw = Math.PI / 2);
      if (g.stats.frames < to) return void requestAnimationFrame(look);
      g.renderer.info.autoReset = false, g.renderer.info.reset(), g.render();
      const { calls, triangles } = g.renderer.info.render;
      g.renderer.info.autoReset = true;
      const m = g.net.world.players.get(g.net.myId).m;
      Object.assign(m, { x: 1.8, y: 0, z: -1.2, vx: 0, vz: 0 }), (g.yaw = 0);
      done({ calls, triangles, hall: A.hall.root.visible, lent: Boolean(g.scenery.lent), moved: from.some((v, i) => Math.abs(v - A.hall.men.parts[0].instanceMatrix.array[i]) > 0.01), leaf: A.doors.outLeaf.position.x });
    })();
  }));
  check(`${name}: it's still going on in there, now it's you`, now.hall && now.lent && now.moved, JSON.stringify(now));
  check(`${name}: not too much to draw`, now.calls < 260 && now.triangles < 330000, `${now.calls} calls, ${now.triangles} triangles`);
  const word = await page.waitForFunction(() => ((window.__game.active = true), /switch/i.test(window.__game.scenery.leaps.word.textContent)), null, { timeout: 8000 }).then(() => true, () => false);
  await page.evaluate(() => { window.__game.net.world.players.get(window.__game.net.myId).c.useHeld = true; window.__game.net.world.dir.lv.hatch = window.__game.net.world.dir.t; });
  const open = await page.waitForFunction(() => ((window.__game.active = true), window.__game.scenery.leaps.airlock.doors.outLeaf.position.x < -3), null, { timeout: 8000 }).then(() => true, () => false);
  check(`${name}: it says about the switch, and the door rolls open`, word && open && now.leaf > -0.01, `${word}, ${open}`);
  check(`${name}: no errors`, !errors.length, errors.slice(0, 2).join(' | '));
}));
await browser.close();
server.close();
console.log(bad ? `${bad} BAD` : 'all ok');
process.exit(bad ? 1 : 0);
