#!/usr/bin/env node
// Films of Jamal's transformation and his rifle (guns.js), out of the real game, a frame at a time: node scripts/film-guns.mjs <folder> <dress | shoot | combat | swarm> [fps, or a list of seconds]
//   WHO=dj: whose. RELOAD=3: R, that many seconds in. BUILT=1: dist/ is already built. PARTS=3: that many browsers at once, each its own bit of it (dress only; the fight's one after another). W, H: how big. HUD=1: with everything on the screen.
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
const { W = 1280, H = 720, PARTS = 3, LONG = 16, HUD, WHO = 'groom', RELOAD = 0 } = process.env;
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
const long = what === 'dress' ? DRESSING : what === 'combat' ? 11 : what === 'swarm' ? 15 : Number(LONG);
const times = list ?? Array.from({ length: Math.floor(long * fps) }, (_, i) => i / fps);

async function open() {
  const page = await (await browser.newContext({ viewport: { width: Number(W), height: Number(H) } })).newPage();
  page.on('pageerror', (e) => errors.add(String(e.stack ?? e)));
  page.on('console', (m) => !/Clock/.test(m.text()) && (m.type() === 'error' || /shader|THREE/i.test(m.text())) && !/404/.test(m.text()) && errors.add(m.text().slice(0, 900)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=25`);
  await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
  await page.evaluate(() => { document.querySelector('[data-action="solo"]').click(); });
  await page.waitForFunction(() => { const d = window.__game.net?.world?.dir; if (d?.stage === 'ambush') d.t = 99; return d?.stage === 'nearly'; }, null, { timeout: 60000 });
  await page.evaluate(([hud, who]) => {
    const g = window.__game;
    g.renderer.setAnimationLoop(null);
    const p = g.net.world.players.get(g.net.myId);
    (p.c.role = who), (p.char = who), g.combat && (g.combat.role = who);
    g.scenery.nearly?.given?.leave(); // (it had already picked somebody)
    if (!hud) document.head.append(Object.assign(document.createElement('style'), { textContent: '#hud>*:not(.crosshair):not(#hitmarker),.playtest-skip,#touch,[id*=skip]{display:none!important}body>div:not(#hud){visibility:hidden}' }));
  }, [HUD, WHO]);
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
  await page.evaluate(([RELOAD, ALL]) => {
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
    window.heard = (t) => { for (const e of W.log) if (e.seq > from) (from = e.seq), (e.k === 'kill' || e.what === 'lost') && (window.ends ??= []).push([+t.toFixed(2), e.cause ?? e.what, e.kind]); };
    const now = { f: 0, s: 0, atk: false };
    Object.defineProperty(g, 'active', { get: () => true, set() {} });
    g.sampleInput = (dt) => { const [y, p] = g.sidearm?.kicked ?? [0, 0]; return { sprint: false, aim: false, jump: false, use: false, sw: g.swapCount + (window.pressed ? 1 : 0), ml: g.castCount, sk: g.skipCount, yaw: g.yaw + y, pitch: g.pitch + p, dt, ...now }; };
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
      window.pressed = RELOAD > 0 && t > RELOAD; // (R)
      // (combat: from the hip, looking down it, loading it, and the three strikes; and then on)
      if (ALL) { const at = (a, b) => t > a && t < b; keys.atk = (at(1, 2.2) || at(2.6, 3.4) || t > 9) && keys.atk; window.pressed = t > 3.7; g.castCount = [5.9, 6.8, 7.7].filter((q) => t > q).length; if (t < 1 || at(5.6, 8.6)) keys.f = 0; }
      Object.assign(now, keys);
    };
  }, [Number(RELOAD), what === 'combat']);
  // (swarm: they get at you, but never quite kill you; then they're gone, and your shield comes back)
  if (what === 'swarm') await page.evaluate(() => {
    const g = window.__game, W = g.net.world, me = W.players.get(g.net.myId), was = window.play;
    me.c.invincible = false;
    window.play = (dt, t) => {
      was(dt, t);
      if (me.c.hp < me.c.maxHp * 0.3) me.c.invincible = true;
      if (t > 7) { const h = W.horde; for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === 24) (h.on[i] = 0), h.alive--; W.dir.dk.next = 9; }
    };
  });
  // (combat: with what it sounds like too, out of the real mix, on the film's own clock: combat.wav)
  if (what === 'combat' || what === 'swarm') {
    await page.waitForTimeout(500);
    await page.evaluate((long) => {
      const g = window.__game;
      const off = (window.off = new OfflineAudioContext(2, 48000 * long, 48000));
      window.clock = 0;
      const ctx = new Proxy(off, { get(t, k) { if (k === 'currentTime') return window.clock; if (k === 'state') return 'running'; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } });
      const [G, real] = [g.scenery.decks.guns, g.sound];
      (G.mix = null), (G.asking = false), (g.sound = { ctx, bed: off.destination }), G.listen(), (g.sound = real);
    }, long + 1);
    await page.waitForFunction(() => window.__game.scenery.decks.guns.mix);
  }
  for (let i = 0; i < times.length; i++) {
    const from = i ? times[i - 1] : 0;
    await page.evaluate(([from, to]) => {
      const g = window.__game;
      const n = Math.max(1, Math.round((to - from) * 60));
      for (let k = 1; k <= n; k++) { const t = from + ((to - from) * k) / n; (window.clock = t), window.play(1 / 60, t), (g.time += 1 / 60), g.updatePlay(1 / 60), window.heard(t); }
      g.hud.setCinematic(false), g.render();
    }, [from, times[i]]);
    await shoot(page, i);
  }
}
if (what === 'combat' || what === 'swarm') {
  const pcm = await browser.contexts()[0].pages()[0].evaluate(async () => {
    const b = await window.off.startRendering();
    const [l, r] = [b.getChannelData(0), b.getChannelData(1)];
    const o = new Int16Array(2 * l.length);
    l.forEach((v, i) => ((o[2 * i] = 32767 * Math.max(-1, Math.min(1, v))), (o[2 * i + 1] = 32767 * Math.max(-1, Math.min(1, r[i])))));
    let t = '';
    const u = new Uint8Array(o.buffer);
    for (let i = 0; i < u.length; i += 32768) t += String.fromCharCode(...u.subarray(i, i + 32768));
    return btoa(t);
  });
  const d = Buffer.from(pcm, 'base64');
  const h = Buffer.alloc(44);
  h.write('RIFF', 0), h.writeUInt32LE(36 + d.length, 4), h.write('WAVEfmt ', 8), h.writeUInt32LE(16, 16), h.writeUInt16LE(1, 20), h.writeUInt16LE(2, 22), h.writeUInt32LE(48000, 24), h.writeUInt32LE(192000, 28), h.writeUInt16LE(4, 32), h.writeUInt16LE(16, 34), h.write('data', 36), h.writeUInt32LE(d.length, 40);
  writeFileSync(join(dir, `${what}.wav`), Buffer.concat([h, d]));
}
if (what !== 'dress') console.log(await browser.contexts()[0].pages()[0].evaluate(() => { const w = window.__game.net.world; const by = {}; for (const [, c] of window.ends ?? []) by[c] = (by[c] ?? 0) + 1; return `${w.kills} dead (${JSON.stringify(by)}), ${w.horde.alive} left`; }));
console.log(times.length, 'frames');
for (const e of [...errors].slice(0, 8)) console.log('ERR', e);
await browser.close();
server.close();
