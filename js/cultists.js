// The rest of the hotdog cult (docs/level-3.md, “The Devoted”), from the concept pictures (scripts/concept/level-3): the ones on their hands and feet, the
// Bearer and its knife, the Watcher, the Choir, and the three over all of them. There's only ever a few of each, so they're not drawn all in one go as
// the Kneelers are (devoted.js); but each is one shape for each thing it's made of. Same look: pure black, one light, and whatever they wear you can see through.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { NOISE, SNAP, flare, puff } from './devoted.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
let seed = 7;
const rnd = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
// (stand-ins, while one's being put together: what it's really made of is in Cult)
const M = Object.fromEntries(['dark', 'ice', 'crack', 'veil', 'ghost', 'wax', 'blade', 'bladeEdge'].map((k) => [k, new THREE.MeshBasicMaterial({ name: k })]));
const light = (size, dim = false) => {
  const o = new THREE.Object3D();
  o.userData.light = [size, dim];
  return o;
};
function loft(pts, radii, n, mat, { cap = true, rough = 0, uv = 1, uvv = uv, twist = 0, fade = null, glow = true } = {}) {
  const pos = [],
    uvs = [],
    sm = [],
    fd = [];
  const rings = [];
  const F = (i) => (fade ? fade[i] : 0);
  let up = V(0, 0, 1);
  pts.forEach((p, i) => {
    const t = (pts[i + 1] ?? p)
      .clone()
      .sub(pts[i - 1] ?? p)
      .normalize();
    if (Math.abs(t.dot(up)) > 0.95) up = Math.abs(t.y) > 0.9 ? V(0, 0, 1) : V(0, 1, 0);
    const side = t.clone().cross(up).normalize();
    const f = side.clone().cross(t).normalize();
    up = f;
    const r = Array.isArray(radii[i]) ? radii[i] : [radii[i], radii[i]];
    rings.push(
      [...Array(n)].map((_, k) => {
        const a = (k / n) * Math.PI * 2 + twist;
        const q = 1 + (rnd() - 0.5) * rough;
        return p
          .clone()
          .addScaledVector(side, Math.cos(a) * r[0] * q)
          .addScaledVector(f, Math.sin(a) * r[1] * q);
      }),
    );
  });
  const tri = (a, b, c, ua, ub, uc, ia = 0, ib = 0, ic = 0) => {
    pos.push(...a, ...b, ...c);
    uvs.push(...ua, ...ub, ...uc);
    for (const [v, i] of [
      [a, ia],
      [b, ib],
      [c, ic],
    ]) {
      sm.push(...v.clone().sub(pts[i]));
      fd.push(F(i));
    }
  };
  for (let i = 0; i + 1 < rings.length; i++)
    for (let k = 0; k < n; k++) {
      const j = (k + 1) % n;
      const A = rings[i][k],
        B = rings[i][j],
        C = rings[i + 1][k],
        D = rings[i + 1][j];
      const u0 = (k / n) * uv,
        u1 = ((k + 1) / n) * uv,
        v0 = (i / rings.length) * uvv,
        v1 = ((i + 1) / rings.length) * uvv;
      tri(A, C, B, [u0, v0], [u0, v1], [u1, v0], i, i + 1, i);
      tri(B, C, D, [u1, v0], [u0, v1], [u1, v1], i, i + 1, i + 1);
    }
  if (cap)
    for (const [ri, flip] of [
      [0, 1],
      [rings.length - 1, 0],
    ]) {
      const R = rings[ri];
      const m = R.reduce((s, v) => s.add(v), V(0, 0, 0)).divideScalar(n);
      for (let k = 0; k < n; k++) {
        const a = R[k],
          b = R[(k + 1) % n];
        flip ? tri(m, a, b, [0.5, 0.5], [0, 0], [1, 0], ri, ri, ri) : tri(m, b, a, [0.5, 0.5], [1, 0], [0, 0], ri, ri, ri);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('sm', new THREE.Float32BufferAttribute(sm, 3));
  g.setAttribute('fade', new THREE.Float32BufferAttribute(fd, 1));
  g.computeVertexNormals();
  const out = new THREE.Mesh(g, mat);
  out.userData.glow = mat === M.dark && glow;
  return out;
}
// icing run down over something: a skirt with drips off it
function drips(at, r0, r1, h, n, mat = M.ice, long = 0.6, flat = 1) {
  const pos = [],
    uv = [];
  const N = n * 2;
  const ring = (r, y) =>
    [...Array(N)].map((_, k) => {
      const a = (k / N) * Math.PI * 2;
      return V(at.x + Math.cos(a) * r, at.y + y(k), at.z + Math.sin(a) * r * flat);
    });
  const L = [...Array(N)].map((_, k) => (k % 2 ? -h * (1 + long * (0.4 + rnd())) : -h * (0.55 + 0.2 * rnd())));
  const A = ring(r0, () => 0),
    B = ring(((r0 + r1) / 2) * 1.06, () => -h * 0.3),
    C = ring(r1, (k) => L[k]);
  const q = (X, Y, k, v0, v1) => {
    const j = (k + 1) % N;
    const t = (a, b, c, x, y, z) => {
      pos.push(...a, ...b, ...c);
      uv.push(...x, ...y, ...z);
    };
    t(X[k], X[j], Y[k], [k / N, v0], [(k + 1) / N, v0], [k / N, v1]);
    t(X[j], Y[j], Y[k], [(k + 1) / N, v0], [(k + 1) / N, v1], [k / N, v1]);
  };
  for (let k = 0; k < N; k++) {
    q(A, B, k, 1, 0.6);
    q(B, C, k, 0.6, 0);
    const j = (k + 1) % N;
    pos.push(at.x, at.y + h * 0.12, at.z, ...A[j], ...A[k]);
    uv.push(0.5, 0.5, 0, 1, 1, 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}
function head(k, s, lit = 1) {
  const g = new THREE.Group();
  const L = (a) => a.map((v) => v.multiplyScalar(s));
  g.add(
    loft(
      L([V(0, -0.62, -0.12), V(0, -0.38, -0.06), V(0, 0.05, -0.08), V(0, 0.42, -0.16), V(0, 0.78, -0.34)]),
      [0.18, 0.36, 0.46, 0.36, 0.07].map((r) => r * s),
      7,
      M.dark,
      { rough: 0.1 },
    ),
  );
  // the jaw of the hood, standing out round it
  for (const x of [-1, 1]) g.add(loft(L([V(x * 0.3, -0.52, 0.1), V(x * 0.42, -0.05, 0.3), V(x * 0.2, 0.4, 0.26)]), [0.06 * s, 0.1 * s, 0.03 * s], 4, M.dark));
  const f = light((lit ? 2.7 : 1.5) * s, !lit);
  f.position.set(0, 0.02 * s, 0.46 * s);
  g.add(f);
  return g;
}
// long fingers. Points along +y, palm to +z
function hand(s, curl = 0.5, spread = 0.5) {
  const mat = M.dark,
    F = { fade: [0.62, 0.8, 1], glow: false };
  const g = new THREE.Group();
  g.add(
    loft(
      [V(0, -0.12, 0), V(0, 0.1, 0), V(0, 0.34, 0.02)].map((v) => v.multiplyScalar(s)),
      [
        [0.09 * s, 0.07 * s],
        [0.17 * s, 0.07 * s],
        [0.2 * s, 0.06 * s],
      ],
      5,
      mat,
      F,
    ),
  );
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.115 * s,
      a = (i - 1.5) * 0.24 * spread,
      l = (i == 1 || i == 2 ? 0.62 : 0.5) * s;
    const p1 = V(x, 0.32 * s, 0.02 * s),
      p2 = p1.clone().add(V(Math.sin(a) * l * 0.5, l * 0.5 * Math.cos(curl * 0.6), l * 0.5 * Math.sin(curl * 0.6))),
      p3 = p2.clone().add(V(Math.sin(a) * l * 0.55, l * 0.55 * Math.cos(curl * 1.9), l * 0.55 * Math.sin(curl * 1.9)));
    g.add(loft([p1, p2, p3], [0.05 * s, 0.046 * s, 0.014 * s], 4, mat, F));
  }
  g.add(loft([V(0.14 * s, 0.08 * s, 0.02 * s), V(0.32 * s, 0.24 * s, 0.1 * s), V(0.36 * s, 0.42 * s, 0.2 * s)], [0.055 * s, 0.048 * s, 0.014 * s], 4, mat, F));
  return g;
}
// an arm: shoulder, elbow, wrist, with the hand carrying on the way it was going
function arm(a, b, c, r, hs, o = {}) {
  const g = new THREE.Group();
  const mid = (p, q, t) => p.clone().lerp(q, t);
  g.add(loft([a, mid(a, b, 0.5), b, mid(b, c, 0.35), c], [r * 1.15, r * 0.85, r * 0.95, r * 0.8, r * 0.55], 5, M.dark, { rough: 0.12, fade: [0, 0, 0, 0.22, 0.6] }));
  g.userData.limb = [a, c, 1, b]; // (what it hangs from, where it ends, and that it's an arm: implode.js)
  const d = c.clone().sub(b).normalize();
  const h = hand(hs, o.curl ?? 0.5, o.spread ?? 0.6);
  h.position.copy(c);
  const z = o.palm ?? V(0, 0, 1);
  const y = (o.dir ?? d).clone().normalize();
  const x = y.clone().cross(z).normalize();
  const zz = x.clone().cross(y);
  h.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, zz));
  g.add(h);
  return g;
}
const leg = (a, b, c, r, d = V(0, 0, 1)) => {
  const g = new THREE.Group();
  g.add(loft([a, a.clone().lerp(b, 0.45), b, b.clone().lerp(c, 0.3), c], [r * 1.2, r, r * 0.9, r * 0.85, r * 0.5], 5, M.dark, { rough: 0.12, fade: [0, 0, 0, 0.25, 0.6] }));
  g.add(
    loft(
      [
        c.clone().add(V(0, 0.02, 0)),
        c
          .clone()
          .addScaledVector(d, r * 2.2)
          .add(V(0, -0.02, 0)),
      ],
      [
        [r * 0.7, r * 0.5],
        [r * 0.9, r * 0.25],
      ],
      5,
      M.dark,
      { fade: [0.6, 0.85] },
    ),
  );
  g.userData.limb = [a, c, 2, b];
  return g;
};
const put = (o, x, y, z, rx = 0, ry = 0, rz = 0) => {
  o.position.set(x, y, z);
  o.rotation.set(rx, ry, rz);
  return o;
};
const group = (...a) => {
  const g = new THREE.Group();
  g.add(...a);
  return g;
};

// on its hands and feet
function runner0(k = 2) {
  return group(
    loft(
      [V(0, 0.92, -0.62), V(0, 1.02, -0.36), V(0, 0.98, -0.04), V(0, 0.96, 0.26), V(0, 0.9, 0.42)],
      [
        [0.18, 0.15],
        [0.15, 0.12],
        [0.23, 0.17],
        [0.27, 0.17],
        [0.1, 0.1],
      ],
      7,
      M.dark,
      { rough: 0.12 },
    ),
    loft([V(0, 0.92, 0.36), V(0, 0.98, 0.6)], [0.075, 0.07], 5, M.dark),
    put(head(k, 0.43), 0, 1.03, 0.74, 0.1, 0.1, 0.22),
    arm(V(-0.25, 0.95, 0.28), V(-0.62, 0.74, 0.42), V(-0.42, 0.16, 0.86), 0.072, 0.32, { curl: 1.1, dir: V(-0.1, -0.35, 1), palm: V(0, -1, 0) }),
    arm(V(0.25, 0.95, 0.28), V(0.6, 0.62, 0.14), V(0.44, 0.16, 0.3), 0.072, 0.32, { curl: 1.1, dir: V(0.2, -0.35, 1), palm: V(0, -1, 0) }),
    leg(V(-0.14, 0.92, -0.6), V(-0.34, 0.62, -0.18), V(-0.3, 0.08, -0.6), 0.095),
    leg(V(0.14, 0.92, -0.6), V(0.32, 0.52, -0.72), V(0.3, 0.12, -1.22), 0.095),
  );
}
function knife(l = 1.9) {
  const g = new THREE.Group();
  const sh = new THREE.Shape();
  sh.moveTo(-0.07, 0);
  sh.lineTo(-0.15, 0.12);
  sh.lineTo(-0.19, l * 0.75);
  sh.lineTo(-0.12, l * 0.92);
  sh.lineTo(0.02, l);
  sh.lineTo(0.1, l * 0.9);
  sh.lineTo(0.12, 0.12);
  sh.lineTo(0.07, 0);
  const b = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: false }), M.blade);
  b.position.z = -0.017;
  g.add(b);
  const e = new THREE.Shape();
  e.moveTo(-0.15, 0.12);
  e.lineTo(-0.19, l * 0.75);
  e.lineTo(-0.12, l * 0.92);
  e.lineTo(0.02, l);
  e.lineTo(-0.05, l * 0.88);
  e.lineTo(-0.12, l * 0.73);
  e.lineTo(-0.09, 0.16);
  const em = new THREE.Mesh(new THREE.ExtrudeGeometry(e, { depth: 0.05, bevelEnabled: false }), M.bladeEdge);
  em.position.z = -0.025;
  g.add(em);
  g.add(loft([V(0, -0.55, 0), V(0, -0.48, 0), V(0, -0.3, 0), V(0, -0.1, 0), V(0, 0.02, 0)], [0.03, 0.065, 0.04, 0.06, 0.1], 6, M.dark));
  for (const s of [-1, 1]) {
    g.add(
      loft(
        [V(0, -0.02, 0.04), V(s * 0.17, 0.09, 0.06), V(s * 0.2, -0.06, 0.06), V(0, -0.02, 0.05)],
        [
          [0.02, 0.02],
          [0.06, 0.02],
          [0.06, 0.02],
          [0.02, 0.02],
        ],
        4,
        M.ice,
      ),
    );
    g.add(
      loft(
        [V(0, -0.03, 0.05), V(s * 0.09, -0.26, 0.08), V(s * 0.07, -0.44, 0.06)],
        [
          [0.02, 0.01],
          [0.045, 0.01],
          [0.05, 0.01],
        ],
        4,
        M.ice,
      ),
    );
  }
  g.userData.limb = [V(0, 0, 0), V(0, l, 0), 3];
  return g;
}
function bearer0() {
  const g = group(
    leg(V(-0.16, 1.02, -0.05), V(-0.27, 0.56, 0.16), V(-0.3, 0.07, -0.06), 0.1),
    leg(V(0.16, 1.02, -0.05), V(0.3, 0.55, -0.02), V(0.36, 0.07, -0.32), 0.1),
    loft(
      [V(0, 0.94, -0.06), V(0, 1.18, -0.04), V(0, 1.46, 0.02), V(0, 1.72, 0.06), V(0, 1.88, 0.08)],
      [
        [0.2, 0.15],
        [0.15, 0.12],
        [0.25, 0.17],
        [0.32, 0.17],
        [0.1, 0.1],
      ],
      7,
      M.dark,
      { rough: 0.1 },
    ),
    loft([V(0, 1.84, 0.08), V(0, 2.02, 0.18)], [0.08, 0.075], 5, M.dark),
    put(head(3, 0.45), 0, 2.2, 0.24, 0.12, -0.08, -0.14),
    arm(V(-0.3, 1.74, 0.06), V(-0.56, 1.38, 0.24), V(-0.16, 1.2, 0.5), 0.078, 0.32, { curl: 1.5, dir: V(1, 0.1, 0.3), palm: V(0, 0, -1) }),
    arm(V(0.3, 1.74, 0.06), V(0.68, 1.5, 0.2), V(0.3, 1.42, 0.5), 0.078, 0.32, { curl: 1.5, dir: V(-1, 0.25, 0.2), palm: V(0, 0, -1) }),
  );
  const k = knife(1.95);
  k.position.set(0.06, 1.36, 0.56);
  k.rotation.set(-0.1, 0.25, -0.62);
  g.add(k);
  return g;
}
// hands all round a light
function watcher0(beam = true) {
  const g = new THREE.Group();
  const b = loft([V(0, 0, -0.5), V(0, 0, -0.3), V(0, 0, 0.05), V(0, 0, 0.3), V(0, 0, 0.36)], [0.1, 0.42, 0.54, 0.4, 0.12], 10, M.dark, { rough: 0.08 });
  {
    const q = b.geometry.attributes,
      c = q.position;
    for (let i = 0; i < c.count; i++) q.sm.setXYZ(i, c.getX(i), c.getY(i), c.getZ(i) * 1.6);
  }
  g.add(b);
  const f = light(2.9);
  f.position.z = 0.62;
  g.add(f);
  const N = 9;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + 0.17,
      d = V(Math.cos(a), Math.sin(a), 0),
      t = V(-Math.sin(a), Math.cos(a), 0);
    const l = 0.98 + 0.16 * Math.sin(i * 2.4);
    g.add(
      arm(
        d.clone().multiplyScalar(0.4).setZ(-0.1),
        d
          .clone()
          .multiplyScalar(l * 0.72)
          .addScaledVector(t, 0.16)
          .setZ(-0.2),
        d.clone().multiplyScalar(l).setZ(0.08),
        0.08,
        0.46,
        { curl: 0.75, spread: 0.9, dir: d.clone().add(V(0, 0, 0.25)), palm: d.clone().multiplyScalar(-0.4).setZ(1) },
      ),
    );
  }
  return g;
}
function chorister0(lit = false) {
  const g = new THREE.Group();
  g.add(loft([V(0, 0, 0), V(0, 0.12, 0), V(0, 0.4, 0), V(0, 0.72, 0), V(0, 0.95, 0)], [0.4, 0.35, 0.26, 0.19, 0.12], 8, M.dark, { rough: 0.1, fade: [0.8, 0.42, 0, 0, 0] }));
  const h = head(2, 0.42, lit);
  put(h, 0, 1.24, 0.05, -0.25);
  g.add(h);
  return g;
}
const beads = (at, r, n, s, flat = 1) => {
  const g = new THREE.Group();
  for (let k = 0; k < n; k++) {
    const a = (k / n) * 6.283;
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 0), M.ice);
    b.position.set(at.x + Math.cos(a) * r, at.y, at.z + Math.sin(a) * r * flat);
    g.add(b);
  }
  return g;
};
function carver0() {
  const g = group(
    leg(V(-0.55, 1.75, 0), V(-0.92, 1.0, 0.35), V(-0.95, 0.12, 0), 0.3),
    leg(V(0.55, 1.75, 0), V(0.95, 1.0, 0.25), V(1.05, 0.12, -0.2), 0.3),
    loft(
      [V(0, 1.5, -0.05), V(0, 2.0, 0), V(0, 2.7, 0.06), V(0, 3.5, 0.05), V(0, 3.95, 0.1)],
      [
        [0.6, 0.45],
        [0.55, 0.42],
        [0.85, 0.6],
        [1.05, 0.62],
        [0.4, 0.35],
      ],
      8,
      M.dark,
      { rough: 0.08 },
    ),
    // the shell: three tiers of it
    loft(
      [V(0, 1.72, 0), V(0, 2.2, 0.02)],
      [
        [0.74, 0.6],
        [0.8, 0.64],
      ],
      9,
      M.crack,
      { rough: 0.06, uv: 3, uvv: 0.8 },
    ),
    drips(V(0, 2.3, 0.02), 0.72, 0.88, 0.16, 15, M.ice, 0.8, 0.8),
    loft(
      [V(0, 2.38, 0.04), V(0, 2.95, 0.06)],
      [
        [0.96, 0.74],
        [1.05, 0.78],
      ],
      9,
      M.crack,
      { rough: 0.06, uv: 3, uvv: 0.8 },
    ),
    drips(V(0, 3.06, 0.06), 0.95, 1.13, 0.18, 17, M.ice, 0.8, 0.76),
    beads(V(0, 2.36, 0.04), 1.0, 16, 0.075, 0.78),
    beads(V(0, 1.74, 0), 0.78, 14, 0.07, 0.8),
    loft(
      [V(0, 3.08, 0.05), V(0, 3.45, 0.04), V(0, 3.85, 0.04)],
      [
        [1.16, 0.84],
        [1.14, 0.8],
        [0.8, 0.6],
      ],
      9,
      M.crack,
      { rough: 0.04, uv: 3, uvv: 1 },
    ),
    put(head(1, 0.8), 0, 4.12, 0.42, 0.12, 0, 0.06),
  );
  for (const s of [-1, 1]) {
    const c = drips(V(0, 0, 0), 0.24, 0.56, 0.42, 6, M.crack, 0.4);
    c.position.set(s * 1.16, 3.92, 0);
    c.rotation.z = -s * 0.38;
    g.add(c);
    g.add(arm(V(s * 1.05, 3.55, 0.05), V(s * 1.95, 3.2, 0.5), V(s * 1.75, 4.15, 1.1), 0.24, 0.95, { curl: 0.8, palm: V(-s * 0.5, -0.2, 1) }));
    g.add(arm(V(s * 0.9, 2.75, 0.2), V(s * 1.75, 2.05, 0.55), V(s * 1.0, 1.75, 1.4), 0.21, 0.88, { curl: 0.9, palm: V(-s, 0.4, 0.3) }));
  }
  return g;
}
const strip = (pts, w, mat = M.veil, rep = 1) => {
  const pos = [],
    uv = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    const d = b[0].clone().sub(a[0]);
    const A = a[0].clone().addScaledVector(a[1], w / 2),
      B = a[0].clone().addScaledVector(a[1], -w / 2),
      C = b[0].clone().addScaledVector(b[1], w / 2),
      D = b[0].clone().addScaledVector(b[1], -w / 2);
    const v0 = 1 - (i / (pts.length - 1)) * rep,
      v1 = 1 - ((i + 1) / (pts.length - 1)) * rep;
    pos.push(...A, ...B, ...C, ...B, ...D, ...C);
    uv.push(0, v0, 1, v0, 0, v1, 1, v0, 1, v1, 0, v1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
};
function starer0(open = true) {
  const g = group(
    leg(V(-0.2, 2.5, 0), V(-0.3, 1.35, 0.22), V(-0.34, 0.1, -0.05), 0.17),
    leg(V(0.2, 2.5, 0), V(0.34, 1.35, 0.05), V(0.42, 0.1, -0.3), 0.17),
    loft(
      [V(0, 2.3, 0), V(0, 2.75, 0.02), V(0, 3.3, 0), V(0, 3.95, -0.05), V(0, 4.25, -0.05)],
      [
        [0.32, 0.24],
        [0.22, 0.19],
        [0.36, 0.26],
        [0.5, 0.27],
        [0.14, 0.14],
      ],
      7,
      M.dark,
      { rough: 0.1 },
    ),
    loft([V(0, 4.2, -0.05), V(0, 4.55, 0.03), V(0, 4.82, 0.12)], [0.11, 0.09, 0.1], 5, M.dark),
  );
  const y = 5.15,
    z = 0.2;
  g.add(loft([V(0, y - 0.5, z - 0.1), V(0, y - 0.2, z - 0.12), V(0, y + 0.2, z - 0.12), V(0, y + 0.48, z - 0.12)], [0.2, 0.36, 0.36, 0.16], 8, M.dark));
  // the wrappings, one over the other, with a gap where it's looking out
  for (let i = 0; i < 7; i++) {
    const t = i / 6,
      yy = y - 0.48 + t * 0.98,
      r = 0.4 - 0.55 * (t - 0.5) ** 2;
    if (i == 3) continue;
    const m = loft(
      [V(0, -0.1, 0), V(0, 0.1, 0)],
      [
        [r * 1.1, r * 1.06],
        [r * 1.05, r * 1.02],
      ],
      9,
      M.ice,
      { cap: i == 6, rough: 0.05 },
    );
    m.position.set(0, yy, z - 0.1);
    m.rotation.z = (i % 2 ? 1 : -1) * 0.11;
    g.add(m);
  }
  const f = light(3);
  f.position.set(0, y + 0.01, z + 0.4);
  g.add(f);
  // loose ends of veil, floating: there's no air up here
  const fl = (x, sx, l, up) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const t = i / 7;
      p.push([V(x + sx * (t * 1.5 + 0.16 * Math.sin(t * 7)), y + 0.1 + up * t - l * t * t * 0.5, z - 0.3 - 1.1 * t), V(0.2, 1, 0.1 + 0.5 * Math.sin(t * 5)).normalize()]);
    }
    return strip(p, 0.62, M.veil, 1);
  };
  g.add(fl(-0.3, -1, 1.1, 0.7), fl(0.3, 1, 2.2, 0.55), fl(0.25, 0.8, -0.2, 0.3), fl(-0.25, -0.75, 3.4, 0.4));
  g.add(
    arm(V(-0.48, 4.05, -0.05), V(-0.85, 3.1, 0.12), V(-0.62, 2.15, 0.42), 0.125, 0.62, { curl: 0.5, palm: V(0.6, 0, 0.6) }),
    arm(V(0.48, 4.05, -0.05), V(1.25, 3.9, 0.2), V(0.98, 4.85, 0.1), 0.125, 0.62, { curl: 1, palm: V(-1, 0.1, 0.1) }),
  );
  return g;
}
const candle = (h, r = 0.05, ghost = false) => {
  const g = group(loft([V(0, 0, 0), V(0, h, 0)], [r, r * 0.9], 5, ghost ? M.ghost : M.wax));
  if (ghost) {
    const f = light(r * 9);
    f.position.y = h + r * 2;
    g.add(f);
    return g;
  }
  return g;
};
// (holds: her left arm isn't there, because it's holding you: palmedview.js puts it on)
function choirmaster0(holds = false) {
  const g = group(
    loft([V(0, 0, 0), V(0, 0.7, 0), V(0, 1.7, 0), V(0, 2.7, 0), V(0, 3.5, 0), V(0, 3.8, 0)], [1.15, 0.92, 0.62, 0.46, 0.58, 0.2], 10, M.dark, { rough: 0.07, fade: [0.75, 0.12, 0, 0, 0, 0] }),
    drips(V(0, 3.9, 0), 0.3, 0.8, 0.34, 15, M.ice, 0.7, 0.95),
    drips(V(0, 2.72, 0), 0.44, 0.58, 0.2, 14, M.ice, 1.1),
    drips(V(0, 1.4, 0), 0.68, 0.84, 0.2, 18, M.ice, 1),
    beads(V(0, 0.07, 0), 1.16, 18, 0.09),
    beads(V(0, 1.42, 0), 0.71, 14, 0.065),
    loft([V(0, 3.8, 0), V(0, 4.1, 0.06)], [0.12, 0.1], 5, M.dark),
    put(head(2, 0.7), 0, 4.42, 0.12, -0.25),
  );
  // a ring of cake and candles for a crown
  const c = new THREE.Group();
  c.position.set(0, 4.8, -0.12);
  c.rotation.x = -0.25;
  c.add(loft([V(0, 0, 0), V(0, 0.2, 0)], [0.36, 0.38], 9, M.crack), drips(V(0, 0.24, 0), 0.34, 0.42, 0.1, 8, M.ice, 0.8));
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * 6.283;
    const q = candle(0.34, 0.036, true);
    q.position.set(Math.cos(a) * 0.29, 0.22, Math.sin(a) * 0.29);
    c.add(q);
  }
  g.add(c);
  g.add(
    arm(V(-0.52, 3.5, 0), V(-1.25, 3.75, 0.25), V(-1.45, 4.85, 0.5), 0.125, 0.62, { curl: 0.3, spread: 1, palm: V(0.4, 0, 1) }),
    ...(holds ? [] : [arm(V(0.52, 3.5, 0), V(1.3, 3.55, 0.3), V(1.6, 4.6, 0.6), 0.125, 0.62, { curl: 0.3, spread: 1, palm: V(-0.4, 0, 1) })]),
  );
  return g;
}

