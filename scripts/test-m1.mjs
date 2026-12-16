#!/usr/bin/env node
// Milestone 1 tests (npm test): builds the game, serves dist/, and drives it
// in headless Chromium with Playwright.
//
//   1. The main menu loads without console errors.
//   2. Real input: keys and mouse go through the game's own input code and
//      change the shared sim (light, heavy, block, push, swap, cork, crate).
//   3. A play-through: the test bot (?bot=1) fights the test street for a
//      while; it must kill hotdogs, take hits, and the world must keep going.
//   4. Frame rate with 250 hotdogs (?bot=1&horde=250).
//   5. Phone controls (js/touch.js) on an emulated phone held sideways, with
//      real multi-touch: stick, look drag, attack tap/hold, block + attack =
//      push, swap, pause, and the "turn your phone sideways" notice.
// ONLY=5 (or ONLY=1,5) runs just those sections.
//
// Screenshots and a report go to test-results/ (git-ignored).
// Playwright: uses the one installed for the machine. If it isn't found, run
// with NODE_PATH pointing at the global node_modules (e.g.
// NODE_PATH=/opt/node22/lib/node_modules npm test).

import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, existsSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const RESULTS = join(root, 'test-results');
mkdirSync(RESULTS, { recursive: true });
const PLAY_SECONDS = Number(process.env.PLAY_SECONDS ?? 75);
const PERF_SECONDS = Number(process.env.PERF_SECONDS ?? 20);
const ONLY = process.env.ONLY?.split(',').map(Number);
const run = (n) => !ONLY || ONLY.includes(n);

// --- Build and serve ------------------------------------------------------------
execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'inherit' });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = normalize(join(out, path.endsWith('/') ? `${path}index.html` : path));
  if (!file.startsWith(out) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'],
});

const report = { checks: [], errors: [] };
const check = (name, ok, detail = '') => {
  report.checks.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(query, scale = 1) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: scale });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(base + query);
  await page.waitForFunction(() => window.__game?.stats.frames > 5, null, { timeout: 30000 });
  return { context, page, errors };
}

// A watcher in the page: counts every world event kind as it's logged
const WATCH = () => {
  window.__events = {};
  let seen = 0;
  setInterval(() => {
    const world = window.__game.net?.world;
    if (!world) return;
    for (const e of world.log) {
      if (e.seq <= seen) continue;
      seen = e.seq;
      window.__events[e.k] = (window.__events[e.k] ?? 0) + 1;
    }
  }, 100);
};

