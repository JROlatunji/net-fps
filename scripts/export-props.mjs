// Regenerate the offline library from the same meshes the renderer builds.
import * as T from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { prop, equipment, vehicle, carriage, ferryTrim } from '../js/props.js';
import { landmarks } from '../js/landmarks.js';
import { BOXES } from '../js/level1.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { bouquet, confettiCannon } from '../js/models.js';
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend();
  }
};
const scene = new T.Scene(),
  material = new T.MeshStandardMaterial({ vertexColors: true });
let i = 0;
function add(name, g, x = (i % 8) * 3, z = Math.floor(i / 8) * 4) {
  for (const a of Object.values(g.attributes)) if (!a.array.every(Number.isFinite)) throw new Error(name);
  g.deleteAttribute('uv');
  const colors = g.attributes.color.array;
  for (let j = 0; j < colors.length; j++) colors[j] = Math.min(colors[j], 1);
  const mesh = new T.Mesh(mergeVertices(g), material);
  mesh.position.set(x, 0, z);
  mesh.name = name;
  scene.add(mesh);
  i++;
}
for (const k of 'mbox dummy crates bin dumpster hydrant newsbox trash stall table bed couch bench shelf chair counter fridge washer basket flowers gift planter tank vent boiler breaker lever barricade door gate elevator trainDoor turnstile ticket seat console manhole bollard lifebuoy transom light champagne case cooler safe rim rail lift route dryer pallet'.split(
  ' ',
))
  add(k, prop(k));
for (const k of 'manager crasher dj photo tray speaker caterer popgun bestman bottle'.split(' ')) add('Kit_' + k, equipment(k));
for (const name of ['case', 'cooler']) {
  const parent = scene.getObjectByName(name);
  const lid = new T.Mesh(prop('lid'), material);
  lid.name = name + '_lid';
  lid.position.set(0, 0.695, -0.49);
  lid.rotation.x = -1.7;
  parent.add(lid);
}
add('Confetti', confettiCannon());
add('ConfettiPickup', confettiCannon(true));
add('BouquetPickup', bouquet(true));
add('Bouquet', bouquet());
for (const [n, k] of ['taxi', 'car', 'sedan', 'van'].entries()) add(k, vehicle(k), 5 * n, 36);
function shell(kinds, x, z) {
  return BOXES.filter((b) => kinds.includes(b.kind)).map(({ min: a, max: b, kind }) => {
    const g = new T.BoxGeometry(b.x - a.x, b.y - a.y, b.z - a.z).toNonIndexed();
    g.deleteAttribute('uv');
    const color = new T.Color({ hull: 0x203443, cabin: 0xe7722b, trainfloor: 0x3c464c }[kind] ?? 0x9ea7a8);
    const c = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < c.length; i += 3) color.toArray(c, i);
    g.setAttribute('color', new T.BufferAttribute(c, 3));
    return g.translate((a.x + b.x) / 2 - x, (a.y + b.y) / 2, (a.z + b.z) / 2 - z);
  });
}
add(
  'Subway',
  mergeGeometries([
    ...shell(['trainfloor', 'train'], -173, -79.7),
    ...[-14, 0, 14].map((x) => carriage(x === 14).translate(x, -6, 0)),
  ]).translate(0, 6, 0),
  10,
  41,
);
add('Ferry', mergeGeometries([...shell(['hull', 'deck', 'cabin', 'wheelhouse'], 400, 0), ferryTrim()]), 10, 59);
add('Liberty', landmarks(true).geometry.translate(-400, -16, -290), 35, 25);
mkdirSync('models/nyc', { recursive: true });
const glb = 'models/nyc/Level1.glb';
const result = await new GLTFExporter().parseAsync(scene, { binary: true });
writeFileSync(glb, new Uint8Array(result));
console.log(i + 2, 'meshes', result.byteLength, 'bytes');
execFileSync(
  'blender',
  [
    '-b',
    '--factory-startup',
    '--python-exit-code',
    '1',
    '--python-expr',
    `
import bpy, os
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.abspath('${glb}'))
assert len(bpy.data.meshes)==${i + 2}
for screen in bpy.data.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   v=area.spaces.active
   v.shading.color_type='VERTEX'
   v.region_3d.view_location=(10,-17,0)
   v.region_3d.view_distance=43
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('models/nyc/Level1.blend'),compress=True)
`,
  ],
  { stdio: 'inherit' },
);