// Ghrill's own hand, held out flat for somebody to stand on (palmed.js): 1 is from the middle of her palm to the edge of it. Fingers away from her, up and over. It's her left
function palm0() {
  const g = group(loft([V(0, -0.75, 0.1), V(0, -0.42, 0.04), V(0, -0.12, 0), V(0, -0.015, 0)], [0.5, 0.86, 1.04, 0.98], 12, M.dark, { rough: 0.03, fade: [0, 0.1, 0.3, 0.42] }));
  const F = { fade: [0.35, 0.3, 0.5, 0.72, 1], rough: 0.04 };
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.47;
    const l = i === 1 || i === 2 ? 1.12 : 0.94;
    g.add(loft([V(x, -0.22, -0.72), V(x * 1.14, -0.08, -1.3 * l), V(x * 1.2, 0.42, -1.86 * l), V(x * 1.14, 1.05, -1.98 * l), V(x * 0.98, 1.6, -1.66 * l)], [0.25, 0.22, 0.2, 0.16, 0.05], 7, M.dark, F));
  }
  g.add(loft([V(-0.75, -0.25, 0.35), V(-1.32, -0.1, 0.12), V(-1.68, 0.35, -0.2), V(-1.72, 0.85, -0.42), V(-1.5, 1.25, -0.55)], [0.3, 0.26, 0.21, 0.16, 0.05], 7, M.dark, F));
  // the wrist. (The arm's put on to it by palmedview.js: it's got to bend)
  g.add(loft([V(0, -0.35, 0.6), V(0, -0.42, 1.2), V(0, -0.5, 1.75)], [0.66, 0.5, 0.5], 9, M.dark, { rough: 0.05, fade: [0.3, 0.15, 0.05] }));
  // the lines in it
  for (const l of [[[-0.8, -0.35], [-0.35, -0.5], [0.2, -0.42], [0.72, -0.62]], [[-0.85, 0], [-0.3, -0.12], [0.25, 0.02], [0.6, 0.22]], [[0.5, -0.32], [0.12, 0.05], [0.05, 0.5], [0.16, 0.88]]]) g.add(loft(l.map(([x, z]) => V(x, -0.008, z)), [0.008, 0.022, 0.022, 0.006], 4, M.ice));
  return g;
}

