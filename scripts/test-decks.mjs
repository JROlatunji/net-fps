// Level 3's decks (decks.js, lords.js): node scripts/test-decks.mjs. What each of them wants of you, that nothing else does it, and that bots can get all the way through.
// (How hard they are on people: scripts/test-decks-people.mjs. What they look like: scripts/stills-decks.mjs)
import assert from 'node:assert/strict';
import { BotTeam } from '../js/bot.js';
import { ALTAR, COVER, DECKS, DECKS_CP, DECK_GATES, NOOKS, PERCHES, WAYS } from '../js/deckplan.js';
import { CHECKPOINTS } from '../js/level1.js';
import { F, sees } from '../js/finale.js';
import { ACTS, CLOCK, D } from '../js/decks.js';
import { restartDirector } from '../js/director.js';
import { LINES } from '../js/grace.js';
import { BEARER, KINDS, KNEELER, damageHotdog, inCone, removeHotdog, spawnHotdog } from '../js/horde.js';
import { AUTO, PULSE } from '../js/rifles.js';
import { LEAPS_CP, NEAR, NEAR_SAYS, STATION } from '../js/level3.js';
import { GATE_NAMES } from '../js/level1.js';
import { leaps } from '../js/leaps.js';
import { T, slotOf } from '../js/lords.js';
import { addPlayer, applyInput, createWorld, parseInput, stepPlayer, tickWorld, worldEntities } from '../js/sim.js';

const DT = 1 / 60;
const still = (o = {}) => parseInput({ f: 0, s: 0, yaw: 0, pitch: 0, dt: DT, ...o });
// (past the scene you start the first of them with: nearly.js)
const past = (w) => w.dir.stage === 'nearly' && ((w.dir.t = NEAR.end), tickWorld(w, DT));
const game = (cp, who = ['groom', 'maid', 'dj']) => {
  const w = createWorld({ seed: 4, map: STATION, startCp: cp });
  past(w);
  who.forEach((c, i) => addPlayer(w, 'p' + i, undefined, c));
  const events = [];
  let seq = 0;
  const run = (s, input = () => ({})) => {
    for (let n = 0; n < s * 30; n++) {
      for (let k = 0; k < 2; k++) for (const id of w.players.keys()) applyInput(w, id, still(input(id, n * 2 + k)));
      tickWorld(w, DT * 2);
      for (const e of w.log) if (e.seq > seq) (seq = e.seq), events.push(e);
    }
  };
  const P = (i) => w.players.get('p' + i);
  const put = (i, x, z, y = 0) => Object.assign(P(i).m, { x, y, z, vx: 0, vy: 0, vz: 0, g: y ? 0 : 1 });
  const V = () => w.dir.dk;
  const got = (what) => events.filter((e) => e.k === 'deck' && e.what === what);
  // (nobody but whoever it's about, and nobody hurt)
  const calm = () => { const h = w.horde; for (let i = 0; i < h.used; i++) if (h.on[i] && [KNEELER, BEARER].includes(h.kind[i])) (h.on[i] = 0), h.alive--; Object.assign(V(), { come: 0, late: 0, extra: 0, next: 1e9, cakeIn: 1e9, noKnife: -1e9 }); };
  const start = () => { run(0.3); [...w.players.keys()].forEach((_, i) => put(i, i * 1.5 - 1.5, DECKS[V().n].z1 - 3)); V().hit = true; run(0.2); for (const p of w.players.values()) p.c.invincible = true; calm(); };
  const lord = (what) => V().lords.find((L) => L.what === what);
  const at = (L) => { const i = slotOf(w.horde, L.id); return [w.horde.x[i], w.horde.z[i], w.horde.yaw[i], i]; };
  // hit it, for real: from there, looking at it
  const hit = (i, L, dir, far = 2, cause = 'heavy', y = 0) => { const [x, z, yaw, n] = at(L); put(i, x + Math.sin(yaw + dir) * -far, z - Math.cos(yaw + dir) * far, y); return damageHotdog(w.horde, n, 100, P(i).m.x, P(i).m.z, 0.5, 1, w.events, 'p' + i, cause, w.time); };
  return { w, events, run, P, put, V, got, calm, start, lord, at, hit };
};
const [FRONT, BACK, LEFT, RIGHT] = [0, Math.PI, Math.PI / 2, -Math.PI / 2];

