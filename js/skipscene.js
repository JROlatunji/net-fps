// TEMPORARY, FOR PLAYTESTING ONLY (the Groom, Dec 25). TAKE IT OUT BEFORE THE PARTY: see "Before the party" in HANDOFF.md.
//
// Any one of you can skip any cutscene, for everybody: K, or tap the button. (Not the same as holding Space through the wedding, which
// takes all of you, and stays.) It plays the rest of the scene in one go on the host, with nobody hearing it, so everything's left just as if you'd watched.
//
// Turning it off: SKIP_SCENES = false. Taking it out: delete this file, scripts/test-skipscene.mjs and .playtest-skip in css/style.css, and
// every line with SKIPSCENE on it in js/sim.js and js/game.js.

import { PLAYTEST } from './party.js';
import { ACTS, WATCHING } from './bride.js';
import { showing } from './barcut.js';
import { GULP } from './level2.js';
import { MASS } from './horde.js';

export const SKIP_SCENES = PLAYTEST;
const MOST = 130; // s of it at most, whatever happens
const STEP = 1 / 30;

// Which scene everybody's watching, or null
function sceneOf(w) {
  const d = w.dir;
  if (d?.stage === 'franken' && [MASS.EMERGE, MASS.DYING].includes(w.horde.mass?.ph)) return 'mass' + w.horde.mass.ph;
  if (d?.stage === 'leave' && d.go !== undefined) return 'train';
  if (d?.stage === 'space' || d?.stage === 'descent' || d?.stage === 'ambush' || d?.stage === 'nearly') return d.stage;
  if (d?.stage === 'leaps' && d.lv?.lock) return 'lock';
  if (d?.stage === 'spill') return 'spill';
  if (showing(w)) return 'bar';
  if (d?.stage === 'bride' && WATCHING.has(d.c?.act)) return d.c.act;
  return null;
}

// The host: the rest of whatever's on, all at once. tick: sim.js tickWorld
export function skipScene(w, tick) {
  if (!SKIP_SCENES) return;
  const d = w.dir;
  if (d?.stage === 'bride' && d.c?.guts?.some((g) => g.t < GULP)) {
    // (on the way down her throat: only that, and not what happens after)
    for (const g of d.c.guts) g.t = Math.max(g.t, GULP);
    w.events.push({ k: 'skipped' });
    return;
  }
  const scene = sceneOf(w);
  if (!scene) return;
  const from = w.seq;
  let last = from;
  for (let t = 0; t < MOST && sceneOf(w) === scene; t += STEP) {
    last = w.seq;
    tick(w, STEP);
  }
  // (nobody wants fifty seconds of noises at once: only how it ended)
  w.log = w.log.filter((e) => e.seq <= from || e.seq > last);
  if (w.dir.talkFrom < w.time - STEP / 2) w.dir.talkTill = Math.min(w.dir.talkTill, w.time);
  w.events.push({ k: 'skipped' });
}

// Your screen: the button, while there's anything to skip
export class SkipButton {
  constructor(game) {
    this.game = game;
    this.asked = false;
    this.el = Object.assign(document.createElement('button'), { className: 'playtest-skip', hidden: true });
    this.el.tabIndex = -1;
    this.el.onclick = () => this.ask();
    document.body.append(this.el);
    document.addEventListener('keydown', (e) => e.code === 'KeyK' && !e.repeat && !this.el.hidden && this.ask());
  }
  ask() {
    this.el.hidden = true;
    this.wait = this.game.time + 1.5; // (till the host's done it)
    const { net, obs } = this.game;
    if (!obs) this.asked = true;
    else if (net?.world) net.world.skipNow = true; // (the TV hasn't got a player to ask with)
  }
  update(d) {
    const act = d?.st === 'bride' && d.br ? ACTS[d.br.a] : null;
    const { obs, net, time } = this.game;
    const on = SKIP_SCENES && time > (this.wait ?? 0) && (!obs || Boolean(net?.world)) && (
      d?.st === 'space' || d?.st === 'ambush' || d?.st === 'nearly' || Boolean(d?.lp?.k) || d?.st === 'spill' || d?.cm?.sh !== undefined || WATCHING.has(act) || d?.br?.us?.some(([id, t]) => id === net?.myId && t < GULP) || (d?.st === 'leave' && d.go !== undefined) || (d?.st === 'franken' && [MASS.EMERGE, MASS.DYING].includes(d.boss?.[3])));
    if (this.el.hidden === on) this.el.hidden = !on;
    clearTimeout(this.gone); // (gone back to the menu in the middle of one: nobody'd be here to hide it)
    if (!on) return;
    this.gone = setTimeout(() => (this.el.hidden = true), 500);
    const text = `${this.game.touch ? 'Tap' : 'K'}: skip cutscene · playtest only`;
    if (this.el.textContent !== text) this.el.textContent = text;
  }
}