// Half of an arm, from 0 up to 1, as thick as 1 at the top of it: put it where you like
const limb0 = () => group(loft([0, 0.12, 0.5, 0.88, 1].map((y) => V(0, y, 0)), [0.9, 1.08, 0.86, 0.98, 0.9], 9, M.dark, { rough: 0.05 }));

export const KIT = { V, loft, drips, light, head, hand, arm, leg, put, group, beads, strip, M }; // (for the ones in the last gunfight: foeshapes.js)
export const MAKE = { palm: palm0, limb: limb0, holder: () => choirmaster0(true), runner: () => runner0(2), bearer: bearer0, watcher: () => watcher0(false), chorister: () => chorister0(true), carver: carver0, starer: () => starer0(true), choirmaster: choirmaster0 };
export const SMOKE = { palm: 20, limb: 12, holder: 24, runner: 7, bearer: 10, watcher: 12, chorister: 5, carver: 26, starer: 22, choirmaster: 24 };

const VERT = (out) => `
  attribute vec3 sm; attribute float fade; uniform vec2 res; uniform float time; uniform float gait; uniform float sway;
  varying vec3 vN; varying vec3 vP; varying vec3 vL; varying float vF; varying vec2 vU;
  void main() {
    vec3 p = position;
    // (on all fours: the legs go, two and two)
    float low = clamp((.86 - p.y) / .86, 0., 1.) * gait;
    float ph = time * 17. + modelMatrix[3].x * 5. + (p.z > 0. ? 0. : 2.6) + sign(p.x) * .5;
    p.z += low * .42 * sin(ph);
    p.y += low * .3 * max(0., cos(ph));
    // (arms: up and down, the further out the more)
    p.y += sway * max(0., abs(p.x) - .5);
    vL = p; vU = uv;
    vec3 n = length(sm) > .0001 ? normalize(mat3(modelMatrix) * sm) : normalize(mat3(modelMatrix) * normal);
    vec4 w = modelMatrix * vec4(p, 1.);
    w.xyz += n * length(modelMatrix[0].xyz) * ${out};
    vec4 v = viewMatrix * w;
    vP = v.xyz; vN = mat3(viewMatrix) * n; vF = fade;
    gl_Position = projectionMatrix * v;
    ${SNAP}
  }`;
