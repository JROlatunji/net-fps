// The game's renderer and controls (three.js): the scene, the camera, the
// player's input, the Groom's first-person champagne bottle and cork gun,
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
import { BREAKER, CAB, COOLER, CRATES, FERRY_CART, GATE_NAMES, GROUNDS, MANHOLES, PICKS, PLAYER_START, ROOMS, ROUTES, SECTION_NAMES, STAGES } from './level1.js';
import { ALT_NAMES, TEST as LOADOUT } from './loadout.js';
import {
  AIMING, BRUISER, CHASING, CLIMBING, HOLDING, KINDS, LEAPING, PACKED, RECOVERING, SHAMBLING, STAGGERED, WINDING, createHorde, spawnHotdog,
} from './horde.js';
import { gateOn, setGates } from './geo.js';
import { Scenery } from './scenery.js';
import { LINES } from './grace.js';
import { WHY } from './drinks.js';
import { ATTACKS, BOTTLE, CORK, CORK_GUN, FIZZ, HEAVY, KIT, LIGHT, POP, PUSH, SHOT } from './combat.js';
import { Ps1, pixelTexture } from './ps1.js';
import * as models from './models.js';
import { Bot } from './bot.js';
import { HD } from './hdmodels.js';
import { PC } from './pcmodels.js';
import { CAST_FPS, CastCrowd, CastFigure, CastViewmodel, bakeClip, castModel, frameAt, groundSpeed, reachTime } from './cast.js';

const MAX_PITCH = Math.PI / 2 - 0.01;
const WEAPON_LAYER = 1; // drawn in a second pass so the bottle never clips into walls
const FOG = 0x1b2030; // midnight in Manhattan: blue-grey haze
// The air by section: [colour, near, far] (the subway close and stale, the
// harbour wide), and the block with the power out: darker, the moon doing
// more of the work so the horde still reads against the street
const AIR = [
  [FOG, 8, 58], [FOG, 8, 58], [FOG, 8, 58], [0x12161a, 5, 45], [0x1a2436, 10, 75], [0x1b2232, 9, 66],
];
const AIR_OUT = [0x111520, 6, 50];
const MOON = { on: 0.7, out: 1.15 };
const _airOut = new THREE.Color(AIR_OUT[0]);
const SKY = { on: 1.6, out: 1.25 };
const HITSTOP = 0.075; // s, on this player's screen only (the shared sim keeps going)
const MAX_DOGS = 256; // (of each kind)
const DOG_KINDS = 11; // Frank … the Chili Dogfather, and the practice dummy
const MAX_CHUNKS = 600;
const CONFETTI_COLORS = ['#f4efe4', '#f2c6cf', '#d9b547', '#7ad1e8', '#d94a7a'];
// The hotdog kinds drawn with the "Hotdog horde models 1" figures (by kind
// number, see horde.js KINDS) and, for one, its drawn height. Each has a rig
// of 13 bones and idle, walk, attack and death clips (hdmodels.js). The
// Mustard Sniper, Sizzle (neither spawned since Dec 19) and the dummy keep the old figures (models.js
// hotdogParts): the page has none for them.
const DOG_MODELS = {
  0: { id: 'frank' },
  1: { id: 'footlong' },
  2: { id: 'bruiser' },
  3: { id: 'corndog' },
  4: { id: 'lasso' },
  5: { id: 'wiener' },
  6: { id: 'bomber' },
  9: { id: 'dogfather', height: 3.8 },
};
// The Wedding Roster hotdogs (cast.js, Dec 19), drawn in place of the
// figures above wherever their model loaded. For each: its clips (walk,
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
  bruiser: { walk: 'Walk', attack: 'OverheadSlam', hit: 1.0, feet: FEET },
  corndog: { walk: 'Walk', attack: 'Thrust', hit: 0.5, clang: 'Block', feet: FEET },
  // winds up with its Windup loop; once it has someone, the CastReel from the
  // throw (0.708 s), out to the far end (1.667 s), then reeling in slowly
  lasso: { walk: 'Walk', attack: 'CastReel', wind: 'Windup', throw: 0.708, out: 1.667, reel: 2.708, feet: FEET },
  // the Leap's crouch fills its wind-up (takeoff at 0.292 s), the rest its pounce
  // (landing at 1.125 s), then it holds its pin
  wiener: { walk: 'Gallop', attack: 'Leap', hit: 0.292, land: 1.125, hold: 'Pin', feet: ['FrontPaw.L', 'FrontPaw.R', 'RearPaw.L', 'RearPaw.R'], quad: true },
  dogfather: { walk: 'Walk', attack: 'CaneSlam', hit: 1.125, windup: 0.8, summon: 'ShotCall', feet: FEET, height: 3.8 },
};
const CAST_MAX_RATE = 3; // a walk plays at most this fast; past it the feet slide
const LOOPED = new Set(['idle', 'walk', 'wind', 'hold']);
const _world = new THREE.Matrix4();
// What a teammate's Wedding Roster figure plays for each of the game's moves
// (combat.js: everyone has the same kit, so each character's closest clip).
// block: its clip and where to hold it while the block is up. A heavy's
// wind-up holds its swing's first frames.
const CAST_MOVES = {
  groom: { light: 'BottleSwing', heavy: 'BottleSwing', push: 'BottleSwing', cork: 'CorkShot' },
  bestman: { light: 'BottleSwing', heavy: 'BottleSwing', push: 'BottleSwing', cork: 'CorkShot' },
  manager: { light: 'ShieldBash', heavy: 'ShieldBash', push: 'ShieldBash', cork: 'DisapprovingGlare', block: ['Block', 0.667] },
  crasher: { light: 'BottleSwing', heavy: 'FlailStrike', push: 'FlailStrike', cork: 'SpinningFlail' },
  photo: { light: 'Snapshot', heavy: 'Burst', push: 'Flash', cork: 'Snapshot' },
  caterer: { light: 'TrayBash', heavy: 'TrayBash', push: 'TrayBash', cork: 'SoupThrow' },
  dj: { light: 'CableWhip', heavy: 'CableWhip', push: 'SpeakerPulse', cork: 'BassDrop' },
};
const MOVE_NAMES = ['', 'light', 'heavy', 'push', 'cork', 'cork', 'cork', 'cork', 'cork']; // (confetti, the bouquet toss, the Groom's pop and shot: its shot)
// The Groom's first-person arm (cast.js CastViewmodel, FirstPerson.glb): its
// clip and where to start it for each of his moves, played at `rate` so its
// moment lands on the sim's (combat.js ATTACKS at): the bottle's sweep
// (0.458 to 0.625 s into BottleAttack) on a light's or a heavy's hit, the cork
// leaving (0.583 s into CorkSpray) on the pop, the cork gun's shot (0.833 s
// into PopGun) on his shot. A heavy's wind-up holds BottleAttack where the
// heavy starts. Blocking raises the arm (no clip for it). It is drawn with its
// own camera, as its import notes ask: near plane 5 mm, 62° tall on 4:3 or
// wider, taller on a narrower screen.
const FP_MOVES = {
  [LIGHT]: { clip: 'BottleAttack', from: 0.3, rate: 2 },
  [HEAVY]: { clip: 'BottleAttack', from: 0.22, rate: 2 },
  [PUSH]: { clip: 'BottleAttack', from: 0.3, rate: 2 },
  [POP]: { clip: 'CorkSpray', from: 0, rate: 0.583 / ATTACKS.pop.at },
  [SHOT]: { clip: 'PopGun', from: 0, rate: 0.833 / ATTACKS.shot.at },
};
const FP_FOV = 62;
const FOAM_COLORS = ['#fbf4d8', '#f3e3a1', '#ffffff', '#e9cf78'];
const MAX_CORPSES = 40; // fallen hotdogs playing their death clip
const CORPSE_TIME = 2.2; // s: fall, lie there, sink away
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
const STEP_SOUND = { floorboards: 'wood', deck: 'wood', track: 'metal', roof: 'hard' };
const INDOORS = new Set(['floorboards', 'shopfloor']); // (a ceiling overhead: more echo)
// A walking hotdog's walk clip runs as fast as its feet need for the ground it
// really covers, so feet don't skate (docs/GAME.md, "The hero slides"): up to
// MAX_HZ leg cycles a second, past which its stride grows instead (up to
// MAX_STRIDE times, thighs swinging at most MAX_THIGH rad). Under STILL m/s it
// stands in its idle clip rather than walking on the spot, and walks again
// over MOVE m/s. A dog backing away walks its clip backwards. A dog jostled
// in a crowd keeps its step (forward, back or idle) for HOLD s, so its legs
// don't flicker between clips. The Wiener Dog
// (small, quick, on all fours) may scurry faster and reach further.
const GAIT = { MAX_HZ: 3, MAX_STRIDE: 3, MAX_THIGH: 0.9, STILL: 0.3, MOVE: 0.5, HOLD: 0.35 };
const GAIT_KIND = { wiener: { MAX_HZ: 4, MAX_THIGH: 1.05 } };
// Where in each attack clip the blow lands (a fraction of HD.LEN), read off
// the clips' keys: the Frank's second punch, the Foot-long's lunge, the
// Bruiser's slam, the Corn Dog's thrust. While winding up, the clip is paced
// so that moment meets the sim's hit (KINDS windup), then plays on at its own
// pace. (The specials time their own moves.)
const HIT_AT = { frank: 0.55, footlong: 0.5, bruiser: 0.72, corndog: 0.5 };
// A teammate's legs: strides paced to the ground they cover (feet planted, not
// skating), at most STEP_MAX rad/s of leg swing (about 2.2 strides a second),
// past which the thighs swing further (up to 1 rad). PC_HIP is the hip height
// of every wedding party figure (pcmodels.js). Backing up walks backwards.
const PC_HIP = 0.93;
const STEP_MAX = 14;

const _v = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _m2 = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3(1, 1, 1);
const _c = new THREE.Color();
const _muzzle = new THREE.Vector3();
const _end = new THREE.Vector3();

const _boneM = Array.from({ length: 13 }, () => new THREE.Matrix4());

// A rigged figure's clip for a horde state (and the clip it's in: a swing
// plays out through the recovery)
function dogClip(state, current) {
  switch (state) {
    case SHAMBLING:
    case CHASING:
    case CLIMBING:
      return 'walk';
    case WINDING:
    case LEAPING:
    case HOLDING:
      return 'attack';
    case RECOVERING:
      return current === 'attack' ? 'attack' : 'idle';
    default:
      return 'idle';
  }
}

