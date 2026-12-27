#!/usr/bin/env node
// Everybody's jets on level 3's jumps, in the real game: node scripts/test-jets.mjs [folder for pictures]    BUILT=1: dist/ is already built. No two of you the same colour; and pushing
// and floating, yours leave smoke and a friend's do too, without anything going wrong. (How they look: scripts/stills-leaps.mjs, jets1 to jets5)
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';

const source = readFileSync(join(root, 'js/jetstream.js'), 'utf8');
const ids = readFileSync(join(root, 'js/cast.js'), 'utf8').match(/PLAYER_IDS = \[(.*?)\]/)[1].match(/\w+/g);
const hues = new Map([...source.match(/JET = \{(.*?)\};/s)[1].matchAll(/(\w+): 0x(\w{6})/g)].map(([, id, h]) => [id, [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))]));
for (const id of ids) assert.ok(hues.has(id), `${id} has a colour`);
for (const a of ids) for (const b of ids) if (a < b) assert.ok(Math.hypot(...hues.get(a).map((v, i) => v - hues.get(b)[i])) > 60, `${a} and ${b} can be told apart`);

if (!process.env.BUILT) execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'ignore' });
const { chromium } = createRequire(import.meta.url)('playwright');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = normalize(join(out, path.endsWith('/') ? `${path}index.html` : path));
  if (!file.startsWith(out) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.stack ?? e)));
  page.on('console', (m) => m.type() === 'error' && /shader|THREE|WebGL/i.test(m.text()) && errors.push(m.text().slice(0, 800)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=24`);
  await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
  await page.evaluate(() => document.querySelector('[data-action="solo"]').click());
  await page.evaluate(() => window.__game.bots?.add('maid'));
  await page.waitForFunction(() => window.__game.net?.world?.dir.lv && window.__game.net.world.players.size > 1, null, { timeout: 30000 });
  // (past the airlock, and both of you up over the first gap, with your jets on; every frame, so that they stay there)
  const got = await page.evaluate(async () => {
    const g = window.__game;
    const w = g.net.world;
    w.dir.t = Math.max(w.dir.t, 60), (w.dir.lv.lock = false), (w.dir.lv.hatch = 1);
    const seen = { mine: 0, friend: 0, lit: 0, puffs: 0 };
    const until = performance.now() + 9000;
    while (performance.now() < until) {
      const t = performance.now() / 1000;
      let i = 0;
      for (const [id, p] of w.players) {
        const me = id === g.net.myId;
        Object.assign(p.m, { lp: 1, x: me ? 0.5 : 2, y: 2.6 + 0.3 * Math.sin(t * 2 + i++), z: -40 - (t % 2) * (me ? 1 : 3), g: 0, ju: t % 2 < 0.2 ? 0 : 1, fl: 1, bu: 1, fu: 2, jh: 1, vy: 0, ...(me ? { yaw: 0 } : {}) });
        if (me && g.leaper) g.leaper = p.m;
        p.lv && (p.lv.out = 0);
      }
      await new Promise((r) => requestAnimationFrame(r));
      const L = g.scenery.leaps;
      if (L?.vents) seen.mine++;
      for (const o of g.remote.values()) if (o.flyer?.lit > 0.05) seen.lit++, (seen.friend = o.flyer.color.getHexString());
      if (L?.stream) seen.puffs = Math.max(seen.puffs, L.stream.next);
      seen.fill = L?.fill.style.background;
    }
    return seen;
  });
  if (process.argv[2]) await page.screenshot({ path: join(process.argv[2], 'played.png') });
  console.log(got);
  assert.deepEqual(errors, []);
  assert.ok(got.mine > 0, 'yours smoke');
  assert.ok(got.lit > 0, "a friend's are lit");
  assert.equal(got.friend, 'ff3fa4', 'in their own colour');
  assert.ok(got.puffs > 20, 'and there is smoke');
  assert.ok(got.fill && got.fill !== 'rgb(127, 220, 255)', "what's left in yours is your colour");
  assert.ok(/^rgb\(/.test(got.fill), 'and only ever the one colour');
  console.log('ok: jets');
} finally {
  await browser.close();
  server.close();
}
