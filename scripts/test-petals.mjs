import assert from 'node:assert/strict';
import {Scene, Matrix4} from 'three';
import {partyEffect} from '../js/party-view.js';
import {equipment} from '../js/props.js';
import {specialStats} from '../js/combat.js';

function burst(power, preview=false) {
  const scene = new Scene();
  let draw, dispose;
  const game = {
    scene, sound: {sfx:()=>{}},
    addEffect(life, update, cleanup) {
      assert.ok(life>1);
      draw=update;
      dispose=cleanup;
    }
  };
  const radius = preview ? 1.08 : specialStats('flower',power).radius;
  partyEffect(game,{k:'partyBlast',role:'flower',power,preview,radius,x:7,y:0,z:12});
  const [petals,rim] = scene.children;
  assert.ok(petals.isInstancedMesh && petals.instanceColor);
  draw(.25);
  const first = new Matrix4();
  petals.getMatrixAt(0,first);
  draw(.65);
  const second = new Matrix4();
  petals.getMatrixAt(0,second);
  assert.ok(!first.equals(second));
  assert.ok(petals.instanceMatrix.array.every(Number.isFinite));
  assert.equal(rim.scale.x,radius);
  draw(1);
  assert.equal(petals.material.opacity,0);
  dispose();
  assert.equal(scene.children.length,0);
  return petals.count;
}
assert.ok(burst(10)>burst(3));
assert.ok(burst(10,true)>0);
const basket=equipment('basket');
assert.ok(basket.attributes.position.array.every(Number.isFinite));
assert.ok(basket.attributes.normal.array.every(Number.isFinite));
console.log('Petal animation, charge scaling, preview, cleanup and basket geometry passed');
