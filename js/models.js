// Low-poly models and textures, made in code (no asset files), for game.js:
// zombie hotdogs (about 120 triangles each, in parts so legs and arms can
// swing), the Groom's champagne bottle and cork gun, kill chunks, and the
// street's low-res textures. Colours are baked into the vertices, PS1 style.

import * as THREE from 'three';
import { pixelTexture } from './ps1.js';

// --- Building geometry from coloured parts ----------------------------------------

// Merge [geometry, colour, matrix?] parts into one geometry with vertex
// colours (non-indexed, so each part keeps its own flat colour)
export function mergeParts(parts) {
  const positions = [];
  const normals = [];
  const colors = [];
  const color = new THREE.Color();
  for (const [source, hex, matrix] of parts) {
    let g = source.index ? source.toNonIndexed() : source.clone();
    if (matrix) g.applyMatrix4(matrix);
    color.set(hex); // (three converts sRGB hex to its linear working space)
    const pos = g.getAttribute('position');
    const nor = g.getAttribute('normal');
    for (let i = 0; i < pos.count; i++) {
      positions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      normals.push(nor.getX(i), nor.getY(i), nor.getZ(i));
      colors.push(color.r, color.g, color.b);
    }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return out;
}

const m4 = () => new THREE.Matrix4();
const at = (x, y, z) => m4().makeTranslation(x, y, z);
const turn = (rx, ry, rz, x = 0, y = 0, z = 0) =>
  m4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);

// --- Zombie hotdogs -----------------------------------------------------------------
// Upright, facing -Z: a sausage standing in a bun, mustard down the front,
// two stubby legs and two arms reaching forward. Feet at y = 0.
// Parts: body (with the face), legs (one leg, drawn twice: pivot at the hip),
// arms (both arms: pivot at the shoulders).
const F = { sausage: '#b4442b', arm: '#c25a40', bun: '#d39a52', bunDark: '#9c6a32', sauce: '#e8b51a' };
const HOTDOG_STYLE = [
  // Frank: classic red frank, yellow mustard
  { ...F, length: 1.35 },
  // Foot-long: longer, darker, sticks out top and bottom, ketchup and mustard
  { sausage: '#8f3420', arm: '#a4452c', bun: '#c98d48', bunDark: '#8c5c2a', sauce: '#c42415', length: 1.75 },
  // Bruiser: a fat jumbo frank (drawn 1.3x)
  { sausage: '#7d2a1c', arm: '#8f3420', bun: '#b8803e', bunDark: '#7a5228', sauce: '#e8b51a', length: 1.4, girth: 1.7, scale: 1.3 },
  // Shieldbearer: a frank behind a dented trash-can lid
  { ...F, sausage: '#a23d29', length: 1.4, extra: 'shield' },
  // Link Lasso: a string of three links, a cowboy hat, a rope
  { ...F, sausage: '#c0563a', sauce: '#d8d0b8', length: 1.35, extra: 'lasso' },
  // Wiener Dog: short and low (drawn small)
  { ...F, sausage: '#9a3a22', length: 0.9, girth: 1.2, scale: 0.65, extra: 'ears' },
  // Sauerkraut Bomber: bloated, sauerkraut piled on and dripping
  { ...F, sausage: '#b8662e', bun: '#d8a24e', sauce: '#e4dc9a', length: 1.25, girth: 1.9, extra: 'drips' },
  // Mustard Sniper: green relish, a squeeze bottle for a rifle
  { ...F, sausage: '#8a5a2a', sauce: '#5f9a2a', length: 1.35, extra: 'rifle' },
  // Sizzle: charred black, glowing cracks (drawn 1.2x)
  { sausage: '#2a1a14', arm: '#3a2218', bun: '#4a3020', bunDark: '#2a1a10', sauce: '#ff7a1a', length: 1.5, girth: 1.4, scale: 1.2, extra: 'cracks' },
  // The Chili Dogfather: chili-smothered, a chef's hat and a ladle (drawn 2x)
  { sausage: '#7a2a16', arm: '#8a3a20', bun: '#c98d48', bunDark: '#8c5c2a', sauce: '#6a2a10', length: 1.4, girth: 1.6, scale: 2, extra: 'boss' },
  // Dummy: a stack of moving boxes to practise on (no hotdog about it: see hotdogParts)
  { sausage: '#b08a5a', arm: '#9a7848', bun: '#c8a070', bunDark: '#8a6a40', sauce: '#d8d0b8', length: 1.35, extra: 'dummy' },
];
export const HIP = 0.47;
export const SHOULDER = 1.12;
export const hotdogScale = (kind) => HOTDOG_STYLE[kind]?.scale ?? 1;

