import { HEAP } from './names.js';
import { CHARACTERS, PLAYTEST, guestName, guestRole } from './party.js';
import { Game } from './game.js';
import { loadCast } from './cast.js';
import { Hud } from './hud.js';
import { MUSIC_4, Sound } from './audio.js';
import { UI, showBots } from './ui.js';
import { MAX_BOTS } from './bot.js';
import { CHECKPOINTS } from './level1.js';
import { LAB } from './level2.js';
import { STATION } from './level3.js';
import { BEEHIVE, DESCENT_CP } from './beehiveplan.js';
import { toast } from './toast.js';
import { NetDebug } from './netdebug.js';
import { IS_TOUCH, TouchControls } from './touch.js';

// The page: menus, game states and pointer lock, around js/game.js.
// Test switches on the page URL (for the automated tests in scripts/):
//   ?bot=1      start solo at once with the test bot playing (js/bot.js)
//   ?horde=250  keep that many hotdogs alive (the frame-rate test)
//   ?cp=3       start solo at checkpoint 3 (0 the apartment … 8 before the boss, 9 Shub-Dogoth; for playtesting)
//   ?level=2    level 2, as far as it's built: solo, hosted, or watched (&cp=11: from Quarantine, solo)
//   ?cp=9&sauced  Shub-Dogoth, with you Sauced (else your bot teammates are first)
const params = new URLSearchParams(location.search);
const BOT = params.has('bot');
const BOT_ROUTE = params.get('route') ?? '';
const HORDE = Number(params.get('horde')) || 0;
// the readable-horde test (Dec 17, not approved): hotdogs circle, at most one swings from out of view, wind-ups are heard
const READABLE = params.get('readable') === '1';
// which city: a new one each game (level1.js setMap). ?map=7 for that one, ?map=0 the block laid out by hand
// (the test bot, the frame-rate test and the checkpoints past the fight are on the block, unless told)
// (?level=2: the lab, being built: level2.js)
const pickMap = () => (beehive ? BEEHIVE : level3 ? STATION : level2 ? LAB : params.has('map') ? Math.max(0, Math.floor(Number(params.get('map')) || 0)) : BOT || HORDE || (CP >= 2 && CP < 9) ? 0 : 1 + Math.floor(Math.random() * 1e6));
// (?level=4&cp=28: level 4's start, the way down to Wellington and the Beehive, in the game itself: beehive.js. Any other level 4's Bridezilla's draft, level4.js)
let beehive = params.get('level') === '4' && Number(params.get('cp')) >= DESCENT_CP;
let level4 = params.get('level') === '4' && !beehive;
let level2 = params.get('level') === '2';
let level3 = params.get('level') === '3'; // (level3.js)
let CP = params.has('cp') ? Math.max(0, Math.min(level2 || level3 || beehive ? CHECKPOINTS.length - 1 : 9, Number(params.get('cp')) || 0)) : -1;

const SETTINGS_KEY = 'net-shooter-settings';
// (who you are till you've picked: anybody but Jamal)
const anybody = () => {
  const ids = CHARACTERS.map(([id]) => id).filter((id) => guestRole(id) !== 'groom');
  return ids[Math.floor(Math.random() * ids.length)];
};
const DEFAULT_SETTINGS = { sensitivity: 1, fov: 80, volume: 60, music: 50, motion: 100, native: false, dither: true, wobble: true, playerName: '', bots: [], character: anybody() };

function loadSettings() {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Storage unavailable (private mode etc.); settings just won't persist.
  }
}

// The Wedding Roster models (js/cast.js) load first; any that don't load are
// drawn with the older figures
await loadCast().catch((error) => console.warn('cast: models not loaded', error));

