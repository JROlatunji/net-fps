// What level 4's machines are made out of (the Groom, Jan 2: made again the way everybody's armour was for level 3's last fight): forge.js's flat faces, and one picture of hard pixels
// for each of you, in your own colours, with Bridezilla's ivory, gold and ruby the same on everybody's. It's twice as fine as the armour's, for being ten times as big.
import * as T from 'three';
import { Forge } from './forge.js';
import { ARMS } from './guns.js';

const CELL = 64, ALL = CELL * 4;
export const [COLOUR, DARK, PALE, GOLD, RUBBER, RUBY, IVORY, LIGHT, TREAD, SCALES, CRYSTAL, WHEEL, BONE, TRIM, IRON, EYE] = Array.from({ length: 16 }, (_, i) => i);
// (Jamal's are his armour's: forge.js has those, and guns.js only his rifle's)
const OWN = {
  groom: [0x35176c, 0x7439c8, 0xc6d0ea, 0xf0b23a, 0x37d4f0],
  // (the Best Man's gun's all gold, and gold on gold's a blur: the burgundy's his armour's)
  bestman: [0x3a1424, 0x96304a, 0xffe2a6, 0xfbb62a, 0xffc14d],
};

const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const rgb = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const mix = (a, b, k) => { const [p, q] = [rgb(a), rgb(b)]; return p.map((v, i) => Math.round(v + (q[i] - v) * k)).reduce((n, v) => n * 256 + v, 0); };
const dim = (v, k) => mix(v, 0x0a0618, k), up = (v, k) => mix(v, 0xffffff, k);
// A plate: lit from above in steps, a bright edge up and left and a dark one down and right; a seam or two let into it, rivets in the corners, scuffs, and chips along the edges
const plate = (v, { seam = true, worn = 1, lo = 0.42, hi = 0.16 } = {}) => (x, y) => {
  const edge = up(v, 0.55), dark = dim(v, 0.72);
  if (x < 2 || y < 2) return some((x + y) >> 2, 7) < 0.16 * worn ? dim(v, 0.3) : edge;
  if (x > 61 || y > 61) return dark;
  const band = Math.floor((1 - y / CELL) * 6 + 0.5 * ((x + y) % 2)) / 6;
  let c = mix(dim(v, lo), up(v, hi), band);
  if (seam) {
    if (y === 40 || (x === 44 && y > 40)) return dark;
    if (y === 41 || (x === 45 && y > 41)) return mix(c, edge, 0.45);
    for (const [a, b] of [[7, 7], [56, 7], [7, 56], [56, 56]]) { const d = Math.hypot(x - a, y - b); if (d < 1.6) return edge; if (d < 2.9) return dark; }
  }
  const s = Math.abs(x + y * 0.7 - 58);
  if (s < 4) c = mix(c, edge, 0.3);
  const k = some((x >> 2) * 13 + (y >> 1) * 57, 3);
  return k < 0.03 * worn ? mix(c, dark, 0.35) : k > 1 - 0.02 * worn ? mix(c, edge, 0.4) : c;
};
// (no paint on it, and nobody in: primer, and the lights are off)
const BARE = [0x7d8698, 0xbcc4d2, 0xe6eaf1, 0x98a2b4, 0x8f9ab0];
function bare() {
  const [dark, main, pale, foil] = BARE, quiet = { seam: false, worn: 0.4 };
  return { ...squares(BARE), [GOLD]: plate(foil, quiet), [IVORY]: plate(pale, { worn: 0.4 }), [TRIM]: plate(dim(foil, 0.14), quiet), [RUBY]: (x, y) => facet(x, y, dim(main, 0.12), up(main, 0.5)),
    [CRYSTAL]: (x, y) => facet(x, y, main, up(main, 0.6)), [LIGHT]: plate(dark, quiet), [EYE]: (x, y) => (x < 4 || y < 4 || x > 59 || y > 59 ? foil : 0x3b4254), [BONE]: plate(pale, quiet), [IRON]: plate(dim(foil, 0.2), quiet) };
}
function squares([dark, main, pale, foil, light]) {
  const wheel = (x, y) => {
    const [a, b] = [x - 31.5, y - 31.5], d = Math.hypot(a, b), t = (Math.atan2(b, a) / (Math.PI * 2)) * 6;
    const lit = a + b < 0;
    if (d > 31) return 0x14121e;
    if (d > 25) return lit ? 0x4a485c : 0x24222f;
    if (d > 21) return lit ? up(foil, 0.3) : dim(foil, 0.35);
    if (d < 8) return d < 4 ? dim(foil, 0.5) : lit ? up(foil, 0.25) : foil;
    return Math.abs(t - Math.round(t)) < 0.16 ? (lit ? up(main, 0.15) : main) : dim(main, 0.68);
  };
  return {
    [COLOUR]: plate(main), [DARK]: plate(dark), [PALE]: plate(pale), [GOLD]: plate(mix(foil, 0xffb020, 0.7), { seam: false, lo: 0.12, hi: 0.4, worn: 0.4 }),
    [IVORY]: plate(0xfff3df, { lo: 0.07, hi: 0.5, worn: 0.5 }), [IRON]: plate(0x5a5a72, { seam: false }),
    [RUBBER]: (x, y) => (y % 10 < 2 ? 0x0b0a14 : y % 10 === 2 ? 0x47445c : (x + y) % 8 === 0 ? 0x2c2a3c : 0x1e1c2a),
    [TREAD]: (x, y) => { const v = y % 16; return v < 3 ? 0x0c0b14 : v === 3 ? 0x8c8aa2 : v < 9 ? (x % 21 < 2 ? 0x1c1a28 : 0x56546a) : v < 11 ? 0x3a384a : 0x232130; },
    [RUBY]: (x, y) => facet(x, y, 0xd8124c, 0xff8fae), [CRYSTAL]: (x, y) => facet(x, y, main, up(mix(main, light, 0.4), 0.5)),
    // (hide: rows of scales, each lit along the top of it, and darker towards the belly)
    [SCALES]: (x, y) => {
      const r = Math.floor(y / 8), a = (x + (r % 2) * 5) % 10 - 4.5, b = y % 8, d = Math.hypot(a, b - 1);
      const base = mix(up(main, 0.12), dim(main, 0.5), Math.floor((y / CELL) * 5) / 5);
      return d > 5.6 ? dim(base, 0.34) : b < 2 && Math.abs(a) < 3 ? up(base, 0.18) : some(r * 31 + Math.floor((x + (r % 2) * 5) / 10), 5) < 0.13 ? mix(base, dark, 0.3) : base;
    },
    [LIGHT]: (x, y) => (y % 16 < 3 ? dim(light, 0.35) : x < 5 || x > 58 ? light : up(light, 0.55)),
    [WHEEL]: wheel,
    [BONE]: (x, y) => { const c = mix(0xfff6dc, 0xb98f5c, Math.floor((y / CELL) * 5) / 6); return some(x * 3, 2) < 0.14 ? mix(c, 0x8a6238, 0.3) : c; },
    [TRIM]: (x, y) => (y < 5 || y > 58 ? up(foil, 0.5) : y < 8 || y > 55 ? dim(foil, 0.5) : (x >> 3) % 2 === (y >> 3) % 2 ? 0xe0921c : 0xffbe3c),
    [EYE]: (x, y) => { const a = Math.abs(x - 31.5), b = Math.abs(y - 31.5); return a * 1.5 + b * 0.6 < 9 ? 0x120614 : a + b > 40 ? light : a + b > 24 ? up(light, 0.3) : 0xffffff; },
  };
}
// (cut stone: four faces to it, and a glint)
function facet(x, y, v, glint) {
  const a = x - 31.5, b = y - 31.5;
  if (x < 2 || y < 2 || x > 61 || y > 61) return dim(v, 0.5);
  if (Math.abs(a + b + 16) < 3) return glint;
  if (Math.abs(a) < 13 && Math.abs(b) < 13) return a + b < 0 ? up(v, 0.34) : up(v, 0.08);
  return Math.abs(a) > Math.abs(b) ? (a < 0 ? up(v, 0.16) : dim(v, 0.45)) : b < 0 ? up(v, 0.24) : dim(v, 0.3);
}
const SHINES = { [LIGHT]: 1, [EYE]: 1, [CRYSTAL]: 0.34, [RUBY]: 0.34, [GOLD]: 0.34, [TRIM]: 0.34, [IVORY]: 0.16 };

