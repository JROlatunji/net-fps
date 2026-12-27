// Spacesuits for everybody (the Groom, Dec 26): made to measure on each guest's own bones, so they do whatever their owner does. What was under it (dresses, tails, veils) isn't drawn,
// and their head and whatever they're holding still are, so you can tell who everybody is. And on your own hands too, round whatever you've got in them. Level 3 only.
// Everybody's is their own (his, Dec 27; docs/level-3-suits.md): a picture each, images/suits/<who>.png, drawn by scripts/suits.py. The shape's nobody's: only the picture's different.
import * as THREE from 'three';
import { PLAYER_IDS } from './cast.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// Where each part of it is on the picture: x, y, w, h (scripts/suits.py PARTS has to match)
const PARTS = { body: [0, 0, 256, 72], armL: [0, 72, 64, 64], armR: [64, 72, 64, 64], legL: [128, 72, 64, 64], legR: [192, 72, 64, 64], back: [0, 136, 96, 120], side: [96, 136, 24, 120], top: [120, 136, 96, 24], box: [120, 160, 64, 40] };
// a colour: [how far across the picture, how far up it]
const on = (part, u, v) => { const [x, y, w, h] = PARTS[part]; return [(x + u * w) / 256, 1 - (y + v * h) / 256]; };
const [METAL, TRIM, DARK, GLOVE, BOOT, SOLE] = [0, 1, 2, 3, 4, 5].map((i) => [(124 + i * 8) / 256, 1 - 212 / 256]);
const pictures = new Map();
function picture(char) {
  const who = PLAYER_IDS.includes(char) ? char : 'groom'; // (as createAvatar has it)
  if (!pictures.has(who)) {
    const map = new THREE.TextureLoader().load(`images/suits/${who}.png`);
    (map.magFilter = map.minFilter = THREE.NearestFilter), (map.generateMipmaps = false), (map.colorSpace = THREE.SRGBColorSpace), (map.wrapS = THREE.RepeatWrapping);
    pictures.set(who, map);
  }
  return pictures.get(who);
}
// (the light in it's its own colour, so that you can tell whose it is in the dark)
const cloths = (game, char, glow) => { const map = picture(char); return game.lambert({ map, emissive: glow, emissiveMap: map, side: THREE.DoubleSide }); };
const UNDER = /^(Root|Hips|Spine|Chest|Neck|Shoulder|UpperArm|Forearm|Hand|Thigh|Shin|Foot|Toe|Skirt|Hem|Apron|Strap|Veil)/;
const FINGERS = /^(Wrist|Index|Middle|Ring|Little|Thumb|BottleHand)/;
const clean = (n) => n.replace(/\W/g, '');

