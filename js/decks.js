// The altar encounter. One arena, from the entrance to the magnet.
import { CHASING, KINDS, KNEELER, clearHorde, removeHotdog, spawnHotdog } from './horde.js';
import { breathing } from './overheard.js';
import { ALTAR, DECKS, DECKS_CP, FIVE, IN, LOST, OUT, ROOM, STORY, onDeck } from './deckplan.js';
import { T as FIVES, fiveEvent, guardFive, layFive, packFive, plugged, startAt, stepFive, stillAt } from './gunfight.js'; // (the last fight as a gunfight: FIVE)
import { inside as onTier } from './tiers.js';
import { guard, kneel, lordKill, packLords, standing, stepLords, wake } from './lords.js';
import { G, GUNS, gunOf } from './guns.js';
import { clearFinale, finaleWoke, layFinale, packFinale, startHold, stepFinale, stepHold } from './finale.js';

export const ACTS = ['in', 'fight', 'clear', 'altar', 'on', 'hold', 'late']; // (late: gunfight.js, the cake's come down) (hold: the last deck's magnet's on the altar, and coming on. finale.js)
export const D = {
  gather: 8, // s from the first of you on to a deck, till it starts and the rest are fetched
  back: 0.9, fall: 20, // s till you're back; health it costs
  cake: [35, 85], pass: 10, look: [2, 8], // s till it first goes over, and between; how long it takes; from when till when they all look up at it
  plug: 2.9, lone: 25, // m from the altar; s the bots leave that to you, and who to wake
  end: 13, // s of the magnet being on, till it's over
  shield: { wait: 4, full: 3 }, // s without being hurt till it starts coming back, and from nothing to all of it
  won: 4, // s from the last of the three going down till it's over, without the story
};
export const DECK_PACE = { slots: 2, every: 1.5 };
const beat = (world, what, more = {}) => world.events.push({ k: 'deck', what, ...more });
const real = (world) => { const all = [...world.players.values()]; const some = all.filter((p) => !p.bot); return some.length ? some : all; };
export function enterDecks(world, d) {
  d.deck = 0;
  // (back for another go at the same one: fewer of the crowd each time, down to a bit over half. As on level 1's street)
  d.goes = d.dk?.n === d.deck ? (d.goes ?? 0) + 1 : 0;
  lay(world, d, d.deck);
}
export const deckCp = (d) => DECKS_CP + (FIVE ? d?.tier ?? 0 : 0); // (one for each tier: the Groom, Jan 2)

function lay(world, d, n) {
  const h = world.horde;
  clearHorde(h);
  world.hazards.length = 0;
  (d.deck = n), (d.slain ??= []);
  const many = Math.max(1, world.players.size);
  if (d.dk?.n !== n) d.goes = 0;
  const ease = Math.max(0.55, 1 - 0.15 * (d.goes ?? 0));
  const V = (d.dk = { n, ease, act: 'in', t: 0, first: -1, lords: [], out: new Map(), next: 0, over: 0, cake: -1, cakeIn: D.cake[0] });
  IN.forEach((g, k) => (world.gates[g] = k < n ? 1 : 0));
  OUT.forEach((g, k) => (world.gates[g] = k < n ? 0 : 1));
  world.gates[ROOM.gate] = n ? 0 : 1; // (it goes in a moment: stepDecks)
  const o = DECKS[n];
  // the ones who are praying: rows of them, some way in
  if (FIVE) layFive(world, V, d);
  const pray = FIVE ? 0 : layFinale(world, V, many, d);
  if (FIVE) V.guns = 1;
  const wide = 7;
  for (let k = 0; k < pray; k++) {
    const row = Math.floor(k / wide);
    const of = Math.min(wide, pray - row * wide);
    crawl(world, { kind: 'walk', x: ((k % wide) - (of - 1) / 2) * (V.guns ? 4 : 3) + (row % 2 ? 0.8 : 0), y: 0, z: o.z1 - (V.guns ? G.crowd.from : 10.5) - row * (V.guns ? 3.3 : 2.6), yaw: 0, spread: 0.3 }, KNEELER);
  }
  for (const l of o.lords) if (!d.slain.includes(l[0])) kneel(world, V, l, many * ease);
  if (V.plain) for (const L of V.lords) L.cuts = 3; // (no shell on it, in the one big fight)
  for (const what of d.slain) V.lords.push({ what, small: 0, id: -1, home: o.lords.find((l) => l[0] === what).slice(1, 3), hp: 0, max: 1, up: true, dead: true, cuts: 3, gaze: 0, open: 0, do: 'walk' });
  h.rules = (id, dmg, by, cause) => (FIVE ? guardFive : guard)(world, V, id, dmg, by, cause);
}
const crawl = (world, at, kind) => spawnHotdog(world.horde, kind, at, false, world.rand);

