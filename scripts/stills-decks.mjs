#!/usr/bin/env node
// Pictures of level 3's decks, from inside the game while it's being played: node scripts/stills-decks.mjs <folder> [places, by name]    BUILT=1: dist/ is already built. TALL=1: a phone
// held upright. Says about any errors in the page, too. Each place: [which checkpoint, where you are, what you're looking at, what's done to the game first, s to let it run]
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const up = (what, more = '') => `V.act = 'in'; V.hit = true; w.tick(3); const L = V.lords.find((o) => o.what === '${what}'); if (L) Object.assign(L, { up: true, do: 'walk', t: 0, grab: 99 }); ${more}`;
const PLACES = {
  room: [25, [0, 0, -77.4], [0, 1.6, -94], '', 0.3],
  same: [25, [-1.8, 0, -79.9], [0.2, 1.2, -97.9], '', 0.3], // (as stills-leaps.mjs staging)
  behind: [25, [0, 0, -91.5], [0, 1.6, -76], '', 0.3],
  out: [25, [0, 0, -82], [0, 1.4, -100], '', 3],
  shell: [25, [2, 0, -120], [0, 6, -90], '', 0.3],
  way: [25, [0, 0, -96], [0, 1.4, -120], '', 1.5],
  deck1: [25, [2, 0, -107.5], [0, 1, -124], '', 1.5],
  crowd: [25, [0, 0, -112], [0, 0.8, -124], 'V.hit = true;', 1.6],
  bearer: [25, [3, 0, -113], [0, 1, -122], `V.act = 'in'; V.hit = true; w.tick(3); w.bearer(1, -117.5);`, 0.5],
  knife: [25, [2, 0, -114], [0, 1, -121], up('carver', `V.knife = { x: 0.6, z: -118, left: 18 }; w.at(L, -1, -122.5);`), 0.5],
  held: [25, [2.4, 0, -117], [0, 2, -122], up('carver', `V.knife = { by: w.me, left: 18 }; w.at(L, 0, -122); L.cuts = 1;`), 0.4],
  deck2: [26, [1, 0, -143.5], [0, 1.4, -160], '', 1.5],
  choir: [26, [0, 0, -150], [0, 1.4, -160], `V.act = 'in'; V.hit = true; w.clear(); w.tick(6.4);`, 0.3],
  starer: [26, [0, 0, -155], [0, 2.4, -162], up('starer', `w.clear(); w.at(L, 0, -161); L.look = w.me; L.gaze = 7;`), 0.3],
  back: [26, [1.2, 0, -166], [0, 2.4, -160], up('starer', `w.clear(); w.at(L, 0, -161); L.look = w.bot; L.gaze = 7; w.put(w.bot, 0, -155);`), 0.3],
  deck3: [27, [0, 0, -183.5], [0, 2.6, -206], '', 1.5],
  vurst: [27, [-8, 0, -193], [-12, 2.6, -201], up('carver', `V.knife = { by: w.bot, left: 18 }; w.at(L, -12, -200); w.put(w.bot, -9, -198);`), 0.4],
  futlong: [27, [0, 0, -196], [0, 3.4, -204], up('starer', `w.at(L, 0, -203); L.look = w.me; L.gaze = 11;`), 0.3],
  ghrill: [27, [11, 0, -189], [12.5, 2.4, -202], up('master', `w.tick(5.2);`), 0.2],
  // (the last deck's one big fight: finale.js)
  battle: [27, [0, 0, -186], [0, 1.8, -205], `V.act = 'in'; V.hit = true; w.tick(2); V.t = 57; V.singIn = V.watchIn = 0; w.tick(4); V.bossIn = 0; w.tick(2.5);`, 0.3],
  ledge: [27, [-9, 0, -199], [-17.5, 3.2, -207.6], `V.act = 'in'; V.hit = true; w.tick(2); V.t = 31; V.singIn = 0; w.tick(4); w.clear();`, 0.3],
  watchers: [27, [3, 0, -192], [-2, 1.6, -203], `V.act = 'in'; V.hit = true; w.tick(2); V.t = 61; V.watchIn = 0; w.tick(7); w.clear();`, 0.3],
  nook: [27, [-18.4, 0, -193.6], [-10, 2, -200], `V.act = 'in'; V.hit = true; w.tick(2); w.clear();`, 0.3],
  hold: [27, [0, 0, -211.5], [4, 1.2, -196], `V.lords.forEach((L) => (L.dead = true)); w.clear(); V.act = 'altar'; V.t = 0; w.put(w.me, 0, -212.8); w.tick(0.5); w.put(w.me, 0, -211.5); w.tick(6);`, 0.3],
  cake: [27, [0, 0, -187], [0, 12, -206], up('master', `V.cake = 4.4;`), 0.3],
  altar: [27, [0, 0, -208], [0, 1.6, -216], `V.lords.forEach((L) => (L.dead = true)); w.clear(); V.act = 'altar'; V.t = 0;`, 0.6],
  on: [27, [0, 0, -212.8], [0, 1.6, -216], `V.lords.forEach((L) => (L.dead = true)); w.clear(); V.act = 'altar'; V.t = 0; w.put(w.me, 0, -212.8);`, 3],
  turned: [27, [0, 0, -211], [6, 1, -190], `V.lords.forEach((L) => (L.dead = true)); w.clear(); V.act = 'altar'; V.t = 0; w.put(w.me, 0, -212.8); w.tick(6);`, 0.4],
};
const [dir = 'stills', names = Object.keys(PLACES).join()] = process.argv.slice(2);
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
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errors = [];
const groups = Map.groupBy(names.split(','), (n) => PLACES[n][0]);
await Promise.all([...groups].map(async ([cp, list]) => {
  const page = await (await browser.newContext({ viewport: process.env.TALL ? { width: 390, height: 844 } : { width: 1280, height: 720 } })).newPage();
  page.on('response', (r) => r.status() === 404 && errors.push('missing: ' + new URL(r.url()).pathname));
  page.on('pageerror', (e) => errors.push(String(e.stack ?? e)));
  page.on('console', (m) => !/Clock/.test(m.text()) && (m.type() === 'error' || /shader|THREE/i.test(m.text())) && errors.push(m.text().slice(0, 900)));
  for (const name of list) {
    const [, at, to, prep, run] = PLACES[name];
    await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=${cp}`);
    await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
    await page.evaluate(() => { document.querySelector('[data-action="solo"]').click(); });
    await page.evaluate(() => { const b = window.__game.bots; for (const c of ['maid', 'bestman', 'dj']) b?.add(c); });
    await page.waitForFunction(() => { const d = window.__game.net?.world?.dir; if (d?.stage === 'nearly') d.t = 99; return d?.dk?.t > 0.2; }, null, { timeout: 60000 });
    await page.evaluate(([at, to, prep, run]) => {
      const g = window.__game;
      const W = g.net.world;
      g.renderer.setAnimationLoop(null);
      const me = W.players.get(g.net.myId);
      const face = () => { const [dx, dz] = [to[0] - at[0], to[2] - at[2]]; (g.yaw = Math.atan2(-dx, -dz)), (g.pitch = Math.atan2(to[1] - 1.6, Math.hypot(dx, dz))); };
      const put = (id, x, z) => Object.assign(W.players.get(id).m, { x, y: 0, z, vx: 0, vy: 0, vz: 0, g: 1 });
      const h = W.horde;
      const idx = (id) => [...h.id].findIndex((v, i) => v === id && h.on[i]);
      put(g.net.myId, at[0], at[2]), face();
      me.c.invincible = true;
      const V = W.dir.dk;
      // (the game's own clock, a thirtieth at a time, whatever this machine can manage)
      const step = (s, mine) => { for (let t = 0; t < s; t += 1 / 30) { if (mine && !(V.act === 'on')) put(g.net.myId, me.m.x, me.m.z); face(); g.time += 1 / 30; g.updatePlay(1 / 30); } };
      const w = {
        me: g.net.myId, bot: [...W.players.keys()].find((id) => id !== g.net.myId), put,
        tick: (s) => step(s),
        at: (L, x, z) => { const i = idx(L.id); (h.x[i] = x), (h.z[i] = z); },
        clear: () => { for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === 24) (h.on[i] = 0), h.alive--; },
        bearer: (x, z) => { const i = [...h.kind].findIndex((k, n) => k === 24 && h.on[n]); (h.kind[i] = 25), (h.x[i] = x), (h.z[i] = z), (h.hp[i] = 200); },
      };
      new Function('V', 'w', prep)(V, w);
      put(g.net.myId, at[0], at[2]);
      step(run, true);
      g.hud.setCinematic(false), g.render();
    }, [at, to, prep, run]);
    await page.screenshot({ path: join(dir, `${name}.png`) });
    console.log(name);
  }
  await page.close();
}));
for (const e of [...new Set(errors)].slice(0, 8)) console.log('ERR', e);
await browser.close();
server.close();
