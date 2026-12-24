// What the specials and the boss do beyond chasing and hitting (no three.js;
// called by horde.js for each one, each tick). Numbers approved by the Groom
// (PROGRESS.md); the boss's moves are Claude's pick.
//
//   Link Lasso: throws a lasso up to 12 m (0.8 s wind-up) and drags you to
//     it at 2 m/s. Six presses of E, or killing it, frees you.
//   Wiener Dog: pounces from 8 m and pins you (5 damage a second). Six
//     presses of E, or killing it, frees you.
//   Sauerkraut Bomber: puffs up next to you (1 s) and bursts: a pool of acid,
//     4 m across, 6 s, 10 damage a second. Killing it bursts it too.
//   The Chili Dogfather: a ladle swipe (20), a ladle slam (a 7 m shockwave,
//     35 and a knockdown: jump it), a chili spray (12 a blob, a sip), the
//     torch throw (a 5 m circle, 2 s to get out, 80 and a shot), 20 Franks
//     every 30 s. (Until Dec 19 also two Sizzles at half health: the Groom
//     removed Sizzle and the Mustard Sniper.)
//
//   Shub-Dogoth (Level 1's mini-boss at the Canal Street gate, from
//     Jamal's concept sheet, Dec 21; the fight, Dec 22): it goes for the clean
//     players. Hit it until it pukes and floods its corner; hotdogs led
//     through the flood turn green; green ones make it sick, and that's when
//     it can be hurt. Clean ones heal it, +150 each. See franken().
//
// stepSpecial returns the speed to move at this tick, or -1 to leave the
// hotdog to the ordinary chase-and-hit rules.

import {
  BOMBER, BREAKER, BOSS, CHASING, CLIMBING, DUMMY, FRANK, FRANKEN, HOLDING, KINDS, LASSO, LEAPING, MASS, RECOVERING,
  SHAMBLING, STAGGERED, WIENER, WINDING, kindsNow, removeHotdog, sees,
} from './horde.js';
import { CORNERS, MAP } from './level1.js';
import { eachBox, groundUnder } from './geo.js';
import { pathDist } from './nav.js';

export const LASSO_RANGE = 12;
export const DRAG = 2; // m/s
export const PIN_DPS = 5;
export const POUNCE = 8;
export const CLOUD = { r: 2, t: 6, dps: 10 }; // the bomber's acid pool (r: radius; 4 m across)
export const BOSS_MOVES = {
  swipe: { windup: 0.6, dmg: 20, reach: 3.4, every: 2.2 },
  slam: { windup: 1.2, dmg: 35, r: 7, knock: 1.5, every: 8 },
  spray: { windup: 0.8, dmg: 12, blobs: 5, every: 20 },
  torch: { windup: 0.8, dmg: 80, r: 5, warn: 2, every: 25 },
  summon: { n: 20, every: 30 },
};
// (Every number here is Claude's, for the Groom's playtest: NOT approved.)
export const FRANKEN_MOVES = {
  // (wind-ups from its Import.md: the lash lands at 0.667 s, the devour heals at 1.542 s)
  lash: { windup: 0.667, dmg: 20, r: 4.5, half: 1.25, every: 2.6 }, // (half: radians either side of where it faces)
  devour: { r: 3.2, heal: 150, windup: 1.542, super: 350, hurt: 100 }, // super: a green one (acid's good for it); hurt: a yellow one (mustard isn't), instead
  // its health bar's orange: this much of any damage lingers there, and it can
  // only heal back up to it; it drains away at this much of its whole bar a second
  rally: { keep: 0.7, drain: 0.005 },
  gut: 650, // damage to its gut before it pukes, for each clean player
  rear: [2.6, 3, 3.6], // s it rears up, by round
  flip: 1.7, // s before the flood that its eyes change their minds (round 3)
  flood: { r: 8.5, street: 5, dps: 6, slow: 0.4 },
  soak: 14, // s a hotdog stays green or yellow
  bottles: { every: 9, v: 15, g: 16, reach: 1.5 }, // s till another's put out; the throw, m/s; m past a pool's edge that still counts
  // a mustard pool, turned back to acid: from this near its edge, with this
  // long a wind-up. It goes back for one unless someone clean's within `lure`
  // m of it (or `call` m, once it's on its way)
  sour: { near: 2, windup: 1.2, every: 4, lure: 8, call: 6, run: 3.4 },
  follow: 3, // m/s after someone clean while it's hungry
  chase: 4.2, // m/s after the clean ones (its walk's 2.2 the rest of the time)
  // stuck for `after` s, it jumps over what's in the way: this high, to this far off
  jump: { after: 1, windup: 0.4, time: 0.85, high: 3, far: [3, 4.5, 6, 7.5, 9], rest: 2 },
  leash: 8, // m from its spot it goes while it brawls
  hungry: 45, // s it waits to be fed before it eats a bit of itself
  self: 0.15, // and how much of its bar that puts back
  sick: { t: 6, more: 0.5, max: 10, lose: 0.4 }, // (lose: this much of its bar gone in one go, and it gets up early)
  // (t, max: s doubled over; more: for each yellow one past enough)
  rise: { dmg: 35, r: 5.5, warn: 1.5 }, // it comes up swinging
};
const quick = () => (MAP.seed ? 1.2 : 1); // (in the random city: NOT approved)
// how many yellow hotdogs make it sick
export const enough = (clean) => Math.max(2, Math.min(6, clean));
export const newMass = () => ({ ph: 0, corner: 0, from: 1, round: 1, gut: 0, t: 0, face: 0, aim: -1, safe: -1, fed: 0, lash: 1.5, meal: 0, home: null, alone: false, top: Infinity, was: 0, spit: 0, back: false, jump: null, mark: null, rest: 0 });
const LASH = 5;
const FLOOD = 6;
const DEVOUR = 7;
const SOUR = 8;
const SWIPE = 1;
const SLAM = 2;
const SPRAY = 3;
const TORCH = 4;

