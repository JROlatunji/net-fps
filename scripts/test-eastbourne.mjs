// Run from the repo root with node scripts/test-eastbourne.mjs.
import { strict as assert } from 'node:assert';
import * as T from 'three';
import { FINE } from '../js/ps1.js';
import { makeHarbour, frame, length, width } from '../js/eastbourne.js';
import { JACKSON, SIGNS, STREETS } from '../js/petone.js';

// The only DOM dependency in the model is the text painted on road signs.
globalThis.document = {
  createElement: () => ({ getContext: () => ({ scale() {}, strokeRect() {}, fillText() {}, fillRect() {} }) }),
};
const scene = new T.Scene();
makeHarbour(scene, { patch: (m) => m });
const fine = scene.children.filter((mesh) => mesh.layers.isEnabled(FINE));
assert.equal(fine.filter((mesh) => mesh.material.map).length, 10 + SIGNS);
assert.equal(fine.filter((mesh) => mesh.material.vertexColors).length, 1);
assert(fine.every((mesh) => !mesh.layers.isEnabled(0)));
scene.updateMatrixWorld();
assert(length > 4250 && length < 4300);
// All of it clear, from edge to edge, as high as the tallest dinotank's head (8 m), and all the streets in Petone. STUCK=1: a list
const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0), 0, 8.2);
const stuck = [];
const look = (d, side) => {
  ray.ray.origin.set(...frame(d)(side, 8));
  const hit = ray.intersectObjects(scene.children)[0];
  if (!hit || hit.distance < 7.6) stuck.push([d, Math.round(side), hit ? +(8 - hit.distance).toFixed(1) : 'nothing there']);
};
for (let d = 10; d <= 4250; d += 10) for (let i = -4; i <= 4; i++) look(d, (i * (width(d) - 1)) / 4);
for (const [, d, half] of STREETS) for (let side = -24; side > JACKSON.side; side -= 9) for (const k of [-1, 0, 1]) look(d + k * (half - 1), side);
for (let d = JACKSON.from + 8; d < JACKSON.to - 2; d += 9) for (const k of [-1, 0, 1]) look(d, JACKSON.side + k * (JACKSON.half - 1));
if (process.env.STUCK) console.log(stuck.map((s) => s.join(' ')).join(' | '));
assert(!stuck.length, 'Missing or obstructed: ' + stuck.length + ' places, the first at ' + stuck[0]);
console.log('The whole width of the road, and Petone’s streets, clear through to Eastbourne');
