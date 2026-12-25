// How the guests in costume move, in the bride's stomach (the Groom, Dec 25: they want animations of their own). Three each, made out of the Intern's own
// clips, like the rest of the ones in cast.js: how it comes at you (Go), how it hits you (Hit: it lands 0.4 s in, as the rules have it), and how it sits
// (Sat). Rules: js/costumes.js.
//
//   1 top hat     struts, chest out, and tips its hat; its bow goes in your face
//   2 veil        glides down the aisle with nothing moving underneath; then throws its arms round you
//   4 flowers     skips, scattering petals; and throws the bouquet over its shoulder, at you
//   8 party hat   does the conga, with its hands on nobody's shoulders; all four arms at once
//   16 bow tie    waltzes, holding nobody; and spins into you
//   32 balloons   bobs along underneath them, legs dangling; and comes down on you

import { STEPS } from './costumes.js';
import { COSTUMES } from './level2.js';
import { DRESSED, INTERN, RECOVERING, SHAMBLING, CHASING, WINDING } from './horde.js';

const TAU = Math.PI * 2;
const SIDES = [['L', 1], ['R', -1]];
// ramp(t, a, b): 0 to 1; sit(p, t): how any of them sits (cast.js)
export function costumeClips(sit, ramp) {
  const hit = (t) => ramp(t, 0, 0.26) * (1 - ramp(t, 0.28, 0.4)); // (back it goes)
  const blow = (t) => ramp(t, 0.27, 0.4) * (1 - ramp(t, 0.6, 1)); // (and there)
  // arms, both sides the same: up in front of it (rad), out to the side, and how far the elbow's bent
  const arms = (p, set, up, out, bend = 0) => SIDES.forEach(([e, s]) => (p.turn(`${set}Arm.${e}`, -up, 0, s * out), bend && p.turn(`${set}Fore.${e}`, -bend)));
  const legs = (p, e, thigh, shin, out = 0) => (p.turn(`Thigh.${e}`, thigh, 0, (e === 'L' ? 1 : -1) * out), p.turn(`Shin.${e}`, shin));
  // (the arm the balloons are in, up over its head; and they go up from its hand, not along it)
  const held = (p, up, bent = 0) => (p.turn('HighArm.L', -up, 0, 0.1), p.turn('HighHand.L', up + bent - 0.5));
  const step = (p, a, big) => SIDES.forEach(([e, s]) => legs(p, e, -big * s * Math.sin(a), big * 1.2 * Math.max(0, s * Math.cos(a))));
  const GO = {
    1: (p, u) => {
      const a = u * TAU;
      const tip = ramp(u, 0.05, 0.25) * (1 - ramp(u, 0.6, 0.85));
      p.lift('Hips', 0.05 * Math.abs(Math.sin(a)));
      p.turn('Hips', -0.12);
      p.turn('Chest', -0.22, 0.1 * Math.sin(a));
      p.turn('Head', -0.12 + 0.25 * tip);
      step(p, a, 0.75);
      arms(p, 'Low', -0.5, 0.15, 0.9);
      p.turn('HighArm.L', 0.5, 0, 0.25);
      p.turn('HighFore.L', -0.9);
      p.turn('HighArm.R', -2.0 - 0.5 * tip, 0, -0.75 + 0.3 * tip);
      p.turn('HighFore.R', -1.5 + 0.6 * tip);
    },
    2: (p, u) => {
      const a = u * TAU;
      p.lift('Hips', 0.1 + 0.04 * Math.sin(a));
      p.turn('Hips', 0.1, 0, 0.05 * Math.sin(a));
      p.turn('Head', 0.3, 0, 0.12 * Math.sin(a));
      for (const [e] of SIDES) legs(p, e, 0.1, 0.3);
      p.turn('Foot.L', 0.5), p.turn('Foot.R', 0.5);
      arms(p, 'High', 0.75, -0.3, 0.95);
      arms(p, 'Middle', 0.6, -0.25, 1.1);
      arms(p, 'Low', -0.35, 0.3 + 0.05 * Math.sin(a), 0);
    },
    4: (p, u) => {
      const a = u * TAU;
      const hop = Math.abs(Math.sin(a));
      p.lift('Hips', 0.26 * hop);
      p.turn('Hips', 0, 0, 0.12 * Math.sin(a));
      p.turn('Chest', 0.05, 0.35 * Math.sin(a));
      p.turn('Head', -0.1, 0, 0.25 * Math.sin(a));
      SIDES.forEach(([e, s]) => { const k = Math.max(0, s * Math.sin(a)); legs(p, e, -1.25 * k + 0.25 * (1 - k), 1.35 * k); });
      SIDES.forEach(([e, s]) => { const k = 0.5 + 0.5 * s * Math.sin(a); p.turn(`HighArm.${e}`, -0.4 - 0.9 * k, 0, s * (0.35 + 1.1 * k)), p.turn(`HighFore.${e}`, -0.3); });
      arms(p, 'Low', 0.1, 0.55, 0.3);
    },
    8: (p, u) => {
      const beat = u * 4;
      const n = Math.floor(beat);
      const v = beat - n;
      const s = n % 2 ? -1 : 1;
      const kick = n === 3 ? Math.sin(Math.PI * v) : 0;
      p.lift('Hips', 0.1 * Math.sin(Math.PI * v));
      p.turn('Hips', 0.12, 0.25 * s * Math.sin(Math.PI * v), 0.22 * s * Math.sin(Math.PI * v));
      p.turn('Chest', 0.05, -0.2 * s * Math.sin(Math.PI * v), -0.2 * s * Math.sin(Math.PI * v));
      p.turn('Head', -0.1, 0, 0.3 * s * Math.sin(Math.PI * v));
      legs(p, 'L', n % 2 === 0 ? -0.7 * Math.sin(Math.PI * v) : 0.15, n % 2 === 0 ? 0.9 * Math.sin(Math.PI * v) : 0);
      legs(p, 'R', n === 1 ? -0.7 * Math.sin(Math.PI * v) : -0.35 * kick, n === 1 ? 0.9 * Math.sin(Math.PI * v) : 0, 1.15 * kick);
      arms(p, 'High', 1.5, -0.05, 0.1);
      arms(p, 'Middle', 1.2, 0.1, 0.35);
      arms(p, 'Low', 0.9, 0.5 + 0.4 * kick, 0.8);
    },
    16: (p, u) => {
      const a = u * TAU;
      p.lift('Hips', 0.07 * Math.sin(3 * a) + 0.03);
      p.turn('Hips', 0, a, 0);
      p.turn('Chest', -0.12, 0, 0.12 * Math.sin(a));
      p.turn('Head', -0.1, 0.5, 0.12);
      step(p, 3 * a, 0.4);
      // (one hand out for somebody's, the other round somebody's waist)
      p.turn('HighArm.L', -0.5, 0, 1.35);
      p.turn('HighFore.L', -0.25);
      p.turn('HighArm.R', -1.15, 0.2, -0.35);
      p.turn('HighFore.R', -0.7, 0.8, 0);
      arms(p, 'Middle', 0.7, 0.1, 0.9);
      arms(p, 'Low', -0.2, 0.25, 0.2);
    },
    32: (p, u) => {
      const up = Math.sin(Math.PI * u);
      const push = 1 - ramp(u, 0, 0.18) + ramp(u, 0.86, 1);
      p.lift('Hips', 0.75 * up - 0.12 * push);
      p.turn('Hips', 0.12, 0, 0.16 * Math.sin(u * TAU));
      p.turn('Head', -0.35 * up, 0, 0.2 * Math.sin(u * TAU));
      for (const [e, s] of SIDES) legs(p, e, -0.35 * push - 0.25 * up * s * Math.sin(u * TAU * 1.5), 0.7 * push + 0.5 * up);
      held(p, 2.75);
      p.turn('HighArm.R', -0.3, 0, -0.9 - 0.3 * up);
      arms(p, 'Middle', 0.1, 0.8 + 0.3 * up);
      arms(p, 'Low', 0, 0.6 + 0.35 * up);
    },
  };
  const HIT = {
    1: (p, t) => {
      const [k, b] = [hit(t), blow(t)];
      p.turn('Hips', -0.15 * k + 0.25 * b);
      p.turn('Spine', -0.3 * k + 0.85 * b);
      p.turn('Chest', -0.2 * k + 0.55 * b);
      p.turn('Head', 0.2 * b);
      legs(p, 'L', -0.7 * b, 0.25 * b), legs(p, 'R', 0.4 * b, 0.3 * b);
      p.turn('HighArm.R', -1.6 * k - 0.6 * b, 0, -0.6 * k - 1.2 * b); // (off comes the hat, or it would)
      p.turn('HighArm.L', 0.7 * b, 0, 0.3);
      arms(p, 'Low', -0.6 * b, 0.5 * b);
    },
    2: (p, t) => {
      const [k, b] = [hit(t), blow(t)];
      p.lift('Hips', 0.1 + 0.12 * k);
      p.turn('Hips', -0.2 * k + 0.35 * b);
      p.turn('Head', -0.5 * k + 0.35 * b);
      for (const s of ['High', 'Middle', 'Low']) arms(p, s, 0.9 * k + 1.45 * b, 1.5 * k - 0.35 * b, 0.55 * b);
      for (const [e, s] of SIDES) p.turn(`Petal.${e}`, 0, s * 0.8 * (k + b)), legs(p, e, 0.1, 0.3);
    },
    4: (p, t) => {
      const [k, b] = [hit(t), blow(t)];
      p.turn('Chest', -0.35 * k + 0.5 * b, -0.7 * k + 0.7 * b);
      p.turn('Hips', 0.15 * b, -0.3 * k + 0.3 * b);
      legs(p, 'L', -0.7 * (k + b), 0.5 * k + 0.2 * b);
      p.turn('HighArm.R', -3.3 * k - 1.1 * b, 0, -0.25 * k);
      p.turn('HighFore.R', -1.3 * k - 0.1 * b);
      p.turn('HighArm.L', -1.2 * k + 0.5 * b, 0, 0.5);
      arms(p, 'Low', 0.2, 0.6);
    },
    8: (p, t) => {
      const w = ramp(t, 0, 0.25) * (1 - ramp(t, 0.75, 1));
      p.lift('Hips', 0.1 * w * Math.abs(Math.sin(t * 16)));
      p.turn('Hips', 0.15 * w, 0.3 * w * Math.sin(t * 16));
      p.turn('Head', 0, 0, 0.4 * w * Math.sin(t * 22));
      ['High', 'Middle', 'Low'].forEach((n, q) => SIDES.forEach(([e, s]) => (p.turn(`${n}Arm.${e}`, -w * (1.5 + 0.95 * Math.cos((t - 0.4) * 16 + q * 1.2 + (s > 0 ? 0 : Math.PI))), 0, s * 0.45 * w), p.turn(`${n}Fore.${e}`, -0.35 * w))));
    },
    16: (p, t) => {
      const k = ramp(t, 0, 0.7);
      const w = ramp(t, 0, 0.2) * (1 - ramp(t, 0.65, 1));
      p.turn('Hips', 0, TAU * k, 0);
      p.lift('Hips', 0.06 * w);
      p.turn('Head', -0.15 * w);
      legs(p, 'R', -0.5 * w, 1.3 * w);
      for (const s of ['High', 'Middle', 'Low']) arms(p, s, 0.35 * w, 1.4 * w);
    },
    32: (p, t) => {
      const [k, b] = [hit(t), blow(t)];
      p.lift('Hips', 0.8 * k - 0.3 * b);
      p.turn('Hips', 0.1 * k + 0.2 * b);
      p.turn('Spine', 0.4 * b);
      for (const [e] of SIDES) legs(p, e, -1.5 * k - 0.75 * b, 1.4 * k + 1.1 * b);
      held(p, 2.75 - 0.9 * b);
      p.turn('HighArm.R', -2.6 * k - 0.9 * b, 0, -0.35);
      arms(p, 'Middle', 2.2 * k + 0.8 * b, 0.4);
      arms(p, 'Low', 0, 0.5);
    },
  };
  const SAT = {
    1: [4, (p, t) => { const k = ramp(t, 0.5, 1) * (1 - ramp(t, 2, 2.6)); p.turn('Chest', -0.12), p.turn('Head', 0.35 * k, 0.4 * k), p.turn('HighArm.R', -1.6 * k, 0, -0.5 * k), p.turn('HighFore.R', -1.0 * k); }],
    2: [3, (p, t) => { const s = Math.max(0, Math.sin((TAU * t) / 0.75)) ** 2 * 0.16; p.turn('Spine', 0.18 + s * 0.4), p.turn('Head', 0.5 + s), p.turn('HighArm.L', -0.75, 0, -0.45), p.turn('HighFore.L', -1.25), arms(p, 'Low', 0.25, -0.25, 0.3); }],
    4: [4, (p, t) => { const k = Math.max(0, Math.sin((TAU * t) / 2)); p.turn('Head', 0.3, 0, 0.28 * Math.sin((TAU * t) / 4)), p.turn('HighArm.R', -0.6 - 0.5 * k, 0, 0.25 - 0.9 * k), p.turn('HighFore.R', -0.7), p.turn('HighArm.L', -0.65, 0, -0.25), p.turn('HighFore.L', -0.6); }],
    8: [1.2, (p, t) => { const k = 0.5 + 0.5 * Math.cos((TAU * t) / 0.6); p.lift('Hips', 0.06 * (1 - k)), p.turn('Head', -0.1, 0, 0.2 * Math.sin((TAU * t) / 1.2)), arms(p, 'High', 1.15, 0.45 * k - 0.35, 0.35), arms(p, 'Low', 0.7, 0.4 * k - 0.2, 0.3); }],
    16: [2.4, (p, t) => { const a = (TAU * t) / 2.4; p.turn('Chest', -0.05, 0.2 * Math.sin(a), 0.16 * Math.sin(a)), p.turn('Head', -0.05, 0.3, 0.15 * Math.sin(a)), p.turn('HighArm.L', -0.55, 0, 1.0 + 0.15 * Math.sin(a)), p.turn('HighArm.R', -1.0, 0, -0.15), p.turn('HighFore.R', -0.6, 0.7), p.turn('Foot.R', 0.3 * Math.max(0, Math.sin(3 * a))); }],
    32: [3, (p, t) => { const k = 0.5 - 0.5 * Math.cos((TAU * t) / 3); p.lift('Hips', 0.2 * k), held(p, 1.5 + 0.2 * k, 1.15), p.turn('Head', -0.35 * k), legs(p, 'L', 0.3 * k, -0.3 * k), legs(p, 'R', 0.2 * k, -0.2 * k); }],
  };
  const out = {};
  for (const fit of COSTUMES) {
    const { beat } = STEPS[fit];
    out['Go' + fit] = { from: 'Idle', fresh: true, len: beat, pose: (p, t) => GO[fit](p, t / beat) };
    out['Hit' + fit] = { from: 'Idle', fresh: true, len: 1, pose: HIT[fit] };
    out['Sat' + fit] = { from: 'Idle', fresh: true, len: SAT[fit][0], pose: (p, t) => (sit(p, t), SAT[fit][1](p, t)) };
  }
  return out;
}