export function hotdogParts(kind) {
  const s = HOTDOG_STYLE[kind] ?? HOTDOG_STYLE[0];
  if (s.extra === 'dummy') return boxStack();
  const L = s.length;
  const gr = s.girth ?? 1;
  const mid = HIP + 0.05 + L / 2; // the sausage's centre
  const top = mid + L / 2;
  const sausage = new THREE.CylinderGeometry(0.15 * gr, 0.15 * gr, L, 6, 1, true);
  const cap = new THREE.ConeGeometry(0.15 * gr, 0.12, 6, 1, true);
  const bun = new THREE.CylinderGeometry(0.21 * gr, 0.23 * gr, 1.0, 5, 1);
  const strip = new THREE.PlaneGeometry(0.07 * gr, 0.34);
  const eye = new THREE.PlaneGeometry(0.06, 0.05);
  const front = -0.152 * gr;
  const bx = 0.19 * gr;
  const parts = [
    [sausage, s.sausage, at(0, mid, 0)],
    [cap, s.sausage, at(0, top + 0.06, 0)],
    [cap, s.sausage, turn(Math.PI, 0, 0, 0, mid - L / 2 - 0.06, 0)],
    // the bun, either side of the sausage
    [bun, s.bun, m4().makeScale(0.55, 1, 1).premultiply(at(bx, HIP + 0.55, 0.02))],
    [bun, s.bun, m4().makeScale(0.55, 1, 1).premultiply(at(-bx, HIP + 0.55, 0.02))],
    // sauce zigzag down the front (planes face -Z)
    [strip, s.sauce, turn(0, Math.PI, 0.5, 0.02, mid + 0.25, front)],
    [strip, s.sauce, turn(0, Math.PI, -0.5, -0.02, mid - 0.05, front)],
    [strip, s.sauce, turn(0, Math.PI, 0.5, 0.02, mid - 0.35, front)],
    // dead white eyes near the top
    [eye, '#efe8cf', turn(0, Math.PI, 0, 0.06, top - 0.2, front - 0.001)],
    [eye, '#efe8cf', turn(0, Math.PI, 0, -0.06, top - 0.2, front - 0.001)],
  ];
  const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const armParts = [];
  if (s.extra === 'shield') {
    // a trash-can lid, held out front (it drops when the shield's knocked aside)
    parts.push([new THREE.CylinderGeometry(0.5, 0.5, 0.06, 8), '#7f8790', turn(Math.PI / 2, 0, 0, 0, mid, -0.42)]);
    parts.push([B(0.12, 0.12, 0.08), '#4a5058', at(0, mid, -0.47)]);
  } else if (s.extra === 'lasso') {
    parts.push([new THREE.CylinderGeometry(0.34, 0.34, 0.04, 8), '#5a3a1c', at(0, top + 0.08, 0)]);
    parts.push([new THREE.CylinderGeometry(0.15, 0.18, 0.22, 6), '#5a3a1c', at(0, top + 0.2, 0)]);
    armParts.push([new THREE.TorusGeometry(0.16, 0.025, 3, 8), '#c8b07a', turn(0, Math.PI / 2, 0, 0.3, 0, -0.45)]);
  } else if (s.extra === 'ears') {
    parts.push([B(0.08, 0.22, 0.14), s.sausage, turn(0, 0, 0.4, 0.15, top - 0.1, 0)]);
    parts.push([B(0.08, 0.22, 0.14), s.sausage, turn(0, 0, -0.4, -0.15, top - 0.1, 0)]);
    parts.push([B(0.05, 0.05, 0.4), s.sausage, turn(0.6, 0, 0, 0, HIP + 0.4, 0.3)]); // a tail
  } else if (s.extra === 'drips') {
    for (const [x, y] of [[0.2, 0.9], [-0.18, 1.2], [0.05, 1.45], [-0.25, 0.75]]) parts.push([B(0.08, 0.25, 0.08), '#e4dc9a', at(x * gr, y, front + 0.02)]);
  } else if (s.extra === 'rifle') {
    armParts.push([new THREE.CylinderGeometry(0.06, 0.07, 0.5, 6), '#5f9a2a', turn(Math.PI / 2, 0, 0, 0.12, 0.02, -0.5)]);
    armParts.push([new THREE.ConeGeometry(0.05, 0.16, 5), '#5f9a2a', turn(-Math.PI / 2, 0, 0, 0.12, 0.02, -0.83)]);
  } else if (s.extra === 'cracks') {
    for (const [x, y, r] of [[0.08, 0.9, 0.4], [-0.06, 1.3, -0.5], [0.03, 1.65, 0.2]]) parts.push([B(0.04, 0.3, 0.02), '#ff8a20', turn(0, 0, r, x, y, front - 0.002)]);
  } else if (s.extra === 'boss') {
    // chili ladled over the top, a chef's hat, a ladle in hand
    parts.push([new THREE.CylinderGeometry(0.26 * gr, 0.2 * gr, 0.25, 6), '#6a2a10', at(0, top - 0.05, 0)]);
    parts.push([new THREE.CylinderGeometry(0.22, 0.2, 0.3, 6), '#efe8dc', at(0, top + 0.3, 0)]);
    parts.push([new THREE.SphereGeometry(0.3, 6, 3), '#efe8dc', at(0, top + 0.5, 0)]);
    armParts.push([B(0.05, 0.05, 0.8), '#9aa0a8', at(0.3, 0, -0.6)]);
    armParts.push([new THREE.SphereGeometry(0.14, 6, 3, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), '#9aa0a8', at(0.3, 0.05, -1.0)]);
  }
  const body = mergeParts(parts);
  const leg = mergeParts([[new THREE.BoxGeometry(0.12 * Math.min(gr, 1.4), HIP, 0.12 * Math.min(gr, 1.4)), s.bunDark, at(0, -HIP / 2, 0)]]);
  const armGeo = new THREE.BoxGeometry(0.08, 0.08, 0.52);
  const arms = mergeParts([
    [armGeo, s.arm, at(0.25 * Math.max(1, gr * 0.8), 0, -0.24)],
    [armGeo, s.arm, at(-0.25 * Math.max(1, gr * 0.8), 0, -0.24)],
    ...armParts,
  ]);
  return { body, leg, arms };
}

