import * as T from 'three';
import { frame, width } from './eastbourne.js';
import { jumps, splits, cutAt, rampLength, rise } from './broken-road.js';

export function ruins(scene, ps1) {
  let seed = 214;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const fires = [],
    falls = [],
    pos = [],
    col = [],
    color = new T.Color();
  const tri = (a, b, c, k) => {
    pos.push(...a, ...b, ...c);
    color.set(k);
    for (let n = 0; n < 3; n++) col.push(...color);
  };
  function quad(a, b, c, d, k) {
    tri(a, b, c, k);
    tri(a, c, d, k);
  }
  const P = (d, x, y = 0) => frame(d)(x, y);
  const ash = 0x30252e,
    black = 0x150f1d,
    hot = 0xff622d,
    amber = 0xffce47;
  // Cross-cut road edges and the exposed subgrade beneath them.
  for (const j of [...jumps, ...splits]) {
    for (const d of [j.d, j.end]) {
      const w = width(d),
        lo = j.side === 1 ? 0 : -w,
        hi = j.side === -1 ? 0 : w;
      for (let x = lo; x < hi; x += 1) {
        const r = Math.min(x + 1, hi);
        quad(P(d, x), P(d, r), P(d, r, -8), P(d, x, -8), rand() < 0.5 ? ash : black);
        tri(P(d, x), P(d, r), P(d + (d === j.d ? 1 : -1) * rand() * 1.8, r, -rand() * 2), 0x473840);
        if (rand() < 0.45) tri(P(d, x, -0.2), P(d, x + 0.12, -0.2), P(d + (d === j.d ? 2 : -2), x, 0.6), 0x795955);
      }
    }
    if (j.side) {
      // Broken barrier and chevrons point into the surviving half.
      const w = width(j.d),
        s = j.side;
      for (let i = 0; i < 10; i++) {
        const a = (s * w * i) / 10,
          b = (s * w * (i + 1)) / 10;
        const post = (x, h) => P(j.d - 1, x, h + (0.18 * Math.abs(x)) / w);
        quad(post(a, 0), post(b, 0), post(b, 0.95), post(a, 0.95), i % 2 ? amber : black);
        quad(post(a, 0.95), post(b, 0.95), P(j.d, b, 0.75), P(j.d, a, 0.75), ash);
      }
      for (let dist = 12; dist < 52; dist += 10) {
        const xx = -s * w * 0.48,
          z = j.d - dist;
        for (const dir of [-1, 1])
          quad(
            P(z + 2, xx, 0.11),
            P(z, xx + dir * 1.68, 0.11),
            P(z + 1, xx + dir * 1.68, 0.11),
            P(z + 3, xx, 0.11),
            amber,
          );
      }
      quad(P(j.d, 0), P(j.end, 0), P(j.end, 0, -9), P(j.d, 0, -9), ash);
      for (let d = j.d - 52; d < j.d; d += 5) {
        const x = j.side * (0.9 + (j.d - d) * 0.11);
        quad(P(d, x, 0.12), P(d, x + 0.35, 0.12), P(d + 3, x + 0.35, 0.12), P(d + 3, x, 0.12), amber);
      }
    } else {
      // Buckled asphalt, a tipped freight container, or a broken bridge deck.
      const { d, x, r, kind } = j;
      const pt = (s, t, h = 0) => P(d - rampLength + t * rampLength, x + s * r, rise * t + 0.075 + h);
      for (let i = 0; i < 14; i++) {
        const a = i / 14,
          b = (i + 1) / 14;
        quad(
          pt(-1, a),
          pt(1, a),
          pt(1, b),
          pt(-1, b),
          kind === 1 ? (i % 2 ? 0x983b27 : 0xba512b) : kind === 2 ? 0x94837a : 0x534d54,
        );
        for (const s of [-1, 1]) {
          quad(pt(s, a), pt(s, b), pt(s, b, -rise * b), pt(s, a, -rise * a), kind === 1 ? 0x762b23 : ash);
          quad(
            pt(s, a, 0.05),
            pt(s * 0.89, a, 0.05),
            pt(s * 0.89, b, 0.05),
            pt(s, b, 0.05),
            i % 2 ? amber : black,
          );
          if (i === 2 || i === 6 || i === 10)
            quad(
              pt(0, a + 0.09, 0.1),
              pt(s * 0.65, a - 0.015, 0.1),
              pt(s * 0.65, a + 0.038, 0.1),
              pt(0, a + 0.145, 0.1),
              0xffec95,
            );
        }
      }
      quad(pt(-1, 1), pt(1, 1), pt(1, 1, -rise), pt(-1, 1, -rise), ash);
      for (let step = 1; step <= 11; step++) {
        const a = d - rampLength - 5 * step;
        for (const s of [-1, 1]) {
          const u = x + s * r * 0.88;
          quad(P(a, u, 0.08), P(a, u + 0.2, 0.08), P(a + 3, u + 0.2, 0.08), P(a + 3, u, 0.08), amber);
        }
      }
    }
    for (const s of j.side ? [j.side] : [-1, 1])
      fires.push({ d: j.d, p: P(j.d, s * (width(j.d) + 0.9)), size: 1.25 });
  }
  // Branching fissures, cooling orange at the core.
  for (let d = 42; d < 4230; d += 10 + rand() * 18) {
    if (cutAt(d) || cutAt(d + 6)) continue;
    const s = rand() < 0.5 ? 1 : -1,
      w = width(d);
    let a = d,
      x = s * w;
    const count = 3 + Math.floor(rand() * 7);
    for (let i = 0; i < count; i++) {
      const b = d + rand() * 5,
        u = x - s * w * 0.18,
        t = 0.08 + rand() * 0.38;
      quad(P(a, x, 0.08), P(b, u, 0.08), P(b + t, u, 0.08), P(a + t, x, 0.08), black);
      if (i < 3) tri(P(a, x, 0.1), P(a + 0.09, x, 0.1), P(b, u, 0.1), hot);
      if (i % 2) tri(P(b, u, 0.075), P(b + 0.25, u, 0.075), P(b + 2, u - s * 1.3, 0.075), black);
      a = b;
      x = u;
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  scene.add(new T.Mesh(g, ps1.patch(new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }))));
  const dummy = new T.Object3D();
  const rubble = new T.InstancedMesh(
    new T.DodecahedronGeometry(1),
    ps1.patch(new T.MeshLambertMaterial({ flatShading: true })),
    4800,
  );
  scene.add(rubble);
  let total = 0;
  for (let d = 16; d < 4240; d += 2 + rand() * 4) {
    const side = rand() < 0.5 ? 1 : -1,
      w = width(d);
    const big = rand() < 0.29;
    if (big && rand() < 0.32) fires.push({ d, p: P(d, side * (w + 1.4)), size: 0.6 + rand() * 1.7 });
    for (let n = 0; n < 4; n++) {
      const size = (big ? 1.55 : 0.36) * (0.25 + rand());
      dummy.position.set(...P(d, side * (w + size + rand() * 3 - 0.5), size * 0.18));
      dummy.scale.set(size * 1.4, size, size * 0.7);
      dummy.rotation.set(rand(), rand(), rand());
      dummy.updateMatrix();
      rubble.setMatrixAt(total, dummy.matrix);
      rubble.setColorAt(total++, color.set([0x4a3938, 0x765850, 0x37303d, 0x292637][n]));
    }
  }
  rubble.count = total;
  const particles = new T.InstancedMesh(new T.IcosahedronGeometry(1), ps1.patch(new T.MeshBasicMaterial()), 1800);
  particles.frustumCulled = false;
  scene.add(particles);
  function building(mesh, d, x, h, fallen) {
    const pivot = P(d, x),
      a = mesh.geometry.attributes.position;
    mesh.geometry.translate(-pivot[0], -pivot[1], -pivot[2]);
    mesh.position.set(...pivot);
    const orig = a.array.slice(),
      dir = frame(d)(x + Math.sign(x), 0, 0);
    const pieces = [];
    for (let i = 0; i < a.count; i += 3) {
      const y = Math.max(0, (orig[i * 3 + 1] + orig[i * 3 + 4] + orig[i * 3 + 7]) / 3);
      const k = rand();
      pieces.push({ i, y, k, dx: (rand() - 0.5) * 6, dz: (rand() - 0.5) * 6 });
    }
    const f = { d, p: P(d, x * 0.76, 2), size: Math.min(5, h * 0.19), active: fallen };
    fires.push(f);
    const collapse = (t) => {
      for (const { i, y, k, dx, dz } of pieces) {
        const v = t * t,
          spread = Math.min(1, y / h) * v;
        for (let n = i; n < i + 3; n++) {
          const px = orig[n * 3],
            py = orig[n * 3 + 1],
            pz = orig[n * 3 + 2];
          const lean = Math.max(0, py) * v * 0.32;
          a.setXYZ(
            n,
            px + lean * (dir[0] - pivot[0]) + spread * dx,
            py - Math.max(0, py) * v * (0.32 + 0.66 * k) - v * k * 1.8,
            pz + lean * (dir[2] - pivot[2]) + spread * dz,
          );
        }
      }
      a.needsUpdate = true;
      mesh.geometry.computeBoundingSphere();
    };
    if (fallen) collapse(d === 46 || d === 21 ? 0.66 : 0.93);
    else falls.push({ d, collapse, f, t: 0 });
  }
  function update(d, time, dt, sound) {
    for (const b of falls) {
      if ((d < b.d - 110 || d <= 16) && b.t) {
        b.t = 0;
        b.collapse(0);
        b.f.active = false;
      }
      if (d > b.d - 56 && b.t < 1) {
        if (!b.t && d < b.d + 10) sound('boom', 0.6);
        b.t = Math.min(1, b.t + dt * 0.76);
        b.collapse(b.t);
        b.f.active = true;
      }
    }
    let n = 0;
    function draw(x, y, z, s, h, k) {
      if (n >= particles.instanceMatrix.count) return;
      dummy.position.set(x, y, z);
      dummy.scale.set(s, h, s);
      dummy.updateMatrix();
      particles.setMatrixAt(n, dummy.matrix);
      particles.setColorAt(n++, color.set(k));
    }
    // Exploding masonry travels outwards before falling into the dust.
    for (const b of falls) {
      if (b.t <= 0 || b.t >= 1 || Math.abs(b.d - d) > 85) continue;
      const [x, y, z] = b.f.p;
      for (let i = 0; i < 36; i++) {
        const t = b.t,
          r = ((i % 5) + 1) * 0.13;
        dummy.rotation.set(i + t * 6, t * 7, t * 5);
        draw(
          x + Math.sin(i * 4) * t * 9,
          y + (1 - t) * (b.f.size * 2 + t * ((i % 8) + 5) * 3),
          z + Math.cos(i * 4) * t * 12,
          r,
          1.3 * r,
          i % 5 ? 0x645158 : hot,
        );
      }
    }
    for (const {
      d: at,
      p: [x, y, z],
      size: s,
      active,
    } of fires) {
      if (active === false || at < d - 95 || at > d + 410) continue;
      for (let i = 0; i < 18; i++) {
        const smoke = i > 6;
        const t = (time * (smoke ? 0.16 : 1.6) + i * 0.618 + at * 0.01) % 1;
        dummy.rotation.set(t * 3, i + t * 4, t);
        const r = s * (smoke ? 1 + t * 2.8 : 0.68 * (1 - t));
        draw(
          x + s * (Math.sin(i * 19) * 0.7 + (smoke ? t * t * 6 : t * 0.4)),
          y + s * (smoke ? 2.7 + 15 * t : 0.15 + 3.2 * t),
          z + Math.cos(i) * s * 0.84,
          r,
          r * (smoke ? 1 : 2.5),
          smoke ? (i % 2 ? 0x322838 : 0x46323c) : t < 0.27 ? 0xffe990 : t < 0.53 ? 0xff9126 : 0xfc3821,
        );
      }
    }
    particles.count = n;
    particles.instanceMatrix.needsUpdate = true;
    if (n) particles.instanceColor.needsUpdate = true;
  }
  return {
    cutAt,
    building,
    update,
    tint(g) {
      const c = g.attributes.color;
      for (let i = 0; i < c.count; i++) c.setXYZ(i, c.getX(i) * 0.79, c.getY(i) * 0.49, c.getZ(i) * 0.54);
    },
  };
}
