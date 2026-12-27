// Level 3's fights (docs/level-3.md, “The fights”), straight after the jumps: three decks, and the way on's shut till everything on the one you're on is dead. The host's side; no three.js.
// deckplan.js is where everything is, lords.js what the three who lead the cult do, decksbot.js how bots play it, decksview.js what you see.
//   1: Kneelers, then a Bearer (kill it, and take its knife), then a small Carver
//   2: Kneelers, the Choir (in the order they lit up), then a small Starer
//   3: one big fight, with none of the puzzles (the Groom, Dec 27; finale.js): the crowd, the Choir on the ledges, the Watchers, and the three getting up one after another, each a
//      plain big fight. Then the magnet goes on the altar, and you hold them off it while it comes on. (It used to be the three knelt there, with candles going out round the others)
// Everybody down, and you start that deck again; any of the three you've killed stay dead. Over the edge, and the magnet has you back, 20 health down.
// The rules are the plan's, that the Groom asked for (Dec 27); how many, how fast and how hard are Claude's, NOT approved.
import { BEARER, CHASING, KINDS, KNEELER, clearHorde, removeHotdog, spawnHotdog } from './horde.js';
import { ALTAR, DECKS, DECKS_CP, IN, LOST, OUT, ROOM, onDeck } from './deckplan.js';
import { T, assemble, choirKill, disperse, drop, guard, kneel, lit, lordKill, packLords, slotOf, standing, stepChoir, stepLords, sung, wake } from './lords.js';
import { clearFinale, finaleWoke, layFinale, packFinale, startHold, stepFinale, stepHold } from './finale.js';
import { gunOf } from './rifles.js';

export const ACTS = ['in', 'fight', 'clear', 'altar', 'on', 'hold']; // (hold: the last deck's magnet's on the altar, and coming on. finale.js)
export const D = {
  gather: 8, // s from the first of you on to a deck, till it starts and the rest are fetched
  back: 0.9, fall: 20, // s till you're back; health it costs
  near: 7.5, // m from the ones who are praying before they notice you
  every: 3, // s between a few more of them
  candles: 75, // s each of the other two's candles last
  cake: [35, 85], pass: 10, look: [2, 8], // s till it first goes over, and between; how long it takes; from when till when they all look up at it
  plug: 2.9, lone: 25, // m from the altar; s the bots leave that to you, and who to wake
  end: 13, // s of the magnet being on, till it's over
};
// n: how many of you. pray: there when you come in; come: over the edge after that, before the one who leads them's up, and once it is; most: at once
const CROWD = [
  { pray: (n) => 2 + 1.8 * n, come: (n) => n, late: (n) => 1 + n, most: (n) => 3 + 1.8 * n },
  { pray: (n) => 2 + 1.6 * n, come: (n) => 2 + 1.5 * n, late: (n) => 1 + 1.4 * n, most: (n) => 2 + 1.6 * n },
  { pray: () => 0, come: () => 1e9, late: () => 1e9, most: (n) => 1 + 1.2 * n },
];
export const DECK_PACE = { slots: 2, every: 1.5 };
// The cake's five minutes (the Groom, Dec 27: “the cake is only 5 minutes from crashing out of orbit”), from the scene before the first deck (nearly.js) to the magnet going on, over all three.
// Go down on a deck and you start that deck again, and the time goes on. Run out of it, and the cake's gone: back to the first door, with five minutes again.
// [s left, who says so]; and s from it burning up to you being back at the first door. The numbers are Claude's, NOT approved
export const CLOCK = { long: 300, calls: [[240, 'tick4'], [180, 'tick3'], [120, 'tick2'], [60, 'tick1'], [30, 'tick0']], after: 6 }; // how many of the crowd can go for one of you at once, and s from one of its swings to the next
const beat = (world, what, more = {}) => world.events.push({ k: 'deck', what, ...more });
const real = (world) => { const all = [...world.players.values()]; const some = all.filter((p) => !p.bot); return some.length ? some : all; };
// (on your own, or with only bots, the Choir's three and not five)
const singers = (world) => ([...world.players.values()].filter((p) => !p.bot).length > 1 ? 5 : 3);