// The practice dummy: three moving boxes stacked up, taped, with a label
// stripe on the front. No legs or arms (those parts are left empty).
function boxStack() {
  const B = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  const body = mergeParts([
    [B(0.7, 0.55, 0.6, 0, 0.275, 0), '#b08a5a'],
    [B(0.62, 0.5, 0.55, 0.03, 0.8, 0.02), '#a07a4a'],
    [B(0.5, 0.42, 0.45, -0.02, 1.26, 0), '#b8925e'],
    [B(0.72, 0.06, 0.12, 0, 0.55, 0), '#d8c890'], // packing tape
    [B(0.64, 0.06, 0.12, 0.03, 1.05, 0.02), '#d8c890'],
    [B(0.52, 0.06, 0.12, -0.02, 1.47, 0), '#d8c890'],
    [B(0.4, 0.16, 0.01, 0, 0.3, -0.305), '#efe8cf'], // the label (marker pen on it)
    [B(0.3, 0.03, 0.005, 0, 0.32, -0.312), '#2a2a2a'],
  ]);
  const none = () => mergeParts([[new THREE.BoxGeometry(0.001, 0.001, 0.001), '#b08a5a']]);
  return { body, leg: none(), arms: none() };
}

// Kill chunks: bun, sausage and condiment bits (one cube, coloured per instance)
export const CHUNK_COLORS = ['#d39a52', '#b4442b', '#e8b51a', '#c42415', '#9c6a32'];

// --- The Groom's champagne bottle (melee) and cork gun ------------------------------
// In first person: a hand with a white cuff, and the bottle. Built around the
// hand at the origin; the bottle points up (+Y) from it, held by the neck
// like a club. The suit sleeve is separate (suitSleeve), so it can always
// run from the shoulder to wherever the hand is.
export function bottleArm() {
  const cuff = new THREE.BoxGeometry(0.115, 0.115, 0.05);
  const hand = new THREE.BoxGeometry(0.09, 0.1, 0.11);
  const body = new THREE.CylinderGeometry(0.058, 0.058, 0.24, 8);
  const shoulder = new THREE.CylinderGeometry(0.022, 0.058, 0.07, 8);
  const neck = new THREE.CylinderGeometry(0.022, 0.024, 0.12, 8);
  const label = new THREE.CylinderGeometry(0.06, 0.06, 0.09, 8, 1, true);
  return mergeParts([
    [cuff, '#e9e6dc', at(0.01, -0.02, 0.07)],
    [hand, '#c79673', at(0, 0, 0)],
    // held by the neck: the neck in the fist, the body above
    [neck, '#d9b547', at(0, 0.03, 0)],
    [shoulder, '#123d23', at(0, 0.125, 0)],
    [body, '#0f3a20', at(0, 0.28, 0)],
    [label, '#e8dcb5', at(0, 0.27, 0)],
  ]);
}

