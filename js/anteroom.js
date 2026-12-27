// The room you come to in after the jumps (the Groom, Dec 27: it looks just like the one you all got to, but it's a new one, with none of the jumps outside it: only this, and the fights ahead).
// deckplan.js ROOM has what's solid. What you see is the other one again, bit by bit, turned round to face the way the decks go: its walls and benches (leaps.js), the round module it's in and
// the round door (hub.js), shut behind you now, and the candles, the blood and the two crew sat in there (leapshorror.js). Change that one, and this one's the same.
import * as THREE from 'three';
import { ROOM } from './deckplan.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TURN = Math.PI / 2;
const AT = V(98.2, 88, 196.9); // (from there to here: (x, y, z) is at (z + 98.2, y + 88, 196.9 - x))
const inside = (p) => p.x > 348 && p.x < 366.4 && p.y > -88.6 && p.y < -82 && p.z > -106 && p.z < -90;
const [_m, _v, _e] = [new THREE.Matrix4(), V(0, 0, 0), new THREE.Euler()];

// L: the jumps' view (leapslook.js); to: what it goes in; lamps: decksview.js's lights, to add these to. Gives back the bit of wall that's in the way on, till it's blown out
export function anteroom(L, to, stone, lamps, keep) {
  const g = new THREE.Group();
  g.position.copy(AT), (g.rotation.y = TURN);
  to.add(g);
  const hull = new THREE.Color(L.look.hull);
  const tone = (k, kind = 0) => [hull.r * k, hull.g * k, hull.b * k, kind];
  const mesh = (list, mat) => {
    const geo = keep(L.cube.clone());
    geo.setAttribute('tone', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(([, t]) => t)), 4));
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach(([b], i) => m.setMatrixAt(i, _m.makeScale(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0).setPosition((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2)));
    m.frustumCulled = false;
    g.add(m);
    return m;
  };
  // the room, the short way in from the round door, and nothing past the way on (that's the decks')
  const all = L.J.B.filter((b) => b.x0 > 346 && b.x1 < 367 && b.y0 >= -89 && b.y1 < -81.5 && b.z0 > -106.5 && b.z1 < -90 && !['cap', 'can', 'black'].includes(b.m));
  all.push({ x0: 366.3, x1: 366.9, y0: -88.7, y1: -88, z0: -100.1, z1: -96.3, m: 'floor' });
  mesh(all.filter((b) => b.m !== 'glass').map((b) => [b, b.m === 'bed' ? [0.16, 0.09, 0.05, 0] : tone({ inside: 0.8, pale: 1.2 }[b.m] ?? 1, b.m === 'floor' ? 4 : 0)]), stone);
  for (const b of all.filter((o) => o.m === 'glass')) {
    const m = new THREE.Mesh(L.cube, keep(new THREE.MeshBasicMaterial({ color: 0x0c3450, fog: false, transparent: true, opacity: 0.09, depthWrite: false, side: THREE.DoubleSide })));
    m.position.set((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2), m.scale.set(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0);
    g.add(m);
  }
  // the round module: but for where the way on goes out through the side of it, that nobody ever looked back at before
  const part = (mesh, want) => {
    const { attributes: A, index } = mesh.geometry;
    const left = [];
    const n = index ? index.count : A.position.count;
    for (let i = 0; i < n; i += 3) {
      const c = [i, i + 1, i + 2].map((k) => (index ? index.getX(k) : k));
      if (want(c.reduce((p, k) => p.add(_v.fromBufferAttribute(A.position, k)), V(0, 0, 0)).divideScalar(3))) left.push(...c);
    }
    const geo = keep(new THREE.BufferGeometry());
    for (const [k, a] of Object.entries(A)) geo.setAttribute(k, a.clone());
    const m = new THREE.Mesh(geo.setIndex(left), mesh.material);
    (m.frustumCulled = false), (m.renderOrder = mesh.renderOrder);
    g.add(m);
  };
  part(L.hub.body, (p) => !(p.x > 366 && p.y > -89 && p.y < -84.2 && Math.abs(p.z + 98.2) < 3));
  const door = L.hub.door.clone(true);
  const shut = door.children[L.hub.door.children.indexOf(L.hub.leaf)];
  shut.position.x = shut.rotation.z = 0, (shut.visible = true);
  door.traverse((o) => (o.matrixAutoUpdate = true)), g.add(door);
  // candles (sticks, flames, and the light round them), and who's sat there: whichever of each are in the room
  const some = (o, at) => {
    const list = [];
    for (let i = 0; i < o.count; i++) if (at(i), inside(_v.setFromMatrixPosition(_m))) list.push(i);
    if (!list.length) return;
    const geo = keep(o.geometry.clone());
    for (const [k, a] of Object.entries(geo.attributes)) if (a.isInstancedBufferAttribute) geo.setAttribute(k, new THREE.InstancedBufferAttribute(Float32Array.from(list.flatMap((i) => Array.from({ length: a.itemSize }, (_, c) => a.array[i * a.itemSize + c]))), a.itemSize));
    const m = new THREE.InstancedMesh(geo, o.material, list.length);
    list.forEach((i, n) => (at(i), m.setMatrixAt(n, _m)));
    (m.frustumCulled = false), (m.renderOrder = o.renderOrder);
    g.add(m);
  };
  const { horror } = L;
  for (const o of horror.rides) some(o, (i) => o.getMatrixAt(i, _m));
  for (const { o, list } of horror.dead) some(o, (i) => _m.makeRotationFromEuler(_e.set(...list[i][1])).scale(_v.setScalar(1.05)).setPosition(...list[i][0]));
  part(horror.blood, inside);
  g.updateMatrixWorld(true);
  for (const o of L.lamps) if (inside(o.p)) lamps.push({ p: o.p.clone().applyMatrix4(g.matrixWorld), c: o.c.clone(), r: o.r, k: 1, burn: o.burn });
  // the way on: more of the wall, till it goes
  const plug = mesh([[{ x0: 366.4, x1: 366.8, y0: -88, y1: -84.6, z0: -100.1, z1: -96.3 }, tone(1.2)]], stone);
  return { gate: ROOM.gate, z: ROOM.z0 - 0.3, m: plug, shut: true };
}
