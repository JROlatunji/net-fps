import * as T from 'three';

import { FINE } from './ps1.js';
import { knots } from './harbour-road.js';

const clamp = T.MathUtils.clamp;
const blend = (d, a, b) => T.MathUtils.smoothstep(d, a, b);
// Three times as wide as it really is, for eight tanks abreast (the Groom, Jan 2: “even though it's not accurate”), so the
// mapped line is eased: no bend's tighter than the road is wide, round Point Howard most of all, and the two arenas are on
// straights. Then it's stretched, to be as long as it was.
const WIDER = 3;
const through = (points) => Object.assign(new T.CatmullRomCurve3(points.map(([x, z]) => new T.Vector3(x, 0, z))), { arcLengthDivisions: 3000 });
export const length = through(knots).getLength();
function ease(points, most, from, to) {
  const n = points.length - 1;
  return points.map(([x, z], i) => {
    const d = (i / n) * length, s = most * clamp(Math.min((d - from) / 120, (to - d) / 120), 0, 1);
    if (s < 0.05) return [x, z];
    let a = 0, b = 0, sum = 0;
    for (let j = -Math.ceil(s * 3); j <= Math.ceil(s * 3); j++) {
      const [u, v] = points[clamp(i + j, 0, n)], g = Math.exp((-j * j) / (2 * s * s));
      a += u * g, b += v * g, sum += g;
    }
    return [a / sum, b / sum];
  });
}
const eased = ease(ease(ease(knots, 8, 2980, 3560), 3, 0, length), 5, 1850, 3100);
const stretch = length / through(eased).getLength();
const curve = through(eased.map(([x, z]) => [x * stretch, z * stretch]));
const bridge = (d) => blend(d, 2490, 2540) - blend(d, 2600, 2660);
// (how far from the middle of it to the edge: as it was mapped, and as it is)
const narrow = (d) => 10 - 3 * blend(d, 1890, 2010) - 1.7 * blend(d, 2980, 3110);
export const width = (d) => narrow(d) * WIDER;
// Open ground on the harbour side, to drive about on (his: at least two): from, to, and how far out. harbour-course.js puts
// what's on it there
export const YARDS = [
  { name: 'containers', from: 960, to: 1420, out: 170, color: 0x8b8f99 },
  { name: 'beach', from: 2050, to: 2498, out: 170, color: 0xdabb82 },
];
export const yard = (d) => YARDS.reduce((sum, y) => sum + y.out * (blend(d, y.from, y.from + 45) - blend(d, y.to - 45, y.to)), 0);
export function frame(d) {
  const t = clamp(d / length, 0, 1),
    p = curve.getPointAt(t),
    f = curve.getTangentAt(t);
  const h = 4 + 1.1 * Math.sin(d / 106) + 4 * bridge(d) + 1.65 * blend(d, 3160, 3370) * Math.sin(d / 62);
  return (x = 0, y = 0, z = 0) => [p.x - f.z * x + f.x * z, h + y, p.z + f.x * x + f.z * z];
}

// How far out the flat ground goes either side of the middle of the road: inland to where the hill starts, seaward to where it
// drops to the water (and how gently). harbour-course.js drives on the same numbers.
export function shore(d) {
  const w = narrow(d),
    beach = blend(d, 1960, 2060) - blend(d, 2400, 2490) + blend(d, length - 480, length - 330);
  const town = 1 - blend(d, 410, 530);
  const foreshore = blend(d, 1880, 1990) - blend(d, 2970, 3110);
  const hill = 1 - foreshore - town;
  const industrial = blend(d, 2610, 2700) - blend(d, 3000, 3090);
  const coast = w + 4 + beach * 23 + town * 36 + foreshore * 7 + 44 * industrial + 2 * Math.sin(d / 35);
  const bank = 22 + town * 64 + foreshore * 42 + hill * (6 + 6 * Math.cos(d / 39));
  const more = width(d) - w;
  return { w: width(d), beach, hill, coast: coast + more + yard(d), bank: bank + more, yard: yard(d) };
}

