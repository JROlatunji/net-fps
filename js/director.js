import { HEAP } from './names.js';
import { jobs, tierCount } from './team.js';
// The director (no three.js): runs Level 1's stages in order, decides what
// spawns where and when, moves the cart and the taxis, fires Grace's lines
// and the Cheers breaks, opens and shuts the safe rooms' doors, and sets
// checkpoints. sim.js calls stepDirector once
// per world tick and onEvent for every event; the director writes only into
// the world (gates, cart, taxis, horde, events, and a few flags sim.js acts
// on: teleport, fail).
//
// Pacing (approved, PROGRESS.md): 15 alive between peaks; a peak of about 60
// from 2–3 directions; 20–40 s lulls; 2–3 minute cycles; one special at a
// time (two at a peak); one elite a peak from the subway on.
//
// Safe rooms (level1.js ROOMS): a section starts in one with nothing alive
// (d.wait); it starts for real when anyone standing steps out. After an
// objective, 'regroup' sends everyone to the next one; when everyone
// standing is inside, its door shuts, the horde outside is cleared and the
// next section waits there. The intro is played: everyone walks out to the
// regular cart guy's cart, somebody takes the handle (that's when the barriers
// go), and 5 m up the street the hotdogs come out of him (spill.js).
//
// The cart run (Jamal's design, Dec 21): someone holds E at the cart's
// handle to push it and can't swing while they do. Sauce stands along the
// block (level1.js STANDS) are its safe houses and checkpoints: rolling the
// cart under one douses its pusher in that stand's sauce, and they can't push
// again. Up to 5 players, half the party, rounded up, ends up Sauced; from 6,
// two thirds. (The cart's mustard was cut: the Groom, Dec 22.) At the gate Shub-Dogoth waits, and from there on sauce
// draws Franks (horde.js). The clean hit it until it pukes and floods its corner,
// the Sauced drag hotdogs through the flood and feed it the green ones, and
// everyone hits it while it's sick (specials.js franken). Then the laundromat,
// where the sauce washes off.

import {
  BLOCK_CART,
  BOSS_START,
  CART,
  CART_RUN,
  FRANKEN_START,
  STANDS,
  CHECKPOINTS,
  CORNERS,
  CROSSWALK,
  DUMMIES,
  ROOF_WAVES,
  ROOMS,
  NORTH_END,
  SPAWNS,
  STAGES,
  TAXI,
  TEST_SPOT,
  LANES,
  MAP,
  CITY,
  ROUTE,
  alongRoute,
  onRoute,
  routeAt,
  cartSteer,
  TRAIN,
  METRO, aboard, metroSpot,
} from './level1.js';
import { KIT } from './combat.js';
import {
  BOMBER, BOSS, BRUISER, BURNT, CHASING, DUMMY, FRANK, FRANKEN, INTERN, KINDS, LASSO, MASS, SHIELD, WIENER,
  clearHorde, damageHotdog, removeHotdog, spawnHotdog, ROBOT,
} from './horde.js';
import { FRANKEN_MOVES, enough, newMass, resetSpecials } from './specials.js';
import { DRINKING, drink } from './drinks.js';
import { RIGHT_NOW, lineTime, saysHotdog } from './grace.js';
import { clearLine, eachBox, solidAt } from './geo.js';
import { PRACTICE, REHEARSAL_CP, CAR as LAB_CAR, DOORS as LAB_DOORS, FRONT as LAB_FRONT, UP as LAB_UP, WANDER, wanderers, WARD_CP, sideOf } from './level2.js';
import { enterChem, packChem, stepChem } from './chem.js';
import { showing } from './barcut.js';
import { WATCHING, enterBride, packBride, stepBride } from './bride.js';
import { SPILL, guySpot, ringSize, stepSpill } from './spill.js';
import { DRESSING, GUNS } from './guns.js';
import { A as RUSHED, AMBUSH_NOISES, AMBUSH_SAYS, DRESS_SAYS } from './ambush.js';
import { NEAR, NEAR_NOISES, NEAR_SAYS, OPEN, OPEN_NOISES, OPEN_SAYS } from './level3.js';
import { enterLeaps, packLeaps, stepLeaps } from './leapsrun.js';
import { carrier, quickest } from './leapstimes.js';
import { FIVE, STORY as DECK_STORY } from './deckplan.js';
import { deckCp, deckEvent, enterDecks, packDecks, stepDecks } from './decks.js';
import { enterHive, packHive, stepHive } from './beehive.js';
import { DOWN } from './beehiveplan.js';
import { enterWard, packWard, sortTeams, stepWard, wakeWard } from './ward.js';

// the walk-up's front wall is at z 44.15: out of the building is north of this
const OUT_FRONT = 44.0;
const STRAGGLERS = 15; // s the intro waits for the rest once half the party's at the cart (Claude's number, NOT approved)
const WALK1_READ = 2.6; // s "There he is" stays up before the intro starts
const CP_OF = { start: 0, block: 1, breaker: 2, canal: 3, subway: 4, hold: 5, ferry: 6, island: 7, boss: 8, franken: 9, lab: 10, ward: 11, chem: 19, bride: 20, space: 23, leaps: 24, ambush: 25, nearly: 25, decks: 25, descent: 28, beehive: 29 };
// the safe room each section starts in (the block's only after a wipe: the first time, it starts at the cart)
const ROOM_OF = { start: 0, block: 1, canal: 2, subway: 3, ferry: 4, island: 5 };
// the walk-up's front door stays open while you're out on the block
const FRONT_OPEN = new Set(['walkup', 'intro', 'stroll', 'spill', 'block', 'franken', 'breaker']);
const STAIRS_SHUT = new Set(['start', 'walkup', 'intro', 'stroll', 'spill']);
const GATES = {
  start: [1, 1, 1, 0], intro: [1, 1, 1, 0], walkup: [1, 1, 1, 0], stroll: [1, 1, 1, 0], spill: [0, 1, 1, 0],
  block: [0, 0, 1, 0], franken: [0, 1, 1, 0], leave: [0, 0, 1, 0], demo: [0, 0, 1, 0], breaker: [0, 0, 1, 0], canal: [0, 0, 1, 0],
  subway: [0, 0, 0, 0], hold: [0, 0, 0, 0], train: [0, 0, 0, 1],
  ferry: [0, 0, 0, 1], island: [0, 0, 0, 1], boss: [0, 0, 0, 1], done: [0, 0, 0, 1],
  lab: [0, 0, 0, 0], ward: [0, 0, 0, 0], chem: [0, 0, 0, 0], bride: [0, 0, 0, 0], space: [0, 0, 0, 0], descent: [0, 0, 0, 0], beehive: [0, 0, 0, 0], leaps: [0, 0, 0, 0], ambush: [0, 0, 0, 0], nearly: [0, 0, 0, 0], decks: [0, 0, 0, 0],
};
const SPECIALS = {
  block: [BOMBER, WIENER], breaker: [BOMBER, WIENER],
  // (the Mustard Sniper's turns went to the Link Lasso on Dec 19, the Groom's
  // call: "Sniper swapped for lasso and the lasso does lasso")
  canal: [BOMBER, WIENER, LASSO, LASSO], subway: [BOMBER, WIENER, LASSO], hold: [BOMBER, WIENER, LASSO],
  train: [WIENER, LASSO], ferry: [BOMBER, WIENER, LASSO, LASSO], island: [BOMBER, WIENER, LASSO],
};
// Where a quarter of the generic horde are heavies. These were Foot-longs until
// Dec 19, when the Groom replaced them with Bratwurst Bruisers ("Footlongs can be
// replaced with bruisers": the Wedding Roster has no Foot-long model).
const HEAVIES = new Set(['block', 'breaker', 'canal', 'subway', 'hold', 'train', 'ferry', 'island', 'boss']);
const SHIELDS = new Set(['canal', 'subway', 'hold', 'train', 'ferry', 'island']);
const ELITES = new Set(['subway', 'hold', 'train', 'ferry', 'island']);
// generic horde sizes: between peaks, at a peak, in a lull
const SIZE = {
  block: [15, 60, 6], breaker: [15, 60, 6], canal: [15, 60, 6],
  subway: [12, 40, 5], hold: [25, 60, 10], train: [10, 25, 5], ferry: [15, 60, 6], island: [10, 30, 4],
};
// The random city's: more of them, and hardly a breather. Things burst out of
// what's parked along the way as you pass, and Burnt Franks stalk you.
const CITY_SIZE = [16, 60, 8];
const CITY_SPECIALS = [BOMBER, WIENER, LASSO, WIENER];
const AMBUSH = { share: 0.5, rattle: 16, spring: 10.6, apart: 10, n: 3 }; // (share of the wrecks and manholes with some in; m off they rattle, and burst; s apart; how many for four players)
const STALK = { first: 26, every: 24 }; // s
// (wiped out at the same checkpoint again: a sixth fewer of them each time, down to half)
const mercy = (w) => (MAP.seed && w.dir.stage === 'block' ? Math.max(0.5, 1 - 0.17 * (w.run?.tries ?? 0)) : 1);
// fewer hotdogs for a smaller party (by players in the game)
const PARTY = [0.5, 0.5, 0.7, 0.85, 1, 1.1, 1.2];
export const party = (world) => PARTY[world.players.size] ?? world.players.size / 5;
const CHEERS = 10; // s
const CART_SHARE = 0.35; // of spawns that go for the cart (0.2 till Dec 23: the cake was hardly touched. NOT approved)
const HANDLE = 1.5; // m behind the cart's middle (down the street): where its pusher stands
const LEAN = 0.25; // rad: how far the cart turns into the way it's steered
const SWING = 2.6; // rad/s the cart comes round a corner, its pusher with it
const CART_HONK = 30; // m off a cab honks at a cart in its way: about 3 s, time to get it clear (NOT approved)
const CAB_HIT = 430; // the cake's health a cab takes when it hits the cart: three pieces, a tier and the couple
const REACH = 2.6; // m from the cart's middle you can take the handle from
const SAUCE_STOP = 0.8; // s the cart blowing up on its pusher stops them in their tracks (so they see it)
const STAND_BREAK = 4; // s with nobody new after the cart reaches a stand
const FEED = { rate: 0.9, alive: 7 }; // the hotdogs that run to feed Shub-Dogoth (a second; at once), for each clean player
const FRANKEN_HP = 1250; // for each player: about three goes at it while it's sick (Claude's number, NOT approved)

// The sauce checkpoints for a party of n: [{ slot (STANDS), s (m along the run) }]
// (Solo is parked, Jamal, Dec 21: it isn't meant for one player. Alone, there
// are no stands, and nothing comes to feed Shub-Dogoth, so it can still
// be played through. Bot teammates are for trying the real thing.)
export function saucePlan(n) {
  const S = n < 2 ? 0 : n < 6 ? Math.ceil(n / 2) : 2 * Math.floor(n / 3);
  const plan = [];
  for (let j = 1; j <= S; j++) {
    const slot = Math.max(0, Math.min(9, Math.round((10 * j) / S) - 1));
    plan.push({ slot, s: STANDS[slot].s });
  }
  return plan;
}
const newRun = (world) => ({ n: world.players.size, plan: saucePlan(world.players.size), at: 0, next: 0, stand: -1 });
// the stands this party uses are up; but Shub-Dogoth takes the roof off the
// last one as it comes up through it, and its corner's kept clear of the two before
const SMASHED = 7;
const fought = (world) => {
  const m = world.horde.mass;
  return ['leave', 'demo'].includes(world.dir.stage) || (world.dir.stage === 'franken' && !(m?.ph === MASS.EMERGE && m.t < EMERGE.peek + 0.3));
};
function standGates(world) {
  const run = world.run;
  for (const { k } of STANDS) {
    world.gates['stand' + k] = run?.plan.some((q) => q.slot === k) && !(k >= SMASHED && fought(world)) ? 1 : 0;
  }
}
// behind the cart, where a restart puts everyone (and its pusher stands)
const behind = (c, by) => ({ x: c.x + Math.sin(c.head ?? 0) * by, y: 0, z: c.z + Math.cos(c.head ?? 0) * by, yaw: c.head ?? 0 });

export function createDirector(world, { startCp = -1, test = 0 } = {}) {
  const d = {
    stage: 'start',
    t: 0,
    section: 0,
    timer: -1,
    progress: -1,
    cheers: 0,
    fade: 0,
    title: '',
    esb: 0,
    said: new Set(),
    told: new Set(),
    lastSay: {},
    lines: [], // what Grace is waiting to say (talk)
    phase: 'steady',
    phaseT: 0,
    cycleN: 0,
    queue: [],
    acc: 0,
    specialT: 12,
    rushT: 0,
    eliteDue: false,
    shieldDue: false,
    done: false,
    lastJay: -99,
    taxiT: 2,
    taxiLane: 0,
    bossId: 0,
    next: null,
    nextT: 0,
    teleport: -1,
    test,
    wait: -1,
    left: -1,
    room: -1,
    from: null,
    after: null,
  };
  world.dir = d;
  for (const r of ROOMS) world.gates[r.gate] = 1;
  if (test) {
    enter(world, 'block', { quiet: true });
    d.teleport = TEST_SPOT;
  } else if (startCp >= 0) {
    d.hall = CHECKPOINTS[startCp].room ?? 0; // (level 2: which of Quarantine's rooms)
    d.finale = Boolean(CHECKPOINTS[startCp].finale);
    d.tier = CHECKPOINTS[startCp].tier ?? 0; // (level 3's last fight: which of its three it starts on)
    enter(world, CHECKPOINTS[startCp].first ?? CHECKPOINTS[startCp].stage, { restart: true }); // (first: a scene before it, that you don't get again after a wipe)
    d.teleport = startCp;
  } else {
    enter(world, 'start');
  }
  return d;
}

// Back to a checkpoint (a wipe, or a failed objective): sim.js has moved the players
export function restartDirector(world, cp) {
  enter(world, CHECKPOINTS[cp].stage, { restart: true });
}

