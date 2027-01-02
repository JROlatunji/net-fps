// The hotdog horde, as plain numbers in flat arrays (no three.js), so the
// same rules run in solo and on a co-op host, and 250 hotdogs stay cheap.
// sim.js owns a horde inside its world and calls stepHorde once per tick;
// the director (director.js) decides what spawns where.
//
// Each hotdog shambles until it spots a player (15 m along a path), then
// runs at them along the pathfinding grid (nav.js: stairs, ledges up to
// 1.3 m, drops), winds up (the cue to get clear), hits if still in reach,
// recovers. Hits from players stagger and knock it back. The elites, the
// specials and the boss do more (specials.js).

import { HEAP } from './names.js';
import { stepDrunk } from './drunk.js';
import { clearLine, eachBox, groundUnder } from './geo.js';
import { MAP, ROOMS } from './level1.js';
import { nextStep } from './nav.js';
import { steps, wearing } from './costumes.js';
import { ON, RUN, drawn, duck, grabOn, hang, hop, letGo, pen, pounce, scurry, spring } from './ratrun.js';
import { massPool, stepSpecial } from './specials.js';

export const MAX_HORDE = 250; // on screen at once, from Part 2 (hard cap)
const CAP = 256;

// Kinds, by index (the number that rides in snapshots). Numbers approved by
// the Groom (PROGRESS.md); the boss's are Claude's pick.
// (1 was the Foot-long, 7 the Mustard Sniper and 8 Sizzle: all three left the
// game on Dec 19, the Groom's call. Their numbers stay empty, so every other
// kind keeps its number in snapshots.)
export const FRANK = 0;
export const BRUISER = 2;
export const SHIELD = 3;
const SHIELD_GUNS = 120; // hp of gunfire its shield takes before it's knocked aside (Claude's number, NOT approved)
export const LASSO = 4;
export const WIENER = 5;
export const BOMBER = 6;
export const BOSS = 9;
export const DUMMY = 10;
export const BURNT = 11; // (the random city's: it only moves while nobody's looking at it)
export const FRANKEN = 13; // Shub-Dogoth (it was the Franken-Mass until Dec 22; the code still says franken and mass)
export const INTERN = 14; // level 2's crowd: what's left of a lab assistant
export const DRESSED = 15; // and one of them in costume (ward.js): the same as the rest, but it matters who it is
export const PSYCHO = 16; // and one that's lost its mind: it jumps at you, over and over
export const DOOMED = 9; // (h.aux of one that's been killed, and is about to go off)
export const BREAKER = 17; // the Breakthrough: a swollen man with others trying to get out of him (level 2's chemistry lab)
export const RAT = 18; // the Control Group: fifty lab rats, all one now (the same room)
export const DRUNK = 19; // an Intern that's had too much to do anybody any harm (drunk.js)
export const PEER = 20; // Peer Review and the Second Opinion: guests at the wedding (church.js draws them), and they'll fight you in her stomach
export const ROBOT = 21;
export const CULTIST = 22; // one of the cult, on level 3's jumps (creepers.js moves it, and leapslook.js draws it)
export const CHOIR = 23; // and one who sings at you, once somebody's let them out (letout.js, creepers.js)
export const KNEELER = 24; // the rest of the cult, on level 3's decks (decks.js): the ones on all fours, that run at you like anything else in the horde does;
export const BEARER = 25; // one with a cake knife;
export const CHORISTER = 26; // and from here on they're moved by lords.js, and it says what a hit does to them (`own`): one of the Choir,
export const CARVER = 27; // the three who lead them,
export const STARER = 28;
export const MASTER = 29;
export const CARVER2 = 30; // and a small one of two of them, to learn on
export const STARER2 = 31;
export const WATCHER = 32; // and on the last deck's one big fight (finale.js): a ring of hands round a light, drifting about, with a beam that hurts;
export const SINGER = 33; // and one of the Choir, up on a ledge, singing at you
export const SPACER = 34; // and the last fight as a gunfight (docs/level-3-gunfight.md; foes.js moves them): a Frank, that was an astronaut once;
export const USHER = 35; // one that shoots back;
export const PALLBEARER = 36; // one with a coffin lid;
export const GLUTTON = 37; // one that goes off;
export const COUPLE = 38; // and half of a very happy couple. (Its Chorister's a SINGER, and its Watcher a WATCHER)
export const CHAPERONE = 39; // one that nobody can hurt whoever it's looking after (rites.js);
export const CANDLE = 40; // one that sets the deck alight;
// (41 was the Bellringer: he's out, and Vurst's got his slam. The Groom, Dec 28. The number stays his, or everybody after him moves up)
export const WISHER = 42; // and one with lights going round its head, that it sends after you
export const devotee = (kind) => kind >= CULTIST; // (any of the cult: there's nothing wet in them, and they go into their own eye. implode.js)
export const intern = (kind) => kind === INTERN || kind === DRESSED || kind === PSYCHO;
export const crawls = (id, kind) => kind !== PSYCHO && id % 5 < 2; // (some of them never get up off the floor, and they're quicker)
export const SAUCE_PULL = 12; // m: in Shub-Dogoth's fight, a Sauced player draws Franks from this close
export const KINDS = [
  { name: 'Frank', hp: 100, run: 6, reach: 1.2, dmg: 8, windup: 0.45, radius: 0.32, height: 1.8 },
  null, // (the Foot-long)
  // a slow wall of a hotdog: two heavies crack its bun; until then lights do a quarter
  { name: 'Bratwurst Bruiser', hp: 400, run: 3, reach: 1.9, dmg: 75, windup: 1.0, radius: 0.55, height: 2.4, elite: true },
  // blocks hits from the front 120°; a cork pop knocks the shield aside for 1.5 s
  { name: 'Corn Dog Shieldbearer', hp: 250, run: 5, reach: 1.4, dmg: 12, windup: 0.5, radius: 0.4, height: 1.9, elite: true },
  { name: 'Link Lasso', hp: 120, run: 4.5, reach: 1.2, dmg: 8, windup: 0.5, radius: 0.32, height: 1.8, special: true },
  { name: 'Wiener Dog', hp: 80, run: 8, reach: 1.0, dmg: 6, windup: 0.4, radius: 0.3, height: 0.8, special: true },
  { name: 'Sauerkraut Bomber', hp: 100, run: 4, reach: 2.4, dmg: 0, windup: 1.0, radius: 0.45, height: 1.8, special: true },
  null, // (the Mustard Sniper)
  null, // (Sizzle)
  { name: 'The Dog Father', hp: 6000, run: 2.5, reach: 3, dmg: 20, windup: 0.6, radius: 0.9, height: 3.6, boss: true },
  // (ten Franks' worth: it breaks, then comes back where it stood after DUMMY_RESPAWN)
  { name: 'Dummy', hp: 1000, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.35, height: 1.8 },
  { name: 'Burnt Frank', hp: 150, run: 9, reach: 1.3, dmg: 20, windup: 0.3, radius: 0.32, height: 2.1, special: true },
  null, // (the Mustard Frank)
  // the mini-boss at the Canal Street gate: eats hotdogs (never players), +150 each
  { name: HEAP, hp: 850, run: 2.2, reach: 4.5, dmg: 25, windup: 0.7, radius: 1.1, height: 3.2, boss: true },
  // (the Groom's concept: 100 health, 8 a grab, 5.5 m/s. Was 50 and 5 till Dec 25: “aren't dangerous enough and die to one hit”)
  { name: 'Intern', hp: 100, run: 6.6, reach: 1.35, dmg: 10, windup: 0.4, radius: 0.32, height: 2 },
  { name: 'Intern', hp: 100, run: 6.6, reach: 1.35, dmg: 10, windup: 0.4, radius: 0.32, height: 2 }, // (in costume)
  // (and from 5.5 m/s and 8 a grab, Dec 25: a good player never got touched, scripts/test-skilled.mjs. The 100 health's still his)
  // the psycho (the Groom, Dec 25: “psychotic jumping bloodthirsty interns”): faster than you walk, and never on the ground for long
  { name: 'Intern', hp: 80, run: 8, reach: 1.45, dmg: 12, windup: 0.28, radius: 0.32, height: 1.8 },
  // (goes for whoever's got the concoction, swells up next to them, and bursts: chem.js)
  { name: 'The Breakthrough', hp: 260, run: 4.3, reach: 1.9, dmg: 0, windup: 1.25, radius: 0.5, height: 1.9, special: true },
  // (low, quick, and it jumps at you)
  { name: 'The Control Group', hp: 70, run: 7.2, reach: 1.25, dmg: 8, windup: 0.32, radius: 0.36, height: 0.9 },
  { name: 'Intern', hp: 60, run: 1, reach: 0, dmg: 0, windup: 1, radius: 0.32, height: 2 }, // (drunk)
  { name: 'Peer Review', hp: 140, run: 3.4, reach: 1.7, dmg: 14, windup: 0.85, radius: 0.4, height: 2.6 },
  { name: 'The Second Opinion', hp: 260, run: 3, reach: 2.1, dmg: 18, windup: 1, radius: 0.9, height: 3 },
  { name: 'Devotee', hp: 60, run: 4.3, reach: 1.6, dmg: 8, windup: 0.6, radius: 0.45, height: 1.3 },
  { name: 'Chorister', hp: 60, run: 2.4, reach: 7, dmg: 6, windup: 1.1, radius: 0.45, height: 2 },
  // (level 3's decks. The hp of the three is for each of you: lords.js kneel. NOT approved, any of it)
  { name: 'Kneeler', hp: 100, run: 6.4, reach: 1.45, dmg: 9, windup: 0.45, radius: 0.42, height: 1.4 },
  { name: 'Bearer', hp: 200, run: 4.4, reach: 2.3, dmg: 20, windup: 0.95, radius: 0.45, height: 2.3 },
  { name: 'Chorister', hp: 90, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.5, height: 2, boss: true, own: true },
  { name: 'Vurst', hp: 850, run: 0, reach: 0, dmg: 0, windup: 1, radius: 1.3, height: 4.6, boss: true, own: true },
  { name: 'Fûtlong', hp: 800, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.85, height: 5.8, boss: true, own: true },
  { name: 'Ghrill', hp: 850, run: 0, reach: 0, dmg: 0, windup: 1, radius: 1.2, height: 5, boss: true, own: true },
  { name: 'Carver', hp: 420, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.85, height: 2.8, boss: true, own: true },
  { name: 'Starer', hp: 420, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.55, height: 3.4, boss: true, own: true },
  // (the last deck's one big fight: finale.js moves them. NOT approved)
  { name: 'Watcher', hp: 160, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.75, height: 1.7, boss: true, own: true },
  { name: 'Chorister', hp: 110, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.5, height: 2, boss: true, own: true },
  // (the gunfight's: what they do and how hard is in foes.js. NOT approved)
  { name: 'Frank', hp: 70, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.36, height: 2.1, own: true },
  { name: 'Usher', hp: 230, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.4, height: 2.3, own: true },
  { name: 'Pallbearer', hp: 250, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.5, height: 2.3, own: true },
  { name: 'Glutton', hp: 90, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.62, height: 1.7, own: true },
  { name: 'The Couple', hp: 501, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.7, height: 2.9, boss: true, own: true },
  { name: 'Chaperone', hp: 260, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.45, height: 2.9, own: true },
  { name: 'Candlelighter', hp: 210, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.42, height: 2.4, own: true },
  { name: 'Bellringer', hp: 560, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.95, height: 3.3, boss: true, own: true }, // (nobody, now)
  { name: 'Well-wisher', hp: 240, run: 0, reach: 0, dmg: 0, windup: 1, radius: 0.5, height: 2.6, own: true },
];
// In the random city they're quicker and nastier (Jamal, Dec 23: "scarier, faster
// and more aggressive"; every number Claude's, NOT approved). You sprint at 8.5
// and walk at 5.5: a Frank can catch you walking, never sprinting.
const QUICK = {
  [FRANK]: { run: 7.2, windup: 0.36 },
  [BRUISER]: { run: 4.4, windup: 0.8 },
  [SHIELD]: { run: 6.2, windup: 0.42 },
  [LASSO]: { run: 5.6 },
  [WIENER]: { run: 9.6, windup: 0.34 },
  [BOMBER]: { run: 5.4 },
};
const FIERCE = KINDS.map((k, n) => k && { ...k, ...QUICK[n] });
export const kindsNow = () => (MAP.seed ? FIERCE : KINDS);
// a Frank's pounce: crouch, then this far through the air at you
const LEAP = { near: 2.6, far: 6, windup: 0.34, time: 0.42, up: 3.8, extra: 2, every: 8, apart: 2.2, miss: 1.1 }; // (apart: s between two at the same player; miss: s on the floor after one)
// (a psycho's: further, and it's hardly down before it's off again)
const SCURRY = { near: 1.8, far: 6.5, windup: 0.24, time: 0.42, up: 3.6, extra: 3, every: 3.4, apart: 1.1, miss: 0.5 }; // (a ball of rats')
const FRENZY = { near: 1.9, far: 8.5, windup: 0.26, time: 0.46, up: 5, extra: 2, every: 1.7, apart: 0.7, miss: 0.45 };
const SHRIEK = { r: 14, every: 6 }; // m it wakes the rest from; s between them
// Shub-Dogoth's phases: brawling on a corner; rearing up to flood it;
// after the clean ones; waiting to be fed; doubled over; coming up out of the
// ground (its cutscene, director.js emerge)
export const MASS = { BRAWL: 0, REAR: 1, CHASE: 2, HUNGRY: 3, SICK: 4, EMERGE: 5, DYING: 6 };
export const DUMMY_RESPAWN = 4; // s from a practice dummy breaking to it standing there again
const SHAMBLE = 1.2; // m/s before it spots you
const CROWD = 0.5; // how quickly a hotdog eases off when the crowd shoves it back (per tick)
const SPOT = 15; // m along a path
const ATTACK_EVERY = 1.2; // s per attack cycle
// Hotdogs attacking one player at once. A hotdog keeps its slot through its
// whole swing (wind-up and recovery, ATTACK_EVERY), so a crowd hits a player
// about SLOTS times per ATTACK_EVERY. (Until Dec 17 the slot was freed the
// moment the blow landed, and a waiting hotdog stepped straight in: a crowd
// landed a hit every 0.13-0.23 s, about 5 a second, mostly from behind.)
const SLOTS = 3;
// The readable-horde test (?readable=1, Dec 17, NOT approved): hotdogs waiting
// for a slot circle at a shamble, and at most FLANK of the slots may wind up
// outside VIEW of where the player is looking.
const FLANK = 1;
const VIEW = Math.cos((50 * Math.PI) / 180);
const THROW = 6.5; // m/s
const LUNGE = 0.5; // m of extra reach as the hit lands (it lunges)
// Bots in level 2's rooms (the Groom, Dec 25: “way too easy”: they were winning it for him): how hard they hit, and how
// much more they're hurt, against a person. NOT approved
export const BOTS = { hit: 0.8, hurt: 1 };
const PLAYER_RADIUS = 0.4;
const CLIMB = 1.2; // s to climb out of a manhole or in at a window
const climbTime = () => (MAP.seed ? 0.75 : CLIMB);
const GRAVITY = 22;
export const HEIGHT = 1.8;

