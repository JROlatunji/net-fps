import { CAPACITY, tierCount } from './team.js';
// The shared sim, with no three.js in it, so the same rules run everywhere:
// in solo, on a co-op host (authoritative), and on each co-op client
// (prediction, for movement). If the host and a client ever disagreed about
// movement, every host snapshot would pull the client back.
//
// It holds: player movement (net-fps's own, now with floors, stairs and
// pits: geo.js), the level (level1.js), the horde (horde.js, specials.js),
// the combat kit (combat.js), the director (director.js: stages, spawns,
// the cart, taxis, Grace's lines), hazards (sauerkraut clouds, the boss's
// chili and torch) and drink calls (drinks.js), stepped together by
// createWorld / applyInput / tickWorld. Solo is a co-op host with nobody
// else in it: localSession() below drives the same world the host in net.js
// drives.

import { profiles } from './party.js';
import { BOTTLES, CHECKPOINTS, GATE_NAMES, MAP, PICKUPS, PLAYER_START, SOLID, TEST_SPOT, setMap } from './level1.js';
import { alone, lost, sheltered, spotOf, wardCalm, waveNow } from './ward.js';
import { inBelly, CLING, GLASS, LAB, LAB_CP, QUARANTINE, SEA, wardSpot, hallOf, CHEM } from './level2.js';
import { boxes, eachBox, groundBase, setGates } from './geo.js';
import { syncGates } from './nav.js';
import { STATION, STATION_CP } from './level3.js';
import { BEEHIVE, DESCENT_CP } from './beehiveplan.js';
import { afterLeap, readyLeap, stepLeap } from './leapsrun.js';
import { leaps } from './leaps.js';
import { suitLanded, suitUpwards } from './deckplan.js';
import { feral } from './feral.js';
import { DECK_PACE, deckCalm, deckCart, deckFace, readyDeck } from './decks.js';
import { BOTS, KINDS, BOMBER, MASS, MAX_HORDE, clearHorde, createHorde, damageHotdog, FRANK, packHorde, stepHorde } from './horde.js';
import { FRANKEN_MOVES, burst } from './specials.js';
import { FURY, stepFields, createCombat, hurtPlayer, packCombat, stepCombat } from './combat.js';
import { TEST } from './loadout.js';
import { lastWords, createDirector, cutscene, onEvent, packDirector, party, restartDirector, stageBounds, stepDirector, summon } from './director.js';
import { breakBurst, carrying, chemNow } from './chem.js';
import { SWARM } from './swarm.js';
import { brideNow } from './bride.js';
import { skipScene } from './skipscene.js'; // SKIPSCENE: temporary, playtesting only
import { CARD, createDrinks, drink, packDrinks, clearScores, give, packCard, stepCard } from './drinks.js';

export const PLAYER = { radius: 0.35, height: 1.75, eye: 1.6, walk: 5.5, sprint: 8.5, jump: 7.2, gravity: 22 };
export const STEP_DT = 1 / 60; // co-op inputs are sampled at a fixed rate
export const TICK = 1 / 30; // the world (horde) steps at the host's netcode rate
const STEP_UP = 0.45; // m a player walks up without jumping (stairs are 0.4)

// Axis-aligned boxes the player collides with (the same boxes the map draws)
export const COLLIDERS = SOLID;

// k: speed multiplier (the guest's own pace); h: held still (grabbed, knocked down)
export function spawnState(x = PLAYER_START.x, z = PLAYER_START.z, y = PLAYER_START.y, yaw = PLAYER_START.yaw) {
  return { x, y, z, vx: 0, vy: 0, vz: 0, g: 1, yaw, pitch: 0, k: 1, h: 0 };
}

// Advance a player one step.
//   state: { x, y, z, vx, vy, vz, g (on ground, 0/1), yaw, pitch, k, h }
//   input: { f, s (-1..1), yaw, pitch, sprint, aim, jump (booleans), dt }
//   (aim: blocking or charging a heavy, which slows you to 55%, as net-fps's aiming did)
export function stepPlayer(state, input) {
  if (state.lp === 1) return stepLeap(state, input); // (level 3's jumps: another way of moving altogether)
  const dt = input.dt;
  const still = Boolean(state.h);
  const suit = state.lp === 2 ? leaps().P : null; // (level 3's decks: the same suit, on the ordinary map. deckplan.js)
  const speed = suit && !state.g ? (state.ju ? suit.float : suit.air) : (input.aim ? PLAYER.walk * 0.55 : input.sprint ? PLAYER.sprint : PLAYER.walk) * (state.k || 1);
  const pace = (state.cr === 1 ? CHEM.brisk : state.cr ? CHEM.carry : speed) * (state.dr || 1); // (cr: level 2's concoction in both hands. No running, and no jumping; but 2, in the church, where you've got to be able to. dr: how much slower for the rats hanging on you)

  // At yaw 0 the camera looks down -Z: forward = (-sin, 0, -cos), right = (cos, 0, -sin)
  const sin = Math.sin(input.yaw);
  const cos = Math.cos(input.yaw);
  let wx = still ? 0 : -sin * input.f + cos * input.s;
  let wz = still ? 0 : -cos * input.f - sin * input.s;
  const len = Math.hypot(wx, wz);
  if (len > 0) {
    wx = (wx / len) * pace;
    wz = (wz / len) * pace;
  }

  const s = { ...state, yaw: input.yaw, pitch: input.pitch };
  const blend = 1 - Math.exp(-(s.g ? 14 : suit && len > 0 ? 3.2 : suit ? 0.9 : 2.5) * dt);
  s.vx += (wx - s.vx) * blend;
  s.vz += (wz - s.vz) * blend;

  if (suit) suitUpwards(s, input, dt, suit, still);
  else if (input.jump && s.g && !still && state.cr !== 1) {
    s.vy = PLAYER.jump;
    s.g = 0;
  }
  if (!suit) s.vy -= PLAYER.gravity * (s.lg || 1) * dt; // (lg: how much of it there is. The bride's stomach, fluxpump.js)

  moveAxis(s, 'x', s.vx * dt);
  moveAxis(s, 'z', s.vz * dt);
  // (px, pz: what the bride's ring is dragging you with, bride.js. Up against something solid, you stay there)
  if (s.pz) {
    const z = s.z;
    moveAxis(s, 'z', s.pz * dt);
    if (Math.abs(s.z - z) > Math.abs(s.pz * dt) * 0.5) moveAxis(s, 'x', s.px * dt);
  }
  moveAxis(s, 'y', s.vy * dt);
  if (suit) suitLanded(s, suit);
  return s;
}

