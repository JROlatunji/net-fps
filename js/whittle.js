// The other agent's armour and weapons (animations/party-transformations on claude/party-transformations; the Groom's), made again the way Jamal's armour was: the same shapes in the same
// places, out of a few flat faces each and hard pixels (forge.js), so their animations fit them as they are. Everything's built as a tree of bits, the way theirs is; then whatever never
// moves by itself is joined up, so that all of it's one thing to draw, however many bits there are.
import * as T from 'three';
import { BLACK, CLOTH, CORE, CORK, CRYSTAL, DEEP, Forge, GLOW, GOLD, PURPLE, SILVER, TRIM } from './forge.js';

export const V = (...a) => new T.Vector3(...a);
const TAU = Math.PI * 2;
// One bit: a shape, and what it's made of. Not drawn itself
export class Bit extends T.Object3D {
  constructor(make, material) {
    super();
    (this.make = make), (this.material = material);
  }
  copy(o, deep) {
    super.copy(o, deep);
    (this.make = o.make), (this.material = o.material);
    return this;
  }
}
const cut = (fn) => (sw) => { const f = new Forge().on(0); fn(f, sw); return f; };
export const group = (parent, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z), parent.add(g); return g; };
export const mesh = (parent, make, m, x = 0, y = 0, z = 0) => { const o = new Bit(make, m); o.position.set(x, y, z), parent.add(o); return o; };

// --- The shapes ---
export const box = (w, h, d) => cut((f, m) => f.box(0, 0, 0, w, h, d, m));
const sides = (r) => (r > 0.24 ? 8 : r > 0.11 ? 6 : 5);
export const cyl = (top, low, long, n = sides(Math.max(top, low))) => cut((f, m) => f.loft([[-long / 2, low, low], [long / 2, top, top]], Math.min(n, sides(Math.max(top, low))), m));
export const cone = (r, long) => cut((f, m) => { const a = Array.from({ length: 4 }, (_, i) => [r * Math.sin((i / 4) * TAU), -long / 2, r * Math.cos((i / 4) * TAU)]); for (let i = 0; i < 4; i++) f.tri(a[i], a[(i + 1) % 4], [0, long / 2, 0], [0, 0], [1, 0], [0.5, 1], m); });
export const ball = (n = 6) => cut((f, m) => f.loft([[-1, 0.05, 0.05], [-0.62, 0.78, 0.78], [0.1, 1, 1], [0.7, 0.71, 0.71], [1, 0.05, 0.05]], n, m, false));
export const gem = (r) => cut((f, m) => f.loft([[-r, 0.001, 0.001], [-0.2 * r, r * 0.95, r * 0.95], [0.35 * r, r * 0.9, r * 0.9], [r, 0.001, 0.001]], 5, m, false));
export const octa = () => cut((f, m) => f.loft([[-1, 0.001, 0.001], [0, 1, 1], [1, 0.001, 0.001]], 4, m, false));
export const sphere = (r) => cut((f, m) => f.loft([[-r, 0.01 * r, 0.01 * r], [-0.55 * r, 0.83 * r, 0.83 * r], [0.2 * r, r, r], [0.8 * r, 0.6 * r, 0.6 * r], [r, 0.01 * r, 0.01 * r]], 6, m, false));
export const hoop = (r, d) => cut((f, m) => {
  const n = r > 0.3 ? 12 : r > 0.1 ? 10 : 8;
  const at = (i, k) => { const a = (i / n) * TAU; const q = r + (k === 0 ? d : k === 2 ? -d : 0); return [q * Math.cos(a), q * Math.sin(a), k === 1 ? d : k === 3 ? -d : 0]; };
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) f.quad(at(i, k), at(i + 1, k), at(i + 1, (k + 1) % 4), at(i, (k + 1) % 4), m);
});
// (a flat shape, any outline at all, this deep)
export const slab = (list, deep) => cut((f, m) => {
  const pts = list.map(([x, y]) => new T.Vector2(x, y));
  const [xs, ys] = [0, 1].map((k) => [Math.min(...list.map((p) => p[k])), Math.max(...list.map((p) => p[k])) + 1e-6]);
  const uv = (p) => [(p.x - xs[0]) / (xs[1] - xs[0]), (p.y - ys[0]) / (ys[1] - ys[0])];
  for (const t of T.ShapeUtils.triangulateShape(pts, [])) for (const z of [deep, 0]) f.tri(...t.map((i) => [pts[i].x, pts[i].y, z]), ...t.map((i) => uv(pts[i])), m);
  for (let i = 0; i < list.length; i++) { const [a, b] = [list[i], list[(i + 1) % list.length]]; f.quad([...a, 0], [...b, 0], [...b, deep], [...a, deep], m); }
});
export const tube = (list, r, most = 14) => cut((f, m) => {
  const n = Math.min(most, Math.max(3, Math.round(list.length * 1.6)));
  const c = new T.CatmullRomCurve3(list.map((p) => V(...p)));
  const [p, fr] = [c.getPoints(n), c.computeFrenetFrames(n, false)];
  const at = (i, k) => { const a = (k / 4) * TAU + 0.785; return p[i].clone().addScaledVector(fr.normals[i], r * Math.cos(a)).addScaledVector(fr.binormals[i], r * Math.sin(a)).toArray(); };
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) f.quad(at(i, k), at(i, k + 1), at(i + 1, k + 1), at(i + 1, k), m);
});
// rings, one over another, as theirs are: [y, w, d, x, z, how far the front's lifted]
export const rings = (list, n = 7) => cut((f, m) => {
  const at = (j, i) => { const [y, w, d, x = 0, z = 0, peak = 0] = list[j]; const a = ((i % n) / n) * TAU; return [x + w * Math.sin(a), y + peak * Math.sin(a), z + d * Math.cos(a)]; };
  for (let j = 1; j < list.length; j++) for (let i = 0; i < n; i++) f.quad(at(j - 1, i), at(j - 1, i + 1), at(j, i + 1), at(j, i), m);
  for (const j of [0, list.length - 1]) for (let i = 1; i < n - 1; i++) f.tri(at(j, 0), at(j, i), at(j, i + 1), [0, 0], [1, 0], [1, 1], m);
});

