// Down in level 3's last fight, in the game itself: 2 s in it's the TV's camera (js/downcam.js), and your own body has to be made for it, suit, armour, gun and all, in one go. On Dec 29 that threw on every frame,
// and your screen stopped till you were up. So: everybody's armour, down and up again, and nothing goes wrong.   node scripts/test-downfight.mjs   (about 15 s. BUILT=1: dist/ is already built)
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { out, root } from './build.mjs';
import { ARMS } from '../js/guns.js';

const { chromium } = createRequire(import.meta.url)('playwright');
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
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await (await browser.newContext({ viewport: { width: 844, height: 390 } })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.stack ?? e)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=25`);
  await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
  await page.evaluate(() => document.querySelector('[data-action="solo"]').click());
  await page.evaluate(() => { for (const c of ['maid', 'bestman', 'caterer']) window.__game.bots.add(c); });
  await page.waitForFunction(() => { const d = window.__game.net?.world?.dir; if (['ambush', 'nearly'].includes(d?.stage)) d.t = 99; return d?.dk?.t > 0.2; }, null, { timeout: 60000 });
  const went = await page.evaluate((arms) => {
    const g = window.__game;
    const W = g.net.world;
    g.renderer.setAnimationLoop(null);
    const me = W.players.get(g.net.myId);
    // (the game's own clock, a thirtieth at a time)
    let now = performance.now();
    performance.now = () => now;
    const roster = g.net.roster.bind(g.net);
    let char = null;
    g.net.roster = () => { const r = roster(); return { ...r, [g.net.myId]: { ...r[g.net.myId], char } }; };
    // (nobody else goes down: a bot who's who you've just become is swapped for a new one, so it's all of them, all the time)
    const run = (s, each) => { for (let t = 0; t < s; t += 1 / 30) { for (const p of W.players.values()) p.c.invincible = true; each?.(), (now += 1000 / 30), (g.time += 1 / 30), g.updatePlay(1 / 30); } };
    return arms.map((who) => {
      char = who;
      const o = { who };
      try {
        me.c.role = who; // (and the gun that goes with it: decks.js)
        // (nobody gets you up before we've seen it)
        run(2.6, () => { (me.c.down ||= 1e-3), (me.c.hp = 0), (me.revive = 0); });
        const av = g.remote.get(g.net.myId);
        Object.assign(o, { on: Boolean(g.watch?.id), armed: Boolean(av?.armed), outline: av?.echo?.length > 0 });
        run(1, () => { (me.c.hp = 0), (me.revive = 0); });
        g.render();
        (me.c.down = 0), (me.c.hp = me.c.maxHp);
        run(0.3);
        o.back = !g.watch && !g.remote.has(g.net.myId);
      } catch (e) { o.threw = String(e.stack).slice(0, 200); (me.c.down = 0), (me.c.hp = me.c.maxHp); }
      return o;
    });
  }, [...new Set(ARMS.map((a) => a.who))]);
  for (const o of went) assert.deepEqual(o, { who: o.who, on: true, armed: true, outline: true, back: true });
  assert.deepEqual(errors, []);
  console.log(`down in the last fight, watching the others, and up again, in all ${went.length} sets of armour: ok`);
} finally {
  await browser.close();
  server.close();
}