// Resolve movement one axis at a time against the boxes and the ground
// (pits). Walking into a step up to STEP_UP high (with room above) climbs it.
const near = [];
function moveAxis(s, axis, delta) {
  const r = PLAYER.radius;
  const h = PLAYER.height;
  const eps = 1e-4;
  s[axis] += delta;

  if (axis === 'y') {
    s.g = 0;
    const base = groundBase(s.x, s.z);
    if (s.y <= base) {
      s.y = base;
      if (s.vy < 0) s.vy = 0;
      s.g = 1;
    }
  } else {
    // the edge of a pit, from inside it: a small step, or a wall
    const base = Math.max(groundBase(s.x - r, s.z - r), groundBase(s.x + r, s.z - r), groundBase(s.x - r, s.z + r), groundBase(s.x + r, s.z + r));
    if (base > s.y + 1e-3) {
      if (base - s.y <= STEP_UP && (s.g || s.vy <= 0)) s.y = base; // (falling too, like the steps below: or going down some stairs, the lip behind you stops you dead)
      else {
        s[axis] -= delta;
        if (axis === 'x') s.vx = 0;
        else s.vz = 0;
        return;
      }
    }
  }

  near.length = 0;
  eachBox(s.x - r, s.z - r, s.x + r, s.z + r, (b) => {
    near.push(b);
    return false;
  });
  for (const b of near) {
    if (s.x + r <= b.min.x || s.x - r >= b.max.x) continue;
    if (s.z + r <= b.min.z || s.z - r >= b.max.z) continue;
    if (s.y + h <= b.min.y || s.y >= b.max.y) continue;

    if (axis !== 'y') {
      // a step: climb it if there's room on top
      if (b.max.y - s.y <= STEP_UP && (s.g || s.vy <= 0) && roomOn(s, b)) {
        s.y = b.max.y;
        s.g = 1;
        if (s.vy < 0) s.vy = 0;
        continue;
      }
      const lo = b.min[axis] - r - eps;
      const hi = b.max[axis] + r + eps;
      const to = delta > 0 ? lo : hi;
      // (already inside it, however that happened: out the nearer side, not through it)
      const inside = Math.abs(to - s[axis]) > Math.abs(delta) + 0.05;
      s[axis] = !inside ? to : s[axis] - lo < hi - s[axis] ? lo : hi;
    } else if (delta <= 0) {
      if (b.max.y - (s.y - delta) > STEP_UP) continue; // (inside it, not landing on it)
      s.y = b.max.y;
      s.vy = 0;
      s.g = 1;
    } else {
      s.y = b.min.y - h - eps;
      s.vy = 0;
    }
  }
}

// Room for a player standing on top of box b (nothing else in the way)?
function roomOn(s, b) {
  const r = PLAYER.radius;
  const top = b.max.y;
  for (const o of near) {
    if (o === b) continue;
    if (s.x + r <= o.min.x || s.x - r >= o.max.x || s.z + r <= o.min.z || s.z - r >= o.max.z) continue;
    if (o.min.y < top + PLAYER.height && o.max.y > top + 0.01) return false;
  }
  return true;
}

// Untrusted input from the network → a clean input. Bounds dt so nobody
// moves faster by claiming big time steps.
const num = (v, fallback = 0) => (Number.isFinite(Number(v)) ? Number(v) : fallback);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export function parseInput(v) {
  return {
    // -1..1; a phone's stick gives in-between values (a direction only:
    // stepPlayer moves at full speed whichever way, like the keyboard)
    f: clamp(num(v?.f), -1, 1),
    s: clamp(num(v?.s), -1, 1),
    yaw: num(v?.yaw),
    pitch: clamp(num(v?.pitch), -Math.PI / 2, Math.PI / 2),
    sprint: Boolean(v?.sprint),
    aim: Boolean(v?.aim),
    jump: Boolean(v?.jump),
    dt: clamp(num(v?.dt, STEP_DT), 0, 0.05),
    // combat (combat.js): attack held, the swap counter, E held
    atk: Boolean(v?.atk),
    sw: Math.round(num(v?.sw)) | 0,
    ml: Math.round(num(v?.ml)) | 0, // (F, counted: guns.js)
    replay: Boolean(v?.replay),
    skip: Boolean(v?.skip), // SKIPSCENE: temporary, playtesting only
    gift: typeof v?.gift === 'string' ? v.gift : null,
    use: Boolean(v?.use),
    rd: Boolean(v?.rd), // the next level's loaded and drawn (layNext)
    // a counter (a press is never lost or doubled): sk (the old intro skip, unused)
    sk: Math.round(num(v?.sk)) | 0,
  };
}

// --- The world ----------------------------------------------------------------
// Everything the host decides: players (movement + combat), the horde, the
// director's stage, health pickups, hazards, the checkpoint, drinks, and
// an event log the renderer turns into sounds, effects and subtitles.
// Players' inputs go through applyInput as they arrive; the rest steps in
// tickWorld at TICK.
const WIPE_DELAY = 5; // s before everyone goes back to the checkpoint: on the floor, and then a black screen saying so (switchoff.js)
const EVENT_LOG = 160; // events kept on the host
const EVENT_SENT = 1; // s of events each snapshot carries (a player misses none unless it drops a second of snapshots)
const PICKUP = { r: 1, heal: 50 };
const PIN_DPS = 5;
const DRAG = 2; // m/s a lasso pulls you
const CART_BITE = 1.2; // of its damage, what a hotdog does to the cake (half till Dec 23. NOT approved)

