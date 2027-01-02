// Who's in which dinotank (the Groom, Jan 2: there are more of you than there are seats in Bridezilla, so you each run up to a tank and jump in). Everybody's always got a seat of their own
// kept for them, so that it can start whenever the host likes; getting into a tank swaps it for whoever's kept that one, unless they're in it already.
// room: { pilots, occupied, aboard, spots } (brawl-room.js, or hangar.js on your own)
import { ROOM } from './proving.js';

const bit = (n) => 1 << n;
export const isSeat = (n) => Number.isInteger(n) && n >= 0 && n < 8;

// Gives the seat they've got now: `to` if they got in
export function berth(room, from, to) {
  if (!isSeat(from) || !isSeat(to) || !(room.occupied & bit(from)) || room.aboard & bit(from)) return from;
  if (from !== to) {
    if (room.aboard & bit(to)) return from;
    for (const list of [room.pilots, room.spots]) [list[from], list[to]] = [list[to] ?? null, list[from] ?? null];
    if (!(room.occupied & bit(to))) room.occupied = (room.occupied & ~bit(from)) | bit(to);
  }
  room.aboard |= bit(to);
  return to;
}
export function unberth(room, seat) {
  if (isSeat(seat)) room.aboard &= ~bit(seat);
}
// Where somebody says they are: [x, z, which way, how fast, how high], or nothing if it's nonsense
export function spot(at) {
  if (!Array.isArray(at) || at.length !== 5 || !at.every(Number.isFinite)) return null;
  const in_ = (v, a, b) => Math.max(a, Math.min(b, v));
  return [in_(at[0], ROOM.x0, ROOM.x1), in_(at[1], ROOM.z0, ROOM.z1), in_(at[2], -1e4, 1e4), in_(at[3], 0, 20), in_(at[4], -5, ROOM.high)];
}
// And where their tank is: [x, y, z, which way it's lying (four), how fast, its steering, its guns (round, up), what they're pressing: 1 fire, 2 the handbrake, 4 a roar]
export function ride(at) {
  if (!Array.isArray(at) || at.length !== 12 || !at.every(Number.isFinite)) return null;
  const in_ = (v, a, b) => Math.max(a, Math.min(b, v)), q = Math.hypot(...at.slice(3, 7));
  if (q < 0.5) return null;
  return [in_(at[0], ROOM.x0, ROOM.x1), in_(at[1], -5, ROOM.high), in_(at[2], ROOM.z0, ROOM.z1), ...at.slice(3, 7).map((v) => v / q), in_(at[7], -60, 60), in_(at[8], -2, 2), in_(at[9], -4, 4), in_(at[10], -2, 2), at[11] & 7];
}
