// The Covenant's fight, heard. It listens to the same snapshots the screen
// draws, so the host, the guests and a TV all hear the same blows.
// The samples are the game's own (audio/sounds.bin, scripts/sounds.py); the
// music is Jamal's Hard-Wired Pursuit, which plays under level 3's last fight
// just before this: from the top as the party combines, then round its metal
// breakdown (BREAKDOWN in js/levelsong.js, copied here to keep this page small).
import { TUNE } from './ragdoll.js';

const PACK = 'audio/sounds.bin';
const SONG = 'audio/hard-wired-pursuit.mp3';
const BREAKDOWN = { at: 48.00646, long: 32 };
const MUSIC = 0.42, UNDER = 0.16; // its level in the fight, and under the menus and the result

// IMA ADPCM, 4 bits a sample: the same as unpack() in js/audio.js.
const INDEX = [-1, -1, -1, -1, 2, 4, 6, 8];
const STEPS = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767];
function unpack(bytes, at, out) {
  let v = 0, k = 0;
  for (let i = 0; i < out.length; i++) {
    const c = i & 1 ? bytes[at + (i >> 1)] >> 4 : bytes[at + (i >> 1)] & 15;
    const s = STEPS[k];
    const d = (s >> 3) + (c & 4 ? s : 0) + (c & 2 ? s >> 1 : 0) + (c & 1 ? s >> 2 : 0);
    v = Math.max(-32768, Math.min(32767, c & 8 ? v - d : v + d));
    k = Math.max(0, Math.min(88, k + INDEX[c & 7]));
    out[i] = v / 32768;
  }
}

// What each moment of the fight sounds like: [sample, level, pitch]
const SOUNDS = {
  start: [['uiStart', 0.8, 1]],
  dock: [['clang', 0.7, 0.8], ['appear', 0.35, 1.2]],
  strike: [['heavy', 1, 0.75], ['hitShield', 0.7, 0.6]],
  flinch: [['sdFlinch', 0.8, 0.85]],
  block: [['clang', 0.9, 1.1]],
  hurt: [['hitShield', 0.8, 0.5], ['box', 0.6, 0.6]],
  fall: [['sdLand', 0.9, 1.15], ['clang', 0.6, 0.55]],
  rise: [['stepMetal', 0.7, 0.5]],
  step: [['stepMetal', 0.45, 0.55]],
  shot: [['sdLash', 0.8, 0.8]],
  lunge: [['sdRoar', 0.75, 1.2]],
  rage: [['sdRear', 1, 0.9]],
  win: [['sdChoke', 1, 0.9], ['clear', 0.9, 1]],
  lose: [['wipe', 0.9, 1]],
  click: [['uiClick', 0.6, 1]],
};
// The boots are parts 9 and 12 (ragdoll.js builds torso, then upper, lower, end per limb).
// A boot's origin is its ankle, about 1.3 m up when the foot's flat on the deck:
// lifted past LIFT, it lands as the ankle comes back down through LAND.
const BOOTS = [9, 12], LIFT = 1.8, LAND = 1.45;

export class BrawlSound {
  constructor() {
    this.takes = new Map();
    this.last = null;
    this.lifted = [false, false];
  }