// A small seeded random, so a world can be replayed in tests
function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GATES = () => ({ barriers: 1, canalGate: 1, subwayGate: 1, train: 0, stairwell: 1, plaza: 1, metro: 1, metroDoors: 1, labA: 1, labB: 1, lockIn: 1, outA: 1, outB: 1, outC: 1, outD: 1, lockB: 1, lockC: 1, outE: 1, outF: 1, floorC: 1, endA: 1, endB: 1, floorB: 1, glass: 1, floor: 1, between: 1, chemIn: 1, chemOut: 1, hallIn: 1, pews: 1, apse: 1 });
// opts.hordeTarget: keep this many alive on the block (the 250-hotdog
// frame-rate test); opts.startCp: start at that checkpoint (for testing)
// opts.readable: the readable-horde test (?readable=1; horde.js, FLANK)
// opts.map: which map (level1.js setMap): 0 the one laid out by hand, else a random city's number
export function createWorld({ seed = 1, hordeTarget = 0, startCp = -1, readable = false, map = 0 } = {}) {
  setMap(map);
  if (map === LAB) startCp = Math.max(startCp, LAB_CP);
  if (map === STATION) startCp = Math.max(startCp, STATION_CP);
  if (map === BEEHIVE) startCp = Math.max(startCp, DESCENT_CP);
  const world = {
    time: 0,
    rand: random(seed),
    players: new Map(), // id → { id, m: movement state, c: combat state, skSeen }
    horde: createHorde(),
    pickups: PICKUPS.map((c) => ({ ...c, used: Boolean(c.fight) })),
    checkpoint: 0,
    wipeT: 0,
    fail: 0, // s until a failed objective restarts the checkpoint
    kills: 0,
    events: [], // this tick's, before they're logged
    log: [], // recent events with sequence numbers, for snapshots
    seq: 0,
    gates: GATES(),
    hazards: [],
    bottles: BOTTLES.map(() => 0), // s till each bottle of mustard's there to take
    taxis: [],
    cart: null,
    drinks: createDrinks(),
    dir: null,
    hurt: null,
    readable,
  };
  world.hurt = (p, dmg, fx, fz, unblockable) => hurt(world, p, dmg, fx, fz, unblockable);
  setGates(world.gates);
  createDirector(world, { startCp, test: Math.min(hordeTarget, MAX_HORDE) });
  syncGates(world.gates, boxes());
  flushEvents(world);
  return world;
}

// A spot for the nth player at a checkpoint: side by side across its facing
export function spot(at, n) {
  const side = [0, 1.2, -1.2, 2.1, -2.1, 0.6, -0.6, -1.65][n % 8];
  const back = Math.floor(n / 8) * (at.row ?? (at === CHECKPOINTS[2] ? 0.5 : 1.2));
  const x = at.x + Math.cos(at.yaw ?? 0) * side + Math.sin(at.yaw ?? 0) * back;
  const z = at.z - Math.sin(at.yaw ?? 0) * side + Math.cos(at.yaw ?? 0) * back;
  // (not inside a wreck: the nearest clear spot to it)
  const y = at.y ?? 0;
  const clear = (x, z) => {
    let ok = true;
    eachBox(x - 0.4, z - 0.4, x + 0.4, z + 0.4, (b) => (b.max.y > y + 0.2 && b.min.y < y + 1.7 ? !(ok = false) : false));
    return ok;
  };
  if (clear(x, z)) return { x, z };
  for (let r = 0.5; r <= 4; r += 0.5) {
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      if (clear(x + Math.sin(a) * r, z + Math.cos(a) * r)) return { x: x + Math.sin(a) * r, z: z + Math.cos(a) * r };
    }
  }
  return { x, z };
}

// char: their wedding party character (the Groom plays his own way, combat.js FIZZ)
export function addPlayer(world, id, at = CHECKPOINTS[world.checkpoint], char = null) {
  if (world.players.has(id)) return world.players.get(id);
  const n = world.players.size;
  if (n >= CAPACITY) return null;
  const { x, z } = spot(at, n);
  const p = { id, char, m: spawnState(x, z, at.y ?? 0, at.yaw ?? 0), c: createCombat(char), skSeen: 0 };
  world.players.set(id, p);
  findGroom(world);
  if (!world.drinks.has(id)) world.drinks.set(id, { sips: 0, shots: 0 });
  return p;
}

export function removePlayer(world, id) {
  world.players.delete(id);
  findGroom(world);
}

// (the Groom drinks for the cake tiers lost, director.js)
function findGroom(world) {
  world.groom = [...world.players.values()].find((p) => p.c.groom)?.id;
}

// Hotdogs hit a smaller party softer (by players in the game)
const TOUGH = [0.6, 0.6, 0.8, 0.9, 1];

// Through this, everything that hurts a player (drinks for going down)
function hurt(world, p, dmg, fx, fz, unblockable = false) {
  if (sheltered(world, p)) return false; // (level 2's airlock: not through its walls)
  if (p.bot && world.dir.stage === 'ward') dmg = Math.round(dmg * BOTS.hurt);
  const wasUp = !p.c.down;
  const landed = hurtPlayer(world, p, dmg, fx, fz, unblockable);
  if (landed && world.dir.q && (!p.bot || ![...world.players.values()].some((o) => !o.bot))) world.dir.q.lost = (world.dir.q.lost ?? 0) + dmg; // (ward.js howWas)
  if (wasUp && p.c.down) {
    release(p);
    drink(world, p.id, 'shot', 'down');
  }
  return landed;
}

function release(p) {
  p.c.held = null;
}

// What comes after this one: level 2 after New York, level 3 after that, then level 4's start (beehive.js), and nothing yet after that
const nextMap = () => (MAP.seed === BEEHIVE ? null : MAP.seed === STATION ? [BEEHIVE, DESCENT_CP] : MAP.seed === LAB ? [STATION, STATION_CP] : [LAB, LAB_CP]);
// The level's over, the screen's black and the scorecard's up: that's when it goes and the next one's laid out, here and
// (the map's number is in the snapshot) on everybody's machine. Each says when it's drawn it (an input's rd), and
// then the card says Keep going (drinks.js stepCard, hud.js card): the Groom's design
function layNext(world) {
  const [map, cp] = nextMap();
  setMap(map);
  clearHorde(world.horde);
  world.hazards.length = world.taxis.length = 0;
  world.cart = world.run = null;
  world.pickups = PICKUPS.map((c) => ({ ...c }));
  world.bottles = BOTTLES.map(() => 0);
  world.checkpoint = cp;
  Object.assign(world.dir, { on: 1, onT: world.dir.t });
  let n = 0;
  const at = CHECKPOINTS[cp];
  for (const p of world.players.values()) {
    const { x, z } = spot(at, n++);
    p.m = spawnState(x, z, at.y ?? 0, at.yaw ?? 0);
    p.rd = false;
  }
}

