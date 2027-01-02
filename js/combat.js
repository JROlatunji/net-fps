import { DRUNK, profiles, PLAYTEST, guestRole, roles, champagne, charge, throws, flight } from './party.js';
// The Groom's combat kit as plain rules (no three.js), run by the shared sim
// (sim.js) in solo and on a co-op host: light and heavy with the
// champagne bottle, and the cork gun. Every number here was approved by the
// Groom for Milestone 1 (see PROGRESS.md). There is no dodge (cut by the Groom).
//
// A player's combat state rides in snapshots as its own entity (`c:<id>`),
// apart from movement, so client prediction only reproduces movement.
//
// Milestone 2 adds (approved, PROGRESS.md): being held (a lasso or a
// Wiener Dog: no attacks; six presses of E frees you), the sniper's
// knockdown, and the cork gun stopping at walls. Block, push, Liquid Courage
// and I Do were player actions until Dec 21, 2026, when the Groom had them
// taken out: players attack, use their special, interact, sprint and jump.

import { BOSS, FRANKEN, HOLDING, STAGGERED, damageHotdog, inCone, rayHotdog, turnHotdog } from './horde.js';
import { groundUnder, rayWall, solidAt } from './geo.js';
import { FRANKEN_MOVES } from './specials.js';
import { onMates } from './ratrun.js';
import { ALT_CORK, TEST, fireAlt, packBouquet, stepAlt } from './loadout.js';
import { packGun, stepGun } from './guns.js';

export const KIT = {
  hp: 150, // the Groom
  heavyCharge: 0.6, // s held: the heavy fires by itself
  swap: 0.3, // s to swap weapons
  corks: 6,
  mash: 6, // presses of E to get free
};

// The Groom's own play (Jamal, Dec 19: "hit the bottle against enemies to
// build up bubbles, then pop the cork for a shotgun like effect"). Each
// hotdog a bottle swing hits shakes up bubbles (a light 1, a heavy 2, up to
// the character's most). R pops the cork once there are enough: a spray of champagne
// out to `range` m in a cone `half` either side of the view, up to `hits`
// hotdogs, each taking dmg (few bubbles to full), less with distance (down
// to `far` of it at the cone's end), staggered and thrown back. All the
// bubbles go. A swing that exceeds capacity destroys the bottle: it doesn't
// hurt, but there's nothing to hit with till the next one (“not attacking is punishment enough”, Dec 25).
export const FIZZ = {
  warning: 2, // this near full, it's about to go
  replaceTime: 5, light: 1, heavy: 2,
  range: 11, half: (110 / 2) * (Math.PI / 180), hits: 24,
  dmg: [75, 180], far: 0.5, stagger: 1, knock: 4, extraKnock: 2,
};

