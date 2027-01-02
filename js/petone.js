// Petone, and its beach: the open part of the drive to Eastbourne (the Groom, Jan 2: “Petone City and Beach becomes the arena”). **His best friends all live in Wellington: nothing goes in that isn't there** (his: “adding features
// like a tunnel when doesn't exist is bad”). The streets, which side of them things are on and how far along are from OpenStreetMap (© OpenStreetMap contributors, ODbL), at 1:5 along the front like the road is;
// going inland it's stretched, and the streets are wider, or a dinotank wouldn't fit down them. What the buildings look like is Claude's, NOT approved.
// Everything's by how far along the road it is (d, m) and how far off the middle of the Esplanade (side, m: + is the beach's). It imports nothing of eastbourne.js's: that draws this, and harbour-course.js makes it solid.
import * as T from 'three';

export const FROM = 2030, TO = 2480, DEEP = 160; // (and how much further back the hills are behind it)
// The streets between the Esplanade and Jackson Street: where, and how far to each side of the middle of it
export const STREETS = [['Te Puni St', 2093, 9], ['Victoria St', 2170, 9], ['Nelson St', 2217, 9], ['Bay St', 2252, 7], ['Buick St', 2309, 9], ['Cuba St', 2368, 9], ['William St', 2416, 9]];
export const JACKSON = { side: -150, half: 11, from: 2078, to: 2434 };
const BAY = 'Bay St', BACK = -174; // (the ones that carry on past Jackson Street are dug up, there)
export const mouth = (d) => STREETS.some(([, at, half]) => Math.abs(d - at) < half + 2);
// Nothing of the front's (trees, lamps) where there's something else on it
export const taken = (d) => [[2158, 2184], [2190, 2206], [2221, 2237], [2290, 2330], [2347, 2357]].some(([a, b]) => d > a && d < b);