// What a rigged figure's walk clip does to its feet, read off the clip itself:
// speed is the ground (m/s) its planted foot covers at clip rate 1 (hip height
// times the thighs' average swing speed), hz its leg cycles a second, thigh its
// widest thigh swing (rad). (Each clip's thighs swing as a sine.)
function walkGait(proto, size) {
  const bones = HD.NAMES.map(() => new THREE.Object3D());
  const dt = 1 / 240;
  let prev = null;
  let sum = 0;
  let n = 0;
  let thigh = 0;
  for (let s = 0; s <= 4 / dt; s++) {
    HD.pose(bones, 'walk', s * dt, proto);
    const a = bones[6].rotation.x;
    thigh = Math.max(thigh, Math.abs(a));
    if (prev !== null) {
      sum += Math.abs(a - prev) / dt;
      n++;
    }
    prev = a;
  }
  const swing = sum / n; // rad/s
  const caps = { ...GAIT, ...GAIT_KIND[proto.id] };
  return { speed: proto.joints[6].y * size * swing, hz: swing / (4 * (thigh || 1)), thigh, maxHz: caps.MAX_HZ, maxThigh: caps.MAX_THIGH };
}

// A baked geometry, split into one geometry per bone (by its skinIndex)
function splitByBone(geo) {
  const si = geo.attributes.skinIndex;
  const out = new Map();
  const names = ['position', 'normal', 'uv', 'color'].filter((n) => geo.attributes[n]);
  const lists = new Map();
  for (let v = 0; v < si.count; v += 3) {
    const b = si.getX(v);
    if (!lists.has(b)) lists.set(b, []);
    lists.get(b).push(v);
  }
  for (const [b, starts] of lists) {
    const g = new THREE.BufferGeometry();
    for (const n of names) {
      const a = geo.attributes[n];
      const arr = new Float32Array(starts.length * 3 * a.itemSize);
      let o = 0;
      for (const v of starts) for (let k = 0; k < 3; k++) for (let c = 0; c < a.itemSize; c++) arr[o++] = a.getComponent(v + k, c);
      g.setAttribute(n, new THREE.BufferAttribute(arr, a.itemSize));
    }
    g.computeBoundingSphere();
    out.set(b, g);
  }
  return out;
}

const lerp = (a, b, t) => a + (b - a) * t;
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
const GUN_POSE = { p: [0.2, -0.2, -0.4], r: [0, 0, 0] };

export class Game {
  constructor(canvas, hud, sound) {
    this.hud = hud;
    this.sound = sound;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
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
    this.blocking = false; // right button held
    this.swapCount = 0; // R presses (sent as a counter: never lost or doubled)
    this.courageCount = 0; // C: Liquid Courage
    this.idoCount = 0; // Q: I Do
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

  // ---------- Public API ----------

  // net-fps's solo mode: a co-op host with nobody else in it (sim.js
  // localSession), on the same play path as co-op. opts: { name, bot, hordeTarget }
  startSolo(opts = {}) {
    this.startCoop(localSession({ name: opts.name, hordeTarget: opts.hordeTarget, startCp: opts.startCp ?? -1, seed: opts.seed, readable: opts.readable, char: opts.char }));
    this.readable = Boolean(opts.readable); // (the readable-horde test: wind-ups are heard)
    // (opts.bot may carry the weapon-pick test's pick and route: js/main.js)
    this.bot = opts.bot ? new Bot({ pick: opts.bot.pick, route: ROUTES[opts.bot.route] }) : null;
    this.hud.setMode((this.bot ? 'Solo · test bot' : 'Solo') + (this.readable ? ' · readable horde' : ''));
  }

  // A session (sim.js localSession, or net.js hostGame / joinGame) takes this
  // player's inputs and hands back the world.
  startCoop(session) {
    this.leaveSession();
    this.mode = 'play';
    this.net = session;
    this.stepAcc = 0;
    this.yaw = PLAYER_START.yaw ?? 0;
    this.pitch = 0;
    this.swapCount = this.courageCount = this.idoCount = this.skipCount = 0;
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
    }
    this.lastSeq = Math.max(0, ...(view['ev:0']?.l ?? []).map((e) => e.seq));
    this.combat = view[`c:${session.myId}`] ?? null;
    this.swings = this.combat?.swings ?? 0;
    this.dogs.clear();
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
    this.syncCamera();
    this.hud.setMode(session.solo ? 'Solo' : session.code ? `Co-op · Room ${session.code}` : 'Co-op');
    this.hud.setKills(session.teamKills());
    this.hud.setDown(false);
    this.hud.prompt(null);
  }

  leaveSession() {
    if (!this.net) return;
    this.net = null;
    this.bot = null;
    for (const avatar of this.remote.values()) this.removeAvatar(avatar);
    this.remote.clear();
  }

  toMenu() {
    this.setActive(false);
    this.leaveSession();
    this.mode = 'attract';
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

  applySettings({ sensitivity, fov, volume, dither = true, wobble = true, motion = 100 }) {
    this.sensitivity = 0.0022 * sensitivity;
    this.motion = clamp01(motion / 100);
    this.baseFov = fov;
    this.camera.fov = fov;
    this.camera.updateProjectionMatrix();
    this.sound.setVolume(volume / 100);
    this.ps1.dither = dither;
    this.ps1.warp = wobble;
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
      new THREE.MeshBasicMaterial({ color: 0xfff0c0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }),
    );
    this.ring.rotation.x = -Math.PI / 2;
    this.ring.visible = false;
    this.ring.userData.t = 0;
    this.scene.add(this.ring);
  }

