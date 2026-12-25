// Level 2's first room as the player sees it (three.js), for lab.js: the Interns' office, which Dr Quench has
// turned into a chapel. The floor and everything stood on it, which can go; the glass; the ducts and the vents they
// come out of; whiteboards; the wall of buttons; and the lab underneath. The rules are ward.js; where everything is,
// level2.js.

import * as THREE from 'three';
import { castModel } from './cast.js';
import { worldBox } from './scenery.js';
import { picture } from './lab.js';
import { facing } from './ward.js';
import { COLUMNS, DECK, DECK_STEPS, DESKS, DROP_AT, DUCT_Y, GLASS, HALLS, MACHINES, MEET, MEETINGS, PEWS, PIT, QUARANTINE, SCREENS, TURN, UP, VENTS, WARD, byGlass, floorAt, inFrom, turnAt } from './level2.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
let seed = 5;
export const reseed = (n) => (seed = n);
export const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const PINKS = ['#e88aa4', '#f0b8c6', '#f4efe6', '#d9536f'];

// Lots of small shapes in one mesh, each its own colour, lit with everything else
export class Bits {
  constructor() {
    this.p = [];
    this.c = [];
  }
  add(geo, color) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const c = new THREE.Color(color);
    for (const v of g.attributes.position.array) this.p.push(v);
    for (let i = 0; i < g.attributes.position.count; i++) this.c.push(c.r, c.g, c.b);
    return this;
  }
  box(x0, x1, y0, y1, z0, z1, color) {
    return this.add(new THREE.BoxGeometry(Math.abs(x1 - x0), y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), color);
  }
  bar(a, b, r, color) {
    const d = b.clone().sub(a);
    return this.add(new THREE.CylinderGeometry(r, r, d.length(), 5).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), color);
  }
  mesh(material) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals();
    return new THREE.Mesh(g, material);
  }
}

// A button on a wall, and what it's for hung over it. deep: how far into the wall b.x, b.z is
const basic = (o) => new THREE.MeshBasicMaterial({ fog: false, ...o });
export function costumeButton(lab, { fit, x, z, nx, nz }, deep = 0) {
  const steel = lab.mat('steel');
  const card = lab.game.lambert({ color: 0xf3ece0 });
  const g = new THREE.Group();
  g.position.set(x - nx * (deep), UP, z - nz * (deep));
  g.rotation.y = Math.atan2(nx, nz);
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.36, 0.06), card);
  back.position.set(0, 2.36, 0.03);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.16), steel);
  box.position.set(0, 1.22, 0.08);
  const red = basic({ color: 0xa3202c });
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.23, 0.16, 12).rotateX(Math.PI / 2), red);
  cap.position.set(0, 1.22, 0.22);
  g.add(back, box, cap);
  let mesh = null;
  castModel('fit' + fit)?.traverse((o) => o.isMesh && (mesh = o));
  if (mesh) {
    mesh.geometry.computeBoundingBox();
    const bb = mesh.geometry.boundingBox;
    const size = bb.getSize(new THREE.Vector3());
    const mid = bb.getCenter(new THREE.Vector3());
    const k = Math.min(0.94 / size.x, 1.16 / size.y, 1.4 / size.z);
    const m = new THREE.Mesh(mesh.geometry, lab.game.lambert({ map: mesh.material.map, side: THREE.DoubleSide, alphaTest: fit & 36 ? 0.5 : 0, emissive: 0xffffff, emissiveMap: mesh.material.map, emissiveIntensity: 0.4 }));
    m.userData.shared = true;
    // (flattened a bit, so it hangs on the wall and doesn't stick out of it)
    m.scale.set(k, k, k * 0.5);
    m.position.set(-mid.x * k, 2.36 - mid.y * k, 0.1 + (size.z * k * 0.5) / 2 - mid.z * k * 0.5);
    g.add(m);
  }
  return { g, red, cap, back };
}