const bossState = new Map(); // boss id → its cooldowns

export function stepSpecial(h, i, ctx, target, dist, sameLevel, tx, tz) {
  const kind = h.kind[i];
  if (h.state[i] === CLIMBING) return -1;
  if ((h.state[i] === STAGGERED || h.state[i] === RECOVERING) && (kind === LASSO || kind === WIENER || kind === BOSS)) {
    // (knocked out of a wind-up or a hold: let go)
    if (h.hold[i] >= 0) {
      const p = ctx.players[h.hold[i]];
      if (p && p.heldBy(h.id[i])) p.release();
      h.hold[i] = -1;
    }
    if (kind !== BOSS) h.aux[i] = 0;
  }
  switch (kind) {
    case LASSO: return lasso(h, i, ctx, target, dist, sameLevel);
    case WIENER: return wiener(h, i, ctx, target, dist, sameLevel, tx, tz);
    case BOMBER: return bomber(h, i, ctx, target, dist, sameLevel);
    case BREAKER: return breaker(h, i, ctx, target, dist, sameLevel);
    case BOSS: return boss(h, i, ctx, target, dist, sameLevel);
    case FRANKEN: return franken(h, i, ctx, target, dist, sameLevel);
    default: return -1;
  }
}

const isPlayer = (t) => t && typeof t.grab === 'function';

function release(h, i, ctx, cooldown) {
  const p = ctx.players[h.hold[i]];
  if (p && p.heldBy(h.id[i])) p.release();
  h.hold[i] = -1;
  h.state[i] = RECOVERING;
  h.t[i] = 0.8;
  h.cd[i] = cooldown;
  h.aux[i] = 0;
}

// Still holding the player it grabbed? (they may have mashed free, or gone down)
function stillHeld(h, i, ctx) {
  const p = ctx.players[h.hold[i]];
  return p && !p.down && p.heldBy(h.id[i]) ? p : null;
}

function lasso(h, i, ctx, target, dist, sameLevel) {
  const { dt } = ctx;
  if (h.state[i] === HOLDING) {
    const p = stillHeld(h, i, ctx);
    if (!p) {
      release(h, i, ctx, 6);
      return 0;
    }
    // reeling in: it hits you once you're close
    h.t[i] -= dt;
    if (Math.hypot(p.x - h.x[i], p.z - h.z[i]) < 1.7 && h.t[i] <= 0) {
      p.hurt(KINDS[LASSO].dmg, h.x[i], h.z[i], LASSO);
      h.t[i] = 1;
    }
    return 0;
  }
  if (h.state[i] === WINDING && h.aux[i] === 1) {
    h.t[i] -= dt;
    if (h.t[i] <= 0) {
      h.aux[i] = 0;
      if (isPlayer(target) && dist <= LASSO_RANGE && sees(h, i, target.x, target.y + 1.2, target.z) && target.grab('lasso', h.id[i])) {
        h.state[i] = HOLDING;
        h.hold[i] = ctx.players.indexOf(target);
        h.t[i] = 1;
        ctx.events.push({ k: 'lasso', id: h.id[i], p: target.id });
      } else {
        h.state[i] = RECOVERING;
        h.t[i] = 0.8;
        h.cd[i] = 4;
      }
    }
    return 0;
  }
  h.cd[i] -= dt;
  if (h.state[i] === CHASING && isPlayer(target) && !target.held && h.cd[i] <= 0 && dist <= LASSO_RANGE && dist > 2.5 &&
      Math.abs(target.y - h.y[i]) < 4 && sees(h, i, target.x, target.y + 1.2, target.z)) {
    h.state[i] = WINDING;
    h.aux[i] = 1;
    h.t[i] = 0.8;
    ctx.events.push({ k: 'lassowind', id: h.id[i] });
    return 0;
  }
  return -1;
}

