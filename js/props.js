// Each sculpt is built in local coordinates, with its front towards +Z.
// Colour, trim and markings are vertex data. No extra texture requests.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const ink = 0x171b2a,
  steel = 0x637485,
  silver = 0xb9c8c7,
  white = 0xfff3d7,
  red = 0xc63835,
  gold = 0xffbf38,
  blue = 0x245795,
  green = 0x39735b,
  glass = 0x233449,
  wood = 0x925239,
  oak = 0xd69351,
  sides = [-1, 1],
  pi = Math.PI;

function workshop() {
  const parts = [];
  function add(g, c, x, y, z, rx = 0, ry = 0, rz = 0) {
    if (g.index) g = g.toNonIndexed();
    g.deleteAttribute('uv');
    g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z);
    g.computeVertexNormals();
    const col = new T.Color(c),
      a = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < a.length; i += 3) col.toArray(a, i);
    g.setAttribute('color', new T.BufferAttribute(a, 3));
    parts.push(g);
  }
  const b = (c, x, y, z, w, h, d, ...r) => add(new T.BoxGeometry(w, h, d), c, x, y, z, ...r);
  const cyl = (c, x, y, z, r, h, n = 8, r2 = r, ...a) => add(new T.CylinderGeometry(r2, r, h, n), c, x, y, z, ...a);
  const disk = (c, x, y, z, r, d, n = 10) => cyl(c, x, y, z, r, d, n, r, pi / 2);
  const orb = (c, x, y, z, w, h = w, d = w) => add(new T.IcosahedronGeometry(1, 0).scale(w, h, d), c, x, y, z);
  const ring = (c, x, y, z, r, t, rx = 0) => add(new T.TorusGeometry(r, t, 4, 12), c, x, y, z, rx);
  return { add, b, cyl, disk, orb, ring, done: () => mergeGeometries(parts) };
}

export function vehicle(type = 'taxi') {
  const { b, cyl, done } = workshop();
  const taxi = type === 'taxi',
    van = type === 'van',
    paint = taxi ? 0xffb415 : van ? 0xeee2c7 : type === 'sedan' ? 0x387297 : 0x9e3e42;
  // The body tapers at the waist, then again above the sloping windscreen.
  b(ink, 0, 0.391, 0, 1.78, 0.36, 4.19);
  b(paint, 0, 0.65, 0, 1.86, 0.57, 4.29);
  b(paint, 0, 0.945, 0.42, 1.82, 0.09, 3.31);
  b(glass, 0, 1.17, 0.21, 1.73, 0.49, 2.08);
  b(0x39546a, 0, 1.17, 0.98, 1.72, 0.106, 0.83, 0.636);
  b(0x233444, 0, 1.17, -1.02, 1.69, 0.095, 0.75, -0.72);
  b(paint, 0, 1.432, -0.046, 1.72, 0.082, 1.88);
  if (van) {
    b(paint, 0, 1.27, -0.84, 1.85, 0.95, 2.64);
    b(wood, 0, 1.29, -2.171, 0.022, 0.82, 0.02);
    b(red, 0, 1.63, -2.174, 0.46, 0.08, 0.018);
  }
  for (const s of sides) {
    b(steel, 0, 0.429, s * 2.147, 1.84, 0.14, 0.09);
    b(gold, 0, 0.492, s * 2.2, 0.36, 0.16, 0.02);
    b(ink, 0, 0.49, s * 2.214, 0.235, 0.055, 0.01);
    b(ink, 0.935 * s, 0.514, 0, 0.018, 0.067, 4.21);
    b(silver, 0.935 * s, 0.929, 0, 0.018, 0.038, 4.21);
    b(paint, 0.87 * s, 1.177, 0.04, 0.08, 0.5, 0.106);
    b(paint, 0.86 * s, 1.181, 0.98, 0.08, 0.82, 0.08, 0.93);
    b(paint, 0.857 * s, 1.18, -1.02, 0.083, 0.735, 0.083, -0.85);
    b(ink, 0.957 * s, 1, 0.87, 0.18, 0.12, 0.2);
    b(silver, 0.961 * s, 1, 0.762, 0.134, 0.084, 0.02);
    for (const z of [-1.43, 1.43]) {
      for (const [r, w, x, col] of [
        [0.355, 0.215, 0.854, ink],
        [0.215, 0.033, 0.971, silver],
        [0.15, 0.035, 0.998, steel],
        [0.066, 0.034, 1.016, ink],
      ])
        cyl(col, x * s, 0.355, z, r, w, 10, r, 0, 0, pi / 2);
    }
    if (van) {
      b(red, 0.934 * s, 1.21, -0.85, 0.024, 0.32, 2.45);
      b(gold, 0.95 * s, 1.42, -0.85, 0.022, 0.05, 2.45);
      for (let j = 0; j < 4; j++) b(white, 0.951 * s, 1.21, -1.62 + j * 0.42, 0.02, 0.125, 0.29);
    } else {
      for (const z of [-0.88, 0.16]) b(silver, 0.941 * s, 0.853, z, 0.02, 0.043, 0.2);
      b(ink, 0.935 * s, 0.732, 0.046, 0.014, 0.37, 0.018);
    }
    if (taxi) {
      for (let i = 0; i < 14; i++) b(ink, 0.942 * s, 0.69 + 0.077 * (i % 2), -0.98 + i * 0.145, 0.018, 0.079, 0.145);
      cyl(ink, 0.96 * s, 0.716, 0.46, 0.185, 0.025, 10, 0.185, 0, 0, pi / 2);
      b(gold, 0.98 * s, 0.707, 0.46, 0.014, 0.207, 0.065);
      b(gold, 0.98 * s, 0.799, 0.46, 0.014, 0.052, 0.209);
    }
    b(red, s * 0.693, 0.747, -2.17, 0.386, 0.164, 0.06);
    b(white, s * 0.66, 0.773, 2.156, 0.435, 0.166, 0.034);
    b(gold, s * 0.86, 0.742, 2.175, 0.08, 0.162, 0.03);
  }
  b(ink, 0, 0.74, 2.156, 0.83, 0.26, 0.042);
  for (let i = -1; i <= 1; i++) b(silver, 0, 0.74 + i * 0.074, 2.181, 0.79, 0.024, 0.014);
  if (taxi) {
    b(ink, 0, 1.51, 0, 0.84, 0.1, 0.38);
    b(0xffe694, 0, 1.62, 0, 0.76, 0.18, 0.26);
    for (const s of sides) for (let i = -2; i <= 2; i++) b(ink, i * 0.118, 1.61, s * 0.134, 0.074, 0.084, 0.017);
  }
  return done();
}