// --- What's there: { kind, d, side, w: across, l: along, h, face: which way its front is (-1 inland, 1 the beach's) } ---
const some = (n) => (((Math.sin(n * 127.1 + 3.7) * 43758.5453) % 1) + 1) % 1;
const one = (n, list) => list[Math.floor(some(n) * list.length)];
const SOUTH = JACKSON.side + JACKSON.half + 4 + 6, NORTH = JACKSON.side - JACKSON.half - 4 - 6;
const LANDMARKS = [
  { kind: 'big', d: 2060, side: -66, w: 80, l: 24, h: 10, face: 1, color: 0x1f6b4c, band: 0xc8352f, name: 'BUNNINGS', ink: '#ffffff', back: '#1f6b4c' },
  { kind: 'big', d: 2061, side: -161, w: 110, l: 20, h: 8, face: 1, color: 0xa9a59a, band: 0x6b6d72 },
  { kind: 'big', d: 2116, side: -106, w: 30, l: 23, h: 9, face: 1, color: 0xc5322d, band: 0xe8e3d6, name: 'THE WAREHOUSE', ink: '#ffffff', back: '#c5322d' },
  { kind: 'big', d: 2146, side: -106, w: 32, l: 27, h: 10, face: 1, color: 0xf3c51c, band: 0x1d1d1f, name: "PAK'nSAVE", ink: '#17171a', back: '#f3c51c' },
  { kind: 'green', d: 2110, side: -40, w: 26, l: 13, h: 2 },
  { kind: 'house', d: 2131, side: -33, w: 10, l: 20, h: 6, face: 1, tint: 0xe8dcc0 },
  // along Jackson Street
  { kind: 'shop', d: 2240, side: NORTH, w: 12, l: 12, h: 10, face: 1, color: 0xd9c7a0, name: 'EMPIRE' },
  { kind: 'shop', d: 2235.5, side: SOUTH, w: 12, l: 15, h: 9, face: -1, color: 0x3f6b4c, name: "MURPHY'S LAW" },
  { kind: 'shop', d: 2183.5, side: NORTH, w: 12, l: 9, h: 9, face: 1, color: 0x8a4b3b, name: "SPEIGHT'S ALE HOUSE" },
  { kind: 'shop', d: 2273, side: SOUTH, w: 14, l: 13, h: 11, face: -1, color: 0x3d4a63, name: 'LIGHTHOUSE CINEMA' },
  { kind: 'jail', d: 2286, side: SOUTH, w: 10, l: 10, h: 5, face: -1, name: 'POLICE STATION & JAIL' },
  { kind: 'church', d: 2269, side: -196, w: 20, l: 10, h: 8, face: 1 },
  // and along the beach: the museum, opposite Buick Street; the rowing clubs; the cross; and the wharf, off the end of Victoria Street
  { kind: 'museum', d: 2310, side: 37, w: 10, l: 34, h: 7, face: -1, name: 'PETONE SETTLERS MUSEUM' },
  { kind: 'shed', d: 2198, side: 35, w: 12, l: 12, h: 6, face: -1 }, { kind: 'shed', d: 2229, side: 35, w: 11, l: 11, h: 5, face: -1 },
  { kind: 'cross', d: 2352, side: 31, w: 1.2, l: 1.2, h: 3.4 },
];
const WHARF = [{ kind: 'wharf', d: 2171, side: 112, w: 176, l: 11, h: 10.3, y: -10 }, { kind: 'wharf', d: 2171, side: 211, w: 24, l: 26, h: 10.3, y: -10 }];
const clash = (a, all) => all.some((b) => Math.abs(a.d - b.d) < (a.l + b.l) / 2 && Math.abs(a.side - b.side) < (a.w + b.w) / 2);
export const BUILDINGS = (() => {
  const all = [...LANDMARKS];
  const add = (o) => { if (!clash(o, all)) all.push(o); };
  // (round whatever's there already: no gaps, or you can get out behind them)
  const shops = (from, to, side, face) => {
    const there = all.find((o) => o.side === side && o.d > from && o.d < to && o.kind !== 'house');
    if (there) { if (there.d - there.l / 2 - from > 4) shops(from, there.d - there.l / 2, side, face); if (to - there.d - there.l / 2 > 4) shops(there.d + there.l / 2, to, side, face); return; }
    const n = Math.max(1, Math.round((to - from) / 10.5)), l = (to - from) / n; for (let i = 0; i < n; i++) { const d = from + l * (i + 0.5), k = d * 3 + side; add({ kind: 'shop', d, side, w: 12, l: l - 0.05, h: 6.6 + some(k) * 2.8, face, color: one(k + 1, [0xd8c9a6, 0xb5694f, 0xe7dfcc, 0x8fa9a3, 0xcf9a5c, 0x9a4a3c, 0xc9cfd0, 0xd7b7a5]) }); }
  };
  const house = (d, side, face, turn = false) => add({ kind: 'house', d, side, w: 8.6, l: 8.6, h: 5, face, turn, tint: one(d * 7 + side, [0xf1ead8, 0xe6ddb9, 0xbdd3cd, 0xf3d9a8, 0xe9e9e4, 0xd9c3b4]) });
  const edges = STREETS.map(([name, d, half]) => ({ name, a: d - half - 3, b: d + half + 3 }));
  for (let i = 0; i < edges.length; i++) {
    const from = edges[i].b, to = edges[i + 1]?.a ?? 2460, mid = (from + to) / 2;
    shops(from, Math.min(to, 2434), SOUTH, -1);
    if (i === 0) continue; // (the big shops, and where you park for them)
    for (let d = from + 4.3; d < to - 4; d += 9.6) house(d, -33, 1);
    for (let side = -46; side > SOUTH + 10; side -= 9.8) {
      if (i === 1 && side < -74 && side > -94) continue; // (Union Street)
      if (to - from < 24) house(mid, side, 0, true); else house(from + 4.3, side, 0, true), house(to - 4.3, side, 0, true);
    }
  }
  // the other side of Jackson Street; Bay Street doesn't cross it
  const north = edges.filter((e) => e.name !== BAY);
  shops(2072, north[0].a, NORTH, 1);
  for (let i = 0; i < north.length; i++) { const from = north[i].b, to = north[i + 1]?.a ?? 2450; shops(from, to, NORTH, 1); for (let d = from + 4.3; d < to - 4; d += 9.6) house(d, -190, 1), house(d, -206, 1); }
  return all;
})();
const DUG = [...STREETS.filter(([name]) => name !== BAY).map(([, d, half]) => ({ kind: 'dug', d, side: BACK, w: 2, l: half * 2 + 9, h: 2.2 })), { kind: 'dug', d: 2437, side: JACKSON.side, w: JACKSON.half * 2 + 10, l: 2, h: 2.2 },
  // (and a fence down each end of it)
  ...[2047, 2464].map((d) => ({ kind: 'fence', d, side: -121, w: 194, l: 4, h: 2.4 }))];
