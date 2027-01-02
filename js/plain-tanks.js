// The eight dinotanks as they stand in the white room (hangar.js), each joined up into one shape and a jaw, out of the very ones that fold into Bridezilla (bridal-fold.js), so they're the same
// tanks. Unpainted, or in somebody's colours: the shape's the same, and only the coat changes.
import * as T from 'three';
import { covenant, group } from './covenant.js';
import { tankFold, unfoldLimb } from './bridal-fold.js';
import { Drill } from './drill.js';
import { COLOUR, DARK, GOLD, LIGHT, PALE, RUBBER, TRIM, smith } from './bridal-forge.js';

const _v = new T.Vector3();
// a seat to jump into: a tub, a chair, a light each side, and a bar over the back
function tub(f) {
  f.box(0, -0.94, -0.06, 1.2, 0.1, 1.1, RUBBER).box(0, -0.66, -0.12, 0.46, 0.14, 0.46, DARK);
  f.block(-0.9, 0.2, [0.28, 0.08, 0, -0.4], [0.24, 0.07, 0, -0.5], DARK, COLOUR).box(0, 0.3, -0.5, 0.3, 0.2, 0.12, PALE);
  for (const s of [-1, 1]) f.block(-0.92, -0.36, [0.1, 0.5, s * 0.52, -0.02], [0.07, 0.44, s * 0.52, -0.04], COLOUR, TRIM, LIGHT).box(s * 0.58, -0.1, -0.52, 0.1, 1.0, 0.12, GOLD);
  f.box(0, 0.42, -0.52, 1.26, 0.12, 0.14, GOLD).box(0, -0.66, 0.5, 0.96, 0.26, 0.12, DARK, LIGHT);
}

function join(meshes, to) {
  const [p, uv] = [[], []];
  const back = new T.Matrix4().copy(to.matrixWorld).invert(), m = new T.Matrix4();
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

// For each of the eight seats: { body, steel, jaw: shapes; hinge: where its jaw hangs; seat: where you sit; size; box }. Its feet are on the floor, its middle's the middle of it, and it faces +z
export function plainTanks() {
  const rig = covenant(Array(8).fill({ char: null }), () => new T.MeshBasicMaterial(), true, true);
  const { parts } = new Drill(true).snapshot();
  const out = [];
  for (const u of rig.units.slice(1)) {
    Object.assign(u, { rider: group(u.travel), dock: 0, lockTime: 99 });
    tankFold(u)(0), unfoldLimb(u, 0, parts, 0, false, false);
    const cab = group(u.rider, 0, 0, 0.22);
    cab.scale.setScalar(u.size), u.make(cab, tub);
    u.travel.updateMatrixWorld(true);
    const jaw = u.travel.getObjectByName('Jaw'), lots = { body: [], steel: [], jaw: [] };
    u.travel.traverseVisible((o) => {
      if (!o.isMesh || !o.userData.forged) return;
      let q = o;
      while (q && q !== jaw) q = q.parent;
      lots[q ? 'jaw' : o.userData.steel ? 'steel' : 'body'].push(o);
    });
    const body = join(lots.body, u.travel), steel = lots.steel.length ? join(lots.steel, u.travel) : null, chin = join(lots.jaw, jaw);
    const box = body.boundingBox.clone();
    if (steel) box.union(steel.boundingBox);
    const off = new T.Vector3(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
    const local = (o, v) => u.travel.worldToLocal(o.localToWorld(v)).add(off);
    body.translate(...off), steel?.translate(...off), box.translate(off);
    const hinge = new T.Matrix4().copy(u.travel.matrixWorld).invert().multiply(jaw.matrixWorld);
    hinge.elements[12] += off.x, hinge.elements[13] += off.y, hinge.elements[14] += off.z;
    out[u.station] = { body, steel, jaw: chin, hinge, seat: local(cab, new T.Vector3(0, -0.56, -0.04)), size: u.size, box };
  }
  rig.root.traverse((o) => { if (o.isMesh) o.geometry.dispose(), o.material.dispose(); });
  return out;
}