// What somebody says goes out as an event for everyone. Grace is on one phone
// line, so it's one thing at a time: what can't wait cuts in (grace.js
// RIGHT_NOW), the rest waits its turn in d.lines, and is only said if it's
// still true by then (STILL) and not long after (`fresh` s). One that's cut
// off or goes stale unsaid can come up again: `undo` forgets it was ever said.
const speak = (world, l) => {
  const d = world.dir;
  if (d.stage === 'decks' && !DECK_STORY) return; // (deckplan.js: nobody says anything in there, for now)
  world.events.push({ k: 'say', id: l.id, ...(l.side !== undefined ? { side: l.side } : {}), ...(l.to !== undefined ? { to: l.to } : {}), ...(RIGHT_NOW.has(l.id) || l.cut ? { cut: 1 } : {}) });
  if (l.also) world.events.push({ k: 'say', id: l.also }), (d.lastSay[l.also] = world.time); // (the same moment, to everybody it isn't for: game.js)
  d.lastSay[l.id] = world.time;
  d.talking = l;
  d.talkFrom = world.time;
  d.talkTill = world.time + Math.max(lineTime(l.id), l.also ? lineTime(l.also) : 0);
  if (saysHotdog(l.id)) drink(world, null, 'sip', 'hotdog');
};
const talking = (world) => world.time < (world.dir.talkTill ?? 0) || world.dir.lines.length > 0;
const say = (world, id, undo = null) => {
  const d = world.dir;
  const l = { id, undo, at: world.time, stage: d.stage };
  if (d.lines.some((o) => o.id === id)) return;
  if (STILL[id] && !STILL[id](world, l)) return void undo?.(); // (not so any more, or not yet)
  if (RIGHT_NOW.has(id)) {
    // (what she was halfway through explaining, she comes back to)
    const was = d.talking;
    if (was && was.undo && STILL[was.id] && world.time < d.talkTill - 1) d.lines.unshift({ ...was, at: world.time });
    return speak(world, l);
  }
  // (the concoction can be talked over, unless it's its last words: goochat.js. And so can Grace, when it's only to whoever keeps falling: teases.js)
  if (!talking(world) || (!d.lines.length && ((/^goo(?!End)/.test(d.talking?.id) && !/^goo/.test(id)) || d.talking?.to !== undefined))) return speak(world, { ...l, cut: world.time < (d.talkTill ?? 0) });
  // (what matters now goes ahead of what's only a remark: bride.js stopped)
  const n = d.lines.findIndex((o) => o.idle);
  d.lines.splice(n < 0 ? d.lines.length : n, 0, l);
};
// Each tick: the next thing waiting, once she's free
function talk(world) {
  const d = world.dir;
  const stale = (l) => l.stage !== d.stage || world.time - l.at > (l.keep ?? (STILL[l.id] ? 25 : 4)) || (STILL[l.id] && !STILL[l.id](world, l));
  d.lines = d.lines.filter((l) => {
    if (!stale(l)) return true;
    l.undo?.();
    return false;
  });
  if (world.time < (d.talkTill ?? 0) + 0.3 || !d.lines.length) return;
  speak(world, d.lines.shift());
}
// (the bride's magnet has got everybody: there's still his answer to come, while you're all on the floor. sim.js)
export const lastWords = (world) => quenched(world) && talk(world);
const alive = (world, kind) => {
  const h = world.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === kind) return true;
  return false;
};
const soaked = (world, what) => {
  const h = world.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.pois[i] > 0 && h.soak[i] === what) return true;
  return false;
};
const pooled = (world, k) => world.hazards.some((z) => z.k === k && !z.plain && (z.flood || k === 'mustard') && z.t > 1);
const phased = (...list) => (w) => list.includes(w.horde.mass?.ph);
// Is what a waiting line says still so? (None here: it's a remark, worth
// saying for 4 s and not after.)
const odd = (w) => Math.abs((w.dir.lock?.[0] ?? 0) - (w.dir.lock?.[1] ?? 0)) > 1; // (level 2's airlocks: more on one side)
const upTop = (w) => ![...w.players.values()].some((p) => p.m.y < -1); // (nobody's on the subway stairs)
const guessing = (w) => !['out', 'pit'].includes(w.dir.q?.act); // (level 2: till you've answered him)
const throwing = (w) => Boolean(w.dir.c?.mag?.list.length); // (the bride's got something in the air: fling.js)
const tabled = (w, l) => ['mix', 'ready'].includes(w.dir.c?.act) && w.dir.c.poured === ({ tab5: 2, tab7: 2, tab3: 3, tab4: 3 }[l.id] ?? 1);
const inHer = (w) => w.dir.c?.act === 'belly'; // (the bride: somebody's in there, and nobody's made the punch yet)
const brewing = (w) => ['ready', 'held', 'fly', 'floor'].includes(w.dir.c?.act) && w.dir.c.walls > 0; // (and it's made, with pews in the way)
const after = (id) => (w) => w.dir.lines.some((l) => l.id === id) || w.time - (w.dir.lastSay[id] ?? -99) < 12; // (an answer: nothing without what it answers)
const INSIDE = new Set(['ward', 'chem', 'bride']); // (Dr Quench's: she knows who he is by then)
const STILL = {
  // (level 3's decks: decks.js)
  ...Object.fromEntries(['dk1', 'dk2', 'dk3', 'dk4', 'dk11', 'dk12', 'dk14', 'dk16', 'dk17', 'dk20', 'dk22', 'dk29', 'dk30', 'dk31', 'dk7'].map((id) => [id, (w) => w.dir.stage === 'decks'])),
  ...Object.fromEntries(['dk1', 'dk2', 'dk3', 'dk11', 'dk20', 'dk25', 'dk30'].map((id) => [id + 'b', (w) => after(id)(w)])),
  ...Object.fromEntries(['fb1', 'fb2', 'fb3', 'fb4', 'fb5', 'fb6', 'fb7', 'fb8'].map((id) => [id, (w) => w.dir.stage === 'decks'])), // (and its one big fight: finale.js)
  ...Object.fromEntries(['fb1', 'fb2', 'fb3', 'fb5'].map((id) => [id + 'b', (w) => after(id)(w)])),
  w_who: after('w_dear'), w_who_b: after('w_who'), // (level 3: vows.js)
  block1: () => true, roll1: (w) => !w.cart?.op, tipStay: (w) => w.dir.stage === 'stroll' && !w.cart?.op,
  tier1: (w, l) => w.time - l.at < 7,
  cakeLow: () => true,
  sauce1: (w) => w.run && w.run.next === 0,
  bomber1: (w) => alive(w, BOMBER), lasso1: (w) => alive(w, LASSO), wiener1: (w) => alive(w, WIENER),
  burnt1: (w) => alive(w, BURNT), shield1: (w) => alive(w, SHIELD),
  rattle1: (w, l) => w.time - l.at < 5, pounce1: () => true, horde1: (w) => w.dir.phase === 'peak',
  mass2: phased(MASS.BRAWL),
  massAcid: (w) => pooled(w, 'acid') && !pooled(w, 'mustard'),
  massMustard: (w) => pooled(w, 'mustard'),
  massYellow: (w) => soaked(w, 2) && phased(MASS.CHASE, MASS.HUNGRY)(w),
  massThrow: (w) => pooled(w, 'acid') && !pooled(w, 'mustard'),
  massBack: (w) => Boolean(w.horde.mass?.back),
  lock1: (w) => w.dir.stage === 'lab', lock2: odd, lock3: odd, lock4: (w) => (w.dir.lock?.[0] ?? 0) + (w.dir.lock?.[1] ?? 0) < (w.dir.lock?.[2] ?? 0), ward7: () => true, dark1: () => true, dark2: guessing, dark3: guessing, dark4: guessing, dark5: guessing,  in2: () => true, mag4: () => true, mag5: () => true, mag6: () => true, guest1: guessing, guest2: guessing, guest3: guessing, guest4: guessing, guest5: guessing, again1: (w) => w.dir.q?.act !== 'pit', in1: () => true, mag1: () => true, mag2: () => true, mag3: () => true, lab2: () => true, lab3: () => true, lab4: () => true, lab5: () => true, lab6: () => true, lab7: () => true, lab8: () => true, lab9: () => true, lab10: () => true,
  space2: (w) => w.dir.go === undefined, space3: upTop, space4: upTop, space5: upTop, space6: (w) => w.dir.go === undefined, space7: (w) => w.dir.go === undefined,
  massRally: phased(MASS.BRAWL), massEyes: phased(MASS.BRAWL), massTrick: phased(MASS.BRAWL),
  massHungry: phased(MASS.HUNGRY), massLow: () => true, massAlone: () => true,
  quench2: (w) => w.dir.c?.act === 'ray',
  fling2: throwing, fling3: throwing, fling4: throwing,
  made1b: () => true, out2: (w) => Boolean(w.dir.c?.guts?.some((g) => g.exit)), plan2: (w) => w.dir.c?.pews?.t < 6, // (they come after a long one: 4 s, and nobody ever heard them)
  // (the bride's fight: there's a queue of them once Dr Quench is out of the pump, and 4 s in it, most were never heard)
  flux10: inHer, shout1: inHer, shout2: inHer, flux11: inHer, who1: inHer, who2: inHer, who3: inHer, flux5: inHer, flux6: inHer, spat1: inHer, spat2: inHer, spat3: inHer, spat4: inHer,
  dance1: (w, l) => inHer(w) && w.time - l.at < 12, dance2: (w) => inHer(w) && after('dance1')(w), sweep2: after('sweep1'),
  fort1: brewing, fort2: brewing, fort3: brewing, bad2: (w) => Boolean(w.dir.c?.bad), melt2: () => true, cut1: (w) => w.dir.c?.act === 'hurt',
  massDown: (w) => ![...w.players.values()].some((p) => p.sauce && !p.c.down),
  tab1: tabled, tab1b: tabled, tab1c: tabled, tab2: (w, l) => w.time - l.at < 3, tab3: tabled, tab4: tabled, tab5: tabled, tab7: tabled, tab6: (w, l) => tabled(w, l) && alive(w, ROBOT), gas1: (w, l) => w.time - l.at < 7, pour1: () => true, pour2: () => true, pour3: () => true, melt1: () => true, goo3b: (w) => w.dir.c?.act !== 'mix', hang2: (w, l) => w.time - l.at < 9, break2: (w, l) => w.time - l.at < 9, cured1: (w) => ![...w.players.values()].some((p) => p.mut), // (level 2's bar: after what he says about the last bar)
};
// a line once a game: story, and anything a retry doesn't need again
const tell = (world, id) => {
  const { told } = world.dir;
  if (told.has(id)) return;
  told.add(id);
  say(world, id, () => told.delete(id));
};
// a line once per attempt at a stage (restarts say it again)
const once = (world, id) => {
  const { said } = world.dir;
  if (said.has(id)) return;
  said.add(id);
  say(world, id, () => said.delete(id));
};

function cheers(world) {
  world.dir.cheers = CHEERS; // (the lull itself stays with DRINKING off)
  if (DRINKING) world.events.push({ k: 'cheers' });
  drink(world, null, 'sip', 'cheers');
}

function setGates(world, stage) {
  const [b, c, s, t] = GATES[stage];
  // (the boards round Shub-Dogoth's arena stay up until it's there)
  const plaza = ['start', 'walkup', 'intro', 'stroll', 'spill', 'block'].includes(stage) ? 1 : 0;
  Object.assign(world.gates, { barriers: b, canalGate: c, subwayGate: s, train: t, plaza });
}

// Which stage's hotdogs, spawns and gates apply (regroup borrows the last stage's)
const pool = (d) => (d.stage === 'regroup' ? d.from : d.stage);
export const stageBounds = (world) => STAGES[pool(world.dir)].bounds;

