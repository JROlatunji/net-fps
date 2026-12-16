// The director (no three.js): runs Level 1's stages in order, decides what
// spawns where and when, moves the cart and the taxis, fires Grace's lines
// and the Cheers breaks, and sets checkpoints. sim.js calls stepDirector once
// per world tick and onEvent for every event; the director writes only into
// the world (gates, cart, taxis, horde, events, and a few flags sim.js acts
// on: teleport, fail).
//
// Pacing (approved, PROGRESS.md): 15 alive between peaks; a peak of about 60
// from 2–3 directions; 20–40 s lulls; 2–3 minute cycles; one special at a
// time (two at a peak); one elite a peak from the subway on.

import {
  ARENA_ENTER, BOSS_START, BREAKER, CAB, CART, CART_PATH, CART_PLATFORM, CHECKPOINTS, COOK, COOLER,
  CROSSWALK, DUMMIES, FERRY_CART, PERCHES, PLATFORM, READY, SPAWNS, STAGES, TAXI, TAXI_LANES, TRAIN,
} from './level1.js';
import {
  BOMBER, BOSS, BRUISER, DUMMY, FOOTLONG, FRANK, KINDS, LASSO, SHIELD, SIZZLE, SNIPER, WIENER,
  clearHorde, damageHotdog, spawnHotdog,
} from './horde.js';
import { resetSpecials } from './specials.js';
import { drink } from './drinks.js';
import { INTRO, INTRO_T, saysHotdog } from './grace.js';
import { clearLine } from './geo.js';

const CP_OF = { walkup: 0, block: 1, breaker: 2, canal: 3, subway: 4, hold: 5, ferry: 6, island: 7, boss: 8 };
const GATES = {
  start: [1, 1, 1, 0], intro: [1, 1, 1, 0], walkup: [1, 1, 1, 0],
  block: [0, 1, 1, 0], breaker: [0, 1, 1, 0], canal: [0, 0, 1, 0],
  subway: [0, 0, 0, 0], hold: [0, 0, 0, 0], train: [0, 0, 0, 1],
  ferry: [0, 0, 0, 1], island: [0, 0, 0, 1], boss: [0, 0, 0, 1], done: [0, 0, 0, 1],
};
const SPECIALS = {
  walkup: [], block: [BOMBER, WIENER], breaker: [BOMBER, WIENER],
  canal: [BOMBER, WIENER, SNIPER, LASSO], subway: [BOMBER, WIENER, LASSO], hold: [BOMBER, WIENER, LASSO],
  train: [WIENER, LASSO], ferry: [BOMBER, WIENER, SNIPER, LASSO], island: [BOMBER, WIENER, LASSO],
};
const FOOTLONGS = new Set(['block', 'breaker', 'canal', 'subway', 'hold', 'train', 'ferry', 'island', 'boss']);
const SHIELDS = new Set(['canal', 'subway', 'hold', 'train', 'ferry', 'island']);
const ELITES = new Set(['subway', 'hold', 'train', 'ferry', 'island']);
// generic horde sizes: between peaks, at a peak, in a lull
const SIZE = {
  walkup: [10, 22, 5], block: [15, 60, 6], breaker: [15, 60, 6], canal: [15, 60, 6],
  subway: [12, 40, 5], hold: [25, 60, 10], train: [10, 25, 5], ferry: [15, 60, 6], island: [10, 30, 4],
};
// fewer hotdogs for a smaller party (by players in the game)
const PARTY = [0.5, 0.5, 0.7, 0.85, 1, 1.1, 1.2];
export const party = (world) => PARTY[Math.min(6, world.players.size)];
const CHEERS = 10; // s
const CART_SHARE = 0.2; // of spawns that go for the cart

export function createDirector(world, { startCp = -1, test = 0 } = {}) {
  const d = {
    stage: 'start', t: 0, section: 0, timer: -1, progress: -1, cheers: 0, fade: 0, title: '', esb: 0,
    said: new Set(), lastSay: {}, phase: 'steady', phaseT: 0, cycleN: 0, queue: [], acc: 0,
    specialT: 12, rushT: 0, eliteDue: false, shieldDue: false, holdE: 0, cooking: false, done: false,
    lastJay: -99, taxiT: 2, taxiLane: 0, bossId: 0, skip: false, ready: 0, next: null, nextT: 0,
    teleport: -1, coolerT: 0, used: new Map(), test,
  };
  world.dir = d;
  if (test) {
    enter(world, 'block', { quiet: true });
    d.teleport = 1;
  } else if (startCp >= 0) {
    enter(world, CHECKPOINTS[startCp].stage, { restart: true });
    d.teleport = startCp;
  } else {
    enter(world, 'start');
  }
  return d;
}

