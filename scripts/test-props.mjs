import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Scene, MeshLambertMaterial, Vector3 } from 'three';
import { dress } from '../js/dressing.js';
import { BOXES } from '../js/level1.js';
import { fitted } from '../js/props.js';

const scene = new Scene();
const owner = { scene, painted: new MeshLambertMaterial({ vertexColors: true }), add: (m) => scene.add(m) };
const replaced = dress(owner);
for (const box of BOXES) {
  if (['car', 'mbox', 'door', 'barricade', 'crates', 'fridge', 'tank', 'elevator'].includes(box.kind)) assert.ok(replaced.has(box));
}
for (const kind of ['mbox', 'car', 'van', 'taxi', 'sedan', 'gate', 'breaker', 'door', 'barricade', 'crates']) {
  const geo = fitted(kind, 1.3, 1.7, 2.9, Math.PI / 2);
  geo.computeBoundingBox();
  assert.ok(geo.boundingBox.getSize(new Vector3()).distanceTo(new Vector3(1.3, 1.7, 2.9)) < 1e-5, kind);
  assert.ok(Math.abs(geo.boundingBox.min.y) < 1e-5);
}
for (const closed of [true, false, true]) {
  for (let i = 0; i < 20; i++) owner.updateDetails({ st: 'train', t: i / 10, esb: !closed }, () => closed, 0.05, new Map());
  for (const m of scene.children) {
    if (m.userData.closed !== undefined) assert.equal(m.visible, closed);
    assert.ok(m.position.toArray().every(Number.isFinite));
    for (const attr of Object.values(m.geometry.attributes)) assert.ok(attr.array.every(Number.isFinite));
  }
}
function glb(file) {
  const buf = readFileSync(file);
  return JSON.parse(buf.subarray(20, 20 + buf.readUInt32LE(12)));
}
const pack = glb('models/nyc/Level1.glb');
for (const k of ['taxi', 'van', 'mbox', 'Subway', 'Ferry', 'Liberty', 'case_lid', 'cooler_lid', 'Kit_photo'])
  assert.ok(pack.nodes.some((n) => n.name === k));
for (const id of ['Jamal', 'BestMan', 'FirstPerson']) {
  const model = glb('models/roster/' + id + '.glb');
  for (const { name } of [...model.nodes, ...model.animations, ...pack.nodes])
    assert.doesNotMatch(name, /popgun|corkgun|corkshot|^muzzle$|^trigger$/i);
  const expected = id === 'FirstPerson' ? ['BottleAttack', 'CorkSpray'] :
    id === 'Jamal' ? ['BottleSwing', 'CorkSpray'] : ['BottleSwing'];
  for (const name of expected) assert.ok(model.animations.find(a => a.name === name)?.channels.length);
  assert.ok(model.nodes.some(n => n.name === 'Bottle'));
}
console.log(replaced.size, 'collision boxes dressed,', pack.meshes.length, 'library meshes, door cycle and Groom tracks passed');
