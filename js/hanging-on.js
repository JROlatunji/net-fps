// How her guests hang on, once the magnet's on (the Groom, Dec 25, with a picture: a man in a gale, both hands round a lamp post, flat out in the air). Two
// clips, over the Intern's own, for cast.js; js/congregation.js says who's doing which. Both have their hands on whatever it is, ahead of them.

const TAU = Math.PI * 2;
const SIDES = [['L', 1], ['R', -1]];
export const hangingOn = {
  // turned round in its seat, both arms over the back of the pew, and pulling
  Grab: {
    from: 'Idle',
    fresh: true,
    len: 1,
    pose(p, t) {
      const j = Math.sin(t * TAU * 3);
      p.turn('Hips', 0.2 + 0.05 * j);
      p.turn('Spine', 0.25);
      p.turn('Head', -0.4, 0.3 * Math.sin(t * TAU), 0.1 * j);
      for (const [e, s] of SIDES) {
        p.turn(`HighArm.${e}`, -1.25 + 0.06 * j, 0, s * 0.12);
        p.turn(`MiddleArm.${e}`, -1.0, 0, s * 0.2);
        p.turn(`LowArm.${e}`, -0.8, 0, s * 0.3);
        p.turn(`Thigh.${e}`, 0.35 * s, 0, s * 0.12);
        p.turn(`Shin.${e}`, 0.5);
      }
    },
  },
  // flat out: arms right up past its head, and its legs going like a flag
  Cling: {
    from: 'Idle',
    fresh: true,
    len: 1,
    pose(p, t) {
      const a = t * TAU;
      p.turn('Hips', 0.1 * Math.sin(a));
      p.turn('Spine', -0.1 + 0.1 * Math.sin(a + 0.8));
      p.turn('Head', -0.5 + 0.12 * Math.sin(a * 2), 0.25 * Math.sin(a), 0);
      for (const [e, s] of SIDES) {
        p.turn(`HighArm.${e}`, -2.95 + 0.05 * Math.sin(a * 3), 0, s * 0.1);
        // (and the rest of them after something to grab)
        p.turn(`MiddleArm.${e}`, -2.2 + 0.5 * Math.sin(a * 2 + s), 0, s * 0.45);
        p.turn(`LowArm.${e}`, -0.6 + 0.7 * Math.sin(a * 2 + 1.5 * s), 0, s * 0.7);
        p.turn(`Thigh.${e}`, 0.12 + 0.4 * s * Math.sin(a * 2), 0, s * 0.12);
        p.turn(`Shin.${e}`, 0.35 + 0.3 * Math.sin(a * 2 + s));
      }
    },
  },
};