const TESTS = {
  // every line there is comes together (they go by position), and nobody says “hotdog”; and the gates are all sent
  lines() {
    const ids = Object.keys(LINES).filter((id) => /^dk\d/.test(id));
    const from = Object.keys(LINES).indexOf(ids[0]);
    assert.deepEqual(Object.keys(LINES).slice(from, from + ids.length), ids);
    for (const [, id] of NEAR_SAYS) assert.ok(!/hotdog/i.test(LINES[id][1]), id);
    for (const id of ids) assert.ok(!/hotdog/i.test(LINES[id][1]), id);
    for (const g of DECK_GATES) assert.ok(GATE_NAMES.includes(g));
  },
  // on from the jumps
  after() {
    const { w, run, P, events } = game(LEAPS_CP);
    const J = leaps();
    (w.dir.lv.lock = false), (w.dir.lv.hatch = 0.01), (w.dir.lv.said = 99), (w.dir.lv.vow = 5), (w.dir.lv.calm = true);
    const there = (i) => ((P(i).lv.rail = J.RAILS.length - 1), Object.assign(P(i).m, { lp: 1, x: J.HUB.x + i, y: -88, z: J.HUB.z, vx: 0, vy: 0, vz: 0, g: 1 }));
    // (not till the last of you's in; and then it's the scene that says how far you've got)
    run(0.1), there(0), there(1), run(6);
    assert.equal(w.dir.stage, 'leaps');
    there(2);
    for (let n = 0; n < 60 && w.dir.stage === 'leaps'; n++) run(0.5);
    assert.equal(w.dir.stage, 'nearly');
    // (nobody can go anywhere, or be hurt, and everything's said, in order)
    const from = events.length;
    run(1);
    const was = P(1).m.z;
    run(NEAR.end - 2, () => ({ f: 1, atk: true }));
    assert.equal(w.dir.stage, 'nearly'), assert.ok(Math.abs(P(1).m.z - was) < 0.01, 'stood still');
    assert.deepEqual(events.slice(from).filter((e) => e.k === 'say').map((e) => e.id), NEAR_SAYS.map(([, id]) => id));
    run(2);
    assert.equal(w.dir.stage, 'decks'), assert.equal(w.checkpoint, DECKS_CP), assert.equal(w.dir.dk.act, 'in'), assert.equal(w.dir.dk.n, 2, 'straight to the one fight');
    for (const i of [0, 1, 2]) assert.ok(P(i).m.lp === 2 && P(i).m.g && P(i).m.z > DECKS[2].z1 && P(i).m.z < WAYS[2][1] && Math.abs(P(i).m.x) < 2.2, 'stood in the way on to it');
    // (straight on to it; and nothing back the way you came)
    run(3, (id) => ({ f: 1, sprint: true, yaw: { p0: 0, p1: Math.PI, p2: 0 }[id] }));
    assert.ok(P(0).m.z < DECKS[2].z1 - 1, 'on to it'), assert.ok(P(1).m.z < WAYS[2][1] + 0.5 && P(1).m.g, 'shut behind you');
  },
  // one fight, not three (the Groom, Dec 27): wherever you start on it, it's the big deck, and the checkpoint's the same
  one() {
    for (const cp of [DECKS_CP, DECKS_CP + 1, DECKS_CP + 2]) {
      const { w, run, V } = game(cp);
      run(0.2), assert.ok(V().n === 2 && V().plain && w.checkpoint === DECKS_CP, 'cp ' + cp);
      assert.ok(CHECKPOINTS[cp].z < DECKS[1].z0, 'not on the old decks');
    }
  },
  // start a game at the first deck, and it's the scene first; everybody down after that, and it isn't
  scene() {
    const w = createWorld({ seed: 4, map: STATION, startCp: DECKS_CP });
    addPlayer(w, 'p0', undefined, 'groom');
    const on = (s) => { for (let n = 0; n < s * 30; n++) applyInput(w, 'p0', still()), applyInput(w, 'p0', still()), tickWorld(w, DT * 2); };
    on(1), assert.equal(w.dir.stage, 'nearly');
    on(NEAR.end), assert.ok(w.dir.stage === 'decks' && w.dir.dk.act === 'in' && w.checkpoint === DECKS_CP);
    restartDirector(w, w.checkpoint), assert.equal(w.dir.stage, 'decks');
  },
  // the suit: up as high as on the jumps, and your own machine makes the same of it as the host
  suit() {
    const { w, run, P, start, put } = game(DECKS_CP, ['groom']);
    start(), put(0, 0, -200);
    let mine = JSON.parse(JSON.stringify(worldEntities(w).p0));
    let [top, worst] = [0, 0];
    for (let n = 0; n < 400; n++) {
      const i = still({ f: n % 90 < 45 ? 1 : -1, sprint: true, jump: n % 200 < 10 || (n % 200 > 40 && n % 200 < 150) });
      (mine = stepPlayer(mine, i)), applyInput(w, 'p0', i);
      const { m } = P(0);
      (top = Math.max(top, m.y)), (worst = Math.max(worst, Math.hypot(mine.x - m.x, mine.y - m.y, mine.z - m.z)));
    }
    assert.ok(top > 2.6 && top < 4.5, 'how high: ' + top), assert.ok(worst < 1e-6, 'out of step: ' + worst);
    void run;
  },
  // over the edge, and back; 20 health; and them, for good
  edge() {
    const { w, run, P, start, put, V, got } = game(DECKS_CP);
    start(), (P(1).c.invincible = false);
    const { hp } = P(1).c;
    put(1, 23, -200), run(4);
    assert.ok(got('fell').length === 1 && got('back').length === 1), assert.ok(Math.abs(P(1).m.x) < 20 && P(1).m.g), assert.equal(P(1).c.hp, hp - D.fall);
    void V, void w;
  },
  // the three: none of them up till it's hit, and then the others' candles go. Start again, and the dead stay dead
  // the last deck's one big fight (finale.js): nothing to work out. The three get up by themselves, one after another, and any hit on one that's up hurts it
  three() {
    const { w, run, start, lord, hit, V, got, put } = game(DECKS_CP);
    start(), assert.ok(V().plain);
    const L = lord('carver');
    hit(0, L, BACK), run(0.2), assert.ok(!L.up && !got('up').length, 'not till they’re ready');
    Object.assign(V(), { singIn: 1e9, watchIn: 1e9 });
    run(F.boss.first - V().t + 0.5);
    const first = V().lords.filter((o) => o.up);
    assert.equal(first.length, 1, 'the first of them');
    run(F.boss.every - 2), assert.equal(V().lords.filter((o) => o.up).length, 1);
    run(3), assert.equal(V().lords.filter((o) => o.up).length, 2, 'and the next, whether or not the first’s dead');
    // (no shell, no back, no Choir: from the front, with nothing in your hand, it all counts)
    for (const o of V().lords.filter((q) => q.up)) { const was = w.horde.hp[slotOf(w.horde, o.id)]; hit(1, o, FRONT), run(0.05); assert.ok(w.horde.hp[slotOf(w.horde, o.id)] < was, o.what); }
    assert.ok(!V().choir, 'no Choir to kill in order');
    // (and once those two are dead, the last isn't long)
    for (const o of V().lords.filter((q) => q.up)) { (w.horde.hp[slotOf(w.horde, o.id)] = 5), hit(1, o, FRONT), run(0.05); }
    run(F.boss.after + 0.5), assert.ok(V().lords.some((o) => o.up && !o.dead), 'the last one');
    // (everybody down: the same deck again, with the dead ones still dead, and what you'd done to the last one still done to it)
    const last = V().lords.find((o) => o.up && !o.dead);
    w.horde.hp[slotOf(w.horde, last.id)] = Math.round(last.max / 2), run(0.1);
    for (const p of w.players.values()) (p.c.invincible = false), (p.c.hp = 1), w.hurt(p, 50, 0, 0, true);
    run(6);
    assert.ok(w.dir.deck === 2 && w.checkpoint === DECKS_CP && V().lords.filter((o) => o.dead).length === 2, 'the same deck, and they’re still dead');
    for (const p of w.players.values()) p.c.invincible = true;
    [...w.players.keys()].forEach((_, i) => put(i, i * 1.5 - 1.5, DECKS[2].z1 - 3)), run(2), assert.equal(V().act, 'fight');
    for (let n = 0; n < 120 && !V().lords.some((o) => o.up && !o.dead); n++) run(0.5);
    const back = V().lords.find((o) => o.up && !o.dead);
    assert.ok(back && back.what === last.what && back.hp <= back.max * 0.51, 'and it’s still hurt');
  },
  // the Choir up on the ledges, the Watchers, and what's sung at you: get behind something, and none of it gets you
  ledges() {
    const { w, run, start, V, put, P, got } = game(DECKS_CP, ['groom']);
    start();
    Object.assign(V(), { bossIn: 1e9, watchIn: 1e9 });
    run(F.sing.from - V().t + 3);
    const sing = [...V().sing.keys()].map((id) => slotOf(w.horde, id)).filter((i) => i >= 0);
    assert.ok(sing.length >= 1 && sing.every((i) => PERCHES.some((o) => w.horde.x[i] > o.x0 && w.horde.x[i] < o.x1 && Math.abs(w.horde.y[i] - o.top) < 0.01)), 'up on the ledges');
    // (out in the open, in front of them: it gets you)
    P(0).c.invincible = false;
    put(0, 0, -201), run(5);
    assert.ok(got('note').length > 0 && got('sang').length > 0 && P(0).c.hp < P(0).c.maxHp, 'sung at');
    // (in one of the nooks, round the corner from the way in: none of it does)
    const eyes = sing.map((i) => [w.horde.x[i], w.horde.y[i] + F.note.mouth, w.horde.z[i]]);
    const hide = NOOKS.map((o) => [o.e * 18.5, o.z1 - 1]).find(([x, z]) => (put(0, x, z), eyes.every((e) => !sees(...e, P(0)))));
    assert.ok(hide, 'somewhere to hide');
    put(0, ...hide), (P(0).c.hp = P(0).c.maxHp), (V().notes.length = 0), run(0.5);
    const was = P(0).c.hp;
    for (let k = 0; k < 20; k++) put(0, ...hide), run(0.25);
    assert.equal(P(0).c.hp, was, 'safe behind it');
    // (and you can get at them: jump, and hit)
    const i = sing[0];
    const o = PERCHES.find((q) => w.horde.x[i] > q.x0 && w.horde.x[i] < q.x1);
    put(0, o.x0 < 0 ? o.x1 + 0.45 : o.x0 - 0.45, w.horde.z[i], 0.6);
    P(0).m.yaw = Math.atan2(-(w.horde.x[i] - P(0).m.x), -(w.horde.z[i] - P(0).m.z));
    assert.ok(inCone(w.horde, P(0).m.x, P(0).m.y, P(0).m.z, P(0).m.yaw, 2.2, 0.6, 9).includes(i), 'in reach, off the ground');
    // the Watchers: its beam comes round, and burns; behind something, it doesn't
    V().watchIn = 0, (V().singIn = 1e9);
    for (const id of V().sing.keys()) { const j = slotOf(w.horde, id); if (j >= 0) removeHotdog(w.horde, j); }
    run(F.watch.from - V().t + 0.1);
    put(0, 0, -201), (P(0).c.hp = P(0).c.maxHp), run(12);
    assert.ok(got('watcher').length === 1 && got('beam').length > 0 && P(0).c.hp < P(0).c.maxHp, 'burnt');
    const [w0, w1, wz0, wz1] = COVER[2];
    const [id] = V().watch.keys();
    const j = slotOf(w.horde, id);
    // (with the cover between you and it)
    Object.assign(V().watch.get(id), { to: { x: (w0 + w1) / 2, z: wz0 - 6 }, roam: 1e9 });
    (w.horde.x[j] = (w0 + w1) / 2), (w.horde.z[j] = wz0 - 6), put(0, (w0 + w1) / 2, wz1 + 0.6), (P(0).c.hp = P(0).c.maxHp), run(0.3);
    const hp = P(0).c.hp;
    for (let k = 0; k < 16; k++) put(0, (w0 + w1) / 2, wz1 + 0.6), run(0.25);
    assert.equal(P(0).c.hp, hp, 'behind it');
  },
  // no Bearers, and no knife, on the last deck (his, Dec 27: it didn't fit): only the crowd, all the way through, and at the end
  knife() {
    const { w, run, start, V, got } = game(DECKS_CP);
    start();
    Object.assign(V(), { singIn: 1e9, watchIn: 1e9, bossIn: 1e9, next: 0 }), run(120);
    let bearers = 0;
    for (let i = 0; i < w.horde.used; i++) if (w.horde.on[i] && w.horde.kind[i] === BEARER) bearers++;
    assert.ok(!bearers && !got('bearer').length && !V().knife && got('climb').length >= 3, 'only the crowd');
  },
  // the cake's five minutes (decks.js CLOCK): over all three decks, on through a deck you have to start again; and once it's gone, back to the first door with five minutes again
  clock() {
    const { w, run, V, events, got } = game(DECKS_CP);
    run(0.2);
    assert.ok(Math.abs(w.dir.sky - CLOCK.long) < 1, 'five minutes');
    w.dir.slain = ['carver'];
    w.dir.sky = 32, run(3);
    assert.ok(events.some((e) => e.k === 'say' && e.id === 'tick0'), 'thirty seconds');
    w.dir.sky = 0.5, run(1);
    assert.ok(got('burnt').length === 1 && w.horde.alive === 0, 'gone');
    run(CLOCK.after + 1);
    assert.ok(w.dir.deck === 2 && V().n === 2 && w.checkpoint === DECKS_CP && !w.dir.slain.length && Math.abs(w.dir.sky - CLOCK.long) < 2, 'back to the first door');
  },
  // the rifles (rifles.js): on the decks, and nowhere else on level 3. The auto rifle while it's held, the pulse rifle three at a press; and they hit what they're aimed at
  rifles() {
    const { w, run, start, V, put, P, got, events } = game(DECKS_CP, ['groom', 'dj']);
    start();
    Object.assign(V(), { singIn: 1e9, watchIn: 1e9, bossIn: 1e9, next: 1e9 });
    run(0.1);
    assert.ok(P(0).c.gun === AUTO && P(1).c.gun === PULSE, 'one each');
    const i = spawnHotdog(w.horde, KNEELER, { kind: 'walk', x: 0, y: 0, z: -194, yaw: 0, spread: 0 }, true, w.rand);
    w.horde.state[i] = 1, (w.horde.frozen[i] = 99);
    put(0, 0, -188), put(1, 3, -186);
    const shots = () => events.filter((e) => e.k === 'deck' && e.what === 'shot' && e.p === 'p0').length;
    run(1, (id) => (id === 'p0' ? { atk: true, yaw: 0, pitch: -0.05 } : {}));
    assert.ok(shots() >= 7 && !w.horde.on[i], 'held down, and it’s dead');
    const was = events.filter((e) => e.k === 'deck' && e.what === 'shot' && e.p === 'p1').length;
    run(0.4, (id, n) => (id === 'p1' ? { atk: n < 2 } : {}));
    assert.equal(events.filter((e) => e.k === 'deck' && e.what === 'shot' && e.p === 'p1').length - was, 3, 'three at a press');
    void got;
    // (and on the jumps, it's the bottle)
    const J = game(LEAPS_CP, ['groom']);
    J.run(2), assert.ok(!J.P(0).c.gun);
  },
  // the cake goes over, and nobody does anything but look; then the altar, and the magnet takes a while to come on, while they all come at once: only while somebody's there
  end() {
    const { w, run, start, V, put, P, got } = game(DECKS_CP);
    start();
    Object.assign(V(), { singIn: 0, watchIn: 1e9, bossIn: 1e9, t: F.sing.from }), run(4);
    const id = [...V().sing.keys()][0];
    V().cakeIn = 0, run(D.look[0] + 0.5);
    const was = V().sing.get(id).t;
    run(3), assert.ok(V().over && V().sing.get(id).t === was && !V().notes.length, 'they’ve all stopped');
    run(8), assert.ok(!V().over);
    for (const o of V().lords) (o.up = true);
    for (const o of V().lords) { const i = slotOf(w.horde, o.id); w.horde.hp[i] = 5; damageHotdog(w.horde, i, 100, w.horde.x[i], w.horde.z[i] + 2, 0, 0, w.events, 'p0', 'heavy', w.time); }
    [...w.players.keys()].forEach((_, i) => put(i, 0, -190)), run(0.3);
    assert.ok(V().act === 'altar' && !V().sing.size && w.horde.alive === 0, 'all gone'), put(0, ALTAR.x, ALTAR.z + ALTAR.d + 1), run(0.2);
    assert.ok(V().act === 'hold' && got('plug').length === 1);
    run(5), assert.ok(got('climb').length > 3, 'and up they all come');
    const k = V().charge;
    [...w.players.keys()].forEach((_, i) => put(i, 0, -188)), run(3), assert.ok(Math.abs(V().charge - k) < 0.3, 'nobody there');
    put(0, ALTAR.x, ALTAR.z + ALTAR.d + 1);
    for (let n = 0; n < 80 && V().act === 'hold'; n++) put(0, ALTAR.x, ALTAR.z + ALTAR.d + 1), run(0.25);
    assert.ok(V().act === 'on' && got('charged').length === 1);
    const hp = P(1).c.hp;
    run(D.end + 0.5), assert.equal(w.dir.stage, 'demo'), assert.equal(P(1).c.hp, hp);
  },
  // bots, on their own: all three decks
  bots() {
    const w = createWorld({ seed: 2, map: STATION, startCp: DECKS_CP });
    past(w);
    const roster = {};
    const team = new BotTeam({ myId: 'tv', observer: true, world: w, roster: () => roster });
    for (const c of ['groom', 'bestman', 'maid', 'dj', 'photo']) team.add(c);
    let t = 0;
    for (; t < 600 && w.dir.stage !== 'demo'; t += DT * 2) {
      team.step(DT), team.step(DT), tickWorld(w, DT * 2);
      const sent = JSON.stringify(worldEntities(w)['d:0'].dk ?? {});
      assert.ok(!/null|NaN/.test(sent), sent);
    }
    assert.equal(w.dir.stage, 'demo'), console.log(`   (${Math.round(t)} s)`);
  },
};
for (const k of KINDS) if (k?.own) assert.ok(k.boss);
const only = process.env.ONLY?.split(',') ?? Object.keys(TESTS);
let bad = 0;
for (const name of only) try { TESTS[name](), console.log('ok  ', name); } catch (e) { bad++, console.log('FAIL', name, e.stack.split('\n').slice(0, 6).join('\n')); }
process.exit(bad ? 1 : 0);
