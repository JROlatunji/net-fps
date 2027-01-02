#!/usr/bin/env node
// Level 3's opening scene (js/level3.js, js/opening.js): on the host, line by line; and in a browser, played from the menu to the end and again.
// NODE_PATH as for test-m1.mjs. SIM=1: only the first part. BUILT=1: dist/ is already built
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';
import { CHANT, OPEN, OPEN_NOISES, OPEN_SAYS, STATION, chantAt } from '../js/level3.js';
import { BEEHIVE } from '../js/beehiveplan.js';
import { LINES, lineTime } from '../js/grace.js';
import { MAP } from '../js/level1.js';
import { PLAYER_IDS } from '../js/cast.js';
import { addPlayer, applyInput, createWorld, replay, tickWorld, worldEntities } from '../js/sim.js';

let bad = 0;
const check = (name, ok, detail = '') => {
  if (!ok) bad++;
  console.log(`${ok ? 'ok ' : 'BAD'} ${name}${detail ? `  (${detail})` : ''}`);
};
const input = (o = {}) => ({ f: 1, s: 0, yaw: 0, pitch: 0, sprint: false, aim: false, jump: false, dt: 1 / 60, atk: true, sw: 0, use: false, sk: 0, ...o });
{
  const w = createWorld({ seed: 3, map: STATION });
  addPlayer(w, 'a', undefined, 'groom');
  addPlayer(w, 'b', undefined, 'maid');
  check('it starts on level 3, in the scene', MAP.seed === STATION && w.dir.stage === 'space');
  const seen = new Map();
  let t = 0;
  const run = (until) => {
    for (; !until() && t < 120; t += 1 / 30) {
      for (const id of ['a', 'b']) applyInput(w, id, input()), applyInput(w, id, input());
      tickWorld(w, 1 / 30);
      for (const e of w.log) if (!seen.has(e.seq)) seen.set(e.seq, { ...e, at: t });
    }
  };
  run(() => w.dir.t > 5);
  const at = { ...w.players.get('a').m };
  run(() => w.dir.stage !== 'space' || w.dir.t > OPEN.end - 0.2);
  check('nobody goes anywhere while it is on', w.dir.stage === 'space' && Math.hypot(at.x - w.players.get('a').m.x, at.z - w.players.get('a').m.z) < 0.01);
  run(() => w.dir.stage !== 'space');
  const all = [...seen.values()];
  const said = all.filter((e) => e.k === 'say');
  check('every line is said, once and in order', said.map((e) => e.id).join() === OPEN_SAYS.map(([, id]) => id).join(), said.map((e) => e.id).join(' '));
  check('and when it should be', said.every((e, n) => Math.abs(e.at - OPEN_SAYS[n][0]) < 0.2));
  const over = OPEN_SAYS.filter(([s, id], n) => OPEN_SAYS[n + 1] && s + lineTime(id) > OPEN_SAYS[n + 1][0]);
  check('nobody talks over anybody', !over.length, over.join(' | '));
  check('the chant comes in, is loudest as it goes over, and stops dead', chantAt(CHANT.from - 1) === 0 && chantAt(OPEN.above) > 0.9 && chantAt(CHANT.stop - 0.1) > 0.7 && chantAt(CHANT.stop + 0.1) === 0);
  check('they all exist', OPEN_SAYS.every(([, id]) => LINES[id]));
  check('every noise is made', all.filter((e) => e.k === 'space').length === OPEN_NOISES.length);
  check('then it is over, and on to the jumps', w.dir.stage === 'leaps' && Math.abs(t - OPEN.end) < 0.3, `${t.toFixed(1)} s`);
  Object.assign(w.dir, { stage: 'demo', t: 0 }); // (the jumps are test-leaps.mjs's)
  run(() => w.dir.card?.at >= 0);
  check('level 4’s start behind the card, not the lab', MAP.seed === BEEHIVE);
  replay(w);
  check('and on to it', MAP.seed === BEEHIVE && w.dir.stage === 'descent' && w.dir.t < 0.1);
  const w2 = createWorld({ seed: 3, map: STATION });
  addPlayer(w2, 'a', undefined, 'groom');
  w2.skipNow = true;
  tickWorld(w2, 1 / 30);
  check('skipping it goes to the jumps', w2.dir.stage === 'leaps');
  check('it all goes out to everybody', worldEntities(w2)['d:0'].map === STATION);
}
if (!process.env.SIM) {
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
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  await Promise.all([['a laptop', { viewport: { width: 960, height: 540 } }], ['a phone', devices['iPhone 13 landscape']]].map(async ([name, context]) => {
    const page = await (await browser.newContext({ ...context, deviceScaleFactor: 1 })).newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => /WebGLProgram|shader/i.test(m.text()) && errors.push(m.text().slice(0, 300)));
    await page.goto(base);
    await page.waitForFunction(() => window.__game?.stats.frames > 5, null, { timeout: 60000 });
    await page.evaluate(() => {
      document.getElementById('start-at').click();
      [...document.querySelectorAll('#starts button')].find((b) => b.textContent === 'The opening scene').click();
    });
    check(`${name}: it is in the menu`, page.url().includes('level=3'));
    await page.evaluate(() => window.__game.startSolo({ map: -3, char: 'dj' }));
    // (a moment in each shot, as it really runs)
    let filmed = 0;
    const shots = Object.entries(OPEN).filter(([k]) => k !== 'end');
    let most = [0, 0];
    for (const [, from] of shots) {
      const t = from + 1.2;
      filmed += await page.evaluate((t) => new Promise((done) => {
        const g = window.__game;
        g.active = true;
        g.net.world.dir.t = t;
        const to = g.stats.frames + 5;
        const ok = () => g.filmed && document.body.classList.contains('filming') && Math.abs(g.scenery.T - g.net.world.dir.t) < 0.5 && g.camera.position.y > 3900;
        (function look() { g.active = true; g.stats.frames >= to ? done(ok() ? 1 : 0) : requestAnimationFrame(look); })();
      }), t);
      most = await page.evaluate(([a, b]) => { const g = window.__game; g.renderer.info.autoReset = false; g.renderer.info.reset(); g.render(); const { calls, triangles } = g.renderer.info.render; g.renderer.info.autoReset = true; return [Math.max(a, calls), Math.max(b, triangles)]; }, most);
    }
    check(`${name}: not too much to draw`, most[0] < 260 && most[1] < 260000, `${most[0]} calls, ${most[1]} triangles at most`);
    // (round the magnet: nobody's arms going round and round. Most any arm turns in 1/30 s, degrees.
    // Everybody there is: the Groom's clip moves his arms, which hid it)
    const flail = await page.evaluate(([from, ids]) => {
      const g = window.__game;
      const { bay } = g.scenery;
      const { net } = bay.game;
      const { roster } = net;
      bay.ashore();
      net.roster = () => Object.fromEntries(ids.map((char) => [char, { char }]));
      bay.board();
      net.roster = roster;
      const { crew } = bay;
      const arms = crew.flatMap((f) => ['L', 'R'].map((e) => f.bones.get('UpperArm' + e))).filter(Boolean);
      let was = null;
      let most = 0;
      for (let n = 0; n < 60; n++) {
        g.scenery.update({ ...g.net.entities()['d:0'], st: 'space', t: from + 1 + n / 30 }, 1 / 30, from + 1 + n / 30);
        if (was) arms.forEach((b, i) => (most = Math.max(most, (was[i].angleTo(b.quaternion) * 180) / Math.PI)));
        was = arms.map((b) => b.quaternion.clone());
      }
      bay.ashore(), bay.board(); // (whoever's really here)
      return { arms: arms.length, most };
    }, [OPEN.plan, PLAYER_IDS]);
    check(`${name}: nobody's arms flail`, flail.arms === 2 * PLAYER_IDS.length && flail.most < 5, JSON.stringify(flail));
    check(`${name}: every shot is filmed`, filmed === shots.length, `${filmed} of ${shots.length}`);
    const jumps = await page.evaluate((t) => new Promise((done) => {
      const g = window.__game;
      g.net.world.dir.t = t;
      const by = performance.now() + 15000;
      // (in the airlock first. All of that's in test-leaps.mjs)
      (function look() { g.active = true; const D = g.net.world.dir; if (D.lv?.lock && D.t > 0.6 && D.t < 22) D.t = 22; (g.scenery.leaps?.root.visible && !g.filmed && !g.net.world.dir.lv?.lock) || performance.now() > by ? done({ stage: g.net.world.dir.stage, filming: document.body.classList.contains('filming'), drawn: g.scenery.leaps?.root.visible, me: Boolean(g.leaper) }) : requestAnimationFrame(look); })();
    }), OPEN.end - 0.3);
    check(`${name}: and then the jumps, through your own eyes`, jumps.stage === 'leaps' && jumps.drawn && jumps.me && !jumps.filming, JSON.stringify(jumps));
    const end = await page.evaluate(() => new Promise((done) => {
      const g = window.__game;
      Object.assign(g.net.world.dir, { stage: 'demo', t: 0 }); // (as if you'd got round them)
      const by = performance.now() + 15000;
      const text = () => document.getElementById('hud-card').textContent.match(/Level 3 finished!/i)?.[0];
      (function look() { g.active = true; text() || performance.now() > by ? done({ filming: document.body.classList.contains('filming'), cover: g.scenery.cover?.visible, stage: g.net.world.dir.stage, text: text() }) : requestAnimationFrame(look); })();
    }));
    check(`${name}: and then the end of it`, end.stage === 'demo' && !end.filming && !end.cover && Boolean(end.text), JSON.stringify(end));
    const again = await page.evaluate(() => new Promise((done) => {
      const g = window.__game;
      g.replay = true;
      const by = performance.now() + 10000;
      (function look() { g.active = true; (g.filmed && g.net.world.dir.stage === 'descent') || performance.now() > by ? done(g.filmed && g.net.world.dir.stage) : requestAnimationFrame(look); })();
    }));
    check(`${name}: and on to level 4’s start`, again === 'descent', String(again));
    // the way you really get here: level 2's over, Keep going, and it's this
    await page.evaluate(() => window.__game.startSolo({ map: -2, char: 'dj', startCp: 22 }));
    const on = await page.evaluate(() => new Promise((done) => {
      const g = window.__game;
      Object.assign(g.net.world.dir, { stage: 'demo', t: 0 });
      const by = performance.now() + 25000;
      const card = () => document.getElementById('hud-card');
      const said = { over: '', filmed: false };
      (function look() {
        g.active = true;
        const b = [...card().querySelectorAll('button')].find((o) => /Keep going/i.test(o.textContent));
        if (b && !said.over) (said.over = card().textContent), b.click();
        if (g.filmed && g.net.world.dir.stage === 'space') said.filmed = true;
        said.filmed || performance.now() > by ? done(said) : requestAnimationFrame(look);
      })();
    }));
    check(`${name}: on to it from level 2`, /Level 2 finished!/i.test(on.over) && on.filmed, JSON.stringify(on));
    // (and nothing's left of it, back in New York)
    await page.evaluate(() => window.__game.startSolo({ map: 7, char: 'dj' }));
    await page.waitForFunction(() => ((window.__game.active = true), window.__game.camera.position.y < 50), null, { timeout: 15000 }).catch(() => {});
    check(`${name}: level 1 after it`, await page.evaluate(() => !document.body.classList.contains('filming') && window.__game.camera.position.y < 50));
    check(`${name}: no errors`, !errors.length, errors.slice(0, 2).join(' | '));
  }));
  await browser.close();
  server.close();
}
console.log(bad ? `${bad} BAD` : 'all ok');
process.exit(bad ? 1 : 0);
