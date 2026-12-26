// Your own off hand, palm up, with the bride's magnet floating over it (three.js; the Groom, Dec 26, from a photo: the first finger up under it, the rest of them open).
// The arms are hold.js's, whoever you are. For game.js:
//
//   after()  next to Hold's: is it you that's got it? (and the same hand's put away out of your first-person model)
//   view()   next to Hold's: there's your hand, wherever you're looking
//
// herend.js carry puts the magnet at `over`. How it sits is Claude's, NOT approved
import * as THREE from 'three';

const clamp = (v) => Math.max(0, Math.min(1, v));
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const NOTHING = 0.0001;
// Each finger, first to little: how far each joint of it's bent up out of flat
const OPEN = [[0.62, 0.3, 0.2], [0.3, 0.32, 0.25], [0.2, 0.3, 0.25], [0.12, 0.28, 0.25]];

export class Palm {
  constructor(hold) {
    this.hold = hold;
    this.k = this.t = this.pull = 0;
    this.over = V();
  }
  // pull: how hard it's pulling at the door, 0 to 1
  after(c, on, pull, dt) {
    this.k = clamp(this.k + (on ? dt / 0.5 : -dt / 0.25));
    this.pull += (pull - this.pull) * Math.min(1, dt * 6);
    this.t += dt;
    this.role = c.role;
    if (!this.k) return;
    const own = this.hold.own(c.role);
    for (const n of own ? ['Wrist_L', 'Basket'] : []) {
      const b = own.root.getObjectByName(n);
      if (b) this.hold.kept.push([b, b.scale.clone()]), b.scale.setScalar(NOTHING);
    }
  }
  view(camera, motion) {
    const { hold } = this;
    if (!this.k || hold.k) return;
    const arm = hold.armOf(this.role);
    if (!arm) return;
    hold.root.visible = true;
    for (const o of hold.arms.values()) o.flip.visible = o === arm;
    camera.updateMatrixWorld(true);
    const [t, p, m] = [this.t, this.pull, 0.3 + 0.7 * motion];
    // (a phone held upright sees less to the side)
    const x = -0.31 * Math.min(1, camera.aspect / 1.5);
    const at = V(x + 0.004 * m * Math.sin(t * 1.3) + 0.004 * p * Math.sin(t * 53), -0.3 + 0.008 * m * Math.sin(t * 1.9) + 0.07 * p, -0.62 - 0.1 * p);
    const q = camera.quaternion;
    const G = { at: at.clone().applyMatrix4(camera.matrixWorld), f: V(0.3, 0.34, -0.9).applyQuaternion(q), lat: V(0.94, -0.1, 0.32).applyQuaternion(q), open: OPEN };
    hold.pose.call({ k: this.k, t, pull: 0 }, arm, G, camera);
    this.over.set(at.x + 0.035, at.y + 0.25 + 0.012 * Math.sin(t * 2.2), at.z - 0.04).applyMatrix4(camera.matrixWorld);
  }
}