// The Groom's suit sleeve: 1 m long along +Z from its origin (the shoulder
// end), stretched each frame to reach the hand
export function suitSleeve() {
  return mergeParts([[new THREE.BoxGeometry(0.12, 0.12, 1).translate(0, 0, 0.5), '#16171b']]);
}

// The cork gun: a small champagne bottle held like a pistol, neck forward
// (-Z). The cork itself is separate so it can be shown only while loaded.
export function corkGun() {
  const cuff = new THREE.BoxGeometry(0.115, 0.115, 0.05);
  const hand = new THREE.BoxGeometry(0.09, 0.11, 0.1);
  const body = new THREE.CylinderGeometry(0.05, 0.05, 0.2, 8);
  const shoulder = new THREE.CylinderGeometry(0.02, 0.05, 0.06, 8);
  const neck = new THREE.CylinderGeometry(0.02, 0.022, 0.09, 8);
  const foil = new THREE.CylinderGeometry(0.023, 0.023, 0.05, 8);
  const lying = (z) => turn(-Math.PI / 2, 0, 0, 0, 0.03, z);
  const gun = mergeParts([
    [cuff, '#e9e6dc', at(0.01, -0.03, 0.08)],
    [hand, '#c79673', at(0, -0.02, 0.02)],
    [body, '#0f3a20', lying(-0.06)],
    [shoulder, '#123d23', lying(-0.19)],
    [neck, '#0f3a20', lying(-0.25)],
    [foil, '#d9b547', lying(-0.28)],
  ]);
  const cork = mergeParts([[new THREE.CylinderGeometry(0.02, 0.026, 0.05, 6), '#c9a46a', lying(-0.325)]]);
  return { gun, cork };
}

// The test's wedding props (js/loadout.js), held like the cork gun, front -Z.
// The confetti cannon: a party-popper tube with a gold band and a twist end.
export function confettiCannon() {
  const cuff = new THREE.BoxGeometry(0.115, 0.115, 0.05);
  const hand = new THREE.BoxGeometry(0.09, 0.11, 0.1);
  const tube = new THREE.CylinderGeometry(0.06, 0.045, 0.34, 8);
  const band = new THREE.CylinderGeometry(0.063, 0.063, 0.04, 8);
  const mouth = new THREE.CylinderGeometry(0.066, 0.066, 0.02, 8);
  const lying = (z) => turn(-Math.PI / 2, 0, 0, 0, 0.03, z);
  return mergeParts([
    [cuff, '#e9e6dc', at(0.01, -0.03, 0.08)],
    [hand, '#c79673', at(0, -0.02, 0.02)],
    [tube, '#e8e2d4', lying(-0.12)],
    [band, '#d9b547', lying(-0.04)],
    [band, '#d94a7a', lying(-0.2)],
    [mouth, '#d9b547', lying(-0.29)],
  ]);
}

// The bouquet: white and blush flowers on green stems, a ribbon, in the hand.
// The flowers alone (bouquetHead) are what flies, spinning, when thrown.
function bouquetHeadParts(place = m4()) {
  const bloom = new THREE.IcosahedronGeometry(0.05, 0);
  const parts = [[new THREE.IcosahedronGeometry(0.09, 0), '#2f6a2a', at(0, 0, 0)]];
  const cols = ['#f4efe4', '#f2c6cf', '#f4efe4', '#e89aa8', '#f4efe4', '#f2c6cf', '#fff6d8'];
  cols.forEach((c, i) => {
    const a = (i / cols.length) * Math.PI * 2;
    parts.push([bloom, c, at(Math.cos(a) * 0.07, 0.04, Math.sin(a) * 0.07)]);
  });
  parts.push([bloom, '#fff6d8', at(0, 0.09, 0)]);
  return parts.map(([g, c, m]) => [g, c, place.clone().multiply(m)]);
}
export const bouquetHead = () => mergeParts(bouquetHeadParts());
export function bouquet() {
  const cuff = new THREE.BoxGeometry(0.115, 0.115, 0.05);
  const hand = new THREE.BoxGeometry(0.09, 0.11, 0.1);
  const stems = new THREE.CylinderGeometry(0.035, 0.025, 0.2, 6);
  const ribbon = new THREE.CylinderGeometry(0.04, 0.04, 0.04, 6);
  return mergeParts([
    ...bouquetHeadParts(turn(-0.9, 0, 0, 0, 0.1, -0.08)),
    [cuff, '#e9e6dc', at(0.01, -0.03, 0.08)],
    [hand, '#c79673', at(0, -0.02, 0.02)],
    [stems, '#3f7a34', turn(-0.9, 0, 0, 0, 0.03, -0.01)],
    [ribbon, '#f4efe4', turn(-0.9, 0, 0, 0, 0.0, 0.01)],
  ]);
}