const NAMES = COSTUMES.flatMap((fit) => ['go' + fit, 'hit' + fit, 'sat' + fit]);
// Get one more of them ready, if there's any left to (church.js, every frame: all at once, and it'd stick). bake(name)
export function warmUp(kinds, bake) {
  const [a, b] = [kinds[INTERN]?.cast, kinds[DRESSED]?.cast];
  const next = a && b && NAMES.find((n) => !b.clips[n]);
  if (next) a.clips[next] = b.clips[next] = bake(b.crowd.a, next[0].toUpperCase() + next.slice(1));
}
// Which of them d ought to be doing, how fast, and does it go round again: or null (it's falling, or it's been hit: as any other Intern)
export function moveOf(d, fit, clips) {
  const swung = d.clip === 'hit' + fit;
  const what = d.state === WINDING || (d.state === RECOVERING && swung && d.ct < 1) ? 'hit' : [SHAMBLING, CHASING, RECOVERING].includes(d.state) ? 'go' : '';
  if (!what || !clips[what + fit]) return null;
  const pace = Math.abs(d.gs ?? 0) / STEPS[fit].run;
  // (stood waiting for a turn at you, it carries on dancing, slower)
  return { clip: what + fit, rate: what === 'hit' ? 1 : [16, 8, 32, 2].includes(fit) ? 1 : Math.max(0.35, Math.min(1.7, pace)), loop: what === 'go' };
}
