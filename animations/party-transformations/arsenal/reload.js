import * as T from 'three';
const V = (...a) => new T.Vector3(...a),
  { PI, sin, cos, exp } = Math;
const clamp = (x) => Math.min(1, Math.max(0, x));
function smooth(x, a, b) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
const pulse = (x, a, b, c, d) => smooth(x, a, b) - smooth(x, c, d);
const ring = (x, a) => (x < a ? 0 : sin((x - a) * 89) * exp(-(x - a) * 31));
export const duration = [1.86, 1.59, 2.06, 2.12, 1.71, 1.38, 1.56, 2.21, 2.08, 1.48, 1.97, 1.63, 1.99, 1.72];
// All poses use weapon space. The finger joints and cartridge use the same grip transform.
export function rig({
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
      new T.OctahedronGeometry(1),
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
    mesh(parent, new T.CylinderGeometry(r1, r0, b - a, 16), material, 0, (a + b) / 2, 0);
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
  const cuff = mesh(sleeve, new T.SphereGeometry(0.033, 16, 10), black, 0, 0, 0);
  const joint = mesh(sleeve, new T.SphereGeometry(0.058, 16, 10), black, 0, 0, 0);
  const cap = mesh(sleeve, new T.SphereGeometry(0.061, 12, 8), body, 0, 0, 0);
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
  for (const [a, b, r, m] of [
    [0, 1, 0.285, black],
    [0.32, 0.44, 0.333, gold],
    [0.47, 0.52, 0.325, light],
    [0.55, 1.28, 0.363, body],
    [1.28, 1.37, 0.381, white],
    [1.39, 1.52, 0.385, gold],
    [1.52, 6, 0.393, dark],
  ]) {
    mesh(right, new T.CylinderGeometry(r * 1.11, r, b - a, 12), m, 0, (a + b) / 2, 0);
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
      const elbow = root.worldToLocal(root.parent.localToWorld(V(0.58, -0.59, -0.12)));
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
      hand.position.lerp(root.worldToLocal(root.parent.localToWorld(target)), cast);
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