// A single moving carton with folded lid, paper tape, routing label and arrows.
export function carton(stack = false) {
  const { b, disk, done } = workshop();
  for (let i = 0; i < (stack ? 3 : 1); i++) {
    const w = stack ? 0.73 - i * 0.1 : 1,
      h = stack ? 0.55 - i * 0.055 : 1,
      d = stack ? 0.65 - i * 0.087 : 1;
    const y = stack ? [0, 0.55, 1.045][i] : 0,
      x = i === 1 ? 0.045 : 0;
    b([0xbb7945, 0xd39a59, 0xaf6335][i], x, y + h * 0.48, 0, w * 0.988, h * 0.96, d * 0.988);
    for (const s of sides) {
      b(0xd49b61, x + w * 0.245 * s, y + h * 0.973, 0, w * 0.485, h * 0.052, d);
      b(0xefc887, x, y + h * 0.83, d * 0.499 * s, w * 0.147, h * 0.32, 0.009);
      b(white, x - w * 0.19, y + h * 0.36, d * 0.501 * s, w * 0.355, h * 0.28, 0.012);
      for (let j = 0; j < 5; j++)
        b(ink, x - w * (0.31 - 0.051 * j), y + h * 0.365, d * 0.515 * s, w * (j % 2 ? 0.025 : 0.011), h * 0.14, 0.01);
      for (const dx of [0.17, 0.32]) {
        b(wood, x + w * dx, y + h * 0.37, d * 0.503 * s, w * 0.036, h * 0.19, 0.01);
        for (const k of sides) b(wood, x + w * (dx + k * 0.023), y + h * 0.46, d * 0.51 * s, w * 0.03, h * 0.1, 0.012, 0, 0, k * 0.61);
      }
      b(wood, x + w * 0.498 * s, y + h * 0.64, 0, 0.009, h * 0.118, d * 0.36);
    }
    b(0xe8c58a, x, y + h, 0, w * 0.148, 0.01, d);
    if (stack && i === 2)
      for (const s of sides)
        for (const [r, c] of [
          [0.165, red],
          [0.118, white],
          [0.068, red],
        ])
          disk(c, x, y + h * 0.51, (d * 0.51 + 0.012 + 0.04 * (0.17 - r)) * s, r, 0.009);
  }
  return done();
}

