import * as T from 'three';

// Metres, east = +X, north = -Z. Compress the long straights between bays.
const knots = [
  [0, 0],
  [0, -155],
  [20, -260],
  [100, -375],
  [118, -520],
  [85, -690],
  [114, -840],
  [230, -1050],
  [280, -1200],
  [383, -1330],
  [510, -1370],
  [740, -1365],
  [910, -1375],
  [1060, -1330],
  [1240, -1330],
  [1360, -1260],
  [1410, -1150],
  [1390, -1040],
  [1435, -960],
  [1420, -875],
  [1350, -790],
  [1370, -710],
  [1330, -650],
  [1240, -610],
  [1220, -535],
  [1260, -435],
  [1240, -365],
  [1140, -275],
  [1120, -160],
  [1140, 80],
  [1120, 240],
];
const curve = new T.CatmullRomCurve3(knots.map(([x, z]) => new T.Vector3(x, 0, z)));
curve.arcLengthDivisions = 3000;
export const length = curve.getLength();
const clamp = T.MathUtils.clamp;
const blend = (d, a, b) => T.MathUtils.smoothstep(d, a, b);
const bridge = (d) => blend(d, 2190, 2270) - blend(d, 2380, 2450);
export const width = (d) => 10 - 3 * blend(d, 1320, 1510) - 1.7 * blend(d, 2470, 2600);
export function frame(d) {
  const t = clamp(d / length, 0, 1),
    p = curve.getPointAt(t),
    f = curve.getTangentAt(t);
  const h = 4 + 1.1 * Math.sin(d / 106) + 4 * bridge(d) + 1.65 * blend(d, 2540, 2750) * Math.sin(d / 62);
  return (x = 0, y = 0, z = 0) => [p.x - f.z * x + f.x * z, h + y, p.z + f.x * x + f.z * z];
}

