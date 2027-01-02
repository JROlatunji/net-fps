import { chargeIcon } from './charge-icons.js';
import { DRINKING, columnsOf, left } from './drinks.js';
import { guestRole } from './party.js';
import { MOODS } from './grace.js';
import { cultist, dressCult, loadCult, nameOf, undressCult } from './cultcall.js';
// The in-game HUD (markup in index.html, styles in css/style.css): health,
// the weapon and its corks, the kill counter, the crosshair's
// hit flash, the "Horde incoming" warning, the E prompt, the hurt flash and
// the down overlay; and for Milestone 2 the objective (with its timer and the
// cart's or boss's bar), Grace's subtitles, drink calls and the tally,
// section title cards, Grace's phone call (her portrait, by mood, in a small
// panel while she talks), the Cheers break, a letterbox (unused since the intro became played) and the fade.
// game.js calls it; it only changes the page.

const $ = (id) => document.getElementById(id);

// Grace's call: her portraits (images/grace/, cut from her emotion sheet) and
// the sheet's comms tag for each mood
const face = (mood) => `images/grace/${mood}.jpg`;
const TAGS = {
  calm: ['Normal', 'ok'],
  panicked: ['Urgent', 'bad'],
  determined: ['Intel', 'ok'],
  angry: ['Exasperated', 'warn'],
  shocked: ['Alert', 'bad'],
  relieved: ['Relieved', 'love'],
};
// how long a line stays up: long enough to read, never long
const readTime = (text) => Math.min(5200, Math.max(2600, 1800 + text.length * 55));
// a phone, or a small or upright window: the compact call
const COMPACT = '(max-width: 760px), (max-height: 560px), (orientation: portrait)';

// An element, its class and what's in it (text as text: players pick their names)
function make(tag, cls = '', kids = []) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.append(...kids);
  return e;
}
const glasses = (n, cls) => Array.from({ length: n }, () => {
  const g = make('i', `sc-glass ${cls}`);
  g.innerHTML = '<svg viewBox="0 0 40 50"><path d="M5 4h30l-4 42H9z" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><path d="M7.6 15h24.8l-3 28H10.6z" fill="currentColor"/><path d="M6.6 9h26.8l-.5 6H7.1z" fill="#fff4df"/></svg>';
  return g;
});

export class Hud {
  // The bride's flux, all over your face (game.js), and running down it
  fluxed() {
    this.fluxEl?.remove();
    this.root.append((this.fluxEl = make('div', 'flux-face', Array.from({ length: 10 }, () => make('i')))));
    setTimeout((e) => e.remove(), 3400, this.fluxEl);
  }
  constructor() {
    this.root = $('hud');
    this.mode = $('hud-mode');
    this.kills = $('hud-kills');
    this.health = $('hud-health');
    this.healthText = $('hud-health-text');
    this.weapon = $('hud-weapon');
    this.corks = $('hud-corks');
    this.hit = $('hitmarker');
    this.alertEl = $('hud-alert');
    this.promptEl = $('hud-prompt');
    this.cartEl = $('hud-cart');
    this.reviveEl = $('hud-revive');
    this.chemEl = $('hud-chem');
    this.reviveMeter = $('hud-revive-meter');
    this.hurtEl = $('hud-hurt');
    this.downEl = $('hud-down');
    this.downText = $('hud-down-text');
    this.last = {};
    this.alertTimer = null;
    this.downShown = false;
    for (const id of ['section', 'obj', 'obj-meta', 'objbar', 'objbar-fill', 'objbar-rally', 'objbar-text', 'sub', 'sub-who', 'sub-text',
      'drink', 'drink-kind', 'drink-why', 'title', 'cheers', 'cheers-text', 'letterbox', 'fade', 'drinks']) {
      this[`$${id.replace(/-(.)/g, (_, c) => c.toUpperCase())}`] = $(`hud-${id}`);
    }
    this.subTimer = null;
    this.subGrace = false;
    for (const id of ['call', 'call-img', 'call-tag', 'call-time']) {
      this[`$${id.replace(/-(.)/g, (_, c) => c.toUpperCase())}`] = $(`hud-${id}`);
    }
    this.callTimer = null;
    this.callNext = null;
    this.callNextTimer = null;
    this.callBusy = 0;
    this.callT0 = 0;
    this.clockTimer = null;
    // (her six portraits, loaded up front so a call never opens on a blank frame)
    this.faces = MOODS.map((m) => Object.assign(new Image(), { src: face(m) }));
    this.cultFaces = loadCult();
    this.drinkTimer = null;
    this.drinkQueue = [];
    // (the Drinks tally in the corner is hidden while drinking is switched off)
    if (!DRINKING) {
      this.$drinks.classList.add('hidden');
      document.querySelector('.hud-drinks-label')?.classList.add('hidden');
    }
  }

