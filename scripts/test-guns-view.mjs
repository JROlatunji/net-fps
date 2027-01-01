#!/usr/bin/env node
// Level 3's last fight in a browser, in the real game (js/guns.js has the rules; scripts/test-guns.mjs tests those): node scripts/test-guns-view.mjs    BUILT=1: dist/ is already built (As it was on one deck, &fight=0: how it is now is scripts/stills-gunfight.mjs)
// Every guest: fires, loads, and strikes three times without spending a round. One of the cult dies the way they all do: its body into its own eye, only the eye left, a flash, and gone; once
// each. What it all sounds like, out of the real mix: not silent, not too loud, both ears. A phone's buttons. And nothing left on the screen, or going, once you're out of there.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
if (!process.env.BUILT) execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'ignore' });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://x').pathname;
  const file = normalize(join(out, path.endsWith('/') ? `${path}index.html` : path));
  if (!file.startsWith(out) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errors = [];
async function open(o) {
  const page = await (await browser.newContext({ viewport: { width: 480, height: 270 }, ...o })).newPage();
  page.on('pageerror', (e) => errors.push(String(e.stack ?? e).slice(0, 600)));
  page.on('console', (m) => (m.type() === 'error' || /shader|THREE|guns:/i.test(m.text())) && !/404|Clock|ERR_/.test(m.text()) && errors.push(m.text().slice(0, 400)));
  await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=25&fight=0`);
  await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
  await page.evaluate(() => document.querySelector('[data-action="solo"]').click());
  await page.waitForFunction(() => { const d = window.__game.net?.world?.dir; if (d?.stage === 'ambush') d.t = 99; return d?.stage === 'nearly'; });
  await page.evaluate(() => {
    const g = window.__game;
    g.renderer.setAnimationLoop(null);
    const W = (window.W = g.net.world);
    window.me = W.players.get(g.net.myId);
    me.c.invincible = true;
    Object.defineProperty(g, 'active', { get: () => true, set() {} });
    // the sound: into something that writes it down, on the game's clock and not this machine's
    window.off = new OfflineAudioContext(2, 48000 * 150, 48000);
    window.clock = 0;
    const ctx = new Proxy(off, { get(t, k) { if (k === 'currentTime') return window.clock; if (k === 'state') return 'running'; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } });
    const bed = off.createGain();
    bed.connect(off.destination);
    // (only this: everything else the game's got is on the one it started with)
    window.record = () => { const [G, real] = [g.scenery.decks.guns, g.sound]; (G.mix = null), (G.asking = false), (g.sound = { ctx, bed }), G.listen(), (g.sound = real); };
    window.step = (n = 1) => { for (let i = 0; i < n; i++) (g.time += 1 / 30), (window.clock += 1 / 30), g.updatePlay(1 / 30); };
    window.run = (s) => step(Math.round(s * 30));
    W.dir.t = 999, step(12);
    Object.assign(me.m, { x: 0, y: 0, z: -186, vx: 0, vz: 0 }), (W.dir.dk.hit = true), step(3);
    const h = W.horde;
    window.clear = () => { for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === 24) (h.on[i] = 0), h.alive--; Object.assign(W.dir.dk, { next: 1e9, cakeIn: 1e9, bossIn: 1e9, singIn: 1e9, watchIn: 1e9 }); };
    window.one = (x, z) => { let i = 0; while (h.on[i] && i < h.used) i++; Object.assign(h, { used: Math.max(h.used, i + 1), alive: h.alive + 1 }); for (const [k, v] of Object.entries({ on: 1, id: h.nextId++, kind: 24, state: 2, aggro: 1, x, y: 0, z, yaw: Math.PI, hp: 100, vy: 0, kx: 0, kz: 0, t: 0, frozen: 99, cling: 0, aux: 0, hold: -1, cd: 9, soak: 0 })) h[k][i] = v; h.side[i] = null; return h.id[i]; };
  });
  await page.waitForTimeout(500);
  await page.evaluate(() => window.record());
  await page.waitForFunction(() => window.__game.scenery.decks.guns.mix);
  return page;
}

const page = await open();
const got = await page.evaluate(async (all) => {
  const g = window.__game;
  const bad = [];
  const check = (ok, what) => ok || bad.push(what);
  clear();
  g.yaw = 0, (g.pitch = -0.06);
  const guns = () => g.scenery.decks.guns;
  step(5), check(guns()?.mix, 'the mix is there');
  for (const who of all) {
    me.c.role = who, (me.c.am = undefined), (me.c.ca = 9), step(4);
    check(g.sidearm.on && g.sidearm.arm, who + ': in hand');
    const [am, full] = [me.c.am, g.sidearm.am];
    g.mouseDown = true, step(2), (g.mouseDown = false), run(1);
    check(me.c.am < am && g.sidearm.am === me.c.am, who + ': fired');
    const left = me.c.am;
    g.swapCount++, run(0.4), check(me.c.rl > 0 && g.sidearm.loading, who + ': loading');
    const up = g.sidearm.arm.root.position.clone();
    g.castCount++, step(1), check(g.sidearm.arm.root.position.distanceTo(up) < 0.08, who + ': the gun jumped ' + g.sidearm.arm.root.position.distanceTo(up)), step(2), check(me.c.ca < 0.2 && !(me.c.rl > 0) && !g.sidearm.loading && me.c.am === left, who + ': struck out of it');
    run(2), g.swapCount++, run(0.4);
    run(2.2), check(me.c.am === full && !g.sidearm.loading, who + ': loaded, from ' + left);
    for (let n = 0; n < 3; n++) { g.castCount++, step(2), check(g.sidearm.combo === n, `${who}: strike ${n}, not ${g.sidearm.combo}`), run(0.72); }
    check(me.c.am === full, who + ': strikes are free');
    run(1.2);
    // (up to your eye while it's going off, and back to your hip by itself a while after)
    g.mouseDown = true, run(0.4), check(g.sidearm.ads > 0.95 && g.camera.fov < 54, who + ': looking down it'), (g.mouseDown = false), run(0.4);
    check(g.sidearm.ads > 0.9, who + ': still'), run(2.2), check(g.sidearm.ads < 0.05, who + ': and at the hip');
    me.c.am = full;
  }
  // one of them, dying
  me.c.role = 'photo', (me.c.am = undefined), step(3);
  const D = g.scenery.decks;
  const see = [];
  let went = 0;
  const go = D.ends.go.bind(D.ends);
  D.ends.go = (...a) => (went++, go(...a));
  const id = one(0, -193);
  step(3), check(g.dogs.has(id), 'it is there');
  g.mouseDown = true, step(2), (g.mouseDown = false);
  let gone = false;
  for (let i = 0; i < 75; i++) {
    step();
    const o = D.ends.all.find((q) => q.on);
    if (!o) { see.at(-1) === 'flash' && (gone = true); continue; }
    const now = o.flash.visible ? 'flash' : o.u.t.value > 0.04 ? 'pull' : 'thrown';
    check(now === 'flash' ? !o.lights.visible && o.flesh.every((m) => !m.visible) : o.lights.visible && o.flesh.every((m) => m.visible), now + ': what is drawn');
    if (see.at(-1) !== now) see.push(now);
  }
  // and a lot of them at once, with the nova
  went = went * 100;
  const many = [-2, -1, 0, 1, 2, 3].map((x) => one(x * 1.4, -189.5 - Math.abs(x) * 0.5));
  step(3), (me.c.ca = 0.9), (me.c.co = 1), (g.sidearm.cast = -10), g.castCount++, run(0.4);
  const dead = many.filter((m) => !g.dogs.has(m)).length;
  run(2.6), check(D.ends.all.every((o) => !o.on), 'none of it left over');
  const each = went;
  // how it sounds
  const buffer = await off.startRendering();
  const [l, r] = [0, 1].map((c) => buffer.getChannelData(c));
  let [peak, sum, wide] = [0, 0, 0];
  const n = Math.floor(window.clock * 48000);
  for (let i = 0; i < Math.min(n, l.length); i++) (peak = Math.max(peak, Math.abs(l[i]), Math.abs(r[i]))), (sum += l[i] ** 2 + r[i] ** 2), (wide += Math.abs(l[i] - r[i]));
  // your shield: it goes, and it comes back
  {
    const shield = g.sidearm.arm.shield, did = [], was = guns().shield.bind(guns());
    guns().shield = (what, at) => (at || did.push(what), was(what, at));
    me.c.invincible = false, (me.c.hp = me.c.maxHp), run(2.5), check(!shield.meshes[0].visible && !shield.broken, 'whole, and nothing to see');
    W.hurt(me, 5, 0, 0), step(3), check(shield.meshes[0].visible && !shield.broken, 'hit: there it is'), run(2), check(!shield.meshes[0].visible, 'and it fades');
    W.hurt(me, me.c.maxHp * 0.8, 0, 0), (guns().horns = 0), run(1.2), check(shield.broken && !shield.meshes[0].visible, 'gone'), check(guns().horns === 2, 'the klaxon: ' + guns().horns);
    run(4.6), check(shield.broken && shield.meshes[0].visible, 'coming back');
    const horns = guns().horns;
    check(horns > 4 && horns < 9, 'all that time: ' + horns), run(4.5), check(guns().horns === horns, 'and it stops'), run(0), check(!shield.broken && !shield.meshes[0].visible, 'whole again, and gone from sight');
    check(did.join() === 'break,mend,whole', did.join()), (me.c.invincible = true);
  }
  // over the edge: no magnet, only the dark, and back
  {
    const at = g.camera.position, high = [];
    Object.assign(me.m, { x: 24, y: 0, z: -200, vx: 0, vz: 0 });
    let dark = 0;
    for (let i = 0; i < 150 && !(high.length > 20 && me.m.y > -0.5); i++) step(), high.push(at.y), (dark = Math.max(dark, D.dark));
    check(dark > 0.95 && me.m.y > -0.5 && Math.abs(me.m.x) < 20, 'fell, and back: ' + [dark, me.m.x, me.m.y]);
    check(!D.points.root.visible && !D.points.mine, 'nothing had hold of you'), run(1), check(D.dark === 0, 'and light again');
  }
  // no story for now (deckplan.js): nothing said, nothing to do at the top, no cake, no magnet; and with the three dead, it's over
  W.dir.dk.cakeIn = 0.1, run(3);
  const P = D.points;
  check(!P.root.visible && !D.cake?.visible, 'no magnet, and no cake');
  check(!/cake|magnet|altar/i.test(document.getElementById('hud').innerText), 'nothing about it on the screen: ' + document.getElementById('hud').innerText);
  for (const L of W.dir.dk.lords) (L.up = true), (L.dead = true);
  step(3), check(W.dir.dk.act === 'clear' && !W.horde.alive, 'and that is that');
  run(5), check(W.dir.stage !== 'decks', 'over');
  // out of there
  W.dir.stage = 'demo', step(3);
  return { bad, see, gone, went: each, dead, many: many.length, peak, rms: 10 * Math.log10(sum / (2 * n)), wide: wide / n, shooting: document.body.classList.contains('shooting') };
}, ['groom', 'bestman', 'manager', 'crasher', 'caterer', 'ex', 'ring', 'bartender', 'photo', 'dj', 'maid', 'mother', 'flower']);
assert.deepEqual(got.bad, []);
assert.deepEqual(got.see, ['thrown', 'pull', 'flash'], 'how it dies');
assert.ok(got.gone, 'and nothing left of it');
assert.equal(got.went, 100 + got.dead, 'once each');
assert.equal(got.dead, got.many, 'the nova gets all of them');
assert.ok(got.peak > 0.2 && got.peak < 0.99, `not silent, and not clipping: ${got.peak}`);
assert.ok(got.wide > 0.001, 'both ears');
assert.ok(!got.shooting);

// the end of the transformation, everybody's: what they had is there and then it's their gun, and its name's up; and none of it's left afterwards
{
  const p = await browser.newPage({ viewport: { width: 480, height: 270 } });
  p.on('pageerror', (e) => errors.push(String(e.stack ?? e).slice(0, 600)));
  await p.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=25&fight=0`);
  await p.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
  await p.evaluate(() => document.querySelector('[data-action="solo"]').click());
  await p.waitForFunction(() => { const d = window.__game.net?.world?.dir; if (d?.stage === 'ambush') d.t = 99; return d?.stage === 'nearly' && window.__game.scenery.nearly?.given; });
  const got = await p.evaluate(() => {
    const g = window.__game, W = g.net.world, N = g.scenery.nearly;
    g.renderer.setAnimationLoop(null);
    const all = ['groom', 'bestman', 'manager', 'crasher', 'caterer', 'ex', 'ring', 'bartender', 'photo', 'dj', 'maid', 'mother', 'flower'];
    N.given.leave(), g.combat && (g.combat.role = all[0]), (g.net.roster = () => Object.fromEntries(all.map((char, i) => [i ? 'x' + i : g.net.myId, { char, name: char }])));
    const at = (T) => { W.wait = false, (W.dir.t = 18.6 + T), (N.T = 18.6 + T - 1 / 60), (g.time += 1 / 60), g.updatePlay(1 / 60); const c = N.given.cast ?? []; return [c.length, c.filter((o) => o.arm.old.visible && o.arm.old.geometry.attributes.position.count > 20 && o.arm.old.material.map).length, c.filter((o) => o.arm.gun.visible).length, document.querySelectorAll('.gun-name').length]; };
    const seen = [at(5.9), at(7.2), at(9.2)];
    W.dir.t = 99;
    for (let i = 0; i < 12; i++) (g.time += 1 / 30), g.updatePlay(1 / 30);
    return [...seen, [W.dir.stage, document.querySelectorAll('.gun-name').length]];
  });
  assert.deepEqual(got, [[13, 0, 0, 0], [13, 13, 0, 0], [13, 0, 13, 1], ['decks', 0]]);
}
const phone = await open({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
const tap = await phone.evaluate(() => {
  const g = window.__game;
  document.body.classList.add('touch-playing'), clear(), step(5), g.hud.setCinematic(false);
  const at = (n) => { const e = document.querySelector(`#touch [data-touch="${n}"]`); const b = e.getBoundingClientRect(); return [b.width, b.left, b.top, b.right, b.bottom].map(Math.round); };
  const all = ['cast', 'swap'].map(at);
  for (const n of ['atk', 'jump']) { const b = document.querySelector(`#touch [data-hold="${n}"]`).getBoundingClientRect(); all.push([b.width, b.left, b.top, b.right, b.bottom].map(Math.round)); }
  const down = (n) => { const e = document.querySelector(`#touch [data-touch="${n}"]`); for (const t of ['pointerdown', 'pointerup', 'click']) e.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 3 })); };
  const was = g.castCount;
  down('cast'), step(3);
  return { all, cast: g.castCount - was, ca: me.c.ca, aim: Boolean(document.querySelector('[data-touch="aim"]')), label: document.querySelector('[data-touch="swap"]').textContent };
});
assert.ok(tap.all.every(([w, l, t, r, b]) => w > 40 && l >= 0 && t >= 0 && r <= 844 && b <= 390), 'all on the screen: ' + JSON.stringify(tap.all));
for (let i = 0; i < tap.all.length; i++) for (let k = i + 1; k < tap.all.length; k++) { const [a, b] = [tap.all[i], tap.all[k]]; assert.ok(Math.hypot((a[1] + a[3] - b[1] - b[3]) / 2, (a[2] + a[4] - b[2] - b[4]) / 2) > (a[0] + b[0]) / 2 - 3, 'none over another: ' + JSON.stringify([a, b])); }
assert.equal(tap.cast, 1), assert.ok(tap.ca < 1 && !tap.aim), assert.equal(tap.label, 'Reload');
assert.deepEqual(errors, []);
console.log(`ok   guns, drawn (peak ${got.peak.toFixed(2)}, ${got.rms.toFixed(1)} dB)`);
await browser.close();
server.close();