// Shared by the host and renderers: what a special does at `power` charge. Each
// goes from its first number, at the least charge it goes off at, to its second,
// with the meter full (party.js charge). (Balanced with bots Dec 22, NOT approved.)
export function specialStats(role, power = charge(role).max) {
  const { min, max } = charge(role);
  const f = (Math.max(min, Math.min(max, power)) - min) / (max - min);
  const to = (a, b) => a + (b - a) * f;
  const size = to(0.6, 1);
  const stats = { size, half: Math.PI, damage: 0, knock: 0, freeze: 0, stagger: 0.7 * size };
  switch (role) {
    case 'maid':
      return { ...stats, radius: 6 * size, stagger: to(2, 3.5), heal: Math.round(to(65, 120)) };
    case 'flower':
      return { ...stats, radius: 8 * size, knock: 3 * size, heal: Math.round(to(25, 55)) };
    case 'bartender':
      return { ...stats, radius: 1.4 * size, heal: Math.round(to(35, 70)) };
    case 'ring':
      return { ...stats, radius: to(1, 1.4), duration: to(4, 8) };
    case 'ex':
      return { ...stats, radius: 10 * size, half: 1.32 * size, freeze: to(1.2, 2.8), knock: 3 * size, damage: to(30, 75) };
    case 'manager':
      return { ...stats, radius: to(5, 8), duration: to(3, 6) }; // (s nothing can hurt anybody near him)
    case 'mother':
      return { ...stats, radius: to(1, 1.4), duration: to(4, 7) }; // (FURY, below: s it lasts. It reaches nobody: the radius is only how big it goes up)
    case 'dj':
      return { ...stats, radius: 8.2 * size, damage: to(100, 170), knock: 6 * size };
    case 'crasher':
      return { ...stats, radius: 5.3 * size, damage: to(100, 190), knock: 4 * size };
    case 'caterer':
      return { ...stats, radius: to(4, 6.5), half: 0.85 * size, damage: to(50, 110), knock: 2 * size, turn: to(8, 16) }; // (turn: s one fights for him. It does the killing, so the squirt itself is weak: 130 to 260 till Dec 23)
    case 'photo':
      return { ...stats, radius: 2.3 * size, damage: to(12, 20), freeze: to(0.55, 0.7), duration: to(1.5, 3) };
    default:
      return {
        ...stats, radius: FIZZ.range * size, half: FIZZ.half * size,
        damage: to(FIZZ.dmg[0], FIZZ.dmg[1]), knock: FIZZ.knock + FIZZ.extraKnock * f,
        stagger: FIZZ.stagger * size,
      };
  }
}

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
  const invincible = PLAYTEST && char === 'playtest';
  char = guestRole(char);
  return {
    invincible, groom: char === 'groom', role: Object.hasOwn(roles,char) ? char : null,
    drinks: 0, soberDelay: 0,
    fizz: 0, // the Groom's bubbles
    hp: profiles[char]?.[0] ?? KIT.hp,
    maxHp: profiles[char]?.[0] ?? KIT.hp, cloak: 0,
    vial: 0, // s till level 2's concoction goes off in their hands (chem.js)
    shield: 0, // s left of the Father of the Bride's: nothing hurts
    rage: 0, // s left of the Mother of the Groom's (FURY)
    w: BOTTLE,
    corks: KIT.corks,
    swapT: 0,
    act: NONE, // the action under way
    actT: 0, // s into it
    landed: false, // its hit resolved yet
    charge: 0, // s the attack button has been held (bottle)
    queued: false, // a light tapped during another swing
    atk: false, // attack held at the last input (for presses and releases)
    swSeen: 0, // the swap counter last acted on
    down: 0, // s since going down (0: standing)
    kills: 0,
    swings: 0, // swings started (for the view's swoosh, even when nothing's hit)
    held: null, // { kind: 'lasso' | 'pin', id (the hotdog's), mash }
    kd: 0, // s left knocked down (the sniper, a taxi)
    pushing: false, // at the cart's handle, pushing it (director.js): no attacks
    slow: 0, // s left slowed (Shub-Dogoth's acid)
    mus: 0, // 1: a bottle of mustard in hand (sim.js stepBottles); 2: just thrown, till the button's let go
    useHeld: false, // E held now
    usePresses: 0, // E presses so far (the director counts them)
    dot: 0, // damage over time not yet dealt (clouds, fire, a pin)
    alt: ALT_CORK, // the second weapon: the cork gun
    pops: 0, // confetti blasts held
    popT: 0, // s towards the next one
    bq: null, // the bouquet, while it's in the air
  };
}

