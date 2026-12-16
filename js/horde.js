// The hotdog horde, as plain numbers in flat arrays (no three.js), so the
// same rules run in solo and on a co-op host, and 250 hotdogs stay cheap.
// sim.js owns a horde inside its world and calls stepHorde once per tick.
//
// Each hotdog: shambles until it spots a player (15 m), then sprints at them,
// winds up (0.45 s, the cue to block), hits if still in reach, recovers.
// Hits from players stagger and knock it back. Milestone 1 has Franks and
// Foot-longs; the rest of the roster arrives in Milestone 2.

import { BOUNDS, SOLID, SPAWNS } from './level1.js';

export const MAX_HORDE = 250; // on screen at once, from Part 2 (hard cap)
const CAP = 256;

// Kinds, by index (the number that rides in snapshots)
export const FRANK = 0;
export const FOOTLONG = 1;
export const KINDS = [
  // Part 2: 2 lights or 1 heavy; sprints at 6 m/s, faster than you jog
  { name: 'Frank', hp: 100, run: 6, reach: 1.2, dmg: 8 },
  // Part 2: faster, longer reach, packs of five (numbers approved for M1)
  { name: 'Foot-long', hp: 150, run: 7, reach: 1.8, dmg: 10 },
];
const SHAMBLE = 1.2; // m/s before it spots you
const SPOT = 15; // m
const WINDUP = 0.45; // s from raising its arms to the hit landing
const ATTACK_EVERY = 1.2; // s per attack cycle
const LUNGE = 0.5; // m of extra reach as the hit lands (it lunges)
const RADIUS = 0.32; // body radius, for crowding and walls
const PLAYER_RADIUS = 0.4;
const CLIMB = 1.2; // s to climb out of a manhole
export const HEIGHT = 1.8; // for the cork gun's ray (Foot-longs drawn taller, same box)

// States (also in snapshots, for the animation)
export const CLIMBING = 0;
export const SHAMBLING = 1;
export const CHASING = 2;
export const WINDING = 3;
export const RECOVERING = 4;
export const STAGGERED = 5;

export function createHorde() {
  const f32 = () => new Float32Array(CAP);
  return {
    used: 0, // highest slot in use + 1
    alive: 0,
    nextId: 1,
    on: new Uint8Array(CAP),
    id: new Int32Array(CAP),
    kind: new Uint8Array(CAP),
    state: new Uint8Array(CAP),
    aggro: new Uint8Array(CAP), // already knows where you are (rushes, or once hit)
    x: f32(), y: f32(), z: f32(), yaw: f32(),
    kx: f32(), kz: f32(), // knockback velocity, decays
    hp: f32(),
    t: f32(), // time left in the current state
    wob: f32(), // per-hotdog phase, for shambling and spreading out
    // spatial grid for crowding (cells of 1.5 m over the level)
    grid: null,
  };
}

export function clearHorde(h) {
  h.on.fill(0);
  h.used = 0;
  h.alive = 0;
}

// Add one hotdog at a spawn point. Returns its slot, or -1 at the cap.
export function spawnHotdog(h, kind, spawn, aggro, rand) {
  if (h.alive >= MAX_HORDE) return -1;
  let i = 0;
  while (i < CAP && h.on[i]) i++;
  if (i >= CAP) return -1;
  const a = rand() * Math.PI * 2;
  const r = rand() * spawn.spread;
  h.on[i] = 1;
  h.id[i] = h.nextId++;
  h.kind[i] = kind;
  h.x[i] = spawn.x + Math.cos(a) * r;
  h.z[i] = spawn.z + Math.sin(a) * r;
  h.y[i] = spawn.kind === 'manhole' ? -1.7 : 0;
  h.yaw[i] = rand() * Math.PI * 2;
  h.kx[i] = h.kz[i] = 0;
  h.hp[i] = KINDS[kind].hp;
  h.state[i] = spawn.kind === 'manhole' ? CLIMBING : aggro ? CHASING : SHAMBLING;
  h.t[i] = spawn.kind === 'manhole' ? CLIMB : 0;
  h.aggro[i] = aggro ? 1 : 0;
  h.wob[i] = rand() * 100;
  h.alive++;
  if (i >= h.used) h.used = i + 1;
  return i;
}

