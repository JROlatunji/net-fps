// The Wedding Roster characters (Dec 19): the seven playable members of the
// wedding party and six of the hotdogs, as rigged and animated glTF models
// (models/roster/*.glb, one per character, from Jamal's Wedding-Roster.zip).
//
// Each .glb holds one skinned mesh, its 128×128 pixel atlas and its clips,
// all in place at 24 fps, in metres, +Y up, facing +Z. Every clip's keys run
// from frame 1 to frame 1 + its length (a loop's last frame is its first
// again), so on load each clip is shifted to start at 0 and given its length
// from the import notes (Idle 2 s, Walk 1 s, ...).
//
// Two ways to draw them:
// - CastFigure: one character as a three.js SkinnedMesh with its own
//   AnimationMixer, for the other players in co-op (a few at once).
// - CastCrowd: a whole kind of hotdog as one InstancedMesh per material,
//   skinned on the GPU. Each clip is baked once into a matrix per joint per
//   frame; a dog's joints for this frame go into a float texture, a row per
//   dog, which the vertex shader reads by gl_InstanceID. A horde of hundreds
//   stays one draw call per kind.
//
// A model that can't be loaded is left out: nothing is drawn in its place.
// (The older figures, hdmodels.js and pcmodels.js, went on Dec 19.)

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DEATH } from './director.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { hangingOn } from './hanging-on.js';
import { frankClips } from './frankclips.js';
import { costumeClips } from './costume-clips.js';

export const CAST_FPS = 24;

// Game id (the player characters and the hotdog kinds)
// → the roster's file
export const CAST_FILES = {
  maid: 'MaidOfHonour', flower: 'FlowerGirl', ring: 'RingBearer', bartender: 'Bartender', ex: 'ExGirlfriend',
  groom: 'Jamal',
  manager: 'FatherOfTheBride',
  crasher: 'WeddingCrasher',
  bestman: 'BestMan',
  photo: 'Photographer',
  caterer: 'Caterer',
  dj: 'WeddingDJ',
  mother: 'MotherOfTheGroom',
  frank: 'Frank',
  bruiser: 'Bruiser',
  corndog: 'Shieldbearer',
  lasso: 'LinkLasso',
  wiener: 'WienerDog',
  dogfather: 'DogFather',
  // Shub-Dogoth, Level 1's mini-boss at the Canal Street gate (FrankenMass-Complete.zip, Dec 21)
  franken: 'FrankenMass',
  // the Sauerkraut Bomber (Sauerkraut-Bomber.zip)
  bomber: 'SauerkrautBomber',
  // the Groom's own first-person arm, bottle (Last-Call-First-Person.zip)
  firstperson: 'FirstPerson',
  exHands: 'ExHands', maidHands: 'MaidHands', crasherHands: 'CrasherHands', ringHands: 'RingHands', flowerHands: 'FlowerHands', bartenderHands: 'BartenderHands', managerHands: 'FatherHands', photoHands: 'PhotoHands', catererHands: 'CatererHands', motherHands: 'MotherHands', djHands: 'DJHands',
  // the regular cart guy and his hotdog cart (The-Walk-Up.zip)
  cartguy: 'CartGuy',
  hotdogcart: 'HotdogCart',
  cake: 'WeddingCake',
  // level 2's (models/level-2)
  intern: '../level-2/Intern',
  psycho: '../level-2/Psycho',
  breakthrough: '../level-2/Breakthrough',
  rats: '../level-2/ControlGroup', ratmaw: '../level-2/RatMaw', // (and one that's got hold of you: maws.js)
  person1: '../level-2/Person1', person2: '../level-2/Person2', person3: '../level-2/Person3', person4: '../level-2/Person4', // (strapped down, with an Intern in them: office.js)
  quench: '../level-2/DrQuench',
  peer: '../level-2/PeerReview', robot: '../level-2/SecondOpinion', // (guests at the wedding)
  bride: '../level-2/Bride', magnet: '../level-2/Magnet', // (church.js)
  fit1: '../level-2/TopHat', fit2: '../level-2/Veil', fit4: '../level-2/FlowerCrown', fit8: '../level-2/PartyHat', fit16: '../level-2/BowTie', fit32: '../level-2/Balloons', // (level2.js FITS)
};

// The playable characters' ids (as ui.js, net.js and p2p.js know them)
export const PLAYER_IDS = ['maid', 'flower', 'ring', 'bartender', 'ex', 'groom', 'manager', 'crasher', 'bestman', 'photo', 'caterer', 'dj', 'mother'];


const node = (name) => THREE.PropertyBinding.sanitizeNodeName(name);
const assets = new Map();

// Load every model (in parallel). Resolves with the number loaded; a model
// that fails is left out (the game draws its old figure for it).
export async function loadCast(base = 'models/roster/') {
  const loader = new GLTFLoader();
  const ids = Object.keys(CAST_FILES);
  const results = await Promise.allSettled(ids.map((id) => loader.loadAsync(`${base}${CAST_FILES[id]}.glb${id === 'groom' ? '?v=hair1' : ['bestman', 'firstperson'].includes(id) ? '?v=bottles1' : id === 'exHands' ? '?v=claws1' : id === 'maidHands' ? '?v=rose2' : ['maid','flower','ex'].includes(id) ? '?v=women8' : id === 'ring' ? '?v=pendant1' : ''}`)));
  results.forEach((r, n) => {
    if (r.status === 'fulfilled') assets.set(ids[n], prepare(ids[n], r.value));
    else console.warn(`cast: ${ids[n]} not loaded`, r.reason);
  });
  return assets.size;
}

export const castModel = (id) => assets.get(id);

