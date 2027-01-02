// What's in Bridezilla's hands, in the game's own look (bridal-forge.js): the Triceratops folds up into her sword, and the Brachiosaurus into her shield. The pivots are as they were in
// bridal-rig.js, for the folding (bridal-fold.js) and the fight go by them.
import { shieldHeight, shieldOffset } from './limbs.js';
import { group } from './covenant.js';
import { COLOUR, CRYSTAL, DARK, GOLD, IRON, IVORY, LIGHT, PALE, RUBBER, RUBY, SCALES, TRIM, across, at, smith, stone } from './bridal-forge.js';

const sides = [-1, 1];
// (the blade's no one of theirs: bright steel, and a light down it)
const STEEL = { colors: [0x223a5e, 0x8cc4ee, 0xf2faff, 0xffb433, 0x56fcff] };
const flip = (s, list) => list.map(([x, y]) => [x * s, y]);

export function bridalSword(u, lambert) {
  const make = u.make = smith(u, lambert), steel = smith(STEEL, lambert);
  const face = u.face = group(u.frame);
  face.add(u.seat);
  make(face, (f) => {
    // a barrel of a grip, which is its body, with a great gold pommel
    f.loft([[-2.58, 0.14, 0.14, 0, 0, GOLD], [-2.3, 0.4, 0.4, 0, 0, RUBY], [-2.06, 0.34, 0.34, 0, 0, TRIM], [-1.9, 0.5, 0.46, 0, -0.1, SCALES], [-1.0, 0.8, 0.62, 0, -0.2, SCALES], [0.5, 0.92, 0.66, 0, -0.22, TRIM], [0.72, 0.86, 0.62, 0, -0.2, IVORY], [1.5, 0.5, 0.44, 0, 0]], 8, SCALES);
    for (let i = 0; i < 3; i++) f.box(0, -1.66 + i * 0.3, 0.36 + i * 0.06, 0.66 + i * 0.1, 0.12, 0.2, GOLD);
    f.box(0, 0.62, 0.52, 1.3, 0.24, 0.5, GOLD, TRIM);
  });
  // two halves of a blade, shut round the grip like a folding rule
  u.blade = group(face, 0, 1.72, -0.38);
  u.tip = group(u.blade, 0, 2.8, 0.68);
  steel(u.blade, (f) => {
    f.blade([[0, 0, 0.38, 0.56, 0.2], [0, 0.9, 0.38, 0.78, 0.24], [0, 2.8, 0.38, 0.6, 0.18], [0, 2.82, 0.38, 0.001, 0.001]], [1, 0, 0], CRYSTAL);
    for (const z of [0.56, 0.2]) f.box(0, 1.9, z, 0.2, 1.7, 0.08, LIGHT);
    f.plate([[0, 1.9], [0.5, 1.12], [0.86, 1.1], [0.62, 0.1], [-0.62, 0.1], [-0.86, 1.1], [-0.5, 1.12]], 0.5, 0.18, GOLD, TRIM, 0.8);
    stone(f, 0, 0.84, 0.66, 0.3, 0.46);
  });
  steel(u.tip, (f) => {
    f.blade([[0, 0, -0.3, 0.6, 0.18], [0, 1.6, -0.3, 0.42, 0.14], [0, 2.68, -0.3, 0.001, 0.001]], [1, 0, 0], CRYSTAL);
    for (const z of [-0.14, -0.46]) f.box(0, 0.8, z, 0.18, 1.4, 0.06, LIGHT);
  });
  for (const base of [u.blade, u.tip]) steel(base, (f) => {
    for (const d of sides) f.box(d * 0.32, 0.03, base === u.tip ? -0.15 : 0.19, 0.2, 0.26, 0.52, IRON);
    across(f, [[-0.59, 0.17, GOLD], [0.59, 0.17]], 6);
  });
  // the guard: a wing each side
  u.fins = sides.map((s) => {
    const wing = group(face, s * 0.42, 1.26);
    make(wing, (f) => {
      f.plate(flip(s, [[-0.31, -0.33], [1.84, -0.02], [2.47, 1.07], [0.71, 0.47], [-0.19, 0.77]]), -0.3, 0.44, IVORY, TRIM, 0.8);
      f.plate(flip(s, [[0.5, 0.0], [1.7, 0.16], [2.0, 0.66], [0.62, 0.26]]), 0.12, 0.16, CRYSTAL, GOLD, 0.8);
      f.plate(flip(s, [[-0.31, -0.33], [1.84, -0.02], [2.47, 1.07], [0.71, 0.47], [-0.19, 0.77]]), -0.3, -0.12, COLOUR, TRIM, 0.8);
    });
    return wing;
  });
}

