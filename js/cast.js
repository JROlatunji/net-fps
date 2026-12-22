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
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';

export const CAST_FPS = 24;

// Game id (the player characters and the hotdog kinds)
// → the roster's file
export const CAST_FILES = {
  maid: 'MaidOfHonour', flower: 'FlowerGirl', ring: 'RingBearer', bartender: 'Bartender', ex: 'ExGirlfriend',
  groom: 'Jamal',
  manager: 'VenueManager',
  crasher: 'WeddingCrasher',
  bestman: 'BestMan',
  photo: 'Photographer',
  caterer: 'Caterer',
  dj: 'WeddingDJ',
  frank: 'Frank',
  bruiser: 'Bruiser',
  corndog: 'Shieldbearer',
  lasso: 'LinkLasso',
  wiener: 'WienerDog',
  dogfather: 'DogFather',
  // the Franken-Mass, Level 1's mini-boss at the Canal Street gate (FrankenMass-Complete.zip, Dec 21)
  franken: 'FrankenMass',
  // the Sauerkraut Bomber (Sauerkraut-Bomber.zip)
  bomber: 'SauerkrautBomber',
  // the Groom's own first-person arm, bottle (Last-Call-First-Person.zip)
  firstperson: 'FirstPerson',
  exHands: 'ExHands', maidHands: 'MaidHands', crasherHands: 'CrasherHands', ringHands: 'RingHands', flowerHands: 'FlowerHands', bartenderHands: 'BartenderHands',
  // the regular cart guy and his hotdog cart (The-Walk-Up.zip)
  cartguy: 'CartGuy',
  hotdogcart: 'HotdogCart',
  cake: 'WeddingCake',
};

// The playable characters' ids (as ui.js, net.js and p2p.js know them)
export const PLAYER_IDS = ['maid', 'flower', 'ring', 'bartender', 'ex', 'groom', 'manager', 'crasher', 'bestman', 'photo', 'caterer', 'dj'];


const node = (name) => THREE.PropertyBinding.sanitizeNodeName(name);
const assets = new Map();

// Load every model (in parallel). Resolves with the number loaded; a model
// that fails is left out (the game draws its old figure for it).
export async function loadCast(base = 'models/roster/') {
  const loader = new GLTFLoader();
  const ids = Object.keys(CAST_FILES);
  const results = await Promise.allSettled(ids.map((id) => loader.loadAsync(`${base}${CAST_FILES[id]}.glb${['groom', 'bestman', 'firstperson'].includes(id) ? '?v=bottles1' : id === 'maidHands' ? '?v=rose2' : ['maid','flower','ex'].includes(id) ? '?v=skin4' : id === 'ring' ? '?v=pendant1' : ''}`)));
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
  if (id === 'cake') return gltf.scene; // Static prop with ordered tier geometry.
  const scene = gltf.scene;
  scene.updateMatrixWorld(true);
  const meshes = [];
  scene.traverse((o) => {
    if (o.isSkinnedMesh) meshes.push(o);
  });
  const skeleton = meshes[0].skeleton;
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
  return make(opts);
}

// ---------- Clips, baked for the crowd ----------

// A clip's pose at every frame: per frame, per joint, the matrix that takes a
// vertex from its bind pose to where it is (joint world × inverse bind).
// Also a few joints' places, for reading the clip (feet, hands).
export function bakeClip(a, name) {
  if (a.baked.has(name)) return a.baked.get(name);
  const clip = a.clips.get(name);
  if (!clip) return null;
  const scene = cloneSkinned(a.scene);
  let mesh = null;
  scene.traverse((o) => {
    if (!mesh && o.isSkinnedMesh) mesh = o;
  });
  const bones = mesh.skeleton.bones;
  const inv = mesh.skeleton.boneInverses;
  const mixer = new THREE.AnimationMixer(scene);
  mixer.clipAction(clip).play();
  const n = Math.max(1, Math.round(clip.duration * CAST_FPS)) + 1; // (both ends)
  const J = bones.length;
  const frames = new Float32Array(n * J * 16);
  const joints = new Map(bones.map((b, j) => [b.name, j]));
  const places = new Float32Array(n * J * 3);
  const m = new THREE.Matrix4();
  for (let f = 0; f < n; f++) {
    mixer.setTime(Math.min(f / CAST_FPS, clip.duration - 1e-4));
    scene.updateMatrixWorld(true);
    for (let j = 0; j < J; j++) {
      m.multiplyMatrices(bones[j].matrixWorld, inv[j]);
      m.premultiply(mesh.bindMatrixInverse).multiply(mesh.bindMatrix);
      m.toArray(frames, (f * J + j) * 16);
      places[(f * J + j) * 3] = bones[j].matrixWorld.elements[12];
      places[(f * J + j) * 3 + 1] = bones[j].matrixWorld.elements[13];
      places[(f * J + j) * 3 + 2] = bones[j].matrixWorld.elements[14];
    }
  }
  mixer.stopAllAction();
  const baked = { name, frames, places, joints, n, J, len: clip.duration };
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
  set(i, world, b, f, glow, tint = null) {
    if (i >= this.rows) this.grow(Math.ceil((i + 1) / CHUNK) * CHUNK);
    const w = world.elements;
    const src = b.frames;
    const out = this.data;
    let o = i * this.J * 16;
    let s = f * this.J * 16;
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