const canvas = document.getElementById('game');
const hud = new Hud();
const sound = new Sound();
if (level2 || level3) sound.setLevel(level3 ? 3 : 2); // (that level's soundtrack, so it isn't level 1's that's fetched)
for (const e of ['click', 'touchend', 'keydown']) addEventListener(e, () => sound.unlock(), true); // (the first of them lets the page make a sound)
const game = new Game(canvas, hud, sound);
// Phone controls on touch screens (js/touch.js): no mouse to capture, so a
// game starts at once, and the on-screen pause button stands in for Esc
const touch = IS_TOUCH ? new TouchControls(game, { onPause: () => state === 'playing' && pause() }) : null;
game.touch = touch;
const settings = loadSettings();
if (!PLAYTEST) settings.character = guestRole(settings.character);
if (/^Player \d{3}$/.test(settings.playerName)) settings.playerName = ''; // (the made-up name everyone used to start with)
game.applySettings(settings);
sound.setMusicVolume(settings.music / 100); // the music's own level (js/audio.js); game.js sets the rest

// 'menu' -> 'starting' (waiting for pointer lock) -> 'playing' <-> 'paused'
let state = 'menu';
let session = null; // co-op over NET (net.js), or null in solo
let connecting = false;

// NET loads only when co-op is opened, so solo never depends on it
let netModule = null;
let netApi = null; // (net.js once loaded: for the F4 panel)
const loadNet = () => (netModule ??= import('./net.js').then((net) => (netApi = net)).catch((error) => {
  netModule = null;
  throw new Error(`Couldn't load NET: ${error.message ?? error}`);
}));

// Co-op by room code (js/p2p.js, PeerJS): loaded when it's opened, as NET is
let p2pModule = null;
const loadP2p = () => (p2pModule ??= import('./p2p.js').catch((error) => {
  p2pModule = null;
  throw new Error(`Couldn't load co-op: ${error.message ?? error}`);
}));

// (none typed: whoever they play, which is the host's say: party.js freeGuest)
const playerName = () => settings.playerName.trim();

// Bot teammates (js/bot.js BotTeam): the guests picked where you host a room or in
// the pause menu, kept with the settings, join each game this page hosts
function restoreBots() {
  if (!game.bots) return;
  // (the TV has the room up and waits: they come with the first person in, or when the button's pushed)
  if (session?.observer) game.bots.hold(() => botPicks.chars);
  else for (const char of botPicks.chars) if (char !== guestRole(settings.character)) game.bots.add(char); // (not whoever you are)
}
document.getElementById('load-bots').addEventListener('click', () => {
  if (!botPicks.size) return pause(); // (none picked: that's where to)
  game.bots?.load();
});
function saveBots() {
  if (!game.bots) return;
  settings.bots = game.bots.list().map((b) => b.char);
  saveSettings(settings);
}

// The saved list, before there's a game: the same shape as BotTeam, for showBots
const botPicks = {
  max: MAX_BOTS,
  // (one of each, and none of them you, unless this is the TV: you're nobody. Before there's a room it could be either, so anybody)
  get chars() { return Array.isArray(settings.bots) ? [...new Set(settings.bots)].filter((c) => (!session || session.observer || c !== guestRole(settings.character)) && CHARACTERS.some(([id]) => id === c)).slice(0, MAX_BOTS) : []; },
  get taken() { return !session || session.observer ? this.chars : [settings.character, ...this.chars]; },
  get size() { return this.chars.length; },
  get full() { return this.size >= MAX_BOTS; },
  list() { return this.chars.map((char, id) => ({ id, char })); },
  add(char) { settings.bots = [...this.chars, char]; },
  remove(id) { settings.bots = this.chars.filter((_, i) => i !== id); },
};