function enter(world, stage, { restart = false, quiet = false, room = -1, from = null, after = null } = {}) {
  const d = world.dir;
  d.tasks = [];
  d.leg = 0;
  d.returning = false;
  d.giant = 0;
  d.clock = 0;
  world.horde.balcony = world.horde.roof = 0;
  const hp = restart ? CART.hp : (world.cart?.hp ?? CART.hp); // (back to a checkpoint, it's a whole cake again: the Groom, Dec 23)
  d.stage = stage;
  d.t = 0;
  if (restart) d.lines.length = 0;
  d.room = room;
  d.from = from;
  d.after = after;
  d.left = -1;
  d.wait = ROOM_OF[stage] !== undefined && (stage !== 'block' || restart) ? ROOM_OF[stage] : -1;
  d.section = STAGES[pool(d)].section;
  d.timer = -1;
  d.progress = -1;
  d.phase = 'steady';
  d.phaseT = 0;
  d.queue.length = 0;
  d.specialT = 10;
  d.rushT = 24;
  d.said.clear();
  if (stage === 'start') {
    world.run = null;
    d.told.clear();
    d.sp = undefined;
  }
  if (stage === 'block' && !restart) {
    // the push starts: the stands this party uses are set, and nobody's Sauced yet
    world.run = newRun(world);
    for (const p of world.players.values()) p.sauce = 0;
  }
  d.go = d.first = undefined;
  if (stage === 'stroll') d.off = undefined;
  world.gates.metroDoors = stage === 'leave' ? 0 : 1;
  if (stage === 'leave') {
    // (nothing left to fight, and nobody left on the ground)
    clearHorde(world.horde);
    world.taxis.length = 0;
    for (const id of ['space2', 'space5']) delete d.lastSay[id];
    for (const { c } of world.players.values()) Object.assign(c, { down: 0, held: null, kd: 0, hp: c.maxHp });
  }
  d.prowl = d.sprung = d.stalkT = undefined; // (the random city's: prowl)
  d.roofWaves = 0; // (the roof route's waves fired this try: a bit each)
  setGates(world, pool(d));
  // Keep the route open for the returning runners, even when defenders
  // have already started regrouping at the safe room.
  if (stage === 'regroup' && after === 'subway') world.gates.subwayGate = 0;
  if (stage === 'regroup' && after === 'canal') world.gates.canalGate = 0;
  if (restart) {
    clearHorde(world.horde);
    resetSpecials();
    world.hazards.length = 0;
    world.taxis.length = 0;
    d.cheers = 0;
    d.fade = 0;
    d.next = null;
    d.done = false;
    d.esb = 0; // (the Empire State's top stays white: no power cut to come back from)
  }
  const cp = stage === 'ward' ? [WARD_CP, WARD_CP + 4, REHEARSAL_CP][d.q?.n ?? (d.hall ?? 0) >> 2] : stage === 'decks' ? deckCp(d) : CP_OF[stage]; // (level 2's rooms: level2.js HALLS)
  if (cp !== undefined && cp !== world.checkpoint) {
    world.checkpoint = cp;
    // Guests resupply at checkpoints without detouring for ammo crates.
    for (const { c } of world.players.values()) if (!c.groom) c.corks = KIT.corks;
    if (!restart) world.events.push({ k: 'checkpoint', cp });
  }
  // Preserve exact damage across section transfers and safe rooms.
  const park = {
    stroll: [BLOCK_CART.x, 0, BLOCK_CART.z],
    block: [BLOCK_CART.x, 0, BLOCK_CART.z],
    franken: [CART_RUN.x1, 0, CART_RUN.z1],
    canal: [2, 0, -52],
    subway: [-156.5, -6, -72.4],
    hold: [-156.5, -6, -72.4],
    ferry: [425, 0, 0],
    island: [400, 0, 364],
    boss: [400, 0, 320],
  }[stage];
  if (stage === 'start' || stage === 'breaker') world.cart = null;
  // (the cart carries on from where it was when they came out)
  if (park && !(d.sp && stage === 'block' && !restart)) world.cart = { ...cart(...park, d.wait < 0), hp };
  // a wipe after the cart reached a sauce stand: back to that stand, not the apartment
  if (stage === 'block' && restart && world.run) world.run.tries = (world.run.tries ?? 0) + 1;
  if (stage === 'block' && restart && world.run?.standBy) {
    d.wait = -1;
    world.run.at = world.run.standAt;
    Object.assign(world.cart, world.run.standBy, { yaw: world.run.standBy.head, live: true });
    d.teleport = behind(world.cart, 2);
  }
  else if (world.cart) {
    world.cart.live = stage === 'train';
    world.cart.moving = false;
  }

  // the practice dummies: moving boxes in the apartment, until you're out at the cart
  if (stage === 'start') {
    for (const m of DUMMIES)
      spawnHotdog(world.horde, DUMMY, { kind: 'walk', x: m.x, y: m.y, z: m.z, spread: 0, yaw: 0 }, false, world.rand);
  } else if (stage === 'intro') {
    clearHorde(world.horde);
  }
  if (stage === 'block' && !restart && !quiet) {
    // the block opens: about 40 (28 in the random city) spread over the street, fewer for the ones all round you (spill.js), 15 rushing in from the north
    const around = world.horde.alive;
    for (let n = (MAP.seed ? 12 : 0) + around * 2; n < 40; n++) {
      let x;
      let z;
      do {
        z = -38 + world.rand() * 70;
        x = -5 + world.rand() * 10;
        if (MAP.seed) ({ x, z } = routeAt(9 + world.rand() * 75, -5 + world.rand() * 10)); // (round the first corner, too)
      } while (solidAt(x, 0.3, z) || solidAt(x - 0.4, 0.3, z - 0.4) || solidAt(x + 0.4, 0.3, z + 0.4)); // (not inside a wreck)
      spawnHotdog(world.horde, pickFrank(world), { kind: 'walk', x, y: 0, z, spread: 0 }, false, world.rand);
    }
    // (fewer for two or three of you, and for however many are round you already; NOT approved)
    for (let n = around; n < Math.min(15, world.players.size * 4); n++) d.queue.push({ kind: pickFrank(world), at: NORTH_END, aggro: true });
    d.phase = 'lull';
    d.phaseT = 0;
  }
  if (stage === 'franken') {
    // it comes up out of the ground the first time (not again after a wipe)
    const show = !d.told.has('mass0');
    if (show) {
      clearHorde(world.horde);
      world.hazards.length = 0;
      world.taxis.length = 0;
      if (!restart) d.teleport = behind(world.cart, 9);
    } else world.cart = null; // (it's eaten the cake already)
    const i = spawnHotdog(world.horde, FRANKEN, { kind: 'walk', ...FRANKEN_START, spread: 0, yaw: Math.PI }, true, world.rand);
    d.bossId = i >= 0 ? world.horde.id[i] : 0;
    d.bossMax = KINDS[FRANKEN].hp;
    d.sized = false; // (its health is set on the fight's first tick, once the party's in: STAGE_STEP.franken)
    if (i >= 0) world.horde.hp[i] = d.bossMax;
    d.feedAcc = 0;
    world.horde.mass = newMass();
    if (show && i >= 0) {
      world.horde.mass.ph = MASS.EMERGE;
      world.horde.y[i] = EMERGE.under;
      // the hotdogs it's made of, wading in
      for (const [x, z] of EMERGE.dogs) spawnHotdog(world.horde, FRANK, { kind: 'walk', x: FRANKEN_START.x + x, y: 0, z: FRANKEN_START.z + z, spread: 0 }, true, world.rand);
    }
  }
  if (stage === 'ward') {
    clearHorde(world.horde);
    enterWard(world, d, restart);
  }
  if (stage === 'chem') {
    clearHorde(world.horde);
    enterChem(world, d);
  }
  if (stage === 'bride') {
    clearHorde(world.horde);
    enterBride(world, d);
  }
  if (stage === 'leaps') enterLeaps(world, d);
  if (stage === 'decks') enterDecks(world, d);
  if (stage === 'beehive') enterHive(world, d);
  if (stage === 'lab') d.unlocked = d.asked = false;
  if (stage === 'lab') d.met = false, (d.off = undefined); // (its Interns, once everyone's in: STAGE_STEP.lab)
  if (stage === 'hold') d.timer = 90;
  if (stage === 'boss') {
    const i = spawnHotdog(
      world.horde,
      BOSS,
      { kind: 'walk', x: BOSS_START.x, y: BOSS_START.y, z: BOSS_START.z, spread: 0, yaw: 0 },
      true,
      world.rand,
    );
    d.bossId = i >= 0 ? world.horde.id[i] : 0;
    d.bossMax = Math.round(KINDS[BOSS].hp * party(world));
    if (i >= 0) world.horde.hp[i] = d.bossMax;
  }
  if (stage === 'train') {
    // about 25 waiting in the cars, fewer for a smaller party (13 solo, 21 for
    // three; the Groom, Dec 17)
    const waiting = Math.round(25 * party(world));
    for (let n = 0; n < waiting; n++) {
      const x = TRAIN.x0 + 3 + world.rand() * (TRAIN.x1 - TRAIN.x0 - 14);
      spawnHotdog(world.horde, n % 16 === 0 ? BRUISER : FRANK, { kind: 'walk', x, y: -6, z: -79.7, spread: 0.3 }, false, world.rand);
    }
  }
  world.events.push({ k: 'stage', stage, restart, sec: d.section, quiet: stage === 'block' && !restart ? 1 : 0 });
}

// After an objective: everyone to safe room `room`; `after` starts there
function goSafe(world, room, after) {
  const from = world.dir.stage;
  enter(world, 'regroup', { room, from, after });
}

const inBox = (p, b) => p.m.x > b.x0 && p.m.x < b.x1 && p.m.z > b.z0 && p.m.z < b.z1 && p.m.y > b.y0 && p.m.y < b.y1;
const atDoor = (p, r, rad) => r.doors.some((o) => Math.hypot(p.m.x - o.x, p.m.z - o.z) < rad && Math.abs(p.m.y - o.y) < 1.5);
const DOOR_R = 2.4; // walk this close to a door from inside and it opens (and clear of it to shut it)

// Each tick: which doors are open
function doors(world, d, standing) {
  const opened = new Set(); // (rooms 0 and 1 share a gate: open if either opens it)
  for (let i = 0; i < ROOMS.length; i++) {
    const r = ROOMS[i];
    let open = opened.has(r.gate);
    if (d.wait === i) open = d.t > 1.5 && standing.some((p) => inBox(p, r.box) && atDoor(p, r, DOOR_R));
    else if (d.stage === 'regroup' && d.room === i) open = true;
    else if (d.left === i) open = true;
    if (i === 1 && d.wait !== 1 && FRONT_OPEN.has(d.stage)) open = true;
    if (open) opened.add(r.gate);
    world.gates[r.gate] = open ? 0 : 1;
  }
  // the apartment's stairwell door: no stairs before the block (the Groom)
  world.gates.stairwell = STAIRS_SHUT.has(d.stage) || MAP.seed ? 1 : 0; // (nor in the random city: its roofs go nowhere)
}

// Everyone standing is inside the safe room, clear of the door: shut it.
// Hotdogs that followed you in are killed, the rest are cleared away, and
// anyone left down outside is brought in and helped up.
function seal(world, d) {
  const r = ROOMS[d.room];
  const h = world.horde;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] === BOSS) continue;
    const p = { m: { x: h.x[i], y: h.y[i], z: h.z[i] } };
    if (inBox(p, r.box)) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, world.events, null, 'door', world.time);
  }
  clearHorde(h);
  d.queue.length = 0;
  world.hazards.length = 0;
  const at = CHECKPOINTS[r.cp];
  let n = 0;
  for (const p of world.players.values()) {
    if (inBox(p, r.box) && !p.c.down) continue;
    p.m.x = at.x + (n % 3) - 1;
    p.m.z = at.z + Math.floor(n++ / 3) - 1;
    p.m.y = at.y;
    p.m.vx = p.m.vy = p.m.vz = 0;
    p.c.down = 0;
    p.c.hp = Math.max(p.c.hp, 50);
    p.c.held = null;
    p.c.kd = 0;
  }
  // the sauce washes off (the laundromat's the first safe room after the stands)
  for (const p of world.players.values()) {
    if (!p.sauce) continue;
    p.sauce = 0;
    world.events.push({ k: 'washed', p: p.id });
  }
  world.events.push({ k: 'safe', room: d.room });
  world.events.push({ k: 'title', text: 'Safe room' });
  enter(world, d.after);
}

function cart(x, y, z, live) {
  return { x, y, z, yaw: Math.PI / 2, head: 0, lean: 0, hp: CART.hp, seg: 0, live, low: false };
}

const HEAVY_SHARE = 1 / 16; // (a quarter, as the Foot-longs were, until the Groom's call on Dec 19)
const pickFrank = (world) => (HEAVIES.has(pool(world.dir)) && world.rand() < HEAVY_SHARE ? BRUISER : FRANK);

// A spawn point from the list, ideally 12–70 m from the nearest player and out of their sight
function pickSpawn(world, list, standing) {
  // (the block's roof spawns are for when someone's up on the roofs, the rest for the street)
  if (list.some((s) => s.roof)) {
    const high = standing.some((p) => p.m.y > 6);
    const some = list.filter((s) => Boolean(s.roof) === high);
    if (some.length) list = some;
  }
  let fallback = null;
  for (let tries = 0; tries < 6; tries++) {
    const s = list[Math.floor(world.rand() * list.length)];
    let near = Infinity;
    let seen = false;
    for (const p of standing) {
      const dist = Math.hypot(p.m.x - s.x, (p.m.y - s.y) * 2, p.m.z - s.z);
      near = Math.min(near, dist);
      if (!seen && dist < 40 && tries < 3) seen = clearLine(p.m.x, p.m.y + 1.6, p.m.z, s.x, s.y + 1, s.z);
    }
    fallback ??= s;
    if (near >= 12 && near <= (MAP.seed ? 42 : 70) && !seen) return s; // (a city's too big to come from the far side of)
    if (near >= 8 && near <= 90) fallback = s;
  }
  return fallback;
}

// --- Each tick -----------------------------------------------------------------
// Shub-Dogoth's cutscene (the Groom, Dec 22: "bubble up out of the
// ground from an acid pool"). The street bubbles open, hotdogs wade in and
// sink, its tentacles and eyes come up for a look round, and it bursts out.
// Everyone's held still and nothing's hurt. Times in s from the start; the
// camera and the splashes are in game.js.
export const EMERGE = {
  pool: 4.6, // m
  lit: 2.6, // first there's the cult's mark, burnt into the street a line at a time (the Groom, Dec 26; hotdogmark.js), and it's done and lights up
  sign: 3.6, // and the pool starts to open, in the middle of it
  open: 5.5, // the pool's this wide by, under the cart
  peek: 6.3, // its top comes up
  burst: 7.8, // the rest of it, and the cart and the cake go flying
  crash: 9.8, // the cart comes down, somewhere up Canal Street
  eat: 10.1, // the cake comes down in its mouth
  roar: 11.5,
  block: 12, // its tentacles come up across Canal Street
  end: 14.4,
  under: -6, // m, out of sight
  low: -2, // m, peeking
  dogs: [[-5.5, 3], [5.8, 2], [-7, -1], [7.4, -1.5], [-3.6, 6.5], [4.4, 6.2], [-8.5, 3.5], [8.8, 3.5]],
};
// And its end (the Groom, Dec 22: "Create a death cut scene"), the other way
// round: it chokes and swells, everything it ate comes back up, and the pool
// opens under it and takes it down, clawing. Then one tentacle comes back up,
// feels about for something to hold, and goes too.
export const DEATH = {
  pool: 2.9, // m
  blow: 2.2, // it all comes up
  limp: 3.5, // and it's empty
  open: 3.7, // the pool opens
  sink: 4.5,
  tip: 6.2, // gone
  grope: 6.7, // no: one tentacle
  under: 8.7, // yanked down
  burp: 9.3,
  launch: 9.9, // and that's the cake, off into orbit (the Groom, Dec 23)
  clouds: 12.6, // it's gone; and there it is, coming up through the clouds (this and the next two: skyward.js; the Groom, Dec 29)
  orbit: 15.1, // and there, with the Earth under it
  space: 17.9, // and there, going past the space station
  star: 24.8, // a twinkle
  end: 26,
  low: -3.4, // m, all of it under
};
export const cutscene = (world) => world.dir?.stage === 'space' || world.dir?.stage === 'descent' || world.dir?.stage === 'ambush' || world.dir?.stage === 'nearly' || (world.dir?.stage === 'leaps' && Boolean(world.dir.lv?.lock)) || (world.dir?.stage === 'franken' && [MASS.EMERGE, MASS.DYING].includes(world.horde.mass?.ph)) || (world.dir?.stage === 'leave' && world.dir.go !== undefined) || world.dir?.stage === 'spill' || showing(world) || (world.dir?.stage === 'bride' && WATCHING.has(world.dir.c?.act));
const smooth = (a) => a * a * (3 - 2 * a);
const angle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

