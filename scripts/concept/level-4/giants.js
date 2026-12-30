// Three goes at the giant. In all of them the cake's its heart, nobody's a whole limb (a thigh's one of you and its shin's another), and every piece is somebody's
import * as THREE from 'three';
import { CLOTH, CRYSTAL, DEEP, FOIL, Forge, GLOW, GOLD, PURPLE, RUBBER, SATIN, SHIRT, SILVER, TRIM, BLACK, forged } from '../../../js/forge.js';
import { ARMS, gunOf } from '../../../js/guns.js';
import { POSES, PlusOne } from '../../../js/plusone.js';

const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const POSE = {
  proud: { torso: [-0.06, 0.05, 0], head: [0.06, -0.25, 0], armR: [-0.15, 0, -1.3], foreR: [-0.35, 0, -1.55], handR: [1.45, 0, 0.5], armL: [-0.15, 0, 0.95], foreL: [-0.55, 0, 0.5], thighR: [-0.12, 0, -0.2], shinR: [0.12, 0, 0.02], footR: [0, 0, 0.18], thighL: [-0.3, 0, 0.24], shinL: [0.42, 0, 0], footL: [-0.12, 0, -0.24] },
  punch: { torso: [0.12, 0.42, 0], head: [-0.1, -0.5, 0], armR: [-1.5, 0, -0.1], foreR: [-0.1, 0, 0], armL: [-0.6, 0, 0.6], foreL: [-1.9, 0, 0], thighR: [0.5, 0, -0.18], shinR: [0.35, 0, 0], footR: [-0.8, 0, 0.18], thighL: [-0.8, 0, 0.2], shinL: [0.85, 0, 0], footL: [-0.05, 0, -0.2] },
};
void POSES;
const lightAt = (to, color, much, far, x, y, z) => { const l = new THREE.PointLight(color, much, far, 1.6); l.position.set(x, y, z), to.add(l); };
// The light round her
function halo(set, to, r, y, z = 0, k = 1) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), g = q.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,214,130,.5)'), g.addColorStop(0.45, 'rgba(255,160,70,.2)'), g.addColorStop(1, 'rgba(255,140,60,0)'), (q.fillStyle = g), q.fillRect(0, 0, 64, 64);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: k, fog: false })); s.scale.setScalar(r), s.position.set(0, y, z), to.add(s);
}
// (makes the cake shine a bit by itself)
const lit = (cake, k = 0.12) => { cake.traverse((m) => { if (m.isMesh) { const one = (x) => { const n = x.clone(); if (n.emissive) (n.emissive.set(0xffffff)), (n.emissiveMap = n.map), (n.emissiveIntensity = k), n.map || n.emissive.copy(n.color); return n; }; m.material = Array.isArray(m.material) ? m.material.map(one) : one(m.material); } }); return cake; };
let collar;
const headOn = (o, to, at, big, turn = [0, 0, 0], bare = false) => {
  const g = new THREE.Group(), h = new THREE.Group();
  g.position.set(...at), g.rotation.set(...turn), g.scale.setScalar(big), g.add(h), to.add(g);
  o.kit?.show(false), o.kit?.bare(), o.cloth && (o.cloth.visible = false), o.suit && (o.suit.hat.visible = false);
  h.add(o.f.root), o.f.root.position.set(0, 0, 0), (o.f.root.visible = true), h.updateWorldMatrix(true, true);
  o.f.root.position.copy(h.worldToLocal(o.bones.Head.b.getWorldPosition(new THREE.Vector3()))).multiplyScalar(-1).add(new THREE.Vector3(0, -0.06, 0));
  h.updateWorldMatrix(true, true), h.updateMatrixWorld(true); // (the second of them's what moves the skins)
  const mid = h.getWorldPosition(new THREE.Vector3());
  // (what's left of the rest of them: whatever's too far off to be their head)
  const v = new THREE.Vector3(), off = (m, n) => m.getVertexPosition(n, v).applyMatrix4(m.matrixWorld).distanceTo(mid) > big * 0.4;
  o.f.root.traverse((m) => { if (!m.isMesh) return; const g = m.geometry, n = g.index ? g.index.count : g.attributes.position.count, at = (k) => (g.index ? g.index.getX(k) : k), keep = []; for (let k = 0; k < n; k += 3) { const t = [at(k), at(k + 1), at(k + 2)]; if (!t.some((q) => off(m, q))) keep.push(...t); } (m.geometry = g.clone()).setIndex(keep); });
  if (!bare) for (const [c, a, b, y, t] of [[0xffcf52, 0.115, 0.14, -0.14, 0.05], [0x2a2140, 0.14, 0.09, -0.2, 0.08]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(a, b, t, 10), collar(c)); m.position.y = y, h.add(m); }
};
// A joint: where one of you ends and the next begins. A gold ring, with the cake's light coming out of it
const seam = (B, to, y, r) => { B.cyl(to, 0xffd36a, r, r, 0.34, [0, y, 0], 0.35), B.cyl(to, 0xffefb0, r * 0.93, r * 0.93, 0.62, [0, y, 0], 0.95); };
const bits = (game) => {
  const mats = new Map();
  collar = (c) => game.lambert({ color: c, emissive: c, emissiveIntensity: 0.15, flatShading: true });
  const mat = (color, glow = 0, more = {}) => { const k = color + '/' + glow + JSON.stringify(more); if (!mats.has(k)) mats.set(k, game.lambert({ color, emissive: color, emissiveIntensity: glow, flatShading: true, ...more })); return mats.get(k); };
  const add = (to, geo, color, at, glow, turn = [0, 0, 0], more) => { const m = new THREE.Mesh(geo, mat(color, glow, more)); m.position.set(...at), m.rotation.set(...turn), to.add(m); return m; };
  return { mat, add, box: (to, c, [w, h, d], at, glow, turn) => add(to, new THREE.BoxGeometry(w, h, d), c, at, glow, turn), cyl: (to, c, a, b, h, at, glow, turn, n = 10) => add(to, new THREE.CylinderGeometry(a, b, h, n), c, at, glow, turn), ball: (to, c, r, at, glow, d = 1) => add(to, new THREE.IcosahedronGeometry(r, d), c, at, glow), ring: (to, c, r, t, at, glow, turn, n = 14) => add(to, new THREE.TorusGeometry(r, t, 5, n), c, at, glow, turn), lathe: (to, c, pts, at, glow, turn, n = 12, more) => add(to, new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), n), c, at, glow, turn, { side: THREE.DoubleSide, ...more }) };
};
const dome = (to, r, h, at) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 7, 0, 6.2832, 0, Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec3 n; varying vec3 v; void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}', fragmentShader: 'varying vec3 n; varying vec3 v; void main(){vec3 m=normalize(n);float f=1.-abs(dot(m,normalize(v)));float g=smoothstep(.93,.96,abs(dot(m,normalize(vec3(-.55,.45,.7)))));gl_FragColor=vec4(mix(vec3(1.,.9,.7),vec3(1.),g),.07+.6*f*f*f+.75*g);}' })); m.scale.set(r, h, r), m.position.set(...at), (m.renderOrder = 5), to.add(m); };

