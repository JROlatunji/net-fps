// What the cake's magic makes of your space suit (the Groom, Dec 27: “bursts of light transform each player character into space armour with an in-theme gun … his America space suit into a
// magical space battlesuit”): plate armour, made to measure on each guest's own bones over the suit they had on (spacesuit.js), so it does whatever they do. A breastplate with their mark on it,
// shoulders stacked three deep, bands round the middle, a belt, plates down the fronts of the legs, knees, greaves, the backs of the hands armoured, a gold ring over the helmet and a crest through it,
// and wings of light off the pack. Jamal's is the flag: navy plates, red and white shoulders, a white star on his chest. Everybody else's is their own colour (jetstream.js JET), with the angel's gold.
// What they were holding goes, and there's a rifle (riflemesh.js), in front of them, where they can fire it.
// It comes on from the feet up, with light at the edge of it as it goes (ascend.js says how far). The pack's picture of whose it is stays out (docs/level-3-suits.md). How it all looks is Claude's,
// NOT approved.
import * as THREE from 'three';
import { Cloth, sort } from './spacesuit.js';
import { JET, JET2 } from './jetstream.js';
import { gunOf } from './rifles.js';
import { rifleModel } from './riflemesh.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const N = 8; // swatches along the picture
const sw = (i) => [(i + 0.5) / N, 0.5];
const [PLATE, PLATE2, DARK, GOLD, GLOW, HOT, STRIPE, VISOR] = Array.from({ length: N }, (_, i) => sw(i));
// (what they had in their hands, on the bones it's on: it goes)
const PROPS = /^(Bottle|Camera|Flash|Bag|Strap|Tray|Grenade|Coil|Cable|Lead|Mixer|Speaker|Flail|Tip|Cheque|Speech)/;

// Each one's colours: [plate, second plate, dark, gold, glow, white-hot, stripe, visor]
export function colours(char) {
  const C = (h) => new THREE.Color(h);
  if (char === 'groom') return [0x24357a, 0xb22234, 0x10172f, 0xe3bb55, 0xa8d8ff, 0xffffff, 0xf2f2f2, 0x7fe0ff].map(C);
  if (char === 'bestman') return [0x14224a, 0xc8102e, 0x0b1124, 0xe3bb55, 0x3ef0a0, 0xffffff, 0xf2f2f2, 0x7fffd0].map(C);
  const own = C(JET[char] ?? JET.groom);
  const two = C(JET2[char] ?? JET[char] ?? JET.groom);
  return [own.clone().lerp(C(0x1c2028), 0.5), own.clone().multiplyScalar(0.85), C(0x15181e), C(0xe3bb55), two.clone().lerp(C(0xffffff), 0.3), C(0xffffff), own.clone().lerp(C(0xffffff), 0.55), two.clone().lerp(C(0xffffff), 0.5)];
}
const pictures = new Map();
// Its colours, and what of it shines (the gold a little; its glow, the hot white and the visor all the way)
function palette(char) {
  if (pictures.has(char)) return pictures.get(char);
  const cs = colours(char);
  const shine = [0, 0, 0, 0.22, 1, 1, 0, 0.8];
  const make = (f) => {
    const a = new Uint8Array(N * 4);
    cs.forEach((c, i) => { const k = f(i); a.set([Math.round(255 * Math.min(1, c.r * k)), Math.round(255 * Math.min(1, c.g * k)), Math.round(255 * Math.min(1, c.b * k)), 255], i * 4); });
    const t = new THREE.DataTexture(a, N, 1);
    (t.magFilter = t.minFilter = THREE.NearestFilter), (t.colorSpace = THREE.SRGBColorSpace), (t.needsUpdate = true);
    return t;
  };
  const out = { map: make(() => 1), glow: make((i) => shine[i]) };
  pictures.set(char, out);
  return out;
}

