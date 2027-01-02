import { HEAP } from './names.js';
import { scratch, screamWaves, bouquetImpact, beerImpact, wineHeal, swordImpact, ringMagic, RATTLE, sauceBurst, BURST, brokenBottle, bottleBurst, saucedSkin, statusIcon, isPicture } from './ex-effects.js';
import { guestRole, roles, champagne, charge } from './party.js';
import { meterText, notYet, readyText } from './abilities.js';
import { bladeGlow, clawPose, partyPose, outfit, animateGuest, partyEffect, updateFields } from './party-view.js';
import { showShield, showOwnShield } from './money.js';
import { PhotoView } from './photoview.js';
import { dressMother, dressHands, showOwnRage } from './mother.js';
import { equipment } from './props.js';
import { FRANKEN_MOVES } from './specials.js';
import { assignment, TEAM_COLOR, jobs, tierCount } from './team.js';
import { buildBlock } from './nyc.js';
import { Flyby } from './attract.js';
import { Orbit } from './orbit.js';
import { Riot } from './riot.js';
// The game's renderer and controls (three.js): the scene, the camera, the
// player's input, the Groom's first-person champagne bottle,
// the hotdog horde, other players, and every hit's feedback. Level 1 itself
// is drawn by scenery.js (the intro is played, in first person, out at the
// cart), and the director's state (objective, Grace's lines, drink calls)
// goes to the HUD.
//
// One play path for solo and co-op: a session (sim.js localSession for solo,
// net.js hostGame / joinGame for co-op) takes this player's inputs at 60 Hz
// and hands back the world as entities. The rules all live in the shared sim
// (sim.js, horde.js, combat.js); this file only draws what the session says
// happened, plus instant local feedback (swooshes, hit-stop, shake).
//
// Drawn through the PS1 pass (ps1.js): 240 pixels tall, snapped vertices,
// warping textures, dithered 15-bit colour.

import * as THREE from 'three';
import { PLAYER, STEP_DT, localSession } from './sim.js';
import { CITY, CORNERS, FRANKEN_START, GATE_NAMES, GROUNDS, MAP, METRO, PLAYER_START, ROOMS, ROUTES, SECTION_NAMES, STAGES, metroSpot, setMap } from './level1.js';
import { ALT_NAMES, TEST as LOADOUT } from './loadout.js';
import { KNEELER,
  BREAKER, BRUISER, BURNT, CHASING, devotee, DRUNK, RAT, CLIMBING, DUMMY, FRANK, FRANKEN, FROZEN, HOLDING, INTERN, KINDS, LEAPING, DRESSED, PSYCHO, CLUNG, MASS, PACKED, POISONED, RECOVERING, SHAMBLING, STAGGERED, STILL, WINDING, crawls, createHorde, intern, kindsNow, spawnHotdog,
} from './horde.js';
import { gateOn, setGates, rayWall } from './geo.js';
import { roomFor } from './tvroom.js';
import { haulShot } from './haulshot.js';
import { Scenery, cakeUp } from './scenery.js';
import { GULP as SWALLOW, inBelly, BRIDE, CHEM, GLASS, LAB, PIT, UP, WARD, hallOf, CAR as LAB_CAR, sideOf } from './level2.js';
import { Lab } from './lab.js';
import { layGarden } from './garden.js';
import { layMaze } from './labmaze.js';
import { NameTags } from './nametags.js';
import { Goo, mood } from './goo.js';
import { atDoor as chemDoor } from './chem.js';
import { DIM, SIZE, hangOn } from './ratson.js';
import { fromDownCam, newShot, stopDownCam, updateDownCam } from './downcam.js';
import { SwitchOff } from './switchoff.js';
import { wiped } from './wiped.js';
import { Maws } from './maws.js';
import { barLine } from './barhud.js';
import { A as RUSHED } from './ambush.js';
import { NEAR, STATION } from './level3.js';
import { MUSIC_4 } from './audio.js';
import { Station } from './leapsview.js';
import { Hive } from './beehiveview.js';
import { BEEHIVE } from './beehiveplan.js';
import { ACTS as BRIDE_ACTS, WATCHING, flight, flyAt, hitAt, holdBy } from './bride.js';
import { atPump } from './fluxpump.js';
import { FluxLines } from './fluxlines.js';
import { PRY, SHOTS, SHOW, TWICE, waits } from './bridecut.js';
import { herNow, twoShot } from './twoshot.js';
import { leapShot, outOfEyes } from './leapscam.js';
import { moveOf } from './costume-clips.js';
import { Hold } from './hold.js';
import { Palm } from './palm.js';
import { BAR_TRIM } from './bartrim.js';
import { LAID, followPews } from './pews.js';
import { winds } from './pewplan.js';
import { filmBar } from './barcut.js';
import { SkipButton } from './skipscene.js'; // SKIPSCENE: temporary, playtesting only
import { DEATH, EMERGE } from './director.js';
import { Skyward } from './skyward.js';
import { StreetMark } from './hotdogmark.js';
import { LINES, START2 } from './grace.js';
import { DRINKING, WHY } from './drinks.js';
import { specialStats, ATTACKS, CORK_GUN, FIZZ, HEAVY, KIT, LIGHT, POP, PUSH } from './combat.js';
import { ARMS, GUNS } from './guns.js';
import { Sidearm } from './sidearm.js';
import { Ps1, pixelTexture } from './ps1.js';
import * as models from './models.js';
import { Bot, BotTeam } from './bot.js';
import { CAST_FPS, CastCrowd, CastFigure, CastViewmodel, PLAYER_IDS, bakeClip, castModel, frameAt, groundSpeed, reachTime } from './cast.js';

const MAX_PITCH = Math.PI / 2 - 0.01;
const measure = document.createElement('canvas').getContext('2d');
const NAME_LAYER = 3; // names over people's heads: nothing draws these, nametags.js puts text there
const WEAPON_LAYER = 1; // drawn in a second pass so the bottle never clips into walls
const FOG = 0x1b2030; // midnight in Manhattan: blue-grey haze
// The air by section: [colour, near, far] (the subway close and stale, the
// harbour wide), and the block with the power out: darker, the moon doing
// more of the work so the horde still reads against the street
const AIR = [
  [FOG, 8, 58], [FOG, 8, 58], [FOG, 8, 58], [0x12161a, 5, 45], [0x1a2436, 10, 75], [0x1b2232, 9, 66],
];
const CITY_AIR = [0x0b0e15, 5, 12]; // (the random city's streets: thicker and darker, the lamps doing the work; far has 43 added, updateAir)
const CITY_SKY = { moon: 0.4, sky: 0.95 };
const AIR_OUT = [0x111520, 6, 50];
const MOON = { on: 0.7, out: 1.15 };
const _airOut = new THREE.Color(AIR_OUT[0]);
const SKY = { on: 1.6, out: 1.25 };
const HITSTOP = 0.075; // s, on this player's screen only (the shared sim keeps going)
const MAX_DOGS = 256; // (of each kind)
const DOG_KINDS = 22;
const DRAWN = 5; // frames of the next level before this machine says it's ready for it // Frank … the Chili Dogfather, the practice dummy and Shub-Dogoth, level 2's Intern
const MAX_CHUNKS = 600;
const CONFETTI_COLORS = ['#f4efe4', '#f2c6cf', '#d9b547', '#7ad1e8', '#d94a7a'];
// The hotdog kinds drawn with the Wedding Roster models (cast.js), by kind
// number (horde.js KINDS) → the model's id. The practice dummy is boxes
// (models.js). (Until Dec 19 these were the "Hotdog horde models 1" figures,
// and the Foot-long, the Mustard Sniper and Sizzle were kinds too.)
const DOG_MODELS = {
  0: { id: 'frank' },
  2: { id: 'bruiser' },
  3: { id: 'corndog' },
  4: { id: 'lasso' },
  5: { id: 'wiener' },
  6: { id: 'bomber' },
  9: { id: 'dogfather' },
  11: { id: 'frank', burnt: true }, // (a Frank left on the grill: BURNT)
  13: { id: 'franken' },
  14: { id: 'intern' },
  15: { id: 'intern' }, // (one in costume: DRESSED)
  16: { id: 'psycho' },
  17: { id: 'breakthrough' },
  18: { id: 'rats' },
  19: { id: 'intern', as: 'drunk' }, // (drunk.js)
  20: { id: 'peer' }, // (guests at the wedding, and that's all: church.js)
  21: { id: 'robot' },
};
// The Wedding Roster hotdogs (cast.js, Dec 19). For each: its clips (walk,
// attack, and a wind-up, a hold or an event's clip where it has one), where
// in its attack clip the blow lands (s, from its import notes; the Frank's is
// read off its claw: the frame its hands reach furthest), the joints its walk's
// ground speed is read from, and a drawn height where it isn't the model's own.
// The Dog Father's model is 6 m tall; it's drawn at the boss's old 3.8 m so it
// matches where the game hits it (KINDS height 3.6). Its wind-up varies by
// move (0.6 to 1.2 s), so its cane lands at an average 0.8 s.
const FEET = ['Foot.L', 'Foot.R'];
const CAST_DOGS = {
  frank: { walk: 'Walk', attack: 'Claw', hands: ['Hand.L', 'Hand.R'], feet: FEET },
  // (level 2's Intern: runs or crawls when it's after you, drops out of the ceiling, and falls down dead)
  intern: { walk: 'Walk', sprint: 'Run', attack: 'Claw', hands: ['HighHand.L', 'HighHand.R'], death: 'Death', flinch: 'Hit', crawl: 'Crawl', crawlclaw: 'CrawlClaw', fall: 'Fall', land: 'Land', sit: 'Sit', look: 'Look', grab: 'Grab', cling: 'Cling', feet: FEET },
  peer: { walk: 'Walk', attack: 'Grab', hit: 0.54, feet: ['Hem.L', 'Hem.R'] },
  robot: { walk: 'Walk', attack: 'Slam', hit: 0.708, death: 'Death', feet: FEET },
  drunk: { idle: 'Sway', walk: 'Stagger', attack: 'Retch', hit: 1, death: 'Death', flinch: 'Hit', feet: FEET },
  psycho: { walk: 'Run', attack: 'Claw', hands: ['HighHand.L', 'HighHand.R'], hit: 0.3, leap: 'Leap', death: 'Death', flinch: 'Hit', crawl: 'Crawl', fall: 'Fall', land: 'Land', sit: 'Sit', look: 'Look', grab: 'Grab', cling: 'Cling', feet: FEET },
  // (its Swell's as long as the sim's; then its Burst, from the start, and it lies there a while)
  breakthrough: { walk: 'Walk', attack: 'Swell', hit: 1.25, burst: 'Burst', from: 0.1, linger: 4, feet: FEET },
  // (its Pin's two bites a second, so that's its bite)
  rats: { walk: 'Gallop', attack: 'Pin', hit: 0.25, hold: 'Pin', leap: 'Leap', feet: ['PawFore.L', 'PawFore.R', 'PawRear.L', 'PawRear.R'], quad: true },
  bruiser: { walk: 'Walk', attack: 'OverheadSlam', hit: 1.0, feet: FEET },
  corndog: { walk: 'Walk', attack: 'Thrust', hit: 0.5, clang: 'Block', feet: FEET },
  // winds up with its Windup loop; once it has someone, the CastReel from the
  // throw (0.708 s), out to the far end (1.667 s), then reeling in slowly
  lasso: { walk: 'Walk', attack: 'CastReel', wind: 'Windup', throw: 0.708, out: 1.667, reel: 2.708, feet: FEET },
  // the Leap's crouch fills its wind-up (takeoff at 0.292 s), the rest its pounce
  // (landing at 1.125 s), then it holds its pin
  wiener: { walk: 'Gallop', attack: 'Leap', hit: 0.292, land: 1.125, hold: 'Pin', feet: ['FrontPaw.L', 'FrontPaw.R', 'RearPaw.L', 'RearPaw.R'], quad: true },
  dogfather: { walk: 'Walk', attack: 'CaneSlam', hit: 1.125, windup: 0.8, summon: 'ShotCall', feet: FEET, height: 3.8 },
  // the Sauerkraut Bomber (Dec 19): its Burst, which winds itself up, paced
  // so it bursts (0.75 s in, when its cloud comes out) as the sim's does; the
  // rest of the Burst plays where it was once it's gone (see popBomber)
  bomber: { walk: 'Walk', attack: 'Burst', hit: 0.75, burst: 'Burst', feet: FEET },
  // Shub-Dogoth (its Import.md): the lash lands 0.667 s in; the spit's
  // acid comes out from 0.625 s; the devour heals at 1.542 s. The sim's
  // wind-ups are set to these (specials.js FRANKEN_MOVES), so they play at 1x.
  franken: {
    walk: 'Walk', attack: 'TentacleLash', hit: 0.667, windup: 0.667, spit: 'AcidSpit', devour: 'Devour', flinch: 'Hit',
    // (made in cast.js: the model has none for these)
    rear: 'Rear', vomit: 'Vomit', run: 'Run', beg: 'Beg', gag: 'Gag', sick: 'Sick', rise: 'Rise', cake: 'Cake', dying: 'Dying', sour: 'Sour', stalk: 'Stalk', gloat: 'Gloat',
    feet: ['Stride0.L.03', 'Stride0.R.03', 'Stride2.L.03', 'Stride2.R.03'],
  },
};
const CAST_MAX_RATE = 3; // a walk plays at most this fast; past it the feet slide
const SIDES = [['bride', 'Bride’s side'], ['groom', 'Groom’s side']]; // (level 2's teams, as it says over the front doors: wedding.js)
const GORE = ['#7a1418', '#a82a30', '#5a0d12', '#d8c8bc'];
const LOOPED = new Set(['crawl', 'fall', 'leap', 'idle', 'walk', 'sprint', 'wind', 'hold', 'run', 'beg', 'sick', 'stalk']);
const _world = new THREE.Matrix4();
// What a teammate's Wedding Roster figure plays for each of the game's moves
// (combat.js: everyone has the same kit, so each character's closest clip).
// block: its clip and where to hold it while the block is up. A heavy's
// wind-up holds its swing's first frames.
const CAST_MOVES = {
  ...Object.fromEntries(['maid','flower','bartender','ring','ex'].map(id=>[id,{ light:'Strike',heavy:'Strike',push:'Strike',cork:'Special' }])),
  groom: { light: 'BottleSwing', heavy: 'BottleSwing', push: 'BottleSwing' },
  bestman: { light: 'BottleSwing', heavy: 'BottleSwing', push: 'BottleSwing' },
  manager: { light: 'ShieldBash', heavy: 'ShieldBash', push: 'ShieldBash', cork: 'DisapprovingGlare', block: ['Block', 0.667] },
  crasher: { light: 'BottleSwing', heavy: 'BottleSwing', push: 'BottleSwing', cork: 'BottleSwing' },
  photo: { light: 'Snapshot', heavy: 'Burst', push: 'Flash' },
  caterer: { light: 'TrayBash', heavy: 'TrayBash', push: 'TrayBash', cork: 'SoupThrow' },
  dj: { light: 'CableWhip', heavy: 'CableWhip', push: 'SpeakerPulse', cork: 'BassDrop' },
};
const MOVE_NAMES = ['', 'light', 'heavy', 'push', 'cork', 'cork', 'cork', 'cork', 'cork']; // (confetti, the bouquet toss, the Groom's pop and shot: its shot)
// The Groom's first-person arm (cast.js CastViewmodel, FirstPerson.glb): its
// clip and where to start it for each of his moves, played at `rate` so its
// moment lands on the sim's (combat.js ATTACKS at): the bottle's sweep
// (0.458 to 0.625 s into BottleAttack) on a light's or a heavy's hit, the cork
// leaving (0.583 s into CorkSpray) on the pop. A heavy's wind-up holds BottleAttack where the
// heavy starts. Blocking raises the arm (no clip for it). It is drawn with its
// own camera, as its import notes ask: near plane 5 mm, 62° tall on 4:3 or
// wider, taller on a narrower screen.
const FP_MOVES = {
  [LIGHT]: { clip: 'BottleAttack', from: 0.3, rate: 2 },
  [HEAVY]: { clip: 'BottleAttack', from: 0.22, rate: 2 },
  [PUSH]: { clip: 'BottleAttack', from: 0.3, rate: 2 },
  [POP]: { clip: 'CorkSpray', from: 0, rate: 0.583 / ATTACKS.pop.at },
};
const FP_FOV = 62;
const TOSS_T = 0.35; // s your arm takes to follow a thrown bottle through
const ACID_COLORS = ['#eef0a8', '#c9d154', '#a0ad30', '#66731e'];
const MUSTARD_COLORS = ['#ffe02e', '#ffcc00', '#ffb400', '#f0a000'];
const FOAM_COLORS = ['#fbf4d8', '#f3e3a1', '#ffffff', '#e9cf78'];
const LASTING = 5; // times longer a costumed one's body lies there in level 2's second room, so you can see what it had on
const MAX_CORPSES = 40; // fallen hotdogs playing their death clip
const PORTRAIT = 0.42; // (the bride or groom over it: a whole person)
const ICON = 0.26; // the tomato or sparkle over a name, of the name tag's size
const CORPSE_TIME = 2.2; // s: fall, lie there, sink away
// The TV's camera (observe): how long on each person (s; NOT approved), its
// view, and how clear of walls it keeps (m); then what counts as being in the
// thick of it
const OBSERVER = { hold: 10, fov: 58, clear: 0.3, swing: 0.7 }; // (swing: rad/s round someone at most)
const HEAT = { hit: 0.4, kill: 0.8, hurt: 0.5, down: 2 };
const ANIM_FPS = 15; // hotdogs and the bottle animate in stiff PS1 steps
// How the first-person camera moves (docs/GAME.md: "the town looks like a
// miniature" is partly how fast the ground passes; "everything feels
// weightless" is the frames around contact). The head rises and falls once a
// step (a stride of STEP + STEP_K * speed metres), sways once every two, and a
// footfall sound plays at each step's low point. A landing dips the view on a
// spring (LAND_IMPULSE m/s of dip per m/s of fall, at most LAND_MAX). Sprinting
// widens the view by SPRINT_FOV degrees; strafing leans it up to ROLL rad.
// Shake is smooth noise (not a new random spot every frame), and kicks are
// short springs on the view's pitch, yaw and roll (a swing, a cork's recoil),
// never on the aim itself. The Settings slider "Camera motion" scales all of it
// (0 is calm: no bob, lean or sprint widening, and only CALM of the shake and
// kicks, for players who've been drinking).
const CAM = {
  STEP: 1.15, STEP_K: 0.075, BOB_Y: 0.03, BOB_X: 0.02, BOB_PITCH: 0.005,
  LAND_K: 90, LAND_IMPULSE: 0.22, LAND_MAX: 2.2, LAND_MIN: 3,
  SPRINT_FOV: 7, ROLL: 0.025, KICK_K: 170, KICK_ZETA: 0.75,
  SHAKE_PITCH: 0.022, SHAKE_YAW: 0.018, SHAKE_ROLL: 0.03, SHAKE_Y: 0.03, CALM: 0.35,
};
// a footfall's sound by the ground underfoot (level1.js GROUNDS; off them, on a
// box: a roof, the stairs, a train's floor)
const STEP_SOUND = { floorboards: 'wood', deck: 'wood', track: 'metal', grating: 'metal', roof: 'hard' };
const INDOORS = new Set(['floorboards', 'shopfloor']); // (a ceiling overhead: more echo)
// A walking hotdog's walk clip runs as fast as its feet need for the ground it
// really covers, so feet don't skate (docs/GAME.md, "The hero slides"; see
// drawCastDog). Under STILL m/s it stands in its idle clip rather than walking
// on the spot, and walks again over MOVE m/s. A dog backing away walks its
// clip backwards. A dog jostled in a crowd keeps its step (forward, back or
// idle) for HOLD s, so its legs don't flicker between clips.
const GAIT = { STILL: 0.3, MOVE: 0.5, HOLD: 0.35 };

const _v = new THREE.Vector3();
const _w = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _m2 = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3(1, 1, 1);
const _c = new THREE.Color();
const _end = new THREE.Vector3();

const lerp = (a, b, t) => a + (b - a) * t;
// Shub-Dogoth's Devour (its Import.md): a Frank grabbed at 0.5 s, swallowed at 1.375 s
const GRAB = 0.5;
const GULP = 1.375;
const GREEN = [0.45, 1.75, 0.3]; // a hotdog that's been through the acid
const YELLOW = [2.9, 5.2, 0.1]; // or the mustard
const SLIMED = [0.78, 1.15, 0.25]; // (an Intern another one's been sick on)
const SOAKED = [null, GREEN, YELLOW]; // (by what in: horde.js soak)
const CHARRED = [0.2, 0.15, 0.13]; // a Burnt Frank
// The random city's Franks come at you bent double, heads jerking; down on
// their haunches before a pounce, and flat out through it
const hunch = (d, st, t, phase) => (st === LEAPING ? 0.75 : st === WINDING ? (d.crouch ? 0.35 : -0.1) : st === CHASING ? 0.34 + 0.07 * Math.sin(t * 11 + phase) : 0.1);
const twitch = (t, phase) => (Math.sin(t * 1.9 + phase) > 0.72 ? 0.32 * Math.sin(t * 43 + phase) : 0.05 * Math.sin(t * 3 + phase));
const QUEASY = [0.75, 1.25, 0.6]; // and Shub-Dogoth's, while it's sick
// Shub-Dogoth coming up (T: s into its cutscene): dripping acid till it
// roars, and stretched as it bursts out, squashed as it lands
const wet = (T) => {
  const k = clamp01((T - EMERGE.burst) / 2.4);
  const lit = 1 + 0.9 * clamp01((EMERGE.end - T) / 0.6); // (brighter than the street, for its close-up)
  return GREEN.map((g) => (g + (1 - g) * k) * lit);
};
const stretch = (T) => {
  const u = T - EMERGE.burst;
  if (u < 0) return 1;
  if (u < 0.75) return 1 + 0.35 * Math.sin((u / 0.75) * Math.PI);
  return 1 - 0.28 * Math.exp(-(u - 0.75) * 7) * Math.cos((u - 0.75) * 16);
};
const TAU = Math.PI * 2;
// Where a Frank's eyes are, on its head bone, as it's modelled standing
function eyeSpots(a) {
  const { bones, boneInverses } = a.skeleton;
  // (an Intern's got the one, and it's a joint of its own)
  const one = bones.findIndex((b) => b.name === 'Eye');
  if (one >= 0) {
    const at = new THREE.Vector3().setFromMatrixPosition(boneInverses[one].clone().invert());
    return { j: one, spots: [new THREE.Vector3(at.x, at.y, at.z + 0.1)] };
  }
  const j = bones.findIndex((b) => b.name === 'Head');
  if (j < 0) return null;
  const at = new THREE.Vector3().setFromMatrixPosition(boneInverses[j].clone().invert());
  return { j, spots: EYE.x.map((x) => new THREE.Vector3(at.x + x, at.y + EYE.y, at.z + EYE.z)) };
}
const EYE = { x: [-0.1, 0.13], y: 0.39, z: 0.27 };
const LOOK_MAX = 1.15; // rad its eyes swing to the way out it's about to flood
const ease = (t) => t * t * (3 - 2 * t);
const clamp01 = (t) => Math.min(1, Math.max(0, t));

// First-person poses of the champagne bottle: hand position and rotation
// (the bottle points up from the hand). Swings move between two poses.
const POSE = {
  rest: { p: [0.27, -0.3, -0.5], r: [-0.5, 0, 0.25] },
  charge: { p: [0.36, -0.06, -0.4], r: [0.45, 0, -0.65] }, // wound back over the right shoulder
  lightFrom: { p: [0.3, -0.04, -0.5], r: [0.15, 0, 0.35] },
  lightTo: { p: [-0.15, -0.34, -0.52], r: [-1.2, 0, 1.25] },
  heavyFrom: { p: [0.46, -0.14, -0.5], r: [-0.35, 0, -1.45] }, // bottle out to the right...
  heavyTo: { p: [-0.42, -0.16, -0.55], r: [-0.35, 0, 1.45] }, // ...swept flat to the left
  block: { p: [0.06, -0.2, -0.5], r: [0, 0, 1.45] }, // held across the view
  push: { p: [0.06, -0.18, -0.72], r: [0, 0, 1.45] },
  down: { p: [0.3, -0.8, -0.4], r: [-1, 0, 0.3] },
};
const SHOULDER = new THREE.Vector3(0.36, -0.62, 0.05); // the sleeve runs from here to the hand
const PROP_POSE = { p: [0.2, -0.2, -0.4], r: [0, 0, 0] };

// The Flower Girl's first-person Petal Burst (FlowerHands' PetalHeal clip)
// lifts her left wrist and opens its fingers but leaves the Basket joint
// where it was, so the basket floated free of her hand. Her grip is read at
// the clip's first frame (the basket in the wrist's frame, the curled
// fingers) and put back on every pose of the special: the basket rises and
// tips with her hand instead.
const GRIP_FINGERS = ['Index', 'Middle', 'Ring', 'Little', 'Thumb'].flatMap((f) => [f + '_L', f + 'Tip_L']);
function basketGrip(rig) {
  const bone = (name) => rig.root.getObjectByName(name);
  const wrist = bone('Wrist_L');
  const basket = bone('Basket');
  if (!wrist || !basket || !rig.a.clips.has('PetalHeal')) return null;
  rig.hold('PetalHeal', 0);
  wrist.updateMatrix();
  basket.updateMatrix();
  const inHand = wrist.matrix.clone().invert().multiply(basket.matrix);
  const fingers = GRIP_FINGERS.map(bone).filter(Boolean).map((b) => [b, b.quaternion.clone()]);
  rig.play('Idle', 0, 1, true);
  return () => {
    wrist.updateMatrix();
    _m.multiplyMatrices(wrist.matrix, inHand).decompose(basket.position, basket.quaternion, basket.scale);
    for (const [b, q] of fingers) b.quaternion.copy(q);
  };
}

// The way to the launch pad: who's on the train, once somebody is; and the top of the subway stairs
const onTrain = (d) => (d.ab ? `${d.ab} of ${d.of} on the train` : '');
const stairsTop = () => {
  const G = METRO.stairs;
  const at = metroSpot((G.x0 + G.x1) / 2, G.z1);
  return [at.x, 0, at.z];
};

export class Game {
  constructor(canvas, hud, sound) {
    this.hud = hud;
    this.sound = sound;
    // Grace's recordings play with her lines (js/audio.js voice(): nothing where there's none)
    hud.voice = (key) => sound.voice(key);
    hud.stopVoice = () => sound.stopVoice();

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
    this.nameTags = new NameTags();
    this.switchOff = new SwitchOff(); // (a team wipe, and back to the checkpoint)
    this.renderer.setPixelRatio(1);
    this.ps1 = new Ps1(this.renderer);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(FOG);
    this.scene.fog = new THREE.Fog(FOG, 8, 58);

    this.camera = new THREE.PerspectiveCamera(80, 1, 0.03, 400);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);

    this.clock = new THREE.Clock();
    this.effects = [];

    this.mode = 'attract'; // 'attract' = menu backdrop, 'play' = in a game
    this.active = false; // input running (false while paused)
    this.time = 0;
    this.sensitivity = 0.0022;
    this.baseFov = 80;

    this.keys = new Set();
    this.mouseDown = false; // attack held
    this.castCount = 0; // F presses, the same
    this.swapCount = 0; // R presses (sent as a counter: never lost or doubled)
    this.skipCount = 0; // E (or Use) during the intro
    this.usePrev = false;
    this.sprinting = false;
    this.touch = null; // phone controls (js/touch.js), set by main.js on touch screens

    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.pitch = 0;
    this.onGround = true;

    // The session (see startCoop): solo or co-op, the same shape
    this.net = null;
    this.remote = new Map();
    this.stepAcc = 0;
    this.lastSeq = 0;
    this.combat = null; // this player's combat state, as last seen
    this.bot = null;
    this.bots = null; // bot teammates in a game this page hosts (js/bot.js BotTeam; the pause menu adds them)

    // Local feedback
    this.hitstop = 0;
    this.shake = 0;
    this.hurtT = 0;
    this.swings = 0;
    this.downT = 0;
    this.motion = 1; // Settings: Camera motion (0..1)
    this.initFeel();
    this.stats = { fps: 0, frameMs: 0, updateMs: 0, renderMs: 0, alive: 0, kills: 0, frames: 0 };
    this.statFrames = 0;
    this.statAt = performance.now();
    this.statUpdate = 0;
    this.statRender = 0;

