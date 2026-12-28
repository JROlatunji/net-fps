// What everybody was carrying before they had guns: out of their own first-person hands (cast.js), without the hands. For the transformation (arming.js).
import * as THREE from 'three';
import { castModel } from './cast.js';

// Whose hands it's in, which bones of them are it, how it's turned to stand up and face you [x, y, z], and how tall it is stood up, m;
// and if it's as wide as it's high, or wider: it's flattened out into a gun, and not turned on its side
const UP = Math.PI / 2;
const HELD = {
  groom: ['firstperson', /^Bottle(Cork)?$/, [0, 0, 0], 0.56],
  bestman: ['firstperson', /^Bottle(Cork)?$/, [0, 0, 0], 0.56],
  maid: ['maidHands', /^(Bouquet|Ribbon)/, [0, 0, -UP], 0.62],
  flower: ['flowerHands', /^(Rose|Basket)$/, [0, 0, 0], 0.28, true],
  ring: ['ringHands', /^Sword$/, [0, UP, -UP], 0.84],
  bartender: ['bartenderHands', /^Wine$/, [0, 0, UP], 0.56],
  ex: ['exHands', /Tip_R$/, [0, 0, 0], 0.3],
  manager: ['managerHands', /^Board$/, [0, 0, 0], 0.34, true],
  crasher: ['crasherHands', /^Beer$/, [0, 0, UP], 0.52],
  photo: ['photoHands', /^Camera$/, [0, 0, 0], 0.62, true],
  dj: ['djHands', /^Mic$/, [0, 0, -UP], 0.5],
  caterer: ['catererHands', /^Tomato$/, [0, 0, UP], 0.54],
  mother: ['motherHands', /^Bag$/, [0, 0, 0], 0.42, true],
};
const cut = new Map();
// [its shape, the middle of it at 0, and what it's coloured with], or nothing if theirs hasn't loaded
export function oldArm(who) {
  if (cut.has(who)) return cut.get(who);
  const [id, bones, turn, tall, wide = false] = HELD[who] ?? [];
  const mesh = castModel(id)?.meshes.find((m) => m.name !== 'Rage');
  if (!mesh) return null;
  const { geometry: g, skeleton } = mesh;
  const on = skeleton.bones.map((b) => bones.test(b.name));
  const { skinIndex, position, normal, uv } = g.attributes;
  let list = Array.from(g.index ? g.index.array : { length: position.count }, (v, i) => v ?? i);
  const tris = [];
  for (let i = 0; i < list.length; i += 3) if (on[skinIndex.getX(list[i])] && (who !== 'ex' || nail(mesh, uv, list, i))) tris.push(list[i], list[i + 1], list[i + 2]);
  const o = new THREE.BufferGeometry();
  const pick = (a, n) => new THREE.Float32BufferAttribute(tris.flatMap((v) => Array.from({ length: n }, (_, k) => a.getComponent(v, k))), n);
  o.setAttribute('position', pick(position, 3)), o.setAttribute('normal', pick(normal, 3)), o.setAttribute('uv', pick(uv, 2));
  o.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...turn)));
  o.computeBoundingBox();
  const size = o.boundingBox.getSize(new THREE.Vector3());
  const mid = o.boundingBox.getCenter(new THREE.Vector3());
  const k = tall / size.y;
  o.translate(-mid.x, -mid.y, -mid.z).scale(k, k, k);
  const map = [mesh.material].flat()[0].map;
  cut.set(who, { geometry: o, map, wide });
  return cut.get(who);
}
// (hers are what's on the ends of her fingers: just the red of them)
let seen;
function nail(mesh, uv, list, i) {
  const { image } = [mesh.material].flat()[0].map;
  if (!seen) {
    const c = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height });
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(image, 0, 0), (seen = x.getImageData(0, 0, c.width, c.height));
  }
  let [u, v] = [0, 0];
  for (let k = 0; k < 3; k++) (u += uv.getX(list[i + k]) / 3), (v += uv.getY(list[i + k]) / 3);
  const at = 4 * (Math.min(seen.height - 1, Math.floor(v * seen.height)) * seen.width + Math.min(seen.width - 1, Math.floor(u * seen.width)));
  const [r, g] = [seen.data[at], seen.data[at + 1]];
  return g < 70 || r > 2.6 * g;
}
