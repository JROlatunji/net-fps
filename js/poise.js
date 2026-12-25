// How the Maid of Honour, the Flower Girl and the Ex-Girlfriend carry their arms in third person, over what party-view.js does for
// everybody: a hand on her hip while she stands, and her free hand out from her skirt, wrist up, as she runs. (Their bodies: scripts/guests/women.)
import * as T from 'three';

const HIP = { maid: 1, ex: 1 }; // (whose left hand goes to her hip: the Flower Girl's got the basket in hers)
const v = new T.Vector3();

// arm i (1: her left); wrist: from the shoulder, m; palm: which way the hand points; both are changed. Returns how far out the elbow goes, 0 to 1
export function poise(f, id, i, wrist, palm, busy) {
  if (!i || !(id in HIP)) return 0;
  const rest = busy ? 0 : f.blend.Idle;
  f.poise = (f.poise ?? rest) + (rest - (f.poise ?? rest)) * 0.35;
  const go = busy ? 0 : f.blend.Run;
  f.dainty = (f.dainty ?? go) + (go - (f.dainty ?? go)) * 0.35;
  wrist.addScaledVector(v.set(0.1, 0.05, 0.02), f.dainty).lerp(v.set(0.035, -0.375, 0.045), f.poise);
  palm.lerp(v.set(0.55, -0.12, 0.6), f.dainty * 0.8).lerp(v.set(-0.55, -0.62, 0.5), f.poise);
  return f.poise;
}

// How far round the Flower Girl's body has turned in her twirl, rad. Her arms are posed from where she faces: they have to be told
const [q, up] = [new T.Quaternion(), new T.Vector3(0, 1, 0)];
const hipsIn = (f, out) => {
  f.hips.updateWorldMatrix(true, false);
  f.root.getWorldQuaternion(q).invert();
  return f.hips.getWorldQuaternion(out).premultiply(q);
};
const now = new T.Quaternion();
export function twirl(f, id) {
  if (id !== 'flower' || f.move?.name !== 'Special') return 0;
  hipsIn(f, now).multiply(f.hipsBind);
  return 2 * Math.atan2(now.y, now.w);
}
export function readyTwirl(f, id) {
  if (id !== 'flower') return;
  f.hips = f.root.getObjectByName('Hips');
  f.hipsBind = hipsIn(f, new T.Quaternion()).invert();
}
// something she's holding, placed as if she hadn't turned: round with her
export function carry(o, yaw) {
  o.position.applyAxisAngle(up, yaw);
  o.quaternion.premultiply(q.setFromAxisAngle(up, yaw));
}
