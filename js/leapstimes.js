// How long each of you took over level 3's jumps, and how many times you fell, for the board in the room at the bottom (the Groom, Jan 1). The host's side, no three.js: leapsboard.js draws it.
// Your time's from being let out of the airlock (or from when you joined, if that was later) till you're first in the room. A fall is every time the magnet's had to have you back.
const MOST = 8; // of you on it (his)
const tenth = (v) => Math.round(v * 10) / 10;

// Every tick, once you've been let out. t: the level's clock; there(p): are they in the room
export function stepTimes(t, all, there) {
  for (const p of all) {
    const L = p.lv;
    L.from ??= t;
    if (L.took === undefined && p.m.g && there(p)) L.took = t - L.from;
  }
}

// [id, s it took (or, under 0, when they set off: they're still at it), falls], best first; then whoever's still out there, furthest on first. Only once there's somebody in there to read it
export function packTimes(all) {
  const on = all.filter((p) => p.lv?.from !== undefined);
  if (!on.some((p) => p.lv.took !== undefined)) return {};
  const at = ({ lv }) => lv.took ?? 1e6 - lv.rail;
  return { tb: on.sort((a, b) => at(a) - at(b) || a.lv.falls - b.lv.falls).slice(0, MOST).map(({ id, lv }) => [id, lv.took === undefined ? -Math.max(0.1, tenth(lv.from)) : tenth(lv.took), lv.falls]) };
}

// Who did it quickest: they've got the magnet after that, if Jamal isn't here (his, Jan 1; ambushview.js). Anybody real before any bot
export function quickest(world) {
  const all = [...world.players.values()].filter((p) => p.lv?.took !== undefined).sort((a, b) => Boolean(a.bot) - Boolean(b.bot) || a.lv.took - b.lv.took);
  return all[0]?.id;
}
// And who's got it: Jamal; or whoever that was; or if they've gone, the first of you there is
export const carrier = (world) => [world.groom, world.dir.lead].find((id) => world.players.has(id)) ?? ([...world.players.values()].find((p) => !p.bot) ?? [...world.players.values()][0])?.id;
