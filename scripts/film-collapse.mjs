#!/usr/bin/env node
// How the cult die (js/implode.js), frame by frame in a browser, to look at: hitting one on level 3's jumps, and then each kind of them.
//   node scripts/film-collapse.mjs <folder> [play,slow,runner,kneeler,bearer...]    BUILT=1: dist/ is already built. FPS=30
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const [dir = 'collapse', what = 'play,slow,runner,kneeler,bearer,chorister,watcher,carver,starer,choirmaster'] = process.argv.slice(2);
mkdirSync(dir, { recursive: true });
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
const FPS = Number(process.env.FPS ?? 30);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e.stack ?? e)));
page.on('console', (m) => (m.type() === 'error' || /shader|THREE/i.test(m.text())) && errors.push(m.text().slice(0, 1500)));
await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=24`);
await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
await page.evaluate(() => document.querySelector('[data-action="solo"]').click());
await page.waitForFunction(() => window.__game.net?.world?.dir.t > 0.5, null, { timeout: 30000 });
// (from here on it only moves when it's told to)
await page.evaluate(() => {
  const g = window.__game;
  g.renderer.setAnimationLoop(null);
  g.clock.getDelta = () => window.__dt;
  window.__dt = 1 / 30;
  g.active = true;
  g.net.world.dir.t = 21.4;
  for (let n = 0; n < 400 && (n < 60 || g.net.world.dir.lv.lock); n++) (g.active = true), g.updatePlay(1 / 30), (g.time += 1 / 30);
});
let n = 0;
const marks = [];
for (const name of what.split(',')) {
  const real = ['play', 'slow', 'side'].includes(name);
  const from = n;
  let hit = null;
  if (real) {
    // on a ledge, till one of them's up and on its way
    await page.evaluate(() => {
      const g = window.__game;
      const w = g.net.world;
      const p = w.players.get(g.net.myId);
      const m = { x: -6, y: -46, z: -185, vx: 0, vy: 0, vz: 0, g: 1 };
      Object.assign(p.m, m), (p.lv.rail = 3), (p.c.hp = p.c.maxHp);
      window.__step = (dt) => {
        window.__dt = dt, (g.active = true);
        const d = [...g.dogs.values()].filter((q) => q.kind === 22).sort((a, b) => Math.hypot(a.x - g.pos.x, a.z - g.pos.z) - Math.hypot(b.x - g.pos.x, b.z - g.pos.z))[0];
        if (d) { const to = Math.atan2(-(d.x - g.pos.x), -(d.z - g.pos.z)); g.yaw += Math.atan2(Math.sin(to - g.yaw), Math.cos(to - g.yaw)) * 0.25, (g.pitch += (-0.3 - g.pitch) * 0.2); }
        g.frame();
        return d ? { far: Math.hypot(d.x - g.pos.x, d.z - g.pos.z), state: d.state } : null;
      };
      p.lv.out = 0;
      for (let i = 0; i < 1500; i++) { Object.assign(p.m, m); g.active = true; g.updatePlay(1 / 30), (g.time += 1 / 30); if ([...g.dogs.values()].some((q) => q.kind === 22)) break; }
    });
  }
  const end = real ? 380 : 0;
  const shots = real ? end : Math.round((3 + (/carver|starer|choirmaster/.test(name) ? 0.7 : 0)) * FPS);
  for (let i = 0; i < shots; i++) {
    const r = await page.evaluate(([name, i, FPS, hit, real]) => {
      const g = window.__game;
      const L = g.scenery.leaps;
      const w = g.net.world;
      if (real) {
        const slow = name !== 'play' && hit !== null ? 0.25 : 1;
        const s = window.__step(slow / FPS);
        const j = [...w.horde.on].findIndex((v, k) => v && w.horde.kind[k] === 22);
        if (s && !hit && s.far < 2.9 && i > 8) {
          w.players.get(g.net.myId).c.hp = 100;
          return { hit: true, j, shot: g.renderer.domElement.toDataURL('image/png') };
        }
        const over = hit !== null && i - hit > (name === 'play' ? 2.5 : 2.2 * 4) * FPS;
        if (name === 'side') {
          // (from the side: where it happened)
          const o = L.ends.all.find((q) => q.on);
          if (o) window.__at = o.at.clone();
          if (window.__at) { g.camera.position.set(window.__at.x + 2.6, window.__at.y + 0.7, window.__at.z + 1.6), g.camera.lookAt(window.__at), g.weapon && (g.weapon.visible = false), g.render(); }
        }
        return { over, shot: g.renderer.domElement.toDataURL('image/png') };
      }
      // each kind of them, stood on its own out in front of the station
      const T = 40 + i / FPS;
      if (!i) {
        document.body.classList.remove('menu');
        const d = (window.__d = { ...g.net.entities()['d:0'] });
        g.dogs.clear();
        window.__spec = { runner: [1.2, 0.2], kneeler: [1.2, 0.4], bearer: [1.15, 0], chorister: [1.15, 0], watcher: [1.1, 1.3], carver: [1, 0], starer: [1, 0], choirmaster: [1, 0] }[name];
        window.__pose = null;
        L.hull.visible = true;
      }
      const [size, lift] = window.__spec;
      const E = L.ends;
      const S = E.shape(name);
      const Vec = g.camera.position.constructor;
      const Mat = g.camera.matrixWorld.constructor;
      const base = new Vec(-7, -46, -190.5);
      const yaw = 0.45;
      const pose = new Mat().makeRotationY(yaw).scale(new Vec(size, size, size)).setPosition(base.x, base.y + lift, base.z);
      const mid = S.mid.clone().applyMatrix4(pose);
      const back = S.far * size * 2.5 + 0.6;
      const dir = new Vec(-0.12, 0.12, 1).normalize();
      g.camera.position.copy(mid).addScaledVector(dir, back), g.camera.lookAt(mid), (g.camera.fov = 60), g.camera.updateProjectionMatrix(), g.camera.updateMatrixWorld();
      (g.time = T), (L.T = undefined), (g.leaper = null);
      const before = 0.7;
      const t = i / FPS;
      for (const q of E.all) if (q.kind === name && window.__spec.o === q) q.on = false;
      window.__spec.o = null;
      g.dogs.clear();
      g.scenery.update({ ...window.__d, t: T, lp: { ...window.__d.lp, T, k: undefined, r: L.rends.list.map(() => T - 99) } }, 0, T);
      E.cult.time.value = T;
      const o = E.go(name, pose, { gait: name === 'runner' ? 0.3 : 0, id: 0.37, v: new Vec(0.3, 0.3, -2.4 * Math.sqrt(size * S.far)), at: Math.max(0, t - before) });
      o.u.froze.value = 40;
      window.__spec.o = o;
      L.endLamps[0].k = t < before ? 0 : o.k, L.endLamps[0].p.copy(o.at);
      if (g.weapon) g.weapon.visible = false;
      g.fpOn = false;
      g.updateAir({ st: 'leaps' }, 9);
      g.mode = 'film', g.render(), (g.mode = 'play');
      return { slow: o.slow, shot: g.renderer.domElement.toDataURL('image/png') };
    }, [name, i, FPS, hit, real]);
    writeFileSync(join(dir, `${String(n++).padStart(5, '0')}.png`), Buffer.from(r.shot.split(',')[1], 'base64'));
    if (!real && i === 0) marks.push({ name, hit: (from + 0.7 * FPS) / FPS, slow: r.slow });
    if (r.hit) {
      hit = i;
      marks.push({ name, hit: n / FPS, slow: name === 'play' ? 1 : 4 });
      // (a heavy swing of your own)
      await page.evaluate((j) => {
        const g = window.__game;
        g.net.world.horde.hp[j] = 1;
        g.mouseDown = true;
      }, r.j);
    }
    if (hit !== null && i === hit + 3) await page.evaluate(() => (window.__game.mouseDown = false));
    if (r.over) break;
  }
  marks.at(-1) && Object.assign(marks.at(-1), { from: from / FPS, to: n / FPS });
  console.log(name, from, 'to', n, hit === null ? '' : `hit at ${from + hit}`);
}
writeFileSync(join(dir, 'marks.json'), JSON.stringify(marks));
for (const e of [...new Set(errors)].slice(0, 8)) console.log('ERR', e);
await browser.close();
server.close();