// There's only the one fight now (the Groom, Dec 27: “why is the fight split into three still? … I told you to combine them”): the big deck. The first two stay in the code, and out of the game
export const FINAL = 2;
export function enterDecks(world, d) {
  d.deck = d.hall = FINAL;
  d.sky ??= CLOCK.long;
  // (back for another go at the same one: fewer of the crowd each time, down to a bit over half. As on level 1's street)
  d.goes = d.dk?.n === d.deck ? (d.goes ?? 0) + 1 : 0;
  lay(world, d, d.deck);
}
export const deckCp = () => DECKS_CP; // (the one fight is the first checkpoint's)

// One of the decks, ready for you: shut at the far end, and whoever's on it with their backs to you
function lay(world, d, n) {
  const h = world.horde;
  clearHorde(h);
  world.hazards.length = 0;
  (d.deck = n), (d.slain ??= []);
  const many = Math.max(1, world.players.size);
  if (d.dk?.n !== n) d.goes = 0;
  const ease = Math.max(0.55, 1 - 0.15 * (d.goes ?? 0));
  const V = (d.dk = { n, ease, act: 'in', t: 0, first: -1, lords: [], choir: null, knife: null, noKnife: 0, out: new Map(), come: Math.round(CROWD[n].come(many) * ease), late: Math.round(CROWD[n].late(many) * ease), next: 0, over: 0, cake: -1, bearers: 0, due: [], cakeIn: D.cake[0] });
  IN.forEach((g, k) => (world.gates[g] = k < n ? 1 : 0));
  OUT.forEach((g, k) => (world.gates[g] = k < n && n !== FINAL ? 0 : 1)); // (and nothing back there now)
  world.gates[ROOM.gate] = n ? 0 : 1; // (it goes in a moment: stepDecks)
  const o = DECKS[n];
  // the ones who are praying: rows of them, some way in
  const pray = n === 2 ? layFinale(world, V, many, d) : Math.round(CROWD[n].pray(many) * ease);
  const wide = 7;
  for (let k = 0; k < pray; k++) {
    const row = Math.floor(k / wide);
    const of = Math.min(wide, pray - row * wide);
    crawl(world, { kind: 'walk', x: ((k % wide) - (of - 1) / 2) * 3 + (row % 2 ? 0.8 : 0), y: 0, z: o.z1 - 10.5 - row * 2.6, yaw: 0, spread: 0.3 }, KNEELER);
  }
  for (const l of o.lords) if (n < 2 || !d.slain.includes(l[0])) kneel(world, V, l, many * ease);
  if (V.plain) for (const L of V.lords) L.cuts = 3; // (no shell on it, in the one big fight)
  if (n === 2) for (const what of d.slain) V.lords.push({ what, small: 0, id: -1, home: o.lords.find((l) => l[0] === what).slice(1, 3), hp: 0, max: 1, up: true, dead: true, cuts: 3, gaze: 0, open: 0, do: 'walk' });
  h.rules = (id, dmg, by, cause) => guard(world, V, id, dmg, by, cause);
}
const crawl = (world, at, kind) => spawnHotdog(world.horde, kind, at, false, world.rand);

const put = (world, V, p, k = 0) => {
  const [x, y, z] = DECKS[V.n].rail;
  p.m = { x: x - 1.6 - (k % 5) * 1.4, y, z: z - 0.4 - Math.floor(k / 5) * 1.2, vx: 0, vy: 0, vz: 0, g: 1, yaw: 0, pitch: 0, k: 1, h: 0, lp: 2 };
  p.c.kd = 0;
};
const raise = (world, p) => {
  if (p.c.down) world.events.push({ k: 'heal', p: p.id, up: 1 });
  (p.c.down = 0), (p.revive = 0), (p.c.held = null), (p.c.hp = p.c.maxHp);
};

