// The cart malfunctions (the Groom, Dec 22: being Sauced is the cart going
// wrong, not a stand dousing you): it rattles and hisses, its sauce blows, the
// globs fly into whoever was pushing and splash off them, and they stand there
// dripping. In your own eyes it hits the screen and runs down it.
// Drawing only: director.js stand() has already Sauced them ('sauced' event).

import * as T from 'three';

export const RATTLE = 0.45; // s the cart shakes before it blows
const FLY = 0.24; // s from the cart to the player
const HIT = RATTLE + FLY; // s until the sauce lands
const LIFE = 4.2; // s, the last of the drips and splats gone
const GLOBS = 54; // thrown at the player: they splash off
const STRAY = 26; // thrown wide: they land as splats on the road
const DRIPS = 30; // run off the player afterwards
const COLORS = [null, ['#d3200f', '#a5140a', '#ee4a26'], ['#f0c018', '#c9930c', '#ffdc4e']];

const _o = new T.Object3D();
const _c = new T.Color();
const rnd = (a, b) => a + Math.random() * (b - a);

// at: { x, z } the cart; who(): where the player is now ({ x, y, z }) or null;
// mine: it's you; onBlow, onHit: called once each
export function sauceBurst(game, { sauce, at, who, mine, onBlow, onHit }) {
  const colors = COLORS[sauce] ?? COLORS[1];
  const geometry = new T.IcosahedronGeometry(1, 0);
  const material = game.lambert({ color: 0xffffff });
  const mesh = new T.InstancedMesh(geometry, material, GLOBS + STRAY + DRIPS);
  mesh.frustumCulled = false;
  for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, _c.set(colors[i % 3]));
  game.scene.add(mesh);

  const globs = Array.from({ length: GLOBS }, () => ({
    t0: RATTLE + rnd(0, 0.16),
    fly: FLY * rnd(0.8, 1.25),
    from: [rnd(-0.3, 0.3), rnd(0.9, 1.3), rnd(-0.3, 0.3)],
    to: [rnd(-0.28, 0.28), rnd(0.35, 1.7), rnd(-0.2, 0.2)],
    arc: rnd(0.1, 0.45),
    v: [rnd(-2.4, 2.4), rnd(0.5, 3.2), rnd(-0.8, 2.4)], // (off them, mostly on away from the cart)
    size: rnd(0.05, 0.13),
    end: null, // where it hit
  }));
  const strays = Array.from({ length: STRAY }, () => {
    const a = rnd(0, Math.PI * 2);
    return { a, r: rnd(1.1, 3.4), t0: RATTLE + rnd(0, 0.08), fly: rnd(0.45, 0.8), up: rnd(1, 2.4), size: rnd(0.07, 0.17) };
  });
  const drips = Array.from({ length: DRIPS }, () => {
    const a = rnd(0, Math.PI * 2);
    return { x: Math.cos(a) * rnd(0.18, 0.3), z: Math.sin(a) * rnd(0.18, 0.3), y: rnd(0.7, 1.5), t0: HIT + rnd(0.1, 2.6), size: rnd(0.025, 0.05), at: null };
  });

  const last = { x: at.x, y: 0, z: at.z + 1.5 };
  let t = 0;
  let blown = false;
  let hit = false;
  let screen = null;
  const eye = game.camera.position;
  const put = (i, x, y, z, sx, sy = sx, sz = sx) => {
    // (nothing right in your eyes: one glob there would fill the screen)
    if (mine && Math.hypot(x - eye.x, y - eye.y, z - eye.z) < 0.45 + sx) sx = sy = sz = 0;
    _o.position.set(x, y, z);
    _o.rotation.set(i, i * 1.7, 0);
    if (sy !== sx) _o.rotation.set(0, i, 0); // (a splat lies flat)
    _o.scale.set(sx, sy, sz);
    _o.updateMatrix();
    mesh.setMatrixAt(i, _o.matrix);
  };
  // a splat on the road, shrinking away at the end
  const splat = (i, x, y, z, size, age) => {
    const s = size * Math.min(1, 0.5 + age * 6) * Math.min(1, Math.max(0, (LIFE - t) * 2));
    put(i, x, y + 0.02, z, s * 2, s * 0.18 + 1e-4, s * 2);
  };

  const update = (_, dt = 0) => {
    t += dt;
    const p = who();
    if (p) Object.assign(last, { x: p.x, y: p.y, z: p.z });
    game.scenery.cartRattle = t < RATTLE ? 0.35 + (0.65 * t) / RATTLE : Math.max(0, 1.6 * (1 - (t - RATTLE) / 0.35));
    if (!blown && t >= RATTLE) {
      blown = true;
      onBlow?.();
    }
    if (!hit && t >= HIT) {
      hit = true;
      if (mine) screen = screenSauce(colors);
      onHit?.();
    }
    screen?.draw(t - HIT);

    let i = 0;
    for (const g of globs) {
      const k = (t - g.t0) / g.fly;
      if (k < 0) put(i, 0, -9, 0, 0);
      else if (k < 1) {
        const x = at.x + g.from[0] + (last.x + g.to[0] - at.x - g.from[0]) * k;
        const y = g.from[1] + (last.y + g.to[1] - g.from[1]) * k + Math.sin(k * Math.PI) * g.arc;
        const z = at.z + g.from[2] + (last.z + g.to[2] - at.z - g.from[2]) * k;
        put(i, x, y, z, g.size * (1 + k * 0.5));
      } else {
        // splashed off them, down onto the road
        g.end ??= { x: last.x + g.to[0], y: last.y + g.to[1], z: last.z + g.to[2], floor: last.y };
        const s = (k - 1) * g.fly;
        const h = g.end.y - g.end.floor;
        const land = (g.v[1] + Math.sqrt(g.v[1] * g.v[1] + 2 * 14 * h)) / 14;
        const f = Math.min(s, land);
        const x = g.end.x + g.v[0] * f;
        const z = g.end.z + g.v[2] * f;
        if (s < land) put(i, x, g.end.y + g.v[1] * s - 7 * s * s, z, g.size * 0.8);
        else splat(i, x, g.end.floor, z, g.size * 0.8, s - land);
      }
      i++;
    }
    for (const g of strays) {
      const k = (t - g.t0) / g.fly;
      const f = Math.min(1, Math.max(0, k));
      const x = at.x + Math.cos(g.a) * g.r * f;
      const z = at.z + Math.sin(g.a) * g.r * f;
      if (k < 0) put(i, 0, -9, 0, 0);
      else if (k < 1) put(i, x, 1.1 * (1 - k) + Math.sin(k * Math.PI) * g.up, z, g.size);
      else splat(i, x, 0, z, g.size, (k - 1) * g.fly);
      i++;
    }
    for (const g of drips) {
      const s = t - g.t0;
      if (s < 0 || (mine && !p)) put(i, 0, -9, 0, 0);
      else {
        g.at ??= { x: last.x + g.x, y: last.y + g.y, z: last.z + g.z, floor: last.y };
        const y = g.at.y - 5 * s * s;
        if (y > g.at.floor) put(i, g.at.x, y, g.at.z, g.size);
        else splat(i, g.at.x, g.at.floor, g.at.z, g.size * 1.4, s);
      }
      i++;
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  update(0);
  game.addEffect(LIFE, update, () => {
    mesh.removeFromParent();
    mesh.dispose();
    geometry.dispose();
    material.dispose();
    screen?.clear();
    game.scenery.cartRattle = 0;
  });
}

// Sauce on your eyes: chunky low-res splats round the edges (the middle stays
// clear enough to fight), running down as they thin out, gone in 3 s
function screenSauce(colors) {
  const el = document.getElementById('hud-sauce');
  const g = el.getContext('2d');
  const W = el.width;
  const H = el.height;
  const blobs = [];
  for (let n = 0; n < 15; n++) {
    const a = (n / 15) * Math.PI * 2 + rnd(-0.2, 0.2);
    const far = rnd(0.62, 1.05);
    const x = W / 2 + Math.cos(a) * (W / 2) * far;
    const y = H / 2 + Math.sin(a) * (H / 2) * far;
    const r = rnd(5, 13);
    const parts = Array.from({ length: 9 }, () => {
      const b = rnd(0, Math.PI * 2);
      const d = r * rnd(0.7, 1.7);
      return [Math.cos(b) * d, Math.sin(b) * d, r * rnd(0.12, 0.4)];
    });
    blobs.push({ x, y, r, parts, c: colors[n % 3], run: rnd(6, 26), w: rnd(1.5, 3.5), gone: rnd(1.6, 3) });
  }
  const dot = (x, y, r) => {
    g.beginPath();
    g.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
    g.fill();
  };
  return {
    draw(s) {
      g.clearRect(0, 0, W, H);
      for (const b of blobs) {
        const k = Math.min(1, s / 0.07); // (it smacks on)
        const thin = Math.max(0, Math.min(1, (b.gone - s) / 0.7));
        if (!thin) continue;
        g.globalAlpha = 0.92 * thin;
        g.fillStyle = b.c;
        const slide = s * s * 1.6;
        const run = b.run * (1 - Math.exp(-s * 1.3));
        dot(b.x, b.y + slide, b.r * k * (0.6 + 0.4 * thin));
        for (const [x, y, r] of b.parts) dot(b.x + x * k, b.y + y * k + slide, r * k);
        g.fillRect(b.x - b.w / 2, b.y + slide, b.w, b.r + run);
        dot(b.x, b.y + slide + b.r + run, b.w * 0.8);
      }
      g.globalAlpha = 1;
    },
    clear: () => g.clearRect(0, 0, W, H),
  };
}