export function prop(kind) {
  const { b, cyl, disk, orb, ring, done } = workshop();
  const line = (c, x, y, z, w, h) => b(c, x, y, z, w, h, 0.018);
  const base = (c) => b(c, 0, 0.5, 0, 1, 1, 1);
  const legs = (c, h) => {
    for (const s of sides) for (const t of sides) b(c, s * 0.406, h / 2, t * 0.394, 0.087, h, 0.107);
  };
  const bars = (n, c, y, h, w = 0.88, z = 0.503) => {
    for (let i = 0; i < n; i++) line(c, 0, y + i * h, z, w, 0.023);
  };
  switch (kind) {
    case 'safe':
      base(ink);
      line(steel, 0, 0.5, 0.509, 0.883, 0.871);
      disk(ink, 0, 0.5, 0.532, 0.247, 0.046);
      ring(gold, 0, 0.5, 0.573, 0.182, 0.026);
      for (let j = 0; j < 3; j++) b(silver, 0, 0.5, 0.58, 0.06, 0.397, 0.041, 0, 0, (j * pi) / 3);
      for (const y of [0.21, 0.79]) b(gold, -0.42, y, 0.557, 0.12, 0.169, 0.09);
      break;
    case 'lever':
      b(ink, 0, 0.1, 0, 0.044, 0.25, 0.037);
      b(red, 0, 0.24, 0, 0.056, 0.076, 0.36);
      break;
    case 'mbox':
      return carton();
    case 'dummy':
      return carton(true);
    case 'hydrant':
      cyl(red, 0, 0.43, 0, 0.32, 0.8, 9);
      cyl(red, 0, 0.852, 0, 0.37, 0.126, 9, 0.148);
      for (const y of [0.088, 0.748]) cyl(0x812522, 0, y, 0, 0.41, 0.09, 9);
      cyl(gold, 0, 0.94, 0, 0.103, 0.102, 6);
      for (const s of sides) cyl(red, s * 0.391, 0.5, 0, 0.165, 0.24, 6, 0.165, 0, 0, pi / 2);
      disk(ink, 0, 0.5, 0.33, 0.204, 0.15);
      disk(red, 0, 0.5, 0.42, 0.16, 0.085, 6);
      break;
    case 'newsbox':
      b(blue, 0, 0.39, 0, 0.84, 0.76, 0.76);
      b(blue, 0, 0.74, 0, 1, 0.51, 1);
      line(ink, 0, 0.745, 0.505, 0.83, 0.39);
      line(white, -0.06, 0.738, 0.52, 0.55, 0.31);
      line(red, -0.06, 0.821, 0.533, 0.47, 0.061);
      bars(3, ink, 0.63, 0.042, 0.38, 0.539);
      line(silver, 0.323, 0.73, 0.527, 0.1, 0.22);
      b(silver, 0, 0.06, 0, 0.963, 0.112, 0.89);
      break;
    case 'bin':
      cyl(steel, 0, 0.421, 0, 0.39, 0.82, 9, 0.46);
      cyl(ink, 0, 0.862, 0, 0.49, 0.079, 9);
      cyl(green, 0, 0.93, 0, 0.485, 0.073, 9, 0.4);
      cyl(ink, 0, 0.977, 0, 0.25, 0.037, 9);
      break;
    case 'dumpster':
      b(green, 0, 0.493, 0, 0.945, 0.77, 0.928);
      legs(ink, 0.163);
      for (const s of sides) b(ink, s * 0.249, 0.91, 0, 0.49, 0.121, 1);
      for (const y of [0.247, 0.76]) b(0x204535, 0, y, 0, 1, 0.065, 0.97);
      line(white, 0, 0.531, 0.48, 0.36, 0.22);
      line(red, 0, 0.524, 0.493, 0.28, 0.115);
      break;
    case 'trash':
      for (let i = 0; i < 5; i++) {
        const x = Math.cos(i * 2.5) * 0.255,
          z = Math.sin(i * 2.5) * 0.244,
          y = i === 4 ? 0.58 : 0.316;
        orb(i % 2 ? ink : 0x394152, x, y, z, 0.345, 0.387, 0.34);
        cyl(ink, x, y + 0.345, z, 0.04, 0.11, 5, 0.115);
      }
      break;
    case 'crates':
    case 'pallet':
      for (const x of [-0.43, 0, 0.43]) b(wood, x, 0.063, 0, 0.117, 0.12, 1);
      for (let i = -2; i <= 2; i++) b(oak, 0, 0.143, i * 0.2, 1, 0.05, 0.175);
      if (kind === 'pallet') break;
      b(wood, 0, 0.56, 0, 0.9, 0.784, 0.9);
      for (const s of sides) {
        for (const y of [0.228, 0.891]) b(oak, 0, y, 0.464 * s, 0.968, 0.135, 0.055);
        b(oak, 0, 0.55, 0.466 * s, 1, 0.086, 0.048, 0, 0, 0.63);
        for (const t of sides) b(oak, 0.444 * s, 0.576, 0.443 * t, 0.08, 0.797, 0.085);
      }
      break;
    case 'tank':
    case 'boiler':
      cyl(kind === 'tank' ? wood : steel, 0, 0.449, 0, 0.459, 0.86, 12);
      for (const y of [0.1, 0.34, 0.593, 0.829]) cyl(ink, 0, y, 0, 0.482, 0.038, 12);
      cyl(steel, 0, 0.93, 0, 0.497, 0.14, 12, 0.045);
      if (kind === 'boiler') {
        disk(white, 0, 0.592, 0.476, 0.132, 0.052);
        line(ink, 0, 0.611, 0.511, 0.025, 0.091);
        ring(red, 0.24, 0.32, 0.457, 0.102, 0.024);
      }
      break;
    case 'vent':
      base(steel);
      bars(6, ink, 0.17, 0.119);
      cyl(ink, 0, 1, 0, 0.39, 0.02, 10);
      for (let i = 0; i < 3; i++) b(silver, 0, 1.02, 0, 0.7, 0.02, 0.067, 0, (i * pi) / 3);
      break;
    case 'couch':
      b(0x244752, 0, 0.25, 0, 0.98, 0.425, 0.952);
      b(0x3b6b70, 0, 0.643, -0.345, 0.98, 0.714, 0.266, -0.13);
      for (const s of sides) {
        b(0x498587, s * 0.197, 0.484, 0.066, 0.38, 0.214, 0.746);
        b(0x345967, s * 0.435, 0.46, 0, 0.13, 0.5, 1);
      }
      b(gold, 0.232, 0.742, -0.136, 0.211, 0.392, 0.154, -0.18, 0, 0.21);
      break;
    case 'bed':
      legs(wood, 0.248);
      b(wood, 0, 0.24, 0, 1, 0.169, 1);
      b(white, 0, 0.512, 0, 0.97, 0.443, 0.982);
      b(blue, 0, 0.66, 0.164, 1, 0.283, 0.67);
      b(0x6488a8, 0, 0.799, -0.093, 1, 0.085, 0.162);
      for (const s of sides) b(white, s * 0.229, 0.86, -0.337, 0.39, 0.24, 0.23);
      break;
    case 'chair':
    case 'table':
    case 'bench':
    case 'seat':
      legs(ink, kind === 'chair' ? 0.5 : 0.86);
      for (let j = -1; j <= 1; j++) b(kind === 'seat' ? 0xd77425 : oak, 0, kind === 'chair' ? 0.52 : 0.912, j * 0.319, 1, 0.143, 0.293);
      if (kind === 'chair') b(wood, 0, 0.755, -0.425, 0.97, 0.505, 0.107);
      break;
    case 'counter':
    case 'stall':
      b(kind === 'stall' ? red : wood, 0, 0.45, 0, 0.96, 0.881, 0.9);
      b(white, 0, 0.902, 0, 1, 0.094, 1);
      for (let i = -3; i <= 3; i++) b(kind === 'stall' ? (i % 2 ? gold : red) : steel, i * 0.14, 0.816, 0, 0.139, 0.188, 0.98);
      if (kind === 'stall') for (let i = -2; i <= 2; i++) b([blue, green, wood][Math.abs(i)], i * 0.18, 0.988, 0, 0.151, 0.105, 0.423);
      else {
        b(ink, 0.23, 1.067, 0, 0.277, 0.223, 0.52);
        line(0x94fbbc, 0.23, 1.086, 0.27, 0.167, 0.087);
      }
      break;
    case 'shelf':
    case 'fridge':
      b(ink, 0, 0.5, 0, 0.98, 0.992, 0.72);
      for (let j = 0; j < 4; j++) {
        b(silver, 0, 0.063 + j * 0.223, 0, 1, 0.03, 1);
        for (let i = -4; i <= 4; i++)
          b([red, gold, green, blue, oak][(i + 5 + j) % 5], i * 0.103, 0.16 + j * 0.223, 0, 0.084, 0.157, 0.915);
      }
      if (kind === 'fridge') {
        for (const i of [-0.48, -0.16, 0.16, 0.48]) line(silver, i, 0.47, 0.488, 0.027, 0.933);
        line(white, 0, 0.946, 0.48, 1, 0.104);
      }
      break;
    case 'dryer':
    case 'washer':
      base(silver);
      line(white, 0, 0.918, 0.511, 0.96, 0.134);
      line(kind === 'washer' ? blue : red, -0.229, 0.921, 0.522, 0.326, 0.04);
      for (const [r, z, c] of [
        [0.374, 0.515, ink],
        [0.333, 0.531, steel],
        [0.265, 0.559, glass],
      ])
        disk(c, 0, 0.422, z, r, 0.045, 12);
      disk(ink, 0.33, 0.921, 0.54, 0.049, 0.041);
      break;
    case 'basket':
      cyl(blue, 0, 0.456, 0, 0.36, 0.9, 8, 0.495);
      cyl(ink, 0, 0.896, 0, 0.434, 0.03);
      for (const s of sides) orb(white, 0.17 * s, 0.916, 0.051 * s, 0.24, 0.201, 0.294);
      break;
    case 'planter':
      cyl(0x998175, 0, 0.44, 0, 0.37, 0.852, 8, 0.46);
      cyl(silver, 0, 0.861, 0, 0.49, 0.145);
      cyl(wood, 0, 0.936, 0, 0.44, 0.047);
      for (let i = -2; i <= 2; i++) orb(green, i * 0.14, 1.075, Math.cos(i * 4) * 0.159, 0.163, 0.307, 0.156);
      break;
    case 'gift':
      base(red);
      b(gold, 0, 0.5, 0, 0.16, 1.016, 1.016);
      b(gold, 0, 0.5, 0, 1.016, 1.02, 0.16);
      for (const s of sides) ring(gold, s * 0.133, 1.118, 0, 0.14, 0.042);
      break;
    case 'flowers':
      cyl(green, 0, 0.282, 0, 0.243, 0.562, 7, 0.154);
      for (let i = 0; i < 7; i++)
        orb(i % 2 ? white : red, 0.256 * Math.cos(i * 3.6), 0.747 + 0.117 * Math.cos(i), 0.256 * Math.sin(i * 3.6), 0.244);
      break;
    case 'door':
    case 'elevator':
    case 'trainDoor':
      base(kind === 'door' ? 0x902633 : steel);
      for (const s of sides) {
        b(ink, 0, 0.695, s * 0.504, 0.668, 0.274, 0.044);
        b(glass, 0, 0.693, s * 0.536, 0.566, 0.213, 0.03);
        for (const y of [0.045, 0.351, 0.947]) b(silver, 0, y, s * 0.519, 0.965, 0.036, 0.061);
        b(gold, 0.326, 0.446, s * 0.537, 0.162, 0.049, 0.1);
        b(kind === 'door' ? red : 0x79ffa1, 0, 0.905, s * 0.53, 0.219, 0.027, 0.042);
      }
      break;
    case 'gate':
      for (let i = -6; i <= 6; i++) b(steel, i * 0.08, 0.5, 0, 0.028, 0.97, 0.416);
      for (const y of [0.06, 0.51, 0.945]) b(ink, 0, y, 0, 1, 0.064, 0.652);
      line(gold, 0, 0.543, 0.347, 0.296, 0.111);
      line(ink, 0, 0.547, 0.369, 0.251, 0.048);
      break;
    case 'barricade':
      for (const s of sides) {
        b(steel, s * 0.369, 0.442, 0, 0.045, 0.884, 0.36);
        b(ink, s * 0.369, 0.082, 0, 0.116, 0.161, 1);
        cyl(gold, s * 0.369, 0.933, 0, 0.034, 0.133);
      }
      for (const y of [0.334, 0.717]) {
        b(white, 0, y, 0, 1, 0.208, 0.34);
        for (let i = -4; i <= 4; i++) b(red, 0.106 * i, y, 0, 0.065, 0.198, 0.359, 0, 0, -0.227);
      }
      break;
    case 'breaker':
    case 'console':
    case 'ticket':
      base(steel);
      line(ink, 0, 0.647, 0.516, 0.825, 0.49);
      line(0x94ffe9, 0, 0.739, 0.53, 0.717, 0.16);
      for (let i = 0; i < 3; i++) line([red, gold, green][i], -0.237 + i * 0.23, 0.528, 0.534, 0.112, 0.065);
      bars(4, ink, 0.094, 0.06, 0.593);
      if (kind === 'console') for (let i = -1; i <= 1; i++) cyl(i ? ink : red, i * 0.26, 1.054, 0, 0.075, 0.121);
      break;
    case 'turnstile':
      b(steel, 0, 0.5, 0, 0.39, 1, 0.68);
      b(ink, 0, 0.905, 0, 0.417, 0.122, 0.711);
      for (let i = 0; i < 3; i++) b(silver, 0.246, 0.474, 0.15, 0.497, 0.053, 0.838, (i * pi) / 3);
      break;
    case 'rim':
      cyl(ink, 0, 0.005, 0, 0.61, 0.014, 16);
      ring(steel, 0, 0.014, 0, 0.59, 0.025, pi / 2);
      break;
    case 'rail':
      for (const s of sides) b(steel, s * 0.48, 0.5, 0, 0.042, 1, 0.073);
      for (const y of [0.4, 0.95]) b(silver, 0, y, 0, 1, 0.072, 0.09);
      break;
    case 'lift':
      b(ink, 0, 0.5, -0.47, 1, 1, 0.06);
      for (const s of sides) {
        b(steel, s * 0.48, 0.5, 0, 0.04, 1, 1);
        b(silver, 0, 0.5 + s * 0.48, 0, 1, 0.04, 1);
        b(gold, s * 0.46, 0.5, 0.5, 0.065, 1, 0.05);
      }
      line(steel, 0.383, 0.484, 0.51, 0.098, 0.23);
      for (const s of sides) disk(s < 0 ? red : gold, 0.383, 0.482 + s * 0.048, 0.53, 0.029, 0.027);
      break;
    case 'route':
      b(ink, 0, 0.5, 0, 1, 1, 0.085);
      b(white, 0, 0.889, 0, 0.984, 0.095, 0.103);
      disk(red, -0.324, 0.43, 0.06, 0.139, 0.04);
      b(white, -0.324, 0.43, 0.081, 0.023, 0.168, 0.014);
      b(white, 0.163, 0.43, 0.06, 0.431, 0.065, 0.041);
      for (const s of sides) b(white, 0.301, 0.43 + s * 0.101, 0.064, 0.247, 0.061, 0.044, 0, 0, -s * 0.96);
      break;
    case 'manhole':
      cyl(ink, 0, 0.11, 0, 0.496, 0.223, 16);
      cyl(steel, 0, 0.263, 0, 0.455, 0.147, 16);
      for (let i = -3; i <= 3; i++) b(ink, 0, 0.355, 0.099 * i, 0.79 - i * i * 0.031, 0.075, 0.041);
      break;
    case 'lifebuoy':
      ring(red, 0, 0.5, 0, 0.394, 0.1);
      for (const s of sides) {
        b(white, 0.39 * s, 0.5, 0, 0.185, 0.164, 0.164);
        b(white, 0, 0.5 + s * 0.394, 0, 0.164, 0.187, 0.164);
      }
      break;
    case 'bollard':
      cyl(ink, 0, 0.422, 0, 0.297, 0.85);
      cyl(gold, 0, 0.895, 0, 0.458, 0.167);
      cyl(steel, 0, 0.1, 0, 0.491, 0.195);
      break;
    case 'light':
      cyl(0x263141, 0, 0.46, 0, 0.071, 0.921, 7);
      cyl(ink, 0, 0.115, 0, 0.207, 0.23, 8, 0.13);
      cyl(steel, 0, 0.897, 0, 0.105, 0.037);
      b(ink, 0, 0.971, 0.209, 0.103, 0.019, 0.585);
      b(white, 0, 0.948, 0.405, 0.3, 0.032, 0.212);
      break;
    case 'transom':
      b(ink, 0, 0.5, 0, 0.997, 0.952, 0.78);
      for (let i = -2; i <= 2; i++) {
        b(glass, i * 0.195, 0.51, 0, 0.17, 0.78, 1);
        b(silver, i * 0.195, 0.83, 0, 0.175, 0.055, 1.05);
      }
      break;
    case 'case':
    case 'cooler':
      b(kind === 'cooler' ? red : green, 0, 0.337, 0, 1, 0.673, 1);
      b(ink, 0, 0.675, 0, 0.921, 0.017, 0.879);
      for (const s of sides) b(silver, 0.443 * s, 0.349, 0, 0.08, 0.723, 1.04);
      for (let i = -2; i <= 2; i++)
        for (const s of sides) cyl(kind === 'case' ? oak : green, 0.16 * i, 0.756, 0.18 * s, 0.068, 0.17, 6);
      for (const s of sides) b(steel, 0.31 * s, 0.684, -0.49, 0.19, 0.115, 0.091);
      break;
    case 'lid':
      b(white, 0, 0.036, 0.5, 1, 0.082, 1);
      b(steel, 0, 0.03, 0.96, 0.236, 0.142, 0.082);
      break;
    case 'champagne':
      cyl(0x174231, 0, 0.313, 0, 0.187, 0.626, 10);
      cyl(0x286234, 0, 0.683, 0, 0.187, 0.114, 10, 0.078);
      cyl(gold, 0, 0.844, 0, 0.078, 0.222, 10, 0.066);
      cyl(ink, 0, 0.954, 0, 0.091, 0.053);
      cyl(white, 0, 0.305, 0, 0.192, 0.262, 10);
      for (const y of [0.19, 0.424]) cyl(gold, 0, y, 0, 0.194, 0.024, 10);
      for (const s of sides) {
        b(red, 0, 0.312, s * 0.195, 0.136, 0.044, 0.012);
        b(red, 0, 0.312, s * 0.195, 0.045, 0.143, 0.013);
      }
      break;
    default:
      throw new Error('Unknown prop ' + kind);
  }
  return done();
}