const made = new Map();
function pictures(colours) {
  if (typeof document === 'undefined') return {}; // (the tests that only want the shapes)
  const key = String(colours);
  if (!made.has(key)) {
    const how = colours === BARE ? bare() : squares(colours);
    made.set(key, [false, true].map((lit) => {
      const canvas = Object.assign(document.createElement('canvas'), { width: ALL, height: ALL });
      const c = canvas.getContext('2d'), d = c.createImageData(ALL, ALL);
      for (let y = 0; y < ALL; y++) for (let x = 0; x < ALL; x++) {
        const n = Math.floor(x / CELL) + 4 * Math.floor(y / CELL), k = lit ? SHINES[n] ?? 0.1 : 1;
        d.data.set([...rgb(how[n](x % CELL, y % CELL)).map((v) => v * k), 255], (y * ALL + x) * 4);
      }
      c.putImageData(d, 0, 0);
      const t = new T.CanvasTexture(canvas);
      t.colorSpace = T.SRGBColorSpace, t.magFilter = t.minFilter = T.NearestFilter, t.generateMipmaps = false;
      return t;
    }));
  }
  const [map, emissiveMap] = made.get(key);
  return { map, emissiveMap, emissive: 0xffffff };
}

// What one of you is made of: give it what to hang a shape on, and how to make it. One thing to draw each
// Just the coat of paint, for whoever's in it, or nobody (hangar.js). steel: the sword's blade
const STEEL = [0x223a5e, 0x8cc4ee, 0xf2faff, 0xffb433, 0x56fcff];
export const steelwork = { colors: STEEL };
export const coat = (who, steel) => ({ ...pictures(!who ? BARE : steel ? STEEL : OWN[who] ?? ARMS.find((a) => a.who === who)?.colours ?? BARE), side: T.DoubleSide });
export function smith(u, lambert) {
  const material = lambert({ ...pictures(OWN[u.pilot?.char] ?? u.colors), side: T.DoubleSide });
  return (parent, make) => {
    const f = new Forge().on(0);
    make(f);
    const m = new T.Mesh(f.geometry(false), material);
    (m.userData.forged = true), (m.userData.steel = u === steelwork);
    parent.add(m);
    return m;
  };
}

