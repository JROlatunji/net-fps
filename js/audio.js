// Every sound in the game, played. What each one is made of, and how loud it
// is, is scripts/sounds.py: it packs them all into audio/sounds.bin (short
// recordings and synthesis, kept the PlayStation's way: mono, 22 kHz, 4 bits a
// sample). Which one each thing in the game makes is EVENTS below.
//
// The mix, loudest first: Grace, over everything; specials and Shub-Dogoth;
// kills; your own blows; everybody else's; the hotdogs' voices; the music; the
// street. Everything but Grace goes through one limiter, and dips while she talks.
//
// Where a sound is: one with a place is quieter, duller and more echoey the
// further off it is, and comes from its side. Your own are in your head.
import { MASS, FRANK, BRUISER, SHIELD, LASSO, WIENER, BOMBER, BOSS, DRESSED, PSYCHO, BREAKER, DRUNK, RAT, BURNT, DUMMY, devotee, FRANKEN, INTERN } from './horde.js';

const PACK = 'audio/sounds.bin';
const OTHERS = 0.55; // somebody else's blows, next to yours
const MAX_VOICES = 34; // sounding at once: past it the quiet ones are dropped
const GAP = { frankGo: 0.22, frankDie: 0.09, wienerGo: 0.3, cornGo: 0.4, hurt: 0.12, hurtHigh: 0.12, sdFlinch: 0.5, special: 0.6, horde: 3 }; // s at least between two of one
const CROWD = 3; // of one sound at one moment (a heavy into a crowd is three hits, not eight)
const STEADY = new Set(['ready', 'full', 'checkpoint', 'title', 'clear', 'fail', 'demo', 'bell', 'uiMove', 'uiClick', 'uiBack', 'uiStart', 'revive', 'heal', 'trainHorn', 'boatHorn', 'nope', 'special', 'horde', 'wipe', 'honk']); // (always at their own pitch)

// The echo, by where you are: [how much, how long (s), how dull (Hz), slaps back off the walls (s)]
const ROOMS = {
  street: [0.2, 0.9, 2600, [0.09, 0.17, 0.27]],
  room: [0.24, 0.32, 3600, [0.012, 0.021]],
  tunnel: [0.5, 2.1, 2200, [0.05, 0.11, 0.19, 0.31]],
  open: [0.07, 0.8, 1800, [0.4]],
};
const FAR = ['farSiren', 'farHonk', 'farHonk', 'farDog', 'farGroan', 'farBreak']; // the city, now and then

// What each guest swings, and what it does to a hotdog
const ARMS = {
  groom: ['swing', 'hitBottle'], bestman: ['swing', 'hitBottle'], crasher: ['swing', 'hitBeer'], bartender: ['swing', 'hitBeer'],
  manager: ['swingHeavy', 'hitShield'], caterer: ['swing', 'hitSauce'], dj: ['swing', 'hitMic'], maid: ['swingFlowers', 'hitBouquet'],
  flower: ['throw', 'hitDaisy'], ring: ['swingSword', 'hitSword'], ex: ['swingClaw', 'hitClaw'], photo: ['', 'hitLight'], mother: ['swing', 'hitShield'],
};
const HIGH = new Set(['maid', 'flower', 'ex', 'photo', 'mother']); // (whose voice is the higher one)
export const SPECIALS = { manager: 'glare', crasher: 'grenade', photo: 'trap', dj: 'bassDrop', caterer: 'squirt', maid: 'bouquet', flower: 'petals', ring: 'vanish', bartender: 'skull', ex: 'scream' };

// The hotdogs' voices: [an attack coming, dying, wandering about]
const THROATS = {
  [FRANK]: ['frankGo', 'frankDie', 'frankIdle'], [BRUISER]: ['bruiserGo', 'bruiserDie', 'bruiserIdle'], [SHIELD]: ['cornGo', 'cornDie', 'cornIdle'],
  [LASSO]: ['lassoGo', 'lassoDie', 'lassoIdle'], [WIENER]: ['wienerGo', 'wienerDie', 'wienerIdle'], [BOMBER]: ['', '', 'bomberIdle'], [BURNT]: ['bruiserGo', 'bruiserDie', ''], [BOSS]: ['fatherGo', 'fatherDie', ''],
  [DRESSED]: ['bruiserGo', 'bruiserDie', 'bruiserIdle'], [PSYCHO]: ['sdRear', 'bruiserDie', 'bruiserGo'], [BREAKER]: ['', '', 'bomberIdle'], [RAT]: ['wienerGo', 'wienerDie', 'wienerIdle'],
  [DRUNK]: ['', 'bruiserDie', 'sdGrope'],
  [INTERN]: ['bruiserGo', 'bruiserDie', 'bruiserIdle'], // (borrowed, till it has its own)
};

