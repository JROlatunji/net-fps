// What the bride's church looks like (three.js), for church.js: the high current lab, dressed for a white wedding (the Groom, Dec 25: his pick of the
// three concepts, “combine the white chapel with the magnets and diagnostic screens from the high voltage concept”, with LN2 written on the tanks and
// high current power supplies). Everything in here was in the lab already, and does for something a church has:
//
//   columns       the magnets' tanks, liquid nitrogen and liquid helium by turns, with a ribbon round each
//   rose window   the big magnet, end on: its copper coil, and what's going on down the middle of it
//   organ         a wall of diagnostic screens, and the gas bottles beside them. They go red when she's got the magnet on
//   chandeliers   copper field coils, sparking; and the gold insides of a fridge for getting things very cold, that really are called chandeliers
//   side chapels  the power supplies, with their cables going up to the roof; portholes, and what the magnet's doing on a screen
//
// Only looks: none of it's solid but what was before (level2.js), and nothing stands out from the walls further than the posts did.

import * as THREE from 'three';
import { BRIDE as K, GLASS, UP, WARD } from './level2.js';
import { picture } from './lab.js';
import { Bits } from './office.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const [X0, X1] = [WARD.x[0][0], WARD.x[1][1]];
const TAU = Math.PI * 2;
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const PINKS = ['#e88aa4', '#f0b8c6', '#f4efe6', '#d9536f'];
const COPPER = ['#e07c3a', '#c8622a', '#f09a54', '#b4541f'];
const POSTS = K.posts;
const SIDES = [[X0, 1], [X1, -1]];
const BAYS = POSTS.slice(0, -1).map((z) => z - 4.1); // (the middle of the wall between one and the next)
const [CX, CY, CZ] = [GLASS, UP + 6.2, K.z0 + 0.1];
const cyl = (r0, r1, h, n = 12, open = false) => new THREE.CylinderGeometry(r0, r1, h, n, 1, open);
// (there's a lot in here, and phones have to draw it: thin things have three sides and no ends, and nobody can tell)
const thin = (bits) => Object.assign(Object.create(bits), {
  bar(p, q, r, color) {
    const d = q.clone().sub(p);
    bits.add(new THREE.CylinderGeometry(r, r, d.length(), r > 0.06 ? 5 : 3, 1, true).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())).translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2), color);
    return this;
  },
  add(geo, color) {
    bits.add(geo, color);
    return this;
  },
  box(...a) {
    bits.box(...a);
    return this;
  },
});
const FONT = '"Rajdhani", "DejaVu Sans Condensed", sans-serif';
const write = (g, s, x, y, size, color, align = 'center', most = 999) => {
  Object.assign(g, { font: `700 ${size}px ${FONT}`, fillStyle: color, textAlign: align, textBaseline: 'middle' });
  g.fillText(s, x, y, most);
};
// L N 2, with the 2 where it goes, and big enough to be one from across the room
const formula = (g, s, small, x, y, size, color) => {
  g.font = `700 ${size}px ${FONT}`;
  const a = g.measureText(s).width;
  g.font = `700 ${size * 0.86}px ${FONT}`;
  const left = x - (a + g.measureText(small).width) / 2;
  write(g, s, left, y, size, color, 'left');
  write(g, small, left + a, y + size * 0.16, size * 0.86, color, 'left');
};