// Before each step of yours (sim.js applyInput)
export function readyDeck(world, p) {
  p.c.gun = gunOf(p.c.role); // (a rifle in your hands, out here: rifles.js)
  if (p.m.lp !== 2) Object.assign(p.m, { lp: 2, ju: 0, bu: 0, jh: 0 }), delete p.m.fu;
}

// Nobody's after you yet; or they've stopped, to watch the cake go by; or it's all over (horde.js calm)
export const deckCalm = (world) => { const V = world.dir.dk; return Boolean(V) && (V.act === 'in' || V.act === 'on' || V.over > 0) ? 'still' : false; };
// Which way they're facing while they are (the magnet's on: right at you)
export function deckFace(world, x, z) {
  const V = world.dir.dk;
  if (V?.act !== 'on' || V.t < 3.4) return 0;
  const p = [...world.players.values()].reduce((a, o) => (!a || Math.hypot(o.m.x - x, o.m.z - z) < Math.hypot(a.m.x - x, a.m.z - z) ? o : a), null);
  return p ? Math.atan2(-(p.m.x - x), -(p.m.z - z)) : 0;
}

// Every tick. tell: somebody says something, once a game; remind: and again if you've had to start the deck again; over: that's the end of it
export function stepDecks(world, d, dt, talk) {
  const V = d.dk;
  if (!V) return;
  const { tell, over } = talk;
  const h = world.horde;
  const many = Math.max(1, world.players.size);
  const o = DECKS[V.n];
  V.t += dt;
  // (the cake's five minutes)
  if (d.sky !== undefined && V.act !== 'on') {
    if (d.burnt !== undefined) return void ((d.burnt -= dt) <= 0 && talk.again?.());
    const was = d.sky;
    d.sky -= dt;
    for (const [s, id] of CLOCK.calls) if (was > s && d.sky <= s) talk.remind(id);
    if (d.sky <= 0) {
      (d.burnt = CLOCK.after), (d.sky = 0);
      clearFinale(world, V), clearHorde(h), (V.knife = null), drop(world, V);
      beat(world, 'burnt'), talk.remind('burnt'), talk.remind('burntb');
      return;
    }
  }
  falls(world, V, dt);
  const up = standing(world, V);
  const who = real(world);

  if (V.act === 'in') {
    if (V.t > ROOM.opens) world.gates[ROOM.gate] = 0;
    if (V.t > (V.n ? 1.2 : ROOM.opens + 1.4)) V.n === 0 ? (tell('dk1'), tell('dk1b')) : V.n === 2 && (tell('dk20'), tell('dk20b'));
    const on = who.filter((p) => !p.c.down && onDeck(V.n, p.m.x, p.m.z));
    if (on.length && V.first < 0) V.first = V.t;
    const near = V.n < 2 && on.some((p) => near_(h, p) < D.near);
    const all = who.every((p) => p.c.down || on.includes(p));
    if (V.first >= 0 && (V.hit || (all && (near || V.t - V.first > (V.n < 2 ? 6 : 1.5))) || V.t - V.first > D.gather)) begin(world, V, talk);
    return;
  }
  if (V.act === 'hold') {
    edges(world, V), knife(world, V, dt, up, many, talk);
    if (stepHold(world, V, dt, up, talk, climb)) switchOn(world, V, null);
    return;
  }
  if (V.act === 'on') {
    if (V.t > 0.8) tell('dk30'), tell('dk30b');
    if (V.t > 3.4 && !V.turned) (V.turned = true), beat(world, 'turned');
    if (V.t > 7) tell('dk31');
    if (V.t > D.end) over();
    return;
  }

  // the cake goes over, and they all stop to look (the plan's “the cake's the clock”)
  if (V.act === 'fight' && V.n > 0 && (V.cakeIn -= dt) <= 0) (V.cakeIn = D.cake[1]), (V.cake = 0), beat(world, 'cake');
  if (V.cake >= 0) {
    V.cake += dt;
    V.over = V.cake > D.look[0] && V.cake < D.look[1] ? 1 : 0;
    if (V.over) tell('dk25'), tell('dk25b');
    if (V.cake > D.pass) V.cake = -1;
  }
  edges(world, V);
  knife(world, V, dt, up, many, talk);
  if (!(V.over > 0)) stepChoir(world, V, dt);
  stepLords(world, V, dt, singers(world));

  if (V.act === 'fight') fight(world, d, V, dt, many, up, talk);
  else if (V.act === 'clear') {
    // through to the next one: the first of you past the door
    if (who.some((p) => !p.c.down && p.m.z < o.z0 - 3)) {
      const dk = V.n + 1;
      lay(world, d, dk);
      world.checkpoint = deckCp(d);
      for (const { c } of world.players.values()) c.corks = Math.max(c.corks, 6);
      world.events.push({ k: 'checkpoint', cp: world.checkpoint });
    }
  } else if (V.act === 'altar') {
    // the magnet goes in: whoever gets there first
    if (V.t > 1.5) tell('dk29');
    const by = up.find((p) => Math.hypot(Math.max(0, Math.abs(p.m.x - ALTAR.x) - ALTAR.w), Math.max(0, Math.abs(p.m.z - ALTAR.z) - ALTAR.d)) < D.plug - 1.2 && (!p.bot || who.includes(p) || V.t > D.lone));
    if (by && V.plain) startHold(world, V), beat(world, 'plug', { p: by.id }); // (and it takes a while to come on: finale.js)
    else if (by) switchOn(world, V, by);
  }
}
// The magnet's on: and every one that's left, all round the edge, turns round and looks at you
function switchOn(world, V, by) {
  const o = DECKS[V.n];
  clearFinale(world, V);
  (V.act = 'on'), (V.t = 0), (V.knife = null);
  clearHorde(world.horde);
  for (let k = 0; k < 22; k++) { const a = (k / 22) * Math.PI * 2; crawl(world, { kind: 'walk', x: Math.sin(a) * (o.x1 - 1.6), y: 0, z: (o.z0 + o.z1) / 2 + Math.cos(a) * ((o.z1 - o.z0) / 2 - 1.6), yaw: 0, spread: 0 }, KNEELER); }
  for (const p of world.players.values()) if (p.c.down) raise(world, p);
  beat(world, by ? 'plug' : 'charged', by ? { p: by.id } : {});
}
const near_ = (h, p) => { let d = 99; for (let i = 0; i < h.used; i++) if (h.on[i]) d = Math.min(d, Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z)); return d; };