const VARY = 'uniform float time; varying vec3 vN; varying vec3 vP; varying vec3 vL; varying float vF; varying vec2 vU;';

// Everything they're made of, once; and one of each shape, copied
export class Cult {
  constructor(game) {
    const { res } = game.ps1;
    this.time = { value: 0 };
    this.res = res;
    this.shapes = new Map();
    this.all = [];
    this.flare = flare();
    this.puff = puff();
    const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    this.frag = {
      dark: [
        { side: THREE.DoubleSide },
        '0.',
        `${VARY}${NOISE}
        vec3 glow(float a) { return a < .34 ? vec3(0.) : a < .5 ? vec3(.006,.06,.13) : a < .66 ? vec3(.04,.25,.42) : a < .86 ? vec3(.1,.42,.6) : vec3(.24,.66,.82); }
        void main() {
          float f = 1. - abs(dot(normalize(vN), normalize(-vP)));
          float q = drift(vL);
          if (q < (vF - .35) * .78) discard;
          vec3 g = normalize(cross(dFdx(vP), dFdy(vP)));
          float edge = smoothstep(.55, 1., f) * .8 + (q - .5) * .5;
          float gone = vF * (.62 + .5 * abs(g.y) + .25 * abs(g.x)) + (q - .5) * .95 * min(1., vF * 3.);
          gl_FragColor = vec4(glow(max(f > .6 ? edge : 0., vF > .01 ? gone : 0.)), 1.);
        }`,
      ],
      shell: [
        { side: THREE.BackSide, ...add },
        '(.025 + .08 * fract(sin(dot(floor(position * 9.), vec3(12.9, 78.2, 37.7))) * 43758.5))',
        `${VARY}${NOISE}
        void main() {
          float q = drift(vL + 3.);
          float t = .5 + .13 * sin(vL.y * 4. + vL.x * 3.);
          if (q < t) discard;
          gl_FragColor = vec4(q > t + .22 ? vec3(.16,.5,.66) : q > t + .09 ? vec3(.05,.24,.36) : vec3(.01,.06,.11), 1.);
        }`,
      ],
      ...Object.fromEntries(
        [
          ['ice', 0.12],
          ['crack', 0.16],
          ['veil', 0.2],
          ['ghost', 0.3],
        ].map(([k, lift]) => [
          k,
          [
            { side: THREE.DoubleSide, ...add },
            '0.',
            `${VARY}${NOISE}
        void main() {
          float f = 1. - abs(dot(normalize(vN), normalize(-vP)));
          float q = drift(vL * .8 + 7.);
          float a = .2 + ${lift.toFixed(2)} + f * .42 + (q - .5) * 1.15;
          ${k === 'crack' ? 'vec2 c = abs(fract(vU * vec2(3., 2.2) + .22 * sin(vU.yx * 9.)) - .5); a += max(c.x, c.y) > .455 ? .42 : 0.;' : ''}
          ${k === 'veil' ? 'a -= pow(1. - vU.y, 1.6) * (.35 + q * .9);' : ''}
          if (a < .2) discard;
          gl_FragColor = vec4(a < .36 ? vec3(.004,.03,.055) : a < .52 ? vec3(.012,.085,.14) : a < .7 ? vec3(.035,.2,.3) : a < .88 ? vec3(.08,.36,.5) : vec3(.2,.6,.74), 1.);
        }`,
          ],
        ]),
      ),
    };
    this.blade = new THREE.MeshBasicMaterial({ color: 0x3f98bd, transparent: true, opacity: 0.55, depthWrite: false, fog: false, side: THREE.DoubleSide });
    this.bladeEdge = new THREE.MeshBasicMaterial({ color: 0xc8f4ff, fog: false, side: THREE.DoubleSide });
  }

