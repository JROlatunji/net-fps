// Rats hanging on people (three.js's side of ratrun.js hang): drawn on whoever they've got hold of, wherever that's drawn, rather than where the
// host last said, or they'd trail along behind. And if it's you, round the edges of what you can see.

import { ON } from './ratrun.js';

// [right, up, back] of them, how far it's leaning in to them, and which way round it is. Left, right, on their back, round their legs
const THEM = [[-0.33, 0.62, 0.02, Math.PI * 0.5], [0.33, 0.7, 0, -Math.PI * 0.5], [0.02, 0.86, 0.3, 0], [0.06, 0.12, -0.36, Math.PI]];
const LYING = [[-0.36, 0.12, 0.2, Math.PI * 0.5], [0.36, 0.1, 0.5, -Math.PI * 0.5], [0, 0.34, 0.75, 0], [0.1, 0.3, 0.05, Math.PI]]; // (they're on their back, their head behind them)
const YOU = [[-0.6, 1.02, -0.5, Math.PI * 0.7], [0.62, 0.95, -0.52, -Math.PI * 0.7], [-0.42, 1.62, -0.52, Math.PI * 0.8], [0.4, 0.3, -0.95, Math.PI]];
export const SIZE = { them: 0.74, you: 0.6 };
export const DIM = [0.3, 0.3, 0.3]; // (yours: they're right up against what's glowing in your hands)

// d: the rat, as it's drawn (Game.dogs). True if it's on somebody
export function hangOn(game, d) {
  if (!(d.cling >= ON)) return (d.on = false);
  const me = game.obs ? null : game.net?.myId;
  const ids = [...new Set([...game.remote.keys(), ...(me ? [me] : [])])].sort(); // (you're in both while you're watching: downcam.js)
  const id = ids[(d.cling - ON) >> 2];
  const mine = id === me && !game.obs && !game.watch;
  const av = game.remote.get(id);
  if (!mine && !av) return (d.on = false);
  const at = mine ? game.pos : av.group.position;
  const yaw = mine ? game.yaw : av.group.rotation.y;
  const [r, up, back, turn] = (mine ? YOU : av.down > 0.5 ? LYING : THEM)[(d.cling - ON) & 3];
  const low = mine ? -1.1 * (game.downT ?? 0) : 0;
  const shake = Math.sin(game.time * 17 + d.cling * 2) * 0.02;
  d.x = at.x + Math.cos(yaw) * (r + shake) + Math.sin(yaw) * back;
  d.z = at.z - Math.sin(yaw) * (r + shake) + Math.cos(yaw) * back;
  d.y = at.y + Math.max(-0.2, up + low) + shake;
  d.yaw = yaw + turn;
  d.on = mine ? 'you' : 'them';
  return true;
}