function emerge(w, d, dt) {
  const h = w.horde;
  const m = h.mass;
  const E = EMERGE;
  const at = FRANKEN_START;
  const before = m.t;
  m.t += dt;
  const T = m.t;
  const hit = (t) => before < t && T >= t;
  const beat = (what, x = at.x, z = at.z) => w.events.push({ k: 'emerge', what, x, y: 0, z });
  if (before === 0) beat('sign');
  if (hit(E.lit)) beat('lit');
  if (hit(E.sign)) {
    w.hazards.push({ k: 'acid', flood: true, x: at.x, y: 0, z: at.z, r: 0.2, t: 600, life: 600, dps: 0, slow: 0 });
    beat('rumble');
  }
  const pool = w.hazards.find((z) => z.flood);
  if (pool) pool.r = E.pool * smooth(Math.min(1, 0.05 + (T - E.sign) / (E.open - E.sign)));
  if (T > E.sign + 0.7) tell(w, 'mass0');
  const i = slotOf(h, d.bossId);
  for (let j = 0; j < h.used; j++) {
    if (!h.on[j] || j === i) continue;
    const dx = at.x - h.x[j];
    const dz = at.z - h.z[j];
    const far = Math.hypot(dx, dz) || 1;
    h.yaw[j] = Math.atan2(-dx, -dz);
    h.state[j] = CHASING;
    if (T < E.sign + 0.8) continue;
    const step = Math.min(far, 2.7 * dt);
    h.x[j] += (dx / far) * step;
    h.z[j] += (dz / far) * step;
    // in it, they go green, and under
    if (far < E.pool - 0.6) h.pois[j] = 5;
    if (far < E.pool - 1.2) h.y[j] -= 1.5 * dt;
    if (h.y[j] < -1.9 || T > E.burst) {
      beat('gulp', h.x[j], h.z[j]);
      removeHotdog(h, j);
    }
  }
  if (i >= 0) {
    h.x[i] = at.x;
    h.z[i] = at.z;
    h.yaw[i] = Math.PI;
    h.state[i] = CHASING;
    if (T < E.peek) h.y[i] = E.under;
    else if (T < E.burst) h.y[i] = E.low + (E.under - E.low) * (1 - smooth(Math.min(1, (T - E.peek) / 0.7))) + Math.sin(T * 5) * 0.08;
    else {
      // up and over, then down with a thump
      const u = Math.min(1, (T - E.burst) / 0.75);
      h.y[i] = E.low * (1 - u) + 1.5 * Math.sin(u * Math.PI);
    }
  }
  if (hit(E.peek)) beat('peek');
  if (hit(E.burst)) beat('burst');
  if (hit(E.burst + 0.75)) beat('land');
  if (hit(E.crash)) beat('crash');
  if (hit(E.eat)) beat('eat');
  if (hit(E.eat + 0.5)) say(w, tierCount(w.cart?.hp ?? CART.hp) > 3 ? 'mass1' : 'mass1b');
  if (hit(E.roar)) beat('roar');
  if (hit(E.block)) beat('block');
  if (T < E.end) return;
  if (pool) pool.t = 0.6;
  if (i >= 0) h.y[i] = 0;
  w.cart = null; // (gone. A cart with a whole cake still waits on Canal Street, till that section's about building a new one: the Groom's next job for it)
  Object.assign(m, newMass());
  d.t = 0;
  w.events.push({ k: 'title', text: HEAP });
}

function die(w, d, dt) {
  const h = w.horde;
  const m = h.mass;
  const D = DEATH;
  const i = slotOf(h, d.bossId);
  const before = m.t;
  m.t += dt;
  const T = m.t;
  const hit = (t) => before < t && T >= t;
  if (i >= 0) {
    if (before === 0) m.at = { x: h.x[i], y: h.y[i], z: h.z[i] };
    h.state[i] = CHASING;
    // dragged down in heaves, held a moment by its last tentacle, and gone
    const k = Math.min(1, Math.max(0, (T - D.sink) / (D.tip - D.sink)));
    const down = k + Math.sin(k * Math.PI * 6) * 0.045;
    h.y[i] = m.at.y + D.low * down - 5 * smooth(Math.min(1, Math.max(0, (T - D.under) / 0.35)));
  }
  const at = m.at ?? FRANKEN_START;
  const beat = (what) => w.events.push({ k: 'massdie', what, x: at.x, y: at.y ?? 0, z: at.z });
  if (hit(D.open)) w.hazards.push({ k: 'acid', flood: true, x: at.x, y: at.y ?? 0, z: at.z, r: 0.2, t: 600, life: 600, dps: 0, slow: 0 });
  const pool = w.hazards.find((z) => z.flood);
  if (pool) pool.r = D.pool * smooth(Math.min(1, 0.05 + (T - D.open) / 1.1)) * (1 - 0.95 * smooth(Math.min(1, Math.max(0, (T - D.burp) / 0.7))));
  if (before === 0) beat('choke');
  for (const what of ['blow', 'limp', 'open', 'sink', 'grope', 'under', 'burp', 'launch', 'star']) if (hit(D[what])) beat(what);
  if (hit(D.orbit + 0.4)) say(w, 'space1');
  if (T < D.end) return;
  if (i >= 0) removeHotdog(h, i);
  w.hazards.length = 0;
  enter(w, CITY.subway.length ? 'leave' : 'demo'); // (the hand-built block has no station there)
}

export function stepDirector(world, dt) {
  for (const p of world.players.values()) if (p.blown > 0) p.blown -= dt;
  const d = world.dir;
  d.t += dt;
  if (d.explore) return;
  talk(world);
  // before the push, the stands follow the party's size
  if (STAIRS_SHUT.has(d.stage)) world.run = newRun(world);
  standGates(world);
  if (world.cart && world.cart.hp <= 0) {
    world.cart.live = false;
    world.events.push({ k: 'cartdown' });
    drink(world, null, 'sip', 'Cake lost');
    say(world, 'cakeFail');
    world.fail = 3;
    return;
  }
  if (world.cart && tierCount(world.cart.hp) <= 3 && d.stage !== 'done') tell(world, 'cakeLow');
  if (d.cheers > 0) d.cheers = Math.max(0, d.cheers - dt);
  if (d.fade > 0) d.fade = Math.max(0, d.fade - dt);
  const standing = [...world.players.values()].filter((p) => !p.c.down);
  if (d.test) {
    topUp(world, standing, d.test, 40, true);
    drain(world, dt);
    return;
  }
  // a delayed change of stage (behind a fade)
  if (d.next) {
    d.nextT -= dt;
    if (d.nextT <= 0) {
      const { stage, cp } = d.next;
      d.next = null;
      clearHorde(world.horde);
      world.hazards.length = 0;
      enter(world, stage);
      d.teleport = cp;
    }
    return;
  }
  if (d.wait >= 0) {
    // in a safe room: nothing happens until someone steps out. (Looked at
    // before the doors: the tick you step out of the room's box you're still
    // in the doorway, and the door mustn't shut on you and shove you aside.)
    if (d.stage === 'start') STAGE_STEP.start(world, d, dt, standing);
    const r = ROOMS[d.wait];
    if (standing.some((p) => !inBox(p, r.box))) {
      const left = d.wait;
      if (d.stage === 'start') enter(world, 'walkup');
      d.wait = -1;
      d.t = 0;
      d.left = left;
      if (world.cart) world.cart.live = d.stage !== 'subway';
      world.events.push({ k: 'leave', room: left });
    }
    doors(world, d, standing);
    return;
  }
  doors(world, d, standing);
  STAGE_STEP[d.stage]?.(world, d, dt, standing);
  stepTaxis(world, d, dt);

  drain(world, dt);
}

const near = (p, at, r, dy = 1.5) => Math.hypot(p.m.x - at.x, p.m.z - at.z) <= r && Math.abs(p.m.y - at.y) <= dy;

// Level 2's Interns, all at once: one of them shrieks, and they come
const STORY = ['lab2', 'lab3', 'lab4', 'lab5', 'lab6', 'lab7', 'lab8', 'lab9', 'lab10']; // Dr Quench, before he lets you in
function setOff(w) {
  const h = w.horde;
  if (w.dir.stage !== 'lab' || w.dir.loose) return;
  w.dir.loose = true;
  let first = true;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    h.aggro[i] = 1;
    if (first) w.events.push({ k: 'shriek', id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i] });
    first = false;
  }
}