// Back to a checkpoint (a wipe, or a failed objective): sim.js has moved the players
export function restartDirector(world, cp) {
  enter(world, CHECKPOINTS[cp].stage, { restart: true });
}

const say = (world, id) => {
  world.events.push({ k: 'say', id });
  world.dir.lastSay[id] = world.time;
  if (saysHotdog(id)) drink(world, null, 'sip', 'hotdog');
};
// a line once per attempt at a stage (restarts say it again)
const once = (world, id) => {
  if (world.dir.said.has(id)) return;
  world.dir.said.add(id);
  say(world, id);
};

function cheers(world) {
  world.dir.cheers = CHEERS;
  world.events.push({ k: 'cheers' });
  drink(world, null, 'sip', 'cheers');
}

function setGates(world, stage) {
  const [b, c, s, t] = GATES[stage];
  Object.assign(world.gates, { barriers: b, canalGate: c, subwayGate: s, train: t });
}

function enter(world, stage, { restart = false, quiet = false } = {}) {
  const d = world.dir;
  const prev = d.stage;
  d.stage = stage;
  d.t = 0;
  d.section = STAGES[stage].section;
  d.timer = -1;
  d.progress = -1;
  d.phase = 'steady';
  d.phaseT = 0;
  d.queue.length = 0;
  d.specialT = 10;
  d.rushT = 24;
  d.said.clear();
  setGates(world, stage);
  if (restart) {
    clearHorde(world.horde);
    resetSpecials();
    world.hazards.length = 0;
    world.taxis.length = 0;
    d.cheers = 0;
    d.fade = 0;
    d.next = null;
    d.done = false;
    d.esb = CP_OF[stage] >= 3 ? 1 : 0;
  }
  const cp = CP_OF[stage];
  if (cp !== undefined && cp !== world.checkpoint) {
    world.checkpoint = cp;
    if (!restart) world.events.push({ k: 'checkpoint', cp });
  }
  // the cart: rolling on Canal St, parked on the platform below, cooking on the ferry
  world.cart = null;
  if (stage === 'canal') world.cart = cart(CART_PATH[0].x, 0, CART_PATH[0].z, true);
  if (stage === 'subway' || stage === 'hold' || stage === 'train') world.cart = cart(CART_PLATFORM.x, CART_PLATFORM.y, CART_PLATFORM.z, false);
  if (stage === 'ferry') world.cart = cart(FERRY_CART.x, FERRY_CART.y, FERRY_CART.z, false);
  d.cooking = false;
  d.holdE = 0;

  if (stage === 'start') {
    for (const m of DUMMIES) spawnHotdog(world.horde, DUMMY, { kind: 'walk', x: m.x, y: m.y, z: m.z, spread: 0, yaw: 0 }, false, world.rand);
  } else if (prev === 'start' || prev === 'intro') {
    // (the dummies stay behind as moving boxes; out of the fight)
  }
  if (stage === 'walkup' && !quiet) world.events.push({ k: 'title', text: 'Objective 1: get out of the building' });
  if (stage === 'block' && !restart && !quiet) {
    world.events.push({ k: 'barriers' });
    // the block opens: about 40 spread over the street, 15 rushing in from the north
    for (let n = 0; n < 40; n++) {
      const z = -38 + world.rand() * 70;
      spawnHotdog(world.horde, pickFrank(world), { kind: 'walk', x: -5 + world.rand() * 10, y: 0, z, spread: 0 }, false, world.rand);
    }
    for (let n = 0; n < 15; n++) d.queue.push({ kind: pickFrank(world), at: SPAWNS.block[SPAWNS.block.length - 1], aggro: true });
    d.phase = 'lull';
    d.phaseT = 0;
  }
  if (stage === 'hold') d.timer = 90;
  if (stage === 'boss') {
    const i = spawnHotdog(world.horde, BOSS, { kind: 'walk', x: BOSS_START.x, y: BOSS_START.y, z: BOSS_START.z, spread: 0, yaw: 0 }, true, world.rand);
    d.bossId = i >= 0 ? world.horde.id[i] : 0;
    d.bossMax = Math.round(KINDS[BOSS].hp * party(world));
    if (i >= 0) world.horde.hp[i] = d.bossMax;
  }
  if (stage === 'train') {
    // about 25 waiting in the cars
    for (let n = 0; n < 25; n++) {
      const x = TRAIN.x0 + 3 + world.rand() * (TRAIN.x1 - TRAIN.x0 - 14);
      spawnHotdog(world.horde, n % 6 === 0 ? FOOTLONG : FRANK, { kind: 'walk', x, y: -6, z: -79.7, spread: 0.3 }, false, world.rand);
    }
  }
  world.events.push({ k: 'stage', stage, restart });
}