// --- The whiteboards: what the interns were working on, and what he's written over it --------------------------------------
const INK = { k: '#0c141e', b: '#0b349c', r: '#a80514', g: '#04602a' };
// [who it's for, lines of it: [ink, size, x, y, words]]
export const BOARDS = [
  { title: 'FIELD IN THE BORE', lines: [['k', 27, 20, 74, '∇ × B = μ₀J + μ₀ε₀ ∂E/∂t'], ['b', 27, 20, 112, 'dB = (μ₀I / 4π) dl × r̂ / r²'], ['k', 25, 20, 150, 'B₀ = μ₀NI / 2a = 7.1 T'], ['g', 23, 20, 186, 'F = I L × B  →  hoop stress!!'], ['k', 23, 20, 220, 'U = ½LI² = 1.4 MJ  (don’t drop it)']], draw: 'coil' },
  { title: 'TRANSFER ORBIT', lines: [['k', 27, 20, 74, 'v² = GM (2/r − 1/a)'], ['b', 27, 20, 112, 'Δv = vₑ ln(m₀ / m₁)'], ['k', 25, 20, 150, 'T = 2π √(a³ / GM)'], ['g', 23, 20, 186, 'Δv₁ + Δv₂ = 3.9 km/s'], ['r', 23, 20, 220, 'launch window: TODAY']], draw: 'orbit' },
  { title: 'KEEPING IT COLD', lines: [['k', 27, 20, 74, 'q = −k ∇T'], ['b', 27, 20, 112, 'P = εσA (T⁴ − T₀⁴)'], ['k', 25, 20, 150, 'ρc ∂T/∂t = ∇·(k∇T) + ρₑJ²'], ['g', 23, 20, 186, 'keep below 65 K or it QUENCHES'], ['r', 23, 20, 220, 'MLI: 30 layers, min.']], draw: 'layers' },
  { title: 'FLUX PUMP', lines: [['k', 27, 20, 74, '∮ E·dl = −dΦ/dt'], ['b', 27, 20, 112, 'V = −L dI/dt'], ['k', 25, 20, 150, 'Jc(B,T) = Jc₀ (1 − T/Tc)^1.5'], ['g', 23, 20, 186, 'n-value ≈ 31'], ['k', 23, 20, 220, 'who has the good solder??']], draw: 'curve' },
  { title: 'ROTA', lines: [['k', 25, 20, 74, 'Mon  Priya, Tom, Wen'], ['k', 25, 20, 108, 'Tue  Tom, Aroha, Sam'], ['k', 25, 20, 142, 'Wed  Wen, Priya'], ['r', 30, 20, 192, 'ALL OF YOU: SATURDAY'], ['r', 25, 20, 226, 'smart clothes please']], draw: 'cross' },
  { title: 'SEATING PLAN', lines: [['r', 25, 20, 74, 'my side        her side'], ['r', 23, 20, 106, '(everyone)    (everyone)']], draw: 'seats' },
];
export function board(n, b = BOARDS[n % BOARDS.length]) {
  const W = 512;
  const H = 256;
  const map = picture(W, H, (g) => {
    g.fillStyle = '#eef1ee';
    g.fillRect(0, 0, W, H);
    seed = 40 + n * 13;
    for (let k = 0; k < 26; k++) {
      g.fillStyle = `rgba(90,110,130,${0.03 + rnd() * 0.05})`; // (badly wiped)
      g.fillRect(rnd() * W, rnd() * H, 30 + rnd() * 120, 3 + rnd() * 14);
    }
    const hand = (size) => `${size}px "Segoe Print", "Comic Sans MS", "Bradley Hand", cursive, sans-serif`;
    g.font = '700 ' + hand(28);
    g.fillStyle = INK.k;
    g.fillText(b.title, 20, 32);
    g.fillRect(20, 38, g.measureText(b.title).width, 2);
    for (const [ink, size, x, y, words] of b.lines) {
      g.save();
      g.translate(x, y);
      g.rotate((rnd() - 0.5) * 0.03);
      g.font = '700 ' + hand(size + 3);
      g.fillStyle = INK[ink];
      g.fillText(words, 0, 0, 330);
      g.restore();
    }
    g.lineWidth = 4;
    g.strokeStyle = INK.b;
    const loop = (x, y, rx, ry, c = INK.b) => {
      g.strokeStyle = c;
      g.beginPath();
      g.ellipse(x, y, rx, ry, 0, 0, 7);
      g.stroke();
    };
    if (b.draw === 'coil') {
      for (const s of [-1, 1]) for (const r of [14, 26, 40]) loop(430 + s * (r + 12), 150, r, r * 1.7, INK.r);
      g.fillStyle = INK.k;
      for (const s of [-1, 1]) g.fillRect(430 + s * 26 - 8, 138, 16, 24);
      g.fillRect(429, 60, 2, 180);
    } else if (b.draw === 'orbit') {
      loop(430, 150, 24, 24, INK.k);
      loop(430, 150, 36, 36);
      loop(430, 160, 56, 66, INK.r);
      loop(430, 150, 74, 88, INK.g);
      g.fillStyle = INK.r;
      g.fillRect(426, 220, 8, 8);
      g.font = hand(17);
      g.fillText('CAKE', 440, 70);
    } else if (b.draw === 'layers') {
      for (let k = 0; k < 9; k++) {
        g.strokeStyle = k % 2 ? INK.b : INK.r;
        g.strokeRect(372 + k * 6, 80 + k * 6, 120 - k * 12, 130 - k * 12);
      }
    } else if (b.draw === 'curve') {
      g.strokeStyle = INK.k;
      g.beginPath();
      g.moveTo(376, 80);
      g.lineTo(376, 220);
      g.lineTo(496, 220);
      g.stroke();
      g.strokeStyle = INK.r;
      g.beginPath();
      for (let k = 0; k <= 30; k++) g.lineTo(376 + k * 3.8, 216 - 126 * Math.sqrt(Math.max(0, 1 - (k / 30) ** 2)));
      g.stroke();
    } else if (b.draw === 'cross') {
      g.strokeStyle = INK.r;
      g.lineWidth = 4;
      for (const y of [66, 100, 134]) {
        g.beginPath();
        g.moveTo(80, y + 4);
        g.lineTo(320, y - 6);
        g.stroke();
      }
    } else if (b.draw === 'seats') {
      g.strokeStyle = INK.r;
      for (let s = 0; s < 2; s++) for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) {
        const [x, y] = [30 + s * 250 + k * 34, 132 + r * 24];
        g.strokeRect(x, y, 14, 14);
        if (rnd() < 0.85) (g.fillStyle = INK.r), g.fillRect(x + 3, y + 3, 8, 8);
      }
      g.beginPath();
      g.moveTo(250, 120);
      g.lineTo(250, 250);
      g.stroke();
    }
    // him: hearts, in red, all over somebody else's sums
    if (n % 3 !== 2) for (let k = 0; k < 3; k++) {
      const [x, y, r] = [340 + rnd() * 150, 24 + rnd() * 40, 7 + rnd() * 7];
      g.fillStyle = INK.r;
      g.beginPath();
      for (let t = 0; t < 6.3; t += 0.3) g.lineTo(x + r * Math.sin(t) ** 3, y - (r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))) / 16);
      g.fill();
    }
  });
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.anisotropy = 8;
  return map;
}

