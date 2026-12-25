// Down for a couple of seconds, with somebody still up: until you're back, your screen's the TV's camera (game.js observe),
// whether or not there's a TV. It's each screen's own: it needn't be on the same person as the TV is, or as anybody else's.
// With nobody else up (or nobody else at all) you stay where you fell: it's back to the checkpoint in a moment.

import * as THREE from 'three';

export const DOWN_FOR = 2; // s on the floor first (his)

// What the camera keeps: who it's on, since when, and from where
export const newShot = () => ({ id: null, a: 0, goal: 0, slope: 0.4, slopeGoal: 0.4, dist: 5, shot: 0, think: 0, at: new THREE.Vector3(), head: new THREE.Vector3(), cutAt: 0, ahead: new THREE.Vector3(), heat: new Map(), seen: new Map() });

// Each frame, before anything's drawn: is it on? (game.watch: its shot, with pos and yaw, where it's heard from)
// now: s, by the real clock (a slow phone's frames are cut short, and it'd be longer than it says)
export function updateDownCam(game, view, now) {
  const me = game.net.myId;
  const down = !game.obs && !game.explore && Boolean(view[me] && view[`c:${me}`]?.down);
  game.downAt = down ? game.downAt ?? now : undefined;
  const others = down ? Object.keys(view).filter((id) => id.startsWith('c:') && id !== `c:${me}` && view[id.slice(2)]) : [];
  // (once it's on, it stays on whatever happens to them. But the bride having you again is a scene of its own: game.again)
  const on = others.length > 0 && !game.again && (Boolean(game.watch) || (now - game.downAt >= DOWN_FOR && others.some((id) => !view[id].down)));
  if (on === Boolean(game.watch)) return;
  if (on) game.watch = Object.assign(newShot(), { pos: game.pos.clone(), yaw: game.yaw });
  else return stopDownCam(game, game.downAt);
  document.body.classList.add('watching');
}

// Back to your own eyes
export function stopDownCam(game, downAt) {
  if (game.watch && game.cam) {
    game.cam.fovSet = 0; // (syncCamera puts your own view back)
    game.cam.punch = 0;
  }
  game.watch = null;
  game.downAt = downAt;
  document.body.classList.remove('watching');
}

// Do something as the TV would, from where the camera is: what's drawn only for you isn't, and it's heard from there.
// (your own place and the way you face are left alone: they're what you get up with)
export function fromDownCam(game, run) {
  const w = game.watch;
  if (!w) return run();
  const { obs, pos, yaw } = game;
  Object.assign(game, { obs: w, pos: w.pos, yaw: w.yaw });
  try {
    return run();
  } finally {
    w.yaw = game.yaw;
    Object.assign(game, { obs, pos, yaw });
  }
}