// --- What's written on things ------------------------------------------------------------------
const TANKS = {
  n: ['LN', '2', '77 K', '#1f5fa8'],
  he: ['LHe', '', '4.2 K', '#b83a5c'],
};
export const tankLabel = (which) => picture(128, 128, (g, w, h) => {
  const [s, small, cold, color] = TANKS[which];
  g.fillStyle = '#f6fafb';
  g.fillRect(0, 0, w, h);
  g.fillStyle = color;
  g.fillRect(0, 0, w, 82);
  if (small) formula(g, s, small, w / 2, 38, 58, '#fff');
  else write(g, s, w / 2, 45, 64, '#fff');
  write(g, cold, w / 2, 106, 38, color);
});
// The front of a power supply: how much it's giving, and what happens if you touch it
export const supplyFront = (tall) => picture(128, tall ? 224 : 144, (g, w, h) => {
  g.fillStyle = '#e4eaec';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = '#8f9fa6';
  g.lineWidth = 4;
  g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = '#1b2a33';
  g.fillRect(12, 12, w - 24, 20);
  write(g, 'HIGH CURRENT', w / 2, 23, 18, '#fff', 'center', w - 32);
  g.fillStyle = '#1c0a0c';
  g.fillRect(12, 38, w - 24, 38);
  write(g, '10 kA', w / 2, 59, 34, '#ff4a3a', 'center', w - 34);
  for (let k = 0; k < 3; k++) {
    g.fillStyle = ['#3adf6a', '#e8b030', '#d8283a'][k];
    g.beginPath(), g.arc(24 + k * 20, 90, 6, 0, 7), g.fill();
  }
  g.fillStyle = '#c8202c';
  g.beginPath(), g.arc(w - 26, 92, 12, 0, 7), g.fill();
  // (the triangle)
  const [tx, ty] = [w / 2, tall ? 132 : 122];
  g.fillStyle = '#f0c020';
  g.beginPath(), g.moveTo(tx, ty - 20), g.lineTo(tx + 24, ty + 18), g.lineTo(tx - 24, ty + 18), g.closePath(), g.fill();
  g.fillStyle = '#1b1b1b';
  g.beginPath(), g.moveTo(tx + 4, ty - 10), g.lineTo(tx - 7, ty + 6), g.lineTo(tx, ty + 6), g.lineTo(tx - 4, ty + 16), g.lineTo(tx + 8, ty), g.lineTo(tx + 1, ty), g.closePath(), g.fill();
  if (tall) for (let y = 164; y < 214; y += 8) (g.fillStyle = '#8f9fa6'), g.fillRect(14, y, w - 28, 3);
});

// --- The screens ----------------------------------------------------------------------------
const GREEN = '#5affb0';
const grid = (g, w, h, back = '#05161c', line = '#0d3a44') => {
  g.fillStyle = back;
  g.fillRect(0, 0, w, h);
  g.strokeStyle = line;
  g.lineWidth = 2;
  g.beginPath();
  for (let k = 0; k <= 8; k++) g.moveTo((k * w) / 8, 0), g.lineTo((k * w) / 8, h);
  for (let k = 1; k < 6; k++) g.moveTo(0, (k * h) / 6), g.lineTo(w, (k * h) / 6);
  g.stroke();
};
// a trace that joins up with itself, so it can go round and round
const trace = (g, w, h, color, f, mid = 0.5) => {
  g.strokeStyle = color;
  g.lineWidth = 5;
  g.beginPath();
  for (let q = -4; q <= w + 4; q += 2) g.lineTo(q, h * mid - h * f((((q / w) % 1) + 1) % 1));
  g.stroke();
};
const beat = (u) => { const v = (u * 2) % 1; return v > 0.4 && v < 0.45 ? 0.34 : v > 0.45 && v < 0.5 ? -0.2 : v > 0.62 && v < 0.72 ? 0.07 : 0; };
const SCREENS = [
  // (these go round)
  [true, (g, w, h) => (grid(g, w, h), trace(g, w, h, GREEN, beat))],
  [true, (g, w, h) => (grid(g, w, h), trace(g, w, h, '#6ad8ff', (u) => 0.16 * Math.sin(u * TAU * 3), 0.36), trace(g, w, h, '#ffb84a', (u) => 0.13 * Math.sin(u * TAU * 3 + 2), 0.7))],
  [true, (g, w, h) => (grid(g, w, h, '#1c0714', '#4a1630'), trace(g, w, h, '#ff6a98', beat))],
  // (and these don't)
  [false, (g, w, h) => { grid(g, w, h); write(g, 'FIELD', w / 2, 20, 22, '#8fd8e8'); write(g, '45.2 T', w / 2, 58, 44, '#dffcff'); }],
  [false, (g, w, h) => { grid(g, w, h); write(g, 'MAGNET', w / 2, 20, 22, '#8fd8e8'); write(g, '4.2 K', w / 2, 58, 46, '#7ae8ff'); }],
  [false, (g, w, h) => {
    // the magnet, and its field lines
    grid(g, w, h);
    g.lineWidth = 3;
    for (let q = 1; q < 5; q++) for (const s of [-1, 1]) (g.strokeStyle = q % 2 ? '#d07aff' : '#8a5aff'), g.beginPath(), g.ellipse(w / 2 + s * (6 + q * 7), h / 2, q * 9, q * 9.5, 0, 0, 7), g.stroke();
    g.fillStyle = '#d98a4c';
    g.fillRect(w / 2 - 6, h / 2 - 22, 12, 44);
  }],
  [false, (g, w, h) => { grid(g, w, h, '#1c0714', '#4a1630'); g.strokeStyle = '#ff6a98'; g.lineWidth = 6; g.beginPath(); for (let t = 0; t <= 6.3; t += 0.1) g.lineTo(w / 2 + 34 * Math.sin(t) ** 3, h / 2 - 2.1 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))); g.stroke(); }],
];