// Everybody's on it: the door shuts behind you, and up they get, all at once
function begin(world, V, { tell, remind }) {
  const h = world.horde;
  (V.act = 'fight'), (V.t = 0), (V.next = 2);
  world.gates[IN[V.n]] = 1;
  let k = 0;
  for (const p of world.players.values()) {
    if (p.c.down) raise(world, p), put(world, V, p, k++);
    else if (!onDeck(V.n, p.m.x, p.m.z) && !(V.out.get(p.id) > 0)) put(world, V, p, k++), beat(world, 'fetched', { p: p.id });
  }
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === KNEELER) (h.aggro[i] = 1), (h.state[i] = CHASING), (h.yaw[i] += world.rand() - 0.5);
  beat(world, 'begin', { n: V.n });
  V.woke = (L) => {
    if (V.plain) return finaleWoke(V, L, tell);
    if (V.n === 2) {
      if (!V.due.length && !V.lit) {
        // (the first of them: the other two's candles start to go)
        V.lit = true;
        V.due = V.lords.filter((o) => !o.up).map((o) => [world.rand(), o]).sort((a, b) => a[0] - b[0]).map(([, o], n) => ({ L: o, left: D.candles * (n + 1), of: D.candles * (n + 1) }));
        if (V.due.length) tell('dk22');
      }
      V.due = V.due.filter((q) => q.L !== L);
    }
    if (L.what === 'starer') remind(standing(world, V).length > 1 ? 'dk14' : 'dk16');
  };
  V.grabbed = () => tell('dk5');
  V.tooLong = () => tell('dk15');
  V.sang = () => remind('dk12');
  V.opened = () => tell('dk24');
  V.angry = () => { tell('dk13'); V.extra = (V.extra ?? 0) + 2 + Math.ceil(world.players.size / 2); };
}

