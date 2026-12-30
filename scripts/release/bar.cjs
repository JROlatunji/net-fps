// The wedding's bar (level 2) with a TV hosting and a guest on their own machine, over WebRTC: that the tables, the rats that hang on to you and
// being buried under them are the same for the guest, that they can get somebody out, and that a bot gets them out. (js/tables.js, js/ratrun.js)
// node scripts/release/bar.cjs <url of a served dist/> [folder for screenshots]
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const [url, shots] = [process.argv[2] || 'http://127.0.0.1:8123/', process.argv[3]];
  const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-features=WebRtcHideLocalIpsWithMdns', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'];
  const browser = await chromium.launch({ args, ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1' } } : {}) });
  const bad = [];
  const open = async (name, query, width, height) => {
    const page = await (await browser.newContext({ viewport: { width, height } })).newPage();
    page.on('pageerror', (e) => bad.push(name + ' ' + e.stack.slice(0, 300)));
    await page.goto(url + query);
    await page.waitForFunction(() => window.__game?.stats.frames > 1, null, { timeout: 60000 });
    return page;
  };
  const shot = (page, name) => shots && page.screenshot({ path: `${shots}/${name}.png` });
  const tv = await open('tv', '?level=2&cp=19', 640, 360);
  await tv.evaluate(() => document.querySelector('[data-action="roomWatch"]').click());
  await tv.waitForFunction(() => __game.net?.code, null, { timeout: 40000 });
  const code = await tv.evaluate(() => __game.net.code);
  const guest = await open('guest', '', 800, 450);
  await guest.evaluate((c) => {
    document.querySelector('[data-room-form] [name=code]').value = c;
    document.querySelector('[data-room-form]').requestSubmit();
  }, code);
  await guest.waitForFunction(() => __game.net?.entities()['d:0'], null, { timeout: 40000 });
  await guest.waitForTimeout(1500);
  await guest.evaluate(() => (document.querySelector('[data-action="voicesTv"]').click(), __game.setActive(true)));
  await guest.waitForTimeout(400);
  // the TV's world, staged: the guest, three bots who stand still, and no rats but these
  await tv.evaluate((id) => {
    const w = __game.net.world;
    const h = w.horde;
    for (const x of [...__game.bots.bots.keys()]) __game.bots.remove(x);
    for (const c of ['bestman', 'maid', 'dj']) __game.bots.add(c);
    __game.bots.step = () => {};
    window.W = w;
    window.G = w.players.get(id);
    window.B = [...w.players.values()].filter((p) => p.bot);
    w.dir.practised = true;
    delete w.dir.c.show; // (not the scene as you walk in: js/barcut.js)
    window.put = (p, x, z, yaw = 0) => Object.assign(p.m, { x, z, yaw, vx: 0, vz: 0 });
    window.hold = (p) => {
      for (const o of w.players.values()) o.c.vial = 0;
      Object.assign(w.dir.c, { poured: 2, act: 'held', by: p.id, t: 1, fuse: 6 });
    };
    window.pile = (p, n) => {
      h.on.fill(0);
      h.alive = 0;
      const who = [...w.players.keys()].sort().indexOf(p.id);
      for (let i = 0; i < n; i++) {
        h.used = Math.max(h.used, i + 1);
        h.on[i] = 1;
        h.alive++;
        h.id[i] = h.nextId++;
        Object.entries({ kind: 18, state: 6, hp: 70, t: 0.9, aggro: 1, hold: -1, x: p.m.x, y: p.m.y, z: p.m.z, cling: 4 + (i % 4) + 4 * who }).forEach(([k, v]) => (h[k][i] = v));
        for (const k of ['pois', 'frozen', 'vy', 'kx', 'kz', 'drop', 'aux']) h[k][i] = 0;
        h.side[i] = null;
      }
    };
    setInterval(() => {
      for (const p of w.players.values()) p.c.hp = p.c.maxHp;
      if (w.dir.c.act === 'held') w.dir.c.fuse = 6;
      w.dir.c.next = 99;
      w.dir.c.pack = null;
      w.dir.c.nextB = 99;
    }, 40);
  }, await guest.evaluate(() => __game.net.myId));
  const sees = () => guest.evaluate(() => {
    const e = __game.net.entities();
    const on = [...__game.dogs.values()].filter((d) => d.on);
    return { under: Boolean(e['c:' + __game.net.myId]?.un), mine: on.filter((d) => d.on === 'you').length, theirs: on.filter((d) => d.on === 'them').length, waits: e['d:0'].cm?.wl?.filter((k) => k === 0).length, x: __game.pos.x, z: __game.pos.z, says: document.getElementById('hud-objective')?.textContent ?? document.querySelector('[class*=objective]')?.textContent.replace(/\s+/g, ' ').trim() };
  });
  const walk = async (ms, jump) => {
    await guest.keyboard.down('KeyW');
    if (jump) await guest.keyboard.down('Space');
    await guest.waitForTimeout(ms);
    if (jump) await guest.keyboard.up('Space');
    await guest.keyboard.up('KeyW');
    await guest.waitForTimeout(400);
  };
  // over a table with your hands free, and not with it in them
  await tv.evaluate(() => (pile(G, 0), Object.assign(W.dir.c, { poured: 2, act: 'ready', t: 5, at: [13.5, 5, -189.5], by: null }), put(G, 13.5, -199.6), B.forEach((p, k) => put(p, 22 + k, -190))));
  await guest.waitForTimeout(800);
  await guest.evaluate(() => (__game.yaw = 0));
  assert((await sees()).waits > 0, 'the guest has the robots waiting');
  await walk(1800, true);
  assert((await sees()).z < -203.5, 'over it, with your hands free');
  await tv.evaluate(() => (put(G, 13.5, -199.6), hold(G)));
  await guest.waitForTimeout(700);
  await walk(1800, true);
  assert((await sees()).z > -202.3, 'not with it in them');
  // rats on you: slower for each, and with enough you're going nowhere
  const pace = async (n) => {
    await tv.evaluate((k) => (put(G, 4, -198.8, -Math.PI / 2), hold(G), pile(G, k)), n);
    await guest.evaluate(() => (__game.yaw = -Math.PI / 2));
    await guest.waitForTimeout(500);
    const from = (await sees()).x;
    await walk(1000);
    const now = await sees();
    if (n) assert.equal(now.mine, n, 'as many on you as there are');
    return [now.x - from, now];
  };
  const [free] = await pace(0);
  const [three] = await pace(3);
  await shot(guest, 'three-on-you');
  const [none, now] = await pace(5);
  await shot(guest, 'buried');
  console.log(`  in a second: ${free.toFixed(1)} m, with three on ${three.toFixed(1)}, buried ${none.toFixed(1)}`);
  assert(three < free * 0.85 && none < 0.1 && now.under, 'slower, and then stuck');
  // somebody else is, and the guest gets them out
  await tv.evaluate(() => (put(G, 13.5, -198.8), put(B[0], 13.5, -200.4), hold(B[0]), pile(B[0], 5)));
  await guest.evaluate(() => (__game.yaw = 0));
  await guest.waitForTimeout(800);
  const mate = await sees();
  assert(mate.theirs === 5 && /^\D*Get the rats off/.test(mate.says), 'they can see it, and it says so');
  await shot(guest, 'mate');
  await shot(tv, 'tv');
  for (let k = 0; k < 4 && (await tv.evaluate(() => B[0].under)); k++) {
    await guest.evaluate(() => (__game.mouseDown = true));
    await guest.waitForTimeout(900);
    await guest.evaluate(() => (__game.mouseDown = false));
    await guest.waitForTimeout(400);
  }
  assert(!(await tv.evaluate(() => B[0].under)), 'and can get them out');
  // and the guest is, with a bot not far off
  await tv.evaluate(() => (put(G, 4, -198.8), put(B[1], 8, -198.8), put(B[2], 9.5, -198.8), hold(G), pile(G, 5)));
  await guest.waitForTimeout(500);
  assert((await sees()).under);
  await tv.evaluate(() => delete __game.bots.step);
  let s = 0;
  while ((await sees()).under && s < 6) await guest.waitForTimeout(100), (s += 0.1);
  console.log(`  a bot had the guest out in about ${s.toFixed(1)} s`);
  assert(s < 6, 'and a bot gets you out');
  console.log('bad', bad);
  await browser.close();
  assert(!bad.length);
  console.log('ok');
})().catch((e) => {
  console.log(e.message);
  process.exit(1);
});