const ui = new UI({
  game,
  settings,
  onShow: (name) => name === 'room' && showBots('room', level4 ? null : botPicks, () => saveSettings(settings)),
  onSolo: startSolo,
  onResume: resume,
  onQuit: quitToMenu,
  onVoices: pickVoices,
  onSettingsChange(next) {
    game.applySettings(next);
    sound.setMusicVolume(next.music / 100);
    saveSettings(next);
  },
  browse: async (onStatus) => (await loadNet()).browseGames(onStatus),
  onRoomHost: () => startCoop(async () => (await loadP2p()).hostGame({ level4, name: playerName(), char: settings.character, map: pickMap(), startCp: CP, onStatus: toast })),
  onRoomWatch: () => startCoop(async () => (await loadP2p()).hostGame({ level4, observer: true, map: pickMap(), startCp: CP, onStatus: toast })),
  onRoomJoin: (code) => startCoop(async () => (await loadP2p()).joinGame({ code, name: playerName(), char: settings.character, onStatus: toast })),
  onHost: (hostSettings) =>
    startCoop((net) => net.hostGame({ game, map: pickMap(), settings: hostSettings, name: playerName(), char: settings.character, onStatus: toast })),
  onJoin: (server, password) =>
    startCoop((net) => net.joinGame({ listing: server.listing, name: playerName(), char: settings.character, password, onStatus: toast })),
});
// Where a game you start or host begins (the Groom, Dec 25: “somewhat hidden but not a secret”): the line at the bottom of the main menu.
// [what it's called, its checkpoint (level1.js CHECKPOINTS; -1: from the top)]. Nothing here gives away who's at the end of level 2
const brideStarts = [['The beginning', -1], ['Wellington to Eastbourne', -5], ['Combine replay', -2], ['Walk & jump tutorial', -3], ['Boss fight', -4]];
if (level4) CP = params.get('mode') === 'combine' ? -2 : params.get('mode') === 'lesson' ? -3 : params.get('mode') === 'fight' ? -4 : params.get('mode') === 'harbour' ? -5 : -1;
const STARTS = [
  { name: 'Level 1 · Broadway', level2: false, from: [['The beginning', -1], ['The cart run', 1], [HEAP, 9]] },
  { name: 'Level 2 · The lab', level2: true, from: [['The beginning', -1], ['The rehearsal', 21], ['The Interns’ office', 11], ['The stores', 15], ['The bar', 19], ['The reactor hall', 20], ['The ending', 22]] },
  { name: 'Level 3 · The space station', level2: false, level3: true, from: [['The opening scene', -1], ['The jumps', 24], ['The altar', 25]] },
  { name: 'Level 4 · Wellington', beehive: true, from: [['The way down', DESCENT_CP], ['The Beehive', DESCENT_CP + 1]] },
  { name: 'Level 4 · Bridezilla · Draft', level4: true, from: brideStarts },
];
// (the right one from the start, or it's the first level's that gets fetched; and if it's straight into level 3's last fight, that's got its own from the first moment, so it's fetched now)
function soundtrack() {
  const last = level3 && CP === 25;
  sound.setLevel(last ? 4 : level3 ? 3 : level2 ? 2 : 1);
  if (last) sound.prime(MUSIC_4);
}
if (level3) soundtrack();
function startFrom(level, cp) {
  level4 = Boolean(level.level4);
  beehive = Boolean(level.beehive);
  level2 = Boolean(level.level2);
  level3 = Boolean(level.level3);
  CP = cp;
  soundtrack();
  // (in the address too, so it's the same if you reload, or send it to somebody)
  const url = new URL(location.href);
  for (const [k, v] of [['mode', level4 ? (cp === -2 ? 'combine' : cp === -3 ? 'lesson' : cp === -4 ? 'fight' : cp === -5 ? 'harbour' : null) : null], ['level', level4 || beehive ? 4 : level3 ? 3 : level2 ? 2 : null], ['cp', cp < 0 ? null : cp]]) v === null ? url.searchParams.delete(k) : url.searchParams.set(k, v);
  history.replaceState(null, '', url);
  showStarts();
}
function showStarts() {
  const at = STARTS.find((l) => Boolean(l.level4) === level4 && Boolean(l.beehive) === beehive && Boolean(l.level2) === level2 && Boolean(l.level3) === level3);
  const phase = at.from.find(([, cp]) => cp === CP);
  game.titleLevel = BOT ? 1 : level4 ? 4 : level3 || beehive ? 3 : level2 ? 2 : 1;
  document.getElementById('eyebrow').textContent = level4 ? 'Bridezilla · Draft' : beehive ? 'Wellington' : level3 ? 'All Hail the Cake' : level2 ? 'No Quenches Please' : 'Hotdog Apocalypse';
  document.getElementById('start-at').textContent = level4 ? 'Level 4 · ' + phase[0] + ' · Draft' : !phase || CP < 0 ? at.name : `${at.name.split(' · ')[0]} · ${phase[0]}`;
  document.getElementById('starts').replaceChildren(...STARTS.flatMap((level) => {
    const h = Object.assign(document.createElement('h3'), { textContent: level.name });
    const row = document.createElement('div');
    for (const [name, cp] of level.from) {
      const b = Object.assign(document.createElement('button'), { type: 'button', className: 'btn' + (level === at && cp === CP ? ' on' : ''), textContent: name });
      if (name.length > 20) b.style.letterSpacing = '0.02em'; // (or it's wider than its button)
      b.addEventListener('click', () => (startFrom(level, cp), ui.back()));
      row.append(b);
    }
    if (level.level4) {
      const notes = Object.assign(document.createElement('p'), { className: 'field-hint',
        textContent: 'Draft playtest · Solo starts at your selection. Co-op starts in the white room, or on the road from Wellington if that’s picked. Bots fill empty seats.' });
      notes.style.marginTop = '12px';
      return [h, row, notes];
    }
    return [h, row];
  }));
  const room = document.querySelector('[data-screen="room"]');
  room.querySelector('.eyebrow').textContent = level4 ? 'Level 4 · Draft · Up to 8 pilots' : 'Co-op · up to 16 players';
  document.querySelector('[data-action="coop"] span').textContent = level4 ? '2–8 pilots · Boss fight' : '2–16 players';
  document.querySelector('[data-action="solo"] span').textContent = level4 ? phase[0] : '1 player';
}
showStarts();