// Planes that all have the same picture on, in one mesh. at: [x, y, z, turn, w, h]
const sheets = (list, material) => {
  const [p, t] = [[], []];
  for (const [x, y, z, turn, w, h] of list) {
    const g = new THREE.PlaneGeometry(w, h).rotateY(turn).translate(x, y, z).toNonIndexed();
    p.push(...g.attributes.position.array), t.push(...g.attributes.uv.array);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(t, 2));
  g.computeVertexNormals();
  return new THREE.Mesh(g, material);
};
const path = (b, pts, r, color) => {
  for (let i = 0; i < pts.length - 1; i++) b.bar(pts[i], pts[i + 1], r, typeof color === 'function' ? color(i) : color);
};
// from one wall up over to the other
const arch = (z, y0, y1, n) => Array.from({ length: n + 1 }, (_, i) => {
  const a = (Math.PI * i) / n;
  return V(CX - 13.6 * Math.cos(a), y0 + (y1 - y0) * Math.sin(a) ** 0.75, z);
});
const spark = (lit, from, to, r, wild, n = 6) => {
  let p = from;
  for (let q = 1; q <= n; q++) {
    const o = from.clone().lerp(to, q / n).add(V((rnd() - 0.5) * wild, (rnd() - 0.5) * wild, (rnd() - 0.5) * wild * 0.5));
    lit.bar(p, o, r, q % 3 ? '#d08aff' : '#ffffff');
    p = o;
  }
};

export class WhiteWedding {
  // b: shaded like everything else; lit: glows by itself (church.js build). T: weddingbar.js trimmings
  constructor(church, b, lit, T) {
    this.church = church;
    this.scroll = [];
    this.red = 0;
    const { game, root } = church;
    [b, lit] = [thin(b), thin(lit)];
    this.columns(b, lit, T);
    this.roof(b);
    for (const [n, z] of [-245.4, -253.6, -261.8].entries()) for (const x of [6.4, 20.6]) n % 2 ? this.gold(b, lit, x, z) : this.coil(b, lit, x, z);
    this.walls(b, lit, T);
    this.organ(b);
    // the labels, and the front of every power supply
    const flat = (map) => game.lambert({ map, emissive: 0x5a6468, emissiveMap: map });
    for (const which of ['n', 'he']) root.add(this.wraps[which].mesh(flat(tankLabel(which))));
    root.add(sheets(this.fronts, flat(supplyFront(true))));
    this.screens = SCREENS.map(([goes, draw], n) => {
      const map = picture(128, 84, draw);
      if (goes) (map.wrapS = THREE.RepeatWrapping), this.scroll.push([map, [0.22, 0.4, 0.3][n]]);
      const m = sheets(this.shown[n], new THREE.MeshBasicMaterial({ map }));
      root.add(m);
      return m;
    });
    this.vapour();
  }

