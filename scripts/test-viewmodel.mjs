// A render may happen after a cut but before the next 24 Hz pose tick.
import assert from 'node:assert/strict';
import { Group, AnimationClip, NumberKeyframeTrack } from 'three';
import { CastViewmodel } from '../js/cast.js';

const scene = new Group();
const clip = (name, a, b) => new AnimationClip(name, 1, [
  new NumberKeyframeTrack('.position[z]', [0, 1], [a, b]),
]);
const clips = new Map([
  ['Idle', clip('Idle', -1, -1)],
  ['BottleAttack', clip('BottleAttack', -2, -4)],
  ['CorkSpray', clip('CorkSpray', -5, -6)],
]);
const fp = new CastViewmodel({ scene, clips });
assert.equal(fp.root.position.z, -1);
fp.hold('BottleAttack', .25);
assert.equal(fp.root.position.z, -2.5);
fp.hold('BottleAttack', .5);
assert.equal(fp.root.position.z, -3);
fp.play('BottleAttack', .375, 2);
assert.equal(fp.root.position.z, -2.75);
fp.play('CorkSpray');
assert.equal(fp.root.position.z, -5);
fp.update(1);
fp.update(0);
assert.equal(fp.root.position.z, -1);
console.log('First-frame pose checks passed');
