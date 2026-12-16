// The shared sim, with no three.js in it, so the same rules run everywhere:
// in solo, on a co-op host (authoritative), and on each co-op client
// (prediction, for movement). If the host and a client ever disagreed about
// movement, every host snapshot would pull the client back.
//
// It holds: player movement (net-fps's own), the level layout (level1.js),
// the hotdog horde (horde.js) and the combat kit (combat.js), stepped
// together by createWorld / applyInput / tickWorld. Solo is a co-op host with
// nobody else in it: localSession() below drives the same world the host in
// net.js drives.

import { CHECKPOINTS, CRATES as CORK_CRATES, PLAYER_START, SOLID } from './level1.js';
import { MAX_HORDE, clearHorde, createHorde, createSpawner, packHorde, stepHorde, stepSpawner } from './horde.js';
import { createCombat, hurtPlayer, packCombat, stepCombat } from './combat.js';

export const PLAYER = { radius: 0.35, height: 1.75, eye: 1.6, walk: 5.5, sprint: 8.5, jump: 7.2, gravity: 22 };
export const STEP_DT = 1 / 60; // co-op inputs are sampled at a fixed rate
export const TICK = 1 / 30; // the world (horde) steps at the host's netcode rate

// Axis-aligned boxes the player collides with (the same boxes the map draws)
export const COLLIDERS = SOLID;

export function spawnState(x = PLAYER_START.x, z = PLAYER_START.z) {
  return { x, y: 0, z, vx: 0, vy: 0, vz: 0, g: 1, yaw: PLAYER_START.yaw, pitch: 0 };
}

// Advance a player one step.
//   state: { x, y, z, vx, vy, vz, g (on ground, 0/1), yaw, pitch }
//   input: { f, s (-1..1), yaw, pitch, sprint, aim, jump (booleans), dt }
//   (aim: blocking or charging a heavy, which slows you to 55%, as net-fps's aiming did)
export function stepPlayer(state, input) {
  const dt = input.dt;
  const speed = input.aim ? PLAYER.walk * 0.55 : input.sprint ? PLAYER.sprint : PLAYER.walk;

  // At yaw 0 the camera looks down -Z: forward = (-sin, 0, -cos), right = (cos, 0, -sin)
  const sin = Math.sin(input.yaw);
  const cos = Math.cos(input.yaw);
  let wx = -sin * input.f + cos * input.s;
  let wz = -cos * input.f - sin * input.s;
  const len = Math.hypot(wx, wz);
  if (len > 0) {
    wx = (wx / len) * speed;
    wz = (wz / len) * speed;
  }

  const s = { ...state, yaw: input.yaw, pitch: input.pitch };
  const blend = 1 - Math.exp(-(s.g ? 14 : 2.5) * dt);
  s.vx += (wx - s.vx) * blend;
  s.vz += (wz - s.vz) * blend;

  if (input.jump && s.g) {
    s.vy = PLAYER.jump;
    s.g = 0;
  }
  s.vy -= PLAYER.gravity * dt;

  moveAxis(s, 'x', s.vx * dt);
  moveAxis(s, 'z', s.vz * dt);
  moveAxis(s, 'y', s.vy * dt);
  return s;
}

// Resolve movement one axis at a time against the static boxes.
function moveAxis(s, axis, delta) {
  const r = PLAYER.radius;
  const h = PLAYER.height;
  const eps = 1e-4;
  s[axis] += delta;

  if (axis === 'y') {
    s.g = 0;
    if (s.y <= 0) {
      s.y = 0;
      if (s.vy < 0) s.vy = 0;
      s.g = 1;
    }
  }

  for (const b of COLLIDERS) {
    if (s.x + r <= b.min.x || s.x - r >= b.max.x) continue;
    if (s.z + r <= b.min.z || s.z - r >= b.max.z) continue;
    if (s.y + h <= b.min.y || s.y >= b.max.y) continue;

    if (axis === 'x') s.x = delta > 0 ? b.min.x - r - eps : b.max.x + r + eps;
    else if (axis === 'z') s.z = delta > 0 ? b.min.z - r - eps : b.max.z + r + eps;
    else if (delta <= 0) {
      s.y = b.max.y;
      s.vy = 0;
      s.g = 1;
    } else {
      s.y = b.min.y - h - eps;
      s.vy = 0;
    }
  }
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
    // combat (combat.js): attack and block held, the swap counter, E held
    atk: Boolean(v?.atk),
    blk: Boolean(v?.blk),
    sw: Math.round(num(v?.sw)) | 0,
    use: Boolean(v?.use),
  };
}

// --- The world ----------------------------------------------------------------
// Everything the host decides: players (movement + combat), the horde,
// crates, the checkpoint, and an event log the renderer turns into sounds
// and effects. Players' inputs go through applyInput as they arrive; the
// rest steps in tickWorld at TICK.
const WIPE_DELAY = 3; // s on the floor before everyone goes back to the checkpoint
const EVENT_LOG = 96; // events kept on the host
const EVENT_SENT = 1; // s of events each snapshot carries (a player misses none unless it drops a second of snapshots)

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