const nyc = params.has('nyc') && !BOT;
if (nyc) {
  game.showWalkup = true;
  ui.hide();
  const cover = document.createElement('section');
  cover.id = 'nyc';
  cover.innerHTML = `<div><small>MANHATTAN &nbsp; / &nbsp; TIMES SQUARE</small>
    <h1>Broadway</h1>
    <p>Start at the cart.</p>
    <button id="walk">Explore freely</button> <button id="combat">Play the level</button>
    <footer>${touch ? 'Landscape · Left thumb moves · Drag right side to look' : 'WASD to move · Mouse to look · Esc to pause'}</footer></div>`;
  document.body.append(cover);
  for (const id of ['walk','combat']) document.getElementById(id).onclick = () => {
    game.explore = id === 'walk';
    document.body.classList.toggle('exploring', game.explore);
    cover.remove();
    startSolo();
  };
} else ui.show('main');

function lockPointer() {
  if (touch) {
    startTouchPlay();
    return;
  }
  try {
    const request = canvas.requestPointerLock();
    request?.catch?.(() => lockFailed());
  } catch {
    lockFailed();
  }
}

// On a phone: fullscreen and landscape where the browser allows it (Android
// does; iPhone Safari doesn't, and shows "Turn your phone sideways" in portrait)
function startTouchPlay() {
  const root = document.documentElement;
  if (!document.fullscreenElement && root.requestFullscreen) {
    root.requestFullscreen({ navigationUI: 'hide' })
      .then(() => screen.orientation?.lock?.('landscape'))
      .catch(() => {});
  }
  state = 'playing';
  ui.hide();
  touch.show();
  game.setActive(true);
}