  // One of them, put together: everything that's the same stuff in one piece
  shape(kind) {
    if (this.shapes.has(kind)) return this.shapes.get(kind);
    seed = 11;
    const g = MAKE[kind]();
    g.updateMatrixWorld(true);
    const lists = {};
    const [lights, spots] = [[], []];
    g.traverse((o) => {
      if (o.userData.light) return void lights.push([V(0, 0, 0).setFromMatrixPosition(o.matrixWorld), ...o.userData.light]);
      if (!o.isMesh) return;
      const q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld);
      const n = q.attributes.position.count;
      const turn = new THREE.Matrix3().setFromMatrix4(o.matrixWorld);
      const sm = q.attributes.sm;
      if (sm) for (let i = 0; i < n; i++) sm.setXYZ(i, ..._v.fromBufferAttribute(sm, i).applyMatrix3(turn));
      else q.setAttribute('sm', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
      // (which arm or leg it's part of, if it is)
      let p = o;
      while (p && !p.userData.limb) p = p.parent;
      const [from, tip] = p ? p.userData.limb.slice(0, 2).map((v) => v.clone().applyMatrix4(p.matrixWorld)) : [V(0, 0, 0), V(0, 0, 0)];
      q.setAttribute('limb', new THREE.Float32BufferAttribute(Array.from({ length: n }, () => [from.x, from.y, from.z, p?.userData.limb[2] ?? 0]).flat(), 4));
      q.setAttribute('tip', new THREE.Float32BufferAttribute(Array.from({ length: n }, () => [tip.x, tip.y, tip.z]).flat(), 3));
      if (!q.attributes.fade) q.setAttribute('fade', new THREE.Float32BufferAttribute(new Float32Array(n), 1));
      if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
      const k = o.material.name === 'wax' ? 'ghost' : o.material.name;
      (lists[k] ??= []).push(q);
      if (o.userData.glow) (lists.shell ??= []).push(q);
      if (k === 'dark') for (let i = 0; i < 3; i++) spots.push(V(0, 0, 0).fromBufferAttribute(q.attributes.position, Math.floor(rnd() * n)));
    });
    const made = { geo: Object.fromEntries(Object.entries(lists).map(([k, l]) => [k, mergeGeometries(l)])), lights, spots };
    this.shapes.set(kind, made);
    return made;
  }