// ---- A. Royal Regalia: the armour the cake gave you, but every joint's a different one of you
class Regalia extends PlusOne {
  paint() { return forged(this.set.game, this.who_ === 'groom' ? undefined : ARMS[gunOf(this.who_) - 1].colours); }
  part(id, on, make, ...rest) {
    this.who_ = REGAL[on] ?? 'groom';
    if (on === 'torso') make = (f) => { // open at the front, with the cake where its ribs would be
      f.loft([[0.2, 1.6, 1.15, 0, 0, RUBBER], [1, 2.3, 1.6, 0, 0, GOLD], [1.35, 2.7, 1.9, 0, 0, TRIM]], 10, DEEP);
      f.loft([[5.2, 3.1, 1.7, 0, -0.2, SILVER], [5.9, 2.3, 1.4, 0, -0.2, PURPLE], [6.2, 1.2, 0.9, 0, -0.1]], 8, PURPLE).box(0, 3.3, -1.75, 4.6, 4.2, 0.6, DEEP);
      for (const s of [-1, 1]) {
        for (let k = 0; k < 3; k++) { const y = 2 + 1.15 * k; f.blade([[2.5 * s, y + 0.3, -1.6, 0.34, 0.2], [3.35 * s, y + 0.1, 0, 0.4, 0.22], [2.5 * s, y - 0.15, 1.9, 0.34, 0.2], [1.75 * s, y - 0.35, 2.6, 0.03, 0.03]], [0, 1, 0], GOLD, SILVER); }
        f.plate([[1.7, 4.6], [3.1, 4.3], [3.3, 5.3], [2.5, 6], [1, 6.1]].map(([x, y]) => [x * s, y]), 1.2, 0.6, SATIN, TRIM, 0.86), f.block(3, 5.5, [0.4, 0.6, 3 * s, -1], [0.5, 0.7, 3 * s, -0.8], PURPLE);
      }
    };
    return super.part(id, on, make, ...rest);
  }
  heads() {}
}
const REGAL = { hips: 'groom', torso: 'groom', head: 'groom', back: 'groom', armR: 'bestman', foreR: 'caterer', handR: 'caterer', armL: 'dj', foreL: 'flower', handL: 'flower', thighR: 'maid', shinR: 'ring', footR: 'ring', thighL: 'ex', shinL: 'photo', footL: 'photo' };
const straighten = (one) => one.parts.forEach((p) => { p.g.position.set(0, 0, 0), p.g.rotation.set(0, 0, 0), p.g.scale.setScalar(1), (p.g.visible = true), p.m.material.emissive?.setScalar(0.42); });
function regalia({ set, game, crewOf, cake, pose }) {
  const c = crewOf([...new Set(Object.values(REGAL))]);
  const one = new Regalia(set, [], null), B = bits(game), J = one.J;
  straighten(one), one.pose(POSE[pose]), one.root.updateMatrixWorld(true);
  const k = lit(cake()); k.scale.setScalar(3.5), k.position.set(0, 1.35, 0.55), J.torso.add(k), halo(set, J.torso, 11, 3.2, 0.2), lightAt(J.torso, 0xffb060, 26, 16, 0, 3.6, 3.6);
  for (const [r, at, big, turn] of [['bestman', ['armR', [-0.6, -1.2, 1.7]], 5.4, [0, 0, 1.25]], ['dj', ['armL', [0.5, -1, 1.7]], 5.4, [0, 0, -0.95]], ['caterer', ['foreR', [0, -1.6, 2]], 5, [Math.PI, Math.PI, 0]], ['flower', ['foreL', [0, -1.6, 2]], 5, [0.4, 0, -1.45]], ['maid', ['thighR', [0, -1.5, 1.6]], 6], ['ex', ['thighL', [0, -1.5, 1.6]], 6], ['ring', ['shinR', [0, -2, 2]], 6.4], ['photo', ['shinL', [0, -2, 2]], 6.4]]) headOn(c[r], J[at[0]], at[1], big, turn);
  seam(B, J.foreR, 0.2, 0.95), seam(B, J.foreL, 0.2, 0.95), seam(B, J.shinR, 0.25, 1.1), seam(B, J.shinL, 0.25, 1.1);
  return one;
}

