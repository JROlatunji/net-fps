// The bar at Dr Quench's wedding (chemlab.js draws it with the rest): it's in the chemistry lab, because all he's got to serve is what
// was in there. (The Groom, Dec 25: “Make this the bar of the wedding and we're mixing "drinks" at the bar to make the concoction, but
// the drinks are chemicals from the science lab”.) A keg and a tap for every one of you round the mixing table, under a cocktail shaker
// as big as you are; the bar itself along the first bench, with him on the telly behind it, bottles with skulls on overhead, and what's on
// tonight chalked up; her side of the room in pink and his in blue; and what became of the first few customers.
//
// None of it's solid, and none of it's anywhere you walk but what's flat on the floor.

import * as THREE from 'three';
import { CHEM, GLASS, UP, WARD } from './level2.js';
import { picture } from './lab.js';
import { Hazards } from './hazard.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const CLOTH = ['#e9e2d4', '#ddd4c4', '#f0eadf'];
const PINKS = ['#e88aa4', '#f0b8c6', '#f4efe6', '#c8324e'];
const RED = '#a3202c';
const BLUES = ['#5f86b8', '#a9c3dd', '#f4efe6', '#2f4f86'];
const HER = '#b8405c';
const HIS = '#35568c';
const sideOf = (x) => (x < GLASS ? 0 : 1);
let seed = 9;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const heart = (r) => {
  const s = new THREE.Shape();
  for (let k = 0; k <= 12; k++) {
    const t = (k / 12) * Math.PI * 2;
    s[k ? 'lineTo' : 'moveTo'](r * Math.sin(t) ** 3, (r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))) / 16);
  }
  return new THREE.ShapeGeometry(s);
};

// What he's got to decorate with (the church is done with it too: church.js). bits: shaded like everything else; lit: glows by itself
export function trimmings(bits, lit) {
  // (strings, stems and bones: three sides and no ends. There are hundreds, and nobody can tell)
  const b = Object.assign(Object.create(bits), {
    bar(p, q, r, color) {
      const d = q.clone().sub(p);
      bits.add(new THREE.CylinderGeometry(r, r, d.length(), 3, 1, true).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())).translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2), color);
      return b;
    },
    add: (geo, color) => (bits.add(geo, color), b),
    box: (...a) => (bits.box(...a), b),
  });
  const bow = (x, y, z, r, turn = 0, color = RED) => {
    for (const e of [-1, 1]) b.add(new THREE.ConeGeometry(r * 0.5, r, 4).rotateZ((e * Math.PI) / 2).translate(e * r * 0.45, 0, 0).rotateY(turn).translate(x, y, z), color).add(new THREE.BoxGeometry(r * 0.22, r * 1.3, 0.015).rotateZ(e * 0.3).translate(e * r * 0.26, -r * 0.7, 0).rotateY(turn).translate(x, y, z), color);
    b.add(new THREE.BoxGeometry(r * 0.3, r * 0.34, r * 0.3).translate(x, y, z), '#7d1822');
  };
  // flowers in whatever was clean: a beaker, a measuring cylinder. They're past their best
  const flowers = (x, y, z, s = 1) => {
    b.add(new THREE.CylinderGeometry(0.09 * s, 0.08 * s, 0.2 * s, 7).translate(x, y + 0.1 * s, z), '#b9d8d2');
    for (let k = 0; k < 8; k++) {
      const [a, r] = [k * 2.4, 0.05 + 0.1 * rnd()];
      const [fx, fy, fz] = [x + Math.cos(a) * r * 1.5 * s, y + (0.32 + 0.16 * rnd()) * s, z + Math.sin(a) * r * 1.5 * s];
      b.bar(V(x, y + 0.12 * s, z), V(fx, fy, fz), 0.008 * s, '#4d6a35').add(new THREE.OctahedronGeometry((0.055 + 0.03 * rnd()) * s, 0).translate(fx, fy, fz), rnd() < 0.2 ? '#8a6a45' : PINKS[k % 4]);
    }
  };
  // a Bunsen burner, for a candle
  const candle = (x, y, z) => {
    b.add(new THREE.CylinderGeometry(0.06, 0.075, 0.03, 8).translate(x, y + 0.015, z), '#30383a').add(new THREE.CylinderGeometry(0.018, 0.018, 0.2, 6).translate(x, y + 0.13, z), '#b08a45');
    b.add(new THREE.TorusGeometry(0.03, 0.012, 4, 8).rotateX(Math.PI / 2).translate(x, y + 0.09, z), '#c8324e');
    lit.add(new THREE.ConeGeometry(0.028, 0.13, 5).translate(x, y + 0.3, z), '#ffd27a').add(new THREE.ConeGeometry(0.014, 0.06, 5).translate(x, y + 0.26, z), '#8ad0ff');
  };
  const flute = (x, y, z, full = true) => {
    b.bar(V(x, y, z), V(x, y + 0.11, z), 0.008, '#dfe9e6').add(new THREE.CircleGeometry(0.034, 5).rotateX(-Math.PI / 2).translate(x, y + 0.005, z), '#dfe9e6');
    if (full) b.add(new THREE.ConeGeometry(0.034, 0.12, 4).rotateX(Math.PI).translate(x, y + 0.15, z), '#b6e04a');
    b.add(new THREE.CylinderGeometry(0.036, 0.03, 0.05, 4, 1, true).translate(x, y + 0.235, z), '#dfe9e6');
  };
  // paper triangles and hearts on a string
  const bunting = (p, q, n, sag, size = 0.34) => {
    const at = (t) => p.clone().lerp(q, t).add(V(0, -sag * Math.sin(t * Math.PI), 0));
    const turn = Math.atan2(-(q.z - p.z), q.x - p.x);
    for (let k = 0; k < n; k++) {
      b.bar(at(k / n), at((k + 1) / n), 0.012, '#c9c3b8');
      if (rnd() < 0.08) continue;
      const geo = k % 3 === 1 ? heart(size * 0.52).translate(0, -size * 0.6, 0) : new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-size / 2, 0), new THREE.Vector2(size / 2, 0), new THREE.Vector2(0, -size * 1.2)]));
      const o = at((k + 0.5) / n);
      b.add(geo.rotateZ((rnd() - 0.5) * 0.3).rotateY(turn).translate(o.x, o.y, o.z), k % 3 === 1 ? RED : PINKS[k % 3]);
    }
  };
  const balloon = (x, y, z, r, color, string = 0.9) => {
    b.add(new THREE.SphereGeometry(r, 7, 4).scale(1, 1.2, 1).translate(x, y, z), color).add(new THREE.ConeGeometry(r * 0.16, r * 0.2, 4).translate(x, y - r * 1.25, z), color);
    b.bar(V(x, y - r * 1.3, z), V(x + (rnd() - 0.5) * 0.2, y - r * 1.3 - string, z + (rnd() - 0.5) * 0.2), 0.006, '#cfc8ba');
  };

  return { b, bow, flowers, candle, flute, bunting, balloon, heart };
}

