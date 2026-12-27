// Through the last of the wrong portals, on level 3's jumps: you're falling through ethereal space, with the cult's hotdogs spinning all round you, closing in till they're one tight circle;
// and it spits you out over the platform, with ten Franks coming down with you (all the Groom's, Dec 27; the sizes and the timing are Claude's, NOT approved). The rules of it: no three.js.
// ringedview.js is what you see.
export const VOID = { x: 230, y: 0, z: 600 }; // off by itself, where nobody could see it
export const LASTS = 7.5; // s
export const FRANKS = 10;
export const DROP = 11; // m over the platform you come out
const OUT = [148.5, -54.2, 46]; // the middle of it
const DRIFT = 1.6; // m/s, that you can move about in there. (What's going past is only what you see: ringedview.js)
const ROOM = 1.2; // m

// how near they are, 1 to 0: slowly, and then all at once
export const closing = (t) => { const k = Math.max(0, Math.min(1, t / LASTS)); return 1 - (0.55 * k + 0.45 * k ** 5); };
export const inVoid = (x, y, z) => Math.hypot(x - VOID.x, z - VOID.z) < 4 && Math.abs(y - VOID.y) < 6;

export const ringed = (m) => ({ ...m, ...VOID, vx: 0, vy: 0, vz: 0, g: 0, vd: 1, vt: 0, ri: 0, ju: 1, fu: 0, bu: 0, fl: 0, lo: 0, gr: 0, ad: 0, sx: 0, sz: 0, sk: 0, wh: 0, po: -1 });

// One step of it (leapsrun.js stepLeap, so your own machine works it out too)
export function stepRinged(state, input) {
  const { dt } = input;
  const [sin, cos] = [Math.sin(input.yaw), Math.cos(input.yaw)];
  let [x, z] = [-sin * input.f + cos * input.s, -cos * input.f - sin * input.s];
  const l = Math.hypot(x, z);
  if (l > 1) (x /= l), (z /= l);
  const k = 1 - Math.exp(-3 * dt);
  const vx = state.vx + (x * DRIFT - state.vx) * k;
  const vz = state.vz + (z * DRIFT - state.vz) * k;
  const vt = state.vt + dt;
  let [px, pz] = [state.x + vx * dt - VOID.x, state.z + vz * dt - VOID.z];
  const [far, most] = [Math.hypot(px, pz), ROOM * closing(vt)]; // (less and less room)
  if (far > most) (px *= most / far), (pz *= most / far);
  return { ...state, x: VOID.x + px, y: VOID.y, z: VOID.z + pz, vx, vy: 0, vz, g: 0, yaw: input.yaw, pitch: input.pitch, T: (state.T ?? 0) + dt, vt, wh: 0, po: -1, jh: input.jump ? 1 : 0 };
}

export const dropped = (m, n = 0) => ({ ...m, x: OUT[0] + 0.8 * Math.sin(n * 2.4), y: OUT[1] + DROP, z: OUT[2] + 0.8 * Math.sin(n * 1.7), vx: 0, vy: -3, vz: 0, g: 0, vd: 0, ju: 1, fu: 0, gr: 0, yaw: Math.PI });
