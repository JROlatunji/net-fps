// What everybody's armour and guns are made out of (regalia.js, arsenal.js): flat faces, few of them, and one little picture between the lot, all hard pixels, as everything else in the
// game is. The picture's drawn here, so there's no file for it. It has a second one, for what of it shines by itself.
import * as THREE from 'three';

const CELL = 32; // (pixels a square of it is, and there are sixteen)
const ALL = CELL * 4;
export const [PURPLE, DEEP, SILVER, GOLD, WEAVE, SATIN, SHIRT, GLOW, CLOTH, CRYSTAL, BLACK, FOIL, RUBBER, TRIM, CORK, CORE] = Array.from({ length: 16 }, (_, i) => i);
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const rgb = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
// a plate: lighter at the top than the bottom, a bright edge up and left, a dark one down and right, and scuffed
const plate = (lo, hi, edge, dark, worn = 0.018) => (x, y) => {
  if (x === 0 || y === 0) return edge;
  if (x === CELL - 1 || y === CELL - 1) return dark;
  const band = Math.floor((1 - y / CELL) * 5 + 0.5 * ((x + y) % 2)) / 5;
  const streak = Math.abs(x + y * 0.7 - 30) < 2.4 ? 0.35 : 0;
  const c = mix(lo, hi, Math.min(1, band * 0.85 + streak));
  return some(x * 57 + y, 3) < worn ? mix(c, edge, 0.55) : c;
};
const mix = (a, b, k) => { const [p, q] = [rgb(a), rgb(b)]; return p.map((v, i) => Math.round(v + (q[i] - v) * k)).reduce((n, v) => n * 256 + v, 0); };
// c: this one's colours, [main, second, pale, foil, light], or nothing for Jamal's
const paint = (c) => {
  const [dim, up] = [(v, k) => mix(v, 0x000000, k), (v, k) => mix(v, 0xffffff, k)];
  const of = (v) => plate(dim(v, 0.5), up(v, 0.14), up(v, 0.55), dim(v, 0.74));
  const [main, second, pale, foil, light] = c ?? [];
  return { ...PAINT, ...(c ? {
    [PURPLE]: of(second), [DEEP]: of(dim(main, 0.12)), [SILVER]: of(pale), [GOLD]: of(foil),
    [GLOW]: (x, y) => (y % 8 < 2 ? dim(light, 0.3) : x < 3 || x > 28 ? light : up(light, 0.6)),
    [CLOTH]: (x, y) => { const v = (y + Math.abs(x - 15.5) * 0.8) % 16; return x < 2 || x > 29 ? foil : v < 2 ? up(second, 0.25) : v < 9 ? main : dim(main, 0.35); },
    [CRYSTAL]: (x, y) => { const d = x - 15.5; return Math.abs(d + y * 0.3 - 5) < 1.2 ? up(light, 0.6) : x < 1 || x > 30 ? up(second, 0.5) : d < -y * 0.3 + 5 ? up(second, 0.1) : dim(second, 0.35); },
    [TRIM]: (x, y) => (y < 3 || y > 28 ? up(foil, 0.45) : (x >> 2) % 2 === (y >> 2) % 2 ? dim(foil, 0.2) : foil),
  } : {}) };
};
const PAINT = {
  [PURPLE]: plate(0x3b1a78, 0x8c4be0, 0xc99bff, 0x220d4a),
  [DEEP]: plate(0x1d0f45, 0x46218c, 0x7a46c8, 0x120828),
  [SILVER]: plate(0x6f7ea6, 0xe6ecfa, 0xffffff, 0x3d4768),
  [GOLD]: plate(0x9a5a14, 0xffcf52, 0xfff2b0, 0x5c300c),
  [WEAVE]: (x, y) => (y % 8 === 0 ? 0x0a0a16 : y % 8 === 1 ? 0x3a3560 : (x + y) % 4 === 0 ? 0x26233f : 0x181629),
  [SATIN]: (x, y) => (x < 2 || y < 2 ? 0x54487c : mix(0x0d0b18, 0x352d55, Math.max(0, 1 - Math.abs(x - y * 0.6 - 6) / 7))),
  // (pleats, and three gold studs down the middle of them)
  [SHIRT]: (x, y) => { const s = Math.hypot(x - 15.5, (y % 11) - 5.5); return s < 1.6 ? 0xfff2b0 : s < 2.8 ? 0xc07a1c : x === 11 || x === 20 ? 0x7f7a96 : x % 4 === 0 ? 0xb9b6cc : x % 4 === 1 ? 0xffffff : 0xe9e4ee; },
  [GLOW]: (x, y) => (y % 8 < 2 ? 0x1fb0d8 : x < 3 || x > 28 ? 0x37d4f0 : 0xb8ffff),
  [CLOTH]: (x, y) => { const v = (y + Math.abs(x - 15.5) * 0.8) % 16; return x < 2 || x > 29 ? 0xe0a32c : v < 2 ? 0x9b5cf0 : v < 9 ? 0x35176c : 0x24104c; },
  [CRYSTAL]: (x, y) => { const d = x - 15.5; const c = d < -y * 0.3 + 5 ? 0x6a2fc4 : 0x431a8c; return Math.abs(d + y * 0.3 - 5) < 1.2 ? 0xe2bcff : x < 1 || x > 30 ? 0xb886ff : some(x * 31 + y * 7, 5) < 0.02 ? 0xa566f4 : c; },
  [BLACK]: plate(0x0a0a13, 0x2b2b3d, 0x5a5a76, 0x040408),
  [FOIL]: (x, y) => { const k = some(Math.floor((x + (y >> 1)) / 3) * 13 + Math.floor((y - (x >> 1)) / 3) * 7, 2); return k < 0.25 ? 0x9a5a14 : k < 0.6 ? 0xe0a32c : k < 0.9 ? 0xffd968 : 0xfff6cc; },
  [RUBBER]: (x, y) => (y % 6 === 0 ? 0x07070d : y % 6 === 1 ? 0x35344a : 0x1a1a28),
  [TRIM]: (x, y) => (y < 3 || y > 28 ? 0xffe28a : (x >> 2) % 2 === (y >> 2) % 2 ? 0xcf8a22 : 0xf2b63c),
  [CORK]: (x, y) => (some(x * 7 + y * 31, 4) < 0.12 ? 0x8a5526 : some(x * 7 + y * 31, 4) > 0.9 ? 0xe0a565 : 0xc68040),
  [CORE]: (x, y) => ((x + y) % 7 === 0 ? 0xffe9a0 : 0xfff9dd),
};
const SHINES = { [GLOW]: 1, [CORE]: 1, [CRYSTAL]: 0.62, [GOLD]: 0.4, [FOIL]: 0.45, [TRIM]: 0.4, [SHIRT]: 0.36 };
const made = new Map();
// own: somebody's own squares, over the top of those (breakfast.js)
function pictures(colours, own) {
  const key = String(colours) + (own?.key ?? '');
  if (made.has(key)) return made.get(key);
  const how = { ...paint(colours), ...own };
  made.set(key, [false, true].map((lit) => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = ALL;
    const c = canvas.getContext('2d');
    const d = c.createImageData(ALL, ALL);
    for (let y = 0; y < ALL; y++) for (let x = 0; x < ALL; x++) {
      const n = Math.floor(x / CELL) + 4 * Math.floor(y / CELL);
      const k = lit ? how[n].lit?.(x % CELL, y % CELL) ?? SHINES[n] ?? 0.3 : 1;
      d.data.set([...rgb(how[n](x % CELL, y % CELL)).map((v) => v * k), 255], (y * ALL + x) * 4);
    }
    c.putImageData(d, 0, 0);
    const t = new THREE.CanvasTexture(canvas);
    (t.colorSpace = THREE.SRGBColorSpace), (t.magFilter = t.minFilter = THREE.NearestFilter), (t.generateMipmaps = false);
    return t;
  }));
  return made.get(key);
}
export function forged(game, colours, own) {
  const [map, emissiveMap] = pictures(colours, own);
  return game.lambert({ map, emissiveMap, emissive: 0xffffff, side: THREE.DoubleSide });
}

