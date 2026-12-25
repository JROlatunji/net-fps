// Co-op is one team: everyone works the same objective and any player can do
// a detour. (Squads are out for now; see DESIGN.md, "Squads, later".)
export const TEAM_COLOR = '#ff7165';
export const CAPACITY = 16;
export const tierCount = (hp) => Math.ceil((hp * 7) / 1000);
export const roles = {
  maid: 'Support', flower: 'Support', ring: 'Stealth', bartender: 'Brawler', ex: 'Control',
  manager: 'Tank',
  photo: 'Damage',
  crasher: 'Damage',
  groom: 'Damage',
  bestman: 'Damage',
  caterer: 'Damage',
  dj: 'Control',
  mother: 'Brawler',
};
// The detours that stop the cake: [call-out, where, seconds of holding Use]
export const jobs = [
  null, // (the basement breaker's place: it's gone, and the rest keep their numbers)
  ['⚔ Market roof • defeat the Bruiser', [-93, 5, -39], 0],
  ['▼ Call the lift', [-156.5, -6, -71.4], 5],
  ['▶ Drive the train', [-192.7, -6, -79.7], 3],
  ['⚙ Restart engines', [373, -3.2, 0], 7],
  ['♪ Sound the horn', [400, 3.6, 0], 4],
  ['▲ North stair • shove', [400, 4, 276], 4],
];
// The detour under way (if any) and where the marker points
export function assignment(d) {
  const task = d.tasks?.find((a) => a.p < 1) ?? d.tasks?.[0];
  const goal =
    task && task.p < 1 ? task.at : d.cart && (d.tasks?.length || d.returning) ? d.cart.slice(0, 3).map((x) => x / 100) : d.goal;
  return { task, goal };
}

// No two people under one name (the Groom, Dec 22): the second Best Man is
// "Best Man 2". `taken`: the names the others have
export function uniqueName(name, taken) {
  const used = new Set([...taken].map((n) => String(n).toLowerCase()));
  let free = name;
  for (let n = 2; used.has(free.toLowerCase()); n++) free = `${name.slice(0, 21)} ${n}`;
  return free;
}