// States (also in snapshots, for the animation)
export const CLIMBING = 0;
export const SHAMBLING = 1;
export const CHASING = 2;
export const WINDING = 3;
export const RECOVERING = 4;
export const STAGGERED = 5;
export const HOLDING = 6; // a special with a player held (lasso, pin)
export const LEAPING = 7; // a wiener dog's pounce
export const FROZEN = 8; // snapshot-only, preserve the current pose
export const STILL = 9; // a Burnt Frank with somebody's eyes on it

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
    tgt: new Uint8Array(CAP), // 0: players; 1: the cart; 2: clinging to it; 3: off to feed Shub-Dogoth
    x: f32(), y: f32(), z: f32(), yaw: f32(), vy: f32(),
    kx: f32(), kz: f32(), // knockback velocity, decays
    px: f32(), pz: f32(), // how far the crowd shoved it last tick (separate)
    pr: f32(), // m/s it's being shoved back against its way, smoothed (see CROWD)
    hp: f32(),
    t: f32(), // time left in the current state
    drop: f32(), // m it's dropping out of a duct (0: it isn't)
    cling: new Uint8Array(CAP), // what it's crawling along, if it isn't the floor: 1 the ceiling, 2 a wall on its west, 3 on its east (ctx.cling)
    cd: f32(), // a special's cooldown
    aux: f32(), // per kind (a climber's floor, a bruiser's cracks, the shield down, the boss's move)
    hold: new Int32Array(CAP), // the player held (an index into ctx.players), or -1
    wob: f32(), // per-hotdog phase, for shambling and spreading out
    frozen: f32(),
    pois: f32(), // s left soaked from a pool in Shub-Dogoth's fight (Franks)
    side: new Array(CAP).fill(null), // the player whose mustard it's fighting for, while it lasts (turnHotdog)
    soak: new Uint8Array(CAP), // and what in: 1 acid (green: it heals it), 2 mustard (yellow: it makes it sick)
    mass: null, // Shub-Dogoth's fight (specials.js newMass)
    lastHit: f32(), // (dummies heal 2 s after a hit)
    homes: new Map(), // a practice dummy's id → where it stands (it comes back there)
    respawn: [], // broken dummies: { left (s), x, y, z, yaw }
    hit: 1, // how much harder they hit, in level 2's second room: sim.js
    feeble: null, // the bots, in level 2's rooms (BOTS): sim.js
    clock: 0,
    grid: null,
  };
}

export function clearHorde(h) {
  h.on.fill(0);
  h.used = 0;
  h.alive = 0;
  h.homes.clear();
  h.respawn.length = 0;
  h.rules = h.shut = null;
}

