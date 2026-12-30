// Walking into the wedding's bar (level 2; the Groom, Dec 30: a short scene, sweeping across the room, to linger on the bars on the door). Dr Quench has his say
// over the sweep, and Grace works out what to do about the bars while you're looking at them. The first time only, not after a wipe.
// The top half's rules, with no three.js (chem.js runs it: c.show, s into it); the camera's at the bottom, for game.js.

import { CHEM, GLASS, UP } from './level2.js';

export const SHOW = { sweep: 5.4, end: 11.5, most: 20 }; // s: it's got to the bars; it's over, if they've finished talking; and over whatever happens
export const SAID = ['chem1', 'chem4'];

export const showing = (w) => w.dir?.stage === 'chem' && w.dir.c?.show !== undefined;

// Every tick of it. True while it's on
export function stepShow(w, c, dt, { tell, talking }) {
  if (c.show === undefined) return false;
  c.show += dt;
  if (c.show > 0.5) for (const id of SAID) tell(w, id);
  if (c.show > SHOW.most || (c.show > SHOW.end && !talking(w))) c.show = undefined;
  return c.show !== undefined;
}

// [s, camera, looking at, how wide]. Past the bottles over the bar, down the room, and up to the door
const Z = CHEM.benches[0][2];
const D = [CHEM.door, UP + 1, CHEM.z0];
const SHOTS = [
  [0, [10.4, UP + 2.62, Z + 1.75], [8.4, UP + 2.5, Z], 58],
  [2.3, [5, UP + 2.55, Z + 1.9], [3.6, UP + 2.35, Z - 0.6], 60],
  [3.3, [2, UP + 2.1, Z - 2.4], [7, UP + 1.6, Z - 15], 64],
  [SHOW.sweep, [D[0] - 1.6, UP + 1.6, D[2] + 7.4], D, 56],
  [SHOW.end, [D[0], UP + 1.45, D[2] + 5.7], D, 50],
];
const mix = (a, b, k) => a + (b - a) * k;
// Through all of them without stopping: a curve through the four round about
const curve = (p, a, b, q, k) => 0.5 * (2 * a + (b - p) * k + (2 * p - 5 * a + 4 * b - q) * k * k + (3 * a - p - 3 * b + q) * k ** 3);

export function filmAt(T) {
  const last = SHOTS.length - 2;
  let n = 0;
  while (n < last && T >= SHOTS[n + 1][0]) n++;
  const [a, b] = [SHOTS[n], SHOTS[n + 1]];
  const k = Math.max(0, Math.min(1, (T - a[0]) / (b[0] - a[0])));
  // (once it's there, it creeps in on them; it doesn't swing past)
  if (n === last) {
    const e = 1 - (1 - k) ** 2;
    return [1, 2].map((i) => a[i].map((v, j) => mix(v, b[i][j], e))).concat(mix(a[3], b[3], e));
  }
  const p = SHOTS[Math.max(0, n - 1)];
  const q = n + 1 === last ? b : SHOTS[n + 2];
  return [1, 2].map((i) => a[i].map((v, j) => curve(p[i][j], v, b[i][j], q[i][j], k))).concat(mix(a[3], b[3], k));
}

// Your screen, or the TV's (game.js cutCamera): true while it's got the camera
export function filmBar(game, d, dt) {
  const T = d?.st === 'chem' ? d.cm?.sh : undefined;
  if (T === undefined) return void (game.barT = undefined);
  // (its own clock, kept near the host's: snapshots come in steps)
  game.barT = game.barT === undefined || Math.abs(game.barT - T) > 0.35 ? T : game.barT + dt;
  game.hud.setCinematic(true);
  document.body.classList.add('filming');
  game.weapon.visible = false;
  game.cutT = game.barT;
  game.cutOut = undefined;
  const cam = game.camera;
  const [at, to, wide] = filmAt(game.barT);
  cam.position.set(...at);
  cam.lookAt(...to);
  // (a phone held upright: far enough round to see all of them)
  const fov = Math.min(100, cam.aspect < 1.2 ? wide * 1.35 : wide);
  if (Math.abs(cam.fov - fov) > 0.05) (cam.fov = fov), cam.updateProjectionMatrix();
  game.filmed = true;
  game.cutPos = cam.position.clone();
  game.cutQuat = cam.quaternion.clone();
  return true;
}