// A star, flat on z, r across, for the front of Jamal's
const star = (r, d) => {
  const s = new THREE.Shape();
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + Math.PI / 2; const q = k % 2 ? r * 0.42 : r; (k ? s.lineTo : s.moveTo).call(s, Math.cos(a) * q, Math.sin(a) * q); }
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
};
const heart = (r, d) => {
  const s = new THREE.Shape();
  s.moveTo(0, -r).bezierCurveTo(r * 0.9, -r * 0.2, r * 1.1, r * 0.75, 0, r * 0.35).bezierCurveTo(-r * 1.1, r * 0.75, -r * 0.9, -r * 0.2, 0, -r);
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 4 });
};
const MARKS = { groom: 'star', bestman: 'cross', maid: 'heart', ex: 'heart', ring: 'ring', flower: 'flower' };

// The armour, in the suit's own place on the bones (spacesuit.js measure's frame)
function plates(F, char) {
  const { J, B, s, chest, mid, top, hips, spine, neck, wide, front, back, hat, big } = F;
  const c = new Cloth();
  const [X, Z] = [V(1, 0, 0), V(0, 0, 1)];
  const put = (g, col, bone) => c.add(g, col, B(bone));
  const box = (w, h, d, x, y, z, col, bone, rx = 0, ry = 0, rz = 0) => put(new THREE.BoxGeometry(w, h, d).rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z), col, bone);
  const flag = char === 'groom';
  // round the middle: [height, how wide, how deep, colour, bone]
  const band = (y0, y1, grow, col, bone, other, k = 1) => {
    const ring = (y) => { const w = wide(y, 0.19 * s) * grow; return [V(0, y, 0), w, Math.max(0.15 * s, w * 0.74) * grow, col, B(bone), B(other ?? bone), k]; };
    c.tube([ring(y0), ring(y1)], X, Z, 10, true);
  };
  // along a limb, a to b, from t0 to t1, r round
  const limb = (a, b, t0, t1, r0, r1, col, bone, n = 8) => {
    const d = b.clone().sub(a).normalize();
    const x = V().crossVectors(d, Math.abs(d.z) > 0.9 ? V(0, 1, 0) : Z).normalize();
    const z = V().crossVectors(x, d);
    c.tube([[a.clone().lerp(b, t0), r0 * s, r0 * s, col, B(bone), B(bone), 1], [a.clone().lerp(b, t1), r1 * s, r1 * s, col, B(bone), B(bone), 1]], x, z, n, true);
  };

  // --- the breastplate: two halves meeting at a ridge down the middle, gold round the top and down the ridge, and their mark ---
  const cw = wide(mid, 0.2 * s) * 1.06;
  const [y0, y1] = [spine.y + 0.04 * s, top + 0.012 * s];
  const fz = front + 0.012 * s;
  for (const e of [-1, 1]) {
    box(cw, y1 - y0, 0.05 * s, e * cw * 0.47, (y0 + y1) / 2, fz - cw * 0.12, PLATE, chest, 0, -e * 0.38);
    box(cw * 1.02, 0.03 * s, 0.06 * s, e * cw * 0.47, y1 - 0.008 * s, fz - cw * 0.12 + 0.004 * s, GOLD, chest, 0, -e * 0.38);
    box(cw * 0.7, 0.045 * s, 0.055 * s, e * cw * 0.42, y0 + 0.02 * s, fz - cw * 0.1, flag ? PLATE2 : DARK, chest, 0, -e * 0.38); // (its bottom edge)
  }
  box(0.035 * s, y1 - y0, 0.06 * s, 0, (y0 + y1) / 2, fz + 0.012 * s, GOLD, chest);
  const at = V(0, mid + 0.035 * s, fz + 0.04 * s);
  const mark = MARKS[char] ?? 'diamond';
  if (mark === 'star') put(star(0.085 * s, 0.02 * s).translate(at.x, at.y, at.z), HOT, chest);
  else if (mark === 'cross') for (const [x, y, r] of [[0, 0.07, 0.03], [0, -0.06, 0.035], [-0.05, 0.01, 0.026], [0.055, 0.025, 0.022]]) put(star(r * s, 0.018 * s).translate(at.x + x * s, at.y + y * s, at.z), HOT, chest);
  else if (mark === 'heart') put(heart(0.07 * s, 0.02 * s).translate(at.x, at.y, at.z), HOT, chest);
  else if (mark === 'ring') put(new THREE.TorusGeometry(0.06 * s, 0.016 * s, 5, 12).translate(at.x, at.y, at.z + 0.01 * s), HOT, chest);
  else if (mark === 'flower') for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; put(new THREE.BoxGeometry(0.04 * s, 0.04 * s, 0.018 * s).rotateZ(a + 0.785).translate(at.x + Math.cos(a) * 0.045 * s, at.y + Math.sin(a) * 0.045 * s, at.z), HOT, chest); }
  else put(new THREE.BoxGeometry(0.08 * s, 0.08 * s, 0.02 * s).rotateZ(0.785).translate(at.x, at.y, at.z), HOT, chest);
  if (flag) for (let k = 0; k < 4; k++) box(0.12 * s, 0.018 * s, 0.02 * s, 0, y0 + 0.08 * s + k * 0.03 * s, fz + 0.03 * s, k % 2 ? STRIPE : PLATE2, chest); // (the stripes under the star)

  // --- round the middle, the belt, and its buckle ---
  band(spine.y - 0.02 * s, spine.y + 0.035 * s, 1.1, PLATE2, 'Spine');
  band(spine.y - 0.09 * s, spine.y - 0.035 * s, 1.08, PLATE, 'Spine', 'Hips', 0.6);
  band(hips.y - 0.02 * s, hips.y + 0.035 * s, 1.05, DARK, 'Hips');
  box(0.1 * s, 0.07 * s, 0.03 * s, 0, hips.y + 0.008 * s, Math.max(0.15 * s, wide(hips.y, 0.19 * s) * 0.74) * 1.05 + 0.01 * s, GOLD, 'Hips');
  box(0.05 * s, 0.035 * s, 0.01 * s, 0, hips.y + 0.008 * s, Math.max(0.15 * s, wide(hips.y, 0.19 * s) * 0.74) * 1.05 + 0.028 * s, GLOW, 'Hips');
  // --- the gorget, round the neck ---
  c.tube([[V(0, top - 0.01 * s, 0), 0.16 * s, 0.14 * s, PLATE, B(chest), B(chest), 1], [V(0, top + 0.035 * s, 0), 0.15 * s, 0.13 * s, GOLD, B(chest), B('Neck'), 0.6], [V(0, neck.y + 0.0 * s, 0), 0.13 * s, 0.12 * s, GOLD, B('Neck'), B(chest), 0.7]], X, Z, 10, false);

  for (const e of ['L', 'R']) {
    const [u, f, h] = ['UpperArm', 'Forearm', 'Hand'].map((n) => J(n + e));
    const sx = Math.sign(u.x) || (e === 'L' ? 1 : -1);
    // --- the shoulders: three deep, each further out and down ---
    for (let k = 0; k < 3; k++) {
      const col = flag ? [PLATE2, STRIPE, PLATE2][k] : [PLATE, PLATE2, PLATE][k];
      const [w, d, tilt] = [(0.25 - 0.025 * k) * s, (0.27 - 0.02 * k) * s, -sx * (0.3 + 0.2 * k)];
      const at = V(u.x + sx * (0.05 + 0.035 * k) * s, u.y + (0.085 - 0.062 * k) * s, u.z);
      put(new THREE.BoxGeometry(w, 0.06 * s, d).rotateZ(tilt).translate(at.x, at.y, at.z), col, 'UpperArm' + e);
      put(new THREE.BoxGeometry(0.028 * s, 0.07 * s, d * 1.02).translate(sx * w / 2, 0, 0).rotateZ(tilt).translate(at.x, at.y, at.z), GOLD, 'UpperArm' + e);
    }
    if (flag) for (let k = 0; k < 3; k++) put(star(0.024 * s, 0.01 * s).rotateX(-Math.PI / 2).translate(0, 0.031 * s, (k - 1) * 0.075 * s).rotateZ(-sx * 0.3).translate(u.x + sx * 0.05 * s, u.y + 0.085 * s, u.z), HOT, 'UpperArm' + e);
    
    // --- the upper arms, the forearms, and the backs of the hands ---
    limb(u, f, 0.38, 0.78, 0.1, 0.095, PLATE, 'UpperArm' + e);
    limb(f, h, 0.02, 0.12, 0.096, 0.096, GLOW, 'Forearm' + e);
    limb(f, h, 0.16, 0.74, 0.094, 0.1, flag ? PLATE : PLATE, 'Forearm' + e);
    limb(f, h, 0.74, 0.86, 0.104, 0.104, GOLD, 'Forearm' + e);
    const back_ = h.clone().add(f.clone().sub(h).normalize().multiplyScalar(-0.04 * s));
    box(0.07 * s, 0.03 * s, 0.09 * s, back_.x + sx * 0.0, back_.y + 0.035 * s, back_.z, PLATE2, 'Hand' + e);
    // --- the legs: a plate down the front of each thigh, the knee, a greave, and the top of the boot ---
    const [t, k, b] = ['Thigh', 'Shin', 'Foot'].map((n) => J(n + e));
    const tk = t.clone().lerp(k, 0.38);
    box(0.17 * s, 0.24 * s, 0.035 * s, tk.x, tk.y, tk.z + 0.12 * s, PLATE, 'Thigh' + e, -0.08);
    box(0.17 * s, 0.025 * s, 0.04 * s, tk.x, tk.y - 0.12 * s, tk.z + 0.125 * s, GOLD, 'Thigh' + e, -0.08);
    if (flag) for (let j = 0; j < 3; j++) box(0.03 * s, 0.22 * s, 0.01 * s, tk.x + (j - 1) * 0.055 * s, tk.y, tk.z + 0.14 * s, PLATE2, 'Thigh' + e, -0.08);
    box(0.14 * s, 0.14 * s, 0.05 * s, k.x, k.y + 0.01 * s, k.z + 0.105 * s, PLATE2, 'Shin' + e, 0, 0, 0.785 * 0);
    box(0.04 * s, 0.04 * s, 0.02 * s, k.x, k.y + 0.01 * s, k.z + 0.135 * s, GOLD, 'Shin' + e, 0, 0, 0.785);
    limb(k, b, 0.18, 0.82, 0.108, 0.1, PLATE, 'Shin' + e);
    limb(k, b, 0.6, 0.66, 0.112, 0.112, GLOW, 'Shin' + e);
    box(0.18 * s, b.y * 0.32, 0.2 * s, b.x, b.y * 0.62, b.z + 0.07 * s, PLATE, 'Foot' + e);
    box(0.17 * s, 0.03 * s, 0.05 * s, b.x, b.y * 0.5, b.z + 0.2 * s, GOLD, 'Foot' + e);
  }

  // --- over the helmet: a gold ring, and a crest from the front of it to the back ---
  const ring = new THREE.TorusGeometry(big * 0.72, 0.018 * s, 4, 20).rotateX(Math.PI / 2).translate(hat.x, hat.y + big * 1.12, hat.z - 0.02 * s);
  put(ring, HOT, 'Head');
  box(0.02 * s, 0.07 * s, big * 1.3, hat.x, hat.y + big * 0.98, hat.z, GOLD, 'Head');
  box(0.012 * s, 0.03 * s, big * 1.1, hat.x, hat.y + big * 1.05, hat.z, VISOR, 'Head');
  // --- and the wings: four feathers of light either side, off the top of the pack ---
  for (const e of [-1, 1]) for (let k = 0; k < 4; k++) {
    const long = (0.52 - 0.09 * k) * s;
    const g = new THREE.BoxGeometry(0.075 * s, long, 0.012 * s).translate(0, long / 2, 0).rotateZ(-e * (0.55 + 0.3 * k)).rotateX(-0.3).translate(e * 0.17 * s, mid + 0.2 * s, back - 0.12 * s);
    put(g, k ? GLOW : HOT, chest);
  }
  const geo = c.geometry();
  // (how far up it is, for coming on from the feet up: ascend.js)
  const p = geo.attributes.position;
  const tall = hat.y + big * 1.2;
  geo.setAttribute('rise', new THREE.Float32BufferAttribute(Float32Array.from({ length: p.count }, (_, i) => Math.max(0, Math.min(1, p.getY(i) / tall))), 1));
  return geo;
}

