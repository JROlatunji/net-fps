// The TV, when the magnet pulls back whoever it's filming on level 3 (hauled.js). It doesn't chase them: it's a blur, and half of it's through the station. It's out there next to them as it
// gets hold of them, and watches them go; then it's at their checkpoint as they come in, and stays a moment. Both shots are Claude's, NOT approved.
import * as THREE from 'three';
import { along } from './hauled.js';

const STAY = 0.7; // s, after
const SWAP = 0.68; // how much of the time's gone when it cuts to the checkpoint
const SHORT = 12; // m: nearer than that it's all from there
const BACK = [5.5, 4.2, 3]; // m from them, if there's room
const TALL = 1.1; // m up them that it looks
const _p = new THREE.Vector3();
const _q = new THREE.Vector3();

// now: who it's on (game.js observe); room: tvroom.js. True: it's got the camera
export function haulShot(game, now, room, dt) {
  const { obs: o, camera } = game;
  if (!o) return false;
  const haul = game.remote.get(now.id)?.haul;
  if (haul && o.pull?.haul !== haul) o.pull = { haul, id: now.id, left: STAY, there: undefined };
  const P = o.pull;
  if (!P) return false;
  if (P.id !== now.id || (!haul && (P.left -= dt) <= 0)) return (o.pull = null), false;
  const h = P.haul;
  const there = !haul || h.t / h.s > SWAP || h.from.distanceTo(h.to) < SHORT;
  if (there !== P.there) (P.there = there), (P.eye = place(h, there, room)), (P.look = null);
  // (nearly there, it waits for them; else it's on them)
  _p.copy(now.p).setY(now.p.y + TALL);
  if (there) {
    _q.copy(h.to).setY(h.to.y + TALL);
    if (_p.distanceTo(_q) > 2) _p.sub(_q).setLength(2).add(_q);
  }
  P.look ? P.look.lerp(_p, 1 - Math.exp(-(there ? 10 : 18) * dt)) : (P.look = _p.clone());
  camera.position.copy(P.eye);
  camera.lookAt(P.look);
  o.eye = P.eye; // (and a cut, after: observe)
  game.pos.copy(P.look), (game.yaw = Math.atan2(P.eye.x - P.look.x, P.eye.z - P.look.z));
  return true;
}

// Where from: somewhere with room for it, that sees as much as it can of that part of the way
function place(h, there, { rollTo, clearLine }) {
  const at = (there ? h.to : h.from).clone();
  at.y += TALL;
  const way = Math.atan2(h.to.x - h.from.x, h.to.z - h.from.z);
  const parts = there ? [0.93, 0.97, 1, 1, 1] : [0, 0.2, 0.35, 0.5, SWAP];
  let [most, eye] = [-Infinity, at.clone().setY(at.y + 3)];
  for (let i = 0; i < 16; i++) for (const slope of there ? [0.12, 0.4] : [0.05, -0.25, 0.4]) {
    const a = (i / 16) * Math.PI * 2;
    const l = Math.hypot(1, slope);
    const go = (r) => new THREE.Vector3(at.x + (Math.sin(a) / l) * r, at.y + (slope / l) * r, at.z + (Math.cos(a) / l) * r);
    const end = go(BACK[0]);
    const room = rollTo(at.x, at.y, at.z, end.x, end.y, end.z, 0.3);
    const spot = go(BACK.find((r) => r <= room) ?? room);
    let sees = 0;
    for (const k of parts) if (_p.copy(h.from).lerp(h.to, along(k)) && clearLine(spot.x, spot.y, spot.z, _p.x, _p.y + TALL, _p.z)) sees++;
    // (from the side, more than from behind them or in front)
    const score = 2 * sees + Math.min(BACK[0], room) + Math.abs(Math.sin(a - way));
    if (score > most) (most = score), (eye = spot);
  }
  return eye;
}
