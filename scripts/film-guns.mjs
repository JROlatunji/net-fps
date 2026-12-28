#!/usr/bin/env node
// Films of Jamal's transformation and his rifle (?guns=1: guns.js), out of the real game, a frame at a time: node scripts/film-guns.mjs <folder> <dress | shoot> [fps, or a list of seconds]
//   BUILT=1: dist/ is already built. PARTS=3: that many browsers at once, each its own bit of it (dress only; the fight's one after another). W, H: how big. HUD=1: with everything on the screen.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';
import { NEAR } from '../js/level3.js';
import { DRESSING } from '../js/guns.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const [dir = 'film', what = 'dress', how = '30'] = process.argv.slice(2);
const { W = 1280, H = 720, PARTS = 3, LONG = 16, HUD } = process.env;
mkdirSync(dir, { recursive: true });
if (!process.env.BUILT) execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'ignore' });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = normalize(join(out, path.endsWith('/') ? `${path}index.html` : path));
  if (!file.startsWith(out) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errors = new Set();
const list = how.includes(',') || Number(how) < 2 ? how.split(',').map(Number) : null;
const fps = list ? 30 : Number(how);
const long = what === 'dress' ? DRESSING : Number(LONG);
const times = list ?? Array.from({ length: Math.floor(long * fps) }, (_, i) => i / fps);

async function open() {
  const page = await (await browser.newContext({ viewport: { width: Number(W), height: Number(H) } })).newPage();
  page.on('pageerror', (e) => errors.add(String(e.stack ?? e)));
  page.on('console', (m) => !/Clock/.test(m.text()) && (m.type() === 'error' || /shader|THREE/i.test(m.text())) && !/404/.test(m.text()) && errors.add(m.text().slice(0, 900)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=25&guns=1`);
  await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
  await page.evaluate(() => { document.querySelector('[data-action="solo"]').click(); });
  await page.waitForFunction(() => window.__game.net?.world?.dir?.stage === 'nearly', null, { timeout: 60000 });
  await page.evaluate((hud) => {
    const g = window.__game;
    g.renderer.setAnimationLoop(null);
    const p = g.net.world.players.get(g.net.myId);
    (p.c.role = 'groom'), (p.char = 'groom');
    if (!hud) document.head.append(Object.assign(document.createElement('style'), { textContent: '#hud>*:not(.crosshair):not(#hitmarker),.playtest-skip,#touch,[id*=skip]{display:none!important}body>div:not(#hud){visibility:hidden}' }));
  }, HUD);
  // (what he had on, off the disk: in the game it's been up since the scene before)
  await page.evaluate(() => { const g = window.__game; g.net.world.dir.t = 19, (g.time += 0.1), g.updatePlay(0.1), g.render(); });
  await page.waitForTimeout(1500);
  return page;
}
const shoot = async (page, n) => writeFileSync(join(dir, `${what}-${String(n).padStart(4, '0')}.png`), await page.screenshot());

if (what === 'dress') {
  const parts = Math.min(Number(PARTS), times.length);
  await Promise.all(Array.from({ length: parts }, async (_, k) => {
    const page = await open();
    for (let i = Math.floor((k * times.length) / parts); i < Math.floor(((k + 1) * times.length) / parts); i++) {
      // (the scene keeps a clock of its own, and only puts it right once it's a long way out: so it's told, or the film runs slow and then jumps)
      const was = await page.evaluate((T) => { const g = window.__game; const d = g.net.world.dir; const N = g.scenery.nearly; d.t = T; if (N) N.T = T - 1 / 60; g.time += 1 / 60, g.updatePlay(1 / 60), g.render(); return N.T; }, NEAR.end + 0.02 + times[i]);
      if (Math.abs(was - NEAR.end - 0.02 - times[i]) > 0.002) errors.add(`frame ${i} is at the wrong time`);
      await shoot(page, i);
    }
  }));
} else {
  const page = await open();
  await page.evaluate(() => {
    const g = window.__game;
    const W = g.net.world;
    W.dir.t = 999;
    const me = W.players.get(g.net.myId);
    me.c.invincible = true;
    for (let i = 0; i < 12; i++) (g.time += 1 / 30), g.updatePlay(1 / 30);
    Object.assign(me.m, { x: 0, y: 0, z: -186, vx: 0, vy: 0, vz: 0, g: 1 }), Object.assign(W.dir.dk, { act: 'in', hit: true, t: 3 });
    (g.yaw = 0), (g.pitch = -0.03);
    // (somebody who can shoot: on to the nearest, a burst, and on to the next; backing off from whatever's close)
    let [on, seen] = [0, 0];
    window.shots = [];
    let from = W.seq;
    window.heard = (t) => { for (const e of W.log) if (e.seq > from) (from = e.seq), (e.k === 'kill' || e.what === 'lost') && (window.ends ??= []).push([+t.toFixed(2), e.cause ?? e.what, e.kind]), e.what === 'shot' && window.shots.push([t, e.hit]); };
    const now = { f: 0, s: 0, atk: false };
    Object.defineProperty(g, 'active', { get: () => true, set() {} });
    g.sampleInput = (dt) => ({ sprint: false, aim: false, jump: false, use: false, sw: g.swapCount, sk: g.skipCount, yaw: g.yaw, pitch: g.pitch, dt, ...now });
    window.play = (dt, t) => {
      const h = W.horde;
      let best = null;
      for (let i = 0; i < h.used; i++) {
        if (!h.on[i] || h.kind[i] !== 24 || h.state[i] === 0 || (h.state[i] === 5 && h.id[i] !== on)) continue;
        const [dx, dz] = [h.x[i] - me.m.x, h.z[i] - me.m.z];
        const d = Math.hypot(dx, dz);
        const a = Math.atan2(-dx, -dz);
        const off = Math.abs(Math.atan2(Math.sin(a - g.yaw), Math.cos(a - g.yaw)));
        const s = d + 7 * off - (h.id[i] === on ? 14 : 0);
        if (!best || s < best.s) best = { s, d, a, off, id: h.id[i], i };
      }
      if (best && best.id !== on) (on = best.id), (seen = 0);
      seen += dt;
      const k = 1 - Math.exp(-13 * dt);
      if (best) {
        const da = Math.atan2(Math.sin(best.a - g.yaw), Math.cos(best.a - g.yaw));
        g.yaw += da * k + 0.0016 * Math.sin(t * 7), (g.pitch += (Math.atan2(h.y[best.i] + 1.04 - me.m.y - 1.6, best.d) - g.pitch) * k);
      }
      // (about the middle, side to side, back from whatever's close, and not into anything)
      const to = [3.4 * Math.sin(t * 0.75), best && best.d < 7 ? -184.5 : -188];
      const [vx, vz] = [to[0] - me.m.x, to[1] - me.m.z].map((v) => Math.max(-0.7, Math.min(0.7, v)));
      const [sin, cos] = [Math.sin(g.yaw), Math.cos(g.yaw)];
      const keys = { f: -vx * sin - vz * cos, s: vx * cos - vz * sin, atk: t > 1.15 && best && best.off < 0.16 && best.d < 26 && seen > 0.06 };
      Object.assign(now, keys);
    };
  });
  for (let i = 0; i < times.length; i++) {
    const from = i ? times[i - 1] : 0;
    await page.evaluate(([from, to]) => {
      const g = window.__game;
      const n = Math.max(1, Math.round((to - from) * 60));
      for (let k = 1; k <= n; k++) { const t = from + ((to - from) * k) / n; window.play(1 / 60, t), (g.time += 1 / 60), g.updatePlay(1 / 60), window.heard(t); }
      g.hud.setCinematic(false), g.render();
    }, [from, times[i]]);
    await shoot(page, i);
  }
}
if (what === 'shoot' && !list) {
  // what it sounds like: only the rifle, out of what the game makes it with (sidearm.js gunSounds)
  const { buildSync } = createRequire(import.meta.url)('esbuild');
  const code = buildSync({ stdin: { contents: "import { gunSounds } from './js/sidearm.js'; window.gunSounds = gunSounds;", resolveDir: root }, bundle: true, write: false, format: 'iife' }).outputFiles[0].text;
  const page = browser.contexts()[0].pages()[0];
  await page.evaluate(code);
  const raw = await page.evaluate(async (long) => {
    const c = new OfflineAudioContext(1, long * 48000, 48000);
    const all = window.gunSounds(c);
    const put = (n, t, l) => { const [s, g] = [c.createBufferSource(), c.createGain()]; (s.buffer = all[n][Math.floor(Math.random() * all[n].length)]), (g.gain.value = l), s.connect(g).connect(c.destination), s.start(t); };
    for (const [t, hit] of window.shots) put('shot', t, 0.42), hit > 0 && put(hit === 2 ? 'kill' : 'hit', t + 0.03, hit === 2 ? 0.5 : 0.28);
    const d = (await c.startRendering()).getChannelData(0);
    const o = new Uint8Array(Int16Array.from(d, (v) => Math.max(-1, Math.min(1, v)) * 32767).buffer);
    let out = '';
    for (let i = 0; i < o.length; i += 8192) out += String.fromCharCode(...o.subarray(i, i + 8192));
    return btoa(out);
  }, long);
  writeFileSync(join(dir, 'shoot.s16'), Buffer.from(raw, 'base64')); // (48 kHz, one channel)
}
if (what === 'shoot') console.log(await browser.contexts()[0].pages()[0].evaluate(() => { const w = window.__game.net.world; const by = {}; for (const [, c] of window.ends ?? []) by[c] = (by[c] ?? 0) + 1; return `${w.kills} dead (${JSON.stringify(by)}), ${w.horde.alive} left`; }));
console.log(times.length, 'frames');
for (const e of [...errors].slice(0, 8)) console.log('ERR', e);
await browser.close();
server.close();