export function makeHarbour(scene, ps1) {
  let seed = 44;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const pick = (a) => a[Math.floor(rand() * a.length)];
  const mat = ps1.patch(new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }));
  let pos = [],
    col = [];
  const rgb = new T.Color();
  function tri(a, b, c, color, shade = 1) {
    pos.push(...a, ...b, ...c);
    rgb.set(color).multiplyScalar(shade);
    for (let j = 0; j < 3; j++) col.push(rgb.r, rgb.g, rgb.b);
  }
  function quad(a, b, c, d, color, s = 1) {
    tri(a, b, c, color, s);
    tri(a, c, d, color, s);
  }
  function flush() {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    scene.add(new T.Mesh(g, mat));
    pos = [];
    col = [];
  }
  let at = (x, y, z) => [x, y, z];
  const white = 0xffefce,
    dark = 0x253348,
    red = 0xc64c37,
    yellow = 0xffbc38;
  function box(x, y, z, w, h, l, c) {
    const ring = (b) =>
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([u, v]) => at(x + (u * w) / 2, b, z + (v * l) / 2));
    const a = ring(y),
      b = ring(y + h);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      quad(a[i], a[j], b[j], b[i], c, [0.78, 1, 0.48, 0.64][i]);
    }
    quad(...b, c, 1.2);
  }
  function cone(x, y, z, r, s, h, c, n = 7) {
    const pt = (i, k) =>
      at(
        x + Math.cos((i * 6.283185) / n) * (k ? s : r),
        y + h * k,
        z + Math.sin((i * 6.283185) / n) * (k ? s : r),
      );
    for (let i = 0; i < n; i++) {
      quad(pt(i, 0), pt(i + 1, 0), pt(i + 1, 1), pt(i, 1), c, 0.8 + 0.35 * Math.cos((6.28 * i) / n));
      if (s) tri(pt(i, 1), pt(i + 1, 1), at(x, y + h, z), c);
    }
  }
  function tree(x, y, z, h) {
    box(x, y, z, 0.38, h * 0.62, 0.4, 0x604139);
    cone(x, y + h * 0.24, z, h * 0.28, 0, h * 0.79, pick([0x17473e, 0x2c5e42, 0x416236]), 6);
    cone(x, y + h * 0.51, z, h * 0.21, 0, h * 0.66, 0x377052, 5);
  }
  function pohutukawa(x, y, z) {
    box(x, y, z, 0.68, 3.7, 0.62, 0x503536);
    for (let j = -1; j <= 1; j++) {
      const a = x + j * 1.55,
        b = y + 3 + rand(),
        c = z + rand() * 2 - 1;
      cone(a, b - 1, c, 0.5, 2.25, 1.6, 0x193e35, 6);
      cone(a, b + 0.6, c, 2.25, 1.18, 1.65, 0x286346, 6);
      for (let k = 0; k < 6; k++)
        cone(
          a + 1.9 * Math.sin(k),
          b + 0.76,
          c + 1.9 * Math.cos(k),
          0.56,
          0.29,
          0.63,
          pick([0xed4930, 0xc12132]),
          4,
        );
    }
  }
  function house(x, y, z) {
    const c = pick([red, 0x53727c, 0x286052, 0x973d35]);
    box(x, y - 4, z, 8, 8, 7, pick([white, 0xeee1b7, 0xafd0c7, 0xffcf86]));
    box(x, y + 1, z, 8.1, 1.6, 6, 0x375065);
    for (const a of [-3, -1, 1, 3]) box(x + 4.08, y + 0.92, z + a, 0.16, 1.8, 0.15, white);
    box(x + 4.08, y + 0.86, z, 0.3, 0.18, 6.5, white);
    box(x + 4.12, y + 1.95, z, 0.12, 0.09, 6, white);
    box(x, y + 1, z, 5, 1.8, 7.06, dark);
    for (const a of [-2.5, 0, 2.5]) box(x + a, y + 0.98, z, 0.16, 1.85, 7.16, white);
    box(x, y + 3.85, z, 8.65, 0.26, 8, white);
    if (x < 0) {
      box(x + 5.35, y, z, 1.9, 0.41, 7, 0xa68163);
      for (const a of [-3.3, 3.3]) box(x + 5.8, y, z + a, 0.22, 3.25, 0.22, white);
      box(x + 5, y + 3.25, z, 2.5, 0.22, 7.4, c);
      for (const a of [0.42, 0.84]) box(x + 5.8, y + a, z, 0.15, 0.13, 13, white);
      for (let a = -6; a < 7; a += 3) box(x + 5.8, y, z + a, 0.19, 1.13, 0.19, white);
    }
    for (const side of [-1, 1]) {
      tri(at(x + side * 4, 4 + y, z - 4), at(x + side * 4, 4 + y, z + 4), at(x + side * 4, y + 6, z), white);
      quad(
        at(x - 4.6, y + 4, z + side * 4),
        at(x + 4.6, y + 4, z + side * 4),
        at(x + 4.6, y + 6, z),
        at(x - 4.6, y + 6, z),
        c,
        side > 0 ? 1 : 0.6,
      );
    }
    box(x - 2, y + 4, z + 1, 1, 2.6, 1, 0x894939);
  }
  // Layered ridges around the harbour, with Matiu/Somes in the middle.
  for (const [x, z, r, h] of [
    [640, -700, 95, 38],
    [640, -650, 70, 29],
  ]) {
    cone(x, -5, z, r, r * 0.6, h, 0x376045, 11);
    for (let i = 0; i < 27; i++) tree(x + rand() * 65 - 33, h - 6, z + rand() * 65 - 33, 5 + rand() * 9);
  }
  for (let i = 0; i < 120; i++) {
    const t = i * 0.05236;
    cone(700 + 1550 * Math.cos(t), -24, -640 + 1500 * Math.sin(t), 360, 55, 120 + rand() * 300, 0x426478);
  }
  for (let i = 0; i < 2150; i++) {
    const x = rand() * 1440,
      z = -rand() * 1400;
    box(x, 0.045, z, 1 + rand() * 11, 0.02, 0.25 + rand() * 0.55, pick([0x87dada, 0x50b9ca, 0x2d93b0]));
  }
  // Harbour ferry with twin stacks, windows and a red waterline.
  for (const [x, z] of [
    [255, -600],
    [982, -300],
  ]) {
    box(x, -1, z, 84, 3, 19, red);
    box(x, 2, z, 80, 8, 18, white);
    box(x, 10, z, 57, 8, 16, white);
    for (const y of [7, 12, 16]) box(x, y, z, 56, 1.3, 18.2, dark);
    for (const dx of [-14, 14]) {
      box(x + dx, 18, z, 6, 6, 8, red);
      box(x + dx, 24, z, 6, 2, 8, dark);
    }
  }
  for (let i = 0; i < 46; i++) {
    const x = 240 + rand() * 825,
      z = -180 - rand() * 1050,
      h = 6 + rand() * 12;
    box(x, 0, z, 6, 1, 3, dark);
    tri([x, 1, z], [x, h, z], [x + 4, 2, z + 3], white);
    tri([x - 0.4, 1, z], [x - 0.4, h * 0.8, z], [x - 3, 2, z - 2], i % 4 ? white : red);
  }
  flush();
  // Continuous cross sections keep the tarmac, kerbs and shoreline joined.
  function section(d) {
    const p = frame(d),
      w = width(d),
      beach = blend(d, 1460, 1600) - blend(d, 2050, 2200) + blend(d, length - 480, length - 330);
    const town = 1 - blend(d, 410, 530);
    const foreshore = blend(d, 1440, 1560) - blend(d, 2430, 2570);
    const hill = 1 - foreshore - town;
    const coast = w + 4 + beach * 23 + town * 36 + foreshore * 7 + 3 * Math.sin(d / 35);
    const bank = 22 + town * 64 + foreshore * 42 + hill * (6 + 6 * Math.cos(d / 39));
    const crest = hill * (90 + 20 * Math.cos(d / 41) + 28 * Math.sin(d / 67)) + 36;
    return [
      [-bank - 185, crest * 0.53],
      [-bank - 102, crest + rand() * 6],
      [-bank - 45, crest * 0.44 + rand() * 4],
      [-bank, 0],
      [-w - 2, 0],
      [-w, 0],
      [w, 0],
      [w + 2, 0],
      [coast, 0],
      [coast + 2 + beach * 19, -13],
    ].map(([x, y]) => p(x, y));
  }
  let last = section(0);
  for (let i = 1; i <= Math.ceil(length / 5); i++) {
    const d = Math.min(length, i * 5),
      row = section(d);
    const sand = (d > 1510 && d < 2190) || d > length - 430;
    const colors = [
      0x31554a,
      0x497242,
      0x708446,
      0x91a258,
      0xbbb6a8,
      0x474958,
      0xbcb6a2,
      sand ? 0xdabb82 : 0x888979,
      sand ? 0xe9c993 : 0x575667,
    ];
    for (let k = 0; k < 9; k++) {
      if (d >= 2260 && d <= 2380 && (k < 4 || k > 6)) continue;
      const shade = () => (k < 3 ? 0.77 + 0.16 * Math.sin(d / 22 + k) + rand() * 0.14 : 1);
      tri(last[k], last[k + 1], row[k], colors[k], shade());
      tri(row[k], last[k + 1], row[k + 1], colors[k], shade());
    }
    const stripe = (x, dx, c, y = 0.045) =>
      quad(frame(d - 5)(x - dx, y), frame(d - 5)(x + dx, y), frame(d)(x + dx, y), frame(d)(x - dx, y), c);
    const w = width(d);
    for (const s of [-1, 1]) {
      stripe(s * (w - 0.5), 0.105, white);
      stripe(s * 0.18, 0.064, yellow);
      if (d < 1380 && i % 2) stripe((s * w) / 2, 0.1, white);
    }
    last = row;
    if (i % 60 === 0) flush();
  }
  flush();
  // City blocks, shop awnings, reflective glass and rooftop plant.
  function tower(x, w, h, l) {
    const c = pick([0xdda97d, 0xffdeb4, 0x8397a1, 0x586879, 0xc48268]);
    box(x, 0, 0, w, h, l, c);
    box(x, h, 0, w * 0.63, 2, l * 0.62, dark);
    for (let y = 4; y < h - 1; y += 3.6) {
      box(x, y, 0, w + 0.12, 2.1, l + 0.12, pick([0x32516a, 0x436881, 0x25405a]));
    }
    for (let j = -l / 2; j <= l / 2; j += 4) box(x, 0, j, w + 0.32, h, 0.4, c);
    box(x, 0, 0, w + 0.5, 3, l - 1, dark);
    box(x, 3, 0, w + 4, 0.4, l, pick([red, white, yellow]));
  }
  for (let d = 0; d < 420; d += 24) {
    at = frame(d);
    if (d < 48 || d > 168) tower(-25, 20, 14 + rand() * 42, 21);
    if (d < 66 || (d > 205 && d < 305)) tower(26, 22, 12 + rand() * 35, 21);
    tower(-59, 28, 30 + rand() * 60, 28);
  }
  // The Beehive's flared copper roof, dark glazing and pale vertical ribs.
  at = frame(107);
  cone(-37, -1, 0, 25, 25, 7, 0xdbc5a2, 32);
  for (let j = 0; j < 9; j++) {
    const r = 21 - j * 0.84;
    cone(-37, 6 + j * 3.7, 0, r, r - 0.8, 3.7, 0x23394a, 36);
    cone(-37, 6 + j * 3.7, 0, r + 0.35, r + 0.35, 0.5, white, 36);
    for (let k = 0; k < 36; k++)
      box(
        -37 + r * Math.cos((k * Math.PI) / 18),
        6 + j * 3.7,
        r * Math.sin((k * Math.PI) / 18),
        0.53,
        3.8,
        0.53,
        white,
      );
  }
  cone(-37, 39, 0, 15, 9, 7, 0x57796e, 36);
  cone(-37, 46, 0, 9, 5, 2, 0x344d49, 30);
  box(-37, 48, 0, 0.3, 10, 0.3, white);
  box(-34, 55, 0, 6, 3, 0.17, 0x24418a);
  // Railway station colonnade and port cranes.
  at = frame(137);
  box(36, 0, 0, 24, 17, 95, 0x98553c);
  for (let j = -42; j <= 42; j += 4) box(23, 2, j, 1, 13, 2, dark);
  for (let j = -22; j <= 22; j += 4) cone(19, 0, j, 1, 0.82, 14, white);
  box(21, 14, 0, 10, 3, 49, white);
  tri(at(16, 17, -25), at(16, 22, 0), at(16, 17, 25), white);
  for (const d of [330, 393, 449]) {
    at = frame(d);
    for (const x of [19, 32]) for (const z of [-6, 6]) box(x, -6, z, 1.6, 34, 1.6, red);
    box(35, 27, 0, 55, 3, 4, red);
    box(24, 30, 0, 2, 16, 3, red);
    box(18, 22, 0, 5, 5, 6, white);
    for (const x of [11, 58]) quad(at(24, 46, 0), at(24, 45, 0), at(x, 29, 0), at(x + 1, 30, 0), dark);
    for (const x of [20, 26, 32])
      for (let z = -20; z < 20; z += 9) box(x, 0, z, 5, 3 + rand() * 4, 8, pick([red, 0x257d82, yellow]));
  }
  flush();
  // Ngauranga to Petone rail corridor and Matangi units.
  for (let d = 540; d < 1390; d += 6) {
    at = frame(d);
    for (const x of [-15, -17]) box(x, 0.07, 0, 0.2, 0.17, 6.4, dark);
    if (d % 30 === 0) {
      box(-19, 0, 0, 0.25, 8, 0.25, dark);
      box(-16, 8, 0, 6, 0.2, 0.2, dark);
    }
    if ((d > 780 && d < 880) || (d > 1210 && d < 1270)) {
      box(-16, 0.33, 0, 3.8, 4, 5.97, 0xbeb9af);
      box(-16, 1, 0, 4, 0.4, 6, yellow);
      box(-16, 2, 0, 4, 1.65, 5.7, dark);
      if (d % 18 === 0) box(-16, 0.8, 0, 4.1, 3.1, 1.8, yellow);
    }
  }
  // Foreshore wharves and Days Bay ferry shelter.
  for (const d of [1780, 3390, 3970]) {
    at = frame(d);
    box(65, -0.3, 0, 116, 0.45, 4, 0x96684e);
    for (let x = 12; x < 125; x += 6) for (const z of [-1.9, 1.9]) box(x, -10, z, 0.4, 11, 0.4, 0x493738);
    box(120, 0, 0, 10, 0.32, 14, 0x996947);
    if (d !== 3970) house(109, 0.1, 0);
    else {
      // A pair of flower-covered posts frame the view back across the harbour.
      for (const side of [-1, 1]) {
        box(13, 0, side * 2, 0.38, 5, 0.38, white);
        for (let j = 0; j < 12; j++)
          cone(
            13,
            2 + j * 0.27,
            side * (2 + rand() * 0.45),
            0.5,
            0.25,
            0.52,
            pick([white, 0xd85a66, 0x31553a]),
            5,
          );
      }
      box(13, 4.8, 0, 0.48, 0.4, 5, white);
      for (let j = -6; j <= 6; j++)
        cone(13, 4.89, j * 0.36, 0.56, 0.37, 0.45, pick([white, 0xffac93, 0xd85a66]), 6);
    }
  }
  for (let d = 2260; d < 2380; d += 10) {
    at = frame(d);
    box(0, -1.5, 0, 18, 1.35, 10.5, 0x847a71);
    for (const s of [-1, 1]) {
      box(s * 8, 0, 0, 0.4, 1.2, 10.6, white);
      if (d % 30 === 0) box(s * 6, -14, 0, 2, 14, 3, 0x86746d);
    }
  }
  const shadow = new T.MeshBasicMaterial({ color: 0x201837, transparent: true, opacity: 0.32, depthWrite: false });
  for (let d = 12; d < length; d += 8) {
    at = frame(d);
    const w = width(d);
    if (d > 2255 && d < 2385) continue;
    if (d < 425 || (d > 1500 && d < 2170) || d > 3610) {
      if (d % 32 === 12)
        for (const s of [-1, 1]) {
          box(s * (w + 1), 0, 0, 0.2, 8, 0.2, dark);
          box(s * w, 8, 0, 2.3, 0.22, 0.35, dark);
          box(s * (w - 1), 7.8, 0, 1, 0.22, 0.5, white);
        }
      if (d % 24 === 4 && Math.abs(d - 3970) > 15) {
        pohutukawa(w + 3, 0, 0);
        // Broken shadows across the seaward shoulder.
        const shade = new T.Mesh(new T.CircleGeometry(1, 8), shadow);
        shade.position.set(...at(w - 1, 0.085, 0));
        shade.rotation.x = -Math.PI / 2;
        shade.scale.set(4, 2.5, 1);
        scene.add(shade);
      }
    } else {
      box(w + 1, 0.65, 0, 0.32, 0.45, 8.2, 0xbac2b9);
      box(w + 1, 0, 0, 0.3, 1.2, 0.3, dark);
      box(w + 1, 1, 0, 0.34, 0.18, 0.34, yellow);
    }
    if (d > 480) {
      if (d > 2640 && d < 3650 && d % 32 === 12) {
        const h = 90 + 20 * Math.cos(d / 41) + 28 * Math.sin(d / 67) + 36;
        for (let j = 0; j < 4; j++) {
          const t = rand(),
            y = h * (0.44 + 0.56 * t);
          const x = -28 - 6 * Math.cos(d / 39) - 45 - 57 * t;
          box(x, y - 17, j * 4, 9, 18, 7, white);
          cone(x, y + 1, j * 4, 7, 1, 3, pick([red, 0x466177, 0x8a4042]), 4);
        }
      }
      for (let j = 0; j < 3; j++) tree(-w - 11 - rand() * 10, -1, rand() * 9, 6 + rand() * 11);
      if (d < 1410 || (d > 2550 && d < 3650)) {
        for (let k = 0; k < 3; k++)
          cone(-w - 16 - rand() * 7, -3, rand() * 10, 6, 2, 7 + rand() * 11, pick([0x736456, 0x484844, 0x43533c]));
      }
      if ((d > 1500 && d < 2210) || d > 3140) {
        if (d % 16 === 4) house(-w - 8, 0, 0);
        if (d < 2200 || d > 3700) house(-w - 28, 1, 0);
      }
      if (d > 2520 && d < 3690 && d % 24 === 4) {
        box(-w - 1, 0, 0, 0.22, 2.5, 0.22, dark);
        box(-w - 1, 1.5, 0, 1.3, 1.3, 0.1, yellow);
        for (const s of [-1, 1])
          tri(at(-w - 1.5, 2.15, -0.1), at(-w - 1, 2.15 + s * 0.58, -0.1), at(-w - 0.55, 2.15, -0.1), dark);
      }
    }
    if (d % 320 === 12) flush();
  }
  // Road furniture uses real text in the scene, like the game signs.
  function sign(d, label) {
    at = frame(d);
    const canvas = document.createElement('canvas');
    canvas.width = 384;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#086448';
    ctx.fillRect(0, 0, 384, 96);
    ctx.strokeStyle = ctx.fillStyle = '#fff7dc';
    ctx.lineWidth = 4;
    ctx.strokeRect(5, 5, 374, 86);
    ctx.font = 'bold 51px sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('↑  ' + label, 20, 49, 343);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.magFilter = T.NearestFilter;
    const m = new T.Mesh(new T.PlaneGeometry(12, 3), ps1.patch(new T.MeshBasicMaterial({ map })));
    m.position.set(...at(0, 8, 0));
    m.lookAt(...at(0, 8, -1));
    scene.add(m);
    for (const s of [-1, 1]) box(s * (width(d) + 1), 0, 0, 0.35, 9, 0.35, dark);
    box(0, 8, 0.3, width(d) * 2 + 2, 0.5, 0.4, dark);
  }
  sign(110, 'Petone');
  sign(570, 'Hutt Valley');
  sign(1570, 'Petone');
  sign(2140, 'Seaview');
  sign(2560, 'Eastbourne');
  sign(3300, 'Days Bay');
  sign(3760, 'Eastbourne');
  flush();
}
