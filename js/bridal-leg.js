// Bridezilla's legs, in the game's own look (bridal-forge.js), on the joints bridal-rig.js gives them: a thigh each for the Dilophosaurus and the Parasaurolophus, and a shin and a foot each for
// the Spinosaurus and the Ankylosaurus, whose heads end up on her toes.
import { legSpan } from './limbs.js';
import { group } from './covenant.js';
import { COLOUR, CRYSTAL, DARK, GOLD, IRON, IVORY, LIGHT, PALE, RUBBER, RUBY, SCALES, TRIM, across, at, fang, smith, stone } from './bridal-forge.js';

const sides = [-1, 1];
const [THIGH, SHIN] = legSpan;
// what's round a cockpit: a collar each side, and a sill
const port = (f, y, z) => {
  for (const d of sides) f.on(0, at(d * 0.78, y, 0)).block(-0.72, 0.5, [0.1, 0.3, 0, z], [0.09, 0.22, 0, z - 0.06], COLOUR, LIGHT, GOLD).on(0);
  f.box(0, y - 0.86, z + 0.04, 1.44, 0.2, 0.5, GOLD, TRIM);
};
const joint = (u, span, w) => {
  u.axle = group(u.frame, 0, -span);
  u.make(u.axle, (f) => across(f, [[-w - 0.1, 0.2, RUBY], [-w - 0.06, 0.32, GOLD], [-w + 0.05, 0.48, IVORY], [-w + 0.3, 0.5, SCALES], [w - 0.3, 0.5, IVORY], [w - 0.05, 0.48, GOLD], [w + 0.06, 0.32, RUBY], [w + 0.1, 0.2]], 8));
};

export function bridalThigh(u, s, lambert) {
  const make = u.make = smith(u, lambert);
  make(u.frame, (f) => {
    f.loft([[-THIGH, 0.5, 0.5], [-3.1, 0.6, 0.6]], 8, RUBBER);
    f.loft([[-3.3, 0.7, 0.72, 0, 0, TRIM], [-3.1, 0.84, 0.86, 0, 0, SCALES], [-2.0, 0.98, 0.98, 0, 0, SCALES], [-1.2, 0.98, 0.96, 0, 0, TRIM], [-1.02, 1.0, 0.98, 0, 0, IVORY], [-0.2, 0.96, 0.92, 0, 0, GOLD], [-0.04, 0.8, 0.78, 0, 0, RUBBER], [0.2, 0.56, 0.56]], 8, SCALES);
    f.plate([[0, -2.04], [0.7, -2.24], [0.6, -2.94], [0, -3.44], [-0.6, -2.94], [-0.7, -2.24]], 0.84, 0.24, IVORY, TRIM, 0.78);
    stone(f, 0, -2.66, 1.06, 0.26, 0.42, CRYSTAL);
    port(f, -1.05, 1.0);
  });
  joint(u, THIGH, 0.88);
}

export function bridalShin(u, s, lambert) {
  const make = u.make = smith(u, lambert);
  make(u.frame, (f) => {
    f.loft([[-SHIN, 0.5, 0.5], [0.3, 0.5, 0.5]], 8, RUBBER);
    f.loft([[-SHIN + 0.24, 0.72, 0.72, 0, 0, TRIM], [-SHIN + 0.5, 0.86, 0.84, 0, 0, SCALES], [-2.2, 1.0, 0.96, 0, 0, SCALES], [-1.5, 1.0, 0.96, 0, 0, GOLD], [-1.34, 1.0, 0.94, 0, 0, IVORY], [-0.4, 0.88, 0.86, 0, 0, GOLD], [-0.24, 0.74, 0.74]], 8, SCALES);
    // the knee, over the top of the cockpit, and a greave under it
    f.plate([[0, 0.84], [0.86, 0.3], [0.7, -0.26], [-0.7, -0.26], [-0.86, 0.3]], 0.66, 0.36, IVORY, TRIM, 0.8);
    stone(f, 0, 0.2, 1.04, 0.26, 0.36);
    f.plate([[0.74, -1.86], [0.62, -2.9], [0, -3.52], [-0.62, -2.9], [-0.74, -1.86], [0, -2.04]], 0.84, 0.26, IVORY, TRIM, 0.78);
    stone(f, 0, -2.64, 1.08, 0.26, 0.5, CRYSTAL);
    port(f, -0.85, 1.08);
  });
  u.end = group(u.frame, 0, -SHIN);
  // the foot: a black sole, gold round it, ivory over the top, and three claws
  make(u.end, (f) => {
    const on = at(0, -1.31, 0.62);
    f.on(0, on).block(0, 0.24, [0.98, 1.98], [1.02, 2.02], RUBBER).block(0.24, 0.4, [1.02, 2.02], [0.98, 1.96], TRIM).block(0.4, 0.74, [0.96, 1.9], [0.84, 1.5, 0, -0.14], COLOUR, IVORY).on(0);
    f.loft([[-0.6, 0.84, 1.06, 0, 0.06, IVORY], [-0.24, 0.78, 0.86, 0, 0.04, GOLD], [-0.1, 0.7, 0.76, 0, 0, RUBBER], [0.16, 0.5, 0.56]], 8, IVORY);
    for (let i = -1; i < 2; i++) fang(f, [i * 0.6, -0.96, 2.36], [i * 0.66, -1.24, 3.0], 0.2);
    for (const d of sides) f.on(0, at(d * 0.92, -0.6, -0.5, 0, (d * Math.PI) / 2)).plate([[0.5, 0], [0, 0.52], [-0.5, 0], [0, -0.34]], 0, 0.14, PALE, GOLD, 0.72).on(0);
  });
  joint(u, SHIN, 0.92);
}
