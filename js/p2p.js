import { PLAYTEST, freeGuest, guestName } from './party.js';
import { CAPACITY, uniqueName } from './team.js';
// Co-op by room code, over PeerJS (WebRTC data channels; PeerJS's free cloud
// server only introduces the browsers, and its TURN relays when a direct link
// can't be made). Used while NET's public anchor is down (see net.js).
//
// The host's page runs the whole world (sim.js), as solo does, and sends it
// to each player 30 times a second. Players send their inputs; each predicts
// their own movement with the same stepPlayer the host runs, and replays the
// inputs the host hasn't confirmed yet onto each snapshot (as NET's netcode did).
// Sessions have the same shape as net.js hostGame / joinGame (see Game.startCoop).

import { Peer } from 'peerjs';
import { TICK, addPlayer, applyInput, createWorld, parseInput, removePlayer, replay, spawnState, stepPlayer, tickWorld, worldEntities } from './sim.js';

const PREFIX = 'tddup-party-v2-'; // (PeerJS ids are shared by every site that uses its server)
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // (no I or O: they read as 1 and 0)
const MAX_PLAYERS = CAPACITY;
const COLORS = [0x3d7bd9, 0x3dbf5a, 0xe0a526, 0x9b4dd9];
const CHARACTER_IDS = ['groom', 'manager', 'crasher', 'photo', 'caterer', 'bestman', 'dj', 'maid', 'flower', 'ring', 'bartender', 'ex', ...(PLAYTEST ? ['playtest'] : [])];
const SEND_EVERY = 1000 / 30; // ms between snapshots
const BACKLOG = 256 * 1024; // bytes queued on a link before snapshots to it are skipped
const MAX_INPUTS = 8; // inputs a player may spend per tick (a stalled link doesn't fast-forward them)
const TIMEOUT = 8000; // ms without a word from a player (or the host) before they're gone

