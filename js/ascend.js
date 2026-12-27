// The window scene and remote players use the same skeleton, weapon and grip.
import * as THREE from 'three';
import { holdRifle } from './party-view.js';
import { gunOf, AUTO } from './rifles.js';
import { makeRifle } from './rifleview.js';

const gold = new THREE.Color(0xffce56);

function equip(suit) {
  const { body, kit, figure, char } = suit;
  const kind = gunOf(char);
  const gun = makeRifle(kind);
  figure.root.add(gun);
  const plate = (geometry, material) => {
    const m = new THREE.SkinnedMesh(geometry, material);
    m.userData.suit = m.userData.shared = true;
    m.frustumCulled = false;
    body.parent.add(m);
    m.position.copy(body.position), m.quaternion.copy(body.quaternion), m.scale.copy(body.scale);
    m.bind(body.skeleton, body.bindMatrix);
    return m;
  };
  const tint = kind === AUTO ? 0x67efff : 0xd39aff;
  const shell = plate(kit.shell, new THREE.MeshStandardMaterial({
    color: char === 'groom' ? 0x254482 : kind === AUTO ? 0x204451 : 0x694781,
    emissive: char === 'groom' ? 0x131c45 : 0x281838, roughness: .35, metalness: .45,
  }));
  const edge = plate(kit.edge, new THREE.MeshBasicMaterial({color: char === 'groom' ? 0xffd66a : tint}));
  const flash = new THREE.Mesh(new THREE.OctahedronGeometry(.11), new THREE.MeshBasicMaterial({color:tint}));
  flash.position.z = gun.userData.tip;
  gun.add(flash);
  return { gun, shell, edge, flash, last: 0, fired: -10 };
}

export function armour(suit, k, time, pitch = 0, shots = 0) {
  if (!suit?.body || (!suit.gear && !k)) return;
  const gear = suit.gear ??= equip(suit);
  const { gun, shell, edge } = gear;
  const on = k > 0;
  if (gear.on !== on) {
    gear.on = gun.visible = shell.visible = edge.visible = on;
    suit.list.forEach((m,i) => m.geometry = (on ? suit.kit.unarmed : suit.kit.lefts)[i]);
  }
  if (!on) return;
  if (shots > gear.last) gear.fired = time;
  gear.last = shots;
  const kick = Math.exp(-16 * (time - gear.fired));
  gear.flash.visible = kick > .28;
  gear.flash.scale.set(1, 1, kick * 2);
  gun.scale.setScalar(k);
  edge.material.color.setScalar(1).lerp(gold, .45 + .35*Math.sin(time*4));
  holdRifle(suit.figure, gun, pitch, kick);
}