function cart(x, y, z, live) {
  return { x, y, z, yaw: Math.PI / 2, hp: CART.hp, seg: 0, live, low: false };
}

const pickFrank = (world) => (FOOTLONGS.has(world.dir.stage) && world.rand() < 0.25 ? FOOTLONG : FRANK);

// A spawn point from the list, ideally 12–70 m from the nearest player and out of their sight
function pickSpawn(world, list, standing) {
  let fallback = null;
  for (let tries = 0; tries < 6; tries++) {
    const s = list[Math.floor(world.rand() * list.length)];
    let near = Infinity;
    let seen = false;
    for (const p of standing) {
      const dist = Math.hypot(p.m.x - s.x, (p.m.y - s.y) * 2, p.m.z - s.z);
      near = Math.min(near, dist);
      if (!seen && dist < 40 && tries < 3) seen = clearLine(p.m.x, p.m.y + 1.6, p.m.z, s.x, s.y + 1, s.z);
    }
    fallback ??= s;
    if (near >= 12 && near <= 70 && !seen) return s;
    if (near >= 8 && near <= 90) fallback = s;
  }
  return fallback;
}

// --- Each tick -----------------------------------------------------------------
export function stepDirector(world, dt) {
  const d = world.dir;
  d.t += dt;
  if (d.cheers > 0) d.cheers = Math.max(0, d.cheers - dt);
  if (d.fade > 0) d.fade = Math.max(0, d.fade - dt);
  if (d.coolerT > 0) d.coolerT -= dt;
  const standing = [...world.players.values()].filter((p) => !p.c.down);
  if (d.test) {
    topUp(world, standing, d.test, 40, true);
    drain(world, dt);
    return;
  }
  // a delayed change of stage (behind a fade)
  if (d.next) {
    d.nextT -= dt;
    if (d.nextT <= 0) {
      const { stage, cp } = d.next;
      d.next = null;
      clearHorde(world.horde);
      world.hazards.length = 0;
      enter(world, stage);
      d.teleport = cp;
    }
    return;
  }
  STAGE_STEP[d.stage]?.(world, d, dt, standing);
  stepTaxis(world, d, dt);
  stepCart(world, d, dt, standing);
  drain(world, dt);
}

// E presses since the last look, per player (for the cooler and the ferry cart)
function presses(d, p) {
  const seen = d.used.get(p.id) ?? 0;
  d.used.set(p.id, p.c.usePresses);
  return p.c.usePresses - seen;
}
const near = (p, at, r, dy = 1.5) => Math.hypot(p.m.x - at.x, p.m.z - at.z) <= r && Math.abs(p.m.y - at.y) <= dy;

