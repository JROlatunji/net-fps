// His robots, moving the tables about in the wedding's bar (three.js), for leaves.js: surgeons, every one, as there's nobody else to wait on. One for each
// leaf that has to go somewhere comes down through the ceiling, gets hold of the end of it, hauls it over in three goes, slams it home, and is off
// back up where it came from. After the practice they bring the tables down with them. Mind out from under (tables.js land)! And some of them don't go
// back: once one's put its table down the host has a real one stood there (horde.js ROBOT), and this one's out of the way. When, and where: tables.js.

import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { castMaterial, castModel } from './cast.js';
import { CHEM, UP } from './level2.js';
import { ROBOT } from './horde.js';
import { LEAF, OFF, stands } from './tables.js';

const HIGH = CHEM.top + 0.6; // out of sight, above the cloth
const HAUL = LEAF.lands + LEAF.grip; // s in that it starts to move
const STAY = 1.1; // s it stands back and looks at it
const GO = 0.6; // s to go
const HIT = 17 / 24; // s into its Slam that it hits
const BIG = 1.12; // as it's made, times (the ceiling's only 3.6 m up)
const FPS = 24;
const clamp = (v) => Math.max(0, Math.min(1, v));
// Three heaves, each with a rest after it
const heave = (u) => {
  const n = Math.min(2, Math.floor(u * 3));
  return (n + clamp((u * 3 - n) / 0.72) ** 0.7) / 3;
};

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
    return { root, shade, mixer, name: '', held: 0, play(name, rate = 1, once = false) {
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
  // all: [{ leaf (tables.js LEAVES), o (its table, leaves.js), out: is it going out, or back in }, or { table (three.js), n: which of CHEM.benches, wait: s }]
  come(all) {
    this.off();
    this.jobs = all.map((job, n) => {
      const fig = (this.pool[n] ??= this.figure());
      if (fig) (fig.name = ''), fig.mixer.stopAllAction(), (fig.act = null);
      return { ...job, fig, t: -(job.wait ?? 0), from: job.o?.k };
    });
  }
  off() {
    for (const j of this.jobs) if (j.fig) j.fig.root.visible = j.fig.shade.visible = false;
    for (const j of this.jobs) if (j.table) (j.table.visible = true), (j.table.position.y = 0);
    this.jobs = [];
  }
  // (and it moves the table: o.k, how far out it is)
  update(dt) {
    for (const j of this.jobs) {
      j.t += dt;
      const { t, fig, o } = j;
      const to = j.out ? 1 : 0;
      const shuts = j.table ? LEAF.lands : LEAF.takes;
      const u = j.table ? 0 : clamp((t - HAUL) / (LEAF.takes - HAUL - 0.1));
      const fall = clamp(t / LEAF.lands) ** 2;
      let [x, z] = [0, 0];
      if (j.table) {
        const [x0, x1, at] = CHEM.benches[j.n];
        [x, z] = [(x0 + x1) / 2, at - OFF];
        j.table.visible = t > 0;
        // (and it bounces, once)
        j.table.position.y = t < LEAF.lands ? (HIGH - UP) * (1 - fall) : 0.14 * Math.max(0, Math.sin(clamp((t - LEAF.lands) / 0.22) * Math.PI));
      } else {
        o.k = j.from + (to - j.from) * heave(u);
        [x, z] = stands(j.leaf, o.k);
      }
      const beat = (at) => t >= at && t - dt < at;
      const along = j.table ? [-6, -2, 2, 6].map((d) => x + d).filter((v) => v > CHEM.benches[j.n][0] && v < CHEM.benches[j.n][1]) : [x];
      if (beat(0.02)) for (const v of along) this.bits(v, CHEM.top - 0.3, z, 7);
      if (beat(LEAF.lands)) for (const v of along) this.bits(v, UP + 0.2, z + (j.table ? OFF : 0), 9), this.jolt(v, z, j.table ? 0.6 : 0.4);
      if (!j.table && beat(LEAF.takes)) this.jolt(x, z, 0.3), j.out && this.bits(x, UP + 1, z + 1, 6);
      if (!fig || j.left) continue;
      fig.root.visible = fig.shade.visible = t > 0;
      if (t <= 0) continue;
      // (the one that's staying is stood there: this one's done)
      if (t > shuts + 0.2 && [...this.game.dogs.values()].some((d) => d.kind === ROBOT && Math.hypot(d.x - x, d.z - z) < 1.5)) {
        j.left = true;
        fig.root.visible = fig.shade.visible = false;
        continue;
      }
      const end = shuts + (j.table ? LEAF.look + 0.5 : STAY);
      const off = clamp((t - end) / GO);
      fig.root.visible = off < 1;
      fig.shade.visible = off < 1;
      if (off >= 1) continue;
      const down = clamp(1 - Math.abs(t - LEAF.lands - 0.08) / 0.2) * (t > LEAF.lands - 0.02 ? 1 : 0); // (its legs give, as it lands)
      const crouch = clamp((t - end + 0.22) / 0.2) * (1 - clamp(off * 6));
      const y = off > 0 ? UP + (HIGH - UP) * off ** 2 : HIGH + (UP - HIGH) * fall;
      const pulling = u > 0 && u < 1 && (u * 3) % 1 < 0.72;
      const way = j.table ? 0 : Math.sign((to - j.from) * -j.leaf[3]); // (which way it's going: 1 east)
      fig.root.position.set(x, y, z);
      fig.root.scale.set(1 + 0.12 * (down + crouch), 1 - 0.24 * (down + 0.7 * crouch), 1 + 0.12 * (down + crouch)).multiplyScalar(BIG);
      // (looking at you over the table, and leaning into it)
      const lean = (fig.lean = (fig.lean ?? 0) + ((pulling ? 1 : 0) - (fig.lean ?? 0)) * Math.min(1, dt * 9));
      fig.root.rotation.set(0.1 * lean, 0.35 * way * lean, -0.16 * way * lean, 'YXZ');
      if (j.table ? t > LEAF.lands + 0.15 && t < LEAF.lands + 1.2 : t >= LEAF.takes - HIT / 1.4 && t < end - 0.1) fig.play('Slam', 1.4, true);
      else if (u > 0 && u < 1) fig.play('Walk', pulling ? 1.6 * way : 0.15);
      else fig.play('Idle', 1.5);
      fig.held += dt;
      if (fig.held > 1 / FPS) fig.mixer.update(fig.held), (fig.held = 0);
      fig.shade.position.set(x, UP + 0.03, z);
      const near = 1 - clamp((y - UP) / (HIGH - UP));
      fig.shade.scale.setScalar(1.4 - 0.4 * near);
      fig.shade.material.opacity = 0.15 + 0.3 * near;
    }
    if (this.jobs.length && this.jobs.every((j) => j.t > LEAF.takes + STAY + GO)) this.off();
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