// What everything that happens sounds like. s: the sounds, s.sfx(name, level, delay);
// e: the event; w: who it was: { mine, kind (the hotdog's), role (the guest's), wet (you, in a pool) }
const WEDDING = {
  doors: (s) => (s.sfx('clang', 1.2, 0, 0.45), s.sfx('crash', 0.5, 0.5, 0.5)),
  organ: (s) => s.sfx('organ', 0.9),
  heads: (s) => (s.sfx('sour', 0.7), s.sfx('sdFlinch', 0.7, 0.1, 1.5)),
  chimes: (s) => [0, 4, 7, 12, 16, 12].forEach((n, k) => s.sfx('bell', 0.5, k * 0.42, 1.5 * 2 ** (n / 12))),
  sour: (s) => s.sfx('sour', 1.1, 0, 0.7),
  roar: (s) => (s.sfx('sdRoar', 1.6, 0, 0.8), s.sfx('scream', 1.3, 0.05, 0.5)),
  smash: (s) => (s.sfx('crash', 1.3), s.sfx('boxBreak', 1.2, 0.05), s.sfx('bruiserDie', 0.8, 0.12, 1.3)),
  grab: (s) => s.sfx('grab', 1.4, 0, 0.7),
  scream: (s) => s.sfx('scream', 1.2, 0, 1.15),
  gulp: (s) => (s.sfx('sdEat', 1.5), s.sfx('gulp', 1.6, 0.5, 0.8)),
  ring: (s) => (s.sfx('bell', 1.3, 0, 0.6), s.sfx('ready', 1, 0.1, 0.6)),
  cords: (s) => [0, 0.09, 0.17, 0.26].forEach((t) => s.sfx('clang', 1.4, t, 0.6)) || s.sfx('thunder', 1.2, 0.3),
  pull: (s) => (s.sfx('sdRumble', 0.9, 0, 1.6), s.sfx('ready', 0.7, 0.1, 0.4)),
  blow: (s) => (s.sfx('sdRear', 1.6, 0, 0.55), s.sfx('thunder', 1.2, 0.1, 0.6)),
  // (it quenches. Cold: it hisses, and cracks; and then the heat: burst)
  ray: (s) => (s.sfx('flood', 1.2, 0, 1.5), s.sfx('acid', 1.2, 0.1, 0.5), s.sfx('sdRumble', 1, 0.5, 1.7), s.sfx('ready', 0.8, 1.5, 0.35)),
  burst: (s) => (s.sfx('bomberBurst', 1.6, 0, 0.5), s.sfx('thunder', 1.6, 0, 0.7), s.sfx('grenade', 1.2, 0.1, 0.7), s.sfx('thunder', 1.3, 0.7, 0.6)),
  quench: (s) => (s.sfx('flood', 1.4, 0, 1.4), s.sfx('acid', 1.3, 0.1, 0.5), s.sfx('ready', 0.8, 0, 0.25)),
  ringoff: (s) => (s.sfx('clang', 1.5, 0, 0.4), s.sfx('clang', 1, 0.55, 0.5), s.sfx('clang', 0.6, 0.9, 0.6)),
  cough: (s) => (s.sfx('sdRear', 1.4, 0, 0.8), s.sfx('squirt', 1.4, 0.05, 0.6)),
  flop: (s) => (s.sfx('sdFlinch', 1, 0, 0.8), s.sfx('squirt', 0.9, 0.05, 0.5)),
  // (from the outside, when the pump gets going: her stomach)
  gurgle: (s) => (s.sfx('sdBurp', 1.6, 0, 0.55), s.sfx('flood', 1.3, 0.05, 0.7), s.sfx('gulp', 1.5, 0.35, 0.5), s.sfx('squirt', 1.2, 0.1, 0.4)),
  pop: (s) => (s.sfx('grenade', 0.55, 0, 1.5 + 0.5 * Math.random()), s.sfx('boxBreak', 0.5, 0.02, 1.4)),
  bigpop: (s) => (s.sfx('grenade', 1.3, 0, 0.8), s.sfx('bomberBurst', 1.2, 0.02, 0.8), s.sfx('sdFlinch', 1.2, 0.1, 0.9)),
  // (her end: it won't catch; it's dead; and out it all comes)
  fizz: (s) => (s.sfx('ready', 0.9, 0, 0.35), s.sfx('squirt', 0.7, 0.1, 0.3)),
  ringdead: (s) => (s.sfx('ready', 1.2, 0, 0.2), s.sfx('sour', 1.1, 0.05, 0.5)),
  fluxed: (s) => (s.sfx('squirt', 1.8, 0, 0.45), s.sfx('flood', 1.6, 0.02, 1.1), s.sfx('splat', 1.7, 0.15, 0.7), s.sfx('splat', 1.4, 0.5, 0.9), s.sfx('sdBurp', 1, 0.1, 0.5)),
  // (and the door: it hums, and groans; it's rolling; and it's stopped)
  pry: (s) => (s.sfx('sdRumble', 1.6, 0, 1.2), s.sfx('ready', 1.2, 0.1, 0.4), s.sfx('thunder', 0.9, 0.5, 1.8), s.sfx('clang', 0.9, 1, 0.4)),
  hatch: (s) => (s.sfx('sdRumble', 1.9, 0, 0.7), s.sfx('clang', 1.2, 0.2, 0.35), s.sfx('clang', 1, 0.9, 0.3), s.sfx('clang', 0.9, 1.6, 0.3)),
  wall2: (s) => (s.sfx('sdLand', 1.8, 0, 0.6), s.sfx('crash', 1, 0.03, 0.5)),
  steps: (s) => [0, 0.9, 1.8].forEach((t) => s.sfx('sdLand', 0.8, t, 1.2)),
  wall: (s) => (s.sfx('sdCrash', 1.8), s.sfx('crash', 1.6, 0.1, 0.6), s.sfx('thunder', 1.2, 0.4)),
  bay: (s) => (s.sfx('clang', 1.3, 0.6, 0.5), s.sfx('clang', 1, 1.6, 0.4)),
  light: (s) => (s.sfx('bomberBurst', 1.5, 0, 0.5), s.sfx('thunder', 1.4, 0.1, 0.8), s.sfx('sdRumble', 1.6, 0.2)),
  liftoff: (s) => (s.sfx('thunder', 1.8, 0, 0.6), s.sfx('sdRumble', 1.8, 0.4, 0.8), s.sfx('thunder', 1.4, 1.8, 0.5), s.sfx('cheers', 1, 1.2)),
  count: (s) => (s.sfx('bell', 0.9, 0, 0.8), s.sfx('clang', 0.4, 0, 1.4)),
  arms: (s) => (s.sfx('clang', 1.3, 0, 0.35), s.sfx('clang', 0.9, 0.5, 0.45)),
  through: (s) => (s.sfx('sdErupt', 1.2, 0, 0.7), s.sfx('cheers', 1.1, 0.4)),
  boosters: (s) => (s.sfx('bomberBurst', 1.4, 0, 0.6), [0, 0.12, 0.24, 0.36].forEach((t) => s.sfx('clang', 1.1, t, 0.4))),
  cutoff: (s) => (s.sfx('clang', 0.7, 0, 0.3), s.sfx('flood', 0.4, 0.05, 1.8)),
};
// Level 3's opening (level3.js OPEN_NOISES). There's no air out there: so it's low, and a long way off
const SPACE = {
  burn: (s) => (s.sfx('flood', 0.9, 0, 0.45), s.sfx('sdRumble', 0.9, 0, 0.7), s.sfx('burn', 0.6, 0.4, 0.6)),
  reveal: (s) => (s.sfx('sdRumble', 0.9, 0, 0.45), s.sfx('thunder', 0.7, 0.2, 0.35)),
  scratch: (s) => [0, 0.21, 0.5, 0.68, 1.05].forEach((t, n) => s.sfx('clang', 0.22 + 0.05 * (n % 2), t, 1.9 + 0.3 * (n % 3))),
  lit: (s) => (s.sfx('burn', 0.9, 0, 0.7), s.sfx('ready', 0.5, 0, 0.4)),
  shut: (s) => (s.sfx('clang', 0.8, 0, 0.4), s.sfx('sdLand', 0.5, 0.03, 0.7)),
  helmet: (s) => (s.sfx('clang', 0.35, 0, 1.3), s.sfx('squirt', 0.25, 0.05, 1.6)),
  gone: (s) => (s.sfx('grenade', 1.3, 0, 0.5), s.sfx('thunder', 1, 0.04, 0.6), s.sfx('boxBreak', 1.1, 0.02, 0.5), s.sfx('flood', 1, 0.1, 1.5), s.sfx('squirt', 0.7, 0.1, 0.5)),
  air: (s) => (s.sfx('flood', 0.8, 0, 1.6), s.sfx('squirt', 0.7, 0, 0.6), s.sfx('flood', 0.6, 1.4, 1.3)),
  dock: (s) => (s.sfx('clang', 0.9, 0, 0.35), s.sfx('sdLand', 0.6, 0.02, 0.6)),
  // (hands and feet on the hull, a lot of them; and whoever they've got, over a radio)
  hunt: (s) => Array.from({ length: 22 }, (_, n) => s.sfx('boxBreak', 0.2 + 0.012 * n, n * 0.11, 0.7 + 0.25 * Math.sin(n * 5))),
  caught: (s) => (s.sfx('sdLand', 0.9, 0, 0.7), s.sfx('grab', 0.9, 0.03, 0.7), s.sfx('scream', 0.4, 0.1, 1.3)),
  // (the astronauts: it takes; the suit goes; and that's a Frank)
  swell: (s) => (s.sfx('ready', 0.9, 0, 0.35), s.sfx('sdRumble', 0.8, 0, 0.9), s.sfx('scream', 0.35, 0.15, 1.2)),
  // (bones; the three of them, over the radio; the suit, and what's in it; and out it comes)
  snap: (s) => (s.sfx('boxBreak', 1.1, 0, 1.5), s.sfx('boxBreak', 0.8, 0.03, 0.8), s.sfx('squirt', 0.5, 0.02, 0.8)),
  howl: (s) => (s.sfx('scream', 1.3, 0, 0.95), s.sfx('scream', 1, 0.28, 1.2), s.sfx('hurtHigh', 1, 0.1, 0.7), s.sfx('hurt', 1, 0.5, 0.6)),
  rip: (s) => (s.sfx('splat', 1.5, 0, 0.6), s.sfx('squirt', 1.3, 0.02, 0.5), s.sfx('boxBreak', 0.9, 0, 0.6), s.sfx('sdRear', 0.7, 0.05, 0.9)),
  guts: (s) => [0, 0.16, 0.3, 0.42, 0.6, 0.85].forEach((t, n) => (s.sfx('splat', 1, t, 0.7 + 0.12 * (n % 3)), s.sfx('gulp', 0.7, t + 0.05, 0.5 + 0.1 * (n % 2)))),
  burst: (s) => (s.sfx('bomberBurst', 1, 0, 0.9), s.sfx('squirt', 1.4, 0.02, 0.45), s.sfx('splat', 1.2, 0.03, 0.8), s.sfx('turned', 1, 0.05)),
  frank: (s) => (s.sfx('frankIdle', 1.3, 0, 0.8), s.sfx('frankGo', 1.4, 0.45, 0.9)),
  lords: (s) => (s.sfx('sdRumble', 1, 0, 0.4), s.sfx('organ', 0.35, 0.1, 0.5)),
  neck: (s) => [0, 0.5, 0.95, 1.35, 1.7, 2].forEach((t, n) => s.sfx('boxBreak', 0.4 + 0.05 * n, t, 0.6 + 0.05 * n)),
  hush: (s) => s.sfx('sdLand', 1.1, 0, 0.45),
  // (ambush.js: all of you, at once; no room left in the helmet; all of it going back in; and the cake, and going up to her)
  choke: (s) => [0, 0.3, 0.55, 0.9, 1.2, 1.6].forEach((t, n) => (s.sfx('gulp', 1, t, 0.45 + 0.07 * (n % 3)), s.sfx('squirt', 0.5, t + 0.08, 0.5), n % 2 || s.sfx('hurt', 0.55, t, 0.5 + 0.06 * n))),
  suck: (s) => [0, 0.12, 0.26, 0.4, 0.58, 0.8].forEach((t, n) => (s.sfx('gulp', 0.9, t, 0.8 + 0.16 * n), s.sfx('squirt', 0.6, t + 0.03, 0.8 + 0.2 * n))),
  bloom: (s) => (s.sfx('organ', 0.4, 0, 2), s.sfx('flood', 0.6, 0.1, 1.7), [1.5, 2, 2.5, 3, 4].forEach((r, n) => s.sfx('bell', 0.4, 0.22 * n, r))),
  swoop: (s) => (s.sfx('flood', 0.55, 0, 0.35), s.sfx('sdRumble', 0.45, 0.2, 0.5)),
  allscream: (s) => (s.sfx('hurtHigh', 1.2, 0, 0.8), s.sfx('hurt', 1.2, 0.07, 0.75), s.sfx('scream', 0.9, 0.12, 1.3), s.sfx('hurtHigh', 1, 0.36, 0.95), s.sfx('hurt', 1, 0.5, 0.6)),
  angel: (s) => (s.sfx('organ', 0.35, 0, 1.5), [1, 1.25, 1.5, 2, 2.5].forEach((r, n) => s.sfx('bell', 0.5 - 0.05 * n, 0.16 * n, r))),
  // (it's at the window; and the shutter comes down on it)
  bang: (s) => (s.sfx('sdLand', 1, 0, 0.8), s.sfx('clang', 0.5, 0.02, 0.7), s.sfx('frankGo', 1, 0, 0.9)),
  // (the switch, and the door out rolling back, and all the air going with it)
  switch: (s) => (s.sfx('clang', 0.7, 0, 1.4), s.sfx('ready', 0.4, 0.05, 1.2), s.sfx('sdRumble', 0.7, 0.25, 1.3), s.sfx('flood', 1, 0.4, 1.5), s.sfx('squirt', 0.6, 0.4, 0.5), s.sfx('clang', 1, 1.35, 0.45)),
  // (they look up: a tick each, more and more of them)
  wake: (s) => Array.from({ length: 16 }, (_, n) => s.sfx('boxBreak', 0.12 + 0.012 * n, 1.25 * (n / 16) ** 0.7, 1.5 + 0.4 * Math.sin(n * 7))),
  seen: (s) => (s.sfx('scream', 1.2, 0, 0.55), s.sfx('sour', 1.2, 0, 0.6), s.sfx('thunder', 1, 0, 0.6)),
};
// What comes out of the cart guy (spill.js)
const SPILL = {
  mark: (s) => (s.sfx('burn', 0.8, 0, 0.8), s.sfx('burn', 0.6, 1.1, 0.65)),
  lit: (s) => s.sfx('ready', 1, 0, 0.5),
  swell: (s) => (s.sfx('sdBurp', 1.1, 0, 0.5), s.sfx('gulp', 1.3, 0.3, 0.5), s.sfx('squirt', 0.8, 0.5, 0.45), s.sfx('sdRumble', 0.6, 0.2, 1.5)),
  snap: SPACE.snap,
  howl: (s) => (s.sfx('hurt', 1.2, 0, 0.6), s.sfx('scream', 1.1, 0.15, 0.7), s.sfx('hurt', 0.8, 0.6, 0.45)),
  rip: SPACE.rip,
  guts: SPACE.guts,
  run: (s) => Array.from({ length: 14 }, (_, n) => s.sfx(n % 3 ? 'gulp' : 'splat', 0.35 + 0.02 * n, n * 0.22, 0.6 + 0.12 * (n % 4))),
  gone: (s) => (s.sfx('sdLimp', 0.9, 0, 1.3), s.sfx('splat', 1.1, 0.25, 0.5)),
  stand: (s) => (s.sfx('squirt', 0.8, 0, 0.6 + 0.3 * Math.random()), s.sfx('frankIdle', 0.7, 0.05, 0.8 + 0.3 * Math.random())),
  turn: (s) => (s.sfx('frankGo', 1.4, 0, 0.8), s.sfx('horde', 1, 0.1)),
};
const EMERGE = { sign: 'burn', lit: 'ready', rumble: 'sdRumble', gulp: 'gulp', peek: 'sdPeek', burst: 'sdErupt', land: 'sdLand', crash: 'sdCrash', eat: 'sdEat', roar: 'sdRoar', block: 'sdBlock' };
const DYING = { choke: 'sdChoke', blow: 'sdBlow', limp: 'sdLimp', open: 'sdOpen', sink: 'sdSink', grope: 'sdGrope', under: 'sdUnder', burp: 'sdBurp', launch: 'sdBlow', star: 'bell' };
const EVENTS = {
  // --- fighting ---
  hit(s, e, w) {
    const heavy = e.cause === 'heavy';
    if (w.kind === DUMMY) return s.sfx('box');
    if (w.kind === FRANKEN && heavy) s.sfx('sdFlinch', 0.8, 0.04);
    if (e.cause === 'push' || e.cause === 'ally') return s.sfx('heavy', 0.45);
    if (heavy || e.cause === 'light' || e.cause === 'camera') s.sfx(ARMS[w.role]?.[1] ?? 'hitBottle', heavy ? 1.25 : 1);
    else if (e.cause !== 'boom') s.sfx('hitBouquet', 0.6); // (a special's own sound is the big one)
    if (heavy) s.sfx('heavy');
  },
  swing: (s, e, w) => !w.mine && !e.n && e.cause !== 'push' && s.sfx(ARMS[w.role]?.[0], 0.7), // (somebody else's, and it missed)
  kill(s, e, w) {
    if (e.kind === FRANKEN) return; // (it has a scene of its own to die in)
    if (e.kind === DUMMY) return s.sfx('boxBreak');
    if (e.cause === 'light' || e.cause === 'heavy' || e.cause === 'camera') s.sfx(ARMS[w.role]?.[1] ?? 'hitBottle', 0.8);
    if (devotee(e.kind)) return; // (nothing wet in them: implode.js)
    s.sfx(e.kind === BRUISER || e.kind === BOSS ? 'killBig' : 'kill');
    if (e.kind === SHIELD) s.sfx('shieldBreak', 0.5);
    if (THROATS[e.kind]?.[1]) s.sfx(THROATS[e.kind][1], w.mine ? 0.9 : 1, 0.03);
  },
  windup: (s, e) => s.sfx(THROATS[e.kind]?.[0]),
  hurt(s, e, w) {
    if (w.wet && e.dmg <= 6) s.sfx('burn'); // (stood in acid)
    else if (w.mine) s.sfx(HIGH.has(w.role) ? 'hurtHigh' : 'hurt');
    else if (e.dmg > 6) s.sfx(HIGH.has(w.role) ? 'hurtHigh' : 'hurt', 0.45);
  },
  down: (s, e, w) => (w.mine ? s.sfx('down') : s.sfx('mateDown', 1.6)),
  clang: (s) => s.sfx('clang'),
  turned: (s) => (s.sfx('turned'), s.sfx('frankIdle', 1.2, 0.1, 0.8)),
  shielddown: (s) => s.sfx('shieldBreak'),
  lassowind: (s) => s.sfx('lassoGo', 1.2),
  lasso: (s, e, w) => s.sfx('lassoed', w.mine ? 1 : 0.8),
  pounce: (s) => s.sfx('wienerGo', 1.3),
  pin: (s, e, w) => s.sfx('pinned', w.mine ? 1 : 0.8),
  free: (s) => s.sfx('free'),
  knocked: (s) => s.sfx('knocked'),
  puff: (s) => s.sfx('bomberFuse'),
  burst: (s) => s.sfx('bomberBurst'),
  boom: (s) => s.sfx('grenade'),
  splash: (s) => s.sfx('burn'),
  splat: (s) => s.sfx('splat'),
  // --- the Dog Father ---
  bosswind: (s, e, w) => (w.kind === BOSS ? s.sfx('fatherGo') : e.move === 7 ? s.sfx('sdSlurp', 1.2) : e.move === 8 ? s.sfx('sdGag', 0.8) : null),
  summon: (s) => s.sfx('fatherCall'),
  swipe: (s) => s.sfx('swingHeavy', 1.8),
  slam: (s) => s.sfx('sdLand'),
  spray: (s) => s.sfx('squirt'),
  torch: (s) => s.sfx('special'),
  // --- the random city's ---
  shriek: (s) => (s.sfx('frankGo', 1.5, 0, 1.45), s.sfx('scream', 0.4, 0.05, 1.5)),
  rattle: (s) => s.sfx('sauceRattle', 1.1),
  ambush: (s) => (s.sfx('boxBreak', 1.4), s.sfx('crash', 0.5), s.sfx('frankGo', 1.4, 0.12, 1.2)),
  still: (s) => s.sfx('sdFlinch', 0.7, 0, 1.6),
  // --- specials ---
  pop: (s, e) => s.sfx(e.fizz >= 7 ? 'popBig' : 'pop'),
  bottleBurst: (s) => s.sfx('bottleBurst'),
  fizzready: (s, e, w) => w.mine && s.sfx('ready'),
  nope: (s, e, w) => w.mine && s.sfx('nope'),
  confetti: (s) => s.sfx('confetti'),
  toss: (s) => s.sfx('throw'),
  catch: (s, e, w) => w.mine && s.sfx('grab'),
  throw: (s) => s.sfx('throw', 1.2),
  grab: (s, e, w) => w.mine && s.sfx('grab'),
  heal: (s, e, w) => (e.up ? s.sfx('revive') : w.mine && s.sfx('heal')), // (up: back on their feet)
  drink: (s, e, w) => (w.mine || e.p === '*') && s.sfx('drink'),
  // --- the cart ---
  spill: (s, e) => SPILL[e.what]?.(s),
  carthit: (s) => s.sfx('cakeHit'),
  cartcrash: (s) => s.sfx('crash'),
  cartdown: (s) => s.sfx('cakeLost', 1.3),
  washed: (s, e, w) => w.mine && s.sfx('washed'),
  stand: (s) => s.sfx('bell'),
  // level 2: the organ as you're let in (and faster, at the reception), and the guests all turning round
  organ: (s, e) => s.sfx('organ', 0.9, 0, e.fast ? 1.45 : 1),
  turn: (s, e) => (s.sfx('sour', 1), s.sfx('scream', 0.8, 0.35), s.sfx('horde', 0.8, 0.5)),
  // level 2: the buttons, right or wrong, one coming out of the ceiling, one in costume, and the floor going
  press: (s) => s.sfx('heavy', 0.9),
  right: (s) => (s.sfx('cheers', 1), s.sfx('bell', 1.2, 0.3)),
  wrong: (s) => (s.sfx('sour', 1.2), s.sfx('nope', 1, 0.2)),
  duct: (s) => (s.sfx('clang', 0.5, 0, 0.6), s.sfx('boxBreak', 0.35, 0.5, 0.7)),
  // the concoction
  // the bride's punch, going along the pipes and into the jar, higher the fuller it gets (pour.js). e.s: s it takes
  pouring: (s, e) => {
    s.sfx('squirt', 1.1, 0, 0.5);
    for (let t = 0.15; t < 0.9; t += 0.6 / e.s) s.sfx('flood', 0.45, t * e.s, 1 + 1.1 * t);
  },
  brewed: (s) => (s.sfx('acid', 1), s.sfx('ready', 1.2, 0.2), s.sfx('sdGrope', 0.9, 0.4, 1.8)),
  drunksick: (s) => (s.sfx('sdGag', 1.1, 0, 1.35), s.sfx('splat', 1, 0.35, 0.8), s.sfx('sdGag', 0.8, 0.6, 1.5), s.sfx('splat', 0.9, 0.95, 0.9)),
  ratpack: (s) => (s.sfx('boxBreak', 0.9, 0, 0.8), s.sfx('wienerGo', 1.2, 0.1, 1.25), s.sfx('wienerIdle', 1.2, 0.3, 1.4), s.sfx('wienerGo', 1, 0.45, 1.5)),
  raton: (s, e, w) => (s.sfx('wienerGo', w.mine ? 1.3 : 0.6, 0, 1.5), w.mine && s.sfx('grab', 0.9, 0, 0.7)),
  under: (s, e, w) => (s.sfx('pinned', w.mine ? 1.1 : 1), s.sfx('wienerIdle', 1.3, 0.15, 1.3), s.sfx('wienerGo', 1.2, 0.3, 1.4)),
  offthem: (s) => s.sfx('free', 1.1),
  // (his robots, and a whole table each)
  tables: (s) => [0, 0.5, 1].forEach((t) => (s.sfx('boxBreak', 1.3, t, 0.6), s.sfx('sdLand', 1.6, t + 0.5, 1), s.sfx('clang', 1.2, t + 0.52, 0.5), s.sfx('crash', 0.9, t + 0.55, 0.7))),
  // (a row on its way over; another lot of tables thrown on top; and off it goes again. walls.js)
  rowgo: (s) => (s.sfx('sdLand', 1.4, 0.15, 1.2), s.sfx('cartShake', 1.3, 0.3, 0.8), s.sfx('door', 1.2, 0.35, 0.65), s.sfx('cartShake', 1.2, 1.1, 0.75)),
  rowshut: (s) => (s.sfx('clang', 1.7, 0, 0.5), s.sfx('sdLand', 1.3, 0.02, 1.3), s.sfx('crash', 1.2, 0.28, 0.8), s.sfx('boxBreak', 1, 0.3, 0.9)),
  rowopen: (s) => (s.sfx('crash', 1, 0, 1), s.sfx('cartShake', 1.1, 0.05, 1.3), s.sfx('door', 1.1, 0.1, 1.2)),
  chemland: (s) => (s.sfx('clang', 1.2, 0, 1.6), s.sfx('squirt', 0.9, 0.03, 0.7)),
  chemthrow: (s) => s.sfx('throw', 1.3),
  chemboom: (s) => (s.sfx('bomberBurst', 1.6), s.sfx('hitLight', 1, 0.05), s.sfx('acid', 1.2, 0.15)),
  // (splat, and then it hisses and spits all the way down)
  poured: (s) => (s.sfx('splat', 1.5), s.sfx('acid', 1.7, 0.05), s.sfx('flood', 0.8, 0.2), s.sfx('acid', 1.3, 0.75, 0.75), s.sfx('acid', 1.1, 1.5, 0.6), s.sfx('clang', 1, 2.5, 0.7)),
  moan: (s) => s.sfx('bruiserIdle', 1.3, 0, 0.62 + 0.3 * Math.random()), // (at the rehearsal)
  // the church: the wedding, and everything after it (bride.js, bridecut.js)
  wedding: (s, e) => WEDDING[e.what]?.(s),
  space: (s, e) => SPACE[e.what]?.(s),
  bridesweep: (s) => (s.sfx('throw', 1.6, 0, 0.5), s.sfx('sdRear', 0.7, 0, 0.8)),
  brideslam: (s) => (s.sfx('sdLand', 1.6), s.sfx('clang', 1, 0.05, 0.5)),
  // (fling.js: up it goes, humming; it's got you; and off it comes)
  levitate: (s) => (s.sfx('thunder', 0.5, 0, 2.2), s.sfx('ready', 0.7, 0.1, 0.4), s.sfx('clang', 0.6, 0.05, 0.5)),
  maglock: (s, e, mine) => (s.sfx('bell', mine ? 1.5 : 0.7, 0, 2.2), s.sfx('bell', mine ? 1.5 : 0.7, 0.14, 2.9)),
  fling: (s) => (s.sfx('throw', 1.7, 0, 0.55), s.sfx('swingHeavy', 1.3, 0.05, 0.6)),
  flung: (s, e) => (e.soft ? s.sfx('clang', 0.7, 0, 0.8) : (s.sfx('crash', 1.5), s.sfx('clang', 1.4, 0.03, 0.55), s.sfx('boxBreak', 1, 0.06))),
  torn: (s) => s.sfx('throw', 1.3, 0, 0.35),
  gulp: (s) => s.sfx('throw', 0.7, 0, 0.35),
  offfeet: (s) => (s.sfx('throw', 1.6, 0, 0.6), s.sfx('swingHeavy', 1.2, 0.1, 0.7)),
  eaten: (s) => (s.sfx('sdEat', 1.5), s.sfx('gulp', 1.4, 0.2), s.sfx('sdSlurp', 1, 0.1, 0.7)),
  // the pews (pews.js): all of them up at once, and down one after another; a pew full of them getting up
  pewsup: (s) => (s.sfx('thunder', 1.3, 0, 1.5), s.sfx('sdRumble', 1.2, 0.05, 1.3), s.sfx('boxBreak', 1.2, 0.1, 0.6), s.sfx('clang', 1, 0.2, 0.7)),
  pewland: (s) => (s.sfx('boxBreak', 1.1, 0, 0.6), s.sfx('sdLand', 0.7, 0, 1.3)),
  getup: (s) => (s.sfx('horde', 0.7), s.sfx('sdFlinch', 0.8, 0.1, 1.3), s.sfx('boxBreak', 0.4, 0.45, 1.2)),
  // what comes along the floor (sweeps.js): lining up, off it goes, and the far wall
  sweepup: (s) => (s.sfx('ready', 0.9, 0, 0.4), s.sfx('sdRumble', 0.9, 0.1, 1.5), s.sfx('clang', 0.8, 1.1, 0.6)),
  sweepgo: (s) => (s.sfx('throw', 1.8, 0, 0.4), s.sfx('sdRear', 1, 0, 0.7), s.sfx('boxBreak', 1, 0.1, 0.5)),
  sweepend: (s) => (s.sfx('crash', 1.1, 0, 0.7), s.sfx('boxBreak', 1.2, 0.04, 0.6)),
  pipesup: (s) => [0, 0.16, 0.3, 0.42].forEach((t, n) => s.sfx('clang', 1, t, 0.5 + 0.14 * n)) || s.sfx('sour', 0.8, 0.1, 0.8),
  pipedown: (s) => (s.sfx('clang', 1.6, 0, 0.4), s.sfx('sdLand', 1.2, 0, 0.8), s.sfx('sdRumble', 1.3, 0.1, 1.2)),
  pipecrash: (s) => (s.sfx('clang', 1.4, 0, 0.55), s.sfx('crash', 0.9, 0.05, 0.8), s.sfx('bell', 0.6, 0.1, 0.5)),
  // and her field (field.js): the ring going up, and down; the wall going up, and off it goes
  pulseup: (s) => (s.sfx('ready', 0.9, 0, 0.5), s.sfx('thunder', 0.5, 0.1, 2.2)),
  pulse: (s, e) => (s.sfx('sdLand', e.n ? 0.9 : 1.6), s.sfx('thunder', 1, 0.02, 1.7), s.sfx('squirt', 0.7, 0.05, 0.4)),
  wallup: (s) => (s.sfx('thunder', 1, 0, 1.2), s.sfx('ready', 1, 0.1, 0.35), s.sfx('ready', 0.8, 0.7, 0.5)),
  wallgo: (s) => (s.sfx('thunder', 1.3, 0, 1.9), s.sfx('squirt', 0.9, 0.05, 0.35)),
  fizzle: (s) => (s.sfx('squirt', 1, 0, 0.5), s.sfx('ready', 0.8, 0.1, 0.3)),
  // (stomach.js: here comes another; there you go; and there you are)
  gullet: (s) => (s.sfx('gulp', 1.5, 0, 0.7), s.sfx('sdSlurp', 0.9, 0.3, 0.6)),
  // (Dr Quench's out of the pump: a clang, and it goes everywhere)
  flux: (s) => (s.sfx('clang', 1.6, 0, 0.8), s.sfx('squirt', 1.7, 0.05, 0.5), s.sfx('splat', 1.7, 0.15, 0.7), s.sfx('flood', 1.4, 0.1, 1.1), s.sfx('wienerGo', 0.8, 0.2, 0.5)),
  leaving: (s) => (s.sfx('sdSlurp', 1.5, 0, 0.5), s.sfx('flood', 1, 0.1, 1.2), s.sfx('gulp', 1.2, 0.5, 0.6)),
  passed: (s) => (s.sfx('sdBurp', 1.2, 0, 0.6), s.sfx('splat', 1.6, 0.1), s.sfx('ready', 0.9, 0.5)),
  spat: (s, e) => (s.sfx('sdGag', 1.6, 0, 0.8), s.sfx('sdSlurp', 1.2, 0.15, 0.6), s.sfx('sdLand', 0.8, 0.5)),
  heave: (s) => (s.sfx('sdRear', 1.6, 0, 0.7), s.sfx('squirt', 1.5, 0.25, 0.5), s.sfx('acid', 1, 0.3, 0.7)),
  fence: (s) => (s.sfx('clang', 1.2, 0, 0.5), s.sfx('ready', 0.8, 0.05, 0.4)),
  cableoff: (s) => (s.sfx('bomberBurst', 1.6), s.sfx('thunder', 1.1, 0.05), s.sfx('scream', 1.3, 0.3, 0.45), s.sfx('cheers', 0.7, 0.9)),
  loot: (s) => (s.sfx('grab', 1.2), s.sfx('bell', 1.3, 0.1)),
  melted: (s) => (s.sfx('crash', 1.2, 2.7), s.sfx('cheers', 1, 2.9)),
  breaker: (s) => (s.sfx('boxBreak', 1.2), s.sfx('scream', 1.2, 0.2, 0.6), s.sfx('scream', 0.8, 0.45, 0.85), s.sfx('fatherCall', 0.7, 0.3)),
  spill: (s) => (s.sfx('squirt', 1.3, 0.05, 0.4), s.sfx('flood', 0.8, 0.1, 1.6), s.sfx('wienerGo', 1.4, 0.15, 1.3), s.sfx('wienerIdle', 1.3, 0.3, 1.5), s.sfx('wienerGo', 1.2, 0.45, 1.6)),
  staff: (s) => (s.sfx('clang', 1.1, 0, 0.55), s.sfx('ready', 0.8, 0.1, 0.4), s.sfx('fatherCall', 0.6, 0.15, 0.5)),
  breakburst: (s) => (s.sfx('bomberBurst', 1.8), s.sfx('scream', 1, 0.05, 0.8), s.sfx('splat', 1.4, 0.05)),
  cured: (s) => s.sfx('heal', 1),
  swarm: (s) => (s.sfx('crash', 1.1), s.sfx('scream', 1, 0.1, 0.8), s.sfx('scream', 0.9, 0.35, 1.15), s.sfx('sdRear', 0.9, 0.2), s.sfx('boxBreak', 0.8, 0.05, 0.7)),
  wave: (s, e) => (s.sfx('organ', 1, 0, [0.8, 1.15, 1.5][e.n]), e.n && s.sfx('scream', 0.9, 0.4, 0.7), e.n > 1 && (s.sfx('sdRear', 1, 0.8), s.sfx('scream', 1, 1.1, 1.1))),
  dressed: (s) => s.sfx('confetti', 0.7),
  floor: (s) => (s.sfx('crash', 1.3), s.sfx('door', 1.4, 0.1), s.sfx('scream', 1, 1.3, 0.8), s.sfx('scream', 0.8, 2.2, 1.1), s.sfx('scream', 0.9, 3.1, 0.7), s.sfx('sdRear', 0.8, 3.6)),
  sealed: (s) => (s.sfx('door', 1.3), s.sfx('checkpoint', 0.8, 0.4)),
  labdoor: (s) => (s.sfx('heavy', 0.8), s.sfx('door', 1.2, 0.05)),
  // --- Shub-Dogoth ---
  mustard: (s, e) => (s.sfx('mustard'), e.hit && s.sfx('turned', 1, 0.08)),
  sour: (s) => (s.sfx('flood', 0.8), s.sfx('mustard', 0.8)),
  massjump: (s) => s.sfx('sdJump'),
  massland: (s) => s.sfx('sdLand'),
  lash: (s) => s.sfx('sdLash'),
  mass: (s, e) => (e.ph === MASS.REAR ? s.sfx('sdRear') : e.ph === MASS.SICK ? s.sfx('sdSick') : null),
  emerge: (s, e) => s.sfx(EMERGE[e.what], e.what === 'gulp' ? 1.5 : 1),
  massdie: (s, e) => s.sfx(DYING[e.what] ?? 'sdBurp'),
  massflip: (s) => s.sfx('greened', 1.4),
  flood: (s) => (s.sfx('sdVomit'), s.sfx('flood', 0.9, 0.25)),
  choke: (s) => s.sfx('sdGag'),
  massrise: (s) => s.sfx('sdRise'),
  massself: (s) => s.sfx('sdGloat'),
  devour: (s) => s.sfx('sdSlurp'),
  healed: (s, e) => s.sfx(e.green ? 'sdHealBig' : 'sdHeal'),
  // --- the game's own ---
  rush: (s) => s.sfx('horde'),
  peak: (s) => s.sfx('horde'),
  special: (s) => s.sfx('special'),
  clear: (s) => s.sfx('clear'),
  title: (s, e) => (/ of 7 pieces/.test(e.text) ? s.sfx('cakeLost') : s.sfx('title', 0.8)),
  stage: (s, e) => !e.restart && e.stage === 'demo' && s.sfx('demo'),
  checkpoint: (s) => s.sfx('checkpoint'),
  cheers: (s) => s.sfx('cheers'),
  fail: (s) => s.sfx('fail'),
  wipe: (s) => s.sfx('wipe'),
  safe: (s) => s.sfx('door'),
  leave: (s) => s.sfx('door', 0.7),
  barriers: (s) => s.sfx('gate'),
  // --- the city ---
  honk: (s) => s.sfx('honk'),
  taxihit: (s, e, w) => (s.sfx('taxiHit', w.mine ? 1 : 0.8), s.sfx('screech', 0.6)),
  train: (s) => (s.sfx('trainHorn'), s.sfx('train', 1, 1)),
  depart: (s) => (s.sfx('door'), s.sfx('bell', 0.8), s.sfx('train', 1, 0.6)),
  horn: (s) => s.sfx('boatHorn'),
  blackout: (s) => (s.sfx('special'), s.sfx('horde', 1, 0.5)),
  shockwave: (s) => (s.sfx('uiStart', 1.4), s.sfx('grenade', 0.6)),
};
// (what's yours to hear in full wherever it was: the scene you're watching, not a place in the street)
const SCENES = new Set(['space', 'wedding', 'emerge', 'spill', 'massdie', 'title', 'stage', 'rush', 'peak', 'special', 'checkpoint', 'stand', 'cheers', 'fail', 'wipe', 'clear', 'cartdown', 'train', 'depart', 'horn', 'drink', 'blackout', 'shockwave', 'together', 'mad', 'spin', 'stopped', 'glass', 'readynow', 'organ', 'turn', 'labdoor']);
const NOWHERE = new Set(['safe', 'leave', 'barriers']);
const TAKES_TURNS = { title: ['demo', 'clear', 'fail', 'sdRoar', 'sdBurp', 'crash'] }; // (a title keeps quiet right after one of these)
const MUSIC_GAIN = 0.3; // the music at 100%, under the sounds (the track is mastered loud)
// The music follows the fighting (Jamal, Dec 20): it starts the first time a
// hotdog attacks, and fades away once nobody has attacked or been hit for a
// while, then comes back, from where it left off, when the fighting does
const ATTACKS = new Set(['windup', 'hurt', 'block', 'grab', 'lasso', 'bridesweep', 'brideslam', 'maglock', 'pulse', 'sweepgo', 'pipedown', 'wallgo']); // a hotdog attacking
const FIGHTING = new Set([...ATTACKS, 'hit', 'kill', 'down']); // ...or being hit
const CALM = 8; // s with no fighting before the music fades
const FADE_IN = 1;
const FADE_OUT = 4;
const CALM_GAIN = 0.4; // on level 2 it never stops (the Groom, Dec 27): this is how loud it is, of what it is in a fight, when there isn't one
// Grace's recordings: audio/grace/<line id>.mp3 (or .m4a, .wav), listed by
// the build in voices.json (scripts/build.mjs). No file, no sound.
const VOICES = 'audio/grace/';
const VOICE_GAIN = 1.1;
const CULT = new Set(['w_dear', 'w_thick', 'w_speak', 'w_v', 'w_g', 'w_all', 'w_palm1', 'w_palm2', 'w_palm3', 'w_palm4', 'w_palm5']); // the three who lead it (vows.js, palmed.js): the music gets out of their way
const LIMIT_BACK = 0.65; // (undoes the gain a browser's compressor adds by itself)