  // Browsers only allow sound after a press, so every press calls this.
  unlock() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = this.ctx = new Ctx();
      const limit = ctx.createDynamicsCompressor();
      for (const [k, v] of Object.entries({ threshold: -9, knee: 6, ratio: 12, attack: 0.002, release: 0.16 })) limit[k].value = v;
      limit.connect(ctx.destination);
      this.fx = ctx.createGain();
      this.fx.connect(limit);
      this.musicOut = ctx.createGain();
      this.musicOut.gain.value = UNDER;
      this.musicOut.connect(limit);
      this.load();
    }
    if (this.ctx.state !== 'running') this.ctx.resume();
  }

  async load() {
    const get = url => fetch(url).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error(url + ': ' + r.status)));
    get(SONG).then(data => new Promise((ok, no) => this.ctx.decodeAudioData(data, ok, no)?.catch?.(no)))
      .then(track => { this.track = track; if (this.wantSong) this.song(); })
      .catch(e => console.warn('brawl music:', e.message));
    try {
      const data = await get(PACK);
      const size = new DataView(data).getUint32(0, true);
      const index = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, size)));
      const bytes = new Uint8Array(data, 4 + size);
      const wanted = new Set(Object.values(SOUNDS).flat().map(([name]) => name));
      for (const name of wanted) {
        if (!index[name]) continue;
        const { r, t } = index[name];
        this.takes.set(name, t.map(([at, n, g]) => {
          const buffer = this.ctx.createBuffer(1, n, r);
          unpack(bytes, at, buffer.getChannelData(0));
          return [buffer, g];
        }));
      }
    } catch (e) { console.warn('brawl sounds:', e.message); }
  }

  play(what, level = 1) {
    if (!this.ctx || this.ctx.state !== 'running' || this.quiet) return;
    for (const [name, gain, rate] of SOUNDS[what]) {
      const takes = this.takes.get(name);
      if (!takes) continue;
      const [buffer, g] = takes[Math.floor(Math.random() * takes.length)];
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.value = rate * (0.94 + 0.12 * Math.random());
      const out = this.ctx.createGain();
      out.gain.value = gain * g * level;
      src.connect(out).connect(this.fx);
      src.start();
    }
  }

  // From the top, once; after that it never stops, only comes up and down.
  song() {
    this.wantSong = true;
    if (this.music || !this.track) return;
    const src = this.music = this.ctx.createBufferSource();
    Object.assign(src, { buffer: this.track, loop: true, loopStart: BREAKDOWN.at, loopEnd: BREAKDOWN.at + BREAKDOWN.long });
    src.connect(this.musicOut);
    src.start();
  }

  // Every frame, with what's on screen. docks: when each guest locks in (s into the link).
  hear(s, docks) {
    const was = this.last;
    this.last = { phase: s.phase, link: s.link, hit: s.hit?.[0], down: s.down, balls: s.balls.length, lunge: s.lunge,
      enemy: s.enemy, hp: s.hp, t: s.t };
    if (!this.ctx) return;
    const fighting = s.phase === 'fight' || s.phase === 'link';
    if (fighting) this.song();
    const level = this.quiet ? 0 : s.phase === 'fight' ? MUSIC : UNDER;
    this.musicOut.gain.setTargetAtTime(level, this.ctx.currentTime, 0.4);
    if (!was) return;
    if (s.phase === 'link' && was.phase !== 'link') this.play('start');
    if (s.phase === 'link') for (const at of docks) if (was.link < at && s.link >= at) this.play('dock');
    if (s.phase === 'over' && was.phase !== 'over') this.play(s.enemy ? 'lose' : 'win');
    if (s.phase !== 'fight' || was.phase !== 'fight' || s.t < was.t) return;
    if (s.hit && s.hit[0] !== was.hit) {
      const kind = s.hit[3];
      if (kind === 'strike') {
        const damage = (was.enemy - s.enemy) * TUNE.foe / 100;
        const blow = Math.min(1.3, 0.55 + damage / 12);
        this.play('strike', blow);
        if (damage >= 10) this.play('flinch', blow);
      } else if (kind === 'block') this.play('block');
      else if (!s.down || was.down) this.play('hurt');
    }
    if (s.down && !was.down) this.play('fall');
    if (!s.down && was.down) this.play('rise');
    if (s.balls.length > was.balls) this.play('shot');
    if (s.lunge && !was.lunge) this.play('lunge');
    const rage = 100 * TUNE.rage;
    if (s.enemy && s.enemy <= rage && was.enemy > rage) this.play('rage');
    BOOTS.forEach((i, k) => {
      const y = s.parts[i][1];
      if (y > LIFT) this.lifted[k] = true;
      else if (this.lifted[k] && y <= LAND) {
        this.lifted[k] = false;
        if (!s.down) this.play('step');
      }
    });
  }
}