    this.buildLights();
    this.buildMap();
    this.buildHorde();
    this.buildChunks();
    this.buildWeapon();
    this.bindInput();
    this.buildAttract();

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.renderer.setAnimationLoop(() => this.frame());
  }

  // A material with the PS1 snapping and warping
  lambert(options) {
    return this.ps1.patch(new THREE.MeshLambertMaterial(options));
  }
  // One of you, for a scene that puts you where it wants you (rocketbay.js)
  crewFigure(model) {
    return new CastFigure(model, (o) => this.lambert(o));
  }

  // ---------- Public API ----------

  // net-fps's solo mode: a co-op host with nobody else in it (sim.js
  // localSession), on the same play path as co-op. opts: { name, bot, hordeTarget }
  startSolo(opts = {}) {
    this.startCoop(
      localSession({
        explore: this.explore,
        name: opts.name,
        hordeTarget: opts.hordeTarget,
        startCp: opts.startCp ?? -1,
        seed: opts.seed,
        readable: opts.readable,
        char: opts.char,
        map: opts.map,
      }),
    );
    this.readable = Boolean(opts.readable); // (the readable-horde test: wind-ups are heard)
    // (opts.bot may carry the route: js/main.js)
    this.bot = opts.bot ? new Bot({ route: ROUTES[opts.bot.route] }) : null;
    this.hud.setMode((this.bot ? 'Solo · test bot' : 'Solo') + (this.readable ? ' · readable horde' : ''));
  }

  // A session (sim.js localSession, or net.js hostGame / joinGame) takes this
  // player's inputs and hands back the world.
  startCoop(session) {
    this.leaveSession();
    this.endBackdrop();
    this.remap();
    this.mode = 'play';
    this.net = session;
    this.bots = session.isHost && session.world ? new BotTeam(session) : null;
    this.stepAcc = 0;
    this.yaw = PLAYER_START.yaw ?? 0;
    this.pitch = 0;
    this.swapCount = this.skipCount = 0;
    this.tips = new Set(); // (Grace's tips said this game: each once)
    this.stayT = 0;
    this.groomUse = false;
    this.gift = null;
    this.giftKey = null;
    this.replay = false;
    this.stage = '';
    this.hud.clearDrinks();
    this.hitstop = this.shake = this.hurtT = this.downT = 0;
    this.initFeel();
    this.clearEffects();
    this.esbOnAt = -1;
    this.flashFade = this.screenFlashK = this.flashLight.intensity = 0;
    this.ring.visible = false;
    this.ps1.setFlash?.(0, 0, 0);
    this.scenery.wave = null;
    const view = session.entities();
    const me = view[session.myId];
    if (me) {
      this.applyState(me);
      this.yaw = me.yaw;
      if (this.explore) this.pitch = 0.205;
    }
    this.obs = session.observer ? newShot() : null;
    document.body.classList.toggle('observer', Boolean(this.obs));
    this.lastSeq = Math.max(0, ...(view['ev:0']?.l ?? []).map((e) => e.seq));
    this.combat = view[`c:${session.myId}`] ?? null;
    this.swings = this.combat?.swings ?? 0;
    this.dogs.clear();
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
    if (!this.obs) this.syncCamera();
    if (this.obs) this.hud.setMode(session.code, 'Room');
    else this.hud.setMode(session.solo ? 'Solo' : session.code ? `Co-op · Room ${session.code}` : 'Co-op');
    this.hud.setKills(session.teamKills());
    this.hud.setDown(false);
    this.hud.prompt(null);
  }

  leaveSession() {
    if (!this.net) return;
    this.net = null;
    this.streetMark?.hide();
    this.bot = null;
    this.bots = null;
    this.obs = null;
    stopDownCam(this);
    this.skyward?.dispose(), (this.skyward = undefined), this.shade?.remove(), (this.shade = undefined);
    this.switchOff.stop();
    if (this.hud.cardOn) this.hud.shutCard();
    this.hud.setLobby(null);
    document.body.classList.remove('observer');
    updateFields(this,{});
    for (const avatar of this.remote.values()) this.removeAvatar(avatar);
    this.remote.clear();
  }

  toMenu() {
    showOwnShield(this, 0);
    showOwnRage(this, 0);
    this.setActive(false);
    this.leaveSession();
    setMap(0);
    this.remap();
    document.body.classList.remove('groom', 'pop-ready', 'pop-danger');
    this.mode = 'attract';
    this.sound.nonstop = this.sound.always = false; // (level 2's music, back at the menu)
    this.clearEffects();
    this.dogs.clear();
    this.hud.setDown(false);
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
  }

  setActive(active) {
    this.active = active;
    if (!active) this.releaseInput();
  }

  applySettings({ sensitivity, fov, volume, native = false, dither = true, wobble = true, motion = 100 }) {
    this.sensitivity = 0.0022 * sensitivity;
    this.motion = clamp01(motion / 100);
    this.baseFov = fov;
    this.camera.fov = fov;
    this.camera.updateProjectionMatrix();
    this.sound.setVolume(volume / 100);
    this.ps1.dither = dither;
    this.ps1.warp = wobble;
    if (native !== Boolean(this.native)) {
      this.native = native;
      this.resize();
    }
  }

  // ---------- Scene ----------

  buildLights() {
    // Moonlight and city glow, plus the street lamps (see buildMap)
    const hemi = new THREE.HemisphereLight(0x8592b8, 0x2b2622, 1.6);
    const moon = new THREE.DirectionalLight(0x9fb0d8, MOON.on);
    moon.position.set(-10, 30, 12);
    hemi.layers.enable(WEAPON_LAYER);
    moon.layers.enable(WEAPON_LAYER);
    this.scene.add(hemi, moon, moon.target);
    this.moon = moon;
    this.sky = hemi;
    this.air = { c: new THREE.Color(FOG), near: 8, far: 58, out: 0 };
    this._airC = new THREE.Color();
    // One light for flashes (a bomber bursting, the breaker's shockwave),
    // always in the scene at 0 when unused: adding or hiding a light makes
    // every material rebuild its shader, a stall mid-fight
    this.flashLight = new THREE.PointLight(0xffe0a0, 0, 30, 1.6);
    this.flashLight.layers.enable(WEAPON_LAYER);
    this.scene.add(this.flashLight);
    this.flashFade = 0;
    this.flashLife = 1;
    this.flashPeak = 0;
    this.screenFlashRGB = [0, 0, 0];
    this.screenFlashK = 0;
    this.screenFlashLife = 1;
    this.screenFlashPeak = 0;
    this.esbOnAt = -1;
    this.ring = new THREE.Mesh(
      new THREE.RingGeometry(0.85, 1, 40),
      new THREE.MeshBasicMaterial({
        color: 0xfff0c0,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
      }),
    );
    this.ring.rotation.x = -Math.PI / 2;
    this.ring.visible = false;
    this.ring.userData.t = 0;
    this.scene.add(this.ring);
    // Shub-Dogoth healing on what it ate: a green ring rising round it
    this.healRing = new THREE.Mesh(this.ring.geometry, this.ring.material.clone());
    this.healRing.material.color.set(0x5dff6a);
    this.healRing.rotation.x = -Math.PI / 2;
    this.healRing.visible = false;
    this.healRing.userData.t = 0;
    this.scene.add(this.healRing);
  }

  buildMap() {
    // Level 1: every box by its kind, the floors, lamps, the cart, hazards... (scenery.js)
    this.scenery = new Scenery(this);
    // The Empire State Building on the skyline, past the fog (it's always there)
    this.buildSkyline();
    this.city = buildBlock(this.scene);
    this.esb.visible = false;
    this.mapN = MAP.n;
    this.block = { scenery: this.scenery, city: this.city }; // (kept: the title screen's always on it)
  }

  // The map's another one (level1.js setMap: a random city, or back to the block): draw that
  remap() {
    if (this.mapN === MAP.n) return;
    document.getElementById('hud-kills-label').textContent = MAP.seed === LAB ? 'Interns down' : 'Hotdogs down';
    this.mapN = MAP.n;
    if (this.scenery === this.block.scenery) this.scenery.root.visible = this.city.visible = false;
    else {
      this.skyward?.dispose(), (this.skyward = undefined), this.shade?.remove(), (this.shade = undefined);
      this.scenery.dispose();
      this.city.removeFromParent();
      this.city.traverse((o) => o.isMesh && (o.geometry.dispose(), o.isInstancedMesh && o.dispose()));
    }
    if (MAP.seed === LAB) {
      this.scenery = new Lab(this); // (level 2: its own map, lab.js)
      this.city = new THREE.Group();
      this.scene.add(this.city);
    } else if (MAP.seed === STATION) {
      this.scenery = new Station(this); // (level 3: opening.js, and then the jumps: leapsview.js)
      this.city = new THREE.Group();
      this.scene.add(this.city);
    } else if (MAP.seed === BEEHIVE) {
      this.scenery = new Hive(this); // (level 4's start: descent.js, and then the Beehive: beehiveview.js)
      this.city = new THREE.Group();
      this.scene.add(this.city);
    } else if (MAP.seed) {
      this.scenery = new Scenery(this);
      this.city = buildBlock(this.scene);
    } else {
      ({ scenery: this.scenery, city: this.city } = this.block);
      this.scenery.root.visible = this.city.visible = true;
    }
  }

  buildSkyline() {
    const tex = models.towerTexture();
    tex.repeat.set(2, 6);
    const tower = new THREE.MeshBasicMaterial({ map: tex, fog: false });
    this.esbTower = tower;
    const dark = new THREE.MeshBasicMaterial({ color: 0x141720, fog: false });
    const esb = new THREE.Group();
    const tier = (w, h, y, mat = tower) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), mat);
      m.position.y = y + h / 2;
      esb.add(m);
    };
    tier(34, 90, 0);
    tier(26, 60, 90);
    tier(18, 40, 150);
    tier(10, 18, 190);
    tier(5, 14, 208, dark);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.8, 40, 5), dark);
    spire.position.y = 242;
    esb.add(spire);
    // the lights at the top: mustard and ketchup once the power's back (the breaker)
    this.esbTop = new THREE.Mesh(new THREE.BoxGeometry(11, 6, 11), new THREE.MeshBasicMaterial({ color: 0xe8e0c8, fog: false }));
    this.esbTop.position.y = 199;
    esb.add(this.esbTop);
    esb.position.set(60, -8, -330);
    esb.scale.setScalar(0.9);
    this.esb = esb;
    this.scene.add(esb);
  }

  // ---------- The horde, drawn ----------
  // Instanced meshes per kind and part (body, two legs, arms), up to
  // MAX_DOGS each, plus blob shadows. Positions come from the snapshot and
  // glide between the world's 30 Hz ticks.

  buildHorde() {
    const material = this.lambert({ vertexColors: true });
    const make = (geo, mat, count) => {
      const mesh = new THREE.InstancedMesh(geo, mat, count);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.count = 0;
      mesh.frustumCulled = false;
      for (let i = 0; i < count; i++) mesh.setColorAt(i, _c.setRGB(1, 1, 1));
      this.scene.add(mesh);
      return mesh;
    };
    this.dogKinds = Array.from({ length: DOG_KINDS }, (_, kind) => {
      // (the rarer kinds need fewer slots)
      // (Franks and Bruisers, a quarter of the horde since Dec 19, need the most)
      const n = kind === 0 || kind === BRUISER || kind === INTERN ? MAX_DOGS : kind === RAT ? 180 : kind === PSYCHO ? 140 : kind === 10 ? 12 : kind === 13 ? 2 : 48;
      const style = DOG_MODELS[kind];
      const cast = style && CAST_DOGS[style.as ?? style.id] && castModel(style.id);
      if (cast) return this.castKind(kind, CAST_DOGS[style.as ?? style.id], cast, n, style.tint);
      // (a kind with no model, or a number no kind has any more: nothing drawn)
      if (kind !== DUMMY) return null;
      const parts = models.hotdogParts(kind);
      return {
        body: make(parts.body, material, n),
        legs: make(parts.leg, material, n * 2),
        arms: make(parts.arms, material, n),
        scale: models.hotdogScale(kind),
        max: n,
      };
    });
    // level 2: the people strapped to his machines, under the airlock (office.js says who's where, and how far gone)
    this.people = [1, 2, 3, 4].map((k) => castModel('person' + k)).filter(Boolean).map((a) => ({
      cast: { crowd: new CastCrowd(a, 16, (o) => this.lambert(o), this.scene), size: 1, clips: { held: bakeClip(a, 'Strapped'), turning: bakeClip(a, 'Turning') } }, n: 0,
    }));
    this.corpses = []; // { kind, x, y, z, yaw, t, flash }
    this.thrown = []; // and those it brings back up as it dies: { x, y, z, vx, vy, vz, floor, yaw, t }
    this.eaten = []; // hotdogs Shub-Dogoth has grabbed: { kind, x, y, z, yaw, t, boss, mx, my, mz }
    const shadowGeo = new THREE.CircleGeometry(0.38, 7).rotateX(-Math.PI / 2);
    this.shadows = new THREE.InstancedMesh(
      shadowGeo,
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.4, depthWrite: false }),
      MAX_DOGS,
    );
    this.shadows.count = 0;
    this.shadows.frustumCulled = false;
    this.scene.add(this.shadows);
    this.dogs = new Map(); // id → what's drawn: { x, z, y, yaw, kind, state, flash, seen }
  }

  // A Wedding Roster hotdog kind: its crowd (cast.js) and its clips, baked
  castKind(kind, spec, a, n, tint = null) {
    const crowd = new CastCrowd(a, n, (o) => this.lambert(o), this.scene);
    crowd.tint = tint;
    const clips = { idle: bakeClip(a, spec.idle ?? 'Idle') };
    for (const k of ['walk', 'attack', 'wind', 'hold', 'clang', 'summon', 'burst', 'spit', 'devour', 'flinch', 'rear', 'vomit', 'run', 'beg', 'gag', 'sick', 'rise', 'cake', 'dying', 'sour', 'stalk', 'gloat', 'sprint', 'death', 'crawl', 'crawlclaw', 'fall', 'land', 'leap', 'sit', 'look', 'grab', 'cling']) if (spec[k]) clips[k] = bakeClip(a, spec[k]);
    const size = spec.height ? spec.height / a.height : 1;
    const walkSpeed = groundSpeed(clips.walk, spec.feet) * size;
    const crawlSpeed = clips.crawl ? groundSpeed(clips.crawl, spec.hands) * size : 0;
    const crawlHit = clips.crawlclaw ? reachTime(clips.crawlclaw, spec.hands) : 0;
    const sprintSpeed = clips.sprint ? groundSpeed(clips.sprint, spec.feet) * size : 0;
    const hit = spec.hit ?? (spec.hands ? reachTime(clips.attack, spec.hands) : null);
    const shadow = KINDS[kind] ? KINDS[kind].radius / 0.32 : 1;
    return { cast: { crowd, spec, clips, size, walkSpeed, sprintSpeed, crawlSpeed, crawlHit, hit }, scale: Math.min(2.5, shadow), max: n };
  }

  // The horde from a snapshot's packed array (see horde.js packHorde)
  updateHorde(packed, dt) {
    const k = 1 - Math.exp(-25 * dt);
    const stamp = this.time;
    for (let n = 0; n < packed.length; n += PACKED) {
      const id = packed[n];
      const x = packed[n + 2] / 100;
      const z = packed[n + 3] / 100;
      const y = packed[n + 4] / 100;
      const yaw = packed[n + 5] / 100;
      let d = this.dogs.get(id);
      if (!d) {
        d = { x, z, y, yaw, flash: 0 };
        this.dogs.set(id, d);
      }
      d.kind = packed[n + 1];
      d.state = packed[n + 6] % POISONED;
      const soak = Math.floor(packed[n + 6] / POISONED) % 3;
      d.cling = Math.floor(packed[n + 6] / CLUNG);
      if (d.soak === 2 && soak === 1) this.splash(d.x, d.z, 0.35, 12, 3, this.acidFrom); // (yellow, and it's green again)
      d.soak = soak;
      // (level 2: dropping out of a duct, or up out of the floor? By which way it's going)
      if (d.state !== CLIMBING) d.fell = 0;
      else if (d.toY !== undefined && y < d.toY - 0.005) d.fell = 1;
      else if (d.fell && y === d.toY) d.fell = 2;
      d.toY = y;
      const ox = d.x;
      const oz = d.z;
      d.x = lerp(d.x, x, k);
      d.z = lerp(d.z, z, k);
      // its ground speed as drawn, smoothed (a jump of over 20 m/s is a respawn),
      // negative when it's moving backwards (it faces -sin yaw, -cos yaw)
      const mx = d.x - ox;
      const mz = d.z - oz;
      const back = mx * Math.sin(d.yaw) + mz * Math.cos(d.yaw) > 0.3 * Math.hypot(mx, mz);
      const v = ((back ? -1 : 1) * Math.hypot(mx, mz)) / Math.max(dt, 1e-3);
      d.gs = Math.abs(v) > 20 ? 0 : (d.gs ?? 0) + (v - (d.gs ?? 0)) * (1 - Math.exp(-10 * dt));
      d.y = lerp(d.y, y, k);
      d.yaw += Math.atan2(Math.sin(yaw - d.yaw), Math.cos(yaw - d.yaw)) * k;
      hangOn(this, d); // (a rat, on somebody)
      d.seen = stamp;
    }
    for (const [id, d] of this.dogs) if (d.seen !== stamp) this.dogs.delete(id);
    this.drawHorde(dt);
  }

  drawHorde(dt) {
    const counts = new Array(DOG_KINDS).fill(0);
    this.eyesOf = []; // (whose eyes glow: drawEyes)
    this.guests = []; // (level 2's Interns in costume: lab.js)
    const t = Math.floor(this.time * ANIM_FPS) / ANIM_FPS; // stiff PS1 animation steps
    let shadows = 0;
    for (const [id, d] of this.dogs) {
      const kind = this.dogKinds[d.kind];
      if (!kind || counts[d.kind] >= kind.max) continue;
      if (d.on === 'you' && this.maws?.ok) continue; // (right up against you: maws.js)
      const i = counts[d.kind]++;
      const phase = id * 1.7;
      let lean = 0.08;
      let roll = 0;
      let legs = 0;
      let arms = -0.15;
      switch (d.state) {
        case SHAMBLING:
          legs = Math.sin(t * 4 + phase) * 0.35;
          roll = Math.sin(t * 2 + phase) * 0.12;
          arms = -0.25 + Math.sin(t * 3 + phase) * 0.12;
          break;
        case CHASING:
          legs = Math.sin(t * 13 + phase) * 0.9;
          lean = 0.38;
          arms = 0.15 + Math.sin(t * 13 + phase) * 0.2;
          break;
        case WINDING:
          lean = -0.18;
          arms = 1.9;
          break;
        case RECOVERING:
          lean = 0.3;
          arms = -0.6;
          break;
        case STAGGERED:
          lean = -0.42;
          roll = Math.sin(t * 9 + phase) * 0.2;
          arms = 0.9 + Math.sin(t * 14 + phase) * 0.5;
          break;
        case CLIMBING:
          arms = 1.4;
          legs = Math.sin(t * 8 + phase) * 0.5;
          break;
        case HOLDING: // a lasso or a wiener dog with someone
          arms = 1.3 + Math.sin(t * 10 + phase) * 0.2;
          lean = 0.2;
          break;
        case LEAPING:
          lean = 1.1;
          arms = 1.6;
          legs = 0.8;
          break;
      }
      // the body: position, facing, lean and wobble
      if (d.kind === DUMMY) roll += d.flash * Math.sin(t * 31) * 0.24;
      _e.set(lean, d.yaw, roll, 'YXZ');
      _q.setFromEuler(_e);
      d.flash = Math.max(0, d.flash - dt * 6);
      if (kind.cast) {
        this.drawCastDog(kind, i, id, d, dt, t, phase);
        if (d.state !== CLIMBING && !d.cling) shadows = this.dogShadow(shadows, kind, d.x, d.y, d.z);
        continue;
      }
      _m.compose(_v.set(d.x, d.y, d.z), _q, _s.setScalar(kind.scale));
      kind.body.setMatrixAt(i, _m);
      // legs swing from the hips, arms from the shoulders
      for (const [side, swing] of [
        [1, legs],
        [-1, -legs],
      ]) {
        _m2.makeRotationX(swing).setPosition(side * 0.1, models.HIP, 0);
        kind.legs.setMatrixAt(i * 2 + (side > 0 ? 0 : 1), _m2.premultiply(_m));
      }
      _m2.makeRotationX(arms).setPosition(0, models.SHOULDER, 0);
      kind.arms.setMatrixAt(i, _m2.premultiply(_m));
      // a hit flashes it bright for a moment
      const f = 1 + d.flash * 3;
      _c.setRGB(f, f, f);
      kind.body.setColorAt(i, _c);
      kind.arms.setColorAt(i, _c);
      // blob shadow (none while still under the street)
      if (d.state !== CLIMBING) {
        _m.makeTranslation(d.x, d.y + 0.02, d.z);
        if (kind.scale !== 1) _m.scale(_v.set(kind.scale, 1, kind.scale));
        this.shadows.setMatrixAt(shadows++, _m);
      }
    }
    // grabbed by Shub-Dogoth: held where it was, struggling, while the
    // tentacle takes hold (0.5 s, its Devour clip's grab), then hauled up
    // into its mouth and gulped (1.375 s, the clip's swallow)
    for (let n = this.eaten.length - 1; n >= 0; n--) {
      const e = this.eaten[n];
      e.t += dt;
      const kind = this.dogKinds[e.kind];
      const boss = this.dogs.get(e.boss);
      if (boss) {
        e.mx = boss.mouth?.x ?? boss.x - Math.sin(boss.yaw) * 0.9;
        e.my = (boss.mouth?.y ?? boss.y + 2.5) - 0.3;
        e.mz = boss.mouth?.z ?? boss.z - Math.cos(boss.yaw) * 0.9;
      }
      if (e.t >= GULP || !kind?.cast) {
        this.burstChunks(e.mx, e.my - 0.8, e.mz, 0, 0, 12, 2);
        this.soundAt('gulp', e.mx, e.mz);
        this.eaten.splice(n, 1);
        continue;
      }
      if (counts[e.kind] >= kind.max) continue;
      const k = e.t < GRAB ? 0 : Math.min(1, (e.t - GRAB) / (GULP - GRAB));
      const ease = k * k * (3 - 2 * k);
      const b = kind.cast.clips.idle;
      const lift = e.t < GRAB ? 0.3 * (e.t / GRAB) : 0.3 * (1 - ease);
      this.placeCast(
        kind, counts[e.kind]++, b, frameAt(b, e.t, true),
        lerp(e.x, e.mx, ease), lerp(e.y, e.my, ease) + Math.sin(ease * Math.PI) * 0.9 + lift, lerp(e.z, e.mz, ease),
        e.yaw + ease * 4, 0.4 + 1.1 * ease, Math.sin(e.t * 28) * 0.35, 0.5, 1 - 0.65 * ease, SOAKED[e.soak],
      );
    }
    // brought back up: end over end, then flat on the street till it's over
    for (let n = this.thrown.length - 1; n >= 0; n--) {
      const e = this.thrown[n];
      const kind = this.dogKinds[0];
      e.t += dt;
      if (e.t > 7.5 || !kind?.cast) {
        this.thrown.splice(n, 1);
        continue;
      }
      if (!e.down) {
        e.x += e.vx * dt;
        e.y += (e.vy -= 14 * dt) * dt;
        e.z += e.vz * dt;
        if (e.y < e.floor + 0.25 && e.vy < 0) {
          e.down = true;
          e.y = e.floor + 0.25;
          this.splash(e.x, e.z, 0.4, 8, 3);
          this.soundAt('splat', e.x, e.z);
        }
      }
      if (counts[0] >= kind.max) continue;
      const b = kind.cast.clips.idle;
      this.placeCast(kind, counts[0]++, b, frameAt(b, e.down ? 0 : e.t * 3, true), e.x, e.y, e.z, e.yaw, e.down ? -Math.PI / 2 : e.t * 7, 0, 0, 0.9, YELLOW);
    }
    // the fallen: their death clip, then they sink away
    for (let n = this.corpses.length - 1; n >= 0; n--) {
      const c = this.corpses[n];
      c.t += dt;
      c.flash = Math.max(0, c.flash - dt * 6);
      const kind = this.dogKinds[c.kind];
      const burst = c.clip && kind?.cast?.clips[c.clip];
      const life = CORPSE_TIME * (c.fit ? LASTING : 1) + (c.linger ?? 0);
      if (c.t >= life || !kind?.cast || (burst && c.from + c.t >= burst.len + (c.linger ?? 0))) {
        this.corpses.splice(n, 1);
        continue;
      }
      if (counts[c.kind] >= kind.max) continue;
      const sink = Math.max(0, c.t - (life - CORPSE_TIME + 1.6)) * 1.6;
      if (c.fit) this.guests?.push([kind.cast.crowd, counts[c.kind], 0, c]);
      if (burst) {
        // a bomber, gone where it burst: the rest of its Burst (see popBomber)
        this.placeCast(kind, counts[c.kind]++, burst, frameAt(burst, c.from + c.t, false), c.x, c.y, c.z, c.yaw, 0, 0, 0);
        continue;
      }
      {
        // (the roster has no death clips: it topples from its idle pose, a
        // wiener dog onto its side)
        let lift = 0;
        if (c.travel) {
          const t = Math.min(1, c.t / 0.55);
          const step = c.travel * ((1 - (c.progress ?? 0)) ** 3 - (1 - t) ** 3);
          c.x += step * c.dx;
          c.z += step * c.dz;
          c.progress = t;
          lift = Math.min(0.9, c.travel * 0.18) * 4 * t * (1 - t);
        }
        const dead = kind.cast.clips.death;
        if (dead) {
          this.placeCast(kind, counts[c.kind]++, dead, frameAt(dead, c.t, false), c.x, c.y + lift - sink, c.z, c.yaw, 0, 0, c.flash);
          if (sink === 0) shadows = this.dogShadow(shadows, kind, c.x, c.y, c.z);
          continue;
        }
        const fall = Math.min(1, c.t / 0.45) ** 2;
        const quad = kind.cast.spec.quad;
        this.placeCast(
          kind,
          counts[c.kind]++,
          kind.cast.clips.idle,
          0,
          c.x,
          c.y + lift - sink + 0.12 * fall * kind.cast.size,
          c.z,
          c.yaw,
          quad ? 0 : -1.45 * fall,
          quad ? 1.4 * fall : 0,
          c.flash,
        );
        if (sink === 0) shadows = this.dogShadow(shadows, kind, c.x, c.y, c.z);
      }
    }
    this.drySick();
    // whoever's only here to be looked at (church.js guests)
    for (const e of this.extras ?? []) {
      const kind = this.dogKinds[e.kind];
      if (!kind?.cast || counts[e.kind] >= kind.max) continue;
      const b = kind.cast.clips[e.clip] ?? kind.cast.clips.idle;
      const i = counts[e.kind]++;
      this.placeCast(kind, i, b, frameAt(b, e.t, e.loop !== false), e.x, e.y, e.z, e.yaw, e.lean, e.roll, e.glow ?? 0, e.size ?? 1);
      if (e.fit) this.guests.push([kind.cast.crowd, i, 0, { kind: DRESSED, fit: e.fit, x: e.x, shown: true }]);
    }
    for (const o of this.people) o.n = 0;
    (this.captives ?? []).forEach((o) => {
      const kind = this.people[o.who];
      if (!kind || o.gone || kind.n >= 16) return;
      const b = kind.cast.clips[o.turn >= 0 ? 'turning' : 'held'];
      this.placeCast(kind, kind.n++, b, o.turn >= 0 ? frameAt(b, o.turn, false) : frameAt(b, this.time * o.pace + o.t, true), o.x, o.y, o.z, o.yaw, 0, 0, 0);
    });
    for (const o of this.people) o.cast.crowd.finish(o.n);
    this.drawEyes();
    this.dogKinds.forEach((kind, k) => {
      if (!kind) return;
      if (kind.cast) {
        kind.cast.crowd.finish(counts[k]);
        return;
      }
      kind.body.count = kind.arms.count = counts[k];
      kind.legs.count = counts[k] * 2;
      kind.body.instanceMatrix.needsUpdate = kind.legs.instanceMatrix.needsUpdate = kind.arms.instanceMatrix.needsUpdate = true;
      if (kind.body.instanceColor) kind.body.instanceColor.needsUpdate = kind.arms.instanceColor.needsUpdate = true;
    });
    _s.setScalar(1);
    this.shadows.count = shadows;
    this.shadows.instanceMatrix.needsUpdate = true;
    this.stats.alive = this.dogs.size;
  }

  // In the random city's dark you see their eyes before you see them: two
  // embers on the head as it's posed, through the fog
  drawEyes() {
    const eyes = this.eyes ??= (() => {
      const m = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), new THREE.MeshBasicMaterial({ fog: false }), MAX_DOGS * 2);
      m.frustumCulled = false;
      for (let i = 0; i < MAX_DOGS * 2; i++) m.setColorAt(i, _c.setRGB(1, 1, 1));
      this.scene.add(m);
      return m;
    })();
    let n = 0;
    const cam = this.camera.position;
    for (const [kind, i, d] of this.eyesOf) {
      if (n >= MAX_DOGS * 2 - 1 || d.state === CLIMBING) continue;
      const { crowd } = kind.cast;
      const at = (kind.eyes ??= eyeSpots(crowd.a));
      if (!at) break;
      _m2.fromArray(crowd.data, (i * crowd.J + at.j) * 16);
      const far = Math.hypot(d.x - cam.x, d.z - cam.z);
      if (far < 4 && !this.gloom) continue; // (close to, you can see them for yourself)
      const size = 0.034 * (this.gloom ? 1.4 : Math.min(1, (far - 4) / 2)) * Math.max(1, Math.min(2.6, far / 9)) * (d.kind === BURNT ? 1.25 : 1);
      for (const p of at.spots) {
        _v.copy(p).applyMatrix4(_m2);
        eyes.setMatrixAt(n, _m.makeScale(size, size, size).setPosition(_v));
        eyes.setColorAt(n++, d.kind === BURNT ? _c.setRGB(1, 0.95, 0.8) : d.soak === 1 ? _c.setRGB(0.5, 1, 0.3) : d.soak === 2 ? _c.setRGB(1, 0.85, 0.1) : _c.setRGB(1, 0.24, 0.06));
      }
    }
    eyes.count = n;
    eyes.visible = n > 0;
    eyes.instanceMatrix.needsUpdate = eyes.instanceColor.needsUpdate = true;
  }

  flashDog(id) {
    const d = this.dogs.get(id);
    if (d) d.flash = 1;
  }

  // A Wedding Roster hotdog: the clip for its state (paced to its feet when
  // walking, to the sim's blow when winding up), an event's clip over its idle
  // or walk (a shield's block, the boss calling for backup), then placed
  drawCastDog(kind, i, id, d, dt, t, phase) {
    if (d.kind === FRANKEN && kind.cast.clips.rear) return this.drawMass(kind, i, d, dt, t);
    const fierce = MAP.seed && (d.kind === FRANK || d.kind === BURNT);
    if (fierce) this.eyesOf.push([kind, i, d]);
    if (this.gloom && intern(d.kind)) this.eyesOf.push([kind, i, d]); // (level 2's second room)
    if (d.kind === DRESSED || d.kind === DRUNK) this.guests.push([kind.cast.crowd, i, id, d]);
    const c = kind.cast;
    const s = c.spec;
    const st = d.state;
    if (st === STILL) {
      // looked at: stopped dead, mid-stride, head on one side
      const clip = d.clip ?? 'idle';
      const b = c.clips[clip];
      this.placeCast(kind, i, b, frameAt(b, d.ct ?? 0, LOOPED.has(clip)), d.x, d.y, d.z, d.yaw, 0.05, 0.16, d.flash, 1.12, CHARRED);
      return;
    }
    if (st === FROZEN) {
      const clip = d.clip ?? 'idle';
      const b = c.clips[clip];
      this.placeCast(kind,i,b,frameAt(b,d.ct ?? 0,LOOPED.has(clip)),d.x,d.y,d.z,d.yaw,-.12,0,.22+d.flash,id===this.giant?1.8:1);
      return;
    }
    // (the bride's magnet has it: off its feet, and backwards all the way to her)
    if (this.sucked > 0.02 && d.y > UP - 0.5 && !inBelly(d)) {
      const flail = c.clips.cling ?? c.clips.fall ?? c.clips.idle;
      d.ct = (d.ct ?? 0) + dt * 1.6;
      d.clip = null;
      const k = this.sucked;
      return this.placeCast(kind, i, flail, frameAt(flail, d.ct, true), d.x, d.y + 0.5 * k, d.z, d.yaw, -1.15 * k + 0.2 * Math.sin(t * 9 + phase), 0.35 * k * Math.sin(t * 7 + phase), d.flash);
    }
    // (inside her, with Dr Quench stuck in the pump: they're all up in the air, going round it. fluxpump.js)
    if (this.church && inBelly(d) && this.floating) {
      const flail = c.clips.cling ?? c.clips.fall ?? c.clips.idle;
      d.ct = (d.ct ?? 0) + dt * 0.45;
      d.clip = null;
      return this.placeCast(kind, i, flail, frameAt(flail, d.ct, true), d.x, d.y, d.z, d.yaw, 0.7 * Math.sin(t * 0.7 + phase), 1.1 * Math.sin(t * 0.5 + 1.7 * id), d.flash);
    }
    // (in costume, inside the bride: each has its own way of moving, costume-clips.js)
    const fit = this.wornBy?.get(id);
    const own = fit && moveOf(d, fit, c.clips);
    if (own) {
      if (own.clip !== d.clip) (d.clip = own.clip), (d.ct = own.loop ? id * 0.37 : 0);
      d.ct += dt * own.rate;
      return this.placeCast(kind, i, c.clips[own.clip], frameAt(c.clips[own.clip], d.ct, own.loop), d.x, d.y, d.z, d.yaw, 0, 0, d.flash);
    }
    let clip = 'idle';
    let rate = 1;
    if (st === SHAMBLING || st === CHASING || st === CLIMBING) clip = 'walk';
    else if (st === WINDING) clip = d.move && c.clips[d.move] ? d.move : c.clips.wind ? 'wind' : 'attack';
    else if (st === LEAPING) clip = 'attack';
    else if (st === HOLDING) clip = c.clips.hold ? 'hold' : 'attack';
    else if (st === RECOVERING) clip = d.clip === 'spit' || d.clip === 'devour' ? d.clip : d.clip === 'attack' || d.clip === 'crawlclaw' || d.clip === 'wind' || d.clip === 'hold' ? 'attack' : 'idle';
    if (st !== WINDING && st !== RECOVERING) d.move = null;
    if (st !== WINDING && st !== LEAPING) d.crouch = false;
    if (clip === 'walk' && st !== CLIMBING) {
      // paced to the ground it covers; standing still, idle; backing off, backwards
      // (the same holds against flicker as the older figures, see GAIT)
      const gs = Math.abs(d.gs ?? 0);
      if (d.gs > GAIT.MOVE) d.dir = 1;
      else if (d.gs < -GAIT.MOVE) d.dir = -1;
      let mode = gs < (d.clip === 'walk' ? GAIT.STILL : GAIT.MOVE) ? 0 : (d.dir ?? 1);
      d.held = (d.held ?? 0) + dt;
      if (d.mode !== undefined && mode !== d.mode && d.held < GAIT.HOLD) mode = d.mode;
      if (mode !== d.mode) d.held = 0;
      d.mode = mode;
      if (!mode) clip = 'idle';
      else rate = Math.min(CAST_MAX_RATE, gs / c.walkSpeed) * mode;
      if (mode > 0 && c.clips.sprint && st === CHASING && gs > 2.6) {
        clip = 'sprint';
        rate = Math.min(CAST_MAX_RATE, gs / c.sprintSpeed);
      }
    } else d.mode = undefined;
    const low = c.clips.crawl && !fit && intern(d.kind) && (d.cling || crawls(id, d.kind)); // (never gets up)
    if (st === CLIMBING && c.clips.fall) clip = d.fell === 1 ? 'fall' : d.fell === 2 ? 'land' : 'crawl';
    else if (st === LEAPING && c.clips.leap) clip = 'leap';
    else if (low && (clip === 'walk' || clip === 'sprint')) {
      clip = 'crawl';
      rate = Math.min(CAST_MAX_RATE, Math.abs(d.gs ?? 0) / (c.crawlSpeed || 1));
    } else if (low && clip === 'attack') {
      clip = 'crawlclaw';
      if (st === WINDING) rate = c.crawlHit / kindsNow()[d.kind].windup;
    }
    // the blow lands when the sim's does: the wind-up is paced to it, and a
    // wiener dog's pounce to its landing
    if (clip === 'attack' && c.hit && st === WINDING) rate = c.hit / (s.windup ?? kindsNow()[d.kind].windup);
    if (clip === 'attack' && st === LEAPING && s.land) rate = (s.land - c.hit) / 0.7;
    // an event's clip (a block, the boss's call) plays over idle or walking
    if (d.extra) {
      d.extra.t += dt;
      const b = c.clips[d.extra.what];
      if (!b || d.extra.t >= b.len || (clip !== 'idle' && clip !== 'walk')) d.extra = null;
      else {
        this.placeCast(kind, i, b, frameAt(b, d.extra.t, false), d.x, d.y, d.z, d.yaw, 0, 0, d.flash);
        d.clip = null;
        return;
      }
    }
    if (clip !== d.clip) {
      // (a crowd doesn't walk in step; a lasso's cast picks up at its throw)
      d.clip = clip;
      if (clip === 'walk') d.ct = (id * 0.37) % 1;
      else if (clip === 'attack' && s.throw && st !== WINDING)
        d.ct = s.throw; // (after its Windup loop)
      else d.ct = 0;
    }
    // a lasso holding someone: out to its loop's far end, then reeling in slowly
    if (clip === 'attack' && st === HOLDING && s.out) rate = d.ct < s.out ? 1 : 0.25;
    d.ct = (d.ct ?? 0) + dt * rate;
    if (clip === 'attack' && st === HOLDING && s.reel) d.ct = Math.min(d.ct, s.reel);
    const b = c.clips[clip];
    if ((clip === 'attack' || clip === 'crawlclaw') && st === RECOVERING && d.ct >= b.len) d.clip = null; // swung: back to idle
    if (d.on) return void this.placeCast(kind, i, b, frameAt(b, d.ct, true), d.x, d.y, d.z, d.yaw, -0.5, 0, d.flash, SIZE[d.on], d.on === 'you' ? DIM : null);
    // level 2: along the ceiling, or a wall: its feet to it, whichever way that is
    d.over = lerp(d.over ?? 0, d.cling === 1 ? Math.PI : 0, Math.min(1, dt * 12));
    if (d.cling > 1) {
      // (up a wall, facing along it: rolled over on its side)
      const side = (d.cling === 2 ? 1 : -1) * (Math.cos(d.yaw) > 0 ? 1 : -1);
      this.placeCast(kind, i, b, frameAt(b, d.ct, true), d.x, d.y, d.z, d.yaw, 0, side * Math.PI * 0.5, d.flash);
      return;
    }
    const staggered = st === STAGGERED;
    if (d.kind === DRUNK) this.beSick(d, b, dt, t);
    // out of a pool: woozy if it was mustard, and dripping
    const woozy = d.soak === 2 && !staggered ? 1 : 0;
    if (d.soak && Math.random() < dt * 5) this.drip(d);
    this.placeCast(
      kind,
      i,
      b,
      frameAt(b, d.ct, LOOPED.has(clip)),
      d.x,
      d.y,
      d.z,
      d.yaw,
      staggered ? -0.35 : fierce && !woozy ? hunch(d, st, t, phase) : woozy * 0.14 * Math.sin(t * 2.3 + phase),
      d.over > 0.05 ? d.over : staggered ? Math.sin(t * 9 + phase) * 0.2 : fierce && !woozy ? twitch(t, phase) : woozy * 0.34 * Math.sin(t * 3.7 + phase),
      d.flash,
      id === this.giant ? 1.8 : d.kind === BURNT ? 1.12 : 1,
      d.kind === BURNT ? CHARRED : d.slimed > 0 ? SLIMED : SOAKED[d.soak],
      d.crouch && st === WINDING ? 0.72 : 1,
    );
  }

  // And what's left on the floor: spreads out, stays a while, and goes
  sickOn(x, y, z) {
    if (!this.sicks) {
      const ragged = (q, k0) => {
        const s = new THREE.Shape();
        for (let k = 0; k < 17; k++) {
          const w = q * (0.7 + 0.5 * Math.abs(Math.sin(k * 1.9 + k0)));
          s[k ? 'lineTo' : 'moveTo'](Math.cos((k / 17) * TAU) * w, Math.sin((k / 17) * TAU) * w);
        }
        return new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2);
      };
      const mats = [0x8a9430, 0xc3cc58, 0xe6e79a].map((color, n) => this.lambert({ color, polygonOffset: true, polygonOffsetFactor: -3 - n, polygonOffsetUnits: -6 - n * 2 }));
      this.sicks = Array.from({ length: 16 }, (_, i) => {
        const g = new THREE.Group();
        [[0.52, 0], [0.38, 2], [0.14, 5]].forEach(([q, k], n) => {
          const m = new THREE.Mesh(ragged(q, k + i), mats[n]);
          m.position.set(n === 2 ? 0.12 : 0, 0.082 + n * 0.012, n === 2 ? -0.08 : 0);
          g.add(m);
        });
        g.visible = false;
        this.scene.add(g);
        return g;
      });
      this.sickN = 0;
    }
    const g = this.sicks[this.sickN++ % this.sicks.length];
    g.position.set(x, y, z);
    g.rotation.y = Math.random() * TAU;
    g.userData.t = this.time;
  }
  drySick() {
    for (const g of this.sicks ?? []) {
      const s = g.userData.t === undefined ? 99 : this.time - g.userData.t;
      g.visible = s > 0.35 && s < 45 && MAP.seed === LAB;
      if (g.visible) g.scale.setScalar(Math.min(1, 0.25 + (s - 0.35) * 0.9) * Math.min(1, (45 - s) / 6));
    }
  }

  // A drunk one (drunk.js): what comes up, out of wherever its head is just then; and whoever it lands on drips for a while
  beSick(d, b, dt, t) {
    if (d.slimed > 0) {
      d.slimed -= dt;
      if (Math.random() < dt * 22) this.spew({ x: d.x, y: d.y + 0.6 + Math.random() * 1.1, z: d.z }, Math.random() * TAU, 0.5, 0.2, 1);
    }
    if (!(d.puke > 0)) return;
    d.puke -= dt;
    if (Math.sin(((1.15 - d.puke) * TAU) / 0.56) < 0) return; // (in heaves)
    const f = frameAt(b, d.ct, false);
    const o = (f * b.J + b.joints.get('Head')) * 3;
    const [mx, my, mz] = [b.places[o], b.places[o + 1], b.places[o + 2] + 0.12];
    const [s, c] = [Math.sin(d.yaw + Math.PI), Math.cos(d.yaw + Math.PI)];
    this.spew({ x: d.x + mx * c + mz * s, y: d.y + my, z: d.z - mx * s + mz * c }, d.yaw + Math.PI + 0.2 * Math.sin(t * 13), 2.5, 0.9, dt * 520);
  }

  // Shub-Dogoth: a clip for everything it does (specials.js franken), each
  // blended into the next. What its phase is comes with the director's state;
  // one-off moves (d.act) are started by events and play over the rest.
  drawMass(kind, i, d, dt, t) {
    const c = kind.cast;
    const mass = this.director?.boss ?? [];
    const ph = mass[3];
    const st = d.state;
    // s left in its phase, run on between snapshots
    d.left = d.ph !== ph || Math.abs((d.left ?? 0) - mass[8]) > 0.25 ? (mass[8] ?? 0) : d.left - dt;
    d.ph = ph;
    const rear = ph === MASS.REAR;
    const sick = ph === MASS.SICK;
    const T = ph === MASS.EMERGE ? (this.cutT ?? mass[8]) : -1;
    if (d.act && (d.act.t += dt) >= c.clips[d.act.what].len) d.act = null;
    const D = ph === MASS.DYING ? (this.cutT ?? mass[8]) : -1; // s into its death
    if (D >= 0) d.act = null;
    // (a flinch or a gag never hides a swing or a warning)
    if (d.act && (st === WINDING || rear) && d.act.what !== 'rise') d.act = null;
    // jumping clear of whatever it's stuck behind: down into a crouch, stretched
    // out through the air with its arms up, and squashed flat as it lands
    let leap = 1;
    if (d.leap) {
      const { windup, time } = FRANKEN_MOVES.jump;
      const u = (d.leap.t += dt) - windup;
      if (u < 0) leap = 1 - 0.32 * ease(1 + u / windup);
      else if (u < time) leap = 1 + 0.22 * Math.cos((u / time) * Math.PI * 0.5);
      else if (u < time + 0.35) leap = 1 - 0.3 * Math.sin(((u - time) / 0.35) * Math.PI);
      else d.leap = null;
      if (rear || sick || D >= 0) d.leap = null;
    }
    let clip;
    let at = -1;
    let rate = 1;
    if (d.leap && T < 0) {
      d.act = null;
      clip = 'attack';
      at = Math.min(d.leap.t, c.hit ?? 0.667);
    } else if (T >= 0) {
      // coming up out of the ground: arms thrashing as it bursts out, then a roar
      // (and in between, arms out for the cake: its Cake clip's jaws shut 0.9 s in)
      const catching = EMERGE.eat - 0.9;
      clip = T < EMERGE.burst - 0.15 ? 'idle' : T < catching ? 'attack' : T < EMERGE.roar ? 'cake' : 'spit';
      if (clip === 'cake') at = T - catching;
      rate = T < EMERGE.burst ? 1.6 : T < EMERGE.roar ? 1.2 : 0.75;
      if (clip === 'spit') d.ct = Math.min(d.ct ?? 0, 1.2);
    } else if (D >= 0) {
      clip = 'dying';
      at = Math.min(D, c.clips.dying.len);
    } else if (d.act) {
      clip = d.act.what;
      at = d.act.t;
    } else if (rear) {
      clip = 'rear';
      at = c.clips.rear.len - Math.max(0, d.left);
    } else if (sick) clip = 'sick';
    else if (st === WINDING) clip = d.move ?? 'attack';
    else if (st === RECOVERING && (d.clip === 'attack' || d.clip === 'devour' || d.clip === 'sour') && d.ct < c.clips[d.clip].len) clip = d.clip;
    else {
      const gs = Math.abs(d.gs ?? 0);
      if (gs > (d.clip === 'walk' || d.clip === 'run' ? GAIT.STILL : GAIT.MOVE)) {
        clip = mass[12] ? 'stalk' : ph === MASS.CHASE ? 'run' : 'walk';
        rate = Math.min(CAST_MAX_RATE, gs / c.walkSpeed);
      } else if (ph === MASS.HUNGRY) {
        clip = 'beg';
        rate = d.left < 10 ? 1.7 : 1; // (running out of patience)
      } else clip = 'idle';
    }
    // over from the last clip in a fifth of a second, quicker into a blow
    if (clip !== d.clip) {
      d.from = d.clip ? { b: c.clips[d.clip], f: d.f, k: 0 } : null;
      d.clip = clip;
      d.ct = 0;
    }
    d.ct = at >= 0 ? at : (d.ct ?? 0) + dt * rate;
    const b = c.clips[clip];
    d.f = frameAt(b, d.ct, LOOPED.has(clip));
    if (d.from && (d.from.k += dt / (clip === 'vomit' ? 0.08 : clip === 'sick' ? 0.45 : 0.2)) >= 1) d.from = null;
    // which way it's about to flood: it twists that way (round 1: it only sways)
    const flat = (p) => Math.max(-LOOK_MAX, Math.min(LOOK_MAX, Math.atan2(Math.sin(p), Math.cos(p))));
    const toward = (x, z) => Math.atan2(-(x - d.x), -(z - d.z)) - d.yaw;
    let want = 0;
    if (rear) {
      const to = CORNERS[mass[5]];
      want = this.massRound > 1 && to ? flat(flat(toward(to.x, to.z)) * 3) : Math.sin(t * 9) * 0.5;
    }
    d.look = (d.look ?? 0) + (want - (d.look ?? 0)) * Math.min(1, dt * 12);
    // how near it is to puking (and dying, twice as full as it's ever been)
    const full = ph === MASS.BRAWL ? (mass[9] ?? 0) : rear ? 1 : D >= 0 && D < DEATH.blow ? 1 + 1.6 * (D / DEATH.blow) : 0;
    d.gut = (d.gut ?? 0) + (full - (d.gut ?? 0)) * Math.min(1, dt * 5);
    const queasy = sick ? 1 : Math.min(1, d.gut ** 3 * 0.7);
    // (dying, it turns its face to the camera, and the acid takes its colour)
    if (D >= 0) d.turn = Math.min(1, (d.turn ?? 0) + dt * 2.5);
    const face = this.cutFrom === undefined ? 0 : this.cutFrom - 0.3 - Math.PI - d.yaw;
    const yaw = d.yaw + (D >= 0 ? Math.atan2(Math.sin(face), Math.cos(face)) * ease(d.turn) : 0);
    const melt = clamp01((D - DEATH.open) / 2);
    // (swelling up on a green one)
    const puff = clip === 'gloat' ? ease(clamp01(d.ct / 0.35)) * (1 - ease(clamp01((d.ct - 1.1) / 0.4))) : 0;
    const tint = puff > 0 ? GREEN.map((g) => 1 + (g * 1.3 - 1) * puff * (0.75 + 0.25 * Math.sin(d.ct * 22))) : D >= 0 ? QUEASY.map((q, k) => lerp(1 + (q - 1) * queasy, GREEN[k], melt) * 1.5) : T >= 0 ? wet(T) : queasy > 0.02 ? QUEASY.map((q) => 1 + (q - 1) * queasy) : null;
    this.placeCast(
      kind, i, b, d.f, d.x, d.y, d.z, yaw + d.look * 0.6, 0, -d.look * 0.2, d.flash, 1 + 0.3 * puff, tint,
      T >= 0 ? stretch(T) : D >= DEATH.blow && D < DEATH.limp ? 1.12 + 0.04 * Math.sin(D * 40) : leap - 0.06 * d.flash, d.from,
    );
    // its belly, filling up
    this.massBones ??= {
      eyes: c.crowd.a.skeleton.bones.flatMap((o, j) => (/^Eye/.test(o.name) ? [j] : [])),
      gut: c.crowd.a.skeleton.bones.flatMap((o, j) => (o.name === 'Core' ? [j] : [])),
      mouth: c.clips.idle.joints.get('Mouth'),
    };
    if (d.gut > 0.02) c.crowd.aim(i, this.massBones.gut, 0, 1 + d.gut * (0.2 + 0.03 * Math.sin(t * 8)));
    // its eyes: round everyone as it peeks out; and bulging the way it'll flood
    if (T >= EMERGE.peek && T < EMERGE.burst) c.crowd.aim(i, this.massBones.eyes, Math.sin((T - EMERGE.peek) * 4) * 0.7, 2.2);
    else if (rear) c.crowd.aim(i, this.massBones.eyes, d.look * 0.6, 2.4);
    else if (D >= 0) c.crowd.aim(i, this.massBones.eyes, Math.sin(t * 21) * 0.25, D < DEATH.limp ? 1.4 + 1.3 * Math.min(1, D / DEATH.blow) : 1.5);
    // out of its mouth: the flood, and drool while it's sick
    const [j, f] = [this.massBones.mouth, d.f];
    const m = [0, 1, 2].map((k) => b.places[(f * b.J + j) * 3 + k] * c.size);
    const a = yaw + d.look * 0.6 + Math.PI;
    d.mouth = { x: d.x + m[0] * Math.cos(a) + m[2] * Math.sin(a), y: d.y + m[1], z: d.z - m[0] * Math.sin(a) + m[2] * Math.cos(a) };
    if (D >= DEATH.blow && D < DEATH.limp - 0.1) {
      // everything it ate: straight up, whole hotdogs and all
      this.spew(d.mouth, Math.random() * TAU, 2.5, 17, dt * 330);
      const n = Math.floor((D - DEATH.blow) / 0.13);
      if (n !== d.threw) {
        d.threw = n;
        const w = (this.cutFrom ?? 0) + 0.8 + ((n * 0.382) % 1) * (TAU - 1.6); // (all round, but not at the camera)
        this.thrown.push({ x: d.mouth.x, y: d.mouth.y, z: d.mouth.z, vx: Math.sin(w) * 2.6, vy: 8 + (n % 3), vz: Math.cos(w) * 2.6, floor: d.y, yaw: w, t: 0 });
        this.sound.sfx('gulp', 1.2);
      }
    } else if (clip === 'vomit' && d.ct < 1) this.spew(d.mouth, a + Math.sin(d.ct * 7) * 0.45, 7, 5, dt * 380);
    else if (clip === 'sour' && d.ct > 0.85 && d.ct < 1.55) this.spew(d.mouth, a, 2.2, 0.4, dt * 300);
    else if (sick && clip === 'sick' && Math.sin((TAU * d.ct) / 1.2) > 0.6) this.spew(d.mouth, a, 1.6, 0.5, dt * 40);
  }

  // Acid out of a mouth at (x, y, z) along yaw a (a model's: +Z), at v m/s, up at up m/s
  spew({ x, y, z }, a, v, up, count) {
    count = Math.floor(count) + (Math.random() < count % 1 ? 1 : 0);
    for (let n = 0; n < count; n++) {
      if (this.chunks.length >= MAX_CHUNKS) this.chunks.shift();
      const b = a + (Math.random() - 0.5) * 0.5;
      const w = v * (0.4 + Math.random() * 0.7);
      this.chunks.push({
        x, y, z, vx: Math.sin(b) * w, vy: up * (Math.random() - 0.35), vz: Math.cos(b) * w,
        life: 0.6 + Math.random() * 0.4, spin: Math.random() * 6, size: 0.5 + Math.random() * 1.1,
        color: this.acidFrom + Math.floor(Math.random() * ACID_COLORS.length),
      });
    }
  }

  // A bottle of mustard, yours in front of you, or in a teammate's hand
  squeezy() {
    this.squeezyGeo ??= equipment('mustard');
    this.squeezyMat ??= new THREE.MeshBasicMaterial({ vertexColors: true });
    return new THREE.Mesh(this.squeezyGeo, this.squeezyMat);
  }

  // An arm holding the concoction by its handle: e 1 the right, -1 the left
  jarArm(e) {
    const arm = new THREE.Group();
    const skin = new THREE.MeshBasicMaterial({ color: 0xc98a67 });
    const dark = new THREE.MeshBasicMaterial({ color: 0xa96f4d });
    const sleeve = new THREE.MeshBasicMaterial({ color: 0x1b2136 });
    const cuff = new THREE.MeshBasicMaterial({ color: 0xe8e4da });
    const part = (w, h, d, mat, x, y, z, rx = 0, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x * e, y, z);
      m.rotation.set(rx, ry * e, 0);
      arm.add(m);
    };
    part(0.085, 0.13, 0.12, skin, 0.262, -0.44, -0.68);
    for (const n of [0, 1, 2, 3]) part(0.05, 0.027, 0.05, n % 2 ? skin : dark, 0.215, -0.395 - n * 0.031, -0.73);
    part(0.045, 0.045, 0.1, skin, 0.225, -0.365, -0.66);
    part(0.105, 0.105, 0.05, cuff, 0.3, -0.49, -0.58, 0.45, 0.3);
    part(0.13, 0.13, 0.5, sleeve, 0.38, -0.6, -0.34, 0.45, 0.3);
    return arm;
  }

  // The forearm and fist round it
  bottleArm() {
    const arm = new THREE.Group();
    const skin = new THREE.MeshBasicMaterial({ color: 0xc98a67 });
    const sleeve = new THREE.MeshBasicMaterial({ color: 0x1b2136 });
    const part = (w, h, d, mat, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      arm.add(m);
    };
    part(0.17, 0.13, 0.12, skin, 0.31, -0.3, -0.69); // the fist
    for (const n of [0, 1, 2, 3]) part(0.035, 0.028, 0.05, skin, 0.225, -0.345 + n * 0.031, -0.64); // its fingers
    const fore = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.6), sleeve);
    fore.position.set(0.37, -0.42, -0.4);
    fore.rotation.set(0.38, 0.18, 0);
    arm.add(fore);
    return arm;
  }

  // The bottles in the air (combat.js throwMustard works out where they land)
  updateFlying(dt) {
    this.tossed = (this.tossed ?? []).filter((b) => {
      b.age += dt;
      if (b.age >= b.t) {
        this.scene.remove(b.mesh);
        return false;
      }
      b.mesh.position.set(b.x + b.vx * b.age, b.y + b.vy * b.age - (FRANKEN_MOVES.bottles.g * b.age * b.age) / 2, b.z + b.vz * b.age);
      b.mesh.rotation.set(b.age * 11, Math.atan2(b.vx, b.vz), 0);
      return true;
    });
  }

  // A drop of whatever a hotdog's been through, off it
  drip({ x, y, z, soak }) {
    if (this.chunks.length >= MAX_CHUNKS) return;
    const w = Math.random() * TAU;
    this.chunks.push({
      x: x + Math.cos(w) * 0.3, y: y + 0.5 + Math.random() * 0.9, z: z + Math.sin(w) * 0.3, vx: 0, vy: 0, vz: 0,
      life: 0.7, spin: Math.random() * 6, size: 0.5 + Math.random() * 0.5,
      color: (soak === 2 ? this.mustardFrom : this.acidFrom) + Math.floor(Math.random() * 4),
    });
  }

  // Start one of Shub-Dogoth's one-off moves
  massAct(id, what) {
    const d = this.dogs.get(id);
    if (d) d.act = { what, t: 0 };
  }

  // A Wedding Roster hotdog into its kind's crowd at slot i: frame f of baked
  // clip b, placed, faced (the models face +Z, the game's figures -Z), tipped
  // by lean and roll, and flashed bright when hit
  // (tall: stretched up and thinner, or squashed; from: the clip it's coming out of, CastCrowd.set)
  placeCast(kind, i, b, f, x, y, z, yaw, lean, roll, flash, size = 1, tint = null, tall = 1, from = null) {
    const c = kind.cast;
    _e.set(lean, yaw + Math.PI, roll, 'YXZ');
    _world.compose(_v.set(x, y, z), _q.setFromEuler(_e), _s.set(Math.min(1.5, 1 / Math.sqrt(tall)), tall, Math.min(1.5, 1 / Math.sqrt(tall))).multiplyScalar(c.size * size));
    _s.setScalar(1);
    c.crowd.set(i, _world, b, f, flash, tint, from);
  }

  // An event's clip on one hotdog (see drawCastDog)
  castExtra(id, what) {
    const d = this.dogs.get(id);
    const kind = d && this.dogKinds[d.kind];
    if (kind?.cast?.clips[what]) d.extra = { what, t: 0 };
  }

  dogShadow(n, kind, x, y, z) {
    if (n >= MAX_DOGS) return n;
    _m.makeTranslation(x, y + 0.02, z);
    if (kind.scale !== 1) _m.scale(_v.set(kind.scale, 1, kind.scale));
    this.shadows.setMatrixAt(n, _m);
    return n + 1;
  }

  // (the oldest goes, but not one you're meant to be looking at)
  roomForCorpse() {
    if (this.corpses.length < MAX_CORPSES) return;
    const n = this.corpses.findIndex((c) => !c.fit);
    this.corpses.splice(Math.max(0, n), 1);
  }

  // A killed hotdog falls over where it died (the bomber bursts: popBomber)
  dropDog(e) {
    const kind = this.dogKinds[e.kind];
    if (!kind?.cast || kind.cast.spec.burst) return;
    const d = this.dogs.get(e.id);
    this.roomForCorpse();
    const x = d?.x ?? e.x,
      y = d?.y ?? e.y ?? 0,
      z = d?.z ?? e.z;
    const travel = e.knock ? Math.max(0, rayWall(x, y + 0.55, z, e.dx, 0, e.dz, e.knock) - KINDS[e.kind].radius) : 0;
    const { cs, r } = this.wardQ ?? {};
    this.corpses.push({
      kind: e.kind,
      ...(e.kind === DRESSED && r === 1 && cs?.includes(e.id) ? { fit: cs[cs.indexOf(e.id) + 1] } : {}),
      ...(this.wornBy?.has(e.id) ? { fit: this.wornBy.get(e.id), shown: true } : {}),
      x,
      y,
      z,
      yaw: d?.yaw ?? Math.atan2(-e.dx || 0, -e.dz || 1),
      t: 0,
      flash: 1,
      travel,
      dx: e.dx,
      dz: e.dz,
    });
    this.dogs.delete(e.id);
  }

  // A bomber bursts (on its own, or killed): its Burst plays on from the
  // moment its cloud comes out, where it was, then it's gone
  popBomber(e) {
    const d = this.dogs.get(e.id);
    const kind = this.dogKinds[d?.kind ?? e.kind] ?? this.dogKinds.find((k) => k?.cast?.spec.burst);
    const spec = kind?.cast?.spec;
    if (!spec?.burst) return;
    this.roomForCorpse();
    const k = this.dogKinds.indexOf(kind);
    this.corpses.push({
      kind: k,
      x: d?.x ?? e.x,
      y: d?.y ?? e.y ?? 0,
      z: d?.z ?? e.z,
      yaw: d?.yaw ?? 0,
      t: 0,
      flash: 0,
      clip: 'burst',
      from: spec.from ?? spec.hit,
      linger: spec.linger ?? 0,
    });
    this.dogs.delete(e.id);
  }

  // The menu's backdrop: a flyby up the block as the hotdogs wreck it
  // (attract.js); if that can't be built, the street with a crowd standing in it
  buildAttract() {
    try {
      this.flyby = new Flyby(this);
    } catch (error) {
      console.warn('title flyby unavailable', error);
      this.flyby = null;
    }
    const h = createHorde();
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let n = 0; n < 45; n++) {
      const spot = { kind: 'end', x: (rand() * 2 - 1) * 3.5, z: -30 + rand() * 50, spread: 0 };
      spawnHotdog(h, rand() < 1 / 16 ? BRUISER : 0, spot, false, rand);
    }
    for (let i = 0; i < h.used; i++) h.state[i] = rand() < 0.5 ? SHAMBLING : CHASING;
    this.attractHorde = h;
  }

  attractFlyby(dt) {
    try {
      this.flyby.update(dt);
    } catch (error) {
      // (back to the still view, for good)
      console.warn('title flyby stopped', error);
      this.flyby.show(false);
      this.flyby = null;
      this.camera.fov = this.baseFov;
      this.camera.updateProjectionMatrix();
    }
  }

  // Only build the selected backdrop. The street stays ready for level 1 and as a fallback.
  attractLevel(dt) {
    const Scene = this.titleLevel === 3 ? Orbit : this.titleLevel === 2 ? Riot : null;
    if (!Scene || this.showWalkup) return this.endBackdrop();
    try {
      if (!(this.backdrop instanceof Scene)) {
        this.endBackdrop();
        this.dogs.clear();
        this.clearEffects();
        this.scenery.root.visible = this.city.visible = this.esb.visible = false;
        this.backdrop = new Scene(this);
      }
      this.backdrop.update(dt);
      return true;
    } catch (error) {
      console.warn(`level ${this.titleLevel} title unavailable`, error);
      this.titleLevel = 1;
      this.scenery.root.visible = true;
      return this.endBackdrop();
    }
  }

  endBackdrop() {
    if (!this.backdrop) return false;
    this.backdrop.dispose();
    this.backdrop = null;
    this.dogs.clear();
    this.clearEffects();
    this.scenery.root.visible = this.city.visible = true;
    this.scene.fog.color.set(FOG);
    this.scene.background.set(FOG);
    this.scene.fog.near = 8;
    this.moon.intensity = MOON.on;
    this.sky.intensity = SKY.on;
    return false;
  }

  updateAttract(dt) {
    const h = this.attractHorde;
    // (they shuffle in place: the snapshot shape, made up locally)
    const packed = [];
    for (let i = 0; i < h.used; i++) {
      if (!h.on[i]) continue;
      packed.push(h.id[i], h.kind[i], Math.round(h.x[i] * 100), Math.round(h.z[i] * 100), 0, Math.round(h.yaw[i] * 100), SHAMBLING);
    }
    this.updateHorde(packed, dt);
  }

  // ---------- Kill chunks ----------
  // Bun, sausage and condiment bits, from one pool of instanced cubes

  buildChunks() {
    const geo = new THREE.BoxGeometry(0.09, 0.09, 0.09);
    this.chunkMesh = new THREE.InstancedMesh(geo, this.lambert({ color: 0xffffff }), MAX_CHUNKS);
    this.chunkMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.chunkMesh.frustumCulled = false;
    for (let i = 0; i < MAX_CHUNKS; i++) this.chunkMesh.setColorAt(i, _c.set('#ffffff'));
    this.chunkMesh.count = 0;
    this.scene.add(this.chunkMesh);
    this.chunks = []; // { x, y, z, vx, vy, vz, life, spin, color }
    this.chunkColors = models.CHUNK_COLORS.map((c) => new THREE.Color(c));
    this.confettiFrom = this.chunkColors.length; // (confetti's colours after the hotdogs')
    this.chunkColors.push(...CONFETTI_COLORS.map((c) => new THREE.Color(c)));
    this.goreFrom = this.chunkColors.length;
    this.chunkColors.push(...GORE.map((c) => new THREE.Color(c)));
    this.acidFrom = this.chunkColors.length; // (acid's splashes)
    this.chunkColors.push(...ACID_COLORS.map((c) => new THREE.Color(c)));
    this.mustardFrom = this.chunkColors.length;
    this.chunkColors.push(...MUSTARD_COLORS.map((c) => new THREE.Color(c)));
    this.foamFrom = this.chunkColors.length; // (and the Groom's champagne spray's)
    this.chunkColors.push(...FOAM_COLORS.map((c) => new THREE.Color(c)));
  }

  // A burst of chunks at a point, thrown away from (dx, dz)
  // (gore: an Intern's, not a hotdog's)
  burstChunks(x, y, z, dx, dz, count, speed, gore = false) {
    for (let n = 0; n < count; n++) {
      if (this.chunks.length >= MAX_CHUNKS) this.chunks.shift();
      this.chunks.push({
        x,
        y: y + 0.4 + Math.random() * 1.1,
        z,
        vx: dx * speed * (0.4 + Math.random()) + (Math.random() - 0.5) * 3,
        vy: 2 + Math.random() * 4,
        vz: dz * speed * (0.4 + Math.random()) + (Math.random() - 0.5) * 3,
        life: 1.6 + Math.random() * 0.8,
        spin: Math.random() * 6,
        size: 0.7 + Math.random() * 1.4,
        color: gore ? this.goreFrom + Math.floor(Math.random() * GORE.length) : Math.floor(Math.random() * this.confettiFrom),
      });
    }
  }

  // What a bit of something that's come from height y comes to rest on: the street, or New York's subway; or the lab's floor, or the one under it
  floorBy(y) {
    const lab = MAP.seed === LAB;
    return (y < -1 ? (lab ? PIT.y : METRO.y) : lab && y > UP - 0.1 ? UP : 0) + 0.045;
  }

  // Acid thrown up all round out of a pool: from a ring r m wide, up at v m/s, off a floor at height y
  splash(x, z, r, count, v, from = this.acidFrom, y = 0) {
    for (let n = 0; n < count; n++) {
      if (this.chunks.length >= MAX_CHUNKS) this.chunks.shift();
      const a = Math.random() * Math.PI * 2;
      const d = r * Math.sqrt(Math.random());
      this.chunks.push({
        x: x + Math.cos(a) * d,
        y: y + 0.1,
        z: z + Math.sin(a) * d,
        vx: Math.cos(a) * v * 0.35 * Math.random(),
        vy: v * (0.5 + Math.random() * 0.6),
        vz: Math.sin(a) * v * 0.35 * Math.random(),
        life: 1 + Math.random() * 0.7,
        spin: Math.random() * 6,
        size: 1 + Math.random() * 2.2,
        color: from + Math.floor(Math.random() * ACID_COLORS.length),
      });
    }
  }

  // The train pulls out (level1.js METRO): really it's the train, everyone in it
  // and your eyes that are moved along, m; and then it's dark. What's left behind
  // is let go of: nobody sees it again.
  ride(d, dt) {
    const at = d.st === 'leave' ? d.go : undefined;
    if (at === undefined) this.goT = undefined;
    else this.goT = this.goT === undefined || Math.abs(this.goT - at) > 0.4 ? at : this.goT + dt;
    const out = this.goT === undefined ? 0 : Math.min(34, 0.5 * METRO.pull * Math.max(0, this.goT - 0.9) ** 2) * (CITY.subway[0]?.m ?? 1);
    if (out) for (const av of this.remote.values()) av.group.position.x += out;
    const gone = d.st === 'demo';
    if (gone !== Boolean(this.gone)) {
      this.gone = gone;
      if (gone && this.scenery !== this.block.scenery) for (const root of [this.scenery.root, this.city]) root.traverse((o) => o.isMesh && o.geometry.dispose());
    }
    // (the next level, drawn in the dark behind the scorecard, so there's nothing left to load when you go on)
    const next = gone && Boolean(d.sc?.n);
    this.drawn = next ? (this.drawn ?? 0) + 1 : 0;
    this.scenery.root.visible = !gone || next;
    return out;
  }
  dark(d) {
    return d.st === 'demo' ? 1 : this.goT === undefined ? 0 : clamp01((this.goT - METRO.gone + 1.7) / 1.4);
  }

  // Shub-Dogoth's two cutscenes (director.js EMERGE and DEATH): the
  // camera's place and where it looks, from how far in it is. Coming up: low
  // behind the cake for the pool, in close as it peeks, thrown back as it
  // bursts out. Dying, wherever it is: in on its face, back for the geyser,
  // then down at the street with the last of it.
  // Level 2's three scenes (bridecut.js): the wedding, her end, and the launch
  filmBride(d, dt) {
    const act = d?.br ? BRIDE_ACTS[d.br.a] : null;
    const church = this.scenery.bride;
    // (or you've been eaten: that's only you)
    const down = this.obs ? null : d?.br?.us?.find(([id]) => id === this.net.myId);
    const eaten = Boolean(down) && ['vortex', 'belly'].includes(act);
    // (or you're on your way out)
    const leaving = Boolean(down) && down[2] >= 0;
    // (or she's got you, and you're on the way)
    const fl = act === 'vortex' && !this.obs ? d.br.fl.find((f) => f[0] === this.net.myId) : null;
    if (!fl) this.flown = undefined;
    // (or you'd been in before, and that's done it: you watch the rest from outside)
    const again = this.again && (fl || act === 'ray');
    if (!WATCHING.has(act) && !eaten && !fl && !leaving && !again) return false;
    if (fl) this.flown = this.flown === undefined || Math.abs(this.flown + dt - fl[1]) > 0.35 ? fl[1] : this.flown + dt;
    const T = church.act === act ? church.T : d.br.t;
    const swallowed = church.down ?? down?.[1] ?? 0;
    if (eaten && !leaving && !fl && swallowed >= SWALLOW) return false;
    // (held for a moment, so nobody skips it by accident)
    this.skipping = this.keys.has('Space') || this.pressing ? (this.skipping ?? 0) + dt : 0;
    this.hud.setCinematic(true);
    document.body.classList.add('filming');
    this.weapon.visible = false;
    this.cutT = T;
    this.cutOut = undefined;
    const cam = this.camera;
    let fov;
    if (again && fl) {
      // along behind you at first; and then round to the side of her, to see you go in
      const f = { x: fl[2], z: fl[3] };
      const k = Math.min(1, this.flown / flight(f));
      const [x, y, z] = flyAt(f, k);
      const [mx, my, mz] = BRIDE.vortex.mouth;
      const [dx, dz] = [f.x - mx, f.z - mz];
      const l = Math.hypot(dx, dz) || 1;
      const q = ease(clamp01((k - 0.35) / 0.4));
      const [, [ax, ay, az]] = TWICE()[0];
      const back = 2.9;
      cam.position.set(lerp(x + (dx / l) * back, ax, q), lerp(Math.max(UP + 1.5, y + 1.3), ay, q), lerp(z + (dz / l) * back, az, q));
      cam.position.x = Math.max(WARD.x[0][0] + 0.4, Math.min(WARD.x[1][1] - 0.4, cam.position.x));
      cam.position.z = Math.min(BRIDE.z1 - 0.5, cam.position.z);
      cam.lookAt(lerp(x, mx * 0.6 + x * 0.4, q), lerp(y + 0.7, my * 0.6 + y * 0.4 + 0.1, q), lerp(z, mz * 0.6 + z * 0.4, q));
      fov = lerp(66, TWICE()[0][3], q);
      this.theirs = null;
    } else if (fl) {
      // head over heels, up and round and in
      const f = { x: fl[2], z: fl[3] };
      const k = Math.min(1, this.flown / flight(f));
      const [x, y, z] = flyAt(f, k);
      cam.position.set(x, y + 1.1 * (1 - k), z);
      const [mx, my, mz] = BRIDE.vortex.mouth;
      const [hx, hy, hz] = BRIDE.vortex.hand;
      const q = clamp01((k - BRIDE.vortex.caught + 0.12) / 0.2);
      cam.lookAt(lerp(hx, mx, q), lerp(hy, my, q), lerp(hz - 0.6, mz - 0.4, q));
      cam.rotateZ(Math.sin(k * 9) * 0.9 * Math.min(1, k * 4) * (1 - k));
      cam.rotateX(Math.sin(k * 13) * 0.16 * (1 - k));
      fov = 78 + 20 * k;
    } else if (leaving) (this.outYaw = Math.PI), (fov = church.belly.out(church.leaving ?? down[2], cam)); // (you come out behind her, looking at her back)
    else if (eaten) fov = church.belly.ride(swallowed, cam, d.cm?.p ?? 0);
    else if (act === 'launch') fov = church.rocket.liftoff.film(T, cam);
    else {
      if (act === 'fall') church.shots ??= SHOTS.fall([d.br.b[0], d.br.b[1]]);
      if (again && !this.theirs) {
        // (from close behind one of the others: whoever's most in the middle of them)
        const at = [...this.remote].filter(([id]) => id !== this.net.myId).map(([, o]) => o.group.position);
        const far = (p) => at.reduce((n, o) => n + Math.hypot(o.x - p.x, o.z - p.z), 0);
        const who = at.sort((p, q) => far(p) - far(q))[0];
        this.theirs = TWICE(who && [who.x, who.z]);
      }
      const shots = again ? this.theirs : act === 'fall' ? church.shots : SHOTS[act];
      let n = 0;
      while (n < shots.length - 1 && T >= shots[n + 1][0]) n++;
      const a = shots[n];
      const b = shots[n + 1] && !shots[n + 1][4] ? shots[n + 1] : a;
      const k = a === b ? 0 : ease(clamp01((T - a[0]) / (b[0] - a[0])));
      const mix = (i, j) => lerp(a[i][j], b[i][j], k);
      const q = Math.min(1, this.shake / 0.3) ** 2 * 0.1;
      const j = (f) => q * Math.sin(this.time * f);
      cam.position.set(mix(1, 0) + j(37), mix(1, 1) + j(43), mix(1, 2) + j(31));
      cam.lookAt(mix(2, 0), mix(2, 1), mix(2, 2));
      fov = lerp(a[3], b[3], k);
    }
    // (a phone held sideways is wide, and one that isn't, isn't)
    fov = Math.min(100, cam.aspect < 1.2 ? fov * 1.35 : fov);
    if (Math.abs(cam.fov - fov) > 0.05) (cam.fov = fov), cam.updateProjectionMatrix();
    this.filmed = true;
    this.cutPos = cam.position.clone();
    this.cutQuat = cam.quaternion.clone();
    return true;
  }

  cutCamera(d, dt) {
    (this.skipper ??= new SkipButton(this)).update(d); // SKIPSCENE: temporary, playtesting only
    if (this.scenery.film?.(d, dt)) return; // (level 3's opening: opening.js)
    if (this.scenery.spill?.film(d, dt)) return; // (what comes out of the cart guy: spillview.js)
    if (this.filmBride(d, dt)) return;
    if (filmBar(this, d, dt)) return; // (walking into the bar: barcut.js)
    if (this.filmed) {
      this.filmed = false;
      document.body.classList.remove('filming');
      if (this.scenery.bride) this.scenery.bride.shots = undefined;
      if (!this.obs) (this.camera.fov = this.baseFov), this.camera.updateProjectionMatrix();
      if (d?.st !== 'demo') this.yaw = this.outYaw ?? 0, (this.pitch = 0.04);
      this.outYaw = undefined;
    }
    const dying = d?.boss?.[3] === MASS.DYING;
    const T = dying || d?.boss?.[3] === MASS.EMERGE ? d.boss[8] : -1;
    this.hud.setCinematic(T >= 0);
    this.weapon.visible = T < 0; // (your own arm's out of shot)
    if (T < 0) {
      this.streetMark?.hide();
      if (this.skyward) this.landed(dt);
      if (this.cutT === undefined) return;
      // back to your own eyes
      this.cutOut = Math.max(0, (this.cutOut ?? 0.7) - dt);
      const k = ease(1 - this.cutOut / 0.7);
      this.camera.position.lerpVectors(this.cutPos, _v.copy(this.camera.position), k);
      this.camera.quaternion.slerpQuaternions(this.cutQuat, _q.copy(this.camera.quaternion), k);
      if (this.cutOut <= 0) this.cutT = this.cutOut = this.cutFrom = undefined;
      return;
    }
    // (its own clock, kept near the host's: snapshots come in steps)
    this.cutT = this.cutT === undefined || Math.abs(this.cutT - T) > 0.3 ? T : this.cutT + dt;
    this.cutOut = undefined;
    if (dying && this.upward()) return;
    const boss = dying ? [...this.dogs.values()].find((o) => o.kind === FRANKEN) : null;
    const { x, z } = boss ?? (dying ? (this.cutAt ?? FRANKEN_START) : FRANKEN_START);
    this.cutAt = { x, z };
    if (!dying) (this.streetMark ??= new StreetMark(this)).update(this.cutT, x, z);
    if (this.cutFrom === undefined) this.cutFrom = dying ? this.cutSide(x, z) : 0;
    const shots = dying ? [
      [0, [-1, 1.7, 5.4], [0, 1.5, 0]],
      [DEATH.blow - 0.15, [-0.5, 1.4, 3.3], [0, 1.9, 0]],
      [DEATH.blow + 0.2, [-1, 0.6, 5.4], [0, 2.9, 0]],
      [DEATH.limp, [-1, 0.7, 5.2], [0, 2.3, 0]],
      [DEATH.sink, [-0.8, 1.5, 4.4], [0, 0.9, 0]],
      [DEATH.tip, [-0.5, 1.2, 3.6], [0, 0.8, 0]],
      [DEATH.grope + 0.2, [-0.5, 1.1, 3.7], [0, 1.2, 0]],
      [DEATH.under, [-0.4, 1.1, 3.2], [0, 1.1, 0]],
      [DEATH.burp + 0.1, [-0.4, 1.4, 3.8], [0, 0.1, 0]],
      // and up after the cake (from the south of it, wherever it was till then)
      [DEATH.launch, [-1.2, 0.7, 6.2], [0, 1, 0]],
      [DEATH.launch + 0.5, [-1.7, 0.5, 7.4], [0.3, 4.6, -1]],
      [DEATH.end, [-3, 0.6, 11], [0.8, 7, -3]],
    ] : [
      // [s, camera, looking at] from the pool
      // (down at the street, as it's burnt into it; up over all of it; and down again as it opens)
      [0, [-3.6, 0.7, 3.9], [-2.2, 0.1, 0]],
      [EMERGE.lit - 0.6, [-0.9, 3.4, 6.1], [0, 0, 0.5]],
      [EMERGE.sign - 0.1, [-0.7, 3.6, 5.7], [0, 0, 0.5]],
      [EMERGE.sign + 1, [-3.4, 1.7, 9.4], [0.2, 0.9, 0]],
      [EMERGE.peek - 0.1, [-2.6, 1.1, 6.8], [0, 0.9, 0]],
      [EMERGE.burst - 0.1, [-2, 0.7, 6], [0, 1.5, 0]],
      // up after the cart and the cake, and down again with the cake
      [EMERGE.burst + 0.55, [-2.4, 0.6, 8.6], [0, 5.2, -2]],
      [EMERGE.eat - 0.5, [-1.8, 0.8, 7], [0, 4.2, 0]],
      [EMERGE.eat, [-1.2, 1, 4.6], [0, 2.3, 0]],
      [EMERGE.roar, [-0.9, 0.9, 4], [0, 2, 0]],
      [EMERGE.block, [-1.4, 1, 4.2], [0, 2, 0]],
      // and round, for what's come up behind it
      [EMERGE.block + 0.6, [-4.6, 2.4, 3], [0.6, 2.4, -10]],
      [EMERGE.end, [-4.8, 2.6, 2.4], [0.8, 2.5, -10]],
    ];
    let n = 1;
    while (n < shots.length - 1 && this.cutT > shots[n][0]) n++;
    const [a, b] = [shots[n - 1], shots[n]];
    const k = ease(clamp01((this.cutT - a[0]) / (b[0] - a[0])));
    const mix = (i, j) => lerp(a[i][j], b[i][j], k);
    const round = Math.atan2(Math.sin(this.cutFrom), Math.cos(this.cutFrom)) * (dying ? 1 - ease(clamp01((this.cutT - DEATH.burp) / (DEATH.launch - DEATH.burp + 0.3))) : 1);
    const [sn, cs] = [Math.sin(round), Math.cos(round)];
    const [cx, cz] = [mix(1, 0), mix(1, 2)];
    const q = Math.min(1, this.shake / 0.3) ** 2 * 0.12;
    const j = (f) => q * Math.sin(this.time * f);
    this.camera.position.set(x + cx * cs + cz * sn + j(37), mix(1, 1) + j(43), z - cx * sn + cz * cs);
    this.camera.lookAt(x + mix(2, 0), mix(2, 1), z + mix(2, 2));
    // (and you watch it go, till there's nothing left to see)
    const gone = dying ? this.cutT - DEATH.launch : -1;
    if (gone > 0) {
      cakeUp(gone, { x, z }, _v), _q.copy(this.camera.quaternion);
      this.scenery.cake?.position.copy(_v); // (where it is now, not a frame ago: it's quick, and it'd be left out of the picture)
      const k = ease(clamp01(gone / 0.6));
      this.camera.lookAt(_v.x, _v.y * (1 - 0.14 * k), _v.z), this.camera.quaternion.slerp(_q, 1 - k);
    }
    this.cutPos = this.camera.position.clone();
    this.cutQuat = this.camera.quaternion.clone();
  }

  // The cake's in the clouds, and then in orbit (skyward.js): put together a bit a frame while the thing's still dying. True while that's all there is to see
  upward() {
    if (this.cutT > 0.5 && this.scenery.cake) this.skyward ??= new Skyward(this, this.scenery.cake);
    if (!this.skyward) return false;
    if (this.cutT < DEATH.clouds) return this.skyward.prepare(), false;
    this.hud.setCinematic(true);
    this.blackout(this.skyward.film(this.cutT));
    return true;
  }
  // and you're back in the street
  landed(dt) {
    if (this.skyward.root.visible) this.skyward.back(), (this.dusk = 1);
    this.dusk = Math.max(0, (this.dusk ?? 0) - dt / 0.6), this.blackout(this.dusk);
    if (!this.dusk) this.skyward.dispose(), (this.skyward = undefined);
  }
  blackout(k) {
    this.shade ??= document.body.appendChild(Object.assign(document.createElement('div'), { className: 'blackout' }));
    this.shade.style.cssText = `position:fixed;inset:0;background:#000;pointer-events:none;z-index:2;opacity:${k}`, (this.shade.hidden = !k);
  }

  // The TV's camera: third person, on whoever's in the thick of it. It stays on
  // someone for a while, prefers whoever hasn't been on lately, and films from
  // behind them with what they're fighting ahead, wherever the walls leave room.
  observe(view, dt) {
    const { clearLine, rayWall, rollTo, snug } = roomFor(this);
    const o = this.obs;
    const cam = this.camera;
    const fov = this.cutT === undefined ? OBSERVER.fov : this.baseFov;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    // (down, and watching the others: not yourself)
    const all = [...this.remote].filter(([id]) => id !== this.net?.myId).map(([id, av]) => ({ id, p: av.group.position, yaw: av.group.rotation.y, c: view['c:' + id] ?? {} }));
    // (never inside the bride: what's in there is for whoever's in there to say)
    const list = all.some((l) => !l.c.st) ? all.filter((l) => !l.c.st) : all;
    if (!list.length) {
      // nobody in yet: Broadway, from above
      const t = this.time * 0.12;
      cam.position.set(1.5 * Math.sin(t), 7 + 0.6 * Math.sin(t * 0.7), 34);
      cam.lookAt(0.8 * Math.sin(t + 1), 2.5, 6);
      this.pos.copy(cam.position);
      this.yaw = 0;
      o.id = null;
      return;
    }
    o.shot += dt;
    o.think -= dt;
    let cut = false;
    let now = list.find((l) => l.id === o.id);
    const dogs = [...this.dogs.values()];
    if (o.think <= 0 || !now) {
      o.think = 0.3;
      for (const [id, h] of o.heat) o.heat.set(id, h * 0.92);
      const score = (l) => {
        let near = 0;
        for (const g of dogs) {
          const r = Math.hypot(g.x - l.p.x, g.z - l.p.z);
          if (g.kind === FRANKEN ? r < 12 : r < 7) near += g.kind === FRANKEN ? 4 : 1;
        }
        return Math.min(near, 7) + Math.min(5, o.heat.get(l.id) ?? 0) + (l.c.push ? 4 : 0) - (l.c.down ? 6 : 0) +
          (this.time - (o.seen.get(l.id) ?? -60)) / 4; // (however quiet it is round someone, their turn comes)
      };
      const due = !now || o.shot > (now.c.down ? 2 : OBSERVER.hold);
      if (due) {
        // (always on to someone else, if there's anyone else)
        const others = list.filter((l) => l !== now);
        const best = (others.length ? others : list).map((l) => [score(l), l]).sort((a, b) => b[0] - a[0])[0][1];
        if (best !== now) {
          // (somebody close by, with nothing in the way: the camera moves over to them; else it cuts)
          const far = now ? best.p.distanceTo(now.p) : Infinity;
          cut = far > 7 || rollTo(now.p.x, now.p.y + 1.4, now.p.z, best.p.x, best.p.y + 1.4, best.p.z, OBSERVER.clear) < far - 0.2;
          now = best;
          o.id = now.id;
          o.shot = 0;
        }
      }
      o.seen.set(o.id, this.time);
    }
    // (level 3's jumps: a camera of their own, and through their eyes where there's no room for one)
    if (view['d:0']?.st === 'leaps') {
      // (the magnet's got them: haulshot.js)
      if (haulShot(this, now, { rollTo, clearLine }, dt)) outOfEyes(this);
      else leapShot(this, view, now, list, dt);
      if (!this.watch) this.stackNames(dt);
      return;
    }
    // (the bride's fight: them and her, both in every shot)
    const her = now.c.st ? null : herNow(this, view);
    if (her && twoShot(this, now.p, her, dt, cut)) {
      if (!this.watch) this.stackNames(dt);
      return;
    }
    if (o.eye) (o.eye = o.two = null), (cut = true);
    // the middle of them and whoever's with them, and which way the trouble is
    const at = _v.copy(now.p).multiplyScalar(3);
    let n = 3;
    let spread = 0;
    for (const l of list) {
      const r = l === now ? 0 : l.p.distanceTo(now.p);
      if (!r || r > 6 || Math.abs(l.p.y - now.p.y) > 1.5) continue;
      at.add(l.p);
      n++;
      spread = Math.max(spread, r);
    }
    at.divideScalar(n);
    let [tx, tz, tw, boss] = [0, 0, 0, false];
    for (const g of dogs) {
      const big = g.kind === FRANKEN;
      const r = Math.hypot(g.x - at.x, g.z - at.z);
      if (r > (big ? 22 : 10) || Math.abs(g.y - at.y) > 2.5) continue;
      const w = big ? 8 : 1 / (1 + r);
      boss ||= big;
      tx += (g.x - at.x) * w;
      tz += (g.z - at.z) * w;
      tw += w;
    }
    const [ax, az] = tw && Math.hypot(tx, tz) / tw > 0.5 ? [tx / tw, tz / tw] : [-Math.sin(now.yaw) * 2, -Math.cos(now.yaw) * 2];
    const far = Math.hypot(ax, az);
    const want = Math.min(8.5, 4.4 + spread * 0.5 + (boss ? 2.5 : 0));
    cut ||= at.distanceTo(o.at) > 8;
    // The camera hangs on a line from their head, and stops short of anything on
    // it: walls, and the awnings, marquees and signs the sim doesn't have. So
    // it's never inside anything, and there's never a wall between it and them.
    const trim = this.trimNear(now.p, want + 8);
    const head = _w.set(now.p.x, now.p.y + 1.4, now.p.z);
    // (pressed up against a shop window there's no room at their head: from beside it)
    if (snug(head.x, head.y, head.z, OBSERVER.clear, trim)) {
      beside: for (const r of [0.2, 0.4, 0.6]) {
        for (let i = 0; i < 8; i++) {
          const [x, z] = [head.x + r * Math.sin((i / 8) * TAU), head.z + r * Math.cos((i / 8) * TAU)];
          if (snug(x, head.y, z, OBSERVER.clear, trim) || !clearLine(now.p.x, head.y, now.p.z, x, head.y, z)) continue;
          head.set(x, head.y, z);
          break beside;
        }
      }
    }
    const [hx, hy, hz] = [head.x, head.y, head.z];
    // where it would go, from the middle of the group at `mid`
    const spot = (mid, a, slope) => {
      const run = want / Math.hypot(1, slope);
      return [mid.x + Math.sin(a) * run, mid.y + 1.3 + slope * run, mid.z + Math.cos(a) * run];
    };
    const turn = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
    const pick = () => {
      const ideal = Math.atan2(-ax, -az);
      let most = -Infinity;
      let back = 0;
      const [was, wasSlope] = [o.goal, o.slopeGoal];
      // (the angle it's got first: it only leaves that for one that's plainly better)
      for (let i = cut ? 0 : -1; i < 16; i++) {
        const a = i < 0 ? was : ideal + (i / 16) * TAU;
        for (const slope of i < 0 ? [wasSlope] : this.mapN === LAB ? [0.4, 0.2, 0.1] : [0.4, 0.1]) {
          const [x, y, z] = spot(at, a, slope);
          const len = Math.hypot(x - hx, y - hy, z - hz);
          const got = Math.min(want, rollTo(hx, hy, hz, x, y, z, OBSERVER.clear, trim));
          const g = Math.min(1, got / len);
          // (and nothing close to the lens on either side, so half the picture isn't a wall)
          const side = (b) => rayWall(hx + (x - hx) * g, hy + (y - hy) * g, hz + (z - hz) * g, -Math.sin(a + b), -slope * 0.6, -Math.cos(a + b), want);
          const s = (3 * got + 1.2 * Math.min(side(-0.45), side(0.45)) + 0.6 * Math.min(side(-0.75), side(0.75))) / want - Math.abs(turn(a, ideal)) * 0.6 - (cut || i < 0 ? 0 : 0.5 + Math.abs(turn(a, was)) * 0.6) - (slope < 0.2 ? 0.3 : 0);
          if (s > most) [most, back, o.goal, o.slopeGoal] = [s, got, a, slope];
        }
      }
      return back;
    };
    // (squeezed up against them with room elsewhere: cut there)
    if (cut || o.think === 0.3) if (pick() > 3 && o.dist < 1.8 && this.time - o.cutAt > 1.5) cut = true;
    const k = (rate) => (cut ? 1 : 1 - Math.exp(-rate * dt));
    // (round them no faster than a person could walk it)
    const swing = turn(o.goal, o.a) * k(1.4);
    o.a += cut ? swing : Math.max(-OBSERVER.swing * dt, Math.min(OBSERVER.swing * dt, swing));
    o.slope += (o.slopeGoal - o.slope) * k(1.4);
    o.at.lerp(at, k(4));
    o.ahead.lerp(_v.set((ax / far) * Math.min(2, far * 0.4), 0, (az / far) * Math.min(2, far * 0.4)), k(2));
    // (the line's end follows their head, unless a corner's come between the two)
    o.head.lerp(head, k(8));
    const lag = o.head.distanceTo(head);
    if (lag > 0.05 && rollTo(hx, hy, hz, o.head.x, o.head.y, o.head.z, OBSERVER.clear, trim) < lag - 0.01) o.head.copy(head);
    const line = () => {
      const [x, y, z] = spot(o.at, o.a, o.slope);
      return [x, y, z, Math.hypot(x - o.head.x, y - o.head.y, z - o.head.z) || 1, rollTo(o.head.x, o.head.y, o.head.z, x, y, z, OBSERVER.clear, trim)];
    };
    let [x, y, z, len, reach] = line();
    // (something's come between: cut to a clear side of them, if there is one, rather than lurch in)
    if (!cut && reach < o.dist - 1.2 && this.time - o.cutAt > 1.5) {
      cut = true;
      if (pick() > reach + 1) {
        [o.a, o.slope] = [o.goal, o.slopeGoal];
        [x, y, z, len, reach] = line();
        o.dist = reach;
      } else cut = false;
    }
    if (cut) o.cutAt = this.time;
    // (in at once when something's in the way, back out slowly)
    o.dist = reach < o.dist ? reach : o.dist + (reach - o.dist) * k(1.5);
    const q = Math.min(1, (this.shake = Math.max(0, this.shake - dt)) / 0.3) ** 2 * 0.06 * this.motion;
    cam.position.set(x - o.head.x, y - o.head.y, z - o.head.z).multiplyScalar(o.dist / len).add(o.head);
    cam.position.x += q * Math.sin(this.time * 37);
    cam.position.y += q * Math.sin(this.time * 43);
    cam.lookAt(o.at.x + o.ahead.x, o.at.y + (boss ? 1.6 : 1.1), o.at.z + o.ahead.z);
    if (!this.watch) this.stackNames(dt);
    // (what's heard, and how near a blast is, goes by where it's filming)
    this.pos.copy(o.at);
    this.yaw = o.a;
  }

  // What sticks out of the buildings within r of someone (nyc.js trim), or hangs in the bar
  trimNear(p, r) {
    return ((this.mapN === LAB ? BAR_TRIM : this.city.userData.trim) ?? []).filter((b) => b.min.x < p.x + r && b.max.x > p.x - r && b.min.z < p.z + r && b.max.z > p.z - r && b.min.y < p.y + r);
  }

  // The TV's name tags: bigger further off, so they can be read across a room,
  // and one above another where people bunch up (the nearest lowest)
  stackNames(dt) {
    const cam = this.camera;
    cam.updateMatrixWorld();
    const tan = Math.tan((cam.fov * Math.PI) / 360);
    const placed = [];
    const list = [...this.remote.values()].map((av) => ({ av, far: av.group.position.distanceTo(cam.position) })).sort((a, b) => a.far - b.far);
    for (const { av, far } of list) {
      const size = 1.2 * Math.max(1, Math.min(2.6, far / 5)) * Math.min(1, tan / Math.tan((OBSERVER.fov * Math.PI) / 360)); // (zoomed in, twoshot.js: no bigger on the screen)
      av.label.scale.set(size, size, 1);
      const p = _v.copy(av.group.position).setY(av.group.position.y + 2.4).project(cam);
      if (p.z > 1) continue;
      const unit = 1 / (far * tan); // (a metre there, in half screens)
      const [w, h] = [(size * (av.label.userData.half + (av.icon ? av.icon.scale.x : 0)) * unit) / cam.aspect, size * (av.icon ? av.icon.scale.y * 0.45 : 0.095) * unit];
      let y = p.y;
      for (const q of placed) if (Math.abs(q.x - p.x) < q.w + w && Math.abs(q.y - y) < q.h + h) y = q.y + q.h + h;
      placed.push({ x: p.x, y, w, h });
      placed.sort((a, b) => a.y - b.y);
      const up = 2.4 + (y - p.y) / unit;
      av.label.position.y += (up - av.label.position.y) * (1 - Math.exp(-10 * dt));
    }
  }

  // The TV's HUD: the team's, none of a player's own
  observerHud(view) {
    const d = view['d:0'];
    const empty = !this.remote.size;
    this.hud.setLobby(empty ? this.net.code : null);
    this.hud.setKills(this.net.teamKills());
    if (!d) return;
    const tier = d.cart ? tierCount(d.cart[4]) : 0;
    const line = d.br ? this.brideLine(d.br, d.cm ?? {}, {}, false) : d.cm && !d.cm.o ? barLine(d.cm, null, { who: this.net.roster()[d.cm.h]?.name, under: view['c:' + d.cm.h]?.un, down: this.whoDown(view) }) : d.st === 'start' ? 'Meet the vendor outside' : (d.sf ? 'Leave ' + ROOMS[d.rm]?.name + ' • ' : '') + (STAGES[d.st]?.objective ?? '').split(':')[0]; // (not which button)
    this.hud.setObjective(
      empty || ['leave', 'demo'].includes(d.st) ? '' : SECTION_NAMES[d.sec] ?? '',
      empty ? '' : line,
      d.st === 'leave' ? onTrain(d) : ['block', 'stroll'].includes(d.st) && d.run && !d.sf && !d.op ? 'Nobody pushing' : '',
    );
    if (d.boss) this.hud.setObjectiveBar(d.boss[0] / d.boss[1], HEAP, true, (d.boss[11] ?? 0) / d.boss[1]);
    else if ((d.cm?.h || d.cm?.a > 2) && !d.br) this.hud.setObjectiveBar(d.cm.f / (d.cm.fl || CHEM.fuse), `${Math.ceil(d.cm.f)}`, d.cm.f < 3); // (how long they've got it for)
    else if (d.cart && !empty) this.hud.setObjectiveBar(d.cart[4] / 1000, 'Cake ' + tier + '/7');
    else this.hud.setObjectiveBar(null);
    this.hud.setFade(d.fd > 0 ? clamp01(Math.min((2.5 - d.fd) / 0.7, d.fd / 0.7)) : this.dark(d));
    this.giftHud({}, d);
  }

  // The name of somebody who's down, but not you
  whoDown(view) {
    const roster = this.net.roster();
    const id = Object.keys(roster).find((o) => o !== this.net.myId && view['c:' + o]?.down);
    return id && roster[id].name?.replace('Bot · ', '');
  }

  // Which way round (x, z) to film it dying from: room to stand back, nobody in
  // the way, and as near as can be to where you're already looking from
  cutSide(x, z) {
    const mine = Math.atan2(this.camera.position.x - x, this.camera.position.z - z);
    let best = 0;
    let most = -Infinity;
    for (let n = 0; n < 24; n++) {
      const a = mine + (n / 24) * TAU;
      const [sn, cs] = [Math.sin(a), Math.cos(a)];
      let room = 6.2;
      for (const y of [0.7, 1.9]) for (const o of [-1.4, 0.3]) room = Math.min(room, rayWall(x + o * cs, y, z - o * sn, sn, 0, cs, 6.2));
      let score = room - Math.abs(Math.atan2(Math.sin(a - mine), Math.cos(a - mine))) * 0.5;
      for (const av of this.remote.values()) {
        const p = av.group.position;
        if (this.inShot(p, x, z, a)) score -= 3;
      }
      if (score > most) [best, most] = [a, score];
    }
    return best;
  }

  // Is someone at p between it at (x, z) and a camera round at a?
  inShot(p, x, z, a) {
    const along = (p.x - x) * Math.sin(a) + (p.z - z) * Math.cos(a);
    return along > 0.3 && along < 6 && Math.abs((p.x - x) * Math.cos(a) - (p.z - z) * Math.sin(a) + 0.15 * along) < 0.9 + 0.2 * along;
  }

  // Confetti: a cone of paper bits out along yaw from (x, y, z), drifting down
  burstConfetti(x, y, z, yaw) {
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    for (let n = 0; n < 70; n++) {
      if (this.chunks.length >= MAX_CHUNKS) this.chunks.shift();
      const a = yaw + (Math.random() - 0.5) * 1.7;
      const v = 4 + Math.random() * 8;
      this.chunks.push({
        x: x + fx * 0.5,
        y,
        z: z + fz * 0.5,
        vx: -Math.sin(a) * v,
        vy: Math.random() * 3,
        vz: -Math.cos(a) * v,
        life: 1.2 + Math.random() * 1.2,
        spin: 4 + Math.random() * 8,
        size: 0.5 + Math.random() * 0.6,
        g: 3,
        color: this.confettiFrom + Math.floor(Math.random() * CONFETTI_COLORS.length),
      });
    }
  }

  // The Groom's cork pop: champagne sprays out along the view in a cone
  // (combat.js FIZZ), more with more bubbles
  // A fan of champagne jets, breaking into slower falling beads. A single
  // instanced mesh per active blast keeps the effect cheap on phones.
  champagneFan(e) {
    const { radius, half, size: strength } = specialStats(e.role ?? 'groom', e.fizz);
    const lanes = 1 + 2 * Math.round(16 * strength),
      rows = 5 + Math.round((strength - 0.6) * 7.5);
    const mesh = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(1),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.92, depthWrite: false }),
      lanes * rows,
    );
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.scene.add(mesh);
    const drops = [];
    for (let i = 0; i < lanes; i++) {
      const angle = e.yaw + ((i * 2) / (lanes - 1) - 1) * half;
      const x = -Math.sin(angle),
        z = -Math.cos(angle);
      const limit = rayWall(e.x, e.y + 1.45, e.z, x, 0, z, radius);
      for (let j = 0; j < rows; j++) {
        drops.push({
          angle,
          x,
          z,
          limit,
          jet: j === 0,
          delay: j * 0.022 + Math.random() * 0.023,
          speed: j === 0 ? 26 + Math.random() * 6 : 11 + Math.random() * 20,
          rise: j === 0 ? Math.random() * 4 : Math.random() * 7 - 2,
          size: j === 0 ? 0.036 : 0.028 + Math.random() * 0.065,
          color: j === 0 ? 0xffcd56 : j % 3 ? 0xfff5d0 : 0xffdf7d,
        });
      }
    }
    const update = (k) => {
      const time = k * 0.86;
      mesh.material.opacity = Math.min(0.9, (1 - k) * 2.4);
      let n = 0;
      for (const d of drops) {
        const t = time - d.delay;
        if (t < 0) continue;
        const r = 0.7 + d.speed * t;
        if (r >= d.limit) continue;
        const fade = Math.min(1, (d.limit - r) / 1.6);
        const y = e.y + 1.32 + d.rise * t - 7 * t * t + Math.sin(e.pitch ?? 0) * Math.min(2, r) * 0.45;
        if (y < e.y + 0.06) continue;
        const size = strength * d.size * fade * Math.min(1, r * 0.65);
        const length = d.jet ? Math.min(1.45, r * 0.24, d.limit - r) : size * (1 + 3 * Math.max(0, 1 - t * 4));
        _v.set(e.x + d.x * r, y, e.z + d.z * r);
        _q.setFromEuler(_e.set(Math.atan2(d.rise - 14 * t, d.speed), d.angle, 0, 'YXZ'));
        _m.compose(_v, _q, _s.set(size, size, length));
        mesh.setMatrixAt(n, _m);
        mesh.setColorAt(n++, _c.setHex(d.color));
      }
      _e.order = 'XYZ';
      _s.setScalar(1);
      mesh.count = n;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    };
    mesh.setColorAt(0, _c.setHex(0xffcd56));
    update(0);
    this.addEffect(0.86, update, () => {
      this.scene.remove(mesh);
      mesh.dispose();
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
  }

  burstFoam(x, y, z, yaw, pitch, fizz) {
    const n = 20 + fizz * 6;
    for (let k = 0; k < n; k++) {
      if (this.chunks.length >= MAX_CHUNKS) this.chunks.shift();
      const a = yaw + (Math.random() - 0.5) * FIZZ.half * 2;
      const up = pitch + (Math.random() - 0.4) * 0.5;
      const v = 6 + Math.random() * 10;
      this.chunks.push({
        x: x - Math.sin(yaw) * 0.4,
        y,
        z: z - Math.cos(yaw) * 0.4,
        vx: -Math.sin(a) * Math.cos(up) * v,
        vy: Math.sin(up) * v + 1,
        vz: -Math.cos(a) * Math.cos(up) * v,
        life: 0.5 + Math.random() * 0.5,
        spin: 6,
        size: 0.35 + Math.random() * 0.4,
        g: 3,
        color: this.foamFrom + Math.floor(Math.random() * FOAM_COLORS.length),
      });
    }
  }

  updateChunks(dt) {
    let n = 0;
    for (let i = this.chunks.length - 1; i >= 0; i--) {
      const c = this.chunks[i];
      c.life -= dt;
      if (c.g) {
        // (confetti flutters: air slows it)
        c.vx *= 1 - 2.5 * dt;
        c.vz *= 1 - 2.5 * dt;
      }
      if (c.life <= 0) {
        this.chunks.splice(i, 1);
        continue;
      }
      c.vy -= (c.g ?? 14) * dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.z += c.vz * dt;
      const floor = (c.floor ??= this.floorBy(c.y));
      if (c.y < floor) {
        c.y = floor;
        c.vy *= -0.25;
        c.vx *= 0.6;
        c.vz *= 0.6;
      }
      const sz = c.size * Math.min(1, c.life * 2);
      _e.set(c.spin * c.life, c.spin * 0.7 * c.life, 0);
      _q.setFromEuler(_e);
      _m.compose(_v.set(c.x, c.y, c.z), _q, _s.set(sz, sz, sz));
      this.chunkMesh.setMatrixAt(n, _m);
      this.chunkMesh.setColorAt(n, this.chunkColors[c.color]);
      n++;
    }
    _s.set(1, 1, 1);
    this.chunkMesh.count = n;
    this.chunkMesh.instanceMatrix.needsUpdate = true;
    if (this.chunkMesh.instanceColor) this.chunkMesh.instanceColor.needsUpdate = true;
  }

  // ---------- The test's props in the world (js/loadout.js) ----------
  // Bouquet flight for legacy snapshots
  updateProps(view, dt) {
    const seen = new Set();
    for (const [key, c] of Object.entries(view)) {
      if (!key.startsWith('c:') || !c?.bq) continue;
      if (!this.flying) {
        this.flying = new Map();
        this.flyGeo = models.bouquetHead();
        this.flyMat = this.lambert({ vertexColors: true });
      }
      seen.add(key);
      let m = this.flying.get(key);
      if (!m) {
        m = new THREE.Mesh(this.flyGeo, this.flyMat);
        m.scale.setScalar(2.2);
        this.scene.add(m);
        this.flying.set(key, m);
      }
      m.visible = true;
      m.position.set(c.bq[0] / 100, c.bq[1] / 100, c.bq[2] / 100);
      m.rotation.x += dt * 14;
    }
    for (const [key, m] of this.flying ?? []) if (!seen.has(key)) m.visible = false;
  }

  // ---------- The Groom's weapons, first person ----------

  buildWeapon() {
    const mat = this.lambert({ vertexColors: true });
    this.weapon = new THREE.Group(); // follows the camera
    this.bottle = new THREE.Mesh(models.bottleArm(), mat);
    this.kitGeometry = new Map([['default', this.bottle.geometry]]);
    this.sleeve = new THREE.Mesh(models.suitSleeve(), mat);
    // the test's props (js/loadout.js): in hand once picked
    this.props = [null, new THREE.Mesh(models.confettiCannon(), mat), new THREE.Mesh(models.bouquet(), mat)];
    this.props[1].visible = this.props[2].visible = false;
    this.bareMaterial = this.lambert({vertexColors:true, emissive:0x8c563d});
    this.armStyles = { fore:models.bareArm(), upper:models.bareArm(true), suit:this.sleeve.geometry, skin:models.suitSleeve('#c98a67'), shirt:models.suitSleeve('#efe3cb') };
    this.upperSleeve = this.sleeve.clone();
    this.glowBlade = bladeGlow();
    this.glowBlade.visible = false;
    this.bottle.add(this.glowBlade);
    this.basket = new THREE.Mesh(equipment('basket'),this.lambert({vertexColors:true,side:THREE.DoubleSide,emissive:0x63361c}));
    const leftArm = new THREE.Mesh(this.armStyles.fore,this.bareMaterial);
    leftArm.position.set(0,-.02,.076);
    leftArm.rotation.set(.76,-.36,0);
    leftArm.rotateX(Math.PI);
    leftArm.translateZ(-.43);
    leftArm.scale.set(.78,.78,.43);
    this.basket.add(leftArm);
    this.basket.visible=false;
    // Solve each arm in the same local coordinates and mirror the left rig.
    this.leftClaw = new THREE.Group();
    this.leftClaw.scale.x = -1;
    this.leftClaw.visible = false;
    this.leftPalm = new THREE.Mesh(equipment('ex'),mat);
    this.leftFore = new THREE.Mesh(this.armStyles.fore,this.bareMaterial);
    this.leftUpper = new THREE.Mesh(this.armStyles.upper,this.bareMaterial);
    this.leftClaw.add(this.leftPalm,this.leftFore,this.leftUpper);
    this.weapon.add(this.leftClaw);
    this.weapon.add(this.basket,this.bottle, this.sleeve, this.upperSleeve, this.props[1], this.props[2]);

    // Every swing shows, hit or miss: a swoosh arc in front of the camera
    this.swoosh = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.6, 14, 1, 0, Math.PI * 0.6),
      new THREE.MeshBasicMaterial({
        color: 0xfff6d8,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
      }),
    );
    this.swoosh.visible = false;
    this.weapon.add(this.swoosh);
    this.swooshT = 0;

    const fpModel = castModel('firstperson');
    this.fp = fpModel ? new CastViewmodel(fpModel, (o) => this.lambert(o)) : null;
    const hands = (id,emissive) => {
      const asset = castModel(id);
      if (!asset) return null;
      const rig = new CastViewmodel(asset, o => this.lambert({...o, emissive, emissiveMap:o.map}));
      // (the Photographer's flash and screen shine by themselves, whatever the light)
      rig.root.traverse((o) => {
        if (o.isSkinnedMesh && o.material.name === 'Glow') o.material = new THREE.MeshBasicMaterial({ map: o.material.map, side: THREE.DoubleSide, fog: false });
      });
      rig.root.visible = false;
      this.weapon.add(rig.root);
      return rig;
    };
    this.exView = hands('exHands',0x694336);
    this.maidView = hands('maidHands',0xaba196);
    this.crasherView = hands('crasherHands',0x987e69);
    this.ringView = hands('ringHands',0x948474);
    this.bartenderView = hands('bartenderHands',0x907655);
    this.flowerView = hands('flowerHands',0xa49081);
    this.managerView = hands('managerHands',0xa89d92);
    this.photoView = hands('photoHands',0xa89d92);
    this.photoScreen = this.photoView && new PhotoView(this.photoView); // (what's on the back of the camera)
    this.catererView = hands('catererHands',0xa89d92);
    this.motherView = hands('motherHands',0xa89d92);
    this.djView = hands('djHands',0xa89d92);
    this.basketGrip = this.flowerView ? basketGrip(this.flowerView) : null;
    if (this.ringView) this.ringMagic = ringMagic(this.ringView);
    if (this.fp || this.exView || this.maidView || this.crasherView || this.ringView || this.flowerView || this.bartenderView || this.managerView || this.photoView || this.catererView || this.motherView || this.djView) {
      this.fpHolder = new THREE.Group();
      if (this.fp) this.fpHolder.add(this.fp.root);
      this.fpHolder.visible = false;
      this.weapon.add(this.fpHolder);
      this.fpCam = new THREE.PerspectiveCamera(FP_FOV, 1, 0.005, 20);
      this.camera.add(this.fpCam);
      this.fpCam.layers.set(WEAPON_LAYER);
      this.fpAct = 0;
      this.fpSwings = 0;
      this.fpT = 0;
      this.fpLift = new THREE.Vector3();
    }
    this.weapon.traverse((o) => o.layers.set(WEAPON_LAYER));
    this.handPos = new THREE.Vector3(...POSE.rest.p);
    this.handRot = new THREE.Vector3(...POSE.rest.r);
    this.camera.add(this.weapon);
    this.maws = new Maws(this.camera, WEAPON_LAYER);
    this.hold = new Hold(this);
    this.palm = new Palm(this.hold);
  }

  // The bottle's pose from this player's combat state (c:<id>)
  updateWeapon(c, dt) {
    // (Jamal's rifle, on level 3's last deck. guns.js)
    if (c.gun || this.sidearm?.on) {
      this.sidearm ??= new Sidearm(this, this.weapon, WEAPON_LAYER);
      if (this.sidearm.show(c, dt)) return void (this.fpOn = Boolean(this.fpCam));
    }
    // (a bottle of mustard, in place of whatever's in hand)
    if (!this.mustard) {
      this.mustard = this.squeezy();
      this.mustard.position.set(0.3, -0.42, -0.72);
      this.mustard.rotation.set(-0.25, 0.3, 0.12);
      this.mustard.visible = false;
      // (it and the arm holding it, moved as one)
      this.sling = new THREE.Group();
      this.sling.add(this.mustard, this.bottleArm());
      // level 2's concoction: in both hands, low down in front of you, looking up at you
      this.jar = new THREE.Group();
      this.goo = new Goo(0.62);
      this.goo.root.position.set(0, -0.62, -0.78);
      this.goo.root.rotation.x = -0.32;
      this.jar.add(this.goo.root, ...[1, -1].map((e) => this.jarArm(e)));
      this.jar.visible = false;
      this.jar.traverse((o) => o.layers.set(WEAPON_LAYER));
      this.weapon.add(this.jar);
      this.sling.traverse((o) => o.layers.set(WEAPON_LAYER));
      this.weapon.add(this.sling);
    }
    // (up into your hand as you take it; round and away as you throw)
    const full = c.mus || c.vl; // (or level 2's concoction)
    const had = this.musT !== undefined;
    if (full && !had) this.musT = 0;
    else if (!full && had && !(this.tossT < TOSS_T)) {
      this.musT = this.tossT = undefined;
    }
    const tossing = this.tossT !== undefined && this.tossT < TOSS_T;
    if ((full || tossing) && !this.stowed) {
      this.stowed = this.weapon.children.filter((o) => o.visible);
      for (const o of this.stowed) o.visible = false;
    } else if (!full && !tossing && this.stowed) {
      for (const o of this.stowed) o.visible = true;
      this.stowed = null;
    }
    this.mustard.visible = Boolean(c.mus) && !tossing && !c.down;
    this.sling.visible = (Boolean(full) || tossing) && !c.down;
    if (c.vl) this.jarred = true;
    else if (c.mus) this.jarred = false;
    this.jar.visible = Boolean(this.jarred && (c.vl || tossing) && !c.down);
    document.body.classList.toggle('carrying', Boolean(c.vl));
    if (this.jarred) this.sling.visible = false;
    this.goo.root.visible = Boolean(c.vl);
    if (c.vl) {
      const how = mood(2, c.vl);
      if (this.goo.update(how, c.vl, this.time, /concoction/i.test(this.hud.speaker ?? ''), Boolean(this.director?.br?.bd))) this.scenery.chem?.voice(how, 0.9);
    }
    if (full || tossing) {
      this.fpOn = false;
      if (tossing) this.tossT += dt;
      else this.musT += dt;
      const up = 1 - ease(clamp01((this.musT ?? 1) / 0.25));
      const u = tossing ? clamp01(this.tossT / TOSS_T) : 0;
      const over = Math.sin(Math.PI * Math.min(1, u * 1.25)); // over the shoulder's gone already: the arm follows through
      this.sling.position.set(-0.3 * ease(u), -0.35 * up + 0.12 * over - 0.7 * u * u, -0.18 * over);
      this.sling.rotation.set(-1.1 * ease(u) + 0.5 * up, 0, 0.5 * ease(u));
      this.sling.position.y += Math.sin(this.time * 3) * 0.008;
      // (your hand shakes, the nearer it gets)
      if (c.vl) this.sling.position.x += Math.sin(this.time * 47) * 0.012 * (1 - c.vl / CHEM.fuse) ** 2;
      if (this.jarred) {
        // (it comes up from below, bobs as you go, and goes off out of both hands)
        this.jar.position.copy(this.sling.position);
        this.jar.position.x *= tossing ? 0 : 1;
        this.jar.position.z = tossing ? -0.45 * over : 0;
        this.jar.position.y += Math.sin(this.cam.phase) * 0.02 * this.cam.bob;
        this.jar.rotation.set(tossing ? 0.5 * over : 0.4 * up, 0, 0);
      }
      return;
    }
    this.leftClaw.visible = c.role === 'ex' && !c.down && c.w !== CORK_GUN;
    this.glowBlade.visible = c.role === 'ring' && c.act !== POP;
    this.basket.visible = !this.flowerView && c.role==='flower' && !c.down;
    if (this.basket.visible) {
      const toss = c.act===POP ? Math.sin(Math.PI*clamp01(c.actT/(1000*ATTACKS.pop.time))) : 0;
      this.basket.position.set(-.458,-.175+Math.sin(this.time*4)*.007+.046*toss,-.593);
      this.basket.rotation.set(.09-.18*toss,-.10,Math.sin(this.time*3)*.028);
    }
    const groomView = Boolean(this.fp && champagne(c.role) && c.w !== CORK_GUN);
    if (this.fp) this.fpHolder.visible = groomView;
    const handView = c.w === CORK_GUN ? null : c.role === 'ex' ? this.exView :
      c.role === 'maid' ? this.maidView : c.role === 'crasher' ? this.crasherView :
      c.role === 'ring' ? this.ringView : c.role === 'flower' ? this.flowerView :
      c.role === 'bartender' ? this.bartenderView : c.role === 'manager' ? this.managerView :
      c.role === 'photo' ? this.photoView : c.role === 'caterer' ? this.catererView : c.role === 'mother' ? this.motherView : c.role === 'dj' ? this.djView : null;
    if (this.exView) this.exView.root.visible = handView === this.exView;
    if (this.maidView) this.maidView.root.visible = handView === this.maidView;
    if (this.crasherView) this.crasherView.root.visible = handView === this.crasherView;
    if (this.ringView) this.ringView.root.visible = handView === this.ringView;
    if (this.flowerView) this.flowerView.root.visible = handView === this.flowerView;
    if (this.bartenderView) this.bartenderView.root.visible = handView === this.bartenderView;
    for (const view of [this.managerView, this.photoView, this.catererView, this.motherView, this.djView]) if (view) view.root.visible = handView === view;
    this.fpOn = groomView || Boolean(handView);
    if (handView) {
      this.leftClaw.visible = this.sleeve.visible = this.upperSleeve.visible = this.bottle.visible = false;
      this.props[1].visible = this.props[2].visible = false;
      this.updateHandView(c, dt, handView);
      if (handView === this.photoView) this.photoScreen.step(this.lastView?.['d:0'], c, this.pos, dt);
      if (handView === this.ringView) this.ringMagic(c.cloak, c.act === POP ? c.actT / 1000 : 0, this.time);
      return;
    }
    if (groomView) {
      this.bottle.visible = this.upperSleeve.visible = this.sleeve.visible = false;
      this.props[1].visible = this.props[2].visible = false;
      this.updateGroomView(c, dt);
      return;
    }
    this.upperSleeve.visible = this.sleeve.visible = true;
    const role = c.role ?? 'groom';
    if (this.activeKit !== role) {
      const item = {
        maid:'maid',flower:'flower',ring:'ring',bartender:'bartender',ex:'ex',
        manager: 'manager', crasher: 'bottle', bestman: 'bestman',
        photo: 'photo', caterer: 'tomato', dj: 'mic',
      }[role] ?? 'default';
      if (!this.kitGeometry.has(item)) this.kitGeometry.set(item, equipment(item));
      this.bottle.geometry = this.kitGeometry.get(item);
      const style = role==='bartender' ? 'skin' : role === 'ring' ? 'shirt' : 'suit';
      const bare = ['maid','flower','ex'].includes(role);
      this.sleeve.material = this.upperSleeve.material = bare ? this.bareMaterial : this.bottle.material;
      this.sleeve.geometry = this.armStyles[bare ? 'fore' : style];
      this.upperSleeve.geometry = this.armStyles[bare ? 'upper' : style];
      this.activeKit = role;
      this.activeItem = item;
    }
    const alt = c.alt ?? 0;
    const propOut = c.w === CORK_GUN && alt !== 0;
    // swapping: the outgoing weapon drops away, the new one comes up
    const swap = c.sw / (KIT.swap * 1000);
    this.bottle.visible = !propOut;
    this.props[1].visible = propOut && alt === 1;
    this.props[2].visible = propOut && alt === 2 && !c.bq; // (thrown: it's out there)

    let target = POSE.rest;
    let p = null; // a pose computed in place (a swing between two)
    const u = c.actT / 1000;
    if (c.down) target = POSE.down;
    else if (propOut) target = PROP_POSE;
    else if (c.act === LIGHT) p = this.between(POSE.lightFrom, POSE.lightTo, clamp01(u / (ATTACKS.light.time * 0.55)));
    else if (c.act === HEAVY) p = this.between(POSE.heavyFrom, POSE.heavyTo, clamp01(u / (ATTACKS.heavy.time * 0.6)));
    else if (c.act === PUSH) p = this.between(POSE.block, POSE.push, Math.sin(clamp01(u / ATTACKS.push.time) * Math.PI));
    else if (c.blk) target = POSE.block;
    else if (c.ch > 0) p = this.between(POSE.rest, POSE.charge, clamp01(c.ch / (KIT.heavyCharge * 1000)));

    if (!propOut && !c.down && roles[role] && !champagne(role)) {
      const pose=role==='ex' ? clawPose(c,false) : partyPose(role,c);
      if(pose)p=pose;
      const thrown = (c.act===POP && ['maid','photo','crasher'].includes(role) && u>=.3 && u<.74)
        || (role==='flower' && (c.act===LIGHT || c.act===HEAVY) && u>=ATTACKS[c.act===LIGHT?'light':'heavy'].at);
      const charm=role==='ring' && c.act===POP;
      const item=charm?'charm':thrown?(['maid','flower'].includes(role)?'freeHand':'empty'):role==='photo' && c.act===POP && u<.64?'film':this.activeItem;
      if(!this.kitGeometry.has(item))this.kitGeometry.set(item,equipment(item));
      this.bottle.geometry=this.kitGeometry.get(item);

    }
    const want = p ?? { p: target.p, r: target.r };
    const k = p ? 1 : 1 - Math.exp(-dt * 16);
    this.handPos.lerp(_v.set(...want.p), k);
    this.handRot.lerp(_end.set(...want.r), k);

    const holder = propOut ? this.props[alt] : this.bottle;
    holder.position.copy(this.handPos);
    holder.position.y -= Math.sin(clamp01(swap) * Math.PI) * 0.35;
    // walk bob, in step with the head (syncCamera's stride), and the hand
    // lagging a little behind a turn of the view or a landing
    const cam = this.cam;
    holder.position.x += Math.sin(cam.phase) * 0.012 * cam.bob;
    holder.position.y -= (0.5 + 0.5 * Math.cos(2 * cam.phase)) * 0.012 * cam.bob;
    this.handLag(dt);
    holder.position.x += cam.swayX;
    holder.position.y += cam.swayY + cam.landV * 0.012;
    holder.rotation.set(this.handRot.x, this.handRot.y, this.handRot.z);
    if (this.leftClaw.visible) {
      const left = clawPose(c,true);
      this.leftPalm.position.set(...left.p);
      this.leftPalm.position.x -= holder.position.x - this.handPos.x;
      this.leftPalm.position.y += holder.position.y - this.handPos.y;
      this.leftPalm.rotation.set(...left.r);
      this.placeArm(this.leftPalm,this.leftFore,this.leftUpper);
    }
    this.placeArm(holder,this.sleeve,this.upperSleeve);

    // a new swing: swoosh (even if it hits nothing) and its sound
    if (c.swings > this.swings) {
      this.swings = c.swings;
      if (role!=='photo' && (c.act === LIGHT || c.act === HEAVY || c.act === PUSH)) this.startSwoosh(c.act, role==='ex' && c.claw===2);
    }
    if (this.swooshT > 0) {
      this.swooshT -= dt;
      this.swoosh.material.opacity = Math.max(0, this.swooshT / 0.12) * 0.35;
      this.swoosh.visible = this.swooshT > 0;
    }
  }

  // How far what's in your hands trails a turn of the view (cam.swayX, swayY: m)
  handLag(dt) {
    const cam = this.cam;
    if (dt > 0) {
      const turnX = THREE.MathUtils.clamp(((this.yaw - cam.lastYaw) / dt) * 0.01, -0.05, 0.05) * this.motion;
      const turnY = THREE.MathUtils.clamp(((this.pitch - cam.lastPitch) / dt) * -0.01, -0.04, 0.04) * this.motion;
      const k = Math.min(1, dt * 10);
      cam.swayX += (turnX - cam.swayX) * k;
      cam.swayY += (turnY - cam.swayY) * k;
    }
    cam.lastYaw = this.yaw;
    cam.lastPitch = this.pitch;
  }

  updateHandView(c, dt, rig) {
    const mad = rig === this.motherView && dressHands(rig, c.rage ?? 0);
    const idle = mad ? 'RageIdle' : 'Idle';
    const special = rig === this.motherView ? 'Rage' : rig === this.managerView ? 'Cover' : rig === this.photoView ? 'FilmToss' : rig === this.catererView ? 'Squirt' : rig === this.djView ? 'BassDrop' : rig === this.bartenderView ? 'Drink' : rig === this.flowerView ? 'PetalHeal' : rig === this.ringView ? 'Hide' : rig === this.exView ? 'SonicScream' : 'Toss';
    const strike = c.act === LIGHT || c.act === HEAVY || c.act === PUSH;
    const clip = left => mad ? 'RageStrike' : rig !== this.exView ? 'Strike' : left ? 'SlashLeft' : 'SlashRight';
    const t = c.actT / 1000;
    // Sample on the combat clock, including Heartbroken's faster strikes.
    // Frame 7 is contact in both attack clips. Frame 4 is the held wind-up.
    if (strike) {
      const a = c.act === HEAVY ? ATTACKS.heavy : c.act === PUSH ? ATTACKS.push : ATTACKS.light;
      const start = c.act === HEAVY ? 4 : 0;
      const frame = t < a.at ? start + (7-start)*t/a.at : 7 + 23*clamp01((t-a.at)/(a.time-a.at));
      rig.hold(clip(c.claw === 2), frame/30);
      if (c.swings > this.swings) {
        this.sound.swing(c.role, c.act === HEAVY, c.act === PUSH);
        this.kick(-.009, c.claw === 2 ? -.012 : .012, c.claw === 2 ? .012 : -.012);
      }
    } else if (c.act === POP) {
      rig.hold(special,t);
      if (rig === this.flowerView) this.basketGrip?.();
    } else if (c.ch > 0) {
      rig.hold(clip(c.claw === 1),4/30*clamp01(c.ch/320));
    } else {
      if (rig.name !== idle && rig.name !== 'Compose') rig.play(idle,0,1,true);
      rig.update(dt);
    }
    this.swings = c.swings;
    this.swooshT = 0;
    this.swoosh.visible = false;
    const cam = this.cam;
    // (they lag a turn and dip on a landing, as the Groom's arm does)
    this.handLag(dt);
    rig.root.position.set(Math.sin(cam.phase)*.008*cam.bob + cam.swayX*.5,
      (c.down ? -.65 : -.008*Math.cos(2*cam.phase)*cam.bob) + (cam.swayY + cam.landV*.012)*.5, c.blk ? .04 : 0);
    rig.root.rotation.set(cam.swayY*.35, cam.swayX*-.35, cam.swayX*-.5);
  }

  // The Groom's first-person arm from his combat state: each move's clip
  // (FP_MOVES) from the moment it starts, the heavy's wind-up held, a block
  // raising the arm, down lowering it out of view; the walk bob and the lag
  // behind a turn as the old bottle had. Clips step at 24 fps.
  updateGroomView(c, dt) {
    const fp = this.fp;
    const move = FP_MOVES[c.act];
    if (move && (c.act !== this.fpAct || c.swings > this.fpSwings)) {
      fp.play(move.clip, move.from + (c.actT / 1000) * move.rate, move.rate);
      if ((c.act === LIGHT || c.act === HEAVY || c.act === PUSH)) this.startSwoosh(c.act);
    } else if (!c.act && c.ch > 0 && !c.blk) fp.hold('BottleAttack', FP_MOVES[HEAVY].from);
    else if (!c.act && fp.current?.hold !== null && fp.name === 'BottleAttack') fp.play('Idle', 0, 1, true);
    this.fpAct = c.act;
    this.fpSwings = c.swings;
    this.swings = c.swings;
    this.fpT += dt;
    if (this.fpT >= 1 / CAST_FPS) {
      fp.update(this.fpT);
      this.fpT = 0;
    }
    // block: the arm comes up across the body; down: out of view; a push shoves it forward
    const push = c.act === PUSH ? Math.sin(clamp01(c.actT / 1000 / ATTACKS.push.time) * Math.PI) : 0;
    _v.set(c.blk ? -0.05 : 0, c.down ? -0.5 : c.blk ? 0.06 : 0, c.blk ? 0.03 : 0 - push * 0.12);
    this.fpLift.lerp(_v, 1 - Math.exp(-dt * 16));
    const h = this.fpHolder;
    h.position.copy(this.fpLift);
    const tilt = this.poseBurst(c, dt, h.position);
    // Kick the entire rig at release and spring back without stretching the arm.
    if (c.act === POP) {
      const t = Math.max(0, c.actT / 1000 - ATTACKS.pop.at);
      const kick = Math.sin(t * 18) * Math.exp(-t * 9);
      h.position.z += 0.065 * kick;
      h.position.y += 0.04 * kick;
    }
    h.rotation.set((c.blk ? 0.25 : 0) + tilt, 0, c.blk ? 0.5 : 0);
    const cam = this.cam;
    h.position.x += Math.sin(cam.phase) * 0.012 * cam.bob;
    h.position.y -= (0.5 + 0.5 * Math.cos(2 * cam.phase)) * 0.012 * cam.bob;
    this.handLag(dt);
    h.position.x += cam.swayX * 0.5;
    h.position.y += (cam.swayY + cam.landV * 0.012) * 0.5;
    if (this.swooshT > 0) {
      this.swooshT -= dt;
      this.swoosh.material.opacity = Math.max(0, this.swooshT / 0.12) * 0.35;
      this.swoosh.visible = this.swooshT > 0;
    }
  }

  // Your bottle blew up in your hand (combat.js FIZZ): the arm's thrown back
  // with a jagged stump in the fist, shakes off the sting, drops it out of
  // view and comes up with a fresh one. Moves `at`; returns the arm's tilt.
  poseBurst(c, dt, at) {
    const joint = (this.fpBottle ??= this.fp.root.getObjectByName('Bottle'));
    if (!this.stump) {
      this.stump = brokenBottle();
      this.stump.layers.mask = this.fpCam.layers.mask;
      joint.parent.add(this.stump);
    }
    if (c.sw > 0) {
      const now = FIZZ.replaceTime - c.sw / 1000;
      this.burstT = this.burstT === undefined || Math.abs(now - this.burstT) > 0.12 ? now : this.burstT + dt;
    } else this.burstT = undefined;
    const t = this.burstT;
    const broken = t !== undefined && t < BURST.fresh;
    // (the clips never touch its scale again once it's changed, so put it back)
    joint.scale.setScalar(broken ? 0.0001 : 1);
    this.stump.visible = broken;
    if (t === undefined) return 0;
    this.stump.position.copy(joint.position);
    this.stump.quaternion.copy(joint.quaternion);
    if (this.fp.name !== 'Idle') this.fp.play('Idle', 0, 1, true);
    const blast = Math.min(1, t / 0.04) * Math.exp(-t * 7);
    // (the sting: a quick shake, then a slower one to get the champagne off)
    const sting = Math.sin(t * 40) * clamp01(t / 0.12) * clamp01((0.7 - t) / 0.3) + 1.8 * Math.sin(t * 19) * clamp01((t - 0.75) / 0.15) * clamp01((BURST.look - t) / 0.25);
    // (then a look at what's left of it)
    const look = ease(clamp01((t - BURST.look) / 0.4)) * (1 - ease(clamp01((t - BURST.drop) / 0.4)));
    const away = t < BURST.fresh ? ease(clamp01((t - BURST.drop) / 0.45)) : 1 - ease(clamp01((t - BURST.fresh) / (BURST.end - BURST.fresh)));
    at.x += 0.05 * blast + 0.012 * sting - 0.06 * look;
    at.y += 0.05 * blast + 0.006 * sting + 0.03 * look - 0.42 * away;
    at.z += 0.1 * blast + 0.03 * look;
    return 0.55 * blast + 0.22 * look - 0.35 * away;
  }

  between(a, b, t) {
    const e = ease(t);
    return { p: a.p.map((v, i) => lerp(v, b.p[i], e)), r: a.r.map((v, i) => lerp(v, b.r[i], e)) };
  }

  placeArm(holder,fore,upper) {
    // Two fixed-length links meet below and outside the wrist.
    const wrist=_end.set(0,-.034,.058).applyEuler(holder.rotation).add(holder.position);
    const axis=_v.subVectors(wrist,SHOULDER);
    const length=.445;
    if(axis.length()>2*length){
      axis.setLength(2*length);
      holder.position.add(SHOULDER).add(axis).sub(wrist);
      wrist.copy(SHOULDER).add(axis);
    }
    const bend=Math.sqrt(Math.max(0,length*length-axis.lengthSq()/4));
    const elbow=fore.position.set(.66,-1,-.26);
    elbow.addScaledVector(axis,-elbow.dot(axis)/axis.lengthSq()).setLength(bend).add(SHOULDER).addScaledVector(axis,.5);
    upper.position.copy(SHOULDER);
    upper.quaternion.setFromUnitVectors(_s.set(0,0,1),_v.subVectors(elbow,SHOULDER).normalize());
    fore.quaternion.setFromUnitVectors(_s,_v.subVectors(wrist,elbow).normalize());
    upper.scale.set(.91,.91,length+.018);
    fore.scale.set(.79,.79,length);
    _s.set(1,1,1);

  }

  startSwoosh(act, left = false) {
    this.swooshT = 0.12;
    this.swoosh.visible = true;
    this.swoosh.position.set(0, 0.02, -0.8);
    if (act === LIGHT)
      this.swoosh.rotation.set(0, 0, -2.2); // a diagonal slash
    else if (act === HEAVY) {
      this.swoosh.rotation.set(-1.25, 0, 1.2); // a wide flat arc
      this.swoosh.scale.set(1.5, 1.5, 1);
    } else this.swoosh.rotation.set(0, 0, -0.9);
    if (act !== HEAVY) this.swoosh.scale.set(1, 1, 1);
    if (left) {
      this.swoosh.scale.x *= -1;
      this.swoosh.rotation.z *= -1;
    }
    this.sound.swing(this.combat?.role, act === HEAVY, act === PUSH);
    // the view follows the swing a little: a slash down and across, the
    // heavy's flat sweep to the left, the shove forward
    if (act === LIGHT) this.kick(-0.008, 0.008, -0.012);
    else if (act === HEAVY) this.kick(-0.01, 0.03, 0.02);
    else this.kick(0.012, 0, 0);
  }

  // ---------- Input ----------

  bindInput() {
    document.addEventListener('keydown', (e) => {
      if (!this.active) return;
      this.keys.add(e.code);
      if (e.code === 'Tab') e.preventDefault();
      if (e.code === 'KeyR' && !e.repeat) this.swapCount++;
      if (e.code === 'KeyF' && !e.repeat) this.castCount++; // (the gauntlet: guns.js)
      if (e.code === 'Space') e.preventDefault();
    });
    document.addEventListener('keyup', (e) => this.keys.delete(e.code));
    document.addEventListener('mousedown', (e) => {
      if (!this.active) return;
      if (this.hud.cardOn) return e.button === 0 && this.hud.pointCard(0, 0, Boolean(document.pointerLockElement));
      if (e.button === 0) this.mouseDown = true;
    });
    document.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouseDown = false;
    });
    document.addEventListener('mousemove', (e) => {
      if (!this.active) return;
      // Some browsers occasionally report huge spikes under pointer lock
      if (Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return;
      if (this.hud.cardOn) return this.hud.pointCard(e.movementX, e.movementY);
      const fine = this.sensitivity * (this.sidearm?.steady ?? 1); // (steadier, looking down your gun)
      this.yaw -= e.movementX * fine;
      this.pitch = THREE.MathUtils.clamp(this.pitch - e.movementY * fine, -MAX_PITCH, MAX_PITCH);
    });
    document.addEventListener('contextmenu', (e) => e.preventDefault());
    // (a finger anywhere: for skipping a scene, filmBride)
    window.addEventListener('pointerdown', (e) => e.pointerType === 'touch' && (this.pressing = true), true);
    for (const up of ['pointerup', 'pointercancel']) window.addEventListener(up, () => (this.pressing = false), true);
    window.addEventListener('blur', () => this.releaseInput());
  }

  releaseInput() {
    this.keys.clear();
    this.pressing = false;
    this.mouseDown = false;
    this.touch?.release();
  }

  // This step's input, from the keys, mouse and current view (the test bot
  // makes the same shape: js/bot.js)
  sampleInput(dt) {
    const k = this.keys;
    let fwd = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    let side = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    let sprint = k.has('ShiftLeft') || k.has('ShiftRight');
    // phone controls (js/touch.js, set by main.js on touch screens): the stick
    // gives a direction, the buttons are held like the mouse buttons
    const t = this.touch;
    const held = t?.held;
    if (t && fwd === 0 && side === 0) {
      const m = t.moveInput();
      fwd = m.f;
      side = m.s;
      sprint = sprint || m.sprint;
    }
    // (with the concoction in your hands the mouse doesn't throw it: E does. The Groom, Dec 27. A phone's Attack button still does)
    const attacking = (this.mouseDown && !(this.combat?.vl > 0)) || Boolean(held?.atk);
    const interact = this.combat?.role && this.groomUse && attacking;
    // Keep swinging while powering the breaker or driving the train.
    const atk = attacking;
    // E (or Use) pressed (counted as sk too: the sim no longer uses it)
    const use = interact || k.has('KeyE') || Boolean(held?.use) || Boolean(held?.cart);
    if (use && !this.usePrev) this.skipCount++;
    this.usePrev = use;
    // everybody's gun, in level 3's last fight (guns.js): it doesn't slow you, but there's no sprinting while you're looking down it; and it goes where the middle of the screen is, kick and all (sidearm.js)
    if (this.combat?.gun && this.sidearm?.on) {
      if (t && atk) this.assist(dt);
      const [ky, kp] = this.sidearm.kicked;
      this.sprinting = sprint && fwd > 0 && !this.sidearm.focus;
      return { f: fwd, s: side, yaw: this.yaw + ky, pitch: this.pitch + kp, sprint: this.sprinting, aim: false, jump: this.filmed ? this.skipping > 0.8 : k.has('Space') || Boolean(held?.jump), dt, atk, sw: this.swapCount, ml: this.castCount, use, sk: this.skipCount };
    }
    const melee = this.combat?.w !== CORK_GUN;
    // charging a heavy slows you (and stops sprinting)
    const slowed = melee && atk;
    this.sprinting = sprint && fwd > 0 && !slowed;
    return {
      f: fwd,
      s: side,
      yaw: this.yaw,
      pitch: this.pitch,
      sprint: this.sprinting,
      aim: slowed,
      jump: this.filmed ? this.skipping > 0.8 : k.has('Space') || Boolean(held?.jump),
      dt,
      atk,
      sw: this.swapCount,
      ml: this.castCount,
      use,
      sk: this.skipCount,
    };
  }
  // On a phone, while you're firing: round towards whichever of them's nearest the middle, if it's near enough to it, and never all the way for you
  assist(dt) {
    let best = null;
    for (const g of this.dogs.values()) {
      if (g.kind < KNEELER || g.y < -0.5) continue;
      const [dx, dy, dz] = [g.x - this.pos.x, g.y + 0.95 - this.pos.y - 1.6, g.z - this.pos.z];
      const far = Math.hypot(dx, dz);
      if (far > 26 || far < 0.6) continue;
      const yaw = Math.atan2(-dx, -dz) - this.yaw;
      const [y, p] = [Math.atan2(Math.sin(yaw), Math.cos(yaw)), Math.atan2(dy, far) - this.pitch];
      const off = Math.hypot(y, p);
      if (off < 0.17 && (!best || off < best.off)) best = { off, y, p };
    }
    if (!best) return;
    const k = 1 - Math.exp(-7 * dt);
    (this.yaw += best.y * k), (this.pitch += best.p * k);
  }

  // ---------- Loop ----------

  frame() {
    const now = performance.now();
    if (this.level4) return this.level4.frame(now);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.time += dt;
    if (this.lineup?.visible) {
      this.lineup.draw(dt);
      return;
    }

    if (this.ps1Title !== (this.mode === 'attract')) this.resize();
    const backdrop = this.mode === 'attract' && this.attractLevel(dt);
    this.flyby?.show(this.mode === 'attract' && !this.showWalkup && !backdrop);
    if (backdrop) {
      // (level 2 or 3: all drawn)
    } else if (this.mode === 'attract') {
      this.city.visible = true;
      this.esb.visible = false;
      this.scene.fog.far = 101;
      if (this.flyby && !this.showWalkup) this.attractFlyby(dt);
      else {
        this.camera.position.set(1, 1.7, 43.1);
        this.camera.lookAt(-6, 4.65, 31);
        if (!this.showWalkup) this.updateAttract(dt);
        this.updateChunks(dt);
        this.updateFlying(dt);
      }
      this.scenery.update({ sec: 1, st: 'walkup', esb: 1 }, dt, this.time, () => null, this.dogs, gateOn);
    } else if (this.net && (!this.net.solo || this.active)) {
      // Co-op keeps running while paused (the others are still playing); solo pauses
      this.updatePlay(dt);
    }
    const mid = performance.now();
    this.render();
    this.switchOff.update(this);
    const end = performance.now();

    // frame stats (for the F4 panel and the tests)
    this.statFrames++;
    this.statUpdate += mid - now;
    this.statRender += end - mid;
    if (end - this.statAt >= 1000) {
      const s = (end - this.statAt) / 1000;
      this.stats.fps = Math.round(this.statFrames / s);
      this.stats.frameMs = +((end - this.statAt) / this.statFrames).toFixed(2);
      this.stats.updateMs = +(this.statUpdate / this.statFrames).toFixed(2);
      this.stats.renderMs = +(this.statRender / this.statFrames).toFixed(2);
      this.statAt = end;
      this.statFrames = this.statUpdate = this.statRender = 0;
    }
    this.stats.frames++;
  }

  render() {
    const r = this.renderer;
    // (whoever's got the bride's magnet, now everybody's where they are)
    if (this.mode === 'play' && this.lastView?.['d:0']?.br) this.scenery?.bride?.end?.carry(this.lastView['d:0'].br, this.scenery.bride.act);
    // (with something sharp to draw, the screen's own pixels to draw it at: see resize)
    if ((this.ps1.sharpOn || this.ps1.fine) !== Boolean(this.sharpNow)) this.resize();
    this.ps1.begin();
    this.camera.layers.set(0);
    r.render(this.scene, this.camera);
    if (this.mode === 'play' && !this.explore && !this.obs && !this.watch) {
      r.autoClear = false;
      r.clearDepth();
      // A Color background forces a clear on every render, so drop it for the overlay pass
      const background = this.scene.background;
      this.scene.background = null;
      this.camera.layers.set(WEAPON_LAYER);
      r.render(this.scene, this.fpOn ? this.fpCam : this.camera);
      this.scene.background = background;
      r.autoClear = true;
    }
    const drinks = this.mode === 'play' && !this.explore && !this.watch && this.combat?.role === 'bartender'
      ? this.combat.drinks ?? 0 : 0;
    this.ps1.end(drinks, this.time, this.camera, this.scene.fog);
    this.ps1.drawFine(this.scene, this.camera);
    if (this.mode === 'play') this.scenery?.bride?.belly.tv.draw(this.lastView); // (the screens in the bride's stomach)
    this.nameTags.update(this.remote.values(), this.camera, this.mode === 'play', this.remote.get(this.aimedAt));
  }

  resize() {
    if (this.level4) return this.level4.resize();
    const w = window.innerWidth;
    const h = window.innerHeight;
    // The title screen is drawn finer than play: at the screen's own pixels
    // (devicePixelRatio, up to 3), with the scene at half that, at most 720
    // along the short side, scaled up with hard pixels. Play keeps the PS1's
    // 240 lines at one pixel per CSS pixel. With Native resolution on (Settings),
    // both are drawn at every one of the screen's own pixels.
    this.ps1Title = this.mode === 'attract';
    // So is the screen while level 2's sign's in sight, for that alone (ps1.js sharpen).
    this.sharpNow = this.ps1.sharpOn || this.ps1.fine; // (or level 3's marks: ps1.js drawFine)
    const dpr = this.ps1Title || this.native || this.sharpNow ? Math.min(3, window.devicePixelRatio || 1) : 1;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h);
    this.ps1.resize(w, h, this.native ? Math.round(Math.min(w, h) * dpr) : this.ps1Title ? Math.min(720, Math.round((Math.min(w, h) * dpr) / 2)) : 0);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.fpCam) {
      // (as wide as 62° tall is on 4:3, at least; taller on a narrower screen)
      const aspect = w / h;
      const half = Math.atan((Math.tan((FP_FOV * Math.PI) / 360) * 4) / 3);
      this.fpCam.fov = aspect >= 4 / 3 ? FP_FOV : (2 * Math.atan(Math.tan(half) / aspect) * 180) / Math.PI;
      this.fpCam.aspect = aspect;
      this.fpCam.updateProjectionMatrix();
    }
  }

  // ---------- Playing (solo and co-op alike) ----------

  updatePlay(dt) {
    const net = this.net;

    // Inputs go out at a fixed rate so the host and this page's prediction
    // step the same way. In co-op, while paused, the player stands still but
    // inputs keep flowing so the host doesn't drop them.
    this.stepAcc = Math.min(this.stepAcc + dt, 0.25);
    while (this.stepAcc >= STEP_DT) {
      this.stepAcc -= STEP_DT;
      if (this.obs) {
        if (this.replay) net.replay();
        this.replay = false;
        this.bots?.step(STEP_DT);
        continue;
      }
      let input;
      if (this.bot) {
        const view = net.entities();
        if (!view[net.myId] || !view['d:0']) {
          net.input({ f: 0, s: 0, yaw: this.yaw, pitch: this.pitch, dt: STEP_DT });
          continue;
        }
        input = this.bot.input(
          { me: view[net.myId], c: view[`c:${net.myId}`], horde: view['h:0']?.a ?? [], d: view['d:0'], id: net.myId },
          STEP_DT,
        );
        this.yaw = input.yaw;
        this.pitch = input.pitch;
      } else if (this.active && !this.hud.cardOn) {
        input = this.sampleInput(STEP_DT);
      } else {
        input = {
          f: 0,
          s: 0,
          yaw: this.yaw,
          pitch: this.pitch,
          sprint: false,
          aim: false,
          jump: false,
          dt: STEP_DT,
          atk: false,
          sw: this.swapCount,
          use: false,
          sk: this.skipCount,
        };
      }
      if (this.skipper?.asked) (input.skip = true), (this.skipper.asked = false); // SKIPSCENE: temporary, playtesting only
      if (this.replay) {
        input.replay = true;
        this.replay = false;
      }
      if (this.drawn > DRAWN) input.rd = true;
      if (this.gift) {
        input.gift = this.gift;
        this.gift = null;
      }
      this.sidearm?.step(input); // (your own gun, at once, if you aren't the host)
      net.input(input);
      if (!this.net) return; // (the input ended the game)
      this.bots?.step(STEP_DT);
    }

    const view = net.entities();
    const d = view['d:0'];
    if (d && (d.map ?? 0) !== MAP.seed) setMap(d.map ?? 0); // (the host's city, grown here from its number)
    this.remap();
    this.giant = d?.giant;
    // a client keeps its gates in step with the host's, so prediction collides the same
    this.wardQ = d?.q;
    // (what each of the ones in the bride's stomach has on, and had on)
    if (!d?.br) this.wornBy = null;
    else for (let n = 0; n < (d.br.cs?.length ?? 0); n += 2) (this.wornBy ??= new Map()).set(d.br.cs[n], d.br.cs[n + 1]);
    if (d?.q?.sd) layMaze(d.q.sd); // (level 2's maze: before anybody walks into it)
    if (d?.lp?.g) layGarden(d.lp.g); // (and level 3's garden)
    if (!net.isHost && d?.g) setGates(Object.fromEntries(GATE_NAMES.map((n, i) => [n, d.g[i]])));
    if (!net.isHost && d?.br) followPews(d.br); // (and the pews in the church)
    const me = view[net.myId];
    if (me) this.applyState(me); // predicted here, confirmed by the host
    this.leaper = me?.lp ? me : null; // (level 3's jumps: leapsview.js)
    const c = view[`c:${net.myId}`];
    if (c) this.combat = c;
    updateDownCam(this, view, performance.now() / 1000);

    // hit-stop: this screen holds still for a moment on every hit
    const frozen = this.hitstop > 0;
    if (frozen) this.hitstop -= dt;
    if (!frozen) {
      this.updateHorde(view['h:0']?.a ?? [], dt);
      this.updateChunks(dt);
      this.updateFlying(dt);
      this.updateEffects(dt);
    }
    this.handleEvents(view['ev:0']);
    this.updateRemotePlayers(view, net.roster(), dt);
    if (this.combat && !frozen) {
      this.hold.before();
      this.updateWeapon(this.combat, dt);
      this.hold.after(this.combat, Boolean(this.combat.gr && !this.combat.down && d?.br?.k !== undefined), this.blowing, dt);
      this.palm.after(this.combat, Boolean(d?.br?.mh && d.br.mh === net.myId && !this.combat.down && BRIDE_ACTS[d.br.a] === 'go'), waits(d?.br?.dr), dt);
    }
    if (this.combat && !this.combat.down) this.maws.update([...this.dogs].filter(([, d]) => d.on === 'you').map(([id]) => id), this.fpOn ? this.fpCam : this.camera, Boolean(this.combat.un), dt, this.time);
    else this.maws.hide();
    this.updateProps(view, dt);
    updateFields(this,view);
    this.director = d;
    const ride = this.ride(d, dt);
    const { goal } = assignment(d);
    const here = this.pos;
    fromDownCam(this, () => this.scenery.update(
      { ...d, goal: d.st === 'leave' && goal && this.pos.y > -1 ? stairsTop() : goal, tint: TEAM_COLOR, cut: this.cutT, cutAt: this.cutAt, ride },
      dt,
      this.time,
      (id) => (id === net.myId ? here : view[id]),
      this.dogs,
      gateOn,
    ));
    this.esbLights(d);
    this.updateAir(d, dt);
    fromDownCam(this, () => this.updateEars(d));
    this.updateHud(view, dt);
    this.lastView = view;
    if (this.obs || this.watch) fromDownCam(this, () => this.observe(view, dt));
    else this.syncCamera(dt);
    this.cutCamera(d, dt);
    this.scenery.leaps?.reel?.(dt), this.scenery.decks?.reel(dt); // (level 3: the magnet's pulling you back to it)
    if (ride && !this.obs) {
      this.camera.position.x += ride;
      this.camera.position.y += 0.012 * Math.sin(this.time * 31) * Math.min(1, Math.abs(ride) / 4);
    } else if (this.goT !== undefined && this.obs) {
      // (the TV: from the platform, as it goes)
      const [p, to] = [metroSpot(-11, -59.6), metroSpot(2, -68)];
      this.camera.position.set(p.x, METRO.y + 1.9, p.z);
      this.camera.lookAt(to.x + ride * 0.55, METRO.y + 1.2, to.z);
    }
  }

  // Grace explains something the first time it comes up: once a game, to
  // this player only (js/grace.js TIPS)
  tip(id) {
    if (!id || this.tips?.has(id) || this.explore || this.bot || this.obs) return;
    if (MAP.seed === LAB && id !== 'tipBots') return; // (level 1 teaches you to play; level 2's got a story to tell)
    if (this.hud.talking && id !== 'tipBots') return; // (once she's free, if it's still so: these are asked for every frame)
    const line = LINES[id];
    if (!line) return;
    this.tips?.add(id);
    this.hud.say(line[0], line[1], line[2], id);
  }

  // The cart malfunctions over whoever was pushing it (ex-effects.js)
  cartBlows(e, you) {
    const av = you ? null : this.remote.get(e.p);
    if (av) av.cleanTill = this.time + RATTLE + 0.24; // (the sauce lands first, then they're its colour)
    // (it plays on after the event, so its sounds are placed again each time)
    const sfx = (name) => {
      this.sound.place(you ? null : e.x, e.z);
      this.sound.sfx(name, you ? 1 : 0.8);
      this.sound.place(null);
    };
    const near = Math.hypot(e.x - this.pos.x, e.z - this.pos.z) < 10;
    sfx('sauceRattle');
    sauceBurst(this, {
      at: { x: e.cx ?? e.x, z: e.cz ?? e.z - 1.5 },
      who: () => (you ? this.pos : this.remote.get(e.p)?.group.position),
      mine: you,
      onBlow: () => {
        sfx('sauceBlow');
        if (near) this.shake = Math.max(this.shake, you ? 0.4 : 0.2);
      },
      onHit: () => {
        sfx('sauceHit');
        const av = this.remote.get(e.p);
        if (!you) {
          if (av) av.hurt = 1; // (rocked back by it)
          return;
        }
        this.kick(0.09, 0, 0.04);
        // (no title or alert: the sauce on your screen, Grace and the "You're
        // Sauced" line already say it)
      },
    });
  }

  // What an event sounds like (audio.js EVENTS): whose it was, and where
  hearEvent(e, mine) {
    this.sound.fight(e.k); // the music follows the fighting (js/audio.js)
    if (e.k === 'sauced') return; // (it plays out over a second: cartBlows)
    const who = e.by ?? e.p;
    const dog = this.dogs.get(e.id);
    const at = e.k === 'carthit' ? this.scenery.escortAt : e.p !== undefined && e.k !== 'taxihit' ? this.remote.get(e.p)?.group.position : null;
    const role = mine ? this.combat?.role : this.remote.get(who)?.char;
    this.sound.event(e, { mine, kind: e.kind ?? dog?.kind, role, wet: mine && this.inPool }, at ?? (e.x !== undefined ? e : dog ?? null));
  }

  // What happened in the world since the last frame: sounds, chunks, feedback
  handleEvents(ev) {
    if (!ev) return;
    const mine = (e) => e.p === this.net.myId || e.by === this.net.myId;
    for (const e of ev.l) {
      if (e.seq <= this.lastSeq) continue;
      this.lastSeq = e.seq;
      this.hearEvent(e, mine(e));
      this.scenery.react?.(e, this.time); // (Dr Quench, on level 2's screens)
      const shot = this.obs ?? this.watch;
      if (shot && HEAT[e.k]) for (const id of [e.p, e.by]) if (this.remote.has(id)) shot.heat.set(id, (shot.heat.get(id) ?? 0) + HEAT[e.k]);
      switch (e.k) {
        case 'hit':
          this.flashDog(e.id);
          {
            // Shub-Dogoth flinches, but not at every hit
            const dog = this.dogs.get(e.id);
            if (dog?.kind === FRANKEN && !dog.act && (dog.ph === MASS.BRAWL || dog.ph === MASS.HUNGRY) && this.time > (dog.flinchAt ?? 0)) {
              dog.flinchAt = this.time + (e.cause === 'heavy' ? 1 : 2);
              this.massAct(e.id, 'flinch');
            }
          }
          if (e.cause !== 'gun' && e.cause !== 'cast') this.burstChunks(e.x, e.y, e.z, e.dx, e.dz, e.cause === 'heavy' ? 4 : 2, 2);
          if (mine(e)) {
            this.hud.hitmarker(false);
            if (e.cause !== 'gun' && e.cause !== 'cast') this.hitstop = HITSTOP;
            if (e.cause === 'heavy') this.shake = Math.max(this.shake, 0.18);
          }
          break;
        case 'kill':
          if (e.kind !== FRANKEN) this.dropDog(e); // (it has a scene of its own to die in: drawMass)
          if (!devotee(e.kind)) this.burstChunks(e.x, e.y, e.z, e.dx, e.dz, 14, e.cause === 'heavy' ? 5 : 3); // (there's nothing left of them to fly about: implode.js)
          if (mine(e)) {
            this.hud.hitmarker(true);
            if (e.cause !== 'gun' && e.cause !== 'cast') this.hitstop = HITSTOP;
            if (e.cause === 'heavy') this.shake = Math.max(this.shake, 0.22);
          }
          break;
        case 'swing':
          if (mine(e) && this.ringView?.root.visible && ['light','heavy'].includes(e.cause))
            swordImpact(this,e.n > 0);
          if (mine(e) && this.bartenderView?.root.visible && ['light','heavy'].includes(e.cause))
            beerImpact(this,e.n > 0,true);
          if (mine(e) && this.crasherView?.root.visible && ['light','heavy'].includes(e.cause))
            beerImpact(this,e.n > 0);
          if (mine(e) && this.maidView?.root.visible && ['light','heavy'].includes(e.cause))
            bouquetImpact(this,e.n > 0);
          if (mine(e) && this.combat?.role === 'ex' && this.exView && ['light','heavy'].includes(e.cause))
            scratch(this,this.combat.claw === 2,e.n > 0);
          break;
        case 'hurt':
          if (mine(e)) {
            this.hud.hurt();
            this.shake = Math.max(this.shake, 0.1);
          }
          break;
        case 'down':
          // (with teammates, bots too: you down, or a teammate down while you're up)
          if (Object.keys(this.net.roster()).length > 1) this.tip(mine(e) || this.combat?.down ? null : 'tipRevive');
          break;
        case 'wipe':
          this.switchOff.wipe(...wiped(this.director, Object.keys(this.net.entities()).filter((id) => id.startsWith('c:')).length > 1));
          if (!this.again) this.hud.setDown(true);
          break;
        case 'restart':
          this.switchOff.back(this);
          this.hud.setDown(false);
          this.dogs.clear();
          this.chunks.length = 0;
          break;
        case 'rush':
          this.hud.alert(e.pack ? 'Horde incoming · Bruisers' : 'Horde incoming', 3);
          break;
        // --- the test's props (js/loadout.js) ---
        case 'confetti':
          this.burstConfetti(e.x, e.y, e.z, e.yaw);
          if (mine(e)) {
            this.shake = Math.max(this.shake, 0.08);
            this.kick(0.035, 0, 0);
          }
          break;

        // --- Milestone 2: the director's events ---
        case 'say': {
          const line = LINES[e.id];
          if (/^(shout|sees)/.test(e.id) && (e.id === 'shout1') !== (!this.obs && Boolean(this.combat?.st))) break; // (whoever's inside her hears one thing, and everybody else another)
          if (e.side !== undefined && !this.obs && e.side !== sideOf(this.pos.x)) break; // (Grace, to the other team)
          if (e.to !== undefined && !this.obs && e.to !== this.net.myId) break; // (to one of you: teases.js)
          if (line) {
            let text = line[1];
            let key = e.id;
            const role = this.combat?.role;
            if (role) {
              // (start2: how your own guest's special works, each player their own)
              if (e.id === 'start2' && START2[role]) {
                text = START2[role];
                key = 'start2_' + role;
              } else text = text.replace(/\bE\b/g, 'Attack');
            } else if (this.obs) text = text.replace(/\bE\b/g, 'Attack'); // (the TV: as every guest hears it)
            this.hud.say(line[0], text, line[2], key, Boolean(e.cut));
            if (e.id === 'start3' && this.net.solo) this.tip('tipBots');
          }
          break;
        }
        case 'radio': // (an older host's detour call)
          this.hud.say('Grace', e.text, 'determined');
          break;
        case 'clear':
          this.shockRing(e.x, e.y + 0.1, e.z);
          break;
        case 'drink':
          if (e.p === '*' || e.p === this.net.myId) {
            this.hud.drink(e.kind, WHY[e.why] ?? e.why);
          }
          break;
        case 'title':
          this.hud.title(e.text);
          break;
        case 'stage':
          if (!e.restart && !e.quiet && STAGES[e.stage] && e.sec !== this.sec && e.stage !== 'leave') this.hud.title(SECTION_NAMES[e.sec]);
          this.hud.endTitle(); // (over: the scorecard says so)
          this.stage = e.stage;
          this.sec = e.sec;
          break;
        // level 2 (ward.js): they've all turned round; right or wrong; and there goes the floor
        case 'turn':
          if ((e.side < 0 || (this.pos.x < GLASS ? 0 : 1) === e.side) && !this.obs) this.shake = Math.max(this.shake, 0.25);
          break;
        case 'swarm':
          if (e.side === (this.pos.x < GLASS ? 0 : 1) && !this.obs) this.shake = Math.max(this.shake, 0.55);
          break;
        case 'wave':
          if (e.n) this.shake = Math.max(this.shake, 0.3 + 0.15 * e.n);
          break;
        case 'dressed':
          this.burstConfetti(e.x, e.y + 0.4, e.z, 0);
          break;
        case 'right':
          for (const x of [-8, -3, 3, 8]) this.burstConfetti(e.x + x / 2, e.y + 2.4, e.z, 0);
          break;
        case 'wrong':
          this.shake = Math.max(this.shake, 0.3);
          break;
        case 'floor':
          this.shake = Math.max(this.shake, 0.6);
          break;
        case 'checkpoint':
          this.hud.alert('Checkpoint', 2);
          break;
        case 'ambush': {
          // out of whatever it was, in bits
          this.burstChunks(e.x, e.y + 0.3, e.z, 0, 0, 16, 5);
          const near = Math.hypot(e.x - this.pos.x, e.z - this.pos.z);
          if (near < 16 && !this.obs) this.shake = Math.max(this.shake, 0.32 * (1 - near / 20));
          break;
        }
        case 'peak':
          this.hud.alert('Horde incoming', 3);
          break;
        case 'special':
          this.hud.alert(KINDS[e.kind]?.name ?? 'Special', 2.5);
          break;
        case 'spill':
          this.scenery.spill?.beat(e);
          break;
        case 'blackout':
          this.blackT = 0.8;
          this.shake = Math.max(this.shake, 0.2);
          break;
        case 'shockwave': {
          // the power's back: a flash, a ring out from the breaker, then the
          // street lamps come on in a wave from there (scenery.js) and the
          // Empire State after them
          const near = Math.hypot(e.x - this.pos.x, e.z - this.pos.z);
          this.shake = Math.max(this.shake, 0.3);
          this.cam.punch += near < 40 ? 6 : 2;
          this.screenFlash(1, 0.95, 0.8, 0.55, 0.7);
          this.flashAt(e.x, e.y + 1.5, e.z, 0xfff0c0, 220, 0.6);
          this.shockRing(e.x, e.y + 0.1, e.z);
          for (const [x, z, delay] of this.scenery.powerOn(e.x, e.z, this.time)) this.sound.clunk(x, z, delay);
          this.esbOnAt = this.time + 1.6;
          break;
        }
        case 'burst':
          this.popBomber(e);
        // falls through
        case 'boom':
          if (e.x !== undefined) {
            this.flashAt(e.x, (e.y ?? 0) + 1, e.z, 0xffa040, 70, 0.3);
            if (Math.hypot(e.x - this.pos.x, e.z - this.pos.z) < 8) this.cam.punch += 2;
          }
          break;
        case 'taxihit':
          if (mine(e)) this.shake = Math.max(this.shake, 0.25);
          break;
        case 'fail':
          if (!this.switchOff.flat) this.hud.alert('Objective failed', 3); // (the screen's gone off: that says it)
          break;
        case 'cartdown':
          this.hud.alert('Cake lost • retrying', 3);
          break;
        case 'clang':
          this.castExtra(e.id, 'clang');
          break;
        case 'lasso':
          if (mine(e)) {
            this.hud.alert('Lassoed · mash Attack', 2);
          }
          break;
        case 'pin':
          if (mine(e)) {
            this.hud.alert('Pinned · mash Attack', 2);
          }
          break;
        case 'knocked':
          if (mine(e)) this.shake = Math.max(this.shake, 0.3);
          break;
        case 'slam':
          if (Math.hypot(e.x - this.pos.x, e.z - this.pos.z) < 12) {
            this.shake = Math.max(this.shake, 0.3);
            this.kick(-0.03, 0, (Math.random() - 0.5) * 0.03);
          }
          break;
        case 'bosswind': {
          // (Shub-Dogoth's moves, each its own clip: specials.js)
          const dog = this.dogs.get(e.id);
          if (dog) dog.move = { 7: 'devour', 8: 'sour' }[e.move] ?? null;
          break;
        }
        case 'breakburst': {
          this.popBomber({ ...e, kind: BREAKER });
          this.burstChunks(e.x, e.y + 0.9, e.z, 0, 0, 34, 7);
          const near = Math.hypot(e.x - this.pos.x, e.z - this.pos.z);
          if (near < 16 && !this.obs) this.shake = Math.max(this.shake, 0.5 * (1 - near / 18));
          break;
        }
        case 'chemthrow':
          if (mine(e)) this.tossT = 0;
          break;
        case 'raton': // (a rat's got hold of you; and enough of them that you're under them)
        case 'under':
          if (mine(e)) this.shake = Math.max(this.shake, e.k === 'under' ? 0.6 : 0.2);
          break;
        case 'tables':
          if (!this.obs) this.shake = Math.max(this.shake, 0.25);
          break;
        case 'chemboom': {
          const near = Math.hypot(e.x - this.pos.x, e.z - this.pos.z);
          if (near < 20) this.shake = Math.max(this.shake, 0.7 * (1 - near / 22));
          this.spew({ x: e.x, y: e.y, z: e.z }, 0, 7, 6, 26);
          this.spew({ x: e.x, y: e.y, z: e.z }, Math.PI, 7, 6, 26);
          if (near < 9) this.screenFlash(0.6, 1, 0.3, 0.4, 0.5);
          break;
        }
        case 'drunksick': {
          const d = this.dogs.get(e.id);
          if (d) d.puke = 1.15;
          const to = this.dogs.get(e.to);
          if (to) setTimeout(() => (to.slimed = 9), 260);
          this.sickOn(e.x - Math.sin(d?.yaw ?? 0) * 1.05, e.y, e.z - Math.cos(d?.yaw ?? 0) * 1.05);
          this.splash(e.x - Math.sin(d?.yaw ?? 0) * 0.95, e.z - Math.cos(d?.yaw ?? 0) * 0.95, 0.4, 16, 2, this.acidFrom, e.y);
          break;
        }
        case 'wedding': {
          const near = this.camera.position.distanceTo(_v.set(e.x, e.y, e.z));
          const jolt = { roar: 0.7, smash: 0.55, gulp: 0.25, cords: 0.8, wall: 1, quench: 0.35, ringoff: 0.4, cough: 0.4, steps: 0.3, light: 0.5, liftoff: 0.8, through: 0.5, boosters: 0.6, ray: 0.2, burst: 1 }[e.what];
          if (jolt) this.shake = Math.max(this.shake, jolt * Math.max(0.25, 1 - near / 60));
          if (e.what === 'cords') this.screenFlash(0.5, 1, 0.8, 0.4, 0.4);
          if (e.what === 'burst') this.screenFlash(0.6, 1, 0.75, 0.35, 0.5);
          if (e.what === 'blow') this.shake = Math.max(this.shake, 0.7);
          break;
        }
        case 'skipped': this.sound.stopVoice(); break; // SKIPSCENE: temporary, playtesting only
        case 'pewland':
        case 'pulse':
        case 'sweepgo':
        case 'pipedown':
        case 'pipecrash':
          // (order.js: everything the bride's magnet does to the place)
          if (!this.obs) this.shake = Math.max(this.shake, { pewland: 0.35, pulse: 0.5, sweepgo: 0.4, pipedown: 0.5, pipecrash: 0.4 }[e.k] * Math.max(0, 1 - Math.hypot(e.x - this.pos.x, e.z - this.pos.z) / 34));
          break;
        case 'flung':
          if (!this.obs && !e.soft) this.shake = Math.max(this.shake, 0.5 * Math.max(0, 1 - Math.hypot(e.x - this.pos.x, e.z - this.pos.z) / 16));
          break;
        case 'brideslam':
          if (!this.obs) this.shake = Math.max(this.shake, 0.6 * Math.max(0, 1 - Math.hypot(e.x - this.pos.x, e.z - this.pos.z) / 24));
          break;
        case 'eaten':
          if (e.p === this.net.myId) this.screenFlash(0.1, 0, 0.02, 0.9, 0.5);
          break;
        case 'spat':
          this.spew({ x: e.x, y: e.y, z: e.z }, Math.PI, 7, 5, 30);
          if (e.p === this.net.myId) this.screenFlash(0.7, 1, 0.3, 0.7, 0.6), (this.pitch = 0);
          break;
        case 'passed':
          this.spew({ x: e.x, y: e.y, z: e.z }, 0, 5, 3, 30);
          if (e.p === this.net.myId) this.screenFlash(0.45, 0.3, 0.15, 0.7, 0.6), (this.yaw = Math.PI), (this.pitch = 0);
          break;
        case 'flux':
          // (Dr Quench's out of the pump, and it's all over whoever's in there. Everybody else: she's let go)
          this.shake = Math.max(this.shake, 0.35);
          if (this.combat?.st) setTimeout(() => (this.screenFlash(0.5, 0.12, 0.8, 0.9, 0.5), this.hud.fluxed()), 420); // (once it's got to you)
          break;
        case 'heave':
          this.shake = Math.max(this.shake, 0.4);
          for (const yaw of [-0.5, 0, 0.5]) this.spew({ x: e.x, y: e.y, z: e.z }, yaw, 6, 3, 20);
          break;
        case 'cableoff':
          this.shake = Math.max(this.shake, 0.5);
          this.spew({ x: e.x, y: e.y, z: e.z }, 0, 7, 6, 26);
          this.spew({ x: e.x, y: e.y, z: e.z }, Math.PI, 7, 6, 26);
          break;
        case 'poured':
        case 'melted':
          this.spew({ x: e.x, y: e.y ?? UP + 1.5, z: e.z ?? CHEM.z0 }, 0, 2.5, 2, 30);
          break;
        case 'throw': {
          const mesh = this.squeezy();
          mesh.scale.setScalar(1.6);
          if (mine(e)) this.tossT = 0;
          else {
            const av = this.remote.get(e.p);
            if (av) av.toss = true;
          }
          this.scene.add(mesh);
          (this.tossed ??= []).push({ ...e, mesh, age: 0 });
          break;
        }
        case 'mustard':
          if (e.hit || e.squirt) {
            this.splash(e.px, e.pz, e.r * 0.9, 70, 6, this.mustardFrom);
          } else this.splash(e.x, e.z, 0.4, 14, 3, this.mustardFrom);
          break;
        case 'turned':
          this.splash(e.x, e.z, 0.5, 26, 5, this.mustardFrom);
          this.castExtra(e.id, 'clang');
          break;
        case 'sour':
          this.splash(e.x, e.z, e.r * 0.9, 70, 6);
          break;
        case 'massjump': {
          const dog = this.dogs.get(e.id);
          if (dog) dog.leap = { t: 0 };
          break;
        }
        case 'massland': {
          this.splash(e.x, e.z, 1.6, 40, 5);
          const near = Math.hypot(e.x - this.pos.x, e.z - this.pos.z);
          if (near < 14) this.shake = Math.max(this.shake, 0.35 * (1 - near / 14));
          break;
        }
        case 'lash':
          if (Math.hypot(e.x - this.pos.x, e.z - this.pos.z) < 6) this.shake = Math.max(this.shake, 0.15);
          break;
        case 'mass':
          // (Shub-Dogoth's phases: specials.js)
          this.massRound = e.round;
          if (e.ph === MASS.SICK) {
            this.burstChunks(e.x, e.y + 1.6, e.z, 0, 0, 24, 4);
          }
          break;
        case 'emerge':
          // (its cutscene: director.js EMERGE)
          if (e.what === 'rumble') {
            this.shake = Math.max(this.shake, 0.5);
          } else if (e.what === 'gulp') {
            this.splash(e.x, e.z, 0.4, 10, 4);
          } else if (e.what === 'peek') {
            // (up through the sauce stand: its roof goes flying)
            for (let n = 0; n < 4; n++) this.burstChunks(e.x - 4.5 + n * 3, 3, e.z, 0, 0, 14, 4);
            this.splash(e.x, e.z, 1.4, 26, 4.5);
          } else if (e.what === 'burst') {
            this.splash(e.x, e.z, 2.2, 90, 9);
            this.shake = Math.max(this.shake, 0.6);
          } else if (e.what === 'crash') {
            this.shake = Math.max(this.shake, 0.25);
          } else if (e.what === 'eat') {
            const m = [...this.dogs.values()].find((o) => o.kind === FRANKEN)?.mouth;
            if (m) for (let n = 0; n < 3; n++) this.burstChunks(m.x, m.y - 0.8, m.z, 0, 0, 16, 3);
            this.shake = Math.max(this.shake, 0.3);
          } else if (e.what === 'block') {
            this.shake = Math.max(this.shake, 0.55);
          } else if (e.what === 'land') {
            this.splash(e.x, e.z, 3.4, 50, 5);
            this.shake = Math.max(this.shake, 0.5);
          } else if (e.what === 'roar') {
            this.shake = Math.max(this.shake, 0.45);
          }
          break;
        case 'massdie':
          // (and its other one: director.js DEATH)
          if (e.what === 'choke') {
          } else if (e.what === 'blow') {
            this.shake = Math.max(this.shake, 0.6);
          } else if (e.what === 'limp') {
          } else if (e.what === 'open') {
            this.splash(e.x, e.z, 1.5, 30, 4);
          } else if (e.what === 'sink') {
            this.splash(e.x, e.z, 2.4, 40, 5);
            this.shake = Math.max(this.shake, 0.35);
          } else if (e.what === 'grope') {
            this.splash(e.x, e.z, 0.5, 26, 5);
          } else if (e.what === 'under') {
            this.splash(e.x, e.z, 0.6, 34, 6);
          } else if (e.what === 'launch') {
            this.splash(e.x, e.z, 1.1, 90, 12);
            this.shake = Math.max(this.shake, 0.6);
          } else if (e.what === 'star') {
          } else {
            this.splash(e.x, e.z, 0.5, 26, 3.5);
          }
          break;
        case 'flood':
          this.massAct(e.id, 'vomit');
          if (Math.hypot(e.x - this.pos.x, e.z - this.pos.z) < 16) this.shake = Math.max(this.shake, 0.35);
          break;
        case 'choke': {
          const boss = this.dogs.get(e.id);
          if (boss) boss.flash = 1;
          this.massAct(e.id, 'gag');
          if (boss?.mouth) this.spew(boss.mouth, boss.yaw + Math.PI, 4, 3, 26);
          break;
        }
        case 'massrise':
          this.massAct(e.id, 'rise');
          break;
        case 'massself':
          // (nobody fed it: a mouthful of itself)
          this.massAct(e.id, 'gloat');
          break;
        case 'devour': {
          // (drawn being hauled into its mouth: drawHorde)
          const dog = this.dogs.get(e.eaten);
          this.eaten.push({ kind: e.kind, x: dog?.x ?? e.x, y: dog?.y ?? e.y, z: dog?.z ?? e.z, yaw: dog?.yaw ?? 0, soak: e.soak, t: 0, boss: e.id, mx: e.x, my: e.y + 2.5, mz: e.z });
          this.dogs.delete(e.eaten);
          break;
        }
        case 'healed': {
          const boss = this.dogs.get(e.id);
          if (boss) boss.flash = 1;
          this.healRing.position.set(e.x, e.y + 0.3, e.z);
          this.healRing.userData.y = e.y + 0.3;
          this.healRing.userData.t = 0;
          this.healRing.visible = true;
          this.hud.flashBar();
          if (e.green) {
            this.massAct(e.id, 'gloat');
            // (acid: far more of it)
            this.splash(e.x, e.z, 2, 40, 7);
            this.shake = Math.max(this.shake, 0.25);
          }
          break;
        }
        case 'stand':
          this.hud.alert('Checkpoint', 2);
          break;
        case 'cartcrash':
          this.burstChunks(e.x, e.y + 0.6, e.z, 0, 0, 24, 4);
          if (Math.hypot(e.x - this.pos.x, e.z - this.pos.z) < 14) this.shake = Math.max(this.shake, 0.35);
          break;
        case 'sauced':
          this.cartBlows(e, mine(e));
          break;
        case 'washed':
          if (mine(e)) this.hud.alert('Sauce washed off', 2.5);
          break;
        case 'summon':
          this.castExtra(e.id, 'summon');
          this.hud.alert('He called for backup', 2.5);
          break;
        case 'heal':
          if (mine(e)) {
            if (e.wine) {
              this.hud.alert('+'+e.wine+' HP',1);
              if (this.bartenderView) wineHeal(this);
            }
          }
          break;
        case 'ringShot':
        case 'shielded':
          // (it hit the shield, not you)
          if (Math.hypot(e.x - this.pos.x, e.z - this.pos.z) < 14 && this.time - (this.clinkT ?? -1) > 0.12) {
            this.clinkT = this.time;
            this.sound.sfx('hitShield', mine(e) ? 0.8 : 0.35);
          }
          break;
        case 'partyBlast':
          partyEffect(this,e);
          if (e.role === 'ex' && mine(e)) {
            if (this.exView) screamWaves(this,specialStats('ex',e.power).size);
            const cries = ['I WANT YOU BACK!', 'WHY DID YOU LEAVE?!', 'JAMAL, PLEASE!', 'HOW COULD YOU?!'];
            this.cryIndex = ((this.cryIndex ?? -1) + 1) % cries.length;
            if (!this.hud.talking) this.hud.say('Ex-Girlfriend', cries[this.cryIndex]); // (it'd hang up on Grace)
          }
          if(mine(e)&&e.n)this.hud.hitmarker(false);
          break;
        case 'pop': {
          // the Groom's cork pop: a champagne spray, a kick and a bang
          this.champagneFan(e);
          if (mine(e)) {
            this.kick(0.055 + e.fizz * 0.003, (Math.random() - 0.5) * 0.02, 0);
            this.shake = Math.max(this.shake, 0.15 + e.fizz * 0.02);
            if (e.n) this.hud.hitmarker(false);
          }
          break;
        }
        case 'bottleBurst':
          // (out of the right hand: in front of your eyes, or theirs)
          _v.set(0.3, 1.2, -0.5);
          if (mine(e)) _v.set(0.2, -0.12, -0.75).applyQuaternion(this.camera.quaternion).add(this.camera.position);
          else _v.applyAxisAngle(_s.set(0, 1, 0), e.yaw).add(_end.set(e.x, e.y, e.z));
          _s.setScalar(1);
          bottleBurst(this, _v.x, _v.y, _v.z, e.y, mine(e));
          if (mine(e)) {
            this.shake = Math.max(this.shake, 0.6);
            this.kick(0.09, 0.04, 0.02);
            this.hud.alert('Bottle burst', 1.4);
          }
          break;
        case 'fizzready':
          if (mine(e)) {
            this.hud.alert(readyText(this.combat?.role, this.touch), 1.5);
            this.tip(champagne(this.combat?.role) ? 'tipPop' : 'tipSpecial');
          }
          break;
        case 'nope':
          if (!mine(e)) break;
          if (e.what === 'bubbles') this.hud.alert(notYet(this.combat), 1.5);
          else if (e.what === 'corks') this.hud.alert('Out of corks · hit hotdogs for bubbles', 1.5);
          else if (e.what === 'confetti') this.hud.alert('Out of confetti · it reloads', 1.2);
          break;
      }
    }
    this.sound.place(null);
  }

  // The host's Replay button at the end, and the sips a fast detour earns to hand out
  giftHud(c, d) {
    const gift = document.getElementById('gift');
    const roster = this.net.roster();
    const key = JSON.stringify([c.gifts, Object.keys(roster), d.st]);
    if (this.giftKey === key) return;
    this.giftKey = key;
    gift.replaceChildren();
    if ((d.st === 'done' || (d.st === 'demo' && this.hud.level3)) && this.net.isHost) {
      const replay = document.createElement('button');
      replay.textContent = 'Replay';
      replay.onclick = () => {
        this.replay = true;
        document.querySelector('[data-action=resume]').click();
      };
      gift.append(replay);
    }
    if (this.net.solo || !c.gifts) return;
    gift.append('Give a sip • ' + c.gifts + ' left');
    for (const id of Object.keys(roster))
      if (id !== this.net.myId && !roster[id]?.bot) { // (not to bot teammates)
        const b = document.createElement('button');
        b.textContent = roster[id]?.name ?? id;
        b.onclick = () => {
          this.gift = id;
          gift.replaceChildren();
          this.giftKey = null;
        };
        gift.append(b);
      }
  }

  // Shub-Dogoth's dead: the scorecard (hud.js card)
  scorecard(d) {
    if (!d || (!d.sc && !this.hud.cardOn)) return;
    const was = this.hud.cardOn;
    // (which one's over. n: and the next one's already there behind the card)
    const over = (MAP.seed === BEEHIVE ? 4 : MAP.seed === STATION ? 3 : MAP.seed === LAB ? 2 : 1) - (d.sc?.n ? 1 : 0);
    this.hud.level3 = over === 3;
    this.hud.finalCard = over >= 3 && !d.sc?.n; // (level 3's goes on to level 4's start now: beehive.js)
    this.hud.level2 = over > 1;
    this.hud.card(d.sc, this.net.myId, this.net.roster(), {
      tv: Boolean(this.obs),
      onGive: (id) => (this.gift = id),
      onAgain: this.net.isHost && (this.hud.finalCard || (d.sc?.g && this.drawn > DRAWN)) ? () => (this.replay = true) : null,
    });
    if (!was) this.releaseInput(), this.sound.sfx('bell');
  }

  updateHud(view, dt) {
    this.scorecard(view['d:0']);
    if (this.obs) return this.observerHud(view);
    const c = this.combat;
    if (!c) return;
    const d = view['d:0'];
    this.hud.setHealth(Math.ceil(c.hp), c.maxHp ?? KIT.hp, c.invincible);
    this.hud.setShield(c.shield ?? 0);
    const cut = this.cutT !== undefined && this.cutOut === undefined;
    showOwnShield(this, cut ? 0 : (c.shield ?? 0));
    showOwnRage(this, cut || c.down ? 0 : (c.rage ?? 0));
    const alt = c.alt ?? 0;
    const fizz = c.fizz ?? 0;
    const { min, max } = charge(c.role);
    const ready = fizz >= min;
    const [meter,label]=roles[c.role]??['','Swap'];
    const danger = champagne(c.role) && fizz >= max - FIZZ.warning;
    document.body.classList.toggle('groom', !!c.role);
    document.body.classList.toggle('pop-ready', !!c.role && ready);
    document.body.classList.toggle('pop-danger', !!c.role && danger);
    // (everybody's gun, in level 3's last fight: which, and how many are left in it. guns.js)
    if (c.gun) {
      const arm = ARMS[c.gun - 1];
      document.body.classList.remove('pop-ready', 'pop-danger');
      this.hud.setWeapon(0, 0, 0, null, !this.sidearm?.loading ? `${arm.name}  ${this.sidearm?.am ?? c.am}/${arm.holds}` : `${arm.name}  ···`, null);
    } else if (c.role) {
      const status = meterText(c, [meter, label], ready, danger, this.touch);
      this.hud.setWeapon(0, fizz, max, null, `${status}  ${fizz}/${max}`, c.role);
    } else if (alt === 1) this.hud.setWeapon(c.w, c.pops ?? 0, LOADOUT.confetti.charges, ALT_NAMES[1]);
    else if (alt === 2) this.hud.setWeapon(c.w, c.bq ? 0 : 1, 1, ALT_NAMES[2]);
    else this.hud.setWeapon(c.w, c.corks, KIT.corks);
    // (the phone's swap button says what the Groom's R does now)
    if (this.touch) {
      this.swapBtn ??= document.querySelector('[data-touch="swap"]');

      const does = c.gun ? 'Reload' : label;
      if (this.swapBtn && this.swapBtn.textContent !== does) this.swapBtn.textContent = does;
    }
    this.hud.setKills(this.net.teamKills());
    this.stats.kills = this.net.teamKills();
    this.stats.hp = c.hp;
    if (!view['ev:0']?.wipe) this.hud.setDown(!!c.down && !this.again, c.down ? (c.back ? 'Revive or regroup in ' + c.back + 's' : d.q?.t === 3 ? '' : 'Somebody has to get you up') : '');
    if (!d) return;
    this.stats.stage = d.st;

    // the objective: its text, a timer or a count, and the cart's or the boss's bar
    const { task, goal } = assignment(d);
    const tier = d.cart ? tierCount(d.cart[4]) : 0;
    let line = STAGES[d.q?.o || d.cm?.o ? 'lab' : d.st]?.objective ?? ''; // (Quarantine done: back to why you came)
    let meta = d.tm >= 0 ? Math.floor(d.tm / 60) + ':' + String(d.tm % 60).padStart(2, '0') : '';
    const nearCart = d.cart && Math.hypot(this.pos.x - d.cart[0] / 100, this.pos.z - d.cart[2] / 100, this.pos.y - d.cart[1] / 100) < 3;
    // the Interns' office: what your side has to do next (ward.js packWard)
    if (d.q && !d.q.o) {
      const q = d.q;
      const s = this.pos.x < GLASS ? 0 : 1;
      if (q.t === 1) line = this.obs || !q.op[s] || (q.r === 1 ? !(q.pk[s] & (q.pk[s] - 1)) : !q.pk[s]) ? (q.r === 1 ? (q.pk[s] && !this.obs ? 'Hit one more button' : 'Which two costumes did both sides see?') : 'Which costume is on both sides?') : this.pos.z < WARD.z0 - 0.45 + hallOf(q).dz ? 'Waiting for the other side' : 'Everyone into the airlock';
      else if (q.t === 2) line = `Everyone into the airlock • ${q.n} of ${Object.keys(this.net.roster()).length}`;
      else if (q.t === 5) line = this.obs ? '' : q.m[s] < 4 ? 'Remember every costume you see' : !q.pk[s] ? 'Which two costumes did both sides see?' : !(q.pk[s] & (q.pk[s] - 1)) ? 'Hit one more button' : 'Waiting for the other side';
      else if (q.t > 2) line = '';
    }
    // the chemistry lab (chem.js packChem)
    this.aimedAt = null;
    if (d.cm && !d.cm.o) {
      const m = d.cm;
      const mineNow = m.h === this.net.myId;
      // (the church: it's for her, whichever way round she is)
      const her = d.br && { x: d.br.b[0], z: d.br.b[1], yaw: d.br.b[2] };
      const me = { ...this.pos, yaw: this.yaw };
      this.cable = mineNow && her && d.br.th ? hitAt(her, me) : null;
      this.bars = mineNow && !d.br && chemDoor(this.pos);
      if (d.br) line = this.brideLine(d.br, m, c, mineNow);
      else line = barLine(m, c, { at: this.pos, mine: mineNow, bars: this.bars, who: this.net.roster()[m.h]?.name, under: view['c:' + m.h]?.un, down: this.whoDown(view) });
    }
    if (d.st === 'start')
      line = 'Meet the vendor outside';
    else if (d.sf) line = 'Leave ' + ROOMS[d.rm]?.name + ' • ' + line;
    else if (d.returning) line = '↩ Return to the cake';
    else if (task && task.p < 1) {
      line = jobs[task.j][0] + (task.j === 1 ? '' : ' • hold ' + (c.role ? 'Attack' : this.touch ? 'Use' : 'E'));
      meta = Math.round(task.p * 100) + '% · ' + d.clock + 's';
    } else if (d.tasks?.length) {
      line = d.st === 'train' && !d.leg ? 'Push the cake aboard' : 'Defend the cake';
      meta = d.tasks.map((a) => jobs[a.j][0].slice(2) + ' ' + Math.round(a.p * 100) + '%').join(' · ');
    } else if (d.st === 'ferry' && d.tm >= 0) line = 'Keep them off the cake';
    if (d.cart && !d.cart[6] && ['block', 'island', 'canal'].includes(d.st) && !d.tasks.length && !d.sf) meta = 'Stay within 6 m';
    // Grace's tips: the cake waiting for someone next to it (a few seconds),
    // hotdogs on it
    this.stayT = meta === 'Stay within 6 m' && d.cart[5] && !c.down ? this.stayT + dt : 0;
    if (this.stayT > 6 && d.st === 'block') this.tip('tipStay'); // (elsewhere it only needs someone close, and the HUD says so)
    if (d.clingers && !c.down) this.tip('tipCake');
    // the cart run: whether anyone's pushing, and your sauce (Grace calls the
    // stands; the HUD doesn't give away what's coming: Jamal, Dec 22)
    if (['block', 'stroll'].includes(d.st) && d.run && !d.sf) meta = !d.op && !c.sauce ? 'Nobody pushing' : '';
    if (c.sauce) meta = (meta ? meta + ' · ' : '') + 'You’re Sauced';
    if (d.br) meta = c.mu ? 'You’ve had the punch • Don’t touch it again' : (c.mk && !c.st && d.br.k !== undefined ? 'You’ve been fluxed on • ' : '') + (d.br.lf === undefined || d.cm?.p >= d.cm?.n || WATCHING.has(BRIDE_ACTS[d.br.a]) || ['loot', 'go'].includes(BRIDE_ACTS[d.br.a]) ? '' : d.br.lf ? `${d.br.lf} of you can still go in` : 'Nobody left to go in');
    else if (d.cm) meta = c.mu ? 'You’ve gone green • Don’t touch the concoction' : ''; // (no sides in the bar: his, Dec 26)
    else if (c.sd !== undefined) meta = SIDES[c.sd][1];
    if (d.st === 'done') meta = tier + ' of 7 tiers survived' + (this.net.isHost ? ' • Pause to replay' : '');
    if (d.st === 'leave') meta = onTrain(d);
    if (c.gifts && !this.net.solo) meta += (meta ? ' · ' : '') + 'Pause to give a sip';
    this.hud.setObjective(d.explore || ['leave', 'demo'].includes(d.st) ? '' : SECTION_NAMES[d.sec] ?? '', d.explore ? '' : line, meta);
    this.giftHud(c, d);
    if (d.boss) this.hud.setObjectiveBar(d.boss[0] / d.boss[1], d.boss[2] ? HEAP : 'The Dog Father · Cake ' + tier + '/7', true, (d.boss[11] ?? 0) / d.boss[1]);
    else if (d.br?.k !== undefined) this.hud.setObjectiveBar(d.br.k, 'Quench', d.br.k > 0.7);
    else if (d.cm?.a === 0 && d.cm.b > 0 && !d.cm.o) this.hud.setObjectiveBar(d.cm.b, '');
    else if (d.cm?.h || (d.cm?.a > 2 && !d.br)) this.hud.setObjectiveBar(d.cm.f / (d.cm.fl || CHEM.fuse), `${Math.ceil(d.cm.f)}`, d.cm.f < 3);
    else if (d.cart)
      this.hud.setObjectiveBar(d.cart[4] / 1000, 'Cake ' + tier + '/7' + (!d.cart[5] ? ' · Safe' : d.cart[6] ? ' · Rolling' : ''));
    else this.hud.setObjectiveBar(null);
    const mine = d.dr?.[this.net.myId] ?? [0, 0];
    this.hud.setDrinks(mine[0], mine[1]);
    this.hud.setCheers(DRINKING ? d.ch : 0);
    // the fade at the two rides (2.5 s: in, hold, out), or the lights going out at the cart
    if (this.blackT > 0) this.blackT -= dt;
    this.hud.setFade(
      d.fd > 0 ? clamp01(Math.min((2.5 - d.fd) / 0.7, d.fd / 0.7)) : this.blackT > 0 ? 0.85 * clamp01(this.blackT / 0.4) : this.dark(d),
    );

    // E prompts: what's in reach
    const p = this.pos;
    const near = (o, r) => Math.hypot(o.x - p.x, o.z - p.z) < r && Math.abs((o.y ?? 0) - p.y) < 1.5;
    let prompt = null;
    // the Use cart button: at the cart, clean, and nobody else pushing it
    const canPush = !c.down && !c.held && (c.push || (nearCart && ['block', 'stroll'].includes(d.st) && !d.sf && !c.sauce && !d.op));
    // Grace's tips for you, once each: the acid's first burn
    if (c.slow) this.tip('tipAcid');
    if (c.held) prompt = `Mash E to break free · ${c.mash ?? 0}/${KIT.mash}`;
    else if (c.kd > 0) prompt = c.un ? null : 'Knocked down';
    else if (task && task.p < 1 && task.j !== 1 && goal && near({ x: goal[0], y: goal[1], z: goal[2] }, 2))
      prompt = 'Hold E • ' + jobs[task.j][0];
    // (pulling hotdogs off the cart: only for someone who can't take it, so
    // holding E, or a guest's Attack, never grabs the cart by mistake: the
    // Use cart button below is the one way to take it)
    else if (nearCart && d.clingers && !c.push && !canPush) prompt = 'Hold E • pull them off';
    // the Revive button: only beside a teammate who's down (Jamal, Dec 21: in
    // place of holding Attack); it fills as they come round (3 s held)
    const downed = c.down || c.held || c.kd > 0 ? null : Object.keys(this.net.roster()).find((id) => id !== this.net.myId && view['c:' + id]?.down && view[id] && near(view[id], 2.2));
    this.hud.reviveButton(!d.explore && Boolean(downed), downed ? Math.min(1, (view['c:' + downed].rv ?? 0) / 3) : 0);
    this.hud.cartButton(!d.explore && canPush, Boolean(c.push));
    this.chemButtons(d.cm, c, p, near, view, d.br);
    // she's breathing in, and you're not looking at it: a glow down the side she's on
    let glow = '';
    if (d.br?.k !== undefined && !this.obs && !c.st) {
      const to = Math.atan2(p.x - d.br.b[0], p.z - d.br.b[1]) - this.yaw;
      const a = Math.atan2(Math.sin(to), Math.cos(to));
      if (Math.abs(a) > 0.75) glow = a > 0 ? 'left' : 'right';
    }
    if (glow !== this.ringGlow) document.body.dataset.ring = this.ringGlow = glow;
    this.sound.swallowed = Boolean(c.st);
    // (a phone's Use cart lets go by itself once there's no cart to push)
    if (this.touch && !canPush) this.touch.held.cart = false;
    this.groomUse = !d.explore && !!c.role && !c.down && !!prompt;
    if (!c.role && this.touch && prompt) prompt = prompt.replace(/\bE\b/g, 'Use');
    if (c.role && prompt) prompt = prompt.replace(/\bE\b/g, 'Attack');
    // (seen the wedding already? Everybody says so)
    if (c.gr && d.br?.bl === 0) this.shake = Math.max(this.shake, 0.14); // (hanging on)
    if (d.br && BRIDE_ACTS[d.br.a] === 'show' && d.br.t > 1.5 && !this.obs) {
      const people = Object.values(this.net.roster()).filter((r) => !r.bot).length;
      prompt = (this.touch ? 'Hold to skip' : 'Hold Space to skip') + (people > 1 && d.br.s ? ` • ${d.br.s} of ${people}` : '');
    }
    this.hud.prompt(c.down ? null : prompt);
  }

  // The concoction's buttons: pour it in, pick it up, throw it, pour it on (chem.js)
  brideLine(br, m, c, mineNow) {
    const act = BRIDE_ACTS[br.a];
    if (act === 'ray') return '';
    if (act === 'vortex' && c.st) return 'Smack Dr Quench out of the pump';
    if (act === 'hurt' && m.p >= m.n) return c.st ? 'Get out of her' : br.us ? 'Get clear • Wait for whoever’s inside her' : 'Get clear of her';
    if (c.st && act !== 'belly') return br.x ? 'The way out’s open, across from the pump' : 'Hang on till they’ve melted a cable';
    if (act === 'hurt' && br.pw?.[0] && br.pw[1] < LAID) return 'Get out from under the pews';
    if (act === 'hurt' && br.x) return 'Wait for whoever’s inside her to get out';
    if (act === 'hurt') return `Cables melted • ${m.p ?? 0} of ${m.n ?? 4}`;
    if (act === 'vortex') return this.obs ? (br.us ? 'Get Dr Quench out of the pump' : 'Hold on, and one of you let go') : !c.gr ? 'Grab hold of a pew' : br.us ? 'Hold on till Dr Quench is out of the pump' : c.mk || br.bl > 0 ? 'Hold on' : 'One of you has to let go';
    if (act === 'belly') {
      if (c.st) return 'Shout out the three costumes in here';
      const lit = [0, 1, 2, 3, 4, 5].filter((n) => br.l & (1 << n)).length;
      return `Hit the three costumes inside her • ${lit} of ${br.n}`;
    }
    const [on, of] = br.sc ?? [1, 1];
    if (act === 'ready' && !m.at) return winds(br.pw[0]) ? 'Run round the pews and get ahead of the punch' : of > 1 ? `One of you in every section • ${on} of ${of}` : 'Wait for the punch to pour';
    if (act === 'ready' && br.sl && !br.bd) return `Pick up the punch before it goes off • ${br.sl}`;
    if (act === 'ready') return br.bd ? 'That’s gone wrong • Throw it at her, or stand back' : of > 1 && on < of && !winds(br.pw[0]) ? `Pick up the punch • Somebody in ${on} of ${of} sections` : 'Pick up the punch';
    if (['held', 'fly', 'floor'].includes(act)) {
      if (mineNow) return br.th ? 'Throw it at her' : of > 1 ? 'Throw it over the pews' : 'Throw it on ahead';
      if (act === 'held') return br.th ? (br.bd ? 'Keep her busy' : `Get the punch into her • ${m.p} of ${m.n} cables melted`) : c.mu ? 'Leave it to the others' : 'Be there when it lands';
      return c.mu ? 'Don’t touch it' : 'Pick it up';
    }
    if (act === 'loot') return 'Take the magnet';
    if (act === 'go' && !(br.dr > PRY.clear)) return br.dr !== undefined ? 'Stand back' : br.mh === this.net.myId ? 'Pull the great round magnet out of the wall' : 'There’s no door • Stay with the magnet';
    if (act === 'go') return br.in ? `Get on the rocket • ${br.in} of ${br.of}` : 'Get on the rocket';
    return '';
  }
  chemButtons(m, c, p, near, view, br) {
    const none = !m || m.o || c.down || c.held || (br && WATCHING.has(BRIDE_ACTS[br.a]));
    if (none) return this.hud.chemButton(null);
    if (m.h === this.net.myId) {
      if (c.un) return this.hud.chemButton(null);
      if (this.bars) return this.hud.chemButton('Melt the bars', { key: this.touch ? 'Melt' : 'E', short: 'Melt', carrying: true });
      if (this.cable) return this.hud.chemButton('Throw it at her', { key: this.touch ? 'Throw' : 'E', short: 'Throw', carrying: true });
      return this.hud.chemButton(br?.sc && !br.th ? 'Throw it over the pews' : 'Throw', { key: this.touch ? 'Throw' : 'E', short: 'Throw', carrying: true });
    }
    const act = br ? BRIDE_ACTS[br.a] : null;
    if (act === 'vortex' && c.st) return atPump({ ...p, yaw: this.yaw }) ? this.hud.chemButton('Smack him out of it', { key: this.touch ? 'Hit' : 'Click', short: 'Smack' }) : this.hud.chemButton(null);
    if (act === 'vortex') return holdBy(p) ? this.hud.chemButton(c.gr ? 'Holding on' : 'Hold on', { progress: c.gr ? 1 : 0, short: 'Hold' }) : this.hud.chemButton(null);
    if (act === 'loot' && near({ x: BRIDE.loot[0], y: UP, z: BRIDE.loot[1] }, BRIDE.take)) return this.hud.chemButton('Take the magnet', { short: 'Take' });
    if (act === 'go' && br.mh === this.net.myId && br.dr === undefined && Math.abs(p.x - GLASS) < BRIDE.pry.r && p.z < BRIDE.pry.z) return this.hud.chemButton('Pull it out', { short: 'Pull' });
    const { stand } = br ? BRIDE : CHEM;
    if (m.a === 1 && m.at && near({ x: stand.x, y: UP, z: stand.z }, CHEM.reach)) return c.mu ? this.hud.chemButton(null) : this.hud.chemButton('Pick up', {});
    return this.hud.chemButton(null);
  }

  // The Empire State: its windows dim with the power out, brightening a
  // moment after the breaker, then its top lights: white before the
  // blackout, mustard and ketchup once the power's back
  esbLights(d) {
    if (!this.esbTop || !d) return;
    const out = this.scenery.powerOut(d);
    const since = this.esbOnAt < 0 ? 99 : this.time - this.esbOnAt;
    const k = out || since < 0 ? 0.22 : since < 1 ? 0.22 + 0.78 * since : 1;
    this.esbTower.color.setScalar(k);
    if (out || since < 0.9) this.esbTop.material.color.set(0x2a2c34);
    else if (!d.esb) this.esbTop.material.color.set(0xe8e0c8);
    else this.esbTop.material.color.set(Math.floor(this.time * 0.8) % 2 ? 0xe8b51a : 0xc42415);
  }

  // The air, the moon and the sky light, eased toward the section's and the
  // power's; and the flashes fading
  updateAir(d, dt) {
    if (!d) return;
    const out = this.scenery.powerOut(d) ? 1 : 0;
    const a = this.air;
    const ease = 1 - Math.exp(-dt * 1.5);
    a.out += (out - a.out) * (out ? 1 - Math.exp(-dt * 4) : ease);
    const city = MAP.seed && d.sec === 1;
    const lab = MAP.seed === LAB;
    const space = MAP.seed === STATION || MAP.seed === BEEHIVE; // (level 4's start has its own air too)
    const [c, near, far] = lab || space ? this.scenery.air() : city ? CITY_AIR : AIR[d.sec] ?? AIR[0];
    this._airC.set(c).lerp(_airOut, d.sec <= 1 ? a.out : 0);
    a.c.lerp(this._airC, ease);
    a.near += ((d.sec <= 1 ? near + (AIR_OUT[1] - near) * a.out : near) - a.near) * ease;
    a.far += ((d.sec <= 1 ? far + (AIR_OUT[2] - far) * a.out : far) - a.far) * ease;
    this.scene.fog.color.copy(a.c);
    this.scene.background.copy(a.c);
    this.scene.fog.near = a.near;
    this.city.visible = d.sec <= 1 && !this.gone;
    this.esb.visible = !this.city.visible && !lab && !space;
    this.scene.fog.far = this.city.visible ? a.far + 43 : a.far;
    a.city = (a.city ?? 0) + ((city ? 1 : 0) - (a.city ?? 0)) * ease;
    this.moon.intensity = lerp(MOON.on + (MOON.out - MOON.on) * a.out, CITY_SKY.moon, a.city);
    this.sky.intensity = lerp(SKY.on + (SKY.out - SKY.on) * a.out, CITY_SKY.sky, a.city);
    if (lab || space) {
      [this.moon.intensity, this.sky.intensity] = this.scenery.skyLight();
    }
    // the flash light and the screen flash
    if (this.flashFade > 0) {
      this.flashFade = Math.max(0, this.flashFade - dt / this.flashLife);
      this.flashLight.intensity = this.flashPeak * this.flashFade * this.flashFade;
    }
    if (this.screenFlashK > 0) {
      this.screenFlashK = Math.max(0, this.screenFlashK - dt / this.screenFlashLife);
      const k = this.screenFlashPeak * this.screenFlashK * this.screenFlashK;
      const [r, g, b] = this.screenFlashRGB;
      this.ps1.setFlash?.(r * k, g * k, b * k);
      if (this.screenFlashK === 0) this.ps1.setFlash?.(0, 0, 0);
    }
    const heal = this.healRing;
    if (heal?.visible) {
      heal.userData.t += dt;
      const t = heal.userData.t / 0.9;
      if (t >= 1) heal.visible = false;
      else {
        heal.position.y = heal.userData.y + 3 * t;
        heal.scale.setScalar(2.4 - 1.2 * t);
        heal.material.opacity = 0.9 * (1 - t);
      }
    }
    const ring = this.ring;
    if (ring?.visible) {
      ring.userData.t += dt;
      const t = ring.userData.t / 0.8;
      if (t >= 1) ring.visible = false;
      else {
        ring.scale.setScalar(0.5 + 34 * (1 - (1 - t) * (1 - t)));
        ring.material.opacity = 0.7 * (1 - t);
      }
    }
  }

  // A flash of light in the world: one light, moved to where it's needed
  flashAt(x, y, z, color, intensity, life) {
    if (this.flashFade > 0 && this.flashPeak * this.flashFade > intensity) return;
    this.flashLight.position.set(x, y, z);
    this.flashLight.color.set(color);
    this.flashPeak = intensity;
    this.flashLife = life;
    this.flashFade = 1;
    this.flashLight.intensity = intensity;
  }

  // A flash over the whole screen, scaled by Camera motion's calm end (bright
  // flashes are as hard on a tired eye as shake)
  screenFlash(r, g, b, peak, life) {
    this.screenFlashRGB = [r, g, b];
    this.screenFlashPeak = peak * (CAM.CALM + (1 - CAM.CALM) * this.motion);
    this.screenFlashLife = life;
    this.screenFlashK = 1;
  }

  // The shockwave's ring along the ground, out from the breaker
  shockRing(x, y, z) {
    this.ring.position.set(x, y, z);
    this.ring.userData.t = 0;
    this.ring.scale.setScalar(0.5);
    this.ring.visible = true;
  }

  playerState() {
    const p = this.pos;
    const v = this.vel;
    return { x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, g: this.onGround ? 1 : 0, yaw: this.yaw, pitch: this.pitch };
  }

  applyState(s) {
    this.pos.set(s.x, s.y, s.z);
    this.vel.set(s.vx, s.vy, s.vz);
    this.onGround = Boolean(s.g);
  }

  // The camera's own motion (see CAM): fresh at every start and restart
  initFeel() {
    this.cam = {
      phase: 0,
      bob: 0,
      wasGround: true,
      fallV: 0,
      land: 0,
      landV: 0,
      fov: 0,
      punch: 0,
      roll: 0,
      kick: [0, 0, 0],
      kickV: [0, 0, 0],
      swayX: 0,
      swayY: 0,
      lastYaw: this.yaw ?? 0,
      lastPitch: this.pitch ?? 0,
      fovSet: 0,
    };
  }

  // A kick to the view (rad of pitch, yaw, roll at its peak): a swing, a recoil
  kick(pitch, yaw = 0, roll = 0) {
    const k = lerp(CAM.CALM, 1, this.motion) * Math.sqrt(CAM.KICK_K) * Math.E;
    const v = this.cam.kickV;
    v[0] += pitch * k;
    v[1] += yaw * k;
    v[2] += roll * k;
  }

  // What's underfoot here (level1.js GROUNDS): 'roof' up high, else 'asphalt'
  groundHere() {
    const p = this.pos;
    for (const gr of GROUNDS) {
      if (p.x >= gr.x0 && p.x <= gr.x1 && p.z >= gr.z0 && p.z <= gr.z1 && Math.abs(p.y - gr.y) < 0.6) return gr.mat;
    }
    return p.y > 0.3 ? 'roof' : 'asphalt';
  }

  // A footfall, by what's underfoot
  footstep(speed) {
    this.sound.step(this.inPool ? 'wet' : STEP_SOUND[this.groundHere()] ?? 'hard', Math.min(1, 0.45 + (speed / PLAYER.sprint) * 0.55));
  }

  // A sound from somewhere in the world
  soundAt(name, x, z, level = 1) {
    this.sound.place(x, z);
    this.sound.sfx(name, level);
    this.sound.place(null);
  }

  // What the sound needs each frame: where you are and face, the room you're
  // in (a cellar or a shop has a ceiling) and the horde's murmur: how many
  // are close (each counts less the further off, none past 25 m) and where,
  // and one of the nearest, to groan. Then everything that keeps going.
  updateEars(d) {
    const s = this.sound;
    // (whose soundtrack. Level 3's last fight has its own, from when you see the cake on you (ambush.js SONG): levelsong.js fightSong)
    const fight = MAP.seed === STATION && (d ? d.st === 'decks' || (d.st === 'ambush' && d.t > RUSHED.eclipse) || (d.st === 'nearly' && (GUNS || d.t > NEAR.end)) || (d.st === 'demo' && s.song === MUSIC_4) : s.song === MUSIC_4);
    s.setLevel(MAP.seed === LAB ? 2 : fight || MAP.seed === BEEHIVE ? 4 : MAP.seed === STATION ? 3 : 1); // (level 4's start: level 3's last fight's)
    if (MAP.seed === STATION && ['leaps', 'ambush', 'nearly'].includes(d?.st)) s.soon(MUSIC_4);
    // (whoever's hosting: the transformation waits till it's here to start with, 6 s at most. director.js nearly)
    const w = this.net?.isHost && this.net.world;
    if (w) {
      if (w.dir?.stage !== 'nearly') (w.wait = false), (this.waited = 0);
      else w.wait = w.dir.t < NEAR.end + 0.2 && s.getting(MUSIC_4) && (this.waited = this.waited || performance.now()) > performance.now() - 6000;
    }
    s.listen(this.pos.x, this.pos.z, this.yaw);
    if (!d) return;
    s.nonstop = MAP.seed === LAB; // (level 2's never stops)
    if (MAP.seed !== STATION || d.st === 'space') s.always = false; // (nor level 3's, from when it starts: levelsong.js)
    if (d.sec >= 6) s.weather(); // (level 3 borrows its thunder, and the organ)
    const under = d.sec === 6 ? this.pos.z > LAB_CAR.z0 || this.scenery.indoors : d.sec !== 3 && (this.pos.y < -0.5 || INDOORS.has(this.groundHere()));
    s.setScene(d.sec, under, this.scenery.powerOut(d));
    let near = 0;
    let x = 0;
    let z = 0;
    for (const dog of this.dogs.values()) {
      const dx = dog.x - this.pos.x;
      const dz = dog.z - this.pos.z;
      const dist2 = dx * dx + dz * dz;
      if (dist2 > 625) continue;
      const w = 1 - Math.sqrt(dist2) / 25;
      near += w;
      x += dog.x * w;
      z += dog.z * w;
    }
    s.hordeNear(near / 6, near > 0 ? x / near : this.pos.x, near > 0 ? z / near : this.pos.z, this.groaner());
    this.hearAround(d);
  }

  // A hotdog within 14 m, any of them (not one already swinging: that has its own sound)
  groaner() {
    const close = [];
    for (const o of this.dogs.values()) if (o.kind !== DUMMY && o.kind !== FRANKEN && (o.state === SHAMBLING || o.state === CHASING) && Math.hypot(o.x - this.pos.x, o.z - this.pos.z) < 14) close.push(o);
    return close[Math.floor(Math.random() * close.length)];
  }

  // What keeps going for as long as it's there: the cart's wheels, the nearest
  // acid and cab, Shub-Dogoth breathing, your heart when you're nearly down,
  // a bottle about to burst in your hand
  hearAround(d) {
    const s = this.sound;
    const c = this.combat;
    const cut = this.cutT !== undefined;
    const from = (x, z) => Math.hypot(x - this.pos.x, z - this.pos.z);
    const v = d.cart && !cut ? Math.min(1, (this.scenery.escortV ?? 0) / 1.4) : 0;
    s.loop('cartRoll', v > 0.08 ? 0.35 + 0.65 * v : 0, d.cart?.[0] / 100 || 0, d.cart?.[2] / 100 || 0, 0.8 + 0.3 * v);
    let pool = null;
    const hz = d.hz ?? [];
    for (let o = 0; o < hz.length; o += 7) {
      if (![1, 6, 7].includes(hz[o])) continue;
      const [x, z, r] = [hz[o + 1] / 100, hz[o + 3] / 100, hz[o + 4] / 100];
      const far = from(x, z) - r;
      if (!pool || far < pool.far) pool = { x, z, r, far };
    }
    this.inPool = Boolean(pool && pool.far < 0 && this.onGround);
    // (from its edge, not its middle: a big one is all round you)
    const k = pool ? Math.max(0, pool.far) / Math.max(0.01, pool.far + pool.r) : 0;
    s.loop('acid', pool ? Math.min(1, 0.5 + pool.r / 6) : 0, pool ? lerp(this.pos.x, pool.x, k) : 0, pool ? lerp(this.pos.z, pool.z, k) : 0);
    let cab = null;
    const tx = d.tx ?? [];
    for (let o = 0; o < tx.length; o += 3) {
      const at = { x: tx[o] / 100, z: tx[o + 1] / 100 };
      if (!cab || from(at.x, at.z) < from(cab.x, cab.z)) cab = at;
    }
    // (what she's breathing in)
    const suck = d.br?.k !== undefined ? 0.5 + 0.5 * Math.min(1, d.br.bl === 0 ? 1 : d.br.t / (d.br.t + d.br.bl)) : 0;
    if (d.br) s.loop('taxi', suck * 2.2, undefined, undefined, 1.2 + 1.5 * suck);
    else s.loop('taxi', cab ? 1.3 : 0, cab?.x ?? 0, cab?.z ?? 0);
    let boss = null;
    for (const o of this.dogs.values()) if (o.kind === FRANKEN) boss = o;
    const up = boss && !cut;
    s.loop('sdBreath', up ? (boss.ph === MASS.SICK ? 1.4 : 1) : 0, boss?.x ?? 0, boss?.z ?? 0, up && boss.ph === MASS.SICK ? 1.25 : 1);
    s.loop('sdDrone', d.st === 'franken' ? 1 : suck * 1.6, undefined, undefined, suck ? 0.7 + suck + 0.5 * d.br.k : 1);
    // (its feet, by how far it's dragged itself)
    if (up && !boss.leap) {
      boss.trod = (boss.trod ?? 0) + Math.min(0.5, Math.hypot(boss.x - (boss.wasX ?? boss.x), boss.z - (boss.wasZ ?? boss.z)));
      if (boss.trod > 1.3) {
        boss.trod = 0;
        this.soundAt('sdStep', boss.x, boss.z, 1.4);
      }
    }
    if (boss) [boss.wasX, boss.wasZ] = [boss.x, boss.z];
    const hp = c && !c.down && !this.obs ? c.hp / (c.maxHp ?? KIT.hp) : 1;
    s.loop('heart', hp < 0.35 ? 0.5 + (0.35 - hp) * 1.6 : 0, undefined, undefined, 1.15 - hp * 0.6);
    const { max } = charge(c?.role);
    s.loop('fizzing', c && !c.down && !this.obs && champagne(c.role) && c.fizz >= max - FIZZ.warning ? 1 : 0);
    if (c?.fizz >= max && this.wasFizz < max && !champagne(c.role)) s.sfx('full');
    this.wasFizz = c?.fizz ?? 0;
    if (this.wasCloak > 0 && !(c?.cloak > 0)) s.sfx('appear');
    this.wasCloak = c?.cloak ?? 0;
    if (this.wasShield > 0 && !(c?.shield > 0)) s.sfx('appear');
    this.wasShield = c?.shield ?? 0;
  }

  syncCamera(dt = 0) {
    const down = this.combat?.down || this.combat?.un; // (un: under a pile of rats)
    this.downT = down ? Math.min(1, this.downT + dt * 2) : 0;
    const eye = lerp(PLAYER.eye, 0.35, ease(this.downT));
    const cam = this.cam;
    const m = this.motion;
    const speed = Math.hypot(this.vel.x, this.vel.z);

    // the stride: the head bobs once a step, a footfall at each low point
    const moving = this.onGround && speed > 0.4 && !down && !this.combat?.held;
    cam.bob += ((moving ? Math.min(speed / PLAYER.walk, 1.6) : 0) - cam.bob) * Math.min(1, dt * 8);
    if (moving) {
      const before = Math.floor(cam.phase / Math.PI + 0.5);
      cam.phase += ((dt * speed) / (CAM.STEP + CAM.STEP_K * speed)) * Math.PI;
      if (Math.floor(cam.phase / Math.PI + 0.5) !== before) this.footstep(speed);
    }
    // a landing: the view dips on a spring, as hard as the fall
    if (this.onGround && !cam.wasGround && cam.fallV < -CAM.LAND_MIN) {
      const hit = Math.min(-cam.fallV * CAM.LAND_IMPULSE, CAM.LAND_MAX);
      cam.landV -= hit * lerp(CAM.CALM, 1, m);
      this.sound.land(Math.min(1, hit / CAM.LAND_MAX));
      this.footstep(0);
    }
    if (!this.onGround && cam.wasGround && this.vel.y > 2) this.sound.jump();
    if (!this.onGround) cam.fallV = this.vel.y;
    cam.wasGround = this.onGround;
    const w = Math.sqrt(CAM.LAND_K);
    cam.landV += (-CAM.LAND_K * cam.land - 2 * w * cam.landV) * dt;
    cam.land += cam.landV * dt;
    // kicks: under-damped springs on pitch, yaw and roll
    const kw = Math.sqrt(CAM.KICK_K);
    for (let i = 0; i < 3; i++) {
      cam.kickV[i] += (-CAM.KICK_K * cam.kick[i] - 2 * CAM.KICK_ZETA * kw * cam.kickV[i]) * dt;
      cam.kick[i] += cam.kickV[i] * dt;
    }
    // sprinting widens the view; strafing leans it
    const fast = this.onGround && speed > PLAYER.walk * 1.12 ? 1 : 0;
    cam.fov += (fast * CAM.SPRINT_FOV * m - cam.fov) * Math.min(1, dt * 4);
    cam.punch *= Math.exp(-dt * 5);
    const side = this.vel.x * Math.cos(this.yaw) - this.vel.z * Math.sin(this.yaw);
    cam.roll += (-(side / PLAYER.sprint) * CAM.ROLL * m - cam.roll) * Math.min(1, dt * 6);

    const b = cam.bob * m;
    const bobY = -Math.cos(2 * cam.phase) * CAM.BOB_Y * b;
    const bobX = Math.sin(cam.phase) * CAM.BOB_X * b;
    const bobPitch = -Math.cos(2 * cam.phase) * CAM.BOB_PITCH * b;
    // shake: smooth noise, its size the square of how much is left (this.shake s)
    let sp = 0,
      sy = 0,
      sr = 0,
      sh = 0;
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt);
      const q = Math.min(1, this.shake / 0.3);
      const a = q * q * lerp(CAM.CALM, 1, m);
      const t = this.time;
      sp = a * CAM.SHAKE_PITCH * (Math.sin(t * 23) * 0.6 + Math.sin(t * 41 + 1.7) * 0.4);
      sy = a * CAM.SHAKE_YAW * (Math.sin(t * 27 + 0.6) * 0.6 + Math.sin(t * 47 + 2.3) * 0.4);
      sr = a * CAM.SHAKE_ROLL * (Math.sin(t * 19 + 2.9) * 0.6 + Math.sin(t * 35 + 0.4) * 0.4);
      sh = a * CAM.SHAKE_Y * Math.sin(t * 31 + 1.1);
    }
    const cy = Math.cos(this.yaw);
    const syaw = Math.sin(this.yaw);
    this.camera.position.set(this.pos.x + cy * bobX, this.pos.y + eye + bobY + cam.land + sh, this.pos.z - syaw * bobX);
    this.camera.rotation.set(
      this.pitch + bobPitch + cam.land * 0.3 + cam.kick[0] + sp,
      this.yaw + cam.kick[1] + sy,
      ease(this.downT) * 0.7 + cam.roll + cam.kick[2] + sr,
    );
    this.hold?.view(this.camera, this.pos, this.yaw, m);
    this.palm?.view(this.camera, m);
    const fov = this.baseFov + cam.fov + cam.punch * lerp(CAM.CALM, 1, m);
    if (Math.abs(fov - cam.fovSet) > 0.02) {
      cam.fovSet = fov;
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
  }

  // ---------- Other players (co-op) ----------

  // Other players: a body, a head, a bottle that follows their aim, and a name
  updateRemotePlayers(view, roster, dt) {
    const net = this.net;
    // (a cutscene: no names, no silhouettes, and nobody standing in the shot)
    this.bossFight = view['d:0']?.st === 'franken';
    this.church = view['d:0']?.st === 'bride';
    this.noSides = this.church || view['d:0']?.st === 'chem'; // (the bar too: there's only who's had it)
    this.blowing = view['d:0']?.br?.bl === 0;
    const br0 = view['d:0']?.br;
    this.floating = br0?.bl !== undefined;
    this.sucked = br0?.bl === undefined ? 0 : Math.min(1, br0.t / Math.max(0.1, 0.8 * (br0.t + br0.bl)));
    const [mine, act] = [inBelly(this.watch?.pos ?? this.pos), view['d:0']?.br?.a];
    const filming = this.cutT !== undefined && this.cutOut === undefined;
    // (she's got you, and she's had you before? Then you see it from outside, and you're in it: until everybody's back)
    const me = net.myId;
    const ending = !this.obs && (BRIDE_ACTS[act] === 'fall' || view['d:0']?.st === 'spill'); // (you're in this one, with everybody else)
    this.again = !this.obs && ((BRIDE_ACTS[act] === 'vortex' && Boolean(this.combat?.mk) && br0.fl.some((f) => f[0] === me)) || (BRIDE_ACTS[act] === 'ray' && br0.tw === me));
    for (const [id, avatar] of this.remote) {
      if (!view[id] || (id === me && !this.again && !this.watch && !ending)) {
        this.removeAvatar(avatar);
        this.remote.delete(id);
      }
    }
    for (const [id, e] of Object.entries(view)) {
      if ((id === me && !this.again && !this.watch && !ending) || id.includes(':')) continue; // (combat, horde, events)
      const info = roster[id];
      let avatar = this.remote.get(id);
      const char = guestRole(info?.char) ?? 'groom';
      if (avatar && avatar.char !== char) {
        // (they picked someone else: rebuilt below)
        this.removeAvatar(avatar);
        this.remote.delete(id);
        avatar = null;
      }
      if (!avatar) {
        avatar = this.createAvatar(char);
        avatar.group.position.set(e.x, e.y, e.z);
        if (id === me && this.watch) avatar.down = 1; // (you've been lying there a while)
        this.remote.set(id, avatar);
      }
      this.setAvatarName(avatar, info?.name ?? '…');
      // (everyone's on one team: names and silhouettes show through walls)
      const ally = true;
      avatar.label.material.color.set(TEAM_COLOR);
      if (ally && !avatar.echo && avatar.figure) avatar.echo = this.addEcho(avatar);
      for (const echo of avatar.echo ?? []) {
        echo.visible = ally && !filming && !this.obs && !this.watch; // (the TV's camera has them in plain sight)
        echo.material.color.copy(avatar.label.material.color);
      }
      avatar.label.material.depthTest = !ally;
      avatar.label.renderOrder = ally ? 12 : 0;
      const apart = this.church && !this.obs && inBelly(e) !== mine; // (inside her, or out: never mind the wall)
      if (apart) for (const echo of avatar.echo ?? []) echo.visible = false;
      avatar.label.visible = !apart && !filming && (ally || Math.hypot(e.x - this.pos.x, e.z - this.pos.z) < 14);
      if (id === br0?.tw || id === me) avatar.label.visible = false;
      avatar.group.visible = id !== br0?.tw && !(filming && this.cutAt && this.inShot(e, this.cutAt.x, this.cutAt.z, this.cutFrom ?? 0));

      // The host sees others at its 30 Hz tick; glide between updates
      const k = 1 - Math.exp(-20 * dt);
      const px = avatar.group.position.x;
      const pz = avatar.group.position.z;
      avatar.group.position.lerp(_v.set(e.x, e.y, e.z), k);
      avatar.group.rotation.y = e.yaw ?? 0;
      avatar.aim.rotation.x = e.pitch ?? 0;
      // their figure, posed for what they're doing (its speed, and whether
      // they're moving against where they face: -sin yaw, -cos yaw)
      const speed = Math.hypot(avatar.group.position.x - px, avatar.group.position.z - pz) / Math.max(dt, 1e-3);
      avatar.speed = lerp(avatar.speed, speed, k);
      const mx = avatar.group.position.x - px;
      const mz = avatar.group.position.z - pz;
      avatar.back = lerp(
        avatar.back ?? 0,
        mx * Math.sin(avatar.group.rotation.y) + mz * Math.cos(avatar.group.rotation.y) > 0.3 * Math.hypot(mx, mz) ? 1 : 0,
        k,
      );
      avatar.body.visible = !view['c:'+id]?.cloak;
      showShield(avatar, view['c:' + id]?.shield ?? 0, this.time);
      this.poseAvatar(avatar, e, view[`c:${id}`], dt);
    }
  }

  // A teammate's silhouette through walls: each of their skinned meshes again,
  // tinted, its back faces drawn only where something nearer hides them
  // (GreaterDepth). Their own body is nearer than their own back faces too, so
  // on its own that showed their far side through them. So everything of
  // theirs marks the stencil with their number as it's drawn, and the echo
  // skips those pixels: it shows behind walls and scenery (and other
  // teammates), never through themselves. (The echo is transparent, so it's
  // drawn after all of the opaque body.)
  addEcho(avatar) {
    const ref = (this.echoRef = ((this.echoRef ?? 0) % 255) + 1);
    const skins = [];
    avatar.model.traverse((o) => {
      if (![o.material].flat()[0]?.isMaterial) return; // (whittle.js has a number there, on what isn't drawn)
      if (o.isSkinnedMesh) skins.push(o);
      else {
        // (a prop's material is shared by everyone's copy: give theirs its own)
        const mats = [o.material].flat().map((m) => {
          const c = m.clone();
          c.onBeforeCompile = m.onBeforeCompile;
          c.customProgramCacheKey = m.customProgramCacheKey;
          (avatar.echoMats ??= []).push(c);
          return c;
        });
        o.material = Array.isArray(o.material) ? mats : mats[0];
      }
      for (const m of [o.material].flat()) {
        Object.assign(m, { stencilWrite: true, stencilRef: ref, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp });
      }
    });
    if (!skins.length) return [];
    const mat = new THREE.MeshBasicMaterial({
      side: THREE.BackSide,
      depthFunc: THREE.GreaterDepth,
      depthWrite: false,
      transparent: true,
      opacity: 0.19,
      fog: false,
      stencilWrite: true, // (turns the stencil test on; writes nothing)
      stencilWriteMask: 0,
      stencilRef: ref,
      stencilFunc: THREE.NotEqualStencilFunc,
    });
    return skins.map((skin) => {
      // reusing the live skeleton
      const echo = skin.clone(false);
      echo.material = mat;
      echo.skeleton = skin.skeleton;
      echo.renderOrder = 6;
      skin.parent.add(echo);
      return echo;
    });
  }

  // Another player's body: the wedding party character they picked (the
  // Wedding Roster figure, cast.js), turned to face -Z as the game's figures
  // do. (If its model didn't load, nobody is drawn there, only their name.)
  createAvatar(char, scene = this.scene, make = (o) => this.lambert(o)) {
    const group = new THREE.Group();
    const body = new THREE.Group();
    const id = PLAYER_IDS.includes(char) ? char : 'groom';
    const a = castModel(id);
    const figure = a ? new CastFigure(a, make) : null;
    const model = figure ? figure.root : new THREE.Group();
    if(figure)outfit(figure,id);
    model.rotation.y = Math.PI;
    body.add(model);
    // (pitches with their aim: kept for the snapshot's pitch, nothing hangs on it now)
    const aim = new THREE.Group();
    aim.position.y = 1.4;
    group.add(body, aim);
    scene.add(group);
    return { group, body, model, figure, aim, char, label: null, name: '', speed: 0, hurt: 0, down: 0, hp: null };
  }

  poseAvatar(av, e, c, dt) {
    if (av.figure) this.poseCastAvatar(av, e, c, dt);
    if (c?.mus && !av.mustard) {
      av.mustard = this.squeezy();
      // (in their fist: a figure's bones are in its model's units)
      const hand = av.figure?.root.getObjectByName('HandR') ?? av.figure?.root.getObjectByName('Hand.R');
      if (hand) {
        hand.updateWorldMatrix(true, false);
        av.mustard.scale.setScalar(1.6 / hand.getWorldScale(new THREE.Vector3()).x);
        hand.add(av.mustard);
      } else {
        av.mustard.scale.setScalar(1.6);
        av.mustard.position.set(0.38, 1.15, -0.4);
        av.group.add(av.mustard);
      }
    }
    if (av.mustard) av.mustard.visible = Boolean(c?.mus);
    // Sauced: tomato sauce splashed all over them, so everyone can see it
    // (once the cart's burst has hit them: cartBlows)
    const sauce = av.cleanTill > this.time ? 0 : (c?.sauce ?? 0);
    if (av.figure && sauce !== (av.sauce ?? 0)) {
      av.sauce = sauce;
      sauceFigure(av.figure.root, av.sauce, av.char);
    }
    // (been in the bride? Covered in flux, and there's no getting it off: his, Dec 26)
    const flux = Boolean(c?.mk && this.church) && !sauce;
    if (av.figure && flux !== Boolean(av.flux)) (av.flux = flux), sauceFigure(av.figure.root, flux, av.char, 'flux');
    // (and its field lines, round and round them, till they aren't marked any more: his too)
    if (flux || av.lines) (av.lines ??= new FluxLines(av.group)).update(flux, this.time, (av.char?.length ?? 0) * 1.7);
    // (and level 2, from when the front doors shut: whose side they're on)
    this.showStatus(av, sauce ? 'tomato' : this.bossFight ? 'clean' : c?.mk && !(c.mu && this.church) ? 'magnet' : this.noSides && !c?.mu ? null : c?.sd !== undefined ? SIDES[c.sd][0] + (c.mu ? 'Mut' : '') : null);
  }

  // A Wedding Roster teammate (cast.js CastFigure): idle, walk and run by
  // their speed, each move's clip (CAST_MOVES) played once when it starts,
  // fast enough to fit the move (at most 2.5×), the Father of the Bride's block held
  // up while they block, a heavy's wind-up held at its swing's start. The
  // figure steps in stiff 24 fps frames. With no clips for them: struggling in
  // a lasso shakes the body, a hit tips it back, and down lays it on its back.
  poseCastAvatar(av, e, c, dt) {
    const F = av.figure;
    const moves = av.char === 'mother' ? dressMother(av, c?.rage ?? 0, dt) : CAST_MOVES[av.char] ?? CAST_MOVES.groom;
    F.locomote(av.speed, av.back > 0.5);
    let shake = 0;
    if (av.toss) {
      av.toss = false;
      if (moves.light && F.has(moves.light)) F.play(moves.light, 1.6);
    }
    if (c) {
      const name = MOVE_NAMES[c.act] ?? '';
      const clip = av.char === 'groom' && c.act === POP ? 'CorkSpray' : name && moves[name];
      const started = name && (c.act !== av.act || c.actT < (av.actT ?? 0));
      // A reel throw uses the waist-level camera, even just after a snapshot.
      if (started && av.char === 'photo' && c.act === POP && F.move) {
        F.move.action.stop();
        F.move = null;
      }
      if (clip && started && F.has(clip)) {
        const len = F.a.clips.get(clip).duration;
        const time = c.act === POP ? ATTACKS.pop.time : ATTACKS[name]?.time ?? 0.6;
        F.play(clip, Math.min(2.5, Math.max(1, len / Math.max(time, 0.6 * len))));
      } else if (!c.act && c.ch > 0 && moves.heavy && F.has(moves.heavy)) {
        F.play(moves.heavy, 1, F.a.clips.get(moves.heavy).duration * 0.25);
      } else if (!c.act && c.blk && moves.block && F.has(moves.block[0])) {
        F.play(moves.block[0], 1, moves.block[1]);
      }
      if (!c.blk && moves.block) F.release(moves.block[0]);
      if (!c.ch && moves.heavy && F.move?.name === moves.heavy && F.move.hold !== null && !c.act) F.release(moves.heavy);
      av.act = c.act;
      av.actT = c.actT;
      if (c.held) shake = Math.sin(this.time * 9) * 0.15;
      if (av.hp !== null && c.hp < av.hp) av.hurt = 1;
      av.hp = c.hp;
      av.down = lerp(av.down, c.down || c.kd ? 1 : 0, 1 - Math.exp(-8 * dt));
    }
    av.hurt = Math.max(0, av.hurt - dt * 4);
    // (hanging on to a pew: their feet are off the floor, and pointing at her)
    av.hang = lerp(av.hang ?? 0, c?.gr && this.blowing ? 1 : 0, 1 - Math.exp(-7 * dt));
    if (av.hang > 0.02) av.group.rotation.y = Math.PI + 0.12 * Math.sin(this.time * 5 + av.group.position.x);
    if (c?.ar) av.group.rotation.y += this.time * 6;
    av.body.rotation.set(-0.25 * av.hurt - 1.45 * av.down - av.hang * (1.3 + 0.1 * Math.sin(this.time * 13 + av.group.position.x)) - (c?.ar ? this.time * 5 : 0), 0, shake);
    av.body.position.y = 0.18 * av.down + 0.95 * av.hang;
    // the clips in stiff steps
    av.castT = (av.castT ?? 0) + dt;
    if (!av.posed || av.castT >= 1 / CAST_FPS) {
      F.update(av.castT);
      animateGuest(F, av.char, c);
      av.posed = true;
      av.castT = 0;
    }
  }

  // The icon over their name: part of the name tag, so it's seen when that is
  showStatus(av, name) {
    if (av.status === name || !av.label) return;
    av.status = name;
    av.icon?.material.dispose();
    av.icon?.removeFromParent();
    av.icon = null;
    if (!name) return;
    av.icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: statusIcon(name), depthWrite: false, depthTest: false, fog: false }));
    av.icon.layers.set(NAME_LAYER);
    const big = isPicture(name) ? PORTRAIT : ICON;
    av.icon.scale.set(big, big, 1); // (of the tag's own size)
    // standing on the name; on the TV, where the tags pile up, beside it
    if (this.obs) av.icon.center.set(0.5 + (av.label.userData.half + big * 0.5) / big, 0.5);
    else av.icon.center.set(0.5, -0.09 / big);
    av.icon.renderOrder = 13;
    av.label.add(av.icon);
  }

  setAvatarName(avatar, name) {
    if (avatar.name === name) return;
    avatar.name = name;
    if (avatar.label) {
      avatar.group.remove(avatar.label);
      avatar.label.material.dispose();
    }
    // (never drawn: it's where the text goes, and how big. nametags.js)
    measure.font = 'bold 80px Rajdhani, system-ui, sans-serif';
    const half = (measure.measureText(name).width / 2 + 8) / 512; // (how far it reaches either side)
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ fog: false }));
    label.layers.set(NAME_LAYER);
    label.userData.half = half;
    label.scale.set(1.2, 1.2, 1);
    label.position.y = 2.4;
    avatar.label = label;
    avatar.status = null; // (the icon goes on the new tag)
    avatar.group.add(label);
  }

  removeAvatar(avatar) {
    avatar.lines?.dispose();
    this.scene.remove(avatar.group);
    // (a roster figure shares its model's geometry and textures: only its materials go)
    avatar.figure?.dispose();
    for (const m of avatar.echoMats ?? []) m.dispose();
    avatar.icon?.material.dispose();
    avatar.tag?.remove();
    if (avatar.label) {
      avatar.label.material.dispose();
    }
  }

  // ---------- Effects ----------

  addEffect(life, update, dispose) {
    this.effects.push({ age: 0, life, update, dispose });
  }

  updateEffects(dt) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      e.age += dt;
      const k = Math.min(e.age / e.life, 1);
      e.update(k, dt);
      if (k >= 1) {
        e.dispose();
        this.effects.splice(i, 1);
      }
    }
  }

  clearEffects() {
    for (const e of this.effects) e.dispose();
    this.effects.length = 0;
    this.chunks.length = 0;
  }

  tracer(from, to) {
    const geometry = new THREE.BufferGeometry().setFromPoints([from.clone(), to.clone()]);
    const material = new THREE.LineBasicMaterial({ color: 0xfff1b8, transparent: true, opacity: 0.9 });
    const line = new THREE.Line(geometry, material);
    this.scene.add(line);
    this.addEffect(
      0.12,
      (k) => {
        material.opacity = 0.9 * (1 - k);
      },
      () => {
        this.scene.remove(line);
        geometry.dispose();
        material.dispose();
      },
    );
  }
}

// A Sauced player's figure: its own textures, or those with sauce all over them
function sauceFigure(root, sauce, char, of) {
  root.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    for (const m of [o.material].flat()) {
      if (!m.map) continue;
      m.userData.clean ??= m.map;
      m.map = sauce ? saucedSkin(m.userData.clean, char, of) : m.userData.clean;
      // (flux shines, in the dark)
      if (of === 'flux' && m.emissive) (m.userData.dim ??= m.emissive.getHex()), m.emissive.setHex(sauce ? 0x4a1470 : m.userData.dim);
    }
  });
}