const STAGE_STEP = {
  start(world, d, dt, standing) {
    if (d.t > 1) once(world, 'start1');
    if (d.t > 9) once(world, 'start2');
    if (d.t > 17) once(world, 'start3');
    for (const p of standing) {
      if (presses(d, p) > 0 && near(p, COOLER, COOLER.reach) && d.coolerT <= 0) {
        d.coolerT = 3;
        drink(world, p.id, 'sip', 'cooler');
      }
    }
    const all = standing.length > 0 && standing.every((p) => near(p, READY, READY.r, 1));
    d.ready = all ? d.ready + dt : 0;
    if (d.ready >= 1) {
      d.ready = 0;
      enter(world, 'intro');
    }
  },
  intro(world, d) {
    for (const [at, id] of INTRO) if (d.t >= at) once(world, id);
    if (d.t >= INTRO_T || d.skip) {
      d.skip = false;
      // the dummies go (out of the fight)
      clearHorde(world.horde);
      enter(world, 'walkup');
    }
  },
  walkup(world, d, dt, standing) {
    if (d.t > 1.5) once(world, 'walk1');
    if (standing.some((p) => p.m.y > 12.5)) once(world, 'walk2');
    generic(world, d, dt, standing);
    if (standing.some((p) => p.m.y < 1 && p.m.z < 43.6 && Math.abs(p.m.x) < 7.2)) enter(world, 'block');
  },
  block(world, d, dt, standing) {
    if (d.t > 1) once(world, 'block1');
    if (d.t > 7) once(world, 'block2');
    generic(world, d, dt, standing);
    // into the bodega: a checkpoint; down at the breaker: the hold
    if (world.checkpoint < 2 && standing.some((p) => p.m.x < -7.4 && p.m.x > -18.7 && p.m.z > -7.7 && p.m.z < 1.7 && p.m.y > -0.5)) {
      world.checkpoint = 2;
      world.events.push({ k: 'checkpoint', cp: 2 });
    }
    if (standing.some((p) => near(p, BREAKER, BREAKER.reach + 1))) enter(world, 'breaker');
  },
  breaker(world, d, dt, standing) {
    const holding = standing.some((p) => p.c.useHeld && near(p, BREAKER, BREAKER.reach));
    if (holding) d.holdE += dt;
    d.progress = d.holdE / BREAKER.hold;
    if (d.holdE > 0) {
      once(world, 'breaker1');
      // the surge: up to 90, and a rush of 20 every 24 s
      d.rushT -= dt;
      if (d.rushT <= 0) {
        d.rushT = 24;
        rush(world, standing, 20, SPAWNS.block);
      }
      topUp(world, standing, 90, 4, true);
    } else {
      generic(world, d, dt, standing);
    }
    if (d.holdE >= BREAKER.hold) {
      // the lights come back: a shockwave clears the block, the Empire State lights up
      world.events.push({ k: 'shockwave', x: BREAKER.x, y: BREAKER.y, z: BREAKER.z });
      killAll(world, 'boom');
      d.esb = 1;
      say(world, 'breaker2');
      cheers(world);
      enter(world, 'canal');
    }
  },
  canal(world, d, dt, standing) {
    if (d.t > 2) once(world, 'canal1');
    generic(world, d, dt, standing, CART_SHARE);
    if (world.cart && world.cart.hp < CART.hp / 2) once(world, 'canal3');
    if (world.cart && world.cart.seg >= CART_PATH.length - 1) {
      // at the lift: down to the subway
      say(world, 'canal4');
      cheers(world);
      enter(world, 'subway');
    }
  },
  subway(world, d, dt, standing) {
    if (d.t > 1) once(world, 'sub1');
    generic(world, d, dt, standing);
    if (standing.some((p) => p.m.y < -5.5 && p.m.x > PLATFORM.x0 && p.m.x < PLATFORM.x1 && p.m.z > PLATFORM.z0 && p.m.z < PLATFORM.z1)) enter(world, 'hold');
  },
  hold(world, d, dt, standing) {
    once(world, 'sub2');
    d.timer = Math.max(0, 90 - d.t);
    if (d.timer <= 30) once(world, 'sub3');
    if (d.timer <= 6) once(world, 'sub4');
    generic(world, d, dt, standing);
    if (d.timer <= 0) {
      // the train: anything on the track is hit; it's solid from now on
      world.events.push({ k: 'train' });
      for (let i = 0; i < world.horde.used; i++) {
        if (!world.horde.on[i] || world.horde.y[i] > -6.4 || world.horde.z[i] > -77.8) continue;
        damageHotdog(world.horde, i, 1e6, world.horde.x[i], world.horde.z[i] + 1, 0, 0, world.events, null, 'train', world.time);
      }
      for (const p of world.players.values()) {
        if (p.m.y < -6.4 && p.m.z < -77.8 && p.m.z > -86) {
          p.m.y = -6;
          p.m.z = -74;
          p.m.vy = 0;
          world.hurt(p, 30, p.m.x, -82, true);
        }
      }
      cheers(world);
      enter(world, 'train');
    }
  },
  train(world, d, dt, standing) {
    if (d.t > 1) once(world, 'sub5');
    if (d.t > 4) generic(world, d, dt, standing);
    const holding = standing.some((p) => p.c.useHeld && near(p, CAB, CAB.reach, 1));
    d.holdE = holding ? d.holdE + dt : Math.max(0, d.holdE - dt);
    d.progress = d.holdE / CAB.hold;
    if (d.holdE >= CAB.hold) {
      d.fade = 2.5;
      world.events.push({ k: 'fade' });
      d.next = { stage: 'ferry', cp: 6 };
      d.nextT = 1.2;
    }
  },
  ferry(world, d, dt, standing) {
    if (!d.cooking) {
      if (d.t > 1.5) once(world, 'ferry1');
      for (const p of standing) {
        if (presses(d, p) > 0 && near(p, FERRY_CART, 2)) {
          d.cooking = true;
          d.cookT = 0;
          world.cart.live = true;
          world.events.push({ k: 'cook' });
          say(world, 'ferry2');
        }
      }
      if (d.t > 6) topUp(world, standing, 6, 1, false);
      return;
    }
    d.cookT += dt;
    d.timer = Math.max(0, COOK - d.cookT);
    d.progress = d.cookT / COOK;
    if (d.timer <= COOK / 2) once(world, 'ferry3');
    generic(world, d, dt, standing, CART_SHARE);
    if (d.timer <= 0) {
      say(world, 'ferry4');
      killAll(world, 'boom');
      world.cart.live = false;
      cheers(world);
      d.fade = 2.5;
      world.events.push({ k: 'fade' });
      d.next = { stage: 'island', cp: 7 };
      d.nextT = 1.2;
    }
  },
  island(world, d, dt, standing) {
    if (d.t > 2) once(world, 'island1');
    generic(world, d, dt, standing);
    if (standing.some((p) => p.m.z < ARENA_ENTER)) enter(world, 'boss');
  },
  boss(world, d, dt, standing) {
    if (d.t > 1) once(world, 'boss1');
    const i = slotOf(world.horde, d.bossId);
    d.progress = i >= 0 ? world.horde.hp[i] / (d.bossMax ?? KINDS[BOSS].hp) : 0;
  },
  done(world, d) {
    if (d.t > 1.5) once(world, 'done1');
  },
};