function wiener(h, i, ctx, target, dist, sameLevel, tx, tz) {
  const { dt } = ctx;
  if (h.state[i] === HOLDING) {
    const p = stillHeld(h, i, ctx);
    if (!p) {
      release(h, i, ctx, 5);
      h.state[i] = STAGGERED;
      h.t[i] = 1;
      return 0;
    }
    h.x[i] = p.x - Math.sin(p.yaw) * 0.5;
    h.z[i] = p.z - Math.cos(p.yaw) * 0.5;
    h.y[i] = p.y;
    return 0;
  }
  if (h.state[i] === LEAPING) {
    h.t[i] -= dt;
    if (isPlayer(target) && Math.hypot(target.x - h.x[i], target.z - h.z[i]) < 1.1 && Math.abs(target.y - h.y[i]) < 1.2) {
      if (target.grab('pin', h.id[i])) {
        h.state[i] = HOLDING;
        h.hold[i] = ctx.players.indexOf(target);
        h.kx[i] = h.kz[i] = 0;
        ctx.events.push({ k: 'pin', id: h.id[i], p: target.id });
      }
      return 0;
    }
    if (h.t[i] <= 0) {
      h.state[i] = RECOVERING;
      h.t[i] = 0.6;
      h.kx[i] *= 0.2;
      h.kz[i] *= 0.2;
      h.cd[i] = 3;
    }
    return 0;
  }
  if (h.state[i] === WINDING && h.aux[i] === 1) {
    // crouched to spring
    h.t[i] -= dt;
    if (h.t[i] <= 0) {
      h.aux[i] = 0;
      h.state[i] = LEAPING;
      h.t[i] = 0.7;
      const d = Math.hypot(target ? target.x - h.x[i] : tx, target ? target.z - h.z[i] : tz) || 1;
      h.kx[i] = ((target ? target.x - h.x[i] : tx) / d) * 13;
      h.kz[i] = ((target ? target.z - h.z[i] : tz) / d) * 13;
      ctx.events.push({ k: 'pounce', id: h.id[i] });
    }
    return 0;
  }
  h.cd[i] -= dt;
  if (h.state[i] === CHASING && isPlayer(target) && !target.held && h.cd[i] <= 0 && sameLevel && dist <= POUNCE && dist > 2 &&
      sees(h, i, target.x, target.y + 0.6, target.z)) {
    h.state[i] = WINDING;
    h.aux[i] = 1;
    h.t[i] = 0.35;
    return 0;
  }
  return -1;
}

// The Breakthrough: staggers up to you, swells, and bursts. Hit it while it's swelling and it stops, for a moment
function breaker(h, i, ctx, target, dist, sameLevel) {
  if (h.state[i] === WINDING) {
    if ((h.t[i] -= ctx.dt) <= 0) {
      ctx.events.push({ k: 'breakburst', id: h.id[i], by: h.doomBy?.get(h.id[i]) ?? null, x: h.x[i], y: h.y[i], z: h.z[i] });
      removeHotdog(h, i);
    }
    return 0;
  }
  if (h.state[i] === CHASING) {
    if (target && sameLevel && dist <= KINDS[BREAKER].reach) {
      h.state[i] = WINDING;
      h.t[i] = KINDS[BREAKER].windup;
      ctx.events.push({ k: 'puff', id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i] });
      return 0;
    }
    return KINDS[BREAKER].run;
  }
  return -1;
}

function bomber(h, i, ctx, target, dist, sameLevel) {
  if (h.state[i] === WINDING) {
    h.t[i] -= ctx.dt;
    if (h.t[i] <= 0) {
      burst(ctx, h.x[i], h.y[i], h.z[i], h.id[i]);
      removeHotdog(h, i);
    }
    return 0;
  }
  if (h.state[i] === CHASING) {
    if (target && sameLevel && dist <= KINDS[BOMBER].reach) {
      h.state[i] = WINDING;
      h.t[i] = kindsNow()[BOMBER].windup;
      ctx.events.push({ k: 'puff', id: h.id[i] });
      return 0;
    }
    return kindsNow()[BOMBER].run;
  }
  return -1;
}

