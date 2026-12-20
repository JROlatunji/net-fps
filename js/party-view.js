import * as T from 'three';
import { equipment } from './props.js';
import { flight, throws } from './party.js';
import { LIGHT, HEAVY, PUSH, POP, ATTACKS } from './combat.js';

const pi = Math.PI;
const lerp = T.MathUtils.lerp;
function phase(c) {
  const special = c.act === POP;
  const a = special ? ATTACKS.pop : c.act === HEAVY ? ATTACKS.heavy : c.act === PUSH ? ATTACKS.push : ATTACKS.light;
  const t = c.actT / 1000;
  const active = special || [LIGHT, HEAVY, PUSH].includes(c.act);
  const u = active ? (t < a.at ? t / a.at : 1 + (t - a.at) / (a.time - a.at)) : 0;
  return { special, t, u, hit: Math.sin((Math.min(2, u) * pi) / 2), kick: Math.max(0, 1 - Math.abs(1 - u) * 3) };
}
// Positions in camera space. Each key holds xyz and wrist angles.
const poses = {
  manager: [
    [0.31, -0.29, -0.55, -0.12, -0.4, 0.07],
    [0.28, -0.26, -0.46, 0.16, -0.59, 0.22],
    [0.09, -0.16, -0.73, -0.04, 0.06, 0],
    [0.21, -0.25, -0.59, -0.19, -0.33, -0.14],
  ],
  photo: [
    [0.31, -0.32, -0.55, -0.16, -0.18, 0.05],
    [0.24, -0.26, -0.52, 0, -0.12, 0.03],
    [0.12, -0.206, -0.53, 0, 0, 0],
    [0.14, -0.22, -0.45, 0.21, -0.02, -0.05],
  ],
  dj: [
    [0.29, -0.29, -0.52, -0.29, 0, 0.31],
    [0.39, -0.11, -0.48, 0.15, 0, -0.51],
    [0.08, -0.19, -0.62, -1.24, 0.25, 0.67],
    [-0.12, -0.32, -0.54, -1.15, 0.23, 1.31],
  ],
  caterer: [
    [0.27, -0.28, -0.51, -0.32, 0, 0.25],
    [0.37, -0.17, -0.42, 0.15, 0, -0.48],
    [0.13, -0.17, -0.65, -1.09, 0.17, 0.39],
    [0.01, -0.31, -0.61, -1.22, 0, 0.71],
  ],
  crasher: [
    [0.27, -0.31, -0.54, -0.52, 0, 0.34],
    [0.38, -0.12, -0.46, 0.24, 0, -0.48],
    [0.1, -0.25, -0.63, -1.15, 0.2, 0.65],
    [-0.11, -0.34, -0.57, -1.34, 0, 1.19],
  ],
};
const specials = {
  manager: [
    [0.43, -0.34, -0.49, -0.45, -0.93, -0.37],
    [0.32, -0.28, -0.63, -0.24, -0.88, -0.12],
    [0.29, -0.29, -0.62, -0.28, -0.8, 0],
  ],
  dj: [
    [0.14, -0.075, -0.45, 0.14, 0, 0.35],
    [0.13, -0.43, -0.54, -1.52, 0, 0.17],
    [0.18, -0.37, -0.53, -1.14, 0, 0.15],
  ],
  caterer: [
    [0.3, -0.23, -0.48, 0.05, 0, -0.27],
    [0.13, -0.14, -0.54, -1.34, 0.21, 0],
    [0.18, -0.185, -0.51, -1.37, 0.37, 0.05],
  ],
  toss: [
    [0.36, 0.06, -0.41, 0.94, 0, -0.44],
    [0.14, -0.02, -0.68, -1.23, 0, 0.15],
    [0.16, -0.49, -0.53, -1.63, 0, 0.08],
  ],
};
export function partyPose(id, c) {
  if (!poses[id]) return null;
  const { special, u } = phase(c),
    [rest, ...attack] = poses[id];
  const [wind, contact, follow] = special ? specials[throws(id) ? 'toss' : id] : attack;
  const keys = [rest, wind, contact, follow, rest];
  const k = u === 0 ? Math.min(1, c.ch / 440) : u < 1 ? 2 * u : u < 1.32 ? 2 + (u - 1) / 0.32 : 3 + (u - 1.32) / 0.68;
  const i = Math.min(3, Math.floor(k)),
    v = keys[i].map((x, j) => lerp(x, keys[i + 1][j], T.MathUtils.smoothstep(k - i, 0, 1)));
  return { p: v.slice(0, 3), r: v.slice(3) };
}