// Things that happen because of an event (kills, the boss's moves)
export function onEvent(world, e) {
  const d = world.dir;
  if (e.k === 'kill' && e.kind === BOSS && d.stage === 'boss') {
    killAll(world, 'boom');
    world.events.push({ k: 'title', text: 'Level 1 cleared' });
    cheers(world);
    enter(world, 'done');
  } else if (e.k === 'torch') {
    if (world.time - (d.lastSay.boss2 ?? -99) > 20) say(world, 'boss2');
  } else if (e.k === 'sizzles') {
    say(world, 'boss4');
  } else if (e.k === 'aim' && d.stage === 'canal') {
    once(world, 'canal2');
  } else if (e.k === 'down' && world.rand() < 0.5) {
    if (world.time - (d.lastSay.down1 ?? -99) > 60) say(world, 'down1');
  }
}

function slotOf(h, id) {
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === id) return i;
  return -1;
}

function killAll(world, cause) {
  const h = world.horde;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] === DUMMY || h.kind[i] === BOSS) continue;
    damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, world.events, null, cause, world.time);
  }
  world.hazards.length = 0;
}

// --- The generic cycle ---------------------------------------------------------
// steady (15 alive, 50–70 s) → peak (about 60 from 2–3 directions, 25 s) →
// lull (6 alive, 20–40 s) → steady ...; specials on their own timer.
function generic(world, d, dt, standing, cartShare = 0) {
  const size = (SIZE[d.stage] ?? [12, 40, 5]).map((v) => Math.round(v * party(world)));
  if (d.cheers > 0) return; // (nobody new during a Cheers break)
  d.phaseT += dt;
  const list = SPAWNS[d.stage];
  if (d.phase === 'steady' && d.phaseT > 50 + (d.cycleN % 3) * 10) {
    d.phase = 'peak';
    d.phaseT = 0;
    d.cycleN++;
    // 2–3 groups, each from its own direction, rushing
    const groups = 2 + Math.floor(world.rand() * 2);
    const n = Math.max(0, size[1] - world.horde.alive);
    for (let g = 0; g < groups; g++) {
      const at = pickSpawn(world, list, standing);
      for (let k = 0; k < Math.ceil(n / groups); k++) d.queue.push({ kind: pickFrank(world), at, aggro: true, tgt: world.rand() < cartShare ? 1 : 0 });
    }
    if (SHIELDS.has(d.stage)) d.queue.push({ kind: SHIELD, at: pickSpawn(world, list, standing), aggro: true });
    if (ELITES.has(d.stage)) d.queue.push({ kind: BRUISER, at: pickSpawn(world, list, standing), aggro: true });
    world.events.push({ k: 'peak' });
  } else if (d.phase === 'peak' && d.phaseT > 25) {
    d.phase = 'lull';
    d.phaseT = 0;
  } else if (d.phase === 'lull' && d.phaseT > 20 + world.rand() * 0.5 * 20 && world.horde.alive <= size[0]) {
    d.phase = 'steady';
    d.phaseT = 0;
  }
  const want = d.phase === 'peak' ? size[1] : d.phase === 'lull' ? size[2] : size[0];
  topUp(world, standing, want, d.phase === 'peak' ? 5 : 1.2, false, cartShare);
  specials(world, d, dt, standing);
}

