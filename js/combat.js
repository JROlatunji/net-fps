// The Groom's combat kit as plain rules (no three.js), run by the shared sim
// (sim.js) in solo and on a co-op host: light, heavy, block, push with the
// champagne bottle, and the cork gun. Every number here was approved by the
// Groom for Milestone 1 (see PROGRESS.md). There is no dodge (cut by the Groom).
//
// A player's combat state rides in snapshots as its own entity (`c:<id>`),
// apart from movement, so client prediction only reproduces movement.
//
// Milestone 2 adds (approved, PROGRESS.md): Liquid Courage (C: 20 s of double
// damage and 25% faster, once per section), I Do (Q: once per level, clears
// everything within 12 m and throws the rest back), being held (a lasso or a
// Wiener Dog: no attacks; six presses of E frees you), the sniper's
// knockdown, and the cork gun stopping at walls.

import { BOSS, HOLDING, STAGGERED, damageHotdog, inCone, rayHotdog } from './horde.js';
import { rayWall } from './geo.js';
import { ALT_CORK, TEST, fireAlt, packBouquet, stepAlt, tryPick } from './loadout.js';

export const KIT = {
  hp: 150, // the Groom
  stamina: 100,
  staminaRegen: 20, // per s...
  staminaWait: 1, // ...after 1 s without spending
  blockCost: 15, // per hit blocked
  blockHalf: Math.PI / 2, // blocks hits from the front 180°
  pushCost: 25,
  heavyCharge: 0.6, // s held: the heavy fires by itself
  swap: 0.3, // s to swap weapons
  corks: 6,
  courage: 20, // s of Liquid Courage
  courageDmg: 2,
  courageSpeed: 1.25,
  ido: 12, // m: I Do clears everything this close...
  idoPush: 25, // ...and throws back everything this close
  idoBoss: 500, // (what it does to the boss)
  mash: 6, // presses of E to get free
};

// The Groom's own play (Jamal, Dec 19: "hit the bottle against enemies to
// build up bubbles, then pop the cork for a shotgun like effect"). Each
// hotdog a bottle swing hits shakes up bubbles (a light 1, a heavy 2, up to
// max). R pops the cork once there are at least `min`: a spray of champagne
// out to `range` m in a cone `half` either side of the view, up to `hits`
// hotdogs, each taking dmg + perBubble × bubbles, less with distance (down
// to `far` of it at the cone's end), staggered and thrown back. All the
// bubbles go. A swing that exceeds capacity destroys the bottle.
export const FIZZ = {
  max: 10, warning: 8, selfDamage: 25, replaceTime: 1, light: 1, heavy: 2, min: 3,
  range: 8, half: (60 / 2) * (Math.PI / 180), hits: 8,
  dmg: 30, perBubble: 15, far: 0.5, stagger: 0.8, knock: 3,
};

// Each attack: how long the swing lasts, when in it the hit lands, and what it does
export const ATTACKS = {
  light: { time: 0.35, at: 0.08, range: 2.2, half: (70 / 2) * (Math.PI / 180), max: 2, dmg: 50, stagger: 0.4, knock: 0.5 },
  heavy: { time: 0.5, at: 0.12, range: 2.6, half: (120 / 2) * (Math.PI / 180), max: 5, dmg: 100, stagger: 0.8, knock: 2 },
  push: { time: 0.45, at: 0.06, range: 2.5, half: (120 / 2) * (Math.PI / 180), max: 250, dmg: 0, stagger: 1, knock: 4 },
  cork: { time: 1, at: 0, range: 40, dmg: 100, stagger: 0.4, knock: 0.5 }, // 1 shot a second
  // the weapon-and-route test's props (their numbers: loadout.js)
  confetti: { time: TEST.confetti.gap, at: 0 },
  toss: { time: TEST.bouquet.toss, at: 0 },
  // the Groom's (FIZZ): the pop lands as the cork flies, the shot as his
  // cork gun comes up (his first-person clips are paced to these)
  pop: { time: 1.1, at: 0.3 },
  shot: { time: 1, at: 0.4 },
};
// (actions, as numbers for snapshots)
export const NONE = 0;
export const LIGHT = 1;
export const HEAVY = 2;
export const PUSH = 3;
export const CORK = 4;
export const CONFETTI = 5;
export const TOSS = 6;
export const POP = 7;
export const SHOT = 8;
const NAMES = [null, 'light', 'heavy', 'push', 'cork', 'confetti', 'toss', 'pop', 'shot'];
const ACT_OF = { confetti: CONFETTI, toss: TOSS };

