// Everybody's gun, and how it's fired and reloaded: the other agent's Wedding Arsenal (animations/party-transformations/arsenal, lab.js and reload.js, at 3457329 on claude/party-transformations; the
// Groom, Dec 28: “Use the animations as they're uploaded, but remake the models the same way you did for Jamal”). The building of each and every number in how they move is theirs as it was;
// what the shapes are made of is ours (whittle.js). So don't tidy it: that way what they change can be brought over again. They point along -x, and the first person view of them's sidearm.js.
/* eslint-disable */
import * as T from 'three';
import { STUFF, V, box as boxShape, cyl, gem as gemShape, group, hoop as hoopShape, mesh, octa, slab, sphere, tube } from './whittle.js';

const { PI, sin, cos, exp } = Math;
const toRoot = (root, v) => (root.updateWorldMatrix(true, false), root.worldToLocal(v));
const clamp = (x) => Math.min(1, Math.max(0, x));
function smooth(x, a, b) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
const pulse = (x, a, b, c, d) => smooth(x, a, b) - smooth(x, c, d);
const ring = (x, a) => (x < a ? 0 : sin((x - a) * 89) * exp(-(x - a) * 31));
// All poses use weapon space. The finger joints and cartridge use the same grip transform.
function rig({
  i,
  root,
  barrel,
  lever,
  group,
  mesh,
  box,
  rod,
  gem,
  hoop,
  black,
  body,
  dark,
  white,
  gold,
  core,
  light,
}) {
  const wheel = i === 7,
    twin = i === 3 || i === 10,
    long = i === 8 || i === 2,
    drum = i === 4 || i === 9;
  const tilt = twin ? 0 : long ? -0.12 : -0.22;
  const socket = V(-0.54, -0.88, 0),
    clip = group(root),
    slide = group(root),
    hand = group(root),
    sleeve = group(root);
  hand.userData.limb = sleeve.userData.limb = true; // (ours: which of it's you and not the gun. shield.js)
  if (!wheel) {
    box(-0.5, -0.4, 0, 0.78, 0.22, 0.66, black, 0);
    box(-0.5, -0.52, 0, 0.72, 0.07, 0.61, gold);
    if (twin) {
      for (const x of [-0.17, 0.17]) {
        const c = group(clip);
        c.position.x = x;
        c.rotation.z = PI / 2;
        rod(0, 0, 0, 0.157, 1.06, body, c);
        for (let k = 0; k < 4; k++) rod(0.4 - k * 0.27, 0, 0, 0.166, 0.09, k === 2 ? light : gold, c);
        rod(-0.51, 0, 0, 0.176, 0.15, gold, c);
      }
    } else if (drum) {
      const c = group(clip);
      c.rotation.y = PI / 2;
      rod(0, 0, 0, 0.463, 0.61, black, c);
      for (let j = 0; j < 12; j++) {
        const a = group(c);
        a.rotation.x = (j * PI) / 6;
        rod(0, 0.432, 0, 0.059, 0.58, j % 3 ? body : gold, a);
      }
      for (const x of [-0.31, 0.31]) {
        rod(x, 0, 0, 0.4, 0.06, gold, c);
        rod(x * 1.11, 0, 0, 0.343, 0.042, body, c);
        rod(x * 1.19, 0, 0, 0.206, 0.048, light, c);
      }
    } else {
      box(0, 0, 0, 0.57, 1.11, 0.48, dark, 0, clip);
      box(0, -0.485, 0, 0.62, 0.152, 0.54, gold, 0, clip);
      for (let side of [-1, 1]) {
        box(0, 0, 0.233 * side, 0.496, 0.74, 0.05, body, 0, clip);
        for (let j = 0; j < 5; j++)
          box(0.083, 0.265 - 0.117 * j, 0.265 * side, 0.212, 0.043, 0.021, light, 0.12, clip);
        box(-0.14, 0, 0.269 * side, 0.054, 0.62, 0.036, gold, 0, clip);
      }
      for (let x of [-0.12, 0.12]) rod(x, 0.48, 0, 0.102, 0.38, gold, clip).rotation.z = 0;
    }
  } else {
    // Brass speedloader inserts along the cylinder axis.
    rod(0.36, 0, 0, 0.57, 0.18, black, clip);
    rod(0.49, 0, 0, 0.38, 0.15, gold, clip);
    for (let j = 0; j < 6; j++) {
      const c = group(clip);
      c.rotation.x = (j * PI) / 3;
      rod(0, 0.396, 0, 0.12, 0.66, gold, c);
      rod(-0.27, 0.396, 0, 0.124, 0.065, light, c);
    }
  }
  const out = clip.clone();
  root.add(out);
  out.traverse((o) => {
    if (o.material === light) o.material = black;
  });
  const casings = [];
  if (wheel)
    for (let j = 0; j < 6; j++) {
      const c = group(root);
      rod(0, 0, 0, 0.099, 0.57, gold, c);
      rod(0.27, 0, 0, 0.115, 0.06, black, c);
      casings.push(c);
    }
  if (!wheel) {
    box(0.31, 0.35, 0.421, 0.98, 0.14, 0.07, black);
    box(0.07, 0.36, 0.49, 0.53, 0.108, 0.14, gold, 0, slide);
    box(0.09, 0.36, 0.63, 0.23, 0.154, 0.26, dark, 0, slide);
    box(0.09, 0.36, 0.773, 0.176, 0.058, 0.052, light, 0, slide);
  }
  // Plated glove. A hinge at every knuckle lets fingers unwrap on release.
  const fingers = [];
  box(0, 0, 0, 0.52, 0.638, 0.197, black, 0, hand);
  box(0.032, 0.01, 0.104, 0.417, 0.474, 0.089, body, 0, hand);
  box(0.028, 0.022, 0.155, 0.22, 0.22, 0.046, gold, 0.785, hand);
  box(0.028, 0.022, 0.181, 0.124, 0.124, 0.034, light, 0.785, hand);
  for (let j = 0; j < 4; j++) {
    const row = [],
      base = group(hand);
    base.position.set(-0.204, 0.231 - j * 0.149, 0);
    let parent = base;
    for (let n = 0; n < 3; n++) {
      const a = group(parent);
      if (n) a.position.x = -0.165;
      box(-0.085, 0, 0, 0.191, 0.137, 0.145, black, 0, a);
      box(-0.085, 0, 0.072, 0.142, 0.112, 0.049, n === 0 ? gold : body, 0, a);
      if (n === 2) gem(-0.17, 0, 0, 0.072, black, a);
      row.push(a);
      parent = a;
    }
    fingers.push(row);
  }
  // The second strike extrudes a faceted blade along the gauntlet and collapses
  // it back into its gold rail before the fingers return to the foregrip.
  const blade = group(hand);
  blade.position.set(-0.12, 0.31, 0.105);
  for (let n = 0; n < 3; n++) {
    const shard = mesh(
      blade,
      octa(),
      [light, core, gold][n],
      -1.02,
      0.03 * n,
      0.073 * n,
    );
    shard.scale.set(1.52 - 0.09 * n, 0.182 - 0.047 * n, 0.086);
  }
  const thumb = group(hand);
  thumb.position.set(0.175, 0.172, -0.045);
  box(0.11, 0.059, 0, 0.303, 0.177, 0.18, black, 0.44, thumb);
  box(0.206, 0.154, -0.084, 0.156, 0.235, 0.188, body, 0.35, thumb);
  // The support arm lives in view space. Keep the palm on the moving weapon
  // while allowing the elbow to fold outward independently of barrel roll.
  sleeve.matrixAutoUpdate = false;
  const forearm = group(sleeve),
    upper = group(sleeve);
  function band(parent, a, b, r0, r1, material) {
    mesh(parent, cyl(r1, r0, b - a, 16), material, 0, (a + b) / 2, 0);
  }
  // Normalized distances along each bone. Leave flexible fabric exposed
  // at the wrist and elbow so the plates never have to bend at the joint.
  band(upper, 0, 1, 0.053, 0.081, dark);
  band(upper, 0.19, 0.24, 0.065, 0.068, gold);
  band(upper, 0.24, 0.8, 0.068, 0.085, body);
  band(forearm, 0, 0.96, 0.032, 0.055, black);
  for (let i = 0; i < 4; i++) {
    band(forearm, 0.015 + i * 0.034, 0.036 + i * 0.034, 0.035, 0.036, dark);
    band(forearm, 0.79 + i * 0.046, 0.824 + i * 0.046, 0.057, 0.055, dark);
  }
  band(forearm, 0.135, 0.17, 0.041, 0.043, gold);
  band(forearm, 0.17, 0.2, 0.042, 0.042, dark);
  band(forearm, 0.2, 0.218, 0.043, 0.044, light);
  band(forearm, 0.218, 0.58, 0.044, 0.066, body);
  band(forearm, 0.58, 0.69, 0.066, 0.063, body);
  band(forearm, 0.69, 0.715, 0.064, 0.064, white);
  band(forearm, 0.715, 0.76, 0.065, 0.061, gold);
  band(forearm, 0.76, 0.79, 0.06, 0.056, black);
  for (let j = 0; j < 6; j++) {
    const panel = group(forearm);
    panel.rotation.y = (j * PI) / 3;
    // Inset rails follow the taper of the bracer.
    const rail = group(panel);
    rail.position.set(0, 0.432, 0.056);
    rail.rotation.x = 0.06;
    box(0, 0, 0, 0.022, 0.286, 0.004, dark, 0, rail);
    box(0, 0, 0.003, 0.006, 0.201, 0.002, gold, 0, rail);
  }
  const cuff = mesh(sleeve, sphere(0.033), black, 0, 0, 0);
  const joint = mesh(sleeve, sphere(0.058), black, 0, 0, 0);
  const cap = mesh(sleeve, sphere(0.061), body, 0, 0, 0);
  cap.scale.set(0.72, 1, 1.08);
  function align(bone, from, to) {
    const axis = V().subVectors(to, from);
    bone.position.copy(from);
    bone.scale.y = axis.length();
    bone.quaternion.setFromUnitVectors(V(0, 1, 0), axis.normalize());
  }
  function poseSupport({ ads, gait, kick, aspect }, hold, cast, thrust) {
    root.updateMatrix();
    sleeve.matrix.copy(root.matrix).invert();
    const wrist = V(0.188, -0.055, 0.018)
      .applyQuaternion(hand.quaternion)
      .add(hand.position)
      .applyMatrix4(root.matrix);
    // The elbow tucks under the sight, trails recoil and opens on a strike.
    // Drop it below the hand when the magazine or bolt comes back to the body.
    const fold = 1 - smooth(-wrist.z, 0.42, 0.92);
    const elbow = V(
      -0.248 * aspect + 0.24 * (wrist.x - 0.16) - 0.092 * fold + 0.017 * gait + 0.06 * ads,
      -0.309 +
        0.3 * (wrist.y + 0.33) -
        0.077 * fold -
        0.052 * ads -
        0.08 * hold -
        0.108 * cast +
        0.014 * kick,
      -0.514 + 0.29 * (wrist.z + 0.92) + 0.034 * kick - 0.046 * thrust,
    );
    const shoulder = V(-0.205 * aspect, -0.355, -0.09);
    cuff.position.copy(wrist);
    joint.position.copy(elbow);
    cap.position.copy(elbow).add(V(-0.026, -0.009, 0));
    align(forearm, wrist, elbow);
    align(upper, elbow, shoulder);
  }
  const right = group(root);
  right.userData.limb = true;
  for (const [a, b, r, m] of [
    [0, 1, 0.285, black],
    [0.32, 0.44, 0.333, gold],
    [0.47, 0.52, 0.325, light],
    [0.55, 1.28, 0.363, body],
    [1.28, 1.37, 0.381, white],
    [1.39, 1.52, 0.385, gold],
    [1.52, 6, 0.393, dark],
  ]) {
    mesh(right, cyl(r * 1.11, r, b - a, 12), m, 0, (a + b) / 2, 0);
  }
  for (let j = 0; j < 6; j++) {
    const a = group(right);
    a.rotation.y = (j * PI) / 3;
    box(0, 0.88, 0.362, 0.145, 0.52, 0.055, dark, 0, a);
    box(0, 0.88, 0.393, 0.04, 0.36, 0.018, gold, 0, a);
  }
  const grip = group(root);
  grip.position.set(0.85, -0.81, 0);
  grip.rotation.z = 0.32;
  for (let j = 0; j < 4; j++) {
    box(-0.12, 0.216 - 0.141 * j, 0, 0.42, 0.142, 0.59, black, 0, grip);
    box(-0.235, 0.216 - 0.141 * j, 0.27, 0.169, 0.118, 0.083, body, 0, grip);
  }
  box(0.24, -0.08, -0.11, 0.49, 0.68, 0.61, black, 0, grip);
  for (let n = 0; n < 4; n++) {
    box(-0.1, 0.216 - 0.141 * n, 0.298, 0.168, 0.109, 0.069, n === 1 ? gold : dark, 0, grip);
  }
  box(0.045, 0.269, 0.284, 0.405, 0.124, 0.14, black, 0.23, grip);
  const charge = group(root);
  for (let j = 0; j < 22; j++) gem(0, 0, 0, 0.038, j % 3 ? light : core, charge);
  const guide = group(root);
  if (wheel)
    for (let j = 0; j < 6; j++) {
      const a = group(barrel);
      a.rotation.x = (j * PI) / 3;
      rod(0.626, 0.396, 0, 0.127, 0.027, dark, a);
      rod(0.642, 0.396, 0, 0.099, 0.012, black, a);
    }
  if (wheel) box(-0.79, -0.17, 0, 0.12, 0.1, 1.05, gold, 0, guide);
  return function animate(p, fp, action) {
    const show = pulse(p, 0, 0.19, 0.79, 1),
      open = pulse(p, 0.125, 0.25, 0.64, 0.725);
    const seat = ring(p, 0.61),
      latch = ring(p, 0.796),
      snap = pulse(p, 0.694, 0.768, 0.773, 0.801);
    const hold = pulse(p, 0.12, 0.29, 0.85, 0.987);
    grip.visible = right.visible = fp;
    hand.visible = sleeve.visible = fp && (!wheel || hold > 0.01);
    // Counter-roll, raise into view, absorb the two mechanical impacts, then settle.
    const phone = fp ? Math.min(1, action.aspect) : 1;
    const side = (wheel ? 0.88 : long ? 0.61 : 0.73) * phone;
    const lift = show + 0.065 * ring(p, 0.188) - 0.055 * ring(p, 0.898);
    const pre = pulse(p, 0, 0.046, 0.046, 0.125);
    if (fp) {
      root.rotation.y += side * lift - 0.093 * pre + 0.052 * latch;
      root.rotation.x += (wheel ? 0.17 : 0.32) * lift - 0.13 * snap + 0.09 * seat;
      root.rotation.z += -(long ? 0.245 : 0.143) * lift + 0.063 * pre - 0.05 * latch;
      root.position.add(
        V(
          -0.143 * phone * lift,
          0.285 * lift - 0.027 * pre + 0.019 * seat - 0.017 * snap,
          0.047 * lift + 0.043 * snap,
        ),
      );
    } else {
      root.rotation.x += 0.2 * lift;
      root.rotation.z += -0.091 * lift + 0.035 * seat - 0.027 * latch;
      root.position.y += 0.41 * lift + 0.067 * seat;
    }
    const detach = clamp((p - 0.156) / 0.29);
    out.visible = !wheel && p >= 0.156 && p < 0.446;
    out.position
      .copy(socket)
      .add(V(-0.4 * detach - 1.14 * detach ** 2, -1.79 * detach - 3.34 * detach ** 2, -0.39 * detach));
    out.rotation.set(detach * 1.88, detach * 1.7, tilt - detach * 1.47);
    if (!fp) out.scale.setScalar(1 - smooth(detach, 0.68, 1));
    else out.scale.setScalar(1);
    const enter = smooth(p, 0.302, 0.505),
      ram = smooth(p, 0.51, 0.61);
    const load = p >= 0.156 && p < 0.61;
    const travel = load ? 1 - ram : 0;
    const arc = load ? 1 - enter : 0;
    clip.visible = p < 0.156 || p >= 0.302;
    clip.position
      .copy(socket)
      .add(V(-0.242 * travel - 0.96 * arc, -1.02 * travel - 1.93 * arc + 0.064 * seat, 0.89 * arc));
    clip.rotation.set(0.69 * arc, -0.41 * arc, tilt - 0.48 * arc);
    if (drum) clip.rotation.z += 2.1 * arc;
    if (wheel) {
      barrel.position.set(-0.28, 0.08 - 0.219 * open, 1.07 * open);
      barrel.rotation.x += 2 * PI * smooth(p, 0.237, 0.527);
      guide.visible = open > 0.01;
      guide.position.z = 0.54 * open;
      guide.scale.z = open;
      clip.visible = p > 0.302 && p < 0.691;
      clip.position.set(
        0.54 + travel * 0.56 + 0.1 * arc + 1.18 * smooth(p, 0.615, 0.69),
        -0.14 - 1.9 * arc,
        1.07 + 0.47 * arc,
      );
      clip.rotation.set(arc * 1.55, 0.48 * arc, 0.85 * arc);
      for (let j = 0; j < 6; j++) {
        const e = clamp((p - 0.245) / 0.32),
          a = (j * PI) / 3,
          c = casings[j];
        c.visible = e > 0 && e < 1;
        c.position.set(
          0.09 + e * (2.18 + 0.3 * sin(j)),
          0.39 * cos(a) + e * (2.32 + sin(j)) - 4.6 * e * e,
          1.07 + 0.4 * sin(a) + e * cos(4 * j),
        );
        c.rotation.set(0, e * 8 * sin(j), e * (3 + j));
        c.scale.setScalar(1 - smooth(e, 0.75, 1));
      }
    } else {
      const pull = long ? snap : pulse(p, 0.12, 0.205, 0.743, 0.79);
      slide.position.x = 0.61 * pull;
      slide.rotation.x = long ? -0.48 * pulse(p, 0.636, 0.705, 0.798, 0.847) : 0;
      if (lever) lever.rotation.z = -1.01 * pulse(p, 0.652, 0.738, 0.758, 0.813);
      if ([1, 3, 4, 6, 9, 10, 11, 13].includes(i)) {
        if (![4, 11, 13].includes(i)) barrel.rotation.x = 0;
        barrel.rotation.x += 2 * PI * smooth(p, 0.51, 0.815);
      }
    }
    const lock = wheel ? 0.708 : 0.792;
    charge.visible = p > lock && p < lock + 0.148;
    if (charge.visible) {
      const a = (p - lock) / 0.148;
      charge.children.forEach((o, j) => {
        const d = j * 2.4;
        o.position.set(
          -0.41 - 2.5 * a + 0.13 * cos(j),
          (0.32 + 0.24 * a) * cos(d + a * 4),
          (0.32 + 0.24 * a) * sin(d + a * 4),
        );
        o.scale.setScalar(1.35 * sin(a * PI));
      });
    }
    // Anchor the firing wrist in camera space so turning never stretches either sleeve.
    if (fp) {
      right.position.set(1.09, -0.908, -0.134);
      const elbow = toRoot(root, V(0.58, -0.59, -0.12));
      right.quaternion.setFromUnitVectors(V(0, 1, 0), elbow.sub(right.position).normalize());
    }
    const age = action?.age ?? 99;
    const cast = pulse(age, 0, 0.108, 0.4, 0.68);
    if (cast > 0) hand.visible = sleeve.visible = true;
    if (!hand.visible) return;
    const grab = pulse(p, 0.286, 0.341, 0.614, 0.68),
      bolt = wheel || lever ? 0 : pulse(p, 0.626, 0.7, 0.807, 0.91);
    const home = V(-1.57, -0.421, 0.311),
      palmed = V(0, -0.048, drum ? 0.56 : 0.387)
        .applyQuaternion(clip.quaternion)
        .add(clip.position);
    if (wheel) palmed.copy(clip.position).add(V(0.43, -0.19, 0.369));
    const free = V(-1.52, -0.53 - 2.78 * pulse(p, 0.161, 0.298, 0.39, 0.549), 0.43 + 0.68 * hold);
    free.lerp(palmed, grab);
    free.lerp(V(slide.position.x + 0.048, 0.273, 0.903), bolt);
    if (wheel) free.lerp(V(-0.36, -0.076, barrel.position.z + 0.786), pulse(p, 0.626, 0.674, 0.718, 0.825));
    if (wheel) {
      home.set(-1.37, -4.1, 1.29);
      free.lerp(V(-0.61, -3.99, 1.4), smooth(p, 0.742, 0.864));
    }
    hand.position.copy(home).lerp(free, hold);
    hand.rotation.set(
      0.19 - 0.19 * grab + 0.5 * arc * grab,
      -0.13 + 0.31 * grab,
      -1.19 * (1 - hold) + grab * (wheel ? 0.12 : tilt) - 0.41 * bolt,
    );
    // Release the foregrip and chamber the palm below the left eye. On contact
    // extend the wrist, sweep the second cast sideways, then curl back to the gun.
    const thrust = pulse(age, 0.099, 0.224, 0.268, 0.472);
    blade.visible = action?.combo === 1 && age < 0.47;
    if (blade.visible) blade.scale.setScalar(pulse(age, 0.047, 0.159, 0.29, 0.467));
    // The finisher pulls high and drives down with a closed fist.
    const slam = action?.combo === 2 ? cast : 0;
    if (cast > 0) {
      const sweep = action.combo === 1 ? smooth(age, 0.118, 0.341) : 0;
      const target = V(
        (-0.245 + 0.176 * thrust + 0.285 * sweep) * action.aspect,
        -0.197 + 0.15 * thrust + 0.062 * sweep + slam * (0.267 - 0.34 * thrust),
        -0.41 - 0.451 * thrust,
      );
      hand.position.lerp(toRoot(root, target), cast);
      const pose = new T.Quaternion().setFromEuler(
        new T.Euler(
          -0.31 + 0.51 * thrust + slam * 0.81,
          0.08 - 0.49 * sweep,
          -1.48 + 0.24 * thrust + sweep * 0.85,
        ),
      );
      const local = root.quaternion.clone().invert().multiply(pose);
      hand.quaternion.slerp(local, cast);
    }
    const squeeze =
      (1 - hold + 0.92 * grab + 0.68 * bolt) * (1 - cast) + cast * (0.91 - 0.88 * thrust * (1 - slam));
    fingers.forEach((joints, j) =>
      joints.forEach(
        (joint, n) => (joint.rotation.y = -(0.149 + 0.051 * j + [0.88, 0.94, 0.68][n] * squeeze)),
      ),
    );
    // Splay individual fingers as the pulse leaves the hand.
    fingers.forEach((row, j) => (row[0].rotation.z = (j - 1.5) * 0.184 * thrust * (1 - slam)));
    thumb.rotation.y = 0.24 + 0.78 * squeeze;
    poseSupport(action, hold, cast, thrust);
    return hand.localToWorld(V(0, 0, 0.19));
  };
}

