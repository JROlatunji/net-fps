// Level 4's white room (js/hangar.js, js/berths.js): node scripts/test-hangar.mjs [a served build]. Without one, only the rules: who gets which tank. SHOTS=folder for pictures
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { berth, spot, unberth } from '../js/berths.js';
{
  const room = { pilots: ['groom', 'dj', null, null, null, null, null, null], spots: Array(8).fill(null), occupied: 3, aboard: 0 };
  assert.equal(berth(room, 0, 5), 5); // a free one
  assert.deepEqual([room.pilots[0], room.pilots[5], room.occupied, room.aboard], [null, 'groom', 34, 32]);
  assert.equal(berth(room, 1, 5), 1); // somebody's in it
  assert.equal(berth(room, 5, 2), 5); // you're in one already
  unberth(room, 5);
  assert.equal(berth(room, 1, 5), 5); // kept for somebody who isn't in it: they swap
  assert.deepEqual([room.pilots[1], room.pilots[5], room.occupied], ['groom', 'dj', 34]);
  assert.equal(berth(room, 7, 0), 7); // nobody's seat
  assert.equal(berth(room, 1, 99), 1);
  assert.equal(spot([0, NaN, 0, 0, 0]), null);
  assert.deepEqual(spot([999, 0, 0, 0, 0])[0], 35);
  console.log('Who gets which tank OK');
}
const url = process.argv[2];
if (url) {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--enable-unsafe-swiftshader', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const errors = [];
  const shot = (p, n) => process.env.SHOTS && p.screenshot({ path: `${process.env.SHOTS}/hangar-${n}.png` });
  const open = async (touch) => {
    const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: touch, isMobile: touch });
    p.setDefaultTimeout(80000);
    p.on('pageerror', (e) => errors.push(e.stack));
    await p.goto(url + '?level=4');
    await p.waitForFunction(() => window.__game?.stats.frames > 1);
    return p;
  };
  const menu = (p, a) => p.evaluate((a) => document.querySelector(`#menus [data-action="${a}"]`).click(), a);
  const H = (p, f, a) => p.evaluate(`(${f})(__game.level4.hangar, ${JSON.stringify(a ?? null)})`);
  // stand them in front of that tank, then run at it as anybody would
  const front = (p, seat) => H(p, (h, seat) => { const w = h.walkers.get(h.room.pilots[h.room.mine]), t = h.tanks[seat]; (w.x = t.root.position.x + 0.3), (w.z = t.root.position.z + t.size.z / 2 + 2); }, seat);
  const solo = async () => {
    const p = await open(false);
    await menu(p, 'play'), await menu(p, 'solo');
    await p.waitForFunction(() => __game.level4?.hangar?.walkers.size === 8);
    await p.waitForTimeout(1500), await shot(p, 'start');
    const z = await H(p, (h) => h.walkers.get(h.room.pilots[0]).z);
    await p.keyboard.down('w');
    await p.waitForFunction((z) => { const h = __game.level4.hangar; return h.walkers.get(h.room.pilots[0]).z < z - 2; }, z);
    await front(p, 3), await p.waitForTimeout(150), await shot(p, 'near');
    assert.ok(await H(p, (h) => !h.walkers.get(h.room.pilots[h.room.mine]).f.root.visible)); // (through your own eyes)
    await p.waitForFunction(() => __game.level4.hangar.room.aboard & 8);
    // (everybody in the armour they had for level 3's last fight, with their gun)
    assert.ok(await H(p, (h) => [...h.walkers.values()].every((w) => w.kit?.under.visible && w.gun)));
    await p.waitForFunction(() => { const h = __game.level4.hangar; return h.walkers.get(h.room.pilots[3]).t > 0.45; }), await shot(p, 'hop');
    await p.keyboard.up('w');
    assert.equal(await H(p, (h) => h.room.mine), 3);
    for (const k of [0.3, 0.6]) await p.waitForFunction((k) => __game.level4.hangar.tanks[3].k > k, k), await shot(p, 'change' + k);
    await p.waitForFunction(() => __game.level4.hangar.tanks.filter((t) => t.k === 1).length >= 5), await shot(p, 'all');
    await p.waitForFunction(() => __game.level4.story && !__game.level4.hangar);
    const crew = await p.evaluate(() => __game.level4.show.people.crew.map((c) => c.char));
    assert.equal(new Set(crew).size, 8), assert.equal(await p.evaluate(() => __game.level4.seat), 3);
    await p.waitForTimeout(1200), await shot(p, 'combine');
    await p.waitForFunction(() => !__game.level4.story);
    await p.waitForSelector('.yog-status');
    assert.match(await p.locator('.limb-camera').innerText(), /right knee/i); // (the seat they chose)
    await p.click('[data-mode=menu]'), await p.waitForSelector('#start-at');
    assert.equal(await p.locator('#hangar').count(), 0);
    console.log('On your own: run, in, all eight, combine, and the fight in your own seat OK');
    await p.close();
  };
  const together = async () => {
    const [h, g] = await Promise.all([open(false), open(true)]);
    for (const p of [h, g]) await menu(p, 'play'), await menu(p, 'coop');
    await menu(h, 'roomHost');
    await h.waitForSelector('#brawl[data-phase=lobby]');
    const code = await h.locator('#room').innerText();
    await g.fill('#menus [name=code]', code), await g.evaluate(() => document.querySelector('#menus [data-room-form] button[type=submit]').click());
    for (const p of [h, g]) await p.waitForFunction(() => __game.level4?.hangar?.walkers.size === 2);
    await g.waitForTimeout(800), await shot(g, 'phone');
    // the guest takes the seat that's being kept for the host (the right thigh): they swap
    await front(g, 6), await g.tap('[data-jump]');
    for (const p of [h, g]) await p.waitForFunction(() => __game.level4.hangar.room.aboard === 64 && __game.level4.hangar.tanks[6].k === 1);
    assert.equal(await H(g, (x) => x.room.mine), 6), assert.equal(await H(h, (x) => x.room.mine), 3);
    await shot(h, 'theirs');
    // and out again, and the tank's nobody's
    await g.tap('[data-jump]');
    for (const p of [h, g]) await p.waitForFunction(() => __game.level4.hangar.room.aboard === 0 && __game.level4.hangar.tanks[6].k === 0);
    await front(g, 2), await g.waitForTimeout(500), await g.tap('[data-jump]');
    await front(h, 0), await h.keyboard.press('Space');
    for (const p of [h, g]) await p.waitForFunction(() => __game.level4.hangar.room.aboard === 5);
    await h.evaluate(() => document.querySelector('#brawl [data-action=play]').click());
    for (const p of [h, g]) await p.waitForSelector('#brawl[data-phase=link]', { state: 'attached' });
    const crews = [];
    for (const p of [h, g]) await p.waitForFunction(() => !__game.level4.hangar), crews.push(await p.evaluate(() => __game.level4.show.people.crew.map((c) => c.char)));
    assert.deepEqual(crews[0], crews[1]);
    assert.equal(await g.evaluate(() => __game.level4.room.mine), 2);
    console.log('Two of you: swapped, out again, in, and the same crew on both OK');
  };
  try { await Promise.all([solo(), together()]); assert.deepEqual(errors, []); } catch (e) { console.log(errors); throw e; } finally { await b.close(); }
}
