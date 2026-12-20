import { chargeIcon } from './charge-icons.js';
import { DRINKING } from './drinks.js';
// The in-game HUD (markup in index.html, styles in css/style.css): health,
// the weapon and its corks, the kill counter, the crosshair's
// hit flash, the "Horde incoming" warning, the E prompt, the hurt flash and
// the down overlay; and for Milestone 2 the objective (with its timer and the
// cart's or boss's bar), Grace's subtitles, drink calls and the tally,
// section title cards, the Cheers break, a letterbox (unused since the intro became played) and the fade,
// and the Liquid Courage / I Do state. game.js calls it; it only changes the page.

const $ = (id) => document.getElementById(id);

export class Hud {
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
    this.hurtEl = $('hud-hurt');
    this.downEl = $('hud-down');
    this.downText = $('hud-down-text');
    this.last = {};
    this.alertTimer = null;
    this.downShown = false;
    for (const id of ['section', 'obj', 'obj-meta', 'objbar', 'objbar-fill', 'objbar-text', 'sub', 'sub-who', 'sub-text',
      'drink', 'drink-kind', 'drink-why', 'title', 'cheers', 'cheers-text', 'letterbox', 'fade', 'drinks', 'courage', 'ido']) {
      this[`$${id.replace(/-(.)/g, (_, c) => c.toUpperCase())}`] = $(`hud-${id}`);
    }
    this.subTimer = null;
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
  setObjectiveBar(frac, label = '', boss = false) {
    const on = frac != null;
    if (this.changed('objbarOn', on)) this.$objbar.classList.toggle('hidden', !on);
    if (!on) return;
    const pct = Math.round(Math.max(0, Math.min(1, frac)) * 1000) / 10;
    if (this.changed('objbar', pct)) this.$objbarFill.style.width = `${pct}%`;
    if (this.changed('objbarLabel', label)) this.$objbarText.textContent = label;
    if (this.changed('objbarBoss', boss)) this.$objbar.classList.toggle('boss', boss);
  }

  // Grace's (or anyone's) line, for a few seconds
  say(who, text) {
    this.$subWho.textContent = `${who}:`;
    this.$subWho.classList.toggle('other', who !== 'Grace');
    this.$subText.textContent = text;
    this.$sub.classList.remove('hidden');
    clearTimeout(this.subTimer);
    this.subTimer = setTimeout(() => this.$sub.classList.add('hidden'), Math.max(3000, text.length * 65));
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
  title(text) {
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

  // Liquid Courage: ready / active (s left) / used this section; I Do: ready / used
  setSkills(courageLeft, courageUsed, idoUsed) {
    const c = courageLeft > 0 ? `C · Courage ${Math.ceil(courageLeft)}s` : 'C · Liquid Courage';
    if (this.changed('cg', c + courageUsed)) {
      this.$courage.textContent = c;
      this.$courage.classList.toggle('active', courageLeft > 0);
      this.$courage.classList.toggle('used', courageUsed && courageLeft <= 0);
    }
    if (this.changed('ido', idoUsed)) this.$ido.classList.toggle('used', Boolean(idoUsed));
  }

  show() { this.root.classList.remove('hidden'); }
  hide() { this.root.classList.add('hidden'); }

  // (only touches the page when a value changes)
  changed(key, value) {
    if (this.last[key] === value) return false;
    this.last[key] = value;
    return true;
  }

  setMode(text) { this.mode.textContent = text; }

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