// The acid pool where a bomber burst (on its own, or killed)
export function burst(ctx, x, y, z, id) {
  ctx.hazards.push({ k: 'cloud', x, y, z, r: CLOUD.r, t: CLOUD.t, life: CLOUD.t, dps: CLOUD.dps });
  ctx.events.push({ k: 'burst', id, x, y, z });
}

function boss(h, i, ctx, target, dist, sameLevel) {
  const { dt, events } = ctx;
  let s = bossState.get(h.id[i]);
  if (!s) {
    s = { slam: 4, spray: 10, torch: 14, summon: 8, swipe: 0, max: h.hp[i] };
    bossState.set(h.id[i], s);
  }
  for (const k of ['slam', 'spray', 'torch', 'summon', 'swipe']) s[k] -= dt;
  const at = { x: h.x[i], y: h.y[i], z: h.z[i] };

  // summons happen whatever it's doing
  if (s.summon <= 0) {
    s.summon = BOSS_MOVES.summon.every;
    events.push({ k: 'summon', id: h.id[i] });
    const n = Math.round(BOSS_MOVES.summon.n * (ctx.party ?? 1));
    for (let k = 0; k < n; k++) ctx.spawn(FRANK, null, true);
  }

  if (h.state[i] === WINDING) {
    h.t[i] -= dt;
    if (h.t[i] > 0) return 0;
    const move = h.aux[i];
    h.aux[i] = 0;
    h.state[i] = RECOVERING;
    h.t[i] = 0.8;
    if (move === SWIPE) {
      if (isPlayer(target) && sameLevel && dist <= BOSS_MOVES.swipe.reach) target.hurt(BOSS_MOVES.swipe.dmg, at.x, at.z, BOSS);
      events.push({ k: 'swipe', id: h.id[i] });
    } else if (move === SLAM) {
      const m = BOSS_MOVES.slam;
      events.push({ k: 'slam', id: h.id[i], x: at.x, y: at.y, z: at.z });
      ctx.hazards.push({ k: 'shock', x: at.x, y: at.y, z: at.z, r: m.r, t: 0.5, life: 0.5, dps: 0 });
      for (const p of ctx.players) {
        if (p.down || p.air || Math.abs(p.y - at.y) > 1) continue;
        if (Math.hypot(p.x - at.x, p.z - at.z) > m.r) continue;
        if (p.hurt(m.dmg, at.x, at.z, BOSS, true)) p.knock(m.knock);
      }
    } else if (move === SPRAY) {
      const m = BOSS_MOVES.spray;
      events.push({ k: 'spray', id: h.id[i] });
      if (isPlayer(target)) {
        for (let n = 0; n < m.blobs; n++) {
          const a = ctx.rand() * Math.PI * 2;
          const r = n === 0 ? 0 : 1 + ctx.rand() * 3;
          ctx.hazards.push({ k: 'chili', x: target.x + Math.cos(a) * r, y: target.y, z: target.z + Math.sin(a) * r, fx: at.x, fy: at.y + 3, fz: at.z, r: 1.1, t: 1, life: 1, dmg: m.dmg });
        }
      }
    }
    return 0;
  }
  if (h.state[i] === RECOVERING) {
    h.t[i] -= dt;
    if (h.t[i] <= 0) h.state[i] = CHASING;
    return 0;
  }
  if (h.state[i] !== CHASING && h.state[i] !== SHAMBLING) return -1;
  h.state[i] = CHASING;
  if (!isPlayer(target)) return 0;

  // pick a move
  const wind = (move, t) => {
    h.state[i] = WINDING;
    h.aux[i] = move;
    h.t[i] = t;
    events.push({ k: 'bosswind', id: h.id[i], move });
    return 0;
  };
  if (s.torch <= 0 && dist > 6) {
    s.torch = BOSS_MOVES.torch.every;
    const m = BOSS_MOVES.torch;
    ctx.hazards.push({ k: 'torch', x: target.x, y: target.y, z: target.z, r: m.r, t: m.warn, life: m.warn, dmg: m.dmg });
    events.push({ k: 'torch', id: h.id[i], x: target.x, z: target.z });
    return wind(TORCH, m.windup);
  }
  if (s.spray <= 0 && dist >= 4 && dist <= 15) {
    s.spray = BOSS_MOVES.spray.every;
    return wind(SPRAY, BOSS_MOVES.spray.windup);
  }
  if (s.slam <= 0 && dist <= 6) {
    s.slam = BOSS_MOVES.slam.every;
    return wind(SLAM, BOSS_MOVES.slam.windup);
  }
  if (sameLevel && dist <= 3 && s.swipe <= 0) {
    s.swipe = BOSS_MOVES.swipe.every;
    return wind(SWIPE, BOSS_MOVES.swipe.windup);
  }
  if (sameLevel && dist <= 2.5) return 0; // (close enough: stand and loom)
  return KINDS[BOSS].run;
}