export const BOTTLE = 0;
export const CORK_GUN = 1;

// char: the wedding party character playing (the Groom plays his own way: FIZZ)
export function createCombat(char) {
  return {
    groom: char === 'groom',
    fizz: 0, // the Groom's bubbles
    hp: KIT.hp,
    st: KIT.stamina,
    stWait: 0,
    w: BOTTLE,
    corks: KIT.corks,
    swapT: 0,
    act: NONE, // the action under way
    actT: 0, // s into it
    landed: false, // its hit resolved yet
    charge: 0, // s the attack button has been held (bottle)
    queued: false, // a light tapped during another swing
    pushPress: false, // the attack held now started a push (its release is no tap)
    blk: false,
    atk: false, // attack held at the last input (for presses and releases)
    swSeen: 0, // the swap counter last acted on
    down: 0, // s since going down (0: standing)
    kills: 0,
    swings: 0, // swings started (for the view's swoosh, even when nothing's hit)
    held: null, // { kind: 'lasso' | 'pin', id (the hotdog's), mash }
    kd: 0, // s left knocked down (the sniper, a taxi)
    cg: 0, // s of Liquid Courage left
    cgSec: -1, // the section it was last used in
    cgSeen: 0, // the C counter last acted on
    ido: false, // I Do used this level
    qSeen: 0, // the Q counter last acted on
    useHeld: false, // E held now
    usePresses: 0, // E presses so far (the director counts them)
    dot: 0, // damage over time not yet dealt (clouds, fire, a pin)
    alt: ALT_CORK, // the second weapon: the cork gun, or a prop picked in a safe room (loadout.js)
    pops: 0, // confetti blasts held
    popT: 0, // s towards the next one
    bq: null, // the bouquet, while it's in the air
  };
}

