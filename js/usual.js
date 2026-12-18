// "The usual?" — the first party minigame (a prototype, Dec 2026). No three.js
// here: it's the rules, run by sim.js on the host (and in solo, which is a
// host with one player), the same way Level 1's world is.
//
// The cart guy calls an order for each team: three things in a row (a bun, a
// sausage, mustard...). The cart flings everything into the air. Shoot your
// team's NEXT item to add it to your order; shoot a wrong one and the last
// thing you'd added falls off. Every item hit is gone for everyone, so you
// can also shoot the other team's next item before they do. A finished
// order scores a point for the team. When the clock runs out the team with
// more orders wins; the winning team's best shot hands out sips, and if the
// Groom's team loses, the Groom drinks too.
// A few zombie hotdogs shamble in from the ends of the street: one that
// reaches you slimes you (no shooting for a moment). Two hits knock one over.
//
// Solo (practice): you're on Team Tomato Sauce against a CPU Team Mustard
// that finishes an item every few seconds.
//
// Every number in TEST is Claude's pick for the prototype, NOT approved by
// the Groom.

import { PLAYER, spawnState, stepPlayer } from './sim.js';
import { setGeometry, setGates } from './geo.js';

export const TEST = {
  round: 75, // s a round lasts
  results: 14, // s on the results screen before the next round
  pickTime: 10, // s the winner has to pick who drinks
  handout: 2, // sips the winner hands out
  launchEvery: 0.55, // s between items flung from the cart
  flight: [2.4, 3.2], // s an item stays in the air
  needChance: 0.45, // chance a launch is one of the items a team needs next
  itemRadius: 0.5, // m: how big an item is to the gun
  fireEvery: 0.22, // s between shots
  tank: 12, // shots per tank
  reload: 1.2, // s to refill (R, or by itself when empty)
  assist: 0.06, // rad: aim assist cone on a mouse (3.4°)
  assistTouch: 0.14, // rad: on a phone (8°)
  range: 60,
  dogs: 4, // zombie hotdogs on the street at once (5 with 3+ players)
  dogSpeed: 1.6, // m/s
  dogHp: 2, // hits to knock one over
  dogDown: 4, // s it stays down
  slime: 1.5, // s you can't shoot after a hotdog reaches you
  cpuEvery: 6.5, // s per item for the CPU team in solo
};

const GRAVITY = 6; // m/s² for flung items (floatier than real, so they hang in the air)
export const ITEMS = ['bun', 'sausage', 'mustard', 'sauce', 'onions', 'pickle'];
export const ITEM_NAMES = { bun: 'Bun', sausage: 'Sausage', mustard: 'Mustard', sauce: 'Tomato sauce', onions: 'Onions', pickle: 'Pickle' };
export const TEAMS = ['Tomato Sauce', 'Mustard'];
export const TEAM_COLORS = [0xd8352a, 0xe8b820];

// --- The street ------------------------------------------------------------------
// A short block: the road runs along z, buildings either side, the cart in
// the middle, low crates and a bench for cover, barriers across both ends.
export const ARENA = { halfW: 9, north: -24, south: 16, cart: { x: 0, z: -8 } };
const B = [];
const box = (x0, x1, z0, z1, h, kind) => B.push({ min: { x: x0, y: 0, z: z0 }, max: { x: x1, y: h, z: z1 }, kind, style: kind, gate: null });
// buildings (solid walls along the sidewalks' outer edges)
box(-16, -ARENA.halfW, ARENA.north - 4, ARENA.south + 4, 12, 'building');
box(ARENA.halfW, 16, ARENA.north - 4, ARENA.south + 4, 12, 'building');
// barriers across the ends of the block
box(-ARENA.halfW, ARENA.halfW, ARENA.north - 1, ARENA.north, 1.1, 'barrier');
box(-ARENA.halfW, ARENA.halfW, ARENA.south, ARENA.south + 1, 1.1, 'barrier');
// the cart
box(-1.4, 1.4, ARENA.cart.z - 0.7, ARENA.cart.z + 0.7, 1.4, 'cart');
// cover
box(-6.2, -4.8, 1, 2.4, 1, 'crate');
box(4.6, 6, -1.5, -0.1, 1, 'crate');
box(7.6, 8.4, 2.5, 6.5, 0.5, 'bench'); // along the right sidewalk (in the middle it blocked the view from the spawns)
box(-8.2, -7.4, -14, -12, 2.2, 'kiosk');
box(7.4, 8.2, -18, -16, 2.2, 'kiosk');
export const BOXES = B;