// A loaded glTF → what the game needs: the skinned meshes (one per material),
// the joints in skin order, and the clips by name, shifted to start at 0
function prepare(id, gltf) {
  if (id === 'cake' || id.startsWith('fit')) return gltf.scene; // Static prop with ordered tier geometry.
  const scene = gltf.scene;
  scene.updateMatrixWorld(true);
  const meshes = [];
  scene.traverse((o) => {
    if (o.isSkinnedMesh) meshes.push(o);
  });
  const skeleton = meshes[0]?.skeleton; // (not everything's got one)
  const clips = new Map();
  for (const clip of gltf.animations) {
    // (the loader shares one times array among tracks, and clips, with the
    // same keys: each track gets its own before it's moved)
    let t0 = Infinity;
    let t1 = 0;
    for (const t of clip.tracks) {
      t.times = t.times.slice();
      t0 = Math.min(t0, t.times[0]);
      t1 = Math.max(t1, t.times[t.times.length - 1]);
    }
    for (const t of clip.tracks) t.shift(-t0);
    clip.duration = Math.max(1 / CAST_FPS, Math.round((t1 - t0) * CAST_FPS) / CAST_FPS);
    clips.set(clip.name, clip);
  }
  // the textures: hard pixels, as the import notes ask
  for (const m of meshes) {
    for (const mat of [m.material].flat()) {
      if (!mat.map) continue;
      mat.map.magFilter = THREE.NearestFilter;
      mat.map.minFilter = THREE.NearestFilter;
      mat.map.generateMipmaps = false;
      mat.map.needsUpdate = true;
    }
  }
  const box = new THREE.Box3().setFromObject(scene);
  return { id, scene, meshes, skeleton, clips, height: box.max.y - box.min.y, baked: new Map() };
}

// The game's own material for a glTF one: Lambert with its texture (and the
// Groom's veil, see-through on both sides), handed to `make` (game.js adds
// the PS1 snapping)
export function castMaterial(src, make) {
  const opts = { map: src.map ?? null, color: src.color?.clone() ?? new THREE.Color(1, 1, 1), side: THREE.DoubleSide };
  if (src.transparent || src.opacity < 1) Object.assign(opts, { transparent: true, opacity: src.opacity, depthWrite: false });
  if (src.alphaTest) opts.alphaTest = src.alphaTest;
  // (a glowing part, as the cart's green band: its emissive colour and texture)
  if (src.emissive && (src.emissive.r || src.emissive.g || src.emissive.b)) {
    opts.emissive = src.emissive.clone();
    opts.emissiveIntensity = src.emissiveIntensity ?? 1;
    if (src.emissiveMap) opts.emissiveMap = src.emissiveMap;
  }
  return Object.assign(make(opts), { name: src.name });
}

// ---------- Clips, baked for the crowd ----------

// ---------- Clips made here, for moves a model has none for ----------
// Each is one of the model's own clips (`from`, looped) with some joints turned
// over it, frame by frame. Angles are in rad about the model's axes, about the
// joint: x tips it forward (the models face +Z), y turns it, z raises its left.

const _pq = new THREE.Quaternion();
const _dq = new THREE.Quaternion();
const _de = new THREE.Euler();
function poser(bones) {
  const by = new Map(bones.map((b) => [b.name, b]));
  const turn = (name, x, y = 0, z = 0) => {
    const b = by.get(node(name));
    if (!b) return;
    b.parent.getWorldQuaternion(_pq);
    _dq.setFromEuler(_de.set(x, y, z, 'YXZ'));
    // (the turn, said in its parent's axes)
    b.quaternion.premultiply(_pq).premultiply(_dq).premultiply(_pq.invert());
  };
  return {
    turn,
    // a tentacle, each joint turned on from the last: it curls
    curl(name, x, y = 0, z = 0) {
      for (let n = 1; n < 5; n++) turn(`${name}.0${n}`, x, y, z);
    },
    // both sides' tentacles of a kind at the root: up, forward (mirrored)
    arms(name, up, fwd, x = 0, phase = null) {
      for (const [side, s] of [['L', 1], ['R', -1]]) turn(`${name}.${side}.00`, x, -s * (fwd + (phase ? phase(s) : 0)), s * up);
    },
    lift(name, y) {
      const b = by.get(node(name));
      if (b) b.position.y += y;
    },
    size(name, k) {
      by.get(node(name))?.scale.setScalar(k);
    },
  };
}