const put = (world, V, p, k = 0) => {
  const [x, y, z] = FIVE ? startAt(V, k) : [DECKS[V.n].rail[0] - 1.6 - (k % 5) * 1.4, DECKS[V.n].rail[1], DECKS[V.n].rail[2] - 0.4 - Math.floor(k / 5) * 1.2];
  p.m = { x, y, z, vx: 0, vy: 0, vz: 0, g: 1, yaw: 0, pitch: 0, k: 1, h: 0, lp: 2 };
  p.c.kd = 0;
};
const lie = (world, V, p, k) => {
  put(world, V, p, k);
  if (p.edge && (!FIVE || p.edge[1] >= 0)) [p.m.x, p.m.y, p.m.z] = p.edge;
};
// Nobody's left in the room before it once it's begun: it's sealed. (Whoever joins, or comes back after their phone's dropped out, starts in there; and anybody who got up beside them was shut in too, with nobody
// able to lose till the clock ran out.) So they're put with whoever's up and on their feet, or where everybody starts
const { x1: RX, z0: RZ, z1: RE, high: RH } = ROOM;
const IN_Z = DECKS[0].z1 + 0.05;
const leftBehind = ({ x, y, z }) => y > -1 && y < RH && (z > RZ - 0.6 ? z < RE + 0.4 && Math.abs(x) < RX + 0.4 : z > IN_Z && Math.abs(x) < 2.6 && y < 3.6);
function fetch(world, V) {
  let k = 0;
  for (const p of world.players.values()) {
    if (!leftBehind(p.m)) continue;
    const by = [...world.players.values()].find((q) => q !== p && !q.c.down && q.m.g && q.m.y > -0.5 && onDeck(V.n, q.m.x, q.m.z));
    put(world, V, p, k++);
    if (by) (p.m.x = by.m.x), (p.m.y = by.m.y), (p.m.z = by.m.z);
    beat(world, 'fetched', { p: p.id });
  }
}
const raise = (world, p) => {
  if (p.c.down) world.events.push({ k: 'heal', p: p.id, up: 1 });
  (p.c.down = 0), (p.revive = 0), (p.c.held = null), (p.c.hp = p.c.maxHp);
};

// Before each step of yours (sim.js applyInput)
export function readyDeck(world, p) {
  if (p.m.lp !== 2) Object.assign(p.m, { lp: 2, ju: 0, bu: 0, jh: 0 }), delete p.m.fu;
}