function fight(world, d, V, dt, many, up, talk) {
  const { tell } = talk;
  const h = world.horde;
  if (V.plain) {
    if (V.t > 1.5) tell('fb1'), tell('fb1b');
    stepFinale(world, V, dt, many, up, talk, { climb, wake });
    if (V.lords.every((L) => L.dead)) {
      clearFinale(world, V);
      (V.act = 'altar'), (V.t = 0), (V.over = 0), (V.cake = -1), (V.knife = null);
      vanish(world);
      for (const p of world.players.values()) if (p.c.down) raise(world, p);
      beat(world, 'altar');
    }
    return;
  }
  const [lord] = V.lords;
  let kneelers = 0;
  let bearers = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i]) h.kind[i] === KNEELER ? kneelers++ : h.kind[i] === BEARER && bearers++;
  const most = CROWD[V.n].most(many) * V.ease;
  const waiting = () => (V.n < 2 && !lord.up ? V.come : V.come + V.late);
  // a few more, over the edges
  if ((V.next -= dt) <= 0 && !(V.over > 0)) {
    V.next = D.every;
    for (let k = 0; k < Math.ceil(many / 2) && waiting() + (V.extra ?? 0) > 0 && kneelers < most + (V.extra ?? 0); k++) {
      if (climb(world, V, KNEELER, up) < 0) break;
      kneelers++;
      if (V.extra > 0) V.extra--;
      else if (V.come > 0) V.come--;
      else V.late--;
    }
  }
  if (V.n === 0) {
    if (!V.bearers && (kneelers < CROWD[0].pray(many) / 2 || V.t > 20)) bring(world, V, up);
    if (V.bearers && !lord.up && ((kneelers < 3 && !bearers) || V.t > 50)) wake(world, V, lord);
  }
  if (V.n === 1) {
    if (!V.sangOnce && V.t > 4) (V.sangOnce = true), assemble(world, V, DECKS[1].choir, singers(world)), beat(world, 'choir'), tell('dk11'), tell('dk11b');
    if (V.choir?.done && !lord.up && V.t > 1) (V.hushT = (V.hushT ?? 0) + dt) > 1.8 && wake(world, V, lord);
  }
  if (V.n === 2) {
    if (!V.lit) {
      if (V.t > 5) tell('dk21');
      V.next = Math.max(V.next, 1.5); // (nobody's after you till you've hit one)
    }
    for (const q of V.due) if (!(V.over > 0)) q.left -= dt;
    for (const q of [...V.due]) if (q.left <= 0) tell('dk23'), wake(world, V, q.L);
  }
  // done?
  const dead = V.lords.every((L) => L.dead) && (V.n !== 1 || V.choir?.done);
  if (V.n === 2 && dead) {
    (V.act = 'altar'), (V.t = 0), (V.over = 0), (V.cake = -1), (V.knife = null);
    vanish(world);
    for (const p of world.players.values()) if (p.c.down) raise(world, p);
    beat(world, 'altar');
  } else if (V.n < 2 && dead && waiting() + (V.extra ?? 0) <= 0 && !kneelers && !bearers) {
    (V.act = 'clear'), (V.t = 0), (V.knife = null);
    disperse(world, V), drop(world, V);
    for (const p of world.players.values()) raise(world, p);
    world.gates[OUT[V.n]] = 0;
    beat(world, 'clear', { n: V.n });
    tell(V.n ? 'dk17' : 'dk7');
  }
}
// (there's nobody left to lead them: the rest go the way they all do)
function vanish(world) {
  const h = world.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i]) gone(world, i);
}
function gone(world, i) {
  const h = world.horde;
  beat(world, 'lost', { id: h.id[i], kind: h.kind[i], x: Math.round(h.x[i] * 10) / 10, y: Math.round(h.y[i] * 10) / 10, z: Math.round(h.z[i] * 10) / 10 });
  removeHotdog(h, i);
}