// Keep `want` alive: queue more (at `rate` a second) from the stage's spawn points
function topUp(world, standing, want, rate, aggro, cartShare = 0) {
  const d = world.dir;
  const list = SPAWNS[d.stage] ?? SPAWNS.block;
  if (!standing.length || !list) return;
  d.topAcc = (d.topAcc ?? 0) + rate * TICK_GUESS;
  while (d.topAcc >= 1) {
    d.topAcc -= 1;
    if (world.horde.alive + d.queue.length >= want) break;
    d.queue.push({ kind: pickFrank(world), at: pickSpawn(world, list, standing), aggro, tgt: world.rand() < cartShare ? 1 : 0 });
  }
}
const TICK_GUESS = 1 / 30;

function rush(world, standing, n, list) {
  const at = pickSpawn(world, list, standing);
  for (let k = 0; k < n; k++) world.dir.queue.push({ kind: pickFrank(world), at, aggro: true });
  world.events.push({ k: 'rush' });
}

// Specials: one at a time (two during a peak), from the kinds this stage allows
function specials(world, d, dt, standing) {
  const kinds = SPECIALS[d.stage];
  if (!kinds?.length) return;
  d.specialT -= dt;
  if (d.specialT > 0) return;
  d.specialT = 14 + world.rand() * 10;
  const h = world.horde;
  let alive = 0;
  let snipers = 0;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    const k = h.kind[i];
    if (k === LASSO || k === WIENER || k === BOMBER || k === SNIPER) alive++;
    if (k === SNIPER) snipers++;
  }
  if (alive >= (d.phase === 'peak' ? 2 : 1)) return;
  const perches = PERCHES[d.stage] ?? [];
  const pool = kinds.filter((k) => k !== SNIPER || snipers < perches.length);
  if (!pool.length) return;
  const kind = pool[Math.floor(world.rand() * pool.length)];
  const at = kind === SNIPER ? perches[snipers % perches.length] : pickSpawn(world, SPAWNS[d.stage], standing);
  if (!at) return;
  spawnHotdog(h, kind, at, kind !== SNIPER, world.rand);
  world.events.push({ k: 'special', kind });
}

// Spawn what's queued, a few a tick (so a peak arrives as a stream)
function drain(world, dt) {
  const d = world.dir;
  d.acc += dt * 12;
  while (d.acc >= 1 && d.queue.length) {
    d.acc -= 1;
    const q = d.queue.shift();
    if (!q.at) continue;
    spawnHotdog(world.horde, q.kind, q.at, q.aggro, world.rand, q.tgt ?? 0);
  }
  if (!d.queue.length) d.acc = Math.min(d.acc, 1);
}

