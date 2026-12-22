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
//     Jamal's concept sheet, Dec 21): a tentacle lash all round it (25), acid
//     spit (a puddle that burns and slows: plain acid, never sauce), and it
//     eats every hotdog that gets to it, +150 health each once it has them
//     down (1.5 s). It never eats players.
//     It keeps near the gate it guards.
//
// stepSpecial returns the speed to move at this tick, or -1 to leave the
// hotdog to the ordinary chase-and-hit rules.

import {
  BOMBER, BOSS, CHASING, CLIMBING, DUMMY, FRANK, FRANKEN, HOLDING, KINDS, LASSO, LEAPING, RECOVERING,
  SHAMBLING, STAGGERED, WIENER, WINDING, removeHotdog, sees,
} from './horde.js';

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
export const FRANKEN_MOVES = {
  // (wind-ups from its Import.md: the lash lands at 0.667 s, the acid comes
  // out from 0.625 s, the devour heals at 1.542 s)
  lash: { windup: 0.667, dmg: 25, r: 4.5, every: 2.6 },
  spit: { windup: 0.8, r: 2, life: 5, dps: 8, slow: 2, every: 6, min: 5, max: 18 },
  devour: { r: 7, heal: 150, windup: 1.542 }, // (r: its tentacles' reach)
  guard: 10, // m from its spot it will go after anyone
};
const LASH = 5;
const SPIT = 6;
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

function franken(h, i, ctx, target, dist, sameLevel) {
  const { dt, events } = ctx;
  const M = FRANKEN_MOVES;
  let s = bossState.get(h.id[i]);
  if (!s) {
    s = { lash: 1.5, spit: 3, meal: 0, hx: h.x[i], hz: h.z[i] };
    bossState.set(h.id[i], s);
  }
  s.lash -= dt;
  s.spit -= dt;
  const at = { x: h.x[i], y: h.y[i], z: h.z[i] };
  const max = ctx.frankenMax ?? KINDS[FRANKEN].hp;

  if (h.state[i] === WINDING) {
    h.t[i] -= dt;
    if (h.t[i] > 0) return 0;
    const move = h.aux[i];
    h.aux[i] = 0;
    h.state[i] = RECOVERING;
    h.t[i] = 0.6;
    if (move === DEVOUR) {
      h.hp[i] = Math.min(max, h.hp[i] + s.meal * M.devour.heal);
      events.push({ k: 'healed', id: h.id[i], n: s.meal, x: at.x, y: at.y, z: at.z });
      s.meal = 0;
    } else if (move === LASH) {
      events.push({ k: 'lash', id: h.id[i], x: at.x, y: at.y, z: at.z });
      for (const p of ctx.players) {
        if (p.down || Math.abs(p.y - at.y) > 1.5 || Math.hypot(p.x - at.x, p.z - at.z) > M.lash.r) continue;
        p.hurt(M.lash.dmg, at.x, at.z, FRANKEN);
      }
    } else if (move === SPIT) {
      events.push({ k: 'spit', id: h.id[i], x: s.sx, y: s.sy, z: s.sz });
      ctx.hazards.push({ k: 'acid', x: s.sx, y: s.sy, z: s.sz, fx: at.x, fy: at.y + 2.5, fz: at.z, r: M.spit.r, t: M.spit.life, life: M.spit.life, dps: M.spit.dps, slow: M.spit.slow });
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
    events.push({ k: 'bosswind', id: h.id[i], move });
    return 0;
  };
  // devour first: it grabs every hotdog that's got to it and eats them, +150 each once they're down
  for (let j = 0; j < h.used; j++) {
    if (j === i || !h.on[j] || h.state[j] === CLIMBING) continue;
    const kind = h.kind[j];
    if (kind === DUMMY || KINDS[kind].boss) continue;
    if (Math.hypot(h.x[j] - at.x, h.z[j] - at.z) > M.devour.r + KINDS[kind].radius || Math.abs(h.y[j] - at.y) > 2) continue;
    events.push({ k: 'devour', id: h.id[i], eaten: h.id[j], kind, x: h.x[j], y: h.y[j], z: h.z[j] });
    removeHotdog(h, j);
    s.meal++;
  }
  if (s.meal) return wind(DEVOUR, M.devour.windup);
  if (!isPlayer(target)) return 0;
  if (s.lash <= 0 && sameLevel && dist <= M.lash.r - 0.5) {
    s.lash = M.lash.every;
    return wind(LASH, M.lash.windup);
  }
  if (s.spit <= 0 && dist >= M.spit.min && dist <= M.spit.max) {
    s.spit = M.spit.every;
    Object.assign(s, { sx: target.x, sy: target.y, sz: target.z });
    return wind(SPIT, M.spit.windup);
  }
  // it guards its spot: it won't follow anyone far from it
  if (Math.hypot(target.x - s.hx, target.z - s.hz) > M.guard) return 0;
  if (sameLevel && dist <= 2.6) return 0;
  return KINDS[FRANKEN].run;
}

// (a new level: forget the boss's cooldowns)
export function resetSpecials() {
  bossState.clear();
}