// In camera space the wrist meets the arm at (0, -.034, .058).
// Sweep an oval through the knuckles so the back of the hand faces the camera.
function guestHand(add, open, tint) {
  function sweep(color, rows, n = 6) {
    const points = [], faces = [];
    rows.forEach(([x,y,z,w,d],j) => {
      for(let i=0;i<n;i++){
        const a=i*2*pi/n;
        points.push(x+w*Math.cos(a), y, z+d*Math.sin(a));
        const k=j*n+i, next=j*n+(i+1)%n;
        if(j) faces.push(k-n,k,next, k-n,next,next-n);
      }
    });
    const end=(rows.length-1)*n;
    for(let i=1;i<n-1;i++) faces.push(0,i,i+1,end,end+i+1,end+i);
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(points,3));
    g.setIndex(faces);
    add(g,color,0,0,0);
  }
  if(!open){
    sweep(tint,[[0,-.054,.053,.029,.025],[.009,-.016,.043,.043,.027],[.01,.04,.031,.034,.022]]);
    for(let i=0;i<4;i++){
      const y=.03-i*.019;
      sweep(tint,[[-.022,y-.011,.037,.023,.014],[-.023,y,.038,.029,.016],[-.022,y+.01,.036,.022,.012]]);
    }
    sweep(tint,[[.034,-.023,.05,.014,.014],[.029,.024,.061,.016,.013],[-.007,.044,.052,.011,.012]]);
    return;
  }
  sweep(tint,[[0,-.056,.071,.03,.024],[0,-.028,.052,.032,.022],
    [0,.009,.026,.043,.019],[0,.042,.002,.042,.014],[0,.051,-.006,.036,.009]],8);
  sweep(tint,[[-.018,-.016,.032,.014,.013],[-.043,.012,.009,.017,.014],
    [-.067,.034,-.012,.011,.011],[-.074,.054,-.031,.009,.008]]);
  sweep(0x9a2342,[[-.068,.037,-.004,.008,.003],[-.074,.054,-.022,.007,.003],[-.076,.061,-.03,.004,.002]]);
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.021, h=[.124,.139,.129,.105][i], bend=[.012,.023,.018,.003][i];
    const tip=1.92*x, z=-.063-bend;
    sweep(tint,[[x,.036,.006,.012,.013],[1.16*x,.058,-.008,.011,.011],
      [1.65*x,h-.035,-.027,.01,.011],[tip,h-.012,z+.022,.009,.009],[tip,h,z,.007,.007]]);
    sweep(0x951d39,[[tip,h-.013,z+.031,.0075,.003],[tip,h,z+.007,.007,.003],
      [tip+.002,h+.006+i%2*.003,z-.004,.004,.001]],5);
  }
}