// The TV: nothing to steer, so no pointer lock. Kept awake; fullscreen is left
// to whoever's at it (F11), not forced (the Groom, Dec 22)
function watch() {
  hud.show();
  ui.hide();
  state = 'playing';
  game.setActive(true);
  stayAwake();
}
let awake = null;
async function stayAwake() {
  if (!session?.observer || document.hidden || (awake && !awake.released)) return;
  awake = await navigator.wakeLock?.request('screen').catch(() => null);
}
document.addEventListener('visibilitychange', stayAwake); // (the browser drops it when the tab's hidden)
// (Esc or a click opens the menu)
const stopWatching = () => session?.observer && state === 'playing' && pause();
document.addEventListener('keydown', (e) => e.key === 'Escape' && stopWatching());

function lockFailed() {
  if (state !== 'starting') return;
  pause();
  toast('Click Resume to capture the mouse.');
}

async function enterBride(room) {
  if (state === 'bride' || state === 'loading-bride') return;
  state = 'loading-bride';
  ui.hide();
  let mountBride;
  try {
    ({ mountBride } = await import('./level4.js'));
  } catch (error) {
    quitToMenu();
    toast('Could not load Level 4. Please refresh and try again.');
    console.error(error);
    return;
  }
  if (room && session?.room !== room) return;
  hud.hide();
  state = 'bride';
  game.setActive(false);
  sound.setMusicVolume(0);
  game.level4 = mountBride(game, room, CP, quitToMenu, settings);
  game.resize();
  if (session?.observer) stayAwake();
}

function startSolo() {
  if (level4) return enterBride();
  sound.unlock();
  game.startSolo({ name: playerName() || guestName(settings.character), hordeTarget: HORDE, startCp: CP, readable: READABLE, char: settings.character, map: pickMap() });
  if (game.net?.world) game.net.world.saucedFirst = params.has('sauced');
  restoreBots();
  document.getElementById('pause-mode').textContent = 'Solo';
  hud.show();
  ui.hide();
  state = 'starting';
  lockPointer();
}

async function startCoop(open) {
  if (connecting) return;
  connecting = true;
  sound.unlock();
  try {
    session = await open(open.length ? await loadNet() : undefined);
  } catch (error) {
    console.error(error);
    toast(error.message ?? String(error));
    return;
  } finally {
    connecting = false;
  }
  session.onEnd((reason) => {
    toast(reason);
    quitToMenu();
  });
  if (session.room) return enterBride(session.room);
  game.startCoop(session);
  restoreBots();
  document.getElementById('pause-mode').textContent = 'Co-op';
  if (session.observer) return watch();
  if (session.code) toast(session.isHost ? `Hosting. Your room code is ${session.code}: send it to your friends.` : `Joined room ${session.code}.`, 8);
  else toast(session.isHost ? 'Hosting. Others can find your game in the server browser.' : 'Joined the game.');
  const char = session.roster()[session.myId]?.char;
  if (char && guestRole(char) !== guestRole(settings.character)) toast(`${guestName(settings.character)} is taken. You’re the ${guestName(char)}.`, 8);
  // (a TV in the room says all the lines already: ask, once a room, if they want them here too. Quiet till they've said)
  if (session.tv) {
    const said = voicesFor(session.code);
    sound.setVoices(said === true);
    if (said === null) {
      state = 'paused';
      game.setActive(false);
      return ui.show('tv');
    }
  }
  begin();
}

function begin() {
  hud.show();
  ui.hide();
  state = 'starting';
  lockPointer();
}

// Where the voices come out, in a game that's on a TV: what they chose for this room, or null
const VOICES_KEY = 'voices-here:';
function voicesFor(code) {
  try {
    const v = sessionStorage.getItem(VOICES_KEY + code);
    return v === null ? null : v === '1';
  } catch {
    return null;
  }
}
// here: true, on this device as well; false, only on the TV; nothing: swap (the pause menu)
function pickVoices(here = !sound.voicesOn) {
  if (!session?.tv) return;
  const asked = ui.current === 'tv';
  sound.setVoices(here);
  try {
    sessionStorage.setItem(VOICES_KEY + session.code, here ? '1' : '0');
  } catch {}
  showVoices();
  if (!asked) return;
  sound.unlock();
  begin();
}
function showVoices() {
  const b = document.getElementById('pause-voices');
  b.hidden = !session?.tv;
  b.textContent = sound.voicesOn ? 'Voices: on this device too' : 'Voices: only on the TV';
}

