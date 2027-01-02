import * as T from 'three';

import { FINE } from './ps1.js';
import { knots } from './harbour-road.js';

const curve = new T.CatmullRomCurve3(knots.map(([x, z]) => new T.Vector3(x, 0, z)));
curve.arcLengthDivisions = 3000;
export const length = curve.getLength();
const clamp = T.MathUtils.clamp;
const blend = (d, a, b) => T.MathUtils.smoothstep(d, a, b);
const bridge = (d) => blend(d, 2490, 2540) - blend(d, 2600, 2660);
export const width = (d) => 10 - 3 * blend(d, 1890, 2010) - 1.7 * blend(d, 2980, 3110);
export function frame(d) {
  const t = clamp(d / length, 0, 1),
    p = curve.getPointAt(t),
    f = curve.getTangentAt(t);
  const h = 4 + 1.1 * Math.sin(d / 106) + 4 * bridge(d) + 1.65 * blend(d, 3160, 3370) * Math.sin(d / 62);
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
  // Draw signs after upscaling. Keep the world's depth so hills and
  // buildings still occlude them, and use native depth between signs.
  function addSign(geometry, options) {
    const material = new T.MeshBasicMaterial(options);
    material.onBeforeCompile = (shader) => {
      shader.uniforms.worldDepth = ps1.fineU.depth;
      shader.uniforms.screenSize = ps1.fineU.size;
      shader.fragmentShader = `uniform sampler2D worldDepth;
        uniform vec2 screenSize;
        ` + shader.fragmentShader.replace('#include <clipping_planes_fragment>', `
          #include <clipping_planes_fragment>
          if (gl_FragCoord.z > texture2D(worldDepth, gl_FragCoord.xy / screenSize).r) discard;
        `);
    };
    const mesh = new T.Mesh(geometry, material);
    mesh.layers.set(FINE);
    scene.add(mesh);
    return mesh;
  }
  function flush(signs = false) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    if (signs) addSign(g, { vertexColors: true, side: T.DoubleSide });
    else scene.add(new T.Mesh(g, mat));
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
    [1410, -535, 95, 38],
    [1410, -450, 70, 29],
  ]) {
    cone(x, -5, z, r, r * 0.6, h, 0x376045, 11);
    for (let i = 0; i < 27; i++) tree(x + rand() * 65 - 33, h - 6, z + rand() * 65 - 33, 5 + rand() * 9);
  }
  for (let i = 0; i < 120; i++) {
    const t = i * 0.05236;
    cone(1100 + 1790 * Math.cos(t), -24, -540 + 1650 * Math.sin(t), 360, 55, 120 + rand() * 300, 0x426478);
  }
  for (let i = 0; i < 2150; i++) {
    const x = rand() * 2250,
      z = -rand() * 1400;
    box(x, 0.045, z, 1 + rand() * 11, 0.02, 0.25 + rand() * 0.55, pick([0x87dada, 0x50b9ca, 0x2d93b0]));
  }
  // Harbour ferry with twin stacks, windows and a red waterline.
  for (const [x, z] of [
    [560, -380],
    [1690, -300],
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
    const x = 570 + rand() * 1370,
      z = -30 - rand() * Math.min(910, x * 0.62),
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
      beach = blend(d, 1960, 2060) - blend(d, 2400, 2490) + blend(d, length - 480, length - 330);
    const town = 1 - blend(d, 410, 530);
    const foreshore = blend(d, 1880, 1990) - blend(d, 2970, 3110);
    const hill = 1 - foreshore - town;
    const industrial = blend(d, 2610, 2700) - blend(d, 3000, 3090);
    const coast = w + 4 + beach * 23 + town * 36 + foreshore * 7 + 44 * industrial + 2 * Math.sin(d / 35);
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
    ].map(([x, y]) => {
      // Deep folds in the eastern bays share one ridgeline inland.
      if (d > 3070 && x < -36) {
        const b = blend(d, 3070, 3130);
        const a = p(x, y);
        a[0] = T.MathUtils.lerp(a[0], 2230 - x, b);
        a[2] = T.MathUtils.lerp(a[2], (d - 3070) * 0.82 - 690, b);
        return a;
      }
      return p(x, y);
    });
  }
  let last = section(0);
  for (let i = 1; i <= Math.ceil(length / 5); i++) {
    const d = Math.min(length, i * 5),
      row = section(d);
    const sand = (d > 2010 && d < 2490) || d > length - 430;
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
      if (d >= 2540 && d <= 2600 && (k < 4 || k > 6)) continue;
      const shade = () => (k < 3 ? 0.77 + 0.16 * Math.sin(d / 22 + k) + rand() * 0.14 : 1);
      tri(last[k], last[k + 1], row[k], colors[k], shade());
      tri(row[k], last[k + 1], row[k + 1], colors[k], shade());
    }
    const stripe = (x, dx, c, y = 0.045) =>
      quad(frame(d - 5)(x - dx, y), frame(d - 5)(x + dx, y), frame(d)(x + dx, y), frame(d)(x - dx, y), c);
    const w = width(d);
    for (const s of [-1, 1]) {
      stripe(s * (w - 0.5), 0.105, white);
      if (d < 440 || d > 1920) {
        if (d > 3090) stripe(s * 0.15, 0.065, yellow);
        else if (i % 2 && s === 1) stripe(0, 0.11, white);
      } else {
        stripe(s * 0.63, 0.09, white);
      }
      if (d < 1940 && i % 2) stripe((s * w) / 2, 0.1, white);
    }
    last = row;
    if (i % 60 === 0) flush();
  }
  flush();
  // Divided motorway and SH2, with reflective posts on the median.
  for (let d = 440; d < 1920; d += 5) {
    at = frame(d);
    box(0, -0.22, 0, 0.53, 1.05, 5.25, 0xaaa699);
    if (d % 20 === 0) box(0, 0.8, 0, 0.53, 0.14, 0.26, yellow);
  }
  // The Esplanade side streets and Seaview's industrial frontage.
  for (const d of [2055, 2148, 2245, 2340, 2430, 2670, 2720, 2790, 2900]) {
    at = frame(d);
    box(-width(d) - 21, -0.16, 0, 42, 0.24, 10, 0x525361);
    box(-width(d) - 3, 0.1, 0, 0.32, 0.04, 4, white);
    for (let x = 13; x < 46; x += 6) box(-x, 0.1, 0, 3, 0.04, 0.17, white);
  }
  for (let d = 2640; d < 3040; d += 32) {
    at = frame(d);
    box(-28, -2, 0, 31, 12, 27, 0x83929b);
    box(-28, 10, 0, 32, 0.6, 28, white);
    for (const z of [-8, 0, 8]) box(-12.4, 0, z, 0.35, 6, 6, 0x324658);
    if (d > 2740 && d < 2990) {
      for (const x of [24, 46]) {
        cone(x, -2, 0, 9, 9, 17, white, 16);
        cone(x, 15, 0, 9, 2, 1.6, 0xbac1ba, 16);
        cone(x, 11, 0, 9.1, 9.1, 1.3, red, 16);
      }
    }
  }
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
    if (d > 125 && d < 240) tower(-25, 20, 14 + rand() * 42, 21);
    if (d < 96) tower(26, 22, 12 + rand() * 35, 21);
    if (d > 104 && d < 280) tower(-59, 28, 30 + rand() * 60, 28);
  }
  // The Beehive's flared copper roof, dark glazing and pale vertical ribs.
  at = frame(93);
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
  const station = frame(42);
  at = (x, y, z) => station(-x, y, z);
  box(36, 0, 0, 24, 17, 95, 0x98553c);
  for (let j = -42; j <= 42; j += 4) box(23, 2, j, 1, 13, 2, dark);
  for (let j = -22; j <= 22; j += 4) cone(19, 0, j, 1, 0.82, 14, white);
  box(21, 14, 0, 10, 3, 49, white);
  tri(at(16, 17, -25), at(16, 22, 0), at(16, 17, 25), white);
  for (const d of [132, 234, 309]) {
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
  for (let d = 540; d < 1910; d += 6) {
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
  for (const d of [2148, 3960, 4250]) {
    at = frame(d);
    box(65, -0.3, 0, 116, 0.45, 4, 0x96684e);
    for (let x = 12; x < 125; x += 6) for (const z of [-1.9, 1.9]) box(x, -10, z, 0.4, 11, 0.4, 0x493738);
    box(120, 0, 0, 10, 0.32, 14, 0x996947);
    if (d !== 4250) house(109, 0.1, 0);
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
  for (let d = 2540; d < 2600; d += 10) {
    at = frame(d);
    box(0, -1.5, 0, 18, 1.35, 10.5, 0x847a71);
    for (const s of [-1, 1]) {
      box(s * 8, 0, 0, 0.4, 1.2, 10.6, white);
      if (d % 30 === 0) box(s * 6, -14, 0, 2, 14, 3, 0x86746d);
    }
  }
  const shadow = new T.MeshBasicMaterial({ color: 0x201837, transparent: true, opacity: 0.32, depthWrite: false });
  // The inside of Point Howard doubles back on itself. Check the other
  // side of the headland too before placing a tree or rock.
  const headland = [];
  for (let d = 3080; d < 3370; d += 2) headland.push(frame(d)());
  function clearOfRoad(x, z, r) {
    const [a, , b] = at(x, 0, z);
    return headland.every(([u, , v]) => Math.hypot(a - u, b - v) > r + 7);
  }
  const warnings = [];
  for (let d = 12; d < length; d += 8) {
    at = frame(d);
    const w = width(d);
    if (d > 2535 && d < 2605) continue;
    if (d < 425 || (d > 2010 && d < 2470) || d > 3900) {
      if (d % 32 === 12)
        for (const s of [-1, 1]) {
          box(s * (w + 1), 0, 0, 0.2, 8, 0.2, dark);
          box(s * w, 8, 0, 2.3, 0.22, 0.35, dark);
          box(s * (w - 1), 7.8, 0, 1, 0.22, 0.5, white);
        }
      if (d % 24 === 4 && Math.abs(d - 4250) > 15) {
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
    if (d > 480 && (d < 2490 || d > 3090)) {
      for (let j = 0; j < 3; j++) {
        const tx = -w - 11 - rand() * 10,
          tz = rand() * 9;
        if (clearOfRoad(tx, tz, 5)) tree(tx, -1, tz, 6 + rand() * 11);
      }
      if (d < 1900 || (d > 3100 && d < 3910)) {
        for (let k = 0; k < 3; k++) {
          const rx = -w - 16 - rand() * 7,
            rz = rand() * 10;
          if (clearOfRoad(rx, rz, 6))
            cone(rx, -3, rz, 6, 2, 7 + rand() * 11, pick([0x736456, 0x484844, 0x43533c]));
        }
      }
      if (
        (d > 2010 && d < 2475 && ![2055, 2148, 2245, 2340, 2430].some((j) => Math.abs(j - d) < 10)) ||
        d > 3490
      ) {
        if (d % 16 === 4) house(-w - 8, 0, 0);
        if (d < 2490 || d > 4090) house(-w - 28, 1, 0);
      }
      if (d > 3070 && d < 3900 && d % 24 === 4) warnings.push(d);
    }
    if (d % 320 === 12) flush();
  }
  flush();
  // Batch both kinds of sign hardware separately from the scenery.
  for (const d of warnings) {
    at = frame(d);
    const w = width(d);
    box(-w - 1, 0, 0, 0.22, 2.5, 0.22, dark);
    box(-w - 1, 1.5, 0, 1.3, 1.3, 0.1, yellow);
    for (const s of [-1, 1])
      tri(at(-w - 1.5, 2.15, -0.1), at(-w - 1, 2.15 + s * 0.58, -0.1), at(-w - 0.55, 2.15, -0.1), dark);
  }
  // Road furniture uses real text in the scene, like the game signs.
  function sign(d, label) {
    at = frame(d);
    const canvas = document.createElement('canvas');
    canvas.width = 1536;
    canvas.height = 384;
    const ctx = canvas.getContext('2d');
    ctx.scale(4, 4);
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
    map.anisotropy = 4;
    const m = addSign(new T.PlaneGeometry(12, 3), { map });
    m.position.set(...at(0, 8, 0));
    m.lookAt(...at(0, 8, -1));
    for (const s of [-1, 1]) box(s * (width(d) + 1), 0, 0, 0.35, 9, 0.35, dark);
    box(0, 8, 0.3, width(d) * 2 + 2, 0.5, 0.4, dark);
  }
  sign(108, 'Aotea Quay');
  sign(812, 'SH2   Hutt');
  sign(1860, 'Petone');
  sign(2020, 'Esplanade');
  sign(2450, 'Waione St');
  sign(2700, 'Seaview');
  sign(3070, 'Eastbourne');
  sign(3310, 'Lowry Bay');
  sign(3910, 'Days Bay');
  sign(4100, 'Eastbourne');
  flush(true);
}