// --- Ways of standing things, for Forge.on(0, …) ---
const turned = (x, y, z, rx, ry = 0, rz = 0) => new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz)).setPosition(x, y, z);
export const at = (x, y, z, rx = 0, ry = 0, rz = 0) => turned(x, y, z, rx, ry, rz);
// (rings along z, not up y: [z, half as wide, half as tall, x, y, what])
export const ahead = (f, rings, n = 8, sw = COLOUR, ends = true, m = null) => {
  const lie = new T.Matrix4().makeRotationX(Math.PI / 2);
  return f.on(0, m ? m.clone().multiply(lie) : lie).loft(rings.map(([z, w, h, x = 0, y = 0, s]) => [z, w, h, x, -y, s]), n, sw, ends).on(0);
};
// (and along x: a pin)
export const across = (f, rings, n = 8, sw = IRON) => f.on(0, new T.Matrix4().makeRotationZ(-Math.PI / 2)).loft(rings.map(([x, r, s]) => [x, r, r, 0, 0, s]), n, sw).on(0);
// a cut stone, set in gold, facing out of the front
export const stone = (f, x, y, z, r, h, sw = RUBY) => f.plate([[x, y + h], [x + r, y], [x, y - h], [x - r, y]], z, 0.2, sw, GOLD, 0.7);
// a tooth, a claw, a horn: from here, to there
export const fang = (f, a, b, r, sw = BONE) => {
  const d = b.map((v, i) => v - a[i]), side = Math.abs(d[0]) > Math.abs(d[2]) ? [0, 0, 1] : [1, 0, 0];
  return f.blade([[...a, r, r], [...b, 0.001, 0.001]], side, sw);
};