// Apply one input's combat part. `p` is { id, m (movement state), c (this) };
// `world` gives the horde, events and crates.
export function stepCombat(world, p, input) {
  const c = p.c;
  const dt = input.dt;
  const usePressed = input.use && !c.useHeld;
  c.useHeld = input.use;
  if (usePressed) c.usePresses++;
  if (c.down) {
    c.atk = input.atk;
    c.cgSeen = input.cg;
    c.qSeen = input.q;
    return;
  }
  if (c.cg > 0) c.cg = Math.max(0, c.cg - dt);
  stepAlt(world, p, dt);

  // C: Liquid Courage, once per section
  if (input.cg !== c.cgSeen) {
    c.cgSeen = input.cg;
    const section = world.dir?.section ?? 0;
    if (c.cgSec !== section && !c.held) {
      c.cgSec = section;
      c.cg = KIT.courage;
      world.events.push({ k: 'courage', p: p.id });
    } else {
      world.events.push({ k: 'nope', p: p.id, what: 'courage' });
    }
  }
  // Q: I Do, once per level
  if (input.q !== c.qSeen) {
    c.qSeen = input.q;
    if (!c.ido) {
      c.ido = true;
      iDo(world, p);
    } else {
      world.events.push({ k: 'nope', p: p.id, what: 'ido' });
    }
  }

  // held (a lasso, a pin): no attacks or blocks; E presses work you free
  if (c.held) {
    c.blk = false;
    c.act = NONE;
    c.charge = 0;
    c.atk = input.atk;
    if (usePressed && ++c.held.mash >= KIT.mash) breakFree(world, p);
    return;
  }
  // knocked down: nothing until you're up
  if (c.kd > 0) {
    c.blk = false;
    c.act = NONE;
    c.charge = 0;
    c.atk = input.atk;
    return;
  }

  if (c.groom && c.swapT > 0) {
    c.swapT = Math.max(0, c.swapT - dt);
    c.atk = input.atk;
    c.swSeen = input.sw;
    return;
  }

  // stamina comes back after a second without spending
  c.stWait -= dt;
  if (c.stWait <= 0) c.st = Math.min(KIT.stamina, c.st + KIT.staminaRegen * dt);

  // R: swap weapons (a counter, so a press is never lost or doubled: one
  // pressed mid-swing waits for the swing to end)
  if (c.groom && input.sw !== c.swSeen && c.w === BOTTLE) {
    // Wait for a swing to finish. Low pressure never fires a different weapon.
    if (c.act === NONE && c.swapT === 0) {
      c.swSeen = input.sw;
      if (c.fizz >= FIZZ.min) {
        c.charge = 0;
        c.queued = false;
        start(c, POP);
      } else world.events.push({ k: 'nope', p: p.id, what: 'bubbles' });
    }
  } else if (input.sw !== c.swSeen && (c.act === NONE || c.act === CORK)) {
    c.swSeen = input.sw;
    {
      c.w = c.w === BOTTLE ? CORK_GUN : BOTTLE;
      c.swapT = KIT.swap;
      c.act = NONE;
      c.charge = 0;
      c.queued = false;
    }
  }
  if (c.swapT > 0) c.swapT = Math.max(0, c.swapT - dt);

  // the action under way: its hit lands partway in, then it ends
  if (c.act !== NONE) {
    c.actT += dt;
    const a = ATTACKS[NAMES[c.act]];
    if (!c.landed && c.actT >= a.at) {
      c.landed = true;
      if (c.act === POP) popCork(world, p, input);
      else if (c.act === SHOT) fireCork(world, p, input);
      else if (c.act !== CORK) swing(world, p, a, NAMES[c.act]);
    }
    if (c.down || (c.groom && c.swapT > 0)) { c.swSeen = input.sw; return; }
    if (c.actT >= a.time) c.act = NONE;
  }

  const pressed = input.atk && !c.atk;
  const released = !input.atk && c.atk;
  c.atk = input.atk;
  const ready = c.act === NONE && c.swapT === 0;

  if (c.w === BOTTLE) {
    c.blk = input.blk && c.act !== LIGHT && c.act !== HEAVY && c.act !== POP && c.act !== SHOT;
    if (input.blk) {
      c.charge = 0;
      // push: block + attack
      if (pressed && ready && c.st >= KIT.pushCost) {
        c.st -= KIT.pushCost;
        c.stWait = KIT.staminaWait;
        start(c, PUSH);
        c.pushPress = true; // this press was a push: letting go isn't a tap
      }
    } else {
      if (input.atk && c.act === NONE) {
        c.charge += dt;
        if (c.charge >= KIT.heavyCharge && ready) {
          c.charge = 0;
          start(c, HEAVY);
        }
      }
      // a tap: a light on release (queued if a swing is still going)
      const tap = released && !c.pushPress;
      if (tap && c.charge > 0 && c.charge < KIT.heavyCharge) {
        if (ready) start(c, LIGHT);
        else c.queued = true;
      } else if (tap && c.act !== NONE && c.act !== HEAVY) {
        c.queued = true;
      }
      if (!input.atk) c.charge = 0;
      if (c.queued && ready) {
        c.queued = false;
        start(c, LIGHT);
      }
    }
    if (!input.atk) c.pushPress = false;
  } else if (c.alt !== ALT_CORK) {
    c.blk = false;
    c.charge = 0;
    if (pressed && ready) {
      const act = fireAlt(world, p, input);
      if (act) {
        start(c, ACT_OF[act]);
        c.landed = true;
      }
    }
  } else {
    c.blk = false;
    c.charge = 0;
    if (pressed && ready && c.corks > 0) {
      c.corks--;
      start(c, CORK);
      c.landed = true;
      fireCork(world, p, input);
    }
  }

  // E at a weapon pick: take it (and drink for it); at a cork crate: refill
  // (corks, or confetti), once per checkpoint
  if (!c.groom && usePressed && !tryPick(world, p)) {
    for (const crate of world.crates) {
      if (crate.used) continue;
      if (Math.hypot(crate.x - p.m.x, crate.z - p.m.z) > crate.reach || Math.abs((crate.y ?? 0) - p.m.y) > 1.5) continue;
      crate.used = true;
      c.corks = KIT.corks;
      c.pops = TEST.confetti.charges;
      world.events.push({ k: 'refill', p: p.id });
    }
  }
}