// Damage a hotdog. `from` is where the hit came from (for knockback);
// `stagger` s, `knock` m. Pushes `kill` or `hit` onto events; true if killed.
export function damageHotdog(h, i, dmg, fromX, fromZ, stagger, knock, events, by, cause) {
  if (!h.on[i]) return false;
  let dx = h.x[i] - fromX;
  let dz = h.z[i] - fromZ;
  const d = Math.hypot(dx, dz) || 1;
  dx /= d;
  dz /= d;
  h.hp[i] -= dmg;
  if (h.hp[i] <= 0) {
    events.push({ k: 'kill', by, cause, kind: h.kind[i], x: h.x[i], y: h.y[i], z: h.z[i], dx, dz });
    h.on[i] = 0;
    h.alive--;
    return true;
  }
  // Knockback: an exponentially decaying shove (rate 8/s) that travels `knock` metres
  h.kx[i] = dx * knock * 8;
  h.kz[i] = dz * knock * 8;
  if (stagger > 0) {
    h.state[i] = STAGGERED;
    h.t[i] = stagger;
  }
  h.aggro[i] = 1;
  if (dmg > 0) events.push({ k: 'hit', by, cause, id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i], dx, dz });
  return false;
}

// Hotdogs in front of (x, z) facing `yaw`, within `range` and `half` an angle
// either side, nearest first, at most `max`. For melee swings and pushes.
export function inCone(h, x, z, yaw, range, half, max) {
  const fx = -Math.sin(yaw);
  const fz = -Math.cos(yaw);
  const cosHalf = Math.cos(half);
  const found = [];
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.y[i] < -0.8) continue; // (still down the manhole)
    const dx = h.x[i] - x;
    const dz = h.z[i] - z;
    const d = Math.hypot(dx, dz);
    if (d > range + RADIUS) continue;
    if (d > 0.4 && (dx * fx + dz * fz) / d < cosHalf) continue; // (point blank always counts)
    found.push([d, i]);
  }
  found.sort((a, b) => a[0] - b[0]);
  return found.slice(0, max).map(([, i]) => i);
}

// The first hotdog along a ray (the cork gun): slot and distance, or null.
// Each hotdog is an upright cylinder, radius 0.35, HEIGHT tall.
export function rayHotdog(h, ox, oy, oz, dx, dy, dz, range) {
  let best = null;
  const flat = Math.hypot(dx, dz) || 1e-6;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    // closest approach in the ground plane
    const px = h.x[i] - ox;
    const pz = h.z[i] - oz;
    const along = (px * dx + pz * dz) / (flat * flat); // ray parameter at closest approach
    if (along <= 0) continue;
    const cx = ox + dx * along - h.x[i];
    const cz = oz + dz * along - h.z[i];
    if (cx * cx + cz * cz > 0.35 * 0.35) continue;
    const y = oy + dy * along;
    if (y < h.y[i] || y > h.y[i] + HEIGHT) continue;
    const dist = along * Math.hypot(dx, dy, dz);
    if (dist > range) continue;
    if (!best || dist < best.dist) best = { i, dist };
  }
  return best;
}

// --- One tick ------------------------------------------------------------------
// players: [{ x, z, down, hurt(dmg, fromX, fromZ) }]. Hotdogs go for the
// nearest standing player (Milestone 2 adds "the Groom first").
export function stepHorde(h, players, dt, events) {
  buildGrid(h);
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    const k = KINDS[h.kind[i]];

    // nearest standing player
    let target = null;
    let best = Infinity;
    for (const p of players) {
      if (p.down) continue;
      const d = Math.hypot(p.x - h.x[i], p.z - h.z[i]);
      if (d < best) {
        best = d;
        target = p;
      }
    }

    let speed = 0;
    let tx = 0;
    let tz = 0;
    if (target) {
      tx = (target.x - h.x[i]) / (best || 1);
      tz = (target.z - h.z[i]) / (best || 1);
    }

    switch (h.state[i]) {
      case CLIMBING:
        h.t[i] -= dt;
        h.y[i] = -1.7 * Math.max(0, h.t[i] / CLIMB);
        if (h.t[i] <= 0) {
          h.y[i] = 0;
          h.state[i] = h.aggro[i] ? CHASING : SHAMBLING;
        }
        break;
      case SHAMBLING:
        if (target && (best < SPOT || h.aggro[i])) {
          h.state[i] = CHASING;
          h.aggro[i] = 1;
        }
        // stagger roughly towards the nearest player, weaving
        speed = SHAMBLE;
        if (target) {
          const w = Math.sin(h.wob[i] + (h.clock ?? 0) * 0.7) * 0.9;
          const c = Math.cos(w);
          const s = Math.sin(w);
          [tx, tz] = [tx * c - tz * s, tx * s + tz * c];
        }
        break;
      case CHASING:
        if (!target) {
          h.state[i] = SHAMBLING;
          break;
        }
        speed = k.run;
        if (best <= k.reach + PLAYER_RADIUS) {
          h.state[i] = WINDING;
          h.t[i] = WINDUP;
          events.push({ k: 'windup', id: h.id[i] });
        }
        break;
      case WINDING:
        h.t[i] -= dt;
        speed = 0;
        if (h.t[i] <= 0) {
          // the hit lands if they're still close enough (it lunges a little)
          if (target && best <= k.reach + PLAYER_RADIUS + LUNGE) target.hurt(k.dmg, h.x[i], h.z[i]);
          h.state[i] = RECOVERING;
          h.t[i] = ATTACK_EVERY - WINDUP;
        }
        break;
      case RECOVERING:
        h.t[i] -= dt;
        speed = k.run * 0.15;
        if (h.t[i] <= 0) h.state[i] = target ? CHASING : SHAMBLING;
        break;
      case STAGGERED:
        h.t[i] -= dt;
        speed = 0;
        if (h.t[i] <= 0) h.state[i] = CHASING;
        break;
    }

    // face where it's going (or its target while winding up)
    if (target && h.state[i] !== STAGGERED && h.state[i] !== CLIMBING) {
      const want = Math.atan2(-tx, -tz);
      const diff = Math.atan2(Math.sin(want - h.yaw[i]), Math.cos(want - h.yaw[i]));
      h.yaw[i] += diff * Math.min(1, dt * 10);
    }

    // move: own speed plus decaying knockback
    let mx = tx * speed + h.kx[i];
    let mz = tz * speed + h.kz[i];
    const decay = Math.exp(-8 * dt);
    h.kx[i] *= decay;
    h.kz[i] *= decay;
    if (h.state[i] === CLIMBING) mx = mz = 0;
    h.x[i] += mx * dt;
    h.z[i] += mz * dt;
  }
  h.clock = (h.clock ?? 0) + dt; // (drives the shambling weave)

  separate(h, players);
  for (let i = 0; i < h.used; i++) if (h.on[i]) collide(h, i);
}

