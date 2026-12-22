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
//   The Franken-Mass (Level 1's mini-boss at the Canal Street gate, from
//     Jamal's concept sheet, Dec 21; the fight, Dec 22): it goes for the clean
//     players. Hit it until it pukes and floods its corner; hotdogs led
//     through the flood turn green; green ones make it sick, and that's when
//     it can be hurt. Clean ones heal it, +150 each. See franken().
//
// stepSpecial returns the speed to move at this tick, or -1 to leave the
// hotdog to the ordinary chase-and-hit rules.

import {
  BOMBER, BOSS, CHASING, CLIMBING, DUMMY, FRANK, FRANKEN, HOLDING, KINDS, LASSO, LEAPING, MASS, RECOVERING,
  SHAMBLING, STAGGERED, WIENER, WINDING, removeHotdog, sees,
} from './horde.js';
import { CORNERS } from './level1.js';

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
  lash: { windup: 0.667, dmg: 25, r: 4.5, half: 1.25, every: 2.6 }, // (half: radians either side of where it faces)
  devour: { r: 3.2, heal: 150, windup: 1.542, hurt: 100, back: 0.5 }, // hurt: a poisoned one, instead; back: the most of a round's damage it can eat back
  gut: 650, // damage to its gut before it pukes, for each clean player
  rear: [2.6, 3, 3.6], // s it rears up, by round
  flip: 1.7, // s before the flood that its eyes change their minds (round 3)
  flood: { r: 8.5, street: 5, dps: 8, slow: 0.4 },
  poison: 14, // s a hotdog stays poisoned
  chase: 4.2, // m/s after the clean ones (its walk's 2.2 the rest of the time)
  leash: 8, // m from its spot it goes while it brawls or waits
  hungry: 26, // s it waits to be fed before it eats a tier of the cake
  sick: { t: 6, more: 0.5, max: 14 }, // s doubled over, and for each poisoned one past enough
  rise: { dmg: 35, r: 5.5, warn: 1.5 }, // it comes up swinging
};
// how many poisoned hotdogs make it sick
export const enough = (clean) => Math.max(3, Math.min(8, Math.round(clean * 1.5)));
export const newMass = () => ({ ph: 0, corner: 0, from: 1, round: 1, gut: 0, t: 0, face: 0, aim: -1, safe: -1, fed: 0, lash: 1.5, meal: 0, home: null, alone: false, cap: Infinity, was: 0 });
const LASH = 5;
const FLOOD = 6;
const DEVOUR = 7;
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
      h.t[i] = KINDS[BOMBER].windup;
      ctx.events.push({ k: 'puff', id: h.id[i] });
      return 0;
    }
    return KINDS[BOMBER].run;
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

// The Franken-Mass (Dec 22, the Groom's chase and poison, rough): the clean
// ones hit it until it pukes and floods its corner; hotdogs led through the
// flood turn green, and green ones make it sick; it's only really hurt while
// it's sick. A clean hotdog heals it, whenever it eats one.
function franken(h, i, ctx, target, dist, sameLevel) {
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
  s.t -= dt;
  const calm = () => {
    // the flood drains away once it's done its job
    for (const z of ctx.hazards) if (z.flood) z.t = Math.min(z.t, 0.6);
  };
  const phase = (ph, t) => {
    s.ph = ph;
    s.t = t;
    events.push({ k: 'mass', id, ph, round: s.round, x: at.x, y: at.y, z: at.z });
  };
  // eat what's in reach (r): [clean ones, green ones]
  const eat = () => {
    const n = [0, 0];
    for (let j = 0; j < h.used; j++) {
      if (j === i || !h.on[j] || h.state[j] === CLIMBING) continue;
      const kind = h.kind[j];
      if (kind === DUMMY || KINDS[kind].boss) continue;
      if (Math.hypot(h.x[j] - at.x, h.z[j] - at.z) > M.devour.r + KINDS[kind].radius || Math.abs(h.y[j] - at.y) > 2) continue;
      const green = h.pois[j] > 0 ? 1 : 0;
      events.push({ k: 'devour', id, eaten: h.id[j], kind, green, x: h.x[j], y: h.y[j], z: h.z[j] });
      removeHotdog(h, j);
      n[green]++;
    }
    return n;
  };
  const swallow = ([good, bad]) => {
    if (bad) {
      s.fed += bad;
      h.hp[i] = Math.max(1, h.hp[i] - bad * M.devour.hurt);
      events.push({ k: 'choke', id, n: bad, x: at.x, y: at.y, z: at.z });
    }
    if (good) {
      h.hp[i] = Math.max(h.hp[i], Math.min(max, s.cap, h.hp[i] + good * M.devour.heal));
      events.push({ k: 'healed', id, n: good, x: at.x, y: at.y, z: at.z });
    }
  };

  if (s.ph === MASS.SICK) {
    h.state[i] = STAGGERED;
    const [good, bad] = eat();
    swallow([good, bad]);
    if (!s.warned) s.t = Math.min(s.left, s.t + bad * M.sick.more); // (once it's getting up, it's getting up)
    s.left -= dt;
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
    // it can only eat back part of what that took off it (so every round counts)
    s.cap = Math.min(s.cap, h.hp[i] + Math.max(0, s.was - h.hp[i]) * M.devour.back);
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
      swallow(s.meal || [0, 0]);
      s.meal = 0;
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

  // enough poison down: sick
  if (s.ph === MASS.HUNGRY && s.fed >= enough(clean.length)) {
    s.left = M.sick.max;
    s.was = h.hp[i];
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
    // out of its flood and up to another corner (or long enough out in the open): it stops there
    const n = nearestCorner(at.x, at.z);
    const out = Math.hypot(at.x - s.flood.x, at.z - s.flood.z) > M.flood.r + 2;
    // (or after 14 s wherever it is: somebody who stays put in the flood can't keep it there)
    if ((out && n !== s.from && Math.hypot(CORNERS[n].x - at.x, CORNERS[n].z - at.z) < 6) || s.t < -14) {
      s.corner = n;
      s.home = { x: at.x, z: at.z };
      phase(MASS.HUNGRY, M.hungry);
    }
  } else if (s.ph === MASS.HUNGRY && s.t <= 0) {
    // nobody fed it: it helps itself to the cake, and it's back to hitting it
    if (!s.alone) events.push({ k: 'cakebite', id, x: at.x, y: at.y, z: at.z });
    calm();
    s.gut = 0;
    phase(MASS.BRAWL, 0);
    if (!s.alone) {
      // (it stands there and eats it: its Cake clip)
      h.state[i] = RECOVERING;
      h.t[i] = 2.4;
      return 0;
    }
  }

  // (chasing, it's too angry to eat: the food has to follow it to the next corner)
  const n = s.ph === MASS.CHASE ? [0, 0] : eat();
  if (n[0] || n[1]) {
    s.meal = n;
    return wind(DEVOUR, M.devour.windup);
  }
  if (!isPlayer(target)) return 0;
  if (s.lash <= 0 && sameLevel && dist <= M.lash.r - 0.5) {
    s.lash = M.lash.every;
    return wind(LASH, M.lash.windup);
  }
  if (sameLevel && dist <= 2.4) return 0;
  if (s.ph === MASS.CHASE) return M.chase;
  // it keeps to its corner: it won't follow anyone far from it
  if (Math.hypot(target.x - s.home.x, target.z - s.home.z) > M.leash + 3) return 0;
  return KINDS[FRANKEN].run;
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
