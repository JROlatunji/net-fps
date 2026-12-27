// What level 3's rifles look like (rifles.js has the rules), in your hands (rifleview.js) and in everybody else's (battlesuit.js): built here, out of blocks like everything else in the
// game, each face a shade of its colour, so they read as solid with no light on them. And each one's somebody's: the cake's magic made it out of what they were holding (the Groom, Dec 27: “for
// Jamal the champagne bottle transforms into the same thematically as a plasma rifle”). His, and the other two bottles', is the bottle: green glass, gold foil round the barrel, a cork for a
// muzzle. Everybody else's is in their own colours. The plasma auto rifle's heavy and short, with a coil round its barrel; the pulse rifle's long and clean, with a scope, and a light for each shot
// in a burst. Points down -z, held at the grip (0, 0, 0). How they look is Claude's, NOT approved.
import * as THREE from 'three';
import { JET, JET2 } from './jetstream.js';
import { AUTO } from './rifles.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const BOTTLES = new Set(['groom', 'bestman', 'crasher']);
// each one's colours: body, trim, metal, glow
export function rifleLook(char) {
  if (char === 'groom') return { body: 0x2a7a46, trim: 0xd8b04a, metal: 0x4a525e, glow: 0xa8e4ff, cork: 0xc79a5e, flag: [0xb22234, 0xf2f2f2, 0x2b3a80] };
  if (char === 'bestman') return { body: 0x1d4a33, trim: 0xcfd6de, metal: 0x2c3760, glow: 0x3ef0a0, cork: 0xc79a5e, flag: [0xc8102e, 0xf2f2f2, 0x14224a] };
  if (char === 'crasher') return { body: 0x3b4f17, trim: 0xb6f01c, metal: 0x3a3d40, glow: 0xd8ff5a, cork: 0xc79a5e };
  const c = new THREE.Color(JET[char] ?? JET.groom);
  const two = new THREE.Color(JET2[char] ?? JET[char] ?? JET.groom);
  return { body: c.clone().lerp(new THREE.Color(0x20242c), 0.45).getHex(), trim: 0xdcc27a, metal: 0x48505c, glow: two.clone().lerp(new THREE.Color(0xffffff), 0.35).getHex() };
}

// Blocks, each face shaded: from above brightest, then the sides, then under it
class Kit {
  constructor(shade) {
    Object.assign(this, { shade, solid: { p: [], c: [] }, glow: { p: [], c: [] } });
  }
  add(geo, color, lit = false) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.computeVertexNormals();
    const { position: p, normal: n } = g.attributes;
    const c = new THREE.Color(color);
    const to = lit ? this.glow : this.solid;
    for (let i = 0; i < p.count; i++) {
      to.p.push(p.getX(i), p.getY(i), p.getZ(i));
      const k = lit ? 1 : 1 - this.shade * (0.5 - 0.5 * n.getY(i)) - this.shade * 0.25 * Math.abs(n.getX(i));
      to.c.push(c.r * k, c.g * k, c.b * k);
    }
    return this;
  }
  box(w, h, d, x, y, z, color, lit, turn) {
    const g = new THREE.BoxGeometry(w, h, d);
    if (turn) g.rotateX(turn[0] ?? 0).rotateY(turn[1] ?? 0).rotateZ(turn[2] ?? 0);
    return this.add(g.translate(x, y, z), color, lit);
  }
  // along z, from z0 to z1: a tube r round, of n sides
  tube(r0, r1, z0, z1, x, y, color, lit, n = 6) {
    return this.add(new THREE.CylinderGeometry(r1, r0, Math.abs(z1 - z0), n, 1).rotateX(Math.PI / 2).translate(x, y, (z0 + z1) / 2), color, lit);
  }
  ring(r, t, z, x, y, color, lit = true, n = 8) {
    return this.add(new THREE.TorusGeometry(r, t, 4, n).translate(x, y, z), color, lit);
  }
  meshes(solid, glow) {
    const make = ({ p, c }, m) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)), g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
      g.computeVertexNormals();
      return new THREE.Mesh(g, m);
    };
    return [make(this.solid, solid), make(this.glow, glow)];
  }
}

