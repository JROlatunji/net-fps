import { ServerBrowser, REGIONS } from './servers.js';

const FORMAT = {
  sensitivity: (v) => `${v.toFixed(1)}×`,
  fov: (v) => `${v}°`,
  volume: (v) => `${v}%`,
  motion: (v) => (v === 0 ? 'Calm' : `${v}%`), // head bob, shake, kicks and flashes
};

// The seven wedding party characters (pcmodels.js ids), as the models page names them
export const CHARACTERS = [
  ['groom', 'Jamal the Groom'],
  ['bestman', 'Best Man'],
  ['manager', 'Venue Manager'],
  ['crasher', 'Wedding Crasher'],
  ['photo', 'Photographer'],
  ['caterer', 'Caterer'],
  ['dj', 'Wedding DJ'],
];

// Screen stack for the menus: push() opens a sub-screen, back() returns to the previous one.
export class UI {
  constructor({ settings, onSolo, onResume, onQuit, onSettingsChange, onHost, onJoin, browse, onRoomHost, onRoomJoin, onPartySolo, onPartyHost }) {
    this.root = document.getElementById('menus');
    this.screens = new Map([...this.root.querySelectorAll('.screen')].map((el) => [el.dataset.screen, el]));
    this.stack = [];
    this.browser = new ServerBrowser(this.screens.get('servers'), { browse, onJoin });

    const actions = {
      play: () => this.push('mode'),
      settings: () => this.push('settings'),
      controls: () => this.push('controls'),
      // (co-op by room code while NET's anchor is down; the NET server browser stays at ?net=1)
      coop: () => {
        if (new URLSearchParams(location.search).has('net')) {
          this.push('servers');
          this.browser.refresh();
        } else {
          this.push('room');
        }
      },
      roomHost: () => onRoomHost(),
      // the party minigame test ("The usual?"): practice solo, or a room code
      party: () => this.push('party'),
      partySolo: () => onPartySolo(),
      partyHost: () => onPartyHost(),
      host: () => this.push('host'),
      back: () => this.back(),
      solo: onSolo,
      resume: onResume,
      quit: onQuit,
    };

    this.root.addEventListener('click', (e) => {
      const el = e.target.closest('[data-action]');
      if (el && !el.disabled) actions[el.dataset.action]?.();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.stack.length > 1) this.back();
    });

    const roomForm = this.root.querySelector('[data-room-form]');
    const codeInput = roomForm.querySelector('input[name="code"]');
    codeInput.addEventListener('input', () => {
      codeInput.value = codeInput.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
    });
    roomForm.addEventListener('submit', (e) => {
      e.preventDefault();
      onRoomJoin(codeInput.value);
    });
    // (joining a party room is the same as joining any room: the host's world decides the game)
    const partyForm = this.root.querySelector('[data-party-form]');
    const partyCode = partyForm.querySelector('input[name="code"]');
    partyCode.addEventListener('input', () => {
      partyCode.value = partyCode.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
    });
    partyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      onRoomJoin(partyCode.value);
    });

    const hostRegion = this.root.querySelector('[data-region-options]');
    for (const region of REGIONS) hostRegion.add(new Option(region, region));

    this.root.querySelector('[data-host-form]').addEventListener('submit', (e) => {
      e.preventDefault();
      const form = new FormData(e.target);
      onHost({
        name: form.get('name').trim() || 'My co-op game',
        maxPlayers: Number(form.get('maxPlayers')) || 4,
        map: form.get('map'),
        region: form.get('region'),
        password: form.get('password'),
        friendlyFire: form.get('friendlyFire') === 'on',
      });
    });

    // The wedding party character, picked on the mode screen (saved with the settings)
    const pick = this.root.querySelector('[data-char-pick]');
    for (const [id, label] of CHARACTERS) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'char-btn';
      button.textContent = label;
      button.dataset.char = id;
      button.addEventListener('click', () => {
        settings.character = id;
        for (const b of pick.children) b.classList.toggle('on', b.dataset.char === id);
        onSettingsChange(settings);
      });
      button.classList.toggle('on', settings.character === id);
      pick.append(button);
    }

    const nameInput = this.screens.get('settings').querySelector('input[name="playerName"]');
    nameInput.value = settings.playerName;
    nameInput.addEventListener('input', () => {
      settings.playerName = nameInput.value;
      onSettingsChange(settings);
    });

    // on/off settings (Retro pixels)
    for (const input of this.screens.get('settings').querySelectorAll('input[type="checkbox"]')) {
      input.checked = Boolean(settings[input.name]);
      input.addEventListener('change', () => {
        settings[input.name] = input.checked;
        onSettingsChange(settings);
      });
    }

    for (const input of this.screens.get('settings').querySelectorAll('input[type="range"]')) {
      const output = input.parentElement.querySelector('output');
      const key = input.name;
      input.value = settings[key];
      output.textContent = FORMAT[key](settings[key]);
      input.addEventListener('input', () => {
        settings[key] = Number(input.value);
        output.textContent = FORMAT[key](settings[key]);
        onSettingsChange(settings);
      });
    }
  }

  get current() {
    return this.stack[this.stack.length - 1] ?? null;
  }

  show(name) {
    this.stack = [name];
    this.render();
  }

  push(name) {
    this.stack.push(name);
    this.render();
  }

  back() {
    if (this.stack.length < 2) return;
    this.stack.pop();
    this.render();
  }

  hide() {
    this.stack = [];
    this.render();
  }

  render() {
    const current = this.current;
    for (const [name, el] of this.screens) el.classList.toggle('active', name === current);
    this.root.classList.toggle('visible', current !== null);
    if (current) this.screens.get(current).querySelector('.menu-list button, .mode-card, .btn')?.focus({ preventScroll: true });
  }
}