// opts.hordeTarget: keep this many alive (the 250-hotdog frame-rate test)
export function createWorld({ seed = 1, hordeTarget = 0 } = {}) {
  return {
    time: 0,
    rand: random(seed),
    players: new Map(), // id → { id, m: movement state, c: combat state }
    horde: createHorde(),
    spawner: createSpawner(Math.min(hordeTarget, MAX_HORDE)),
    crates: CORK_CRATES.map((c) => ({ ...c, used: false })),
    checkpoint: 0,
    wipeT: 0,
    kills: 0,
    events: [], // this tick's, before they're logged
    log: [], // recent events with sequence numbers, for snapshots
    seq: 0,
  };
}

export function addPlayer(world, id, at = CHECKPOINTS[world.checkpoint]) {
  if (world.players.has(id)) return world.players.get(id);
  const n = world.players.size;
  const p = { id, m: spawnState(at.x + ((n % 4) - 1.5) * 1.2, at.z + Math.floor(n / 4) * 1.2), c: createCombat() };
  world.players.set(id, p);
  return p;
}

export function removePlayer(world, id) {
  world.players.delete(id);
}

// One player's input: movement, then combat. Down players don't move.
export function applyInput(world, id, input) {
  const p = world.players.get(id) ?? addPlayer(world, id);
  const move = p.c.down ? { ...input, f: 0, s: 0, jump: false, sprint: false } : input;
  p.m = stepPlayer(p.m, move);
  stepCombat(world, p, input);
  flushEvents(world);
}

// One world tick: the spawner, the horde, players on the floor, a wipe
export function tickWorld(world, dt) {
  world.time += dt;
  if (world.wipeT > 0) {
    world.wipeT -= dt;
    if (world.wipeT <= 0) restartAtCheckpoint(world);
    flushEvents(world);
    return;
  }
  stepSpawner(world.spawner, world.horde, dt, world.rand, world.events);
  const targets = [];
  for (const p of world.players.values()) {
    targets.push({ x: p.m.x, z: p.m.z, down: Boolean(p.c.down), hurt: (dmg, fx, fz) => hurtPlayer(world, p, dmg, fx, fz) });
  }
  stepHorde(world.horde, targets, dt, world.events);
  let standing = 0;
  for (const p of world.players.values()) {
    if (p.c.down) p.c.down += dt;
    else standing++;
  }
  // Everyone down: a wipe, back to the last checkpoint (solo: going down is a wipe)
  if (world.players.size && !standing) {
    world.wipeT = WIPE_DELAY;
    world.events.push({ k: 'wipe' });
  }
  flushEvents(world);
}

function restartAtCheckpoint(world) {
  clearHorde(world.horde);
  world.spawner = createSpawner(world.spawner.target);
  for (const crate of world.crates) crate.used = false;
  const at = CHECKPOINTS[world.checkpoint];
  let n = 0;
  for (const p of world.players.values()) {
    p.m = spawnState(at.x + ((n % 4) - 1.5) * 1.2, at.z + Math.floor(n / 4) * 1.2);
    const kills = p.c.kills;
    p.c = createCombat();
    p.c.kills = kills;
    n++;
  }
  world.events.push({ k: 'restart', checkpoint: world.checkpoint });
}

// Give this tick's events sequence numbers and keep the recent ones
function flushEvents(world) {
  for (const e of world.events) {
    e.seq = ++world.seq;
    e.t = Math.round(world.time * 1000) / 1000;
    world.log.push(e);
  }
  world.events.length = 0;
  if (world.log.length > EVENT_LOG) world.log.splice(0, world.log.length - EVENT_LOG);
}

// The world as every player should see it: movement entities by player id,
// combat as `c:<id>`, the horde as `h:0`, recent events as `ev:0`.
// `ids`: only these players (the host leaves out ones whose inputs stopped).
export function worldEntities(world, ids = null) {
  const out = {};
  for (const [id, p] of world.players) {
    if (ids && !ids.has(id)) continue;
    out[id] = p.m;
    out[`c:${id}`] = packCombat(p.c);
  }
  out['h:0'] = { a: packHorde(world.horde) };
  const since = world.time - EVENT_SENT;
  out['ev:0'] = { l: world.log.filter((e) => e.t >= since), wipe: world.wipeT > 0 ? 1 : 0, crates: world.crates.map((c) => (c.used ? 1 : 0)) };
  return out;
}

// --- Solo ----------------------------------------------------------------------
// net-fps's solo mode, as a co-op host with nobody else in it: the same
// session shape net.js's hostGame returns (see Game.startCoop), driving the
// same world through the same functions. The world ticks at the host's
// netcode rate, timed by the inputs, so pausing (no inputs) pauses it.
export function localSession({ name = 'Groom', hordeTarget = 0, seed = 1 } = {}) {
  const world = createWorld({ seed, hordeTarget });
  const myId = 'solo';
  addPlayer(world, myId);
  let acc = 0;
  return {
    myId,
    isHost: true,
    solo: true,
    label: 'Solo',
    world,
    roster: () => ({ [myId]: { name, color: 0x3d7bd9, kills: world.players.get(myId)?.c.kills ?? 0 } }),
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
