// Run from the repo root with node scripts/test-eastbourne.mjs.
import { strict as assert } from 'node:assert';
import * as T from 'three';
import { FINE } from '../js/ps1.js';
import { makeHarbour, frame, length, width } from '../js/eastbourne.js';

// The only DOM dependency in the model is the text painted on road signs.
globalThis.document = {
  createElement: () => ({ getContext: () => ({ scale() {}, strokeRect() {}, fillText() {}, fillRect() {} }) }),
};
const scene = new T.Scene();
makeHarbour(scene, { patch: (m) => m });
const fine = scene.children.filter((mesh) => mesh.layers.isEnabled(FINE));
assert.equal(fine.filter((mesh) => mesh.material.map).length, 10);
assert.equal(fine.filter((mesh) => mesh.material.vertexColors).length, 1);
assert(fine.every((mesh) => !mesh.layers.isEnabled(0)));
scene.updateMatrixWorld();
assert(length > 4250 && length < 4300);
const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0), 0, 5.15);
for (let d = 10; d <= 4250; d += 5) {
  const road = frame(d);
  for (const offset of [-2.55, 2.55, width(d) - 1, 1 - width(d)]) {
    ray.ray.origin.set(...road(offset, 5));
    const hit = ray.intersectObjects(scene.children)[0];
    assert(hit && hit.distance > 4.7, 'Missing or obstructed road at ' + d + ' m, offset ' + offset);
  }
}
console.log('Both lanes and shoulders clear through Eastbourne');