// Nobody's after you yet; or they've stopped, to watch the cake go by; or it's all over (horde.js calm)
export const deckCart = (world) => (FIVE ? plugged(world, world.dir.dk) : null); // (what some of the Kneelers are after: gunfight.js)
export const deckCalm = (world) => { const V = world.dir.dk; return FIVE && V?.act === 'fight' ? stillAt(V) : Boolean(V) && (V.act === 'in' || V.act === 'on' || V.act === 'late' || V.over > 0) ? 'still' : false; };
// Which way they're facing while they are (the magnet's on: right at you)
export function deckFace(world, x, z) {
  const V = world.dir.dk;
  if (FIVE && V?.act === 'fight') return Math.PI;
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
  falls(world, V, dt);
  if (FIVE && V.act !== 'in') fetch(world, V);
  if (GUNS) for (const { c } of world.players.values()) if ((c.gun = gunOf(c.role))) V.guns = 1; // (guns.js)
  // your shield (his, Dec 28): leave off being hit for a while, and it all comes back, quick. shield.js draws it
  for (const { c } of world.players.values()) {
    if (c.hp < c.lastDeckHp) c.recoverAt = world.time + D.shield.wait;
    if (!c.down && world.time >= c.recoverAt) c.hp = Math.min(c.maxHp, c.hp + (c.maxHp / D.shield.full) * dt);
    c.lastDeckHp = c.hp;
  }
  if (FIVE && V.act === 'fight') breathing(world, V);
  const up = standing(world, V);
  const who = real(world);

  if (V.act === 'in' && FIVE) return void (V.t > 0 && begin(world, V, talk)); // (you come to in the middle of them: gunfight.js)
  if (V.act === 'in') {
    if (V.t > ROOM.opens) world.gates[ROOM.gate] = 0;
    if (V.t > 2) tell('dk20'), tell('dk20b');
    const on = who.filter((p) => !p.c.down && onDeck(V.n, p.m.x, p.m.z));
    if (on.length && V.first < 0) V.first = V.t;
    const all = who.every((p) => p.c.down || on.includes(p));
    if (V.first >= 0 && (V.hit || (all && V.t - V.first > 1.5) || V.t - V.first > D.gather)) begin(world, V, talk);
    return;
  }
  if (V.act === 'clear') return void (V.t > (FIVE ? FIVES.won : D.won) && over());
  if (FIVE) return void (edges(world, V), stepFive(world, V, dt, many, up, d));
  if (V.act === 'hold') {
    edges(world, V);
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
  if (STORY && V.act === 'fight' && (V.cakeIn -= dt) <= 0) (V.cakeIn = D.cake[1]), (V.cake = 0), beat(world, 'cake');
  if (V.cake >= 0) {
    V.cake += dt;
    V.over = V.cake > D.look[0] && V.cake < D.look[1] ? 1 : 0;
    if (V.over) tell('dk25'), tell('dk25b');
    if (V.cake > D.pass) V.cake = -1;
  }
  edges(world, V);
  stepLords(world, V, dt);
  if (V.act === 'fight') fight(world, V, dt, many, up, talk);
  else if (V.act === 'altar') {
    stepFinale(world, V, dt, many, up, talk, { climb, wake });
    // the magnet goes in: whoever gets there first
    if (V.t > 1.5) tell('dk29');
    const by = up.find((p) => Math.hypot(Math.max(0, Math.abs(p.m.x - ALTAR.x) - ALTAR.w), Math.max(0, Math.abs(p.m.z - ALTAR.z) - ALTAR.d)) < D.plug - 1.2 && (!p.bot || who.includes(p) || V.t > D.lone));
    if (by) startHold(world, V), beat(world, 'plug', { p: by.id }); // (and it takes a while to come on: finale.js)
  }
}
// The magnet's on: and every one that's left, all round the edge, turns round and looks at you
function switchOn(world, V, by) {
  const o = DECKS[V.n];
  clearFinale(world, V);
  (V.act = 'on'), (V.t = 0);
  clearHorde(world.horde);
  for (let k = 0; k < 22; k++) { const a = (k / 22) * Math.PI * 2; crawl(world, { kind: 'walk', x: Math.sin(a) * (o.x1 - 1.6), y: 0, z: (o.z0 + o.z1) / 2 + Math.cos(a) * ((o.z1 - o.z0) / 2 - 1.6), yaw: 0, spread: 0 }, KNEELER); }
  for (const p of world.players.values()) if (p.c.down) raise(world, p);
  beat(world, by ? 'plug' : 'charged', by ? { p: by.id } : {});
}
// Everybody's on it: the door shuts behind you, and up they get, all at once
function begin(world, V, { tell }) {
  const h = world.horde;
  (V.act = 'fight'), (V.t = 0), (V.next = 2);
  world.gates[IN[V.n]] = 1;
  let k = 0;
  for (const p of world.players.values()) {
    if (p.c.down) raise(world, p), put(world, V, p, k++);
    else if ((FIVE || !onDeck(V.n, p.m.x, p.m.z)) && !(V.out.get(p.id) > 0)) put(world, V, p, k++), beat(world, 'fetched', { p: p.id });
  }
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === KNEELER) (h.aggro[i] = 1), (h.state[i] = CHASING), (h.yaw[i] += world.rand() - 0.5);
  beat(world, 'begin', { n: V.n });
  V.woke = (L) => finaleWoke(V, L, tell);
}