// Up over the edge, somewhere that isn't right on top of anybody
function climb(world, V, kind, up) {
  const o = DECKS[V.n];
  let best = null;
  for (let k = 0; k < 7; k++) {
    const side = world.rand();
    const e = 0.55;
    const [x, z, yaw] = side < 0.4 ? [o.x0 + e, 0, -Math.PI / 2] : side < 0.8 ? [o.x1 - e, 0, Math.PI / 2] : [0, o.z0 + e, Math.PI];
    const at = { x: side < 0.8 ? x : o.x0 + 2 + world.rand() * (o.x1 - o.x0 - 4), z: side < 0.8 ? o.z0 + 2 + world.rand() * (o.z1 - o.z0 - 6) : z, yaw };
    if (side >= 0.8 && Math.abs(at.x) < 3.4) at.x = 3.6 * Math.sign(at.x || 1); // (not in the doorway)
    const d = Math.min(...up.map((p) => Math.hypot(p.m.x - at.x, p.m.z - at.z)), 99);
    const score = Math.abs(d - 11);
    if (!best || score < best.score) best = { ...at, score };
  }
  const i = spawnHotdog(world.horde, kind, { kind: 'hole', x: best.x, y: 0, z: best.z, yaw: best.yaw, spread: 0 }, true, world.rand);
  if (i >= 0) beat(world, 'climb', { x: Math.round(best.x * 10) / 10, z: Math.round(best.z * 10) / 10 });
  return i;
}
function bring(world, V, up) {
  if (climb(world, V, BEARER, up) >= 0) V.bearers++, (V.noKnife = 0), beat(world, 'bearer');
}

// The knife: on the floor, or in somebody's hand, and melting
function knife(world, V, dt, up, many, { tell, remind }) {
  const K = V.knife;
  const h = world.horde;
  let bearer = false;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === BEARER) bearer = true;
  if (bearer && V.bearers && seen(h)) tell('dk2'), tell('dk2b');
  const carver = V.lords.find((L) => L.what === 'carver' && L.up && !L.dead);
  if (carver && carver.cuts < 3 && V.t > 1) (V.shelled = (V.shelled ?? 0) + dt) > 3 && (tell('dk3'), tell('dk3b'), remind('dk4'));
  if (K) {
    K.left -= dt;
    const p = world.players.get(K.by);
    // (they've gone down, or over the edge: it's where they were)
    if (K.by !== undefined && (!p || p.c.down || V.out.get(p.id) > 0)) p && onDeck(V.n, p.m.x, p.m.z, 0.3) ? Object.assign(K, { by: undefined, x: p.m.x, z: p.m.z }) : (V.knife = null);
    else if (K.left <= 0) (V.knife = null), beat(world, 'melt', { p: K.by });
    else if (K.by === undefined) {
      const q = up.filter((o) => o.m.y < 1.5 && !o.c.held && Math.hypot(o.m.x - K.x, o.m.z - K.z) < T.knife.take && (!o.bot || K.age > 2.5))[0];
      K.age = (K.age ?? 0) + dt;
      if (q) (V.knife = { by: q.id, left: T.knife.lasts }), beat(world, 'knife', { p: q.id });
    }
  }
  // there's always one coming, while there's a shell to cut and nobody's got it
  if (!V.knife && !bearer && carver && carver.cuts < 3 && !(V.over > 0)) { if ((V.noKnife += dt) > T.knife.next) bring(world, V, up); } else V.noKnife = 0;
}

