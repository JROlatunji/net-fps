// Jamal shooting, as the other agent animated it (animations/party-transformations/royal-vows/stage.js, on claude/party-transformations; the Groom, Dec 28: use that one, and not one like it).
// Taken over as it was: the running, what a Kneeler does when it's hit, the bursts, and all their numbers. What plays it is new: sidearm.js (the rifle, which moves as theirs did), gunfire.js.
/* eslint-disable */
import * as T from 'three';

export const { sin, cos, PI, exp, sqrt, abs, min, max, floor } = Math;
export const tau = PI * 2,
  V = (...a) => new T.Vector3(...a),
  sat = (x) => max(0, min(1, x)),
  s = (a, b, x) => {
    let u = sat((x - a) / (b - a));
    return u * u * (3 - 2 * u);
  },
  frac = (x) => x - floor(x),
  rnd = (i) => frac(sin(i * 34.676 + 78.25) * 27632.813);
const Y = V(0, 1, 0);
export const flat = (c) => new T.MeshBasicMaterial({ color: c, fog: false });
// (glows: the game adds light up before it's turned into what a screen shows, and that scene added it up after. So the faint part of them's fainter here, and they look the same)
function grad(stops, glow = false) {
  let el = document.createElement('canvas');
  el.width = el.height = 128;
  let ctx = el.getContext('2d'),
    g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (let [x, c] of stops) g.addColorStop(x, c);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  if (glow) {
    const d = ctx.getImageData(0, 0, 128, 128);
    for (let i = 3; i < d.data.length; i += 4) d.data[i] = 255 * (d.data[i] / 255) ** 2.2;
    ctx.putImageData(d, 0, 0);
  }
  return new T.CanvasTexture(el);
}
let shine;
export const halo = (c = 0x43cfff) =>
  new T.MeshBasicMaterial({ color: c, transparent: true, blending: T.AdditiveBlending, fog: false, depthWrite: false,
    map: (shine ??= grad([[0, '#ffffff'], [0.11, '#ffffff99'], [0.36, '#ffffff34'], [1, '#ffffff00']], true)) });
export const shade = () =>
  new T.MeshBasicMaterial({ transparent: true, opacity: 0.94, depthWrite: false, fog: false, map: grad([[0, '#000515'], [0.5, '#00031099'], [1, '#00000000']]) });

// --- How a Kneeler moves: its own arms and legs, bent at the joints ---
const pulse = (t, a, b, c, d) => s(a, b, t) * (1 - s(c, d, t));
export const rot = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z, 'YXZ'));
const axis = (a, b) =>
  new T.Quaternion().setFromUnitVectors(a.clone().normalize(), b.clone().normalize());