// Protect every safehouse even when its doors are open or the checkpoint
// is inactive. Include the whole climb and allow for cm-rounded snapshots.
const CLIMB_DEPTH = 1.7;
function overlapsSafehouse(x, z, floor, hole, enemy) {
  const bottom = hole ? floor - CLIMB_DEPTH : floor;
  const radius = enemy.radius + 0.01;
  return ROOMS.some(({ box }) => {
    if (bottom > box.y1 + 0.01 || floor + enemy.height < box.y0 - 0.01) return false;
    const dx = Math.max(box.x0 - x, 0, x - box.x1);
    const dz = Math.max(box.z0 - z, 0, z - box.z1);
    return dx * dx + dz * dz <= radius * radius;
  });
}

// Out of a duct in the ceiling (level 2): s falling, then s flat on the floor before it gets up
export const DROP = { fall: 0.5, land: 0.5 };

// Add one hotdog. Return -1 at capacity or if no safe position is available.
// spawn: { kind: 'hole' | 'walk' | 'perch' | 'drop' | 'cling', x, y, z, spread, from (m up, for the last two), on (what to: h.cling) }
export function spawnHotdog(h, kind, spawn, aggro, rand, tgt = 0) {
  if (kind !== DUMMY && h.alive >= MAX_HORDE) return -1;
  let i = 0;
  while (i < CAP && h.on[i]) i++;
  if (i >= CAP) return -1;
  const a = rand() * Math.PI * 2;
  const r = rand() * (spawn.spread ?? 0);
  const k = KINDS[kind];
  const hole = spawn.kind === 'hole';
  const floor = spawn.y ?? 0;
  let x = spawn.x + Math.cos(a) * r;
  let z = spawn.z + Math.sin(a) * r;
  // Practice dummies are moving boxes in the apartment, not enemies.
  if (kind !== DUMMY && overlapsSafehouse(x, z, floor, hole, k)) {
    if (!r || overlapsSafehouse(spawn.x, spawn.z, floor, hole, k)) return -1;
    x = spawn.x;
    z = spawn.z;
  }
  h.on[i] = 1;
  h.id[i] = h.nextId++;
  h.kind[i] = kind;
  h.x[i] = x;
  h.z[i] = z;
  const drop = spawn.kind === 'drop' ? spawn.from ?? 3 : 0;
  h.y[i] = hole ? floor - CLIMB_DEPTH : floor + drop;
  h.drop[i] = drop;
  h.cling[i] = spawn.kind === 'cling' ? spawn.on : 0;
  if (h.cling[i]) h.y[i] = floor + spawn.from;
  h.vy[i] = 0;
  h.yaw[i] = spawn.yaw ?? rand() * Math.PI * 2;
  h.kx[i] = h.kz[i] = 0;
  h.px[i] = h.pz[i] = h.pr[i] = 0;
  h.frozen[i]=0;
  h.pois[i] = 0;
  h.side[i] = null;
  h.hp[i] = k.hp;
  h.state[i] = hole || drop ? CLIMBING : aggro ? CHASING : SHAMBLING;
  h.t[i] = drop ? DROP.fall + DROP.land * (kind === PSYCHO ? 0.3 : 1) : hole ? climbTime() : h.cling[i] ? 9 : 0; // (s it'll crawl about up there at most)
  h.aux[i] = hole || drop ? floor : 0; // (a climber's floor, while it climbs)
  h.cd[i] = 1 + rand() * 2;
  h.hold[i] = -1;
  h.aggro[i] = aggro ? 1 : 0;
  h.tgt[i] = tgt;
  h.wob[i] = rand() * 100;
  h.lastHit[i] = -99;
  if (kind !== DUMMY) h.alive++;
  else h.homes.set(h.id[i], { x: spawn.x, y: floor, z: spawn.z, yaw: h.yaw[i] });
  if (i >= h.used) h.used = i + 1;
  return i;
}

// Take a hotdog out without a kill (it wandered out of the stage)
export function removeHotdog(h, i) {
  if (!h.on[i]) return;
  h.on[i] = 0;
  if (h.kind[i] !== DUMMY) h.alive--;
  else h.homes.delete(h.id[i]);
}

// Damage a hotdog. `from` is where the hit came from (for knockback);
// `stagger` s, `knock` m; `cause`: light, heavy, push, cork, ido, boom...
// Pushes `kill`, `hit` or `clang` (a shield) onto events; true if killed.
export function damageHotdog(h, i, dmg, fromX, fromZ, stagger, knock, events, by, cause, time = 0) {
  if (!h.on[i]) return false;
  if (h.id[i] === h.balcony) return false;
  if (h.side[i] && by && cause !== 'ally') return false; // (it's on your side)
  if (h.shut && !KINDS[h.kind[i]].own && cause !== 'spent' && h.shut(i, by)) return false; // (in a bubble, and you're not: foes.js)
  if (KINDS[h.kind[i]].own && h.rules && !((dmg = h.rules(h.id[i], dmg, by, cause)) > 0)) return false; // (level 3's decks: lords.js guard)
  if (by && h.feeble?.has(by)) dmg *= BOTS.hit;
  if (h.cling[i]) (h.cling[i] = 0), (h.vy[i] = 0); // (knocked off the wall)
  let dx = h.x[i] - fromX;
  let dz = h.z[i] - fromZ;
  const d = Math.hypot(dx, dz) || 1;
  dx /= d;
  dz /= d;
  const kind = h.kind[i];
  // the Shieldbearer: the shield takes hits from the front; a push knocks it aside
  if (kind === SHIELD && !(h.state[i] === STAGGERED && h.aux[i] > 0)) {
    const front = -(dx * -Math.sin(h.yaw[i]) + dz * -Math.cos(h.yaw[i])); // >0: the hit came from in front of it
    // (with level 3's guns there's no pushing: enough shots into it, or one of the gauntlet, and it's knocked aside. Or on your own you'd never get past it. h.aux under 0: how much it's had)
    if (cause === 'gun' && front > Math.cos(Math.PI / 3)) h.aux[i] = Math.min(0, h.aux[i]) - dmg;
    if (cause === 'push' || cause === 'cast' || (cause === 'gun' && h.aux[i] <= -SHIELD_GUNS) || (cause === 'pop' && front > Math.cos(Math.PI / 3))) {
      h.aux[i] = 1; // shield down
      h.state[i] = STAGGERED;
      h.t[i] = 1.5;
      h.kx[i] = dx * knock * 8;
      h.kz[i] = dz * knock * 8;
      h.aggro[i] = 1;
      events.push({ k: 'shielddown', id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i] });
      return false;
    }
    if (front > Math.cos(Math.PI / 3) && cause !== 'ido' && cause !== 'ally' && cause !== 'spent' && cause !== 'boom' && cause !== 'taxi' && cause !== 'train') {
      events.push({ k: 'clang', by, id: h.id[i], x: h.x[i], y: h.y[i] + 1.2, z: h.z[i] });
      h.aggro[i] = 1;
      return false;
    }
  }
  // the Bruiser: lights do a quarter until two heavies crack its bun; it
  // only staggers from heavies, pushes and champagne blasts
  if (kind === BRUISER) {
    if (cause === 'heavy') h.aux[i]++;
    if (cause === 'light' && h.aux[i] < 2) dmg *= 0.25;
    if (cause !== 'heavy' && cause !== 'push' && cause !== 'pop') stagger = 0;
    knock *= 0.3;
  }
  if (KINDS[kind].boss) {
    stagger = 0;
    knock = 0;
  }
  // (nothing's hurt while it comes up, and it isn't twice while it goes down)
  if (h.mass?.ph === MASS.EMERGE || (kind === FRANKEN && h.mass?.ph === MASS.DYING)) return false;
  // Shub-Dogoth: hitting it fills its gut until it pukes; it's only
  // really hurt while it's sick
  if (kind === FRANKEN && h.mass) {
    if (h.mass.ph === MASS.BRAWL) h.mass.gut += dmg;
    if (h.mass.ph !== MASS.SICK && !h.mass.alone) dmg *= 0.1;
  }
  if (by && kind === FRANKEN) (h.dealt ??= new Map()).set(by, (h.dealt.get(by) ?? 0) + Math.min(dmg, h.hp[i])); // (for the scorecard: drinks.js)
  // the Breakthrough: you can't just kill it. It swells up and goes off, and nothing stops it once it's started
  if (kind === BREAKER) {
    if (h.aux[i] === DOOMED) return false;
    if (h.hp[i] - dmg <= 0) {
      (h.doomBy ??= new Map()).set(h.id[i], by);
      h.hp[i] = 1;
      h.aux[i] = DOOMED;
      h.state[i] = WINDING;
      h.t[i] = KINDS[BREAKER].windup;
      h.kx[i] = h.kz[i] = 0;
      events.push({ k: 'puff', id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i] });
      return false;
    }
  }
  h.hp[i] -= dmg;
  h.lastHit[i] = time;
  if (kind === DUMMY) {
    // A dummy breaks at 0 (not a kill: it isn't counted) and comes back
    // where it stood DUMMY_RESPAWN s later; left alone 2 s it heals (stepHorde)
    if (h.hp[i] <= 0) {
      events.push({ k: 'kill', by, cause, kind, id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i], dx, dz });
      const home = h.homes.get(h.id[i]);
      h.homes.delete(h.id[i]);
      if (home) h.respawn.push({ left: DUMMY_RESPAWN, ...home });
      h.on[i] = 0;
      return false;
    }
    h.kx[i] = dx * knock * 4;
    h.kz[i] = dz * knock * 4;
    if (dmg > 0) events.push({ k: 'hit', by, cause, id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i], dx, dz });
    return false;
  }
  if (h.hp[i] <= 0) {
    events.push({
      k: 'kill',
      by,
      cause,
      kind,
      ...(cause === 'pop' ? { knock } : {}),
      id: h.id[i],
      x: h.x[i],
      y: h.y[i],
      z: h.z[i],
      dx,
      dz,
    });
    if (kind === FRANKEN && h.mass) {
      // (killed, but not gone: director.js die plays it out)
      h.hp[i] = 0;
      h.mass.ph = MASS.DYING;
      if (h.mass.jump) { // (in the air: down where it was going to land)
        const { to } = h.mass.jump;
        [h.x[i], h.y[i], h.z[i], h.mass.jump] = [to.x, to.y, to.z, null];
      }
      h.mass.t = 0;
      return true;
    }
    h.on[i] = 0;
    h.alive--;
    return true;
  }
  // (level 2's: once they've started on you a tap won't stop them, or two quick hits in turn would hold a whole room off)
  if (intern(kind) && cause === 'light') {
    if (h.state[i] === WINDING || h.state[i] === LEAPING) (stagger = 0), (knock *= 0.3);
    else stagger *= 0.45;
  }
  // Knockback: an exponentially decaying shove (rate 8/s) that travels `knock` metres
  h.kx[i] = dx * knock * 8;
  h.kz[i] = dz * knock * 8;
  if (stagger > 0 && h.state[i] !== CLIMBING) {
    h.state[i] = STAGGERED;
    h.t[i] = stagger;
  }
  h.aggro[i] = 1;
  if (dmg > 0) events.push({ k: 'hit', by, cause, id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i], dx, dz });
  return false;
}