// The mustard pool Shub-Dogoth's on its way back to, to turn it to acid again:
// the nearest, unless someone clean is near enough to have its attention
export function massPool(h, i, ctx) {
  const s = h.mass;
  if (!s || s.alone || (s.ph !== MASS.CHASE && s.ph !== MASS.HUNGRY)) return null;
  const far = (o) => Math.hypot(o.x - h.x[i], o.z - h.z[i]);
  const M = FRANKEN_MOVES.sour;
  if (ctx.players.some((p) => !p.down && !p.sauce && far(p) < (s.back ? M.call : M.lure))) return null;
  return ctx.hazards.filter((z) => z.k === 'mustard' && !z.plain && z.t > 1).sort((a, b) => far(a) - far(b))[0] ?? null;
}

// Shub-Dogoth (Dec 22, the Groom's design, rough): the clean ones hit it until
// it pukes and floods its corner. Acid's good for it: hotdogs led through it
// go green, and heal it three times over. A bottle of mustard turns the pool
// yellow, and hotdogs led through that make it sick, which is the only time
// it's really hurt. It turns any mustard pool it gets to back to acid, so the
// clean have to keep it away. A plain hotdog heals it, whenever it eats one.
function franken(h, i, ctx, target, dist, sameLevel) {
  const s = (h.mass ??= newMass());
  if (h.state[i] === LEAPING && s.jump) return leap(h, i, ctx, s);
  const speed = massMoves(h, i, ctx, target, dist, sameLevel);
  s.rest -= ctx.dt;
  // getting nowhere (a parked car, a fence, a corner): it jumps clear
  if (speed <= 0 || h.state[i] !== CHASING || dist < 3) s.mark = null;
  else if (!s.mark) s.mark = { x: h.x[i], z: h.z[i], t: 0 };
  else if ((s.mark.t += ctx.dt) >= FRANKEN_MOVES.jump.after) {
    const stuck = Math.hypot(h.x[i] - s.mark.x, h.z[i] - s.mark.z) < speed * FRANKEN_MOVES.jump.after * 0.3;
    s.mark = null;
    const to = stuck && s.rest <= 0 && landing(h, i, ctx, target);
    if (to) {
      s.jump = { x: h.x[i], y: h.y[i], z: h.z[i], to, t: -FRANKEN_MOVES.jump.windup };
      h.state[i] = LEAPING;
      h.yaw[i] = Math.atan2(h.x[i] - to.x, h.z[i] - to.z);
      ctx.events.push({ k: 'massjump', id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i] });
      return 0;
    }
  }
  return speed;
}

// How high its jump is, u (0..1) of the way over
const arc = (u) => FRANKEN_MOVES.jump.high * 4 * u * (1 - u);

// Where to jump to: the clear spot in range that leaves it the shortest walk to
// its target, with nothing taller than the jump in the way
function landing(h, i, ctx, target) {
  const [x, y, z] = [h.x[i], h.y[i], h.z[i]];
  const r = KINDS[FRANKEN].radius + 0.1;
  const [minX, maxX, minZ, maxZ] = ctx.bounds;
  const blocked = (px, py, pz, pad) => {
    let hit = false;
    eachBox(px - pad, pz - pad, px + pad, pz + pad, (b) => (hit = b.max.y > py + 0.3 && b.min.y < py + 2.8));
    return hit;
  };
  const walk = (px, pz) => {
    const d = pathDist(target.id ?? 'pool', px, y, pz, target.x, target.y, target.z, ctx.time);
    return Number.isFinite(d) ? d : 60 + Math.hypot(px - target.x, pz - target.z);
  };
  let best = null;
  let least = Infinity;
  for (const d of FRANKEN_MOVES.jump.far) {
    for (let n = 0; n < 16; n++) {
      const a = (n / 16) * Math.PI * 2;
      const px = x + Math.cos(a) * d;
      const pz = z + Math.sin(a) * d;
      if (px < minX + 2 || px > maxX - 2 || pz < minZ + 2 || pz > maxZ - 2) continue;
      const ground = groundUnder(px, pz, y + 0.5, r);
      if (Math.abs(ground - y) > 0.5 || blocked(px, ground, pz, r)) continue;
      let clear = true;
      for (let k = 0.4; k < d && clear; k += 0.4) clear = !blocked(x + Math.cos(a) * k, y + Math.max(0.2, arc(k / d)), z + Math.sin(a) * k, 0.6);
      const left = clear ? walk(px, pz) + Math.hypot(px - target.x, pz - target.z) * 0.5 + d * 0.1 : Infinity;
      if (left < least) {
        least = left;
        best = { x: px, y: ground, z: pz };
      }
    }
  }
  return best;
}