// The sim's collision runs on whichever level is loaded (geo.js); this loads
// the street. (sim.js loads Level 1 back for Level 1's worlds.)
export function useUsualGeometry() {
  setGeometry(BOXES, []);
  setGates({});
}

const SPAWNS = [
  [-3, 10], [3, 10], [-5, 12], [5, 12], [-1, 13], [1, 13], [-7, 9], [7, 9],
];

// --- World ------------------------------------------------------------------------

export function createUsualWorld({ seed = 1, solo = false } = {}) {
  useUsualGeometry();
  const world = {
    mode: 'usual',
    time: 0,
    rand: seeded(seed),
    solo,
    players: new Map(), // id → { id, m, team, ammo, fireT, reloadT, slimeT, hits, wrong, shots, shotsSeen }
    groom: null, // the Groom's player id (whoever picked the Groom), for his extra drinks
    items: [], // { id, kind, x, y, z, vx, vy, vz, t }
    nextItem: 1,
    launchT: 1,
    dogs: [],
    phase: 'play', // play | results
    phaseT: TEST.round,
    round: 1,
    score: [0, 0], // orders this round
    wins: [0, 0], // rounds won
    orders: [null, null], // each team's order: [kind, kind, kind]
    progress: [0, 0], // items of the order done
    cpuT: TEST.cpuEvery,
    result: null, // { win: 0|1|-1, mvp, pickBy, pickLeft, sent }
    drinks: new Map(), // id → sips owed (shown on the board)
    events: [],
    log: [],
    seq: 0,
  };
  world.orders = [newOrder(world), newOrder(world)];
  for (let i = 0; i < TEST.dogs; i++) world.dogs.push(newDog(world, i));
  return world;
}

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function newOrder(world) {
  // a bun and a sausage, then one or two toppings, in a random order
  const tops = ['mustard', 'sauce', 'onions', 'pickle'];
  const pick = tops.splice(Math.floor(world.rand() * tops.length), 1)[0];
  const order = ['bun', 'sausage', pick];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(world.rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function newDog(world, i) {
  const north = i % 2 === 0;
  return {
    id: i,
    x: (world.rand() * 2 - 1) * (ARENA.halfW - 1.5),
    z: north ? ARENA.north + 1.5 : ARENA.south - 1.5,
    yaw: 0,
    hp: TEST.dogHp,
    downT: 0,
    hitT: 0,
  };
}

export function addUsualPlayer(world, id, { groom = false } = {}) {
  if (world.players.has(id)) return world.players.get(id);
  // teams alternate as people join (solo: always Tomato Sauce)
  const counts = [0, 0];
  for (const p of world.players.values()) counts[p.team]++;
  const team = world.solo ? 0 : counts[0] <= counts[1] ? 0 : 1;
  const n = world.players.size;
  const [x, z] = SPAWNS[n % SPAWNS.length];
  const p = { id, m: spawnState(x, z, 0, 0), team, ammo: TEST.tank, fireT: 0, reloadT: 0, slimeT: 0, hits: 0, wrong: 0, shotsSeen: null, swSeen: null, pickSeen: null };
  world.players.set(id, p);
  if (groom && !world.groom) world.groom = id;
  if (!world.drinks.has(id)) world.drinks.set(id, 0);
  return p;
}

export function removeUsualPlayer(world, id) {
  world.players.delete(id);
  if (world.groom === id) world.groom = null;
}

const emit = (world, e) => world.events.push(e);

// One player's input: movement, then the gun (and, on the results screen,
// the winner's pick of who drinks).
export function applyUsualInput(world, id, input) {
  const p = world.players.get(id) ?? addUsualPlayer(world, id);
  p.m.h = p.slimeT > 0 ? 1 : 0;
  p.m.k = 1;
  p.m = stepPlayer(p.m, input);
  const dt = input.dt;
  p.fireT = Math.max(0, p.fireT - dt);

  // R (a counter: a press is never lost or doubled) refills the tank
  if (p.swSeen === null) p.swSeen = input.sw;
  if (input.sw !== p.swSeen) {
    p.swSeen = input.sw;
    if (p.ammo < TEST.tank && p.reloadT <= 0) p.reloadT = TEST.reload;
  }
  if (p.reloadT > 0) {
    p.reloadT -= dt;
    if (p.reloadT <= 0) {
      p.reloadT = 0;
      p.ammo = TEST.tank;
      emit(world, { k: 'reloaded', p: id });
    }
  }
  if (input.atk && world.phase === 'play' && p.slimeT <= 0 && p.reloadT <= 0 && p.fireT <= 0) {
    if (p.ammo > 0) fire(world, p, input);
    else if (p.reloadT <= 0) p.reloadT = TEST.reload;
  }

  // the winner's pick of who drinks: pk counts picks, ps is the name's slot
  if (p.pickSeen === null) p.pickSeen = input.pk;
  if (input.pk !== p.pickSeen) {
    p.pickSeen = input.pk;
    const r = world.result;
    if (world.phase === 'results' && r?.pickBy === id && !r.sent && r.choices[input.ps]) handOut(world, id, r.choices[input.ps]);
  }
  flush(world);
}

// The ray from the eye along the view, then a nudge toward the nearest item
// inside the aim-assist cone.
function fire(world, p, input) {
  p.ammo--;
  p.fireT = TEST.fireEvery;
  if (p.ammo <= 0) p.reloadT = TEST.reload;
  const ox = p.m.x;
  const oy = p.m.y + PLAYER.eye;
  const oz = p.m.z;
  const cp = Math.cos(input.pitch);
  let dx = -Math.sin(input.yaw) * cp;
  let dy = Math.sin(input.pitch);
  let dz = -Math.cos(input.yaw) * cp;

  const cone = input.ta ? TEST.assistTouch : TEST.assist;
  let best = null;
  let bestA = cone;
  for (const it of world.items) {
    const vx = it.x - ox, vy = it.y - oy, vz = it.z - oz;
    const d = Math.hypot(vx, vy, vz);
    if (d < 0.5 || d > TEST.range) continue;
    const a = Math.acos(Math.min(1, (vx * dx + vy * dy + vz * dz) / d));
    if (a < bestA) {
      bestA = a;
      best = it;
    }
  }
  if (best) {
    const d = Math.hypot(best.x - ox, best.y - oy, best.z - oz);
    dx = (best.x - ox) / d;
    dy = (best.y - oy) / d;
    dz = (best.z - oz) / d;
  }

  // what the ray meets first: an item, a hotdog, or a wall
  let hitT = TEST.range;
  let hit = null;
  for (const it of world.items) {
    const t = raySphere(ox, oy, oz, dx, dy, dz, it.x, it.y, it.z, TEST.itemRadius);
    if (t !== null && t < hitT) {
      hitT = t;
      hit = { item: it };
    }
  }
  for (const g of world.dogs) {
    if (g.downT > 0) continue;
    const t = raySphere(ox, oy, oz, dx, dy, dz, g.x, 0.9, g.z, 0.55);
    if (t !== null && t < hitT) {
      hitT = t;
      hit = { dog: g };
    }
  }
  for (const b of BOXES) {
    const t = rayBox(ox, oy, oz, dx, dy, dz, b);
    if (t !== null && t < hitT) {
      hitT = t;
      hit = null;
    }
  }
  const tx = ox + dx * hitT, ty = Math.max(0, oy + dy * hitT), tz = oz + dz * hitT;
  const shot = { k: 'shot', p: p.id, team: p.team, x: ox, y: oy, z: oz, tx, ty, tz };
  if (hit?.item) {
    shot.item = hit.item.kind;
    shootItem(world, p, hit.item, shot);
  } else if (hit?.dog) {
    const g = hit.dog;
    g.hp -= 1;
    g.hitT = 0.25;
    shot.dog = g.id;
    if (g.hp <= 0) {
      g.downT = TEST.dogDown;
      emit(world, { k: 'dogdown', id: g.id, x: g.x, z: g.z, by: p.id });
    }
  }
  emit(world, shot);
}

function shootItem(world, p, it, shot) {
  world.items.splice(world.items.indexOf(it), 1);
  if (world.phase !== 'play') return;
  const t = p.team;
  const need = world.orders[t][world.progress[t]];
  if (it.kind === need) {
    p.hits++;
    world.progress[t]++;
    shot.good = 1;
    if (world.progress[t] >= world.orders[t].length) orderUp(world, t, p.id);
    else emit(world, { k: 'got', team: t, kind: it.kind, by: p.id });
  } else {
    p.wrong++;
    shot.good = 0;
    // stole the other team's next item?
    const other = 1 - t;
    if (!world.solo && it.kind === world.orders[other][world.progress[other]]) emit(world, { k: 'stole', team: t, kind: it.kind, by: p.id });
    if (world.progress[t] > 0) {
      world.progress[t]--;
      emit(world, { k: 'wrong', team: t, kind: it.kind, by: p.id, lost: world.orders[t][world.progress[t]] });
    } else {
      emit(world, { k: 'wrong', team: t, kind: it.kind, by: p.id });
    }
  }
}

function orderUp(world, team, by) {
  world.score[team]++;
  emit(world, { k: 'order', team, by, score: world.score[team] });
  world.orders[team] = newOrder(world);
  world.progress[team] = 0;
}

// One world tick: items fly, the cart flings more, hotdogs shamble, the clock runs.
export function tickUsual(world, dt) {
  world.time += dt;
  world.phaseT -= dt;

  // items
  for (let i = world.items.length - 1; i >= 0; i--) {
    const it = world.items[i];
    it.t -= dt;
    it.vy -= GRAVITY * dt;
    it.x += it.vx * dt;
    it.y += it.vy * dt;
    it.z += it.vz * dt;
    if (it.t <= 0 || it.y < -0.5) world.items.splice(i, 1);
  }
  if (world.phase === 'play') {
    world.launchT -= dt;
    if (world.launchT <= 0) {
      world.launchT = TEST.launchEvery * (0.8 + world.rand() * 0.4);
      launch(world);
    }
  }

  // hotdogs: toward the nearest player; one that reaches you slimes you
  const many = world.players.size >= 3;
  for (const g of world.dogs) {
    if (!many && g.id >= TEST.dogs) continue;
    g.hitT = Math.max(0, g.hitT - dt);
    if (g.downT > 0) {
      g.downT -= dt;
      if (g.downT <= 0) Object.assign(g, newDog(world, g.id));
      continue;
    }
    let near = null;
    let nd = Infinity;
    for (const p of world.players.values()) {
      const d = Math.hypot(p.m.x - g.x, p.m.z - g.z);
      if (d < nd) {
        nd = d;
        near = p;
      }
    }
    if (!near) continue;
    const ax = near.m.x - g.x;
    const az = near.m.z - g.z;
    g.yaw = Math.atan2(ax, az);
    if (nd > 0.9) {
      const step = Math.min(nd - 0.9, TEST.dogSpeed * dt);
      g.x += (ax / nd) * step;
      g.z += (az / nd) * step;
    } else if (near.slimeT <= 0 && world.phase === 'play') {
      near.slimeT = TEST.slime;
      near.m.vx += (ax / nd) * 6;
      near.m.vz += (az / nd) * 6;
      emit(world, { k: 'slimed', p: near.id, x: near.m.x, z: near.m.z });
      // and it shuffles back a bit
      g.x -= (ax / nd) * 1.5;
      g.z -= (az / nd) * 1.5;
    }
  }
  for (const p of world.players.values()) if (p.slimeT > 0) p.slimeT = Math.max(0, p.slimeT - dt);
  if (many && world.dogs.length < TEST.dogs + 1) world.dogs.push(newDog(world, world.dogs.length));

  // solo: the CPU team
  if (world.solo && world.phase === 'play') {
    world.cpuT -= dt;
    if (world.cpuT <= 0) {
      world.cpuT = TEST.cpuEvery * (0.8 + world.rand() * 0.4);
      world.progress[1]++;
      if (world.progress[1] >= world.orders[1].length) orderUp(world, 1, 'cpu');
    }
  }

  // the clock
  if (world.phase === 'play' && world.phaseT <= 0) endRound(world);
  else if (world.phase === 'results') {
    const r = world.result;
    if (r.pickBy && !r.sent) {
      r.pickLeft -= dt;
      if (r.pickLeft <= 0) handOut(world, r.pickBy, r.choices[0] ?? null); // (time's up: the first name, the Groom if he's in it)
    }
    if (world.phaseT <= 0) newRound(world);
  }
  flush(world);
}

function launch(world) {
  // some launches are what a team needs next, so nobody waits forever
  let kind;
  if (world.rand() < TEST.needChance) {
    const t = world.solo ? 0 : world.rand() < 0.5 ? 0 : 1;
    kind = world.orders[t][world.progress[t]];
  } else {
    kind = ITEMS[Math.floor(world.rand() * ITEMS.length)];
  }
  const c = ARENA.cart;
  const flight = TEST.flight[0] + world.rand() * (TEST.flight[1] - TEST.flight[0]);
  // up and out toward the players' half of the street, spread across it
  const tx = (world.rand() * 2 - 1) * (ARENA.halfW - 2);
  const tz = c.z + 2 + world.rand() * 12;
  const vy = GRAVITY * flight * 0.5 + world.rand() * 0.5; // lands about when the flight ends
  world.items.push({
    id: world.nextItem++,
    kind,
    x: c.x + (world.rand() - 0.5),
    y: 1.6,
    z: c.z,
    vx: (tx - c.x) / flight,
    vy,
    vz: (tz - c.z) / flight,
    t: flight,
  });
  emit(world, { k: 'launch', kind });
}

function endRound(world) {
  world.phase = 'results';
  world.phaseT = TEST.results;
  world.items.length = 0;
  const [a, b] = world.score;
  const win = a === b ? -1 : a > b ? 0 : 1;
  if (win >= 0) world.wins[win]++;
  // the winning team's best shot (most right items, fewest wrong)
  let mvp = null;
  for (const p of world.players.values()) {
    if (win >= 0 && p.team !== win) continue;
    if (!mvp || p.hits - p.wrong * 0.5 > mvp.hits - mvp.wrong * 0.5) mvp = p;
  }
  const r = { win, mvp: mvp?.id ?? null, pickBy: null, pickLeft: TEST.pickTime, sent: null, choices: [], groomDrinks: false };
  if (win >= 0 && mvp) {
    // the MVP hands out sips: the Groom is always first on the list
    r.pickBy = mvp.id;
    const others = [...world.players.keys()].filter((id) => id !== mvp.id);
    others.sort((x, y) => (y === world.groom) - (x === world.groom));
    r.choices = others;
    if (!others.length) r.sent = { by: mvp.id, to: null }; // (solo: hand them out in the room)
  }
  // a tie: everybody sips
  if (win === -1) for (const id of world.players.keys()) addDrink(world, id, 1, 'A tie: everybody drinks');
  // the Groom's team lost: one more for the Groom
  if (world.groom && win >= 0 && world.players.get(world.groom)?.team !== win) {
    r.groomDrinks = true;
    addDrink(world, world.groom, 1, "The Groom's team lost");
  }
  world.result = r;
  emit(world, { k: 'end', win, mvp: r.mvp, score: [a, b] });
}

function handOut(world, by, to) {
  const r = world.result;
  if (!r || r.sent) return;
  r.sent = { by, to };
  if (to) addDrink(world, to, TEST.handout, `Handed out by the winner`, by);
}

function addDrink(world, id, sips, why, by = null) {
  world.drinks.set(id, (world.drinks.get(id) ?? 0) + sips);
  emit(world, { k: 'drink', p: id, n: sips, why, by });
}

function newRound(world) {
  world.phase = 'play';
  world.phaseT = TEST.round;
  world.round++;
  world.score = [0, 0];
  world.progress = [0, 0];
  world.orders = [newOrder(world), newOrder(world)];
  world.result = null;
  world.cpuT = TEST.cpuEvery;
  world.launchT = 1;
  for (const p of world.players.values()) {
    p.hits = p.wrong = 0;
    p.ammo = TEST.tank;
    p.reloadT = p.slimeT = 0;
  }
  world.dogs = world.dogs.map((g) => newDog(world, g.id));
  emit(world, { k: 'round', n: world.round });
}

const EVENT_KEEP = 1.2; // s of events each snapshot carries
function flush(world) {
  for (const e of world.events) world.log.push({ ...e, seq: ++world.seq, t: world.time });
  world.events.length = 0;
  const since = world.time - 3;
  while (world.log.length && world.log[0].t < since) world.log.shift();
}

// --- Snapshots --------------------------------------------------------------------
// Players' movement by id (as Level 1), each player's gun as `g:<id>`, and
// the round as `u:0`: phase, clock, scores, orders, items, hotdogs, results,
// drinks and recent events.
export function usualEntities(world, ids = null) {
  const out = {};
  for (const [id, p] of world.players) {
    if (ids && !ids.has(id)) continue;
    out[id] = p.m;
    out[`g:${id}`] = { t: p.team, a: p.ammo, r: p.reloadT > 0 ? 1 : 0, s: p.slimeT > 0 ? 1 : 0, h: p.hits };
  }
  const cm = (v) => Math.round(v * 100);
  const since = world.time - EVENT_KEEP;
  out['u:0'] = {
    ph: world.phase,
    tl: Math.max(0, Math.ceil(world.phaseT)),
    rd: world.round,
    sc: world.score,
    w: world.wins,
    o: world.orders,
    pr: world.progress,
    it: world.items.flatMap((it) => [it.id, ITEMS.indexOf(it.kind), cm(it.x), cm(it.y), cm(it.z)]),
    dg: world.dogs.flatMap((g) => [cm(g.x), cm(g.z), Math.round(g.yaw * 100), g.downT > 0 ? 1 : g.hitT > 0 ? 2 : 0]),
    re: world.result && { win: world.result.win, mvp: world.result.mvp, by: world.result.pickBy, ch: world.result.choices, left: Math.ceil(world.result.pickLeft), sent: world.result.sent, gd: world.result.groomDrinks },
    dr: Object.fromEntries(world.drinks),
    gr: world.groom,
    solo: world.solo ? 1 : 0,
    ev: world.log.filter((e) => e.t >= since),
  };
  return out;
}

// --- Geometry helpers (no three.js) --------------------------------------------------

function raySphere(ox, oy, oz, dx, dy, dz, cx, cy, cz, r) {
  const lx = cx - ox, ly = cy - oy, lz = cz - oz;
  const tc = lx * dx + ly * dy + lz * dz;
  if (tc < 0) return null;
  const d2 = lx * lx + ly * ly + lz * lz - tc * tc;
  if (d2 > r * r) return null;
  return tc - Math.sqrt(r * r - d2);
}

function rayBox(ox, oy, oz, dx, dy, dz, b) {
  let t0 = 0;
  let t1 = Infinity;
  for (const [o, d, lo, hi] of [[ox, dx, b.min.x, b.max.x], [oy, dy, b.min.y, b.max.y], [oz, dz, b.min.z, b.max.z]]) {
    if (Math.abs(d) < 1e-9) {
      if (o < lo || o > hi) return null;
      continue;
    }
    let a = (lo - o) / d;
    let c = (hi - o) / d;
    if (a > c) [a, c] = [c, a];
    t0 = Math.max(t0, a);
    t1 = Math.min(t1, c);
    if (t0 > t1) return null;
  }
  return t0 > 0 ? t0 : null;
}
