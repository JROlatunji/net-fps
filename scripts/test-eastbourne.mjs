// Run from the repo root with node scripts/test-eastbourne.mjs.
import { strict as assert } from 'node:assert';
import * as T from 'three';
import { FINE } from '../js/ps1.js';
import { YARDS, makeHarbour, frame, length, width, yard } from '../js/eastbourne.js';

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
// All of it clear, from edge to edge, and out over the open ground, as high as the tallest dinotank's head (8 m), and over the
// open ground nothing above that either. STUCK=1: a list
const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0), 0, 30.2);
const stuck = [];
for (let d = 10; d <= 4250; d += 10) {
  const road = frame(d);
  const w = width(d) - 1, sides = Array.from({ length: 9 }, (_, i) => -w + (i * w) / 4);
  for (let side = width(d) + 4; side < width(d) + yard(d) - 2; side += 11) sides.push(side);
  for (const offset of sides) {
    const from = offset > width(d) ? 30 : 8;
    ray.ray.origin.set(...road(offset, from));
    const hit = ray.intersectObjects(scene.children)[0];
    if (!hit || hit.distance < from - 0.3) stuck.push([d, Math.round(offset), hit ? +(from - hit.distance).toFixed(1) : 'nothing there']);
  }
}
if (process.env.STUCK) console.log(stuck.map((s) => s.join(' ')).join(' | '));
assert(!stuck.length, 'Missing or obstructed: ' + stuck.length + ' places, the first at ' + stuck[0]);
assert(YARDS.length >= 2 && YARDS.every((y) => y.to - y.from > 300 && y.out > 100));
console.log('The whole width of the road, and both arenas, clear through to Eastbourne');