// ---- B. Everybody's Own Thing: what each of you brought to the wedding, and you're the limb it makes
const joints = () => { const root = new THREE.Group(), J = {}; const at = (n, to, x, y, z) => { (J[n] = new THREE.Group()).position.set(x, y, z), to.add(J[n]); }; at('hips', root, 0, 8.5, 0), at('torso', J.hips, 0, 0.5, 0), at('head', J.torso, 0, 6.9, 0); for (const [k, e] of [['R', -1], ['L', 1]]) at('arm' + k, J.torso, e * 4.2, 5.2, 0), at('fore' + k, J['arm' + k], 0, -3.1, 0), at('hand' + k, J['fore' + k], 0, -3.3, 0), at('thigh' + k, J.hips, e * 1.75, -0.4, 0), at('shin' + k, J['thigh' + k], 0, -3.7, 0), at('foot' + k, J['shin' + k], 0, -3.8, 0); return { root, J, stand: (p) => { for (const [n, r] of Object.entries(p)) J[n]?.rotation.set(...r); root.updateMatrixWorld(true); } }; };
function party({ set, game, crewOf, cake, pose }) {
  const c = crewOf(['groom', 'dj', 'bestman', 'flower', 'caterer', 'maid', 'photo', 'bartender', 'ring']);
  const { root, J, stand } = joints(), B = bits(game);
  stand(POSE[pose]);
  const forge = (who, to, make) => { const f = new Forge().on(0); make(f); to.add(new THREE.Mesh(f.geometry(false), forged(game, who === 'groom' ? undefined : ARMS[gunOf(who) - 1].colours))); };
  // the chest: a cake dome, on its stand, and the yoke its arms hang off
  B.lathe(J.hips, 0xffcf52, [[0, -1.3], [1.7, -1.2], [2.2, -0.5], [1.5, 0.1], [1.2, 0.6], [1.6, 1], [3.7, 1.25], [3.85, 1.6], [3.4, 1.75], [0, 1.75]], [0, 0, 0], 0.18, [0, 0, 0], 14);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * 6.2832; B.ball(J.hips, 0xfff6e8, 0.34, [Math.sin(a) * 3.75, 1.35, Math.cos(a) * 3.75], 0.25, 0); }
  const k = lit(cake(), 0.12); k.scale.setScalar(4.7), k.position.set(0, 1.28, 0), J.torso.add(k), dome(J.torso, 3.45, 5.7, [0, 1.25, 0]), halo(set, J.torso, 15, 3.4, -0.5), lightAt(J.torso, 0xffb060, 30, 18, 0, 4, 4.4);
  forge('groom', J.torso, (f) => {
    f.loft([[5.9, 1.9, 1.4, 0, -0.5, GOLD], [6.3, 1.7, 1.3, 0, -0.4, PURPLE], [7, 0.9, 0.9, 0, -0.2]], 8, PURPLE);
    for (const s of [-1, 1]) f.blade([[0.8 * s, 6.5, -0.4, 0.6, 0.5], [2.6 * s, 6.5, -0.8, 0.75, 0.55], [4.2 * s, 5.6, -0.5, 0.7, 0.5], [4.6 * s, 5, 0, 0.3, 0.3]], [0, 1, 0], SATIN, PURPLE), f.blade([[3.4 * s, 6.1, -1, 0.5, 0.3], [3.9 * s, 4, -1.6, 0.5, 0.3], [3.4 * s, 1.6, -1.2, 0.4, 0.3]], [1, 0, 0], GOLD, TRIM);
    // (his bow tie, under his chin; and another for a belt)
    for (const s of [-1, 1]) f.plate([[0.15, 6.35], [1.6, 5.75], [1.85, 6.35], [1.6, 6.95], [0.15, 6.55]].map(([x, y]) => [x * s, y]), 0.95, 0.5, CLOTH, GOLD);
    f.box(0, 6.42, 1.3, 0.55, 0.7, 0.5, GLOW);
  });
  forge('groom', J.hips, (f) => { for (const s of [-1, 1]) f.plate([[0.1, 0.1], [1.5, 0.65], [1.7, 0], [1.5, -0.7], [0.1, -0.15]].map(([x, y]) => [x * s, y]), 1.9, 0.45, SATIN, GOLD); f.box(0, 0, 2.25, 0.5, 0.6, 0.4, FOIL); });
  // his head, and his hat
  headOn(c.groom, J.head, [0, 1.35, 0.1], 10.5, [0, 0, 0], true);
  const hat = new THREE.Group(); hat.position.set(0.1, 2.75, -0.1), hat.rotation.set(-0.1, 0, -0.14), J.head.add(hat);
  B.cyl(hat, 0x1c1830, 2, 2, 0.22, [0, 0, 0], 0.15, undefined, 14), B.cyl(hat, 0x241d3e, 1.35, 1.2, 2, [0, 1.05, 0], 0.15, undefined, 14), B.cyl(hat, 0x8c4be0, 1.27, 1.25, 0.5, [0, 0.4, 0], 0.5, undefined, 14);
  // right arm: the DJ's speakers, down to the elbow
  const U = J.armR;
  B.box(U, 0x18222a, [2.7, 2.5, 2.4], [-0.3, 0.1, 0], 0.15), B.box(U, 0x101820, [2, 2.3, 2], [0, -1.9, 0], 0.15);
  for (const [y, r, z] of [[0.1, 0.95, 1.22], [-1.75, 0.75, 1.02]]) B.cyl(U, 0x05070a, r, r, 0.12, [y > 0 ? -0.3 : 0, y, z], 0, [Math.PI / 2, 0, 0], 14), B.ring(U, 0x1effcc, r, 0.1, [y > 0 ? -0.3 : 0, y, z + 0.08], 0.9), B.lathe(U, 0x3a4650, [[r * 0.85, 0.1], [r * 0.3, -0.25], [0, -0.2]], [y > 0 ? -0.3 : 0, y, z + 0.05], 0.2, [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 7; i++) B.box(U, i < 4 ? 0x1effcc : i < 6 ? 0xffd040 : 0xff3a4a, [0.22, 0.22, 0.12], [-1.45 + 0.38 * i, 1.12, 1.22], 1);
  headOn(c.dj, U, [-1.75, 0.2, 0.5], 6, [0, 0, 1.25]), seam(B, J.foreR, 0.05, 0.85);
  // right forearm: the Best Man's champagne, with a fist on it
  const R = J.foreR;
  B.lathe(R, 0x1f5a34, [[0, 0.1], [1.15, 0], [1.25, -0.3], [1.25, -2.3], [0.95, -2.8], [0.5, -3.3]], [0, 0, 0], 0.18, [0, 0, 0], 12), B.cyl(R, 0xf6e6b8, 1.29, 1.29, 1.25, [0, -1.35, 0], 0.25, undefined, 12), B.box(R, 0xc22a3a, [1.1, 0.5, 0.1], [0, -1.3, 1.26], 0.3);
  B.cyl(R, 0xffcf52, 0.86, 0.6, 0.7, [0, -3, 0], 0.35), headOn(c.bestman, R, [0, -0.9, 1.75], 5.4, [Math.PI + 0.2, Math.PI, 0]);
  const fist = (to, color, trim, e) => { B.box(to, color, [1.7, 1.35, 1.7], [0, -0.85, 0], 0.2); for (let i = 0; i < 4; i++) B.box(to, color, [0.4, 0.75, 0.9], [-0.68 + 0.45 * i, -1.6, 0.55], 0.2), B.box(to, trim, [0.42, 0.3, 0.35], [-0.68 + 0.45 * i, -1.55, 0.95], 0.4); B.box(to, color, [0.5, 1, 0.55], [-e * 1.05, -1, 0.65], 0.2, [0.3, 0, 0]); };
  fist(J.handR, 0xc1790c, 0xfff0c0, -1);
  // left arm: the Florist's bouquet
  const F = J.armL;
  B.cyl(F, 0x4f8a48, 0.8, 0.65, 3, [0, -1.5, 0], 0.1), B.lathe(F, 0xfaf0ff, [[0.7, -2.6], [1.1, -1.4], [1.9, 0]], [0, 0, 0], 0.2);
  for (let i = 0; i < 30; i++) { const a = i * 2.4, y = 1 - i / 22, r = Math.sqrt(Math.max(0.05, 1 - y * y)) * 1.75, at = [0.2 + Math.cos(a) * r, 0.25 + y * 1.5, Math.sin(a) * r]; if (i < 26) B.ball(F, [0xff7fa8, 0xffffff, 0xd8264a, 0xb68aff, 0xffc05a][i % 5], 0.62, at, 0.28, 0), B.ball(F, 0xffe27a, 0.24, [at[0] * 1.28, at[1] * 1.25, at[2] * 1.32], 0.5, 0); else B.ball(F, 0x4f9a48, 0.7, at, 0.15, 0); }
  headOn(c.flower, F, [1.2, 0.7, 1.7], 5.8, [0, 0, -0.95]), seam(B, J.foreL, 0.05, 0.85);
  // left forearm: the Caterer's grill, going, and his oven glove
  const G = J.foreL;
  B.cyl(G, 0x2a2430, 1.25, 1.05, 2.9, [0, -1.5, 0], 0.15), B.cyl(G, 0xff7a1a, 1.02, 1.02, 2.3, [0, -1.5, 0.28], 0.95); for (let i = 0; i < 5; i++) B.box(G, 0xb8bcc8, [1.75, 0.14, 0.2], [0, -0.6 - 0.45 * i, 1.2], 0.2);
  for (const e of [-1, 1]) B.add(G, new THREE.CapsuleGeometry(0.24, 1.3, 2, 6), 0xa8442a, [0.42 * e, -1.5, 1.45], 0.25);
  headOn(c.caterer, G, [1.35, -0.8, 0.5], 5.4, [0.9, 0.6, 0]);
  const M = J.handL; B.cyl(M, 0xfff3e0, 1.25, 1.2, 0.6, [0, -0.1, 0], 0.25), B.add(M, new THREE.IcosahedronGeometry(1, 1), 0xe23a48, [0, -1.5, 0], 0.22).scale.set(1.3, 1.65, 1.05), B.add(M, new THREE.IcosahedronGeometry(1, 1), 0xe23a48, [-1.25, -0.95, 0.3], 0.22).scale.set(0.55, 0.85, 0.55);
  for (let i = 0; i < 5; i++) B.box(M, 0xffffff, [0.16, 0.16, 0.1], [-0.6 + 0.3 * i, -1.2 - 0.35 * (i % 2), 1.02], 0.4);
  // right thigh: the Maid of Honour's silk, wound round and tied
  const S = J.thighR;
  B.cyl(S, 0xd4bccf, 1.35, 1, 3.4, [0, -1.75, 0], 0.2); for (let i = 0; i < 4; i++) B.ring(S, i % 2 ? 0xf6bafe : 0xb46a9c, 1.32 - 0.08 * i, 0.22, [0, -0.6 - 0.75 * i, 0], 0.25, [Math.PI / 2 + 0.25, 0, 0]);
  for (const e of [-1, 1]) B.add(S, new THREE.ConeGeometry(0.75, 1.5, 4), 0xff9ad8, [-1.2 + 0 * e, -0.6 + 0.75 * e, 0.6], 0.3, [0, 0, e > 0 ? Math.PI : 0]);
  headOn(c.maid, S, [0, -1.25, 1.75], 6.2), seam(B, J.shinR, 0.05, 1);
  // right shin: the Photographer's camera, with the lens for a knee
  const P = J.shinR;
  B.box(P, 0x2a2436, [2.6, 2.1, 2], [0, -1.2, 0], 0.15), B.box(P, 0x9a8f86, [2.64, 0.45, 2.04], [0, -0.3, 0], 0.15), B.cyl(P, 0x15131c, 0.95, 1.05, 1, [0, -1.25, 1.4], 0.1, [Math.PI / 2, 0, 0], 14), B.cyl(P, 0x6ab8ff, 0.7, 0.7, 0.1, [0, -1.25, 1.92], 0.7, [Math.PI / 2, 0, 0], 14), B.ring(P, 0xffd182, 0.88, 0.09, [0, -1.25, 1.9], 0.5), B.box(P, 0xfff8e0, [0.9, 0.5, 0.2], [0.75, -0.3, 1.05], 1);
  B.cyl(P, 0x4b3060, 0.85, 1.05, 1.9, [0, -3, 0], 0.15), headOn(c.photo, P, [-1.7, -1.5, 0.5], 5.6, [0, -0.4, 0]);
  // (and on that foot, his best shoe)
  B.box(J.footR, 0x14121c, [1.9, 0.3, 4], [0, -0.65, 0.7], 0.1), B.add(J.footR, new THREE.IcosahedronGeometry(1, 1), 0x2b2838, [0, -0.15, 1.35], 0.2).scale.set(1, 0.75, 1.6), B.box(J.footR, 0x2b2838, [1.8, 1.1, 1.9], [0, -0.05, -0.2], 0.2), B.box(J.footR, 0xffffff, [0.9, 0.1, 0.2], [0, 0.45, 0.95], 0.5);
  // left thigh: the Bartender's keg
  const D = J.thighL;
  B.lathe(D, 0xa8683a, [[0, 0.1], [1.1, 0.1], [1.5, -1.6], [1.05, -3.4], [0, -3.4]], [0, 0, 0], 0.15, [0, 0, 0], 12); for (const [y, r] of [[-0.35, 1.27], [-1.15, 1.47], [-2.15, 1.45], [-2.95, 1.23]]) B.cyl(D, 0xe9b775, r, r, 0.24, [0, y, 0], 0.3, undefined, 12);
  B.cyl(D, 0xffcf52, 0.16, 0.16, 0.8, [1.1, -2.6, 1.1], 0.4, [Math.PI / 2, 0, 0.6]), headOn(c.bartender, D, [0, -1.35, 1.85], 6.2), seam(B, J.shinL, 0.05, 1);
  // left shin: the Ring Bearer's rings, one on another, and the stone on its knee
  const N = J.shinL;
  B.cyl(N, 0x183988, 0.85, 0.95, 3.7, [0, -1.9, 0], 0.2); for (let i = 0; i < 4; i++) B.ring(N, i % 2 ? 0xf0f4ff : 0xffcf52, 1.25, 0.32, [0, -0.95 - 0.75 * i, 0], 0.35, [Math.PI / 2, 0, 0]);
  B.add(N, new THREE.OctahedronGeometry(1, 0), 0xc8f4ff, [0, 0.05, 1.55], 0.75).scale.set(1.05, 0.85, 0.75), headOn(c.ring, N, [1.55, -2, 0.85], 5.4, [0, 0.4, 0]);
  // (and a high heel, which isn't going to help)
  const H = J.footL, shoe = new THREE.Shape([[-1, 1.05], [0.3, 0.5], [2.5, -0.45], [2.75, -0.8], [1.2, -0.8], [-0.2, 0.05], [-0.65, 0.1], [-0.8, -0.8], [-1.1, -0.8]].map((p) => new THREE.Vector2(...p)));
  B.add(H, new THREE.ExtrudeGeometry(shoe, { depth: 1.5, bevelEnabled: false }).translate(0, 0, -0.75).rotateY(-Math.PI / 2), 0xe0245a, [0, 0, 0], 0.3);
  void [BLACK, CRYSTAL, SHIRT, RUBBER, DEEP, SILVER];
  return { root };
}

