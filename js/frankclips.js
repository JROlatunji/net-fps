// How a Frank that used to be an astronaut carries on, in level 3's last fight (docs/level-3-gunfight.md, “What's funny”; the Groom: Franks on this level, and funny). Made out of the Frank's own Idle and Walk, frame by frame, like the
// rest of the ones in cast.js, which has them in MADE. foesview.js plays them; foes.js frank() says what he's doing. Angles: rad about the model's axes. x tips a thing forward (an arm that's hanging: back). Claude's, NOT approved.
const TAU = Math.PI * 2;
const { abs, cos, max, sin } = Math;
const SIDES = [['L', 1], ['R', -1]];

export function frankClips(ramp) {
  const arms = (p, up, out = 0, bend = 0) => SIDES.forEach(([e, s]) => (p.turn(`UpperArm.${e}`, -up, 0, s * out), bend && p.turn(`Forearm.${e}`, -bend)));
  const legs = (p, a, big) => SIDES.forEach(([e, s]) => (p.turn(`Thigh.${e}`, -big * s * sin(a)), p.turn(`Shin.${e}`, big * 1.3 * max(0, s * cos(a)))));
  return {
    // flat out, arms straight out in front of him, head going
    Rush: { from: 'Idle', fresh: true, len: 0.5, pose(p, t) {
      const a = (TAU * t) / 0.5;
      p.lift('Hips', 0.05 * abs(sin(a))), p.turn('Hips', 0.18, 0.12 * sin(a), 0.09 * sin(a)), p.turn('Spine', 0.12, 0, -0.05 * sin(a)), p.turn('Head', -0.2, 0, 0.2 * sin(a + 0.6));
      legs(p, a, 0.85), arms(p, 1.35 + 0.14 * sin(2 * a), 0.05);
    } },
    // over he goes, on his face; a kick; and up again
    Trip: { from: 'Idle', fresh: true, len: 1.3, pose(p, t) {
      const down = ramp(t, 0, 0.26) * (1 - ramp(t, 0.8, 1.25));
      const slap = max(0, sin((t - 0.24) * 26)) * Math.exp(-max(0, t - 0.24) * 9) * (t > 0.24 ? 1 : 0);
      p.lift('Hips', -0.24 * down + 0.09 * slap), p.turn('Hips', 1.48 * down), p.turn('Head', -0.5 * down);
      arms(p, 2.7 * down, 0.3 * down), legs(p, t * 21, 0.65 * down * (1 - ramp(t, 0.6, 0.85)));
    } },
    // on his hands and knees, patting the floor for it
    Grope: { from: 'Idle', fresh: true, len: 1.6, pose(p, t) {
      const a = (TAU * t) / 1.6;
      p.lift('Hips', -0.2), p.turn('Hips', 0.95, 0, 0.05 * sin(a)), p.turn('Head', -0.25, 0.55 * sin(a), 0.1);
      SIDES.forEach(([e, s]) => { const u = max(0, s * sin(2 * a)); p.turn(`Thigh.${e}`, -1.55), p.turn(`Shin.${e}`, 1.75), p.turn(`UpperArm.${e}`, -1.25 - 0.55 * u, 0, s * (0.35 + 0.3 * sin(a + s))), p.turn(`Forearm.${e}`, -0.35 * u); });
    } },
    // nobody's in charge!
    Panic: { from: 'Idle', fresh: true, len: 0.4, pose(p, t) {
      const a = (TAU * t) / 0.4;
      p.lift('Hips', 0.07 * abs(sin(a))), p.turn('Hips', -0.06, 0.2 * sin(a), 0.1 * sin(a)), p.turn('Head', -0.2, 0.55 * sin(a), 0.3 * cos(a));
      legs(p, a, 1), SIDES.forEach(([e, s]) => (p.turn(`UpperArm.${e}`, -2.85 - 0.25 * sin(a + s * 1.4), 0, s * (0.35 + 0.35 * sin(a * 2 + s))), p.turn(`Forearm.${e}`, 0, 0, s * 0.45 * sin(a * 2 + s))));
    } },
    // both feet up on the module, and heaving
    Tug: { from: 'Idle', fresh: true, len: 0.9, pose(p, t) {
      const h = 0.5 + 0.5 * sin((TAU * t) / 0.9);
      p.lift('Hips', 0.26 - 0.05 * h), p.turn('Hips', -0.72 - 0.28 * h), p.turn('Spine', -0.1 * h), p.turn('Head', 0.35, 0, 0.25 * sin((TAU * t) / 0.45));
      arms(p, 2.05 + 0.2 * h, -0.12), SIDES.forEach(([e, s]) => (p.turn(`Thigh.${e}`, -0.95 + 0.3 * h, 0, s * 0.28), p.turn(`Shin.${e}`, 0.55 - 0.45 * h)));
    } },
    // stuck to it by his suit, and still trying to get at you
    Stuck: { from: 'Idle', fresh: true, len: 0.8, pose(p, t) {
      const a = (TAU * t) / 0.8;
      p.turn('Hips', 0, 0, 0.1 * sin(a)), p.turn('Head', 0.25, 0.4 * sin(a + 1), 0.25 * sin(a));
      SIDES.forEach(([e, s]) => (p.turn(`Thigh.${e}`, -0.55 - 0.6 * sin(a + s * 1.5), 0, s * 0.3), p.turn(`Shin.${e}`, 0.5 + 0.5 * sin(a + s * 1.5 + 1)), p.turn(`UpperArm.${e}`, -1.3 - 0.5 * sin(a + s), 0, s * (0.5 + 0.3 * cos(a))), p.turn(`Forearm.${e}`, -0.4 - 0.4 * sin(a * 2 + s))));
    } },
    // back to front: he can't see a thing
    Blind: { from: 'Idle', fresh: true, len: 1.1, pose(p, t) {
      const a = (TAU * t) / 0.55;
      p.lift('Hips', 0.03 * abs(sin(a))), p.turn('Hips', 0.04, 0, 0.14 * sin(a / 2)), p.turn('Head', 0, 0.3 * sin(a / 2), 0.15 * cos(a / 2));
      legs(p, a, 0.6), SIDES.forEach(([e, s]) => (p.turn(`UpperArm.${e}`, -1.45 - 0.35 * sin(a / 2 + s), 0, s * (0.1 + 0.55 * sin(a / 2 + s * 0.8))), p.turn(`Forearm.${e}`, -0.2)));
    } },
  };
}