function fight(world, V, dt, many, up, talk) {
  if (V.t > 1.5) talk.tell('fb1'), talk.tell('fb1b');
  stepFinale(world, V, dt, many, up, talk, { climb, wake });
  if (!V.lords.every((L) => L.dead)) return;
  Object.assign(V, { act: STORY ? 'altar' : 'clear', t: 0, over: 0, cake: -1 });
  for (const p of world.players.values()) if (p.c.down) raise(world, p);
  // (no story: that's it, and whoever's left goes the way of the rest of them)
  if (!STORY) {
    clearFinale(world, V);
    for (let i = 0; i < world.horde.used; i++) if (world.horde.on[i]) gone(world, i);
    return;
  }
  beat(world, 'altar');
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
function falls(world, V, dt) {
  let k = 0;
  for (const p of world.players.values()) {
    const left = V.out.get(p.id) ?? 0;
    if (left > 0) {
      if (left > dt) { V.out.set(p.id, left - dt); continue; }
      V.out.delete(p.id);
      put(world, V, p, k++);
      beat(world, 'back', { p: p.id });
      if (STORY && V.act !== 'on' && V.act !== 'clear') world.hurt(p, D.fall, p.m.x, p.m.z, true);
      continue;
    }
    // (where they were last stood, and not right on the edge: where they'll be lying if they go over it)
    if (p.m.g && p.m.y > -0.5 && onDeck(V.n, p.m.x, p.m.z)) { const o = DECKS[V.n]; p.edge = FIVE ? onTier(p.m.x, p.m.y, p.m.z) : [Math.max(o.x0 + 1.2, Math.min(o.x1 - 1.2, p.m.x)), Math.max(0, p.m.y), Math.max(o.z0 + 1.2, Math.min(o.z1 - 1.2, p.m.z))]; }
    if (p.m.y > LOST) continue;
    // over the edge's dead (his, Dec 28: “falling off the level represents death, not a reset”): down, as if they'd been killed, and lying where they went over, so that somebody can get to them
    if (!STORY && !p.c.down && !['clear', 'on', 'late'].includes(V.act)) {
      (p.falls = (p.falls ?? 0) + 1), beat(world, 'fell', { p: p.id, n: V.n });
      if (world.hurt(p, 1e5, p.m.x, p.m.z, true) && p.c.down) {
        lie(world, V, p, k++);
        continue;
      }
      // (nothing can kill them: playtesting)
      p.falls--, V.out.set(p.id, D.back);
      continue;
    }
    if (!STORY && p.c.down) { lie(world, V, p, k++); continue; }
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
export function deckEvent(world, e) {
  const V = world.dir.dk;
  if (!V) return;
  if (V.act === 'in' && (e.k === 'hit' || e.k === 'kill')) V.hit = true;
  if (V.act === 'in' && e.k === 'deck' && e.what === 'up') V.hit = true;
  if (FIVE) return void fiveEvent(world, V, e);
  if (e.k !== 'kill') return;
  const L = lordKill(world, V, e.id);
  if (L) world.dir.slain.push(L.what);
}

export function packDecks(d) {
  const V = d.dk;
  return {
    n: V.n, a: ACTS.indexOf(V.act), t: Math.round(V.t * 100) / 100, L: packLords(V),
    ...(V.cake >= 0 ? { ck: Math.round(V.cake * 100) / 100 } : {}),
    ...(V.out.size ? { ou: [...V.out.keys()] } : {}),
    ...(FIVE ? packFive(V) : packFinale(V)), ...(V.guns ? { gu: 1 } : {}),
  };
}