// Hotdogs in front of (x, y, z) facing `yaw`, within `range` and `half` an
// angle either side, at about the same height, nearest first, at most `max`.
// For melee swings and pushes.
// The Caterer's mustard turns one hotdog (Jamal, Dec 23): it fights the others
// for player `by`, yellow all over, for `lasts` s, then keels over. One at a
// time each: a new one, and the last keels over. (Its numbers: NOT approved.)
export const TURNED = { hp: 2, hurt: 5, see: 22, draw: 4 }; // (hp, hurt: times its own; draw: m off the rest turn on it)
const CAN_TURN = [BRUISER, SHIELD, FRANK, INTERN, KNEELER]; // (the toughest first)
export function turnHotdog(h, slots, by, events, time, lasts) {
  const i = slots.filter((n) => h.on[n] && !h.side[n] && CAN_TURN.includes(h.kind[n]) && h.id[n] !== h.giant).sort((a, b) => CAN_TURN.indexOf(h.kind[a]) - CAN_TURN.indexOf(h.kind[b]))[0];
  if (i === undefined) return -1;
  for (let n = 0; n < h.used; n++) if (h.on[n] && h.side[n] === by) damageHotdog(h, n, 1e6, h.x[n], h.z[n] + 1, 0, 0, events, null, 'spent', time);
  h.side[i] = by;
  h.soak[i] = 2;
  h.pois[i] = lasts;
  h.hp[i] = KINDS[h.kind[i]].hp * TURNED.hp;
  h.tgt[i] = h.aux[i] = 0;
  h.aggro[i] = 1;
  h.state[i] = CHASING;
  h.frozen[i] = 0;
  events.push({ k: 'turned', id: h.id[i], p: by, x: h.x[i], y: h.y[i], z: h.z[i] });
  return i;
}

export function inCone(h, x, y, z, yaw, range, half, max) {
  const fx = -Math.sin(yaw);
  const fz = -Math.cos(yaw);
  const cosHalf = Math.cos(half);
  const found = [];
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.state[i] === CLIMBING || h.side[i]) continue; // (nor one that's on your side)
    const k = KINDS[h.kind[i]];
    if (h.y[i] + k.height < y + 0.2 || h.y[i] > y + 1.9) continue; // (above or below)
    const dx = h.x[i] - x;
    const dz = h.z[i] - z;
    const d = Math.hypot(dx, dz);
    if (d > range + k.radius) continue;
    if (d > 0.4 + k.radius && (dx * fx + dz * fz) / d < cosHalf) continue; // (point blank always counts)
    found.push([d, i]);
  }
  found.sort((a, b) => a[0] - b[0]);
  return found.slice(0, max).map(([, i]) => i);
}

// The first hotdog along a ray (the cork gun): slot and distance, or null.
// Each hotdog is an upright cylinder, its kind's radius and height.
export function rayHotdog(h, ox, oy, oz, dx, dy, dz, range) {
  let best = null;
  const flat = Math.hypot(dx, dz) || 1e-6;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.side[i]) continue;
    const k = KINDS[h.kind[i]];
    const px = h.x[i] - ox;
    const pz = h.z[i] - oz;
    const along = (px * dx + pz * dz) / (flat * flat); // ray parameter at closest approach
    if (along <= 0) continue;
    const cx = ox + dx * along - h.x[i];
    const cz = oz + dz * along - h.z[i];
    const r = k.radius + 0.05;
    if (cx * cx + cz * cz > r * r) continue;
    const y = oy + dy * along;
    if (y < h.y[i] || y > h.y[i] + k.height) continue;
    const dist = along * Math.hypot(dx, dy, dz);
    if (dist > range) continue;
    if (!best || dist < best.dist) best = { i, dist };
  }
  return best;
}

