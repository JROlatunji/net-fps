// The three who lead the cult, when they speak (vows.js): Grace's panel (hud.js), but nobody's holding a phone. It's a signal breaking in, and each has its own (css/cultcall.css):
// Vurst's rings, Ghrill's strings, Fûtlong's one flat line. The portraits are the Groom's (Dec 27), images/cult/; like Grace's, the files face right and the panel turns them to face in.
const THREE_OF_THEM = { Vurst: 'vurst', Ghrill: 'ghrill', 'Fûtlong': 'futlong' };
const picture = (id) => `images/cult/${id}.jpg`;

// (the panel has their whole name, every time, a line for each part of it: “Vurst, Hand of the Closing Bun, the Last and the Vurst”. The subtitle's just “Vurst”. Both the Groom's)
export const nameOf = (who) => who.split(',')[0];
export const cultist = (who) => THREE_OF_THEM[nameOf(who)];

// (loaded up front, so nobody opens on a blank frame)
export const loadCult = () => Object.values(THREE_OF_THEM).map((id) => Object.assign(new Image(), { src: picture(id) }));

// Turn the panel into theirs
export function dressCult(panel, img, tag, who) {
  const id = cultist(who);
  panel.dataset.cult = id;
  panel.querySelector('.call-name').textContent = nameOf(who);
  img.src = picture(id);
  tag.textContent = who.split(', ').slice(1).join(',\n');
  tag.className = 'call-tag';
}

// …and back into Grace's
export function undressCult(panel) {
  if (!panel.dataset.cult) return;
  delete panel.dataset.cult;
  panel.querySelector('.call-name').textContent = 'Call: Grace (Wife)';
}