// (which corners of it are on which arm or leg. parts: [{ g, rest, n }, ...], the dark of it and what's round it)
export function bones(parts) {
const rig = [];
for (const side of [-1, 1])
  for (const arm of [true, false]) {
    const A = arm ? V(side * 0.25, 0.95, 0.28) : V(side * 0.14, 0.92, -0.6);
    const B = arm
      ? side < 0
        ? V(-0.62, 0.74, 0.42)
        : V(0.6, 0.62, 0.14)
      : side < 0
        ? V(-0.34, 0.62, -0.18)
        : V(0.32, 0.52, -0.72);
    const D = arm
      ? side < 0
        ? V(-0.42, 0.16, 0.86)
        : V(0.44, 0.16, 0.3)
      : side < 0
        ? V(-0.3, 0.08, -0.6)
        : V(0.3, 0.12, -1.22);
    const ab = B.clone().sub(A),
      bd = D.clone().sub(B),
      l1 = ab.length(),
      l2 = bd.length();
    const indices = parts.map(({ g, rest }) => {
      let ids = [];
      let attr = g.attributes.limb;
      for (let j = 0; j < attr.count; j++)
        if (attr.getW(j) === (arm ? 1 : 2) && attr.getX(j) * side > 0) {
          let u = V().fromBufferAttribute(rest, j).sub(B);
          let f = u.dot(bd) / bd.lengthSq(),
            k = u.dot(ab) / ab.lengthSq();
          ids.push([j, s(-0.32, 0.26, f + k * 0.36), s(0.6, 0.96, f)]);
        }
      return ids;
    });
    rig.push({ side, arm, A, B, D, ab, bd, l1, l2, indices });
  }
  return rig;
}
function solve(rigpart, state) {
  let { side, arm, A, B, D, ab, bd, l1, l2 } = rigpart;
  let { P, Q, arms, w, fly, x, y, z } = state,
    i = side > 0 ? 1 : 0;
  let a = A.clone().applyQuaternion(Q).add(P);
  let d = arm ? arms[i].clone().add(V(x, max(y, 0), z)) : state.feet[i].clone().add(V(x, 0, z));
  if (!arm) d.lerp(V(x + side * 0.36, y + 0.52, z - 1.38), fly);
  let dir = d.clone().sub(a),
    L = min(l1 + l2 - 0.002, max(abs(l1 - l2) + 0.01, dir.length()));
  dir.normalize();
  d.copy(a).addScaledVector(dir, L);
  let bend = arm ? V(side, 0.34, -0.51) : V(side * 0.36, 0.04, 1);
  bend.addScaledVector(dir, -bend.dot(dir)).normalize();
  let h = (l1 * l1 - l2 * l2 + L * L) / (2 * L);
  let b = a
    .clone()
    .addScaledVector(dir, h)
    .addScaledVector(bend, sqrt(max(0, l1 * l1 - h * h)));
  let qa = axis(ab, b.clone().sub(a)),
    qb = axis(bd, d.clone().sub(b)),
    hand = arm ? rot(-w[i] * 0.24, -side * w[i] * 0.65, side * w[i] * 0.28) : rot(0.64 * fly, 0, 0);
  return { a, b, d, qa, qb, hand };
}
export function skin(state, parts, rig) {
  let inv = state.Q.clone().invert(),
    o = V(),
    n = V();
  for (const bone of rig) {
    let { b, d, qa, qb, hand } = solve(bone, state);
    for (let k = 0; k < 2; k++) {
      const { g, rest, n: normal } = parts[k];
      for (let [j, l, h] of bone.indices[k]) {
        let turn = qa.clone().slerp(qb, l);
        o.fromBufferAttribute(rest, j).sub(bone.B).applyQuaternion(turn).add(b);
        if (h > 0) {
          o.lerp(V().fromBufferAttribute(rest, j).sub(bone.D).applyQuaternion(hand).add(d), h);
          turn.slerp(hand, h);
        }
        o.sub(state.P).applyQuaternion(inv);
        n.fromBufferAttribute(normal, j).applyQuaternion(turn).applyQuaternion(inv);
        g.attributes.position.setXYZ(j, o.x, o.y, o.z);
        g.attributes.sm.setXYZ(j, n.x, n.y, n.z);
      }
      g.attributes.position.needsUpdate = g.attributes.sm.needsUpdate = true;
    }
  }
}
export function reaction(t, k, hits) {
  let ph = t * 22 + k * 2;
  let yaw = 0.095 * sin(ph),
    pitch = 0.065 * cos(2 * ph),
    roll = 0.1 * sin(ph + 0.3);
  let x = 0,
    y = 0.052 * cos(ph * 2),
    z = 0,
    fly = 0;
  let arms = [],
    feet = [],
    w = [0, 0],
    phase = 1;
  for (let [time, sign, force] of hits) {
    let u = t - time;
    if (u < 0) continue;
    let kick = (1 - (1 - min(1, u / 0.093)) ** 3) * exp(-max(0, u - 0.093) * 7.3),
      crush = pulse(u, 0.14, 0.28, 0.32, 0.58);
    let push = (1 - (1 - min(1, u / 0.24)) ** 3) * (1 - s(0.3, 0.94, u));
    pitch += force * (0.74 * kick - 0.27 * crush);
    roll += force * sign * (0.52 * kick - 0.25 * crush);
    yaw += sign * force * (0.62 * kick - 0.17 * crush);
    x -= sign * force * 0.54 * push;
    z -= force * 1.45 * push;
    y += force * (0.28 * kick - 0.38 * crush);
    phase *= 1 - pulse(u, 0, 0.068, 0.36, 0.63);
    fly = max(fly, kick * 0.45 * force);
  }
  for (let j = 0; j < 2; j++) {
    let sign = j * 2 - 1,
      a = ph + PI * j;
    let hand = V(sign * 0.47, 0.136 + 0.42 * max(0, cos(a)) * phase, 0.61 + 0.4 * sin(a) * phase);
    let foot = V(sign * 0.32, 0.09 + 0.29 * max(0, -cos(a)) * phase, -0.79 - 0.39 * sin(a) * phase);
    for (let [time, side, force] of hits) {
      let u = t - time;
      if (u < 0) continue;
      let flail = pulse(u, 0.015, 0.137, 0.177, 0.355);
      hand.lerp(V(sign * 0.88, side === sign ? 1.39 : 0.91, 0.66), flail);
      hand.lerp(V(sign * 0.63, 0.12, 0.79), pulse(u, 0.2, 0.31, 0.38, 0.61));
      w[j] += flail;
      foot.z += 0.41 * pulse(u, 0.06, 0.21, 0.24, 0.54);
    }
    arms.push(hand);
    feet.push(foot);
  }
  let Q = rot(-pitch, yaw, roll),
    pivot = V(0, 0.95, 0),
    P = V(x, y, z).add(pivot).sub(pivot.clone().applyQuaternion(Q));
  return { x, y, z, Q, P, arms, w, feet, fly };
}