// (low enough to go over the top of)
const CARS = Array.from({ length: 16 }, (_, i) => ({ kind: 'car', d: 2112 + (i % 8) * 6 + (i % 3) * 0.4, side: i < 8 ? -62 : -78, w: 4.4, l: 2, h: 1.3, color: one(i + 40, [0xc8cdd2, 0x2f4d78, 0x9f2f2c, 0xf0f0ec, 0x36383d, 0x5f7f86]) })).filter((c) => !clash(c, LANDMARKS));
export const SOLID = [...BUILDINGS, ...WHARF, ...DUG, ...CARS];
export const SIGNS = BUILDINGS.filter((o) => o.name).length + (STREETS.length + 1) * 2;

// --- Drawing it. frame: eastbourne.js's; tri(a, b, c, colour, how light); addSign: its words, which are drawn sharp; flush: what's been drawn so far, done with ---
export function petone({ frame, tri, addSign, flush }) {
  const quad = (a, b, c, d, color, s = 1) => (tri(a, b, c, color, s), tri(a, c, d, color, s));
  const DARK = 0x253348, PALE = 0xf3ead6;
  // a box, in something's own place: u across (+ is the beach's way), v along
  const kit = ({ d, side }) => {
    const p = frame(d), at = (u, y, v) => p(side + u, y, v);
    const box = (u, y, v, w, h, l, color) => {
      const ring = (b) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => at(u + (i * w) / 2, b, v + (j * l) / 2)), a = ring(y), b = ring(y + h);
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(a[i], a[j], b[j], b[i], color, [0.78, 1, 0.56, 0.68][i]); }
      quad(...b, color, 1.15);
    };
    // gable: its ridge goes along (or across, if it's turned)
    const roof = (y, w, l, h, color, turn) => {
      const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => at((i * w) / 2, y, (j * l) / 2)), r = turn ? [at(-w / 2, y + h, 0), at(w / 2, y + h, 0)] : [at(0, y + h, -l / 2), at(0, y + h, l / 2)];
      if (turn) quad(c[0], c[1], r[1], r[0], color, 1.05), quad(c[3], c[2], r[1], r[0], color, 0.72), tri(c[0], c[3], r[0], PALE, 0.8), tri(c[1], c[2], r[1], PALE, 0.95);
      else quad(c[1], c[2], r[1], r[0], color, 1.05), quad(c[0], c[3], r[1], r[0], color, 0.72), tri(c[0], c[1], r[0], PALE, 0.8), tri(c[3], c[2], r[1], PALE, 0.95);
    };
    return { at, box, roof };
  };
  // words, l long, facing (du, dv)
  const words = (at, u, y, v, du, dv, text, l, h, back, ink) => {
    const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
    canvas.width = 1024, canvas.height = Math.round((1024 * h) / l);
    (ctx.fillStyle = back), ctx.fillRect(0, 0, canvas.width, canvas.height), (ctx.fillStyle = ink), (ctx.font = `bold ${Math.round(canvas.height * 0.66)}px sans-serif`), (ctx.textAlign = 'center'), (ctx.textBaseline = 'middle');
    ctx.fillText(text, 512, canvas.height * 0.53, 960);
    const map = new T.CanvasTexture(canvas);
    (map.colorSpace = T.SRGBColorSpace), (map.anisotropy = 4);
    const m = addSign(new T.PlaneGeometry(l, h), { map });
    m.position.set(...at(u, y, v)), m.lookAt(...at(u + du, y, v + dv));
  };
  // The streets: a footpath each side, tar down the middle, a dashed line
  const strip = (d0, d1, a, b, y, color) => { const [p, q] = [frame(d0), frame(d1)]; quad(p(a, y), p(b, y), q(b, y), q(a, y), color, 1); };
  for (const [name, d, half] of STREETS) {
    const p = frame(d), far = name === BAY ? JACKSON.side + JACKSON.half + 4 : -236;
    for (const k of [-1, 1]) for (let side = -23; side > far; side -= 15) { const to = Math.max(far, side - 15); quad(p(side, 0.15, k * half), p(side, 0.15, k * (half + 3)), p(to, 0.15, k * (half + 3)), p(to, 0.15, k * half), 0xb9b4a8, 1); }
    for (let side = -21; side > far; side -= 15) { const to = Math.max(far, side - 15); quad(p(side, 0.2, -half), p(side, 0.2, half), p(to, 0.2, half), p(to, 0.2, -half), 0x4c4f5b, 1); quad(p(side - 4, 0.27, -0.12), p(side - 4, 0.27, 0.12), p(side - 9, 0.27, 0.12), p(side - 9, 0.27, -0.12), PALE, 1); }
  }
  for (let d = JACKSON.from - 6; d < JACKSON.to + 14; d += 8) {
    const { side, half } = JACKSON;
    strip(d, d + 8, side - half - 4, side - half, 0.17, 0xc4b39f), strip(d, d + 8, side + half, side + half + 4, 0.17, 0xc4b39f), strip(d, d + 8, side - half, side + half, 0.24, 0x50525d), strip(d + 1, d + 4.5, side - 0.12, side + 0.12, 0.31, PALE);
  }
  // Union Street, and where you park
  strip(2179, 2208, -93, -75, 0.16, 0x555862);
  for (let d = 2100; d < 2160; d += 10) strip(d, d + 10, -90, -24, 0.16, 0x5b5e68);
  for (let d = 2110; d < 2160; d += 6) for (const s of [-62, -78]) strip(d - 1.6, d - 1.4, s - 3, s + 3, 0.24, PALE);

  const ROOFS = [0x9d4438, 0x4f6a72, 0x3f6150, 0x7c8287, 0x8a5142];
  const draw = {
    big({ l, w, h, face, color, band, name, ink, back }, { at, box }) {
      box(0, -1, 0, w, h + 1, l, color), box(0, h - 1.6, 0, w + 0.3, 1, l + 0.3, band);
      for (let v = -l / 2 + 3; v < l / 2 - 1; v += 4) box(face * (w / 2 + 0.05), 0, v, 0.2, 3.4, 3, 0x2b3a4d);
      for (let u = -w / 2 + 6; u < w / 2; u += 10) for (const s of [-1, 1]) box(u, 0, s * (l / 2), 0.5, h - 1.6, 0.4, band);
      if (name) words(at, face * (w / 2 + 0.3), h - 3.8, 0, face, 0, name, l * 0.86, 2.9, back, ink);
    },
    shop({ d, l, w, h, face, color, name }, { at, box }) {
      const f = face * (w / 2);
      box(0, -1, 0, w, h + 1, l, color);
      // the top of it: a parapet, and a cornice under that
      const k = some(d * 11); box(f - face * 0.3, h, 0, 0.9, 0.8, l, color), box(f, h - 0.5, 0, 0.7, 0.35, l, PALE);
      if (k > 0.55) box(f - face * 0.3, h + 0.8, 0, 0.9, 0.9, l * 0.42, color); else if (k > 0.25) for (const s of [-1, 1]) box(f - face * 0.3, h + 0.8, s * l * 0.44, 1, 0.7, 0.9, PALE);
      // windows upstairs, a verandah over the footpath, and the shop under it
      const n = Math.max(2, Math.round(l / 3.4));
      for (let i = 0; i < n; i++) { const v = ((i + 0.5) / n - 0.5) * (l - 1); box(f, 4.3, v, 0.2, Math.max(1.3, h - 5.6), 1.5, DARK), box(f + face * 0.06, 4.1, v, 0.3, 0.22, 1.9, PALE); }
      box(f + face * 1.7, 3.35, 0, 3.4, 0.28, l, one(d + 5, [0x6b2f2a, 0x2f5348, 0x3a4560, 0x77706a])), box(f + face * 3.4, 3.1, 0, 0.14, 0.75, l, one(d + 8, [0xe8dfca, 0xd6a13f, 0x8fb0a8, 0xc46a4c]));
      box(f, 0.5, 0, 0.16, 2.5, l - 1.4, 0x33465c), box(f + face * 0.05, 0, 0, 0.2, 0.5, l - 0.6, 0x5c4a42);
      for (const s of [-1, 1]) box(f + face * 3.1, 0, s * (l / 2 - 0.5), 0.16, 3.3, 0.16, PALE);
      if (name) words(at, f + face * 0.45, h - 1.35, 0, face, 0, name, l * 0.84, 1.25, '#1e2636', '#f6e9c8');
    },
    house({ d, side, l, w, h, face, turn, tint }, { box, roof }) {
      const c = one(d * 5 + side, ROOFS), b = h - 1;
      box(0, -1, 0, w - 0.6, b + 1, l - 0.6, tint), roof(b, w, l, 2.3, c, turn);
      if (turn) for (const s of [-1, 1]) { for (const u of [-2.2, 2.2]) box(u, 1.3, s * (l / 2 - 0.28), 1.5, 1.6, 0.16, DARK), box(u, 1.05, s * (l / 2 - 0.26), 1.9, 0.2, 0.26, PALE); box(0, 0, s * (l / 2 - 0.28), 1.1, 2.5, 0.16, c); }
      else for (const s of [-1, 1]) { for (let v = -l / 2 + 2.1; v < l / 2 - 1; v += 4.4) box(s * (w / 2 - 0.28), 1.3, v, 0.16, 1.6, 1.5, DARK), box(s * (w / 2 - 0.26), 1.05, v, 0.26, 0.2, 1.9, PALE); box(s * (w / 2 - 0.28), 0, 0, 0.16, 2.5, 1.1, c); }
      if (face) box(face * (w / 2 + 0.5), b - 0.7, 0, 1.8, 0.2, l - 1, c);
      box(-1.6, b + 0.5, 1.8, 0.8, 2.6, 0.8, 0x8c4c3b);
    },
    jail({ l, w, h, face, name }, { at, box, roof }) {
      box(0, -1, 0, w - 0.6, h, l - 0.6, 0xe9dfc6), roof(h - 1, w, l, 2.2, 0x8d3f34);
      for (const v of [-3, 3]) box(face * (w / 2 - 0.26), 1.2, v, 0.2, 1.8, 1.4, DARK), box(face * (w / 2 - 0.22), 0.95, v, 0.3, 0.2, 1.8, 0x8d3f34);
      box(face * (w / 2 - 0.26), 0, 0, 0.2, 2.6, 1.3, 0x3a4f78);
      words(at, face * (w / 2 + 0.1), h - 1.5, 0, face, 0, name, 7.6, 0.8, '#23324f', '#f6e9c8');
    },
    church({ l, w, h, face }, { at, box, roof }) {
      box(0, -1, 0, w, h - 2, l, PALE), roof(h - 3, w + 0.6, l + 0.6, 5, 0x5d6b73, true);
      const u = face * (w / 2 - 1.6), base = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => at(u + i * 1.9, 12, j * 1.9));
      box(u, 0, 0, 3.6, 12, 3.6, PALE), box(u, 8.6, 0, 3.7, 1.8, 1.4, DARK), box(u, 8.6, 0, 1.4, 1.8, 3.7, DARK);
      for (let i = 0; i < 4; i++) tri(base[i], base[(i + 1) % 4], at(u, 20, 0), 0x5d6b73, [0.8, 1.05, 0.7, 0.85][i]);
    },
    // cream, flat on top, long and low with a tall glass middle; and the bows of the Aurora coming out of the front of it
    museum({ l, w, h, face, name }, { at, box }) {
      const f = face * (w / 2), cream = 0xeee2c4;
      for (const s of [-1, 1]) { box(0, -1, s * l * 0.33, w - 1.5, h - 1.2, l * 0.34, cream), box(0, h - 2.4, s * l * 0.33, w - 1.1, 0.4, l * 0.345, 0xd8c7a0); for (let i = -1; i < 2; i++) box(f - face * 0.7, 1.2, s * l * 0.33 + i * 3.2, 0.2, 2.2, 1.6, DARK); }
      box(0, -1, 0, w, h + 3, 11.5, cream), box(0, h + 1.9, 0, w + 0.4, 0.5, 11.9, 0xd8c7a0);
      for (const s of [-1, 1]) for (let i = -1; i < 2; i++) box(s * (w / 2), 1, i * 2.9, 0.2, 5.6, 1.9, 0x4f7f93);
      const bow = (y, k) => [at(f, y, -2 * k), at(f + face * 4.6 * k, y + 0.6, 0), at(f, y, 2 * k)], [a, b] = [bow(0.1, 0.5), bow(4.2, 1)];
      quad(a[0], a[1], b[1], b[0], 0x7a4b34, 0.95), quad(a[2], a[1], b[1], b[2], 0x7a4b34, 0.7), tri(...b, 0xa67a52, 1.1);
      words(at, f + face * 0.3, h + 0.9, 0, face, 0, name, 10.6, 1, '#eee2c4', '#3c3a44');
    },
    shed({ l, w, h, face }, { box, roof }) {
      box(0, -1, 0, w, h - 1, l, 0xdfe4e2), roof(h - 2, w + 0.5, l + 0.5, 2.2, 0x35618a, true);
      for (const s of [-1, 1]) for (const v of [-l / 4, l / 4]) box(s * (w / 2), 0, v, 0.2, 3, l * 0.38, 0x35618a);
      void face;
    },
    cross(_, { box }) { box(0, 0, 0, 1.2, 0.6, 1.2, 0x9a9da0), box(0, 0.6, 0, 0.4, 2.8, 0.55, 0xb4b6b4), box(0, 2.3, 0, 0.4, 0.45, 1.7, 0xb4b6b4); },
    // (left alone: trees, and a hedge round them)
    green({ w, l, h }, { box }) {
      box(0, 0, 0, w, 0.25, l, 0x6f8f46);
      for (const s of [-1, 1]) box((s * w) / 2, 0, 0, 1, h, l, 0x3e6a3c), box(0, 0, (s * l) / 2, w, h, 1, 0x3e6a3c);
      for (const [u, v] of [[-8, 2], [-1, -3], [7, 2]]) box(u, 0, v, 0.6, 4, 0.6, 0x5a4436), box(u, 3, v, 4.4, 3, 4.4, 0x35633f), box(u, 5.4, v, 2.8, 1.8, 2.8, 0x427347);
    },
    wharf({ w, l, h, y }, { box }) {
      box(0, y + h - 0.5, 0, w, 0.5, l, 0x8d6a4d);
      for (let u = -w / 2 + 0.6; u < w / 2; u += 3) box(u, y + h, 0, 0.14, 0.03, l, 0x6e503a);
      for (let u = -w / 2 + 3; u < w / 2; u += 9) for (const s of [-1, 1]) box(u, y - 4, s * (l / 2 - 0.6), 0.7, h + 3.6, 0.7, 0x4a3a33);
      for (const s of [-1, 1]) box(0, y + h, s * (l / 2 - 0.2), w, 0.3, 0.3, 0x5f4534);
    },
    // road cones and barriers, which there usually are
    dug({ w, l }, { box }) {
      const along = l > w, n = Math.floor((along ? l : w) / 3);
      for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2) * 3, [u, v] = along ? [0, t] : [t, 0]; box(u, 1.1, v, along ? 0.25 : 2.8, 0.6, along ? 2.8 : 0.25, i % 2 ? 0xf3ead6 : 0xe86a24), box(u, 0, v, 0.3, 1.9, 0.3, 0x55565c), box(u + (along ? 1.4 : 0), 0, v + (along ? 0 : -1.4), 0.55, 1.1, 0.55, 0xf06a1f); }
    },
    fence({ w, l, h }, { box }) { box(0, -0.5, 0, w, h + 0.5, l, 0x7d6853); for (let u = -w / 2; u <= w / 2; u += 5) box(u, 0, 0, 0.35, h + 0.3, l + 0.3, 0x5f4d3d); },
    car({ w, l, color }, { box }) { box(0, 0.3, 0, w, 0.65, l, color), box(-0.2, 0.9, 0, w * 0.52, 0.5, l * 0.86, DARK); for (const s of [-1, 1]) box(s * w * 0.32, 0, 0, 0.7, 0.6, l + 0.1, 0x1b1c20); },
  };
  // (in pieces, so whatever's behind you isn't drawn)
  flush();
  let piece = 0;
  for (const o of [...SOLID].sort((a, b) => a.d - b.d)) { if (Math.floor(o.d / 70) !== piece) (piece = Math.floor(o.d / 70)), flush(); draw[o.kind](o, kit(o)); }
  // what the streets are called, on a post at each end of them
  const post = (d, side, text, du, dv) => { const { at, box } = kit({ d, side }); box(0, 0, 0, 0.2, 4.4, 0.2, 0x7b8087), words(at, du * 0.15, 4.1, dv * 0.15, du, dv, text, 4.6, 0.95, '#0e5a41', '#ffffff'); };
  for (const [name, d, half] of STREETS) post(d - half - 1.5, -23.5, name, 1, 0), post(d + half + 1.5, JACKSON.side + JACKSON.half + 2, name, -1, 0);
  post(2079, JACKSON.side + JACKSON.half + 2, 'Jackson St', 0, 1), post(2427, JACKSON.side + JACKSON.half + 2, 'Jackson St', 0, -1);
}