// --- The cart ------------------------------------------------------------------
function stepCart(world, d, dt, standing) {
  const c = world.cart;
  if (!c) return;
  if (c.hp <= 0 && c.live) {
    c.live = false;
    world.events.push({ k: 'cartdown' });
    say(world, d.stage === 'ferry' ? 'ferryFail' : 'canalFail');
    drink(world, null, 'sip', 'fail');
    world.fail = 3;
    return;
  }
  if (d.stage !== 'canal' || !c.live) return;
  // it rolls while anyone standing is within 6 m
  const close = standing.some((p) => Math.hypot(p.m.x - c.x, p.m.z - c.z) <= CART.near && Math.abs(p.m.y - c.y) < 2);
  c.moving = close;
  if (!close || c.seg >= CART_PATH.length - 1) return;
  let step = CART.speed * dt;
  while (step > 0 && c.seg < CART_PATH.length - 1) {
    const to = CART_PATH[c.seg + 1];
    const dx = to.x - c.x;
    const dz = to.z - c.z;
    const dist = Math.hypot(dx, dz);
    if (dist <= step) {
      c.x = to.x;
      c.z = to.z;
      c.seg++;
      step -= dist;
    } else {
      c.x += (dx / dist) * step;
      c.z += (dz / dist) * step;
      c.yaw = Math.atan2(-dx, -dz);
      step = 0;
    }
  }
  d.progress = progressOf(c);
}

function progressOf(c) {
  let total = 0;
  let done = 0;
  for (let k = 0; k < CART_PATH.length - 1; k++) {
    const len = Math.hypot(CART_PATH[k + 1].x - CART_PATH[k].x, CART_PATH[k + 1].z - CART_PATH[k].z);
    total += len;
    if (k < c.seg) done += len;
    else if (k === c.seg) done += Math.hypot(c.x - CART_PATH[k].x, c.z - CART_PATH[k].z);
  }
  return total ? done / total : 0;
}

// --- Taxis (the block only) ------------------------------------------------------
// One every 9 s, alternating lanes. They stop for the crosswalk while it says
// walk, honk at anyone in the road ahead, and send players and hotdogs flying.
export const walkSignal = (time) => time % CROSSWALK.cycle < CROSSWALK.cycle / 2;

function stepTaxis(world, d, dt) {
  const active = (d.stage === 'block' || d.stage === 'breaker') && d.cheers <= 0;
  if (active) {
    d.taxiT -= dt;
    if (d.taxiT <= 0) {
      d.taxiT = TAXI.every;
      const lane = TAXI_LANES[d.taxiLane++ % TAXI_LANES.length];
      world.taxis.push({ x: lane.x, z: lane.dir < 0 ? TAXI.z1 : TAXI.z0, dir: lane.dir, honkT: 0 });
    }
  }
  const walk = walkSignal(world.time);
  const h = world.horde;
  for (const t of world.taxis) {
    t.honkT -= dt;
    // the stop line, while the crosswalk says walk
    const front = t.z + t.dir * TAXI.halfL;
    const line = t.dir < 0 ? CROSSWALK.z1 + 0.3 : CROSSWALK.z0 - 0.3;
    const atLine = walk && (t.dir < 0 ? front >= line && front - TAXI.speed * dt * 4 < line : front <= line && front + TAXI.speed * dt * 4 > line);
    if (!atLine) t.z += t.dir * TAXI.speed * dt;
    // honk at anyone in the road ahead
    for (const p of world.players.values()) {
      if (p.c.down || p.m.y > 1) continue;
      const ahead = (p.m.z - t.z) * t.dir;
      if (Math.abs(p.m.x - t.x) < 1.6 && ahead > 0 && ahead < 16 && t.honkT <= 0) {
        t.honkT = 2.5;
        world.events.push({ k: 'honk', x: t.x, z: t.z });
      }
      // hit
      if (!atLine && Math.abs(p.m.x - t.x) < TAXI.halfW + 0.35 && Math.abs(p.m.z - t.z) < TAXI.halfL + 0.35 && p.m.y < 1 && !p.c.down) {
        const side = p.m.x >= t.x ? 1 : -1;
        p.m.vx = side * 7;
        p.m.vz = t.dir * 6;
        p.m.vy = 5;
        p.m.g = 0;
        p.m.x = t.x + side * (TAXI.halfW + 0.45);
        world.hurt(p, 15, t.x, t.z, true);
        p.c.kd = Math.max(p.c.kd, 1);
        world.events.push({ k: 'taxihit', p: p.id, x: p.m.x, z: p.m.z });
        const onCrossing = p.m.z > CROSSWALK.z0 && p.m.z < CROSSWALK.z1 && walk;
        if (!onCrossing && world.time - d.lastJay > 20) {
          d.lastJay = world.time;
          say(world, 'jay');
        }
      }
    }
    if (atLine) continue;
    for (let i = 0; i < h.used; i++) {
      if (!h.on[i] || h.y[i] > 1 || h.kind[i] === BOSS) continue;
      if (Math.abs(h.x[i] - t.x) < TAXI.halfW + 0.3 && Math.abs(h.z[i] - t.z) < TAXI.halfL + 0.3) {
        damageHotdog(h, i, 1e6, t.x, t.z - t.dir * 3, 0, 0, world.events, null, 'taxi', world.time);
      }
    }
  }
  world.taxis = world.taxis.filter((t) => t.z >= TAXI.z0 - 1 && t.z <= TAXI.z1 + 1);
}