// Over the edge: you, and them
function falls(world, V, dt) {
  let k = 0;
  for (const p of world.players.values()) {
    const left = V.out.get(p.id) ?? 0;
    if (left > 0) {
      if (left > dt) { V.out.set(p.id, left - dt); continue; }
      V.out.delete(p.id);
      put(world, V, p, k++);
      beat(world, 'back', { p: p.id });
      if (V.act !== 'on') world.hurt(p, D.fall, p.m.x, p.m.z, true);
      continue;
    }
    if (p.m.y > LOST) continue;
    if (p.c.down) { put(world, V, p, k++); continue; } // (they went over as they went down)
    V.out.set(p.id, D.back), (p.falls = (p.falls ?? 0) + 1);
    beat(world, 'fell', { p: p.id, n: V.n });
  }
  for (const id of V.out.keys()) if (!world.players.has(id)) V.out.delete(id);
}
function edges(world, V) {
  const h = world.horde;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || KINDS[h.kind[i]].own || h.y[i] > -2.2) continue;
    if (h.state[i] === 0 /* CLIMBING */) continue;
    gone(world, i);
  }
}

// Anything that happens (director.js onEvent)
export function deckEvent(world, e, { tell }) {
  const V = world.dir.dk;
  if (!V) return;
  if (V.act === 'in' && (e.k === 'hit' || e.k === 'kill')) V.hit = true;
  if (V.act === 'in' && e.k === 'deck' && e.what === 'up') V.hit = true;
  if (e.k !== 'kill') return;
  if (choirKill(world, V, e.id)) return;
  const L = lordKill(world, V, e.id);
  if (L) { if (V.n === 2) world.dir.slain.push(L.what); return; }
  if (e.kind === BEARER && !V.knife && !V.plain && onDeck(V.n, e.x, e.z, -1)) { // (no knife in the last deck's one big fight: finale.js)
    const o = DECKS[V.n];
    V.knife = { x: Math.max(o.x0 + 1, Math.min(o.x1 - 1, e.x)), z: Math.max(o.z0 + 1, Math.min(o.z1 - 1, e.z)), left: T.knife.lies };
    beat(world, 'dropped', { x: V.knife.x, z: V.knife.z });
  }
}

const r1 = (v) => Math.round(v * 10) / 10;
export function packDecks(d) {
  const V = d.dk;
  const K = V.knife;
  const c = V.choir;
  return {
    n: V.n, a: ACTS.indexOf(V.act), t: Math.round(V.t * 100) / 100, L: packLords(V),
    ...(d.sky !== undefined ? { cl: Math.round(d.sky * 10) / 10 } : {}), ...(d.burnt !== undefined ? { bt: 1 } : {}),
    ...(K ? { kn: K.by !== undefined ? [K.by, r1(K.left)] : [0, r1(K.left), r1(K.x), r1(K.z)] } : {}),
    ...(c && !c.done ? { ch: { r: c.row.map((o) => o.id), l: lit(c), n: c.next, s: sung(c) ? 1 : 0 } } : {}),
    ...(V.due.length ? { du: V.due.map((q) => [q.L.id, Math.round((100 * q.left) / q.of)]) } : {}),
    ...(V.cake >= 0 ? { ck: Math.round(V.cake * 100) / 100 } : {}),
    ...(V.out.size ? { ou: [...V.out.keys()] } : {}),
    ...packFinale(V),
  };
}

// (a Bearer that's up on the deck, for anybody to see)
function seen(h) {
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === BEARER && h.y[i] > -0.2) return true;
  return false;
}
