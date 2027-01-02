// The eight dinotanks as they stand in the white room (hangar.js), and drive about it: out of the very ones that fold into Bridezilla (bridal-fold.js), so they're the same tanks, joined up into
// as few things to draw as will still move: the body, its head and jaw, its tail, two guns, its belts and its wheels. Unpainted, or in somebody's colours: only the coat changes.
import * as T from 'three';
import { covenant, group } from './covenant.js';
import { tankFold, unfoldLimb } from './bridal-fold.js';
import { Drill } from './drill.js';
import { COLOUR, DARK, GOLD, LIGHT, PALE, RUBBER, TRIM, smith } from './bridal-forge.js';

const _v = new T.Vector3();
const ZERO = new T.Matrix4();
// a seat to jump into: a tub, a chair, a light each side, and a bar over the back
function tub(f) {
  f.box(0, -0.94, -0.06, 1.2, 0.1, 1.1, RUBBER).box(0, -0.66, -0.12, 0.46, 0.14, 0.46, DARK);
  f.block(-0.9, 0.2, [0.28, 0.08, 0, -0.4], [0.24, 0.07, 0, -0.5], DARK, COLOUR).box(0, 0.3, -0.5, 0.3, 0.2, 0.12, PALE);
  for (const s of [-1, 1]) f.block(-0.92, -0.36, [0.1, 0.5, s * 0.52, -0.02], [0.07, 0.44, s * 0.52, -0.04], COLOUR, TRIM, LIGHT).box(s * 0.58, -0.1, -0.52, 0.1, 1.0, 0.12, GOLD);
  f.box(0, 0.42, -0.52, 1.26, 0.12, 0.14, GOLD).box(0, -0.66, 0.5, 0.96, 0.26, 0.12, DARK, LIGHT);
}

function join(meshes, back) {
  const [p, uv] = [[], []], m = new T.Matrix4();
  for (const o of meshes) {
    const { position, uv: map } = o.geometry.attributes;
    m.multiplyMatrices(back, o.matrixWorld);
    for (let i = 0; i < position.count; i++) _v.fromBufferAttribute(position, i).applyMatrix4(m), p.push(_v.x, _v.y, _v.z), uv.push(map.getX(i), map.getY(i));
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3)), g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals(), g.computeBoundingBox();
  return g;
}
// What moves, and by what: anything under one of these goes with it
const MOVES = ['Jaw', 'Head', 'Tail', 'Gun 0', 'Gun 1'];

// A track going round: each bit of the belt a little way on towards the next (the picture's the same again every quarter of one), and the wheels turned
function roller(belts, wheels) {
  const at = belts.map((g) => g.attributes.position.array.slice()), round = wheels.map((g) => g.attributes.position.array.slice());
  const gone = [0, 0];
  return (side, far) => {
    if (Math.abs(far) < 1e-4) return;
    gone[side] += far;
    const a = at[side], n = a.length, b = belts[side].attributes.position, k = (((gone[side] / 1.0) % 0.25) + 0.25) % 0.25;
    for (let i = 0; i < n; i++) b.array[i] = a[i] + (a[(i + 18) % n] - a[i]) * k;
    b.needsUpdate = true;
    const w = round[side], out = wheels[side].attributes.position, [s, c] = [Math.sin(gone[side] / 0.46), Math.cos(gone[side] / 0.46)];
    // (eight sides each, from the middle of it)
    for (let j = 0; j < w.length; j += 72) for (let i = j; i < j + 72; i += 3) { const [y, z] = [w[i + 1] - w[j + 1], w[i + 2] - w[j + 2]]; (out.array[i + 1] = w[j + 1] + y * c - z * s), (out.array[i + 2] = w[j + 2] + y * s + z * c); }
    out.needsUpdate = true;
  };
}

// For each of the eight seats: { body, steel, belts, wheels: shapes that go with it; parts: { name: { shape, at: where it's hung, lie: how it sits there } }; roll; seat: where you sit; size; box }.
// Its feet are on the floor, its middle's the middle of it, and it faces +z
export function plainTanks() {
  const rig = covenant(Array(8).fill({ char: null }), () => new T.MeshBasicMaterial(), true, true);
  const { parts } = new Drill(true).snapshot();
  const out = [];
  for (const u of rig.units.slice(1)) {
    Object.assign(u, { rider: group(u.travel), dock: 0, lockTime: 99, split: true });
    tankFold(u)(0), unfoldLimb(u, 0, parts, 0, false, false);
    const cab = group(u.rider, 0, 0, 0.22);
    cab.scale.setScalar(u.size), u.make(cab, tub);
    u.travel.updateMatrixWorld(true);
    const lots = { body: [], steel: [], belt: [[], []], wheels: [[], []] }, hung = {};
    u.travel.traverseVisible((o) => {
      if (!o.isMesh || !o.userData.forged) return;
      if (o.userData.part) return lots[o.userData.part][o.userData.side].push(o);
      let q = o;
      while (q && !MOVES.includes(q.name)) q = q.parent;
      if (q) (hung[q.name] ??= { node: q, list: [] }).list.push(o);
      else lots[o.userData.steel ? 'steel' : 'body'].push(o);
    });
    const home = new T.Matrix4().copy(u.travel.matrixWorld).invert();
    const body = join(lots.body, home), steel = lots.steel.length ? join(lots.steel, home) : null;
    const belts = lots.belt.map((l) => join(l, home)), wheels = lots.wheels.map((l) => join(l, home));
    const box = body.boundingBox.clone();
    for (const g of [steel, ...belts]) g && box.union(g.boundingBox);
    for (const { list } of Object.values(hung)) box.union(join(list, home).boundingBox);
    const off = new T.Vector3(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
    for (const g of [body, steel, ...belts, ...wheels]) g?.translate(...off);
    box.translate(off);
    const made = {};
    for (const [name, { node, list }] of Object.entries(hung)) {
      const lie = new T.Matrix4().multiplyMatrices(home, node.matrixWorld), at = new T.Vector3().setFromMatrixPosition(lie).add(off);
      made[name] = { shape: join(list, ZERO.copy(node.matrixWorld).invert()), at, lie: lie.setPosition(0, 0, 0) };
    }
    out[u.station] = { body, steel, belts, wheels, parts: made, roll: roller(belts, wheels), seat: u.travel.worldToLocal(cab.localToWorld(new T.Vector3(0, -0.56, -0.04))).add(off), size: u.size, box };
  }
  rig.root.traverse((o) => { if (o.isMesh) o.geometry.dispose(), o.material.dispose(); });
  return out;
}
