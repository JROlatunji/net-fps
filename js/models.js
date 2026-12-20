import { carton } from './props.js';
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

// --- The practice dummy ---------------------------------------------------------
// The only hotdog still drawn from boxes: every other kind is a Wedding Roster
// model (js/cast.js). The old box hotdogs went on Dec 19. Parts: body, legs (one leg, drawn twice), arms; the dummy's legs
// and arms are left empty. Feet at y = 0, facing -Z.
export const HIP = 0.47;
export const SHOULDER = 1.12;
export const hotdogScale = () => 1;
export const hotdogParts = () => boxStack();

// The practice dummy: three moving boxes stacked up, taped, with a label
// stripe on the front. No legs or arms (those parts are left empty).
function boxStack() {
  const body = carton(true);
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
export function confettiCannon(pickup = false) {
  const cuff = new THREE.BoxGeometry(0.115, 0.115, 0.05);
  const hand = new THREE.BoxGeometry(0.09, 0.11, 0.1);
  const tube = new THREE.CylinderGeometry(0.06, 0.045, 0.34, 8);
  const band = new THREE.CylinderGeometry(0.063, 0.063, 0.04, 8);
  const mouth = new THREE.CylinderGeometry(0.066, 0.066, 0.02, 8);
  const lying = (z) => turn(-Math.PI / 2, 0, 0, 0, 0.03, z);
  return mergeParts([
    ...(pickup ? [] : [
    [cuff, '#e9e6dc', at(0.01, -0.03, 0.08)],
    [hand, '#c79673', at(0, -0.02, 0.02)],
    ]),
    [tube, '#e8e2d4', lying(-0.12)],
    [band, '#d9b547', lying(-0.04)],
    [band, '#d94a7a', lying(-0.2)],
    [mouth, '#d9b547', lying(-0.29)],
    [new THREE.CylinderGeometry(.052,.052,.012,8), '#312337', lying(-.306)],
    ...Array.from({length:8},(_,i)=>[new THREE.BoxGeometry(.027,.026,.008),
      i%2?'#d94a7a':'#167779',turn(0,0,i*Math.PI/4,.053*Math.cos(i*Math.PI/4),.03+.053*Math.sin(i*Math.PI/4),-.135)]),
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
    parts.push([new THREE.IcosahedronGeometry(.017,0),'#f8b345',at(Math.cos(a)*.07,.081,Math.sin(a)*.07)]);
    parts.push([new THREE.OctahedronGeometry(.04).scale(1,1.8,.4),'#52864c',turn(.7,a,0,Math.sin(a)*.092,0,Math.cos(a)*.092)]);
  });
  parts.push([bloom, '#fff6d8', at(0, 0.09, 0)]);
  return parts.map(([g, c, m]) => [g, c, place.clone().multiply(m)]);
}
export const bouquetHead = () => mergeParts(bouquetHeadParts());
export function bouquet(pickup = false) {
  const cuff = new THREE.BoxGeometry(0.115, 0.115, 0.05);
  const hand = new THREE.BoxGeometry(0.09, 0.11, 0.1);
  const stems = new THREE.CylinderGeometry(0.035, 0.025, 0.2, 6);
  const ribbon = new THREE.CylinderGeometry(0.04, 0.04, 0.04, 6);
  return mergeParts([
    ...bouquetHeadParts(turn(-0.9, 0, 0, 0, 0.1, -0.08)),
    ...(pickup ? [] : [
    [cuff, '#e9e6dc', at(0.01, -0.03, 0.08)],
    [hand, '#c79673', at(0, -0.02, 0.02)],
    ]),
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

// A building's bay: one window over 4 m × 3.5 m of brick (three styles)
const FACADES = [
  { wall: '#6e3a2c', mortar: '#4e281e', trim: '#8a7c68' },
  { wall: '#5b5048', mortar: '#3f3731', trim: '#9a8f7a' },
  { wall: '#7d5a3f', mortar: '#5a3e2a', trim: '#b0a184' },
];
export function facadeTexture(style, lit) {
  const f = FACADES[style];
  return pixelTexture(64, (g, s) => {
    g.fillStyle = f.wall;
    g.fillRect(0, 0, s, s);
    g.fillStyle = f.mortar;
    for (let y = 0; y < s; y += 4) {
      g.fillRect(0, y, s, 1);
      for (let x = (y / 4) % 2 ? 0 : 4; x < s; x += 8) g.fillRect(x, y, 1, 4);
    }
    noise(g, s, 0.25);
    // the window, its sill and lintel
    g.fillStyle = f.trim;
    g.fillRect(18, 12, 28, 3);
    g.fillRect(17, 44, 30, 3);
    g.fillStyle = lit ? '#e6c46a' : '#14161c';
    g.fillRect(20, 15, 24, 29);
    g.fillStyle = lit ? '#b8913d' : '#262a33';
    g.fillRect(31, 15, 2, 29);
    g.fillRect(20, 28, 24, 2);
    // grime running down
    g.fillStyle = 'rgba(0,0,0,0.25)';
    g.fillRect(22, 47, 3, 10);
    g.fillRect(38, 47, 2, 14);
  }, true);
}

export function asphaltTexture() {
  return pixelTexture(64, (g, s) => {
    g.fillStyle = '#2d2e31';
    g.fillRect(0, 0, s, s);
    noise(g, s, 0.35, s * s * 0.6);
    g.strokeStyle = 'rgba(10,10,12,0.8)';
    g.beginPath();
    g.moveTo(5, 40); g.lineTo(18, 33); g.lineTo(26, 37); g.lineTo(40, 29);
    g.stroke();
    g.fillStyle = 'rgba(0,0,0,0.3)';
    g.fillRect(44, 8, 9, 6);
  }, true);
}

export function sidewalkTexture() {
  return pixelTexture(64, (g, s) => {
    g.fillStyle = '#6d6b66';
    g.fillRect(0, 0, s, s);
    noise(g, s, 0.25);
    g.fillStyle = '#4f4d49';
    g.fillRect(0, 0, s, 2);
    g.fillRect(0, 0, 2, s);
    g.fillStyle = 'rgba(0,0,0,0.35)';
    g.fillRect(40, 20, 5, 4); // gum
    g.fillRect(12, 46, 4, 4);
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
    g.fillStyle = '#d8d6cc'; g.fillRect(0, 0, s, s);
    g.fillStyle = '#9a988e'; for (let y = 0; y < s; y += 8) g.fillRect(0, y, s, 1); for (let x = 0; x < s; x += 16) for (let y = 0; y < s; y += 8) g.fillRect(x + ((y / 8) % 2) * 8, y, 1, 8);
    noise(g, s, 0.12);
    g.fillStyle = '#2f6a4a'; g.fillRect(0, s - 6, s, 4); // the green trim band
  },
  lino: (g, s) => { for (let y = 0; y < s; y += 16) for (let x = 0; x < s; x += 16) { g.fillStyle = (x + y) % 32 ? '#cfc6ae' : '#7c3a2a'; g.fillRect(x, y, 16, 16); } noise(g, s, 0.15); },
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
