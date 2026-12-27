#!/usr/bin/env node
// Pictures of level 3's jumps, from inside the game, each from where you'd be stood: node scripts/stills-leaps.mjs <folder> [places, by name]    BUILT=1: dist/ is already built. TALL=1: a phone held upright
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';
import { layGarden } from '../js/garden.js';

const { chromium } = createRequire(import.meta.url)('playwright');
// [where your eyes are, what you're looking at, the clock everything moves by, s since the bang]
const PLACES = {
  // (in the airlock, before: the camera's its own. The last one's how far into it: level3.js LOCK)
  lock0: [[0, 1.6, 17.2], [0, 1.6, 8], 0.25, -1, 0, 0.25],
  lock1: [[0, 1.6, 17.2], [0, 1.6, 8], 0.7, -1, 0, 0.7],
  lock1b: [[0, 1.6, 17.2], [0, 1.6, 8], 1.2, -1, 0, 1.2],
  lock2: [[0, 1.6, 17.2], [0, 1.6, 8], 2.5, -1, 0, 2.5],
  lock3: [[0, 1.6, 17.2], [0, 1.6, 8], 4, -1, 0, 4],
  lock4: [[0, 1.6, 17.2], [0, 1.6, 8], 6, -1, 0, 6],
  lock4b: [[0, 1.6, 17.2], [0, 1.6, 8], 8, -1, 0, 8],
  lock4c: [[0, 1.6, 17.2], [0, 1.6, 8], 9.6, -1, 0, 9.6],
  lock4d: [[0, 1.6, 17.2], [0, 1.6, 8], 10.6, -1, 0, 10.6],
  lock5: [[0, 1.6, 17.2], [0, 1.6, 8], 14.5, -1, 0, 14.5],
  lock5a: [[0, 1.6, 17.2], [0, 1.6, 8], 18.8, -1, 0, 18.8],
  lock5b: [[0, 1.6, 17.2], [0, 1.6, 8], 20.6, -1, 0, 20.6],
  lock5c: [[0, 1.6, 17.2], [0, 1.6, 8], 21.4, -1, 0, 21.4],
  // (and once it's you: the last of it's s since somebody hit the switch)
  hall1: [[0, 1.6, 17.2], [-6, 1.9, 17.4], 26, -1],
  hall2: [[1.6, 1.6, 14.8], [-8, 1.8, 13], 31.2, -1],
  hall3: [[-1.6, 1.7, 17.9], [-8, 2.2, 17], 47.5, -1],
  door1: [[0.4, 1.6, 1], [0.5, 1.5, -4], 40, -1],
  door2: [[0.4, 1.6, 1], [0.5, 1.5, -4], 40, -1, 0, undefined, { ago: 99, open: 0.9 }],
  door3: [[0.4, 1.6, 1], [0.5, 1.5, -4], 40, -1, 0, undefined, { ago: 99, open: 3 }],
  pit3: [[1.6, -4.6, 6.5], [0, -3.4, 14], 40, -1],
  pit2: [[0.8, -4.6, 12.5], [0, -1.2, 3], 40, -1],
  pit: [[-0.6, 1.6, 15.2], [0.2, -0.4, 4], 40, -1],
  out: [[0.4, 1.6, 2.4], [0, 1.4, -6], 40, -1],
  back: [[0.3, 1.5, -5.6], [0, 1.6, 0], 40, -1],
  tear2: [[-7.3, -7.4, -44.4], [-7.9, -7.9, -50], 40, -1],
  tear4: [[-7.4, -44.4, -196.6], [0, -44.9, -195.6], 40, -1],
  tear7: [[149.9, -51.6, 8], [149.5, -52.2, 14], 40, -1],
  tear11: [[340.8, -84, -99], [346.8, -86.8, -98.2], 40, -1],
  tear4b: [[-8.6, -43.6, -199.4], [-3.6, -45, -195.4], 40, -1],
  tear2b: [[-6, -7.4, -45.6], [-8, -7.9, -48], 40, -1],
  tear2out: [[-7.4, -7.4, -63.6], [-7.9, -7.9, -59], 40, -1],
  tear6: [[142.6, -32.8, -200.6], [147, -33.6, -200], 40, -1],
  tear8: [[149, -52.4, 30.4], [149.6, -52.4, 24], 40, -1],
  tear10: [[281.8, -35.6, -109.4], [277, -36.2, -111], 40, -1],
  // (something going past, or into something, near you. The third one's when)
  fly1: [[4.2, 0.8, -25], 'near', 'before'],
  fly2: [[3.6, 0.8, -26], 'near', 'hit'],
  fly3: [[56, -44.4, -198], 'near', 'before'],
  fly4: [[2, -42.4, -166], 'near', 'hit'],
  fly5: [[147, -41.6, -84], 'near', 'before'],
  fly6: [[149, -52, 46], 'near', 'hit'],
  fly7: [[-6.3, -28.1, -140.4], 'near', 'before'],
  fly8: [[309, -35.4, -109.4], 'near', 'hit'],
  // (one of the ways through, that long after it's gone. The last thing: { ago, dogs: [x, y, z, yaw, state] of whoever's after you, fly: [x, y, z, how] of your friends })
  shut: [[-6, -44.2, -186.5], [-4.5, -44.9, -195.6], 40, -1, 3, undefined, { ago: -1 }],
  boom1: [[-6, -44.2, -186.5], [-4.5, -44.9, -195.6], 40, -1, 3, undefined, { ago: 0.25 }],
  boom2: [[-6, -44.2, -186.5], [-4.5, -44.9, -195.6], 40, -1, 3, undefined, { ago: 1.3 }],
  boom3: [[-6, -44.2, -186.5], [-4.5, -44.4, -195.6], 40, -1, 3, undefined, { ago: 2.4 }],
  boom4: [[150, -51.4, 3], [149.6, -52, 13], 40, -1, 6, undefined, { ago: 1.6 }],
  boom5: [[-7.8, -7.4, -52], [-7.8, -7.8, -60], 40, -1, 2, undefined, { ago: 0.9 }],
  come: [[-6, -44.4, -185], [-6, -45.6, -191], 40, -1, 3, undefined, { ago: 99, dogs: [[-5.2, -46, -189.6, 3.1, 3], [-7.2, -46, -191.5, 3.1, 2], [-8.1, -47.3, -188.6, -1.57, 0]] }],
  fly_: [[4, 1.4, -36], [1.5, 1.2, -42], 40, -1, 0, undefined, { ago: 99, fly: [[0.2, 0.3, -40.5, 'float'], [2.4, 1, -41.5, 'push'], [4.6, 0.2, -41, 'fall']] }],
  flyb: [[1.2, 1.6, -44.6], [1.6, 1.2, -41], 40, -1, 0, undefined, { ago: 99, fly: [[0.2, 0.3, -40.5, 'float'], [2.4, 1, -41.5, 'push'], [4.6, 0.2, -41, 'fall']] }],
  // (everybody's jets: their colours, their smoke, and every way they move)
  jets1: [[4, 1.8, -34], [1.5, 1.2, -42], 40, -1, 0, undefined, { ago: 99, fly: [[-1.6, 1.6, -41, 'across'], [1, 1.2, -41.5, 'push'], [3.4, 0.8, -41, 'float'], [5.6, 1.4, -42, 'cough']] }],
  jets2: [[1.2, 1.6, -46.6], [1.6, 1.2, -41], 40, -1, 0, undefined, { ago: 99, fly: [[-1.6, 1.6, -41, 'across'], [1, 1.2, -41.5, 'push'], [3.4, 0.8, -41, 'float'], [5.6, 1.4, -42, 'land']] }],
  jets3: [[0.4, 1.6, 2.4], [0, 1.2, -5], 40, -1, 0, undefined, { ago: 99, open: 3, fly: [[-1.4, 0, -1.6, 'land'], [0.2, 0.7, -2.4, 'tuck'], [1.8, 1.2, -3, 'push']] }],
  jets4: [[3.4, 1.2, -1.2], [0, 0.9, -1.2], 40, -1, 0, undefined, { ago: 99, fly: [[0.4, 0, 0.4, 'land'], [0.4, 0.2, -0.8, 'tuck'], [0.4, 0.5, -2.2, 'push']] }],
  jets5: [[8, 1.2, -40], [2, 1, -41], 40, -1, 0, undefined, { ago: 99, fly: [[2.6, 0.6, -38.8, 'fall'], [2.6, 0.6, -41, 'float'], [2.6, 0.4, -43, 'cough']] }],
  // (what shoves you: waiting, about to, and out)
  slab: [[148.5, -36.5, -162], [148.5, -38, -145], 6.2, -1],
  jaws2: [[148.5, -41.8, -113], [148.5, -37.5, -98], 5.72, -1],
  jaws3: [[148.5, -41.8, -113], [148.5, -37.5, -98], 5.82, -1],
  slab2: [[148.5, -36.5, -162], [148.5, -38, -145], 1.5, -1],
  slab3: [[150.5, -37.6, -156], [147, -39, -147], 6.2, -1],
  jaws: [[148.5, -41.8, -104], [148.5, -41.5, -98], 4.2, -1],
  ram1: [[-6.9, -7.4, -61.9], [-9, -7.9, -66], 1, -1],
  ram2: [[-6.9, -7.4, -61.9], [-9, -7.9, -66], 3.05, -1],
  ram3: [[-6.9, -7.4, -61.9], [-9, -7.9, -66], 3.75, -1],
  ram4: [[15.3, -44.4, -195.8], [21, -45, -195], 1.2, -1, 10],
  ram5: [[15.3, -44.4, -195.8], [21, -45, -195], 2.3, -1, 10],
  ram6: [[15.3, -44.4, -195.8], [21, -45, -195], 3, -1, 10],
  // (what goes off on the shafts: waiting, building up, about to, and after; and stood on it. They go at 6.6, and every 6 s)
  puff0: [[150.6, -42.2, -73.5], [155.4, -43.4, -66], 4, -1, 15],
  puff1: [[150.6, -42.2, -73.5], [155.4, -43.4, -66], 5.75, -1, 15],
  puff2: [[150.6, -42.2, -73.5], [155.4, -43.4, -66], 6.4, -1, 15],
  puff3: [[150.6, -42.2, -73.5], [155.4, -43.4, -66], 6.66, -1, 15],
  puff4: [[150.6, -42.2, -73.5], [155.4, -43.4, -66], 6.8, -1, 15],
  puff5: [[150.6, -42.2, -73.5], [155.4, -43.4, -66], 7.15, -1, 15],
  puffon1: [[154.6, -42.6, -66], [156.7, -43.3, -66], 6.3, -1, 15],
  puffon2: [[154.2, -42.6, -66], [156.7, -43.3, -66], 6.68, -1, 15],
  // (through the portal)
  world0: [[231.4, -30.4, -120], [242, -30.2, -120], 40, -1, 7, undefined, { ago: 99 }],
  world1: [[241.2, -30.4, -120], [254, -27, -120.4], 40, -1, 7, undefined, { ago: 99 }],
  world2: [[246.4, -30.4, -125], [254.4, -26.4, -119.2], 44, -1, 7, undefined, { ago: 99 }],
  // (the leap of faith: from the ledge; on the way down; nearly there; and down on it)
  faith1: [[311.5, -35.4, -110], [345.8, -76, -98.4], 46, -1, 8, undefined, { ago: -1 }],
  // (the module, from off to the side: all of it)
  tower: [[322, -58, -66], [356, -64, -98], 46, -1, 8, undefined, { ago: -1 }],
  room: [[350, -86.2, -98.2], [364, -86.6, -97], 46, -1, 8, undefined, { ago: 99 }],
  faith0: [[281, -35.4, -110], [300, -40, -112], 46, -1, 8, undefined, { ago: -1 }],
  faith2: [[320, -50, -106], [345.8, -80, -98.4], 40, -1, 8, undefined, { ago: -1 }],
  faith3: [[336.8, -72, -101], [345.8, -84, -98.4], 40, -1, 8, undefined, { ago: 0.9 }],
  faith4: [[338.8, -83.4, -101.5], [346.2, -87, -98], 40, -1, 8, undefined, { ago: -1 }],
  faith5: [[341.7, -86.4, -98.9], [346.2, -86.5, -98.2], 40, -1, 8, undefined, { ago: 0.75 }],
  faith6: [[341.7, -86.4, -98.9], [346.2, -86.5, -98.2], 40, -1, 8, undefined, { ago: 99 }],
  rocket: [[3.7, 0.8, -24], [-3, 1, 3], 3, -1],
  hall: [[3.6, 0.8, -20], [-7.6, -8, -42], 3, -1],
  leap: [[6.1, -19.4, -113.1], [-2.2, -27.5, -130.5], 3, -1],
  machine: [[149.2, -32.8, -177.2], [149.6, -36.6, -160], 3.2, -1],
  checkpoint: [[3.5, 0.5, -16.6], [3.8, -0.3, -19], 3, -1, 1],
  narrow: [[23.6, -44.4, -195.6], [27.4, -45.4, -195.5], 3, -1, 3],
  start: [[0, 1.6, 2], [0, 1.4, -8], 3, -1],
  behind: [[0, 1.6, -1], [0, 1.2, 9], 3, -1],
  corridor: [[-7.8, -7.4, -43], [-7.8, -7.8, -60], 3, -1],
  blocks: [[-7.8, -7.4, -61.5], [-6, -8.4, -78], 3.4, -1],
  squeeze: [[-3, -44.4, -195.6], [20, -44.8, -196], 3.2, -1],
  lift: [[89.6, -45.4, -211.6], [104, -44, -200], 3, -1],
  // (the two little ledges: from where you jump, from nearer, and stood on them)
  thin1: [[-6.3, -28.1, -140.8], [5.95, -44, -163], 3, -1],
  thin2: [[-3, -39.5, -156], [6, -46, -165], 3, -1],
  thin3: [[5.95, -42.4, -161.6], [6.6, -45, -166], 3, -1],
  tiny1: [[104.4, -32.4, -200.5], [118, -34.2, -209.4], 3, -1],
  tiny2: [[111, -31, -204], [118, -36, -210], 3, -1],
  tiny3: [[117.5, -32.4, -208.7], [118.2, -35, -212], 3, -1],
  shafts: [[149, -42, -85], [149.5, -40, -40], 3, -1],
  tiny: [[146, -41.2, -14.6], [149.6, -52, 12], 3, -1],
  portals: [[149.5, -53, 41], [149.5, -54, 62], 3, -1],
  garden: [[243, -30.4, -120], [262, -31, -114], 3, -1],
  faith: [[311.6, -35.4, -110], [346.8, -86, -98], 3, -1],
  staging: [[352.8, -86.4, -100], [370.8, -86.8, -98], 3, -1],
  den: [[230, -30.4, 60], [235, -31, 60], 3, -1],
  bang: [[6.1, -42.4, -167.6], [6.6, -43.2, -186], 3, 0.85],
};
// (what's through the portal is new every go, garden.js: these are three of them. a: from the pool, towards the way in; b: at it; c: over the hole; d: from the air; e: at the bottom)
for (const g of [11, 12, 13]) {
  const { at: [x, z], gap, way, path } = layGarden(g);
  const [px, pz] = path.at(-2);
  const [dx, dz] = path.at(-1);
  const more = { ago: 99, g };
  const put = (k, eye, to) => (PLACES[`g${g}${k}`] = [eye, to, 50, -1, 7, undefined, more]);
  put('a', [px + (254 - px) * 0.3, -30.4, pz + (-120 - pz) * 0.3], [dx, -31, dz]), put('b', [dx - gap.n[0] * 0.6, -30.4, dz - gap.n[1] * 0.6], [way[0] + gap.n[0], -31, way[1] + gap.n[1]]);
  put('c', [way[0], -30.4, way[1]], [x, -32.1, z]), put('d', [254, -12, -119], [x + (254 - x) * 0.3, -32, z + (-120 - z) * 0.3]), put('e', [x, -35.4, z], [x + 0.2, -35.8, -110.9 + (Math.abs(z + 110.9) < 1 ? 0 : 0.01)]);
}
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
{
  const page = await (await browser.newContext({ viewport: process.env.TALL ? { width: 390, height: 844 } : { width: 1280, height: 720 } })).newPage();
  page.on('response', (r) => r.status() === 404 && errors.push('missing: ' + new URL(r.url()).pathname));
  page.on('pageerror', (e) => errors.push(String(e.stack ?? e)));
  page.on('console', (m) => !/Clock/.test(m.text()) && (m.type() === 'error' || /shader|THREE/i.test(m.text())) && errors.push(m.text().slice(0, 1500)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=24`);
  await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
  await page.evaluate(() => {
    document.querySelector('[data-action="solo"]').click();
  });
  await page.evaluate(() => { const b = window.__game.bots; for (const c of ['maid', 'bestman', 'mother', 'dj', 'flower']) b?.add(c); });
  await page.waitForFunction(() => window.__game.net?.world?.dir.t > 0.5, null, { timeout: 20000 });
  await page.evaluate(() => window.__game.renderer.setAnimationLoop(null));
  for (const name of names.split(',')) {
    const [eye, to, T, bang, was = 0, lock, more] = PLACES[name];
    const at = more ? was : [0, 0, 1, 1, 1, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 6, 6, 7, 7, 7, 8, 8, 9][was]; // (there were 23 of them)
    const [shot, calls] = await page.evaluate(([eye, to, T, bang, at, lock, more]) => {
      const g = window.__game;
      if (to === 'near') {
        // when the nearest thing to here is just about to, or just has
        const F = g.scenery.leaps.flybys;
        const when = T === 'hit' ? 0.55 : -0.9;
        let best = null;
        for (let t = 30; t < 160; t += 0.2) F.places.forEach((o, k) => { const e = F.now(o, k, t); const p = F.path(e.f, Math.min(e.t, 6.59), e.f.p.clone()); const d = Math.hypot(p.x - eye[0], p.y - eye[1], p.z - eye[2]); if (Math.abs(e.t - 6.59 - when) < 0.11 && e.f.hits === (T === 'hit') | T !== 'hit' && (!best || d < best.d)) best = { d, t, p: p.toArray() }; });
        (T = best.t), (to = best.p), (bang = -1);
        const up = Math.hypot(to[0] - eye[0], to[2] - eye[2]);
        to[1] = eye[1] + Math.max(-up * 0.7, Math.min(up * 0.55, to[1] - eye[1])); // (you wouldn't be looking straight up)
      }
      document.body.classList.remove('menu');
      const view = g.net.entities();
      const d = { ...view['d:0'], t: T, lp: { ...view['d:0'].lp, T, ...(more?.g ? { g: more.g } : {}), h: more?.open ? T - more.open : undefined, r: g.scenery.leaps.rends.list.map((o, i, l) => { const far = (q) => Math.hypot(q.at[0] - to[0], q.at[1] - to[1], q.at[2] - to[2]); const it = l.every((q) => far(q) >= far(o)); return it && more ? (more.ago < 0 ? 0 : T - more.ago) : T - 99; }), k: lock === undefined ? undefined : 1 } };
      if (lock === undefined) g.hud.setCinematic(false), document.body.classList.remove('filming');
      g.leaper = null;
      g.time = 5 + T;
      g.camera.position.set(...eye), g.camera.lookAt(...to), g.camera.updateMatrixWorld();
      const L = g.scenery.leaps;
      (L.T = undefined), (L.bangAt = bang);
      L.points.reach(at, true);
      const CULTIST = 22;
      g.dogs.clear(), (more?.dogs ?? []).forEach(([x, y, z, yaw, state], i) => g.dogs.set(9000 + i, { x, y, z, yaw, state, kind: CULTIST, flash: 0, rear: state === 3 ? 1 : 0 }));
      for (const [id, o] of [...g.remote]) if (id.startsWith('pal')) g.removeAvatar(o), g.remote.delete(id);
      (more?.fly ?? []).forEach(([x, y, z, how], i) => { const o = g.createAvatar(['bestman', 'maid', 'dj', 'ring'][i]); o.group.position.set(x, y, z), (o.group.rotation.y = 0.6), g.remote.set('pal' + i, o), (g.lastView ??= {}), (g.lastView['pal' + i] = { lp: 1, g: 0, x, y, z, ju: 0, fl: 0, bu: 0 }), (o.speed = 5); });
      for (let n = 0; n < 2; n++) g.scenery.update(d, 0, 5 + T);
      // (the last second and a half of it: how each of them got to where they are)
      for (let n = 50; n >= 0 && more?.fly; n--) {
        const ago = n * 0.03;
        more.fly.forEach(([x, y, z, how], i) => {
          const o = g.remote.get('pal' + i);
          if (!o.flyer) return void (n || console.error('THREE: no flyer'));
          const m = g.lastView['pal' + i];
          const v = { float: [-1, 0.4, -4.5], across: [-4.5, 0.5, -1.5], cough: [1, -0.8, -4.5], push: [-1, 4, -3], tuck: [-1, 4, -3], fall: [0, -14, -1], land: [0, -9, -2] }[how];
          const kick = { push: 0.27, tuck: 0.06 }[how];
          const down = how === 'land' && ago < 0.07;
          o.group.position.set(x - v[0] * (down ? 0 : ago), down ? y : y - v[1] * ago, z - v[2] * (down ? 0 : ago));
          Object.assign(m, { g: down ? 1 : 0, ju: kick === undefined || ago <= kick ? 1 : 0, fl: ['float', 'across', 'cough'].includes(how) ? 1 : 0 });
          o.flyer.update(m, 0.03, 5 + T - ago, how === 'cough' ? 0.05 : 0.8, g.camera.position), o.figure.update(0.03), o.group.updateMatrixWorld(true);
        });
        L.stream.update(0.03);
      }
      if (lock !== undefined) for (let n = 0; n < 3; n++) (g.camera.fov = 80), g.camera.position.set(...eye), g.camera.up.set(0, 1, 0), g.camera.lookAt(...to), g.scenery.film(d), n < 2 && g.scenery.update(d, 0.02, 5 + T);
      else g.camera.fov = 80;
      g.camera.updateProjectionMatrix();
      g.updateAir(d, 9);
      g.renderer.info.autoReset = false;
      g.renderer.info.reset(), g.renderer.render(g.scene, g.camera);
      const calls = [g.renderer.info.render.calls, g.renderer.info.render.triangles];
      g.renderer.info.autoReset = true;
      g.render();
      return [g.renderer.domElement.toDataURL('image/png'), calls];
    }, [eye, to, T, bang, at, lock, more]);
    writeFileSync(join(dir, `${name}.png`), Buffer.from(shot.split(',')[1], 'base64'));
    console.log(name, calls.join(' draws, '), 'triangles');
  }
  await page.close();
}
for (const e of [...new Set(errors)].slice(0, 6)) console.log('ERR', e);
await browser.close();
server.close();
