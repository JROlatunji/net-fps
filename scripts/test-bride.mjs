// Level 2's church (js/bride.js): the rules, and bots beating her. node scripts/test-bride.mjs [rules | how many bots]
import assert from 'node:assert/strict';
import { addPlayer, applyInput, createWorld, localSession, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { BotTeam } from '../js/bot.js';
import { BELLY, BRIDE, BRIDE_CP, CHEM_CP, GLASS, GULP, LAB, LAB_CP, PAD, UP, byGlass, CHEM, inBelly } from '../js/level2.js';
import { LAID, grip, reseat } from '../js/pews.js';
import { ALONE } from '../js/pour.js';
import { FORT, PEWS, ROWS_MOST, STAND, fencesOf, fortOf, pewUnder, planOf, sectionOf, wallsOf, winds } from '../js/pewplan.js';
import { farTo, wayTo } from '../js/relayrun.js';
import { lobTo } from '../js/chem.js';
import { solidAt } from '../js/geo.js';
import { nextStep } from '../js/nav.js';
import { BAD } from '../js/goochat.js';
import { BOX, hardOf, GUESTS, round, holdBy, menu, burstAt } from '../js/bride.js';
import { END, END_SAYS, LAUNCH, PRY, SAYS, SHOW, THROES } from '../js/bridecut.js';
import { DRESSED } from '../js/horde.js';
import { OTHERS } from '../js/stomach.js';
import { DOC, FILL, LIGHT, atPump, ringAt } from '../js/fluxpump.js';
import { LINES } from '../js/grace.js';
import { MAP } from '../js/level1.js';
import { STATION, STATION_CP } from '../js/level3.js';

const T = 1 / 30;
const only = process.argv[2];
const ticks = (w, s, each) => {
  for (let k = 0; k < s / T; k++) {
    tickWorld(w, T);
    if (each?.()) return true;
  }
  return false;
};
if (!only || only === 'rules') {
  // never a row that goes right across, whichever cable it is and however many of you there are (the Groom, twice): there's a way round every one, turn about,
  // and you can walk from the punch to her
  for (let stage = 0; stage < 4; stage++) for (const many of [1, 2]) {
    const lay = fortOf(stage, many);
    const w = createWorld({ map: LAB, seed: 4, startCp: BRIDE_CP });
    addPlayer(w, 'p', undefined, 'groom');
    w.dir.told.add('wedding'), ticks(w, 0.1);
    Object.assign(w.dir.c, { act: 'ready', t: 0, made: true, walls: 2 });
    reseat(w, w.dir.c, stage, lay);
    const q = w.players.get('p');
    ticks(w, LAID * 2 + 0.3, () => ((q.c.hp = 150), Object.assign(q.m, { x: GLASS, z: -240 }), (w.dir.c.order.cd = 9), false));
    const walls = wallsOf(lay);
    assert(walls.length >= 2 && walls.every(([, x0, x1], k) => (x0 <= -0.5) !== (x1 >= 27.5) && (!k || (x0 <= -0.5) !== (walls[k - 1][1] <= -0.5))), `a way round every row, turn about: ${lay}`);
    let s = 0;
    for (; s < 25 && q.m.z > walls.at(-1)[0] - 2; s += T / 2) {
      const at = wayTo(lay, q.m, [GLASS, UP, walls.at(-1)[0] - 3]);
      applyInput(w, 'p', parseInput({ f: 1, sprint: true, yaw: Math.atan2(q.m.x - at[0], q.m.z - at[2]), dt: T / 2 }));
    }
    assert(s < 20, `from the punch to her, on foot: ${lay}`);
  }
  const go = (n = 4, { cp = BRIDE_CP, skip = true } = {}) => {
    const w = createWorld({ map: LAB, seed: 4, startCp: cp });
    for (let i = 0; i < n; i++) addPlayer(w, 'p' + i, undefined, ['groom', 'bestman', 'maid', 'dj'][i % 4]);
    if (skip && cp === BRIDE_CP) w.dir.told.add('wedding'), ticks(w, 0.1), Object.assign(w.dir.c, { act: 'hurt', t: 0 });
    ticks(w, 0.2);
    const ps = [...w.players.values()];
    const put = (p, x, z, yaw = 0) => Object.assign(p.m, { x, y: UP, z, yaw, vx: 0, vy: 0, vz: 0 });
    const calm = () => {
      ps.forEach((p) => !p.c.down && (p.c.hp = p.c.maxHp));
      const h = w.horde;
      for (let i = 0; i < h.used; i++) if (h.on[i]) (h.on[i] = 0), h.alive--;
    };
    const home = () => ps.forEach((p, k) => put(p, byGlass(p.side, 9 + k), -238.3));
    const till = (act, s = 30) => ticks(w, s, () => (calm(), home(), w.dir.c.act === act));
    const press = (p, fit) => {
      const b = BRIDE.buttons.find((o) => o.fit === fit);
      const was = w.dir.c.lit;
      ticks(w, 1.6, () => (calm(), put(p, b.x, b.z - 1.2, Math.PI), p.c.swings++, (p.c.act = 1), w.dir.c.lit !== was || w.dir.c.act !== 'belly'));
      p.c.act = 0;
    };
    const mix = (who) => {
      menu(w.dir.c.recipe).forEach((n, k) => press(who[k % who.length], 1 << n));
      return ticks(w, 1.5, () => (calm(), w.dir.c.act === 'ready'));
    };
    const get = (p) => {
      put(p, BRIDE.stand.x, BRIDE.stand.z - 1.2);
      p.c.useHeld = true;
      const got = ticks(w, 1, () => (calm(), w.dir.c.act === 'held'));
      p.c.useHeld = false;
      return got;
    };
    const look = (p, o) => (p.m.yaw = Math.atan2(p.m.x - o.x, p.m.z - o.z));
    const throwIt = (p, s = 0.6) => {
      p.c.atk = false;
      ticks(w, 0.1, () => (calm(), false));
      p.c.atk = true;
      const did = ticks(w, s, () => (calm(), w.dir.c.act !== 'held'));
      p.c.atk = false;
      return did;
    };
    return { w, ps, put, calm, home, till, press, mix, get, look, throwIt, a: ps.filter((p) => p.side === 0), b: ps.filter((p) => p.side === 1) };
  };
  {
    // the wedding: everybody's held still till it's over, all of it gets said, and it's only the once
    const { w, ps } = go(3, { skip: false });
    assert.equal(w.dir.c.act, 'show');
    applyInput(w, 'p0', parseInput({ f: 1, dt: 0.05 }));
    const was = ps[0].m.z;
    const secs = [];
    assert(ticks(w, SHOW.end + 1, () => (secs.push(1), w.dir.c.act !== 'show')) && w.dir.c.act === 'vortex');
    assert(Math.abs(secs.length * T - SHOW.end) < 1.2 && ps[0].m.z === was, 'held still');
    for (const [, id] of SAYS) assert(LINES[id], id);
    assert(w.dir.told.has('wedding') && w.gates.pews === 0, 'and she’s been up the aisle');
    // seen it? Everybody says so, and it's skipped
    const q = go(2, { skip: false });
    ticks(q.w, 1.2);
    applyInput(q.w, 'p0', parseInput({ jump: true, dt: 0.02 }));
    assert(!ticks(q.w, 0.5, () => q.w.dir.c.act !== 'show'), 'not just the one of you');
    applyInput(q.w, 'p1', parseInput({ jump: true, dt: 0.02 }));
    assert(ticks(q.w, 0.5, () => q.w.dir.c.act === 'vortex'), 'all of you');
  }
  // everybody hangs on to a pew but p, and in they go
  // (whichever pew that is by now; or a post, while they're all up in the air)
  const hang = ({ put }, q, k) => (put(q, ...(grip({ x: k % 2 ? 4 : 23, z: BRIDE.rows[(k >> 1) % 5] })?.slice(0, 2) ?? [k % 2 ? 0.4 : 26.6, BRIDE.posts[(k >> 1) % 5]])), (q.c.useHeld = true));
  // (and down they go, and smack Dr Quench out of the pump. The rest of them hang on till they have. as: every tick of that)
  const goIn = (all, p, { as, out = true } = {}) => {
    const { w, ps, put, calm } = all;
    const c = w.dir.c;
    const rest = () => ps.forEach((q, k) => q !== p && !q.inside && hang(all, q, k));
    let did = ticks(w, 40, () => (calm(), rest(), p.inside || c.act !== 'vortex' || void (!p.air && put(p, GLASS, -255))));
    if (did && p.inside && out) did = ticks(w, GULP + 2, () => {
      ps.forEach((q) => !q.c.down && (q.c.hp = q.c.maxHp));
      rest();
      as?.();
      if (c.act !== 'vortex') return true;
      if (c.guts.find((g) => g.id === p.id)?.t > GULP + 0.4) put(p, BELLY.pump[0], BELLY.pump[1] + 2), (p.c.act = 1);
    });
    p.c.act = 0;
    if (out) ps.forEach((q) => (q.c.useHeld = false));
    return did;
  };
  {
    const all = go();
    const { w, ps, put, calm, home, till, press, mix, get, look, throwIt } = all;
    const c = w.dir.c;
    assert.equal(c.need, 4, 'four cables');
    const seen = [];
    const had = new Set();
    const worn = (o) => worldEntities(o)['d:0'].br.cs;
    for (let n = 0; n < 4; n++) {
      assert(till('vortex'), 'the vortex');
      const p = ps[n];
      assert(goIn(all, p) && c.act === 'belly' && c.gut === p.id && inBelly(p.m) && p.eaten && p.inside, 'eaten');
      assert.equal(menu(c.recipe).length, 3, 'three costumes');
      seen.push(c.recipe);
      // the three kinds turn up, and they can't get at anybody outside, nor these at them
      const [fits, more] = [new Set(), new Set()];
      ticks(w, 9, () => {
        ps.forEach((q) => q !== p && !q.c.down && ((q.c.hp = q.c.maxHp), put(q, byGlass(q.side, 9), -238.3)));
        p.c.hp = p.c.maxHp;
        put(p, BELLY.x, BELLY.z + 4);
        const h = w.horde;
        for (let i = 0; i < h.used; i++) if (h.on[i] && inBelly({ z: h.z[i] })) (h.kind[i] === DRESSED ? fits.add(GUESTS.indexOf(h.wear.get(h.id[i]))) : more.add(h.kind[i])), assert(Math.abs(h.x[i] - BELLY.x) < BELLY.w && Math.abs(h.z[i] - BELLY.z) < BELLY.d, 'and in the room');
      });
      assert.deepEqual([...fits].sort(), menu(c.recipe), 'one in each costume, always');
      // (and in the practice, nobody else; later on there's others in there too, and they're only there to fight)
      assert([...more].every((k) => OTHERS[n].includes(k)) && (n || !more.size), `${n}: ${[...more]}`);
      if (n) more.forEach((k) => had.add(k));
      assert.deepEqual([...new Set(worn(w).filter((_, k) => k % 2))].sort((a, b) => a - b).filter((f) => !(f & c.recipe)), [], 'everybody’s told who’s got what on');
      if (n === 0) {
        const by = ps[1];
        press(by, 1 << menu(c.recipe)[0]);
        press(by, 1 << menu(c.recipe)[0]);
        assert.equal(c.lit, 0, 'hit a lit one and it goes out');
      }
      const others = ps.filter((q) => q !== p);
      assert(mix(others), 'brewed');
      assert(p.inside && inBelly(p.m) && c.gut === p.id && !c.guts[0].exit, 'and they’re still in there');
      // the way out's shut: stood right at it, you go nowhere
      assert(!ticks(w, 1.5, () => (calm(), put(p, ...BELLY.out), !p.inside)) && c.guts[0].leave === undefined, 'shut');
      // across go the pews, two rows in the practice and four after that; and nobody touches it till they're down, or gets past them when they are
      const zs = fencesOf(c.pews.lay);
      assert(c.pews.lay >= FORT && zs.length === (n ? 4 : 2) && winds(c.pews.lay), 'the barricades');
      // (and it's pouring for just as long: there's no punch on anybody's screen till the last pew's down, and there is then)
      const told = () => worldEntities(w)['d:0'];
      assert(!told().cm.at && told().br.l === c.recipe, 'only what it’s coming out of');
      assert(!get(others[0]) && ticks(w, 8, () => (calm(), home(), assert.equal(Boolean(c.at), c.pews.t >= LAID), c.pews.t >= LAID + 0.1)), 'you’ve time to spread out');
      assert(told().cm.at && told().br.l === undefined && w.log.some((e) => e.k === 'brewed'), 'and there it is');
      // people don't get over: running jumps, from all along it, and on to the pew and off it again
      for (const [z, x0, x1] of wallsOf(c.pews.lay)) for (let x = Math.max(0.4, x0 + 0.4); x < Math.min(27, x1); x += 1.3) {
        const q = others[0];
        put(q, x, z + 2.2);
        for (let t = 0; t < 1.6; t += T / 2) applyInput(w, q.id, parseInput({ f: 1, sprint: true, jump: true, yaw: 0, dt: T / 2 }));
        assert(q.m.z > z, `nobody jumps it: ${x}`);
      }
      // but it does, from anywhere you'd throw it, however you're looking, and never through a pew or anybody sat on one
      for (const z of zs) for (let back = 0.9; back < 5; back += 0.7) for (let x = 1; x < 27; x += 2.1) for (const yaw of [-0.6, 0, 0.6]) for (const pitch of [-0.6, 0, 0.3]) {
        const m = { x, y: UP, z: z + back, yaw, pitch };
        if ([-0.35, 0, 0.35].some((e) => solidAt(x + e, UP + 0.5, m.z))) continue; // (nobody fits there)
        const [lx, , lz] = lobTo(m, BOX);
        for (let k = 0.12; k <= 1; k += 0.02) if (pewUnder(x + (lx - x) * k, m.z + (lz - m.z) * k, 0.3) >= 0) assert(1.5 * (1 - k) + 3.4 * Math.sin(Math.PI * k) - 0.35 > 1.6, 'over their heads');
        if (back < 3 && !yaw) assert(lz < z, 'and over it goes');
      }
      // nobody could run it with the punch, however many of you are left
      assert(farTo(c.pews.lay, BRIDE.stand, { x: GLASS, z: zs.at(-1) - 4 }) / CHEM.carry > BRIDE.fuse[n] * (n ? BRIDE.two : 1), 'too far to run it');
      home();
      assert(planOf(c.pews.lay).every((o) => o.length === 3), 'and they’re only pews');
      assert(nextStep('fort' + n, GLASS, UP, -240, GLASS, UP, zs[0] - 3, w.time) !== null, 'though her guests can climb over');
      const over = n ? [zs[1], zs[3]] : zs; // (round one, and over the next)
      const line = others.slice(0, over.length + 1);
      const spots = [[14, over[0] + 1.6], [14, over[0] - 3.6], [14, (over[1] ?? 0) - 3.6]];
      const her = c.b;
      assert(get(line[0]));
      const stay = () => (calm(), (c.fuse = Math.max(c.fuse, 3)), (her.cd = 9), others.forEach((q, k) => put(q, ...(spots[k] && k <= over.length ? spots[k] : [3, -238.3]), q.m.yaw)));
      over.forEach((z, k) => {
        const q = line[k];
        assert.equal(c.by, q.id);
        assert.equal(sectionOf(c.pews.lay, q.m.z), k && n ? 2 : k);
        spots[k] = [14, z + 1.6];
        q.c.atk = false;
        ticks(w, 0.6, stay);
        q.m.yaw = q.m.pitch = 0;
        q.c.atk = true;
        assert(ticks(w, 0.5, () => (stay(), c.act === 'fly')) && sectionOf(c.pews.lay, c.land[2]) === zs.indexOf(z) + 1, 'over it goes');
        q.c.atk = false;
        assert(ticks(w, 2, () => (stay(), c.act === 'held')) && c.by === line[k + 1].id && q.mut, 'and the next one has it');
      });
      const last = line.at(-1);
      last.c.atk = false;
      const turn = [0, Math.PI / 2, Math.PI, -Math.PI / 2][n]; // (her front, one side, her back and the other: anywhere on her will do. His, Dec 26)
      const back = () => (calm(), (c.fuse = 7), (her.cd = 9), put(last, her.x + Math.sin(her.yaw + turn) * 6, her.z + Math.cos(her.yaw + turn) * 6), look(last, her), false);
      ticks(w, 0.6, back);
      last.c.atk = true;
      assert(ticks(w, 0.5, () => (back(), c.act === 'fly')) && ticks(w, 2, () => (calm(), c.poured > n)), 'and into her, from any side');
      assert(c.pews.lay < FORT && STAND.on.slice(PEWS).every((v) => !v) && STAND.on.length === PEWS + ROWS_MOST, 'and the way’s clear again');
      last.c.atk = false;
      // it's blown the way out open. Nobody's thrown out, she waits, and nothing starts till they've walked
      assert.equal(ps.filter((q) => q.eaten).length, n + 1, 'and once you’ve been in, you’ve been in');
      assert(c.act === 'hurt' && p.inside && c.guts[0].exit && w.log.some((e) => e.k === 'cableoff'));
      put(p, BELLY.x, BELLY.z);
      assert(!ticks(w, n < 3 ? 16 : THROES.most - 3, () => (calm(), home(), put(p, BELLY.x + 1, BELLY.z), c.act !== 'hurt' || !p.inside)) && (n === 3 || w.log.some((e) => e.id === 'out3')), 'she waits');
      put(p, ...BELLY.out);
      assert(ticks(w, 4, () => (calm(), !p.inside)) && !c.gut && !inBelly(p.m) && Math.hypot(p.m.x - her.x, p.m.z - her.z) < 4 && round(her, p.m) < -0.5, 'out, behind her');
      if (n < 3) assert(!ticks(w, BRIDE.catch - 0.3, () => (calm(), c.act !== 'hurt')), 'time to get to a pew');
      else ticks(w, 0.2);
    }
    const [a, b] = [ps.filter((p) => p.side === 0), ps.filter((p) => p.side === 1)];
    assert(had.size > 1, 'and not only the ones in costume');
    assert(new Set(seen).size > 1, 'not the same three every time');
    // that's the last of them. She thrashes about till whoever's in there is out; and then her end, and nobody says anything about a quench
    assert(!/quench/i.test(['gone1', 'gone2', 'gone3', 'spent1', 'spent2', 'end3', 'hug1', 'hug2', 'hug3', 'loot1', 'go1', 'door1', 'door2', 'door3'].map((id) => LINES[id][1]).join()));
    assert(w.log.some((e) => e.k === 'say' && /^gone[13]$/.test(e.id)), 'told to get out');
    assert(ticks(w, THROES.most + 1, () => c.act === 'fall') && ps.every((q) => !q.inside) && Math.hypot(c.b.x - BRIDE.home.x, c.b.z - BRIDE.home.z) < 0.3, 'back where she started');
    ps.forEach((p) => ((p.c.useHeld = false), (p.eaten = true)));
    ticks(w, END.empty);
    assert(!ps.some((p) => p.eaten) && !w.log.some((e) => e.k === 'fluxed'), 'it’s Dr Quench who gets it, and nobody else');
    for (const [t, id] of END_SAYS) assert(LINES[id] && t < END.end, id);
    assert(ticks(w, END.end + 1, () => c.act === 'loot') && ticks(w, 0.2) === false && w.gates.apse === 1, 'and there’s no way out yet');
    assert(Math.hypot(BRIDE.loot[0] - BRIDE.home.x, BRIDE.loot[1] - BRIDE.home.z) > 9, 'it’s rolled away from her');
    put(a[0], ...BRIDE.loot);
    a[0].c.useHeld = true;
    assert(ticks(w, 0.5, () => c.act === 'go') && c.got === 3 && worldEntities(w)['d:0'].br.mh === a[0].id, 'and everybody’s told who’s got it');
    // the door's stuck. Only whoever's got it can do anything about it; and only once they're there
    const other = ps.find((q) => q !== a[0]);
    const use = (q, x, z) => (put(q, x, z), (q.c.useHeld = false), ticks(w, 0.1), (q.c.useHeld = true), ticks(w, 0.4), (q.c.useHeld = false));
    use(other, GLASS, BRIDE.pry.z - 1), use(a[0], GLASS, BRIDE.pry.z + 8);
    assert(c.pry === undefined && w.gates.apse === 1, 'stuck');
    use(a[0], GLASS + 2, BRIDE.pry.z - 1);
    assert(c.pry > 0 && w.gates.apse === 1 && ticks(w, PRY.end, () => w.gates.apse === 0) && Math.abs(c.pry - PRY.clear) < 0.1 && w.log.some((e) => e.id === 'door3'), 'and round it rolls');
    // aboard: all of you, or it waits
    ps.slice(1).forEach((p, k) => put(p, PAD.x - 1 + k, PAD.z));
    put(ps[0], PAD.x, PAD.z1 - 3);
    assert(!ticks(w, 5, () => c.act !== 'go') && c.in === 3);
    put(ps[0], PAD.x, PAD.z - 1);
    assert(ticks(w, 1, () => c.act === 'launch'));
    assert(ticks(w, LAUNCH.end + 1, () => w.dir.stage === 'demo'), 'and that’s level 2');
    console.log('  sent:', JSON.stringify(worldEntities(w)).length, 'bytes');
    assert(ticks(w, 20, () => w.dir.card), 'the scorecard');
    applyInput(w, 'p0', parseInput({ replay: true, dt: 0.02 }));
    ticks(w, 0.2);
    assert(w.dir.stage === 'space' && w.checkpoint === STATION_CP && MAP.seed === STATION, 'and on to level 3');
  }
  // the ray, whichever way you ask for it: that's everybody, wherever they are. And you're back at the ring, with what's off her still off
  for (const why of ['none', 'twice']) {
    const all = go();
    const { w, ps, put, calm, home, till } = all;
    w.dir.cut = 1;
    ps[0].eaten = true;
    w.dir.c.poured = 1;
    till('vortex');
    if (why === 'twice') assert(goIn(all, ps[0]));
    else assert(ticks(w, FILL.first + 1, () => (calm(), ps.forEach((q, k) => hang(all, q, k)), w.dir.c.act !== 'vortex')) && ps.every((q) => !q.eaten || q === ps[0]));
    ps.forEach((q) => (q.c.useHeld = false));
    assert(w.dir.c.act === 'ray' && w.dir.c.why === why, why);
    assert.equal(worldEntities(w)['d:0'].br.tw, why === 'twice' ? 'p0' : undefined, 'and everybody’s told who it was, so they can watch');
    // (one to one side of her, two down the church, and one round the back of her)
    [[5, -262], [12, -240], [22, -250], [GLASS, -280]].forEach(([x, z], k) => put(ps[k], x, z));
    ticks(w, BRIDE.ray.aim - 0.2);
    assert(burstAt(w.dir.c.t) === null && ps.every((p) => !p.c.down), 'cold: it’s only charging up');
    ticks(w, 0.2 + BRIDE.ray.over * 0.5);
    assert(burstAt(w.dir.c.t) > 12 && ps[0].c.down && ps[3].c.down && !ps[1].c.down, 'and then out it goes, whoever’s nearest first');
    assert(ticks(w, BRIDE.ray.aim + BRIDE.ray.over + 0.2, () => ps.every((p) => p.c.down)), 'every one of you');
    assert(ticks(w, 12, () => w.dir.c.act === 'hurt' && ps.every((p) => !p.c.down)), 'again');
    assert(w.dir.c.poured === 1 && w.dir.c.need === 4 && ps.every((p) => !p.eaten), 'and all of you can go in again');
  }
  {
    // you can walk against it till it blows. Then it's hold on, or go, wherever you are; and a pew that's gone is no use
    const all = go();
    const { w, ps, put, calm, till } = all;
    const c = w.dir.c;
    ps.slice(0, 2).forEach((p) => (p.eaten = true));
    till('vortex');
    put(ps[3], GLASS, -252);
    const z = ps[3].m.z;
    ticks(w, 2, () => {
      calm();
      hang(all, ps[0], 0), hang(all, ps[1], 1), hang(all, ps[2], 2);
      for (let q = 0; q < 2; q++) applyInput(w, 'p3', parseInput({ f: 1, yaw: Math.PI, dt: T / 2 }));
    });
    assert(ps[3].m.z > z + 5, 'walk away, for now');
    assert(!holdBy({ x: GLASS, y: UP, z: -264.5 }) && planOf(c.pews.lay).every(([x, z, turn]) => holdBy({ x: x + (turn % 2 ? 0.85 : 0), y: UP, z: z + (turn % 2 ? 0 : 0.85) })) && holdBy({ x: 0.9, y: UP, z: BRIDE.posts[1] }), 'any of them, wherever they are now');
    const hold = () => (calm(), hang(all, ps[0], 0), hang(all, ps[1], 1), hang(all, ps[2], 2));
    assert(ticks(w, 24, () => (hold(), ps[3].air)) && c.t >= c.blow, 'off their feet, at the back of the church');
    // she's had them before: that's that. But while they're on their way, somebody else lets go: two at once, and it's only stopped once he's out
    ps[3].eaten = false;
    let up = 0;
    const two = () => (calm(), hang(all, ps[0], 0), hang(all, ps[1], 1), (ps[2].c.useHeld = false), (up = Math.max(up, ps[2].m.y)), false);
    assert(ticks(w, 8, () => (two(), !ps[2].air && !ps[2].inside && put(ps[2], GLASS, -262), ps[2].inside && ps[3].inside)), 'both of them');
    assert(c.act === 'vortex' && c.guts.length === 2 && up > UP + 3 && [ps[2], ps[3]].every((p) => p.eaten) && worldEntities(w)['d:0'].br.us.length === 2, 'and she’s still at it');
    assert(w.log.some((e) => e.k === 'say' && /^plus/.test(e.id)) || w.dir.lines.some((l) => /^plus/.test(l.id)), 'he’s delighted');
    // it's all up in the air in there, and so are you, nearly; and it can't touch you
    let [n, low, high] = [0, 99, 0];
    const hp = ps[2].c.hp;
    ticks(w, 8, () => {
      ps.slice(0, 2).forEach((q, k) => hang(all, q, k));
      const h = w.horde;
      for (let i = 0; i < h.used; i++) if (h.on[i] && inBelly({ z: h.z[i] })) (n = Math.max(n, 1)), (low = Math.min(low, h.y[i])), (high = Math.max(high, h.y[i])), assert(Math.abs(h.x[i] - BELLY.x) < BELLY.w - 1 && h.y[i] < UP + BELLY.h, 'in the ring');
      return c.guts[0].t > GULP + 3;
    });
    assert(n && low > UP + 1 && high < UP + 8 && ps[2].c.hp >= hp, `floating: ${low.toFixed(1)} to ${high.toFixed(1)}`);
    assert.equal(ps[2].m.lg, LIGHT);
    const jump = (p) => { let top = 0; for (let t = 0; t < 1.6; t += T / 2) applyInput(w, p.id, parseInput({ jump: true, dt: T / 2 })), (top = Math.max(top, p.m.y - UP)); return top; };
    put(ps[2], BELLY.x - 3, BELLY.z + 4);
    assert(jump(ps[2]) > 3, 'a long way up');
    // looking the other way, or too far off, does nothing. Once, and he's out, and everybody's let go
    ps[3].c.act = 1;
    assert(!ticks(w, 0.3, () => (ps.slice(0, 2).forEach((q, k) => hang(all, q, k)), put(ps[3], BELLY.pump[0], BELLY.pump[1] + 2, Math.PI), c.act !== 'vortex')), 'facing him');
    assert(!atPump({ x: BELLY.x, y: UP, z: BELLY.z + 4, yaw: 0 }) && c.doc.at === 'in');
    assert(ticks(w, 0.3, () => (ps.slice(0, 2).forEach((q, k) => hang(all, q, k)), put(ps[3], BELLY.pump[0], BELLY.pump[1] + 2), c.act === 'belly')), 'smack');
    ps[3].c.act = 0;
    assert(c.doc.at === 'out' && w.log.some((e) => e.k === 'flux') || w.events.some((e) => e.k === 'flux'));
    assert(ticks(w, 1.4, () => (ps.forEach((p) => (p.c.hp = p.c.maxHp)), false)) === false && !ps[2].m.lg && ps[0].grip === false && !c.flo, 'let down again');
    const h = w.horde;
    for (let i = 0; i < h.used; i++) if (h.on[i] && inBelly({ z: h.z[i] }) && c.t > 1.3) assert(h.y[i] < UP + BELLY.lip, 'and so are they');
    // one of them's dead: the other one's still in there, and it goes on
    w.hurt(ps[3], 9999, 0, 0, true);
    ticks(w, 0.1);
    assert(!ps[3].inside && ps[2].inside && c.act === 'belly' && c.guts.length === 1, 'one left');
  }
  {
    // she's full, and he's still stuck in there: that's everybody, and whoever's inside her too
    const all = go();
    const { w, ps, till } = all;
    const c = w.dir.c;
    till('vortex');
    assert(goIn(all, ps[0], { out: false }) && c.act === 'vortex');
    ticks(w, FILL.first, () => (ps.forEach((q, k) => ((q.c.hp = q.c.maxHp), k && hang(all, q, k))), c.act === 'ray'));
    assert(c.act === 'ray' && c.why === 'late' && c.t < 0.1 && worldEntities(w)['d:0'].br.lt, 'too late');
    ticks(w, BRIDE.ray.aim + BRIDE.ray.over + 0.2);
    assert(ps.every((p) => p.c.down), 'every one of you');
    ps.forEach((q) => (q.c.useHeld = false));
    assert(ticks(w, 12, () => w.dir.c !== c && w.dir.c.act === 'hurt') && ps.every((p) => !p.inside && !inBelly(p.m) && !p.m.lg), 'and out');
  }
  {
    // dead in there before he's out: she's no emptier, and somebody else has to go in, there and then. And nobody left who can? She doesn't wait till she's full
    const all = go(3);
    const { w, ps, till } = all;
    const c = w.dir.c;
    w.dir.told.add('flux4');
    till('vortex');
    assert.equal(c.charge, FILL.every[0]);
    const hold = (n) => ps.forEach((q, k) => ((q.c.hp = q.c.down ? 0 : q.c.maxHp), k >= n && !q.air && hang(all, q, k)));
    for (const n of [0, 1]) {
      assert(goIn(all, ps[n], { out: false }) && c.guts[0].id === ps[n].id);
      w.hurt(ps[n], 9999, 0, 0, true);
      ticks(w, 0.1, () => (hold(n + 1), false));
      assert(c.act === 'vortex' && !c.guts.length && ps[n].c.down && !inBelly(ps[n].m), 'still at it');
      assert(!w.horde.on.some((on, i) => on && inBelly({ z: w.horde.z[i] })), 'nobody in there');
    }
    const t = c.t;
    ps[2].eaten = true;
    assert(ticks(w, 9, () => (hold(2), c.act === 'ray')) && c.why === 'all' && c.charge - t > 9, 'over quickly');
  }
  {
    // dead in there: out you come, and that was your go. And there's four cables, whoever leaves or turns up
    const all = go(5);
    const { w, ps, till, home, calm } = all;
    const c = w.dir.c;
    till('vortex');
    assert.equal(c.need, 4);
    goIn(all, ps[2]);
    w.hurt(ps[2], 9999, 0, 0, true);
    ticks(w, 0.1);
    assert(!ps[2].inside && ps[2].eaten && !inBelly(ps[2].m) && ps[2].c.down && c.poured === 0 && c.need === 4 && w.dir.told.size, 'died');
    assert(till('vortex') && c.need === 4);
    w.players.delete('p4');
    ticks(w, 0.1);
    assert.equal(c.need, 4);
    addPlayer(w, 'late', undefined, 'crasher');
    ticks(w, 0.1);
    assert.equal(c.need, 4);
    // whoever's inside goes home: the ring's straight back
    ps.pop();
    w.players.delete('late');
    goIn(all, ps[1]);
    w.players.delete('p1');
    ps.splice(1, 1);
    ticks(w, 0.1);
    assert(c.act === 'vortex' && c.need === 4);
  }
  {
    // dropped, on the way: that's it. Out they come, and somebody else goes in, for three new ones
    const all = go();
    const { w, ps, calm, till, mix, get } = all;
    const c = w.dir.c;
    till('vortex');
    goIn(all, ps[0]);
    // everything in there comes down the one way, and you're told first
    let had = 0;
    ticks(w, 6, () => {
      const h = w.horde;
      if (c.t < 1.2) calm(); // (them that were floating)
      for (let i = 0; i < h.used; i++) if (h.on[i] && inBelly({ z: h.z[i] }) && h.y[i] > UP + 2 && c.t > 1.2) (had = 1), assert(Math.hypot(h.x[i] - BELLY.gullet[0], h.z[i] - BELLY.gullet[1]) < 1.2, 'down her oesophagus');
      ps[0].c.hp = 100;
    });
    assert(had && w.log.some((e) => e.k === 'gullet'));
    mix(ps.slice(1));
    const was = c.recipe;
    ticks(w, 8, () => (calm(), all.home(), c.pews.t >= LAID + 0.1));
    get(ps[1]);
    // (and nobody new gets up while it's out)
    const about = () => (all.put(ps[1], GLASS, -238.3), (c.fuse = 7), [...w.horde.on].filter((on, i) => on && !inBelly({ z: w.horde.z[i] })).length + c.pews.rise.length);
    calm();
    assert(!ticks(w, 6, () => about() > 0), 'left alone, but for her');
    c.fuse = 0.01;
    ticks(w, 0.2, () => (calm(), false));
    assert(c.act === 'hurt' && c.gut === ps[0].id && c.guts[0].exit && ps[0].eaten && c.poured === 0 && ps.every((p) => !p.mut), 'out they come');
    assert(w.log.some((e) => e.k === 'say' && e.id === 'again2'));
    ticks(w, 0.2, () => (calm(), all.put(ps[0], ...BELLY.out), false));
    assert(ticks(w, 8, () => (calm(), !ps[0].inside)) && till('vortex') && ps[0].eaten && ps.slice(1).every((p) => !p.eaten), 'and it’s somebody else’s turn');
    assert(goIn(all, ps[1]) && c.recipe !== was, 'for three new ones');
    ticks(w, GULP + 1, () => (calm(), all.home(), all.put(ps[1], BELLY.x, BELLY.z), false));
    assert(mix([ps[0], ps[2], ps[3]]) && c.poured === 0);
    assert(c.pews.lay >= FORT);
    // dead in there, now the punch is made: up they come, but it counts, and it's all still on
    w.hurt(ps[1], 9999, 0, 0, true);
    ticks(w, 0.1);
    assert(!ps[1].inside && ps[1].eaten && !c.gut && c.act === 'ready' && c.need === 4 && !inBelly(ps[1].m));
  }
  // only one of you out there? No pews to wait for, but it's still got to pour
  {
    const o = go(2);
    const c = o.w.dir.c;
    o.till('vortex'), goIn(o, o.ps[0]);
    ticks(o.w, GULP + 1, () => (o.calm(), o.home(), o.put(o.ps[0], BELLY.x, BELLY.z), false));
    assert(o.mix([o.ps[1]]) && c.pews.lay < FORT && !c.at && !o.get(o.ps[1]), 'not yet');
    ticks(o.w, ALONE, () => (o.calm(), o.home(), false));
    assert(c.at && o.get(o.ps[1]), 'and now you can');
  }
  // the wrong three: something comes out of the bowl, all the same
  for (const how of ['thrown', 'left']) {
    const all = go(3);
    const { w, ps, calm, till, press, get, put, look, home } = all;
    const c = w.dir.c;
    till('vortex');
    goIn(all, ps[0]);
    ticks(w, GULP + 1, () => (calm(), home(), put(ps[0], BELLY.x, BELLY.z), false));
    const wrong = [...GUESTS.keys()].filter((k) => !(c.recipe & (1 << k)));
    for (const k of wrong) press(ps[1], 1 << k);
    assert(ticks(w, 1.5, () => (calm(), c.act === 'ready')) && c.bad && !c.made && ps[0].inside && worldEntities(w)['d:0'].br.bd, 'deformed');
    assert(w.log.some((e) => e.k === 'say' && e.id === 'bad1') && c.poured === 0);
    ticks(w, 8, () => (calm(), home(), c.pews.t >= LAID + 0.1));
    if (how === 'left') assert(ticks(w, BRIDE.sour, () => (calm(), put(ps[1], 3, -239), put(ps[2], 24, -239), c.act === 'hurt')) && w.log.some((e) => e.k === 'chemboom' && e.why === 'bad') && c.guts[0].exit, 'it won’t sit there for ever');
    else {
      const [z] = fencesOf(c.pews.lay);
      assert(get(ps[1]));
      const stay = () => (calm(), put(ps[1], 10, z + 1.6), put(ps[2], 10, z - 3.6), (c.b.cd = 9));
      ticks(w, 0.6, stay);
      ps[1].c.atk = true;
      assert(ticks(w, 3, () => (stay(), c.by === 'p2')));
      ps[1].c.atk = false;
      const back = () => (calm(), (c.b.cd = 9), put(ps[2], c.b.x - Math.sin(c.b.yaw) * 6, c.b.z - Math.cos(c.b.yaw) * 6), look(ps[2], c.b), false);
      ticks(w, 0.6, back);
      ps[2].c.atk = true;
      assert(ticks(w, 3, () => (back(), c.act === 'hurt')), 'down it goes');
      ps[2].c.atk = false;
      assert(!ps[0].inside && !inBelly(ps[0].m) && !ps[0].c.down && w.log.some((e) => e.k === 'heave'), 'and up they come');
    }
    if (how === 'left') {
      // (nor will a good one)
      const o = go(3);
      o.till('vortex'), goIn(o, o.ps[0]);
      ticks(o.w, GULP + 1, () => (o.calm(), o.home(), o.put(o.ps[0], BELLY.x, BELLY.z), false));
      assert(o.mix(o.ps.slice(1)) && ticks(o.w, BRIDE.sits + 1, () => (o.calm(), o.home(), o.w.dir.c.act === 'hurt')) && o.w.dir.c.poured === 0, 'use it or lose it');
    }
    assert(c.poured === 0 && !c.bad && ps[0].eaten && !w.log.some((e) => e.k === 'cableoff') && c.pews.lay < FORT, 'and the cable’s still on');
  }
  // once each, and that's your lot: all been in, and she's still hungry? Then it's everybody, and you can all go in again. What's off her stays off
  for (const n of [2, 3, 5]) {
    const all = go(n);
    const { w, ps, till } = all;
    const c = w.dir.c;
    for (let k = 0; k < Math.min(n, 4); k++) {
      assert(till('vortex'), 'the vortex');
      assert.equal(worldEntities(w)['d:0'].br.lf, n - k, 'and it says how many can');
      const p = ps.find((q) => !q.eaten);
      assert(goIn(all, p) && c.gut === p.id, 'in');
      p.inside = false;
      // (the last of the three's wasted. The others get a cable each)
      const got = n > 4 || k < n - 1;
      Object.assign(c, { gut: null, act: 'hurt', t: 0, poured: c.poured + (got ? 1 : 0) });
      w.dir.cut = c.poured;
      Object.assign(c.b, { act: 'idle', x: BRIDE.home.x, z: BRIDE.home.z });
      w.dir.turn = null;
      ps.forEach((q, i) => all.put(q, 9 + i, -240));
    }
    if (n > 4) { assert(c.poured === 4 && ps.some((q) => !q.eaten)); continue; }
    // she breathes in all the same, and has one of them, however hard they're all hanging on; and that's what sets the magnet off
    const said = (id) => w.log.find((e) => e.k === 'say' && e.id === id);
    assert(till('vortex'), 'she breathes in again');
    let took = null;
    assert(ticks(w, 16, () => (all.calm(), ps.forEach((q, k) => !q.air && hang(all, q, k)), (took ??= ps.find((q) => q.air)), c.act === 'ray')) && took, 'and she has one of them');
    ps.forEach((q) => (q.c.useHeld = false));
    const br = worldEntities(w)['d:0'].br;
    assert(c.why === 'all' && br.al && br.tw === took.id && !ps.some((q) => q.inside), 'nobody left');
    ticks(w, 0.1);
    assert(said('ray3') && said('quench1') && said('ray3').seq < said('quench1').seq && !said('quench2'));
    assert(ticks(w, 8, () => ps.every((q) => q.c.down)), 'every one of you');
    ticks(w, 1.5); // (you're all on the floor, and he's only just got a word in)
    assert(said('quench2') && !w.log.some((e) => e.k === 'say' && e.seq > said('quench1').seq && /^(last|wipe|down)/.test(e.id)), 'he answers her, and nobody talks over it');
    assert(ticks(w, 12, () => w.dir.c !== c && ps.every((q) => !q.c.down && !q.eaten)) && w.dir.c.poured === n - 1, 'and again, from the checkpoint');
    assert(ticks(w, 20, () => (all.calm(), all.home(), w.log.some((e) => e.k === 'say' && e.id === 'ring8'))), 'and you’re told');
  }
  {
    // straight to her end (the level picker's last one)
    const w = createWorld({ map: LAB, seed: 4, startCp: 22 });
    for (const id of ['a', 'b']) addPlayer(w, id, undefined, 'groom');
    ticks(w, 0.3);
    assert(w.dir.stage === 'bride' && w.dir.c.b.act === 'flail' && w.dir.c.poured === 4 && w.log.some((e) => e.id === 'gone3'), 'thrashing about');
    assert(ticks(w, THROES.least + 1, () => w.dir.c.act === 'fall') && ticks(w, END.end + 1, () => w.dir.c.act === 'loot'), 'and it goes on from there');
  }
  {
    // out of the bar and into the church
    const { w, ps, put } = go(4, { cp: CHEM_CP });
    w.dir.c.done = w.dir.t;
    assert(ticks(w, 40, () => (ps.forEach((p, n) => (put(p, GLASS + n * 0.4 - 0.6, CHEM.z0 - 3.5), (p.c.hp = p.c.maxHp))), w.dir.stage === 'bride')) && w.checkpoint === BRIDE_CP, 'on into the church');
  }
  assert(ringAt(3, 0)[1] > UP + 4 && DOC.back < FILL.every[3]);
  for (const id of ['late1', ...['flux1', 'flux2', 'flux3', 'flux4', 'flux5', 'flux6', 'flux7', 'flux8', 'flux9', 'flux10', 'flux11', 'who1', 'who2', 'who3', 'back1', 'back4', 'spat1', 'spat4', 'plus1', 'plus2', 'died3'], 'made1b', 'ring1', 'ring2', 'ring3', 'ring4', 'ring5', 'ring8', 'ray1', 'ray2', 'ray3', 'quench1', 'quench2', 'bad2', 'heave1', 'fort1', 'fort2', ...Object.values(BAD).flat(), 'belly1', 'belly6', 'shout1', 'shout2', 'bad1', 'again2', 'died1', 'died2', 'out1', 'out2', 'out3', 'made1', 'made2', 'hot1', 'far2', 'cut1', 'cut2', 'cut3', 'hug1', 'hug2', 'hug3', 'gone1', 'loot1', 'go1', 'go2', 'fly1', 'fly2', 'fly3', 'mag10', 'sees7', 'sees56']) assert(LINES[id], id);
  assert(!Object.values(LINES).some(([, t]) => /power supply/.test(t)), 'the magnet’s all you’re after');
  console.log('ok  rules');
}
// (whether they can do it is luck, a bit: with 4 of them about one seed in ten runs out of time. SEED=n for another)
for (const n of only === 'rules' ? [] : only ? [Number(only)] : [2, 4, 7]) {
  const s = localSession({ map: LAB, char: 'groom', seed: Number(process.env.SEED ?? 11), startCp: BRIDE_CP });
  const bots = new BotTeam(s);
  for (const c of ['bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager'].slice(0, n)) bots.add(c);
  const w = s.world;
  w.players.delete(s.myId);
  w.dir.told.add('wedding');
  Object.assign(w.dir.c, { act: 'hurt', t: 0 });
  const why = {};
  let [t, passes, wipes, downs, most] = [0, 0, 0, 0, 0];
  const cords = [];
  let act = '';
  for (; t < 900 && w.dir.stage === 'bride'; t += 1 / 60) {
    bots.step(1 / 60);
    s.step?.(1 / 60);
    if (Math.floor(t * 30) === Math.floor((t - 1 / 60) * 30)) continue;
    tickWorld(w, T);
    for (const e of w.log) if (e.t > w.time - T / 2) {
      if (e.k === 'chemboom') why[e.why] = (why[e.why] ?? 0) + 1;
      if (e.k === 'chemthrow') passes++;
      if (e.k === 'wipe') wipes++;
      if (e.k === 'down') downs++;
      if (e.k === 'cableoff') cords.push(Math.round(t));
    }
    most = Math.max(most, w.horde.alive);
    if (process.env.LOG && w.dir.c?.act !== act) console.log(t.toFixed(1), (act = w.dir.c?.act), 'cords gone', w.dir.c?.poured, 'by', w.dir.c?.by);
  }
  console.log(`${n} bots: ${w.dir.stage === 'demo' ? 'in space' : 'NOT done, ' + w.dir.c?.act} in ${t.toFixed(0)} s (cords at ${cords.join(', ')}), ${passes} thrown, went off ${JSON.stringify(why)}, ${downs} downs, ${wipes} wipes, ${most} about at most`);
  assert(w.dir.stage === 'demo', 'the bots can do it');
  assert.equal(cords.length, 4, 'four cables');
}