const cleanName = (v, fallback = 'Player') =>
  String(v ?? '').replace(/[^\p{L}\p{N} _.'#-]/gu, '').trim().slice(0, 24) || fallback;
const cleanChar = (v) => (CHARACTER_IDS.includes(v) ? v : 'groom');
export const cleanCode = (v) => String(v ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
const newCode = () => Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');

function openPeer(id, onStatus) {
  onStatus('Connecting…');
  return new Promise((resolve, reject) => {
    const peer = new Peer(id, { debug: 1 });
    const fail = (error) => {
      peer.destroy();
      reject(error);
    };
    const timer = setTimeout(() => fail(Object.assign(new Error('timeout'), { type: 'timeout' })), 15000);
    peer.once('open', () => {
      clearTimeout(timer);
      peer.off('error', fail);
      resolve(peer);
    });
    peer.once('error', (error) => {
      clearTimeout(timer);
      fail(error);
    });
  });
}

const why = (error) => ({
  'peer-unavailable': 'No game with that code. Check the code with the host.',
  network: "Couldn't reach the connection server. Check your internet and try again.",
  'server-error': "Couldn't reach the connection server. Try again in a moment.",
  'socket-error': "Couldn't reach the connection server. Try again in a moment.",
  'browser-incompatible': "This browser can't do co-op (no WebRTC). Try Chrome or Safari.",
  timeout: 'Timed out connecting. Try again.',
}[error?.type] ?? `Couldn't connect (${error?.type ?? error?.message ?? error}).`);

// --- Hosting --------------------------------------------------------------------

// `observer`: the TV at the party. It runs the game and shows it (game.js
// observe), with no player of its own, and time stands still until there's one.
export async function hostGame({ name, char, observer = false, onStatus = () => {} }) {
  let peer = null;
  let code = '';
  for (let tries = 0; !peer; tries++) {
    code = newCode();
    try {
      peer = await openPeer(PREFIX + code, onStatus);
    } catch (error) {
      if (error?.type !== 'unavailable-id' || tries >= 4) throw new Error(why(error));
    }
  }

  const myId = observer ? 'tv' : 'host';
  const world = createWorld({ seed: Math.floor(Math.random() * 2 ** 31) });
  const roster = {};
  if (!observer) {
    roster[myId] = { name: cleanName(name, guestName(char)), color: COLORS[0], kills: 0, char: cleanChar(char) };
    addPlayer(world, myId, undefined, roster[myId].char);
  }
  const players = new Map(); // id → { conn, queue: [inputs], ack, heard }
  let closed = false;

  const freeColor = () => {
    const used = new Set(Object.values(roster).map((p) => p.color));
    return COLORS.find((c) => !used.has(c)) ?? COLORS[0];
  };
  const drop = (id) => {
    const p = players.get(id);
    if (!p) return;
    players.delete(id);
    p.conn.close();
    removePlayer(world, id);
    delete roster[id];
  };

  let joined = 0;
  peer.on('connection', (conn) => {
    const id = `p${++joined}`; // the host names each guest: peer ids can look alike
    conn.on('open', () => {
      if (closed) return conn.close();
      if (Math.max(players.size + (observer ? 0 : 1), world.players.size) >= MAX_PLAYERS && !players.has(id)) { // (bot teammates count: js/bot.js)
        conn.send({ t: 'full' });
        setTimeout(() => conn.close(), 500);
        return;
      }
      players.set(id, { conn, queue: [], ack: 0, heard: performance.now(), id });
      conn.send({ t: 'welcome', id });
    });
    conn.on('data', (m) => {
      const p = players.get(id);
      if (!p || p.conn !== conn || !m || typeof m !== 'object') return;
      p.heard = performance.now();
      if (m.t === 'hello') {
        p.zip = !!m.zip;
        // (a bot playing them makes way: js/bot.js)
        const others = Object.entries(roster).filter(([other, r]) => other !== id && !r.bot).map(([, r]) => r);
        const char = roster[id]?.char ?? freeGuest(cleanChar(m.char), others.map((r) => r.char));
        roster[id] = {
          name: uniqueName(cleanName(m.name, guestName(char)), others.map((r) => r.name)),
          color: roster[id]?.color ?? freeColor(),
          kills: roster[id]?.kills ?? 0,
          char,
        };
        if (!world.players.has(id)) addPlayer(world, id, undefined, roster[id].char); // at the current checkpoint, beside the others
      } else if (m.t === 'i' && Array.isArray(m.l)) {
        for (const [s, i] of m.l) {
          if (Number.isFinite(s) && s > p.ack && p.queue.length < 64) p.queue.push([s, i]);
        }
      } else if (m.t === 'bye') {
        drop(id);
      }
    });
    conn.on('close', () => {
      if (players.get(id)?.conn === conn) drop(id);
    });
    conn.on('error', () => {});
  });
  // (losing PeerJS's server only stops new joins: the game's links stay up)
  peer.on('disconnected', () => {
    if (!closed) peer.reconnect();
  });
  peer.on('error', (error) => console.warn('host peer:', error?.type, error));

  // Tick at 30 Hz. Large rooms share one compressed world frame at 15 Hz.
  let frame = 0,
    encoding = false;
  async function broadcast() {
    if (encoding || !players.size) return;
    const peers = [...players.values()].filter((p) => roster[p.id] && (p.conn.dataChannel?.bufferedAmount ?? 0) < BACKLOG);
    if (!peers.length) return;
    const packet = { k: world.kills, r: roster, e: worldEntities(world) };
    const acks = peers.map((p) => p.ack);
    let zip;
    if (players.size >= 4 && typeof CompressionStream !== 'undefined' && peers.some((p) => p.zip)) {
      encoding = true;
      try {
        const data = new Blob([JSON.stringify(packet)]).stream().pipeThrough(new CompressionStream('gzip'));
        zip = await new Response(data).arrayBuffer();
      } catch {
      } finally {
        encoding = false;
      }
    }
    peers.forEach((p, i) => {
      if (!p.conn.open) return;
      try {
        p.conn.send({ t: 's', ack: acks[i], ...(zip && p.zip ? { zip } : packet) });
      } catch (error) {
        console.warn('send:', error);
      }
    });
  }
  let last = performance.now();
  const timer = setInterval(() => {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, TICK * 3);
    last = now;
    for (const p of [...players.values()]) {
      if (now - p.heard > TIMEOUT) {
        drop(p.id);
        continue;
      }
      if (!roster[p.id]) continue; // (not said hello yet)
      for (const [s, i] of p.queue.splice(0, MAX_INPUTS)) {
        applyInput(world, p.id, parseInput(i));
        p.ack = s;
      }
    }
    if (world.players.size) tickWorld(world, dt);
    for (const [id, p] of world.players) if (roster[id]) roster[id].kills = p.c.kills;
    if (players.size < 4 || ++frame % 2 === 0) broadcast();
  }, SEND_EVERY);

  return {
    myId,
    isHost: true,
    observer,
    replay: () => replay(world), // (the TV's: a player's goes in their input)
    code,
    get label() {
      return `Room ${code} · ${players.size + (observer ? 0 : 1)} playing`;
    },
    roster: () => roster,
    world, // (for bot teammates, js/bot.js BotTeam)
    teamKills: () => world.kills,
    entities: () => worldEntities(world),
    // The host's own player is authoritative: apply its input directly
    input: (i) => !observer && applyInput(world, myId, parseInput(i)),
    onEnd: () => {}, // the host's game only ends when the host leaves
    debug: () => ({ code, players: [...players.keys()], horde: world.horde.alive }),
    leave: async () => {
      if (closed) return;
      closed = true;
      clearInterval(timer);
      for (const p of players.values()) {
        try {
          p.conn.send({ t: 'end' });
        } catch {}
      }
      setTimeout(() => peer.destroy(), 300);
    },
  };
}

// --- Joining --------------------------------------------------------------------

export async function joinGame({ code, name, char, onStatus = () => {} }) {
  code = cleanCode(code);
  if (code.length !== 4) throw new Error('Type the 4-letter room code from the host.');
  const peer = await openPeer(undefined, onStatus).catch((error) => { throw new Error(why(error)); });
  onStatus(`Joining room ${code}…`);

  let myId = null;
  let snap = null; // the last snapshot: { e, r, k }
  let latest = -1;
  let predicted = null; // our own movement, predicted
  const pending = []; // [seq, input] the host hasn't confirmed
  let seq = 0;
  let outbox = [];
  let heard = performance.now();
  let endListener = (reason) => console.warn(reason);
  let ended = false;
  let rtt = null;
  let sentAt = new Map();

  const conn = peer.connect(PREFIX + code, { reliable: true, serialization: 'binary' });
  const end = (reason) => {
    if (ended) return;
    ended = true;
    clearInterval(timer);
    peer.destroy();
    endListener(reason);
  };

  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => fail({ type: 'timeout' }), 20000);
    function fail(error) {
      clearTimeout(timeout);
      peer.destroy();
      reject(new Error(why(error)));
    }
    peer.once('error', fail);
    conn.on('error', fail);
    conn.on('data', function first(m) {
      if (m?.t === 'full') return fail({ type: 'full', message: 'That game is full.' });
      if (m?.t === 'welcome') {
        myId = String(m.id);
        conn.send({ t: 'hello', zip: typeof DecompressionStream !== 'undefined', name: cleanName(name, ''), char: cleanChar(char) }); // (no name typed: the host calls you by your character)
        onStatus('Loading the level…');
      }
      if (m?.t === 's' && myId) {
        clearTimeout(timeout);
        peer.off('error', fail);
        conn.off('data', first);
        receive(m).then(resolve, reject);
      }
    });
  }).catch((error) => {
    if (/full/.test(error.message)) throw new Error('That game is full (16 players).');
    throw error;
  });

  async function receive(m) {
    if (m.zip) {
      const stream = new Blob([m.zip]).stream().pipeThrough(new DecompressionStream('gzip'));
      Object.assign(m, await new Response(stream).json());
    }
    if (m.e && m.e['d:0'].time < latest) return;
    if (m.e) latest = m.e['d:0'].time;
    heard = performance.now();
    if (m.t === 'end') return end('The host closed the game.');
    if (m.t !== 's' || !m.e) return;
    snap = m;
    const t = sentAt.get(m.ack);
    if (t !== undefined) {
      rtt = rtt === null ? heard - t : rtt * 0.8 + (heard - t) * 0.2;
      sentAt = new Map([...sentAt].filter(([s]) => s > m.ack));
    }
    // reconcile: the host's word on our movement, then the inputs it hasn't had yet
    while (pending.length && pending[0][0] <= m.ack) pending.shift();
    const base = m.e[myId];
    if (base) {
      predicted = base;
      for (const [, i] of pending) predicted = stepPlayer(predicted, i);
    }
  }
  conn.on('data', receive);
  conn.on('close', () => end('Lost the connection to the host.'));

  // inputs go out in small batches (about every 33 ms), each a step the host replays in order
  const timer = setInterval(() => {
    if (performance.now() - heard > TIMEOUT) return end('Lost the connection to the host.');
    if (!outbox.length || !conn.open) return;
    try {
      conn.send({ t: 'i', l: outbox });
    } catch {}
    outbox = [];
  }, SEND_EVERY);

  return {
    get myId() { return myId; },
    isHost: false,
    code,
    get label() { return rtt === null ? `Room ${code}` : `Room ${code} · ${Math.round(rtt)} ms`; },
    roster: () => snap?.r ?? {},
    teamKills: () => snap?.k ?? 0,
    entities: () => {
      if (!snap) return {};
      return predicted ? { ...snap.e, [myId]: predicted } : snap.e;
    },
    input: (raw) => {
      const i = parseInput(raw);
      seq += 1;
      pending.push([seq, i]);
      if (pending.length > 240) pending.shift(); // (the host has stopped listening: don't grow forever)
      sentAt.set(seq, performance.now());
      outbox.push([seq, raw]);
      predicted = stepPlayer(predicted ?? snap?.e?.[myId] ?? spawnState(), i);
    },
    onEnd: (fn) => { endListener = fn; },
    debug: () => ({ code, myId, rtt, pending: pending.length }),
    leave: async () => {
      if (ended) return;
      ended = true;
      clearInterval(timer);
      try { conn.send({ t: 'bye' }); } catch {}
      setTimeout(() => peer.destroy(), 300);
    },
  };
}