// It's over, and the host's pressed the button: on to the next level; or the last one there is (or the old end of New York) again
export function replay(world) {
  const { stage } = world.dir;
  if (!['done', 'demo'].includes(stage)) return;
  if (stage === 'demo' && !world.dir.on && nextMap()) layNext(world);
  world.checkpoint = 0;
  for (const player of world.players.values()) {
    player.gifts = 0;
    player.c.kills = 0;
  }
  world.kills = 0;
  clearScores(world);
  if (MAP.seed === LAB || MAP.seed === STATION || MAP.seed === BEEHIVE) {
    // (as if you'd just arrived: nothing said, nothing done, every door shut, nobody on a side)
    const cp = MAP.seed === LAB ? LAB_CP : MAP.seed === BEEHIVE ? DESCENT_CP : STATION_CP;
    clearHorde(world.horde);
    world.checkpoint = cp;
    world.pickups = PICKUPS.map((c) => ({ ...c }));
    for (const k in world.gates) delete world.gates[k]; // (the last level's too)
    Object.assign(world.gates, GATES());
    for (const p of world.players.values()) Object.assign(p, { side: undefined, mut: false, skip: false, eaten: false, inside: false, grip: false, air: false, sauce: 0 });
    createDirector(world, { startCp: cp });
  } else if (MAP.seed) {
    // (another city)
    clearHorde(world.horde);
    setMap(1 + Math.floor(world.rand() * 1e6));
    world.pickups = PICKUPS.map((c) => ({ ...c }));
    world.bottles = BOTTLES.map(() => 0);
  }
  restartAtCheckpoint(world);
}

// One player's input: movement, then combat. Down, held or knocked-down
// players (and everyone during the intro) don't move.
export function applyInput(world, id, input) {
  const p = world.players.get(id) ?? addPlayer(world, id);
  if (!p) return;
  if (world.dir.on) p.rd = input.rd;
  if (input.replay && world.players.keys().next().value === id) replay(world);
  if (input.skip) world.skipNow = true; // SKIPSCENE: temporary, playtesting only
  if (input.gift) give(world, id, input.gift);
  if (input.gift && p.gifts > 0 && world.players.has(input.gift) && input.gift !== id) {
    p.gifts--;
    drink(world, input.gift, 'sip', 'Fast detour reward');
  }
  if (input.jump && world.dir?.c?.act === 'show') p.skip = true; // (seen it)
  p.skSeen = input.sk; // (the old intro's skip: nothing to skip now)
  p.m.k = ((profiles[p.c.role]?.[1] ?? PLAYER.walk) / PLAYER.walk) * (p.c.slow > 0 ? 0.5 : 1) * (p.c.rage > 0 ? FURY.speed : 1);
  p.m.cr = p.c.vial > 0 ? (world.dir.stage === 'bride' ? 2 : 1) : 0;
  p.m.dr = world.dir.stage === 'chem' ? (p.drag ?? 1) * (p.m.cr === 1 && !world.dir.c?.poured ? CHEM.carry / CHEM.brisk : 1) : 1; // (no tables in the way in the practice: any quicker, and you'd not need anybody)
  // (rats on you, and round you: ratrun.js weigh)
  // (pushing the cart: the cart moves you, director.js)
  // (nor for a moment as it blows up on you: director.js stand)
  p.m.h = p.c.down || p.c.held || p.c.kd > 0 || p.c.pushing || p.blown > 0 || p.grip || p.air || cutscene(world) ? 1 : 0;
  // (pushing: where they steer the cart, director.js push)
  if (p.c.pushing) p.c.pushIn = { f: input.f, s: input.s, yaw: input.yaw };
  if (world.dir.stage === 'leaps') readyLeap(world, p);
  if (world.dir.stage === 'decks') readyDeck(world, p);
  p.m = stepPlayer(p.m, input);
  if (p.m.lp) afterLeap(world, p);
  if (!cutscene(world)) stepCombat(world, p, input);
  flushEvents(world);
}