// --- Crowding -------------------------------------------------------------------
const CELL = 1.5;
const GX = Math.ceil((BOUNDS.maxX - BOUNDS.minX) / CELL) + 2;
const GZ = Math.ceil((BOUNDS.maxZ - BOUNDS.minZ) / CELL) + 2;
const cellOf = (x, z) => {
  const cx = Math.min(GX - 1, Math.max(0, Math.floor((x - BOUNDS.minX) / CELL) + 1));
  const cz = Math.min(GZ - 1, Math.max(0, Math.floor((z - BOUNDS.minZ) / CELL) + 1));
  return cz * GX + cx;
};

function buildGrid(h) {
  if (!h.grid) h.grid = { head: new Int16Array(GX * GZ), next: new Int16Array(CAP) };
  const { head, next } = h.grid;
  head.fill(-1);
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    const c = cellOf(h.x[i], h.z[i]);
    next[i] = head[c];
    head[c] = i;
  }
}

// Push overlapping hotdogs apart, and out of players
function separate(h, players) {
  const { head, next } = h.grid;
  const min = RADIUS * 2;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.state[i] === CLIMBING) continue;
    const cx = Math.floor((h.x[i] - BOUNDS.minX) / CELL) + 1;
    const cz = Math.floor((h.z[i] - BOUNDS.minZ) / CELL) + 1;
    for (let gz = cz - 1; gz <= cz + 1; gz++) {
      if (gz < 0 || gz >= GZ) continue;
      for (let gx = cx - 1; gx <= cx + 1; gx++) {
        if (gx < 0 || gx >= GX) continue;
        for (let j = head[gz * GX + gx]; j !== -1; j = next[j]) {
          if (j <= i || h.state[j] === CLIMBING) continue;
          const dx = h.x[j] - h.x[i];
          const dz = h.z[j] - h.z[i];
          const d2 = dx * dx + dz * dz;
          if (d2 >= min * min) continue;
          const d = Math.sqrt(d2) || 0.01;
          const push = (min - d) * 0.5;
          const ux = d2 ? dx / d : Math.cos(i);
          const uz = d2 ? dz / d : Math.sin(i);
          h.x[i] -= ux * push;
          h.z[i] -= uz * push;
          h.x[j] += ux * push;
          h.z[j] += uz * push;
        }
      }
    }
    for (const p of players) {
      if (p.down) continue;
      const dx = h.x[i] - p.x;
      const dz = h.z[i] - p.z;
      const d = Math.hypot(dx, dz);
      const keep = RADIUS + PLAYER_RADIUS;
      if (d < keep && d > 1e-4) {
        h.x[i] = p.x + (dx / d) * keep;
        h.z[i] = p.z + (dz / d) * keep;
      }
    }
  }
}