const TAU = Math.PI * 2;
const ramp = (t, a, b) => {
  const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
const CLEAR = 2.85; // (model units: from its Core, sunk, up to the top of the pool)
const ARMS = ['Snare', 'Lash', 'Spur'];

// doubled over: w, how far (1: right down)
function doubled(p, t, w) {
  const h = Math.max(0, Math.sin((TAU * t) / 1.2)) ** 2 * w; // each heave
  p.lift('Core', (-0.2 - 0.07 * h) * w);
  p.turn('Core', 0.25 * w);
  for (const n of [0, 1, 2]) p.arms(`Stride${n}`, 0.24 * w, 0, -0.25 * w);
  p.turn('Crown', (0.7 + 0.35 * h) * w, 0, Math.sin((TAU * t) / 2.4) * 0.12 * w);
  p.turn('Jaw', (0.25 + 0.5 * h) * w);
  for (const a of ARMS) p.arms(a, (-0.55 - 0.2 * h) * w, 0.25 * w, 0, (s) => Math.sin((TAU * t) / 2.4 + s) * 0.12 * w);
  for (const side of ['L', 'R']) p.curl(`Whip.${side}`, (0.32 + 0.12 * h) * w);
}

// An Intern that's had a few (drunk.js). a: how far through the sway; p: poser
const loll = (p, a, k) => {
  p.turn('Spine', 0.1 * k + 0.1 * k * Math.sin(2 * a), 0.2 * k * Math.sin(a), 0.3 * k * Math.sin(a));
  p.turn('Chest', 0.08 * k, 0.12 * Math.sin(a + 0.8), -0.12 * k * Math.sin(a - 0.5));
  p.turn('Head', 0.3 * k + 0.22 * Math.sin(2 * a + 1), 0.25 * Math.sin(a + 0.4), 0.5 * k * Math.sin(a - 0.9));
};
// An Intern (or a psycho) in a pew
const sit = (p, t) => {
  p.lift('Hips', -0.34);
  for (const [e, s] of [['L', 1], ['R', -1]]) {
    p.turn(`Thigh.${e}`, -1.45, 0, s * 0.1);
    p.turn(`Shin.${e}`, 1.5);
    p.turn(`HighArm.${e}`, -0.45, 0, -s * 0.25);
    p.turn(`HighFore.${e}`, -0.7, 0, 0);
    p.turn(`LowArm.${e}`, -0.5, 0, -s * 0.2);
  }
  p.turn('Head', 0.1 * Math.sin(t * 2.5), 0.12 * Math.sin(t * 1.25), 0);
};
const SITTING = {
  Sit: { from: 'Idle', len: 5, pose: sit },
  // and right round to see who's come in, further than a neck goes
  Look: {
    from: 'Idle',
    len: 1,
    pose(p, t) {
      const k = ramp(t, 0, 0.85);
      sit(p, 0);
      p.turn('Spine', 0, 0.5 * k, 0);
      p.turn('Chest', 0, 0.75 * k, 0);
      p.turn('Head', 0.1 * k, 1.75 * k, 0.12 * k);
    },
  },
};
const MADE = {
  frank: frankClips(ramp), // (level 3's, in what's left of a spacesuit: spacefranks.js)
  psycho: { ...SITTING, ...hangingOn },
  intern: {
    ...SITTING,
    ...hangingOn,
    ...costumeClips(sit, ramp), // (in the bride's stomach)
    // propped up, more or less: round and round it goes, and every so often it nearly doesn't come back
    Sway: {
      from: 'Idle',
      len: 5,
      pose(p, t) {
        const a = (TAU * t) / 5;
        loll(p, a, 1);
        for (const [e, s] of [['L', 1], ['R', -1]]) {
          p.turn(`HighArm.${e}`, 0.25 * Math.sin(a + s), 0, -s * 0.35 + 0.15 * Math.sin(a));
          p.turn(`LowArm.${e}`, 0.2 * Math.sin(a - s), 0, -s * 0.3);
        }
      },
    },
    // three steps one way and one the other, arms out for something to hold on to
    Stagger: {
      from: 'Walk',
      len: 3.5,
      pose(p, t) {
        const a = (TAU * t) / 3.5;
        loll(p, a, 1.55);
        p.turn('Spine', 0.22 + 0.2 * Math.max(0, Math.sin(2 * a)), 0, 0);
        for (const [e, s] of [['L', 1], ['R', -1]]) {
          p.turn(`HighArm.${e}`, -0.5 + 0.6 * Math.sin(2 * a + s), 0, s * (0.55 + 0.5 * Math.sin(2 * a - s)));
          p.turn(`HighFore.${e}`, -0.4 * Math.abs(Math.sin(a + s)), 0, 0);
          p.turn(`LowArm.${e}`, 0.5 * Math.sin(2 * a + 1.5 * s), 0, s * 0.35);
          p.turn(`Thigh.${e}`, 0, 0, s * 0.13);
        }
      },
    },
    // doubled over, hands on its stomach, its whole head opening up; and three good heaves
    Retch: {
      from: 'Idle',
      len: 2.5,
      pose(p, t) {
        const w = ramp(t, 0, 0.55) * (1 - ramp(t, 2.1, 2.5));
        const h = Math.max(0, Math.sin(((t - 0.72) * TAU) / 0.56)) * ramp(t, 0.6, 0.8) * (1 - ramp(t, 1.95, 2.15));
        const back = ramp(t, 0.2, 0.5) * (1 - ramp(t, 0.6, 0.8));
        p.lift('Hips', -0.1 * w - 0.04 * h);
        p.turn('Spine', 0.62 * w + 0.22 * h - 0.45 * back, 0, 0.05 * Math.sin(t * 31) * w);
        p.turn('Chest', 0.3 * w + 0.12 * h - 0.25 * back);
        p.turn('Head', -0.15 * w - 0.35 * h - 0.4 * back, 0, 0.06 * Math.sin(t * 37) * w);
        for (const [e, s] of [['L', 1], ['R', -1]]) {
          p.turn(`Petal.${e}`, 0, s * (0.25 * w + 0.7 * h), 0);
          p.turn(`HighArm.${e}`, -0.35 * w + 0.35 * h, 0, s * (0.35 * h - 0.2 * w));
          p.turn(`LowArm.${e}`, -0.5 * w, -s * 0.4 * w, 0);
          p.turn(`LowFore.${e}`, -0.7 * w, -s * 0.5 * w, 0);
          p.turn(`Thigh.${e}`, -0.18 * w, 0, s * 0.1 * w);
          p.turn(`Shin.${e}`, 0.3 * w);
        }
      },
    },
  },
  franken: {
    // its belly heaving up into its throat, further and further back; its last
    // instant is the flood (play it so it ends there, however long the warning)
    Rear: {
      from: 'Idle',
      len: 3.6,
      pose(p, t) {
        const u = ramp(t, 0, 2.6);
        const gulp = Math.sin(t * 8) * u;
        const last = ramp(t, 3.15, 3.5);
        p.lift('Core', gulp * 0.08 + 0.12 * last);
        p.turn('Core', Math.sin(t * 37) * 0.02 * u);
        p.turn('Crown', -0.5 * u - 0.13 * gulp - 0.25 * last, 0, Math.sin(t * 31) * 0.03 * u);
        p.turn('Jaw', -0.12 * u + 0.6 * last);
        for (const [n, a] of ARMS.entries()) {
          p.arms(a, 0.8 * u + 0.2 * last, -0.3 * u, 0, (s) => Math.sin(t * 29 + n * 2 + s) * 0.05 * u);
          for (const side of ['L', 'R']) p.curl(`${a}.${side}`, -0.12 * u, 0, Math.sin(t * 23 + n) * 0.06 * u);
        }
        for (const side of ['L', 'R']) p.curl(`Whip.${side}`, -0.14 * u + Math.sin(t * 27) * 0.05 * u);
      },
    },
    // the flood: its whole top thrown forward, hosing side to side
    Vomit: {
      from: 'Idle',
      len: 1.3,
      pose(p, t) {
        const k = ramp(t, 0, 0.12) * (1 - ramp(t, 0.95, 1.3));
        p.lift('Core', -0.12 * k);
        p.turn('Core', 0.12 * k + Math.sin(t * 44) * 0.03 * k);
        p.turn('Crown', 0.62 * k + Math.sin(t * 50) * 0.04 * k, Math.sin(t * 7) * 0.45 * k);
        p.turn('Jaw', 0.75 * k);
        for (const a of ARMS) p.arms(a, 0.25 * k, -0.7 * k, 0, (s) => Math.sin(t * 40 + s) * 0.06 * k);
        for (const side of ['L', 'R']) p.curl(`Whip.${side}`, -0.25 * k);
      },
    },
    // after someone: low, arms grabbing ahead one after the other
    Run: {
      from: 'Walk',
      len: 16 / 24,
      pose(p, t) {
        const a = (TAU * t) / (16 / 24);
        p.lift('Core', 0.07 * Math.abs(Math.sin(a)));
        p.turn('Crown', 0.36 + 0.07 * Math.sin(a * 2), 0.14 * Math.sin(a), 0.06 * Math.cos(a));
        p.turn('Jaw', 0.35 + 0.2 * Math.sin(a * 2));
        p.arms('Snare', 0.25, 0.75, 0, (s) => s * 0.5 * Math.sin(a));
        p.arms('Lash', 0.1, 0.7, 0, (s) => -s * 0.5 * Math.sin(a));
        p.arms('Spur', 0.3, -0.5);
        for (const side of ['L', 'R']) p.curl(`Whip.${side}`, -0.24 + 0.08 * Math.sin(a * 2));
      },
    },
    // over a mustard pool (its last 0.8 s after the sim's wind-up of 1.2): rears
    // back swallowing, then its whole face goes down into it and it heaves
    Sour: {
      from: 'Idle',
      len: 2,
      pose(p, t) {
        const up = ramp(t, 0, 0.45) * (1 - ramp(t, 0.6, 0.85));
        const down = ramp(t, 0.6, 0.9) * (1 - ramp(t, 1.55, 2));
        const heave = Math.sin(t * 24) * down;
        p.lift('Core', 0.14 * up - 0.3 * down + 0.05 * heave);
        p.turn('Core', -0.12 * up + 0.4 * down);
        p.turn('Crown', -0.55 * up + 0.95 * down + 0.08 * heave, Math.sin(t * 9) * 0.25 * down);
        p.turn('Jaw', -0.1 * up + 0.85 * down);
        for (const n of [0, 1, 2]) p.arms(`Stride${n}`, 0.22 * down, 0, -0.2 * down);
        for (const a of ARMS) p.arms(a, 0.5 * up - 0.45 * down, 0.45 * up - 0.5 * down, 0, (s) => 0.05 * s * heave);
        for (const side of ['L', 'R']) p.curl(`Whip.${side}`, -0.22 * up + 0.3 * down);
      },
    },
    // on its way back to one: flat out low, head swinging, arms hauling it along
    Stalk: {
      from: 'Walk',
      len: 32 / 24,
      pose(p, t) {
        const a = (TAU * t) / (32 / 24);
        p.lift('Core', -0.3 + 0.06 * Math.sin(a * 2));
        p.turn('Core', 0.42, 0, 0.12 * Math.sin(a));
        for (const n of [0, 1, 2]) p.arms(`Stride${n}`, 0.2, 0, -0.18);
        p.turn('Crown', 0.12, 0.5 * Math.sin(a), 0.12 * Math.cos(a));
        p.turn('Jaw', 0.15 + 0.12 * Math.sin(a * 2));
        for (const [side, s] of [['L', 1], ['R', -1]]) {
          const g = Math.sin(a + (s > 0 ? 0 : Math.PI));
          for (const arm of ['Snare', 'Lash']) {
            p.turn(`${arm}.${side}.00`, 0, -s * (0.75 + 0.35 * g), -s * 0.45);
            p.curl(`${arm}.${side}`, 0, -s * 0.12 * g, -s * 0.06);
          }
          p.curl(`Whip.${side}`, 0.2 + 0.1 * g);
        }
      },
    },
    // a green one down: it swells up, arms out, and shows it off
    Gloat: {
      from: 'Idle',
      len: 1.5,
      pose(p, t) {
        const dip = ramp(t, 0, 0.15) * (1 - ramp(t, 0.2, 0.4));
        const k = ramp(t, 0.22, 0.42) * (1 - ramp(t, 1.15, 1.5));
        const j = Math.sin(t * 40) * k;
        p.lift('Core', -0.15 * dip + 0.2 * k);
        p.turn('Crown', 0.3 * dip - 0.5 * k + 0.03 * j, 0, 0.04 * j);
        p.turn('Jaw', 0.8 * k);
        for (const [n, a] of ARMS.entries()) {
          p.arms(a, 0.75 * k - 0.3 * dip, -0.55 * k + 0.4 * dip, 0, (s) => s * 0.04 * j);
          for (const [side, s] of [['L', 1], ['R', -1]]) p.curl(`${a}.${side}`, -0.1 * k, s * 0.16 * k, s * (0.12 + 0.03 * n) * k);
        }
        for (const side of ['L', 'R']) p.curl(`Whip.${side}`, -0.26 * k + 0.04 * j);
      },
    },
    // hungry: swaying, chomping at nothing, arms pawing at its own mouth
    Beg: {
      from: 'Idle',
      len: 2.4,
      pose(p, t) {
        const a = (TAU * t) / 2.4;
        p.lift('Core', 0.05 * Math.sin(a * 2));
        p.turn('Crown', 0.14 + 0.1 * Math.sin(a * 2), 0.3 * Math.sin(a), 0.1 * Math.sin(a));
        p.turn('Jaw', 0.15 + 0.5 * Math.max(0, Math.sin(a * 4)));
        for (const [n, arm] of ['Snare', 'Lash'].entries()) {
          for (const [side, s] of [['L', 1], ['R', -1]]) {
            const g = 0.5 + 0.5 * Math.sin(a * 2 + (s > 0 ? 0 : Math.PI) + n);
            p.turn(`${arm}.${side}.00`, 0, -s * (0.55 + 0.35 * g), s * 0.25);
            p.curl(`${arm}.${side}`, 0, -s * 0.3 * g, s * 0.12 * g);
          }
        }
        for (const side of ['L', 'R']) p.curl(`Whip.${side}`, 0.08 * Math.sin(a * 2), 0, 0.06 * Math.sin(a));
      },
    },
    // a green one going down the wrong way
    Gag: {
      from: 'Idle',
      len: 1.3,
      pose(p, t) {
        const k = ramp(t, 0, 0.1) * (1 - ramp(t, 0.95, 1.3));
        const j = Math.max(0, Math.sin(t * TAU * 2.6)) * k;
        p.lift('Core', 0.09 * j);
        p.turn('Crown', 0.2 * k + 0.5 * j, 0, Math.sin(t * 25) * 0.12 * k);
        p.turn('Jaw', 0.2 * k + 0.6 * j);
        for (const [n, a] of ARMS.entries()) p.arms(a, (0.35 + 0.3 * Math.sin(t * 21 + n)) * k, 0.2 * k);
        for (const side of ['L', 'R']) p.curl(`Whip.${side}`, 0.25 * j);
      },
    },
    // retching, over and over
    Sick: { from: 'Idle', len: 2.4, pose: (p, t) => doubled(p, t, 1) },
    // shaking it off, winding its arms in (1.5 s: the warning), then round it
    // goes, twice, with all of them out
    Rise: {
      from: 'Idle',
      len: 2.5,
      pose(p, t) {
        doubled(p, t, 1 - ramp(t, 0, 0.9));
        const w = ramp(t, 0.3, 1.3) * (1 - ramp(t, 1.4, 1.52)); // wound up
        const out = ramp(t, 1.4, 1.52) * (1 - ramp(t, 2.1, 2.5)); // flung out
        const spin = 1 - (1 - Math.min(1, Math.max(0, (t - 1.4) / 0.85))) ** 2;
        p.turn('Core', 0, -0.9 * ramp(t, 0.3, 1.3) * (1 - spin) + TAU * 2 * spin);
        p.lift('Core', -0.12 * w + 0.08 * out);
        p.turn('Crown', 0.2 * w - 0.15 * out, 0, Math.sin(t * 43) * 0.04 * w);
        p.turn('Jaw', 0.1 * w + 0.6 * out);
        for (const a of ARMS) {
          p.arms(a, -0.1 * w + 0.45 * out, 0.9 * w - 0.35 * out, 0, (s) => Math.sin(t * 38 + s) * 0.05 * w);
          for (const [side, s] of [['L', 1], ['R', -1]]) p.curl(`${a}.${side}`, 0, -s * 0.3 * w, s * 0.06 * out);
        }
        for (const side of ['L', 'R']) p.curl(`Whip.${side}`, 0.15 * w - 0.3 * out);
      },
    },
    // its end, all of it (director.js DEATH): hands to its throat, everything up
    // like a geyser, limp, then clawing at the street as it's taken under
    Dying: {
      from: 'Idle',
      len: DEATH.end,
      pose(p, t) {
        const { blow, limp, sink, tip, grope } = DEATH;
        const g = ramp(t, 0, blow);
        const choke = ramp(t, 0, 0.35) * (1 - ramp(t, blow - 0.15, blow + 0.08));
        const up = ramp(t, blow - 0.12, blow + 0.1) * (1 - ramp(t, limp - 0.25, limp + 0.1));
        const flop = ramp(t, limp - 0.2, limp + 0.25) * (1 - ramp(t, sink, sink + 0.5));
        const claw = ramp(t, sink, sink + 0.5) * (1 - ramp(t, tip - 0.3, tip + 0.2));
        const jerk = Math.max(0, Math.sin(t * TAU * 1.9)) ** 2 * choke;
        p.lift('Core', 0.12 * jerk + 0.15 * up - 0.3 * flop);
        p.turn('Core', 0.15 * flop, Math.sin(t * 41) * 0.05 * (g * choke + up), Math.sin(t * 6) * 0.1 * claw);
        p.turn('Crown', 0.35 * jerk - 0.15 * choke - 0.95 * up + 0.75 * flop - 0.5 * claw, 0, Math.sin(t * 33) * 0.1 * g * choke + Math.sin(t * 7) * 0.16 * claw);
        p.turn('Jaw', (0.25 + 0.5 * jerk) * choke + 0.9 * up + 0.35 * flop + (0.5 + 0.3 * Math.sin(t * 13)) * claw);
        for (const [n, a] of ARMS.entries()) {
          for (const [side, s] of [['L', 1], ['R', -1]]) {
            const grab = Math.sin(t * 8 + n * 2 + (s > 0 ? 0 : Math.PI)); // hand over hand
            const throat = a === 'Spur' ? 0.3 : 1;
            p.turn(`${a}.${side}.00`, 0, -s * (0.95 * throat * choke + 0.35 * grab * claw), s * (0.45 * throat * choke + 0.95 * up - 0.6 * flop + (0.75 + 0.45 * grab) * claw));
            p.curl(`${a}.${side}`, 0, -s * 0.36 * throat * choke, s * (0.14 * throat * choke + Math.sin(t * 27 + n) * 0.1 * up - (0.1 + 0.2 * grab) * claw));
          }
        }
        for (const side of ['L', 'R']) p.curl(`Whip.${side}`, 0.12 * jerk - 0.25 * up + 0.3 * flop - 0.1 * claw, 0, Math.sin(t * 9) * 0.1 * claw);
        if (t < tip) return;
        // all under. Then one of its whips on its own, big, up out of the pool:
        // the rest shrunk away to nothing inside it
        const out = ramp(t, grope, grope + 0.3);
        const w = t - grope;
        p.lift('Core', CLEAR);
        p.size('Core', 0.01);
        p.size('Whip.R.00', 100 * (0.01 + 2.6 * out));
        p.turn('Whip.R.00', Math.sin(w * 2.3) * 0.2, 0, 0.3 + Math.sin(w * 3.1) * 0.35);
        p.curl('Whip.R', 0.05 + Math.sin(w * 5.2) * 0.16, 0, Math.sin(w * 3.1 - 0.9) * 0.24);
      },
    },
    // a tier of the cake: arms out for it, catches it (0.9 s), chews, gloats
    Cake: {
      from: 'Idle',
      len: 2.4,
      pose(p, t) {
        const reach = ramp(t, 0, 0.35) * (1 - ramp(t, 0.85, 1));
        const chew = ramp(t, 0.9, 1) * (1 - ramp(t, 1.6, 1.75));
        const smug = ramp(t, 1.7, 1.95) * (1 - ramp(t, 2.2, 2.4));
        p.turn('Crown', -0.35 * reach + 0.15 * chew - 0.25 * smug, 0, 0.16 * Math.sin(t * 9) * smug);
        p.turn('Jaw', 0.8 * reach + 0.35 * Math.max(0, Math.sin((t - 0.9) * 22)) * chew);
        p.lift('Core', 0.12 * reach - 0.06 * chew * Math.max(0, Math.sin((t - 0.9) * 22)));
        for (const a of ['Snare', 'Lash']) {
          p.arms(a, 0.5 * reach, 0.9 * reach + 0.8 * chew + 0.7 * smug);
          for (const [side, s] of [['L', 1], ['R', -1]]) p.curl(`${a}.${side}`, 0, -s * 0.28 * (chew + smug), -s * 0.1 * smug);
        }
        for (const side of ['L', 'R']) p.curl(`Whip.${side}`, 0.12 * reach + 0.15 * Math.sin(t * 9) * smug);
      },
    },
  },
};

// A clip's pose at every frame: per frame, per joint, the matrix that takes a
// vertex from its bind pose to where it is (joint world × inverse bind).
// Also a few joints' places, for reading the clip (feet, hands).
export function bakeClip(a, name) {
  if (a.baked.has(name)) return a.baked.get(name);
  const made = MADE[a.id]?.[name];
  const clip = a.clips.get(made?.from ?? name);
  if (!clip) return null;
  const len = made?.len ?? clip.duration;
  const scene = cloneSkinned(a.scene);
  let mesh = null;
  scene.traverse((o) => {
    if (!mesh && o.isSkinnedMesh) mesh = o;
  });
  const bones = mesh.skeleton.bones;
  const inv = mesh.skeleton.boneInverses;
  const mixer = new THREE.AnimationMixer(scene);
  mixer.clipAction(clip).play();
  const n = Math.max(1, Math.round(len * CAST_FPS)) + 1; // (both ends)
  const J = bones.length;
  const frames = new Float32Array(n * J * 16);
  const joints = new Map(bones.map((b, j) => [b.name, j]));
  const places = new Float32Array(n * J * 3);
  const m = new THREE.Matrix4();
  for (let f = 0; f < n; f++) {
    const t = Math.min(f / CAST_FPS, len - 1e-4);
    mixer.setTime(made ? t % clip.duration : t);
    scene.updateMatrixWorld(true);
    // (fresh: the mixer leaves alone whatever hasn't moved since its last frame, so what the pose did to it has to be undone)
    const was = made?.fresh && bones.map((b) => [b.position.clone(), b.quaternion.clone()]);
    if (made) {
      made.pose(poser(bones), t);
      scene.updateMatrixWorld(true);
    }
    for (let j = 0; j < J; j++) {
      m.multiplyMatrices(bones[j].matrixWorld, inv[j]);
      m.premultiply(mesh.bindMatrixInverse).multiply(mesh.bindMatrix);
      m.toArray(frames, (f * J + j) * 16);
      places[(f * J + j) * 3] = bones[j].matrixWorld.elements[12];
      places[(f * J + j) * 3 + 1] = bones[j].matrixWorld.elements[13];
      places[(f * J + j) * 3 + 2] = bones[j].matrixWorld.elements[14];
    }
    if (was) was.forEach(([p, q], j) => (bones[j].position.copy(p), bones[j].quaternion.copy(q)));
  }
  mixer.stopAllAction();
  const baked = { name, frames, places, joints, n, J, len };
  a.baked.set(name, baked);
  return baked;
}

// The frame of a baked clip at time t (looped, or held at the end)
export function frameAt(b, t, loop) {
  const f = Math.floor(t * CAST_FPS + 1e-6);
  const last = b.n - 1;
  if (loop) return ((f % last) + last) % last;
  return Math.max(0, Math.min(last, f));
}

// A walk's ground speed at play rate 1 (m/s, at the model's own size): how
// fast its lower foot (the planted one) moves back under the body
export function groundSpeed(b, feet) {
  const js = feet.map((f) => b.joints.get(node(f))).filter((j) => j !== undefined);
  if (!js.length) return 1;
  const at = (f, j, k) => b.places[(f * b.J + j) * 3 + k];
  let sum = 0;
  let n = 0;
  for (let f = 0; f < b.n - 1; f++) {
    let low = js[0];
    for (const j of js) if (at(f, j, 1) < at(f, low, 1)) low = j;
    sum += Math.abs(at(f + 1, low, 2) - at(f, low, 2)) * CAST_FPS;
    n++;
  }
  return n ? sum / n : 1;
}

// When a clip's blow lands: the frame its hands (or whatever joints) reach
// furthest forward, as a time
export function reachTime(b, ends) {
  const js = ends.map((e) => b.joints.get(node(e))).filter((j) => j !== undefined);
  let best = 0;
  let at = 0;
  for (let f = 0; f < b.n; f++) {
    for (const j of js) {
      const z = b.places[(f * b.J + j) * 3 + 2];
      if (z > best) {
        best = z;
        at = f;
      }
    }
  }
  return at / CAST_FPS;
}

// ---------- A crowd: one kind of hotdog, instanced and skinned on the GPU ----------

const CHUNK = 16; // the joint texture grows in rows of this many dogs

export class CastCrowd {
  // a: the loaded model; max: how many at once; make(opts): a material (with
  // the PS1 patch); scene: where to add it
  constructor(a, max, make, scene) {
    this.a = a;
    this.max = max;
    this.J = a.skeleton.bones.length;
    this.rows = 0;
    this.texture = null;
    this.data = null;
    this.uniform = { value: null };
    this.grow(CHUNK);
    this.meshes = [];
    const J = this.J;
    const uniform = this.uniform;
    for (const src of a.meshes) {
      const material = castMaterial(src.material, make);
      const before = material.onBeforeCompile;
      material.onBeforeCompile = (shader, renderer) => {
        before?.call(material, shader, renderer);
        shader.uniforms.uCastJoints = uniform;
        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <skinning_pars_vertex>',
            `uniform highp sampler2D uCastJoints;
            in vec4 skinIndex;
            in vec4 skinWeight;
            mat4 castJoint(float j) {
              int x = int(j) * 4;
              int y = gl_InstanceID;
              return mat4(texelFetch(uCastJoints, ivec2(x, y), 0), texelFetch(uCastJoints, ivec2(x + 1, y), 0),
                texelFetch(uCastJoints, ivec2(x + 2, y), 0), texelFetch(uCastJoints, ivec2(x + 3, y), 0));
            }`,
          )
          .replace(
            '#include <skinbase_vertex>',
            `mat4 castSkin = skinWeight.x * castJoint(skinIndex.x) + skinWeight.y * castJoint(skinIndex.y)
              + skinWeight.z * castJoint(skinIndex.z) + skinWeight.w * castJoint(skinIndex.w);`,
          )
          .replace('#include <skinnormal_vertex>', 'objectNormal = (castSkin * vec4(objectNormal, 0.0)).xyz;')
          .replace('#include <skinning_vertex>', 'transformed = (castSkin * vec4(transformed, 1.0)).xyz;');
      };
      const key = material.customProgramCacheKey?.() ?? '';
      material.customProgramCacheKey = () => `${key}-cast${J}`;
      const mesh = new THREE.InstancedMesh(src.geometry, material, max);
      mesh.count = 0;
      mesh.frustumCulled = false; // (the joints, not the instance matrices, place them)
      for (let i = 0; i < max; i++) mesh.setColorAt(i, new THREE.Color(1, 1, 1));
      scene.add(mesh);
      this.meshes.push(mesh);
    }
  }

  grow(rows) {
    rows = Math.min(this.max, Math.max(rows, CHUNK));
    if (rows <= this.rows) return;
    const data = new Float32Array(this.J * 16 * rows);
    if (this.data) data.set(this.data);
    const texture = new THREE.DataTexture(data, this.J * 4, rows, THREE.RGBAFormat, THREE.FloatType);
    texture.magFilter = texture.minFilter = THREE.NearestFilter;
    texture.generateMipmaps = false;
    texture.needsUpdate = true;
    this.texture?.dispose();
    this.texture = texture;
    this.data = data;
    this.rows = rows;
    this.uniform.value = texture;
  }

  // Dog i: frame f of baked clip b, placed by `world`, flashed bright by `glow`
  // (`tint`: its own colour, over its kind's)
  // (`from`: { b, f, k }, blended in from that frame of another clip, k of the way)
  set(i, world, b, f, glow, tint = null, from = null) {
    if (i >= this.rows) this.grow(Math.ceil((i + 1) / CHUNK) * CHUNK);
    const w = world.elements;
    let src = b.frames;
    const out = this.data;
    let o = i * this.J * 16;
    let s = f * this.J * 16;
    if (from && from.k < 1) {
      const size = this.J * 16;
      const was = (from.f ?? 0) * size;
      const mix = (this.mix ??= new Float32Array(size));
      for (let n = 0; n < size; n++) mix[n] = from.b.frames[was + n] + (src[s + n] - from.b.frames[was + n]) * from.k;
      src = mix;
      s = 0;
    }
    for (let j = 0; j < this.J; j++, o += 16, s += 16) {
      // out = world × src (column-major 4×4)
      for (let c = 0; c < 4; c++) {
        const b0 = src[s + c * 4];
        const b1 = src[s + c * 4 + 1];
        const b2 = src[s + c * 4 + 2];
        const b3 = src[s + c * 4 + 3];
        out[o + c * 4] = w[0] * b0 + w[4] * b1 + w[8] * b2 + w[12] * b3;
        out[o + c * 4 + 1] = w[1] * b0 + w[5] * b1 + w[9] * b2 + w[13] * b3;
        out[o + c * 4 + 2] = w[2] * b0 + w[6] * b1 + w[10] * b2 + w[14] * b3;
        out[o + c * 4 + 3] = w[3] * b0 + w[7] * b1 + w[11] * b2 + w[15] * b3;
      }
    }
    const g = 1 + glow * 3;
    const t = tint ?? this.tint;
    _glow.setRGB(g * (t?.[0] ?? 1), g * (t?.[1] ?? 1), g * (t?.[2] ?? 1));
    for (const mesh of this.meshes) mesh.setColorAt(i, _glow);
  }

  // Dog i, once it's set: some joints (its eyes) turned by `yaw` about where
  // they sit in the model, and swollen by `size`
  aim(i, joints, yaw, size) {
    const out = this.data;
    const c = Math.cos(yaw) * size;
    const s = Math.sin(yaw) * size;
    for (const j of joints) {
      const at = _at.setFromMatrixPosition(_inv.copy(this.a.skeleton.boneInverses[j]).invert());
      // about its own middle: move there, turn and swell, move back
      _turn.set(c, 0, s, at.x - c * at.x - s * at.z, 0, size, 0, at.y - size * at.y, -s, 0, c, at.z + s * at.x - c * at.z, 0, 0, 0, 1);
      const o = (i * this.J + j) * 16;
      _inv.fromArray(out, o).multiply(_turn).toArray(out, o);
    }
  }

  // This frame's count: the meshes draw that many, and the joints go up
  finish(count) {
    for (const mesh of this.meshes) {
      mesh.count = count;
      mesh.visible = count > 0;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
    if (count > 0) this.texture.needsUpdate = true;
  }
}
const _glow = new THREE.Color();
const _inv = new THREE.Matrix4();
const _turn = new THREE.Matrix4();
const _at = new THREE.Vector3();

// ---------- A figure: one character, with its own mixer ----------

// The other players' bodies. Loops (Idle, Walk, Run) blend by speed; a move
// (a swing, a shot) plays once over them; a held block pauses its clip.
export class CastFigure {
  constructor(a, make) {
    this.a = a;
    this.root = cloneSkinned(a.scene);
    this.root.traverse((o) => {
      if (!o.isSkinnedMesh) return;
      o.material = [o.material].flat().map((m) => castMaterial(m, make));
      if (o.material.length === 1) o.material = o.material[0];
      o.frustumCulled = false;
    });
    this.mixer = new THREE.AnimationMixer(this.root);
    this.loops = {};
    for (const name of ['Idle', 'Walk', 'Run']) {
      const clip = a.clips.get(name);
      if (!clip) continue;
      const action = this.mixer.clipAction(clip);
      action.play();
      this.loops[name] = action;
    }
    this.move = null; // { name, action, hold }
    this.blend = { Idle: 1, Walk: 0, Run: 0 };
    // each loop's ground speed at rate 1 (m/s), read off its feet
    this.speeds = {};
    for (const name of ['Walk', 'Run']) {
      const b = a.clips.has(name) ? bakeClip(a, name) : null;
      this.speeds[name] = b ? groundSpeed(b, ['Foot.L', 'Foot.R']) : 1;
    }
  }

  has(name) {
    return this.a.clips.has(name);
  }

  // speed: their ground speed (m/s); back: walking backwards
  locomote(speed, back) {
    const L = this.loops;
    const walk = this.speeds.Walk || 1;
    const run = this.speeds.Run || walk;
    // idle under 0.3 m/s, walk to the walk's own pace, then into the run
    const moving = Math.min(1, Math.max(0, (speed - 0.3) / 0.5));
    const toRun = L.Run ? Math.min(1, Math.max(0, (speed - walk) / Math.max(0.1, run - walk))) : 0;
    this.blend = { Idle: 1 - moving, Walk: moving * (1 - toRun), Run: moving * toRun };
    const dir = back ? -1 : 1;
    if (L.Walk) L.Walk.timeScale = dir * Math.min(3, Math.max(0.5, speed / walk));
    if (L.Run) L.Run.timeScale = dir * Math.min(3, Math.max(0.5, speed / run));
  }

  // Play a move once (rate: play speed), over the loops; hold: pause at that time (s)
  play(name, rate = 1, hold = null) {
    const clip = this.a.clips.get(name);
    if (!clip) return;
    if (this.move?.name !== name || hold === null) {
      this.move?.action.stop();
      const action = this.mixer.clipAction(clip);
      action.reset();
      action.setLoop(THREE.LoopOnce, 1);
      action.clampWhenFinished = true;
      action.setEffectiveWeight(1);
      action.play();
      this.move = { name, action, hold };
    }
    const action = this.move.action;
    action.timeScale = rate;
    if (hold !== null && action.time >= hold) {
      action.time = hold;
      action.paused = true;
    } else action.paused = false;
    this.move.hold = hold;
  }

  // Let go of a held move (a block lowered): it plays on to its end
  release(name) {
    if (this.move?.name === name && this.move.hold !== null) {
      this.move.hold = null;
      this.move.action.paused = false;
    }
  }

  get moving() {
    const m = this.move;
    return !!m && (m.hold !== null || m.action.time < m.action.getClip().duration - 1e-3);
  }

  // Advance the clips; the loops fade out under a move, back in after
  update(dt) {
    const m = this.move;
    const busy = this.moving;
    for (const [name, action] of Object.entries(this.loops)) action.weight = busy ? 0 : this.blend[name] ?? 0;
    if (m && !busy) {
      m.action.stop();
      this.move = null;
    }
    this.mixer.update(dt);
  }

  dispose() {
    this.mixer.stopAllAction();
    this.root.traverse((o) => {
      if (!o.isSkinnedMesh) return;
      for (const m of [o.material].flat()) m.dispose();
    });
  }
}

// ---------- One model playing its clips (CastViewmodel, CastActor) ----------

// FirstPerson.glb: the Groom's right arm, champagne bottle, in
// camera space (metres, -Z forward), to hang on the camera as it is. Idle
// loops; BottleAttack and CorkSpray each start and end in Idle's grip
// and switch props partway, so clips cut from one to the next and never
// blend. A one-shot goes back to Idle when it ends.
export class CastViewmodel {
  constructor(a, make) {
    this.a = a;
    this.root = cloneSkinned(a.scene);
    this.root.traverse((o) => {
      if (!o.isSkinnedMesh) return;
      o.material = castMaterial(o.material, make);
      o.frustumCulled = false; // (the props move far from the bind pose)
    });
    this.mixer = new THREE.AnimationMixer(this.root);
    this.current = null;
    this.play('Idle', 0, 1, true);
  }

  // Play a clip from time `from` (s) at `rate`, cutting whatever was playing
  play(name, from = 0, rate = 1, loop = false) {
    const clip = this.a.clips.get(name);
    if (!clip) return;
    this.current?.action.stop();
    const action = this.mixer.clipAction(clip);
    action.reset();
    action.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
    action.clampWhenFinished = true;
    action.timeScale = rate;
    action.time = from;
    action.paused = false;
    action.play();
    this.current = { name, action, loop, hold: null };
    // stop() restores the bind pose. Sample the new clip before the next
    // render, even if the 24 Hz animation clock hasn't ticked yet.
    this.mixer.update(0);
  }

  // Hold a clip at time t (a wind-up), starting it there if it isn't playing
  hold(name, t) {
    if (this.current?.name !== name || this.current.hold === null) this.play(name, t, 1);
    if (!this.current) return;
    this.current.hold = t;
    const changed = this.current.action.time !== t;
    this.current.action.time = t;
    this.current.action.paused = true;
    if (changed) this.mixer.update(0);
  }

  get name() {
    return this.current?.name;
  }

  get time() {
    return this.current?.action.time ?? 0;
  }

  // A joint's world position (for effects: Muzzle, BottleCork, BottleBase)
  joint(name, out) {
    const j = this.root.getObjectByName(node(name));
    return j ? j.getWorldPosition(out) : null;
  }

  update(dt) {
    const c = this.current;
    if (c && !c.loop && c.hold === null && c.action.time >= c.action.getClip().duration - 1e-3) this.play('Idle', 0, 1, true);
    this.mixer.update(dt);
  }
}

// The same player of clips, for scenery: the cart guy and his cart
export const CastActor = CastViewmodel;