// One world tick: the director, the horde, hazards, players' world rules, a wipe
export function tickWorld(world, dt) {
  // (a host that's stuttered can ask for two at the same instant. No time's passed: dividing by it lost monsters' places for good)
  if (!(dt > 0)) return;
  if (world.skipNow) (world.skipNow = false), skipScene(world, tickWorld); // SKIPSCENE: temporary, playtesting only
  world.time += dt;
  if (world.wipeT > 0 || world.fail > 0) {
    if (world.wipeT > 0) world.wipeT -= dt;
    if (world.fail > 0) world.fail -= dt;
    lastWords(world);
    if (world.wipeT <= 0 && world.fail <= 0) {
      world.wipeT = 0;
      world.fail = 0;
      restartAtCheckpoint(world);
    }
    flushEvents(world);
    return;
  }
  stepDirector(world, dt);
  if (world.dir.stage === 'demo') {
    stepCard(world);
    if (world.dir.card && !world.dir.on && nextMap() && world.dir.t > CARD.at + 0.7) layNext(world);
    // (nobody real to press Keep going? Then it presses itself, once there's been time to read the card. Not Play again, after the last one)
    const { on, ready, card, t } = world.dir;
    if (on && ready && card.at >= 0 && t > card.at + CARD.alone && world.players.size && [...world.players.values()].every((p) => p.bot)) replay(world);
  }
  syncGates(world.gates, boxes());
  const tp = world.dir.teleport;
  if (tp !== -1) {
    placeAll(world, typeof tp === 'object' ? tp : CHECKPOINTS[tp]);
    world.dir.teleport = -1;
    for(const {c} of world.players.values()) c.field=null;
  }
  stepFields(world,dt);

  const targets = [];
  for (const p of world.players.values()) targets.push(target(world, p));
  const c = world.cart;
  const cartTarget = c && c.live ? {
    x: c.x, y: c.y, z: c.z, id: 'cart',
    hurt: (dmg) => {
      const before = tierCount(c.hp);
      c.hp = Math.max(0, c.hp - dmg * CART_BITE);
      if (tierCount(c.hp) < before) world.events.push({ k: 'title', text: tierCount(c.hp) + ' of 7 pieces of cake left!' });
      world.events.push({ k: 'carthit', dmg });
      return true;
    },
  } : null;
  // Shub-Dogoth, for the hotdogs running to feed it (and what eating heals it up to)
  const fi = world.dir.stage === 'franken' ? slotOf(world.horde, world.dir.bossId) : -1;
  const feed = fi >= 0 ? { x: world.horde.x[fi], y: world.horde.y[fi], z: world.horde.z[fi], id: 'feed', hurt: () => false } : null;
  world.horde.hit = world.dir.stage === 'ward' ? hallOf(world.dir.q).hit : 1;
  world.horde.feeble = world.dir.stage === 'ward' ? new Set([...world.players.values()].filter((p) => p.bot).map((p) => p.id)) : null;
  // (Shub-Dogoth's cutscene moves the hotdogs itself: director.js emerge)
  // (and in the bar's, the regulars carry on drinking: barcut.js)
  if ((!cutscene(world) || world.dir.stage === 'chem') && world.dir.stage !== 'leaps') stepHorde(world.horde, {
    party: party(world),
    feed,
    frankenMax: world.dir.bossMax,
    sauced: world.dir.stage === 'franken', // (sauce draws nothing till the boss fight: the Groom, Dec 22)
    readable: world.readable,
    players: targets,
    cart: world.dir.stage === 'decks' ? deckCart(world) : cartTarget,
    dt,
    time: world.time,
    events: world.events,
    hazards: world.hazards,
    rand: world.rand,
    bounds: stageBounds(world),
    face: world.dir.stage === 'decks' ? (x, z) => deckFace(world, x, z) : undefined,
    calm: world.dir.stage === 'decks' ? deckCalm(world) : world.dir.stage === 'lab' ? !world.dir.loose : world.dir.stage === 'ward' && wardCalm(world.dir.q),
    feral: world.dir.stage === 'decks' && world.dir.dk?.guns ? (h, i, o) => (o.tid === 'cart' ? null : feral(world, h, i, o)) : undefined,
    split: world.dir.stage === 'ward' && world.dir.q?.act !== 'pit' ? GLASS : undefined,
    apart: world.dir.stage === 'bride' ? inBelly : undefined,
    slots: world.dir.stage === 'decks' ? DECK_PACE.slots : world.dir.stage === 'bride' ? brideNow(world).slots : world.dir.stage === 'chem' ? chemNow(world).slots : world.dir.stage === 'ward' ? (world.dir.q?.act === 'pit' ? QUARANTINE.pitSlots : waveNow(world).slots) : undefined,
    every: world.dir.stage === 'decks' ? DECK_PACE.every : world.dir.stage === 'bride' ? brideNow(world).every : world.dir.stage === 'chem' ? chemNow(world).every : world.dir.stage === 'ward' ? (world.dir.q?.act === 'pit' ? QUARANTINE.pitEvery : waveNow(world).every) : undefined,
    cling: world.dir.stage === 'ward' ? CLING : undefined,
    carrier: carrying(world),
    scent: world.dir.stage === 'chem' ? SWARM.scent : undefined,
    poured: world.dir.c?.poured ?? 0,
    bait: world.dir.stage === 'chem' && world.dir.c?.act === 'ready' && world.dir.c.t < SWARM.bait[1] ? SWARM.bait[0] : 0, // (it's on the stand: swarm.js)
    racks: (world.dir.stage === 'ward' && world.dir.q?.n === 1) || world.dir.stage === 'chem',
    spawn: (kind, at, aggro) => summon(world, kind, at, aggro),
  });
  stepHazards(world, dt);
  stepBottles(world, dt);
  stepPlayers(world, dt);

  const up = [...world.players.values()].filter((p) => !p.c.down);
  if (!up.length && !world.fail) {
    if (world.dir.tasks.some((a) => a.p < 1)) for (const p of world.players.values()) drink(world, p.id, 'sip', 'Detour team down');
  }
  // (level 2: a whole side down gets up together, or the first one up would leave the rest lying there: they'd need him)
  const back = world.dir.stage === 'ward' ? [0, 1].filter((s) => [...world.players.values()].some((p) => p.side === s && p.c.down >= 15 && alone(world, p))) : null;
  for (const p of world.players.values()) {
    if (!p.c.down || !up.length) continue;
    const helpers = up.filter((q) => q.c.useHeld && !q.c.held && (world.dir.stage !== 'ward' || q.side === p.side) && Math.hypot(q.m.x - p.m.x, q.m.y - p.m.y, q.m.z - p.m.z) < 2.2);
    const help = helpers.length > 0;
    p.revive = help ? (p.revive || 0) + dt : 0;
    // (level 2: with somebody still up on your side of the glass, it's them or nobody)
    if (p.revive >= 3 || (back ? back.includes(p.side) : p.c.down >= 15)) {
      if (p.revive >= 3) for (const q of helpers) q.ups = (q.ups ?? 0) + 1;
      if (p.revive < 3) {
        // on the block: the room with the moving boxes (the Groom, Dec 22); after it, by a teammate
        if (world.dir.stage === 'block') {
          // (in the random city that can be 160 m back: at the last checkpoint, if there's been one)
          const by = MAP.seed ? world.run?.standBy : null;
          const at = by ? { x: by.x, y: 0, z: by.z, yaw: by.head } : CHECKPOINTS[1];
          const { x, z } = spot(at, [...world.players.keys()].indexOf(p.id));
          p.m = spawnState(x, z, at.y, at.yaw);
        } else if (world.dir.stage === 'ward') {
          // (back in by their own front door)
          const at = wardSpot(p.side ?? 0, 0, world.dir.q ? spotOf(world.dir.q, p.side) : undefined);
          p.m = spawnState(at.x, at.z, at.y, at.yaw);
        } else {
          // (not by whoever's inside the bride)
          const by = up.find((q) => !q.inside && !(q.m.y < -0.5 && q.m.lp === 2))?.m ?? (up[0].inside ? CHECKPOINTS[world.checkpoint] : up[0].m);
          p.m = spawnState(by.x, by.z, by.y, by.yaw);
        }
      }
      p.revive = 0;
      p.c.down = 0;
      p.c.hp = 75;
      p.c.held = null;
      p.c.kd = 0;
      world.events.push({ k: 'heal', p: p.id, up: 1 });
    }
  }
  if (c?.live) {
    const h = world.horde;
    for (const p of up) {
      if (!p.c.useHeld || p.c.held || p.c.pushing || Math.hypot(p.m.x - c.x, p.m.y - c.y, p.m.z - c.z) > 3) continue;
      for (let i = 0; i < h.used; i++)
        if (h.on[i] && h.tgt[i] === 2) {
          h.tgt[i] = 0;
          damageHotdog(h, i, 20, c.x, c.z, 1, 4, world.events, p.id, 'push', world.time);
          break;
        }
    }
  }
  // Everyone down: a wipe, back to the last checkpoint (solo: going down is a wipe)
  let standing = 0;
  for (const p of world.players.values()) {
    if (p.c.down) p.c.down += dt;
    else standing++;
  }
  if (world.players.size && (!standing || lost(world)) && world.wipeT <= 0 && !world.fail) {
    world.wipeT = WIPE_DELAY;
    world.events.push({ k: 'wipe' });
  }
  if (world.fail > 0) world.events.push({ k: 'fail' });
  flushEvents(world);
}