// One rifle: { root, glow (its lit parts, to brighten as it fires), tip (where the end of it is), lights (the pulse rifle's three) }. solid, glow: what it's made of
export function rifleModel(kind, char, { solid, glow, shade = 0.42 } = {}) {
  const L = rifleLook(char);
  const K = new Kit(shade);
  const bottle = BOTTLES.has(char);
  const lights = [];
  let tip;
  if (kind === AUTO) {
    // (squat and heavy: the body, the cell it runs on under it, a short fat barrel in a cage, and the coil)
    K.box(0.11, 0.12, 0.36, 0, 0.035, -0.08, L.body); // the body
    K.box(0.115, 0.03, 0.3, 0, 0.105, -0.08, L.metal); // the rail on top
    for (let k = 0; k < 6; k++) K.box(0.12, 0.012, 0.018, 0, 0.125, -0.2 + k * 0.045, L.metal);
    K.box(0.07, 0.09, 0.1, 0, 0.01, 0.13, L.metal); // the stock
    K.box(0.075, 0.11, 0.035, 0, 0.0, 0.19, L.body);
    K.box(0.05, 0.12, 0.06, 0, -0.08, 0.04, L.metal, false, [0.25]); // the grip
    K.box(0.06, 0.02, 0.08, 0, -0.035, -0.02, L.metal); // the guard
    K.box(0.085, 0.13, 0.1, 0, -0.07, -0.13, L.metal, false, [-0.12]); // the cell
    K.box(0.06, 0.08, 0.06, 0, -0.07, -0.13, L.glow, true, [-0.12]); // (and what's in it, through its window)
    K.box(0.014, 0.035, 0.28, 0.058, 0.04, -0.08, L.glow, true); // the strip down its side
    K.box(0.014, 0.035, 0.28, -0.058, 0.04, -0.08, L.glow, true);
    if (bottle) {
      // (the bottle: its shoulders, the foil round its neck, and the cork on the end)
      K.tube(0.075, 0.05, -0.26, -0.33, 0, 0.035, L.body, false, 8);
      K.tube(0.05, 0.045, -0.33, -0.48, 0, 0.035, L.trim, false, 8);
      for (const z of [-0.36, -0.41, -0.46]) K.ring(0.052, 0.008, z, 0, 0.035, L.glow);
      K.tube(0.05, 0.055, -0.48, -0.53, 0, 0.035, L.cork, false, 8);
      K.ring(0.042, 0.012, -0.535, 0, 0.035, L.glow, true, 10);
      tip = -0.55;
      if (L.flag) L.flag.forEach((c, i) => K.box(0.115, 0.012, 0.06, 0, 0.068 - i * 0.016, -0.2, c)); // (a band of the flag round the body)
    } else {
      K.tube(0.045, 0.045, -0.26, -0.46, 0, 0.035, L.metal, false, 6); // the barrel
      for (const z of [-0.28, -0.33, -0.38, -0.43]) K.box(0.11, 0.11, 0.016, 0, 0.035, z, L.body); // its cage
      for (const z of [-0.305, -0.355, -0.405]) K.ring(0.05, 0.01, z, 0, 0.035, L.glow);
      K.ring(0.04, 0.012, -0.465, 0, 0.035, L.glow, true, 10);
      tip = -0.48;
    }
    K.box(0.04, 0.04, 0.05, 0, 0.15, 0.02, L.metal), K.box(0.044, 0.01, 0.01, 0, 0.165, -0.002, L.glow, true); // the sight
    K.box(0.02, 0.05, 0.02, 0, 0.14, -0.22, L.metal);
  } else {
    // (long and clean: a slim body, a long barrel, the scope, and fins)
    K.box(0.08, 0.1, 0.48, 0, 0.03, -0.1, L.body);
    K.box(0.085, 0.025, 0.4, 0, 0.09, -0.1, L.trim); // its spine
    K.box(0.055, 0.08, 0.12, 0, 0.015, 0.2, L.metal); // the stock
    K.box(0.065, 0.1, 0.035, 0, 0.005, 0.27, L.body);
    K.box(0.045, 0.12, 0.055, 0, -0.08, 0.05, L.metal, false, [0.22]); // the grip
    K.box(0.05, 0.13, 0.05, 0, -0.08, -0.12, L.metal, false, [-0.08]); // what it fires from
    for (const e of [-1, 1]) K.box(0.012, 0.06, 0.22, e * 0.05, 0.0, -0.22, L.metal, false, [0, 0, e * 0.25]); // the fins
    K.tube(0.028, 0.024, -0.34, -0.62, 0, 0.03, bottle ? L.trim : L.metal, false, 6);
    K.ring(0.032, 0.009, -0.6, 0, 0.03, L.glow);
    K.ring(0.03, 0.011, -0.625, 0, 0.03, L.glow, true, 10);
    if (bottle) K.tube(0.035, 0.035, -0.32, -0.36, 0, 0.03, L.cork, false, 8);
    // the scope: a tube on two feet, with its lens lit
    K.box(0.02, 0.03, 0.02, 0, 0.12, -0.02, L.metal), K.box(0.02, 0.03, 0.02, 0, 0.12, -0.16, L.metal);
    K.tube(0.03, 0.03, 0.02, -0.2, 0, 0.15, L.metal, false, 8);
    K.box(0.035, 0.035, 0.005, 0, 0.15, -0.205, L.glow, true);
    tip = -0.64;
    for (let k = 0; k < 3; k++) lights.push(-0.24 - k * 0.06);
    if (L.flag) L.flag.forEach((c, i) => K.box(0.085, 0.01, 0.05, 0, 0.074 - i * 0.012, 0.06, c));
  }
  const [body, lit] = K.meshes(solid, glow);
  const root = new THREE.Group();
  root.add(body, lit);
  // (the pulse rifle's three: one for each shot left in a burst. Their own, so that they can go out)
  const dots = lights.map((z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.016, 0.03), glow.clone()); m.position.set(0, 0.105, z); root.add(m); return m; });
  return { root, lit, tip: V(0, kind === AUTO ? 0.035 : 0.03, tip), dots, look: L };
}