const itemMeshes = new Map();
function item(id) {
  if (!itemMeshes.has(id)) itemMeshes.set(id, new T.Mesh(equipment(id, false), new T.MeshLambertMaterial({ vertexColors: true })));
  return itemMeshes.get(id).clone();
}

// Guest poses layer over the authored locomotion. Keep the rig's original bone lengths.
export function outfit(f, id) {
  const key = { dj: 'mic', crasher: 'bottle', caterer: 'tomato', photo: 'film', bestman: 'bestman' }[id];
  if (!key) return;
  const bone = (n) => f.root.getObjectByName(T.PropertyBinding.sanitizeNodeName(n));
  const hidden = {
    dj: ['Cable', 'Coil', 'Lead'],
    crasher: ['Flail', 'Tip', 'Bottle'],
    caterer: ['Grenade', 'Tray'],
    photo: [],
    bestman: ['Bottle'],
  }[id]
    .map(bone)
    .filter(Boolean);
  const prop = item(key);
  f.root.add(prop);
  const upper = bone('UpperArm.R'),
    fore = bone('Forearm.R'),
    hand = bone('Hand.R');
  f.guest = { upper, fore, hand, prop, hidden, bind: [upper, fore].map((b) => b.quaternion.clone()) };
}
function aim(root, bone, bind, x, y, z, blend) {
  const dir = new T.Vector3(x, y, z)
    .normalize()
    .applyQuaternion(root.getWorldQuaternion(new T.Quaternion()))
    .applyQuaternion(bone.parent.getWorldQuaternion(new T.Quaternion()).invert());
  const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0).applyQuaternion(bind), dir).multiply(bind);
  bone.quaternion.slerp(q, blend);
}
export function animateGuest(f, id, c) {
  if (!f.guest) return;
  const { upper, fore, hand, hidden, prop, bind } = f.guest;
  for (const b of hidden) b.scale.setScalar(0.0001);
  const { special, t, u, hit, kick } = phase(c ?? { act: 0, actT: 0 });
  const toss = special && throws(id);
  prop.visible = id === 'photo' ? toss && t < 0.3 : !(toss && t >= 0.3 && t < 0.74);
  if (id === 'photo' && !special) return;
  const wind = u < 1 ? Math.sin(u * pi) : 0;
  const lift = toss ? wind * 1.65 : special && id === 'dj' ? wind * 1.25 - hit * 0.5 : wind * 0.4;
  const sweep = special ? 0 : Math.max(0, Math.sin((u - 1) * pi)) * 0.85;
  aim(f.root, upper, bind[0], -0.38 + sweep, -0.94 + hit * 0.95 + lift, 0.28 + hit - wind * 0.83, 1);
  aim(f.root, fore, bind[1], 0.08 + sweep, -0.49 + hit * 0.65 + lift, 0.65 + hit - wind * 0.85, 1);
  prop.position.copy(f.root.worldToLocal(hand.getWorldPosition(new T.Vector3())));
  prop.position.z += 0.045;
  const angle = id === 'bestman' && special ? -1.56 * hit : id === 'dj' && special ? 2.2 * kick : 1.32 * hit - 0.7 * wind;
  prop.rotation.set(angle, 0, 0.26 - 0.58 * sweep);
}

