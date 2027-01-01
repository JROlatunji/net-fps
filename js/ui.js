import { CHARACTERS, guestName, guestRole } from './party.js';
import { Lineup } from './lineup.js';
import { ServerBrowser, REGIONS } from './servers.js';

const FORMAT = {
  sensitivity: (v) => `${v.toFixed(1)}×`,
  fov: (v) => `${v}°`,
  volume: (v) => `${v}%`,
  music: (v) => (v === 0 ? 'Off' : `${v}%`), // the djent loop, under Volume
  motion: (v) => (v === 0 ? 'Calm' : `${v}%`), // head bob, shake, kicks and flashes
};

// Bot teammates (js/bot.js BotTeam): the screen you host a room from, and the
// pause menu of a game this page hosts, list them (tap one to remove it) and add one
// as the guest picked from the list. `where` is the box's data-bots; `onChange`
// runs after each change (main.js saves them).
export function showBots(where, team, onChange = () => {}) {
  const box = document.querySelector(`[data-bots="${where}"]`);
  box.hidden = !team;
  if (!team) return;
  const label = guestName;
  const draw = () => {
    const head = document.createElement('div');
    head.className = 'bots-head';
    head.textContent = `Bot teammates · ${team.size} of ${team.max}`;
    const list = document.createElement('div');
    list.className = 'bots-list';
    for (const b of team.list()) {
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = `${label(b.char)} ✕`;
      remove.setAttribute('aria-label', `Remove the ${label(b.char)} bot`);
      remove.onclick = () => {
        team.remove(b.id);
        onChange();
        draw();
      };
      list.append(remove);
    }
    const add = document.createElement('select');
    add.className = 'input bots-add';
    add.setAttribute('aria-label', 'Add a bot teammate');
    add.disabled = team.full;
    add.add(new Option(team.full ? 'No room for more bots' : '+ Add a bot as…', ''));
    const taken = new Set(team.taken.map(guestRole)); // (one of each)
    for (const [id, name] of CHARACTERS) if (id !== 'playtest' && !taken.has(id)) add.add(new Option(name, id));
    add.onchange = () => {
      if (add.value) team.add(add.value);
      onChange();
      draw();
    };
    box.replaceChildren(head, list, add);
  };
  draw();
}

// Screen stack for the menus: push() opens a sub-screen, back() returns to the previous one.
export class UI {
  constructor({ game, settings, onShow, onSolo, onResume, onQuit, onSettingsChange, onHost, onJoin, browse, onRoomHost, onRoomWatch, onRoomJoin, onVoices }) {
    this.onShow = onShow;
    this.root = document.getElementById('menus');
    this.screens = new Map([...this.root.querySelectorAll('.screen')].map((el) => [el.dataset.screen, el]));
    this.stack = [];
    this.browser = new ServerBrowser(this.screens.get('servers'), { browse, onJoin });

    const actions = {
      play: () => this.push('mode'),
      settings: () => this.push('settings'),
      controls: () => this.push('controls'),
      starts: () => this.push('starts'),
      // (co-op by room code while NET's anchor is down; the NET server browser stays at ?net=1)
      coop: () => {
        if (game.titleLevel !== 4 && new URLSearchParams(location.search).has('net')) {
          this.push('servers');
          this.browser.refresh();
        } else {
          this.push('room');
        }
      },
      roomHost: () => onRoomHost(),
      roomWatch: () => onRoomWatch(),
      host: () => this.push('host'),
      back: () => this.back(),
      solo: onSolo,
      resume: onResume,
      voicesTv: () => onVoices(false),
      voicesHere: () => onVoices(true),
      voices: () => onVoices(),
      quit: onQuit,
    };

    this.root.addEventListener('click', (e) => {
      const el = e.target.closest('[data-action]');
      if (el && !el.disabled) actions[el.dataset.action]?.();
    });
    // what the menus sound like
    const pressable = (e) => e.target.closest?.('button, select, input, summary, a');
    this.root.addEventListener('click', (e) => {
      const el = pressable(e);
      if (!el || el.disabled) return;
      const does = el.dataset.action;
      game.sound.sfx(does === 'back' || does === 'quit' ? 'uiBack' : does === 'solo' || does === 'resume' ? 'uiStart' : 'uiClick');
    });
    this.root.addEventListener('pointerover', (e) => {
      const el = pressable(e);
      if (e.pointerType === 'mouse' && el && !el.disabled && !el.contains(e.relatedTarget)) game.sound.sfx('uiMove');
    });
    this.root.addEventListener('input', (e) => e.target.type === 'range' && game.sound.sfx('uiMove'));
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

    const hostRegion = this.root.querySelector('[data-region-options]');
    for (const region of REGIONS) hostRegion.add(new Option(region, region));

    this.root.querySelector('[data-host-form]').addEventListener('submit', (e) => {
      e.preventDefault();
      const form = new FormData(e.target);
      onHost({
        name: form.get('name').trim() || 'My co-op game',
        maxPlayers: Number(form.get('maxPlayers')) || 16,
        map: form.get('map'),
        region: form.get('region'),
        password: form.get('password'),
        friendlyFire: form.get('friendlyFire') === 'on',
      });
    });

    // The wedding party character, picked on the mode screen (saved with the settings)
    const pick = this.root.querySelector('[data-char-pick]');
    pick.style.gridTemplateRows = `repeat(${CHARACTERS.length}, minmax(34px, 1fr))`;
    this.lineup = game.lineup = new Lineup(game, this.screens.get('mode'), CHARACTERS);
    const nameInput = this.screens.get('settings').querySelector('input[name="playerName"]');
    const select = (id) => {
      nameInput.placeholder = guestName(id); // (your name till you type one)
      for (const b of pick.children) {
        const selected = b.dataset.char === id;
        b.classList.toggle('on', selected);
        b.setAttribute('aria-pressed', selected);
      }
      this.lineup.select(id);
      pick.querySelector('.on')?.scrollIntoView({ block: 'nearest' });
    };
    for (const [id, label] of CHARACTERS) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'char-btn';
      button.textContent = label;
      button.dataset.char = id;
      button.addEventListener('click', () => {
        settings.character = id;
        select(id);
        onSettingsChange(settings);
      });

      pick.append(button);
    }

    select(settings.character);
    nameInput.value = settings.playerName;
    nameInput.addEventListener('input', () => {
      settings.playerName = nameInput.value;
      onSettingsChange(settings);
    });

    // on/off settings (PS1 dithering)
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
    this.onShow?.(name);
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
    this.lineup.visible = current === 'mode';
    for (const [name, el] of this.screens) el.classList.toggle('active', name === current);
    this.root.classList.toggle('visible', current !== null);
    if (current) this.screens.get(current).querySelector(current === 'mode' ? '.char-btn.on' : '.menu-list button, .mode-card, .btn')?.focus({ preventScroll: true });
  }
}