const STAGE_STEP = {
  // Level 2 (level2.js): off the train and up to the lab's doors. Grace says what
  // you're there for, then Dr Quench sees you, over the speakerphone.
  ward(w, d, dt) {
    stepWard(w, d, dt, { tell, talking, call: (w, id, side) => {
      // (whatever it cuts off that has to be heard gets told again, if it's still so)
      const was = d.talking;
      if (was?.undo && w.time < d.talkTill - 1) was.undo();
      speak(w, { id, side, at: w.time, stage: d.stage });
    } });
    if (d.q?.on) enter(w, 'chem');
  },
  chem(w, d, dt) {
    stepChem(w, d, dt, { tell, talking, call: (w, id) => {
      const was = d.talking;
      if (was?.undo && w.time < d.talkTill - 1) was.undo();
      speak(w, { id, at: w.time, stage: d.stage });
    } });
    if (d.c?.on2) enter(w, 'bride');
  },
  bride(w, d, dt) {
    stepBride(w, d, dt, { over: () => enter(w, 'demo'), tell, talking, call: (w, id) => {
      const was = d.talking;
      if (was?.undo && w.time < d.talkTill - 1) was.undo();
      speak(w, { id, at: w.time, stage: d.stage });
    } });
  },
  // Level 3: the opening scene (level3.js has when, opening.js what you see), and then the jumps
  space(w, d, dt) {
    const at = (list, fn) => list.forEach(([t, what]) => d.t - dt < t && d.t >= t && fn(what));
    at(OPEN_SAYS, (id) => speak(w, { id, at: w.time, stage: d.stage }));
    at(OPEN_NOISES, (what) => w.events.push({ k: 'space', what }));
    if (d.t > OPEN.end) enter(w, 'leaps'), (d.teleport = CP_OF.leaps);
  },
  // The jumps (leapsrun.js), how far that's got you (nearly.js), and then the altar (decks.js)
  leaps(w, d, dt) {
    stepLeaps(w, d, dt, { over: () => ((d.lead = quickest(w)), enter(w, FIVE ? 'ambush' : 'nearly'), (d.teleport = CP_OF.nearly)), say: (id) => say(w, id), quiet: () => !talking(w), speak: (id) => speak(w, { id, at: w.time, stage: d.stage }), tease: (id, to) => speak(w, { id, to, at: w.time, stage: d.stage }) });
  },
  // (and how you get from the jumps to being able to shoot: ambush.js. Then you transform)
  ambush(w, d, dt) {
    const at = (list, fn) => list.forEach(([t, what]) => d.t - dt < t && d.t >= t && fn(what));
    at(AMBUSH_SAYS, (id) => speak(w, { id, at: w.time, stage: d.stage }));
    at(AMBUSH_NOISES, (what) => w.events.push({ k: 'space', what }));
    if (d.t > RUSHED.end) enter(w, 'nearly');
  },
  nearly(w, d, dt) {
    // (none of that, for now: you're given what you need for the fight. ceremony.js)
    if (GUNS) d.t = Math.max(d.t, NEAR.end + 0.02);
    if (w.wait && GUNS) return void (d.t = NEAR.end + 0.02); // (its music's not here yet: game.js. It starts with it, not after)
    const at = (list, fn) => list.forEach(([t, what]) => d.t - dt < t && d.t >= t && fn(what));
    at(NEAR_SAYS, (id) => speak(w, { id, at: w.time, stage: d.stage }));
    at(NEAR_NOISES, (what) => w.events.push({ k: 'space', what }));
    if (FIVE) at(DRESS_SAYS.map(([t, id]) => [NEAR.end + t, id]), (id) => speak(w, { id, at: w.time, stage: d.stage }));
    if (d.t > NEAR.end + (GUNS ? DRESSING : 0)) enter(w, 'decks');
  },
  decks(w, d, dt) {
    stepDecks(w, d, dt, { over: () => enter(w, 'demo'), tell: (id) => tell(w, id), remind: (id) => once(w, id) });
  },
  // Level 4: the way down to Wellington (beehive.js has when, descent.js what you see), and then the Beehive
  descent(w, d) {
    if (d.t > DOWN.end) enter(w, 'beehive'), (d.teleport = CP_OF.beehive);
  },
  beehive(w, d, dt) {
    stepHive(w, d, dt);
  },
  lab(w, d, dt) {
    if (!d.met && d.t > 0.5) {
      d.met = true;
      const n = wanderers(w.players.size);
      for (const [x, z, y] of WANDER.slice(0, n)) spawnHotdog(w.horde, INTERN, { kind: 'walk', x, y, z, spread: 0.6 }, false, w.rand);
    }
    if (d.t > 1.5) tell(w, 'lab1');
    // Dr Quench hasn't a word to say till somebody's off the train (the Groom, Dec 25): the first of you out. (Bots don't count, if there's anybody real)
    const real = [...w.players.values()].filter((p) => !p.bot);
    if (!d.off && (real.length ? real : [...w.players.values()]).some((p) => p.m.z < LAB_CAR.z0 - 0.6)) d.off = d.t;
    // (one at a time, each once the last is being said: a line kept waiting 25 s is dropped, see talk)
    if (d.off && d.t > d.off + 1 && !d.lines.some((l) => STORY.includes(l.id))) {
      const next = STORY.find((id) => !d.told.has(id));
      if (next) tell(w, next);
    }
    // The Interns leave you alone till he's said his piece (the Groom, Dec 23; horde.js
    // calm), or till somebody hits one (onEvent)
    // (Grace answers him the moment he's done: they come while she does)
    if (!d.loose && ((d.talking?.id === 'lab9' && w.time >= d.talkTill) || d.talking?.id === 'lab10')) setOff(w);
    // then the two front doors, and an even split (ward.js)
    if (sortTeams(w, d, dt, { once, say, talking })) (d.hall = PRACTICE * 4), enter(w, 'ward');
  },
  // The cake's in orbit: along to the subway, down the stairs and onto the train.
  // It goes once everyone's aboard, or METRO.board s after the first of you is;
  // anyone still outside is brought along. Then it's dark, and the scorecard.
  leave(w, d) {
    // (bots don't hurry people along, or hold them up)
    const everyone = [...w.players.values()];
    const people = everyone.filter((p) => !p.bot);
    const all = people.length ? people : everyone;
    if (d.go !== undefined) {
      if (d.t - d.go > METRO.gone) enter(w, 'demo');
      return;
    }
    if (d.t > 1) once(w, 'space2');
    const on = all.filter((p) => aboard(p.m));
    if (!on.length) {
      d.first = undefined;
      const G = METRO.stairs;
      const top = metroSpot((G.x0 + G.x1) / 2, G.z1 + 1);
      const said = w.time - (d.lastSay.space2 ?? w.time); // s since she told you
      if (all.some((p) => p.m.y < -4)) once(w, 'space6');
      else if (!all.some((p) => p.m.y < -1)) {
        if (said > 15 && !all.some((p) => near(p, { ...top, y: 0 }, 9, 3))) once(w, 'space3');
        if (said > 45) once(w, 'space4');
        if (said > 75 && w.time - (d.lastSay.space5 ?? -99) > 30) say(w, 'space5');
      }
      return;
    }
    d.first ??= d.t;
    if (on.length < all.length && d.t - d.first > 4) once(w, 'space7');
    if (on.length < all.length && d.t - d.first < METRO.board) return;
    if (d.t - d.first < 1.2) return; // (a moment to get right in)
    let n = 0;
    for (const p of everyone) {
      if (aboard(p.m)) continue;
      const at = metroSpot(((n * 2.3) % 30) - 15, -67.4);
      n++;
      Object.assign(p.m, { x: at.x, y: METRO.y, z: at.z, vx: 0, vy: 0, vz: 0 });
    }
    d.go = d.t;
    w.gates.metroDoors = 1;
    w.events.push({ k: 'depart', ...metroSpot(0, -67.7), y: METRO.y });
  },
  // the apartment (a safe room: see stepDirector)
  start(world, d) {
    if (d.t > 1) once(world, 'start1');
    if (d.t > 10) once(world, 'start2');
    if (d.t > 19) once(world, 'start3');
  },
  // out the front door to the cart: when everyone standing is out on the
  // sidewalk by it, the intro. (Out of the building: from just inside the
  // front door the cart is within reach but behind the wall. And
  // Grace's "There he is" gets 3 s on screen before the cart guy speaks.)
  walkup(world, d, dt, standing) {
    const out = (p) => p.m.y < 2.5 && p.m.z < OUT_FRONT; // (jumping counts)
    if (standing.some(out) && !d.said.has('walk1')) {
      once(world, 'walk1');
      d.walkT = d.t;
    }
    const n = standing.filter((p) => out(p) && near(p, BLOCK_CART, BLOCK_CART.near, 2.5)).length;
    // (one guest off taking a selfie doesn't hold up fifteen: with half of
    // you there it goes on without the rest, and they can walk out and catch up)
    if (n * 2 < standing.length || !n) d.halfT = null;
    else d.halfT ??= d.t;
    const there = n > 0 && (n === standing.length || (d.halfT !== null && d.t - d.halfT > STRAGGLERS));
    if (there && d.t - (d.walkT ?? d.t) >= WALK1_READ) enter(world, 'intro');
  },
  // the intro, played out at the cart: "The usual?", and what he's made you.
  // Nothing's wrong yet (the Groom, Dec 26: no hotdogs till the cart's been moved)
  intro(world, d) {
    const beat = (t, id) => {
      if (d.t < t || d.said.has(id)) return;
      d.said.add(id);
      say(world, id);
    };
    beat(0.4, 'cart1');
    beat(1.6, 'reply');
    beat(2.8, 'gift');
    if (d.t >= 5.8) enter(world, 'stroll');
  },
  // a quiet street, and a cart that wants pushing. The barriers go when
  // somebody takes it; and SPILL.at m on, that's that
  stroll(w, d, dt, up) {
    if (d.t > 0.2) once(w, 'roll1');
    if (d.t > SPILL.wait && !w.cart.op) once(w, 'tipStay');
    push(w, d, dt, up);
    if (w.cart.op && !d.off) {
      d.off = true;
      w.gates.barriers = 0;
      w.events.push({ k: 'barriers' });
      say(w, 'roll2');
    }
    if (w.run.at < SPILL.at) return;
    for (const p of w.players.values()) p.c.pushing = false;
    Object.assign(w.cart, { op: null, moving: false });
    d.sp = { c: { x: w.cart.x, z: w.cart.z }, at: guySpot(w.cart), n: ringSize(party(w)) };
    enter(w, 'spill');
    d.teleport = behind(w.cart, 2.2); // (everybody's in the middle of it, wherever they'd wandered off to)
  },
  spill(w, d) {
    stepSpill(w, d, { speak: (id) => speak(w, { id, at: w.time, stage: d.stage }) });
    if (d.t < SPILL.end) return;
    enter(w, 'block');
    w.events.push({ k: 'title', text: 'Escort the wedding cake' });
  },
  block(w, d, dt, up) {
    if (!w.run?.n) w.run = newRun(w); // (started here: ?cp=1)
    if (d.t > 1) tell(w, 'block1');
    cartRunLines(w);
    generic(w, d, dt, up, CART_SHARE);
    if (MAP.seed) prowl(w, d, dt, up);
    roofWaves(w, d, up);
    if (push(w, d, dt, up)) {
      for (const p of w.players.values()) p.c.pushing = false;
      enter(w, 'franken');
    }
  },
  // Shub-Dogoth in the way onto Canal Street, fed by hotdogs running up
  // the block behind the team (onEvent: its death opens the way)
  franken(w, d, dt, up) {
    if (!w.run?.n || (w.run.jump && w.run.n !== w.players.size)) {
      // (started here, ?cp=9: the party arrives Sauced as the plan says, the
      // bots first unless ?sauced; again as bots are added)
      w.run = { ...newRun(w), jump: true };
      w.run.at = CART_RUN.len;
      const bot = (p) => (p.id.startsWith('bot') ? 0 : 1);
      const ps = [...w.players.values()].sort((a, b) => (w.saucedFirst ? bot(b) - bot(a) : bot(a) - bot(b)));
      ps.forEach((p, j) => (p.sauce = w.run.plan[j] ? 1 : 0));
      w.run.next = w.run.plan.length;
      d.sized = false;
    }
    if (!d.sized && w.players.size) {
      d.sized = true;
      restock(w);
      const n = w.players.size;
      d.bossMax = Math.round(FRANKEN_HP * n * (n < 2 ? 1 : n < 3 ? 1.05 : Math.min(1, 0.55 + 0.075 * n))); // (less each for a team of 3 to 5: they've fewer hands for every job. Two get to it so easily they need the lot)
      const i = slotOf(w.horde, d.bossId);
      if (i >= 0) w.horde.hp[i] = d.bossMax;
    }
    if (cutscene(w)) return (w.horde.mass.ph === MASS.DYING ? die : emerge)(w, d, dt);
    massLines(w, d, up);
    feed(w, d, dt, up);
  },
  // The cake is at the gate: everyone to the laundromat, and Canal Street
  // after it. (There's no power to restore any more: no blackout, no breaker,
  // Jamal, Dec 21. The stage stays as checkpoint 2, the restart after a wipe
  // on the way to the laundromat.)
  breaker(w) {
    cheers(w);
    goSafe(w, 2, 'canal');
  },
  regroup(w, d, dt, up) {
    generic(w, d, dt, up);
    const r = ROOMS[d.room];
    if (up.length && up.every((p) => inBox(p, r.box) && !atDoor(p, r, DOOR_R))) seal(w, d);
  },
  canal(w, d, dt, up) {
    if (d.leg === 1 || d.leg === 3) {
      if (detour(w, dt, up, d.leg === 1 ? 1 : 2)) {
        if (d.leg === 1) {
          d.leg = 2;
        } else {
          cheers(w);
          goSafe(w, 3, 'subway');
        }
      }
      return;
    }
    generic(w, d, dt, up, CART_SHARE);
    const to = d.leg === 0 ? [-88, -52] : [-156.5, -58.6];
    if (roll(w, dt, up, ...to)) {
      d.leg++;
      if (d.leg === 3) w.gates.subwayGate = 0;
    }
  },
  subway(w, d, dt, up) {
    generic(w, d, dt, up);
    if (up.some((p) => near(p, w.cart, 8))) enter(w, 'hold');
  },
  hold(world, d, dt, standing) {
    d.timer = Math.max(0, 90 - d.t);
    generic(world, d, dt, standing, CART_SHARE);
    if (d.timer <= 0) {
      // the train: anything on the track is hit; it's solid from now on
      world.events.push({ k: 'train' });
      for (let i = 0; i < world.horde.used; i++) {
        if (!world.horde.on[i] || world.horde.y[i] > -6.4 || world.horde.z[i] > -77.8) continue;
        damageHotdog(world.horde, i, 1e6, world.horde.x[i], world.horde.z[i] + 1, 0, 0, world.events, null, 'train', world.time);
      }
      for (const p of world.players.values()) {
        if (p.m.y < -6.4 && p.m.z < -77.8 && p.m.z > -86) {
          p.m.y = -6;
          p.m.z = -74;
          p.m.vy = 0;
          world.hurt(p, 30, p.m.x, -82, true);
        }
      }
      cheers(world);
      enter(world, 'train');
    }
  },
  train(w, d, dt, up) {
    if (!d.leg && roll(w, dt, up, -156.3, -79.7)) d.leg = 1;
    if (detour(w, dt, up, 3) && d.leg) {
      ride(w, 'ferry');
    }
  },
  ferry(w, d, dt, up) {
    if (d.leg === 1) {
      generic(w, d, dt, up, CART_SHARE);
      d.timer = Math.ceil(20 - (d.t - d.restartAt));
      if (d.timer <= 0) {
        d.timer = -1;
        d.leg = 2;
      }
    } else if (detour(w, dt, up, d.leg ? 5 : 4)) {
      if (!d.leg) {
        d.leg = 1;
        d.restartAt = d.t;
      } else {
        w.events.push({ k: 'horn' });
        killAll(w, 'boom');
        cheers(w);
        ride(w, 'island');
      }
    }
  },
  island(w, d, dt, up) {
    if (!d.leg) {
      generic(w, d, dt, up, CART_SHARE);
      if (roll(w, dt, up, 400, 320)) {
        d.leg = 1;
        const i = spawnHotdog(w.horde, BOSS, { kind: 'walk', x: 400, y: 4, z: 304, spread: 0 }, true, w.rand);
        if (i >= 0) w.horde.balcony = w.horde.id[i];
      }
    } else if (d.leg === 1) {
      if (detour(w, dt, up, 6)) {
        d.leg = 2;
        d.fall = d.t;
      }
    } else {
      const k = Math.min(1, (d.t - d.fall) / 1.2);
      const i = slotOf(w.horde, w.horde.balcony);
      if (i >= 0) {
        w.horde.y[i] = 4 * (1 - k) + 4 * Math.sin(k * Math.PI);
        w.horde.z[i] = 304 + 14 * k;
      }
      if (k >= 1) {
        killAll(w, 'boom');
        clearHorde(w.horde);
        w.events.push({ k: 'clear', x: 400, y: 0, z: 318 });
        enter(w, 'boss');
      }
    }
  },
  boss(world, d, dt, standing) {
    topUp(world, standing, Math.round(10 * party(world)), 1.5, true, CART_SHARE);
    const i = slotOf(world.horde, d.bossId);
    d.progress = i >= 0 ? world.horde.hp[i] / (d.bossMax ?? KINDS[BOSS].hp) : 0;
  },
  done() {},
};

// The champagne in Shub-Dogoth's arena, back out
function restock(w) {
  for (const k of w.pickups) if (k.fight) k.used = false;
}