  // The objective at the top: the section, what to do, a timer or a count, a bar
  setObjective(section, text, meta = '') {
    if (this.changed('section', section)) this.$section.textContent = section;
    if (this.changed('obj', text)) this.$obj.textContent = text;
    if (this.changed('objMeta', meta)) this.$objMeta.textContent = meta;
  }

  // a bar under the objective (the cart, the boss): null hides it
  // (rally: a lighter part past the end of it, that can still be healed back)
  setObjectiveBar(frac, label = '', boss = false, rally = 0) {
    const on = frac != null;
    if (this.changed('objbarOn', on)) this.$objbar.classList.toggle('hidden', !on);
    if (!on) return;
    const pct = Math.round(Math.max(0, Math.min(1, frac)) * 1000) / 10;
    if (this.changed('objbar', pct)) this.$objbarFill.style.width = `${pct}%`;
    const orange = Math.round(Math.max(0, Math.min(1, rally)) * 1000) / 10;
    if (this.changed('objbarRally', orange)) this.$objbarRally.style.width = `${orange}%`;
    if (this.changed('objbarLabel', label)) this.$objbarText.textContent = label;
    if (this.changed('objbarBoss', boss)) this.$objbar.classList.toggle('boss', boss);
  }

  // Someone's line, for a few seconds. Grace's come by phone: see grace().
  // key: the line's recording, if it has one (game.js sets this.voice to
  // play it: js/audio.js voice())
  // cut: it can't wait (grace.js RIGHT_NOW), whatever she's in the middle of
  say(who, text, mood, key, cut = false) {
    if (who === 'Grace') return this.grace(text, mood, key, cut);
    this.hangUp(); // (her call closes while someone else talks; a line of hers that's waiting still comes)
    const called = cultist(who) ? nameOf(who) : who; // (their whole name's on the panel, and not down here: the Groom)
    const ms = Math.max(3000, text.length * 65);
    this.sayTill = performance.now() + ms;
    this.subtitle(`${called}:`, text, true, ms);
    if (cultist(who)) this.cultCall(who, ms);
    // (somebody slow: their words stay up till they've finished them)
    const till = this.sayTill;
    if (key) Promise.resolve(this.voice?.(key)).then((s) => s * 1000 > ms && this.sayTill === till && !this.$sub.classList.contains('hidden') && ((this.sayTill = till + s * 1000 - ms), this.subtitle(`${called}:`, text, true, s * 1000), cultist(who) && this.cultCall(who, s * 1000, true)));
  }

  // One of the three who lead the cult: Grace's panel, but it's no phone call (cultcall.js). more: it's up already, and stays till they've finished
  cultCall(who, ms, more = false) {
    if (!more) {
      dressCult(this.$call, this.$callImg, this.$callTag, who);
      this.showCall();
    }
    clearTimeout(this.callTimer);
    this.callTimer = setTimeout(() => this.$call.classList.remove('on'), ms);
  }