// Keep a hotdog out of buildings, cars and walls (circle against boxes)
function collide(h, i) {
  const r = RADIUS;
  for (const b of SOLID) {
    const x = h.x[i];
    const z = h.z[i];
    if (x + r <= b.min.x || x - r >= b.max.x || z + r <= b.min.z || z - r >= b.max.z) continue;
    const nx = Math.min(Math.max(x, b.min.x), b.max.x);
    const nz = Math.min(Math.max(z, b.min.z), b.max.z);
    let dx = x - nx;
    let dz = z - nz;
    const d = Math.hypot(dx, dz);
    if (d >= r) continue;
    if (d > 1e-5) {
      h.x[i] = nx + (dx / d) * r;
      h.z[i] = nz + (dz / d) * r;
    } else {
      // centre inside the box: out the nearest side
      const out = [[b.min.x - r - x, 0], [b.max.x + r - x, 0], [0, b.min.z - r - z], [0, b.max.z + r - z]]
        .sort((a, c) => Math.abs(a[0] + a[1]) - Math.abs(c[0] + c[1]))[0];
      h.x[i] += out[0];
      h.z[i] += out[1];
    }
  }
  h.x[i] = Math.min(BOUNDS.maxX - r, Math.max(BOUNDS.minX + r, h.x[i]));
  h.z[i] = Math.min(BOUNDS.maxZ - r, Math.max(BOUNDS.minZ + r, h.z[i]));
}

// --- Snapshots -----------------------------------------------------------------
// The horde as one entity: per hotdog [id, kind, x, z, y, yaw, state], with
// positions in cm and yaw in hundredths of a radian, as small integers.
export const PACKED = 7;
export function packHorde(h) {
  const out = new Array(h.alive * PACKED);
  let n = 0;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    out[n++] = h.id[i];
    out[n++] = h.kind[i];
    out[n++] = Math.round(h.x[i] * 100);
    out[n++] = Math.round(h.z[i] * 100);
    out[n++] = Math.round(h.y[i] * 100);
    out[n++] = Math.round(h.yaw[i] * 100);
    out[n++] = h.state[i];
  }
  out.length = n;
  return out;
}

// --- Milestone 1 spawner ------------------------------------------------------
// A stand-in for the director (director.js, Milestone 2), approved for testing
// combat on the test street: about 30 alive at all times from manholes,
// alleys and the street's ends, plus a rush of 30 from one alley every 24 s
// (Part 2's rush timing), capped at 60 alive for one player. Every second
// rush brings a Foot-long pack of five. `target` overrides the numbers (the
// 250-hotdog frame-rate test).
const STEADY = 30;
const RUSH = 30;
const RUSH_EVERY = 24;
const SOLO_CAP = 60;
const TRICKLE = 0.25; // s between steady spawns
const RUSH_RATE = 10; // hotdogs a second while a rush pours out

export function createSpawner(target = 0) {
  return { trickle: 0, rushIn: RUSH_EVERY, rushLeft: 0, rushAt: null, rushes: 0, packLeft: 0, target };
}

export function stepSpawner(s, h, dt, rand, events) {
  const steady = s.target || STEADY;
  const cap = s.target || SOLO_CAP;
  // steady trickle, from anywhere
  s.trickle -= dt;
  if (s.trickle <= 0 && h.alive < steady) {
    s.trickle = s.target ? 0.02 : TRICKLE;
    spawnHotdog(h, FRANK, SPAWNS[Math.floor(rand() * SPAWNS.length)], false, rand);
  }
  if (s.target) return; // (the frame-rate test: just keep it full)
  // rushes, from one alley at a time
  s.rushIn -= dt;
  if (s.rushIn <= 0) {
    s.rushIn = RUSH_EVERY;
    s.rushes++;
    const alleys = SPAWNS.filter((p) => p.kind === 'alley');
    s.rushAt = alleys[s.rushes % alleys.length];
    s.rushLeft = RUSH;
    s.packLeft = s.rushes % 2 === 0 ? 5 : 0;
    events.push({ k: 'rush', x: s.rushAt.x, z: s.rushAt.z, pack: s.packLeft > 0 });
  }
  if (s.rushLeft > 0 || s.packLeft > 0) {
    s.rushAcc = (s.rushAcc ?? 0) + dt * RUSH_RATE;
    while (s.rushAcc >= 1 && (s.rushLeft > 0 || s.packLeft > 0)) {
      s.rushAcc -= 1;
      if (h.alive >= cap) {
        // (at the cap: the rest of the rush is dropped)
        s.rushLeft = s.packLeft = 0;
        break;
      }
      if (s.packLeft > 0) {
        spawnHotdog(h, FOOTLONG, s.rushAt, true, rand);
        s.packLeft--;
      } else {
        spawnHotdog(h, FRANK, s.rushAt, true, rand);
        s.rushLeft--;
      }
    }
  }
}
