// Bridezilla's arms, in the game's own look (bridal-forge.js). The same joints in the same places as in bridal-rig.js, so everything that folds, swings or is stood on one still does.
// Folded up they're a dinotank's body (dinotank.js): the upper arm's along the top of it, with the elbow at the front, and the forearm's back underneath.
import { armSpan } from './limbs.js';
import { group } from './covenant.js';
import { COLOUR, CRYSTAL, DARK, GOLD, IRON, IVORY, LIGHT, PALE, RUBBER, RUBY, SCALES, TRIM, across, at, smith, stone } from './bridal-forge.js';

const sides = [-1, 1];
const [UP, LOW] = armSpan;

export function bridalArm(u, s, lambert) {
  const make = u.make = smith(u, lambert);
  make(u.frame, (f) => {
    // the shoulder: a great ivory drum, gold round it, and their own hide down from there to the elbow
    f.loft([[-UP, 0.5, 0.5], [-2.95, 0.56, 0.56]], 8, RUBBER);
    f.loft([[-3.02, 0.74, 0.74, 0, 0, GOLD], [-2.84, 0.86, 0.86, 0, 0, SCALES], [-1.9, 0.98, 0.98, 0, 0, SCALES], [-1.0, 0.9, 0.9]], 8, SCALES);
    f.loft([[-1.2, 0.96, 0.92, 0, 0, TRIM], [-0.98, 1.2, 1.06, s * 0.1, -0.06, IVORY], [-0.1, 1.44, 1.14, s * 0.2, -0.12, IVORY], [0.62, 1.34, 1.06, s * 0.26, -0.16, GOLD], [0.78, 1.16, 0.94, s * 0.28, -0.18, COLOUR], [1.14, 0.7, 0.6, s * 0.28, -0.18]], 8, IVORY);
    // the front of the arm: a breastplate on the way in, and a greave once she's up
    f.plate([[0, -1.3], [0.66, -1.62], [0.58, -2.5], [0, -2.94], [-0.58, -2.5], [-0.66, -1.62]], 0.82, 0.24, PALE, TRIM, 0.78);
    stone(f, 0, -2.1, 1.04, 0.24, 0.42, CRYSTAL);
    // round the cockpit: a collar at each side of it, and a sill
    for (const d of sides) f.on(0, at(d * 0.84 + s * 0.18, 0, 0)).block(-0.95, 0.5, [0.1, 0.36, 0, 1.08], [0.09, 0.26, 0, 1.04], COLOUR, LIGHT, GOLD).on(0);
    f.box(s * 0.18, -0.98, 1.16, 1.5, 0.2, 0.6, GOLD, TRIM);
    // two lames under the shoulder, at the outside
    for (let i = 0; i < 2; i++) f.on(0, at(s * (1.0 - i * 0.12), -1.18 - i * 0.44, 0, 0, (s * Math.PI) / 2, 0)).plate([[-0.66, 0.24], [0.66, 0.24], [0.52, -0.24], [0, -0.42], [-0.52, -0.24]], 0, 0.22, i ? PALE : IVORY, TRIM, 0.8).on(0);
  });
  u.forearm = group(u.frame, 0, -UP);
  make(u.forearm, (f) => {
    f.loft([[-LOW, 0.5, 0.5], [0.3, 0.5, 0.5]], 8, RUBBER);
    f.loft([[-LOW + 0.16, 0.74, 0.7, 0, 0, TRIM], [-LOW + 0.44, 0.9, 0.84, 0, 0, IVORY], [-1.9, 0.98, 0.92, 0, 0, IVORY], [-1.0, 0.9, 0.86, 0, 0, GOLD], [-0.82, 0.78, 0.76, 0, 0, COLOUR], [-0.2, 0.62, 0.62]], 8, IVORY);
    f.plate([[0, -0.2], [0.62, -0.84], [0.72, -2.5], [0, -3.26], [-0.72, -2.5], [-0.62, -0.84]], 0.78, 0.32, COLOUR, GOLD, 0.8);
    stone(f, 0, -1.62, 1.08, 0.34, 0.74);
  });
  // the pin her elbow folds round, behind it, and the two that hold it
  for (const base of [u.frame, u.forearm]) {
    const upper = base === u.frame;
    const knuckle = group(base, 0, upper ? -UP : 0, -1.13);
    make(knuckle, (f) => {
      for (const d of sides) f.box(d * (upper ? 0.43 : 0.72), 0, 0.49, 0.28, 0.64, 1.26, upper ? IRON : DARK);
      if (upper) across(f, [[-0.96, 0.28, GOLD], [-0.88, 0.28, IRON], [0.88, 0.28, GOLD], [0.96, 0.28]], 6);
    });
  }
  u.hand = group(u.forearm, 0, -LOW);
  make(u.hand, (f) => {
    f.loft([[-0.95, 0.56, 0.44, 0, 0, RUBBER], [-0.2, 0.66, 0.52, 0, 0, TRIM], [0.06, 0.62, 0.52]], 6, RUBBER);
    f.plate([[-0.56, -0.24], [0.56, -0.24], [0.66, -0.7], [0, -0.96], [-0.66, -0.7]], 0.42, 0.2, IVORY, GOLD, 0.78);
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.35;
      f.block(-1.06, -0.74, [0.15, 0.3, x, 0.34], [0.15, 0.24, x, 0.2], IVORY).block(-1.36, -1.06, [0.13, 0.26, x, 0.12], [0.15, 0.28, x, 0.3], IRON);
    }
    f.block(-1.02, -0.3, [0.17, 0.2, -s * 0.52, 0.7], [0.19, 0.22, -s * 0.7, 0.26], IVORY);
  });
  u.axle = group(u.frame, 0, -UP);
  make(u.axle, (f) => across(f, [[-1.04, 0.22, RUBY], [-0.99, 0.34, GOLD], [-0.88, 0.5, IVORY], [-0.62, 0.52, SCALES], [0.62, 0.52, IVORY], [0.88, 0.5, GOLD], [0.99, 0.34, RUBY], [1.04, 0.22]], 8));
  // a breastplate, over the front of it while it's a dinosaur: round behind the elbow once it's an arm (bridal-fold.js)
  u.bib = group(u.axle);
  make(u.bib, (f) => {
    const on = at(0, -0.6, 0, Math.PI / 2);
    f.on(0, on).plate([[0.5, -0.44], [0.78, 0.2], [0.72, 1.3], [0, 2.1], [-0.72, 1.3], [-0.78, 0.2], [-0.5, -0.44]], 0, 0.22, PALE, TRIM, 0.82);
    stone(f, 0, 0.62, 0.2, 0.3, 0.5, CRYSTAL).on(0);
  });
  // her shoulders: a wing of two blades each, ivory, with their own stone let into it
  u.plates = [0, 1].map((i) => {
    const wing = group(u.frame, s * 0.49, 0.45 - i * 0.43, -0.34 - i * 0.12);
    const top = [3.04 - i * 0.36, 1.99 - i * 0.53];
    const face = (list) => (s < 0 ? list.map(([x, y]) => [-x, y]).reverse() : list);
    make(wing, (f) => {
      f.plate(face([[0, -0.46], [1.73, -0.16], top, [0.41, 1.12]]), -0.3, 0.34, IVORY, TRIM, 0.84);
      f.plate(face([[0.5, 0.04], [1.6, 0.18], [top[0] - 0.42, top[1] - 0.42], [0.78, 0.74]]), 0.02, 0.16, CRYSTAL, GOLD, 0.82);
      f.on(0, at(0, 0, 0, Math.PI, 0, 0)).plate(face([[0, 0.46], [1.73, 0.16], [top[0], -top[1]], [0.41, -1.12]]).reverse(), 0.3, 0.1, COLOUR, TRIM, 0.84).on(0);
    });
    return wing;
  });
}