export class Office {
  // n: which room it is. All of it's built where the first room is, and the second's moved along (level2.js DZ)
  constructor(lab, n = 0) {
    this.lab = lab;
    this.n = n;
    this.hall = HALLS[n];
    this.game = lab.game;
    seed = 5;
    this.root = new THREE.Group();
    this.root.position.z = this.hall.dz;
    lab.root.add(this.root);
    this.paint = this.game.lambert({ vertexColors: true, side: THREE.DoubleSide });
    this.fall = 0; // s since the floor went
    this.build();
    const puff = new THREE.MeshBasicMaterial({ map: lab.puff, color: 0xe4f2ea, transparent: true, opacity: 0.32, depthWrite: false });
    this.steam = Array.from({ length: 18 }, () => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), puff);
      m.visible = false;
      this.root.add(m);
      return m;
    });
  }
  build() {
    this.buildFloor();
    this.buildTrap();
    this.buildCeiling();
    this.buildGlass();
    this.buildBoards();
    this.buildButtons();
    this.buildPit();
  }
  basic(o) {
    return new THREE.MeshBasicMaterial({ fog: false, ...o });
  }

  // --- The floor, and what's on it ---------------------------------------------------------------------------
  buildFloor() {
    const W = WARD;
    this.root.add(new THREE.Mesh(worldBox({ x: W.x[0][0], y: UP - 0.06, z: W.z0 }, { x: W.x[1][1], y: UP, z: W.z1 }, 2.4), this.lab.mat('wardfloor')));
    const all = new Bits();
    const flat = new Bits();
    const lump = (x, z, make) => make(all);
    for (const s of [0, 1]) {
      const X = (u) => inFrom(s, u);
      const d = s ? -1 : 1;
      const D = DECK;
      // the platform: scuffed boards on a steel frame, and its steps
      const n = 5;
      for (let k = 0; k < n; k++) {
        const [z0, z1] = [D.z0 + ((D.z1 - D.z0) * k) / n, D.z0 + ((D.z1 - D.z0) * (k + 1)) / n];
        lump(X(D.w / 2), (z0 + z1) / 2, (b) => {
          for (let q = 0; q < 6; q++) b.box(X((q * D.w) / 6), X(((q + 1) * D.w) / 6), UP + D.h - 0.08, UP + D.h, z0, z1, ['#6b5a48', '#61513f', '#75634f'][(q + k) % 3]);
          b.box(X(D.w), X(D.w - 0.06), UP, UP + D.h - 0.08, z0, z1, '#3b3430');
          b.box(X(D.w + 0.02), X(D.w - 0.05), UP + D.h - 0.05, UP + D.h + 0.015, z0, z1, '#d9a81e');
          for (const z of DECK_STEPS.zs) if (z > z0 && z <= z1) for (const q of [1, 2]) b.box(X(D.w), X(D.w + q * DECK_STEPS.deep), UP, UP + D.h - q * 0.3, z - DECK_STEPS.half, z + DECK_STEPS.half, q % 2 ? '#574a3d' : '#64553f');
          // a rail between the steps
          for (let z = z0 + 0.3; z < z1; z += 1.3) if (!DECK_STEPS.zs.some((q) => Math.abs(q - z) < DECK_STEPS.half + 0.2)) b.bar(V(X(D.w - 0.06), UP + D.h, z), V(X(D.w - 0.06), UP + D.h + 0.95, z), 0.03, '#8a8f90');
        });
      }
      // the interns' desks: whoever sat there isn't coming back
      DESKS.forEach(([u, z], k) => lump(X(u), z, (b) => {
        const y = UP + D.h;
        b.box(X(u - 0.75), X(u + 0.75), y + 0.72, y + 0.78, z - 0.4, z + 0.4, '#b9b2a2');
        for (const e of [-0.68, 0.68]) b.box(X(u + e - 0.03), X(u + e + 0.03), y, y + 0.72, z - 0.36, z + 0.36, '#4c5256');
        // a screen (one's on its face), a keyboard, a mug, papers, and a lamp in a bow
        if (k % 3 !== 1) b.box(X(u - 0.32), X(u + 0.32), y + 0.9, y + 1.3, z - 0.22, z - 0.16, '#1d2226').box(X(u - 0.05), X(u + 0.05), y + 0.78, y + 0.92, z - 0.24, z - 0.16, '#1d2226').box(X(u - 0.28), X(u + 0.28), y + 0.94, y + 1.26, z - 0.158, z - 0.15, ['#2f6a4a', '#27496a'][k % 2]);
        else b.box(X(u - 0.32), X(u + 0.32), y + 0.78, y + 0.84, z - 0.3, z + 0.1, '#1d2226');
        b.box(X(u - 0.22), X(u + 0.22), y + 0.78, y + 0.8, z + 0.08, z + 0.24, '#3a4044');
        b.add(new THREE.CylinderGeometry(0.045, 0.04, 0.1, 7).translate(X(u + 0.5), y + 0.83, z + 0.12), ['#c8505a', '#e8e0d0', '#5a8fb0'][k % 3]);
        for (let q = 0; q < 4; q++) b.add(new THREE.BoxGeometry(0.21, 0.006, 0.29).rotateY(rnd() * 3).translate(X(u - 0.55 + rnd() * 0.3), y + 0.785 + q * 0.007, z - 0.1 + rnd() * 0.3), '#efeee6');
        // its chair, pushed back
        const [cx, cz] = [X(u) + (rnd() - 0.5) * 0.4, z + 0.72];
        b.box(cx - 0.24, cx + 0.24, y + 0.42, y + 0.5, cz - 0.22, cz + 0.22, ['#3d4a58', '#5a3a34'][k % 2]).box(cx - 0.23, cx + 0.23, y + 0.6, y + 1.05, cz + 0.2, cz + 0.27, ['#3d4a58', '#5a3a34'][k % 2]);
        b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 5).translate(cx, y + 0.21, cz), '#8a8f90');
      }));
      // the partitions between them, with things still pinned up
      SCREENS.forEach(([a, c, z], k) => lump(X((a + c) / 2), z, (b) => {
        const y = UP + D.h;
        b.box(X(a), X(c), y + 0.05, y + 1.72, z - 0.05, z + 0.05, '#5b6f78').box(X(a), X(c), y + 1.7, y + 1.76, z - 0.07, z + 0.07, '#a9b0b2');
        for (let q = 0; q < 7; q++) {
          const u = a + 0.3 + rnd() * (c - a - 0.6);
          const h = y + 0.6 + rnd() * 0.85;
          for (const e of [-1, 1]) b.box(X(u - 0.11), X(u + 0.11), h, h + 0.27, z + e * 0.055 - 0.004, z + e * 0.055 + 0.004, ['#f2efe4', '#f4e27a', '#f0b8c6', '#cfe6f0'][(q + k) % 4]);
        }
      }));
      // pews: lab benches with a sheet over them, a bow on the end and a burner for a candle
      PEWS.forEach(([a, c, z], k) => lump(X((a + c) / 2), z, (b) => {
        b.box(X(a), X(c), UP + 0.42, UP + 0.5, z - 0.24, z + 0.24, ['#efe7da', '#e6dccd'][k % 2]);
        b.box(X(a + 0.02), X(c - 0.02), UP + 0.12, UP + 0.42, z + 0.2, z + 0.225, '#d9cfc0');
        for (const e of [a + 0.15, c - 0.15]) b.box(X(e - 0.04), X(e + 0.04), UP, UP + 0.42, z - 0.2, z + 0.2, '#6a7274');
        const x = X(c);
        for (const e of [-1, 1]) b.add(new THREE.ConeGeometry(0.16, 0.32, 4).rotateZ((e * Math.PI) / 2).scale(1, 1, 0.4).translate(x + e * 0.15, UP + 0.55, z + 0.28), '#f2eee6');
        for (let q = 0; q < 5; q++) b.add(new THREE.IcosahedronGeometry(0.07, 0).translate(x + (rnd() - 0.5) * 0.3, UP + 0.6 + rnd() * 0.14, z + (rnd() - 0.5) * 0.3), ['#8a5a34', '#a8703a', '#7c3040'][q % 3]);
        b.bar(V(X(a + 0.2), UP + 0.5, z), V(X(a + 0.2), UP + 0.78, z), 0.03, '#a9aeb0');
      }));
      COLUMNS.forEach(([u, z]) => lump(X(u), z, (b) => {
        b.box(X(u - 0.35), X(u + 0.35), UP, WARD.top, z - 0.35, z + 0.35, '#7d8682').box(X(u - 0.37), X(u + 0.37), UP, UP + 1.1, z - 0.37, z + 0.37, '#54625d');
        // (a ribbon round it, all the way up)
        for (let q = 0; q < 9; q++) b.add(new THREE.BoxGeometry(0.82, 0.1, 0.82).rotateY(q * 0.5).scale(0.93, 1, 0.93).translate(X(u), UP + 0.35 + q * 0.38, z), PINKS[q % 2 ? 0 : 2]);
      }));
      // the runner down the aisle, petals, and the vents with their covers off
      // (in short lengths, clear of the floor and drawn as if nearer than it, or the floor comes through: whole, it stopped
      // halfway down)
      const [wide, long] = [1.6 / 2, 29 / 29];
      for (let a = 0; a < 2; a++) for (let q = 0; q < 29; q++) flat.add(new THREE.PlaneGeometry(wide, long).rotateX(-Math.PI / 2).translate(byGlass(s, 0.75 + (a + 0.5) * wide), UP + 0.03, -76.5 + (q + 0.5) * long), '#8e2f3c');
      for (let q = 0; q < 90; q++) flat.add(new THREE.PlaneGeometry(0.1, 0.08).rotateX(-Math.PI / 2).rotateY(rnd() * 6).translate(byGlass(s, 0.3 + rnd() * 2.6), UP + 0.045 + rnd() * 0.01, -77 + rnd() * 30), PINKS[q % 4]);
      VENTS.forEach(([u, z]) => lump(X(u), z, (b) => {
        const y = UP + floorAt(u, z);
        b.box(X(u - 0.5), X(u + 0.5), y + 0.002, y + 0.012, z - 0.5, z + 0.5, '#050607');
        for (const e of [-0.52, 0.52]) b.box(X(u + e - 0.05), X(u + e + 0.05), y, y + 0.04, z - 0.57, z + 0.57, '#8a8f90').box(X(u - 0.57), X(u + 0.57), y, y + 0.04, z + e - 0.05, z + e + 0.05, '#8a8f90');
        for (let q = 0; q < 5; q++) b.add(new THREE.BoxGeometry(0.06, 0.03, 0.95).rotateY(0.5).translate(X(u) + d * 0.95 + q * 0.16 - 0.3, y + 0.03, z + 0.5), '#6f7678');
      }));
    }
    this.root.add(all.mesh(this.paint));
    this.root.add(flat.mesh(this.game.lambert({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })));
  }

  // --- The airlock at the end's floor: two leaves that hinge down, and the present table, which goes with them ---
  buildTrap() {
    const [x0, x1, z0, z1] = [MEET.x0, MEET.x1, MEET.z0, WARD.z0 - 0.3];
    const mat = this.lab.mat('wardfloor');
    const under = this.game.lambert({ color: 0x2a2d30 });
    const stripe = this.basic({ color: 0xd9a81e, fog: true });
    this.leaves = [[x0, GLASS], [x1, GLASS]].map(([hx, mid]) => {
      const g = new THREE.Group();
      g.position.set(hx, UP, 0);
      const [a, b] = [Math.min(hx, mid), Math.max(hx, mid)];
      const e = hx < mid ? 1 : -1;
      const top = new THREE.Mesh(worldBox({ x: a, y: UP - 0.06, z: z0 }, { x: b, y: UP, z: z1 }, 2.4), mat);
      const iron = new THREE.Mesh(new THREE.BoxGeometry(b - a, 0.3, z1 - z0).translate((a + b) / 2, UP - 0.22, (z0 + z1) / 2), under);
      // (a seam down the middle that you might have noticed)
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.01, z1 - z0).translate(mid - e * 0.05, UP + 0.004, (z0 + z1) / 2), stripe);
      for (const m of [top, iron, seam]) m.position.set(-hx, -UP, 0), g.add(m);
      this.root.add(g);
      return { g, turn: -e * 1.45, late: e > 0 ? 0 : 0.09 };
    });
    // what's stood on it (wedding.js made it)
    const bits = new Bits();
    if (this.n) return void (this.loose = []);
    for (const geo of this.lab.onTrap ?? []) {
      bits.p.push(...geo.attributes.position.array);
      bits.c.push(...geo.attributes.color.array);
    }
    const [x, z] = [x0 + 1.5, z0 + 2.6];
    const m = bits.mesh(this.paint);
    m.geometry.translate(-x, -UP, -z);
    m.position.set(x, UP, z);
    this.root.add(m);
    this.loose = [{ m, x, z, spin: [-1.1, 0.4, -1.7], late: 0.16 }];
  }

  // --- Overhead: low, and there are things in it ---------------------------------------------------------------
  buildCeiling() {
    const b = new Bits();
    for (const s of [0, 1]) {
      const X = (u) => inFrom(s, u);
      for (const u of [2.6, 9]) {
        b.box(X(u - 0.48), X(u + 0.48), UP + DUCT_Y + 0.02, WARD.top - 0.02, WARD.z0 + 0.4, WARD.z1 - 0.4, '#7f878a');
        for (let z = WARD.z0 + 1.6; z < WARD.z1; z += 2.4) b.box(X(u - 0.52), X(u + 0.52), UP + DUCT_Y - 0.01, WARD.top, z - 0.05, z + 0.05, '#5f676a');
        // straps
        for (let z = WARD.z0 + 3; z < WARD.z1; z += 6) b.box(X(u - 0.56), X(u + 0.56), UP + DUCT_Y - 0.03, UP + DUCT_Y - 0.01, z - 0.08, z + 0.08, '#b07a3a');
      }
      // the holes they come out of: black, torn, and the grille hanging by a corner
      for (const [u, z] of this.hall.ducts) {
        b.box(X(u - 0.42), X(u + 0.42), UP + DUCT_Y - 0.025, UP + DUCT_Y - 0.005, z - 0.55, z + 0.55, '#030404');
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          b.add(new THREE.ConeGeometry(0.07, 0.26, 3).rotateX(Math.PI).rotateZ((rnd() - 0.5) * 0.9).translate(X(u) + 0.45 * Math.cos(a), UP + DUCT_Y - 0.1, z + 0.57 * Math.sin(a)), '#5f676a');
        }
        const lean = -1.25 + rnd() * 0.3;
        const hang = (geo) => b.add(geo.translate(0.4, 0, 0).rotateZ(lean).translate(X(u) - 0.42, UP + DUCT_Y - 0.04, z), '#8a9194');
        for (const e of [-0.48, 0.48]) hang(new THREE.BoxGeometry(0.8, 0.03, 0.06).translate(0, 0, e));
        for (let k = 0; k < 7; k++) hang(new THREE.BoxGeometry(0.05, 0.03, 0.96).translate(-0.38 + k * 0.127, 0, 0));
      }
      // pipes, cables and stained tiles between
      for (const [u, h, r, c] of [[0.35, 0.28, 0.12, '#5a4c40'], [5.6, 0.2, 0.09, '#3f5a52'], [6.1, 0.24, 0.07, '#5a4c40'], [12.9, 0.16, 0.06, '#3a4146']]) b.bar(V(X(u), WARD.top - h, WARD.z0), V(X(u), WARD.top - h, WARD.z1), r, c);
      for (let k = 0; k < 9; k++) {
        const [u, z] = [1 + rnd() * 12, WARD.z0 + 2 + rnd() * 28];
        b.bar(V(X(u), WARD.top, z), V(X(u) + (rnd() - 0.5) * 0.3, WARD.top - 0.5 - rnd() * 0.7, z + (rnd() - 0.5) * 0.3), 0.012, '#15181a');
      }
    }
    this.root.add(b.mesh(this.paint));
  }

  // --- The glass ---------------------------------------------------------------------------------------------------
  buildGlass() {
    const W = { ...WARD, z1: this.hall.z1 };
    const [y0, y1] = [UP, W.top];
    const steel = this.lab.mat('steel');
    const bar = (a, b, c, d, e, f) => this.root.add(new THREE.Mesh(worldBox({ x: a, y: c, z: e }, { x: b, y: d, z: f }, 1.2), steel));
    const n = Math.round((W.z1 - W.z0) / 4);
    for (let k = 0; k <= n; k++) {
      const z = W.z0 + ((W.z1 - W.z0) * k) / n;
      bar(GLASS - 0.14, GLASS + 0.14, y0, y1, z - 0.07, z + 0.07);
    }
    for (const y of [y0 + 0.06, y1 - 0.06]) bar(GLASS - 0.14, GLASS + 0.14, y - 0.07, y + 0.07, W.z0, W.z1);
    bar(GLASS - 0.15, GLASS + 0.15, y0 - 0.5, y0, W.z0, W.z1);
    const pane = picture(128, 64, (c) => {
      // steamed up, from all that breathing: you can see there's somebody there, not what they've got on (and
      // lab.js updateFits doesn't draw it), or you'd never have to ask
      const fog = c.createLinearGradient(0, 0, 0, 64);
      for (const [at, a] of [[0, 0.16], [0.25, 0.34], [0.55, 0.5], [0.85, 0.46], [1, 0.3]]) fog.addColorStop(at, `rgba(150,172,168,${a})`);
      c.fillStyle = fog;
      c.fillRect(0, 0, 128, 64);
      for (let k = 0; k < 22; k++) { // (drips)
        c.clearRect(Math.floor(rnd() * 128), 10 + rnd() * 24, 1, 6 + rnd() * 26);
      }
      c.fillStyle = 'rgba(215,245,235,0.12)';
      for (const [px, w] of [[14, 7], [25, 2], [84, 10], [98, 3]]) for (let y = 0; y < 64; y++) c.fillRect(px + (63 - y) * 0.5, y, w, 1);
      // handprints, too many fingers, dragged down
      for (const [hx, hy, l] of [[30, 34, 20], [74, 26, 9], [104, 40, 14]]) {
        c.fillStyle = 'rgba(215,205,190,0.34)';
        c.fillRect(hx, hy, 5, 5);
        for (let k = 0; k < 6; k++) c.fillRect(hx - 1 + k * 1.3, hy - 6 + Math.abs(k - 2.5), 1, 6);
        c.fillStyle = 'rgba(150,60,60,0.16)';
        c.fillRect(hx, hy + 5, 4, l);
      }
    });
    pane.wrapS = THREE.RepeatWrapping;
    const geo = new THREE.PlaneGeometry(W.z1 - W.z0, y1 - y0, 12, 3).rotateY(Math.PI / 2);
    for (let i = 0; i < geo.attributes.uv.count; i++) geo.attributes.uv.setX(i, geo.attributes.uv.getX(i) * (n / 2));
    const p = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: pane, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    p.position.set(GLASS, (y0 + y1) / 2, (W.z0 + W.z1) / 2);
    p.renderOrder = 4;
    this.root.add(p);
  }

  // One on a wall: number n, or `what` instead
  hangBoard(n, x, y, z, turn, w = 3.5, what) {
      const map = board(n, what);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), new THREE.MeshLambertMaterial({ map, emissive: 0x8f9694, emissiveMap: map, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
      const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, w / 2 + 0.12, 0.05), this.game.lambert({ color: 0x9aa3a6 }));
      const g = new THREE.Group();
      m.position.z = 0.07; // (well clear of its frame: any nearer, and the two flicker through each other)
      const tray = new THREE.Mesh(new THREE.BoxGeometry(w * 0.6, 0.04, 0.1), frame.material);
      tray.position.set(0, -w / 4 - 0.1, 0.08);
      g.add(m, frame, tray);
      g.position.set(x, y, z);
      g.rotation.set(0, turn, (rnd() - 0.5) * 0.05);
      this.root.add(g);
  }
  buildBoards() {
    const put = (...a) => this.hangBoard(...a);
    let n = 0;
    for (const s of [0, 1]) {
      const turn = s ? -Math.PI / 2 : Math.PI / 2;
      for (const z of [-50.8, -55, -63.4, -69.9]) put(n++, inFrom(s, 0.06), UP + DECK.h + 1.42, z, turn);
      put(n++, inFrom(s, 5.4), UP + 1.75, WARD.z1 - 0.08, Math.PI);
    }
  }

  // --- The wall of buttons: over each, the real thing, hung up like a coat ------------------------------------------
  buildButtons() {
    this.buttons = this.hall.buttons.flatMap((row, s) => row.map((o) => {
      const made = costumeButton(this.lab, o, this.n === 1 ? 0 : 0.25);
      this.root.add(made.g);
      return { s, fit: o.fit, ...made };
    }));
  }

  // --- Underneath: where he makes them --------------------------------------------------------------------------------
  buildPit() {
    const g = (this.pit = new THREE.Group());
    g.visible = false;
    this.root.add(g);
    const { x0, x1, z0, z1, y } = PIT;
    const slab = this.lab.mat('slab');
    const wall = (a, b, c, d, e, f, mat = slab) => g.add(new THREE.Mesh(worldBox({ x: a, y: c, z: e }, { x: b, y: d, z: f }, 3), mat));
    wall(x0, x1, y - 0.2, y, z0, z1, this.lab.mat('wardfloor'));
    wall(x0 - 0.3, x0, y, UP - 0.4, z0, z1);
    wall(x1, x1 + 0.3, y, UP - 0.4, z0, z1);
    wall(x0, x1, y, UP - 0.4, z0 - 0.3, z0);
    wall(x0, x1, y, UP - 0.4, z1, z1 + 0.3);
    // a ceiling, all but the hole you came through
    for (const [a, b, e, f] of [[x0, MEET.x0, z0, z1], [MEET.x1, x1, z0, z1], [MEET.x0, MEET.x1, z0, MEET.z0], [MEET.x0, MEET.x1, WARD.z0 - 0.3, z1]]) wall(a, b, UP - 0.75, UP - 0.45, e, f);
    const b = new Bits();
    const glow = [];
    const tube = (a, c, sag, r, color) => {
      let last = a;
      for (let k = 1; k <= 6; k++) {
        const p = a.clone().lerp(c, k / 6).add(V(0, -sag * Math.sin((k / 6) * Math.PI), 0));
        b.bar(last, p, r, color);
        last = p;
      }
    };
    seed = 77;
    this.captives = MACHINES.map(([x, z], n) => {
      const turn = Math.atan2(DROP_AT.x - x, DROP_AT.z - z); // (all looking at you, where you land)
      const [fx, fz] = [Math.sin(turn), Math.cos(turn)];
      const P = (a, h, c) => V(x + fz * a + fx * c, y + h, z - fx * a + fz * c);
      const put = (geo, a, h, c, color) => b.add(geo.rotateY(turn).translate(...P(a, h, c).toArray()), color);
      // a steel frame, straps, and an arm over it full of needles
      put(new THREE.BoxGeometry(1.5, 0.16, 1.1), 0, 0.08, 0, '#4a4f52');
      for (const e of [-0.72, 0.72]) put(new THREE.BoxGeometry(0.12, 2.6, 0.14), e, 1.3, -0.3, '#5c4636');
      put(new THREE.BoxGeometry(1.6, 0.16, 0.18), 0, 2.6, -0.3, '#5c4636');
      put(new THREE.BoxGeometry(0.7, 1.7, 0.1), 0, 1.1, -0.28, '#6f7678');
      for (const [h, w] of [[1.62, 1.44], [1.02, 1.2]]) put(new THREE.BoxGeometry(w, 0.09, 0.06), 0, h, -0.16, '#7a4a2a');
      const arm = P(0, 2.6, -0.3);
      const elbow = P(0.35 * (n % 2 ? 1 : -1), 3.05, 0.15);
      const tip = P(0.12, 2.25, 0.42);
      b.bar(arm, elbow, 0.06, '#8a8f90');
      b.bar(elbow, tip, 0.05, '#8a8f90');
      for (let k = 0; k < 4; k++) b.bar(tip, tip.clone().add(V((rnd() - 0.5) * 0.28, -0.3 - rnd() * 0.12, (rnd() - 0.5) * 0.28)), 0.012, '#dfe6ea');
      // a tank of whatever it is, and tubes from it
      const tank = P(1.05, 0, -0.25);
      b.add(new THREE.CylinderGeometry(0.3, 0.34, 0.2, 9).translate(tank.x, y + 0.1, tank.z), '#3a4044').add(new THREE.CylinderGeometry(0.34, 0.3, 0.16, 9).translate(tank.x, y + 1.78, tank.z), '#3a4044');
      glow.push(new THREE.CylinderGeometry(0.27, 0.27, 1.5, 9, 1, true).translate(tank.x, y + 0.95, tank.z).toNonIndexed());
      tube(V(tank.x, y + 1.8, tank.z), P(0.25, 1.35, -0.1), 0.35, 0.03, '#2f7a3f');
      tube(V(tank.x, y + 1.8, tank.z), P(0, 1.75, -0.2), 0.2, 0.025, '#7a2f3a');
      const wall_ = V(x < GLASS ? x0 : x1, y + 4.2, z);
      tube(arm, wall_, 1.0, 0.045, '#1b1e20');
      return { x: P(0, 0, 0.0).x, y: y + 0.16, z: P(0, 0, 0).z + this.hall.dz, yaw: turn + Math.PI, t: rnd() * 5, pace: 0.9 + rnd() * 0.5, at: turnAt(n), who: (n * 3 + (n >> 2)) % 4, turn: -1, gone: false };
    });
    // drains, stains, and coats that nobody needs any more
    for (let k = 0; k < 26; k++) b.add(new THREE.CircleGeometry(0.3 + rnd() * 1.1, 7).rotateX(-Math.PI / 2).rotateY(rnd() * 6).translate(x0 + 1 + rnd() * (x1 - x0 - 2), y + 0.012 + k * 0.0006, z0 + 1 + rnd() * (z1 - z0 - 2)), k % 3 ? '#3a1416' : '#1d3a22');
    for (let k = 0; k < 16; k++) b.add(new THREE.ConeGeometry(0.4, 0.22, 5).scale(1.3, 1, 0.8).rotateY(rnd() * 6).translate(x0 + 0.8 + rnd() * (x1 - x0 - 1.6), y + 0.1, (k % 2 ? z0 : z1) + (k % 2 ? 1 : -1) * (0.6 + rnd())), '#c9c6ba');
    g.add(b.mesh(this.paint));
    const all = new THREE.BufferGeometry();
    all.setAttribute('position', new THREE.Float32BufferAttribute(glow.flatMap((q) => [...q.attributes.position.array]), 3));
    this.tanks = this.basic({ color: 0x4ade5a, side: THREE.DoubleSide, fog: true });
    g.add(new THREE.Mesh(all, this.tanks));
  }

  // Each of them in turn: ribs, hands, head (models/level-2/People), and then it's one of the horde (ward.js stepPit)
  turnThem(s, dt) {
    this.pitT = Math.abs((this.pitT ?? -9) + dt - s) > 0.35 ? s : this.pitT + dt; // (smoother than it's sent)
    this.captives.forEach((o, n) => {
      const was = o.turn;
      o.turn = this.pitT - o.at;
      o.gone = this.pitT > o.at + TURN.long + 0.06;
      const past = (k) => was < k * TURN.long && o.turn >= k * TURN.long && was > -0.5;
      const near = Math.hypot(o.x - this.game.camera.position.x, o.z - this.game.camera.position.z) < 14;
      if (past(0) && n % 2 === 0) this.game.soundAt('scream', o.x, o.z, 0.9);
      for (const [k, h, c, v] of [[0.25, 0.7, 5, 2], [0.44, 1.1, 4, 2], [0.6, 1.4, 12, 3], [0.72, 0.6, 9, 3]]) if (past(k)) this.game.burstChunks(o.x, o.y + h, o.z, Math.sin(o.yaw) * -0.5, Math.cos(o.yaw) * -0.5, c, v, true);
      if (past(0.6) && near) this.game.soundAt('gulp', o.x, o.z, 1);
    });
  }

  // --- What happens --------------------------------------------------------------------------------------------------------
  event(e) {
    if (e.k === 'sealed') this.steamT = 0;
  }

  // q: the rules, if it's this room's turn; near: you're close enough to see any of it
  update(q, time, dt, zone, near) {
    this.root.visible = near;
    if (!near) return;
    const eye = this.game.camera.position;
    // the floor
    const gone = q?.t === 3 && q.s >= QUARANTINE.drop;
    this.fall = gone ? this.fall + dt : 0;
    this.pit.visible = gone;
    if (gone) (this.game.captives = this.captives), this.turnThem(q.s, dt);
    for (const o of this.leaves) {
      const t = Math.max(0, this.fall - o.late);
      const k = Math.min(1, (t / 0.45) ** 2);
      // (it swings past, and back)
      o.g.rotation.z = o.turn * (k < 1 ? k : 1 + 0.12 * Math.exp(-2.4 * (t - 0.45)) * Math.sin((t - 0.45) * 9));
    }
    for (const o of this.loose) {
      const t = Math.max(0, this.fall - o.late);
      o.m.position.set(o.x + o.spin[2] * 0.4 * Math.min(t, 1.2), Math.max(PIT.y, UP - 9 * t * t), o.z);
      const k = Math.min(t, 1.05);
      o.m.rotation.set(o.spin[0] * k, o.spin[1] * k, o.spin[2] * k);
    }
    this.tanks.color.setRGB(0.18 + 0.05 * Math.sin(time * 3), 0.7 + 0.2 * Math.sin(time * 2.1), 0.26);

    // the buttons: yours lights when you've picked. All you can see of theirs is that they have
    const me = eye.x < GLASS ? 0 : 1;
    const choosing = q?.t === 1 || (q?.t === 5 && q.m[me] >= MEETINGS.length); // (the stores: as soon as your side's there)
    const at = choosing ? facing({ x: eye.x, y: UP, z: eye.z, yaw: this.game.yaw }, me, this.n) : 0; // (the one you'd hit lights up)
    for (const b of this.buttons) {
      const mine = b.s === me && !this.game.obs;
      const on = mine && q?.t >= 1 && Boolean(q.pk[b.s] & b.fit);
      const waiting = choosing && !mine && q.pk[b.s];
      b.red.color.set(on ? 0xffc23a : waiting ? (Math.sin(time * 5) > 0 ? 0x8a5a2a : 0x5a2a1a) : mine && at === b.fit ? 0xff4a52 : 0xa3202c);
      b.cap.position.z = on ? 0.16 : 0.22;
    }

    // the airlock, once you're all in it
    if (this.steamT !== undefined) this.steamT += dt;
    this.steam.forEach((m, n) => {
      const t = (time * 0.45 + n / 9) % 1;
      m.visible = this.steamT < 4.5;
      if (!m.visible) return;
      m.position.set(MEET.x0 + 0.6 + ((n * 0.618) % 1) * (MEET.x1 - MEET.x0 - 1.2), UP + 3 - 2.4 * t, WARD.z0 - 1 - ((n * 0.37) % 1) * 4.4);
      m.scale.setScalar(0.4 + 1.9 * t);
      m.quaternion.copy(this.game.camera.quaternion);
    });
  }
}
