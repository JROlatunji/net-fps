// Through one of the wrong portals, on level 3's jumps: you fall the whole way down the inside of a tall module of the station, past the crew being slaughtered on every deck of it. There's
// nowhere to land. At the bottom there's another portal, and it spits you out on to the platform you started from, with ten of the cult coming up over the edge of it (all the Groom's,
// Dec 27; the sizes and the timing are Claude's, NOT approved). The rules of it: no three.js. plungeview.js is what you see.
import { leaps } from './leaps.js';

// The module: a round shaft, off by itself where nobody could see it. y1: where you come in, y0: the portal at the bottom
export const SHAFT = { x: 230, z: 240, r: 6.5, y1: 40, y0: -90 };
const [G, FASTEST, START] = [9, 17, 3]; // m/s/s, m/s
const STEER = [5, 9]; // m/s across, and how quickly you get to it
export const COME = 10; // of the cult, waiting for you
// How the one at the bottom throws you out of where you went in, so you land in the middle of the platform: the lower six, and the upper six. (m/s: out, and up. test-leaps.mjs lands all of them)
const TOSS = [[27, 7], [29, 3.5]];

export const inShaft = (x, y, z) => Math.hypot(x - SHAFT.x, z - SHAFT.z) < SHAFT.r + 1 && y < SHAFT.y1 + 4 && y > SHAFT.y0 - 4;

export function plunge(m, n = 0) {
  const a = n * 2.4; // (not all on top of each other)
  return { ...m, x: SHAFT.x + 1.5 * Math.cos(a), y: SHAFT.y1, z: SHAFT.z + 1.5 * Math.sin(a), vx: 0, vy: -START, vz: 0, g: 0, pl: 1, ri: 0, ju: 1, fu: 0, bu: 0, fl: 0, lo: 0, gr: 0, ad: 0, sx: 0, sz: 0, sk: 0, wh: 0, po: -1 };
}

// One step of falling (leapsrun.js stepLeap, so your own machine works it out too). You can steer, and that's all you can do
export function stepPlunge(state, input) {
  const { dt } = input;
  const [sin, cos] = [Math.sin(input.yaw), Math.cos(input.yaw)];
  let [x, z] = [-sin * input.f + cos * input.s, -cos * input.f - sin * input.s];
  const l = Math.hypot(x, z);
  if (l > 1) (x /= l), (z /= l);
  const k = 1 - Math.exp((-STEER[1] / STEER[0]) * dt);
  let vx = state.vx + (x * STEER[0] - state.vx) * k;
  let vz = state.vz + (z * STEER[0] - state.vz) * k;
  const vy = Math.max(-FASTEST, state.vy - G * dt);
  let [px, pz] = [state.x + vx * dt - SHAFT.x, state.z + vz * dt - SHAFT.z];
  const far = Math.hypot(px, pz);
  const most = SHAFT.r - 1.1;
  if (far > most) (px *= most / far), (pz *= most / far), (vx *= 0.5), (vz *= 0.5);
  return { ...state, x: SHAFT.x + px, y: Math.max(SHAFT.y0, state.y + vy * dt), z: SHAFT.z + pz, vx, vy, vz, g: 0, yaw: input.yaw, pitch: input.pitch, T: (state.T ?? 0) + dt, wh: 0, po: -1, jh: input.jump ? 1 : 0 };
}

// And out at the top again, by the way you went in. po: which portal that was
export function spat(m, po) {
  const { c, n } = leaps().PORTAL[po];
  const [out, up] = TOSS[po < 6 ? 0 : 1];
  return { ...m, x: c[0], y: c[1] + 0.3, z: c[2], vx: n[0] * out, vy: up, vz: n[1] * out, g: 0, pl: 0, ju: 1, fu: 0, gr: 0, yaw: Math.atan2(n[0], n[1]), pitch: 0 }; // (backwards, looking at where you came from)
}