function leap(h, i, ctx, s) {
  const j = s.jump;
  j.t += ctx.dt;
  const u = Math.min(1, Math.max(0, j.t / FRANKEN_MOVES.jump.time));
  h.x[i] = j.x + (j.to.x - j.x) * u;
  h.z[i] = j.z + (j.to.z - j.z) * u;
  h.y[i] = j.y + (j.to.y - j.y) * u + arc(u);
  h.vy[i] = h.kx[i] = h.kz[i] = 0;
  if (u < 1) return 0;
  s.jump = null;
  s.rest = FRANKEN_MOVES.jump.rest;
  h.state[i] = RECOVERING;
  h.t[i] = 0.35;
  h.aux[i] = 0;
  ctx.events.push({ k: 'massland', id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i] });
  return 0;
}

function massMoves(h, i, ctx, target, dist, sameLevel) {
  const { dt, events } = ctx;
  const M = FRANKEN_MOVES;
  const s = (h.mass ??= newMass());
  const at = { x: h.x[i], y: h.y[i], z: h.z[i] };
  const id = h.id[i];
  const max = ctx.frankenMax ?? KINDS[FRANKEN].hp;
  const clean = ctx.players.filter((p) => !p.sauce);
  // (nobody to feed it, or nobody to hit it: it can be beaten the plain way)
  s.alone = !clean.length || clean.length === ctx.players.length;
  s.home ??= { x: at.x, z: at.z };
  s.lash -= dt;
  s.spit -= dt;
  s.t -= dt;
  // the orange: how far up it can still heal
  const settle = () => {
    const lost = Math.max(0, s.was - h.hp[i]);
    s.top = Math.max(h.hp[i], Math.min(max, s.top) - lost * (1 - M.rally.keep));
    s.was = h.hp[i];
  };
  settle();
  s.top = Math.max(h.hp[i], s.top - max * M.rally.drain * dt);
  const calm = () => {
    // the flood drains away once it's done its job
    for (const z of ctx.hazards) if (z.flood) z.t = Math.min(z.t, 0.6);
  };
  const phase = (ph, t) => {
    s.ph = ph;
    s.t = t;
    events.push({ k: 'mass', id, ph, round: s.round, x: at.x, y: at.y, z: at.z });
  };
  // eat what's in reach (r): [plain ones, green ones, yellow ones]
  const eat = () => {
    const n = [0, 0, 0];
    for (let j = 0; j < h.used; j++) {
      if (j === i || !h.on[j] || h.state[j] === CLIMBING) continue;
      const kind = h.kind[j];
      if (kind === DUMMY || KINDS[kind].boss) continue;
      if (Math.hypot(h.x[j] - at.x, h.z[j] - at.z) > M.devour.r + KINDS[kind].radius || Math.abs(h.y[j] - at.y) > 2) continue;
      const soak = h.pois[j] > 0 ? h.soak[j] : 0;
      events.push({ k: 'devour', id, eaten: h.id[j], kind, soak, x: h.x[j], y: h.y[j], z: h.z[j] });
      removeHotdog(h, j);
      n[soak]++;
    }
    return n;
  };
  const swallow = ([plain, green, bad]) => {
    if (bad) {
      s.fed += bad;
      h.hp[i] = Math.max(1, h.hp[i] - bad * M.devour.hurt);
      settle();
      events.push({ k: 'choke', id, n: bad, x: at.x, y: at.y, z: at.z });
    }
    s.was = h.hp[i] = Math.min(s.top, h.hp[i] + plain * Math.min(M.devour.heal, max * 0.03) + green * Math.min(M.devour.super, max * 0.07)); // (a small team's is a smaller bar)
    if (plain || green) events.push({ k: 'healed', id, n: plain + green, green, x: at.x, y: at.y, z: at.z });
  };

  if (s.ph === MASS.SICK) {
    h.state[i] = STAGGERED;
    const n = eat();
    swallow(n);
    if (!s.warned) s.t = Math.min(s.left, s.t + n[2] * M.sick.more); // (once it's getting up, it's getting up)
    s.left -= dt;
    if (!s.warned && s.sickAt - h.hp[i] > max * M.sick.lose) s.t = Math.min(s.t, M.rise.warn);
    if (!s.warned && s.t <= M.rise.warn) {
      s.warned = true;
      events.push({ k: 'massrise', id, x: at.x, y: at.y, z: at.z });
    }
    if (s.t > 0) return 0;
    events.push({ k: 'lash', id, x: at.x, y: at.y, z: at.z });
    for (const p of ctx.players) if (!p.down && Math.abs(p.y - at.y) < 1.5 && Math.hypot(p.x - at.x, p.z - at.z) <= M.rise.r) p.hurt(M.rise.dmg, at.x, at.z, FRANKEN);
    h.state[i] = CHASING;
    s.round++;
    s.gut = 0;
    s.home = { x: at.x, z: at.z };
    phase(MASS.BRAWL, 0);
    return 0;
  }

  if (s.ph === MASS.REAR) {
    h.state[i] = WINDING;
    if (s.flips && s.t <= M.flip) {
      s.flips = false;
      [s.aim, s.safe] = [s.safe, s.aim];
      events.push({ k: 'massflip', id });
    }
    if (s.t > 0) return 0;
    // the flood: its corner, and from round 2 the way out it's looking down
    const pool = (x, z, r) => ctx.hazards.push({ k: 'acid', flood: true, x, y: 0, z, r, t: 600, life: 600, dps: M.flood.dps, slow: M.flood.slow });
    for (const z of ctx.hazards) if (z.flood) z.t = 0;
    s.flood = { x: at.x, z: at.z };
    pool(at.x, at.z, M.flood.r);
    if (s.round > 1) {
      const c = CORNERS[s.aim];
      const d = Math.hypot(c.x - at.x, c.z - at.z) || 1;
      for (const m of [12.5, 20.5]) pool(at.x + ((c.x - at.x) / d) * m, at.z + ((c.z - at.z) / d) * m, M.flood.street);
    }
    events.push({ k: 'flood', id, x: at.x, y: at.y, z: at.z, safe: s.round > 1 ? s.safe : -1 });
    s.fed = 0;
    s.from = s.corner;
    s.lash = 1.6; // (not till it's done puking)
    h.state[i] = RECOVERING;
    h.t[i] = 0.9;
    phase(MASS.CHASE, 0);
    return 0;
  }

  if (h.state[i] === WINDING) {
    h.t[i] -= dt;
    if (h.t[i] > 0) return 0;
    const move = h.aux[i];
    h.aux[i] = 0;
    h.state[i] = RECOVERING;
    h.t[i] = 0.6;
    if (move === DEVOUR) {
      swallow(s.meal || [0, 0, 0]);
      s.meal = 0;
    } else if (move === SOUR) {
      const z = ctx.hazards.find((o) => o === s.pool && o.k === 'mustard');
      s.pool = null;
      s.spit = M.sour.every;
      if (z) {
        z.k = 'acid';
        events.push({ k: 'sour', id, x: z.x, y: z.y, z: z.z, r: z.r });
      }
    } else if (move === LASH) {
      events.push({ k: 'lash', id, x: at.x, y: at.y, z: at.z });
      const fx = -Math.sin(h.yaw[i]);
      const fz = -Math.cos(h.yaw[i]);
      for (const p of ctx.players) {
        const d = Math.hypot(p.x - at.x, p.z - at.z);
        if (p.down || Math.abs(p.y - at.y) > 1.5 || d > M.lash.r) continue;
        if (d > 0.5 && ((p.x - at.x) * fx + (p.z - at.z) * fz) / d < Math.cos(M.lash.half)) continue; // (behind it: safe)
        p.hurt(M.lash.dmg, at.x, at.z, FRANKEN);
      }
    }
    return 0;
  }
  if (h.state[i] === RECOVERING) {
    h.t[i] -= dt;
    if (h.t[i] <= 0) h.state[i] = CHASING;
    return 0;
  }
  if (h.state[i] !== CHASING && h.state[i] !== SHAMBLING) return -1;
  h.state[i] = CHASING;
  const wind = (move, t) => {
    h.state[i] = WINDING;
    h.aux[i] = move;
    h.t[i] = t;
    events.push({ k: 'bosswind', id, move });
    return 0;
  };

  // enough mustard down: sick
  if (s.ph === MASS.HUNGRY && s.fed >= enough(clean.length)) {
    s.left = M.sick.max;
    s.sickAt = h.hp[i];
    s.warned = false;
    calm();
    phase(MASS.SICK, M.sick.t);
    h.state[i] = STAGGERED;
    return 0;
  }
  // full: it rears up. Of its three ways out, not the one the Sauced hold; one of the others gets the flood
  if (s.ph === MASS.BRAWL && s.gut >= M.gut * Math.max(1, clean.length)) {
    s.corner = nearestCorner(at.x, at.z);
    const sauced = ctx.players.filter((p) => p.sauce && !p.down);
    const mid = sauced.length ? { x: sauced.reduce((a, p) => a + p.x, 0) / sauced.length, z: sauced.reduce((a, p) => a + p.z, 0) / sauced.length } : null;
    const others = CORNERS.map((c, n) => n).filter((n) => n !== s.corner);
    const away = (n) => (mid ? Math.hypot(CORNERS[n].x - mid.x, CORNERS[n].z - mid.z) : n === s.from ? 0 : 1);
    const held = others.reduce((a, n) => (away(n) < away(a) ? n : a));
    const ways = others.filter((n) => n !== held);
    if (ctx.rand() < 0.5) ways.reverse();
    [s.aim, s.safe] = ways;
    s.flips = s.round > 2;
    // it faces between the two, so one's to its left and one to its right (and its back's to the Sauced)
    let fx = 0;
    let fz = 0;
    for (const n of ways) {
      const d = Math.hypot(CORNERS[n].x - at.x, CORNERS[n].z - at.z) || 1;
      fx += (CORNERS[n].x - at.x) / d;
      fz += (CORNERS[n].z - at.z) / d;
    }
    s.face = Math.atan2(-fx, -fz);
    h.state[i] = WINDING;
    phase(MASS.REAR, M.rear[Math.min(2, s.round - 1)]);
    events.push({ k: 'bosswind', id, move: FLOOD });
    return 0;
  }
  if (s.ph === MASS.CHASE) {
    // out of its flood: hungry (or after 10 s wherever it is: somebody who
    // stays put in the flood can't keep it there)
    const out = Math.hypot(at.x - s.flood.x, at.z - s.flood.z) > M.flood.r + 2;
    if (out || s.t < -10) {
      phase(MASS.HUNGRY, M.hungry);
      // (nobody to feed it: it carries on after them from here, not from the corner it left)
      if (s.alone) s.home = { x: at.x, z: at.z };
    }
  } else if (s.ph === MASS.HUNGRY && s.t <= 0) {
    // nobody fed it: it eats a bit of itself, which does it good, and it's back to hitting it
    if (!s.alone) {
      const was = h.hp[i];
      h.hp[i] = Math.min(max, was + max * M.self);
      s.top = Math.max(s.top, h.hp[i]);
      events.push({ k: 'massself', id, x: at.x, y: at.y, z: at.z, hp: Math.round(h.hp[i] - was) });
    }
    calm();
    s.gut = 0;
    s.home = { x: at.x, z: at.z };
    phase(MASS.BRAWL, 0);
    if (!s.alone) {
      // (it stands there and swells up: its Gloat clip)
      h.state[i] = RECOVERING;
      h.t[i] = 2.4;
      return 0;
    }
  }

  // a mustard pool in reach: back to acid with it, whoever's about
  const loose = !s.alone && (s.ph === MASS.CHASE || s.ph === MASS.HUNGRY);
  const pool = loose && s.spit <= 0 && ctx.hazards.find((z) => z.k === 'mustard' && !z.plain && z.t > 1 && Math.hypot(z.x - at.x, z.z - at.z) < z.r + M.sour.near);
  if (pool) {
    s.pool = pool;
    h.yaw[i] = Math.atan2(at.x - pool.x, at.z - pool.z);
    return wind(SOUR, M.sour.windup);
  }
  // (chasing, it's too angry to eat: the food has to follow it out of its flood)
  const n = s.ph === MASS.CHASE ? [0, 0, 0] : eat();
  if (n[0] || n[1] || n[2]) {
    s.meal = n;
    return wind(DEVOUR, M.devour.windup);
  }
  const was = s.back;
  s.back = Boolean(target?.pool);
  if (s.back) {
    if (!was) events.push({ k: 'massback', id });
    return M.sour.run;
  }
  if (!isPlayer(target)) return 0;
  if (s.lash <= 0 && sameLevel && dist <= M.lash.r - 0.5) {
    s.lash = M.lash.every / quick();
    return wind(LASH, M.lash.windup);
  }
  if (sameLevel && dist <= 2.4) return 0;
  if (s.ph === MASS.CHASE) return M.chase * quick();
  if (loose) return M.follow * quick();
  // it keeps to its corner: it won't follow anyone far from it
  if (Math.hypot(target.x - s.home.x, target.z - s.home.z) > M.leash + 3) return 0;
  return KINDS[FRANKEN].run * quick();
}

function nearestCorner(x, z) {
  let best = 0;
  CORNERS.forEach((c, n) => {
    if (Math.hypot(c.x - x, c.z - z) < Math.hypot(CORNERS[best].x - x, CORNERS[best].z - z)) best = n;
  });
  return best;
}

// (a new level: forget the boss's cooldowns)
export function resetSpecials() {
  bossState.clear();
}