// Apply one input's combat part. `p` is { id, m (movement state), c (this) };
// `world` gives the horde and events.
export function stepCombat(world, p, input) {
  const c = p.c;
  const dt = input.dt;
  const usePressed = input.use && !c.useHeld;
  c.useHeld = input.use;
  if (usePressed) c.usePresses++;
  if (c.down) {
    c.ca = 9, (c.rl = 0), (c.left = 0); // (guns.js: whatever you were in the middle of)
    c.atk = input.atk;
    return;
  }
  stepAlt(world, p, dt);

  // held (a lasso, a pin): no attacks; E presses work you free
  if (c.held) {
    c.act = NONE;
    c.charge = 0;
    c.atk = input.atk;
    if (usePressed && ++c.held.mash >= KIT.mash) breakFree(world, p);
    return;
  }
  // pushing the cart: no attacks (Jamal, Dec 21)
  if (c.pushing) {
    c.act = NONE;
    c.charge = 0;
    c.atk = input.atk;
    return;
  }
  // knocked down: nothing until you're up
  if (c.kd > 0) {
    c.act = NONE;
    c.charge = 0;
    c.atk = input.atk;
    return;
  }

  // level 2's concoction in both hands: no fighting (chem.js throws it, and pours it)
  if (c.vial > 0) {
    c.act = NONE;
    c.charge = 0;
    c.queued = false;
    c.atk = input.atk;
    c.swSeen = input.sw;
    return;
  }

  // a bottle of mustard in hand: attack (or E, unless it's to get someone up) throws it
  if (c.mus) {
    const down = [...world.players.values()].some((q) => q !== p && q.c.down && Math.hypot(q.m.x - p.m.x, q.m.z - p.m.z) < 2.2);
    if (c.mus === 1 && ((input.atk && !c.atk) || (usePressed && !down))) {
      c.mus = 2;
      throwMustard(world, p, input);
    } else if (c.mus === 2 && !input.atk) c.mus = 0;
    c.act = NONE;
    c.charge = 0;
    c.queued = false;
    c.atk = input.atk;
    c.swSeen = input.sw;
    return;
  }

  // everybody's gun, in level 3's last fight (guns.js): instead of all the rest of this
  if (c.gun && (world.dir?.stage === 'decks' || world.dir?.stage === 'beehive')) {
    (c.act = NONE), (c.charge = 0), (c.queued = false), (c.atk = input.atk);
    return void stepGun(world, p, input);
  }

  if (champagne(c.role) && c.swapT > 0) {
    c.swapT = Math.max(0, c.swapT - dt);
    c.atk = input.atk;
    c.swSeen = input.sw;
    return;
  }

  // R: swap weapons (a counter, so a press is never lost or doubled: one
  // pressed mid-swing waits for the swing to end)
  if (c.role && input.sw !== c.swSeen && c.w === BOTTLE) {
    // Wait for a swing to finish. Low pressure never fires a different weapon.
    if (c.act === NONE && c.swapT === 0) {
      c.swSeen = input.sw;
      if (c.fizz >= charge(c.role).min) {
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
    c.actT += dt * (c.act === LIGHT || c.act === HEAVY ? pace(p.c) : 1);
    const a = ATTACKS[NAMES[c.act]];
    if (!c.landed && c.actT >= a.at) {
      c.landed = true;
      if (c.act === POP) {
        if (champagne(c.role)) popCork(world,p,input);
        else releaseSpecial(world,p,input);
      } else if ((c.role === 'photo' || c.role === 'flower') && (c.act === LIGHT || c.act === HEAVY)) fireCork(world,p,input,true);
      else if (c.act === SHOT) fireCork(world, p, input);
      else if (c.act !== CORK) swing(world, p, a, NAMES[c.act]);
    }
    if (c.down || (champagne(c.role) && c.swapT > 0)) { c.swSeen = input.sw; return; }
    if (c.actT >= a.time) c.act = NONE;
  }

  // (R pressed during a swing: the special's next, not another swing)
  if (c.act === NONE && c.role && c.w === BOTTLE && input.sw !== c.swSeen && c.fizz >= charge(c.role).min) {
    c.queued = false;
    c.charge = 0;
    c.atk = input.atk;
    return;
  }
  const pressed = input.atk && !c.atk;
  const released = !input.atk && c.atk;
  c.atk = input.atk;
  const ready = c.act === NONE && c.swapT === 0;

  if (c.w === BOTTLE) {
    if (input.atk && c.act === NONE) {
      c.charge += dt;
      if (c.charge >= KIT.heavyCharge && ready) {
        c.charge = 0;
        start(c, HEAVY);
      }
    }
    // a tap: a light on release (queued if a swing is still going)
    if (released && c.charge > 0 && c.charge < KIT.heavyCharge) {
      if (ready) start(c, LIGHT);
      else c.queued = true;
    } else if (released && c.act !== NONE && c.act !== HEAVY) {
      c.queued = true;
    }
    if (!input.atk) c.charge = 0;
    if (c.queued && ready) {
      c.queued = false;
      start(c, LIGHT);
    }
  } else if (c.alt !== ALT_CORK) {
    c.charge = 0;
    if (pressed && ready) {
      const act = fireAlt(world, p, input);
      if (act) {
        start(c, ACT_OF[act]);
        c.landed = true;
      }
    }
  } else {
    c.charge = 0;
    if (pressed && ready && c.corks > 0) {
      c.corks--;
      start(c, CORK);
      c.landed = true;
      fireCork(world, p, input);
    }
  }


}

function start(c, act) {
  c.act = act;
  c.actT = 0;
  c.landed = false;
  // Specials also advance swings. Only claw strikes change the lead hand.
  if (c.role === 'ex' && (act === LIGHT || act === HEAVY)) c.claw = c.claw === 1 ? 2 : 1;
  c.swings++;
}

// The Father of the Bride's shield: it shoves more than it hurts. A quick one only
// moves them along; it takes a heavy to stop them hitting.
const SHOVE = {
  light: { range: 2.4, half: 0.8, max: 3, dmg: 25, stagger: 0, knock: 3 },
  heavy: { range: 2.6, half: 1.1, max: 6, dmg: 50, stagger: 0.8, knock: 4 },
};

// The Mother of the Groom in a rage: she's quicker on her feet (sim.js), and her bag hits harder. That's all of it (the
// Groom, Dec 26): she's hurt like anybody else, and the cyclone round her's only to look at (mother.js)
export const FURY = { hit: 2, speed: 1.4 };

// How fast they swing: the Bartender (faster the drunker) and the Ex (faster the more hurt)
function pace(c) {
  if (c.role === 'ex') return 1 + 0.6 * (1 - c.hp / c.maxHp);
  return c.role === 'bartender' ? 1 + DRUNK * c.drinks : 1;
}

// A player's hit on hotdog i; true if it's killed
function deal(world, p, i, dmg, stagger, knock, cause, from = p.m) {
  const h = world.horde;
  if (!damageHotdog(h, i, dmg, from.x, from.z, stagger, knock, world.events, p.id, cause, world.time)) return false;
  p.c.kills++;
  world.kills++;
  return true;
}

// A bottle swing or push lands: everything in its cone, nearest first
function swing(world, p, a, cause) {
  const { m } = p;
  if(p.c.role==='manager' && cause!=='push') a = { ...a, ...SHOVE[cause] };
  const hits = visibleTargets(world.horde,m,m.yaw,a.range,a.half).slice(0,a.max);
  const dmg = a.dmg * (p.c.rage > 0 ? FURY.hit : 1);
  for (const i of hits) deal(world, p, i, dmg, a.stagger, a.knock, p.c.role === 'manager' ? 'push' : cause);
  world.events.push({ k: 'swing', p: p.id, cause, n: hits.length });
  // (the Father of the Bride's shove hits a crowd: it charges once, however many)
  chargeHits(world, p, cause, p.c.role === 'manager' ? Math.min(1, hits.length) : hits.length);
}
function chargeHits(world,p,cause,count){
  const m=p.m;
  if (p.c.role === 'ring' && p.c.cloak > 0) return; // (the ring's busy hiding him)
  if (p.c.rage > 0) return; // (she can't get any angrier)
  if (p.c.role && (cause === 'light' || cause === 'heavy') && count) {
    const was = p.c.fizz;
    const { min, max } = charge(p.c.role);
    const next = was + FIZZ[cause] * count;
    if (champagne(p.c.role) && next > max) {
      Object.assign(p.c, { fizz: 0, act: NONE, queued: false, charge: 0, swapT: FIZZ.replaceTime });
      world.events.push({ k: 'bottleBurst', p: p.id, x: m.x, y: m.y, z: m.z, yaw: m.yaw });
      return;
    }
    p.c.fizz = Math.min(next, max);
    if (was < min && p.c.fizz >= min) world.events.push({ k: 'fizzready', p: p.id });
  }
}

// The Groom pops the cork: champagne sprays out in a cone (FIZZ), harder
// with more bubbles, and all the bubbles go
function popCork(world, p, input) {
  const { m, c } = p;
  const h = world.horde;
  const { radius, half, damage, knock, stagger } = specialStats(c.role, c.fizz);
  const targets = inCone(h, m.x, m.y, m.z, m.yaw, radius, half, h.used);
  let count = 0;
  const full = damage;
  for (const i of targets) {
    const dx = h.x[i] - m.x, dz = h.z[i] - m.z;
    const d = Math.hypot(dx, dz);
    // Cover stops the widening blast. Blocked targets do not use up the hit cap.
    if (d > radius || rayWall(m.x, m.y + 1.45, m.z, dx, 0, dz, d) < d) continue;
    if (count === FIZZ.hits) break;
    count++;
    const dmg = full * (1 - (1 - FIZZ.far) * (d / radius));
    deal(world, p, i, dmg, stagger, knock, 'pop');
  }
  world.events.push({ k: 'pop', p: p.id, role: c.role, n: count, fizz: c.fizz, x: m.x, y: m.y, z: m.z, yaw: m.yaw, pitch: input.pitch });
  c.fizz = 0;
}

// The cork gun: a ray from the eye along the view
function fireCork(world, p, input, camera=false) {
  const { m } = p;
  const eye = 1.6;
  const cp = Math.cos(input.pitch);
  const dx = -Math.sin(input.yaw) * cp;
  const dy = Math.sin(input.pitch);
  const dz = -Math.cos(input.yaw) * cp;
  const heavy=p.c.act===HEAVY;
  const a = camera ? {...ATTACKS.cork,range:24,dmg:heavy?100:50} : ATTACKS.cork;
  const wall = rayWall(m.x, m.y + eye, m.z, dx, dy, dz, a.range);
  let hit = rayHotdog(world.horde, m.x, m.y + eye, m.z, dx, dy, dz, wall);
  if (hit && hit.dist > wall) hit = null;
  // (somebody in front of them's got rats on: those, whether or not they've aimed low enough. Two for a big one)
  const mates = camera && !hit ? onMates(world.horde, m, input.yaw, Math.min(wall, 9)).slice(0, heavy ? 2 : 1) : [];
  if (mates.length) hit = { i: mates[0][1], dist: mates[0][0] };
  const dist = hit ? hit.dist : wall;
  if(camera){
    chargeHits(world,p,heavy?'heavy':'light',hit?1:0);
    world.events.push({k:'ringShot',hit:Boolean(hit),role:p.c.role,p:p.id,x:m.x,y:m.y+eye,z:m.z,dx,dy,dz,dist,heavy});
  }else world.events.push({ k: 'cork', p: p.id, hit: Boolean(hit), x: m.x + dx * dist, y: m.y + eye + dy * dist, z: m.z + dz * dist });
  const dmg = a.dmg;
  if (hit) deal(world, p, hit.i, dmg, a.stagger, a.knock, camera ? 'camera' : 'cork');
  if (mates[1]) deal(world, p, mates[1][1], dmg, a.stagger, a.knock, 'camera');
}

// Returns true if the hit deals damage. (Players can't block, so every hit
// lands; callers still say which hits were "unblockable".)
export function hurtPlayer(world, p, dmg, fromX, fromZ) {
  const { c } = p;
  if (c.down || c.invincible || ['leave', 'demo'].includes(world.dir?.stage)) return false; // (it's over: nobody dies reading the scorecard)
  // (the Father of the Bride's got them covered. Not from being killed outright: down the hole for good, ward.js)
  if (c.shield > 0 && dmg < 1e4) {
    if (dmg > 1) world.events.push({ k: 'shielded', p: p.id, x: p.m.x, y: p.m.y, z: p.m.z });
    return false;
  }
  if (!dmg) return false; // (one that won't hurt you: ward.js)
  c.hp = Math.max(0, c.hp - dmg);
  world.events.push({ k: 'hurt', p: p.id, dmg, x: fromX, z: fromZ });
  if (c.hp <= 0) {
    c.down = 1e-3;
    c.shield = c.rage = 0;
    c.act = NONE;
    c.bq = null;
    world.events.push({ k: 'down', p: p.id });
  }
  return true;
}

// The mustard, thrown the way they're looking: it breaks on the first thing it
// meets, that long from now (sim.js stepHazards)
function throwMustard(world, p, input) {
  const { v, g } = FRANKEN_MOVES.bottles;
  const a = Math.min(1.2, input.pitch + 0.3);
  const at = { x: p.m.x, y: p.m.y + 1.4, z: p.m.z };
  const vx = -Math.sin(input.yaw) * Math.cos(a) * v;
  const vz = -Math.cos(input.yaw) * Math.cos(a) * v;
  const vy = Math.sin(a) * v;
  const from = { ...at };
  const D = 0.03;
  let t = 0;
  while (t < 3) {
    t += D;
    const next = { x: from.x + vx * t, y: from.y + vy * t - (g * t * t) / 2, z: from.z + vz * t };
    if (solidAt(next.x, next.y, next.z)) break;
    Object.assign(at, next);
  }
  const y = groundUnder(at.x, at.z, at.y + 0.1);
  world.hazards.push({ k: 'bottle', x: at.x, y, z: at.z, r: 0, t, life: t });
  world.events.push({ k: 'throw', p: p.id, x: from.x, y: from.y, z: from.z, vx, vy, vz, t });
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

// What the snapshot carries of a player's combat state (`c:<id>`)
export function packCombat(c) {
  return {
    ...(c.role === 'bartender' ? {drinks:Math.round(c.drinks*100)/100} : {}),
    hp: Math.ceil(c.hp), maxHp: c.maxHp, cloak: Math.ceil(c.cloak * 10) / 10, ...(c.shield > 0 ? { shield: Math.ceil(c.shield * 10) / 10 } : {}), ...(c.rage > 0 ? { rage: Math.ceil(c.rage * 10) / 10 } : {}), w: c.w, corks: c.corks,
    act: c.act, actT: Math.round(c.actT * 1000), ch: Math.round(c.charge * 1000),
    sw: Math.round(c.swapT * 1000), down: c.down ? 1 : 0,
    kills: c.kills, swings: c.swings, ...(c.claw ? {claw:c.claw} : {}), ...packGun(c),
    held: c.held ? (c.held.kind === 'lasso' ? 1 : 2) : 0, mash: c.held ? c.held.mash : 0, hid: c.held ? c.held.id : 0,
    kd: c.kd > 0 ? 1 : 0, ...(c.mus === 1 ? { mus: 1 } : {}),
    alt: c.alt, pops: c.pops, bq: packBouquet(c), ...(c.invincible ? { invincible: 1 } : {}), groom: c.groom ? 1 : 0, role:c.role, fizz: c.fizz, field:c.field?{...c.field}:null,
  };
}

function visibleTargets(h,m,yaw,range,half){
 return inCone(h,m.x,m.y,m.z,yaw,range,half,h.used).filter(i=>{
 const dx=h.x[i]-m.x,dz=h.z[i]-m.z,d=Math.hypot(dx,dz);
 return rayWall(m.x,m.y+1,m.z,dx,0,dz,d)>=d;
 });
}
function releaseSpecial(w,p,input){
 const {m,c}=p, role=c.role,power=c.fizz;
 c.fizz=0;
 const {x,y,z,yaw}=m;
 if(throws(role)){
 const dx=-Math.sin(yaw),dz=-Math.cos(yaw);
 const reach=Math.max(1.5,Math.min(13,7+input.pitch*8));
 const d=Math.max(0,rayWall(x,y+1.2,z,dx,0,dz,reach)-.28);
 const tx=x+dx*d,tz=z+dz*d;
 c.field={x:tx,y:groundUnder(tx,tz,y+1.2)+.04,z:tz,ox:x,oy:y+1.45,oz:z,age:0,power};
 }else pulse(w,p,{x,y,z,yaw,power});
}

function pulse(w,p,m){
 const role=p.c.role,h=w.horde,q=m.power;
 const {radius,half,damage,knock,freeze,stagger,size,heal,duration,turn}=specialStats(role,q);
 if (heal || role === 'ring' || role === 'manager') {
   let n = 0;
   // the ring hides its bearer, and nobody else (the Groom, Dec 23): to get someone up, or push the cart, unseen
   if (role === 'ring') p.c.cloak = Math.max(p.c.cloak, duration);
   if (heal || role === 'manager') for (const ally of w.players.values()) {
     if (ally.c.down || (role === 'bartender' && ally !== p)) continue;
     const dx = ally.m.x - m.x, dz = ally.m.z - m.z;
     const d = Math.hypot(dx,dz);
     if (Math.hypot(d,ally.m.y-m.y) > radius || (d > 0 && rayWall(m.x,m.y+1,m.z,dx,0,dz,d) < d)) continue;
     if (role === 'manager') {
       // (it's theirs now: it goes where they go)
       ally.c.shield = Math.max(ally.c.shield, duration);
       n++;
       continue;
     }
     const before = ally.c.hp;
     ally.c.hp = Math.min(ally.c.maxHp,before+heal);
     if (ally.c.hp > before) {
       n++;
       if (role === 'bartender') {
         ally.c.drinks=Math.min(4,ally.c.drinks+1);
         ally.c.soberDelay=6;
         w.events.push({k:'heal',p:ally.id,wine:Math.ceil(ally.c.hp)-Math.ceil(before)});
       } else w.events.push({k:'heal',p:ally.id});
     }
   }
   // (the petals blow back whatever's close; and hotdogs near the bouquet scramble for it)
   if (role === 'flower' || role === 'maid') for (const i of visibleTargets(h, m, 0, role === 'maid' ? radius : radius * 0.6, half)) damageHotdog(h, i, 0, m.x, m.z, stagger, knock, w.events, p.id, role, w.time);
   w.events.push({ k:'partyBlast',role,power:q,p:p.id,x:m.x,y:m.y,z:m.z,yaw:0,radius,half,n });
   return;
 }
 if (role === 'mother') {
   Object.assign(p.c, { rage: duration });
   w.events.push({ k:'partyBlast',role,power:q,p:p.id,x:m.x,y:m.y,z:m.z,yaw:0,radius,half,n:0 });
   return;
 }
 const ids=visibleTargets(h,m,m.yaw??0,radius,half);
 // the Caterer's: one of them changes sides, and any acid it reaches is mustard now
 if (role === 'caterer') {
   const one = turnHotdog(h, ids, p.id, w.events, w.time, turn);
   if (one >= 0) ids.splice(ids.indexOf(one), 1);
   for (const z of w.hazards) {
     if (!(z.k === 'cloud' || (z.k === 'acid' && z.flood && z.t > 1)) || Math.abs(z.y - m.y) > 1.5) continue;
     const dx = z.x - m.x, dz = z.z - m.z, d = Math.hypot(dx, dz);
     const off = Math.abs(Math.atan2(Math.sin(Math.atan2(-dx, -dz) - (m.yaw ?? 0)), Math.cos(Math.atan2(-dx, -dz) - (m.yaw ?? 0))));
     if (d > z.r && (d - z.r > radius || off > half + Math.asin(z.r / d))) continue;
     if (z.k === 'cloud') z.plain = true; // (a Bomber's: harmless, and it turns nothing yellow)
     z.k = 'mustard';
     w.events.push({ k: 'mustard', x: z.x, y: z.y, z: z.z, hit: z.plain ? 0 : 1, px: z.x, pz: z.z, r: z.r, by: p.id, squirt: 1 });
   }
 }
 for(const i of ids){
  if (damage && deal(w, p, i, damage, stagger, knock, role, m)) continue;
  if(freeze){
    if (h.kind[i] === FRANKEN) continue; // (nothing stops Shub-Dogoth: it would lose what it's swallowing)
    h.frozen[i]=Math.max(h.frozen[i],h.kind[i] === BOSS ? .35 * size : freeze);
    h.state[i]=STAGGERED;h.t[i]=.1;
  }
 }
 if(role!=='photo')w.events.push({k:'partyBlast',role,power:q,p:p.id,x:m.x,y:m.y,z:m.z,yaw:m.yaw??0,radius,half,n:ids.length});
}

// Host advances the deployed cartridge even when the thrower stops sending input.
export function stepFields(w,dt){
 for(const p of w.players.values()){
 const f=p.c.field;
 if(!f)continue;
 const t=f.age;
 f.age+=dt;
 if(f.age<flight)continue;
 if(p.c.role!=='photo'){pulse(w,p,f);p.c.field=null;continue}
 if(f.age>flight+specialStats(p.c.role,f.power).duration){p.c.field=null;continue}
 if(Math.floor((t-flight)*2)!==Math.floor((f.age-flight)*2))pulse(w,p,f);
 }
}
