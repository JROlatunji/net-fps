// Rats hanging on to YOU, in first person (the Groom, Dec 26: they “don't look like they're eating me”): each is a great open mouth, all teeth, right up
// against the screen (models/level-2/RatMaw, made for this). Who's on you is ratrun.js's to say; this only draws them, off the camera, so they're there
// whichever way you look. Round the edges, so you can see to throw it; and all over you once you're buried.

import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { castModel } from './cast.js';

// Where each has got hold: [across, up] of the screen (1 is its edge), how far round it's rolled (rad), and how big (its mouth, by the screen's height).
// The first is on your left arm, then your right, one down over your forehead, and up from your legs. Claude's, NOT approved
const AT = [[-0.8, 0.04, -0.3, 0.44], [0.82, 0.12, 0.34, 0.42], [-0.3, 1.0, 2.9, 0.36], [0.56, -0.8, 0.3, 0.36], [-0.5, -0.84, -0.36, 0.35]];
const FAR = 0.85; // m off the camera: nearer than your hands
const ON = 0.2; // s to land
const OFF = 0.38; // s to go
const SHUT = 0.8; // how far in towards the middle they are when you're under them...
const BIG = 1.12; // ...and how much bigger
const FLAT = 0.6; // squashed towards you by this, or one tooth's as big as the rest of it
const FPS = 24;

export class Maws {
  constructor(camera, layer) {
    this.camera = camera;
    this.layer = layer;
    this.all = AT.map((at, n) => ({ at, n, id: null, t: 0, gone: OFF, fig: null }));
    this.under = 0;
  }
  // (the model's here? If not, they're drawn as everybody else's are: ratson.js)
  get ok() {
    return Boolean(castModel('ratmaw'));
  }
  figure(s) {
    const a = castModel('ratmaw');
    const root = clone(a.scene);
    root.traverse((o) => {
      o.layers.set(this.layer);
      if (!o.isSkinnedMesh) return;
      // (its light's painted on: what's glowing in your hands would wash the teeth out)
      o.material = new THREE.MeshBasicMaterial({ map: o.material.map, vertexColors: true, side: THREE.DoubleSide, fog: false });
      o.frustumCulled = false;
    });
    this.camera.add(root);
    const mixer = new THREE.AnimationMixer(root);
    const play = (name, from = 0, rate = 1, once = false) => {
      if (s.fig.name === name) return;
      mixer.stopAllAction();
      const act = mixer.clipAction(a.clips.get(name)).reset();
      act.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
      act.clampWhenFinished = true;
      act.timeScale = rate;
      act.time = from;
      act.play();
      Object.assign(s.fig, { name, len: act.getClip().duration, act });
    };
    return { root, mixer, play, name: '', held: 0 };
  }
  // ids: the rats on you; cam: what your hands are drawn with; under: you're buried
  update(ids, cam, under, dt, time) {
    this.under += ((under ? 1 : 0) - this.under) * Math.min(1, dt * 7);
    const here = new Set(ids);
    for (const s of this.all) if (s.id !== null && !here.has(s.id)) Object.assign(s, { id: null, gone: 0 });
    for (const id of ids) {
      if (this.all.some((s) => s.id === id)) continue;
      const s = this.all.find((o) => o.id === null && o.gone >= OFF) ?? this.all.find((o) => o.id === null);
      if (s) Object.assign(s, { id, t: 0, gone: 0 });
    }
    const tall = Math.tan((cam.fov * Math.PI) / 360) * FAR;
    const wide = tall * cam.aspect;
    for (const s of this.all) {
      const on = s.id !== null;
      if (!on) s.gone += dt;
      const shown = on || s.gone < OFF;
      if (s.fig) s.fig.root.visible = shown;
      if (!shown) continue;
      s.fig ??= this.figure(s);
      s.t += dt;
      const { fig } = s;
      const [x, y, roll, size] = s.at;
      if (!on) fig.play('Off', 0, 1.3, true);
      else if (s.t < 0.42) fig.play('Latch', 0, 1.2, true);
      else {
        // (not all biting at once)
        const what = under ? 'Frenzy' : 'Gnaw';
        fig.play(what, (s.n * 0.37) % 1, 0.92 + 0.07 * s.n);
      }
      // (in steps, as everything in here moves)
      fig.held += dt;
      if (fig.held > 1 / FPS) fig.mixer.update(fig.held), (fig.held = 0);
      // in from off the edge, a bit too far and back; and off it again
      const u = Math.min(1, s.t / ON);
      const come = 1 - (1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2);
      const go = on ? 0 : (s.gone / OFF) ** 2;
      const out = (1 + 0.9 * come + 1.2 * go) * (1 - (1 - SHUT) * this.under);
      const big = size * (1 + (BIG - 1) * this.under) * (1 - 0.3 * go);
      const tug = on ? Math.sin(time * 9 + s.n * 2) * 0.012 : 0;
      const [px, py] = [(x * out + tug) * wide, (y * out + tug * 0.7 - 0.8 * go) * tall];
      // (its mouth's 1 m high as it's made)
      fig.root.position.set(px, py, -FAR);
      const k = (big * 2 * tall) / 1.05;
      fig.root.scale.set(k, k, k * FLAT);
      // looking right down the lens, wherever it is
      fig.root.rotation.set(Math.atan2(py, FAR) * 0.9, -Math.atan2(px, FAR) * 0.9, roll + 2 * go * Math.sign(x || 1), 'YXZ');
    }
  }
  hide() {
    for (const s of this.all) {
      Object.assign(s, { id: null, gone: OFF });
      if (s.fig) s.fig.root.visible = false;
    }
  }
}