  // --- The scorecard: Shub-Dogoth's dead, and who drinks (drinks.js) ---
  // sc: what the host sent. Everyone sees the card; then whoever has a drink to
  // give picks a face; then whoever owes sees how many; then it's all of it.
  // (The TV skips the two in the middle.) onGive(id), onAgain (the host's)
  card(sc, me, roster, { tv, onGive, onAgain }) {
    if (!sc) {
      if (this.cardOn) this.shutCard();
      return;
    }
    const el = (this.$card ??= $('hud-card'));
    for (const [id, p] of Object.entries(roster)) (this.names ??= {})[id] = p;
    if (!this.cardOn) {
      this.cardOn = true;
      this.owedT = 0;
      document.body.classList.add('carding');
      el.classList.remove('hidden');
      this.endTitle();
    }
    const owed = this.owed(sc);
    const mine = owed.find((o) => o.id === me);
    if (sc.o && !this.owedT) this.owedT = performance.now();
    const view = !sc.r.length ? 'over' : !sc.o ? (!tv && sc.p && left(sc, me) > 0 ? 'give' : 'card') : !owed.length ? 'card' : !tv && mine && performance.now() - this.owedT < 7000 ? 'drink' : 'all';
    if (!this.changed('card', JSON.stringify([view, sc.s, sc.o, sc.r.length, Boolean(onAgain)]))) return;
    el.className = `card-${view}`;
    el.replaceChildren(...this[`${view}View`](sc, me, owed, { onGive }));
    if (sc.o && view !== 'drink') el.prepend(make('h3', '', [this.level3 ? 'Level 3 finished!' : this.level2 ? 'Level 2 finished!' : 'Level 1 finished!']));
    if (sc.o && onAgain && view !== 'drink') el.append(this.cardButton('again', [this.finalCard ? 'Play again' : 'Keep going'], onAgain));
    this.pointCard();
  }

  shutCard() {
    this.cardOn = false;
    this.last.card = null;
    this.$card.replaceChildren();
    this.$card.className = 'hidden';
    this.$cursor = null;
    document.body.classList.remove('carding');
  }

  // everyone who drinks, the most first: their own reds, and who gave them the rest
  owed(sc) {
    return sc.r
      .map(([id, , , own]) => ({ id, own, from: sc.s.filter((s) => s[1] === id).map((s) => s[0]) }))
      .map((o) => ({ ...o, n: o.own + o.from.length }))
      .filter((o) => o.n)
      .sort((a, b) => b.n - a.n);
  }

  cardView(sc, me) {
    const table = make('div', 'sc-table');
    const columns = columnsOf(this.level3 ? 3 : this.level2 ? 2 : 1);
    table.classList.toggle('five', columns.length > 4);
    table.style.setProperty('--n', sc.r.length + 0.7);
    table.append(make('div', 'sc-row sc-head', [make('i'), make('span'), ...columns.map((c) => make('span', '', [c.name])), make('span')]));
    for (const [id, vals, gives, drinks, gold, red] of sc.r) {
      const row = make('div', `sc-row${gives > drinks ? ' gives' : drinks > gives ? ' drinks' : ''}${id === me ? ' me' : ''}`);
      row.append(this.guestFace(id), make('span', 'sc-name', [this.nameOf(id)]));
      vals.forEach((v, k) => row.append(make('span', '', [make('b', gold.includes(k) ? 'gold' : red.includes(k) ? 'red' : '', [columns[k].share ? `${v}%` : String(v)])])));
      row.append(make('span', 'sc-out', [...(gives ? [make('em', 'gold', ['Give', ...glasses(gives, 'gold')])] : []), ...(drinks ? [make('em', 'red', ['Drink', ...glasses(drinks, 'red')])] : [])]));
      table.append(row);
    }
    return [table];
  }

  giveView(sc, me, owed, { onGive }) {
    const n = left(sc, me);
    const faces = make('div', 'sc-faces');
    faces.style.setProperty('--n', sc.r.length - 1);
    for (const [id] of sc.r) if (id !== me) faces.append(this.cardButton('sc-pick', [this.guestFace(id), make('span', '', [this.nameOf(id)])], () => onGive(id)));
    return [make('h2', 'gold', [n > 1 ? `Give ${n} drinks` : 'Give a drink', ...glasses(n, 'gold')]), faces];
  }

  overView() {
    return [];
  }

  drinkView(sc, me, owed) {
    const o = owed.find((x) => x.id === me);
    return [make('h1', 'red', [`Drink ${o.n}`]), this.round(o)];
  }