// --- Street textures (low-res, hard pixels) -------------------------------------------

const noise = (g, s, alpha, n = s * s * 0.25) => {
  for (let i = 0; i < n; i++) {
    const v = Math.random() < 0.5 ? 0 : 255;
    g.fillStyle = `rgba(${v},${v},${v},${Math.random() * alpha})`;
    g.fillRect(Math.floor(Math.random() * s), Math.floor(Math.random() * s), 1, 1);
  }
};

// A building's front: 4 × 4 window bays (each 4 m × 3.5 m of dark brick),
// some windows lit warm, a few cool or pink, some with blinds (three
// styles). facadeTexture is the brick and glass; facadeGlow the lit windows
// alone, for the material's emissive map (scenery.js dims it with the power).
const FACADES = [
  { wall: '#3a2320', mortar: '#26150f', trim: '#4e3a30' },
  { wall: '#2e2a2c', mortar: '#1c191a', trim: '#44403e' },
  { wall: '#40302a', mortar: '#2a1e19', trim: '#56463a' },
];
const BAY = 64; // px a bay
const _windows = new Map(); // style → [[x, y, colour or null, blinds]]
function facadeWindows(style) {
  if (!_windows.has(style)) {
    let seed = 7 + style * 101;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const out = [];
    for (let by = 0; by < 4; by++) for (let bx = 0; bx < 4; bx++) {
      const r = rnd();
      const col = r < 0.17 ? '#ffb85a' : r < 0.23 ? '#9fd8ff' : r < 0.25 ? '#ff8ad8' : null;
      out.push([bx * BAY, by * BAY, col, rnd() < 0.5]);
    }
    _windows.set(style, out);
  }
  return _windows.get(style);
}
function windowFrame(g, x, y) {
  g.fillStyle = '#0a0a0a';
  g.fillRect(x + 31, y + 15, 2, 29);
  g.fillRect(x + 20, y + 28, 24, 2);
}
export function facadeTexture(style) {
  const f = FACADES[style];
  return pixelTexture(BAY * 4, (g, s) => {
    g.fillStyle = f.wall;
    g.fillRect(0, 0, s, s);
    g.fillStyle = f.mortar;
    for (let y = 0; y < s; y += 4) {
      g.fillRect(0, y, s, 1);
      for (let x = (y / 4) % 2 ? 0 : 4; x < s; x += 8) g.fillRect(x, y, 1, 4);
    }
    noise(g, s, 0.12, s * s * 0.1);
    // (the glass dark: a lit window's light is all in facadeGlow, so it
    // goes out with the power)
    for (const [x, y] of facadeWindows(style)) {
      g.fillStyle = '#1a1716'; // the recess
      g.fillRect(x + 17, y + 12, 30, 35);
      g.fillStyle = f.trim; // the sill
      g.fillRect(x + 16, y + 47, 32, 2);
      g.fillStyle = '#0b0e16';
      g.fillRect(x + 20, y + 15, 24, 29);
      g.fillStyle = '#1d2a44'; // the sky in the glass
      g.fillRect(x + 21, y + 16, 8, 3);
      windowFrame(g, x, y);
      g.fillStyle = 'rgba(0,0,0,0.35)'; // grime running down
      g.fillRect(x + 22, y + 49, 3, 10);
      g.fillRect(x + 38, y + 49, 2, 13);
    }
  }, true);
}
export function facadeGlow(style) {
  return pixelTexture(BAY * 4, (g, s) => {
    g.fillStyle = '#000';
    g.fillRect(0, 0, s, s);
    for (const [x, y, col, blinds] of facadeWindows(style)) {
      if (!col) continue;
      g.fillStyle = col;
      g.fillRect(x + 20, y + 15, 24, 29);
      g.fillStyle = '#000';
      if (blinds) for (let k = 0; k < 29; k += 3) g.fillRect(x + 20, y + 15 + k, 24, 1);
      windowFrame(g, x, y);
    }
  }, true);
}

