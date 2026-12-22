// Tiny synthesized sound effects, so the game ships without audio assets:
// the bottle's swings and hits, kills, blocks, the cork gun, the horde.
//
// Where a sound is: game.js calls place(x, z) before an event's sounds, and
// listen() each frame with where you stand and face. A placed sound is
// quieter, duller and more echoey the further off it is, and comes from its
// side. Everything goes through one room echo, wetter in the subway or the
// cellar than on the open street (setScene). Under it all the night plays:
// the city's rumble, the hum of the power (cut in the blackout), water on the
// ferry, a distant siren now and then, and the horde's murmur from where it is.
// Over the night, the music (at the end): Jamal's track, looping. And Grace's
// recorded lines, where there are any (voice()).
const VERB = [0.16, 0.16, 0.14, 0.5, 0.06, 0.1]; // echo by section
const VERB_UNDER = 0.42; // a cellar, a stairwell: you hear the ceiling
const MAX_PLACED = 14; // placed sounds a quarter-second (a big fight's cap)
const MUSIC_GAIN = 0.3; // the music at 100%, under the sounds (the track is mastered loud)
// The music follows the fighting (Jamal, Dec 20): it starts the first time a
// hotdog attacks, and fades away once nobody has attacked or been hit for a
// while, then comes back, from where it left off, when the fighting does
const ATTACKS = new Set(['windup', 'hurt', 'block', 'grab', 'lasso']); // a hotdog attacking
const FIGHTING = new Set([...ATTACKS, 'hit', 'kill', 'down']); // ...or being hit
const CALM = 8; // s with no fighting before the music fades
const FADE_IN = 1;
const FADE_OUT = 4;
// Grace's recordings: audio/grace/<line id>.mp3 (or .m4a, .wav), listed by
// the build in voices.json (scripts/build.mjs). No file, no sound.
const VOICES = 'audio/grace/';
const VOICE_GAIN = 1.1;

export class Sound {
  constructor() {
    this.ctx = null;
    this.volume = 0.6;
    this.ear = { x: 0, z: 0, yaw: 0 };
    this.at = null; // where the next sounds are (place)
    this.chain = undefined;
    this.placed = 0;
    this.placedT = 0;
    this.musicLevel = 0.5; // Settings > Music, 0 to 1
    this.track = null; // the soundtrack, decoded ('loading' meanwhile)
    this.music = null; // its source while it plays
    this.musicFrom = 0; // where in the track it plays from next (s)
    this.musicT0 = 0; // when the track's start would have played (context time)
    this.started = false; // a hotdog has attacked
    this.lastFight = -Infinity;
    this.fadeEnd = 0; // when a fade-out finishes (0: not fading out)
  }

