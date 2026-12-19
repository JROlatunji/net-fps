// Alternate weapon behaviour retained for older session snapshots. Level 1 no longer spawns weapon pickups.
//
//   The confetti cannon: a wide, short blast that throws a crowd back. It
//   suits the street, where they come at you from every side.
//   The bouquet: thrown along your view, it flies out and comes back like a
//   boomerang, through everything in a line, both ways. It suits the roofs,
//   where they come at you single file up stairs and over planks.
//
// TEST NUMBERS: picked by Claude for this test, NOT approved by the Groom
// yet. Every number for the two weapons is here and only here.

import { damageHotdog, inCone } from './horde.js';
import { rayWall } from './geo.js';


export const TEST = {
  confetti: {
    charges: 4, // blasts held
    recharge: 3, // s for one blast to come back
    gap: 0.8, // s between blasts
    range: 7, // m
    half: (100 / 2) * (Math.PI / 180), // a 100° cone
    max: 14, // hotdogs one blast hits
    dmg: 60,
    stagger: 1, // s
    knock: 5, // m thrown back
  },
  bouquet: {
    range: 16, // m out before it turns back (or a wall turns it)
    speed: 22, // m/s
    radius: 0.8, // m either side of its line that it hits
    dmg: 100, // going out (a Frank in its line dies)...
    dmgBack: 60, // ...and coming back (each hotdog in its line is hit both ways)
    stagger: 0.6,
    knock: 1,
    toss: 0.35, // s of the throw
  },

};

export const ALT_CORK = 0;
export const ALT_CONFETTI = 1;
export const ALT_BOUQUET = 2;
export const ALT_NAMES = ['Cork gun', 'Confetti cannon', 'Bouquet'];
// Every tick: confetti comes back, a bouquet in the air flies on
export function stepAlt(world, p, dt) {
  const c = p.c;
  if (c.alt === ALT_CONFETTI && c.pops < TEST.confetti.charges) {
    c.popT += dt;
    if (c.popT >= TEST.confetti.recharge) {
      c.popT = 0;
      c.pops++;
    }
  }
  if (c.bq) flyBouquet(world, p, dt);
}

// The attack button with the prop out. `ready`: nothing else under way.
// Returns the action started (0 none, 'confetti' or 'toss')
export function fireAlt(world, p, input) {
  const c = p.c;
  if (c.alt === ALT_CONFETTI) {
    if (c.pops <= 0) {
      world.events.push({ k: 'nope', p: p.id, what: 'confetti' });
      return 0;
    }
    c.pops--;
    blast(world, p);
    return 'confetti';
  }
  if (c.alt === ALT_BOUQUET) {
    if (c.bq) return 0; // (still in the air)
    toss(world, p, input);
    return 'toss';
  }
  return 0;
}

function blast(world, p) {
  const a = TEST.confetti;
  const { m } = p;
  const hits = inCone(world.horde, m.x, m.y, m.z, m.yaw, a.range, a.half, a.max);
  const dmg = a.dmg * (p.c.cg > 0 ? 2 : 1);
  for (const i of hits) {
    if (damageHotdog(world.horde, i, dmg, m.x, m.z, a.stagger, a.knock, world.events, p.id, 'confetti', world.time)) {
      p.c.kills++;
      world.kills++;
    }
  }
  world.events.push({ k: 'confetti', p: p.id, x: m.x, y: m.y + 1.3, z: m.z, yaw: m.yaw, n: hits.length });
}

// The bouquet leaves the hand flat along the view's heading (it skims at
// chest height, so it follows the floor you stand on)
function toss(world, p, input) {
  const { m } = p;
  const dx = -Math.sin(input.yaw);
  const dz = -Math.cos(input.yaw);
  const y = m.y + 1.2;
  const wall = rayWall(m.x, y, m.z, dx, 0, dz, TEST.bouquet.range);
  p.c.bq = { x: m.x, y, z: m.z, dx, dz, out: Math.max(1, Math.min(wall - 0.4, TEST.bouquet.range)), went: 0, back: false, hit: new Set() };
  world.events.push({ k: 'toss', p: p.id });
}

function flyBouquet(world, p, dt) {
  const b = p.c.bq;
  const a = TEST.bouquet;
  const { m } = p;
  const ox = b.x;
  const oz = b.z;
  if (!b.back) {
    const step = Math.min(a.speed * dt, b.out - b.went);
    b.x += b.dx * step;
    b.z += b.dz * step;
    b.went += step;
    if (b.went >= b.out - 1e-6) {
      b.back = true;
      b.hit.clear(); // (coming back, it hits them again)
    }
  } else {
    // home to the thrower's hands, wherever they've gone
    const tx = m.x - b.x;
    const tz = m.z - b.z;
    const dist = Math.hypot(tx, tz);
    b.y += (m.y + 1.2 - b.y) * Math.min(1, dt * 4);
    if (dist < 0.8 || p.c.down) {
      p.c.bq = null;
      world.events.push({ k: 'catch', p: p.id });
      return;
    }
    const step = Math.min(a.speed * dt, dist);
    b.x += (tx / dist) * step;
    b.z += (tz / dist) * step;
  }
  // everything within reach of the stretch it just flew
  const h = world.horde;
  const sx = b.x - ox;
  const sz = b.z - oz;
  const len2 = sx * sx + sz * sz || 1e-9;
  const dmg = (b.back ? a.dmgBack : a.dmg) * (p.c.cg > 0 ? 2 : 1);
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] === 10 || b.hit.has(h.id[i])) continue;
    if (Math.abs(h.y[i] + 0.9 - b.y) > 1.4) continue;
    const t = Math.max(0, Math.min(1, ((h.x[i] - ox) * sx + (h.z[i] - oz) * sz) / len2));
    const px = ox + sx * t - h.x[i];
    const pz = oz + sz * t - h.z[i];
    if (px * px + pz * pz > a.radius * a.radius) continue;
    b.hit.add(h.id[i]);
    if (damageHotdog(h, i, dmg, b.x - sx, b.z - sz, a.stagger, a.knock, world.events, p.id, 'bouquet', world.time)) {
      p.c.kills++;
      world.kills++;
    }
  }
}

// What the snapshot carries: the bouquet in the air [x, y, z] in cm, or 0
export const packBouquet = (c) => (c.bq ? [Math.round(c.bq.x * 100), Math.round(c.bq.y * 100), Math.round(c.bq.z * 100)] : 0);