// Shapes, each corner of them on up to two bones
class Cloth {
  constructor() {
    Object.assign(this, { p: [], c: [], i: [], w: [] });
  }
  tri(...vs) {
    for (const [v, col, a, b = a, k = 1] of vs) this.p.push(v.x, v.y, v.z), this.c.push(...col), this.i.push(a, b, 0, 0), this.w.push(k, 1 - k, 0, 0);
  }
  // rings: [middle, how wide, how deep, colour from here to the next (or how far down its part of the picture it is), bone, other bone, how much of the first]; x, z: which way across and deep are
  // part: which part of the picture goes round it; from: how far round it starts
  tube(rings, x, z, n = 9, ends = true, part = null, from = 1) {
    const at = rings.map(([m, a, b]) => Array.from({ length: n }, (_, k) => m.clone().addScaledVector(x, Math.cos((k / n) * 6.2832) * a).addScaledVector(z, Math.sin((k / n) * 6.2832) * b)));
    const hue = (i, k, c) => (typeof c === 'number' ? on(part, from - k / n, typeof rings[i][3] === 'number' ? rings[i][3] : c) : c);
    const at1 = (i, v, c) => [v, c, rings[i][4], rings[i][5], rings[i][6] ?? 1];
    for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < n; k++) {
      const [q, c, l] = [(k + 1) % n, rings[i][3], k + 1];
      this.tri(at1(i, at[i][k], hue(i, k, c)), at1(i + 1, at[i + 1][k], hue(i + 1, k, c)), at1(i, at[i][q], hue(i, l, c))), this.tri(at1(i, at[i][q], hue(i, l, c)), at1(i + 1, at[i + 1][k], hue(i + 1, k, c)), at1(i + 1, at[i + 1][q], hue(i + 1, l, c)));
    }
    if (ends) for (const i of [0, rings.length - 1]) for (let k = 0; k < n; k++) this.tri(at1(i, rings[i][0], hue(i, k + 0.5, rings[i][3])), at1(i, at[i][k], hue(i, k, rings[i][3])), at1(i, at[i][(k + 1) % n], hue(i, k + 1, rings[i][3])));
  }
  add(geo, col, bone) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i += 3) this.tri(...[0, 1, 2].map((k) => [V(0, 0, 0).fromBufferAttribute(p, i + k), col, bone]));
  }
  box(x0, x1, y0, y1, z0, z1, col, bone) {
    this.add(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), col, bone);
  }
  // a flat piece of the picture, w by h, in small enough bits that it doesn't bend. turn: which way it faces (0: forwards)
  sheet(part, w, h, turn, x, y, z, bone) {
    const g = new THREE.PlaneGeometry(w, h, 4, 4).rotateY(turn).translate(x, y, z).toNonIndexed();
    const { position: p, uv } = g.attributes;
    const at = (i) => [V(0, 0, 0).fromBufferAttribute(p, i), on(part, uv.getX(i), 1 - uv.getY(i)), bone];
    for (let i = 0; i < p.count; i += 3) this.tri(at(i), at(i + 1), at(i + 2));
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)), g.setAttribute('uv', new THREE.Float32BufferAttribute(this.c, 2));
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.i, 4)), g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.w, 4));
    g.computeVertexNormals();
    return g;
  }
}
// Which bone each corner of it's mostly on, and what's left if some of it isn't drawn; gloved: what to do with each three corners of what's under a glove
function sort(mesh, hide, gloved) {
  const { geometry: g, skeleton } = mesh;
  const names = skeleton.bones.map((b) => clean(b.name));
  const [si, sw] = [g.attributes.skinIndex, g.attributes.skinWeight];
  const main = Array.from({ length: si.count }, (_, i) => { let [n, w] = [0, -1]; for (let k = 0; k < 4; k++) if (sw.getComponent(i, k) > w) (w = sw.getComponent(i, k)), (n = si.getComponent(i, k)); return n; });
  const list = g.index ? g.index.array : Array.from({ length: si.count }, (_, i) => i);
  const keep = [];
  for (let i = 0; i < list.length; i += 3) {
    const t = [list[i], list[i + 1], list[i + 2]];
    if (t.filter((v) => hide.test(names[main[v]])).length < 2) keep.push(...t);
    else gloved?.(t, names[main[t[0]]]);
  }
  if (keep.length === list.length) return { left: g, main, names }; // (none of it's under a suit: the Photographer's screen, say)
  const left = new THREE.BufferGeometry();
  for (const [k, a] of Object.entries(g.attributes)) left.setAttribute(k, a);
  left.setIndex(keep), (left.boundingSphere = g.boundingSphere);
  return { left, main, names };
}
// (a glove: the hand itself, a bit fatter, so it holds what it held)
const glove = (cloth, mesh, by) => (t) => {
  const { position: p, normal: n, skinIndex: si, skinWeight: sw } = mesh.geometry.attributes;
  for (const i of t) {
    const v = V(0, 0, 0).fromBufferAttribute(p, i).addScaledVector(V(0, 0, 0).fromBufferAttribute(n, i), by);
    cloth.p.push(v.x, v.y, v.z), cloth.c.push(...GLOVE);
    for (let k = 0; k < 4; k++) cloth.i.push(si.getComponent(i, k)), cloth.w.push(sw.getComponent(i, k));
  }
};
const joints = (mesh) => mesh.skeleton.boneInverses.map((m) => V(0, 0, 0).setFromMatrixPosition(m.clone().invert()));
const skins = (root) => { const l = []; root.traverse((o) => o.isSkinnedMesh && !o.userData.suit && l.push(o)); return l; };

