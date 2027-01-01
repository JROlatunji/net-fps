// A team wipe (the Groom, Dec 25: simple, no theme): a slow collapse, then the screen shuts to black like an old TV switching off,
// a couple of seconds of that with a
// message on it (his: wiped.js), and it switches back on at the checkpoint. Each screen does its own; how long it all is, is the host's (sim.js
// WIPE_DELAY: this takes COLLAPSE and OFF of it, and the rest's the message).
//
// Camera motion on Calm (Settings), or a device that asks for less of it: it only fades out and in.

const COLLAPSE = 2.4; // s sinking and going dark
const OFF = 0.3; // s to shut: to a line, and then the line to nothing
const ON = 0.35; // s to open again
const LEAN = 4; // ° it's gone over by the end of the collapse
const LINE = 0.006; // how thin the line is, of the picture's height
const MISSED = 1; // s of the host saying it's over with no word that they're back: on again anyway

const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (k) => k * k * (3 - 2 * k);

export class SwitchOff {
  constructor() {
    this.phase = null; // 'fall', 'off' (and black till they're back), 'on'
    this.el = document.getElementById('game');
    this.said = Object.assign(document.createElement('div'), { id: 'wiped', className: 'hidden' });
    this.said.append(document.createElement('b'), document.createElement('span'));
    document.getElementById('hud').before(this.said);
  }

  // Everybody's down. what, why: the message (why: only if there's something to say)
  wipe(what, why = '') {
    this.stop();
    document.body.classList.add('wiped');
    this.said.firstChild.textContent = what;
    this.said.lastChild.textContent = why;
    this.phase = 'fall';
    this.t = 0;
    this.last = performance.now();
  }

  // The same, with nothing said, and nobody fallen over: straight off, as it is (level 3's clock's run out: gunfight.js; the Groom, Jan 2)
  shut(game) {
    this.stop();
    this.said.firstChild.textContent = this.said.lastChild.textContent = '';
    this.start('off');
    this.flat = true;
    this.calm = game.motion === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.calm) game.sound.sfx('uiBack', 2.4, 0, 0.6);
  }

  // They're back at the checkpoint
  back(game) {
    if (!this.phase) return;
    this.start('on');
    this.on(0);
    if (!this.calm) game.sound.sfx('uiClick', 2, 0, 0.7);
  }

  start(phase) {
    this.phase = phase;
    this.t = 0;
    this.last = performance.now();
    document.body.classList.add('switched-off');
  }

  stop() {
    this.phase = null;
    this.flat = false;
    document.body.classList.remove('switched-off', 'wiped');
    this.said.classList.add('hidden');
    this.show();
  }

  show(transform = '', filter = '', opacity = '') {
    Object.assign(this.el.style, { transform, filter, opacity });
  }

  update(game) {
    if (!this.phase) return;
    const now = performance.now();
    // (paused on your own: the three seconds are waiting too)
    // (and coming back on is always seen, even if the first frame there's a slow one)
    if (!game.net?.solo || game.active) this.t += Math.min((now - this.last) / 1000, this.phase === 'on' ? 0.1 : Infinity);
    this.last = now;
    this.calm = game.motion === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.phase === 'fall' && this.t >= COLLAPSE) {
      this.start('off');
      if (!this.calm) game.sound.sfx('uiBack', 2.4, 0, 0.6);
    }
    // (the host says how long: a slow one's three seconds are longer)
    if (this.phase !== 'off' || game.net?.entities()['ev:0']?.wipe) this.over = now;
    else if (now - this.over > MISSED * 1000) this.start('on');
    if (this.phase === 'on' && this.t >= ON) return this.stop();
    this[this.phase](this.t);
  }

  // How it's lying by k of the way through the collapse (and big enough that its corners never show)
  slump(k) {
    const a = (LEAN * k * Math.PI) / 180;
    const wide = Math.max(window.innerWidth / window.innerHeight, window.innerHeight / window.innerWidth);
    return `rotate(${LEAN * k}deg) scale(${Math.cos(a) + wide * Math.sin(a) + 0.03 * k})`;
  }

  fall(t) {
    const k = ease(clamp(t / COLLAPSE));
    this.show(this.calm ? '' : this.slump(k), `saturate(${1 - 0.8 * k}) brightness(${1 - 0.55 * k})`);
  }

  off(t) {
    const k = clamp(t / OFF);
    this.said.classList.toggle('hidden', k < 1);
    if (this.calm || k >= 1) return this.show('', '', this.calm ? String(1 - k) : '0');
    const [shut, gone] = [clamp(k / 0.55), clamp((k - 0.55) / 0.45)];
    this.show(`scale(${1 - gone}, ${1 - (1 - LINE) * ease(shut)}) ${this.flat ? '' : this.slump(1)}`, `saturate(${this.flat ? 1 - 0.8 * shut : 0.2}) brightness(${(this.flat ? 1 : 0.45) + 2.5 * shut})`);
  }

  on(t) {
    const k = clamp(t / ON);
    this.said.classList.add('hidden');
    if (this.calm) return this.show('', '', String(k));
    const [line, open] = [clamp(k / 0.3), clamp((k - 0.3) / 0.7)];
    this.show(`scale(${line}, ${LINE + (1 - LINE) * ease(open)})`, `saturate(${0.3 + 0.7 * open}) brightness(${1 + 1.6 * (1 - open)})`);
  }
}