export function build(i) {
  const { dark, body, white, gold, light, core, black, cork: corky, crystal: cloth } = STUFF,
    root = new T.Group(),
    moving = [],
    barrel = group(root);
  const L = [3.65, 3.35, 3.85, 2.82, 3.1, 3.25, 3.55, 2.05, 4.18, 3.28, 2.91, 3.7, 3.98, 3.42][i],
    pistol = i === 7,
    heavy = [2, 3, 4, 10].includes(i),
    radius = heavy ? 0.285 : 0.19;
  const turned = (o, a) => ((o.rotation.z = a), o);
  const box = (x, y, z, w, h, d, m, a = 0, parent = root) => turned(mesh(parent, boxShape(w, h, d), m, x, y, z), a);
  const rod = (x, y, z, r, l, m, parent = root, r2 = r) => turned(mesh(parent, cyl(r, r2, l), m, x, y, z), -PI / 2);
  const hoop = (x, y, z, r, d, m, parent = root) => mesh(parent, hoopShape(r, d), m, x, y, z);
  const gem = (x, y, z, r, m, parent = root) => mesh(parent, gemShape(r), m, x, y, z);
  const plate = (coords, z, d, m, parent = root) => mesh(parent, slab(coords, d), m, 0, 0, z - d / 2);
  const wire = (points, m, r = 0.024, parent = root) => mesh(parent, tube(points, r), m);
  // Stock, grip, trigger, receiver and machined barrel.
  if (!pistol) {
    plate(
      [
        [0.67, 0.26],
        [2.65, 0.29],
        [2.83, 0.12],
        [2.83, -0.71],
        [2.5, -0.7],
        [1.81, -0.25],
        [0.83, -0.23],
      ],
      0,
      0.47,
      dark,
    );
    box(2.79, -0.21, 0, 0.16, 1.1, 0.61, black);
    for (let side of [-1, 1]) {
      plate(
        [
          [1, 0.19],
          [2.57, 0.2],
          [2.57, -0.49],
          [2, -0.13],
          [1.18, -0.12],
        ],
        side * 0.255,
        0.05,
        body,
      );
      box(2.3, -0.28, side * 0.31, 0.73, 0.047, 0.046, gold, -0.55);
      for (let j = 0; j < 5; j++) box(1.53 + j * 0.18, 0.041, side * 0.31, 0.07, 0.185, 0.05, gold, -0.34);
    }
  }
  box(0.91, -0.78, 0, 0.48, 1.13, 0.46, black, 0.32);
  box(1.08, -1.27, 0, 0.56, 0.15, 0.52, gold, 0.32);
  for (let j = 0; j < 5; j++) box(0.85 + j * 0.045, -0.58 - j * 0.137, 0, 0.485, 0.062, 0.47, body, 0.32);
  hoop(0.29, -0.38, 0, 0.36, 0.048, gold).scale.x = 1.32;
  wire(
    [
      [0.38, -0.32, 0],
      [0.28, -0.51, 0],
      [0.39, -0.63, 0],
    ],
    black,
    0.058,
  );
  rod((-L - 0.25) / 2, 0, 0, radius, L - 0.25, black);
  rod(-L + 0.36, 0, 0, radius * 1.29, 0.7, body);
  for (let j = 0; j < 4; j++) rod(-L + 0.07 + 0.16 * j, 0, 0, radius * 1.38, 0.065, j === 1 ? light : gold);
  rod(-L - 0.01, 0, 0, radius * 0.8, 0.035, light);
  box(0.02, 0, 0, 2.4, 0.82, 0.72, dark);
  plate(
    [
      [-1.35, 0.23],
      [-0.97, 0.49],
      [1.01, 0.49],
      [1.36, 0.17],
      [1.13, -0.38],
      [-1.03, -0.38],
    ],
    0,
    0.76,
    body,
  );
  box(0, 0.5, 0, 1.94, 0.087, 0.49, gold);
  for (let j = 0; j < 10; j++) box(-0.9 + j * 0.2, 0.577, 0, 0.119, 0.073, 0.41, black);
  for (let side of [-1, 1]) {
    box(0.065, -0.268, 0.409 * side, 2.02, 0.16, 0.039, dark);
    box(0.04, -0.374, 0.416 * side, 2.08, 0.028, 0.04, gold);
    for (let x of [-0.97, 1.03]) gem(x, 0.16, 0.4 * side, 0.067, gold);
  }
  // Role-specific stock changes.
  if ([1, 2, 8, 11, 13].includes(i))
    for (let sign of [-1, 1]) {
      plate(
        [
          [1.08, 0.31],
          [1.7, 0.54],
          [2.68, 0.6],
          [2.39, 0.34],
          [1.65, 0.21],
        ],
        sign * 0.28,
        0.091,
        white,
      );
      wire(
        [
          [1.13, 0.25, sign * 0.345],
          [1.8, 0.45, sign * 0.345],
          [2.47, 0.49, sign * 0.345],
        ],
        gold,
      );
    }
  if ([3, 4, 9, 10].includes(i))
    for (let n = 0; n < 5; n++) {
      box(1.72 + n * 0.22, 0.08 - n * 0.033, 0, 0.108, 0.73 + n * 0.11, 0.721, n === 0 ? gold : black, -0.22);
    }
  const mid = -(L + 1) / 2,
    span = L - 1.5;
  if (!pistol) {
    box(mid, -0.26, 0, span, 0.164, 0.45, dark);
    box(mid, -0.34, 0, span, 0.04, 0.41, gold);
    for (let j = 0; j < 9; j++) box(mid + span * (j / 10 - 0.4), -0.36, 0, 0.045, 0.11, 0.47, black);
  }
  barrel.position.x = mid;
  const wheel = (x, y, z, r, m) => {
    const a = hoop(x, y, z, r, 0.04, m, barrel);
    a.rotation.y = PI / 2;
    return a;
  };
  function fins(count, len, width, tint, tilt = 0) {
    for (let j = 0; j < count; j++) {
      let g = group(barrel);
      g.rotation.x = (2 * PI * j) / count;
      plate(
        [
          [0.45, 0.16],
          [0.07, 0.26 + width],
          [-len, 0.32 + width + tilt],
          [-0.22, 0.18],
        ],
        0,
        0.075,
        j % 2 ? tint : gold,
        g,
      );
      gem(0.06, 0.25 + width, 0, 0.056, light, g);
    }
  }
  function disc(x, y, z, r, m) {
    let a = rod(x, y, z, r, 0.09, m);
    a.rotation.set(PI / 2, 0, 0);
    return a;
  }
  function clock(x, y, z, r, n) {
    disc(x, y, z, r, dark);
    hoop(x, y, z, r, 0.039, gold);
    const g = group(root);
    g.position.set(x, y, z + 0.07);
    for (let j = 0; j < n; j++) {
      let a = (j * 2 * PI) / n;
      box(r * 0.7 * cos(a), r * 0.7 * sin(a), 0, r * 0.38, 0.041, 0.04, j % 2 ? gold : light, a, g);
    }
    gem(x, y, z + 0.11, r * 0.32, light);
    moving.push((t, k) => (g.rotation.z = t * 0.47 + k * 0.24));
  }
  let cork, lever;
  switch (i) {
    case 0: {
      for (let side of [-1, 1]) {
        for (let j of [-1, 1]) hoop(0.51 + j * 0.137, 0.092, side * 0.452, 0.184, 0.033, gold);
        for (let j = 0; j < 6; j++)
          gem(-0.89 + j * 0.163, 0.09 + 0.096 * sin(j * 2), side * 0.437, 0.026, core);
        wire(
          Array.from({ length: 6 }, (_, j) => [-0.89 + j * 0.163, 0.09 + 0.096 * sin(j * 2), side * 0.428]),
          gold,
          0.009,
        );
      }
      rod(mid + 0.15, 0, 0, 0.287, 1.13, light);
      rod(mid - 0.535, 0, 0, 0.17, 0.29, gold, root, 0.3);
      rod(mid - 0.83, 0, 0, 0.135, 0.4, gold);
      for (let j = 0; j < 34; j++) {
        let a = j * 4.3,
          b = gem(mid + 0.18 + sin(j * 8) * 0.51, 0, 0.32 * cos(a), 0.015 + (j % 4) * 0.006, core);
        moving.push((t) => {
          b.position.y = ((t * 0.23 + j * 0.157) % 0.48) - 0.24;
          b.position.z = (j % 2 ? -1 : 1) * Math.sqrt(0.323 ** 2 - b.position.y ** 2);
        });
      }
      for (let x of [mid - 0.445, mid + 0.74]) rod(x, 0, 0, 0.382, 0.084, gold);
      for (let j = 0; j < 12; j++) {
        let g = group(root);
        g.position.x = -L + 0.38;
        g.rotation.x = (j * PI) / 6;
        plate(
          [
            [-0.28, 0.18],
            [0.04, 0.41],
            [0.61, 0.49],
            [0.32, 0.18],
          ],
          0,
          0.12,
          j % 2 ? gold : cloth,
          g,
        );
      }
      for (let a of [-1, 1]) {
        gem(-L + 0.29, 0.12, 0.32 * a, 0.144, gold);
        gem(-L + 0.165, 0.143, 0.404 * a, 0.052, light);
        gem(-L + 0.12, -0.033, 0.286 * a, 0.155, gold);
        for (let j = -1; j <= 1; j++)
          box(-L + 0.39 + j * 0.12, 0.43, 0.09 * a, 0.085, j ? 0.19 : 0.33, 0.083, gold, -j * 0.28);
      }
      // Lion brow, cheeks and muzzle on the front of the champagne cell.
      for (const side of [-1, 1]) {
        const cheek = gem(-L + 0.08, -0.07, 0.217 * side, 0.161, gold);
        cheek.scale.set(1.3, 0.91, 1.21);
        const brow = box(-L + 0.048, 0.192, 0.211 * side, 0.24, 0.075, 0.26, gold);
        brow.rotation.x = -side * 0.32;
        gem(-L - 0.057, 0.127, 0.245 * side, 0.071, black);
        gem(-L - 0.101, 0.124, 0.245 * side, 0.043, core);
        const fang = gem(-L + 0.026, -0.19, 0.272 * side, 0.071, white);
        fang.scale.y = 1.8;
      }
      cork = rod(-L, 0, 0, 0.15, 0.23, corky);
      break;
    }
    case 1:
      fins(12, 0.9, 0.34, white, 0.23);
      clock(0, 0.12, 0.475, 0.39, 16);
      break;
    case 2:
      for (let side of [-1, 1]) {
        plate(
          [
            [-0.49, 0.38],
            [0.49, 0.38],
            [0.39, -0.07],
            [0, -0.41],
            [-0.39, -0.07],
          ],
          side * 0.49,
          0.09,
          gold,
        );
        for (let j = 0; j < 4; j++)
          plate(
            [
              [-0.36, 0.22 - j * 0.1],
              [-1.3, 0.59 - j * 0.156],
              [-2.85 + j * 0.41, 1.06 - j * 0.27],
              [-1.79 + j * 0.26, 0.39 - j * 0.17],
            ],
            side * 0.47,
            0.05,
            j % 2 ? gold : white,
          );
      }
      gem(0, 0.08, 0.57, 0.2, light);
      break;
    case 3:
      for (let j = -1; j <= 1; j++) rod(mid, j * 0.25, 0, 0.145, 1.73, gold);
      for (let j = 0; j < 5; j++)
        wire(
          [
            [-0.93 + j * 0.42, 0.43, 0],
            [-1.12 + j * 0.42, 0.73, 0.1],
            [-1.58 + j * 0.42, 0.97, 0.17],
          ],
          white,
          0.088,
        );
      fins(5, 0.9, 0.24, white, 0.41);
      break;
    case 4:
      for (let j = 0; j < 6; j++) {
        let u = group(barrel);
        u.rotation.x = (j * PI) / 3;
        rod(0, 0.32, 0, 0.093, 1.72, gold, u);
      }
      for (let j = 0; j < 7; j++) box(-0.76 + j * 0.251, 0.09, 0.417, 0.127, 0.36, 0.047, light, -0.35);
      moving.push((t) => (barrel.rotation.x = t * 2));
      break;
    case 5:
      for (let a of [-1, 1]) {
        plate(
          [
            [0.05 * a, 0.31],
            [0.33 * a, 0.56],
            [0.64 * a, 0.33],
            [0.56 * a, 0.1],
            [0.04 * a, -0.33],
            [0.18 * a, 0.014],
          ],
          0.51,
          0.07,
          gold,
        );
        wire(
          [
            [0.02, 0.38, 0.58],
            [-0.05, 0.16, 0.58],
            [0.1, -0.02, 0.58],
            [0, -0.32, 0.58],
          ],
          light,
        );
        plate(
          [
            [-1, 0.24],
            [-2.78, a * 0.81],
            [-2.43, a * 0.31],
            [-1.17, -0.19],
          ],
          0,
          0.28,
          body,
        );
      }
      break;
    case 6:
      for (let j = 0; j < 3; j++) {
        let a = wheel((j - 1) * 0.5, 0, 0, 0.59, j === 0 ? white : gold);
        a.rotation.x = j;
        moving.push((t) => (a.rotation.z = t * (j + 1) * 0.8));
      }
      clock(0, 0.1, 0.47, 0.37, 12);
      break;
    case 7:
      rod(0, 0, 0, 0.586, 1.24, black, barrel);
      barrel.position.set(-0.28, 0.08, 0);
      for (let j = 0; j < 6; j++) {
        let g = group(barrel);
        g.rotation.x = (j * PI) / 3;
        rod(0, 0.54, 0, 0.16, 0.91, gold, g);
      }
      gem(-1.7, 0.26, 0, 0.096, white);
      moving.push((t, k, n) => (barrel.rotation.x = ((n - k) * PI) / 3));
      break;
    case 8:
      rod(-0.16, 0.96, 0, 0.265, 2.41, black);
      for (let x of [-1.41, -1.24, 0.76, 1.02]) rod(x, 0.96, 0, 0.36, 0.14, gold);
      rod(-1.51, 0.96, 0, 0.299, 0.06, light);
      box(0, 0.69, 0, 1.17, 0.23, 0.35, white);
      clock(0, 0.065, 0.45, 0.45, 9);
      break;
    case 9:
      for (let x of [-0.79, 0.79]) clock(x, 0.094, 0.46, 0.326, 9);
      for (let j = 0; j < 9; j++) {
        let b = box(-0.38 + j * 0.093, 0.09, 0.45, 0.063, 0.36, 0.04, light);
        moving.push((t) => (b.scale.y = 0.61 + 0.46 * sin(t * 10 + j)));
      }
      for (let j = 0; j < 6; j++) wheel((j - 3) * 0.22, 0, 0, 0.34, j % 2 ? gold : light);
      break;
    case 10:
      fins(9, 1.18, 0.2, white, 0.39);
      for (let j = -3; j <= 3; j++) {
        let a = gem(j * 0.32, 0.61, 0.14, 0.2, j % 2 ? gold : light);
        a.scale.y = 2.9 - 0.55 * Math.abs(j);
        a.rotation.z = -j * 0.175;
      }
      break;
    case 11:
      for (let n = 0; n < 2; n++)
        wire(
          Array.from({ length: 42 }, (_, j) => [
            j * 0.052 - 1,
            0.319 * cos(j * 0.28 + n * PI),
            0.319 * sin(j * 0.28 + n * PI),
          ]),
          n ? white : gold,
          0.083,
          barrel,
        );
      moving.push((t) => (barrel.rotation.x = t * 3));
      for (let j = -3; j <= 3; j++) gem(j * 0.24, 0.1 + 0.13 * cos(j), 0.456, 0.125, white);
      break;
    case 12:
      lever = group(root);
      lever.position.set(0.87, -0.36, 0);
      hoop(0.66, -0.27, 0, 0.41, 0.058, gold, lever).scale.x = 1.55;
      for (let j = 0; j < 8; j++)
        plate(
          [
            [-1.3 + j * 0.3, 0.04],
            [-1.58 + j * 0.3, 0.83 + 0.22 * sin(j)],
            [-0.99 + j * 0.3, 0.41],
          ],
          0.45,
          0.09,
          j % 2 ? gold : body,
        );
      clock(0, 0.059, 0.54, 0.28, 9);
      break;
    case 13:
      fins(9, 1.045, 0.29, white, 0.18);
      for (let j = 0; j < 9; j++) {
        let a = (j * PI) / 4.5,
          b = gem(0.29 * cos(a), 0.11 + 0.29 * sin(a), 0.48, 0.112, white);
        b.scale.x = 1.85;
        b.rotation.z = a;
      }
      gem(0, 0.1, 0.5, 0.156, light);
      moving.push((t) => (barrel.rotation.x = t * 0.66));
      break;
  }
  const animate = rig({
    i,
    root,
    barrel,
    lever,
    group,
    mesh,
    box,
    rod,
    gem,
    hoop,
    black,
    body,
    dark,
    white,
    gold,
    core,
    light,
  });
  const spark = gem(0, 0, 0, 0.036, light);
  moving.push((t) => spark.position.set(-0.9 + 1.8 * ((t * 0.48) % 1), -0.365, 0.453));
  return { root, L, moving, cork, pistol, animate };
}