// The pause menu shows the room code big, for reading out or copying onto
// another phone: the host's own, or the one a guest joined with. (A game
// from the server browser has no code, so the box stays hidden.)
function showRoomCode() {
  const box = document.getElementById('pause-code');
  const code = session?.code ?? '';
  box.hidden = !code;
  if (!code) return;
  document.getElementById('pause-code-label').textContent = session.isHost ? 'Room code · friends type this to join' : 'Room code';
  document.getElementById('pause-code-value').textContent = code;
}

function pause() {
  state = 'paused';
  touch?.hide();
  game.setActive(false);
  if (session) document.getElementById('pause-mode').textContent = `Co-op · ${session.label}`;
  showRoomCode();
  showVoices();
  // (still waiting for them: change who's picked)
  if (game.bots?.later) showBots('pause', botPicks, () => saveSettings(settings));
  else showBots('pause', game.bots, saveBots);
  ui.show('pause');
}

function resume() {
  sound.unlock();
  if (session?.observer) return watch();
  state = 'starting';
  ui.hide();
  lockPointer();
}

function quitToMenu() {
  sound.setVoices(true);
  if (nyc) return location.reload();
  state = 'menu';
  touch?.hide();
  if (document.pointerLockElement) document.exitPointerLock();
  if (game.level4) {
    game.level4.close();
    game.level4 = null;
    game.resize();
    sound.setMusicVolume(settings.music / 100);
  } else game.toMenu();
  if (session) {
    session.leave().catch((e) => console.warn('leave:', e));
    session = null;
  }
  awake?.release();
  awake = null;
  hud.hide();
  ui.show('main');
}

document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement === canvas) {
    state = 'playing';
    ui.hide();
    game.setActive(true);
  } else if (state === 'playing') {
    // Esc (or alt-tab) released the mouse
    pause();
  }
});
document.addEventListener('pointerlockerror', () => state !== 'bride' && lockFailed()); // (level 4's got a pointer of its own: hangar.js)

// A phone switching apps or locking its screen pauses the game (on a
// computer, losing the pointer lock does that)
document.addEventListener('visibilitychange', () => {
  if (touch && document.hidden && state === 'playing') pause();
});

// Leaving the page: tell the others
window.addEventListener('pagehide', () => session?.leave());

// Connection details for the devtools console
window.netDebug = () => session?.debug();

// F4: the network debug panel (js/netdebug.js), anywhere: the frame rate,
// NET, this node, and in co-op each link with its latency and traffic. It
// never loads NET itself: in solo it says NET isn't loaded.
const netPanel = new NetDebug({
  net: () => netApi,
  session: () => session,
  player: () => playerName() || guestName(settings.character),
});
document.addEventListener('keydown', (e) => {
  if (e.code !== 'F4' || e.repeat || e.altKey) return;
  e.preventDefault();
  netPanel.toggle();
});

// The test bot: straight into solo, no pointer lock needed
if (BOT) {
  game.startSolo({ name: 'Test bot', bot: { route: BOT_ROUTE }, hordeTarget: HORDE, startCp: CP, readable: READABLE, map: pickMap() });
  hud.show();
  ui.hide();
  state = 'playing';
  game.setActive(true);
}
// (for the tests: frame rate, hotdogs alive, kills)
window.__game = game;

// Fallback if the lock request was ignored without an error
canvas.addEventListener('click', () => {
  if (state === 'starting') lockPointer();
  else stopWatching();
});
