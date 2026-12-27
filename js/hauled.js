// Everybody else, being pulled back to their checkpoint on level 3 by the space magnet (the Groom, Dec 27: you only ever saw your own, from inside it). checkpoints.js has yours, and the
// field lines; this is their body: off the way your own eyes go, by the chest, with everything else trailing. Only what you see: the host still says where they are, and it's leapsrun.js
// that puts them back. How they look doing it is Claude's, NOT approved.
import * as THREE from 'three';

const TURN = 0.18; // s to be swung round to face it
const LATE = 0.6; // s they're kept there, at most, till you hear they're back
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
// How far along you are, and it's the same for your own eyes (checkpoints.js reel). k: 0 to 1, how much of the time's gone
export const along = (k) => Math.min(1, k) ** 2.4;

export class Haul {
  // av: one of the others (game.js remote); to: [x, y, z, yaw] of their checkpoint; s: how long it takes
  constructor(av, to, s) {
    const { position: p, rotation: r } = av.group;
    Object.assign(this, { av, s, t: 0, from: p.clone(), to: new THREE.Vector3(...to), yaw: r.y, end: to[3], chest: p.clone() });
    const d = this.to.clone().sub(p);
    const flat = Math.hypot(d.x, d.z);
    this.face = flat > 0.5 ? Math.atan2(-d.x, -d.z) : r.y;
    // (from stood up: right over, for one that's straight ahead; not at all, for one that's overhead)
    this.tip = Math.min(1.35, Math.atan2(flat, Math.max(0, d.y)));
  }
  // After the game's put them where the host says (game.js updateRemotePlayers). m: that. Gives back false once it's done
  update(m, dt) {
    this.t += dt;
    const { av, t, s } = this;
    if (t > s && (t > s + LATE || this.to.distanceTo(m) < 3)) return this.stop();
    const { group, body } = av;
    const k = t / s;
    group.position.copy(this.from).lerp(this.to, along(k));
    // (round to it at once, and the way you come back facing as they're set down)
    const turn = (a, b, q) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * q;
    const down = soft((k - 0.86) / 0.14);
    group.rotation.y = turn(turn(this.yaw, this.face, soft(t / TURN)), this.end, down);
    const lean = soft(t / 0.22) * (1 - down) * this.tip;
    body.rotation.set(-lean, 0, 0.1 * Math.sin(t * 31) * (1 - down));
    (av.speed = 0), (av.back = 0);
    if (av.flyer) av.flyer.haul = 1 - down;
    // (where it's got them by)
    this.chest.set(-Math.sin(group.rotation.y) * Math.sin(lean), Math.cos(lean), -Math.cos(group.rotation.y) * Math.sin(lean)).multiplyScalar(1.15).add(group.position);
    return true;
  }
  stop() {
    if (this.av.flyer) this.av.flyer.haul = 0;
    return false;
  }
}