// One guest's: { body, lefts: what's left of each piece of them, hat: where the middle of the bowl goes, big: how big it is }
function measure(list) {
  const cloth = new Cloth();
  const [mesh] = list;
  const at = joints(mesh);
  const names = mesh.skeleton.bones.map((b) => clean(b.name));
  const B = (n) => names.indexOf(n);
  const J = (n) => at[B(n)]?.clone();
  const lefts = list.map((m) => sort(m, UNDER, m === mesh ? (t, name) => /^Hand/.test(name) && glove(cloth, m, 0.009)(t) : null));
  const chest = B('Chest') >= 0 ? 'Chest' : 'Spine';
  const [hips, spine, neck, head] = ['Hips', 'Spine', 'Neck', 'Head'].map(J);
  const s = head.y / 1.55;
  const shoulder = J('UpperArmL');
  const [X, Y, Z] = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)];
  // how wide they are, at each height
  const { main } = lefts[0];
  const pos = mesh.geometry.attributes.position;
  const wide = (y, least) => { let w = 0; for (let i = 0; i < pos.count; i++) if (/^(Hips|Spine|Chest)$/.test(names[main[i]]) && Math.abs(pos.getY(i) - y) < 0.09 * s) w = Math.max(w, Math.abs(pos.getX(i))); return Math.min(least * 1.6, Math.max(least, w * 1.04)); };
  const ring = (y, w, d, col, a, b, k) => { const x = wide(y, w * s); return [V(0, y, 0), x, Math.max(d * s, x * 0.72), col, B(a), B(b ?? a), k]; };
  const mid = (spine.y + shoulder.y) / 2;
  // (how far down the picture: from the neck to the hips. The middle of the front, a quarter of the way round, is the middle of the picture)
  const [top, low0] = [shoulder.y + 0.035 * s, hips.y - 0.09 * s];
  const body = (y, w, d, ...on) => ring(y, w, d, Math.max(0, Math.min(1, (top - y) / (top - low0))), ...on);
  cloth.tube([body(low0, 0.15, 0.12, 'Hips'), body(hips.y + 0.01, 0.19, 0.15, 'Hips'), body(spine.y - 0.03 * s, 0.185, 0.15, 'Hips', 'Spine', 0.5), body(spine.y + 0.02 * s, 0.185, 0.15, 'Spine', 'Hips', 0.7),
    body(mid, 0.2, 0.16, chest, 'Spine', 0.6), body(shoulder.y - 0.06 * s, 0.215, 0.165, chest), ring(top, 0.17, 0.13, 0, chest), [V(0, neck.y + 0.02 * s, 0), 0.115 * s, 0.115 * s, 0, B(chest), B('Neck'), 0.6]], X, Z, 10, true, 'body', 0.75);
  // what's on the front of it, and a pipe to it either side
  const front = wide(mid, 0.2 * s) * 0.8 + 0.005;
  cloth.box(-0.1 * s, 0.1 * s, mid - 0.04 * s, mid + 0.09 * s, front - 0.05 * s, front + 0.045 * s, METAL, B(chest));
  cloth.sheet('box', 0.2 * s, 0.13 * s, 0, 0, mid + 0.025 * s, front + 0.047 * s, B(chest));
  for (const e of [-1, 1]) cloth.add(new THREE.TorusGeometry(0.075 * s, 0.016 * s, 4, 6, Math.PI).rotateZ((e * Math.PI) / 2).translate(e * 0.1 * s, mid + 0.02 * s, front - 0.01), DARK, B(chest));
  for (const e of ['L', 'R']) {
    // (from here to there, as far along as t: [how far, how fat, colour, bone, other bone, how much])
    const limb = (a, b, list, n, part) => { const d = b.clone().sub(a).normalize(); const x = V(0, 0, 0).crossVectors(d, Math.abs(d.z) > 0.9 ? Y : Z).normalize(); const z = V(0, 0, 0).crossVectors(x, d); cloth.tube(list.map(([t, r, col, p, q, k]) => [a.clone().lerp(b, t), r * s, r * s, col, B(p + e), B((q ?? p) + e), k]), x, z, n, true, part + e); };
    // (down the top half of the picture of it, and then the bottom half)
    const [hi, lo] = [(t) => Math.max(0, t) / 2, (t) => 0.5 + Math.min(1, t) / 2];
    const [u, f, h] = ['UpperArm', 'Forearm', 'Hand'].map((n) => J(n + e));
    limb(u, f, [[-0.16, 0.05, hi(-0.16), 'UpperArm'], [0, 0.092, hi(0), 'UpperArm'], [0.3, 0.09, hi(0.3), 'UpperArm'], [0.45, 0.088, hi(0.45), 'UpperArm'], [0.84, 0.078, hi(0.84), 'UpperArm', 'Forearm', 0.8], [1, 0.086, hi(1), 'UpperArm', 'Forearm', 0.5], [1.1, 0.074, hi(1.1), 'Forearm']], 8, 'arm');
    limb(f, h, [[0.02, 0.078, lo(0.02), 'Forearm', 'UpperArm', 0.7], [0.3, 0.079, lo(0.3), 'Forearm'], [0.73, 0.066, lo(0.73), 'Forearm'], [0.74, 0.066, METAL, 'Forearm'], [0.8, 0.077, METAL, 'Forearm'], [0.95, 0.077, METAL, 'Forearm', 'Hand', 0.6], [1.02, 0.058, METAL, 'Hand']], 8, 'arm');
    const [t, k, b] = ['Thigh', 'Shin', 'Foot'].map((n) => J(n + e));
    limb(t, k, [[-0.06, 0.1, hi(-0.06), 'Thigh'], [0.14, 0.112, hi(0.14), 'Thigh'], [0.5, 0.104, hi(0.5), 'Thigh'], [0.58, 0.104, hi(0.58), 'Thigh'], [0.88, 0.092, hi(0.88), 'Thigh', 'Shin', 0.7], [1, 0.1, hi(1), 'Thigh', 'Shin', 0.5], [1.09, 0.088, hi(1.09), 'Shin']], 8, 'leg');
    limb(k, b, [[0.03, 0.092, lo(0.03), 'Shin'], [0.4, 0.094, lo(0.4), 'Shin'], [0.6, 0.088, lo(0.6), 'Shin'], [0.68, 0.088, lo(0.68), 'Shin'], [0.87, 0.085, lo(0.87), 'Shin', 'Foot', 0.5], [0.88, 0.085, BOOT, 'Shin', 'Foot', 0.5], [1.05, 0.088, BOOT, 'Foot']], 8, 'leg');
    cloth.box(b.x - 0.08 * s, b.x + 0.08 * s, 0, b.y * 0.62, b.z - 0.105 * s, b.z + 0.11 * s, BOOT, B('Foot' + e)), cloth.box(b.x - 0.076 * s, b.x + 0.076 * s, 0, b.y * 0.45, b.z + 0.11 * s, b.z + 0.215 * s, BOOT, B('Foot' + e));
    cloth.box(b.x - 0.088 * s, b.x + 0.088 * s, -0.004, 0.022 * s, b.z - 0.112 * s, b.z + 0.222 * s, SOLE, B('Foot' + e));
  }
  // the pack
  const back = -wide(mid, 0.2 * s) * 0.68;
  const y = mid + 0.02 * s;
  const pack = (x0, x1, y0, y1, z0, z1, c) => cloth.box(x0 * s, x1 * s, y + y0 * s, y + y1 * s, back + z0 * s, back + z1 * s, c, B(chest));
  pack(-0.2, 0.2, -0.24, 0.27, -0.19, 0.03, DARK), pack(-0.22, 0.22, 0.22, 0.29, -0.18, 0.02, TRIM);
  // (what's behind you when you're running after them: the biggest picture there is of whose it is)
  cloth.sheet('back', 0.4 * s, 0.46 * s, Math.PI, 0, y - 0.01 * s, back - 0.194 * s, B(chest)), cloth.sheet('top', 0.43 * s, 0.066 * s, Math.PI, 0, y + 0.255 * s, back - 0.184 * s, B(chest));
  for (const e of [-1, 1]) cloth.sheet('side', 0.21 * s, 0.46 * s, (e * Math.PI) / 2, e * 0.204 * s, y - 0.01 * s, back - 0.085 * s, B(chest));
  for (const e of [-1, 1]) cloth.add(new THREE.CylinderGeometry(0.045 * s, 0.07 * s, 0.11 * s, 6).translate(e * 0.12 * s, y - 0.29 * s, back - 0.09 * s), DARK, B(chest));
  // the bowl: big enough for whatever's on their head
  const hat = head.clone().add(V(0, 0.115 * s, 0.01));
  let big = 0.235 * s;
  for (let i = 0; i < pos.count; i++) if (/^(Head|Hair|Brow)/.test(names[main[i]]) && pos.getY(i) > head.y - 0.02) big = Math.max(big, V(0, 0, 0).fromBufferAttribute(pos, i).distanceTo(hat) + 0.025);
  big = Math.min(big, 0.34 * s);
  const low = hat.y - big * 0.8;
  cloth.tube([[V(0, low - 0.045 * s, 0), big * 0.66, big * 0.66, METAL, B('Neck'), B(chest), 0.3], [V(0, low - 0.01 * s, 0), big * 0.72, big * 0.72, TRIM, B('Neck'), B(chest), 0.3], [V(0, low + 0.02 * s, 0), big * 0.68, big * 0.68, METAL, B('Neck'), B(chest), 0.3]], X, Z, 12, false);
  const jets = [-1, 1].map((e) => V(e * 0.12 * s, y - 0.34 * s, back - 0.09 * s));
  // Rigid pieces weighted to this character's joints, sharing the original bind pose.
  const shell = new Cloth(), edge = new Cloth();
  const plate = (layer, joint, p, w, h, d, tilt = 0) => {
    const g = new THREE.DodecahedronGeometry(1).scale(w*s, h*s, d*s).rotateZ(tilt).translate(p.x, p.y, p.z);
    layer.add(g, METAL, B(joint));
  };
  for (const side of ['L', 'R']) {
    const e = side === 'L' ? 1 : -1;
    const arm = 'UpperArm' + side, fore = 'Forearm' + side, shin = 'Shin' + side;
    const cap = J(arm).add(V(e * 0.04, 0.015, 0).multiplyScalar(s));
    plate(shell, arm, cap, .19, .16, .2, e * .3);
    plate(edge, arm, cap.clone().add(V(0,.045*s,0)), .205, .045, .21, e * .3);
    plate(shell, fore, J(fore).lerp(J('Hand'+side), .55), .115, .155, .115);
    plate(shell, shin, J(shin).lerp(J('Foot'+side), .29), .14, .255, .155);
    plate(edge, shin, J(shin).add(V(0,0,.115*s)), .084, .105, .05);
    for (let j = 0; j < 3; j++) {
      // Swept pinions on the backplate.
      const p = V(e*(.21+j*.058)*s, shoulder.y+(.1-j*.08)*s, -.22*s);
      plate(shell, chest, p, .055, .255, .06, -e*(.4+j*.18));
      plate(edge, chest, p.add(V(0,0,-.046*s)), .02, .24, .025, -e*(.4+j*.18));
    }
    plate(shell, chest, V(e*.13*s,mid,front), .124,.215,.08,-e*.32);
    plate(edge, chest, V(e*.104*s,mid,front+.067*s), .026,.15,.028,-e*.55);
  }
  edge.add(new THREE.TorusGeometry(.215*s,.011*s,5,24).rotateX(1.32).translate(0,head.y+.31*s,0), METAL, B('Head'));
  return { shell: shell.geometry(), edge: edge.geometry(), body: cloth.geometry(), lefts: lefts.map((l) => l.left), hat, big, jets, chest };
}