// --- One tick ------------------------------------------------------------------
// ctx: {
//   players: [{ id, x, y, z, down, held, yaw, air, hurt(dmg, fx, fz, kind), grab(kind, slot) }],
//   cart: { x, y, z, hurt(dmg) } or null,
//   dt, time, events, hazards (an array to push onto), rand,
//   bounds: [minX, maxX, minZ, maxZ] (hotdogs outside are dropped),
//   spawn(kind, at, aggro) (for the boss's summons),
//   slots: how many may swing at one player at once (SLOTS if it's not said); every: s between one's swings
//   calm: nobody goes for anybody yet (level 2, while Dr Quench talks); or a function of (x, z) saying so, 'still' if
//     they don't even move
//   cling: { top: (z) => m, low, x: (x) => [west, east] }, for ones that crawl on the ceiling and the walls: how high up it is, and where they are
//   racks: there are walls all over the place, so mind what's in between (level 2's second room, and the bar's tables)
//   scent: m; the rats go for the carrier, but for anybody nearer them than this (level 2's bar); bait: m from the stand, while it's on that
//   feral: what one of the Kneelers does, in level 3's last fight (feral.js)
//   split: x of a wall of glass, or none: nobody goes for anybody through it (level 2)
// }
export function stepHorde(h, ctx) {
  const { players, dt, events } = ctx;
  const fierce = Boolean(MAP.seed);
  const kinds = kindsNow();
  const slots = ctx.slots ?? SLOTS;
  const every = ctx.every ?? (fierce ? 1 : ATTACK_EVERY);
  h.clock += dt;
  h.lured = false; // (any hotdog drawn by sauce this tick: scripts/test-cartrun.mjs)
  buildGrid(h, ctx.bounds);
  const [minX, maxX, minZ, maxZ] = ctx.bounds;
  // attack slots: only so many hotdogs wind up on one player at once (the rest wait their turn)
  // (slots held per player last tick, those out of the player's view, and this tick's new ones)
  const winding = h.winding ?? new Map();
  const flanking = h.flanking ?? new Map();
  const started = new Map();
  const startedFlank = new Map();
  h.winding = new Map();
  h.flanking = new Map();
  const readable = Boolean(ctx.readable);
  // broken practice dummies come back where they stood
  for (let n = h.respawn.length - 1; n >= 0; n--) {
    const r = h.respawn[n];
    r.left -= dt;
    if (r.left > 0) continue;
    h.respawn.splice(n, 1);
    spawnHotdog(h, DUMMY, { kind: 'walk', x: r.x, y: r.y, z: r.z, spread: 0, yaw: r.yaw }, false, () => 0.5);
  }
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    const kind = h.kind[i];
    const k = kinds[kind];
    const leap = fierce ? (kind === FRANK ? LEAP : kind === PSYCHO ? FRENZY : kind === RAT ? SCURRY : null) : null; // (how it pounces, if it does)
    if (h.x[i] < minX || h.x[i] > maxX || h.z[i] < minZ || h.z[i] > maxZ || h.y[i] < -12) {
      removeHotdog(h, i);
      continue;
    }
    if (kind === DUMMY) {
      if (ctx.time - h.lastHit[i] > 2) h.hp[i] = k.hp;
      knockOnly(h, i, dt);
      continue;
    }

    if (k.own) continue; // (lords.js moves it)
    if (h.pois[i] > 0) h.pois[i] = Math.max(0, h.pois[i] - dt);
    if (h.side[i] && (h.pois[i] <= 0 || h.soak[i] !== 2)) {
      if (h.pois[i] <= 0) {
        damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, events, null, 'spent', ctx.time);
        continue;
      }
      h.side[i] = null; // (through some acid: green again, and one of them)
    }
    if (kind === FRANKEN) h.frozen[i] = 0; // (nothing freezes Shub-Dogoth: it never stops eating)
    if (kind === BREAKER && h.aux[i] === DOOMED) (h.frozen[i] = 0), (h.state[i] = WINDING);
    if(h.frozen[i]>0){
      if (h.cling[i] >= ON) letGo(h, i); // (a rat, off whoever it was hanging on to)
      h.frozen[i]=Math.max(0,h.frozen[i]-dt);
      h.state[i]=STAGGERED;
      h.t[i]=.1;
      h.kx[i]=h.kz[i]=0;
      continue;
    }
    if(h.id[i]===h.balcony) continue;
    if(h.id[i]===h.roof) {
      h.x[i]=Math.min(-67,Math.max(-109,h.x[i]));
      h.z[i]=Math.min(-33,Math.max(-43,h.z[i]));
    }
    // the target: the cart (for cart-chasers, while there is one), or the nearest standing player
    let target = null;
    let best = Infinity;
    let tid = '';
    // sauce first, in Shub-Dogoth's fight: a Frank goes for a Sauced player within
    // SAUCE_PULL, over the cart, Shub-Dogoth and everyone else
    if (ctx.sauced && kind === FRANK && h.tgt[i] !== 2 && !h.side[i]) {
      for (const p of players) {
        if (p.down || !p.sauce) continue;
        const d = Math.hypot(p.x - h.x[i], (p.y - h.y[i]) * 2, p.z - h.z[i]);
        if (d < SAUCE_PULL && d < best) {
          best = d;
          target = p;
          tid = p.id;
        }
      }
    }
    const foe = h.side[i] ? foeOf(h, i, ctx) : turncoat(h, i, ctx, k);
    if (foe) {
      target = foe;
      tid = foe.id;
    } else if (target) {
      h.lured = true; // (drawn off by sauce)
    } else if (h.tgt[i] === 3 && ctx.feed) {
      // a feeder: off to Shub-Dogoth, to be eaten
      target = ctx.feed;
      tid = 'feed';
    } else if ((h.tgt[i] === 1 || h.tgt[i] === 2) && ctx.cart) {
      target = ctx.cart;
      tid = 'cart';
      // Cling to a passing cart until pulled off, killed or staggered.
      if(kind === FRANK && h.state[i]!==STAGGERED && Math.abs(h.y[i]-target.y)<1.3 &&
          Math.hypot(h.x[i]-target.x,h.z[i]-target.z)<2.25) {
        h.tgt[i]=2;
        h.x[i]=target.x+Math.cos(i*2.4)*.86;
        h.z[i]=target.z+Math.sin(i*2.4)*.86;
        h.y[i]=target.y+.65;
        h.t[i]-=dt;
        if(h.t[i]<=0){ target.hurt(k.dmg); h.t[i]=1.6; }
        continue;
      }
      h.tgt[i]=h.state[i]===STAGGERED?0:1;
    } else {
      // (Shub-Dogoth goes for the clean ones, while there's one up; or back to
      // a mustard pool, if none of them's keeping it busy)
      const pool = kind === FRANKEN ? massPool(h, i, ctx) : null;
      if (pool) {
        target = { x: pool.x, y: pool.y, z: pool.z, pool: true };
        tid = 'pool' + Math.round(pool.x) + ',' + Math.round(pool.z);
      }
      const clean = kind === FRANKEN && players.some((p) => !p.down && !p.sauce);
      for (const p of players) {
        if (pool || p.down || (clean && p.sauce)) continue;
        if (ctx.apart && ctx.apart(p) !== ctx.apart({ x: h.x[i], z: h.z[i] })) continue; // (one of them's inside the bride)
        if (ctx.split !== undefined && p.x < ctx.split !== h.x[i] < ctx.split) continue; // (there's glass in the way)
        // (the Breakthrough: whoever's got the concoction, wherever they are)
        let d = kind === BREAKER && p.id === ctx.carrier ? 0 : Math.hypot(p.x - h.x[i], (p.y - h.y[i]) * 2, p.z - h.z[i]);
        // (the rats in the bar too, unless somebody's right by them: swarm.js)
        if (kind === RAT && ctx.scent) d = drawn(ctx, p, d);
        if (d < best) {
          best = d;
          target = p;
          tid = p.id;
        }
      }
    }
    if (target) best = Math.hypot(target.x - h.x[i], target.z - h.z[i]);
    const sameLevel = Boolean(target) && Math.abs(target.y - h.y[i]) < 1.2;
    const reachD = best - (tid === 'cart' ? 0.9 : PLAYER_RADIUS) - k.radius + 0.32;

    const run = Boolean(ctx.scent) && kind === RAT; // (the rats in the bar: ratrun.js)
    if (h.cling[i] && run) {
      if (h.cling[i] >= ON) hang(h, i, ctx);
      else scurry(h, i, target, best, dt);
      continue;
    }
    if (h.cling[i]) {
      crawlOver(h, i, ctx, k, target, best);
      continue;
    }
    // (something in the way? then it can't get at you, however near you are)
    const clear = !ctx.racks || !target || best > 6 || sees(h, i, target.x, target.y + 1.2, target.z);

    // which way to go: straight at a close target on its level, else the next step of the path
    let tx = 0;
    let tz = 0;
    let pathD = best;
    let wantClimb = 0;
    if (target && h.state[i] !== CLIMBING) {
      let gx = target.x;
      let gz = target.z;
      if (!run && !(sameLevel && best < 4 && clear)) {
        const step = nextStep(tid, h.x[i], h.y[i], h.z[i], target.x, target.y, target.z, ctx.time);
        if (step) {
          gx = step.x;
          gz = step.z;
          pathD = step.dist;
          wantClimb = step.climb;
        } else if (!sameLevel) {
          pathD = Infinity;
        }
      }
      const d = Math.hypot(gx - h.x[i], gz - h.z[i]) || 1;
      tx = (gx - h.x[i]) / d;
      tz = (gz - h.z[i]) / d;
    }

    // a Burnt Frank with somebody looking at it: not a twitch, till they look away
    if (kind === BURNT && h.state[i] !== CLIMBING) {
      if (players.some((p) => watching(p, h, i))) {
        if (h.state[i] !== STILL) events.push({ k: 'still', id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i] });
        h.state[i] = STILL;
        h.t[i] = 0.25;
      } else if (h.state[i] === STILL && (h.t[i] -= dt) <= 0) h.state[i] = CHASING;
      if (h.state[i] === STILL) {
        fall(h, i, dt);
        continue;
      }
    }

    const calm = typeof ctx.calm === 'function' ? ctx.calm(h.x[i], h.z[i]) : ctx.calm;
    if (calm && h.state[i] === CHASING) h.state[i] = SHAMBLING;
    let speed = 0;
    const lost = kind === DRUNK ? stepDrunk(h, i, ctx) : kind === KNEELER && ctx.feral && !calm ? ctx.feral(h, i, { target, tid, best, level: sameLevel, tx, tz, dt }) : null; // (feral.js)
    const special = lost ? lost[0] : stepSpecial(h, i, ctx, target, best, sameLevel, tx, tz);
    if (lost) [tx, tz] = [lost[1], lost[2]];
    if (special >= 0) {
      speed = special; // (the special decided its state and speed this tick)
    } else {
      switch (h.state[i]) {
        case CLIMBING:
          h.t[i] -= dt;
          if (h.drop[i]) h.y[i] = h.aux[i] + h.drop[i] * Math.max(0, 1 - ((DROP.fall + DROP.land * (kind === PSYCHO ? 0.3 : 1) - h.t[i]) / DROP.fall) ** 2);
          else h.y[i] = h.aux[i] - CLIMB_DEPTH * Math.max(0, h.t[i] / climbTime());
          if (h.t[i] <= 0) {
            h.y[i] = h.aux[i];
            h.aux[i] = 0;
            h.state[i] = h.aggro[i] ? CHASING : SHAMBLING;
          }
          break;
        case SHAMBLING:
          if (calm === 'still') {
            // (at the ceremony, facing the front)
            h.yaw[i] = ctx.face?.(h.x[i], h.z[i]) ?? 0;
            speed = 0;
            break;
          }
          if (calm) {
            // round and round on its own patch
            const a = h.wob[i] + h.clock * 0.28;
            [tx, tz] = [Math.sin(a), Math.cos(a)];
            speed = 0.8;
            break;
          }
          if (target && (pathD < (fierce ? 26 : SPOT) || h.aggro[i])) {
            h.state[i] = CHASING;
            // it's seen you: a shriek, and everything round it comes too
            if (fierce && !h.aggro[i] && h.clock - (h.shriekAt ?? -99) > SHRIEK.every) {
              h.shriekAt = h.clock;
              events.push({ k: 'shriek', id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i] });
              for (let j = 0; j < h.used; j++) if (h.on[j] && Math.hypot(h.x[j] - h.x[i], h.z[j] - h.z[i]) < SHRIEK.r) h.aggro[j] = 1;
            }
            h.aggro[i] = 1;
          }
          speed = fierce ? 2 : SHAMBLE;
          if (target) {
            // stagger roughly the right way, weaving
            const w = Math.sin(h.wob[i] + h.clock * 0.7) * 0.9;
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
          speed = fierce && kind === FRANK ? k.run * (0.88 + (h.wob[i] % 0.24)) : intern(kind) && crawls(h.id[i], kind) ? k.run * 1.12 : k.run; // (some quicker than others)
          h.cd[i] -= leap ? dt : 0;
          if (kind === DRESSED && wearing(h, i)) [speed, tx, tz] = steps(wearing(h, i), tx, tz, best, h.clock + h.wob[i]);
          if (kind === PSYCHO && best > 2) {
            // (all over the place, and still faster than you)
            const a = Math.sin(h.clock * 7 + h.wob[i]) * 0.7;
            [tx, tz] = [tx * Math.cos(a) - tz * Math.sin(a), tx * Math.sin(a) + tz * Math.cos(a)];
          }
          if (run && (hop(h, i, tx, tz) || pounce(h, i, target, best, ctx.poured))) {
            if (h.state[i] === WINDING) events.push({ k: 'windup', id: h.id[i], kind, leap: 1 });
            speed = 0;
            break;
          }
          if (run) speed = RUN.run;
          if (run && best > 1.3 && best < 4) {
            // (they spread out as they get to you, and come at you from all round)
            const a = ((h.wob[i] % 2) - 1) * 1.1;
            [tx, tz] = [tx * Math.cos(a) - tz * Math.sin(a), tx * Math.sin(a) + tz * Math.cos(a)];
          }
          const unseen = readable && tid !== 'cart' && outOfView(target, h.x[i], h.z[i]);
          if (
            sameLevel && clear && reachD <= k.reach && tid !== 'cart' && !target.friend &&
            ((winding.get(tid) ?? 0) + (started.get(tid) ?? 0) >= slots || (unseen && (flanking.get(tid) ?? 0) + (startedFlank.get(tid) ?? 0) >= FLANK))
          ) {
            if (readable) {
              // circle round the player at a shamble (each one its own way round), backing off if too close
              const side = h.wob[i] % 2 < 1 ? 1 : -1;
              let vx = -tz * side * SHAMBLE;
              let vz = tx * side * SHAMBLE;
              if (reachD < k.reach * 0.6) {
                vx -= tx * k.run * 0.3;
                vz -= tz * k.run * 0.3;
              }
              speed = Math.hypot(vx, vz);
              tx = vx / speed;
              tz = vz / speed;
            } else speed = reachD < k.reach * 0.6 ? -k.run * 0.3 : 0; // (wait, just out of reach)
          } else if (target.friend) {
            if (best < 1.2) speed = 0;
          } else if (sameLevel && clear && reachD <= k.reach) {
            started.set(tid, (started.get(tid) ?? 0) + 1);
            if (unseen) startedFlank.set(tid, (startedFlank.get(tid) ?? 0) + 1);
            h.state[i] = WINDING;
            h.t[i] = k.windup;
            events.push({ k: 'windup', id: h.id[i], kind });
          } else if (
            leap && !run && h.cd[i] <= 0 && sameLevel && best > leap.near && best < leap.far && typeof target.grab === 'function' && !(h.pois[i] > 0) &&
            (winding.get(tid) ?? 0) + (started.get(tid) ?? 0) < (kind === PSYCHO ? slots + 1 : 1) && h.clock - (h.leapt?.get(tid) ?? -9) > leap.apart && sees(h, i, target.x, target.y + 1, target.z)
          ) {
            // far off yet, but not too far: down into a crouch, and it jumps you
            started.set(tid, (started.get(tid) ?? 0) + 1);
            h.state[i] = WINDING;
            h.t[i] = leap.windup;
            h.aux[i] = 1;
            (h.leapt ??= new Map()).set(tid, h.clock);
            h.cd[i] = leap.every * (0.8 + (h.wob[i] % 1));
            events.push({ k: 'windup', id: h.id[i], kind, leap: 1 });
          }
          break;
        case WINDING:
          h.t[i] -= dt;
          speed = 0;
          if (leap && h.aux[i]) {
            if (h.t[i] > 0) break;
            h.aux[i] = 0;
            if (run) {
              if (target) spring(h, i, target, best);
              else h.state[i] = CHASING;
              break;
            }
            const far = Math.max(0.5, Math.min(leap.far + 1, best));
            const v = far / leap.time;
            h.state[i] = target ? LEAPING : CHASING;
            h.t[i] = leap.time;
            h.kx[i] = target ? ((target.x - h.x[i]) / (best || 1)) * v : 0;
            h.kz[i] = target ? ((target.z - h.z[i]) / (best || 1)) * v : 0;
            h.vy[i] = leap.up;
            break;
          }
          // (an Intern throws itself at you as it swings: backing off's not enough)
          if (intern(kind) && target && clear && h.t[i] < k.windup * 0.7 && best > 0.9) (speed = THROW), (tx = (target.x - h.x[i]) / best), (tz = (target.z - h.z[i]) / best);
          if (h.t[i] <= 0) {
            // the hit lands if they're still close enough (it lunges a little)
            if (target && sameLevel && clear && reachD <= k.reach + LUNGE) target.hurt(run ? RUN.bite : Math.round(k.dmg * h.hit), h.x[i], h.z[i], kind);
            h.state[i] = RECOVERING;
            h.t[i] = kind === PSYCHO ? 0.3 : Math.max(0.3, every - k.windup);
          }
          break;
        case LEAPING: {
          // (a Frank's pounce: whoever it reaches, once; then it has to pick itself up)
          h.t[i] -= dt;
          const got = !h.aux[i] && players.find((p) => !p.down && Math.abs(p.y - h.y[i]) < 1.3 && Math.hypot(p.x - h.x[i], p.z - h.z[i]) < 1);
          if (run && got && grabOn(h, i, got, players, ctx.poured)) {
            events.push({ k: 'raton', p: got.id, x: got.x, y: got.y + 1, z: got.z });
            break;
          }
          if (got) got.hurt(run ? RUN.dmg : Math.round(k.dmg * h.hit) + (leap?.extra ?? 0), h.x[i], h.z[i], kind);
          if (got || h.t[i] <= 0) {
            h.state[i] = RECOVERING;
            h.t[i] = got ? 0.5 : h.aux[i] ? 0.05 : leap?.miss ?? 1;
            h.aux[i] = 0;
            h.kx[i] *= 0.3;
            h.kz[i] *= 0.3;
          }
          break;
        }
        case RECOVERING:
          h.t[i] -= dt;
          speed = k.run * 0.15;
          if (h.t[i] <= 0) {
            h.state[i] = target ? CHASING : SHAMBLING;
            if (kind === PSYCHO && target && best < 3.2) {
              // (and off you again, sideways, to do it all over)
              const a = Math.atan2(h.x[i] - target.x, h.z[i] - target.z) + (h.wob[i] % 2 < 1 ? 1 : -1) * (0.5 + 0.5 * Math.sin(h.clock * 3 + h.wob[i]));
              h.state[i] = LEAPING;
              h.aux[i] = 1; // (this one doesn't hurt)
              h.t[i] = 0.42;
              [h.kx[i], h.kz[i], h.vy[i]] = [Math.sin(a) * 8.5, Math.cos(a) * 8.5, leap.up];
              h.cd[i] = 0.15 + (h.wob[i] % 0.5);
            }
          }
          break;
        case STAGGERED:
          h.t[i] -= dt;
          speed = 0;
          if (h.t[i] <= 0) {
            h.state[i] = CHASING;
            if (kind === SHIELD || leap) h.aux[i] = 0; // (the shield comes back up)
          }
          break;
        default:
          h.state[i] = CHASING;
      }
    }

    // face where it's going (its target while winding up or aiming)
    if (kind === FRANKEN && h.mass && (h.mass.ph === MASS.REAR || h.state[i] === WINDING || h.mass.ph === MASS.SICK)) {
      // (a lash goes where it was wound up; rearing, it turns between its two ways out)
      if (h.mass.ph === MASS.REAR) h.yaw[i] += Math.atan2(Math.sin(h.mass.face - h.yaw[i]), Math.cos(h.mass.face - h.yaw[i])) * Math.min(1, dt * 6);
    } else if (calm !== 'still' && kind !== DRUNK && target && h.state[i] !== STAGGERED && h.state[i] !== CLIMBING && h.state[i] !== LEAPING) {
      const atIt = h.state[i] === WINDING || h.state[i] === HOLDING;
      const fx = atIt ? target.x - h.x[i] : tx;
      const fz = atIt ? target.z - h.z[i] : tz;
      const want = Math.atan2(-fx, -fz);
      const diff = Math.atan2(Math.sin(want - h.yaw[i]), Math.cos(want - h.yaw[i]));
      h.yaw[i] += diff * Math.min(1, dt * (kind === BOSS ? 4 : 10));
    }

    // move: own speed plus decaying knockback
    if (h.state[i] === CLIMBING || !h.on[i]) continue;
    if (kind === FRANKEN && h.state[i] === LEAPING) continue; // (specials.js leap moves it, over anything)
    // (a slot is held from the wind-up through the recovery)
    const swinging = kind !== DRUNK && h.state[i] === WINDING || (h.state[i] === RECOVERING && !KINDS[kind].special && kind !== BOSS);
    if (swinging && tid && tid !== 'cart' && !(run && h.aux[i])) {
      h.winding.set(tid, (h.winding.get(tid) ?? 0) + 1);
      if (readable && h.state[i] === WINDING && outOfView(target, h.x[i], h.z[i])) h.flanking.set(tid, (h.flanking.get(tid) ?? 0) + 1);
    }
    // in a crowd, ease off by as much as the crowd shoved it back last tick,
    // rather than walk into the hotdog ahead and be pushed out again every
    // tick (a crowd that shook back and forth 15 times a second)
    if (speed > 0 && (h.state[i] === CHASING || h.state[i] === SHAMBLING)) {
      const back = Math.max(0, -(h.px[i] * tx + h.pz[i] * tz)) / dt;
      h.pr[i] += (back - h.pr[i]) * CROWD;
      speed = Math.max(0, speed - h.pr[i]);
    } else h.pr[i] = 0;
    let mx = tx * speed + h.kx[i];
    let mz = tz * speed + h.kz[i];
    if (h.state[i] === LEAPING) {
      mx = h.kx[i];
      mz = h.kz[i];
    } else {
      const decay = Math.exp(-8 * dt);
      h.kx[i] *= decay;
      h.kz[i] *= decay;
    }
    h.x[i] += mx * dt;
    h.z[i] += mz * dt;
    fall(h, i, dt);
    if (run) duck(h, i);
    collide(h, i, (wantClimb > 0.5 || h.state[i] === CHASING) && kind !== WIENER ? 1.3 : 0.5);
  }

  separate(h, players);
  if (ctx.scent) for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === RAT) pen(h, i);
}