// The street: near-black and wet, with puddles. asphaltShine is how much each
// spot shines (scenery.js draws the street shiny): puddles most.
let _puddles = null;
function puddles() {
  if (!_puddles) {
    let seed = 5;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    _puddles = Array.from({ length: 4 }, () => [rnd() * 128, rnd() * 128, 8 + rnd() * 14, 4 + rnd() * 6, rnd() * 3]);
  }
  return _puddles;
}
function drawPuddles(g, fill) {
  g.fillStyle = fill;
  for (const [x, y, rx, ry, a] of puddles()) {
    for (const [ox, oy] of [[0, 0], [128, 0], [-128, 0], [0, 128], [0, -128]]) {
      g.beginPath();
      g.ellipse(x + ox, y + oy, rx, ry, a, 0, 7);
      g.fill();
    }
  }
}
export function asphaltTexture() {
  return pixelTexture(128, (g, s) => {
    g.fillStyle = '#14161c';
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 900; i++) {
      const v = 18 + Math.random() * 22;
      g.fillStyle = `rgb(${v},${v + 2},${v + 8})`;
      g.fillRect(Math.random() * s, Math.random() * s, 2, 2);
    }
    g.strokeStyle = 'rgba(6,6,8,0.9)';
    g.beginPath();
    g.moveTo(10, 80); g.lineTo(36, 66); g.lineTo(52, 74); g.lineTo(80, 58);
    g.stroke();
    drawPuddles(g, 'rgba(8,9,14,0.75)');
  }, true);
}
export function asphaltShine() {
  return pixelTexture(128, (g, s) => {
    g.fillStyle = '#808080';
    g.fillRect(0, 0, s, s);
    drawPuddles(g, '#ffffff');
  }, true);
}

export function sidewalkTexture() {
  return pixelTexture(128, (g, s) => {
    g.fillStyle = '#34363b';
    g.fillRect(0, 0, s, s);
    g.fillStyle = '#25272b';
    for (let k = 0; k < s; k += 32) {
      g.fillRect(k, 0, 2, s);
      g.fillRect(0, k, s, 2);
    }
    for (let i = 0; i < 500; i++) {
      const v = 40 + Math.random() * 20;
      g.fillStyle = `rgb(${v},${v},${v + 4})`;
      g.fillRect(Math.random() * s, Math.random() * s, 1, 1);
    }
    g.fillStyle = 'rgba(0,0,0,0.35)';
    g.fillRect(80, 40, 5, 4); // gum
    g.fillRect(24, 92, 4, 4);
  }, true);
}