function start(c, act) {
  c.act = act;
  c.actT = 0;
  c.landed = false;
  c.swings++;
}

// A bottle swing or push lands: everything in its cone, nearest first
function swing(world, p, a, cause) {
  const { m } = p;
  const hits = inCone(world.horde, m.x, m.y, m.z, m.yaw, a.range, a.half, a.max);
  const dmg = a.dmg * (p.c.cg > 0 ? KIT.courageDmg : 1);
  for (const i of hits) {
    if (damageHotdog(world.horde, i, dmg, m.x, m.z, a.stagger, a.knock, world.events, p.id, cause, world.time)) {
      p.c.kills++;
      world.kills++;
    }
  }
  world.events.push({ k: 'swing', p: p.id, cause, n: hits.length });
  // the Groom's bottle shakes up bubbles with every hotdog it hits
  if (p.c.groom && (cause === 'light' || cause === 'heavy') && hits.length) {
    const was = p.c.fizz;
    const next = was + FIZZ[cause] * hits.length;
    if (next > FIZZ.max) {
      Object.assign(p.c, { fizz: 0, act: NONE, queued: false, charge: 0, blk: false, swapT: FIZZ.replaceTime });
      world.hurt(p, FIZZ.selfDamage, m.x, m.z, true);
      world.events.push({ k: 'bottleBurst', p: p.id, x: m.x, y: m.y, z: m.z, yaw: m.yaw });
      return;
    }
    p.c.fizz = next;
    if (was < FIZZ.min && p.c.fizz >= FIZZ.min) world.events.push({ k: 'fizzready', p: p.id });
  }
}

// The Groom pops the cork: champagne sprays out in a cone (FIZZ), harder
// with more bubbles, and all the bubbles go
function popCork(world, p, input) {
  const { m, c } = p;
  const h = world.horde;
  const hits = inCone(h, m.x, m.y, m.z, m.yaw, FIZZ.range, FIZZ.half, FIZZ.hits);
  const full = (FIZZ.dmg + FIZZ.perBubble * c.fizz) * (c.cg > 0 ? KIT.courageDmg : 1);
  for (const i of hits) {
    const d = Math.min(FIZZ.range, Math.hypot(h.x[i] - m.x, h.z[i] - m.z));
    const dmg = full * (1 - (1 - FIZZ.far) * (d / FIZZ.range));
    if (damageHotdog(h, i, dmg, m.x, m.z, FIZZ.stagger, FIZZ.knock, world.events, p.id, 'pop', world.time)) {
      c.kills++;
      world.kills++;
    }
  }
  world.events.push({ k: 'pop', p: p.id, n: hits.length, fizz: c.fizz, x: m.x, y: m.y, z: m.z, yaw: m.yaw, pitch: input.pitch });
  c.fizz = 0;
}

// The cork gun: a ray from the eye along the view
function fireCork(world, p, input) {
  const { m } = p;
  const eye = 1.6;
  const cp = Math.cos(input.pitch);
  const dx = -Math.sin(input.yaw) * cp;
  const dy = Math.sin(input.pitch);
  const dz = -Math.cos(input.yaw) * cp;
  const a = ATTACKS.cork;
  const wall = rayWall(m.x, m.y + eye, m.z, dx, dy, dz, a.range);
  let hit = rayHotdog(world.horde, m.x, m.y + eye, m.z, dx, dy, dz, wall);
  if (hit && hit.dist > wall) hit = null;
  const dist = hit ? hit.dist : wall;
  world.events.push({ k: 'cork', p: p.id, hit: Boolean(hit), x: m.x + dx * dist, y: m.y + eye + dy * dist, z: m.z + dz * dist });
  const dmg = a.dmg * (p.c.cg > 0 ? KIT.courageDmg : 1);
  if (hit && damageHotdog(world.horde, hit.i, dmg, m.x, m.z, a.stagger, a.knock, world.events, p.id, 'cork', world.time)) {
    p.c.kills++;
    world.kills++;
  }
}