// Along the ceiling, or a wall, till it's over whoever it's after (or level with them): then it lets go, and comes down on them
function crawlOver(h, i, ctx, k, target, best) {
  const { dt, cling } = ctx;
  const on = h.cling[i];
  h.state[i] = CHASING;
  // (in a corridor: it waits up there, till there's somebody to come down on)
  if (ctx.racks && (!target || best > 7 || !clearLine(h.x[i], h.y[i] - 0.3, h.z[i], target.x, target.y + 1.2, target.z))) return;
  h.t[i] -= dt;
  const speed = k.run * 0.8;
  const [west, east] = cling.x(h.x[i]);
  let near = h.t[i] <= 0;
  if (target) {
    const dx = target.x - h.x[i];
    const dz = target.z - h.z[i];
    let want = h.yaw[i];
    if (on === 1) {
      const d = best || 1;
      const s = Math.min(speed, d * 4);
      h.x[i] += (dx / d) * s * dt;
      h.z[i] += (dz / d) * s * dt;
      want = Math.atan2(-dx, -dz);
      near ||= best < 0.7 + (h.wob[i] % 1.6);
    } else {
      h.z[i] += Math.sign(dz) * Math.min(speed, Math.abs(dz) * 5) * dt;
      want = dz > 0 ? Math.PI : 0;
      near ||= Math.abs(dz) < 0.6 + (h.wob[i] % 1.4);
    }
    h.yaw[i] += Math.atan2(Math.sin(want - h.yaw[i]), Math.cos(want - h.yaw[i])) * Math.min(1, dt * 9);
  }
  // (a wall: it comes down it to about head height, up and down as it goes)
  const y = on === 1 ? cling.top(h.z[i]) : cling.low + 0.35 * Math.sin(h.clock * 2 + h.wob[i]);
  h.y[i] += Math.max(-3.5 * dt, Math.min(3.5 * dt, y - h.y[i]));
  if (on > 1) h.x[i] = on === 2 ? west : east;
  else h.x[i] = Math.min(east - 0.4, Math.max(west + 0.4, h.x[i]));
  if (!near) return;
  h.cling[i] = 0;
  if (on > 1) h.x[i] += on === 2 ? k.radius + 0.1 : -k.radius - 0.1;
  const floor = groundUnder(h.x[i], h.z[i], h.y[i], k.radius * 0.6);
  h.drop[i] = Math.max(0.05, h.y[i] - floor);
  h.aux[i] = floor;
  h.state[i] = CLIMBING;
  h.t[i] = DROP.fall + DROP.land * (h.kind[i] === PSYCHO ? 0.3 : 1);
}

