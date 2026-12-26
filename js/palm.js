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
// Where it all is, in front of your eyes (m; -z's away): your knuckles; which way your fingers go, and across them; your elbow, down at your side; the magnet
// from your knuckles, and how big. (From his photo: palm up, and it's right by you, your elbow at your side: not held out in front of you. He's said)
export const SIT = { at: [-0.29, -0.25, -0.47], f: [0.48, 0.4, -0.72], lat: [0.82, -0.1, 0.52], elbow: [-0.47, -0.64, -0.2], over: [-0.02, 0.165, -0.04], big: 2.1 };
const OPEN = [[0.62, 0.3, 0.2], [0.3, 0.32, 0.25], [0.2, 0.3, 0.25], [0.12, 0.28, 0.25]];

export class Palm {
  constructor(hold) {
    this.hold = hold;
    this.k = this.t = this.pull = 0;
    this.over = V();
    this.sit = SIT;
    this.big = SIT.big;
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
    const x = SIT.at[0] * Math.min(1, camera.aspect / 1.5);
    const at = V(x + 0.004 * m * Math.sin(t * 1.3) + 0.004 * p * Math.sin(t * 53), SIT.at[1] + 0.006 * m * Math.sin(t * 1.9) + 0.03 * p, SIT.at[2] - 0.06 * p);
    const q = camera.quaternion;
    const G = { at: at.clone().applyMatrix4(camera.matrixWorld), f: V(...SIT.f).applyQuaternion(q), lat: V(...SIT.lat).applyQuaternion(q), elbow: V(...SIT.elbow), open: OPEN };
    hold.pose.call({ k: this.k, t, pull: 0 }, arm, G, camera);
    // (and it's not to hide the middle of an upright phone)
    const tall = camera.aspect < 1 ? 0.8 : 1;
    this.big = SIT.big * tall;
    this.over.set(at.x + SIT.over[0], at.y + SIT.over[1] * (0.25 + 0.75 * tall) + 0.008 * Math.sin(t * 2.2), at.z + SIT.over[2]).applyMatrix4(camera.matrixWorld);
  }
}