// A player as the horde sees them (specials grab and knock through this)
function target(world, p) {
  const { m, c } = p;
  return {
    id: p.id, x: m.x, y: m.y, z: m.z, yaw: m.yaw, down: Boolean(c.down || c.cloak > 0), held: Boolean(c.held), safe: c.shield > 0 || c.rage > 0, air: !m.g, sauce: p.sauce || 0,
    hurt: (dmg, fx, fz, kind, unblockable = false) => hurt(world, p, Math.round(dmg * TOUGH[Math.min(4, world.players.size)]), fx, fz, unblockable),
    grab: (kind, id) => {
      if (c.down || c.held) return false;
      c.held = { kind, id, mash: 0 };
      c.act = 0;
      drink(world, p.id, 'sip', kind === 'lasso' ? 'lasso' : 'pin');
      return true;
    },
    heldBy: (id) => c.held?.id === id,
    release: () => release(p),
    knock: (s) => {
      c.kd = Math.max(c.kd, s);
      world.events.push({ k: 'knocked', p: p.id });
    },
  };
}

function slotOf(h, id) {
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === id) return i;
  return -1;
}

// Hazards: the bomber's acid pools ('cloud') burn while you stand in them; chili and the torch land
function stepHazards(world, dt) {
  const h = world.horde;
  for (const z of world.hazards) {
    z.t -= dt;
    if (z.k === 'cloud') {
      for (const p of world.players.values()) {
        if (p.c.down) continue;
        if (Math.hypot(p.m.x - z.x, p.m.z - z.z) <= z.r && Math.abs(p.m.y - z.y) < 2) p.c.dot += z.dps * dt;
      }
    } else if (z.k === 'gas') {
      // (out of the Breakthrough, in level 2's bar: chem.js spill. A moment to get out of it first)
      if (z.t < z.life - z.wait) for (const p of world.players.values()) if (!p.c.down && Math.hypot(p.m.x - z.x, p.m.z - z.z) <= z.r && Math.abs(p.m.y - z.y) < 2) p.c.dot += z.dps * dt;
    } else if (z.k === 'acid') {
      // Shub-Dogoth's flood: burns and slows while you stand in it
      for (const p of world.players.values()) {
        if (p.c.down || Math.hypot(p.m.x - z.x, p.m.z - z.z) > z.r || Math.abs(p.m.y - z.y) >= 0.6) continue; // (up on a car, you're dry)
        // (one burn at a time where two pools meet)
        if (p.acid === world.time) continue;
        p.acid = world.time;
        p.c.dot += z.dps * dt;
        p.c.slow = Math.max(p.c.slow || 0, z.slow);
      }
      soak(h, z, 1, world.hazards.filter((o) => o.k === 'mustard'));
    } else if (z.k === 'mustard') {
      if (!z.plain) soak(h, z, 2); // (and it's safe to stand in)
    } else if (z.k === 'bottle' && z.t <= 0) {
      // thrown mustard: the acid it breaks in, or at the edge of, is mustard now
      const far = (o) => Math.hypot(o.x - z.x, o.z - z.z) - o.r;
      const hit = world.hazards.filter((o) => o.k === 'acid' && o.flood && o.t > 1 && far(o) < FRANKEN_MOVES.bottles.reach).sort((a, b) => far(a) - far(b))[0];
      if (hit) hit.k = 'mustard';
      world.events.push({ k: 'mustard', x: z.x, y: z.y, z: z.z, hit: hit ? 1 : 0, ...(hit ? { px: hit.x, pz: hit.z, r: hit.r } : {}) });
    } else if (z.k === 'chili' && z.t <= 0 && !z.done) {
      z.done = true;
      world.events.push({ k: 'splat', x: z.x, y: z.y, z: z.z });
      for (const p of world.players.values()) {
        if (!p.c.down && Math.hypot(p.m.x - z.x, p.m.z - z.z) <= z.r && Math.abs(p.m.y - z.y) < 2) hurt(world, p, z.dmg, z.fx, z.fz, true);
      }
    } else if (z.k === 'torch' && z.t <= 0 && !z.done) {
      z.done = true;
      world.events.push({ k: 'boom', x: z.x, y: z.y, z: z.z, r: z.r });
      for (const p of world.players.values()) {
        if (p.c.down || Math.hypot(p.m.x - z.x, p.m.z - z.z) > z.r || Math.abs(p.m.y - z.y) > 3) continue;
        if (hurt(world, p, z.dmg, z.x, z.z, true) && !p.c.down) drink(world, p.id, 'shot', 'torch');
      }
      for (let i = 0; i < h.used; i++) {
        if (!h.on[i] || h.kind[i] === 9 || Math.hypot(h.x[i] - z.x, h.z[i] - z.z) > z.r) continue;
        damageHotdog(h, i, 1e6, z.x, z.z, 0, 0, world.events, null, 'boom', world.time);
      }
    }
  }
  world.hazards = world.hazards.filter((z) => z.t > 0);
}

// Franks that run through a pool come out of it green (1) or yellow (2),
// whichever they were in last: acid turns a yellow one green again (the Groom,
// Dec 22). Where the two overlap it's mustard (`over`).
function soak(h, z, what, over = []) {
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] !== FRANK || Math.abs(h.y[i] - z.y) >= 0.6 || Math.hypot(h.x[i] - z.x, h.z[i] - z.z) >= z.r - 0.3) continue;
    if (over.some((o) => Math.hypot(h.x[i] - o.x, h.z[i] - o.z) < o.r - 0.3)) continue;
    h.pois[i] = FRANKEN_MOVES.soak;
    h.soak[i] = what;
  }
}