const ring = new T.RingGeometry(0.938, 1, 36);
const colors = { manager: 0x8deaff, dj: 0xcf89ff, crasher: 0xffaf39, caterer: 0xffd02d, photo: 0x78faff };
export function partyEffect(game, e) {
  const shot = e.k === 'ringShot',
    role = shot ? 'photo' : e.role;
  const group = new T.Group(),
    mat = new T.MeshBasicMaterial({ color: e.foam ? 0xfff2ba : colors[role], transparent: true, side: T.DoubleSide, depthWrite: false });
  const spray = e.foam || role === 'caterer',
    cone = spray || role === 'manager';
  const geo = cone ? new T.RingGeometry(0.92, 1, 28, 1, pi / 2 - e.half, e.half * 2) : ring;
  for (let i = 0; i < (shot ? 3 : spray ? 6 : 4); i++) group.add(new T.Mesh(geo, mat));
  game.scene.add(group);
  group.position.set(e.x, e.y, e.z);
  if (shot) group.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(e.dx, e.dy, e.dz));
  else group.rotation.y = e.yaw;
  const beads = spray || role === 'crasher' ? new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), mat, 42) : null;
  if (beads) game.scene.add(beads);
  const life = shot ? 0.24 : role === 'manager' ? 0.78 : 0.53;
  const draw = (k) => {
    mat.opacity = 0.88 * (1 - k * k);
    if (beads) {
      const transform = new T.Matrix4();
      for (let i = 0; i < beads.count; i++) {
        const a = spray ? e.yaw + Math.sin(i * 2.4) * 0.43 : i * 2.4;
        const f = spray ? Math.max(0, k * 1.52 - (i % 7) * 0.1) : k;
        const r = Math.min(1, f) * e.radius * (0.62 + (i % 5) * 0.09);
        const y = spray ? 1.25 + Math.sin(i * 43) * 0.19 - 0.32 * f : 4 * f * (1 - f) * (1 + (i % 3));
        const s = 0.038 + (i % 4) * 0.022;
        transform.makeScale(s, s, s).setPosition(e.x - Math.sin(a) * r, e.y + y, e.z - Math.cos(a) * r);
        beads.setMatrixAt(i, transform);
      }
      beads.instanceMatrix.needsUpdate = true;
    }

    group.children.forEach((m, i) => {
      const p = Math.min(1, Math.max(0, k * 1.55 - i * 0.11));
      if (shot) {
        const d = lerp(Math.min(e.dist, 0.76), e.dist, p);
        m.position.z = d;
        m.scale.setScalar(Math.min(0.17 * d, (e.heavy ? 0.43 : 0.29) + 0.14 * p));
      } else {
        m.rotation.x = -pi / 2;
        m.position.y = spray ? 1.36 - 0.32 * p + i * 0.037 : 0.11 + i * 0.24;
        m.scale.setScalar(e.radius * p);
      }
    });
  };
  draw(0);
  game.addEffect(life, draw, () => {
    group.removeFromParent();
    if (beads) {
      beads.removeFromParent();
      beads.geometry.dispose();
      beads.dispose();
    }
    mat.dispose();
    if (cone) geo.dispose();
  });
  game.sound.sfx({ photo: 'shutter', dj: 'drop', manager: 'clang', caterer: 'squirt' }[role] ?? 'boom', 0.65);
}

function reel() {
  const g = new T.Group();
  const strip = new T.MeshBasicMaterial({ color: 0x2a172e, side: T.DoubleSide });
  const edge = new T.MeshBasicMaterial({ color: 0xffcf56, side: T.DoubleSide });
  for (let i = 0; i < 4; i++) {
    const r = 2.7 - i * 0.56;
    const band = new T.Mesh(new T.RingGeometry(r - 0.19, r, 24), strip);
    band.rotation.x = -pi / 2;
    g.add(band);
    const marks = new T.Mesh(new T.RingGeometry(r - 0.05, r, 24), edge);
    marks.rotation.x = -pi / 2;
    marks.position.y = 0.01;
    g.add(marks);
  }
  // Sprocket holes and frames along the unwinding film.
  const frames = new T.InstancedMesh(new T.BoxGeometry(0.074, 0.014, 0.036), edge, 144);
  for (let i = 0; i < 144; i++) {
    const a = (i * pi) / 18,
      r = 2.55 - Math.floor(i / 36) * 0.56;
    frames.setMatrixAt(i, new T.Matrix4().makeRotationY(-a + pi / 2).setPosition(r * Math.cos(a), 0.014, r * Math.sin(a)));
  }
  g.add(frames);
  const line = new T.Mesh(new T.BoxGeometry(5.4, 0.035, 0.18), strip);
  line.rotation.y = 0.52;
  g.add(line);
  return g;
}
let master;
export function updateFields(game, view) {
  const fields = (game.partyFields ??= new Map());
  for (const [key, c] of Object.entries(view)) {
    if (!key.startsWith('c:') || !c.field) continue;
    let obj = fields.get(key);
    if (!obj) {
      obj = new T.Group();
      obj.add(item(c.role === 'photo' ? 'film' : 'bottle'), (master ??= reel()).clone());
      game.scene.add(obj);
      fields.set(key, obj);
    }
    const f = c.field,
      p = Math.min(1, f.age / flight);
    obj.position.set(lerp(f.ox, f.x, p), lerp(f.oy, f.y, p) + 5.2 * p * (1 - p), lerp(f.oz, f.z, p));
    const [projectile, trap] = obj.children;
    projectile.rotation.x = 2 * pi * p;
    projectile.position.y = 0.07;
    trap.visible = p === 1 && c.role === 'photo';
    trap.scale.setScalar(Math.min(1, (f.age - flight) * 6 + 0.1));
    trap.rotation.y = f.age * 0.37;
  }
  for (const [key, obj] of fields)
    if (!view[key]?.field) {
      obj.removeFromParent();
      obj.traverse((m) => {
        if (m.isInstancedMesh) m.dispose();
      });
      fields.delete(key);
    }
}
