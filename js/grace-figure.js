// Grace, as herself: her rigged model (models/level-4/Grace.glb, made by
// scripts/guests/grace/build.py from her photos), for Bridezilla's heart
// (bridezilla.js). One skinned mesh in her gown, crown and veil, and seven
// clips at 24 a second: Idle, Summon, Anchor, Command, Reveal, Brace, Cheer.
// Her face is one of six, cut from her photos (GraceFaces.png, in grace.js's
// mood order), painted over the top-left of her texture when her mood changes.
//
// She folds the way each pilot does into their suit (combine.js's fold): her
// body draws in to nothing while her head stays, full size and more, in the
// socket. close: 0 standing (feet on the bottom of the socket), 1 folded.
//
// Nothing's timed by a clock here: the caller says which clips, how far into
// each and how much of each, every frame, so a scene can be scrubbed and
// replayed exactly. Until she's loaded (or if she can't be) nothing's drawn.

import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MOODS } from './grace.js';

const FACE = 96; // (px: her face, square, in the corner of her 256 px texture)
const FPS = 24;
const STAND = 1.0, FEET = -0.72; // (life size, her feet on the floor of the cockpit in Bridezilla's helmet)
const HEAD = 3.7, AT = new T.Vector3(0, -0.34, -0.05); // (folded: her head this many times life, its root here: her face in the middle)

export function graceFigure(parent) {
  const root = new T.Group();
  parent.add(root);
  let mixer = null, actions = null, paint = null, texture = null, faces = null, mood = null, body = null, head = null, veil = null;
  const at = new T.Vector3(), want = new T.Vector3();
  const ready = Promise.all([
    new GLTFLoader().loadAsync('models/level-4/Grace.glb'),
    new T.ImageLoader().loadAsync('models/level-4/GraceFaces.png'),
  ]).then(([gltf, strip]) => {
    const scene = gltf.scene;
    faces = strip;
    scene.traverse((o) => {
      if (!o.isMesh) return;
      o.frustumCulled = false;
      const src = o.material;
      const image = src.map.image;
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      paint = canvas.getContext('2d');
      paint.drawImage(image, 0, 0);
      texture = new T.CanvasTexture(canvas);
      texture.flipY = false;
      texture.colorSpace = T.SRGBColorSpace;
      texture.magFilter = texture.minFilter = T.NearestFilter;
      texture.generateMipmaps = false;
      // (the veil's tulle and the crown's flowers are cut out of it)
      o.material = new T.MeshLambertMaterial({ map: texture, alphaTest: 0.5, side: T.DoubleSide });
      src.dispose();
    });
    body = scene;
    head = scene.getObjectByName('Head');
    veil = scene.getObjectByName('Veil1') ?? scene.getObjectByName('Veil.1');
    mixer = new T.AnimationMixer(scene);
    actions = new Map();
    for (const clip of gltf.animations) {
      // (the exporter starts every clip a frame in: back to 0)
      let t0 = Infinity, t1 = 0;
      for (const track of clip.tracks) {
        track.times = track.times.slice();
        t0 = Math.min(t0, track.times[0]);
        t1 = Math.max(t1, track.times[track.times.length - 1]);
      }
      for (const track of clip.tracks) track.shift(-t0);
      clip.duration = Math.round((t1 - t0) * FPS) / FPS;
      const action = mixer.clipAction(clip);
      action.play();
      action.paused = true;
      action.setEffectiveWeight(0);
      actions.set(clip.name, action);
    }
    root.add(scene);
    return root;
  }).catch((error) => {
    console.warn('Grace could not be loaded', error);
    return null;
  });

  // clips: [[name, seconds in, weight], ...]; a looping clip's time wraps.
  function pose(clips, face, close = 0) {
    if (!mixer) return;
    for (const action of actions.values()) action.setEffectiveWeight(0);
    for (const [name, time, weight] of clips) {
      const action = actions.get(name);
      if (!action || weight <= 0) continue;
      const length = action.getClip().duration;
      action.time = LOOPS.has(name) ? ((time % length) + length) % length : Math.min(Math.max(time, 0), length - 1e-4);
      action.setEffectiveWeight(weight);
    }
    mixer.update(0);
    const shrink = T.MathUtils.lerp(1, 0.04, close);
    body.scale.setScalar(STAND * shrink);
    head.scale.setScalar(T.MathUtils.lerp(1, HEAD / STAND, close) / shrink);
    if (veil) veil.scale.setScalar(Math.max(0.001, 1 - close));
    body.position.set(0, 0, 0);
    root.updateMatrixWorld(true);
    root.worldToLocal(head.getWorldPosition(at));
    want.set(0, FEET, 0).add(at).lerp(AT, close);
    body.position.copy(want.sub(at));
    if (face !== mood && faces) {
      mood = face;
      const k = Math.max(0, MOODS.indexOf(face));
      paint.drawImage(faces, k * FACE, 0, FACE, FACE, 0, 0, FACE, FACE);
      texture.needsUpdate = true;
    }
  }
  return { root, ready, pose, length: (name) => actions?.get(name)?.getClip().duration ?? 0 };
}

const LOOPS = new Set(['Idle', 'Anchor', 'Cheer']);
