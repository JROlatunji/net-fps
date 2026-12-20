// Host assigns seats. Guests only send movement and the usual Use input.
export const TABLES = ['Tomato Sauce', 'Mustard', 'Relish', 'Onion'];
export const COLORS = ['#ff7165', '#ffd34c', '#83e398', '#cd99ff'];
export const RUGS = [-5.6, -3.2, -0.8, 1.6];
export const CAPACITY = 16;
export const tierCount = (hp) => Math.ceil((hp * 7) / 1000);
export const roles = {
  manager: 'Tank',
  photo: 'Damage',
  crasher: 'Damage',
  groom: 'Damage',
  bestman: 'Support',
  caterer: 'Support',
  dj: 'Control',
};
export const jobs = [
  ['⚡ Basement breaker', [-17.4, -3.2, -3], 14],
  ['⚔ Market roof • defeat the Bruiser', [-93, 5, -39], 0],
  ['▼ Call the lift', [-156.5, -6, -71.4], 5],
  ['▶ Drive the train', [-192.7, -6, -79.7], 3],
  ['⚙ Restart engines', [373, -3.2, 0], 7],
  ['♪ Sound the horn', [400, 3.6, 0], 4],
  ['▲ North stair • shove', [400, 4, 276], 4],
  ['▲ South stair • shove', [400, 4, 304], 4],
];
export function seat(w) {
  const people = [...w.players.values()];
  const n = Math.max(1, Math.ceil(people.length / 4));
  const count = Array(n).fill(0);
  const choose = w.dir.stage === 'start' && w.dir.t < 30;
  const groom = people.find((p) => p.c.groom);
  if (groom) groom.choice = 0;
  for (const p of people) {
    if (choose && p !== groom && Math.abs(p.m.z - 51.6) < 1) {
      const i = RUGS.findIndex((x) => Math.abs(p.m.x - x) < 1);
      if (i >= 0 && i < n && people.filter((q) => q !== p && q.choice === i).length < 4) p.choice = i;
    }
  }
  // Keep existing seats after departure. Late guests take the smallest table.
  const first = (p) => (p === groom ? 0 : p.choice != null ? 1 : 2);
  people.sort((a, b) => first(a) - first(b));
  for (const p of people) {
    const pref = p === groom ? 0 : choose ? p.choice : p.squad;
    if (count[pref] < 4) {
      p.squad = pref;
      count[pref]++;
    } else p.squad = null;
  }
  for (const p of people)
    if (p.squad == null) {
      p.squad = count.indexOf(Math.min(...count));
      count[p.squad]++;
    }
  w.tables = count;
  w.groom = groom?.id;
  w.reserved = count.map((_, i) => people.filter((p) => p.choice === i).length);
}
export function assignment(d, id) {
  const q = d.seats?.[id] ?? 0;
  // A lone surviving squad can inherit both staircases.
  const task = d.tasks?.find((a) => a.q === q && a.p < 1) ?? d.tasks?.find((a) => a.q === q);
  const goal =
    task && task.p < 1 ? task.at : d.cart && (d.tasks?.length || d.returning) ? d.cart.slice(0, 3).map((x) => x / 100) : d.goal;
  return { q, task, goal };
}