export class Sound {
  constructor() {
    this.ctx = null;
    this.volume = 0.6;
    this.ear = { x: 0, z: 0, yaw: 0 };
    this.at = null; // where the next sounds are (place)
    this.musicLevel = 0.5; // Settings > Music, 0 to 1
    this.song = MUSIC_URL; // which soundtrack (setLevel)
    this.track = null; // it, decoded ('loading' meanwhile)
    this.music = null; // its source while it plays
    this.musicFrom = 0; // where in the track it plays from next (s)
    this.musicT0 = 0; // when the track's start would have played (context time)
    this.started = false; // a hotdog has attacked
    this.lastFight = -Infinity;
    this.nonstop = false; // level 2: it's always on, and the fighting only turns it up and down (game.js updateEars)
    this.always = false; // level 3, once it's started: it's on, and as loud as in a fight (levelsong.js)
    this.loud = 0; // how loud it's going, or on its way to: 1 in a fight, CALM_GAIN on level 2 when there isn't one, 0 off
    this.fadeEnd = 0; // when a fade-out finishes (0: not fading out)
    this.takes = new Map(); // name → [AudioBuffer, gain] of each take
    this.last = new Map(); // name → { take, t, n }: the last one played
    this.loops = new Map(); // name → what's going round and round
    this.live = 0;
    // (fetched with the page, so it's ready by the first click)
    this.pack = fetch(PACK).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`${PACK}: ${r.status}`))));
    this.pack.catch((error) => console.warn('sounds: not loaded', error));
  }

  // Browsers only allow audio after a user gesture, so call this from a click handler.
  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.build(new AudioCtx());
      this.loadMusic();
      this.loadVoices();
      setInterval(() => {
        this.followFight();
        this.tidy();
      }, 250);
    }
    if (this.ctx.state !== 'running') this.ctx.resume();
  }

  // The desk: every sound → fx, loops → bed, music → its own; all dip under
  // Grace (under) and go through the limiter; she goes straight out
  build(ctx) {
    this.ctx = ctx;
    const gain = (v, to) => {
      const g = ctx.createGain();
      g.gain.value = v;
      if (to) g.connect(to);
      return g;
    };
    this.master = gain(this.volume, ctx.destination);
    this.voiceOut = gain(this.voicesOn === false ? 0 : 1, this.master);
    const limit = ctx.createDynamicsCompressor();
    for (const [k, v] of Object.entries({ threshold: -9, knee: 6, ratio: 12, attack: 0.002, release: 0.16 })) limit[k].value = v;
    limit.connect(gain(LIMIT_BACK, this.master));
    this.dip = gain(1, limit);
    this.fx = gain(1, this.dip);
    this.bed = gain(1, this.dip);
    this.musicDip = gain(1, limit);
    this.musicOut = gain(0, this.musicDip);
    this.verb = ctx.createConvolver();
    this.verbIn = gain(0, this.verb);
    this.verb.connect(this.dip);
    this.fxWet = gain(0.5, this.verbIn); // (your own, in the room with you)
    this.fx.connect(this.fxWet);
    this.setRoom('street');
    this.nextFar = ctx.currentTime + 6;
    this.nextIdle = 0;
    this.open();
  }

  // Unpack the sounds: a few at a time, so nothing stutters
  async open() {
    let data;
    try {
      data = await this.pack;
    } catch {
      return;
    }
    const size = new DataView(data).getUint32(0, true);
    const index = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, size)));
    const bytes = new Uint8Array(data, 4 + size);
    let t = performance.now();
    // (the menu's first: they're wanted at once)
    for (const name of Object.keys(index).sort((a, b) => b.startsWith('ui') - a.startsWith('ui'))) {
      const { r, t: takes } = index[name];
      const made = [];
      for (const [at, n, g] of takes) {
        const buffer = this.ctx.createBuffer(1, n, r);
        unpack(bytes, at, buffer.getChannelData(0));
        made.push([buffer, g]);
        if (performance.now() - t > 6) {
          await new Promise((ok) => setTimeout(ok, 4));
          t = performance.now();
        }
      }
      this.takes.set(name, made);
    }
    this.ready = true;
  }

  // Everybody's lines, on or off (main.js: off where there's a TV in the room saying them)
  setVoices(on) {
    this.voicesOn = on;
    if (this.voiceOut) this.voiceOut.gain.value = on ? 1 : 0;
  }

  setVolume(volume) {
    this.volume = volume;
    if (this.master) this.master.gain.value = volume;
  }

  setMusicVolume(level) {
    this.musicLevel = level;
    if (!this.musicOut) return;
    if (this.music && !this.fadeEnd) {
      const [g, t] = [this.musicOut.gain, this.ctx.currentTime];
      g.cancelScheduledValues(t); // (it may be on its way up or down)
      g.setValueAtTime(g.value, t);
      g.setTargetAtTime(level * MUSIC_GAIN * this.loud, t, 0.1);
    }
    this.loadMusic();
  }

  // Grace's recordings: the list once, then each one decoded in the
  // background (they're short), so a line's voice starts with its call
  loadVoices() {
    if (this.voices) return;
    this.voices = new Map(); // line id → AudioBuffer, or a promise of one
    fetch(VOICES + 'voices.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : {}))
      .then((list) => {
        for (const [id, file] of Object.entries(list)) this.voices.set(id, this.decode(VOICES + file).catch(() => null));
      })
      .catch(() => {}); // (no list: no recordings yet)
  }

  decode(url) {
    return fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`${url}: ${r.status}`);
        return r.arrayBuffer();
      })
      .then((data) => new Promise((resolve, reject) => this.ctx.decodeAudioData(data, resolve, reject)?.catch?.(reject)));
  }

  // Play Grace's recording of a line, if there is one: resolves to its length
  // in seconds (null: no recording). Only one at a time; stopVoice() cuts it.
  async voice(id) {
    this.stopVoice();
    const n = this.voiceN;
    const buffer = await this.voices?.get(id);
    if (!buffer || !this.ctx || n !== this.voiceN) return null; // (no recording, or cut off while it loaded)
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const gain = this.ctx.createGain();
    gain.gain.value = VOICE_GAIN;
    // (muted, it still runs, silently: how long it is is how long its words stay up)
    // (Dr Quench, while he's in there: through a good deal of bride, unless you're in there with him)
    if (id === 'fly2' || (/^(belly\d|flux(2|7)|plus1|quench2)$/.test(id) && !this.swallowed)) {
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = id === 'fly2' ? 1100 : 620;
      src.connect(f).connect(gain).connect(this.voiceOut);
    } else src.connect(gain).connect(this.voiceOut);
    src.start();
    this.speaking = src;
    src.onended = () => {
      if (this.speaking === src) this.speaking = null;
    };
    this.under(buffer.duration, CULT.has(id));
    return buffer.duration;
  }

  stopVoice() {
    this.voiceN = (this.voiceN ?? 0) + 1;
    try {
      this.speaking?.stop();
    } catch {}
    if (this.speaking) this.under(0);
    this.speaking = null;
  }

  // Fetch and decode the soundtrack (once, when audio is first allowed, so
  // it's ready for the first attack). Off (0), it isn't loaded at all.
  loadMusic() {
    if (this.track || this.musicLevel <= 0 || !this.musicOut) return;
    this.track = 'loading';
    const url = this.song;
    if (this.early?.url === url) {
      // (got ready while the last one was still playing: soon)
      const { got } = this.early;
      this.early = null;
      return void got.then((buffer) => url === this.song && (buffer ? (this.track = buffer) : ((this.track = null), this.loadMusic())));
    }
    this.getMusic(url)
      .then((buffer) => {
        if (url === this.song) this.track = buffer; // (or they've gone to the other level since)
      })
      .catch((error) => {
        console.warn('music: not loaded', error);
        if (url === this.song) this.track = null;
      });
  }

  getMusic(url) {
    // (what was fetched with the page's kept, in case it's wanted twice; decoding uses up what it's given)
    return (this.primed?.url === url ? this.primed.bytes.then((b) => b.slice(0)) : fetchBytes(url))
      // (the callback form too, for older Safari)
      .then((data) => new Promise((resolve, reject) => this.ctx.decodeAudioData(data, resolve, reject)?.catch?.(reject)));
  }
  // Fetched before there's any way to play it: with the page, if you're starting right at where it's wanted
  prime(url) {
    if (this.ctx || this.musicLevel <= 0 || this.primed?.url === url) return;
    this.primed = { url, bytes: fetchBytes(url) };
    this.primed.bytes.catch(() => {});
  }
  // Is it still on its way? (And not if there's no music, or it couldn't be got)
  getting(url) {
    if (this.ctx?.state !== 'running' || !(this.musicLevel > 0)) return false;
    return this.song === url ? this.track === 'loading' : this.early?.url === url;
  }
  // Level 3's last fight has its own, and it's got to be there the moment that starts: so it's fetched while the jumps' is still going
  soon(url) {
    if (this.song === url || this.early || this.musicLevel <= 0 || !this.musicOut || typeof this.track?.getChannelData !== 'function') return;
    this.early = { url, got: this.getMusic(url).catch(() => null) };
  }

  // Which level's music it is: 1, 2 or 3; and 4, level 3's last fight. (Only ever the one that's wanted is fetched: they're 4 MB each)
  setLevel(level) {
    const song = [MUSIC_URL, MUSIC_2, MUSIC_3, MUSIC_4][level - 1];
    if (song === this.song) return;
    this.song = song;
    if (song !== MUSIC_4) this.early = null;
    // the last one goes, and this one starts from its beginning, with the first attack
    if (level === 4 && this.music && this.levelSong?.src === this.music) {
      // (the jumps' song goes out from under it, and it's still as loud: levelsong.js)
      const t = this.ctx.currentTime, { up } = this.levelSong;
      up.gain.cancelScheduledValues(t), up.gain.setValueAtTime(up.gain.value, t), up.gain.linearRampToValueAtTime(0, t + 0.35);
      this.music.stop(t + 0.4), (this.music = this.levelSong = null);
      Object.assign(this, { track: null, fadeEnd: 0, musicFrom: 0 });
      return void this.loadMusic();
    }
    if (this.music) {
      this.music.stop();
      this.music.disconnect();
      this.music = null;
      this.musicOut.gain.cancelScheduledValues(this.ctx.currentTime);
      this.musicOut.gain.value = 0;
    }
    Object.assign(this, { track: null, fadeEnd: 0, loud: 0, musicFrom: 0, started: false });
    this.loadMusic();
  }

  // Each event in the world (game.js): an attack starts the music, and any
  // fighting keeps it going
  fight(kind) {
    if (!this.ctx || !FIGHTING.has(kind)) return;
    if (ATTACKS.has(kind)) this.started = true;
    if (this.started) this.lastFight = this.ctx.currentTime;
  }

  // Four times a second (from unlock on, menus and pauses too): fade the
  // music in while there's fighting, out once it's been calm for CALM s, and
  // stop it when it's out, keeping its place in the track for next time. On
  // level 2 it goes down to CALM_GAIN instead, at the same speed, and never stops
  followFight() {
    if (!this.musicOut || typeof this.track?.getChannelData !== 'function') return;
    const t = this.ctx.currentTime;
    const g = this.musicOut.gain;
    const fighting = this.started && t - this.lastFight < CALM;
    const loud = fighting || this.always ? 1 : this.nonstop ? CALM_GAIN : 0;
    if (loud && loud !== this.loud) {
      if (!this.music) {
        if (this.always) return; // (levelsong.js starts it)
        const src = this.ctx.createBufferSource();
        src.buffer = this.track;
        src.loop = true; // the whole file, round and round
        if (this.song === MUSIC_2) Object.assign(src, { loopStart: LOOP_2.at, loopEnd: LOOP_2.at + LOOP_2.long }); // (or round its silence)
        src.connect(this.musicOut);
        src.start(t, this.musicFrom);
        this.musicT0 = t - this.musicFrom;
        this.music = src;
      }
      this.fadeEnd = 0;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(this.musicLevel * MUSIC_GAIN * loud, t + (loud > this.loud ? FADE_IN : FADE_OUT));
      this.loud = loud;
    } else if (!loud && this.music && !this.fadeEnd) {
      this.loud = 0;
      this.fadeEnd = t + FADE_OUT;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(0, this.fadeEnd);
    } else if (this.fadeEnd && t >= this.fadeEnd) {
      this.music.stop();
      this.music.disconnect();
      this.music = null;
      this.fadeEnd = 0;
      const { at, long } = this.song === MUSIC_2 ? LOOP_2 : { at: 0, long: this.track.duration };
      const got = t - this.musicT0;
      this.musicFrom = got < at ? got : at + ((got - at) % long);
    }
  }

  // As loud as in a fight, now (levelsong.js)
  fullOn() {
    const g = this.musicOut.gain, t = this.ctx.currentTime;
    g.cancelScheduledValues(t), g.setValueAtTime(this.musicLevel * MUSIC_GAIN, t);
    (this.loud = 1), (this.fadeEnd = 0);
  }

  // Everything else dips while Grace talks (s; 0: she's cut off). The music more, where it's always on; and for the cult (deep) it all but goes
  under(time, deep) {
    if (!this.dip) return;
    const t = this.ctx.currentTime;
    for (const [g, low, down = 0.06, up = 0.25] of [[this.dip.gain, 0.6], deep ? [this.musicDip.gain, 0.08, 0.15, 0.7] : [this.musicDip.gain, this.always ? 0.3 : 0.45]]) {
      g.cancelScheduledValues(t);
      if (time) g.setTargetAtTime(low, t, down);
      g.setTargetAtTime(1, t + time, up);
    }
  }

  // --- Where sounds are, and the room they're in ---

  // The echo: noise dying away, a little different in each ear, and the walls' slaps
  setRoom(name) {
    if (this.room === name) return;
    this.room = name;
    const ctx = this.ctx;
    const [wet, time, dull, slaps] = ROOMS[name];
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * (time + 0.05));
    const ir = ctx.createBuffer(2, length, rate);
    const k = 1 - Math.exp((-2 * Math.PI * dull) / rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      let low = 0;
      for (let i = 0; i < length; i++) {
        const t = i / rate;
        let v = (Math.random() * 2 - 1) * Math.exp((-t * 6) / time) * Math.min(1, t / 0.01);
        for (const [n, s] of slaps.entries()) {
          const u = t - s * (1 + (ch ? 0.07 : 0));
          if (u > 0 && u < 0.02) v += ((Math.random() * 2 - 1) * 3 * Math.exp(-u * 200)) / (n + 1.5);
        }
        d[i] = low += (v - low) * k;
      }
    }
    this.verb.buffer = ir;
    this.verbIn.gain.setTargetAtTime(wet, ctx.currentTime, 0.2);
  }

  // Where you are and which way you face (each frame)
  listen(x, z, yaw) {
    this.ear.x = x;
    this.ear.z = z;
    this.ear.yaw = yaw;
  }

  // The sounds after this come from (x, z) in the world; null for your own
  // and the game's (in your head)
  place(x, z) {
    this.at = x === undefined || x === null ? null : { x, z };
  }

  // How a sound at (x, z) reaches you: [gain, pan, brightness Hz, distance]
  hear(x, z) {
    const dx = x - this.ear.x;
    const dz = z - this.ear.z;
    const d = Math.hypot(dx, dz);
    const gain = Math.pow(1 + Math.max(0, d - 2) / 8, -1.2);
    const right = d > 0.01 ? (dx * Math.cos(this.ear.yaw) - dz * Math.sin(this.ear.yaw)) / d : 0;
    const pan = right * Math.min(1, d / 3) * 0.85; // close by is in both ears
    return [gain, pan, Math.max(700, 20000 * Math.exp(-d / 18)), d];
  }

  // --- Playing them ---

  // One of a sound's takes: never the same one twice running, a hair off its
  // pitch and level each time. delay: s from now; rate: its pitch (1: its own)
  sfx(name, level = 1, delay = 0, rate = 1) {
    const takes = this.takes.get(name);
    if (!takes || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const at = this.at;
    let pan = 0, bright = 0, d = 0;
    if (at) {
      const h = this.hear(at.x, at.z);
      level *= h[0];
      [, pan, bright, d] = h;
      if (level < 0.03) return;
    }
    if (this.live >= MAX_VOICES && level < 0.8) return;
    // the same sound again in the same moment: a crowd of them, up to CROWD, each a little later
    const was = this.last.get(name) ?? { take: -1, t: -1, n: 0 };
    if (t - was.t < (GAP[name] ?? 0)) return;
    was.n = t - was.t < 0.07 ? was.n + 1 : 0;
    if (was.n >= CROWD) return;
    if (!was.n) was.t = t;
    level *= 0.75 ** was.n;
    delay += was.n * 0.024;
    was.take = (was.take + 1 + Math.floor(Math.random() * Math.max(1, takes.length - 1))) % takes.length;
    this.last.set(name, was);
    const [buffer, gain] = takes[was.take];
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const steady = STEADY.has(name);
    src.playbackRate.value = rate * (steady ? 1 : 0.96 + Math.random() * 0.08);
    const g = ctx.createGain();
    g.gain.value = gain * level * (steady ? 1 : 0.9 + Math.random() * 0.2);
    let tail = src.connect(g);
    const nodes = [src, g];
    if (at) {
      if (bright < 9000) {
        const f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = bright;
        nodes.push((tail = tail.connect(f)));
      }
      if (ctx.createStereoPanner) {
        const p = ctx.createStereoPanner();
        p.pan.value = pan;
        nodes.push((tail = tail.connect(p)));
      }
      const wet = ctx.createGain(); // (further off is more echo than sound)
      wet.gain.value = Math.min(1, d / 22);
      nodes.push(wet);
      tail.connect(wet).connect(this.verbIn);
    }
    tail.connect(this.fx);
    src.start(t + delay);
    this.live++;
    src.onended = () => {
      this.live--;
      for (const n of nodes) n.disconnect();
    };
  }

  // One that goes round and round, for as long as it's asked for: call each
  // frame with how loud (0: stop) and, if it's somewhere, where
  loop(name, level, x, z, rate = 1) {
    let l = this.loops.get(name);
    if (!l && level <= 0.01) return;
    const takes = this.takes.get(name);
    if (!takes || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    if (!l) {
      l = { src: ctx.createBufferSource(), g: ctx.createGain(), next: 0 };
      l.src.buffer = takes[0][0];
      l.src.loop = true;
      l.g.gain.value = 0;
      let tail = l.src.connect(l.g);
      if (x !== undefined && ctx.createStereoPanner) tail = tail.connect((l.pan = ctx.createStereoPanner()));
      tail.connect(this.bed);
      l.src.start(t, Math.random() * takes[0][0].duration);
      this.loops.set(name, l);
    }
    if (level > 0.01) l.asked = t;
    if (t < l.next) return;
    l.next = t + 0.08;
    if (x !== undefined && level > 0) {
      const h = this.hear(x, z);
      level *= h[0];
      l.pan?.pan.setTargetAtTime(h[1], t, 0.08);
    }
    l.g.gain.setTargetAtTime(level * takes[0][1], t, 0.12);
    l.src.playbackRate.setTargetAtTime(rate, t, 0.12);
  }

  // One nobody's asked for in half a second stops (it's gone, or the game's
  // paused, or back at the menu)
  tidy() {
    const t = this.ctx.currentTime;
    for (const [name, l] of this.loops) {
      if (t - l.asked < 0.5) continue;
      l.g.gain.cancelScheduledValues(t);
      l.g.gain.setTargetAtTime(0, t, 0.1);
      l.src.stop(t + 0.6);
      l.src.onended = () => (l.pan ?? l.g).disconnect();
      this.loops.delete(name);
    }
  }

  // --- What the game asks for ---

  // Something happened (game.js handleEvents): who's w (see EVENTS), at: where, or null
  event(e, w, at) {
    // (it stays the place for whatever else game.js makes of this event)
    this.place(...(w.mine || SCENES.has(e.k) || !at ? [null] : [at.x, at.z]));
    const make = EVENTS[e.k];
    if (!make || !this.ctx || (!at && !w.mine && !SCENES.has(e.k) && !NOWHERE.has(e.k))) return;
    if (TAKES_TURNS[e.k]?.some((n) => this.ctx.currentTime - (this.last.get(n)?.t ?? -9) < 1.5)) return;
    make(e.p !== undefined || e.by !== undefined ? (w.mine ? this : (this.theirs ??= { sfx: (name, level = 1, delay) => this.sfx(name, level * OTHERS, delay) })) : this, e, w);
  }

  // Your own swing: heavy, or a shove
  swing(role, heavy, push) {
    this.place(null);
    const name = push ? 'throw' : heavy && role !== 'ex' && role !== 'flower' ? 'swingHeavy' : ARMS[role]?.[0] ?? 'swing';
    if (name) this.sfx(name, heavy ? 1.15 : 1);
  }

  // A footfall; kind: hard, wood, metal, roof, wet
  step(kind = 'hard', level = 1) {
    this.place(null);
    this.sfx({ wood: 'stepWood', metal: 'stepMetal', wet: 'stepWet' }[kind] ?? 'stepHard', level, 0, kind === 'roof' ? 0.88 : 1);
  }

  jump() {
    this.place(null);
    this.sfx('jump');
  }

  land(weight = 1) {
    this.place(null);
    this.sfx('land', 0.4 + 0.6 * weight);
  }

  // A street lamp coming back on, as the power's wave gets to it
  clunk(x, z, delay = 0) {
    this.place(x, z);
    this.sfx('box', 0.6, delay);
    this.place(null);
  }

  // Level 2's weather, made here (noise): the rain, a loop, and thunder a way off.
  // (Made by Claude, who can't hear it: levels NOT approved)
  weather() {
    if (!this.ctx || this.takes.has('rain')) return;
    const rate = this.ctx.sampleRate;
    const make = (s, fill) => {
      const b = this.ctx.createBuffer(1, Math.round(s * rate), rate);
      fill(b.getChannelData(0));
      return b;
    };
    const rain = make(3, (a) => {
      let low = 0;
      let drip = 0;
      const n = a.length;
      for (let i = 0; i < n; i++) {
        const w = Math.random() * 2 - 1;
        low += (w - low) * 0.22;
        if (Math.random() < 0.0009) drip = 0.5 + Math.random() * 0.5;
        drip *= 0.992;
        a[i] = low * 0.55 + (w - low) * 0.1 + drip * w * 0.18;
      }
      // (its end runs into its start)
      const x = Math.round(rate * 0.25);
      for (let i = 0; i < x; i++) a[i] = a[i] * (i / x) + a[n - x + i] * (1 - i / x);
      a.fill(0, n - x);
    });
    // (the faded tail's cut off, so the loop has no gap)
    const cut = this.ctx.createBuffer(1, rain.length - Math.round(rate * 0.25), rate);
    cut.getChannelData(0).set(rain.getChannelData(0).subarray(0, cut.length));
    this.takes.set('rain', [[cut, 0.16]]);
    // Dr Quench's organ: the Bridal Chorus (Wagner, 1850), a bit out of tune and through a bad speaker
    const pipe = (a, at, long, hz, loud, sour = 0) => {
      const n0 = Math.round(at * rate);
      const n1 = Math.min(a.length, n0 + Math.round((long + 0.25) * rate));
      for (let i = n0; i < n1; i++) {
        const t = (i - n0) / rate;
        const env = Math.min(1, t / 0.05) * Math.min(1, Math.max(0, long + 0.25 - t) / 0.25);
        const w = t * hz * (1 + 0.0025 * Math.sin(t * 5.5)) * 2 * Math.PI;
        a[i] += loud * env * (Math.sin(w) + 0.5 * Math.sin(2.006 * w) + 0.28 * Math.sin(3 * w) + 0.2 * Math.sin((4.02 + sour) * w)) * 0.5;
      }
    };
    const note = (n) => 440 * 2 ** ((n - 69) / 12);
    this.takes.set('organ', [[make(9.6, (a) => {
      const beat = 0.56;
      const tune = [[0, 1, 65], [1, 0.75, 70], [1.75, 0.25, 70], [2, 2, 70], [4, 1, 65], [5, 0.75, 72], [5.75, 0.25, 69], [6, 2, 70], [8, 1, 65], [9, 0.75, 70], [9.75, 0.25, 75], [10, 1, 75], [11, 0.75, 74], [11.75, 0.25, 72], [12, 1, 70], [13, 0.75, 69], [13.75, 0.25, 70], [14, 2, 72]];
      for (const [at, long, n] of tune) pipe(a, at * beat, long * beat * 0.92, note(n) * 1.006, 0.3);
      for (const [at, long, ...ns] of [[0, 4, 46, 53, 58, 62], [4, 1, 46, 53, 58, 62], [5, 1, 41, 53, 57, 63], [6, 4, 46, 53, 58, 62], [10, 1.9, 51, 55, 58, 63], [12, 1, 46, 53, 58, 62], [13, 3, 41, 53, 57, 60]]) for (const n of ns) pipe(a, at * beat, long * beat * 0.95, note(n) * 0.997, 0.11);
    }), 0.55]]);
    // (and somebody leaning on it)
    this.takes.set('sour', [[make(2.4, (a) => [41, 46, 47, 53, 54, 59, 60, 65, 66].forEach((n) => pipe(a, 0, 1.9, note(n) * 0.99, 0.13, 0.31))), 0.7]]);
    this.takes.set('thunder', [0, 1].map((k) => [make(4.5, (a) => {
      let low = 0;
      let deep = 0;
      for (let i = 0; i < a.length; i++) {
        const t = i / rate;
        low += (Math.random() * 2 - 1 - low) * 0.035;
        deep += (low - deep) * 0.06;
        const roll = Math.exp(-t * 0.95) * (0.7 + 0.3 * Math.sin(t * (7 + 3 * k)) * Math.sin(t * 2.3 + k));
        a[i] = Math.min(1, t / 0.12) * roll * (deep * 9 + low * 1.6);
      }
    }), 0.8]));
  }

  // Where you are (each frame): sec, under (a cellar, a shop, a stairwell), out (the power's off)
  setScene(sec, under, out) {
    if (!this.ctx) return;
    const street = sec <= 2 && !under;
    this.setRoom(under ? 'room' : sec === 3 ? 'tunnel' : sec >= 4 ? 'open' : 'street');
    this.loop('city', street ? (out ? 0.5 : 1) : sec <= 2 ? 0.3 : 0);
    this.loop('indoors', under && !out ? 1 : 0);
    this.loop('subway', sec === 3 ? 1 : 0);
    this.loop('harbour', sec >= 4 && sec !== 7 ? 1 : 0); // (7: level 3. There's nothing to hear in space)
    this.loop('rain', sec === 6 ? (under ? 0.6 : 1) : 0);
    // somewhere in the city, now and then
    const t = this.ctx.currentTime;
    if (sec <= 2 && t > this.nextFar) {
      this.nextFar = t + 9 + Math.random() * 16;
      const a = Math.random() * Math.PI * 2;
      this.place(this.ear.x + Math.cos(a) * 3, this.ear.z + Math.sin(a) * 3);
      this.sfx(FAR[Math.floor(Math.random() * FAR.length)], under ? 0.4 : 1);
      this.place(null);
    }
  }

  // The hotdogs about you (each frame): near, 0 to about 3 (how many are
  // close), their middle (x, z), and one of them, whose turn it is to groan
  hordeNear(near, x, z, one) {
    if (!this.ctx) return;
    this.loop('crowd', near > 0.35 ? Math.min(1, near * 0.45) : 0, x, z);
    const t = this.ctx.currentTime;
    if (!one || t < this.nextIdle) return;
    this.nextIdle = t + (0.7 + Math.random() * 1.6) / Math.min(1.6, 0.5 + near);
    this.place(one.x, one.z);
    this.sfx(THROATS[one.kind]?.[2]);
    this.place(null);
  }
}

// The PlayStation's trick, near enough (IMA ADPCM): each sample is 4 bits, how
// far to step from the last, in steps that grow and shrink as they're used
const INDEX = [-1, -1, -1, -1, 2, 4, 6, 8];
const STEPS = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767];
function unpack(bytes, at, out) {
  let v = 0;
  let k = 0;
  for (let i = 0; i < out.length; i++) {
    const c = i & 1 ? bytes[at + (i >> 1)] >> 4 : bytes[at + (i >> 1)] & 15;
    const s = STEPS[k];
    const d = (s >> 3) + (c & 4 ? s : 0) + (c & 2 ? s >> 1 : 0) + (c & 1 ? s >> 2 : 0);
    v = Math.max(-32768, Math.min(32767, c & 8 ? v - d : v + d));
    k = Math.max(0, Math.min(88, k + INDEX[c & 7]));
    out[i] = v / 32768;
  }
}