  // Browsers only allow audio after a user gesture, so call this from a click handler.
  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);

      const length = this.ctx.sampleRate * 0.5;
      this.noise = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
      this.buildRoom();
      this.buildNight();
      this.musicOut = this.ctx.createGain();
      this.musicOut.gain.value = 0;
      this.musicOut.connect(this.master);
      this.loadMusic();
      this.loadVoices();
      setInterval(() => this.followFight(), 250);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  setVolume(volume) {
    this.volume = volume;
    if (this.master) this.master.gain.value = volume;
  }

  // The music's level, 0 to 1 (Settings > Music; under Volume, which sets everything)
  setMusicVolume(level) {
    this.musicLevel = level;
    if (!this.musicOut) return;
    if (this.music && !this.fadeEnd) this.musicOut.gain.setTargetAtTime(level * MUSIC_GAIN, this.ctx.currentTime, 0.1);
    this.loadMusic();
  }

  // Grace's recordings: the list once, then each one decoded in the
  // background (they're short), so a line's voice starts with its call
  loadVoices() {
    if (this.voices) return;
    this.voices = new Map(); // line id → AudioBuffer, or a promise of one
    fetch(VOICES + 'voices.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : {}))
      .then((list) => {
        for (const [id, file] of Object.entries(list)) this.voices.set(id, this.decode(VOICES + file).catch(() => null));
      })
      .catch(() => {}); // (no list: no recordings yet)
  }

  decode(url) {
    return fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`${url}: ${r.status}`);
        return r.arrayBuffer();
      })
      .then((data) => new Promise((resolve, reject) => this.ctx.decodeAudioData(data, resolve, reject)?.catch?.(reject)));
  }

  // Play Grace's recording of a line, if there is one: resolves to its length
  // in seconds (null: no recording). Only one at a time; stopVoice() cuts it.
  async voice(id) {
    this.stopVoice();
    const n = this.voiceN;
    const buffer = await this.voices?.get(id);
    if (!buffer || !this.ctx || n !== this.voiceN) return null; // (no recording, or cut off while it loaded)
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const gain = this.ctx.createGain();
    gain.gain.value = VOICE_GAIN;
    src.connect(gain).connect(this.master);
    src.start();
    this.speaking = src;
    src.onended = () => {
      if (this.speaking === src) this.speaking = null;
    };
    this.duck?.(0.35, buffer.duration);
    return buffer.duration;
  }

  stopVoice() {
    this.voiceN = (this.voiceN ?? 0) + 1;
    try {
      this.speaking?.stop();
    } catch {}
    this.speaking = null;
  }

  // Fetch and decode the soundtrack (once, when audio is first allowed, so
  // it's ready for the first attack). Off (0), it isn't loaded at all.
  loadMusic() {
    if (this.track || this.musicLevel <= 0 || !this.musicOut) return;
    this.track = 'loading';
    fetch(MUSIC_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`${MUSIC_URL}: ${r.status}`);
        return r.arrayBuffer();
      })
      // (the callback form too, for older Safari)
      .then((data) => new Promise((resolve, reject) => this.ctx.decodeAudioData(data, resolve, reject)?.catch?.(reject)))
      .then((buffer) => {
        this.track = buffer;
      })
      .catch((error) => {
        console.warn('music: not loaded', error);
        this.track = null;
      });
  }

  // Each event in the world (game.js): an attack starts the music, and any
  // fighting keeps it going
  fight(kind) {
    if (!this.ctx || !FIGHTING.has(kind)) return;
    if (ATTACKS.has(kind)) this.started = true;
    if (this.started) this.lastFight = this.ctx.currentTime;
  }

  // Four times a second (from unlock on, menus and pauses too): fade the
  // music in while there's fighting, out once it's been calm for CALM s, and
  // stop it when it's out, keeping its place in the track for next time
  followFight() {
    if (!this.musicOut || typeof this.track?.getChannelData !== 'function') return;
    const t = this.ctx.currentTime;
    const g = this.musicOut.gain;
    const fighting = this.started && t - this.lastFight < CALM;
    if (fighting && (!this.music || this.fadeEnd)) {
      if (!this.music) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.track;
        src.loop = true; // the whole file, round and round
        src.connect(this.musicOut);
        src.start(t, this.musicFrom);
        this.musicT0 = t - this.musicFrom;
        this.music = src;
      }
      this.fadeEnd = 0;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(this.musicLevel * MUSIC_GAIN, t + FADE_IN);
    } else if (!fighting && this.music && !this.fadeEnd) {
      this.fadeEnd = t + FADE_OUT;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(0, this.fadeEnd);
    } else if (this.fadeEnd && t >= this.fadeEnd) {
      this.music.stop();
      this.music.disconnect();
      this.music = null;
      this.fadeEnd = 0;
      this.musicFrom = (t - this.musicT0) % this.track.duration;
    }
  }

  noiseBurst(t, duration, type, frequency, peak) {
    const out = this.dest();
    if (!out) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peak, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    src.connect(filter).connect(gain).connect(out);
    src.start(t);
    src.stop(t + duration);
  }

  tone(t, type, from, to, duration, peak) {
    const out = this.dest();
    if (!out) return;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + duration);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peak, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(gain).connect(out);
    osc.start(t);
    osc.stop(t + duration);
  }

  // --- Where sounds are, and the room they're in ---

  // The echo: a generated room tail (noise dying away, a little different
  // in each ear), fed by everything at a level set by where you are
  buildRoom() {
    const ctx = this.ctx;
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * 1.7);
    const ir = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / rate;
        d[i] = (Math.random() * 2 - 1) * Math.exp(-t * 3.2) * (t < 0.012 ? t / 0.012 : 1);
      }
    }
    this.verb = ctx.createConvolver();
    this.verb.buffer = ir;
    this.verbIn = ctx.createGain();
    this.verbIn.gain.value = VERB[0];
    this.verbIn.connect(this.verb).connect(this.master);
    this.bus = ctx.createGain(); // everything not placed
    this.bus.connect(this.master);
    this.bus.connect(this.verbIn);
  }

  // Where you are and which way you face (each frame)
  listen(x, z, yaw) {
    this.ear.x = x;
    this.ear.z = z;
    this.ear.yaw = yaw;
  }

  // The sounds after this come from (x, z) in the world; null for your own
  // and the game's (in your head)
  place(x, z) {
    this.at = x === undefined || x === null ? null : { x, z };
    this.chain = undefined;
  }

  // How a sound at (x, z) reaches you: [gain, pan, brightness Hz, distance]
  hear(x, z) {
    const dx = x - this.ear.x;
    const dz = z - this.ear.z;
    const d = Math.hypot(dx, dz);
    const gain = Math.pow(1 + Math.max(0, d - 2) / 8, -1.2);
    const right = d > 0.01 ? (dx * Math.cos(this.ear.yaw) - dz * Math.sin(this.ear.yaw)) / d : 0;
    const pan = right * Math.min(1, d / 3) * 0.85; // close by is in both ears
    return [gain, pan, Math.max(700, 20000 * Math.exp(-d / 18)), d];
  }

  // Where the sound being made goes: the bus, or a chain for its place.
  // null: too far off to hear, or too many placed sounds at once
  dest() {
    if (!this.at) return this.bus ?? this.master;
    if (this.chain !== undefined) return this.chain;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    if (now - this.placedT > 0.25) {
      this.placedT = now;
      this.placed = 0;
    }
    const [gain, pan, bright, d] = this.hear(this.at.x, this.at.z);
    if (gain < 0.02 || ++this.placed > MAX_PLACED) return (this.chain = null);
    const g = ctx.createGain();
    g.gain.value = gain;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = bright;
    g.connect(f);
    let tail = f;
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      tail = tail.connect(p);
    }
    tail.connect(this.master);
    // further off is more echo than sound
    const wet = ctx.createGain();
    wet.gain.value = Math.min(1.2, 0.6 + d / 30);
    tail.connect(wet).connect(this.verbIn);
    return (this.chain = g);
  }

  // The night under everything: built once, mixed by setScene and horde()
  buildNight() {
    const ctx = this.ctx;
    const rate = ctx.sampleRate;
    const length = rate * 4;
    const buf = ctx.createBuffer(1, length, rate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    this.night = ctx.createGain(); // ducked under big moments
    this.night.connect(this.master);
    const loop = (type, freq, q) => {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.loopStart = Math.random() * 2;
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      if (q) f.Q.value = q;
      const g = ctx.createGain();
      g.gain.value = 0;
      src.connect(f).connect(g).connect(this.night);
      src.start(0, Math.random() * 3);
      return { f, g };
    };
    this.rumble = loop('lowpass', 160); // the city
    this.hiss = loop('bandpass', 1100, 0.7); // wind, far traffic
    this.water = loop('lowpass', 520); // the harbour
    // a slow swell on the hiss and the water
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.13;
    const depth = ctx.createGain();
    depth.gain.value = 0.012;
    lfo.connect(depth).connect(this.hiss.g.gain);
    lfo.start();
    // the power's hum: mains and its harmonic, through a dull filter
    this.hum = ctx.createGain();
    this.hum.gain.value = 0;
    const humF = ctx.createBiquadFilter();
    humF.type = 'lowpass';
    humF.frequency.value = 260;
    for (const [f, v] of [[60, 1], [120, 0.5]]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = v;
      o.connect(g).connect(humF);
      o.start();
    }
    humF.connect(this.hum).connect(this.night);
    // the horde's murmur: three low voices, a little apart, from its side
    this.mutter = ctx.createGain();
    this.mutter.gain.value = 0;
    const mf = ctx.createBiquadFilter();
    mf.type = 'lowpass';
    mf.frequency.value = 340;
    mf.Q.value = 2;
    this.mutterF = mf;
    for (const f of [82, 97, 113]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      const wob = ctx.createOscillator();
      wob.frequency.value = 0.7 + Math.random();
      const wg = ctx.createGain();
      wg.gain.value = 4;
      wob.connect(wg).connect(o.frequency);
      o.connect(mf);
      o.start();
      wob.start();
    }
    let tail = mf.connect(this.mutter);
    if (ctx.createStereoPanner) {
      this.mutterPan = ctx.createStereoPanner();
      tail = tail.connect(this.mutterPan);
    }
    tail.connect(this.night);
    tail.connect(this.verbIn);
    this.scene = { sec: -1, under: false, out: false };
    this.nextSiren = ctx.currentTime + 20 + Math.random() * 25;
  }

  // Where you are (each frame): sec, under (a cellar or a stairwell: the
  // ceiling close), out (the power's off)
  setScene(sec, under, out) {
    if (!this.night) return;
    const s = this.scene;
    const t = this.ctx.currentTime;
    if (sec !== s.sec || under !== s.under || out !== s.out) {
      const ease = (p, v, k = 0.8) => p.setTargetAtTime(v, t, k);
      const street = sec <= 2;
      const ferry = sec === 4 || sec === 5;
      ease(this.verbIn.gain, under ? VERB_UNDER : VERB[sec] ?? VERB[0]);
      ease(this.rumble.g.gain, sec === 3 ? 0.09 : under ? 0.05 : 0.07);
      ease(this.rumble.f.frequency, under || sec === 3 ? 110 : 160);
      ease(this.hiss.g.gain, under ? 0.004 : street ? 0.02 : ferry ? 0.03 : 0.008);
      ease(this.water.g.gain, sec === 4 ? 0.07 : sec === 5 ? 0.035 : 0);
      // the hum cuts with the power at once; comes back with it
      ease(this.hum.gain, out ? 0 : street ? 0.006 : sec === 3 ? 0.012 : 0.002, out ? 0.05 : 0.3);
      s.sec = sec;
      s.under = under;
      s.out = out;
    }
    // a siren somewhere, now and then, on the streets
    if (sec <= 2 && !under && t > this.nextSiren) {
      this.nextSiren = t + 35 + Math.random() * 45;
      this.siren();
    }
  }

  // The horde's murmur (each frame): near, 0 to about 3 (how many are close,
  // weighted by closeness); x, z: where they are (their middle)
  hordeNear(near, x, z) {
    if (!this.mutter) return;
    const t = this.ctx.currentTime;
    const [, pan] = this.hear(x, z);
    this.mutter.gain.setTargetAtTime(Math.min(0.05, near * 0.016), t, 0.4);
    this.mutterF.frequency.setTargetAtTime(260 + Math.min(1, near / 3) * 260, t, 0.4);
    this.mutterPan?.pan.setTargetAtTime(pan * Math.min(1, near), t, 0.3);
  }

  // Everything but what's happening goes quiet for a moment
  duck(amount = 0.25, hold = 0.6) {
    if (!this.night) return;
    const g = this.night.gain;
    const t = this.ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(amount, t + 0.04);
    g.setValueAtTime(amount, t + hold);
    g.linearRampToValueAtTime(1, t + hold + 1.2);
  }

  // A siren a few blocks off: rising and falling, dull, off to one side
  siren() {
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(620, t);
    for (let i = 0; i < 6; i++) {
      o.frequency.linearRampToValueAtTime(880, t + i * 1.1 + 0.55);
      o.frequency.linearRampToValueAtTime(620, t + i * 1.1 + 1.1);
    }
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 900;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.012, t + 2);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 6.6);
    let tail = o.connect(f).connect(g);
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.random() < 0.5 ? -0.6 : 0.6;
      tail = tail.connect(p);
    }
    tail.connect(this.night);
    tail.connect(this.verbIn);
    o.start(t);
    o.stop(t + 6.7);
  }

  // A footstep: kind is what's underfoot (hard, wood, metal), level 0 to 1
  step(kind = 'hard', level = 1) {
    if (!this.ctx) return;
    this.place(null);
    const t = this.ctx.currentTime;
    const v = 0.9 + Math.random() * 0.2;
    const l = 0.11 * level;
    if (kind === 'wood') {
      this.tone(t, 'sine', 140 * v, 70, 0.07, l * 0.9);
      this.noiseBurst(t, 0.05, 'bandpass', 600 * v, l * 0.7);
    } else if (kind === 'metal') {
      this.noiseBurst(t, 0.04, 'bandpass', 2400 * v, l * 0.6);
      this.tone(t, 'triangle', 760 * v, 700, 0.09, l * 0.12);
    } else {
      this.noiseBurst(t, 0.035, 'bandpass', 1500 * v, l * 0.6);
      this.tone(t, 'sine', 110 * v, 60, 0.05, l * 0.5);
    }
  }

  // Landing from a jump or a fall: weight 0 to about 2
  land(weight = 1) {
    if (!this.ctx) return;
    this.place(null);
    const t = this.ctx.currentTime;
    const l = Math.min(1, 0.35 + weight * 0.35);
    this.tone(t, 'sine', 95, 38, 0.16, 0.35 * l);
    this.noiseBurst(t, 0.09, 'lowpass', 700, 0.25 * l);
  }

  // A street lamp catching, delay seconds from now, at (x, z)
  clunk(x, z, delay = 0) {
    if (!this.ctx) return;
    this.place(x, z);
    const t = this.ctx.currentTime + delay;
    this.noiseBurst(t, 0.06, 'bandpass', 900, 0.35);
    this.tone(t, 'square', 140, 90, 0.08, 0.05);
    this.tone(t + 0.02, 'sine', 4200, 4100, 0.25, 0.012); // the bulb's whine
    this.place(null);
  }

  // `level` scales the loudness, e.g. quieter for someone else's hit

  // A swing through the air: a filtered noise sweep (every swing, hit or miss)
  swoosh(weight = 1) {
    if (!this.ctx) return;
    const out = this.dest();
    if (!out) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.4;
    filter.frequency.setValueAtTime(900 / weight, t);
    filter.frequency.exponentialRampToValueAtTime(2600 / weight, t + 0.12 * weight);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.32 * weight, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18 * weight);
    src.connect(filter).connect(gain).connect(out);
    src.start(t);
    src.stop(t + 0.2 * weight);
  }

  // The bottle landing on a bun: a dull thud with a wet edge
  thwack(weight = 1, level = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.tone(t, 'sine', 170 / weight, 55, 0.12, 0.7 * level);
    this.noiseBurst(t, 0.07, 'lowpass', 1400, 0.45 * level);
  }

  // A kill: the hotdog bursts
  squelch(level = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.noiseBurst(t, 0.22, 'bandpass', 700, 0.6 * level);
    this.tone(t, 'sawtooth', 240, 60, 0.16, 0.12 * level);
    this.tone(t + 0.03, 'square', 1250, 1250, 0.05, 0.05 * level);
  }

  push() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.tone(t, 'sine', 110, 40, 0.25, 0.6);
    this.noiseBurst(t, 0.2, 'lowpass', 500, 0.5);
  }

  // A blocked hit: glass on sausage
  block() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.tone(t, 'triangle', 1900, 1700, 0.09, 0.18);
    this.noiseBurst(t, 0.05, 'highpass', 3000, 0.25);
  }

  guardBreak() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.tone(t, 'square', 420, 120, 0.25, 0.15);
  }

  // The cork gun: a champagne pop
  cork(level = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.tone(t, 'sine', 900, 180, 0.06, 0.6 * level);
    this.noiseBurst(t, 0.09, 'highpass', 1800, 0.4 * level);
    this.noiseBurst(t + 0.04, 0.35, 'highpass', 5000, 0.08 * level); // fizz
  }

  hurt() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.tone(t, 'sawtooth', 210, 120, 0.14, 0.14);
    this.noiseBurst(t, 0.06, 'lowpass', 900, 0.3);
  }

  down() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.tone(t, 'sawtooth', 330, 80, 0.9, 0.18);
    this.tone(t + 0.1, 'sine', 160, 50, 0.9, 0.3);
  }

  // A hotdog close by winding up (the readable-horde test): a short rising
  // grunt, panned to its side (pan -1 left .. 1 right)
  windup(pan = 0, level = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(300, t + 0.18);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1100;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.16 * level, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    let out = gain;
    if (this.ctx.createStereoPanner) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1, pan));
      gain.connect(panner);
      out = panner;
    }
    osc.connect(filter).connect(gain);
    out.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.24);
  }

  // A rush is coming: a low groan of the horde
  horde() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 4; i++) this.tone(t + i * 0.08, 'sawtooth', 95 + i * 13, 70 + i * 9, 1.2, 0.05);
    this.noiseBurst(t, 1.1, 'lowpass', 400, 0.25);
  }

  refill() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.tone(t, 'triangle', 700, 700, 0.06, 0.15);
    this.tone(t + 0.08, 'triangle', 1050, 1050, 0.08, 0.15);
  }

  // Milestone 2's level sounds, by name (all synthesised, like the rest)
  sfx(name, level = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    switch (name) {
      case 'honk': // a cab's horn
        this.tone(t, 'square', 420, 410, 0.35, 0.08 * level);
        this.tone(t, 'square', 520, 515, 0.35, 0.06 * level);
        break;
      case 'horn': // the train
        for (const f of [220, 277, 330]) this.tone(t, 'sawtooth', f, f * 0.98, 1.4, 0.05 * level);
        break;
      case 'drop':
        this.tone(t, 'sine', 185, 42, .68, .62 * level);
        this.tone(t, 'triangle', 122, 59, .48, .33 * level);
        this.noiseBurst(t, .08, 'lowpass', 1050, .36 * level);
        break;
      case 'shutter':
        this.noiseBurst(t, .048, 'highpass', 2000, .22 * level);
        this.noiseBurst(t+.067, .06, 'highpass', 1500, .25 * level);
        this.tone(t, 'sine', 1300, 740, .12, .08 * level);
        break;
      case 'squirt':
        this.noiseBurst(t, .45, 'highpass', 2600, .28 * level);
        this.tone(t, 'triangle', 530, 190, .29, .12 * level);
        break;
      case 'shriek':
        for (const f of [530, 552, 1060]) {
          this.tone(t, 'triangle', f * .63, f * 1.45, .21, .09 * level);
          this.tone(t + .16, 'triangle', f * 1.45, f * .8, .46, .08 * level);
        }
        break;
      case 'bloom':
        [523,659,784,1046].forEach((f,i) => this.tone(t+i*.055,'sine',f,f,.25,.1*level));
        break;
      case 'boom': // a sauerkraut bomber, the breaker's shockwave
        this.noiseBurst(t, 0.6, 'lowpass', 500, 0.6 * level);
        this.tone(t, 'sine', 90, 35, 0.6, 0.35 * level);
        break;
      case 'glass': // a champagne bottle bursts, and its bits come down
        this.noiseBurst(t, 0.12, 'highpass', 4200, 0.5 * level);
        for (let i = 0; i < 9; i++) {
          const f = 2300 + ((i * 1370) % 3100);
          this.tone(t + 0.03 + i * 0.055, 'sine', f, f * 0.97, 0.11, 0.07 * level * (1 - i * 0.08));
        }
        break;
      case 'clang': // a shield takes the hit
        this.tone(t, 'square', 900, 860, 0.18, 0.07 * level);
        this.tone(t, 'triangle', 1350, 1300, 0.25, 0.06 * level);
        break;
      case 'clink': // a drink call
        this.tone(t, 'sine', 1800, 1790, 0.2, 0.12);
        this.tone(t + 0.07, 'sine', 2400, 2390, 0.25, 0.09);
        break;
      case 'cheers':
        for (let i = 0; i < 3; i++) this.tone(t + i * 0.09, 'sine', 1600 + i * 300, 1590 + i * 300, 0.25, 0.1);
        break;
      case 'checkpoint':
        this.tone(t, 'triangle', 523, 523, 0.12, 0.15);
        this.tone(t + 0.12, 'triangle', 784, 784, 0.2, 0.15);
        break;
      case 'alarm': // a special's arrival, a boss phase
        this.tone(t, 'square', 880, 660, 0.2, 0.05 * level);
        break;
      case 'slam': // the boss's ladle
        this.noiseBurst(t, 0.4, 'lowpass', 300, 0.5 * level);
        this.tone(t, 'sine', 70, 30, 0.5, 0.4 * level);
        break;
      case 'power': // the breaker, thrown: the power coming up
        this.tone(t, 'sawtooth', 60, 240, 1.2, 0.08);
        break;
      case 'powerdown': // the blackout: a clunk, then everything winding down
        this.noiseBurst(t, 0.12, 'lowpass', 900, 0.4);
        this.tone(t, 'sawtooth', 240, 35, 1.4, 0.09);
        this.tone(t, 'sine', 120, 30, 1.6, 0.12);
        break;
    }
  }
}

// --- The music: Jamal's track Titan Maw, the MP3 itself ---
//
// audio/titan-maw.mp3 (Dec 20, Jamal's ask: the MP3 as it is) is decoded
// once, when audio is first allowed, and played start to finish, then from
// the top again; it comes and goes with the fighting (fight, followFight).
export const MUSIC_URL = 'audio/titan-maw.mp3';