  allView(sc, me, owed) {
    const all = make('div', 'sc-all');
    all.style.setProperty('--n', owed.length);
    for (const [i, o] of owed.entries()) all.append(make('div', `sc-guest${i || o.n === owed[1]?.n ? '' : ' most'}`, [this.guestFace(o.id), make('div', '', [this.nameOf(o.id)]), this.round(o)]));
    return [all];
  }

  // the glasses in front of someone, with who sent each
  round(o) {
    return make('div', 'sc-round', [...glasses(o.own, 'red').map((g) => make('div', '', [g])), ...o.from.map((id) => make('div', '', [...glasses(1, 'gold'), this.guestFace(id)]))]);
  }

  nameOf(id) {
    return (this.names?.[id]?.name ?? '').replace('Bot · ', '');
  }

  guestFace(id) {
    const i = make('i', 'sc-face');
    i.style.backgroundImage = `url(images/faces/${guestRole(this.names?.[id]?.char ?? 'groom')}.jpg)`;
    return i;
  }

  cardButton(cls, kids, fn) {
    const b = make('button', cls, kids);
    b.type = 'button';
    b.onclick = fn;
    return b;
  }

  // The mouse is held by the game (pointer lock), so while there's something to
  // press the card has a pointer of its own: game.js sends it the moves and clicks
  pointCard(dx = 0, dy = 0, click = false) {
    const held = Boolean(document.pointerLockElement);
    if (!held || !this.$card?.querySelector('button')) return void this.$cursor?.remove();
    this.$cursor ??= make('i', 'sc-cursor');
    if (!this.$cursor.isConnected) {
      this.$card.append(this.$cursor);
      this.cx ??= innerWidth / 2;
      this.cy ??= innerHeight / 2;
    }
    this.cx = Math.max(0, Math.min(innerWidth - 4, this.cx + dx));
    this.cy = Math.max(0, Math.min(innerHeight - 4, this.cy + dy));
    this.$cursor.style.transform = `translate(${this.cx}px, ${this.cy}px)`;
    const over = [...this.$card.querySelectorAll('button')].find((b) => {
      const r = b.getBoundingClientRect();
      return this.cx >= r.left && this.cx <= r.right && this.cy >= r.top && this.cy <= r.bottom;
    });
    for (const b of this.$card.querySelectorAll('button')) b.classList.toggle('on', b === over);
    if (click) over?.click();
  }

  endTitle() {
    if (this.$title.classList.contains('stay')) this.$title.classList.remove('stay', 'show');
  }

  subtitle(who, text, other, ms) {
    this.$subWho.textContent = who;
    this.$subWho.classList.toggle('other', other);
    this.$subText.textContent = text;
    this.speaker = other ? who.slice(0, -1) : 'Grace'; // (whose line's up: lab.js)
    this.$sub.classList.remove('hidden');
    this.subGrace = !other;
    clearTimeout(this.subTimer);
    this.subTimer = setTimeout(() => {
      this.speaker = null;
      this.$sub.classList.add('hidden');
    }, ms);
  }

  // Grace on the phone: her portrait for the mood in a small panel (top
  // right; smaller on a phone or a small window), the line as a subtitle, gone again once it's read. One
  // call at a time: a line that comes while she's still mid-sentence waits
  // (only the newest), unless it can't, which cuts in. (The host spaces them
  // out already: director.js talk.)
  grace(text, mood = 'calm', key, cut = false) {
    if (!MOODS.includes(mood)) mood = 'calm';
    const now = performance.now();
    if (now < this.callBusy && !cut) {
      this.callNext = [text, mood, key];
      this.waitForCall(now);
      return;
    }
    const ms = readTime(text);
    this.callBusy = now + Math.min(ms, 1400 + text.length * 35);
    if (cut) this.callNext = null; // (what was waiting was about a moment ago)
    if (this.callNext) this.waitForCall(now);
    const [tag, tone] = TAGS[mood];
    const c = this.$call;
    undressCult(c);
    c.dataset.mood = mood;
    this.$callImg.src = face(mood);
    this.$callTag.textContent = `[Comms: ${tag}]`;
    this.$callTag.className = `call-tag ${tone}`;
    this.subtitle('Grace (via cell):', `“${text}”`, false, ms);
    this.callT0 ||= now;
    this.tick();
    clearInterval(this.clockTimer);
    this.clockTimer = setInterval(() => this.tick(), 1000);
    this.showCall();
    clearTimeout(this.callTimer);
    this.callTimer = setTimeout(() => this.hangUp(), ms);
    // her recording, if there is one: the call stays up until she's finished
    const call = (this.callN = (this.callN ?? 0) + 1);
    if (!key) this.stopVoice?.();
    else this.voice?.(key)?.then((secs) => {
      if (!secs || call !== this.callN) return;
      const left = Math.max(ms, secs * 1000 + 500) - (performance.now() - now);
      this.callBusy = Math.max(this.callBusy, now + secs * 1000);
      if (this.callNext) this.waitForCall(performance.now());
      clearTimeout(this.callTimer);
      this.callTimer = setTimeout(() => this.hangUp(), left);
      clearTimeout(this.subTimer);
      this.subTimer = setTimeout(() => this.$sub.classList.add('hidden'), left);
    });
  }