// --- The music: Jamal's track Titan Maw, the MP3 itself ---
//
// audio/titan-maw.mp3 (Dec 20, Jamal's ask: the MP3 as it is) is decoded
// once, when audio is first allowed, and played start to finish, then from
// the top again; it comes and goes with the fighting (fight, followFight).
const fetchBytes = (url) => fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`${url}: ${r.status}`))));
export const MUSIC_URL = 'audio/titan-maw.mp3';
// and level 2's: his The Last Door Locked (Dec 25), but it never stops: the fighting turns it up and down (CALM_GAIN). The file's as it is, and LOOP_2 goes round it
export const MUSIC_2 = 'audio/the-last-door-locked.mp3';
// and level 3's: his Beneath the Iron Mantle (Dec 27), but once it starts it never stops (levelsong.js), and Ghrill keeps time to it (answersview.js)
export const MUSIC_3 = 'audio/beneath-the-iron-mantle.mp3';
// and level 3's last fight's: his Hard-Wired Pursuit (Dec 28), from the top as you transform, and then round and round the breakdown (levelsong.js fightSong). The first 84 s of his file, not a bit of it changed
export const MUSIC_4 = 'audio/hard-wired-pursuit.mp3';
// What goes round of it (s): from its first hit, 82 bars at 125 beats a minute. After that the file's a tail and 2 s of silence, which he wanted skipped (Dec 27)
const LOOP_2 = { at: 0.1795, long: 157.44 };
