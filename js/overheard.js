// What Grace says about the bubbles in level 3's last fight, and about what Vurst does with them (the Groom, Dec 31: “There is an animation and grace commentary about Vurst eating a bubble and becoming shielded”; and “it's confusing as
// to what anyone is supposed to do”). The words are grace.js gulp1 to gulp6, and they're Claude's, NOT approved. Each only the first couple of goes: after that you know. No three.js.
export function once(world, V, id) {
  const o = (world.dir.said5 ??= {});
  if ((o[id] ?? 0) >= 2 || (V.saidT ?? 0) > world.time) return false;
  (o[id] = (o[id] ?? 0) + 1), (V.saidT = world.time + 2.2);
  world.events.push({ k: 'say', id, cut: 1 });
  return true;
}