  // The panel, up, and where it goes
  showCall() {
    const c = this.$call;
    // (where it sits: top right; on a phone or in a small window smaller, below
    // whatever is up there (the objective, the hotdog count, a phone's meter),
    // so it covers none of them)
    const compact = document.body.classList.contains('touch-playing') || matchMedia(COMPACT).matches;
    c.classList.toggle('compact', compact);
    if (compact) {
      let below = 0;
      for (const e of [this.$section.parentElement, ...document.querySelectorAll('.hud-top-right, .hud-bottom-right')]) {
        const r = e?.getBoundingClientRect?.();
        if (r && r.height > 0 && r.top < innerHeight / 3) below = Math.max(below, r.bottom);
      }
      c.style.top = `${Math.round(below + 8)}px`;
    } else c.style.top = '';
    c.classList.remove('hidden');
    void c.offsetWidth;
    c.classList.add('on');
  }

  // Is she in the middle of something?
  // (anybody: a tip of hers waits for Dr Quench and Jamal as well)
  get talking() {
    return performance.now() < Math.max(this.callBusy ?? 0, this.sayTill ?? 0) || Boolean(this.callNext);
  }

  waitForCall(now) {
    clearTimeout(this.callNextTimer);
    this.callNextTimer = setTimeout(() => {
      const next = this.callNext;
      this.callNext = null;
      if (next) this.grace(...next);
    }, Math.max(0, this.callBusy - now));
  }