export function manholeTexture() {
  return pixelTexture(32, (g, s) => {
    g.fillStyle = '#2d2e31';
    g.fillRect(0, 0, s, s);
    g.fillStyle = '#3e3a34';
    g.beginPath();
    g.arc(s / 2, s / 2, s / 2 - 1, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#26231f';
    for (let r = 4; r < s / 2; r += 4) {
      g.beginPath();
      g.arc(s / 2, s / 2, r, 0, Math.PI * 2);
      g.stroke();
    }
  });
}

export function plywoodTexture() {
  return pixelTexture(64, (g, s) => {
    g.fillStyle = '#9d7b4c';
    g.fillRect(0, 0, s, s);
    noise(g, s, 0.2);
    g.fillStyle = '#6f5332';
    for (let x = 0; x < s; x += 16) g.fillRect(x, 0, 1, s);
    // a police-line sawhorse stripe across the bottom
    for (let x = -16; x < s; x += 16) {
      g.fillStyle = '#e8e2d0';
      g.beginPath();
      g.moveTo(x, s - 4); g.lineTo(x + 8, s - 16); g.lineTo(x + 16, s - 16); g.lineTo(x + 8, s - 4);
      g.fill();
    }
    g.fillStyle = 'rgba(30,60,140,0.9)';
    g.fillRect(0, s - 18, s, 2);
  }, true);
}

// Lit and unlit windows of a far-off tower (the Empire State Building on the skyline)
export function towerTexture() {
  return pixelTexture(32, (g, s) => {
    g.fillStyle = '#1b1d24';
    g.fillRect(0, 0, s, s);
    for (let y = 1; y < s; y += 3) {
      for (let x = 1; x < s; x += 3) {
        if (Math.random() < 0.35) {
          g.fillStyle = Math.random() < 0.8 ? '#d9b86a' : '#f2e6c4';
          g.fillRect(x, y, 1, 2);
        }
      }
    }
  }, true);
}

// A cork crate's side: slats and a stencilled bottle
export function crateTexture() {
  return pixelTexture(32, (g, s) => {
    g.fillStyle = '#7a5530';
    g.fillRect(0, 0, s, s);
    g.fillStyle = '#5a3c1f';
    for (let y = 0; y < s; y += 8) g.fillRect(0, y, s, 1);
    g.fillRect(0, 0, 2, s);
    g.fillRect(s - 2, 0, 2, s);
    g.fillStyle = '#e0c27a';
    g.fillRect(14, 9, 4, 14);
    g.fillRect(15, 5, 2, 4);
  });
}

// --- Level 1's surfaces (Milestone 2): one low-res tile each, for scenery.js ----------
const SURFACES = {
  brick: (g, s) => {
    g.fillStyle = '#7a3e2e'; g.fillRect(0, 0, s, s);
    g.fillStyle = '#4e281e';
    for (let y = 0; y < s; y += 4) { g.fillRect(0, y, s, 1); for (let x = (y / 4) % 2 ? 0 : 4; x < s; x += 8) g.fillRect(x, y, 1, 4); }
    noise(g, s, 0.25);
  },
  plaster: (g, s) => { g.fillStyle = '#b9ad94'; g.fillRect(0, 0, s, s); noise(g, s, 0.15); g.fillStyle = 'rgba(0,0,0,0.15)'; g.fillRect(0, s - 6, s, 6); },
  wood: (g, s) => {
    g.fillStyle = '#7a5532'; g.fillRect(0, 0, s, s);
    g.fillStyle = '#5a3c20'; for (let y = 0; y < s; y += 8) g.fillRect(0, y, s, 1);
    for (let y = 0; y < s; y += 8) g.fillRect(((y * 7) % s), y, 1, 8);
    noise(g, s, 0.2);
  },
  concrete: (g, s) => { g.fillStyle = '#6a6a66'; g.fillRect(0, 0, s, s); noise(g, s, 0.3, s * s * 0.5); g.fillStyle = '#55554f'; g.fillRect(0, 0, s, 1); g.fillRect(0, 0, 1, s); },
  tar: (g, s) => { g.fillStyle = '#2a2a2c'; g.fillRect(0, 0, s, s); noise(g, s, 0.3, s * s * 0.5); },
  tile: (g, s) => {
    g.fillStyle = '#a3a294'; g.fillRect(0, 0, s, s); // (grimy: midnight neon)
    g.fillStyle = '#6e6d64'; for (let y = 0; y < s; y += 8) g.fillRect(0, y, s, 1); for (let x = 0; x < s; x += 16) for (let y = 0; y < s; y += 8) g.fillRect(x + ((y / 8) % 2) * 8, y, 1, 8);
    noise(g, s, 0.12);
    g.fillStyle = '#2f6a4a'; g.fillRect(0, s - 6, s, 4); // the green trim band
  },
  lino: (g, s) => { for (let y = 0; y < s; y += 16) for (let x = 0; x < s; x += 16) { g.fillStyle = (x + y) % 32 ? '#a89f8a' : '#6a2e22'; g.fillRect(x, y, 16, 16); } noise(g, s, 0.15); },
  stone: (g, s) => {
    g.fillStyle = '#8a8478'; g.fillRect(0, 0, s, s);
    g.fillStyle = '#5e5a52'; for (let y = 0; y < s; y += 16) { g.fillRect(0, y, s, 1); for (let x = (y / 16) % 2 ? 0 : 16; x < s; x += 32) g.fillRect(x, y, 1, 16); }
    noise(g, s, 0.25);
  },
  deck: (g, s) => { g.fillStyle = '#8e6c44'; g.fillRect(0, 0, s, s); g.fillStyle = '#5e4428'; for (let x = 0; x < s; x += 6) g.fillRect(x, 0, 1, s); noise(g, s, 0.2); },
  water: (g, s) => {
    g.fillStyle = '#183040'; g.fillRect(0, 0, s, s);
    g.fillStyle = 'rgba(120,170,200,0.35)';
    for (let i = 0; i < 20; i++) g.fillRect(Math.floor(Math.random() * s), Math.floor(Math.random() * s), 4 + Math.floor(Math.random() * 6), 1);
  },
  track: (g, s) => {
    g.fillStyle = '#2a2622'; g.fillRect(0, 0, s, s); noise(g, s, 0.4, s * s * 0.6);
    g.fillStyle = '#4a3a2a'; for (let y = 0; y < s; y += 12) g.fillRect(0, y, s, 4); // sleepers
    g.fillStyle = '#8a8a90'; g.fillRect(0, 18, s, 2); g.fillRect(0, 44, s, 2); // rails (along x)
  },
  steel: (g, s) => { g.fillStyle = '#9aa0a6'; g.fillRect(0, 0, s, s); g.fillStyle = '#7a8086'; for (let y = 0; y < s; y += 8) g.fillRect(0, y, s, 1); noise(g, s, 0.12); },
  cardboard: (g, s) => { g.fillStyle = '#b08a5a'; g.fillRect(0, 0, s, s); noise(g, s, 0.15); g.fillStyle = '#c8b07a'; g.fillRect(0, s / 2 - 3, s, 6); },
  orange: (g, s) => { g.fillStyle = '#d9692a'; g.fillRect(0, 0, s, s); noise(g, s, 0.15); g.fillStyle = '#efe6d2'; g.fillRect(0, 6, s, 3); },
  copper: (g, s) => { g.fillStyle = '#5f9a86'; g.fillRect(0, 0, s, s); noise(g, s, 0.3); },
};
export function surfaceTexture(name) {
  return pixelTexture(64, SURFACES[name] ?? SURFACES.concrete, true);
}

// A sign's face: white-on-colour text (the bodega, the couch shop)
export function signTexture(text, bg = '#1e4d2b', fg = '#f2e6b8') {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 32;
  const g = canvas.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, 128, 32);
  g.fillStyle = fg;
  g.font = 'bold 20px Rajdhani, system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 64, 17);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  return t;
}