// b: shaded like everything else; lit: glows by itself; flat: lies on the floor; top: the ceiling
// part(n): what table n's to be made of (CHEM.benches): they come and go (tables.js)
export function layTheBar({ b: bits, lit: lights, flat, root, part }) {
  let lit = lights;
  const all = trimmings(bits, lit);
  const { flute, bunting, balloon } = all;
  let { b, bow, flowers, candle } = all;
  const room = bits;
  seed = 9;
  const top = WARD.top;
  const K = CHEM;

  const tint = (x) => (sideOf(x) ? BLUES : PINKS);
  const [WOOD, DARK, BRASS] = ['#6b3a22', '#4a2818', '#d9a441'];
  // (one flat piece, not a box: there are hundreds. face: 1 or -1, along z)
  const pane = (x0, x1, y0, y1, z, color) => bits.add(new THREE.PlaneGeometry(x1 - x0, y1 - y0).translate((x0 + x1) / 2, (y0 + y1) / 2, z), color);
  const CHEMICALS = ['#4aa8ff', '#ff5fa8', '#ffc93a', '#a6e034', '#b070ff', '#ff7a3a'];
  // a cocktail: whatever colour it is, with something on the rim
  const cocktail = (x, y, z, n) => {
    b.add(new THREE.CircleGeometry(0.05, 6).rotateX(-Math.PI / 2).translate(x, y + 0.008, z), '#dfe9e6').bar(V(x, y, z), V(x, y + 0.13, z), 0.009, '#dfe9e6');
    b.add(new THREE.ConeGeometry(0.085, 0.1, 6).rotateX(Math.PI).translate(x, y + 0.18, z), CHEMICALS[n % 6]).add(new THREE.CylinderGeometry(0.1, 0.085, 0.022, 6, 1, true).translate(x, y + 0.24, z), '#e8f4f0');
    if (n % 3 === 0) b.add(new THREE.ConeGeometry(0.07, 0.04, 6, 1, true).rotateZ(0.5).translate(x - 0.05, y + 0.31, z), n % 2 ? '#e88aa4' : '#f0d060').bar(V(x + 0.03, y + 0.18, z), V(x - 0.05, y + 0.32, z), 0.005, '#c9a56a');
    else if (n % 3 === 1) b.add(new THREE.CircleGeometry(0.045, 7).translate(x + 0.09, y + 0.24, z), '#e8d84a');
  };
  // a bottle off the lab's shelves, with the sign on it for what's in there (hazard.js). both: you can see the back of it too
  const inRoom = new Hazards();
  let signs = inRoom;
  const bottle = (x, y, z, n, s = 1, face = 1, both = false) => {
    const h = (0.24 + 0.06 * (n % 3)) * s;
    const color = ['#6a3a18', '#2f5a48', '#3a5a86', '#7a2f4a'][n % 4];
    b.add(new THREE.CylinderGeometry(0.09 * s, 0.09 * s, h, 6, 1, true).translate(x, y + h / 2, z), color).add(new THREE.ConeGeometry(0.09 * s, 0.17 * s, 6, 1, true).translate(x, y + h + 0.085 * s, z), color).add(new THREE.CylinderGeometry(0.032 * s, 0.032 * s, 0.05 * s, 5).translate(x, y + h + 0.115 * s, z), BRASS);
    for (const f of both ? [face, -face] : [face]) signs.add(x, y + h * 0.5, z + f * 0.094 * s, 0.125 * s, f);
  };
  // --- the benches, laid like the top table: cloths to the floor, her colours one side of the room and his the other ---
  {
    const [x0, x1, z] = K.benches[0];
    const d = K.bench.deep / 2;
    // --- the bar: dark wood and brass, all the way across, and him behind it ---
    for (let x = x0 - 0.1; x < x1; x += 2.4) b.box(x, Math.min(x + 2.4, x1 + 0.1), UP + 0.96, UP + 1.05, z - d - 0.12, z + d + 0.16, WOOD);
    for (const s of [-1, 1]) {
      const f = z + s * (d + 0.05);
      b.box(x0 - 0.02, x1 + 0.02, UP, UP + 0.96, f - 0.02, f + 0.02, DARK);
      for (let x = x0 + 0.15; x < x1 - 0.6; x += 1.1) b.box(x, x + 0.92, UP + 0.2, UP + 0.84, f + s * 0.02 - 0.015, f + s * 0.02 + 0.015, '#8a4e2c').box(x + 0.1, x + 0.82, UP + 0.29, UP + 0.75, f + s * 0.04 - 0.012, f + s * 0.04 + 0.012, WOOD);
      b.bar(V(x0, UP + 0.16, f + s * 0.17), V(x1, UP + 0.16, f + s * 0.17), 0.028, BRASS).bar(V(x0 - 0.1, UP + 1.0, z + s * (d + 0.17)), V(x1 + 0.1, UP + 1.0, z + s * (d + 0.17)), 0.024, BRASS);
      for (let x = x0 + 0.6; x < x1; x += 2.2) b.bar(V(x, UP + 0.16, f), V(x, UP + 0.16, f + s * 0.17), 0.018, BRASS);
    }
    for (const e of [x0 - 0.04, x1 + 0.04]) b.box(e - 0.03, e + 0.03, UP, UP + 0.96, z - d - 0.05, z + d + 0.05, DARK);
    // stools, tucked up to it
    for (let x = x0 + 1.1; x < x1; x += 1.98) {
      const sz = z + d + 0.42;
      b.add(new THREE.CylinderGeometry(0.19, 0.17, 0.1, 10).translate(x, UP + 0.74, sz), sideOf(x) ? HIS : HER).add(new THREE.CylinderGeometry(0.2, 0.2, 0.025, 10).translate(x, UP + 0.68, sz), BRASS).bar(V(x, UP + 0.04, sz), V(x, UP + 0.68, sz), 0.03, '#a8b2b4').add(new THREE.CylinderGeometry(0.17, 0.2, 0.04, 10).translate(x, UP + 0.02, sz), '#8a9596').add(new THREE.TorusGeometry(0.13, 0.013, 4, 10).rotateX(Math.PI / 2).translate(x, UP + 0.28, sz), BRASS);
    }
    // drinks lined up, and a bunch of flowers now and then
    for (let x = x0 + 0.5, n = 0; x < x1 - 0.3; x += 0.42, n++) cocktail(x, UP + 1.05, z + d - 0.02 - 0.12 * (n % 2), n);
    // over it, a rack: bottles stood on top, glasses hanging underneath. (You throw between that and the bar)
    const ry = UP + 2.42;
    b.box(x0 + 0.4, x1 - 0.4, ry - 0.05, ry, z - 0.3, z + 0.3, WOOD).bar(V(x0 + 0.4, ry, z + 0.3), V(x1 - 0.4, ry, z + 0.3), 0.02, BRASS);
    for (let x = x0 + 0.8; x < x1; x += 3.03) b.bar(V(x, ry, z), V(x, top - 0.1, z), 0.022, BRASS);
    for (let x = x0 + 0.65, n = 0; x < x1 - 0.6; x += 0.27, n++) {
      if (Math.abs(x - GLASS) > 2.2) bottle(x, ry, z + 0.13, n * 7 + 3, 1.25, 1, true);
      if (n % 2 && (x < GLASS - 1.2 || x > GLASS + 1.2) && Math.abs(x - 19) > 1.6) b.add(new THREE.ConeGeometry(0.07, 0.09, 6, 1, true).translate(x, ry - 0.2, z), '#dfeeea').bar(V(x, ry - 0.05, z), V(x, ry - 0.16, z), 0.007, '#dfeeea');
    }
    // the sign: pink neon, and a green one of what they all end up drinking
    const sign = picture(256, 64, (g) => {
      g.fillStyle = '#1a0e16';
      g.fillRect(0, 0, 256, 64);
      g.font = '700 46px "Rajdhani", "Arial Narrow", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      for (const [w, c] of [[9, '#7a1a4a'], [5, '#ff3f94'], [1.6, '#ffe0f0']]) {
        g.lineWidth = w;
        g.lineJoin = 'round';
        g.strokeStyle = c;
        g.strokeText('OPEN BAR', 112, 34);
      }
      for (const [w, c] of [[8, '#2a5a14'], [4, '#9dff3a'], [1.4, '#f0ffd8']]) {
        g.lineWidth = w;
        g.strokeStyle = c;
        g.beginPath();
        for (const [k, [x, y]] of [[0, 212], [0, 244], [0, 228], [0, 212]].map(([, x], n) => [n, [x, n === 2 ? 34 : 14]])) g[k ? 'lineTo' : 'moveTo'](x, y);
        g.moveTo(228, 34);
        g.lineTo(228, 52);
        g.moveTo(218, 52);
        g.lineTo(238, 52);
        g.stroke();
      }
    });
    const neon = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.05), new THREE.MeshBasicMaterial({ map: sign, fog: false }));
    neon.position.set(GLASS, UP + 2.72, z + 0.42);
    root.add(neon);
    b.box(GLASS - 2.16, GLASS + 2.16, UP + 2.15, UP + 3.29, z + 0.3, z + 0.4, '#2a1a22');
  }
  for (const [n, [x0, x1, z]] of K.benches.entries()) {
    if (!n) continue;
    const table = part(n);
    ({ b: bits, lit } = table);
    signs = new Hazards();
    ({ b, bow, flowers, candle } = trimmings(bits, lit));
    const d = K.bench.deep / 2;
    const y = UP + 1.03; // (well clear of the bench's own top: a hair above it, the two flickered through each other)
    for (let x = x0 - 0.06; x < x1; x += 2.5) b.box(x, Math.min(x + 2.5, x1 + 0.06), y - 0.09, y, z - d - 0.05, z + d + 0.05, CLOTH[0]);
    for (let x = x0 - 0.06; x < x1; x += 0.42) for (const s of [-1, 1]) {
      const f = z + s * (d + 0.075 + 0.03 * Math.sin(x * 7.5));
      const w = Math.min(0.42, x1 + 0.06 - x);
      pane(x, x + w, UP + 0.05 + 0.09 * rnd(), y - 0.012, f, CLOTH[Math.round(x * 2.4) % 3 === 0 ? 1 : rnd() < 0.5 ? 0 : 2]);
      // (and a deep band of colour over the top of it)
      const g = f + s * 0.025;
      pane(x, x + w, y - 0.3 - 0.05 * Math.sin(x * 3.1), y - 0.01, g, sideOf(x) ? HIS : HER);
    }
    for (const e of [x0 - 0.09, x1 + 0.09]) {
      b.box(e - 0.015, e + 0.015, UP + 0.05, y - 0.012, z - d - 0.08, z + d + 0.08, CLOTH[2]).box(e - 0.03, e + 0.03, y - 0.32, y - 0.01, z - d - 0.09, z + d + 0.09, sideOf(e) ? HIS : HER);
      if (e > K.x0 + 0.5 && e < K.x1 - 0.5) {
        bow(e + (e < (x0 + x1) / 2 ? -0.06 : 0.06), y - 0.34, z, 0.36, e < (x0 + x1) / 2 ? -Math.PI / 2 : Math.PI / 2, '#f4efe6');
        flowers(e + (e < (x0 + x1) / 2 ? 0.4 : -0.4), y, z, 2.3);
      }
    }
    for (const s of [-1, 1]) for (let x = x0 + 1.2; x + 0.6 < x1; x += 2.4) bow(x, y - 0.3, z + s * (d + 0.15), 0.27, s > 0 ? 0 : Math.PI, '#f4efe6');
    // a glass at every place, poured already; a candle and flowers between
    for (let x = x0 + 0.5, n = 0; x < x1 - 0.3; x += 0.75, n++) for (const s of [-1, 1]) {
      if (n % 4 === 2) candle(x, y, z + s * 0.5);
      else if (n % 2) cocktail(x, y, z + s * 0.5, n + (s > 0 ? 2 : 0));
      else bottle(x, y, z + s * 0.42, n * 5 + (s > 0 ? 1 : 0), 1, s);
    }
    for (let x = x0 + 1.4; x < x1; x += 3.1) flowers(x, UP + K.bench.h, z, 1.7);
    for (let x = x0 + 0.2, n = 0; x < x1 - 0.1; x += 0.42, n++) lit.add(new THREE.OctahedronGeometry(0.026, 0).translate(x, UP + K.bench.h - 0.06 - 0.03 * Math.sin(n * 1.3), z + 0.24), n % 3 ? '#ffe2a0' : sideOf(x) ? '#a8d0ff' : '#ff9ab8');
    table.g.add(signs.mesh());
  }
  // (and back to the room)
  [bits, lit, signs] = [room, lights, inRoom];
  ({ b, bow, flowers, candle } = all);

  // --- the ceiling: a marquee. It all comes down to the still, and past that it goes across in long loops ---
  const S0 = K.stand;
  const cloth = (p, q, wide0, wide1, sag, color, n = 8) => {
    const across = V(-(q.z - p.z), 0, q.x - p.x).normalize();
    const at = (t) => p.clone().lerp(q, t).add(V(0, -sag * Math.sin(t * Math.PI), 0));
    for (let k = 0; k < n; k++) {
      const [o, e] = [at(k / n), at((k + 1) / n)];
      const [w, u] = [wide0 + ((wide1 - wide0) * k) / n, wide0 + ((wide1 - wide0) * (k + 1)) / n].map((v) => across.clone().multiplyScalar(v / 2));
      const g = new THREE.BufferGeometry();
      const pts = [o.clone().sub(w), e.clone().sub(u), o.clone().add(w), o.clone().add(w), e.clone().sub(u), e.clone().add(u)];
      g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flatMap((v) => [v.x, v.y, v.z]), 3));
      bits.add(g, color);
    }
  };
  for (let k = 0; k < 20; k++) {
    const a = ((k + 0.5) / 20) * Math.PI * 2;
    const [dx, dz] = [Math.sin(a), Math.cos(a)];
    // (out to the walls, or as far as the first bench)
    const far = Math.min(dx > 0 ? (K.x1 - 0.1 - S0.x) / dx : dx < 0 ? (K.x0 + 0.1 - S0.x) / dx : 99, dz > 0 ? (K.z1 - 0.2 - S0.z) / dz : (-195.2 - S0.z) / dz);
    cloth(V(S0.x + dx * 0.4, top - 0.42 - 0.02 * (k % 2), S0.z + dz * 0.4), V(S0.x + dx * far, top - 0.08 - 0.05 * (k % 2), S0.z + dz * far), 0.16, far * 0.37, 0.14, k % 2 ? '#f3ece0' : dx < 0 ? '#e7a9b8' : '#a9bfdc', 6);
  }
  for (let z = -195.9, n = 0; z > K.z0 + 0.4; z -= 1.28, n++) for (const [x0, x1] of [[K.x0, 6.4], [6.4, GLASS], [GLASS, 20.6], [20.6, K.x1]]) cloth(V(x0, top - 0.05 - 0.05 * (n % 2), z), V(x1, top - 0.05 - 0.05 * (n % 2), z), 1.42, 1.42, 0.3, n % 2 ? '#efe6d8' : sideOf(x0 + 1) ? '#a9bfdc' : '#e7a9b8');

  // chandeliers: a ring of test tubes and Bunsen burners, all lit
  const chandelier = (x, z) => {
    const y = top - 0.72;
    b.bar(V(x, top - 0.1, z), V(x, y, z), 0.02, '#b08a45').add(new THREE.TorusGeometry(0.62, 0.035, 5, 14).rotateX(Math.PI / 2).translate(x, y, z), '#b08a45').add(new THREE.TorusGeometry(0.3, 0.025, 4, 10).rotateX(Math.PI / 2).translate(x, y + 0.12, z), '#b08a45');
    for (let k = 0; k < 10; k++) {
      const [px, pz] = [x + 0.62 * Math.cos(k * 0.628), z + 0.62 * Math.sin(k * 0.628)];
      if (k % 2) lit.add(new THREE.ConeGeometry(0.035, 0.16, 5).translate(px, y + 0.14, pz), '#ffd88a');
      else lit.add(new THREE.CylinderGeometry(0.026, 0.02, 0.2, 5).translate(px, y - 0.12, pz), sideOf(x) ? '#8fc0ff' : '#ff9ab8');
      if (k % 2) b.bar(V(px, y, pz), V(x, y + 0.42, z), 0.008, '#c9b27a');
    }
  };
  for (const z of K.bands) for (const x of [6.4, 20.6]) chandelier(x, z);
  // bunting, only where you look down the room at it
  for (const z of [-195.5, -203.7, -211.9, -220.1]) bunting(V(K.x0 + 0.2, top - 0.42, z), V(K.x1 - 0.2, top - 0.42, z), 36, 0.12, 0.4);

  // --- the table for the toast: a tower of flasks, filled from the top, a cake under a bell jar, and somebody to serve it ---
  const T = { x0: 3.2, x1: 8.2, z0: -188.2, z1: -186.6, y: UP + 0.8 };
  b.box(T.x0, T.x1, T.y - 0.03, T.y, T.z0, T.z1, CLOTH[2]);
  for (let x = T.x0; x < T.x1 - 0.01; x += 0.4) for (const z of [T.z0, T.z1]) b.box(x, x + 0.4, UP + 0.12 + 0.08 * rnd(), T.y, z - 0.012, z + 0.012 + 0.012 * Math.sin(x * 9), CLOTH[Math.floor(rnd() * 3)]);
  for (const x of [T.x0, T.x1]) b.box(x - 0.012, x + 0.012, UP + 0.14, T.y, T.z0, T.z1, CLOTH[0]);
  for (let x = T.x0 + 0.5; x < T.x1; x += 1) bow(x, T.y - 0.12, T.z0 - 0.04, 0.17, Math.PI);
  for (let l = 0; l < 5; l++) for (let i = 0; i < 5 - l; i++) for (let j = 0; j < 5 - l; j++) {
    const [x, y, z] = [4.6 + (i + l / 2) * 0.23, T.y + l * 0.25, -187.85 + (j + l / 2) * 0.23];
    b.add(new THREE.CylinderGeometry(0.05, 0.105, 0.13, 6, 1, true).translate(x, y + 0.065, z), l > 1 || (i + j) % 3 ? '#a6d934' : '#d8c25a').add(new THREE.CylinderGeometry(0.03, 0.05, 0.11, 5, 1, true).translate(x, y + 0.185, z), '#cfe9df');
  }
  for (const [l, r] of [[0, 0.4], [1, 0.29], [2, 0.18]]) {
    b.add(new THREE.CylinderGeometry(r, r, 0.2, 12).translate(7.3, T.y + 0.13 + l * 0.2, -187.4), '#efe6da').add(new THREE.TorusGeometry(r, 0.02, 4, 14).rotateX(Math.PI / 2).translate(7.3, T.y + 0.05 + l * 0.2, -187.4), PINKS[l % 2 ? 0 : 3]);
    for (let k = 0; k < 5; k++) b.add(new THREE.OctahedronGeometry(0.03, 0).translate(7.3 + r * Math.cos(k * 1.26 + l), T.y + 0.24 + l * 0.2, -187.4 + r * Math.sin(k * 1.26 + l)), PINKS[k % 4]);
  }
  // the skeleton off the biology shelf, in a hat and a bow tie, with a tray
  {
    const [x, z, y] = [9.15, -187.5, UP];
    const bone = '#d8cfb4';
    const c = (p, q, r = 0.025) => b.bar(V(x + p[0], y + p[1], z + p[2]), V(x + q[0], y + q[1], z + q[2]), r, bone);
    for (const e of [-1, 1]) {
      c([e * 0.1, 0.95, 0], [e * 0.13, 0.5, -0.03], 0.03);
      c([e * 0.13, 0.5, -0.03], [e * 0.12, 0.06, 0.02]);
      b.box(x + e * 0.12 - 0.04, x + e * 0.12 + 0.04, y, y + 0.06, z - 0.16, z + 0.05, bone);
      c([e * 0.2, 1.42, 0], [e * 0.3, 1.14, -0.05]);
      c([e * 0.3, 1.14, -0.05], [e * 0.2, 1.16, -0.36], 0.02);
    }
    c([0, 0.95, 0], [0, 1.52, 0], 0.03);
    c([-0.2, 1.42, 0], [0.2, 1.42, 0]);
    b.box(x - 0.13, x + 0.13, y + 0.9, y + 1, z - 0.06, z + 0.06, bone);
    for (let k = 0; k < 5; k++) b.add(new THREE.TorusGeometry(0.15 - 0.008 * k, 0.014, 4, 10).rotateX(Math.PI / 2).scale(1, 1, 0.7).translate(x, y + 1.36 - k * 0.075, z), bone);
    b.add(new THREE.SphereGeometry(0.115, 8, 6).scale(0.9, 1.1, 1).translate(x, y + 1.68, z), bone).box(x - 0.06, x + 0.06, y + 1.53, y + 1.6, z - 0.12, z, bone);
    for (const e of [-1, 1]) b.add(new THREE.SphereGeometry(0.03, 5, 4).translate(x + e * 0.045, y + 1.69, z - 0.1), '#14100e');
    b.add(new THREE.CylinderGeometry(0.17, 0.17, 0.02, 10).translate(x, y + 1.78, z), '#17181c').add(new THREE.CylinderGeometry(0.11, 0.115, 0.22, 10).translate(x, y + 1.89, z), '#17181c').add(new THREE.CylinderGeometry(0.117, 0.117, 0.04, 10).translate(x, y + 1.81, z), RED);
    bow(x, y + 1.47, z - 0.08, 0.12, Math.PI);
    b.add(new THREE.CylinderGeometry(0.27, 0.27, 0.02, 12).translate(x, y + 1.19, z - 0.42), '#aab4b2');
    for (let k = 0; k < 5; k++) flute(x + 0.16 * Math.cos(k * 1.26), y + 1.2, z - 0.42 + 0.16 * Math.sin(k * 1.26));
  }

  // --- where it's mixed: a round bar of its own, and over it a cocktail shaker as big as you are, with a copper heart to drip through ---
  const S = K.stand;
  b.add(new THREE.CylinderGeometry(0.78, 0.78, 0.07, 20).translate(S.x, UP + 0.92, S.z), WOOD).add(new THREE.TorusGeometry(0.79, 0.03, 5, 22).rotateX(Math.PI / 2).translate(S.x, UP + 0.92, S.z), BRASS);
  b.add(new THREE.CylinderGeometry(0.62, 0.66, 0.88, 12).translate(S.x, UP + 0.44, S.z), DARK).add(new THREE.TorusGeometry(0.72, 0.026, 5, 20).rotateX(Math.PI / 2).translate(S.x, UP + 0.16, S.z), BRASS);
  for (let k = 0; k < 12; k++) {
    const a = ((k + 0.5) / 12) * Math.PI * 2;
    b.add(new THREE.BoxGeometry(0.25, 0.58, 0.03).rotateY(a).translate(S.x + Math.sin(a) * 0.64, UP + 0.5, S.z + Math.cos(a) * 0.64), Math.sin(a) < 0 ? HER : HIS);
  }
  for (let k = 0; k < 7; k++) {
    const a = 0.5 + k * 0.9;
    if (k % 2) bottle(S.x + 0.6 * Math.sin(a), UP + 0.955, S.z + 0.6 * Math.cos(a), k * 3, 0.85, Math.cos(a) > 0 ? 1 : -1);
    else cocktail(S.x + 0.58 * Math.sin(a), UP + 0.955, S.z + 0.58 * Math.cos(a), k + 1);
  }
  const shaker = [[0.2, 0.3, 0.3, 2.72, '#c4ccd0'], [0.3, 0.34, 0.06, 2.9, '#8f9a9e'], [0.36, 0.3, 0.42, 3.13, '#d4dcde']];
  for (const [r0, r1, h, y, c] of shaker) b.add(new THREE.CylinderGeometry(r1, r0, h, 12).translate(S.x, UP + y, S.z), c);
  b.add(new THREE.CylinderGeometry(0.11, 0.09, 0.12, 9).translate(S.x, UP + 2.53, S.z), '#8f9a9e');
  for (const turn of [0, Math.PI / 2]) {
    const pts = Array.from({ length: 29 }, (_, k) => {
      const t = (k / 28) * Math.PI * 2;
      const [u, v] = [0.62 * Math.sin(t) ** 3, 0.04 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))];
      return V(S.x + u * Math.cos(turn), UP + 2.32 + v, S.z + u * Math.sin(turn));
    });
    for (let k = 0; k < 28; k++) bits.bar(pts[k], pts[k + 1], 0.045, turn ? '#c07a3c' : '#d88c48');
  }
  for (const [dx, dz, c] of [[-2.6, -1.4, 0], [2.6, -1.3, 1], [-2.9, 1.2, 0], [2.9, 1.3, 1]]) for (let k = 0; k < 3; k++) balloon(S.x + dx + 0.28 * (k - 1), UP + 2.35 + 0.22 * (k % 2), S.z + dz + 0.1 * k, 0.21, (c ? BLUES : PINKS)[k], 1.2);

  // --- the first customers: the rats' own table, their cage burst from inside, a shot each; and a drinks trolley it's been spilt on ---
  {
    const [cx, cz, y] = [22.2, -186.9, UP + 0.78];
    b.box(cx - 1.6, cx + 1.6, y - 0.06, y, cz - 0.62, cz + 0.62, CLOTH[2]);
    for (let x = cx - 1.6; x < cx + 1.59; x += 0.4) b.box(x, x + 0.4, UP + 0.05, y - 0.02, cz - 0.64, cz - 0.61 - 0.02 * Math.sin(x * 8), CLOTH[Math.floor(rnd() * 3)]);
    for (const e of [-1.6, 1.6]) b.box(cx + e - 0.015, cx + e + 0.015, UP + 0.05, y - 0.02, cz - 0.62, cz + 0.62, CLOTH[0]);
    for (const e of [-1, 0, 1]) bow(cx + e * 1.1, y - 0.14, cz - 0.68, 0.22, Math.PI, HIS);
    const [x0, x1, z0, z1, h] = [cx - 0.75, cx + 0.75, cz - 0.4, cz + 0.45, 0.85];
    b.box(x0, x1, y, y + 0.05, z0, z1, '#59666b');
    for (let x = x0; x <= x1 + 0.01; x += 0.125) {
      const out = Math.max(0, 1 - Math.abs(x - cx) / 0.42); // (bent outwards, from the inside)
      b.bar(V(x, y + 0.05, z1), V(x, y + h, z1), 0.012, '#a8b2b4');
      b.bar(V(x, y + 0.05, z0), V(x + (x - cx) * out * 0.9, y + 0.05 + (h - 0.05) * (1 - 0.45 * out), z0 - 0.42 * out), 0.012, '#a8b2b4');
    }
    for (const x of [x0, x1]) for (let z = z0; z <= z1; z += 0.142) b.bar(V(x, y + 0.05, z), V(x, y + h, z), 0.012, '#a8b2b4');
    for (const z of [z0, z1]) b.bar(V(x0, y + h, z), V(x1, y + h, z), 0.02, '#8a9596');
    for (const x of [x0, x1]) b.bar(V(x, y + h, z0), V(x, y + h, z1), 0.02, '#8a9596');
    bow(cx, y + h + 0.06, z0, 0.3, Math.PI);
    // (little shot glasses, and tufts of fur)
    for (let k = 0; k < 9; k++) {
      const [x, z] = [cx - 1.4 + (k % 5) * 0.16 + (k > 4 ? 2.2 : 0), cz - 0.4 + 0.2 * (k % 3)];
      b.add(new THREE.CylinderGeometry(0.04, 0.03, 0.08, 6, 1, true).translate(x, y + 0.04, z), '#dfeeea');
      if (k % 2) b.add(new THREE.CircleGeometry(0.036, 6).rotateX(-Math.PI / 2).translate(x, y + 0.072, z), '#a6e034');
    }
    for (let k = 0; k < 16; k++) b.add(new THREE.TetrahedronGeometry(0.04 + 0.04 * rnd(), 0).translate(cx + (rnd() - 0.5) * 1.2, y + 0.07, cz - 0.5 + rnd() * 0.6), k % 3 ? '#e8e0dc' : '#d8a8a4');
  }
  {
    // the trolley: half of it's still a trolley
    const [x, z] = [18.7, -186.8];
    const steel = '#a8b2b4';
    for (const [h, l] of [[0.85, 0.1], [0.32, 0.35]]) {
      b.box(x - 0.6, x + l, UP + h, UP + h + 0.05, z - 0.36, z + 0.36, steel);
      for (let k = 0; k < 7; k++) b.box(x + l + k * 0.07, x + l + 0.07 + k * 0.07, UP + h - 0.012 * k * k - 0.06 * rnd(), UP + h + 0.05 - 0.012 * k * k, z - 0.36 + 0.03 * k, z + 0.36 - 0.03 * k, k > 3 ? '#c6f55a' : '#b9cf9a');
    }
    for (const [e, f] of [[-0.56, -0.32], [-0.56, 0.32]]) b.bar(V(x + e, UP + 0.05, z + f), V(x + e, UP + 1.15, z + f), 0.025, steel);
    b.bar(V(x - 0.56, UP + 1.15, z - 0.32), V(x - 0.56, UP + 1.15, z + 0.32), 0.025, steel);
    for (const f of [-0.32, 0.32]) b.bar(V(x + 0.1, UP + 0.85, z + f), V(x + 0.22, UP + 0.42, z + f), 0.022, steel).bar(V(x + 0.22, UP + 0.42, z + f), V(x + 0.62, UP + 0.05, z + f * 1.5), 0.02, '#c6f55a');
    for (const [e, f, n] of [[-0.42, -0.2, 1], [-0.4, 0.12, 6], [-0.22, -0.05, 3]]) bottle(x + e, UP + 0.9, z + f, n, 1.1, -1);
    cocktail(x - 0.02, UP + 0.9, z - 0.15, 3);
  }
  // where it's been spilt: straight through the tiles, with a bright edge
  for (const [x, z, r] of [[19.3, -186.9, 0.62], [17.2, -187.2, 0.3], [8.2, -192.7, 0.5], [21.4, -191.7, 0.42], [2, -200.3, 0.5], [24.8, -205.9, 0.55], [13.2, -209.3, 0.5], [6, -215.9, 0.45], [16.4, -222.7, 0.5]]) {
    const ragged = (q, seedy) => {
      const s = new THREE.Shape();
      for (let k = 0; k < 15; k++) {
        const w = q * (0.8 + 0.35 * Math.abs(Math.sin(k * 2.3 + seedy)));
        s[k ? 'lineTo' : 'moveTo'](Math.cos(k * 0.4189) * w, Math.sin(k * 0.4189) * w);
      }
      return new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2);
    };
    flat.add(ragged(r * 1.25, x).translate(x, UP + 0.05, z), '#7fd42a').add(ragged(r * 1.08, x).translate(x, UP + 0.062, z), '#31421a').add(ragged(r * 0.9, x).translate(x, UP + 0.074, z), '#0a0d08');
  }

  // --- the walls: curtains from the ceiling down, hers one side and his the other, and both sides' families in frames ---
  for (const [x, s] of [[K.x0 + 0.05, 1], [K.x1 - 0.05, -1]]) for (const z of [-193.9, -203.1, -211.3, -219.7]) for (const e of [-1, 1]) for (let k = 0; k < 5; k++) {
    const pz = z + e * (1.95 + k * 0.2);
    const deep = 0.05 + 0.07 * (k % 2);
    b.box(x + s * deep - 0.015, x + s * deep + 0.015, UP + 0.06, top - 0.06, pz - 0.11, pz + 0.11, s > 0 ? (k % 2 ? '#c8687e' : '#e7a9b8') : k % 2 ? '#5f7fae' : '#a9bfdc');
  }

  // --- the way out: an arch of flowers, with the balloons he had left ---
  for (let k = 0; k < 84; k++) {
    const t = k / 83;
    const [x, y] = t < 0.34 ? [K.door - 1.75, UP + 3.2 * (t / 0.34)] : t > 0.66 ? [K.door + 1.75, UP + 3.2 * ((1 - t) / 0.34)] : [K.door - 1.75 + 3.5 * ((t - 0.34) / 0.32), UP + 3.25];
    b.add(new THREE.OctahedronGeometry(0.09 + 0.08 * rnd(), 0).translate(x + (rnd() - 0.5) * 0.24, y + (rnd() - 0.5) * 0.16, K.z0 + 0.12 + rnd() * 0.12), k % 5 === 4 ? '#4d6a35' : rnd() < 0.12 ? '#8a6a45' : tint(x)[k % 4]);
  }
  for (let k = 0; k < 16; k++) balloon(K.door + (k % 2 ? 1 : -1) * (2.3 + 0.9 * rnd()), UP + 1.5 + 1.6 * rnd(), K.z0 + 0.4 + 0.3 * rnd(), 0.17 + 0.07 * rnd(), (k % 2 ? BLUES : PINKS)[k % 4], 0.8);
  bow(K.door, UP + 3.3, K.z0 + 0.3, 0.5);

  // --- the walls: hearts, in red paint, over the tiles; bows on the cupboards; balloons that got away ---
  for (const [x, s] of [[K.x0 + 0.02, 1], [K.x1 - 0.02, -1]]) for (const z of [-189.3, -198.9, -207.3, -215.3, -223.9]) {
    bow(x + s * 0.55, UP + 1.55, z, 0.34, (s * Math.PI) / 2);
    for (let k = 0; k < 3; k++) b.add(heart(0.18 + 0.2 * rnd()).rotateZ((rnd() - 0.5) * 0.5).rotateY((s * Math.PI) / 2).translate(x, UP + 0.9 + 1.5 * rnd(), z + 2.4 + k * 1.1 + rnd() * 0.4), RED);
    flowers(x + s * 0.28, UP + 2.08, z - 0.8, 1.3);
    flowers(x + s * 0.28, UP + 2.08, z + 0.8, 1.3);
  }
  for (let k = 0; k < 34; k++) {
    const x = K.x0 + 1 + rnd() * 26;
    balloon(x, top - 0.62 - 0.14 * rnd(), K.z1 - 2 - rnd() * 42, 0.2 + 0.07 * rnd(), tint(x)[k % 4], 0.5 + rnd() * 0.5);
  }

  // --- the floor: her carpet and his, from the still to the door, whichever way round the benches you go. (It's the way to carry it) ---
  const runner = (x0, x1, z0, z1, color) => {
    const [nx, nz] = [Math.max(1, Math.round(x1 - x0)), Math.max(1, Math.round(z1 - z0))];
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) flat.add(new THREE.PlaneGeometry((x1 - x0) / nx, (z1 - z0) / nz).rotateX(-Math.PI / 2).translate(x0 + ((i + 0.5) * (x1 - x0)) / nx, UP + 0.03, z0 + ((j + 0.5) * (z1 - z0)) / nz), color);
  };
  const W = 0.75;
  for (const s of [0, 1]) {
    const color = s ? '#22406e' : '#861f36';
    const go = (u0, u1, z0, z1) => runner(...(s ? [2 * GLASS - u1, 2 * GLASS - u0] : [u0, u1]), z0, z1, color);
    const [B1, B2, B3, B4, B5] = K.bands;
    go(GLASS - W, GLASS, -187.5, K.z1);
    go(1.5 - W, GLASS, B1 - 1.3 - W, B1 - 1.3 + W);
    go(1.5 - W, 1.5 + W, B2 + W, B1 - 1.3 - W);
    go(1.5 - W, GLASS, B2 - W, B2 + W);
    go(GLASS - 2 * W, GLASS, B3 + W, B2 - W);
    go(1.5 - W, GLASS, B3 - W, B3 + W);
    go(1.5 - W, 1.5 + W, B4 + W, B3 - W);
    go(1.5 - W, GLASS, B4 - W, B4 + W);
    go(GLASS - 2 * W, GLASS, K.z0 + 0.1, B4 - W);
    void B5;
  }
  for (let k = 0; k < 560; k++) {
    const near = k % 2;
    const [x, z] = near ? [13.5 + (rnd() - 0.5) * 4, k % 4 === 1 ? K.z0 + rnd() * 12 : K.z1 - rnd() * 9] : [K.x0 + 0.5 + rnd() * 27, K.z1 - 1 - rnd() * 43];
    flat.add(new THREE.PlaneGeometry(0.12, 0.09).rotateX(-Math.PI / 2).rotateY(rnd() * 6).translate(x, UP + 0.045 + rnd() * 0.004, z), tint(x)[k % 3]);
  }

  // --- the two families, in frames. His are all of him. She hasn't got any ---
  const photo = (n) => picture(96, 96, (g) => {
    g.fillStyle = '#2a3a40';
    g.fillRect(0, 0, 96, 96);
    const im = Object.assign(new Image(), { src: `images/quench/${n}.png` });
    im.onload = () => {
      g.drawImage(im, 26, 0, 96, 96, 0, 0, 96, 96);
      g.globalCompositeOperation = 'multiply';
      g.fillStyle = '#f0d8b0';
      g.fillRect(0, 0, 96, 96);
      maps.get(n).needsUpdate = true;
    };
  });
  const maps = new Map();
  const faces = ['ecstatic', 'dreaming', 'laughing', 'lonely', 'pleading', 'sorry'];
  for (const n of faces) maps.set(n, photo(n));
  const prints = new Map(); // each picture → everywhere it's hung
  const blank = picture(8, 8, (g) => ((g.fillStyle = '#cfc4b2'), g.fillRect(0, 0, 8, 8), (g.fillStyle = '#c4b8a4'), g.fillRect(0, 5, 8, 3)));
  for (const [x, s] of [[K.x0 + 0.04, 1], [K.x1 - 0.04, -1]]) for (const z of [-193.9, -203.1, -211.3]) for (let k = 0; k < 5; k++) {
    const [w, h] = [[0.72, 0.8], [0.5, 0.56], [0.5, 0.56], [0.42, 0.42], [0.42, 0.42]][k];
    const [dz, y] = [[0, 1.72], [-0.82, 1.98], [0.82, 1.9], [-0.74, 1.34], [0.76, 1.3]][k];
    b.box(x + s * 0.02 - 0.02, x + s * 0.02 + 0.02, UP + y - h / 2 - 0.05, UP + y + h / 2 + 0.05, z + dz - w / 2 - 0.05, z + dz + w / 2 + 0.05, k % 2 ? '#8a6a35' : '#b08a45');
    const map = s > 0 ? blank : maps.get(faces[(k + Math.round(-z)) % faces.length]);
    if (!prints.has(map)) prints.set(map, []);
    prints.get(map).push(new THREE.PlaneGeometry(w, h).rotateY((s * Math.PI) / 2).translate(x + s * 0.05, UP + y, z + dz));
    if (!k) bow(x + s * 0.08, UP + y + h / 2 + 0.12, z, 0.24, (s * Math.PI) / 2, s > 0 ? HER : HIS);
  }

  for (const [map, geos] of prints) {
    const g = new THREE.BufferGeometry();
    for (const [name, size] of [['position', 3], ['uv', 2]]) g.setAttribute(name, new THREE.Float32BufferAttribute(geos.flatMap((o) => [...o.toNonIndexed().attributes[name].array]), size));
    root.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, color: 0xb8b0a8 })));
  }

  // --- and what's on tonight, on the blackboard, stood on the bar ---
  const map = picture(640, 340, (g) => {
    g.scale(2, 2);
    g.fillStyle = '#22302b';
    g.fillRect(0, 0, 320, 170);
    for (let k = 0; k < 22; k++) {
      g.fillStyle = `rgba(210,225,215,${0.02 + rnd() * 0.05})`;
      g.fillRect(rnd() * 300, rnd() * 160, 30 + rnd() * 90, 3 + rnd() * 9);
    }
    g.textAlign = 'center';
    const write = (text, y, size, color) => {
      g.font = `700 ${size}px "Segoe Print", "Comic Sans MS", "Bradley Hand", cursive, sans-serif`;
      g.fillStyle = color;
      g.fillText(text, 160, y, 300);
    };
    write('Tonight’s drinks', 32, 32, '#f3f0e6');
    write('Something Blue (copper sulphate)', 62, 17, '#8fc8ff');
    write('Blushing Pink (permanganate)', 86, 17, '#ff9ad0');
    write('Lemon Fizz (don’t shake it)', 110, 17, '#ffe27a');
    write('ONE EACH! Tom had two.', 150, 25, '#bfe6a0');
  });
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  const [bx, by, bz] = [19, UP + 1.86, -194.35];
  const board = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.44), new THREE.MeshBasicMaterial({ map }));
  board.position.set(bx, by, bz + 0.05);
  root.add(board);
  b.box(bx - 1.42, bx + 1.42, by - 0.79, by + 0.79, bz, bz + 0.03, '#7a5a38');
  for (const e of [-1, 1]) b.box(bx + e * 1.39 - 0.04, bx + e * 1.39 + 0.04, UP + 1.03, by + 0.79, bz - 0.02, bz + 0.07, '#8a6844');
  root.add(inRoom.mesh());
}
