// What the concoction has to say for itself (the Groom, Dec 26: give it dialogue), in level 2's bar: rules only, chem.js calls it every tick. The words are
// in grace.js, 'goo…'.
//
// Who it is: he's only just made it, so it's brand new, delighted with everybody, and believes whatever Dr Quench told it: that it's going to the wedding.
// There's one for each bar, and each notices a bit more about the one before. It never works out what it's for. (The tone's in docs/level-2.md: it lets things
// slip and never says them.)
//
// It only speaks when nobody else is, once each, and it's the first to be interrupted (director.js say).

export const CHAT = {
  ready: ['goo1', 'goo2', 'goo3', 'goo4'], // (one for each bar)
  take: ['gooA1', 'gooA2', 'gooA3', 'gooA4', 'gooA5'],
  sick: ['gooB1', 'gooB2', 'gooB3', 'gooB4'],
  fly: ['gooC1', 'gooC2', 'gooC3'],
  floor: ['gooD1', 'gooD2', 'gooD3', 'gooD4'],
  back: ['gooE1', 'gooE2', 'gooE3'],
  end: ['gooEnd1', 'gooEnd2', 'gooEnd3', 'gooEnd4'], // (and one for each, going on the bars)
};
// One that's gone wrong, with the bride (the Groom, Dec 25): the wrong three costumes in one jar. It's a few people at once, none of them all there, and it's
// ever so polite about it. It's sure she'll know what to do with it, and that's the clue
export const BAD = {
  ready: ['sourA1', 'sourA2', 'sourA3', 'sourA4'],
  take: ['sourB1', 'sourB2', 'sourB3'],
  sick: ['sourC1', 'sourC2'],
  fly: ['sourD1', 'sourD2'],
  floor: ['sourE1', 'sourE2'],
  back: ['sourB2', 'sourB3', 'sourB1'],
};
export const GAP = 3; // s from the end of one thing it says to the next. Claude's, NOT approved
const LATE = { ready: 12, take: 1.2, sick: 1, fly: 0.4, floor: 1.2, back: 1.2 }; // s after it's happened that it isn't worth saying any more
const RUSH = 3; // s left: it's not feeling well

// busy: is anybody talking, or waiting to. say(id)
// of: CHAT, or BAD
export function chat(w, c, busy, say, of = CHAT) {
  const o = (c.chat ??= { act: c.act, what: null, at: 0 });
  if (c.act !== o.act) {
    const what = c.act === 'held' ? (o.act === 'floor' ? 'back' : 'take') : ['ready', 'fly', 'floor'].includes(c.act) ? c.act : null;
    Object.assign(o, { act: c.act, what, at: w.time, ill: false });
  }
  if (c.act === 'held' && c.fuse < RUSH && !o.ill) Object.assign(o, { ill: true, what: 'sick', at: w.time });
  if (!o.what) return;
  if (w.time - o.at > LATE[o.what]) return void (o.what = null);
  const { told } = w.dir;
  if (busy || w.time < (w.dir.gooTill ?? 0)) return;
  const id = o.what === 'ready' && of === CHAT ? CHAT.ready[c.poured] : of[o.what].find((k) => !told.has(k));
  o.what = null;
  if (!id || told.has(id)) return;
  told.add(id);
  say(id);
  w.dir.gooTill = w.time + 3 + GAP;
  // (somebody has to say something to that)
  if (id === 'goo3') w.dir.lines.push({ id: 'goo3b', at: w.time, stage: w.dir.stage });
}
// It's just gone on the bars. n: how many that is. True if it's got something to say
export function lastWords(w, n, say) {
  const id = CHAT.end[n - 1];
  if (!id || w.dir.told.has(id)) return false;
  w.dir.told.add(id);
  say(id);
  return true;
}