try {
  // ---- 1. Menu ----
  if (run(1)) {
    const { context, page, errors } = await open('', 2);
    await sleep(1500);
    await page.screenshot({ path: join(RESULTS, '1-menu.png') });
    check('menu: title', (await page.title()) === 'Til Death Do Us Part-y');
    check('menu: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    report.errors.push(...errors.map((e) => `menu: ${e}`));
    await context.close();
  }

  // ---- 2. Real input through the game's own handlers ----
  if (run(2)) {
    const { context, page, errors } = await open('');
    await page.evaluate(() => {
      window.__game.startSolo({ name: 'Input test' });
      document.getElementById('hud').classList.remove('hidden');
      document.getElementById('menus').classList.remove('visible');
      window.__game.setActive(true);
    });
    await page.evaluate(WATCH);
    const c = () => page.evaluate(() => {
      const p = window.__game.net.world.players.get('solo');
      return { ...p.c, x: p.m.x, z: p.m.z };
    });
    const start = await c();
    await page.keyboard.down('KeyW');
    await sleep(600);
    await page.keyboard.up('KeyW');
    const moved = await c();
    check('input: W walks forward (north)', moved.z < start.z - 1.5, `z ${start.z.toFixed(1)} → ${moved.z.toFixed(1)}`);

    await page.mouse.move(640, 360);
    await page.mouse.down();
    await sleep(80);
    await page.mouse.up();
    await sleep(60);
    const afterLight = await c();
    check('input: tap = light swing', afterLight.swings >= 1, `swings ${afterLight.swings}`);
    await sleep(500);

    await page.mouse.down();
    await sleep(800);
    const heavy = await c();
    await page.mouse.up();
    check('input: hold 0.6 s = heavy, by itself', heavy.swings >= 2 && (heavy.act === 2 || heavy.swings > afterLight.swings), `act ${heavy.act}, swings ${heavy.swings}`);
    await sleep(600);

    await page.mouse.down({ button: 'right' });
    await sleep(100);
    const blocking = await c();
    check('input: right button blocks', blocking.blk === true);
    const st0 = blocking.st;
    await page.mouse.down();
    await sleep(80);
    await page.mouse.up();
    await sleep(100);
    const pushed = await c();
    await page.mouse.up({ button: 'right' });
    check('input: block + click = push (costs 25 stamina)', pushed.swings > heavy.swings && pushed.st <= st0 - 24, `stamina ${st0.toFixed(0)} → ${pushed.st.toFixed(0)}`);

    // (R during the push waits for it to end, then the 0.3 s swap)
    await page.keyboard.press('KeyR');
    await sleep(900);
    const swapped = await c();
    check('input: R swaps to the cork gun', swapped.w === 1);
    await page.mouse.down();
    await sleep(60);
    await page.mouse.up();
    await sleep(100);
    const fired = await c();
    check('input: click fires a cork (6 → 5)', fired.corks === 5, `corks ${fired.corks}`);
    await page.mouse.down();
    await sleep(60);
    await page.mouse.up();
    await sleep(100);
    check('input: one cork a second', (await c()).corks === 5);

    // walk to the cork crate and press E
    await page.evaluate(() => {
      const p = window.__game.net.world.players.get('solo');
      p.m = { ...p.m, x: 16, z: 9.8 };
    });
    await page.keyboard.down('KeyE');
    await sleep(100);
    await page.keyboard.up('KeyE');
    const refilled = await c();
    check('input: E at the crate refills corks to 6', refilled.corks === 6);
    const crateUsed = await page.evaluate(() => window.__game.net.world.crates[0].used);
    check('crate: used once per checkpoint', crateUsed === true);
    await page.screenshot({ path: join(RESULTS, '2-cork-gun.png') });
    check('input: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    report.errors.push(...errors.map((e) => `input: ${e}`));
    await context.close();
  }

  // ---- 3. A play-through with the test bot ----
  if (run(3)) {
    const { context, page, errors } = await open('?bot=1', 2);
    await page.evaluate(WATCH);
    const samples = [];
    const shots = new Set([8, 20, 35, 50]);
    for (let s = 1; s <= PLAY_SECONDS; s++) {
      await sleep(1000);
      const stat = await page.evaluate(() => {
        const g = window.__game;
        const p = g.net.world.players.get('solo');
        return { fps: g.stats.fps, alive: g.net.world.horde.alive, kills: g.net.world.kills, hp: Math.round(p.c.hp), corks: p.c.corks, z: +p.m.z.toFixed(1) };
      });
      samples.push({ s, ...stat });
      if (shots.has(s)) await page.screenshot({ path: join(RESULTS, `3-bot-${s}s.png`) });
    }
    const events = await page.evaluate(() => window.__events);
    const last = samples.at(-1);
    console.log('play-through events:', JSON.stringify(events));
    check('bot: kills hotdogs', last.kills >= 20, `${last.kills} kills in ${PLAY_SECONDS} s`);
    check('bot: Franks and Foot-longs both come (a Foot-long rush)', (events.rush ?? 0) >= 2, `${events.rush ?? 0} rushes`);
    check('bot: hotdogs hit back (hurt or blocked)', (events.hurt ?? 0) + (events.block ?? 0) > 0, `hurt ${events.hurt ?? 0}, blocked ${events.block ?? 0}`);
    check('bot: heavies and lights both land', (events.hit ?? 0) > 0 && (events.kill ?? 0) > 0);
    check('solo horde stays at or under 60', samples.every((x) => x.alive <= 60), `max ${Math.max(...samples.map((x) => x.alive))}`);
    check('bot: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    report.errors.push(...errors.map((e) => `bot: ${e}`));
    report.playthrough = { events, samples };
    await context.close();
  }

  // ---- 3b. Going down: back to the checkpoint ----
  if (run(3)) {
    const { context, page, errors } = await open('?bot=1');
    await page.evaluate(WATCH);
    await page.evaluate(() => {
      const p = window.__game.net.world.players.get('solo');
      p.c.hp = 1;
      window.__game.bot = null; // stand still and take it
    });
    await page.waitForFunction(() => window.__events.restart >= 1, null, { timeout: 60000 }).catch(() => {});
    const after = await page.evaluate(() => {
      const w = window.__game.net.world;
      const p = w.players.get('solo');
      return { hp: p.c.hp, z: p.m.z, events: window.__events };
    });
    check('down in solo: a wipe, then back to the checkpoint at full health', after.events.down >= 1 && after.events.restart >= 1 && after.hp === 150 && after.z > 30, JSON.stringify({ hp: after.hp, z: +after.z.toFixed(1) }));
    report.errors.push(...errors.map((e) => `down: ${e}`));
    await context.close();
  }

  // ---- 4. Frame rate with 250 hotdogs ----
  if (run(4)) {
    const { context, page, errors } = await open('?bot=1&horde=250', 2);
    // (the bot can't go down here: this measures drawing and simulating, not dying)
    await page.evaluate(() => { window.__game.net.world.players.get('solo').c.hp = 1e9; });
    await page.waitForFunction(() => window.__game.net.world.horde.alive >= 245, null, { timeout: 30000 });
    const samples = [];
    for (let s = 1; s <= PERF_SECONDS; s++) {
      await sleep(1000);
      samples.push(await page.evaluate(() => {
        const g = window.__game;
        return { ...g.stats, alive: g.net.world.horde.alive, drawn: g.dogs.size };
      }));
      if (s === 6) await page.screenshot({ path: join(RESULTS, '4-250-hotdogs.png') });
    }
    const avg = (k) => +(samples.reduce((a, x) => a + x[k], 0) / samples.length).toFixed(2);
    const perf = { fps: avg('fps'), frameMs: avg('frameMs'), updateMs: avg('updateMs'), renderMs: avg('renderMs'), alive: Math.min(...samples.map((x) => x.alive)), drawn: Math.min(...samples.map((x) => x.drawn)) };
    console.log('250 hotdogs (headless, software GPU):', JSON.stringify(perf));
    check('250: 245+ hotdogs alive and drawn', perf.alive >= 245 && perf.drawn >= 245, `${perf.alive} alive, ${perf.drawn} drawn`);
    check('250: game code per frame under 33 ms (30 fps budget)', perf.updateMs < 33, `${perf.updateMs} ms`);
    check('250: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    report.errors.push(...errors.map((e) => `250: ${e}`));
    report.perf = { ...perf, samples };
    await context.close();
  }
  // ---- 5. Phone controls ----
  if (run(5)) {
    const context = await browser.newContext({ ...devices['Pixel 7 landscape'] });
    const page = await context.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(base);
    await page.waitForFunction(() => window.__game?.stats.frames > 5, null, { timeout: 30000 });
    await page.screenshot({ path: join(RESULTS, '5-phone-menu.png') });
    check('phone: seen as a touch screen', await page.evaluate(() => Boolean(window.__game.touch)));
    await page.tap('[data-action="play"]');
    await page.tap('[data-action="solo"]');
    await sleep(500);
    check('phone: Solo starts straight away (no mouse capture)', await page.evaluate(() =>
      window.__game.active && document.body.classList.contains('touch-playing')));

    // real touches, several fingers at once (Chrome DevTools protocol)
    const cdp = await context.newCDPSession(page);
    const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id })) });
    const { width: W, height: H } = page.viewportSize();
    const centre = async (sel) => {
      const b = await page.locator(sel).boundingBox();
      return [b.x + b.width / 2, b.y + b.height / 2];
    };
    const c = () => page.evaluate(() => {
      const g = window.__game;
      const p = g.net.world.players.get('solo');
      return { ...p.c, z: p.m.z, yaw: g.yaw, sprinting: g.sprinting };
    });

    const s0 = await c();
    await touch('touchStart', [[120, H - 110, 1]]);
    await touch('touchMove', [[120, H - 140, 1]]);
    await touch('touchMove', [[120, H - 180, 1]]); // pushed all the way forward
    await sleep(250);
    const sprinting = (await c()).sprinting;
    await sleep(450);
    await touch('touchEnd', []);
    const s1 = await c();
    check('phone: stick forward walks north', s1.z < s0.z - 1.5, `z ${s0.z.toFixed(1)} → ${s1.z.toFixed(1)}`);
    check('phone: stick all the way forward sprints', sprinting === true);

    const lx = W * 0.62;
    await touch('touchStart', [[lx, H * 0.4, 2]]);
    for (let i = 1; i <= 5; i++) await touch('touchMove', [[lx + i * 20, H * 0.4, 2]]);
    await touch('touchEnd', []);
    const s2 = await c();
    const turned = ((s1.yaw - s2.yaw) * 180) / Math.PI;
    // 100 px on a screen W wide: 100 * 180 / W degrees (about 90° for half the width)
    check('phone: drag on the right turns the view', Math.abs(turned - (100 * 180) / W) < 3, `${turned.toFixed(1)}° for 100 px`);

    const atk = await centre('[data-hold="atk"]');
    const blk = await centre('[data-hold="blk"]');
    await touch('touchStart', [[...atk, 3]]);
    await sleep(120);
    await touch('touchEnd', []);
    await sleep(500);
    const s3 = await c();
    check('phone: tap Attack = light swing', s3.swings === s2.swings + 1, `swings ${s2.swings} → ${s3.swings}`);
    await touch('touchStart', [[...atk, 4]]);
    await sleep(900);
    const heavyAct = (await c()).act;
    await touch('touchEnd', []);
    await sleep(700);
    const s4 = await c();
    check('phone: hold Attack = heavy', heavyAct === 2 && s4.swings === s3.swings + 1, `act ${heavyAct}`);
    await sleep(1200); // stamina back to full
    const st0 = (await c()).st;
    await touch('touchStart', [[...blk, 5]]);
    await sleep(150);
    const blocking = (await c()).blk;
    await touch('touchStart', [[...blk, 5], [...atk, 6]]); // second finger on Attack
    await sleep(150);
    await touch('touchMove', [[...blk, 5]]); // (Attack lifted)
    await sleep(100);
    await touch('touchEnd', []);
    await sleep(600);
    const s5 = await c();
    check('phone: Block holds a block', blocking === true);
    check('phone: Block + Attack = push', s5.swings === s4.swings + 1 && s5.st < st0 - 15, `stamina ${st0.toFixed(0)} → ${s5.st.toFixed(0)}, swings ${s4.swings} → ${s5.swings}`);
    await sleep(400);
    await page.screenshot({ path: join(RESULTS, '5-phone-play.png') });
    await page.tap('[data-touch="swap"]');
    await sleep(700);
    check('phone: Swap = cork gun', (await c()).w === 1);

    await page.tap('[data-touch="pause"]');
    await sleep(200);
    check('phone: pause button pauses', await page.evaluate(() =>
      !window.__game.active && !document.body.classList.contains('touch-playing')));
    await page.tap('[data-action="resume"]');
    await sleep(200);
    check('phone: Resume goes back in', await page.evaluate(() => window.__game.active));
    check('phone: goes fullscreen', await page.evaluate(() => Boolean(document.fullscreenElement)));
    await page.evaluate(() => document.exitFullscreen());
    await sleep(300);
    await page.setViewportSize({ width: H, height: W });
    await sleep(300);
    check('phone: upright shows "turn your phone sideways"', await page.evaluate(() =>
      getComputedStyle(document.getElementById('rotate')).display === 'flex'));
    await page.screenshot({ path: join(RESULTS, '5-phone-upright.png') });
    check('phone: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    report.errors.push(...errors.map((e) => `phone: ${e}`));
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
  writeFileSync(join(RESULTS, 'report.json'), JSON.stringify(report, null, 2));
}

const failed = report.checks.filter((c) => !c.ok);
console.log(`\n${report.checks.length - failed.length}/${report.checks.length} checks passed. Screenshots and report.json in test-results/.`);
process.exit(failed.length ? 1 : 0);