// Mustard, there to take while there's acid from Shub-Dogoth's flood to throw it in
// (and a team to use it): walk over a bottle and you've got it
function stepBottles(world, dt) {
  const m = world.dir.stage === 'franken' ? world.horde.mass : null;
  world.bottled = Boolean(m) && !m.alone && (m.ph === MASS.CHASE || m.ph === MASS.HUNGRY);
  if (!world.bottled) {
    world.bottles.fill(0);
    for (const { c } of world.players.values()) if (c.mus === 1) c.mus = 0;
    return;
  }
  for (const { c } of world.players.values()) if (c.down) c.mus = 0;
  world.bottled = world.hazards.some((z) => z.k === 'acid' && z.flood); // (none left out once it's all yellow; one in hand keeps)
  world.bottles.forEach((t, n) => {
    if (t > 0) world.bottles[n] = Math.max(0, t - dt);
    if (world.bottles[n] > 0 || !world.bottled) return;
    for (const { c, m: at, id } of world.players.values()) {
      if (c.down || c.held || c.mus || Math.hypot(at.x - BOTTLES[n].x, at.z - BOTTLES[n].z) > 1.3 || Math.abs(at.y) > 1.5) continue;
      c.mus = 1;
      world.bottles[n] = FRANKEN_MOVES.bottles.every;
      world.events.push({ k: 'grab', p: id });
      return;
    }
  });
}

// Per player: knockdowns wear off, holds (the lasso drags), damage over
// time, falling in the water, health packs
function stepPlayers(world, dt) {
  const h = world.horde;
  for (const p of world.players.values()) {
    const { c, m } = p;
    // Use host time, independent of input frequency or client frame rate.
    if (c.drinks > 0) {
      const delay = Math.min(c.soberDelay,dt);
      c.soberDelay -= delay;
      c.drinks = Math.max(0,c.drinks-(dt-delay)/12);
    }
    if (c.cloak > 0) c.cloak = c.down ? 0 : Math.max(0, c.cloak - dt);
    if (c.shield > 0) c.shield = Math.max(0, c.shield - dt);
    if (c.rage > 0) c.rage = Math.max(0, c.rage - dt);
    if (c.kd > 0) c.kd = Math.max(0, c.kd - dt);
    if (c.slow > 0) c.slow = Math.max(0, c.slow - dt);
    if (c.down) {
      c.pushing = false;
      continue;
    }
    if (c.held) {
      const i = slotOf(h, c.held.id);
      if (i < 0 || h.state[i] !== 6 /* HOLDING */) {
        release(p);
      } else if (c.held.kind === 'lasso') {
        const dx = h.x[i] - m.x;
        const dz = h.z[i] - m.z;
        const d = Math.hypot(dx, dz);
        if (d > 1.3) {
          const step = Math.min(DRAG * dt, d - 1.3);
          moveAxis(m, 'x', (dx / d) * step);
          moveAxis(m, 'z', (dz / d) * step);
        }
      } else {
        c.dot += PIN_DPS * dt;
      }
    }
    if (c.dot >= 5) {
      const dmg = Math.floor(c.dot);
      c.dot -= dmg;
      hurt(world, p, dmg, m.x, m.z, true);
      if (c.down) continue;
    }
    // into the water (or out of the world): back to the checkpoint, a little hurt
    if (m.y < -2.5 && !m.lp && ((m.x > 300 && groundBase(m.x,m.z) < -3.5) || m.y < (MAP.seed === LAB ? SEA - 0.8 : -12))) {
      const at = CHECKPOINTS[world.checkpoint];
      Object.assign(m, spawnState(at.x, at.z, at.y ?? 0, at.yaw ?? 0));
      world.events.push({ k: 'splash', p: p.id });
      hurt(world, p, 20, m.x, m.z, true);
      continue;
    }
    if (c.hp < c.maxHp) {
      for (const k of world.pickups) {
        if (k.used || Math.hypot(k.x - m.x, k.z - m.z) > PICKUP.r || Math.abs(k.y - m.y) > 1.5) continue;
        k.used = true;
        c.hp = Math.min(c.maxHp, c.hp + PICKUP.heal);
        world.events.push({ k: 'heal', p: p.id });
        break;
      }
    }
  }
}

function placeAll(world, at) {
  let n = 0;
  for (const p of world.players.values()) {
    const { x, z } = spot(at, n++);
    p.m = spawnState(x, z, at.y ?? 0, at.yaw ?? 0);
    p.c.held = null;
    p.c.kd = 0;
  }
  world.events.push({ k: 'teleport' });
}

function restartAtCheckpoint(world) {
  clearHorde(world.horde);
  world.pickups.length = PICKUPS.length;
  for (const k of world.pickups) k.used = Boolean(k.fight);
  restartDirector(world, world.checkpoint);
  syncGates(world.gates, boxes());
  const at = CHECKPOINTS[world.checkpoint];
  let n = 0;
  for (const p of world.players.values()) {
    const { x, z } = spot(at, n++);
    p.m = spawnState(x, z, at.y ?? 0, at.yaw ?? 0);
    const old = p.c;
    p.revive = 0;
    p.c = createCombat(p.char);
    // (kills carry over; counters stay in step with inputs)
    for (const k of ['kills', 'swSeen', 'usePresses']) p.c[k] = old[k];
    p.c.w = old.w;
    p.c.alt = old.alt; // (the prop you picked stays yours; the lobby has both to pick again)
    p.c.pops = TEST.confetti.charges;
  }
  world.events.push({ k: 'restart', checkpoint: world.checkpoint });
}

// Give this tick's events sequence numbers and keep the recent ones (and let
// the director and the bomber rule see them first)
function flushEvents(world) {
  for (let n = 0; n < world.events.length; n++) {
    const e = world.events[n];
    // Tip Jar gives the party a chance of a bonus health bottle per elite.
    if (e.k === 'kill' && KINDS[e.kind]?.elite && e.by && world.players.has(e.by) &&
        [...world.players.values()].some(p => p.c.role === 'bartender') && world.rand() < 0.4) {
      const slot = world.pickups.findIndex((k,i) => i >= PICKUPS.length && k.used);
      if (slot >= 0 || world.pickups.length < PICKUPS.length + 12)
        world.pickups[slot >= 0 ? slot : world.pickups.length] = { x:e.x, y:e.y, z:e.z, used:false };
    }
    if (e.k === 'down' && world.players.has(e.p)) world.players.get(e.p).downs = (world.players.get(e.p).downs ?? 0) + 1;
    if ((e.k === 'leap' || e.k === 'deck') && e.what === 'fell' && world.players.has(e.p)) world.players.get(e.p).fell = (world.players.get(e.p).fell ?? 0) + 1; // (level 3's)
    if (e.k === 'chemthrow' && world.players.has(e.p)) world.players.get(e.p).throws = (world.players.get(e.p).throws ?? 0) + 1; // (level 2's scorecard: drinks.js)
    // (what a turned hotdog kills counts for the Caterer)
    if (e.k === 'kill' && e.cause === 'ally' && world.players.has(e.by)) {
      world.players.get(e.by).c.kills++;
      world.kills++;
    }
    if (e.k === 'breakburst') breakBurst(world, e);
    if (e.k === 'kill' && e.kind === BOMBER) burst({ hazards: world.hazards, events: world.events }, e.x, e.y, e.z, e.id);
    if (world.dir) onEvent(world, e);
  }
  for (const e of world.events) {
    e.seq = ++world.seq;
    e.t = Math.round(world.time * 1000) / 1000;
    world.log.push(e);
  }
  world.events.length = 0;
  if (world.log.length > EVENT_LOG) world.log.splice(0, world.log.length - EVENT_LOG);
}