const quenched = (w) => w.dir.stage === 'bride' && w.dir.c?.act === 'ray';
// Things that happen because of an event (kills, the boss's moves)
export function onEvent(world, e) {
  if ((e.k === 'hit' || e.k === 'kill') && e.by) {
    setOff(world);
    if (world.dir.stage === 'ward') wakeWard(world, sideOf(e.x));
  }
  const d = world.dir;
  if (d.stage === 'decks') deckEvent(world, e, { tell: (id) => tell(world, id) });
  if (e.k === 'kill' && e.kind === BOSS && d.stage === 'boss' && world.cart.hp > 0) {
    killAll(world, 'boom');
    world.events.push({ k: 'title', text: 'Level 1 cleared' });
    cheers(world);
    const groom = world.players.get(world.groom);
    const lost = 7 - tierCount(world.cart.hp);
    if (groom && lost) {
      for (let n = 0; n < lost; n++) drink(world, groom.id, 'sip', 'Lost cake');
      drink(world, groom.id, 'shot', 'Topper lost');
    }
    enter(world, 'done');
  } else if (e.k === 'kill' && e.kind === FRANKEN && d.stage === 'franken') {
    // (the rest of it, once it's done dying: die)
    killAll(world, 'boom');
    world.taxis.length = 0;
    d.queue.length = 0;
    // (a wipe on the way to the laundromat now starts there, not at Shub-Dogoth again)
    world.checkpoint = CP_OF.breaker;
  } else if (e.k === 'healed' && d.stage === 'franken') {
    // (now and then, not every bite, never over anything else, nor before she's told you about the mustard)
    const quiet = !talking(world);
    if (e.green) {
      if (quiet && world.time - (d.lastSay.massGreen ?? -99) > 25) say(world, 'massGreen');
      return;
    }
    if (quiet && d.said.has('massMustard') && world.time - (d.lastSay.mass3 ?? -99) > 45 && [MASS.BRAWL, MASS.HUNGRY].includes(world.horde.mass?.ph)) say(world, 'mass3');
  } else if (e.k === 'mass' && d.stage === 'franken') {
    if (e.ph === MASS.REAR && e.round === 1) once(world, 'massPuke');
    if (e.ph === MASS.SICK) restock(world);
    if (e.ph === MASS.SICK) {
      say(world, e.round === 1 ? 'massSick' : 'massSick2');
      d.said.add('massSick');
    }
    if (e.ph === MASS.CHASE) d.greenT = world.time;
  } else if (e.k === 'mustard') {
    if (e.hit) once(world, 'massMustard');
    else if (!e.squirt && !talking(world) && world.time - (d.lastSay.massMiss ?? -99) > 25) say(world, 'massMiss');
  } else if (e.k === 'devour' && e.soak === 2 && d.stage === 'franken') {
    // (not when the next one or two will do it: she's about to say so)
    const clean = [...world.players.values()].filter((p) => !p.sauce).length;
    // (and not over anything else: the next one it eats will do)
    if (!talking(world) && world.horde.mass?.ph !== MASS.SICK && world.horde.mass.fed + 2 < enough(clean)) once(world, 'massGag');
  } else if (e.k === 'cartcrash') {
    if (world.time - (d.lastSay.cab1 ?? -99) > 30 && world.cart?.hp > 0) say(world, 'cab1');
  } else if (e.k === 'carthit') {
    if (d.stage === 'block' && world.cart && tierCount(world.cart.hp) < 7) tell(world, 'tier1');
  } else if (e.k === 'sour') {
    if (world.time - (d.lastSay.massSour ?? -99) > 25) say(world, 'massSour');
  } else if (e.k === 'massback') {
    if (world.time - (d.lastSay.massBack ?? -99) > 25) say(world, 'massBack');
  } else if (e.k === 'massrise' && d.stage === 'franken') {
    tell(world, 'massUp');
  } else if (e.k === 'flood' && d.stage === 'franken' && e.safe >= 0) {
    // she calls the corner only when there's no person clean to do it
    // (they're all bots, for playtesting alone): it's the team's job
    const caller = [...world.players.values()].some((p) => !p.sauce && !p.c.down && !p.id.startsWith('bot'));
    if (!caller) say(world, 'massTo' + e.safe);
  } else if (e.k === 'massself') {
    say(world, 'massSelf');
  } else if (d.stage === 'beehive' && ['special', 'rattle', 'windup', 'clang'].includes(e.k)) {
    // (level 4: Grace has told you all about those, in level 1)
  } else if (e.k === 'special') {
    // the first of each: what it does and what to do about it
    const id = { [BOMBER]: 'bomber1', [LASSO]: 'lasso1', [WIENER]: 'wiener1', [BURNT]: 'burnt1' }[e.kind];
    if (id) tell(world, id);
  } else if (e.k === 'rattle') {
    tell(world, 'rattle1');
  } else if (e.k === 'windup' && e.leap) {
    tell(world, 'pounce1');
  } else if (e.k === 'clang') {
    tell(world, 'shield1');
  } else if (quenched(world) && (e.k === 'down' || e.k === 'wipe')) {
    // (the bride's magnet has got all of you, and that's what they're talking about)
  } else if (e.k === 'down') {
    // the last one standing gets a warning; otherwise now and then a nudge
    // (with nobody up it's a wipe, and she says so then)
    let up = 0;
    for (const p of world.players.values()) if (!p.c.down) up++;
    if (up === 1 && world.players.size > 1) {
      if (world.time - (d.lastSay.last1 ?? -99) > 40) say(world, 'last1');
    // (she promised it to Jamal, nobody else. Not at Shub-Dogoth, where who's down matters more: massDown)
    } else if (up > 1 && e.p === world.groom && d.stage !== 'franken' && world.rand() < 0.5 && world.time - (d.lastSay.down1 ?? -99) > 60) say(world, 'down1');
  } else if (e.k === 'wipe') {
    // (solo: you going down is the wipe)
    const lines = world.players.size > 1 ? (INSIDE.has(d.stage) ? ['wipe6', 'wipe7'] : ['wipe1', 'wipe2']) : world.groom ? ['wipe3', 'down1'] : ['wipe4', 'wipe5'];
    d.wipeN = (d.wipeN ?? -1) + 1;
    say(world, lines[d.wipeN % 2]);
  }
}

// "Horde incoming": the alert says so every time; Grace the first time
function hordeCall(world, d) {
  if (d.stage !== 'regroup') tell(world, 'horde1');
}

function slotOf(h, id) {
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === id) return i;
  return -1;
}

function killAll(world, cause) {
  const h = world.horde;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] === DUMMY || h.kind[i] === BOSS) continue;
    damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, world.events, null, cause, world.time);
  }
  world.hazards.length = 0;
}

// --- The generic cycle ---------------------------------------------------------
// steady (15 alive, 50–70 s) → peak (about 60 from 2–3 directions, 25 s) →
// lull (6 alive, 20–40 s) → steady ...; specials on their own timer.
function generic(world, d, dt, standing, cartShare = 0) {
  const st = pool(d);
  const city = MAP.seed && st === 'block';
  const size = (city ? CITY_SIZE : SIZE[st] ?? [12, 40, 5]).map((v) => Math.round(v * party(world) * mercy(world)));
  if (d.cheers > 0) return; // (nobody new during a Cheers break)
  d.phaseT += dt;
  const list = SPAWNS[st];
  if (d.phase === 'steady' && d.phaseT > (city ? 26 + (d.cycleN % 3) * 6 : 50 + (d.cycleN % 3) * 10)) {
    d.phase = 'peak';
    d.phaseT = 0;
    d.cycleN++;
    // 2–3 groups, each from its own direction, rushing
    const groups = 2 + Math.floor(world.rand() * 2);
    const n = Math.max(0, size[1] - world.horde.alive);
    for (let g = 0; g < groups; g++) {
      const at = pickSpawn(world, list, standing);
      for (let k = 0; k < Math.ceil(n / groups); k++) d.queue.push({ kind: pickFrank(world), at, aggro: true, tgt: world.rand() < cartShare ? 1 : 0 });
    }
    if (SHIELDS.has(st)) d.queue.push({ kind: SHIELD, at: pickSpawn(world, list, standing), aggro: true });
    if (ELITES.has(st)) d.queue.push({ kind: BRUISER, at: pickSpawn(world, list, standing), aggro: true });
    world.events.push({ k: 'peak' });
    hordeCall(world, d);
  } else if (d.phase === 'peak' && d.phaseT > 25) {
    d.phase = 'lull';
    d.phaseT = 0;
  } else if (d.phase === 'lull' && d.phaseT > (city ? 12 : 20 + world.rand() * 0.5 * 20) && world.horde.alive <= size[0]) {
    d.phase = 'steady';
    d.phaseT = 0;
  }
  const want = d.phase === 'peak' ? size[1] : d.phase === 'lull' ? size[2] : size[0];
  topUp(world, standing, want, d.phase === 'peak' ? 5 : city ? 1.6 : 1.2, false, cartShare);
  specials(world, d, dt, standing);
}

// The random city, between hordes: what's hiding in the wrecks along the way,
// and what follows you when you're not looking
function prowl(w, d, dt, up) {
  d.prowl ??= new Map(CITY.ambush.flatMap((q, n) => (w.rand() < AMBUSH.share ? [[n, 0]] : [])));
  d.sprung = (d.sprung ?? 0) - dt;
  if (d.t > 4 && d.sprung <= 0 && d.cheers <= 0) {
    for (const [n, rattled] of d.prowl) {
      const q = CITY.ambush[n];
      const near = Math.min(...up.map((p) => Math.hypot(p.m.x - q.x, p.m.z - q.z)));
      if (!rattled && near < AMBUSH.rattle) {
        d.prowl.set(n, 1);
        w.events.push({ k: 'rattle', x: q.x, y: q.y, z: q.z });
      } else if (rattled && near < AMBUSH.spring) {
        d.prowl.delete(n);
        d.sprung = AMBUSH.apart;
        w.events.push({ k: 'ambush', x: q.x, y: q.y, z: q.z });
        for (let k = Math.max(2, Math.round(AMBUSH.n * party(w))); k > 0; k--) spawnHotdog(w.horde, FRANK, { kind: 'hole', x: q.x, y: q.y, z: q.z, spread: 0.5 }, true, w.rand);
        break;
      }
    }
  }
  d.stalkT = (d.stalkT ?? STALK.first) - dt;
  if (d.stalkT > 0) return;
  d.stalkT = (STALK.every * (0.8 + w.rand() * 0.5)) / mercy(w);
  let out = 0;
  for (let i = 0; i < w.horde.used; i++) if (w.horde.on[i] && w.horde.kind[i] === BURNT) out++;
  if (out >= (w.players.size < 4 ? 1 : w.players.size < 8 ? 2 : 3)) return;
  const at = pickSpawn(w, SPAWNS.block.filter((s) => s.kind === 'walk'), up);
  if (at && spawnHotdog(w.horde, BURNT, at, true, w.rand) >= 0) w.events.push({ k: 'special', kind: BURNT });
}

// The roof route's waves (level1.js ROOF_WAVES): each once per try, when
// anyone standing gets to where it starts
function roofWaves(world, d, standing) {
  ROOF_WAVES.forEach((w, k) => {
    if (d.roofWaves & (1 << k)) return;
    const b = w.when;
    if (!standing.some((p) => p.m.x > b.x0 && p.m.x < b.x1 && p.m.z > b.z0 && p.m.z < b.z1 && p.m.y > b.y)) return;
    d.roofWaves |= 1 << k;
    const n = Math.round(w.n * party(world));
    for (let i = 0; i < n; i++) d.queue.push({ kind: pickFrank(world), at: w.from[i % w.from.length], aggro: true });
    world.events.push({ k: 'rush' });
  });
}

// Keep `want` alive: queue more (at `rate` a second) from the stage's spawn points
function topUp(world, standing, want, rate, aggro, cartShare = 0) {
  const d = world.dir;
  const list = SPAWNS[pool(d)] ?? SPAWNS.block;
  if (!standing.length || !list) return;
  d.topAcc = (d.topAcc ?? 0) + rate * TICK_GUESS;
  while (d.topAcc >= 1) {
    d.topAcc -= 1;
    if (world.horde.alive + d.queue.length >= want) break;
    d.queue.push({ kind: pickFrank(world), at: pickSpawn(world, list, standing), aggro, tgt: world.rand() < cartShare ? 1 : 0 });
  }
}
const TICK_GUESS = 1 / 30;

// Specials: one at a time (two during a peak), from the kinds this stage allows
function specials(world, d, dt, standing) {
  const city = MAP.seed && pool(d) === 'block';
  const kinds = city ? CITY_SPECIALS : SPECIALS[pool(d)];
  if (!kinds?.length) return;
  d.specialT -= dt;
  if (d.specialT > 0) return;
  d.specialT = city ? (9 + world.rand() * 6) / mercy(world) : 14 + world.rand() * 10;
  const h = world.horde;
  let alive = 0;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    const k = h.kind[i];
    if (k === LASSO || k === WIENER || k === BOMBER) alive++;
  }
  if (alive >= (d.phase === 'peak' ? 2 : 1) + (city && world.players.size > 3 ? 1 : 0)) return;
  const kind = kinds[Math.floor(world.rand() * kinds.length)];
  const at = pickSpawn(world, SPAWNS[pool(d)], standing);
  if (!at) return;
  if (spawnHotdog(h, kind, at, true, world.rand) < 0) return;
  world.events.push({ k: 'special', kind });
}

// Spawn what's queued, a few a tick (so a peak arrives as a stream)
function drain(world, dt) {
  const d = world.dir;
  d.acc += dt * 12;
  while (d.acc >= 1 && d.queue.length) {
    d.acc -= 1;
    const q = d.queue.shift();
    if (!q.at) continue;
    spawnHotdog(world.horde, q.kind, q.at, q.aggro, world.rand, q.tgt ?? 0);
  }
  if (!d.queue.length) d.acc = Math.min(d.acc, 1);
}

function ride(w, stage) {
  Object.assign(w.dir, { fade: 2.5, next: { stage, cp: CP_OF[stage] }, nextT: 1.2 });
  w.cart.live = false;
  w.events.push({ k: 'fade' });
}

function roll(w, dt, up, x, z) {
  const c = w.cart,
    dx = x - c.x,
    dz = z - c.z,
    len = Math.hypot(dx, dz);
  c.moving = up.some((p) => near(p, c, CART.near, 2)) && len > 0.01;
  if (!c.moving) return len <= 0.01;
  const k = Math.min(1, (dt * CART.speed) / len);
  c.x += dx * k;
  c.z += dz * k;
  c.yaw = Math.atan2(-dx, -dz);
  return k === 1;
}