  add(kind, size = 1, parent = null) {
    const { geo, lights, spots } = this.shape(kind);
    const root = new THREE.Group();
    const own = { gait: { value: 0 }, sway: { value: 0 } };
    for (const [k, g] of Object.entries(geo)) {
      let m = this[k];
      if (this.frag[k]) {
        const [o, out, fragmentShader] = this.frag[k];
        m = new THREE.ShaderMaterial({ ...o, uniforms: { res: this.res, time: this.time, ...own }, vertexShader: VERT(out), fragmentShader });
      }
      const mesh = new THREE.Mesh(g, m);
      mesh.renderOrder = k === 'dark' ? 0 : 2;
      root.add(mesh);
    }
    const eyes = lights.map(([at, s, dim]) => {
      const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.flare, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, color: dim ? 0x2f7fa6 : 0xffffff }));
      (o.position.copy(at), o.scale.setScalar(s), (o.renderOrder = 5));
      o.userData.size = s;
      root.add(o);
      return o;
    });
    // icing sugar, coming off it
    const n = SMOKE[kind];
    const from = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) from.set([...spots[Math.floor(rnd() * spots.length)], rnd()], i * 4);
    const quad = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1));
    quad.setAttribute('from', new THREE.InstancedBufferAttribute(from, 4));
    quad.instanceCount = n;
    const sugar = new THREE.Mesh(
      quad,
      (this.sugar ??= new THREE.ShaderMaterial({
        uniforms: { time: this.time, map: { value: this.puff } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `
      attribute vec4 from; uniform float time; varying vec2 vU; varying float vA;
      void main() {
        float big = length(modelMatrix[0].xyz);
        float t = fract(time * (.2 + .12 * from.w) + from.w * 7.3);
        vec4 c = viewMatrix * modelMatrix * vec4(from.xyz + vec3(.12 * sin(from.w * 50. + time), t * 1.1, -.25 * t), 1.);
        c.xy += position.xy * vec2(.4 + .5 * t, .9 + .9 * t) * big;
        vU = uv; vA = min(1., t * 5.) * (1. - t); gl_Position = projectionMatrix * c;
      }`,
        fragmentShader: 'uniform sampler2D map; varying vec2 vU; varying float vA; void main() { gl_FragColor = vec4(vec3(.42, .74, .88) * floor(texture2D(map, vU).b * vA * 6.) / 6., 1.); }',
      })),
    );
    ((sugar.frustumCulled = false), (sugar.renderOrder = 3));
    root.add(sugar);
    root.scale.setScalar(size);
    const o = { kind, root, eyes, gait: own.gait, sway: own.sway, size };
    this.all.push(o);
    parent?.add(root);
    return o;
  }
}
const _v = V(0, 0, 0);