// Close-up basket. The raised weave and the blossoms merge into the hand
// geometry, leaving the lower-detail third-person prop unchanged.
function wickerBasket(add,orb) {
  const cx=.078, cz=-.047, top=-.112;
  const cane=0xe1a360, willow=0x93502a;
  const sides=24;
  const point=(i,j,offset=0)=>{
    const a=i*pi*2/sides, t=j/6;
    const radius=.11+.045*Math.sin(t*1.48)+offset;
    return [cx+radius*Math.sin(a),top-.112+.112*t,cz+.81*radius*Math.cos(a)];
  };
  const panel=(color,points,indices=[0,1,2,0,2,3])=>{
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
    g.setIndex(indices);
    add(g,color,0,0,0);
  };
  // A dark liner keeps the scene from showing through the weave.
  const lining = new T.LatheGeometry(Array.from({length:7},(_,j)=>
    new T.Vector2(.103+.045*Math.sin(j*1.48/6),.112*j/6)),sides);
  add(lining.scale(1,1,.81),0x592d19,cx,top-.112,cz);
  for(let i=0;i<sides;i++){
    for(let j=0;j<6;j++){
      const over=(i+j)%2;
      const a=point(i,j), b=point(i+1,j);
      const c=point(i+1,j+.91), d=point(i,j+.91);
      const e=point(i+.5,j,over ? .004:-.002), f=point(i+.5,j+.91,over ? .004:-.002);
      panel(over?cane:0xb9743b,[a,e,b,c,f,d],[0,1,4,0,4,5,1,2,3,1,3,4]);
      panel(willow,[d,c,point(i+1,j+1),point(i,j+1)]);
    }
    panel(willow,[point(i,0),[cx,top-.112,cz],point(i+1,0)],[0,1,2]);
    panel(0x365639,[point(i,6),[cx,top+.026,cz],point(i+1,6)],[0,1,2]);
  }
  for(const [r,h,color] of [[.11,0,willow],[.155,.112,cane],[.154,.101,willow]]){
    add(new T.TorusGeometry(r,.008,5,sides).scale(1,.81,1),color,cx,top-.112+h,cz,pi/2);
  }
  // The arch passes through the closed left hand.
  const arch=new T.CatmullRomCurve3([
    new T.Vector3(cx-.153,top,cz),new T.Vector3(0,0,0),
    new T.Vector3(cx,.024,cz),new T.Vector3(cx+.153,top,cz)
  ]);
  add(new T.TubeGeometry(arch,20,.009,6,false),cane,0,0,0);
  const colors=[0xfff1cf,0xff8d9d,0xffcb61,0xeca2ed,0xff566c,0xffefde,0xffba92,0xffa1c7,0xfff1af];
  colors.forEach((color,i)=>{
    const a=i*pi/4, r=i ? .105:0;
    const x=cx+r*Math.sin(a), y=top+(i ? .029:.062)+(i%3)*.009, z=cz+.8*r*Math.cos(a);
    const tilt=-.68+.3*Math.cos(a);
    const center=new T.Vector3(x,y,z);
    const local=(u,v,h)=>new T.Vector3(u,v,h).applyEuler(new T.Euler(tilt,.3*Math.sin(a),0)).add(center).toArray();
    if(i)orb(i%2?0x528546:0x86aa46,cx+1.24*(x-cx),top+.014,cz+1.24*(z-cz),.038,.024,.035);
    for(let n=0;n<6;n++){
      const b=n*pi/3+i;
      const tip=(t,d,h)=>local(Math.sin(b+t)*d,Math.cos(b+t)*d,h);
      panel(color,[tip(0,.004,0),tip(.48,.031,.006),tip(.25,.046,.015),
        tip(-.25,.046,.015),tip(-.48,.031,.006),tip(0,.025,.002)],
        [0,1,5,1,2,5,2,3,5,3,4,5,4,0,5]);
    }
    orb(0xffb635,...local(0,0,.009),.014,.014,.014);
  });
}