const _v = new THREE.Vector3();
export class Forge {
  constructor() {
    Object.assign(this, { p: [], uv: [], b: [], at: new THREE.Matrix4(), bone: 0, turn: null });
  }
  // everything from here on: moved like this, and on this bone (or, given two and how much of the first by height: soft)
  on(bone, at = null) {
    (this.bone = bone), this.at.copy(at ?? new THREE.Matrix4());
    return this;
  }
  tri(a, b, c, ua, ub, uc, sw) {
    for (const [v, u] of [[a, ua], [b, ub], [c, uc]]) {
      _v.set(...v).applyMatrix4(this.at);
      this.p.push(_v.x, _v.y, _v.z);
      const [x, y] = [sw % 4, Math.floor(sw / 4)];
      this.uv.push((x * CELL + 0.5 + u[0] * (CELL - 1)) / ALL, 1 - (y * CELL + 0.5 + (1 - u[1]) * (CELL - 1)) / ALL);
      this.b.push(...(Array.isArray(this.bone) ? this.bone : [this.bone, this.bone, 1]));
    }
    return this;
  }
  // (from the bottom left, round)
  quad(a, b, c, d, sw) {
    return this.tri(a, b, c, [0, 0], [1, 0], [1, 1], sw).tri(a, c, d, [0, 0], [1, 1], [0, 1], sw);
  }
  // a block, thinner at one end if you like: [half as wide, half as deep, x, z] at the bottom and at the top
  block(y0, y1, lo, hi, sw, front = sw, cap = sw) {
    const ring = (y, [w, d, x = 0, z = 0]) => [[x - w, y, z + d], [x + w, y, z + d], [x + w, y, z - d], [x - w, y, z - d]];
    const [a, b] = [ring(y0, lo), ring(y1, hi)];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; this.quad(a[i], a[j], b[j], b[i], i ? sw : front); }
    this.quad(b[0], b[1], b[2], b[3], cap);
    return this.quad(a[3], a[2], a[1], a[0], cap);
  }
  box(x, y, z, w, h, d, sw, front = sw, cap = sw) {
    return this.block(y - h / 2, y + h / 2, [w / 2, d / 2, x, z], [w / 2, d / 2, x, z], sw, front, cap);
  }
  // rings, one over another: [y, w, d, x, z, what it's made of from here to the next]. n sides, starting `from` round
  loft(rings, n = 8, sw = PURPLE, ends = true, from = 0.5) {
    const at = rings.map(([y, w, d, x = 0, z = 0]) => Array.from({ length: n }, (_, i) => { const a = ((i + from) / n) * Math.PI * 2; return [x + w * Math.sin(a), y, z + d * Math.cos(a)]; }));
    for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n; const s = rings[k][5] ?? sw; this.quad(at[k][i], at[k][j], at[k + 1][j], at[k + 1][i], Array.isArray(s) ? s[i % s.length] : s); }
    if (ends) for (const k of [0, rings.length - 1]) for (let i = 1; i < n - 1; i++) this.tri(at[k][0], at[k][i], at[k][i + 1], [0, 0], [1, 0], [1, 1], rings[Math.min(k, rings.length - 2)][5]?.[0] ?? (typeof rings[Math.min(k, rings.length - 2)][5] === 'number' ? rings[Math.min(k, rings.length - 2)][5] : sw));
    return this;
  }
  // a flat plate, cut to a shape (x, y, going round it), its front face in from the edge: sw the face, rim the edge of it
  plate(list, z, deep, sw, rim = TRIM, inset = 0.82) {
    const n = list.length;
    const [cx, cy] = [0, 1].map((k) => list.reduce((s, p) => s + p[k], 0) / n);
    const [xs, ys] = [0, 1].map((k) => [Math.min(...list.map((p) => p[k])), Math.max(...list.map((p) => p[k]))]);
    const uv = ([x, y]) => [(x - xs[0]) / (xs[1] - xs[0]), (y - ys[0]) / (ys[1] - ys[0])];
    const inner = list.map(([x, y]) => [cx + (x - cx) * inset, cy + (y - cy) * inset]);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      this.tri([cx, cy, z + deep * 1.25], [...inner[i], z + deep], [...inner[j], z + deep], uv([cx, cy]), uv(inner[i]), uv(inner[j]), sw);
      this.quad([...list[i], z + deep * 0.35], [...list[j], z + deep * 0.35], [...inner[j], z + deep], [...inner[i], z + deep], rim);
      this.quad([...list[i], z], [...list[j], z], [...list[j], z + deep * 0.35], [...list[i], z + deep * 0.35], rim);
    }
    return this;
  }
  // a blade: along these points, [x, y, z, how wide, how thick], sharp both sides; wide: which way across is. The last of it's a point
  blade(pts, wide, sw, back = sw) {
    const w = new THREE.Vector3(...wide).normalize();
    const rings = pts.map(([x, y, z, a, t], i) => {
      const [p, q] = [pts[Math.max(0, i - 1)], pts[Math.min(pts.length - 1, i + 1)]];
      const f = new THREE.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]).normalize();
      const o = new THREE.Vector3().crossVectors(f, w).normalize();
      return [[w, a], [o, t], [w, -a], [o, -t]].map(([v, k]) => [x + v.x * k, y + v.y * k, z + v.z * k]);
    });
    for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; this.quad(rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i], i < 2 ? sw : back); }
    return this;
  }
  geometry(skinned = true) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)), g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    if (skinned) {
      const [i, w] = [[], []];
      for (let k = 0; k < this.b.length; k += 3) i.push(this.b[k], this.b[k + 1], 0, 0), w.push(this.b[k + 2], 1 - this.b[k + 2], 0, 0);
      g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(i, 4)), g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(w, 4));
    }
    g.computeVertexNormals();
    return g;
  }
}
// A matrix that stands something up along a limb: its middle at a, up towards b
export function along(a, b) {
  const y = b.clone().sub(a).normalize();
  const z = new THREE.Vector3(0, 0, 1).addScaledVector(y, -y.z).normalize();
  const x = new THREE.Vector3().crossVectors(y, z);
  return new THREE.Matrix4().makeBasis(x, y, z).setPosition(a);
}