  columns(b, lit, T) {
    // (labels go round a tank: a bit of a cylinder, with the picture on it)
    const wrap = () => {
      const [p, t] = [[], []];
      return {
        add(x, y, z, r, h, at, wide) {
          const g = new THREE.CylinderGeometry(r, r, h, 6, 1, true, at - wide / 2, wide).translate(x, y, z).toNonIndexed();
          p.push(...g.attributes.position.array), t.push(...g.attributes.uv.array);
        },
        mesh(material) {
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
          g.setAttribute('uv', new THREE.Float32BufferAttribute(t, 2));
          g.computeVertexNormals();
          return new THREE.Mesh(g, material);
        },
      };
    };
    this.wraps = { n: wrap(), he: wrap() };
    for (const [x, s] of SIDES) POSTS.forEach((z, n) => {
      const which = (n + (s > 0 ? 0 : 1)) % 2 ? 'he' : 'n';
      const X = x + s * 0.02;
      const band = which === 'n' ? '#7ab8e0' : '#e88aa4';
      b.box(x, x + s * 0.5, UP, K.top, z - 0.35, z + 0.35, '#8fa0a8');
      b.add(cyl(0.72, 0.72, 5.2, 14, true).translate(X, UP + 3, z), '#e6edf0').add(new THREE.SphereGeometry(0.72, 14, 4, 0, 6.3, 0, 1.57).translate(X, UP + 5.6, z), '#f4f8fa').add(cyl(0.8, 0.8, 0.35, 16).translate(X, UP + 0.2, z), '#93a4ac');
      for (const y of [1.05, 4.95]) b.add(cyl(0.76, 0.76, 0.12, 14).translate(X, UP + y, z), '#a9bac2');
      // (its pipe up into the roof, a valve with a wheel, a gauge)
      b.add(cyl(0.13, 0.13, 5, 6, true).translate(X, UP + 8.6, z), '#cdd8dd').add(new THREE.TorusGeometry(0.2, 0.04, 3, 10).rotateX(Math.PI / 2).translate(x + s * 0.5, UP + 6.5, z), '#c8202c').bar(V(X, UP + 6.4, z), V(x + s * 0.5, UP + 6.4, z), 0.05, '#93a4ac').bar(V(x + s * 0.5, UP + 6.4, z), V(x + s * 0.5, UP + 6.52, z), 0.04, '#93a4ac');
      b.add(cyl(0.75, 0.75, 0.26, 14, true).translate(X, UP + 4.35, z), band);
      T.bow(x + s * 0.86, UP + 4.35, z, 0.66, (s * Math.PI) / 2, band);
      lit.add(new THREE.CircleGeometry(0.1, 10).rotateY((s * Math.PI) / 2).translate(x + s * 0.76, UP + 1.45, z), '#7ae8ff');
      // (what's in it, to be read from the doors, and from the altar)
      for (const e of [-1, 1]) this.wraps[which].add(X, UP + 2.9, z, 0.74, 1.5, Math.PI / 2 * s - e * s * 0.72, 1.06);
      for (let k = 0; k < 7; k++) b.add(new THREE.ConeGeometry(0.045, 0.25 + 0.3 * rnd(), 3).rotateX(Math.PI).translate(X + s * 0.75 * Math.cos(k * 0.5 - 1.5), UP + 4.75, z + 0.75 * Math.sin(k * 0.5 - 1.5)), '#dff6ff');
    });
  }

