// The Father of the Bride's special: whoever he's covering has $100 bills
// spiralling round them, till it wears off and they blow away.
import * as T from 'three';

const TAU = Math.PI * 2;
const ease = T.MathUtils.smoothstep;
const lerp = T.MathUtils.lerp;
const BILLS = 16; // round each person
const GOING = 1; // s left when they start to come away (hud.js blinks then too)

let shared = null; // one bill: its shape and its print, everybody's
function bill() {
  if (shared) return shared;
  const c = document.createElement('canvas'); // (32 by 14, in five greens: a PlayStation's idea of money)
  c.width = 32;
  c.height = 14;
  const g = c.getContext('2d');
  const box = (color, x, y, w, h) => {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  };
  box('#e4f0cc', 0, 0, 32, 14);
  box('#3f7a4a', 1, 1, 30, 12);
  box('#a9cf9a', 2, 2, 28, 10);
  // him, in the middle
  box('#e4f0cc', 18, 2, 8, 10);
  box('#2f5d3a', 19, 9, 6, 3);
  box('#79a573', 20, 4, 4, 5);
  box('#1f4a2a', 20, 5, 1, 1);
  box('#1f4a2a', 23, 5, 1, 1);
  // 100
  box('#1f4a2a', 4, 4, 2, 6);
  for (const x of [7, 12]) {
    box('#1f4a2a', x, 4, 4, 6);
    box('#a9cf9a', x + 1, 5, 2, 4);
  }
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.magFilter = map.minFilter = T.NearestFilter;
  map.generateMipmaps = false;
  const geo = new T.PlaneGeometry(0.36, 0.158, 2, 1);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getX(i) ? 0 : 0.04); // (a fold down the middle)
  return (shared = { geo, mat: new T.MeshBasicMaterial({ map, side: T.DoubleSide }) });
}
function bills(count) {
  const { geo, mat } = bill();
  const mesh = new T.InstancedMesh(geo, mat, count);
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled = false;
  return mesh;
}

const STEP = 1 / 15; // s: they move in the same stiff steps as everybody else
const o = new T.Object3D();
// Two strands of them, climbing. age: s since they came; left: s to go.
// own: round you, so they keep below and above where you're looking
function spiral(mesh, age, left, own) {
  const come = ease(age, -STEP, 0.45);
  const go = Math.max(0, 1 - left / GOING);
  for (let i = 0; i < BILLS; i++) {
    const up = (Math.floor(i / 2) / (BILLS / 2) + age * 0.24 + (i % 2) * 0.06) % 1;
    const a = (i % 2) * Math.PI + up * TAU * 1.35 + age * 2.5;
    let y = 0.12 + 1.95 * up;
    let size = ease(up, 0, 0.1) * (1 - ease(up, 0.9, 1));
    let r = 0.68 + 0.08 * Math.sin(up * Math.PI);
    if (own) {
      const low = up < 0.62;
      y = low ? 0.5 + up * 1.15 : 2 + (up - 0.62) * 1.1;
      size *= low ? 1 - ease(up, 0.54, 0.62) : ease(up, 0.62, 0.7);
      r = 1.02;
      size *= 0.8;
    }
    // coming away: outwards, tumbling, and down
    r += 1.25 * go * (0.6 + 0.4 * Math.sin(i * 5));
    y = Math.max(0.05, y + 0.5 * go - 1.7 * go * go);
    const flap = Math.sin(age * 6 + i * 1.9);
    o.position.set(Math.sin(a) * r, y + 0.03 * flap, Math.cos(a) * r);
    o.rotation.set(0.28 * flap + go * (5 + i), a + (own ? Math.PI : 0) + 0.3 * Math.sin(age * 4 + i), 0.36 + 0.2 * flap + go * i, 'YXZ');
    o.scale.setScalar(size * come * (1 - ease(go, 0.75, 1)) + 1e-4);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
}

// `on`: whose they are (an avatar, or the game itself for your own); `root`: what they go round
function show(on, root, left, time, own) {
  if (!left) {
    if (on.bills) on.bills.visible = false;
    return;
  }
  if (!on.bills) {
    on.bills = bills(BILLS);
    on.bills.visible = false;
    root.add(on.bills);
  }
  if (!on.bills.visible) on.billsFrom = time;
  on.bills.visible = true;
  spiral(on.bills, Math.floor((time - on.billsFrom) / STEP) * STEP, left, own);
}
export const showShield = (avatar, left, time) => show(avatar, avatar.group, left, time, false);
export function showOwnShield(game, left) {
  show(game, game.scene, left, game.time, true);
  if (left) game.bills.position.copy(game.pos);
}

// Him letting it go: they come off him in a whirl, out as far as it reaches
export function moneyBurst(game, e, strength) {
  const mesh = bills(Math.round((e.preview ? 26 : 70) * strength));
  const ring = new T.Mesh(
    new T.RingGeometry(0.95, 1, 40),
    new T.MeshBasicMaterial({ color: 0x9be08a, side: T.DoubleSide, transparent: true, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(e.x, e.y + 0.06, e.z);
  mesh.position.set(e.x, e.y, e.z);
  game.scene.add(mesh, ring);
  const size = e.preview ? 0.6 : 1.05;
  const draw = (k) => {
    ring.scale.setScalar(Math.max(0.01, e.radius * (1 - (1 - Math.min(1, k * 1.7)) ** 3)));
    ring.material.opacity = 0.6 * (1 - k) ** 2;
    for (let i = 0; i < mesh.count; i++) {
      const wait = (i % 9) * 0.022;
      const t = Math.max(0, (k - wait) / (1 - wait));
      const reach = 0.35 + 0.65 * (((i * 37) % 89) / 88);
      const a = i * 2.39996 + 3.4 * t;
      const r = 0.35 + (e.radius - 0.35) * reach * (1 - (1 - t) ** 2.4);
      const high = 0.5 + ((i * 13) % 31) / 31;
      o.position.set(Math.sin(a) * r, lerp(1.15, 0.06, t * t) + high * 1.5 * Math.sin(Math.PI * Math.min(1, t * 1.1)) * size, Math.cos(a) * r);
      o.rotation.set(9 * t + i, a + 4 * t, i + 5 * t, 'YXZ');
      o.scale.setScalar(size * ease(t, 0, 0.1) * (1 - ease(t, 0.82, 1)) + 1e-4);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  draw(0);
  game.addEffect(1.25, draw, () => {
    game.scene.remove(mesh, ring);
    mesh.dispose();
    ring.geometry.dispose();
    ring.material.dispose();
  });
}
