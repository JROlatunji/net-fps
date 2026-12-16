// The in-game HUD (markup in index.html, styles in css/style.css): health
// and stamina, the weapon and its corks, the kill counter, the crosshair's
// hit flash, the "Horde incoming" warning, the E prompt, the hurt flash and
// the down overlay. game.js calls it; it only changes the page.

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor() {
    this.root = $('hud');
    this.mode = $('hud-mode');
    this.kills = $('hud-kills');
    this.health = $('hud-health');
    this.healthText = $('hud-health-text');
    this.stamina = $('hud-stamina');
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

  setHealth(hp, max) {
    if (!this.changed('hp', hp)) return;
    this.health.style.width = `${Math.min(100, (100 * hp) / max)}%`;
    this.health.classList.toggle('low', hp <= max * 0.3);
    this.healthText.textContent = hp;
  }

  setStamina(st, max) {
    if (!this.changed('st', st)) return;
    this.stamina.style.width = `${(100 * st) / max}%`;
    this.stamina.classList.toggle('low', st < 25); // (not enough for a push)
  }

  // 0: the champagne bottle, 1: the cork gun (and its corks as pips)
  setWeapon(w, corks, max) {
    if (this.changed('w', w)) this.weapon.textContent = w === 1 ? 'Cork gun' : 'Champagne bottle';
    if (this.changed('corks', corks)) {
      this.corks.replaceChildren(...Array.from({ length: max }, (_, i) => {
        const pip = document.createElement('i');
        if (i < corks) pip.className = 'on';
        return pip;
      }));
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