// --- Baking the model pages' figures for instancing --------------------------------
// The enemy and character models (hdmodels.js, pcmodels.js) are three.js
// groups of many small meshes. bakeModel flattens one into a few geometries,
// one per material, in the group's own space turned to face -Z (as the
// game's figures do) and scaled by `scale`. With `hip` (a height, before
// scaling), meshes wholly below it are split off as a left and a right leg,
// each set about its hip pivot so it can swing. patch(material) is applied
// once to each material (game.js passes the PS1 patch).
// Returns [{ geometry, material, role: 'body' | 'legL' | 'legR', pivot }].
export function bakeModel(group, { scale = 1, hip = 0, patch = null } = {}) {
  group.updateMatrixWorld(true);
  const turnScale = m4().makeRotationY(Math.PI).multiply(m4().makeScale(scale, scale, scale));
  const gs = group.scale.y;
  const box = new THREE.Box3();
  const pieces = [];
  group.traverse((o) => {
    if (!o.isMesh || !o.visible) return;
    const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone());
    g.applyMatrix4(o.matrixWorld);
    g.computeBoundingBox();
    box.copy(g.boundingBox);
    let role = 'body';
    if (hip > 0) {
      const cx = (box.min.x + box.max.x) / 2;
      if (box.max.y <= (hip + 0.12) * gs && box.min.y < hip * 0.75 * gs && Math.abs(cx) > 0.03 * gs && Math.abs(cx) < 0.28 * gs) role = cx > 0 ? 'legR' : 'legL'; // (+x before the turn is the model's left, drawn on the right)
    }
    g.applyMatrix4(turnScale);
    pieces.push({ g, material: o.material, role });
  });
  // the legs' pivots: the top middle of each leg's pieces
  const pivots = {};
  for (const role of ['legL', 'legR']) {
    const legBox = new THREE.Box3();
    for (const p of pieces) if (p.role === role) { p.g.computeBoundingBox(); legBox.union(p.g.boundingBox); }
    if (!legBox.isEmpty()) pivots[role] = new THREE.Vector3((legBox.min.x + legBox.max.x) / 2, hip * gs * scale, (legBox.min.z + legBox.max.z) / 2);
  }
  const groups = new Map();
  for (const p of pieces) {
    const key = `${p.material.uuid}|${p.role}`;
    if (!groups.has(key)) groups.set(key, { material: p.material, role: p.role, list: [] });
    groups.get(key).list.push(p.g);
  }
  const out = [];
  for (const { material, role, list } of groups.values()) {
    const pivot = pivots[role] ?? null;
    if (pivot) for (const g of list) g.translate(-pivot.x, -pivot.y, -pivot.z);
    if (patch && !material.userData.ps1) {
      material.userData.ps1 = true;
      patch(material);
    }
    out.push({ geometry: mergeGeometries(list), material, role, pivot });
  }
  return out;
}

// Plain non-indexed geometries into one (position, normal, uv)
function mergeGeometries(list) {
  const names = ['position', 'normal', 'uv'];
  const sizes = [3, 3, 2];
  const data = names.map(() => []);
  for (const g of list) {
    const n = g.getAttribute('position').count;
    names.forEach((name, k) => {
      const a = g.getAttribute(name);
      for (let i = 0; i < n; i++) for (let c = 0; c < sizes[k]; c++) data[k].push(a ? a.array[i * a.itemSize + c] : 0);
    });
  }
  const out = new THREE.BufferGeometry();
  names.forEach((name, k) => out.setAttribute(name, new THREE.Float32BufferAttribute(data[k], sizes[k])));
  out.computeBoundingSphere();
  return out;
}