  roof(b) {
    // the helium lines, in silver bellows, with ice on
    for (const z of [...POSTS, POSTS.at(-1) - 8.2]) {
      const p = arch(z, UP + 7.6, UP + 10.4, 24);
      for (let i = 0; i < 24; i++) {
        const [q, n] = [p[i], p[i + 1]];
        const d = n.clone().sub(q);
        b.add(cyl(i % 2 ? 0.28 : 0.22, i % 2 ? 0.22 : 0.28, d.length(), 6, true).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())).translate((q.x + n.x) / 2, (q.y + n.y) / 2, z), i % 2 ? '#c4ced4' : '#eef3f5');
        if (rnd() < 0.75) b.add(new THREE.ConeGeometry(0.055, 0.25 + 0.6 * rnd(), 3).rotateX(Math.PI).translate(q.x, q.y - 0.45, z + (rnd() - 0.5) * 0.3), '#dff6ff');
      }
    }
    // and white cloth hung between them. (Not over her: her cords come down there)
    [...BAYS, BAYS.at(-1) - 8.2].forEach((mid, n) => {
      const wide = Math.abs(mid - K.home.z) < 4.5 ? 3 : 0.3;
      for (const s of [-1, 1]) {
        const at = (t) => [CX + s * (wide + t * (13.5 - wide)), UP + 10.3 - 2.6 * t - 1.3 * Math.sin(t * Math.PI)];
        const [N, M] = [8, 4];
        for (let i = 0; i < N; i++) for (let q = 0; q < M; q++) {
          const [[xa, ya], [xb, yb]] = [at(i / N), at((i + 1) / N)];
          const [za, zb] = [mid + 2.9 - (5.8 * q) / M, mid + 2.9 - (5.8 * (q + 1)) / M];
          const [da, db] = [0.35 * Math.sin((q / M) * Math.PI), 0.35 * Math.sin(((q + 1) / M) * Math.PI)];
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.Float32BufferAttribute([xa, ya - da, za, xb, yb - da, za, xb, yb - db, zb, xa, ya - da, za, xb, yb - db, zb, xa, ya - db, zb], 3));
          b.add(g, ['#cfdbe2', '#e4ecf0', '#dbe5ea', '#c6d4dc'][(q + i + n) % 4]);
        }
      }
    });
  }

  // Two field coils, one over the other, and a spark that won't stop
  coil(b, lit, x, z) {
    b.bar(V(x, K.top, z), V(x, UP + 7.5, z), 0.05, '#93a4ac');
    for (const y of [7, 5.85]) {
      b.add(new THREE.TorusGeometry(1.2, 0.07, 4, 16).rotateX(Math.PI / 2).translate(x, UP + y + 0.2, z), '#eef3f5').add(new THREE.TorusGeometry(1.2, 0.07, 4, 16).rotateX(Math.PI / 2).translate(x, UP + y - 0.2, z), '#eef3f5');
      for (let q = 0; q < 3; q++) b.add(new THREE.TorusGeometry(1.14, 0.075, 4, 16).rotateX(Math.PI / 2).translate(x, UP + y - 0.12 + q * 0.12, z), COPPER[q]);
    }
    for (let k = 0; k < 4; k++) {
      const a = (k * TAU) / 4 + 0.4;
      const [px, pz] = [x + 1.2 * Math.cos(a), z + 1.2 * Math.sin(a)];
      b.bar(V(px, UP + 5.7, pz), V(px, UP + 7.2, pz), 0.045, '#93a4ac').bar(V(px, UP + 7.2, pz), V(x, UP + 7.6, z), 0.03, '#93a4ac');
    }
    for (let k = 0; k < 4; k++) spark(lit, V(x + 0.9 * Math.cos(k * 1.57), UP + 6.85, z + 0.9 * Math.sin(k * 1.57)), V(x + 0.9 * Math.cos(k * 1.57 + 1.2), UP + 6, z + 0.9 * Math.sin(k * 1.57 + 1.2)), 0.025, 0.4);
    for (let k = 0; k < 12; k++) lit.add(new THREE.OctahedronGeometry(0.06, 0).translate(x + 1.2 * Math.cos((k * TAU) / 12), UP + 5.55, z + 1.2 * Math.sin((k * TAU) / 12)), '#d8f6ff');
  }
  gold(b, lit, x, z) {
    const G = ['#e8c25a', '#d8a83e', '#f4d884'];
    b.bar(V(x, K.top, z), V(x, UP + 8, z), 0.08, '#cdd8dd');
    [[1.25, 8], [1.12, 7.2], [0.96, 6.45], [0.76, 5.8], [0.52, 5.25]].forEach(([r, y], q, all) => {
      b.add(cyl(r, r, 0.1, 14).translate(x, UP + y, z), G[q % 3]);
      const next = all[q + 1];
      for (let k = 0; next && k < 9; k++) {
        const [a, rr] = [k * 0.698 + q, next[0] * 0.85];
        b.bar(V(x + rr * Math.cos(a), UP + y, z + rr * Math.sin(a)), V(x + rr * Math.cos(a), UP + next[1], z + rr * Math.sin(a)), k % 3 ? 0.022 : 0.045, k % 3 ? '#c8743a' : '#e8c25a');
      }
      for (let k = 0; k < 8; k++) lit.add(new THREE.TetrahedronGeometry(0.08, 0).translate(x + r * Math.cos(k * 0.785 + q * 0.4), UP + y - 0.1, z + r * Math.sin(k * 0.785 + q * 0.4)), '#d8f6ff');
    });
    b.add(cyl(0.22, 0.2, 0.8, 10).translate(x, UP + 4.8, z), '#e8c25a');
    lit.add(new THREE.OctahedronGeometry(0.13, 0).translate(x, UP + 4.3, z), '#8aeaff');
  }

  // Between one tank and the next: three power supplies along the wall, and over them a porthole either side of a screen
  walls(b, lit, T) {
    this.fronts = [];
    this.shown = SCREENS.map(() => []);
    for (const [x, s] of SIDES) BAYS.forEach((mid, n) => {
      const turn = (s * Math.PI) / 2;
      // (more of the cloth, looped along the top)
      for (let k = 0; k < 9; k++) b.add(new THREE.PlaneGeometry(0.8, 0.9 + 0.25 * Math.sin((k / 8) * Math.PI)).rotateY(turn).translate(x + s * 0.2, UP + 6.75 - 0.75 * Math.sin((k / 8) * Math.PI), mid + 3.05 - k * 0.762), k % 2 ? '#dbe5ea' : '#eef3f5');
      for (const e of [-1, 0, 1]) {
        const z = mid + e * 1.5;
        b.box(x, x + s * 0.28, UP + 0.1, UP + 2.1, z - 0.62, z + 0.62, '#cdd8dd').box(x, x + s * 0.32, UP, UP + 0.12, z - 0.66, z + 0.66, '#5a6a72').box(x, x + s * 0.32, UP + 2.08, UP + 2.16, z - 0.66, z + 0.66, '#eef3f5');
        this.fronts.push([x + s * 0.285, UP + 1.1, z, turn, 1.1, 1.92]);
        // (out of the top, red and black, and up to the roof)
        for (const [d, color] of [[-0.25, '#b8202c'], [0.25, '#23282c']]) path(b, [V(x + s * 0.12, UP + 2.1, z + d), V(x + s * 0.2, UP + 2.7, z + d * 1.1), V(x + s * 0.12, UP + 3.1, mid + e * 0.4 + d * 0.5)], 0.07, color);
        if (!e) T.bow(x + s * 0.36, UP + 2.05, z, 0.4, turn, '#e88aa4');
      }
      for (const e of [-1, 1]) {
        const z = mid + e * 2.15;
        b.add(new THREE.TorusGeometry(0.66, 0.12, 4, 14).rotateY(Math.PI / 2).translate(x + s * 0.06, UP + 4.3, z), '#aebcc4');
        lit.add(new THREE.CircleGeometry(0.6, 20).rotateY(turn).translate(x + s * 0.05, UP + 4.3, z), '#4ab8e0').add(T.heart(0.3).rotateY(turn).translate(x + s * 0.07, UP + 4.3, z), '#c8f0ff');
        for (let k = 0; k < 10; k++) b.add(new THREE.OctahedronGeometry(0.06, 0).rotateZ(Math.PI / 2).translate(x + s * 0.18, UP + 4.3 + 0.66 * Math.sin(k * 0.628), z + 0.66 * Math.cos(k * 0.628)), '#6a7a82');
      }
      this.screen(b, x + s * 0.02, UP + 4.3, mid, turn, 2.3, [3, 0, 5, 4, 1, 2][(n + (s > 0 ? 0 : 2)) % 6]);
      for (const e of [-1, 1]) path(b, [V(x + s * 0.1, UP + 3.1, mid + e * 0.3), V(x + s * 0.12, UP + 3.55, mid + e * 0.2)], 0.09, e > 0 ? '#23282c' : '#b8202c');
    });
  }
  // One of the screens, in its box: w m across
  screen(b, x, y, z, turn, w, which, deep = 0.16) {
    const h = w * 0.66;
    const out = (d) => [x + Math.sin(turn) * d, z + Math.cos(turn) * d];
    b.add(new THREE.BoxGeometry(w + 0.22, h + 0.22, deep).rotateY(turn).translate(...[out(deep / 2)[0], y, out(deep / 2)[1]]), '#eef3f5');
    b.add(new THREE.BoxGeometry(w + 0.06, h + 0.06, 0.02).rotateY(turn).translate(...[out(deep + 0.005)[0], y, out(deep + 0.005)[1]]), '#2a363c');
    this.shown[which].push([out(deep + 0.025)[0], y, out(deep + 0.025)[1], turn, w, h]);
  }
  organ(b) {
    const STEEL = ['#dfe7ea', '#cdd8dd', '#eef3f5'];
    for (const s of [-1, 1]) {
      // the screens, in steps, like the pipes were
      [4, 4, 3].forEach((tall, k) => {
        const x = CX + s * (6.1 + k * 1.9);
        for (let r = 0; r < tall; r++) this.screen(b, x, UP + 1.05 + r * 1.42, K.z0 + 0.1, 0, 1.6, [0, 3, 6, 1, 5, 2, 4][(k * 4 + r * 3 + (s > 0 ? 2 : 0)) % 7], 0.5);
        b.box(x - 0.92, x + 0.92, UP, UP + 0.36, K.z0 + 0.1, K.z0 + 0.75, '#93a4ac');
      });
      // and the bottles
      for (let k = 0; k < 3; k++) {
        const [x, h] = [CX + s * (11.55 + k * 0.82), 3.6 - k * 0.6];
        const cap = ['#e88aa4', '#7ac0d8', '#e8c25a'][k];
        b.add(cyl(0.36, 0.36, h, 12).translate(x, UP + 0.1 + h / 2, CZ + 0.45), STEEL[k]).add(new THREE.SphereGeometry(0.36, 9, 3, 0, 6.3, 0, 1.57).translate(x, UP + 0.1 + h, CZ + 0.45), cap).add(cyl(0.1, 0.12, 0.35, 8).translate(x, UP + 0.6 + h, CZ + 0.45), '#b98a3a').add(cyl(0.38, 0.38, 0.24, 12).translate(x, UP + h * 0.7, CZ + 0.45), cap);
      }
    }
  }

  // Cold air, along the floor by the walls. (Thin, low, and never in front of your face)
  vapour() {
    const { root, lab } = this.church;
    this.fog = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: lab.puff, color: 0xd4ecf6, transparent: true, opacity: 0.17, depthWrite: false }), 54);
    this.fog.frustumCulled = false;
    this.puffs = Array.from({ length: 54 }, (_, n) => ({ x: n % 3 ? (n % 2 ? X0 + 0.7 + 3 * rnd() : X1 - 0.7 - 3 * rnd()) : X0 + 2 + 24 * rnd(), z: K.z1 - 3 - 45 * rnd(), w: 2.6 + 2.4 * rnd(), h: 0.7 + 0.5 * rnd(), at: 9 * rnd() }));
    root.add(this.fog);
  }
  update(act, time, dt) {
    for (const [map, v] of this.scroll) map.offset.x = (map.offset.x + v * dt) % 1;
    // (it's not meant to be doing that)
    const on = act === 'vortex' || act === 'ray';
    this.red += ((on ? 1 : 0) - this.red) * Math.min(1, dt * 4);
    const r = this.red * (0.75 + 0.25 * Math.sin(time * 11));
    for (const m of this.screens) m.material.color.setRGB(1 + 0.5 * r, 1 - 0.72 * r, 1 - 0.66 * r);
    const eye = this.church.game.camera;
    const turn = _q.setFromAxisAngle(_y, Math.atan2(eye.matrixWorld.elements[8], eye.matrixWorld.elements[10]));
    this.puffs.forEach((o, n) => {
      const x = o.x + 1.1 * Math.sin(time * 0.17 + o.at);
      const z = o.z + 1.1 * Math.cos(time * 0.13 + o.at * 2);
      const near = Math.max(0, Math.min(1, (Math.hypot(x - eye.position.x, z - eye.position.z) - 2.2) / 3));
      this.fog.setMatrixAt(n, _m.compose(_p.set(x, UP + o.h * 0.4, z), turn, _s.set(o.w * near, o.h * near, 1)));
    });
    this.fog.instanceMatrix.needsUpdate = true;
  }
}
const [_q, _m, _p, _s, _y] = [new THREE.Quaternion(), new THREE.Matrix4(), V(0, 0, 0), V(1, 1, 1), V(0, 1, 0)];