// Has player p got hotdog i in sight (on screen, near enough, nothing in the way)?
function watching(p, h, i) {
  const d = Math.hypot(h.x[i] - p.x, h.z[i] - p.z);
  if (p.down || d > 34 || (d > 0.8 && outOfView(p, h.x[i], h.z[i]))) return false;
  return clearLine(p.x, p.y + 1.6, p.z, h.x[i], h.y[i] + 1.7, h.z[i]) || clearLine(p.x, p.y + 1.6, p.z, h.x[i], h.y[i] + 0.9, h.z[i]);
}

// Who a turned hotdog goes for: the nearest of the others; with none about, it
// keeps by whoever turned it
function foeOf(h, i, ctx) {
  let j = -1;
  let near = TURNED.see;
  for (let n = 0; n < h.used; n++) {
    if (n === i || !h.on[n] || h.side[n] || h.state[n] === CLIMBING || h.kind[n] === DUMMY || h.kind[n] === FRANKEN) continue;
    const d = Math.hypot(h.x[n] - h.x[i], (h.y[n] - h.y[i]) * 2, h.z[n] - h.z[i]);
    if (d < near) [near, j] = [d, n];
  }
  const by = ctx.players.find((p) => p.id === h.side[i]);
  const id = 'turned:' + h.side[i];
  if (j < 0) return by ? { id, x: by.x + 1.6, y: by.y, z: by.z + 1, hurt: () => false, friend: true } : null;
  return {
    id, x: h.x[j], y: h.y[j], z: h.z[j],
    hurt: (dmg, fx, fz) => {
      if (h.on[j]) damageHotdog(h, j, dmg * TURNED.hurt, fx, fz, 0.5, 0.6, ctx.events, by?.id ?? null, 'ally', ctx.time);
      return true;
    },
  };
}
// And the others turn on it, when it's nearer than anyone else to hit
function turncoat(h, i, ctx, k) {
  if (k.boss || k.special || h.tgt[i]) return null;
  for (let n = 0; n < h.used; n++) {
    if (!h.on[n] || !h.side[n] || Math.abs(h.y[n] - h.y[i]) > 1.2) continue;
    const d = Math.hypot(h.x[n] - h.x[i], h.z[n] - h.z[i]);
    if (d > TURNED.draw || ctx.players.some((p) => !p.down && Math.hypot(p.x - h.x[i], p.z - h.z[i]) < d)) continue;
    return { id: 'turncoat' + n, x: h.x[n], y: h.y[n], z: h.z[n], hurt: (dmg, fx, fz) => { if (h.on[n]) damageHotdog(h, n, dmg, fx, fz, 0, 0, ctx.events, null, 'ally', ctx.time); return true; } };
  }
  return null;
}

// Is (x, z) outside where player p is looking? (the readable-horde test)
function outOfView(p, x, z) {
  const dx = x - p.x;
  const dz = z - p.z;
  const d = Math.hypot(dx, dz) || 1;
  return (dx * -Math.sin(p.yaw) + dz * -Math.cos(p.yaw)) / d < VIEW;
}

// Dummies: knockback, nothing else. A dummy rocks at most DUMMY_SLIDE from
// where it stands, so a run of hits can't shove it into a wall (out of reach)
// or out of the apartment before it breaks.
const DUMMY_SLIDE = 0.4;
function knockOnly(h, i, dt) {
  const decay = Math.exp(-8 * dt);
  h.x[i] += h.kx[i] * dt;
  h.z[i] += h.kz[i] * dt;
  h.kx[i] *= decay;
  h.kz[i] *= decay;
  const home = h.homes.get(h.id[i]);
  if (!home) return;
  const dx = h.x[i] - home.x;
  const dz = h.z[i] - home.z;
  const d = Math.hypot(dx, dz);
  if (d > DUMMY_SLIDE) {
    h.x[i] = home.x + (dx / d) * DUMMY_SLIDE;
    h.z[i] = home.z + (dz / d) * DUMMY_SLIDE;
  }
}