  tick() {
    const s = Math.floor((performance.now() - this.callT0) / 1000);
    this.$callTime.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  // The call panel fades out (and her subtitle with it)
  hangUp() {
    this.callN = (this.callN ?? 0) + 1;
    this.stopVoice?.();
    clearTimeout(this.callTimer);
    clearInterval(this.clockTimer);
    this.callBusy = 0;
    this.$call.classList.remove('on');
    if (this.subGrace) {
      clearTimeout(this.subTimer);
      this.$sub.classList.add('hidden');
    }
  }

  // A drink call: SIP or SHOT with why, one after another if they pile up
  drink(kind, why) {
    this.drinkQueue.push([kind, why]);
    if (this.drinkQueue.length === 1) this.nextDrink();
  }

  nextDrink() {
    const [kind, why] = this.drinkQueue[0];
    this.$drinkKind.textContent = kind === 'shot' ? 'Shot!' : 'Sip';
    this.$drinkWhy.textContent = why;
    this.$drink.classList.toggle('shot', kind === 'shot');
    this.$drink.classList.remove('hidden', 'show');
    void this.$drink.offsetWidth;
    this.$drink.classList.add('show');
    clearTimeout(this.drinkTimer);
    this.drinkTimer = setTimeout(() => {
      this.drinkQueue.shift();
      if (this.drinkQueue.length) this.nextDrink();
      else this.$drink.classList.add('hidden');
    }, 2600);
  }

  clearDrinks() {
    this.drinkQueue.length = 0;
    clearTimeout(this.drinkTimer);
    this.$drink.classList.add('hidden');
  }

  setDrinks(sips, shots) {
    const text = `${sips} sip${sips === 1 ? '' : 's'} · ${shots} shot${shots === 1 ? '' : 's'}`;
    if (this.changed('drinks', text)) this.$drinks.textContent = text;
  }

  // A big card in the middle (a section, an objective, a checkpoint)
  // (stay: it's up till the next one, or until endTitle)
  title(text, stay = false) {
    this.$title.classList.toggle('stay', stay);
    this.$title.textContent = text;
    this.$title.classList.remove('hidden', 'show');
    void this.$title.offsetWidth;
    this.$title.classList.add('show');
  }

  setCheers(seconds) {
    const on = seconds > 0;
    if (this.changed('cheersOn', on)) this.$cheers.classList.toggle('hidden', !on);
    if (on && this.changed('cheersS', Math.ceil(seconds))) this.$cheersText.textContent = `Everybody drinks · ${Math.ceil(seconds)}`;
  }

  setCinematic(on) {
    if (!this.changed('cine', on)) return;
    this.$letterbox.classList.toggle('hidden', !on);
    this.root.classList.toggle('cinematic', on);
  }

  setFade(alpha) {
    const a = Math.round(alpha * 100) / 100;
    if (this.changed('fade', a)) this.$fade.style.opacity = a;
  }

  show() { this.root.classList.remove('hidden'); }
  hide() {
    this.root.classList.add('hidden');
    // (out of the game: no call left open or waiting, and the next game's call clock starts at 00:00)
    clearTimeout(this.callNextTimer);
    this.callNext = null;
    this.hangUp();
    this.callT0 = 0;
  }

  // (only touches the page when a value changes)
  changed(key, value) {
    if (this.last[key] === value) return false;
    this.last[key] = value;
    return true;
  }

  setMode(text, label = 'Mode') {
    this.mode.textContent = text;
    this.mode.previousElementSibling.textContent = label;
  }

  // On the TV, before anyone's in: where to go and what to type
  setLobby(code) {
    if (!this.changed('lobby', code)) return;
    const el = document.getElementById('hud-lobby');
    el.classList.toggle('hidden', !code);
    if (!code) return;
    el.children[0].textContent = (location.host + location.pathname).replace(/\/$/, '');
    el.children[1].textContent = code;
  }

  setKills(n) {
    if (this.changed('kills', n)) this.kills.textContent = n;
  }

  setHealth(hp, max, invincible = false) {
    const label = invincible ? 'INVINCIBLE' : hp;
    if (!this.changed('hp', label)) return;
    this.health.style.width = `${Math.min(100, (100 * hp) / max)}%`;
    this.health.classList.toggle('low', hp <= max * 0.3);
    this.healthText.textContent = label;
  }

  // Covered by the Father of the Bride: a blue edge and a blue health bar, blinking when there's a second left (no words: you'd see it)
  setShield(left) {
    const now = left > 1 ? 2 : left > 0 ? 1 : 0;
    if (!this.changed('shield', now)) return;
    document.body.classList.toggle('shielded', now > 0);
    document.body.classList.toggle('shield-going', now === 1);
  }

  // Legacy weapon ammo keeps its plain pips. Rebuild only when switching
  // kits or capacity, even if the new character has the same charge.
  setWeapon(w, corks, max, name = 'Cork gun', text = null, role = null) {
    const label = text ?? (w === 1 ? name ?? 'Cork gun' : 'Champagne bottle');
    if (this.changed('w', label)) this.weapon.textContent = label;
    const kitChanged = this.changed('meterRole', role);
    const capacityChanged = this.changed('corkMax', max);
    if (kitChanged || capacityChanged) {
      const pip = document.createElement('i');
      if (role) pip.append(chargeIcon(role));
      this.corks.replaceChildren(...Array.from({length:max}, () => pip.cloneNode(true)));
    }
    if (this.changed('corks', corks) || kitChanged || capacityChanged) {
      for (let i = 0; i < max; i++) this.corks.children[i].classList.toggle('on', i < corks);
    }
  }

  // The crosshair flashes red on a hit (bigger on a kill)
  hitmarker(kill) {
    this.hit.classList.remove('show', 'kill');
    void this.hit.offsetWidth; // restart the CSS animation
    this.hit.classList.add('show');
    if (kill) this.hit.classList.add('kill');
  }

  alert(text, seconds) {
    this.alertEl.textContent = text;
    this.alertEl.classList.add('show');
    clearTimeout(this.alertTimer);
    this.alertTimer = setTimeout(() => this.alertEl.classList.remove('show'), seconds * 1000);
  }

  // The boss bar flashes green as Shub-Dogoth heals
  flashBar() {
    this.$objbar.classList.remove('heal');
    void this.$objbar.offsetWidth;
    this.$objbar.classList.add('heal');
  }

  // The Revive button: shown beside a downed teammate, filling as you hold it
  reviveButton(show, progress) {
    const pct = Math.round(progress * 100);
    if (!this.changed('revive', show + ':' + pct)) return;
    this.reviveEl.classList.toggle('hidden', !show);
    this.reviveEl.lastChild.style.width = pct + '%';
    this.reviveEl.children[1].textContent = pct > 0 ? 'Reviving · keep holding' : 'Hold to revive';
    document.body.classList.toggle('near-downed', show);
    document.body.style.setProperty('--revive', pct + '%');
    // the meter in the middle of the screen while you hold it: fills to full as
    // they get up, with the seconds left; letting go empties it
    const done = !show && (this.revivePct ?? 0) >= 80; // (they're up: show it full for a moment)
    this.revivePct = pct;
    clearTimeout(this.reviveTimer);
    this.reviveMeter.classList.toggle('hidden', !done && (!show || pct <= 0));
    this.reviveMeter.querySelector('i').style.width = (done ? 100 : pct) + '%';
    this.reviveMeter.querySelector('em').textContent = done ? 'Up!' : (Math.max(0, 1 - progress) * 3).toFixed(1) + ' s';
    if (done) this.reviveTimer = setTimeout(() => this.reviveMeter.classList.add('hidden'), 800);
  }

  // The cart run's Use cart button: shown at the cart while you can push it, lit while you push
  // Level 2's concoction: what you can do with it here (null: nothing), on a button of its own. key: what does it on a laptop;
  // progress: how far through holding it you are; off: you can't just now, and the words say why; carrying: Attack does it, on a phone
  chemButton(text, { key = 'E', progress = 0, off = false, carrying = false, short = text } = {}) {
    const pct = Math.round(progress * 100);
    if (!this.changed('chem', [text, key, pct, off, carrying].join('|'))) return;
    const touch = (this.touchChem ??= document.querySelector('.touch-chem'));
    const attack = (this.touchAttack ??= document.querySelector('.touch-attack'));
    this.chemEl.classList.toggle('hidden', !text);
    document.body.classList.toggle('choosing', Boolean(text));
    this.chemEl.classList.toggle('off', off);
    this.chemEl.children[0].style.width = touch.children[0].style.width = pct + '%';
    this.chemEl.children[1].textContent = key;
    this.chemEl.children[2].textContent = text ?? '';
    touch.children[1].textContent = short ?? '';
    document.body.classList.toggle('near-chem', Boolean(text) && !carrying);
    document.body.classList.toggle('chem-throw', carrying);
    document.body.classList.toggle('chem-off', carrying && off);
    attack.textContent = carrying ? short : 'Attack';
  }

  cartButton(show, pushing) {
    if (!this.changed('cart', show + ':' + pushing)) return;
    this.cartEl.classList.toggle('hidden', !show);
    this.cartEl.classList.toggle('on', pushing);
    this.cartEl.lastChild.textContent = pushing ? 'Pushing · steer with WASD · let go to fight' : 'Use cart';
    document.body.classList.toggle('near-cart', show);
    document.body.classList.toggle('pushing', pushing);
  }

  prompt(text) {
    if (!this.changed('prompt', text)) return;
    this.promptEl.textContent = text ?? '';
    this.promptEl.classList.toggle('hidden', !text);
  }

  hurt() {
    this.hurtEl.classList.remove('show');
    void this.hurtEl.offsetWidth;
    this.hurtEl.classList.add('show');
  }

  setDown(on, text = '') {
    this.downShown = on;
    this.downEl.classList.toggle('hidden', !on);
    if (text) this.downText.textContent = text;
  }
}
