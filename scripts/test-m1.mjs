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
const { chromium } = require('playwright');

const RESULTS = join(root, 'test-results');
mkdirSync(RESULTS, { recursive: true });
const PLAY_SECONDS = Number(process.env.PLAY_SECONDS ?? 75);
const PERF_SECONDS = Number(process.env.PERF_SECONDS ?? 20);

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
  {
    const { context, page, errors } = await open('', 2);
    await sleep(1500);
    await page.screenshot({ path: join(RESULTS, '1-menu.png') });
    check('menu: title', (await page.title()) === 'Til Death Do Us Part-y');
    check('menu: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    report.errors.push(...errors.map((e) => `menu: ${e}`));
    await context.close();
  }

  // ---- 2. Real input through the game's own handlers ----
  {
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
  {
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
  {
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
  {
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
} finally {
  await browser.close();
  server.close();
  writeFileSync(join(RESULTS, 'report.json'), JSON.stringify(report, null, 2));
}

const failed = report.checks.filter((c) => !c.ok);
console.log(`\n${report.checks.length - failed.length}/${report.checks.length} checks passed. Screenshots and report.json in test-results/.`);
process.exit(failed.length ? 1 : 0);
