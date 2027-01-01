// What Grace says about the bubbles in level 3's last fight, and about what Vurst does with them (the Groom, Dec 31: “There is an animation and grace commentary about Vurst eating a bubble and becoming shielded”; and “it's confusing as
// to what anyone is supposed to do”). The words are grace.js gulp1 to gulp6, and they're Claude's, NOT approved. Each only the first couple of goes: after that you know. No three.js.
export function once(world, V, id) {
  const o = (world.dir.said5 ??= {});
  if ((o[id] ?? 0) >= 2 || (V.saidT ?? 0) > world.time) return false;
  (o[id] = (o[id] ?? 0) + 1), (V.saidT = world.time + 2.2);
  world.events.push({ k: 'say', id, cut: 1 });
  return true;
}
// Leave off being hurt for 4 s and it all comes back (decks.js): so she says so (the Groom, Jan 2: “Comments from Grace about regenerating health now, after a brief respite”). Once when somebody's nearly done for, and again when it's
// coming back to them; of anybody real, if there is anybody, and not over the top of anything else that's just been said
export function breathing(world, V) {
  const all = [...world.players.values()].filter((p) => !p.c.down), real = all.filter((p) => !p.bot);
  for (const p of real.length ? real : all) {
    const k = p.c.hp / p.c.maxHp;
    if (k < 0.4) { p.gasp = 1; if (!V.gasped && V.legT > 3 && once(world, V, 'breath1')) V.gasped = 1; }
    else if (p.gasp && world.time >= p.c.recoverAt && k > 0.55) { p.gasp = 0; if (!V.better && once(world, V, 'breath2')) V.better = 1; }
  }
}