// ---- C. The Pile-On: no machine at all. It's you, enormous, holding on to each other, and the groom's come up out of the top of the cake
function pile({ set, game, crewOf, cake, pose }) {
  const list = ['groom', 'bestman', 'dj', 'maid', 'caterer', 'flower', 'ring', 'ex', 'photo'];
  const c = crewOf(list), B = bits(game), root = new THREE.Group();
  const spin = GotSpin(c);
  const put = (who, big, at, turn, bend) => { const o = c[who], g = new THREE.Group(); g.position.set(...at), g.rotation.set(...turn), g.scale.setScalar(big), root.add(g), g.add(o.f.root), o.f.root.position.set(0, 0, 0), (o.f.root.visible = true); for (const [n, r] of Object.entries(bend)) spin(o, n, ...r); };
  void pose;
  const up = { UpperArmL: [0, 0, 1.42], UpperArmR: [0, 0, -1.42] }, wide = { ThighL: [0, 0, 0.2], ThighR: [0, 0, -0.2] }, tie = (at, turn, r) => B.ring(root, 0xff6fae, r, 0.17, at, 0.4, turn);
  // the shins, stood in the sand with their arms up, and the thighs on their shoulders, holding the cake up
  put('ring', 2.75, [-2.7, 0, 0.7], [0, -0.1, 0], { ...up, ...wide }), put('photo', 2.75, [2.7, 0, 1.2], [0, 0.1, 0], { ...up, ...wide });
  put('maid', 2.6, [-2.7, 3.95, -0.3], [0, -0.05, 0], { ...up, ...wide }), put('ex', 2.6, [2.7, 3.95, 0.2], [0, 0.05, 0], { ...up, ...wide });
  B.lathe(root, 0xffcf52, [[0, 8.5], [2.4, 8.6], [4, 9], [4.2, 9.4], [0, 9.4]], [0, 0, 0], 0.12, [0, 0, 0], 16);
  const k = lit(cake()); k.scale.setScalar(6.6), k.position.set(0, 9.4, 0), root.add(k);
  const top = 9.4 + k.high * 6.6; halo(set, root, 20, 12.5, -3), lightAt(root, 0xffb060, 40, 22, 0, 12, 7);
  put('groom', 3.1, [0, top - 3.1, 0], [0, -0.15, 0], { UpperArmL: [0, 0, 1], UpperArmR: [0, 0, -1], ForearmL: [0, 0, 0.5], ForearmR: [0, 0, -0.5] });
  // the arms: feet in the icing, holding the next one's ankles; and the ones on the ends are its fists, hands out in front
  const limb = (who, next, at, a, b, z = 1.4) => { const big = 2.6, d = (q) => [-Math.sin(q), Math.cos(q)], n = 4.95; put(who, big, [...at, z], [0, 0, a], up); const to = [at[0] + d(a)[0] * n, at[1] + d(a)[1] * n]; tie([to[0], to[1], z], [Math.PI / 2, a, 0], 0.62), put(next, big, [...to, z], [0, 0, b], { UpperArmL: [0, 0, 1.2], UpperArmR: [0, 0, -1.2] }); };
  limb('bestman', 'caterer', [-2.6, 12.3], 1.5, 0.25), limb('dj', 'flower', [2.6, 12.3], -1.75, -2.45);
  return { root };
}
const GotSpin = () => { const q = new THREE.Quaternion(), e = new THREE.Euler(); return (o, n, x, y, z) => { const a = o.bones[n]; if (a) a.b.quaternion.copy(a.rest).multiply(a.back).multiply(q.setFromEuler(e.set(x, y, z, 'YXZ'))).multiply(a.q); }; };
export const giants = { regalia, party, pile };