// --- Snapshots -----------------------------------------------------------------
export function packDirector(world) {
  const d = world.dir;
  const c = world.cart;
  let boss = 0;
  if (d.stage === 'boss') {
    const i = slotOf(world.horde, d.bossId);
    const max = d.bossMax ?? KINDS[BOSS].hp;
    boss = i >= 0 ? [Math.ceil(world.horde.hp[i]), max] : [0, max];
  }
  return {
    st: d.stage,
    t: Math.round(d.t * 10) / 10,
    cp: world.checkpoint,
    sec: d.section,
    tm: d.timer < 0 ? -1 : Math.ceil(d.timer),
    pr: d.progress < 0 ? -1 : Math.round(Math.min(1, d.progress) * 1000) / 1000,
    ch: Math.round(d.cheers * 10) / 10,
    fd: Math.round(d.fade * 10) / 10,
    esb: d.esb,
    sig: walkSignal(world.time) ? 1 : 0,
    cart: c ? [Math.round(c.x * 100), Math.round(c.y * 100), Math.round(c.z * 100), Math.round(c.yaw * 100), Math.ceil(c.hp), c.live ? 1 : 0, c.moving ? 1 : 0] : 0,
    boss,
    ph: d.phase,
    goal: goalOf(world),
    hold: HOLD_STAGES.has(d.stage) || (d.stage === 'ferry' && !d.cooking) ? 1 : 0,
  };
}
const HOLD_STAGES = new Set(['breaker', 'train']);

// Where the objective is (the HUD's marker; the test bot's destination): [x, y, z]
function goalOf(world) {
  const d = world.dir;
  switch (d.stage) {
    case 'start': return [READY.x, READY.y, READY.z];
    case 'walkup': return [-4.5, 0, 42];
    case 'block': return [BREAKER.x + 1.2, BREAKER.y, BREAKER.z];
    case 'breaker': return [BREAKER.x + 1.2, BREAKER.y, BREAKER.z];
    case 'canal': return world.cart ? [world.cart.x - 2, 0, world.cart.z] : null;
    case 'subway': return [-170, -6, -74];
    case 'hold': return [-172, -6, -74];
    case 'train': return [CAB.x + 0.3, CAB.y, CAB.z];
    case 'ferry': return [FERRY_CART.x - 1.2, 0, FERRY_CART.z];
    case 'island': return [400, 0, 340];
    case 'boss': {
      const i = slotOf(world.horde, d.bossId);
      return i >= 0 ? [world.horde.x[i], world.horde.y[i], world.horde.z[i]] : null;
    }
    default: return null;
  }
}

// For the boss's summons (specials.js, through the horde's ctx.spawn): a
// kind at a point, or at one of the stage's spawn points
export function summon(world, kind, at, aggro) {
  const standing = [...world.players.values()].filter((p) => !p.c.down);
  const where = at ?? pickSpawn(world, SPAWNS[world.dir.stage] ?? SPAWNS.island, standing);
  if (where) world.dir.queue.push({ kind, at: where, aggro });
}