// What theirs is made of, in ours
export const STUFF = { dark: DEEP, body: PURPLE, white: SILVER, gold: GOLD, light: GLOW, core: CORE, black: BLACK, cork: CORK, trim: TRIM, cloth: CLOTH, crystal: CRYSTAL };

// --- Joined up ---
// (some of theirs are put where they are by hand)
const settle = (o) => (o.matrixAutoUpdate && o.updateMatrix(), o.matrix);
const state = (o) => settle(o).elements.map((v) => Math.round(v * 1e4)).join() + o.visible;
// Everything under these, in order
export const under = (tops) => { const all = []; for (const q of tops) q.traverse((o) => !tops.includes(o) && all.push(o)); return all; };
// Which bits of it ever move by themselves: try(k) puts it as it is at each of these moments
export function movers(tops, moments, at) {
  const all = under(tops);
  const out = new Set();
  at(moments[0]);
  const was = all.map(state);
  for (const m of moments.slice(1)) at(m), all.forEach((o, i) => !out.has(o) && state(o) !== was[i] && out.add(o));
  at(moments[0]);
  return out;
}
// All of it as one shape, with each corner on whichever of `nodes` it goes with (the tops are the first of them)
const _m = new T.Matrix4();
export function join(tops, nodes) {
  const list = [...tops, ...nodes];
  const n = new Map(list.map((o, i) => [o, i]));
  const [p, uv, si, sw, limb] = [[], [], [], [], []];
  const v = V();
  for (const top of tops) top.traverse((o) => {
    if (!o.make || (o !== top && tops.includes(o))) return;
    _m.identity();
    let q = o;
    while (!n.has(q)) _m.premultiply(settle(q)), (q = q.parent);
    const f = o.make(o.material);
    let arm = 0;
    for (let a = o; a; a = a.parent) if (a.userData.limb) arm = 1;
    for (let i = 0; i < f.p.length; i += 3) v.set(f.p[i], f.p[i + 1], f.p[i + 2]).applyMatrix4(_m), p.push(v.x, v.y, v.z), si.push(n.get(q), 0, 0, 0), sw.push(1, 0, 0, 0), limb.push(arm);
    for (const k of f.uv) uv.push(k);
  });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3)), g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setAttribute('skinIndex', new T.Uint16BufferAttribute(si, 4)), g.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4));
  if (limb.includes(1)) g.setAttribute('limb', new T.Float32BufferAttribute(limb, 1));
  g.computeVertexNormals();
  return { geometry: g, nodes: list };
}
const NONE = new T.Matrix4().makeScale(0, 0, 0);
// It, drawn: the tree stays out of the scene, and `pose()` once it's been moved puts what's drawn where it is
export function drawn({ geometry, nodes }, material) {
  const m = new T.SkinnedMesh(geometry, material);
  (m.bindMode = 'detached'), (m.frustumCulled = false);
  m.bind(new T.Skeleton(nodes, nodes.map(() => new T.Matrix4())), new T.Matrix4());
  m.pose = () => {
    nodes[0].updateMatrixWorld(true);
    for (const o of nodes) for (let q = o; q; q = q.parent) if (!q.visible) { o.matrixWorld.copy(NONE); break; }
  };
  return m;
}