// A hit reaches a player: blocked from the front if they have the stamina
// (and it can be blocked), otherwise it hurts. Out of stamina, the guard
// breaks. True if it hurt.
export function hurtPlayer(world, p, dmg, fromX, fromZ, unblockable = false) {
  const { c, m } = p;
  if (c.down) return false;
  if (!unblockable && blocks(world, p, fromX, fromZ)) return false;
  c.hp = Math.max(0, c.hp - dmg);
  world.events.push({ k: 'hurt', p: p.id, dmg, x: fromX, z: fromZ });
  if (c.hp <= 0) {
    c.down = 1e-3;
    c.act = NONE;
    c.blk = false;
    c.cg = 0;
    c.bq = null;
    world.events.push({ k: 'down', p: p.id });
  }
  return true;
}

// Does the player's block take a hit from (fromX, fromZ)? (It costs stamina.)
export function blocks(world, p, fromX, fromZ) {
  const { c, m } = p;
  if (!c.blk || c.held || c.kd > 0) return false;
  const dx = fromX - m.x;
  const dz = fromZ - m.z;
  const d = Math.hypot(dx, dz) || 1;
  const facing = (dx * -Math.sin(m.yaw) + dz * -Math.cos(m.yaw)) / d;
  if (facing < Math.cos(KIT.blockHalf)) return false;
  c.stWait = KIT.staminaWait;
  if (c.st >= KIT.blockCost) {
    c.st -= KIT.blockCost;
    world.events.push({ k: 'block', p: p.id });
    return true;
  }
  c.st = 0;
  world.events.push({ k: 'guardbreak', p: p.id });
  return false;
}

// Six presses of E: the holder lets go, staggered
function breakFree(world, p) {
  const h = world.horde;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.id[i] !== p.c.held.id) continue;
    if (h.state[i] === HOLDING) {
      h.state[i] = STAGGERED;
      h.t[i] = 1.2;
      h.hold[i] = -1;
      h.cd[i] = 5;
      h.aux[i] = 0;
    }
  }
  world.events.push({ k: 'free', p: p.id });
  p.c.held = null;
}

// I Do: everything within 12 m is cleared (the boss takes 500), everything
// within 25 m is thrown back
function iDo(world, p) {
  const { m } = p;
  const h = world.horde;
  world.events.push({ k: 'ido', p: p.id, x: m.x, y: m.y, z: m.z });
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] === 10) continue;
    const d = Math.hypot(h.x[i] - m.x, h.z[i] - m.z);
    if (Math.abs(h.y[i] - m.y) > 4 || d > KIT.idoPush) continue;
    const boss = h.kind[i] === BOSS;
    const dmg = d <= KIT.ido ? (boss ? KIT.idoBoss : 1e6) : 0;
    if (damageHotdog(h, i, dmg, m.x, m.z, 1.2, 6, world.events, p.id, 'ido', world.time)) {
      p.c.kills++;
      world.kills++;
    }
  }
}

// What the snapshot carries of a player's combat state (`c:<id>`)
export function packCombat(c) {
  return {
    hp: Math.ceil(c.hp), st: Math.round(c.st), w: c.w, corks: c.corks,
    act: c.act, actT: Math.round(c.actT * 1000), ch: Math.round(c.charge * 1000),
    blk: c.blk ? 1 : 0, sw: Math.round(c.swapT * 1000), down: c.down ? 1 : 0,
    kills: c.kills, swings: c.swings,
    held: c.held ? (c.held.kind === 'lasso' ? 1 : 2) : 0, mash: c.held ? c.held.mash : 0, hid: c.held ? c.held.id : 0,
    kd: c.kd > 0 ? 1 : 0, cg: Math.ceil(c.cg), cgSec: c.cgSec, ido: c.ido ? 1 : 0,
    alt: c.alt, pops: c.pops, bq: packBouquet(c), groom: c.groom ? 1 : 0, fizz: c.fizz,
  };
}
