import { Game } from './game.js';
import { loadCast } from './cast.js';
import { Hud } from './hud.js';
import { Sound } from './audio.js';
import { UI } from './ui.js';
import { toast } from './toast.js';
import { NetDebug } from './netdebug.js';
import { startNetRain } from './netrain.js';
import { IS_TOUCH, TouchControls } from './touch.js';

// The page: menus, game states and pointer lock, around js/game.js.
// Test switches on the page URL (for the automated tests in scripts/):
//   ?bot=1      start solo at once with the test bot playing (js/bot.js)
//   ?horde=250  keep that many hotdogs alive (the frame-rate test)
//   ?cp=3       start solo at checkpoint 3 (0 the apartment … 8 before the boss; for playtesting)
//   ?bot=1&pick=2&route=roofs  the weapon-pick test: the bot takes a prop (1 the
//               confetti cannon, 2 the bouquet) and the roofs (or route=street)
const params = new URLSearchParams(location.search);
const BOT = params.has('bot');
const BOT_PICK = Number(params.get('pick')) || 0;
const BOT_ROUTE = params.get('route') ?? '';
const HORDE = Number(params.get('horde')) || 0;
// the readable-horde test (Dec 17, not approved): hotdogs circle, at most one swings from out of view, wind-ups are heard
const READABLE = params.get('readable') === '1';
const CP = params.has('cp') ? Math.max(0, Math.min(8, Number(params.get('cp')) || 0)) : -1;

const SETTINGS_KEY = 'net-shooter-settings';
const DEFAULT_SETTINGS = { sensitivity: 1, fov: 80, volume: 60, motion: 100, dither: true, wobble: true, playerName: `Player ${Math.floor(Math.random() * 900) + 100}`, character: ['manager', 'crasher', 'photo', 'caterer', 'bestman', 'dj'][Math.floor(Math.random() * 6)] };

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
const game = new Game(canvas, hud, sound);
// Phone controls on touch screens (js/touch.js): no mouse to capture, so a
// game starts at once, and the on-screen pause button stands in for Esc
const touch = IS_TOUCH ? new TouchControls(game, { onPause: () => state === 'playing' && pause() }) : null;
game.touch = touch;
const settings = loadSettings();
game.applySettings(settings);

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

const playerName = () => settings.playerName.trim() || 'Player';

const ui = new UI({
  settings,
  onSolo: startSolo,
  onResume: resume,
  onQuit: quitToMenu,
  onSettingsChange(next) {
    game.applySettings(next);
    saveSettings(next);
  },
  browse: async (onStatus) => (await loadNet()).browseGames(onStatus),
  onRoomHost: () => startCoop(async () => (await loadP2p()).hostGame({ name: playerName(), char: settings.character, onStatus: toast })),
  onRoomJoin: (code) => startCoop(async () => (await loadP2p()).joinGame({ code, name: playerName(), char: settings.character, onStatus: toast })),
  onHost: (hostSettings) =>
    startCoop((net) => net.hostGame({ game, settings: hostSettings, name: playerName(), char: settings.character, onStatus: toast })),
  onJoin: (server, password) =>
    startCoop((net) => net.joinGame({ listing: server.listing, name: playerName(), char: settings.character, password, onStatus: toast })),
});
const nyc = params.has('nyc') && !BOT;
if (nyc) {
  ui.hide();
  const { buildBlock } = await import('./nyc.js');
  game.city = buildBlock(game.scene); game.esb.visible = false;
  const cover = document.createElement('section');
  cover.id = 'nyc';
  cover.innerHTML = `<div><small>MANHATTAN &nbsp; / &nbsp; TIMES SQUARE</small>
    <h1>Broadway</h1>
    <p>Start at the cart. Explore the block or fight your way<br> from the apartment to the bodega.</p>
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
startNetRain(); // (the NET card's packet rain, see js/netrain.js)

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

function lockFailed() {
  if (state !== 'starting') return;
  pause();
  toast('Click Resume to capture the mouse.');
}

function startSolo() {
  sound.unlock();
  game.startSolo({ name: playerName(), hordeTarget: HORDE, startCp: CP, readable: READABLE, char: settings.character });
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
  game.startCoop(session);
  document.getElementById('pause-mode').textContent = 'Co-op';
  if (session.code) toast(session.isHost ? `Hosting. Your room code is ${session.code}: send it to your friends.` : `Joined room ${session.code}.`, 8);
  else toast(session.isHost ? 'Hosting. Others can find your game in the server browser.' : 'Joined the game.');
  hud.show();
  ui.hide();
  state = 'starting';
  lockPointer();
}

function pause() {
  state = 'paused';
  touch?.hide();
  game.setActive(false);
  if (session) document.getElementById('pause-mode').textContent = `Co-op · ${session.label}`;
  ui.show('pause');
}

function resume() {
  sound.unlock();
  state = 'starting';
  ui.hide();
  lockPointer();
}

function quitToMenu() {
  if (nyc) return location.reload();
  state = 'menu';
  touch?.hide();
  if (document.pointerLockElement) document.exitPointerLock();
  game.toMenu();
  if (session) {
    session.leave().catch((e) => console.warn('leave:', e));
    session = null;
  }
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
document.addEventListener('pointerlockerror', lockFailed);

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
  player: playerName,
});
document.addEventListener('keydown', (e) => {
  if (e.code !== 'F4' || e.repeat || e.altKey) return;
  e.preventDefault();
  netPanel.toggle();
});

// The test bot: straight into solo, no pointer lock needed
if (BOT) {
  game.startSolo({ name: 'Test bot', bot: { pick: BOT_PICK, route: BOT_ROUTE }, hordeTarget: HORDE, startCp: CP, readable: READABLE });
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
});
