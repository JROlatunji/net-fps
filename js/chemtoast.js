// The wedding in the chemistry lab (chemlab.js draws it with the rest; the Groom: “I like the science lab layout but there's a total
// lack of wedding theme in this room”). It's where the toast is: Dr Quench has laid the benches like the top table, out of what
// was in a laboratory. Sheets for tablecloths, flowers in beakers, Bunsen burners for candles, and a champagne tower made of flasks.
//
// None of it's solid, and none of it's anywhere you walk but what's flat on the floor.

import * as THREE from 'three';
import { CHEM, UP, WARD } from './level2.js';
import { picture } from './lab.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const CLOTH = ['#e9e2d4', '#ddd4c4', '#f0eadf'];
const PINKS = ['#e88aa4', '#f0b8c6', '#f4efe6', '#c8324e'];
const RED = '#a3202c';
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

// What he's got to decorate with (the reactor hall's done with it too: bridehall.js). bits: shaded like everything else; lit: glows by itself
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
export function layTheToast({ b: bits, lit, flat, root }) {
  const { b, bow, flowers, candle, flute, bunting, balloon } = trimmings(bits, lit);
  seed = 9;
  const top = WARD.top;
  const K = CHEM;

  // --- the benches, laid like the top table ---
  for (const [x0, x1, z] of K.benches) {
    const d = K.bench.deep / 2;
    const y = UP + 1.03; // (well clear of the bench's own top: a hair above it, the two flickered through each other)
    // a sheet over it, all in one, hanging down both sides in folds, and gone at the hem
    for (let x = x0 - 0.06; x < x1; x += 2.5) b.box(x, Math.min(x + 2.5, x1 + 0.06), y - 0.09, y, z - d - 0.05, z + d + 0.05, CLOTH[0]);
    for (let x = x0 - 0.02; x < x1; x += 0.4) {
      const w = Math.min(0.4, x1 + 0.02 - x);
      for (const s of [-1, 1]) {
        const long = 0.42 + 0.1 * Math.sin(x * 2.2) + 0.12 * rnd();
        const f = z + s * (d + 0.065 + 0.018 * Math.sin(x * 7.8));
        b.box(x, x + w, y - long, y - 0.012, f - 0.012, f + 0.012, rnd() < 0.09 ? '#b9c47a' : CLOTH[Math.round(x * 2.5) % 3 === 0 ? 1 : rnd() < 0.5 ? 0 : 2]);
      }
    }
    // swags of ribbon along it, caught up with bows
    for (const s of [-1, 1]) for (let x = x0 + 0.3; x + 2 < x1; x += 2) {
      const f = z + s * (d + 0.12);
      for (let k = 0; k < 6; k++) {
        const h = (t) => y - 0.1 - 0.2 * Math.sin(t * Math.PI);
        b.bar(V(x + (2 * k) / 6, h(k / 6), f), V(x + (2 * (k + 1)) / 6, h((k + 1) / 6), f), 0.022, '#c8324e');
      }
      bow(x, y - 0.1, f + s * 0.02, 0.17, s > 0 ? 0 : Math.PI);
    }
    // a glass at every place, poured already; a candle and flowers between
    for (let x = x0 + 0.5, n = 0; x < x1 - 0.3; x += 0.75, n++) for (const s of [-1, 1]) {
      if (n % 4 === 2) candle(x, y, z + s * 0.5);
      else flute(x, y, z + s * 0.52, rnd() < 0.8);
    }
    for (let x = x0 + 1.4; x < x1; x += 3.1) flowers(x, UP + K.bench.h, z, 1.15);
    // fairy lights along the shelf
    for (let x = x0 + 0.2, n = 0; x < x1 - 0.1; x += 0.42, n++) lit.add(new THREE.OctahedronGeometry(0.022, 0).translate(x, UP + K.bench.h - 0.06 - 0.03 * Math.sin(n * 1.3), z + 0.24), n % 3 ? '#ffe2a0' : '#ff9ab8');
    bunting(V(x0, top - 0.3, z), V(x1, top - 0.3, z), Math.round((x1 - x0) * 1.5), 0.34, 0.36);
  }
  // and across the ways between them
  bunting(V(K.x0 + 0.2, top - 0.25, -149), V(13.5, top - 0.35, -151), 20, 0.3);
  bunting(V(13.5, top - 0.35, -151), V(K.x1 - 0.2, top - 0.25, -149), 20, 0.3);
  for (const [z0, z1] of [[-159, -162], [-170, -167], [-175.5, -178.5], [-184, -187]]) bunting(V(K.x0 + 0.2, top - 0.25, z0), V(K.x1 - 0.2, top - 0.25, z1), 40, 0.4);

  // --- the table for the toast: a tower of flasks, filled from the top, a cake under a bell jar, and somebody to serve it ---
  const T = { x0: 3.2, x1: 8.2, z0: -149.9, z1: -148.3, y: UP + 0.8 };
  b.box(T.x0, T.x1, T.y - 0.03, T.y, T.z0, T.z1, CLOTH[2]);
  for (let x = T.x0; x < T.x1 - 0.01; x += 0.4) for (const z of [T.z0, T.z1]) b.box(x, x + 0.4, UP + 0.12 + 0.08 * rnd(), T.y, z - 0.012, z + 0.012 + 0.012 * Math.sin(x * 9), CLOTH[Math.floor(rnd() * 3)]);
  for (const x of [T.x0, T.x1]) b.box(x - 0.012, x + 0.012, UP + 0.14, T.y, T.z0, T.z1, CLOTH[0]);
  for (let x = T.x0 + 0.5; x < T.x1; x += 1) bow(x, T.y - 0.12, T.z0 - 0.04, 0.17, Math.PI);
  for (let l = 0; l < 5; l++) for (let i = 0; i < 5 - l; i++) for (let j = 0; j < 5 - l; j++) {
    const [x, y, z] = [4.6 + (i + l / 2) * 0.23, T.y + l * 0.25, -149.55 + (j + l / 2) * 0.23];
    b.add(new THREE.CylinderGeometry(0.05, 0.105, 0.13, 6, 1, true).translate(x, y + 0.065, z), l > 1 || (i + j) % 3 ? '#a6d934' : '#d8c25a').add(new THREE.CylinderGeometry(0.03, 0.05, 0.11, 5, 1, true).translate(x, y + 0.185, z), '#cfe9df');
  }
  for (const [l, r] of [[0, 0.4], [1, 0.29], [2, 0.18]]) {
    b.add(new THREE.CylinderGeometry(r, r, 0.2, 12).translate(7.3, T.y + 0.13 + l * 0.2, -149.1), '#efe6da').add(new THREE.TorusGeometry(r, 0.02, 4, 14).rotateX(Math.PI / 2).translate(7.3, T.y + 0.05 + l * 0.2, -149.1), PINKS[l % 2 ? 0 : 3]);
    for (let k = 0; k < 5; k++) b.add(new THREE.OctahedronGeometry(0.03, 0).translate(7.3 + r * Math.cos(k * 1.26 + l), T.y + 0.24 + l * 0.2, -149.1 + r * Math.sin(k * 1.26 + l)), PINKS[k % 4]);
  }
  // the skeleton off the biology shelf, in a hat and a bow tie, with a tray
  {
    const [x, z, y] = [9.15, -149.2, UP];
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

  // --- the stand: a garland round it, and bows ---
  const S = K.stand;
  for (let k = 0; k < 22; k++) {
    const a = (k / 22) * Math.PI * 2;
    b.add(new THREE.OctahedronGeometry(0.06 + 0.03 * rnd(), 0).translate(S.x + 0.5 * Math.cos(a), UP + 0.88 + 0.02 * Math.sin(k * 3), S.z + 0.5 * Math.sin(a)), k % 4 === 3 ? '#4d6a35' : PINKS[k % 3]);
  }
  for (const [e, f, t] of [[0, -0.5, Math.PI], [0, 0.5, 0], [-0.5, 0, -Math.PI / 2], [0.5, 0, Math.PI / 2]]) bow(S.x + e, UP + 0.68, S.z + f, 0.24, t);
  for (const [dx, dz, c] of [[-1.5, -0.9, 0], [1.5, -0.8, 3], [-1.3, -1.2, 1]]) balloon(S.x + dx, UP + 2.6 + 0.2 * rnd(), S.z + dz, 0.22, PINKS[c], 1);

  // --- the way out: an arch of flowers, with the balloons he had left ---
  for (let k = 0; k < 84; k++) {
    const t = k / 83;
    const [x, y] = t < 0.34 ? [K.door - 1.75, UP + 3.2 * (t / 0.34)] : t > 0.66 ? [K.door + 1.75, UP + 3.2 * ((1 - t) / 0.34)] : [K.door - 1.75 + 3.5 * ((t - 0.34) / 0.32), UP + 3.25];
    b.add(new THREE.OctahedronGeometry(0.09 + 0.08 * rnd(), 0).translate(x + (rnd() - 0.5) * 0.24, y + (rnd() - 0.5) * 0.16, K.z0 + 0.12 + rnd() * 0.12), k % 5 === 4 ? '#4d6a35' : rnd() < 0.12 ? '#8a6a45' : PINKS[k % 4]);
  }
  for (let k = 0; k < 16; k++) balloon(K.door + (k % 2 ? 1 : -1) * (2.3 + 0.9 * rnd()), UP + 1.5 + 1.6 * rnd(), K.z0 + 0.4 + 0.3 * rnd(), 0.17 + 0.07 * rnd(), PINKS[k % 4], 0.8);
  bow(K.door, UP + 3.3, K.z0 + 0.3, 0.5);

  // --- the walls: hearts, in red paint, over the tiles; bows on the cupboards; balloons that got away ---
  for (const [x, s] of [[K.x0 + 0.02, 1], [K.x1 - 0.02, -1]]) for (const z of [-151, -160.6, -169, -177, -185.6]) {
    bow(x + s * 0.55, UP + 1.55, z, 0.34, (s * Math.PI) / 2);
    for (let k = 0; k < 3; k++) b.add(heart(0.18 + 0.2 * rnd()).rotateZ((rnd() - 0.5) * 0.5).rotateY((s * Math.PI) / 2).translate(x, UP + 0.9 + 1.5 * rnd(), z + 2.4 + k * 1.1 + rnd() * 0.4), RED);
    flowers(x + s * 0.28, UP + 2.08, z - 0.8, 1.3);
    flowers(x + s * 0.28, UP + 2.08, z + 0.8, 1.3);
  }
  for (let k = 0; k < 34; k++) balloon(K.x0 + 1 + rnd() * 26, top - 0.36 - 0.12 * rnd(), K.z1 - 2 - rnd() * 42, 0.18 + 0.07 * rnd(), PINKS[k % 4], 0.5 + rnd() * 0.5);

  // --- the floor: a red runner up to the stand, and from the last bench to the door; and petals, thick along it ---
  const runner = (x0, x1, z0, z1) => {
    const [nx, nz] = [Math.ceil(x1 - x0), Math.ceil(z1 - z0)];
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) flat.add(new THREE.PlaneGeometry((x1 - x0) / nx, (z1 - z0) / nz).rotateX(-Math.PI / 2).translate(x0 + ((i + 0.5) * (x1 - x0)) / nx, UP + 0.03, z0 + ((j + 0.5) * (z1 - z0)) / nz), '#8e2f3c');
  };
  runner(12.6, 14.4, -149.4, K.z1);
  runner(12.6, 14.4, K.z0 + 0.1, -179);
  runner(12.6, 14.4, -167, -162.4);
  for (let k = 0; k < 420; k++) {
    const near = k % 2;
    const [x, z] = near ? [13.5 + (rnd() - 0.5) * 3, k % 4 === 1 ? K.z0 + rnd() * 12 : K.z1 - rnd() * 6] : [K.x0 + 0.5 + rnd() * 27, K.z1 - 1 - rnd() * 43];
    flat.add(new THREE.PlaneGeometry(0.1, 0.08).rotateX(-Math.PI / 2).rotateY(rnd() * 6).translate(x, UP + 0.045 + rnd() * 0.01, z), PINKS[k % 4]);
  }

  // --- and his rules for it, on the blackboard, stood on the first bench ---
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
    write('The Toast', 38, 34, '#f3f0e6');
    write('bride’s side to groom’s side', 74, 21, '#f0b8c6');
    write('groom’s side to bride’s side', 102, 21, '#cfe4f0');
    write('one sip each. NEVER TWICE!', 144, 23, '#ffe27a');
  });
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  const [bx, by, bz] = [18.6, UP + K.bench.h + 0.62, -156.4];
  const board = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.12), new THREE.MeshBasicMaterial({ map }));
  board.position.set(bx, by, bz + 0.05);
  root.add(board);
  b.box(bx - 1.12, bx + 1.12, by - 0.63, by + 0.63, bz, bz + 0.03, '#7a5a38').box(bx - 1.12, bx - 1.05, by - 0.63, by + 0.63, bz, bz + 0.08, '#8a6844').box(bx + 1.05, bx + 1.12, by - 0.63, by + 0.63, bz, bz + 0.08, '#8a6844');
  bow(bx, by + 0.68, bz + 0.1, 0.24);
}