// Everything that's drawn is put where it was on the narrow road: this is that, moved out to either side of the wide one, and
// beyond the open ground on the harbour's
function drawn(d) {
  const p = frame(d), w = narrow(d), more = width(d) - w, out = yard(d);
  return (x = 0, y = 0, z = 0) => p(Math.abs(x) < w - 1e-6 ? x * WIDER : x < 0 ? x - more : x + more + out, y, z);
}

export function makeHarbour(scene, ps1) {
  const real = { frame, width };
  return harbour(scene, ps1, real, drawn, narrow);
}
// (frame and width are the narrow road's in here)
function harbour(scene, ps1, real, frame, width) {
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
      shader.fragmentShader =
        `uniform sampler2D worldDepth;
        uniform vec2 screenSize;
        ` +
        shader.fragmentShader.replace(
          '#include <clipping_planes_fragment>',
          `
          #include <clipping_planes_fragment>
          if (gl_FragCoord.z > texture2D(worldDepth, gl_FragCoord.xy / screenSize).r) discard;
        `,
        );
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
  const ashore = (x, z) => {
    for (const y of YARDS) for (let d = y.from; d <= y.to; d += 20) {
      const [a, , b] = real.frame(d)(), [u, , v] = real.frame(d)(1), side = (x - a) * (u - a) + (z - b) * (v - b), along = (x - a) * (b - v) + (z - b) * (u - a);
      if (side > -60 && side < real.width(d) + yard(d) + 90 && Math.abs(along) < 40) return true;
    }
    return false;
  };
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
    if (ashore(x, z)) continue;
    box(x, 0, z, 6, 1, 3, dark);
    tri([x, 1, z], [x, h, z], [x + 4, 2, z + 3], white);
    tri([x - 0.4, 1, z], [x - 0.4, h * 0.8, z], [x - 3, 2, z - 2], i % 4 ? white : red);
  }
  flush();
  // Continuous cross sections keep the tarmac, kerbs and shoreline joined.
  function section(d) {
    const p = real.frame(d),
      { w, beach, hill, coast, bank, yard: open } = shore(d);
    const crest = hill * (90 + 20 * Math.cos(d / 41) + 28 * Math.sin(d / 67)) + 36;
    return [
      [-bank - 185, crest * 0.53],
      [-bank - 102, crest + rand() * 6],
      [-bank - 45, crest * 0.44 + rand() * 4],
      [-bank, 0],
      [-w - 2, 0],
      [-w, 0],
      [w, 0],
      [w + open, 0],
      [w + open + 2, 0],
      [coast, 0],
      [coast + 2 + beach * 19, -13],
    ].map(([x, y]) => {
      // Deep folds in the eastern bays share one ridgeline inland.
      if (d > 3070 && x < -47) {
        const b = blend(d, 3070, 3130);
        const a = p(x, y);
        a[0] = T.MathUtils.lerp(a[0], RIDGE - x, b);
        a[2] = T.MathUtils.lerp(a[2], (d - 3070) * 0.82 - 690, b);
        return a;
      }
      return p(x, y);
    });
  }
  // (clear of the furthest inland the road gets)
  let RIDGE = -Infinity;
  for (let d = 3070; d < length; d += 10) RIDGE = Math.max(RIDGE, real.frame(d)(-60)[0]);
  RIDGE -= 50;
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
      YARDS.find((y) => d >= y.from && d <= y.to + 5)?.color ?? 0xbcb6a2,
      0xbcb6a2,
      sand ? 0xdabb82 : 0x888979,
      sand ? 0xe9c993 : 0x575667,
    ];
    for (let k = 0; k < 10; k++) {
      if (d >= 2540 && d <= 2600 && (k < 4 || k > 7)) continue;
      const shade = () => (k < 3 ? 0.77 + 0.16 * Math.sin(d / 22 + k) + rand() * 0.14 : 1);
      tri(last[k], last[k + 1], row[k], colors[k], shade());
      tri(row[k], last[k + 1], row[k + 1], colors[k], shade());
    }
    const stripe = (x, dx, c, y = 0.045) =>
      quad(real.frame(d - 5)(x - dx, y), real.frame(d - 5)(x + dx, y), real.frame(d)(x + dx, y), real.frame(d)(x - dx, y), c);
    const w = real.width(d), lanes = Math.round(w / 6.5);
    for (const s of [-1, 1]) {
      stripe(s * (w - 0.8), 0.16, white);
      if (d > 3090) stripe(s * 0.3, 0.12, yellow);
      else stripe(s * 0.5, 0.14, d > 440 && d < 1920 ? yellow : white);
      if (i % 2) for (let k = 1; k < lanes; k++) stripe((s * w * k) / lanes, 0.13, white);
    }
    last = row;
    if (i % 60 === 0) flush();
  }
  flush();
  // (There was a barrier up the middle of the motorway. Eight tanks abreast want all of it, so it's only studs now.)
  for (let d = 440; d < 1920; d += 20) {
    at = real.frame(d);
    box(0, 0, 0, 0.3, 0.07, 0.5, yellow);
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
  // Waterloo Quay. Distances are compressed, but keep the long station
  // wing parallel to the road and the portico facing the Bunny St approach.
  const stone = 0xe5d3ab,
    brick = 0x934d39,
    glass = 0x27384a;
  const station = frame(46);
  at = station;
  // The U-shaped brick wings flank the tracks.
  for (const x of [-24, -69]) {
    box(x, -2, 36, 12, 20, 69, brick);
    box(x, 0, 36, 12.4, 3, 69, 0x827266);
    for (let z = 11; z <= 67; z += 4) {
      box(x, 3, z, 12.3, 12, 2.35, glass);
      for (let y = 5; y < 16; y += 3.5) box(x, y, z, 12.5, 0.47, 2.45, 0xb78462);
      box(x, 15.9, z, 12.25, 1.45, 2, dark);
    }
    for (const y of [3, 15, 17.7]) box(x, y, 36, 12.9, 0.43, 69.6, stone);
    box(x, 18, 36, 11, 1.1, 69, 0x773932);
  }
  box(-46.5, -2, 4, 57, 20, 13, brick);
  box(-46.5, 0, -2.6, 57.2, 3.1, 0.45, 0x84756b);
  for (let x = -72; x < -19; x += 3) {
    box(x, 3, -2.6, 1.9, 12, 0.32, glass);
    for (const y of [6, 9.5, 13]) box(x, y, -2.8, 2, 0.35, 0.23, 0xc69675);
  }
  for (const y of [3, 15, 17.7]) box(-46.5, y, -2.7, 57.6, 0.55, 0.75, stone);
  for (const x of [-19, -74]) {
    box(x, 3, -2.7, 1.1, 12, 0.65, stone);
    box(x, 0, -2.7, 1.35, 3.3, 0.85, 0xa69379);
  }
  for (const y of [4, 7.5, 11, 14.5]) {
    box(-17.94, y, 4, 0.35, 2.3, 4, glass);
    box(-17.85, y - 0.2, 4, 0.55, 0.24, 4.35, stone);
  }
  const mid = -46.5;
  box(mid, 0, -3.4, 35, 19, 1.5, stone);
  box(mid, 0, -4.22, 31, 14.2, 0.25, 0x172638);
  box(mid, 18, -1, 33, 3.6, 7, brick);
  box(mid, 21.6, -1, 33.6, 0.55, 7.5, stone);
  for (let i = 0; i < 8; i++) {
    const x = mid + (i - 3.5) * 4.32;
    box(x, 0.1, -7, 2, 1, 2, 0x98816a);
    cone(x, 1, -7, 0.94, 0.78, 13, stone, 12);
    box(x, 13.8, -7, 2.1, 0.62, 2.1, stone);
    box(x, 1, -4.6, 1, 13, 0.75, 0xa78b67);
  }
  box(mid, 14.4, -6, 35, 2.8, 5.4, stone);
  box(mid, 17.2, -6, 36, 0.6, 6.2, white);
  box(mid, 4, -8, 17, 0.54, 7, 0x29454a);
  for (let i = 0; i < 4; i++) box(mid, i * 0.17, -9 + i, 34, 0.18, 1.5, 0xaaa290);
  // Clock surround and hands, in the plane of the entrance.
  tri(at(mid - 4.5, 17.8, -8), at(mid, 21.6, -8), at(mid + 4.5, 17.8, -8), stone);
  const clock = (i, r, z) =>
    at(mid + r * Math.cos((i * Math.PI) / 12), 19.35 + r * Math.sin((i * Math.PI) / 12), z);
  for (let i = 0; i < 24; i++) {
    tri(clock(i, 1.44, -8.1), clock(i + 1, 1.44, -8.1), clock(i, 0, -8.1), dark);
    tri(clock(i, 1.18, -8.2), clock(i + 1, 1.18, -8.2), clock(i, 0, -8.2), white);
  }
  for (const i of [3, 10]) tri(clock(i, 1, -8.3), clock(i + 6, 0.18, -8.3), clock(i - 6, 0.18, -8.3), dark);

  // Paved station forecourt and the pair of flagpoles at the entrance.
  box(mid, -1, -23, 58, 1.19, 39, 0xb9ac93);
  for (const side of [-1, 1]) {
    const x = mid + side * 16;
    box(x, 0.2, -23, 10, 0.52, 18, 0x716757);
    box(x, 0.72, -23, 9.5, 0.12, 17.6, 0x6c843d);
    for (const z of [-16, -28]) {
      cone(x, 0.8, z, 1.9, 1.5, 1, 0x3b5834);
      cone(x, 1.8, z, 1.6, 0.9, 0.49, 0xb33539);
    }
    cone(x, 0.8, -14, 0.15, 0.08, 16, white);
    quad(at(x, 16.8, -14), at(x + 4, 16, -14.6), at(x + 4, 14, -14.6), at(x, 14.8, -14), 0x203967);
  }
  for (let x = -55; x < -36; x += 3) box(x, 0.2, -22, 0.08, 0.02, 25, 0x897c70);
  // Parliament, set back inland. Tall exposed lower columns, five stepped
  // sunshade rings, recessed glazing, then the seamed copper crown.
  const hive = frame(21);
  at = (x, y, z) => hive(x - 95, y + 5, z);
  cone(0, -8, 0, 24, 24, 9, 0xb6ab94, 40);
  cone(0, 1, 0, 18, 18, 12, glass, 40);
  for (let i = 0; i < 32; i++) {
    const t = (i * Math.PI) / 16;
    cone(21 * Math.cos(t), 1, 21 * Math.sin(t), 0.51, 0.51, 12, stone, 6);
  }
  for (let j = 0; j < 5; j++) {
    const r = 21.5 - j * 1.5,
      y = 13 + j * 4.6;
    cone(0, y, 0, r, r - 0.5, 0.65, stone, 48);
    cone(0, y + 0.65, 0, r - 1, r - 1.6, 4, glass, 48);
    for (let k = 0; k < 80; k++) {
      const t = (k * Math.PI) / 40;
      const fin = (a, b) => at(Math.cos(a) * (r - b * 1.5), y + b * 4.6, Math.sin(a) * (r - b * 1.5));
      quad(fin(t, 0), fin(t + 0.023, 0), fin(t + 0.023, 1), fin(t, 1), 0xd1c9b3);
    }
  }
  cone(0, 36, 0, 12, 12, 4, dark, 40);
  cone(0, 40, 0, 14, 14, 6, 0x705047, 48);
  for (let i = 0; i < 48; i++)
    box(14 * Math.cos((i * Math.PI) / 24), 40, 14 * Math.sin((i * Math.PI) / 24), 0.23, 6, 0.23, 0x49393a);
  cone(0, 46, 0, 14, 6, 2, 0x453939, 48);
  box(0, 48, 0, 0.28, 9, 0.28, white);
  flush();

  // Continue the inland blocks beyond the back of the start grid.
  at = frame(0);
  box(-85, -12, -78, 200, 12, 157, 0x85847b);
  for (let j = 0; j < 8; j++) {
    const x = -18 - 20 * j,
      h = [38, 53, 27, 66, 44, 51, 62, 31][j];
    box(x, 0, -53, 19, h, 25, 0x485768);
    for (let y = 3; y < h; y += 3.2) box(x, y, -53, 19.4, 1.1, 25.4, j % 2 ? 0xcac3ad : 0x8d8381);
    box(x, h, -53, 11, 3, 13, dark);
  }
  // A low timber government block on the Lambton Quay side. Paired
  // sash windows, pale weatherboards, projecting cornices and hipped roof.
  box(-87, -1, -24, 57, 19, 19, 0xe6d7b3);
  box(-87, 18, -24, 58, 0.8, 20, white);
  for (const side of [-1, 1]) {
    quad(
      at(-116, 18.8, -24 + side * 10),
      at(-58, 18.8, -24 + side * 10),
      at(-64, 23, -24),
      at(-110, 23, -24),
      0x485563,
    );
    tri(at(-87 + side * 29, 18.8, -34), at(-87 + side * 29, 18.8, -14), at(-87 + side * 23, 23, -24), dark);
  }
  for (const y of [1, 5, 9, 13]) {
    box(-87, y, -24, 57.8, 0.42, 19.9, white);
    for (let x = -113; x < -59; x += 3) {
      box(x, y + 0.7, -14.42, 1.45, 2.48, 0.32, glass);
      box(x, y + 1.94, -14.18, 1.58, 0.15, 0.23, white);
      box(x, y + 3.2, -14.1, 2.15, 0.23, 0.5, white);
    }
    for (let z = -31; z < -15; z += 3) {
      box(-58.4, y + 0.7, z, 0.36, 2.5, 1.48, glass);
      box(-58.11, y + 1.94, z, 0.29, 0.15, 1.5, white);
      box(-58, y + 3.2, z, 0.5, 0.25, 2, white);
    }
  }
  for (let x = -112; x < -62; x += 12) box(x, 20, -24, 1.8, 5, 2.3, 0xa08b76);
  // Parliament steps, balustrades, lawn and mature street trees.
  for (let j = 0; j < 10; j++) box(-65 - j, 0.56 * j, 18, 1.1, 0.61, 16, 0xcabca8);
  for (const z of [9, 27]) for (let j = 0; j < 10; j++) box(-65 - j, 0, z, 1.1, 1.34 + 0.56 * j, 1, stone);
  for (const x of [-57, -47, -37, -27]) {
    box(x, 0, -5, 7, 0.7, 4, 0x746852);
    box(x, 0.7, -5, 6.7, 1.15, 3.8, 0x436035);
    box(x, 1, -5, 0.77, 5, 0.82, 0x644537);
    cone(x, 4, -5, 2.7, 4, 3, 0x1e493f);
    cone(x, 7, -5, 4, 2.3, 3, 0x386340);
  }
  for (const x of [-18, -13]) {
    box(x, 0, 4, 0.15, 5, 0.15, 0x3a4750);
    box(x, 5, 4, 1.1, 0.34, 0.62, dark);
  }
  // Thorndon offices recede behind the rail corridor.
  function office(d, x, w, l, floors, c, panes) {
    at = frame(d);
    const h = floors * 3.4 + 4;
    box(x, -3, 0, w, h + 3, l, panes);
    for (let j = 0; j < floors; j++) box(x, 3.3 + j * 3.4, 0, w + 0.6, 0.82, l + 0.6, c);
    for (let z = -l / 2 + 1; z < l / 2; z += 4) box(x, 0, z, w + 0.8, h, 0.27, c);
    for (let u = -w / 2 + 1; u < w / 2; u += 4) box(x + u, 0, 0, 0.28, h, l + 0.6, c);
    box(x, h, 0, w + 1, 0.8, l + 1, c);
    box(x, h + 0.8, 0, w * 0.55, 2.4, l * 0.7, 0x66717a);
  }
  office(29, 30, 24, 48, 5, 0xb6c4c3, 0x356175);
  office(78, 33, 32, 40, 4, 0xd3c3a5, 0x284553);
  office(83, -99, 24, 24, 14, 0xc7bba8, 0x344756);
  office(124, -92, 28, 32, 10, 0xbd7854, 0x394956);
  office(155, -117, 24, 28, 15, 0x95a19e, 0x263748);
  office(307, -95, 28, 36, 7, 0xe5dbbf, 0x476273);
  office(351, -84, 36, 28, 6, 0x9a6052, 0x2e4857);

  // Wellington Regional Stadium. The silver bowl, dark inset galleries
  // and four lighting masts sit between the rail yards and Aotea Quay.
  const bowl = frame(223);
  at = (x, y, z) => bowl(x - 62, y, z * 1.15);
  cone(0, -2, 0, 35, 39, 10, 0x435260, 64);
  cone(0, 8, 0, 39, 42, 13, 0xb7bec2, 64);
  cone(0, 21, 0, 42.6, 42.6, 0.8, 0xe1e0d6, 64);
  for (let i = 0; i < 96; i++) {
    const t = (i * Math.PI) / 48;
    const rim = (a, y, r) => at(r * Math.cos(a), y, r * Math.sin(a));
    quad(rim(t, 8, 39.1), rim(t + 0.007, 8, 39.1), rim(t + 0.007, 21, 42.2), rim(t, 21, 42.2), 0x808791);
    if (i % 4 === 0)
      quad(rim(t, 16, 41), rim(t + 0.04, 16, 41), rim(t + 0.04, 16.8, 41.2), rim(t, 16.8, 41.2), dark);
    if (i % 24 === 12) {
      const x = 39 * Math.cos(t),
        z = 39 * Math.sin(t);
      cone(x, 21, z, 0.43, 0.22, 21, white);
      box(x, 40, z, 4.5, 2.4, 0.6, dark);
      for (const dx of [-1.5, -0.5, 0.5, 1.5]) box(x + dx, 40.4, z, 0.78, 1.6, 0.72, white);
    }
  }
  for (const z of [-14, -7, 0, 7, 14]) {
    const x = Math.sqrt(39 * 39 - z * z);
    box(x, 6, z, 3, 6, 6.8, 0x233543);
    for (const y of [6, 9, 12]) box(x, y, z, 3.3, 0.34, 7, 0xdddcd2);
  }
  for (let i = 0; i < 48; i++) {
    const t = (i * Math.PI) / 24;
    const x = 38 * Math.cos(t),
      z = 38 * Math.sin(t);
    box(x, -1, z, 1.1, 9, 1.1, 0xa7a49a);
    if (i % 6 === 0) box(x, 4, z, 3, 0.55, 3, 0xe4ad33);
  }
  // Rail platforms seen through the gap between station and stadium.
  at = station;
  for (const x of [-26, -36, -46, -56]) {
    box(x, 0.18, 95, 6, 0.63, 46, 0x988e80);
    for (let z = 74; z < 118; z += 8) box(x, 0, z, 0.44, 5, 0.44, dark);
    box(x, 5, 95, 7, 0.5, 46, 0x637482);
  }
  flush();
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
  for (let d = 3080; d < 3370; d += 2) headland.push(real.frame(d)());
  function clearOfRoad(x, z, r) {
    const [a, , b] = at(x, 0, z);
    return headland.every(([u, , v]) => Math.hypot(a - u, b - v) > r + real.width(3200) + 2);
  }
  const warnings = [];
  for (let d = 12; d < length; d += 8) {
    at = frame(d);
    const w = width(d);
    if (d > 2535 && d < 2605) continue;
    if (d < 425 || (d > 2010 && d < 2470) || d > 3900) {
      if (d % 32 === 12 && d > 30)
        for (const s of [-1, 1]) {
          // (from its own post, and not from the middle of the road, or its arm's as long as the beach)
          const p = real.frame(d), post = s * (real.width(d) + 1 + (s > 0 ? yard(d) : 0));
          at = (x, y, z) => p(post + x, y, z);
          box(0, 0, 0, 0.3, 11, 0.3, dark);
          box(-s * 1.6, 11, 0, 3.6, 0.3, 0.4, dark);
          box(-s * 3, 10.75, 0, 1.4, 0.26, 0.6, white);
          at = frame(d);
        }
      if (d % 24 === 4 && Math.abs(d - 4250) > 15) {
        pohutukawa(w + 6.4, 0, 0); // (its branches clear of the road)
        // Broken shadows across the seaward shoulder.
        const shade = new T.Mesh(new T.CircleGeometry(1, 8), shadow);
        shade.position.set(...at(w + 3, 0.085, 0));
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
    // (over the road, and not out over the beach)
    at = real.frame(d);
    const w = real.width(d);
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
    m.scale.setScalar(1.7);
    m.position.set(...at(0, 9.4, 0));
    m.lookAt(...at(0, 9.4, -1));
    for (const s of [-1, 1]) box(s * (w + 1), 0, 0, 0.5, 9.8, 0.5, dark);
    box(0, 9.3, 0.3, w * 2 + 2, 0.5, 0.4, dark);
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
