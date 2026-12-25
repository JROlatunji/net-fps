// His robots, bringing the tables down into the wedding's bar (three.js), for leaves.js: surgeons, every one, as there's nobody else to wait on. Mind out from
// under (tables.js land)! Some of them don't go back: once one's put its table down the host has a real one stood there (horde.js ROBOT), and this one's out
// of the way. When, and where: tables.js. The ones who shut the rows while you're carrying it: wallview.js.

import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { castMaterial, castModel } from './cast.js';
import { CHEM, UP } from './level2.js';
import { ROBOT } from './horde.js';
import { LEAF, OFF } from './tables.js';

const HIGH = CHEM.top + 0.6; // out of sight, above the cloth
const GO = 0.6; // s to go
const BIG = 1.12; // as it's made, times (the ceiling's only 3.6 m up)
const FPS = 24;
const clamp = (v) => Math.max(0, Math.min(1, v));

export class Movers {
  constructor(room, game) {
    Object.assign(this, { room, game, pool: [], jobs: [] });
  }
  figure() {
    const a = castModel('robot');
    if (!a) return null;
    const root = clone(a.scene);
    root.traverse((o) => {
      if (!o.isSkinnedMesh) return;
      o.material = castMaterial(o.material, (m) => this.game.lambert(m.emissive ? m : { ...m, emissive: new THREE.Color(0x8d8578), emissiveMap: m.map })); // (lit up, or you'd lose it against the wall)
      o.frustumCulled = false;
    });
    this.room.add(root);
    const shade = new THREE.Mesh(new THREE.CircleGeometry(1, 14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0, depthWrite: false }));
    this.room.add(shade);
    const mixer = new THREE.AnimationMixer(root);
    return { root, shade, mixer, name: '', held: 0,
      // squash: 0 to 1, its legs giving; lean: how it's pulling, -1 to 1 (1 east)
      place(x, y, z, squash = 0, lean = 0) {
        root.position.set(x, y, z);
        root.scale.set(1 + 0.12 * squash, 1 - 0.22 * squash, 1 + 0.12 * squash).multiplyScalar(BIG);
        root.rotation.set(0.1 * Math.abs(lean), 0.35 * lean, -0.16 * lean, 'YXZ');
        const near = 1 - clamp((y - UP) / (HIGH - UP));
        shade.position.set(x, UP + 0.03, z);
        shade.scale.setScalar(1.4 - 0.4 * near);
        shade.material.opacity = 0.15 + 0.3 * near;
      },
      // (in steps, as everything in here moves)
      step(dt) {
        this.held += dt;
        if (this.held > 1 / FPS) mixer.update(this.held), (this.held = 0);
      },
      play(name, rate = 1, once = false) {
      if (this.name === name) return this.act && (this.act.timeScale = rate);
      this.name = name;
      const old = this.act;
      this.act = mixer.clipAction(a.clips.get(name)).reset();
      this.act.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
      this.act.clampWhenFinished = true;
      this.act.timeScale = rate;
      this.act.play();
      if (old) this.act.crossFadeFrom(old, 0.1, false);
    } };
  }
  // all: [{ table (three.js), n: which of CHEM.benches, wait: s }]
  come(all) {
    this.off();
    this.jobs = all.map((job, n) => {
      const fig = (this.pool[n] ??= this.figure());
      if (fig) (fig.name = ''), fig.mixer.stopAllAction(), (fig.act = null);
      return { ...job, fig, t: -job.wait };
    });
  }
  off() {
    for (const j of this.jobs) {
      if (j.fig) j.fig.root.visible = j.fig.shade.visible = false;
      j.table.visible = true;
      j.table.position.y = 0;
    }
    this.jobs = [];
  }
  update(dt) {
    for (const j of this.jobs) {
      j.t += dt;
      const { t, fig, table } = j;
      const fall = clamp(t / LEAF.lands) ** 2;
      const [x0, x1, at] = CHEM.benches[j.n];
      const [x, z] = [(x0 + x1) / 2, at - OFF];
      table.visible = t > 0;
      // (and it bounces, once)
      table.position.y = t < LEAF.lands ? (HIGH - UP) * (1 - fall) : 0.14 * Math.max(0, Math.sin(clamp((t - LEAF.lands) / 0.22) * Math.PI));
      const beat = (s) => t >= s && t - dt < s;
      const along = [-6, -2, 2, 6].map((d) => x + d).filter((v) => v > x0 && v < x1);
      if (beat(0.02)) for (const v of along) this.bits(v, CHEM.top - 0.3, z, 7);
      if (beat(LEAF.lands)) for (const v of along) this.bits(v, UP + 0.2, at, 9), this.jolt(v, z, 0.6);
      if (!fig || j.left) continue;
      fig.root.visible = fig.shade.visible = t > 0;
      if (t <= 0) continue;
      // (the one that's staying is stood there: this one's done)
      if (t > LEAF.lands + 0.2 && [...this.game.dogs.values()].some((d) => d.kind === ROBOT && Math.hypot(d.x - x, d.z - z) < 1.5)) {
        j.left = true;
        fig.root.visible = fig.shade.visible = false;
        continue;
      }
      const end = LEAF.lands + LEAF.look + 0.5;
      const off = clamp((t - end) / GO);
      fig.root.visible = fig.shade.visible = off < 1;
      if (off >= 1) continue;
      const down = clamp(1 - Math.abs(t - LEAF.lands - 0.08) / 0.2) * (t > LEAF.lands - 0.02 ? 1 : 0); // (its legs give, as it lands)
      const crouch = clamp((t - end + 0.22) / 0.2) * (1 - clamp(off * 6));
      fig.place(x, off > 0 ? UP + (HIGH - UP) * off ** 2 : HIGH + (UP - HIGH) * fall, z, down + crouch);
      if (t > LEAF.lands + 0.15 && t < LEAF.lands + 1.2) fig.play('Slam', 1.4, true);
      else fig.play('Idle', 1.5);
      fig.step(dt);
    }
    if (this.jobs.length && this.jobs.every((j) => j.t > LEAF.lands + LEAF.look + 0.5 + GO)) this.off();
  }
  bits(x, y, z, n) {
    this.game.burstChunks(x, y, z, 0, 0, n, 2.5);
  }
  jolt(x, z, k) {
    if (this.game.obs) return;
    const r = Math.hypot(x - this.game.pos.x, z - this.game.pos.z);
    if (r < 14) this.game.shake = Math.max(this.game.shake, k * (1 - r / 16));
  }
}