// The cart run: whoever holds E at the handle pushes (clean players only);
// the cart stops at each sauce stand in the plan and douses its pusher. With
// nobody clean left standing, anyone next to it moves it at half speed.
// True once it's at the end of the street.
// How far into something solid the cart would be at (x, z), its pusher behind
// it included (m; 0: clear)
function cartIn(x, z, head = 0) {
  let deep = 0;
  // (its pusher as the square they collide as: sim.js moveAxis)
  const [px, pz, pr] = [x + Math.sin(head) * HANDLE, z + Math.cos(head) * HANDLE, 0.4];
  eachBox(px - pr, pz - pr, px + pr, pz + pr, (b) => {
    if (b.min.y > 1.4 || b.max.y < 0.2) return;
    deep = Math.max(deep, Math.min(px + pr - b.min.x, b.max.x - px + pr, pz + pr - b.min.z, b.max.z - pz + pr));
  });
  for (const [cz, r] of [[z, CART.radius]]) {
    eachBox(x - r, cz - r, x + r, cz + r, (b) => {
      if (b.min.y > 1.4 || b.max.y < 0.2) return;
      const dx = x - Math.max(b.min.x, Math.min(b.max.x, x));
      const dz = cz - Math.max(b.min.z, Math.min(b.max.z, cz));
      deep = Math.max(deep, r - Math.hypot(dx, dz));
    });
  }
  return deep;
}
// Move the cart, sliding along whatever's in the way
function rollCart(c, dx, dz) {
  const { x, z } = onRoute(c.x + dx, c.z + dz, alongRoute(c.x, c.z).seg);
  // (already touching something: it can only come out of it)
  const now = cartIn(c.x, c.z, c.head);
  const ok = (a, b) => { const deep = cartIn(a, b, c.head); return deep <= 0.001 || deep < now; };
  if (ok(x, z)) return void Object.assign(c, { x, z });
  // (off a corner it's caught on: as far sideways as it was going forward)
  const ease = (step) => [0, 0.5, -0.5, 1, -1].map((k) => k * step);
  const ex = dx ? ease(dx).find((e) => ok(x, c.z + e)) : undefined;
  if (ex !== undefined) return void Object.assign(c, { x, z: c.z + ex });
  const ez = dz ? ease(dz).find((e) => ok(c.x + e, z)) : undefined;
  if (ez !== undefined) Object.assign(c, { x: c.x + ez, z });
}

function push(w, d, dt, up) {
  const c = w.cart;
  const run = w.run;
  // (nobody takes it while it's still blowing up on the last one)
  const jammed = [...w.players.values()].some((p) => p.blown > 0);
  const can = (p) =>
    !jammed && !p.c.down && !p.c.held && !(p.c.kd > 0) && !p.sauce && p.c.useHeld &&
    Math.hypot(p.m.x - c.x, p.m.z - c.z) <= REACH && Math.abs(p.m.y - c.y) < 1.5;
  let op = c.op ? w.players.get(c.op) : null;
  if (op && !can(op)) op = null;
  if (!op) {
    let best = Infinity;
    for (const p of up) {
      const dist = Math.hypot(p.m.x - c.x, p.m.z - c.z);
      if (can(p) && dist < best) {
        best = dist;
        op = p;
      }
    }
  }
  c.op = op ? op.id : null;
  for (const p of w.players.values()) p.c.pushing = p === op;
  // where it's pushed: the pusher steers with their movement keys or stick,
  // the way they face (Jamal, Dec 21: left and right too, to dodge the cabs).
  // With nobody clean left standing, anyone next to it nudges it on, half speed.
  let wx = 0;
  let wz = 0;
  if (op) {
    const i = op.c.pushIn ?? { f: 0, s: 0, yaw: 0 };
    const sin = Math.sin(i.yaw);
    const cos = Math.cos(i.yaw);
    wx = -sin * i.f + cos * i.s;
    wz = -cos * i.f - sin * i.s;
    const len = Math.hypot(wx, wz);
    if (len > 1) {
      wx /= len;
      wz /= len;
    }
    wx *= CART.speed;
    wz *= CART.speed;
  } else if (!up.some((p) => !p.sauce) && up.some((p) => near(p, c, CART.near, 2))) {
    const go = cartSteer(c.x, c.z, w.taxis, walkSignal(w.time));
    wx = go.x * CART.speed; // (full speed over the road)
    wz = (go.z * CART.speed) / 2;
  }
  c.moving = Math.hypot(wx, wz) > 0.05;
  if (c.moving) {
    rollCart(c, wx * dt, wz * dt);
  }
  // It always points up the street and only leans into a steer. (Turned to face
  // the way it went, it swung its pusher round the far side: steering right
  // threw you, and your view, left. Jamal, Dec 22: "it's reversed".)
  // (Round a corner the whole of it comes about, its pusher with it.)
  const turn = angle(alongRoute(c.x, c.z).head - c.head);
  if (turn) {
    const head = c.head + Math.max(-SWING * dt, Math.min(SWING * dt, turn));
    const deep = cartIn(c.x, c.z, head);
    if (deep <= 0.001 || deep <= cartIn(c.x, c.z, c.head)) c.head = Math.abs(turn) < 0.001 ? c.head + turn : head;
  }
  const lean = (-(wx * Math.cos(c.head) - wz * Math.sin(c.head)) / CART.speed) * LEAN;
  c.lean += (lean - c.lean) * Math.min(1, dt * 6);
  c.yaw = c.head + c.lean;
  if (op) {
    // (its pusher squarely behind it, so they go exactly the way they steer)
    op.m.x = c.x + Math.sin(c.head) * HANDLE;
    op.m.z = c.z + Math.cos(c.head) * HANDLE;
    op.m.vx = op.m.vz = 0;
  }
  // how far along the way it is
  const { at, seg } = alongRoute(c.x, c.z);
  run.at = at;
  // (the random city's a long way: round a corner, and a wipe starts from there)
  if (seg > (run.corner ?? 0) && at > ROUTE[seg].s + 9) {
    run.corner = seg;
    run.standAt = at;
    run.standBy = spotBy(w, at);
    run.tries = 0;
    w.events.push({ k: 'checkpoint', cp: 1 });
  }
  if (run.next < run.plan.length && run.at >= Math.min(CART_RUN.len, run.plan[run.next].s) - 0.05) stand(w, d, run, op);
  return run.at >= CART_RUN.len - 0.05 && run.next >= run.plan.length;
}

// The sidewalk by the cart, the nearer one that's clear
function spotBy(w, at) {
  const by = [routeAt(at, 5), routeAt(at, -5)].sort((a, b) => Math.hypot(a.x - w.cart.x, a.z - w.cart.z) - Math.hypot(b.x - w.cart.x, b.z - w.cart.z));
  const { x, z, head } = by.find((q) => !cartIn(q.x, q.z, q.head)) ?? by[0];
  return { x, z, head };
}

// Grace on the cart run: the cart rattling as the first checkpoint comes up
function cartRunLines(w) {
  const run = w.run;
  const q = run.plan[run.next];
  if (q && Math.min(CART_RUN.len, q.s) - run.at < 10) {
    if (run.next === 0 && !run.saidStand) {
      run.saidStand = true;
      say(w, 'sauce1');
    }
  }
}

// The cart reaches a stand, the checkpoint, and malfunctions: its sauce blows
// all over its pusher (drawn by ex-effects.js)
function stand(w, d, run, op) {
  const q = run.plan[run.next++];
  run.stand = q.slot;
  run.standAt = run.at;
  // (back on the sidewalk, out of the cabs' way: the nearer one that's clear)
  run.standBy = spotBy(w, run.at);
  run.tries = 0;
  d.cheers = Math.max(d.cheers, STAND_BREAK);
  w.events.push({ k: 'stand', slot: q.slot, x: w.cart.x, y: 0, z: w.cart.z });
  if (op) {
    op.sauce = 1;
    op.blown = SAUCE_STOP;
    op.c.pushing = false;
    w.cart.op = null;
    w.events.push({ k: 'sauced', p: op.id, x: op.m.x, y: op.m.y, z: op.m.z, cx: w.cart.x, cz: w.cart.z });
    if (!run.saidSauced) {
      run.saidSauced = true;
      say(w, 'sauced');
    }
  }
}

// Grace through Shub-Dogoth fight: each step called just before it's
// needed, in full the first time and short after that (the moments that come
// from its own events are in onEvent)
function massLines(w, d, up) {
  const m = w.horde.mass;
  if (!m) return;
  const ago = (id) => w.time - (d.lastSay[id] ?? -99);
  const quiet = !talking(w);
  const hp = w.horde.hp[slotOf(w.horde, d.bossId)] ?? 0;
  if (quiet && hp > 0 && hp < d.bossMax * 0.2) once(w, 'massLow');
  if (m.alone) {
    // (from the start, or once everyone clean or everyone Sauced has left the
    // game: not while they're only down)
    const sauced = [...w.players.values()].filter((p) => p.sauce).length;
    if (d.t > 0.8 && (!sauced || sauced === w.players.size)) once(w, 'massAlone');
    return;
  }
  if (d.t > 0.8) once(w, 'mass2');
  // all the Sauced down: nobody to bring it anything
  if (quiet && up.length && !up.some((p) => p.sauce) && ago('massDown') > 30) say(w, 'massDown');
  if (!quiet) return;
  if (m.ph === MASS.BRAWL && m.round === 2) return once(w, d.said.has('massRally') || !d.said.has('massSick') || hp < d.bossMax * 0.3 ? 'massEyes' : 'massRally');
  if (m.ph === MASS.BRAWL && m.round === 3) once(w, 'massTrick');
  if (m.ph === MASS.CHASE || m.ph === MASS.HUNGRY) {
    const h = w.horde;
    let yellow = 0;
    for (let i = 0; i < h.used; i++) if (h.on[i] && h.pois[i] > 0 && h.soak[i] === 2) yellow++;
    const green = w.hazards.some((z) => z.flood && z.k === 'acid') && !w.hazards.some((z) => z.k === 'mustard' && !z.plain);
    if (!green) d.greenT = w.time;
    if (green && !d.said.has('massAcid')) once(w, 'massAcid');
    else if (green && w.time - (d.greenT ?? w.time) > 20 && ago('massThrow') > 30 && ago('massMiss') > 10) say(w, 'massThrow');
    else if (yellow >= 2 && !d.said.has('massYellow')) once(w, 'massYellow');
    else if (m.ph === MASS.HUNGRY && m.t < 11 && ago('massHungry') > 20) say(w, 'massHungry');
  }
}

// The fight's hotdogs, running for Shub-Dogoth. While it brawls they come
// up past the Sauced, who gather them; once it's flooded a corner, fewer, and
// from the far side of the flood (or they'd poison themselves on the way).
function feed(w, d, dt, up) {
  if (!up.length || d.cheers > 0 || w.players.size < 2) return;
  const m = w.horde.mass;
  const i = slotOf(w.horde, d.bossId);
  if (!m || i < 0 || m.ph === MASS.SICK || m.ph === MASS.REAR) return;
  const clean = Math.max(1, [...w.players.values()].filter((p) => !p.sauce).length);
  const want = FEED.alive * clean;
  const loose = m.ph === MASS.CHASE || m.ph === MASS.HUNGRY;
  d.feedAcc = (d.feedAcc ?? 0) + FEED.rate * clean * dt * (loose ? 0.25 : 1);
  while (d.feedAcc >= 1) {
    d.feedAcc -= 1;
    if (w.horde.alive + d.queue.length >= want) break;
    const boss = { x: w.horde.x[i], z: w.horde.z[i] };
    const far = (s, p) => Math.hypot(s.x - p.x, s.z - p.z);
    const sauced = up.filter((p) => p.sauce);
    const by = sauced.length ? sauced[Math.floor(w.rand() * sauced.length)].m : CORNERS[m.from];
    const list = SPAWNS.franken
      .filter((s) => far(s, boss) > 14 && up.every((p) => far(s, p.m) > 6))
      .map((s) => ({ s, k: loose ? -far(s, m.flood) : far(s, by) }))
      .sort((a, b) => a.k - b.k);
    if (!list.length) break;
    d.queue.push({ kind: FRANK, at: list[Math.floor(w.rand() * Math.min(2, list.length))].s, aggro: true, tgt: 3 });
  }
}

// A detour stops the cake for the whole team: anyone can do it, then everyone
// regroups at the cake.
function detour(w, dt, up, j) {
  const d = w.dir,
    h = w.horde,
    c = w.cart;
  if (!d.tasks.length) {
    const a = { j, p: 0, at: jobs[j][1] };
    d.tasks.push(a);
    d.clock = 0;
    if (j === 1) {
      const i = spawnHotdog(h, BRUISER, { kind: 'walk', x: -93, y: 5, z: -39, spread: 0 }, true, w.rand);
      if (i >= 0) {
        d.giant = h.id[i];
        h.hp[i] = d.giantMax = Math.round(1500 * party(w));
        h.roof = d.giant;
      }
      for (const x of [-100, -82]) spawnHotdog(h, LASSO, { kind: 'walk', x, y: 5, z: -42, spread: 0 }, true, w.rand);
    }
  }
  if (j !== 3 || d.leg) c.moving = false;
  d.clock += dt;
  for (const a of d.tasks) {
    if (a.p >= 1) continue;
    const [x, y, z] = a.at;
    let by = null;
    if (a.j === 1) {
      const i = slotOf(h, d.giant);
      a.p = i < 0 ? 1 : 1 - h.hp[i] / d.giantMax;
      if (i >= 0) a.at = [h.x[i], h.y[i], h.z[i]];
    } else if ((by = up.find((p) => p.c.useHeld && !p.c.held && !p.c.kd && near(p, { x, y, z }, 1.85, 1)))) {
      a.p = Math.min(1, a.p + dt / jobs[a.j][2]);
      a.by = by.id;
    }
    if (a.p >= 1) {
      w.events.push({ k: 'title', text: jobs[a.j][0].slice(2) + ' • clear!' });
      // (a fast detour earns whoever finished it a sip to hand out)
      if (d.clock < 60) {
        const doer = w.players.get(a.by) ?? up[0];
        if (DRINKING && doer && w.players.size > 1) doer.gifts = (doer.gifts || 0) + 1;
      }
    }
  }
  d.progress = d.tasks.reduce((s, a) => s + a.p, 0) / d.tasks.length;
  // The cake is safe while the team is out on a detour; it waits for them to come back.
  c.live = false;
  if (d.progress >= 1 && (j !== 3 || d.leg)) {
    d.returning = !up.some((p) => near(p, c, 6, 2));
    if (!d.returning) {
      d.tasks = [];
      d.progress = -1;
      d.giant = 0;
      h.roof = 0;
      c.live = true;
      w.events.push({ k: 'clear', x: c.x, y: c.y, z: c.z });
      return true;
    }
  }
  if (!d.returning) {
    topUp(w, up, Math.round(45 * party(w)), 4, true, 0.45);
    d.rushT -= dt;
    if (d.clock === dt || d.rushT <= 0) {
      d.rushT = 14;
      for (const a of d.tasks) {
        if (a.p >= 1) continue;
        const [x, y, z] = [
          [-13, -3.2, -4],
          [-99, 5, -37],
          [-167, -6, -75],
          [-186, -6, -79.7],
          [375, -3.2, 1.1],
          [409, 3.6, 1],
          [394, 4, 278],
        ][a.j];
        for (let k = 0; k < Math.ceil(3 * party(w)); k++)
          d.queue.push({ kind: FRANK, at: { kind: 'walk', x, y, z, spread: 0.5 }, aggro: true });
      }
      w.events.push({ k: 'rush' });
    }
  }
  return false;
}