let glass = null;
const sizes = new Map(); // (each guest's, once: by what they're made of)
// Into it. Gives back { hat, home, up }, for putting the helmet on (airlock.js)
export function suitUp(figure, game, char) {
  const list = skins(figure.root).filter((o) => o.name !== 'Rage');
  if (!list.length || !list[0].skeleton.bones.some((b) => clean(b.name) === 'ThighL')) return null;
  const key = list[0].geometry.uuid;
  if (!sizes.has(key)) sizes.set(key, measure(list));
  const { body, lefts, hat: at, big, jets, chest } = sizes.get(key);
  const [mesh] = list;
  const suit = new THREE.SkinnedMesh(body, cloths(game, char, 0x4a4a4a));
  suit.userData.suit = suit.userData.shared = true;
  suit.frustumCulled = false;
  mesh.parent.add(suit);
  suit.position.copy(mesh.position), suit.quaternion.copy(mesh.quaternion), suit.scale.copy(mesh.scale);
  suit.bind(mesh.skeleton, mesh.bindMatrix);
  list.forEach((m, i) => (m.geometry = lefts[i]));
  glass ??= [new THREE.SphereGeometry(1, 14, 10), new THREE.TorusGeometry(0.78, 0.035, 4, 9, 1.2).rotateY(0.6), new THREE.MeshBasicMaterial({ color: 0x9fd4e8, transparent: true, opacity: 0.1, depthWrite: false, fog: false }), new THREE.MeshBasicMaterial({ color: 0xe4f6ff, transparent: true, opacity: 0.75, depthWrite: false, fog: false })];
  const hat = new THREE.Group();
  const [bowl, shine] = [new THREE.Mesh(glass[0], glass[2].clone()), new THREE.Mesh(glass[1], glass[3].clone())];
  shine.position.set(0.1, 0.1, 0.35);
  hat.add(bowl, shine);
  for (const o of hat.children) o.userData.shared = o.userData.suit = true;
  const n = mesh.skeleton.bones.findIndex((b) => clean(b.name) === 'Head');
  const head = mesh.skeleton.bones[n];
  // (where it goes, from the bone it's on)
  _m.copy(mesh.skeleton.boneInverses[n]);
  hat.position.copy(at).applyMatrix4(_m), hat.quaternion.setFromRotationMatrix(_m), hat.scale.setScalar(big * _m.getMaxScaleOnAxis());
  head.add(hat);
  // (and where the jets come out: flying.js)
  const c = mesh.skeleton.bones.findIndex((b) => clean(b.name) === chest);
  const vents = jets.map((p) => { const g = new THREE.Group(); _c.copy(mesh.skeleton.boneInverses[c]).multiply(new THREE.Matrix4().makeTranslation(p)).decompose(g.position, g.quaternion, g.scale); mesh.skeleton.bones[c].add(g); return g; });
  const kit = sizes.get(key);
  kit.unarmed ??= list.map((m) => sort(m, /^(Bottle|Flail|Tip|Speech|Camera|Flash|Mixer|Speaker|Tray|Grenade|Bag|Cheque|Cable|Coil|Lead)/).left);
  return { kit, list, char, figure, jets: vents, hat, home: hat.position.clone(), up: V(0, 1, 0).transformDirection(_m), k: _m.getMaxScaleOnAxis(), body: suit }; // (body: ascend.js lights it up)
}
const _m = new THREE.Matrix4();
const _c = new THREE.Matrix4();