  buildMap() {
    // Level 1: every box by its kind, the floors, lamps, the cart, hazards... (scenery.js)
    this.scenery = new Scenery(this);
    // Manholes on the block
    const manhole = this.lambert({ map: models.manholeTexture() });
    for (const m of MANHOLES) {
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.55, 10), manhole);
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(m.x, 0.012, m.z);
      this.scene.add(disc);
    }
    // The Empire State Building on the skyline, past the fog (it's always there)
    this.buildSkyline();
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
    const patch = (m) => this.ps1.patch(m);
    this.dogKinds = Array.from({ length: DOG_KINDS }, (_, kind) => {
      // (the rarer kinds need fewer slots)
      // (Franks and Bruisers, a quarter of the horde since Dec 19, need the most)
      const n = kind === 0 || kind === BRUISER ? MAX_DOGS : kind === 10 ? 8 : 48;
      const style = DOG_MODELS[kind];
      const cast = style && CAST_DOGS[style.id] && castModel(style.id);
      if (cast) return this.castKind(kind, CAST_DOGS[style.id], cast, n);
      if (style) {
        // one instanced mesh per material and bone: each bone moves rigidly,
        // so a dog's pose is a matrix per bone (see drawRigged)
        const proto = HD.proto(style.id);
        const height = proto.box.max.y - proto.box.min.y;
        const meshes = [];
        for (const { geo, m } of proto.parts) {
          if (!m.userData.ps1) {
            m.userData.ps1 = true;
            patch(m);
          }
          splitByBone(geo).forEach((g, bone) => meshes.push({ bone, mesh: make(g, m, n) }));
        }
        const bones = HD.NAMES.map(() => new THREE.Object3D());
        bones.forEach((b, i) => {
          const j = HD.PARENT[i];
          b.position.copy(proto.joints[i]);
          if (j >= 0) {
            b.position.sub(proto.joints[j]);
            bones[j].add(b);
          }
        });
        const unbind = proto.joints.map((v) => new THREE.Matrix4().makeTranslation(-v.x, -v.y, -v.z));
        const shadow = KINDS[kind] ? KINDS[kind].radius / 0.32 : 1;
        const size = style.height ? style.height / height : proto.scaleTo ? proto.scaleTo / height : 1;
        return {
          rig: { proto, bones, unbind, meshes, size, gait: walkGait(proto, size) },
          scale: Math.min(2.5, shadow),
          max: n,
        };
      }
      const parts = models.hotdogParts(kind);
      return { body: make(parts.body, material, n), legs: make(parts.leg, material, n * 2), arms: make(parts.arms, material, n), scale: models.hotdogScale(kind), max: n };
    });
    HD.setMode(true); // the figures' textures and shading in their PS1 look
    this.corpses = []; // { kind, x, y, z, yaw, t, flash }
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
  castKind(kind, spec, a, n) {
    const crowd = new CastCrowd(a, n, (o) => this.lambert(o), this.scene);
    const clips = { idle: bakeClip(a, 'Idle') };
    for (const k of ['walk', 'attack', 'wind', 'hold', 'clang', 'summon']) if (spec[k]) clips[k] = bakeClip(a, spec[k]);
    const size = spec.height ? spec.height / a.height : 1;
    const walkSpeed = groundSpeed(clips.walk, spec.feet) * size;
    const hit = spec.hit ?? (spec.hands ? reachTime(clips.attack, spec.hands) : null);
    const shadow = KINDS[kind] ? KINDS[kind].radius / 0.32 : 1;
    return { cast: { crowd, spec, clips, size, walkSpeed, hit }, scale: Math.min(2.5, shadow), max: n };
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
      d.state = packed[n + 6];
      const ox = d.x;
      const oz = d.z;
      d.x = lerp(d.x, x, k);
      d.z = lerp(d.z, z, k);
      // its ground speed as drawn, smoothed (a jump of over 20 m/s is a respawn),
      // negative when it's moving backwards (it faces -sin yaw, -cos yaw)
      const mx = d.x - ox;
      const mz = d.z - oz;
      const back = mx * Math.sin(d.yaw) + mz * Math.cos(d.yaw) > 0.3 * Math.hypot(mx, mz);
      const v = (back ? -1 : 1) * Math.hypot(mx, mz) / Math.max(dt, 1e-3);
      d.gs = Math.abs(v) > 20 ? 0 : (d.gs ?? 0) + (v - (d.gs ?? 0)) * (1 - Math.exp(-10 * dt));
      d.y = lerp(d.y, y, k);
      d.yaw += Math.atan2(Math.sin(yaw - d.yaw), Math.cos(yaw - d.yaw)) * k;
      d.seen = stamp;
    }
    for (const [id, d] of this.dogs) if (d.seen !== stamp) this.dogs.delete(id);
    this.drawHorde(dt);
  }

  drawHorde(dt) {
    const counts = new Array(DOG_KINDS).fill(0);
    const t = Math.floor(this.time * ANIM_FPS) / ANIM_FPS; // stiff PS1 animation steps
    let shadows = 0;
    for (const [id, d] of this.dogs) {
      const kind = this.dogKinds[d.kind];
      if (!kind || counts[d.kind] >= kind.max) continue;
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
        case AIMING: // a sniper, rifle up
          arms = 1.5;
          lean = 0;
          break;
      }
      // the body: position, facing, lean and wobble
      _e.set(lean, d.yaw, roll, 'YXZ');
      _q.setFromEuler(_e);
      d.flash = Math.max(0, d.flash - dt * 6);
      if (kind.cast) {
        this.drawCastDog(kind, i, id, d, dt, t, phase);
        if (d.state !== CLIMBING) shadows = this.dogShadow(shadows, kind, d.x, d.y, d.z);
        continue;
      }
      if (kind.rig) {
        // a rigged figure: its clip for what it's doing, then a matrix per bone
        let clip = dogClip(d.state, d.clip);
        let rate = 1;
        let stride = 1;
        if (clip === 'walk' && d.state !== CLIMBING) {
          // the clip's pace from the ground it covers (see GAIT); standing still, idle
          const g = kind.rig.gait;
          const gs = Math.abs(d.gs ?? 0);
          // the step direction holds until the dog moves the other way by MOVE m/s
          if (d.gs > GAIT.MOVE) d.dir = 1;
          else if (d.gs < -GAIT.MOVE) d.dir = -1;
          let mode = gs < (d.clip === 'walk' ? GAIT.STILL : GAIT.MOVE) ? 0 : (d.dir ?? 1);
          // and a dog jostled in a crowd keeps its step (walk, back, idle) for HOLD s
          d.held = (d.held ?? 0) + dt;
          if (d.mode !== undefined && mode !== d.mode && d.held < GAIT.HOLD) mode = d.mode;
          if (mode !== d.mode) d.held = 0;
          d.mode = mode;
          if (!mode) clip = 'idle';
          else {
            rate = gs / g.speed;
            const cap = g.maxHz / g.hz;
            if (rate > cap) {
              stride = Math.min(rate / cap, GAIT.MAX_STRIDE, Math.max(1, g.maxThigh / g.thigh));
              rate = cap;
            }
            if (mode < 0) rate = -rate; // backing off: the clip runs backwards
          }
        } else d.mode = undefined; // a fresh step when it walks again
        const pid = kind.rig.proto.id;
        if (clip === 'attack' && d.state === WINDING && HIT_AT[pid]) rate = (HIT_AT[pid] * HD.LEN[pid]) / KINDS[d.kind].windup;
        if (clip !== d.clip) {
          d.clip = clip;
          d.ct = clip === 'walk' ? (id * 0.37) % 1 : 0; // (a crowd doesn't walk in step)
        }
        d.ct = (d.ct ?? 0) + dt * rate;
        if (clip === 'attack' && d.state === RECOVERING && d.ct >= HD.LEN[pid]) d.clip = null; // swung: back to idle
        // only a stagger tips the whole figure: the clips do the rest
        const staggered = d.state === STAGGERED;
        this.drawRigged(kind, i, clip, d.ct, d.x, d.y, d.z, d.yaw, staggered ? -0.35 : 0, staggered ? Math.sin(t * 9 + phase) * 0.2 : 0, d.flash, stride);
        if (d.state !== CLIMBING) shadows = this.dogShadow(shadows, kind, d.x, d.y, d.z);
        continue;
      }
      _m.compose(_v.set(d.x, d.y, d.z), _q, _s.setScalar(kind.scale));
      kind.body.setMatrixAt(i, _m);
      // legs swing from the hips, arms from the shoulders
      for (const [side, swing] of [[1, legs], [-1, -legs]]) {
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
    // the fallen: their death clip, then they sink away
    for (let n = this.corpses.length - 1; n >= 0; n--) {
      const c = this.corpses[n];
      c.t += dt;
      c.flash = Math.max(0, c.flash - dt * 6);
      const kind = this.dogKinds[c.kind];
      if (c.t >= CORPSE_TIME || !(kind?.rig || kind?.cast)) {
        this.corpses.splice(n, 1);
        continue;
      }
      if (counts[c.kind] >= kind.max) continue;
      const sink = Math.max(0, c.t - 1.6) * 1.6;
      if (kind.cast) {
        // (the roster has no death clips: it topples from its idle pose, a
        // wiener dog onto its side)
        const fall = Math.min(1, c.t / 0.45) ** 2;
        const quad = kind.cast.spec.quad;
        this.placeCast(kind, counts[c.kind]++, kind.cast.clips.idle, 0, c.x, c.y - sink + 0.12 * fall * kind.cast.size, c.z, c.yaw, quad ? 0 : -1.45 * fall, quad ? 1.4 * fall : 0, c.flash);
        if (sink === 0) shadows = this.dogShadow(shadows, kind, c.x, c.y, c.z);
        continue;
      }
      this.drawRigged(kind, counts[c.kind]++, 'death', c.t, c.x, c.y - sink, c.z, c.yaw, 0, 0, c.flash);
      if (sink === 0) shadows = this.dogShadow(shadows, kind, c.x, c.y, c.z);
    }
    this.dogKinds.forEach((kind, k) => {
      if (kind.cast) {
        kind.cast.crowd.finish(counts[k]);
        return;
      }
      if (kind.rig) {
        for (const { mesh } of kind.rig.meshes) {
          mesh.count = counts[k];
          mesh.visible = counts[k] > 0;
          mesh.instanceMatrix.needsUpdate = true;
          if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        }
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

  flashDog(id) {
    const d = this.dogs.get(id);
    if (d) d.flash = 1;
  }

  // One rigged hotdog into its kind's meshes at slot i: the clip's pose at
  // time ct (in stiff PS1 steps), its legs' swing times stride, placed, faced
  // (the figures face +Z, the game's -Z), tipped by lean and roll, and
  // flashed bright when hit
  drawRigged(kind, i, clip, ct, x, y, z, yaw, lean, roll, flash, stride = 1) {
    const { proto, bones, unbind, meshes, size } = kind.rig;
    let lt = Math.floor(ct * ANIM_FPS) / ANIM_FPS;
    if (proto.id === 'bomber' && clip === 'attack') lt = Math.min(lt, HD.LEN.bomber * 0.7); // swells; the sim does the bang
    HD.pose(bones, clip, lt, proto);
    if (stride !== 1) {
      // a longer stride: thighs (bones 6, 8) and knees (7, 9) swing further
      bones[6].rotation.x *= stride;
      bones[8].rotation.x *= stride;
      bones[7].rotation.x = Math.min(1.6, bones[7].rotation.x * stride);
      bones[9].rotation.x = Math.min(1.6, bones[9].rotation.x * stride);
      if (proto.quad) {
        // on all fours its arms (bones 2, 4) are its front legs
        bones[2].rotation.x *= stride;
        bones[4].rotation.x *= stride;
      }
    }
    bones[0].updateMatrixWorld(true);
    _e.set(lean, yaw + Math.PI, roll, 'YXZ');
    _m.compose(_v.set(x, y, z), _q.setFromEuler(_e), _s.setScalar(size));
    _s.setScalar(1);
    for (let b = 0; b < bones.length; b++) _boneM[b].multiplyMatrices(_m, bones[b].matrixWorld).multiply(unbind[b]);
    const f = 1 + flash * 3;
    _c.setRGB(f, f, f);
    for (const { bone, mesh } of meshes) {
      mesh.setMatrixAt(i, _boneM[bone]);
      mesh.setColorAt(i, _c);
    }
  }

  // A Wedding Roster hotdog: the clip for its state (paced to its feet when
  // walking, to the sim's blow when winding up), an event's clip over its idle
  // or walk (a shield's block, the boss calling for backup), then placed
  drawCastDog(kind, i, id, d, dt, t, phase) {
    const c = kind.cast;
    const s = c.spec;
    const st = d.state;
    let clip = 'idle';
    let rate = 1;
    if (st === SHAMBLING || st === CHASING || st === CLIMBING) clip = 'walk';
    else if (st === WINDING) clip = c.clips.wind ? 'wind' : 'attack';
    else if (st === LEAPING) clip = 'attack';
    else if (st === HOLDING) clip = c.clips.hold ? 'hold' : 'attack';
    else if (st === RECOVERING) clip = d.clip === 'attack' || d.clip === 'wind' || d.clip === 'hold' ? 'attack' : 'idle';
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
    } else d.mode = undefined;
    // the blow lands when the sim's does: the wind-up is paced to it, and a
    // wiener dog's pounce to its landing
    if (clip === 'attack' && c.hit && st === WINDING) rate = c.hit / (s.windup ?? KINDS[d.kind].windup);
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
      else if (clip === 'attack' && s.throw && st !== WINDING) d.ct = s.throw; // (after its Windup loop)
      else d.ct = 0;
    }
    // a lasso holding someone: out to its loop's far end, then reeling in slowly
    if (clip === 'attack' && st === HOLDING && s.out) rate = d.ct < s.out ? 1 : 0.25;
    d.ct = (d.ct ?? 0) + dt * rate;
    if (clip === 'attack' && st === HOLDING && s.reel) d.ct = Math.min(d.ct, s.reel);
    const b = c.clips[clip];
    if (clip === 'attack' && st === RECOVERING && d.ct >= b.len) d.clip = null; // swung: back to idle
    const staggered = st === STAGGERED;
    this.placeCast(kind, i, b, frameAt(b, d.ct, LOOPED.has(clip)), d.x, d.y, d.z, d.yaw, staggered ? -0.35 : 0, staggered ? Math.sin(t * 9 + phase) * 0.2 : 0, d.flash);
  }

  // A Wedding Roster hotdog into its kind's crowd at slot i: frame f of baked
  // clip b, placed, faced (the models face +Z, the game's figures -Z), tipped
  // by lean and roll, and flashed bright when hit
  placeCast(kind, i, b, f, x, y, z, yaw, lean, roll, flash) {
    const c = kind.cast;
    _e.set(lean, yaw + Math.PI, roll, 'YXZ');
    _world.compose(_v.set(x, y, z), _q.setFromEuler(_e), _s.setScalar(c.size));
    _s.setScalar(1);
    c.crowd.set(i, _world, b, f, flash);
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

  // A killed hotdog falls over where it died (the bomber just bursts)
  dropDog(e) {
    const kind = this.dogKinds[e.kind];
    if (!(kind?.rig || kind?.cast) || kind.rig?.proto.id === 'bomber') return;
    const d = this.dogs.get(e.id);
    if (this.corpses.length >= MAX_CORPSES) this.corpses.shift();
    this.corpses.push({ kind: e.kind, x: d?.x ?? e.x, y: d?.y ?? e.y ?? 0, z: d?.z ?? e.z, yaw: d?.yaw ?? Math.atan2(-e.dx || 0, -e.dz || 1), t: 0, flash: 1 });
    this.dogs.delete(e.id);
  }

  // The menu's backdrop: the street with a crowd standing in it
  buildAttract() {
    const h = createHorde();
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let n = 0; n < 45; n++) {
      const spot = { kind: 'end', x: (rand() * 2 - 1) * 3.5, z: -30 + rand() * 50, spread: 0 };
      spawnHotdog(h, rand() < 1 / 16 ? BRUISER : 0, spot, false, rand);
    }
    for (let i = 0; i < h.used; i++) h.state[i] = rand() < 0.5 ? SHAMBLING : CHASING;
    this.attractHorde = h;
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
    this.foamFrom = this.chunkColors.length; // (and the Groom's champagne spray's)
    this.chunkColors.push(...FOAM_COLORS.map((c) => new THREE.Color(c)));
  }

  // A burst of chunks at a point, thrown away from (dx, dz)
  burstChunks(x, y, z, dx, dz, count, speed) {
    for (let n = 0; n < count; n++) {
      if (this.chunks.length >= MAX_CHUNKS) this.chunks.shift();
      this.chunks.push({
        x, y: y + 0.4 + Math.random() * 1.1, z,
        vx: dx * speed * (0.4 + Math.random()) + (Math.random() - 0.5) * 3,
        vy: 2 + Math.random() * 4,
        vz: dz * speed * (0.4 + Math.random()) + (Math.random() - 0.5) * 3,
        life: 1.6 + Math.random() * 0.8,
        spin: Math.random() * 6,
        size: 0.7 + Math.random() * 1.4,
        color: Math.floor(Math.random() * this.chunkColors.length),
      });
    }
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
        x: x + fx * 0.5, y, z: z + fz * 0.5,
        vx: -Math.sin(a) * v, vy: Math.random() * 3, vz: -Math.cos(a) * v,
        life: 1.2 + Math.random() * 1.2, spin: 4 + Math.random() * 8, size: 0.5 + Math.random() * 0.6, g: 3,
        color: this.confettiFrom + Math.floor(Math.random() * CONFETTI_COLORS.length),
      });
    }
  }

  // The Groom's cork pop: champagne sprays out along the view in a cone
  // (combat.js FIZZ), more with more bubbles
  burstFoam(x, y, z, yaw, pitch, fizz) {
    const n = 20 + fizz * 6;
    for (let k = 0; k < n; k++) {
      if (this.chunks.length >= MAX_CHUNKS) this.chunks.shift();
      const a = yaw + (Math.random() - 0.5) * FIZZ.half * 2;
      const up = pitch + (Math.random() - 0.4) * 0.5;
      const v = 6 + Math.random() * 10;
      this.chunks.push({
        x: x - Math.sin(yaw) * 0.4, y, z: z - Math.cos(yaw) * 0.4,
        vx: -Math.sin(a) * Math.cos(up) * v, vy: Math.sin(up) * v + 1, vz: -Math.cos(a) * Math.cos(up) * v,
        life: 0.5 + Math.random() * 0.5, spin: 6, size: 0.35 + Math.random() * 0.4, g: 3,
        color: this.foamFrom + Math.floor(Math.random() * FOAM_COLORS.length),
      });
    }
  }

  updateChunks(dt) {
    let n = 0;
    for (let i = this.chunks.length - 1; i >= 0; i--) {
      const c = this.chunks[i];
      c.life -= dt;
      if (c.g) { // (confetti flutters: air slows it)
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
      if (c.y < 0.045) {
        c.y = 0.045;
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
  // The picks (spinning slowly where you take them, by the cooler) and any bouquet in flight, each player's own
  updateProps(view, dt) {
    if (!this.pickMeshes) {
      const mat = this.lambert({ vertexColors: true });
      const geo = [null, models.confettiCannon(), models.bouquetHead()];
      this.pickMeshes = PICKS.map((k) => {
        const m = new THREE.Mesh(geo[k.alt], mat);
        m.position.set(k.x, k.y + 1.0, k.z);
        m.scale.setScalar(k.alt === 2 ? 2.2 : 1.8);
        this.scene.add(m);
        return m;
      });
      this.flying = new Map(); // player id -> the bouquet head mesh
      this.flyGeo = geo[2];
      this.flyMat = mat;
    }
    for (const m of this.pickMeshes) m.rotation.y += dt * 1.2;
    const seen = new Set();
    for (const [key, c] of Object.entries(view)) {
      if (!key.startsWith('c:') || !c?.bq) continue;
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
    for (const [key, m] of this.flying) if (!seen.has(key)) m.visible = false;
  }

  // ---------- The Groom's weapons, first person ----------

  buildWeapon() {
    const mat = this.lambert({ vertexColors: true });
    this.weapon = new THREE.Group(); // follows the camera
    this.bottle = new THREE.Mesh(models.bottleArm(), mat);
    const gun = models.corkGun();
    this.gun = new THREE.Group();
    this.gun.add(new THREE.Mesh(gun.gun, mat));
    this.cork = new THREE.Mesh(gun.cork, mat);
    this.gun.add(this.cork);
    this.muzzle = new THREE.Object3D();
    this.muzzle.position.set(0, 0.03, -0.36);
    this.gun.add(this.muzzle);
    this.sleeve = new THREE.Mesh(models.suitSleeve(), mat);
    // the test's props (js/loadout.js): in the cork gun's hand once picked
    this.props = [null, new THREE.Mesh(models.confettiCannon(), mat), new THREE.Mesh(models.bouquet(), mat)];
    this.props[1].visible = this.props[2].visible = false;
    this.weapon.add(this.bottle, this.gun, this.sleeve, this.props[1], this.props[2]);

    // Every swing shows, hit or miss: a swoosh arc in front of the camera
    this.swoosh = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.6, 14, 1, 0, Math.PI * 0.6),
      new THREE.MeshBasicMaterial({ color: 0xfff6d8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }),
    );
    this.swoosh.visible = false;
    this.weapon.add(this.swoosh);
    this.swooshT = 0;

    // Cork gun's pop
    this.flash = new THREE.Mesh(
      new THREE.PlaneGeometry(0.16, 0.16),
      new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
    );
    this.flash.position.copy(this.muzzle.position);
    this.flash.visible = false;
    this.gun.add(this.flash);
    this.flashT = 0;

    // the Groom's own arm, bottle and cork gun, where it loaded (FP_MOVES)
    const fpModel = castModel('firstperson');
    this.fp = fpModel ? new CastViewmodel(fpModel, (o) => this.lambert(o)) : null;
    if (this.fp) {
      this.fpHolder = new THREE.Group();
      this.fpHolder.add(this.fp.root);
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
  }

  // The bottle's pose from this player's combat state (c:<id>)
  updateWeapon(c, dt) {
    const groomView = Boolean(this.fp && c.groom && c.w !== CORK_GUN);
    if (this.fp) this.fpHolder.visible = groomView;
    this.fpOn = groomView;
    if (groomView) {
      this.bottle.visible = this.gun.visible = this.sleeve.visible = false;
      this.props[1].visible = this.props[2].visible = false;
      this.updateGroomView(c, dt);
      return;
    }
    this.sleeve.visible = true;
    const gunOut = c.w === CORK_GUN;
    const alt = c.alt ?? 0; // (a picked prop takes the cork gun's place)
    // swapping: the outgoing weapon drops away, the new one comes up
    const swap = c.sw / (KIT.swap * 1000);
    this.bottle.visible = !gunOut;
    this.gun.visible = gunOut && alt === 0;
    this.cork.visible = gunOut && c.corks > 0;
    this.props[1].visible = gunOut && alt === 1;
    this.props[2].visible = gunOut && alt === 2 && !c.bq; // (thrown: it's out there)

    let target = POSE.rest;
    let p = null; // a pose computed in place (a swing between two)
    const u = c.actT / 1000;
    if (c.down) target = POSE.down;
    else if (gunOut) target = GUN_POSE;
    else if (c.act === LIGHT) p = this.between(POSE.lightFrom, POSE.lightTo, clamp01(u / (ATTACKS.light.time * 0.55)));
    else if (c.act === HEAVY) p = this.between(POSE.heavyFrom, POSE.heavyTo, clamp01(u / (ATTACKS.heavy.time * 0.6)));
    else if (c.act === PUSH) p = this.between(POSE.block, POSE.push, Math.sin(clamp01(u / ATTACKS.push.time) * Math.PI));
    else if (c.blk) target = POSE.block;
    else if (c.ch > 0) p = this.between(POSE.rest, POSE.charge, clamp01(c.ch / (KIT.heavyCharge * 1000)));

    const want = p ?? { p: target.p, r: target.r };
    const k = p ? 1 : 1 - Math.exp(-dt * 16);
    this.handPos.lerp(_v.set(...want.p), k);
    this.handRot.lerp(_end.set(...want.r), k);

    const holder = gunOut ? (alt ? this.props[alt] : this.gun) : this.bottle;
    holder.position.copy(this.handPos);
    holder.position.y -= Math.sin(clamp01(swap) * Math.PI) * 0.35;
    // walk bob, in step with the head (syncCamera's stride), and the hand
    // lagging a little behind a turn of the view or a landing
    const cam = this.cam;
    holder.position.x += Math.sin(cam.phase) * 0.012 * cam.bob;
    holder.position.y -= (0.5 + 0.5 * Math.cos(2 * cam.phase)) * 0.012 * cam.bob;
    if (dt > 0) {
      const turnX = THREE.MathUtils.clamp(((this.yaw - cam.lastYaw) / dt) * 0.01, -0.05, 0.05) * this.motion;
      const turnY = THREE.MathUtils.clamp(((this.pitch - cam.lastPitch) / dt) * -0.01, -0.04, 0.04) * this.motion;
      const k = Math.min(1, dt * 10);
      cam.swayX += (turnX - cam.swayX) * k;
      cam.swayY += (turnY - cam.swayY) * k;
    }
    cam.lastYaw = this.yaw;
    cam.lastPitch = this.pitch;
    holder.position.x += cam.swayX;
    holder.position.y += cam.swayY + cam.landV * 0.012;
    holder.rotation.set(this.handRot.x, this.handRot.y, this.handRot.z);
    // the sleeve: from the shoulder to the wrist, wherever the hand went
    _v.copy(holder.position).add(_end.set(0, -0.02, 0.09).applyEuler(holder.rotation)).sub(SHOULDER);
    const reach = _v.length();
    this.sleeve.position.copy(SHOULDER);
    this.sleeve.quaternion.setFromUnitVectors(_s.set(0, 0, 1), _v.normalize());
    _s.set(1, 1, 1);
    this.sleeve.scale.set(1, 1, reach);

    // a new swing: swoosh (even if it hits nothing) and its sound
    if (c.swings > this.swings) {
      this.swings = c.swings;
      if (c.act === LIGHT || c.act === HEAVY || c.act === PUSH) this.startSwoosh(c.act);
    }
    if (this.swooshT > 0) {
      this.swooshT -= dt;
      this.swoosh.material.opacity = Math.max(0, this.swooshT / 0.12) * 0.35;
      this.swoosh.visible = this.swooshT > 0;
    }
    if (this.flashT > 0) {
      this.flashT -= dt;
      this.flash.visible = this.flashT > 0;
    }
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
      if (c.act === LIGHT || c.act === HEAVY || c.act === PUSH) this.startSwoosh(c.act);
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
    h.rotation.set(c.blk ? 0.25 : 0, 0, c.blk ? 0.5 : 0);
    const cam = this.cam;
    h.position.x += Math.sin(cam.phase) * 0.012 * cam.bob;
    h.position.y -= (0.5 + 0.5 * Math.cos(2 * cam.phase)) * 0.012 * cam.bob;
    if (dt > 0) {
      const turnX = THREE.MathUtils.clamp(((this.yaw - cam.lastYaw) / dt) * 0.01, -0.05, 0.05) * this.motion;
      const turnY = THREE.MathUtils.clamp(((this.pitch - cam.lastPitch) / dt) * -0.01, -0.04, 0.04) * this.motion;
      const k = Math.min(1, dt * 10);
      cam.swayX += (turnX - cam.swayX) * k;
      cam.swayY += (turnY - cam.swayY) * k;
    }
    cam.lastYaw = this.yaw;
    cam.lastPitch = this.pitch;
    h.position.x += cam.swayX * 0.5;
    h.position.y += (cam.swayY + cam.landV * 0.012) * 0.5;
    if (this.swooshT > 0) {
      this.swooshT -= dt;
      this.swoosh.material.opacity = Math.max(0, this.swooshT / 0.12) * 0.35;
      this.swoosh.visible = this.swooshT > 0;
    }
  }

  between(a, b, t) {
    const e = ease(t);
    return { p: a.p.map((v, i) => lerp(v, b.p[i], e)), r: a.r.map((v, i) => lerp(v, b.r[i], e)) };
  }

  startSwoosh(act) {
    this.swooshT = 0.12;
    this.swoosh.visible = true;
    this.swoosh.position.set(0, 0.02, -0.8);
    if (act === LIGHT) this.swoosh.rotation.set(0, 0, -2.2); // a diagonal slash
    else if (act === HEAVY) {
      this.swoosh.rotation.set(-1.25, 0, 1.2); // a wide flat arc
      this.swoosh.scale.set(1.5, 1.5, 1);
    } else this.swoosh.rotation.set(0, 0, -0.9);
    if (act !== HEAVY) this.swoosh.scale.set(1, 1, 1);
    this.sound.swoosh(act === HEAVY ? 1.3 : act === PUSH ? 0.8 : 1);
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
      if (e.code === 'KeyR' && !e.repeat) this.swapCount++;
      if (e.code === 'KeyC' && !e.repeat) this.courageCount++;
      if (e.code === 'KeyQ' && !e.repeat) this.idoCount++;
      if (e.code === 'Space') e.preventDefault();
    });
    document.addEventListener('keyup', (e) => this.keys.delete(e.code));
    document.addEventListener('mousedown', (e) => {
      if (!this.active) return;
      if (e.button === 0) this.mouseDown = true;
      if (e.button === 2) this.blocking = true;
    });
    document.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouseDown = false;
      if (e.button === 2) this.blocking = false;
    });
    document.addEventListener('mousemove', (e) => {
      if (!this.active) return;
      // Some browsers occasionally report huge spikes under pointer lock
      if (Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return;
      this.yaw -= e.movementX * this.sensitivity;
      this.pitch = THREE.MathUtils.clamp(this.pitch - e.movementY * this.sensitivity, -MAX_PITCH, MAX_PITCH);
    });
    document.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('blur', () => this.releaseInput());
  }

  releaseInput() {
    this.keys.clear();
    this.mouseDown = false;
    this.blocking = false;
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
    const atk = this.mouseDown || Boolean(held?.atk);
    // E (or Use) pressed (counted as sk too: the sim no longer uses it)
    const use = k.has('KeyE') || Boolean(held?.use);
    if (use && !this.usePrev) this.skipCount++;
    this.usePrev = use;
    const blk = this.blocking || Boolean(held?.blk);
    const melee = this.combat?.w !== CORK_GUN;
    // blocking or charging a heavy slows you (and stops sprinting)
    const slowed = melee && (blk || atk);
    this.sprinting = sprint && fwd > 0 && !slowed;
    return {
      f: fwd, s: side, yaw: this.yaw, pitch: this.pitch,
      sprint: this.sprinting, aim: slowed, jump: k.has('Space') || Boolean(held?.jump), dt,
      atk, blk, sw: this.swapCount, use, cg: this.courageCount, q: this.idoCount, sk: this.skipCount,
    };
  }

  // ---------- Loop ----------

  frame() {
    const now = performance.now();
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.time += dt;

    if (this.mode === 'attract') {
      const a = this.time * 0.04;
      this.camera.position.set(Math.sin(a) * 3, 3.2, 30 + Math.cos(a) * 4);
      this.camera.lookAt(0, 2.2, -10);
      this.updateAttract(dt);
      this.updateChunks(dt);
      this.scenery.update({ sec: 1, st: 'attract' }, dt, this.time, () => null, this.dogs, gateOn);
    } else if (this.net && (!this.net.solo || this.active)) {
      // Co-op keeps running while paused (the others are still playing); solo pauses
      this.updatePlay(dt);
    }
    const mid = performance.now();
    this.render();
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
    this.ps1.begin();
    this.camera.layers.set(0);
    r.render(this.scene, this.camera);
    if (this.mode === 'play') {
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
    this.ps1.end();
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h);
    this.ps1.resize(w, h);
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
      let input;
      if (this.bot) {
        const view = net.entities();
        if (!view[net.myId] || !view['d:0']) {
          net.input({ f: 0, s: 0, yaw: this.yaw, pitch: this.pitch, dt: STEP_DT });
          continue;
        }
        input = this.bot.input({ me: view[net.myId], c: view[`c:${net.myId}`], horde: view['h:0']?.a ?? [], d: view['d:0'], crates: view['ev:0']?.crates, id: net.myId }, STEP_DT);
        this.yaw = input.yaw;
        this.pitch = input.pitch;
      } else if (this.active) {
        input = this.sampleInput(STEP_DT);
      } else {
        input = {
          f: 0, s: 0, yaw: this.yaw, pitch: this.pitch, sprint: false, aim: false, jump: false, dt: STEP_DT,
          atk: false, blk: false, sw: this.swapCount, use: false, cg: this.courageCount, q: this.idoCount, sk: this.skipCount,
        };
      }
      net.input(input);
      if (!this.net) return; // (the input ended the game)
    }

    const view = net.entities();
    const d = view['d:0'];
    // a client keeps its gates in step with the host's, so prediction collides the same
    if (!net.isHost && d?.g) setGates(Object.fromEntries(GATE_NAMES.map((n, i) => [n, d.g[i]])));
    const me = view[net.myId];
    if (me) this.applyState(me); // predicted here, confirmed by the host
    const c = view[`c:${net.myId}`];
    if (c) this.combat = c;

    // hit-stop: this screen holds still for a moment on every hit
    const frozen = this.hitstop > 0;
    if (frozen) this.hitstop -= dt;
    if (!frozen) {
      this.updateHorde(view['h:0']?.a ?? [], dt);
      this.updateChunks(dt);
      this.updateEffects(dt);
    }
    this.handleEvents(view['ev:0']);
    this.updateRemotePlayers(view, net.roster(), dt);
    if (this.combat && !frozen) this.updateWeapon(this.combat, dt);
    this.updateProps(view, dt);
    this.director = d;
    this.scenery.update(d, dt, this.time, (id) => (id === net.myId ? this.pos : view[id]), this.dogs, gateOn);
    this.esbLights(d);
    this.updateAir(d, dt);
    this.updateEars(d);
    this.updateHud(view);
    this.syncCamera(dt);
  }

  // What happened in the world since the last frame: sounds, chunks, feedback
  handleEvents(ev) {
    if (!ev) return;
    const mine = (e) => e.p === this.net.myId || e.by === this.net.myId;
    for (const e of ev.l) {
      if (e.seq <= this.lastSeq) continue;
      this.lastSeq = e.seq;
      // where this event's sounds come from: yours are in your head
      if (this.sound.place) this.sound.place(mine(e) || e.x === undefined ? null : e.x, e.z);
      switch (e.k) {
        case 'windup': {
          // the readable-horde test: a hotdog close by winding up is heard,
          // from its side, louder when it's out of view
          const d = this.readable && this.dogs.get(e.id);
          if (!d) break;
          const dx = d.x - this.pos.x;
          const dz = d.z - this.pos.z;
          const dist = Math.hypot(dx, dz) || 1;
          if (dist > 4) break;
          const ahead = (dx * -Math.sin(this.yaw) + dz * -Math.cos(this.yaw)) / dist;
          const right = (dx * Math.cos(this.yaw) - dz * Math.sin(this.yaw)) / dist;
          this.sound.windup(right, ahead < 0.64 ? 1 : 0.5);
          break;
        }
        case 'hit':
          this.flashDog(e.id);
          this.burstChunks(e.x, e.y, e.z, e.dx, e.dz, e.cause === 'heavy' ? 4 : 2, 2);
          this.sound.thwack(e.cause === 'heavy' ? 1.3 : 1, mine(e) ? 1 : 0.4);
          if (mine(e)) {
            this.hud.hitmarker(false);
            this.hitstop = HITSTOP;
            if (e.cause === 'heavy') this.shake = Math.max(this.shake, 0.18);
          }
          break;
        case 'kill':
          this.dropDog(e);
          this.burstChunks(e.x, e.y, e.z, e.dx, e.dz, 14, e.cause === 'heavy' ? 5 : 3);
          this.sound.squelch(mine(e) ? 1 : 0.4);
          if (mine(e)) {
            this.hud.hitmarker(true);
            this.hitstop = HITSTOP;
            if (e.cause === 'heavy') this.shake = Math.max(this.shake, 0.22);
          }
          break;
        case 'swing':
          if (e.cause === 'push' && e.n) this.sound.push();
          break;
        case 'cork':
          if (mine(e)) {
            this.flashT = 0.05;
            this.flash.visible = true;
            this.kick(0.025, (Math.random() - 0.5) * 0.012, 0); // the cork's recoil
            if (this.fpOn) this.fp.joint('Muzzle', _muzzle) ?? this.muzzle.getWorldPosition(_muzzle);
            else this.muzzle.getWorldPosition(_muzzle);
            this.tracer(_muzzle, _end.set(e.x, e.y, e.z));
          }
          this.sound.cork(mine(e) ? 1 : 0.4);
          break;
        case 'block':
          if (mine(e)) {
            this.sound.block();
            this.shake = Math.max(this.shake, 0.05);
          }
          break;
        case 'guardbreak':
          if (mine(e)) this.sound.guardBreak();
          break;
        case 'hurt':
          if (mine(e)) {
            this.hud.hurt();
            this.sound.hurt();
            this.shake = Math.max(this.shake, 0.1);
          }
          break;
        case 'down':
          if (mine(e)) this.sound.down();
          break;
        case 'wipe':
          this.hud.setDown(true, this.net.solo ? 'Back to the checkpoint…' : 'Everyone is down. Back to the checkpoint…');
          break;
        case 'restart':
          this.hud.setDown(false);
          this.dogs.clear();
          this.chunks.length = 0;
          break;
        case 'rush':
          this.hud.alert(e.pack ? 'Horde incoming · Bruisers' : 'Horde incoming', 3);
          this.sound.horde();
          break;
        case 'refill':
          if (mine(e)) this.sound.refill();
          break;
        // --- the test's props (js/loadout.js) ---
        case 'confetti':
          this.burstConfetti(e.x, e.y, e.z, e.yaw);
          this.sound.cork(mine(e) ? 1.3 : 0.5);
          if (mine(e)) {
            this.shake = Math.max(this.shake, 0.08);
            this.kick(0.035, 0, 0);
          }
          break;
        case 'toss':
          this.sound.swoosh(mine(e) ? 0.9 : 0.4);
          break;
        case 'catch':
          if (mine(e)) this.sound.swoosh(0.6);
          break;

        // --- Milestone 2: the director's events ---
        case 'say': {
          const line = LINES[e.id];
          if (line) this.hud.say(line[0], line[1]);
          break;
        }
        case 'drink':
          if (e.p === '*' || e.p === this.net.myId) {
            this.hud.drink(e.kind, WHY[e.why] ?? e.why);
            this.sound.sfx('clink');
          }
          break;
        case 'title':
          this.hud.title(e.text);
          break;
        case 'stage':
          if (!e.restart && !e.quiet && STAGES[e.stage] && e.sec !== this.sec) this.hud.title(SECTION_NAMES[e.sec]);
          this.stage = e.stage;
          this.sec = e.sec;
          break;
        case 'checkpoint':
          this.hud.alert('Checkpoint', 2);
          this.sound.sfx('checkpoint');
          break;
        case 'cheers':
          this.sound.sfx('cheers');
          break;
        case 'peak':
          this.hud.alert('Horde incoming', 3);
          this.sound.horde();
          break;
        case 'special':
          this.hud.alert(KINDS[e.kind]?.name ?? 'Special', 2.5);
          this.sound.sfx('alarm');
          break;
        case 'cartshake':
          this.sound.sfx('clang', 0.5);
          break;
        case 'cartgreen':
          this.shake = Math.max(this.shake, 0.15);
          this.sound.sfx('alarm');
          break;
        case 'blackout':
          this.blackT = 0.8;
          this.shake = Math.max(this.shake, 0.2);
          this.sound.sfx('powerdown');
          this.sound.horde();
          this.sound.duck?.(0.1, 1.2);
          break;
        case 'safe':
          this.sound.sfx('clang', 0.8);
          break;
        case 'shockwave': {
          // the power's back: a flash, a ring out from the breaker, then the
          // street lamps come on in a wave from there (scenery.js) and the
          // Empire State after them
          const near = Math.hypot(e.x - this.pos.x, e.z - this.pos.z);
          this.shake = Math.max(this.shake, 0.3);
          this.sound.sfx('power');
          this.sound.sfx('boom', 0.6);
          this.cam.punch += near < 40 ? 6 : 2;
          this.screenFlash(1, 0.95, 0.8, 0.55, 0.7);
          this.flashAt(e.x, e.y + 1.5, e.z, 0xfff0c0, 220, 0.6);
          this.shockRing(e.x, e.y + 0.1, e.z);
          this.sound.duck?.(0.2, 0.8);
          for (const [x, z, delay] of this.scenery.powerOn(e.x, e.z, this.time)) this.sound.clunk?.(x, z, delay);
          this.esbOnAt = this.time + 1.6;
          break;
        }
        case 'burst':
        case 'boom':
          this.sound.sfx('boom', 0.7);
          if (e.x !== undefined) {
            this.flashAt(e.x, (e.y ?? 0) + 1, e.z, 0xffa040, 70, 0.3);
            if (Math.hypot(e.x - this.pos.x, e.z - this.pos.z) < 8) this.cam.punch += 2;
          }
          break;
        case 'honk':
          this.sound.sfx('honk', this.sound.place ? 1 : Math.max(0.15, 1 - Math.hypot(e.x - this.pos.x, e.z - this.pos.z) / 40));
          break;
        case 'taxihit':
          if (mine(e)) this.shake = Math.max(this.shake, 0.25);
          break;
        case 'train':
          this.sound.sfx('horn');
          break;
        case 'fail':
          this.hud.alert('Objective failed', 3);
          break;
        case 'cartdown':
          this.hud.alert('They ate the cart', 3);
          break;
        case 'cook':
          this.hud.alert('The cure is cooking', 2.5);
          break;
        case 'clang':
          this.castExtra(e.id, 'clang');
          this.sound.sfx('clang', mine(e) ? 1 : 0.4);
          break;
        case 'shielddown':
          this.sound.guardBreak();
          break;
        case 'aim':
          if (mine(e)) this.sound.sfx('alarm');
          break;
        case 'lasso':
          if (mine(e)) this.hud.alert('Lassoed · mash E', 2);
          break;
        case 'pin':
          if (mine(e)) this.hud.alert('Pinned · mash E', 2);
          break;
        case 'knocked':
          if (mine(e)) this.shake = Math.max(this.shake, 0.3);
          break;
        case 'slam':
          this.sound.sfx('slam');
          if (Math.hypot(e.x - this.pos.x, e.z - this.pos.z) < 12) {
            this.shake = Math.max(this.shake, 0.3);
            this.kick(-0.03, 0, (Math.random() - 0.5) * 0.03);
          }
          break;
        case 'torch':
          if (e.id !== undefined) this.sound.sfx('alarm');
          break;
        case 'summon':
          this.castExtra(e.id, 'summon');
          this.hud.alert('He called for backup', 2.5);
          this.sound.horde();
          break;
        case 'sizzles':
          this.hud.alert('Sizzles', 2.5);
          break;
        case 'heal':
          if (mine(e)) this.sound.refill();
          break;
        case 'courage':
          if (mine(e)) this.hud.alert('Liquid Courage', 1.5);
          break;
        case 'ido':
          this.shake = Math.max(this.shake, 0.3);
          this.sound.sfx('boom', 0.5);
          if (mine(e)) {
            this.cam.punch += 9;
            this.screenFlash(1, 1, 1, 0.35, 0.45);
            this.sound.duck?.(0.3, 0.5);
          }
          if (mine(e)) this.hud.alert('I Do', 1.5);
          break;
        case 'pop': {
          // the Groom's cork pop: a champagne spray, a kick and a bang
          this.burstFoam(e.x, e.y + 1.45, e.z, e.yaw, e.pitch ?? 0, e.fizz);
          this.sound.cork(mine(e) ? 1.4 : 0.5);
          this.sound.sfx('boom', mine(e) ? 0.35 : 0.15);
          if (mine(e)) {
            this.kick(0.05, (Math.random() - 0.5) * 0.02, 0);
            this.shake = Math.max(this.shake, 0.15 + e.fizz * 0.02);
            if (e.n) this.hud.hitmarker(false);
          }
          break;
        }
        case 'fizzready':
          if (mine(e)) this.hud.alert('Bubbles up · R pops the cork', 1.5);
          break;
        case 'nope':
          if (!mine(e)) break;
          if (e.what === 'corks') this.hud.alert('Out of corks · hit hotdogs for bubbles', 1.5);
          else if (e.what === 'confetti') this.hud.alert('Out of confetti · it reloads', 1.2);
          else this.hud.alert(e.what === 'ido' ? 'I Do: once a level' : 'Liquid Courage: once a section', 1.5);
          break;
      }
    }
    this.sound.place?.(null);
    // the crates: shown until used
    this.scenery.setCrates(ev.crates);
  }

  updateHud(view) {
    const c = this.combat;
    if (!c) return;
    const d = view['d:0'];
    this.hud.setHealth(Math.ceil(c.hp), KIT.hp);
    this.hud.setStamina(c.st, KIT.stamina);
    const alt = c.alt ?? 0;
    const fizz = c.fizz ?? 0;
    const ready = fizz >= FIZZ.min;
    if (c.groom && c.w !== CORK_GUN) {
      // the Groom with his bottle: its bubbles as the pips (combat.js FIZZ)
      const r = alt ? 'R swaps' : `${c.corks} cork${c.corks === 1 ? '' : 's'}`;
      this.hud.setWeapon(0, fizz, FIZZ.max, null, ready ? 'Bubbles · R pops the cork' : `Champagne · ${r}`);
    } else if (alt === 1) this.hud.setWeapon(c.w, c.pops ?? 0, LOADOUT.confetti.charges, ALT_NAMES[1]);
    else if (alt === 2) this.hud.setWeapon(c.w, c.bq ? 0 : 1, 1, ALT_NAMES[2]);
    else this.hud.setWeapon(c.w, c.corks, KIT.corks);
    // (the phone's swap button says what the Groom's R does now)
    if (this.touch) {
      this.swapBtn ??= document.querySelector('[data-touch="swap"]');
      const label = c.groom && c.w !== CORK_GUN && (ready || !alt) ? (ready ? 'Pop' : 'Cork') : 'Swap';
      if (this.swapBtn && this.swapBtn.textContent !== label) this.swapBtn.textContent = label;
    }
    this.hud.setKills(this.net.teamKills());
    this.stats.kills = this.net.teamKills();
    this.stats.hp = c.hp;
    if (c.down && !this.hud.downShown) this.hud.setDown(true, this.net.solo ? 'Down' : 'Down · wait for a mate');
    if (!d) return;
    this.stats.stage = d.st;

    // the objective: its text, a timer or a count, and the cart's or the boss's bar
    const st = STAGES[d.st];
    const section = SECTION_NAMES[d.sec] ?? '';
    let meta = '';
    if (d.tm >= 0) meta = `${Math.floor(d.tm / 60)}:${String(d.tm % 60).padStart(2, '0')}`;
    else if (d.pr >= 0 && (d.st === 'breaker' || d.st === 'train')) meta = `${Math.round(d.pr * 100)}%`;
    if (d.ph === 'peak') meta = meta ? `${meta} · Horde` : 'Horde';
    // in a safe room: where you are, and what's next once you step out
    if (d.sf) this.hud.setObjective(section, `Safe in ${ROOMS[d.rm]?.name ?? 'here'}. Step out when you're ready: ${st?.objective ?? ''}`, '');
    else this.hud.setObjective(section, st?.objective ?? '', meta);
    if (d.boss) this.hud.setObjectiveBar(d.boss[0] / d.boss[1], 'The Chili Dogfather', true);
    else if (d.cart && d.cart[5]) this.hud.setObjectiveBar(d.cart[4] / 1000, d.cart[6] ? 'The cart · rolling' : 'The cart · stay close');
    else if (d.st === 'canal' || d.st === 'ferry') this.hud.setObjectiveBar(d.pr >= 0 ? d.pr : null, 'Progress');
    else this.hud.setObjectiveBar(null);
    const mine = d.dr?.[this.net.myId] ?? [0, 0];
    this.hud.setDrinks(mine[0], mine[1]);
    this.hud.setSkills(c.cg ?? 0, c.cgSec === d.sec, c.ido);
    this.hud.setCheers(d.ch);
    // the fade at the two rides (2.5 s: in, hold, out), or the lights going out at the cart
    if (this.blackT > 0) this.blackT -= 1 / 60;
    this.hud.setFade(d.fd > 0 ? clamp01(Math.min((2.5 - d.fd) / 0.7, d.fd / 0.7)) : this.blackT > 0 ? 0.85 * clamp01(this.blackT / 0.4) : 0);

    // E prompts: what's in reach
    const p = this.pos;
    const near = (o, r) => Math.hypot(o.x - p.x, o.z - p.z) < r && Math.abs((o.y ?? 0) - p.y) < 1.5;
    let prompt = null;
    if (c.held) prompt = `Mash E to break free · ${c.mash ?? 0}/${KIT.mash}`;
    else if (c.kd > 0) prompt = 'Knocked down';
    else if (d.st === 'breaker' && near(BREAKER, BREAKER.reach + 0.6)) prompt = 'Hold E · the breaker';
    else if (d.st === 'train' && near(CAB, CAB.reach + 0.6)) prompt = 'Hold E · drive the train';
    else if (d.st === 'ferry' && d.tm < 0 && near(FERRY_CART, 2.4)) prompt = 'E · start the cure cooking';
    else if (PICKS.some((k) => near(k, LOADOUT.pickReach))) {
      // the test's picks: by the apartment's cooler
      const k = PICKS.find((q) => near(q, LOADOUT.pickReach));
      const name = ALT_NAMES[k.alt].toLowerCase();
      prompt = (c.alt ?? 0) === k.alt ? `You have the ${name}` : `E · take the ${name} (a sip)`;
    } else if (d.st === 'start' && near(COOLER, COOLER.reach)) prompt = 'E · a practice sip';
    else {
      const crates = view['ev:0']?.crates ?? [];
      const crate = CRATES.find((k, i) => !crates[i] && near(k, k.reach));
      if (crate) prompt = c.corks < KIT.corks ? 'E · refill corks' : 'Cork crate · come back when you need corks';
    }
    this.hud.prompt(c.down ? null : prompt);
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
    const [c, near, far] = AIR[d.sec] ?? AIR[0];
    this._airC.set(c).lerp(_airOut, d.sec <= 1 ? a.out : 0);
    a.c.lerp(this._airC, ease);
    a.near += ((d.sec <= 1 ? near + (AIR_OUT[1] - near) * a.out : near) - a.near) * ease;
    a.far += ((d.sec <= 1 ? far + (AIR_OUT[2] - far) * a.out : far) - a.far) * ease;
    this.scene.fog.color.copy(a.c);
    this.scene.background.copy(a.c);
    this.scene.fog.near = a.near;
    this.scene.fog.far = a.far;
    this.moon.intensity = MOON.on + (MOON.out - MOON.on) * a.out;
    this.sky.intensity = SKY.on + (SKY.out - SKY.on) * a.out;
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
      phase: 0, bob: 0, wasGround: true, fallV: 0, land: 0, landV: 0, fov: 0, punch: 0, roll: 0,
      kick: [0, 0, 0], kickV: [0, 0, 0], swayX: 0, swayY: 0, lastYaw: this.yaw ?? 0, lastPitch: this.pitch ?? 0, fovSet: 0,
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

  // A footfall, by what's underfoot
  // What's underfoot here (level1.js GROUNDS): 'roof' up high, else 'asphalt'
  groundHere() {
    const p = this.pos;
    for (const gr of GROUNDS) {
      if (p.x >= gr.x0 && p.x <= gr.x1 && p.z >= gr.z0 && p.z <= gr.z1 && Math.abs(p.y - gr.y) < 0.6) return gr.mat;
    }
    return p.y > 0.3 ? 'roof' : 'asphalt';
  }

  footstep(speed) {
    this.sound.step?.(STEP_SOUND[this.groundHere()] ?? 'hard', Math.min(1, 0.45 + speed / PLAYER.sprint * 0.55));
  }

  // What the sound needs each frame: where you are and face, the room you're
  // in (a cellar or a shop has a ceiling) and the horde's murmur: how many
  // are close (each counts less the further off, none past 25 m) and where
  updateEars(d) {
    const s = this.sound;
    if (!s.listen) return;
    s.listen(this.pos.x, this.pos.z, this.yaw);
    if (!d) return;
    const under = d.sec !== 3 && (this.pos.y < -0.5 || INDOORS.has(this.groundHere()));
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
    s.hordeNear(near / 6, near > 0 ? x / near : this.pos.x, near > 0 ? z / near : this.pos.z);
  }


  syncCamera(dt = 0) {
    const down = this.combat?.down;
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
      cam.phase += (dt * speed / (CAM.STEP + CAM.STEP_K * speed)) * Math.PI;
      if (Math.floor(cam.phase / Math.PI + 0.5) !== before) this.footstep(speed);
    }
    // a landing: the view dips on a spring, as hard as the fall
    if (this.onGround && !cam.wasGround && cam.fallV < -CAM.LAND_MIN) {
      const hit = Math.min(-cam.fallV * CAM.LAND_IMPULSE, CAM.LAND_MAX);
      cam.landV -= hit * lerp(CAM.CALM, 1, m);
      this.sound.land?.(Math.min(1, hit / CAM.LAND_MAX));
      this.footstep(0);
    }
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
    let sp = 0, sy = 0, sr = 0, sh = 0;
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
    for (const [id, avatar] of this.remote) {
      if (!view[id]) {
        this.removeAvatar(avatar);
        this.remote.delete(id);
      }
    }
    for (const [id, e] of Object.entries(view)) {
      if (id === net.myId || id.includes(':')) continue; // (combat, horde, events)
      const info = roster[id];
      let avatar = this.remote.get(id);
      const char = info?.char ?? 'groom';
      if (avatar && avatar.char !== char) {
        // (they picked someone else: rebuilt below)
        this.removeAvatar(avatar);
        this.remote.delete(id);
        avatar = null;
      }
      if (!avatar) {
        avatar = this.createAvatar(char);
        avatar.group.position.set(e.x, e.y, e.z);
        this.remote.set(id, avatar);
      }
      this.setAvatarName(avatar, info?.name ?? '…');

      // The host sees others at its 30 Hz tick; glide between updates
      const k = 1 - Math.exp(-20 * dt);
      const px = avatar.group.position.x;
      const pz = avatar.group.position.z;
      avatar.group.position.lerp(_v.set(e.x, e.y, e.z), k);
      avatar.group.rotation.y = e.yaw ?? 0;
      avatar.aim.rotation.x = e.pitch ?? 0;
      // their figure, posed for what they're doing, and its own effects (pcmodels.js tick)
      const speed = Math.hypot(avatar.group.position.x - px, avatar.group.position.z - pz) / Math.max(dt, 1e-3);
      avatar.speed = lerp(avatar.speed, speed, k);
      avatar.walk = lerp(avatar.walk, Math.min(1, speed / 4), k);
      // the stride (thigh swing, rad) and its pace, so the planted foot keeps
      // up with the ground: foot speed = hip height x 2/pi x stride x pace
      const run = clamp01((avatar.speed - PLAYER.walk) / (PLAYER.sprint - PLAYER.walk));
      let stride = (0.55 + run * 0.35) * avatar.walk;
      let pace = stride > 0.02 ? (avatar.speed * Math.PI) / (2 * PC_HIP * stride) : 0;
      if (pace > STEP_MAX) {
        stride = Math.min(1, (avatar.speed * Math.PI) / (2 * PC_HIP * STEP_MAX));
        pace = STEP_MAX;
      }
      avatar.stride = stride;
      // moving against where they face (-sin yaw, -cos yaw): legs run backwards
      const mx = avatar.group.position.x - px;
      const mz = avatar.group.position.z - pz;
      avatar.back = lerp(avatar.back ?? 0, mx * Math.sin(avatar.group.rotation.y) + mz * Math.cos(avatar.group.rotation.y) > 0.3 * Math.hypot(mx, mz) ? 1 : 0, k);
      avatar.walkT += dt * pace * (avatar.back > 0.5 ? -1 : 1);
      this.poseAvatar(avatar, e, view[`c:${id}`], dt);
      avatar.model.userData.tick?.(Math.floor(this.time * ANIM_FPS) / ANIM_FPS);
    }
  }

  // Another player's body: the wedding party character they picked (pcmodels.js),
  // in its action pose, turned to face -Z as the game's figures do
  createAvatar(char) {
    const group = new THREE.Group();
    const body = new THREE.Group();
    const id = PC.ids.includes(char) ? char : 'groom';
    // the Wedding Roster figure where it loaded (cast.js), else the older one
    const a = castModel(id);
    const figure = a ? new CastFigure(a, (o) => this.lambert(o)) : null;
    const model = figure ? figure.root : PC.build(id, 'act', { rig: true });
    model.rotation.y = Math.PI;
    if (!figure) model.traverse((o) => {
      if (!o.isMesh) return;
      for (const m of [o.material].flat()) {
        if (!m.userData.ps1) {
          m.userData.ps1 = true;
          this.ps1.patch(m);
        }
      }
    });
    body.add(model);
    // (pitches with their aim: kept for the snapshot's pitch, nothing hangs on it now)
    const aim = new THREE.Group();
    aim.position.y = 1.4;
    group.add(body, aim);
    this.scene.add(group);
    return { group, body, model, figure, bones: model.userData.bones, aim, char, label: null, name: '', walk: 0, walkT: 0, speed: 0, hurt: 0, down: 0, hp: null };
  }

  // A player's figure (rigged by pcmodels.js: it faces +Z inside the avatar)
  // posed from their movement and their combat state: walking and running,
  // breathing, looking along their aim, swings, pushes, cork shots, the heavy's
  // wind-up, blocking, struggling in a lasso, flinching when hurt and lying
  // down when downed. Bone rotations are on top of the figure's action pose.
  poseAvatar(av, e, c, dt) {
    if (av.figure) return this.poseCastAvatar(av, e, c, dt);
    const B = av.bones;
    if (!B) return;
    for (const b of Object.values(B)) b.rotation.set(0, 0, 0);
    B.root.position.set(0, 0, 0);
    const time = Math.floor(this.time * ANIM_FPS) / ANIM_FPS; // stiff PS1 steps, like the horde
    const step = Math.floor(av.walkT * ANIM_FPS * 0.25) / (ANIM_FPS * 0.25);
    const walk = av.walk;
    const run = clamp01((av.speed - PLAYER.walk) / (PLAYER.sprint - PLAYER.walk));
    const pitch = e.pitch ?? 0;

    // legs and a counter-swing of the arms; a lean into a run
    const sw = Math.sin(step);
    const stride = av.stride ?? (0.55 + run * 0.35) * walk; // (set with the pace, see STEP_MAX)
    B.thighL.rotation.x = sw * stride;
    B.thighR.rotation.x = -sw * stride;
    B.shinL.rotation.x = Math.max(0, -Math.cos(step)) * (0.7 + run * 0.5) * walk;
    B.shinR.rotation.x = Math.max(0, Math.cos(step)) * (0.7 + run * 0.5) * walk;
    B.armUL.rotation.x = -sw * 0.35 * walk;
    B.armUR.rotation.x = sw * 0.35 * walk;
    B.torso.rotation.set(0.05 + run * 0.2 * walk - pitch * 0.2, sw * 0.08 * walk, 0);
    B.root.position.y = Math.abs(Math.cos(step)) * 0.05 * walk;
    // breathing at rest, and the head follows their aim
    B.torso.rotation.x += Math.sin(time * 2.1) * 0.02 * (1 - walk);
    B.head.rotation.x = -pitch * 0.5;

    if (c) {
      const name = ['', 'light', 'heavy', 'push', 'cork'][c.act] ?? '';
      const u = name ? clamp01(c.actT / 1000 / ATTACKS[name].time) : 0;
      if (c.act === LIGHT || c.act === HEAVY) {
        // an overhead swing that comes down and across
        const big = c.act === HEAVY ? 1.3 : 1;
        const a = u < 0.25 ? lerp(-1.6, -2.5, u / 0.25) : lerp(-2.5, 0.7, ease(clamp01((u - 0.25) / 0.5)));
        B.armUR.rotation.x = a * big;
        B.armFR.rotation.x = -0.3;
        if (c.act === HEAVY) B.armUL.rotation.x = a * 0.8;
        B.torso.rotation.y = lerp(0.45, -0.45, ease(u)) * big;
        B.torso.rotation.x += Math.sin(u * Math.PI) * 0.25;
      } else if (c.act === PUSH) {
        const k = Math.sin(clamp01(u * 1.6) * Math.PI);
        B.armUL.rotation.x = B.armUR.rotation.x = -1.5 * k;
        B.armFL.rotation.x = B.armFR.rotation.x = -0.5 * (1 - k);
        B.torso.rotation.x += 0.3 * k;
      } else if (c.act === CORK) {
        // the arm up along their aim, kicked back by the shot
        const kick = u < 0.15 ? 1 - u / 0.15 : 0;
        B.armUR.rotation.x = -1.5 - pitch + kick * 0.45;
        B.armFR.rotation.x = 0;
        B.torso.rotation.x -= kick * 0.1;
      } else if (c.ch > 0) {
        // the heavy, wound up over the shoulder
        const k = clamp01(c.ch / 1000 / KIT.heavyCharge);
        B.armUR.rotation.x = -1.6 - k * 1.1;
        B.armUL.rotation.x = -1.2 - k * 0.6;
        B.torso.rotation.y = 0.45 * k;
      } else if (c.blk) {
        B.armUL.rotation.x = B.armUR.rotation.x = -1.3;
        B.armFL.rotation.x = B.armFR.rotation.x = -1.1;
        B.torso.rotation.x += 0.1;
      }
      if (c.held) {
        // caught: struggling to get free
        const f = Math.sin(time * 14);
        B.armUL.rotation.x = -1.4 + f * 0.6;
        B.armUR.rotation.x = -1.4 - f * 0.6;
        B.torso.rotation.z = Math.sin(time * 9) * 0.15;
      }
      if (av.hp !== null && c.hp < av.hp) av.hurt = 1;
      av.hp = c.hp;
      av.down = lerp(av.down, c.down || c.kd ? 1 : 0, 1 - Math.exp(-8 * dt));
    }
    // a flinch when hit
    av.hurt = Math.max(0, av.hurt - dt * 4);
    if (av.hurt > 0) {
      B.torso.rotation.x -= 0.45 * av.hurt;
      B.head.rotation.x -= 0.3 * av.hurt;
      B.armUL.rotation.z += 0.4 * av.hurt;
      B.armUR.rotation.z -= 0.4 * av.hurt;
    }
    // down: on their back, arms out
    if (av.down > 0.01) {
      const d = av.down;
      B.root.rotation.x = -1.45 * d;
      B.root.position.y = 0.18 * d;
      B.armUL.rotation.z = lerp(B.armUL.rotation.z, 1.2, d);
      B.armUR.rotation.z = lerp(B.armUR.rotation.z, -1.2, d);
      B.thighL.rotation.x = lerp(B.thighL.rotation.x, -0.2, d);
      B.thighR.rotation.x = lerp(B.thighR.rotation.x, 0.1, d);
    }
  }

  // A Wedding Roster teammate (cast.js CastFigure): idle, walk and run by
  // their speed, each move's clip (CAST_MOVES) played once when it starts,
  // fast enough to fit the move (at most 2.5×), the Venue Manager's block held
  // up while they block, a heavy's wind-up held at its swing's start. The
  // figure steps in stiff 24 fps frames. With no clips for them: struggling in
  // a lasso shakes the body, a hit tips it back, and down lays it on its back.
  poseCastAvatar(av, e, c, dt) {
    const F = av.figure;
    const moves = CAST_MOVES[av.char] ?? CAST_MOVES.groom;
    F.locomote(av.speed, av.back > 0.5);
    let shake = 0;
    if (c) {
      const name = MOVE_NAMES[c.act] ?? '';
      const clip = name && moves[name];
      const started = name && (c.act !== av.act || c.actT < (av.actT ?? 0));
      if (clip && started && F.has(clip)) {
        const len = F.a.clips.get(clip).duration;
        const time = ATTACKS[name]?.time ?? 0.6;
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
    av.body.rotation.set(-0.25 * av.hurt - 1.45 * av.down, 0, shake);
    av.body.position.y = 0.18 * av.down;
    // the clips in stiff steps
    av.castT = (av.castT ?? 0) + dt;
    if (av.castT >= 1 / CAST_FPS) {
      F.update(av.castT);
      av.castT = 0;
    }
  }

  setAvatarName(avatar, name) {
    if (avatar.name === name) return;
    avatar.name = name;
    if (avatar.label) {
      avatar.group.remove(avatar.label);
      avatar.label.material.map.dispose();
      avatar.label.material.dispose();
    }
    const texture = pixelTexture(128, (g, s) => {
      g.font = 'bold 20px Rajdhani, system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 4;
      g.strokeStyle = 'rgba(0,0,0,0.65)';
      g.strokeText(name, s / 2, s / 2);
      g.fillStyle = '#fff';
      g.fillText(name, s / 2, s / 2);
    });
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, depthWrite: false }));
    label.scale.set(1.2, 1.2, 1);
    label.position.y = 2.4;
    avatar.label = label;
    avatar.group.add(label);
  }

  removeAvatar(avatar) {
    this.scene.remove(avatar.group);
    // (a roster figure shares its model's geometry and textures: only its materials go)
    if (avatar.figure) avatar.figure.dispose();
    else avatar.model.traverse((o) => {
      if (!o.isMesh) return;
      o.geometry.dispose();
      for (const m of [o.material].flat()) {
        m.map?.dispose();
        m.dispose();
      }
    });
    if (avatar.label) {
      avatar.label.material.map.dispose();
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
      (k) => { material.opacity = 0.9 * (1 - k); },
      () => { this.scene.remove(line); geometry.dispose(); material.dispose(); },
    );
  }
}