// The window behind the altar: the big magnet, end on. It goes when the wall does (church.js buildWall). w, wl: shaded, and glowing
export function magnetWindow(w, wl, T) {
  [w, wl] = [thin(w), thin(wl)];
  w.add(new THREE.CircleGeometry(4.7, 48).translate(CX, CY, CZ + 0.01), '#dde6ea').add(new THREE.TorusGeometry(4.55, 0.36, 6, 32).translate(CX, CY, CZ + 0.15), '#f6fafb').add(new THREE.CircleGeometry(4.0, 40).translate(CX, CY, CZ + 0.03), '#2a2230');
  for (let k = 0; k < 24; k++) w.add(cyl(0.12, 0.12, 0.2, 6).rotateX(Math.PI / 2).translate(CX + 4.55 * Math.cos((k * TAU) / 24), CY + 4.55 * Math.sin((k * TAU) / 24), CZ + 0.52), '#93a4ac');
  // its windings
  for (let q = 0; q < 8; q++) w.add(new THREE.TorusGeometry(1.85 + q * 0.28, 0.12, 4, 28).translate(CX, CY, CZ + 0.16 + 0.03 * (q % 2)), COPPER[q % 4]);
  for (let k = 0; k < 6; k++) {
    const a = (k * TAU) / 6 + 0.52;
    const at = (r, z) => V(CX + r * Math.cos(a), CY + r * Math.sin(a), CZ + z);
    w.bar(at(1.7, 0.36), at(4.2, 0.36), 0.15, '#e6edf0').add(new THREE.SphereGeometry(0.27, 9, 6).translate(...at(4.1, 0.5).toArray()), '#c8d2d8');
  }
  // and down the middle of it
  w.add(new THREE.TorusGeometry(1.62, 0.17, 7, 28).translate(CX, CY, CZ + 0.24), '#f6fafb');
  ['#1a4a78', '#2a86c0', '#6ad8f4', '#e8fcff'].forEach((c, q) => wl.add(new THREE.CircleGeometry(1.52 - q * 0.26, 28).translate(CX, CY, CZ + 0.08 + q * 0.012), c));
  wl.add(T.heart(0.72).translate(CX, CY, CZ + 0.16), '#f0608c');
  for (let k = 0; k < 9; k++) {
    const a = k * 0.698;
    spark(wl, V(CX + 1.4 * Math.cos(a), CY + 1.4 * Math.sin(a), CZ + 0.55), V(CX + 4 * Math.cos(a + 0.2), CY + 4 * Math.sin(a + 0.2), CZ + 0.6), 0.034, 0.5, 7);
  }
  for (let k = 0; k < 100; k++) {
    const [a, r] = [(k * TAU) / 100, 5 + (rnd() - 0.5) * 0.45];
    w.add(new THREE.OctahedronGeometry(0.12 + 0.14 * rnd(), 0).translate(CX + r * Math.cos(a), Math.max(UP + 0.2, CY + r * Math.sin(a)), CZ + 0.4 + 0.3 * rnd()), k % 6 === 5 ? '#4d6a35' : PINKS[k % 4]);
  }
}
// The light in there: white, and cold at the far end. L: church.js's first four lamps, once it's set them. (Not the one on whoever's talking)
const LIGHT = [['#dcf0ff', 1.05], ['#dcf0ff', 1.05], ['#ffe0ea', 1.2], ['#8ad4ff', 1.6]];
export const whiten = (L) => LIGHT.forEach(([color, k], n) => (L[n].color.set(color), (L[n].intensity *= k)));