export function equipment(id, hand = true) {
  const { add, b, cyl, disk, orb, ring, done } = workshop();
  const skin = 0xc98a67;
  if (hand && ['ex','maid','flower','basket','freeHand'].includes(id)) {
    add(new T.SphereGeometry(.029,8,5),0xe5a581,0,-.034,.058);
    guestHand(add,id==='ex',0xe5a581);
  } else if (hand) {
    b(skin, 0.012, 0, 0.024, 0.101, 0.111, 0.088);
    b(['bartender','empty'].includes(id) ? skin : white, 0.01, -0.018, 0.086, 0.109, 0.115, 0.048);
    for (let j = 0; j < 4; j++) b(j % 2 ? 0xecaf86 : 0xda966f, -0.018, j * 0.024 - 0.036, 0.061, 0.07, 0.022, 0.027);
    b(skin, 0.034, 0.036, 0.057, 0.033, 0.082, 0.042, 0, 0, 0.72);
  }
  switch (id) {
    case 'maid':
    case 'basket':
    case 'flower': {
      const basket = id === 'basket', single = id === 'flower';
      if (basket && hand) {
        wickerBasket(add,orb);
        break;
      }
      if (basket) {
        cyl(wood,0,-.155,0,.106,.138,9,.155);
        for (let i=0;i<5;i++) cyl(oak,0,-.207+i*.029,0,.116+i*.011,.012,9);
        ring(oak,0,-.115,0,.127,.013);
      } else {
        cyl(0x436a35,0,.065,0,single?.006:.026,.33,6);
        if(!single){
          cyl(0xffceb9,0,.07,0,.029,.067,7);
          for (const s of sides) b(0xed9ca9,s*.046,-.014,0,.027,.215,.01,0,0,s*.38);
        }
      }
      for(let i=0;i<(single?1:8);i++){
        const a=i*pi*2/7,r=i?.094:0,x=r*Math.sin(a),z=r*Math.cos(a),y=(basket?-.064:.242)+(i?0:.053);
        const c=[0xffe9d4,0xf39989,0xd54364,0xffb6bc,0xfff2cf,0xec8198,0xc74c63,0xffd5b4][i];
        if(i)orb(green,x*1.28,y-.041,z*1.28,.052,.063,.05);
        if(single){
          for(let j=0;j<8;j++)orb(j%2?white:0xffc2cd,.043*Math.sin(j*pi/4),y+.043*Math.cos(j*pi/4),0,.029,.028,.017);
          orb(gold,0,y,0,.032);b(green,.024,.15,0,.032,.082,.01,0,0,-.68);
        } else {
          orb(c,x,y,z,.061,.054,.061);
          orb(i%2?white:0xf37a79,x*1.23,y+.033,z*1.23,.033);
        }
      }
      break;
    }
    case 'ring':
      cyl(wood,0,-.01,0,.021,.22,6);
      for(const y of [-.123,.105])orb(gold,0,y,0,.036);
      b(steel,0,.112,0,.24,.031,.045);
      for(const s of sides)b(gold,s*.113,.126,0,.031,.066,.048,0,0,-s*.55);
      cyl(0x67caff,0,.361,0,.051,.461,4,.032);
      cyl(0xd6ffff,0,.679,0,.032,.175,4,.001);
      b(0xe7ffff,0,.354,.033,.018,.45,.017);
      ring(gold,.037,.019,.058,.023,.008);
      break;
    case 'charm':
      ring(gold,0,.134,0,.085,.019);
      orb(0xffef90,.065,.192,.01,.022);
      break;
    case 'bartender':
      cyl(0x233c25,0,.04,0,.024,.178);
      cyl(0x36542b,0,.164,0,.024,.071,9,.064);
      cyl(0x23371f,0,.318,0,.064,.24,9);
      cyl(0x822338,0,.026,0,.025,.144);
      cyl(0xeac594,0,.32,0,.065,.134,9);
      disk(0x782439,0,.316,.064,.034,.008);
      for(const y of [-.035,.086,.255,.386])cyl(gold,0,y,0,y>.2?.066:.026,.01,9);
      break;
    case 'ex':
    case 'freeHand':
    case 'empty':
      break;
    case 'film':
      cyl(ink, 0, 0.04, 0, 0.051, 0.14, 12);
      cyl(gold, 0, 0.04, 0, 0.052, 0.106, 12);
      cyl(steel, 0, 0.119, 0, 0.021, 0.034);
      b(ink, 0.053, 0.05, 0, 0.034, 0.106, 0.044);
      b(red, 0, 0.063, 0.051, 0.056, 0.018, 0.01);
      for (let i = -2; i <= 2; i++) b(ink, i * 0.012, 0.021, 0.052, 0.007, 0.017, 0.008);
      break;
    case 'mic':
      cyl(ink, 0, 0.094, 0, 0.023, 0.337, 10, 0.036);
      for (const y of [0.134, 0.221, 0.245]) cyl(gold, 0, y, 0, 0.038, 0.011, 10);
      b(steel, 0, 0.112, 0.032, 0.023, 0.047, 0.01);
      b(0x77ffd6, 0, 0.12, 0.039, 0.014, 0.017, 0.006);
      orb(steel, 0, 0.308, 0, 0.069, 0.081, 0.069);
      for (let i = -2; i <= 2; i++) cyl(i === 0 ? ink : silver, 0, 0.308 + i * 0.02, 0, 0.066 - 0.004 * i * i, 0.008, 10);
      break;
    case 'tomato':
      cyl(red, 0, 0.094, 0, 0.055, 0.29, 10, 0.061);
      cyl(red, 0, 0.255, 0, 0.061, 0.041, 10, 0.034);
      cyl(gold, 0, 0.289, 0, 0.037, 0.036, 10);
      cyl(gold, 0, 0.341, 0, 0.021, 0.072, 8, 0.005);
      cyl(white, 0, 0.156, 0, 0.061, 0.107, 10);
      disk(red, 0, 0.154, 0.057, 0.038, 0.014);
      b(green, 0, 0.192, 0.068, 0.049, 0.015, 0.009, 0, 0, 0.25);
      break;
    case 'manager':
      b(steel, -0.029, 0.089, -0.061, 0.324, 0.44, 0.037);
      b(white, -0.029, 0.079, -0.036, 0.293, 0.384, 0.016);
      b(silver, -0.029, 0.268, -0.012, 0.122, 0.058, 0.028);
      ring(ink, -0.029, 0.304, -0.013, 0.021, 0.006);
      for (let i = 0; i < 7; i++) {
        b(ink, -0.091, 0.21 - i * 0.033, -0.022, i === 0 ? 0.132 : 0.075 + 0.012 * (i % 3), i === 0 ? 0.014 : 0.005, 0.012);
        b(ink, 0.062, 0.21 - i * 0.033, -0.022, 0.06, 0.007, 0.009);
      }
      b(red, 0.048, -0.049, -0.022, 0.109, 0.036, 0.009, 0, 0, 0.21);
      break;
    case 'crasher':
    case 'dj':
      cyl(ink, 0, 0.043, 0, 0.022, 0.24);
      for (let i = 0; i < 5; i++) ring(id === 'dj' ? ink : i % 2 ? gold : red, -0.04 * Math.sin(i), 0.175 + i * 0.052, 0, 0.042, 0.009);
      if (id === 'dj') {
        cyl(gold, 0.042, 0.41, 0, 0.012, 0.081);
        break;
      }
      orb(gold, 0.039, 0.42, 0, 0.052);
      break;
    case 'photo':
      b(skin, -0.125, -0.012, -0.162, 0.098, 0.079, 0.136);
      for (let i = 0; i < 4; i++) b(0xe8a07a, -0.171, 0.009, -0.11 - i * 0.03, 0.035, 0.063, 0.025);
      b(white, -0.177, -0.059, -0.132, 0.113, 0.074, 0.099, 0, 0, 0.6);
      b(ink, -0.237, -0.111, -0.12, 0.143, 0.105, 0.11, 0, 0, 0.67);
      b(ink, -0.06, 0.072, -0.065, 0.25, 0.158, 0.112);
      b(steel, -0.06, 0.146, -0.06, 0.239, 0.021, 0.12);
      b(glass, -0.083, 0.076, -0.004, 0.144, 0.092, 0.016);
      for (let j = 0; j < 3; j++) disk(j === 0 ? red : silver, 0.013, 0.11 - j * 0.031, 0.003, 0.008, 0.01);
      disk(ink, -0.08, 0.076, -0.18, 0.077, 0.163);
      disk(blue, -0.08, 0.076, -0.269, 0.062, 0.024);
      b(steel, -0.08, 0.191, -0.085, 0.049, 0.077, 0.045);
      b(ink, -0.08, 0.249, -0.094, 0.12, 0.063, 0.077);
      b(white, -0.08, 0.247, -0.135, 0.105, 0.044, 0.014);
      b(red, -0.08, 0.245, -0.052, 0.033, 0.012, 0.01);
      break;
    case 'tray':
      cyl(silver, 0, 0.078, 0, 0.19, 0.022, 10);
      for (let i = -1; i <= 1; i++) {
        cyl(white, i * 0.102, 0.125, 0, 0.026, 0.067, 8, 0.051);
        cyl(0xcc5b23, i * 0.102, 0.16, 0, 0.043, 0.005);
      }
      break;
    case 'speaker':
      b(ink, -0.02, 0.023, -0.131, 0.225, 0.28, 0.134);
      for (const y of [-0.032, 0.089]) {
        disk(steel, -0.039, y, -0.056, 0.057, 0.026);
        disk(ink, -0.039, y, -0.038, 0.042, 0.018);
        disk(silver, -0.039, y, -0.024, 0.016, 0.019);
      }
      for (let i = 0; i < 4; i++) b(i === 3 ? red : gold, 0.046, 0.078 - i * 0.024, -0.059, 0.031, 0.015, 0.017);
      break;
    case 'caterer':
      orb(green, 0, 0.068, -0.035, 0.079, 0.101, 0.078);
      cyl(red, 0, 0.074, -0.035, 0.071, 0.039);
      cyl(gold, 0, 0.147, -0.035, 0.033, 0.04);
      ring(silver, 0.033, 0.168, -0.035, 0.027, 0.005);
      break;
    case 'bestman':
    case 'bottle':
      cyl(gold, 0, 0.035, 0, 0.021, 0.143);
      cyl(0x19472d, 0, 0.139, 0, 0.022, 0.073, 9, 0.059);
      cyl(id === 'bestman' ? 0x215936 : 0x623319, 0, 0.287, 0, 0.059, 0.228, 9);
      cyl(white, 0, 0.301, 0, 0.061, 0.093, 9);
      for (const y of [0.254, 0.348]) cyl(gold, 0, y, 0, 0.062, 0.009, 9);
      disk(red, 0, 0.304, 0.06, 0.023, 0.008);
      break;
    case 'mustard': // a squeeze bottle, for Shub-Dogoth's acid
      cyl(0xc98a00, 0, 0.02, 0, 0.075, 0.04, 9);
      cyl(0xffc411, 0, 0.17, 0, 0.075, 0.27, 9);
      cyl(red, 0, 0.17, 0, 0.078, 0.1, 9);
      cyl(0xffc411, 0, 0.33, 0, 0.075, 0.05, 9, 0.045);
      cyl(red, 0, 0.43, 0, 0.04, 0.15, 7, 0.01);
      break;
    default:
      throw new Error(id);
  }
  return done();
}