// --- Taxis (the block only) ------------------------------------------------------
// One every few seconds, the two lanes in turn (level1.js TAXI). They stop for the crosswalk while it says
// walk, honk at anyone in the road ahead, and send players and hotdogs flying.
export const walkSignal = (time) => !MAP.seed && time % CROSSWALK.cycle < CROSSWALK.cycle / 2;

// Can a cab set off down lane l and never be near another? Only one at a time
// (the Groom, Dec 23: "two cars come at the same time, making it not possible
// to dodge. Don't allow that"). They all go at one speed, so it's enough that
// the one ahead, in either lane, is well on its way (one waiting at the
// crosswalk isn't), and that none on a cross street gets to the corner with it.
function clearRun(world, l) {
  const gap = TAXI.speed * TAXI.every;
  const mid = l.ax === 'x' ? 'z' : 'x';
  return world.taxis.every((t) => {
    const ax = t.ax ?? 'z';
    if (ax === l.ax) return Math.abs(t[mid] - l.at) > 10 || Math.abs(t[ax] - l.from) >= gap;
    const left = (l.at - t[ax]) * t.dir; // m it has to go to the corner (less than none: it's through)
    return left < -TAXI.halfL * 2 || (t[l.ax] - l.from) * l.dir - left >= gap;
  });
}

function stepTaxis(world, d, dt) {
  const st = pool(d);
  const active = (st === 'block' || st === 'breaker') && d.cheers <= 0;
  // (the street the cart's in: round a corner, they come down the next one)
  const seg = world.cart ? alongRoute(world.cart.x, world.cart.z).seg : 0;
  const lanes = LANES.filter((l) => l.seg === seg);
  if (active) {
    d.taxiT -= dt;
    const l = lanes[d.taxiLane % lanes.length];
    if (d.taxiT <= 0 && l && clearRun(world, l)) {
      d.taxiT = TAXI.every;
      d.taxiLane++;
      world.taxis.push({ ...(l.ax === 'x' ? { x: l.from, z: l.at } : { x: l.at, z: l.from }), ax: l.ax, dir: l.dir, end: l.to, honkT: 0 });
    }
  }
  const walk = walkSignal(world.time);
  const h = world.horde;
  for (const t of world.taxis) {
    // (along the way it drives, and across it)
    const [A, B] = t.ax === 'x' ? ['x', 'z'] : ['z', 'x'];
    t.honkT -= dt;
    // the stop line, while the crosswalk says walk
    const front = t[A] + t.dir * TAXI.halfL;
    const line = t.dir < 0 ? CROSSWALK.z1 + 0.3 : CROSSWALK.z0 - 0.3;
    const atLine = walk && (t.dir < 0 ? front >= line && front - TAXI.speed * dt * 4 < line : front <= line && front + TAXI.speed * dt * 4 > line);
    if (!atLine) t[A] += t.dir * TAXI.speed * dt;
    // honk at anyone in the road ahead
    for (const p of world.players.values()) {
      if (p.c.down || p.m.y > 1) continue;
      const ahead = (p.m[A] - t[A]) * t.dir;
      if (Math.abs(p.m[B] - t[B]) < 1.6 && ahead > 0 && ahead < 16 && t.honkT <= 0) {
        t.honkT = 2.5;
        world.events.push({ k: 'honk', x: t.x, z: t.z });
      }
      // hit
      if (!atLine && Math.abs(p.m[B] - t[B]) < TAXI.halfW + 0.35 && Math.abs(p.m[A] - t[A]) < TAXI.halfL + 0.35 && p.m.y < 1 && !p.c.down) {
        const side = p.m[B] >= t[B] ? 1 : -1;
        p.m['v' + B] = side * 7;
        p.m['v' + A] = t.dir * 6;
        p.m.vy = 5;
        p.m.g = 0;
        p.m[B] = t[B] + side * (TAXI.halfW + 0.45);
        world.hurt(p, 15, t.x, t.z, true);
        p.c.kd = Math.max(p.c.kd, 1);
        world.events.push({ k: 'taxihit', p: p.id, x: p.m.x, z: p.m.z });
        const onCrossing = p.m.z > CROSSWALK.z0 && p.m.z < CROSSWALK.z1 && walk;
        if (!onCrossing && world.time - d.lastJay > 20) {
          d.lastJay = world.time;
          say(world, 'jay');
        }
      }
    }
    // the cart: a cab that hits it wrecks the cake (CAB_HIT), and knocks
    // the cart out of its lane rather than driving through it
    const c = world.cart;
    if (c?.live && !atLine) {
      const off = c[B] - t[B];
      if (Math.abs(off) < TAXI.halfW + CART.radius && Math.abs(c[A] - t[A]) < TAXI.halfL + CART.radius) {
        if (!t.hitCart) {
          t.hitCart = true;
          c.hp = Math.max(0, c.hp - CAB_HIT);
          world.events.push({ k: 'cartcrash', x: c.x, y: c.y, z: c.z });
          world.events.push({ k: 'title', text: 'A cab hit the cake!' });
        }
        // (to whichever side of it is clear, the nearer first; hemmed in on
        // both, it's shoved along in front)
        const put = (a, b) => (A === 'x' ? { x: a, z: b } : { x: b, z: a });
        const to = [1, -1].map((s) => t[B] + s * (TAXI.halfW + CART.radius + 0.1)).sort((a, b) => Math.abs(a - c[B]) - Math.abs(b - c[B]))
          .map((b) => put(c[A], b)).find((q) => { const k = onRoute(q.x, q.z, seg); return Math.hypot(k.x - q.x, k.z - q.z) < 0.01 && !cartIn(q.x, q.z, c.head); });
        if (to) Object.assign(c, to);
        else {
          const q = put(t[A] + t.dir * (TAXI.halfL + CART.radius + 0.1), c[B]);
          Object.assign(c, onRoute(q.x, q.z, seg));
        }
      }
      // (and honks at it, in its lane ahead)
      const ahead = (c[A] - t[A]) * t.dir;
      if (Math.abs(off) < TAXI.halfW + CART.radius + 0.3 && ahead > 0 && ahead < CART_HONK && t.honkT <= 0) {
        t.honkT = 2.5;
        world.events.push({ k: 'honk', x: t.x, z: t.z });
      }
    }
    if (atLine) continue;
    for (let i = 0; i < h.used; i++) {
      if (!h.on[i] || h.y[i] > 1 || KINDS[h.kind[i]].boss) continue; // (a taxi doesn't flatten a boss)
      const [a, b] = A === 'x' ? [h.x[i], h.z[i]] : [h.z[i], h.x[i]];
      if (Math.abs(b - t[B]) < TAXI.halfW + 0.3 && Math.abs(a - t[A]) < TAXI.halfL + 0.3) {
        damageHotdog(h, i, 1e6, A === 'x' ? t.x - t.dir * 3 : t.x, A === 'x' ? t.z : t.z - t.dir * 3, 0, 0, world.events, null, 'taxi', world.time);
      }
    }
  }
  world.taxis = world.taxis.filter((t) => {
    const at = t.ax === 'x' ? t.x : t.z;
    return t.end === undefined ? at >= TAXI.z0 - 1 && at <= TAXI.z1 + 1 : (t.end - at) * t.dir > 0;
  });
}

// --- Snapshots -----------------------------------------------------------------
export function packDirector(world) {
  const d = world.dir;
  const c = world.cart;
  let boss = 0;
  if (d.stage === 'boss' || d.stage === 'franken') {
    const i = slotOf(world.horde, d.bossId);
    const max = d.bossMax ?? KINDS[d.stage === 'boss' ? BOSS : FRANKEN].hp;
    boss = i >= 0 ? [Math.ceil(world.horde.hp[i]), max, d.stage === 'franken' ? 1 : 0] : [0, max, d.stage === 'franken' ? 1 : 0];
    // Shub-Dogoth: its phase, the corner it's on, the one it's looking at
    // (rearing) and the safe one, the one it flooded last, s left, how full its
    // gut is (0 to 1), how far off sick (0 to 1), how far up it can heal (health),
    // and whether it's on its way back to a mustard pool
    const m = world.horde.mass;
    if (d.stage === 'franken' && m) {
      const clean = [...world.players.values()].filter((p) => !p.sauce).length;
      const full = FRANKEN_MOVES.gut * Math.max(1, clean);
      boss.push(m.ph, m.corner, m.aim, m.safe, m.from, Math.round(m.t * 10) / 10, Math.round(Math.min(1, m.gut / full) * 100) / 100, Math.round(Math.min(1, m.fed / enough(clean)) * 100) / 100, boss[0] > 0 ? Math.ceil(Math.min(max, m.top)) : 0, m.back ? 1 : 0);
    }
  }
  const run = world.run;
  return {
    st: d.stage,
    ...(d.stage === 'leave' ? { ab: [...world.players.values()].filter((p) => !p.bot && aboard(p.m)).length, of: [...world.players.values()].filter((p) => !p.bot).length, ...(d.go !== undefined ? { go: Math.round((d.t - d.go) * 10) / 10 } : {}) } : {}),
    clingers: c?.live ? world.horde.tgt.some((v, i) => v === 2 && world.horde.on[i]) : false,
    tasks: d.tasks.map((a) => ({ ...a, p: Math.floor(a.p * 100) / 100 })),
    returning: d.returning,
    giant: d.giant,
    leg: d.leg,
    clock: Math.floor(d.clock),
    ...(d.explore ? { explore: true } : {}),
    ...(d.sp && ['spill', 'block'].includes(d.stage) ? { sp: [d.sp.c.x, d.sp.c.z, d.sp.at.x, d.sp.at.z].map((v) => Math.round(v * 100)).concat(d.sp.n) } : {}), // (what's left of him stays there: spillview.js)
    ...(d.stage === 'lab' && d.lock ? { lk: d.lock } : {}),
    ...(d.stage === 'ward' && d.q ? { q: packWard(d.q) } : {}),
    ...(['chem', 'bride'].includes(d.stage) && d.c ? { cm: packChem(d.c) } : {}),
    ...(d.stage === 'bride' && d.c ? { br: packBride(d.c) } : {}),
    ...(d.stage === 'leaps' && d.lv ? { lp: packLeaps(d, [...world.players.values()]) } : {}),
    ...(d.stage === 'ambush' ? { ld: carrier(world) } : {}), // (who's got the magnet: ambushview.js)
    ...(d.stage === 'decks' && d.dk ? { dk: packDecks(d) } : {}),
    ...(d.stage === 'beehive' && d.bh ? { bh: packHive(d.bh) } : {}),
    t: Math.round(d.t * 10) / 10, ...(d.stage === 'nearly' && world.wait ? { wt: 1 } : {}),
    cp: world.checkpoint,
    sec: d.section,
    tm: d.timer < 0 ? -1 : Math.ceil(d.timer),
    pr: d.progress < 0 ? -1 : Math.round(Math.min(1, d.progress) * 1000) / 1000,
    ch: Math.round(d.cheers * 10) / 10,
    fd: Math.round(d.fade * 10) / 10,
    esb: d.esb,
    sig: walkSignal(world.time) ? 1 : 0,
    cart: c
      ? [
          Math.round(c.x * 100),
          Math.round(c.y * 100),
          Math.round(c.z * 100),
          Math.round(c.yaw * 100),
          Math.ceil(c.hp),
          c.live ? 1 : 0,
          c.moving ? 1 : 0,
        ]
      : 0,
    boss,
    // the cart run: [m pushed, stands reached, stands in all]
    run: run && ['stroll', 'block'].includes(d.stage) ? [Math.round(run.at * 10) / 10, run.next, run.plan.length] : 0,
    op: c?.op ?? 0,
    ph: d.phase,
    goal: goalOf(world),
    hold: d.tasks.some((a) => a.p < 1 && a.j !== 1) ? 1 : 0,
    sf: d.wait >= 0 ? 1 : 0,
    rm: d.stage === 'regroup' ? d.room : d.wait,
  };
}


// Where the objective is (the HUD's marker; the test bot's destination): [x, y, z]
function goalOf(world) {
  const d = world.dir;
  if (d.wait >= 0) {
    // out of the safe room: up to its door, which opens, then through it
    const r = ROOMS[d.wait];
    const g = world.gates[r.gate] ? r.in : r.out;
    return [g.x, g.y, g.z];
  }
  switch (d.stage) {
    case 'walkup':
      return [BLOCK_CART.x, 0, BLOCK_CART.z + 1.5];
    case 'regroup': {
      const at = CHECKPOINTS[ROOMS[d.room].cp];
      return [at.x, at.y, at.z];
    }
    case 'lab':
      return [LAB_DOORS[0], LAB_UP, LAB_FRONT + 0.8];
    case 'subway':
      return [-163.5, -6, -73];
    case 'leave': {
      const at = metroSpot(METRO.doors[3], -67.6);
      return CITY.subway.length && d.go === undefined ? [at.x, METRO.y, at.z] : null;
    }
    default: {
      const a = d.tasks.find((a) => a.p < 1);
      const c = world.cart;
      if (a) return a.at;
      return c && d.stage !== 'done' ? [c.x, c.y, c.z] : null;
    }
    case 'franken':
    case 'boss': {
      const i = slotOf(world.horde, d.bossId);
      return i >= 0 ? [world.horde.x[i], world.horde.y[i], world.horde.z[i]] : null;
    }
  }
}

// For the boss's summons (specials.js, through the horde's ctx.spawn): a
// kind at a point, or at one of the stage's spawn points
export function summon(world, kind, at, aggro) {
  const standing = [...world.players.values()].filter((p) => !p.c.down);
  const where = at ?? pickSpawn(world, SPAWNS[pool(world.dir)] ?? SPAWNS.island, standing);
  if (where) world.dir.queue.push({ kind, at: where, aggro });
}
