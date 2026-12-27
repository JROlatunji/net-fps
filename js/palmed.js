// Through another of the wrong portals, on level 3's jumps: you're stood on the palm of Ghrill's hand, and she's impossibly large. Her head comes down to you while she says something to you,
// till there's nothing but her eye; and the whole of it goes to pieces, and you're back on the platform with the Choir all round it (all the Groom's, Dec 27; the sizes, the timing and her
// words are Claude's, NOT approved). The rules of it: no three.js. palmedview.js is what you see.
import { lineTime } from './grace.js';

export const PALM = { x: 230, y: -20, z: 400, r: 4.4 }; // off by itself, where nobody could see it. She's off along z
export const SPEAKS = 1; // s, till she does
export const WORDS = ['w_palm1', 'w_palm2', 'w_palm3', 'w_palm4', 'w_palm5'];
export const CHOIR_COME = (n) => Math.min(14, 3 + 2 * n); // how many of the Choir, for n of you
const [WALK, G, HOP] = [4.5, 14, 4.6]; // (no jets, and no getting off it)
const BACK = [148.5, -54.2, 45]; // the middle of the platform

export const onPalm = (x, y, z) => Math.hypot(x - PALM.x, z - PALM.z) < PALM.r + 2 && y > PALM.y - 2 && y < PALM.y + 8;

// pt: s you've been there; pe: s till it goes
export function palmed(m, id, n = 0) {
  return { ...m, x: PALM.x + 0.7 * Math.sin(n * 2.4), y: PALM.y, z: PALM.z - 2.6 + 0.7 * (Math.cos(n * 2.4) - 1), vx: 0, vy: 0, vz: 0, g: 1, yaw: Math.PI, pitch: 0.3, pm: 1, pt: 0, pe: Math.round((SPEAKS + lineTime(id)) * 10) / 10, ri: 0, ju: 0, fu: 0, bu: 0, fl: 0, lo: 0, gr: 0, ad: 0, sx: 0, sz: 0, sk: 0, wh: 0, po: -1 };
}

// One step of it (leapsrun.js stepLeap, so your own machine works it out too)
export function stepPalmed(state, input) {
  const { dt } = input;
  const [sin, cos] = [Math.sin(input.yaw), Math.cos(input.yaw)];
  let [x, z] = [-sin * input.f + cos * input.s, -cos * input.f - sin * input.s];
  const l = Math.hypot(x, z);
  if (l > 1) (x /= l), (z /= l);
  const k = 1 - Math.exp(-10 * dt);
  const vx = state.vx + (x * WALK - state.vx) * k;
  const vz = state.vz + (z * WALK - state.vz) * k;
  let vy = state.g && input.jump && !state.jh ? HOP : state.g ? 0 : state.vy - G * dt;
  let y = state.y + vy * dt;
  const g = y <= PALM.y ? 1 : 0;
  if (g) (y = PALM.y), (vy = 0);
  let [px, pz] = [state.x + vx * dt - PALM.x, state.z + vz * dt - PALM.z];
  const far = Math.hypot(px, pz);
  if (far > PALM.r) (px *= PALM.r / far), (pz *= PALM.r / far);
  return { ...state, x: PALM.x + px, y, z: PALM.z + pz, vx, vy, vz, g, yaw: input.yaw, pitch: input.pitch, T: (state.T ?? 0) + dt, pt: state.pt + dt, wh: 0, po: -1, jh: input.jump ? 1 : 0 };
}
export const BURST = BACK;
