// Exercise every actual player rig without a GPU. Image pixels aren't needed for the bind pose.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { CAST_FILES, PLAYER_IDS } from '../js/cast.js';
import { suitUp } from '../js/spacesuit.js';
import { armour } from '../js/ascend.js';
import { gunOf, AUTO } from '../js/rifles.js';

globalThis.self = globalThis;
THREE.TextureLoader.prototype.load = (_, done) => { const map = new THREE.Texture(); done?.(map); return map; };
const game = { lambert: options => new THREE.MeshLambertMaterial(options) };
for (const char of PLAYER_IDS) {
  const data = await readFile(new URL('../models/roster/' + CAST_FILES[char] + '.glb', import.meta.url));
  const { scene: root } = await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset, data.byteOffset + data.length), '');
  const suit = suitUp({ root }, game, char);
  assert.ok(suit, char);
  armour(suit, 0, 1);
  assert.equal(suit.gear, undefined);
  armour(suit, 1, 2);
  const { gun, shell, edge } = suit.gear;
  assert.ok(gun.visible && edge.visible && shell.visible);
  assert.equal(shell.skeleton, suit.body.skeleton);
  assert.equal(gun.userData.tip, gunOf(char) === AUTO ? -.48 : -.64);
  assert.ok(gun.position.toArray().every(Number.isFinite));
  if (char === 'groom') assert.ok(suit.list[0].geometry.index.count < suit.kit.lefts[0].index.count, 'bottle removed');
  armour(suit, 0, 3);
  assert.equal(gun.visible, false);
  assert.equal(suit.list[0].geometry, suit.kit.lefts[0]);
  console.log('ok', char);
}