export function bridalShield(u, lambert, build) {
  const make = u.make = smith(u, lambert);
  const face = u.face = group(u.frame, 0, 0, shieldOffset);
  face.add(u.seat);
  const shaft = u.shaft = group(u.frame, 0, 0, shieldOffset);
  make(shaft, (f) => f.loft([[-1.85 - shieldOffset, 0.22, 0.22, 0, 0, IRON], [-0.4, 0.26, 0.26, 0, 0, GOLD], [-0.3, 0.6, 0.6, 0, 0, DARK], [0, 0.64, 0.64]], 8, IRON));
  // (which way it's pointing: only whoever's holding it sees this, and it isn't part of it)
  u.aim = group(u.frame, 0, 0, shieldOffset + 1.85);
  u.aim.rotation.y = -Math.PI / 2;
  build(u.aim, (b) => {
    for (const x of [0, 0.8]) for (const d of sides) b.plate(0x56fcff, 0x171431, 0, 0.08, [[x - 0.3, 0.82 * d], [x + 0.1, 0.82 * d], [x + 0.86, 0], [x + 0.28, 0]]);
  }, true);
  const top = shieldHeight / 2;
  make(face, (f) => {
    f.loft([[-top, 0.05, 0.06, 0, 0, DARK], [-1.04, 0.94, 0.4, 0, 0, SCALES], [2.72, 0.92, 0.4, 0, 0, TRIM], [top - 0.3, 0.3, 0.2, 0, 0, GOLD], [top, 0.1, 0.12]], 8, SCALES);
    f.plate([[0, top - 0.2], [0.72, 2.7], [0.84, 1.3], [-0.84, 1.3], [-0.72, 2.7]], 0.32, 0.24, IVORY, TRIM, 0.82);
    // a ruby heart, set in gold
    for (const s of sides) f.plate(flip(s, [[0, 1.32], [0.6, 1.96], [0.66, 2.34], [0.42, 2.62], [0.16, 2.58], [0, 2.38]]), 0.56, 0.18, RUBY, GOLD, 0.84);
    f.plate([[0.8, -1.0], [0.46, -2.5], [0, -top + 0.3], [-0.46, -2.5], [-0.8, -1.0]], 0.3, 0.22, IVORY, TRIM, 0.8);
    stone(f, 0, -1.94, 0.52, 0.36, 0.78, CRYSTAL);
    f.box(0, -0.74, 0.62, 1.5, 0.2, 0.44, GOLD, TRIM);
  });
  u.fins = sides.map((s) => {
    const wing = group(face, s * 0.06, 0);
    make(wing, (f) => {
      const edge = [[0, -4.04], [2.93, -0.64], [3.28, 2.07], [0, 4.06]];
      f.plate(flip(s, edge), -0.28, 0.42, SCALES, IVORY, 0.9);
      f.plate(flip(s, edge), -0.28, -0.14, DARK, TRIM, 0.9);
      f.plate(flip(s, [[0.86, -2.5], [2.46, -0.5], [2.78, 1.74], [0.86, 2.8]]), 0.22, 0.12, CRYSTAL, GOLD, 0.9);
      for (let i = 0; i < 3; i++) { const y = 1.5 - 1.0 * i; f.plate(flip(s, [[0.98, y - 0.5], [2.46 - i * 0.24, y + 0.3], [2.3 - i * 0.24, y - 0.24], [0.98, y - 1.1]]), 0.34, 0.16, IVORY, TRIM, 0.76); }
    });
    return wing;
  });
}