// Gravity, and stepping up onto anything up to half a metre
function fall(h, i, dt) {
  const r = KINDS[h.kind[i]].radius * 0.6;
  const g = groundUnder(h.x[i], h.z[i], h.y[i] + 0.55, r);
  if (g >= h.y[i] - 0.02 && !(h.vy[i] > 0 && h.state[i] === LEAPING && (h.kind[i] === FRANK || h.kind[i] === PSYCHO || h.kind[i] === RAT))) {
    h.y[i] = g;
    h.vy[i] = 0;
  } else {
    h.vy[i] -= GRAVITY * dt;
    h.y[i] = Math.max(g, h.y[i] + h.vy[i] * dt);
    if (h.y[i] === g) h.vy[i] = 0;
  }
}

// --- Crowding -------------------------------------------------------------------
const CELL = 1.5;

function buildGrid(h, bounds) {
  const [minX, maxX, minZ, maxZ] = bounds;
  const gx = Math.ceil((maxX - minX) / CELL) + 2;
  const gz = Math.ceil((maxZ - minZ) / CELL) + 2;
  if (!h.grid || h.grid.minX !== minX || h.grid.minZ !== minZ || h.grid.gx !== gx || h.grid.gz !== gz) {
    h.grid = { minX, minZ, gx, gz, head: new Int16Array(gx * gz), next: new Int16Array(CAP) };
  }
  const { head, next } = h.grid;
  head.fill(-1);
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    const c = cellOf(h.grid, h.x[i], h.z[i]);
    next[i] = head[c];
    head[c] = i;
  }
}
function cellOf(g, x, z) {
  const cx = Math.min(g.gx - 1, Math.max(0, Math.floor((x - g.minX) / CELL) + 1));
  const cz = Math.min(g.gz - 1, Math.max(0, Math.floor((z - g.minZ) / CELL) + 1));
  return cz * g.gx + cx;
}

// Push overlapping hotdogs apart (on the same level), and out of players
function separate(h, players) {
  const g = h.grid;
  const { head, next } = g;
  // (what each one is shoved this tick, for easing off next tick)
  const sx = h.x.slice(0, h.used);
  const sz = h.z.slice(0, h.used);
  const still = (i) => h.frozen[i] > 0 || h.kind[i] === DUMMY || KINDS[h.kind[i]].boss; // (the crowd doesn't shove a boss about)
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.state[i] === CLIMBING || h.cling[i]) continue;
    const ri = KINDS[h.kind[i]].radius;
    const cx = Math.min(g.gx - 1, Math.max(0, Math.floor((h.x[i] - g.minX) / CELL) + 1));
    const cz = Math.min(g.gz - 1, Math.max(0, Math.floor((h.z[i] - g.minZ) / CELL) + 1));
    for (let gz = cz - 1; gz <= cz + 1; gz++) {
      if (gz < 0 || gz >= g.gz) continue;
      for (let gx = cx - 1; gx <= cx + 1; gx++) {
        if (gx < 0 || gx >= g.gx) continue;
        for (let j = head[gz * g.gx + gx]; j !== -1; j = next[j]) {
          if (j <= i || h.state[j] === CLIMBING || h.cling[j] || Math.abs(h.y[j] - h.y[i]) > 1) continue;
          const min = ri + KINDS[h.kind[j]].radius;
          const dx = h.x[j] - h.x[i];
          const dz = h.z[j] - h.z[i];
          const d2 = dx * dx + dz * dz;
          if (d2 >= min * min) continue;
          const d = Math.sqrt(d2) || 0.01;
          const push = (min - d) * 0.35;
          const ux = d2 ? dx / d : Math.cos(i);
          const uz = d2 ? dz / d : Math.sin(i);
          // (the boss and dummies don't get shoved)
          const wi = still(i) ? 0 : still(j) ? 2 : 1;
          const wj = still(j) ? 0 : still(i) ? 2 : 1;
          h.x[i] -= ux * push * wi;
          h.z[i] -= uz * push * wi;
          h.x[j] += ux * push * wj;
          h.z[j] += uz * push * wj;
        }
      }
    }
    if (still(i)) continue;
    for (const p of players) {
      if (p.down || Math.abs(p.y - h.y[i]) > 1.2) continue;
      const dx = h.x[i] - p.x;
      const dz = h.z[i] - p.z;
      const d = Math.hypot(dx, dz);
      const keep = ri + PLAYER_RADIUS + (h.maul && h.kind[i] === KNEELER ? 0.5 : 0); // (feral.js: at arm's length, or you're looking at the inside of its head)
      if (d < keep && d > 1e-4) {
        h.x[i] = p.x + (dx / d) * keep;
        h.z[i] = p.z + (dz / d) * keep;
      }
    }
  }
  for (let i = 0; i < h.used; i++) {
    h.px[i] = h.x[i] - sx[i];
    h.pz[i] = h.z[i] - sz[i];
  }
}

// Keep a hotdog out of walls (circle against boxes at its height). A ledge
// up to `climb` m that it runs into, it climbs.
const touching = [];
function collide(h, i, climb) {
  const k = KINDS[h.kind[i]];
  const r = k.radius;
  const y = h.y[i];
  touching.length = 0;
  eachBox(h.x[i] - r, h.z[i] - r, h.x[i] + r, h.z[i] + r, (b) => {
    if (b.people) return false;
    if (b.max.y <= y + 0.5 || b.min.y >= y + Math.min(k.height, 1.7)) return false;
    touching.push(b);
    return false;
  });
  for (const b of touching) {
    const x = h.x[i];
    const z = h.z[i];
    if (x + r <= b.min.x || x - r >= b.max.x || z + r <= b.min.z || z - r >= b.max.z) continue;
    // a ledge it can get up: climb onto it (if there's room up there)
    if (b.max.y - y <= climb && h.state[i] !== STAGGERED && roomAbove(b, x, z, r)) {
      h.y[i] = b.max.y;
      h.vy[i] = 0;
      continue;
    }
    const nx = Math.min(Math.max(x, b.min.x), b.max.x);
    const nz = Math.min(Math.max(z, b.min.z), b.max.z);
    const dx = x - nx;
    const dz = z - nz;
    const d = Math.hypot(dx, dz);
    if (d >= r) continue;
    if (d > 1e-5) {
      h.x[i] = nx + (dx / d) * r;
      h.z[i] = nz + (dz / d) * r;
    } else {
      // centre inside the box: out the nearest side
      const opts = [[b.min.x - r - x, 0], [b.max.x + r - x, 0], [0, b.min.z - r - z], [0, b.max.z + r - z]];
      opts.sort((a, c) => Math.abs(a[0] + a[1]) - Math.abs(c[0] + c[1]));
      h.x[i] += opts[0][0];
      h.z[i] += opts[0][1];
    }
  }
}

// Is there headroom on top of box b where a hotdog would climb onto it?
function roomAbove(b, x, z, r) {
  const top = b.max.y;
  let ok = true;
  const cx = Math.min(Math.max(x, b.min.x), b.max.x);
  const cz = Math.min(Math.max(z, b.min.z), b.max.z);
  eachBox(cx - r * 0.5, cz - r * 0.5, cx + r * 0.5, cz + r * 0.5, (o) => {
    if (o.people) return false;
    if (o !== b && o.max.y > top + 0.5 && o.min.y < top + 1.6) {
      ok = false;
      return true;
    }
    return false;
  });
  return ok;
}

// Can hotdog i see the point? (for specials: the lasso, the wiener dog)
export function sees(h, i, x, y, z) {
  return clearLine(h.x[i], h.y[i] + 1.5, h.z[i], x, y, z);
}

// --- Snapshots -----------------------------------------------------------------
// The horde as one entity: per hotdog [id, kind, x, z, y, yaw, state], with
// positions in cm and yaw in hundredths of a radian, as small integers.
export const PACKED = 7;
export const CLUNG = 48; // (added on top of that: times what it's crawling along, h.cling)
export const POISONED = 16; // (added to the state: once for green, twice for yellow)
export function packHorde(h) {
  const out = new Array(h.used * PACKED);
  let n = 0;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    out[n++] = h.id[i];
    out[n++] = h.kind[i];
    out[n++] = Math.round(h.x[i] * 100);
    out[n++] = Math.round(h.z[i] * 100);
    out[n++] = Math.round(h.y[i] * 100);
    out[n++] = Math.round(h.yaw[i] * 100);
    out[n++] = (h.frozen[i]>0 ? FROZEN : h.state[i]) + (h.pois[i] > 0 ? POISONED * h.soak[i] : 0) + CLUNG * h.cling[i];
  }
  out.length = n;
  return out;
}