// Your own two hands. on: into it, or out of it again
export function suitHands(game, on) {
  if (Boolean(game.suited) === on) return;
  game.suited = on;
  const views = [game.fp, ...['ex', 'maid', 'crasher', 'ring', 'flower', 'bartender', 'manager', 'photo', 'caterer', 'mother', 'dj'].map((n) => game[n + 'View'])].filter(Boolean);
  for (const v of views) {
    v.suit ??= sleeves(v, game);
    for (const { suit } of v.suit) if (suit && on) suit.material.map = suit.material.emissiveMap = picture(game.combat?.role); // (two of them have the same hands)
    for (const { mesh, was, left, suit } of v.suit) (mesh.geometry = on ? left : was), suit && (suit.visible = on);
  }
}
function sleeves(view, game) {
  return skins(view.root).map((mesh, n) => {
    const cloth = new Cloth();
    const was = mesh.geometry;
    const names = mesh.skeleton.bones.map((b) => clean(b.name));
    if (!names.some((b) => FINGERS.test(b))) return { mesh, was, left: was };
    const { left, main } = sort(mesh, /^(Wrist|Index|Middle|Ring|Little|Thumb|BottleHand|Sleeve|UpperArm)/, (t, name) => FINGERS.test(name) && glove(cloth, mesh, 0.0035)(t));
    const at = joints(mesh);
    const p = was.attributes.position;
    names.forEach((name, b) => {
      if (!/^Sleeve/.test(name)) return;
      // from the wrist, back along the arm, as far as it went and a bit
      const mine = [];
      for (let i = 0; i < p.count; i++) if (main[i] === b || (names[main[i]] === 'UpperArm' && name === 'Sleeve')) mine.push(V(0, 0, 0).fromBufferAttribute(p, i));
      if (!mine.length) return;
      const box = new THREE.Box3().setFromPoints(mine);
      const size = box.getSize(V(0, 0, 0));
      const d = size.y > size.z ? V(0, -1, 0) : V(0, 0, -1);
      const [a, mid] = [at[b], box.getCenter(V(0, 0, 0))];
      const along = (q) => q.clone().sub(a).dot(d);
      const [from, to] = [Math.min(...mine.map(along)), Math.max(...mine.map(along)) + 0.1];
      const x = V(1, 0, 0);
      const z = V(0, 0, 0).crossVectors(x, d);
      const r = Math.min(0.062, Math.max(0.05, Math.min(size.x, size.y > size.z ? size.z : size.y) / 2));
      const end = V(d.y ? mid.x : a.x, d.y ? 0 : mid.y, d.y ? mid.z : 0);
      const q = (t) => { const v = a.clone().addScaledVector(d, t); const k = Math.max(0, Math.min(1, (t - from) / (to - from))) * 0.8; return d.y ? V(v.x + (end.x - v.x) * k, v.y, v.z + (end.z - v.z) * k) : v; };
      const R = (t, w, col) => [q(t), r * w, r * w, col, b];
      const L = to - from;
      const list = [R(from - 0.006, 0.86, METAL), R(from, 1.12, METAL), R(from + 0.022, 1.12, TRIM), R(from + 0.03, 1.04, 1)];
      for (let i = 0; i < 7; i++) list.push(R(from + 0.045 + (L - 0.05) * ((i + 0.5) / 7), i % 2 ? 1.02 : 1.17 + 0.03 * i, 1 - i / 7));
      cloth.tube(list, x, z, 10, true, /R$/.test(name) ? 'armR' : 'armL');
    });
    const suit = new THREE.SkinnedMesh(cloth.geometry(), cloths(game, game.combat?.role, 0x3a3a3a));
    suit.userData.suit = true, (suit.frustumCulled = false), (suit.name = 'Suit' + n);
    mesh.add(suit);
    suit.bind(mesh.skeleton, mesh.bindMatrix);
    suit.layers.mask = mesh.layers.mask;
    return { mesh, was, left, suit };
  });
}