export function fitted(kind, w, h, d, angle = 0) {
  const g = kind === 'car' || kind === 'sedan' || kind === 'taxi' || kind === 'van' ? vehicle(kind) : prop(kind);
  g.rotateY(angle);
  g.computeBoundingBox();
  const size = g.boundingBox.getSize(new T.Vector3()),
    center = g.boundingBox.getCenter(new T.Vector3());
  return g.translate(-center.x, -g.boundingBox.min.y, -center.z).scale(w / size.x, h / size.y, d / size.z);
}

// Fit the open shell to the collision walls. The boarding car leaves two exits.
export function carriage(boarding = false) {
  const { b, disk, done } = workshop();
  b(steel, 0, 2.76, 0, 13.94, 0.17, 3.52);
  for (const s of sides) {
    for (let i = -6; i <= 6; i++) {
      if (boarding && s === 1 && (Math.abs(i + 3) <= 1 || Math.abs(i - 3) <= 1)) continue;
      const z = s * 1.62;
      b(silver, i, 1.3, z, 1.01, 2.57, 0.23);
      b(ink, i, 1.625, z, 0.9, 0.94, 0.268);
      b(glass, i, 1.625, z, 0.78, 0.83, 0.28);
      b(blue, i, 0.78, z, 1.01, 0.27, 0.255);
      for (let j = 0; j < 3; j++) b(steel, i, 0.19 + j * 0.135, z, 1.01, 0.046, 0.25);
    }
    for (const x of [-5.6, 5.6]) disk(ink, x, -0.43, s * 1.62, 0.42, 0.21);
    disk(red, -6, 2.29, s * 1.76, 0.19, 0.052);
    b(white, -6, 2.29, s * 1.79, 0.045, 0.237, 0.021);
  }
  b(white, 0, 2.59, 0, 12, 0.08, 0.39);
  return done();
}