// What it's made of: lit as the suit is, and only drawn as far up as it's got; with light at the edge of it as it comes on
function stuff(game, char) {
  const { map, glow } = palette(char);
  const m = game.lambert({ map, emissive: 0xffffff, emissiveMap: glow, side: THREE.DoubleSide });
  const form = { value: 0 };
  const flare = { value: 0 };
  const was = m.onBeforeCompile;
  m.onBeforeCompile = (shader, r) => {
    was?.(shader, r);
    Object.assign(shader.uniforms, { uForm: form, uFlare: flare });
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute float rise;\nvarying float vRise;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRise = rise;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uForm;\nuniform float uFlare;\nvarying float vRise;')
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vRise > uForm) discard;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.93, 0.75) * (3.0 * (1.0 - smoothstep(0.0, 0.09, uForm - vRise)) + uFlare);');
  };
  m.customProgramCacheKey = () => 'battlesuit';
  m.userData = { form, flare };
  return m;
}

// Built along with the suit (spacesuit.js suitUp), hidden till the cake's magic: out gets plates (the armour), rifle, and arm(on), which swaps what they were holding for the rifle
const made = new Map(); // (each guest's shape once: by what they're made of)
export function battleUp(out, { figure, game, char, list, lefts, frame, key }) {
  if (!frame?.J) return;
  const tag = key + ':' + char;
  if (!made.has(tag)) made.set(tag, { geo: plates(frame, char), bare: lefts.map((g, i) => sort({ geometry: g, skeleton: list[i].skeleton }, PROPS).left) });
  const { geo, bare } = made.get(tag);
  const [mesh] = list;
  const P = new THREE.SkinnedMesh(geo, stuff(game, char));
  P.userData.suit = P.userData.shared = true;
  P.frustumCulled = false;
  P.visible = false;
  mesh.parent.add(P);
  P.position.copy(mesh.position), P.quaternion.copy(mesh.quaternion), P.scale.copy(mesh.scale);
  P.bind(mesh.skeleton, mesh.bindMatrix);
  // the rifle: across the front of them, a bit to their right, pointing where they're facing
  const { J, B, s, chest, mid, front } = frame;
  const right = Math.sign(J('UpperArmR').x) || -1;
  const kind = gunOf(char);
  const gun = rifleModel(kind, char, { solid: game.lambert({ vertexColors: true }), glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }) });
  const holder = new THREE.Group();
  const n = B(chest);
  const inv = mesh.skeleton.boneInverses[n];
  const q = new THREE.Quaternion().setFromRotationMatrix(_m.extractRotation(inv));
  holder.position.copy(V(right * 0.15 * s, mid - 0.1 * s, front + 0.16 * s)).applyMatrix4(inv);
  holder.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12, Math.PI + right * 0.12, 0)));
  holder.scale.setScalar(1.15 * s * inv.getMaxScaleOnAxis());
  holder.add(gun.root);
  for (const o of [holder, ...gun.root.children]) o.userData.shared = o.userData.suit = true;
  holder.visible = false;
  mesh.skeleton.bones[n].add(holder);
  let armed = false;
  Object.assign(out, {
    plates: P, rifle: holder, gun,
    arm(on) {
      if (armed === on) return;
      armed = on;
      list.forEach((m, i) => (m.geometry = on ? bare[i] : lefts[i]));
      holder.visible = on;
    },
  });
  void figure;
}
const _m = new THREE.Matrix4();