// Hazards as numbers: [code, x, y, z (cm), r (cm), t, life (ms)] each. (Code 2
// was Sizzle's fire, gone on Dec 19, as were the Sniper's lasers.)
const HZ = { cloud: 1, chili: 3, torch: 4, shock: 5, acid: 6, mustard: 7, gas: 8 };
export const HAZARD_CODES = HZ;
function packHazards(world) {
  const a = [];
  for (const z of world.hazards) {
    if (!HZ[z.k]) continue; // (a bottle in the air: its throw event draws it)
    a.push(HZ[z.k] ?? 0, Math.round(z.x * 100), Math.round(z.y * 100), Math.round(z.z * 100), Math.round(z.r * 100), Math.round(z.t * 1000), Math.round(z.life * 1000));
  }
  return { a };
}

// The world as every player should see it: movement entities by player id,
// combat as `c:<id>`, the horde as `h:0`, recent events as `ev:0`, the
// director (stage, objective, cart, hazards, taxis, gates, drinks) as `d:0`.
// `ids`: only these players (the host leaves out ones whose inputs stopped).
export function worldEntities(world, ids = null) {
  const out = {};
  for (const [id, p] of world.players) {
    if (ids && !ids.has(id)) continue;
    out[id] = p.m;
    out[`c:${id}`] = { ...packCombat(p.c), gifts: p.gifts || 0, back: p.c.down && alone(world, p) ? Math.max(0, Math.ceil(15 - p.c.down)) : 0, sauce: p.sauce || 0, push: p.c.pushing ? 1 : 0, slow: p.c.slow > 0 ? 1 : 0, rv: p.c.down ? Math.round((p.revive || 0) * 10) / 10 : 0, ...(['ward', 'chem', 'bride'].includes(world.dir.stage) && p.side !== undefined ? { sd: p.side } : {}), ...(p.mut ? { mu: 1 } : {}), ...(p.under ? { un: 1 } : {}), ...(p.eaten ? { mk: 1 } : {}), ...(p.inside ? { st: 1 } : {}), ...(p.grip ? { gr: 1 } : {}), ...(p.air ? { ar: 1 } : {}), ...(p.c.vial > 0 ? { vl: Math.round(p.c.vial * 10) / 10 } : {}) };
  }
  out['h:0'] = { a: packHorde(world.horde) };
  const since = world.time - EVENT_SENT;
  out['ev:0'] = { l: world.log.filter((e) => e.t >= since), wipe: world.wipeT > 0 || world.fail > 0 ? 1 : 0 };
  const hz = packHazards(world);
  out['d:0'] = {
    ...packDirector(world),
    g: GATE_NAMES.map((n) => (world.gates[n] ? 1 : 0)),
    hz: hz.a,
    tx: world.taxis.flatMap((t) => [Math.round(t.x * 100), Math.round(t.z * 100), t.ax === 'x' ? 2 * t.dir : t.dir]),
    tips: world.pickups.slice(PICKUPS.length).map(k => [k.x,k.y,k.z]),
    pk: world.pickups.map((k) => (k.used ? 1 : 0)),
    ...(world.bottled ? { bt: world.bottles.map((t) => (t > 0 ? 0 : 1)) } : {}),
    dr: packDrinks(world),
    ...packCard(world.dir),
    time: Math.round(world.time * 1000) / 1000,
    ...(MAP.seed ? { map: MAP.seed } : {}),
  };
  return out;
}

// --- Solo ----------------------------------------------------------------------
// net-fps's solo mode, as a co-op host with nobody else in it: the same
// session shape net.js's hostGame returns (see Game.startCoop), driving the
// same world through the same functions. The world ticks at the host's
// netcode rate, timed by the inputs, so pausing (no inputs) pauses it.
export function localSession({ explore = false, name = 'Groom', hordeTarget = 0, seed = 1, startCp = -1, readable = false, char = null, map = 0 } = {}) {
  if (map === LAB) startCp = Math.max(startCp, LAB_CP);
  if (map === STATION) startCp = Math.max(startCp, STATION_CP);
  if (map === BEEHIVE) startCp = Math.max(startCp, DESCENT_CP);
  const world = createWorld({ seed, hordeTarget: explore ? 0 : hordeTarget, startCp: explore ? 1 : startCp, readable, map });
  if (explore) Object.assign(world.dir, { explore: true, teleport: -1, wait: -1, esb: 1 });
  const myId = 'solo';
  addPlayer(world, myId, explore ? { x: 1.4, z: 43.3, yaw: .055 } : hordeTarget ? TEST_SPOT : startCp >= 0 ? CHECKPOINTS[startCp] : PLAYER_START, char);
  let acc = 0;
  // (one roster for the session: bot teammates join it, js/bot.js BotTeam)
  const roster = { [myId]: { name, char, color: 0x3d7bd9, kills: 0 } };
  return {
    myId,
    isHost: true,
    solo: true,
    label: 'Solo',
    world,
    roster: () => {
      for (const [id, p] of world.players) if (roster[id]) roster[id].kills = p.c.kills;
      return roster;
    },
    teamKills: () => world.kills,
    entities: () => worldEntities(world),
    input: (i) => {
      const input = parseInput(i);
      applyInput(world, myId, input);
      acc += input.dt;
      while (acc >= TICK) {
        acc -= TICK;
        tickWorld(world, TICK);
      }
    },
    onEnd: () => {},
    leave: async () => {},
  };
}