export function ferryTrim() {
  const { b, cyl, done } = workshop();
  for (const s of sides) {
    b(ink, 0, -0.44, s * 10, 63.9, 0.51, 0.21);
    for (let i = -7; i <= 7; i++) {
      if (Math.abs(i) === 4) continue;
      b(white, i * 2, 2.33, s * 6, 1.93, 1.36, 0.16);
      b(glass, i * 2, 2.33, s * 6, 1.72, 1.18, 0.21);
    }
    b(gold, 0, 3.41, s * 6, 32.34, 0.36, 0.43);
    for (let i = -2; i <= 2; i++) b(glass, i * 1.12, 5.29, s * 2.5, 0.98, 1.09, 0.23);
    for (let i = -3; i <= 3; i++) if (Math.abs(i) > 2) b(glass, s * 3, 5.29, i * 0.65, 0.22, 1.09, 0.56);
    for (let i = -4; i <= 4; i++) if (Math.abs(i) > 1) b(glass, s * 16, 2.25, i * 1.17, 0.22, 1.24, 1.03);
    cyl(0xea6527, 8 * s, 5, 0, 1.37, 3.4);
    cyl(ink, 8 * s, 6.61, 0, 1.42, 0.73);
  }
  b(white, 0, 6.25, 0, 6.63, 0.26, 5.6);
  cyl(steel, 0, 7.6, 0, 0.11, 3);
  b(white, 0, 8.48, 0, 2, 0.19, 0.32);
  return done();
}
