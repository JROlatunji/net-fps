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
// Over the night, the music (at the end): a MIDI soundtrack on synthesised instruments.
const VERB = [0.16, 0.16, 0.14, 0.5, 0.06, 0.1]; // echo by section
const VERB_UNDER = 0.42; // a cellar, a stairwell: you hear the ceiling
const MAX_PLACED = 14; // placed sounds a quarter-second (a big fight's cap)
const MUSIC_GAIN = 0.45; // the music at 100%, under the sounds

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
    this.music = null; // the MidiLoop playing the soundtrack, once loaded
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
      this.startMusic();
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
    this.musicOut.gain.setTargetAtTime(level * MUSIC_GAIN, this.ctx.currentTime, 0.1);
    this.startMusic();
  }

  // Load the soundtrack (once, the first time it's wanted) and play it round
  // and round on a Band, fading in. Off (0), it isn't loaded at all.
  startMusic() {
    if (this.music || this.musicLevel <= 0 || !this.musicOut) return;
    this.music = 'loading';
    fetch(MUSIC_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`${MUSIC_URL}: ${r.status}`);
        return r.arrayBuffer();
      })
      .then((data) => {
        const song = parseMidi(data);
        const t = this.ctx.currentTime + 0.1;
        this.musicOut.gain.cancelScheduledValues(t);
        this.musicOut.gain.setValueAtTime(0, t);
        this.musicOut.gain.linearRampToValueAtTime(this.musicLevel * MUSIC_GAIN, t + 2);
        this.music = new MidiLoop(new Band(this.ctx, this.musicOut), song, t);
      })
      .catch((error) => {
        console.warn('music: not loaded', error);
        this.music = null;
      });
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
      case 'boom': // a sauerkraut bomber, the breaker's shockwave
        this.noiseBurst(t, 0.6, 'lowpass', 500, 0.6 * level);
        this.tone(t, 'sine', 90, 35, 0.6, 0.35 * level);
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

// --- The music: a MIDI file, played on the synths below ---
//
// The soundtrack is audio/strike-of-the-colossus.mid (Jamal's track,
// transcribed Dec 20: riff guitar, bass, lead and drums). It's played like
// a MIDI player would: notes scheduled a moment ahead on the audio clock, by
// General MIDI program, on synthesised instruments (Band), round and round
// for good. The loop is the song's length in whole bars, so it comes back
// round on the beat. Settings > Music sets its level; at 0 it isn't loaded.
export const MUSIC_URL = 'audio/strike-of-the-colossus.mid';
const AHEAD = 0.6; // seconds of notes scheduled ahead
const TICK = 0.15; // how often the scheduler looks

// A Standard MIDI File -> { notes: [{ t, dur, pitch, vel, prog, drum }], bar, length }
// (times in seconds; tempo changes followed; bar from the first time signature)
export function parseMidi(buffer) {
  const v = new DataView(buffer);
  let p = 0;
  const str = (n) => String.fromCharCode(...new Uint8Array(buffer, p, n));
  const vlq = () => {
    let x = 0, b;
    do { b = v.getUint8(p++); x = (x << 7) | (b & 0x7f); } while (b & 0x80);
    return x;
  };
  if (str(4) !== 'MThd') throw new Error('not a MIDI file');
  const tracks = v.getUint16(10);
  const division = v.getUint16(12);
  if (division & 0x8000) throw new Error('SMPTE time not supported');
  p = 8 + v.getUint32(4);
  const events = []; // [tick, kind, ...]
  for (let tr = 0; tr < tracks; tr++) {
    if (str(4) !== 'MTrk') throw new Error('bad track');
    const end = p + 8 + v.getUint32(p + 4);
    p += 8;
    let tick = 0, status = 0;
    while (p < end) {
      tick += vlq();
      let s = v.getUint8(p);
      if (s & 0x80) p++; else s = status; // running status
      if (s === 0xff) {
        const type = v.getUint8(p++);
        const len = vlq();
        if (type === 0x51) events.push([tick, 'tempo', (v.getUint8(p) << 16) | (v.getUint8(p + 1) << 8) | v.getUint8(p + 2)]);
        if (type === 0x58) events.push([tick, 'sig', v.getUint8(p), 1 << v.getUint8(p + 1)]);
        p += len;
      } else if (s === 0xf0 || s === 0xf7) {
        p += vlq();
      } else {
        status = s;
        const kind = s & 0xf0, ch = s & 0x0f;
        const a = v.getUint8(p++);
        const b = kind === 0xc0 || kind === 0xd0 ? 0 : v.getUint8(p++);
        if (kind === 0x90 && b > 0) events.push([tick, 'on', ch, a, b, tr]);
        else if (kind === 0x80 || kind === 0x90) events.push([tick, 'off', ch, a, 0, tr]);
        else if (kind === 0xc0) events.push([tick, 'prog', ch, a, 0, tr]);
      }
    }
    p = end;
  }
  events.sort((x, y) => x[0] - y[0] || (x[1] === 'off' ? -1 : 0) - (y[1] === 'off' ? -1 : 0));
  // ticks -> seconds through the tempo map
  let usq = 500000, lastTick = 0, sec = 0, sig = null;
  const prog = new Array(16).fill(0);
  const open = new Map();
  const notes = [];
  for (const [tick, kind, ch, a, b, tr] of events) {
    sec += ((tick - lastTick) / division) * (usq / 1e6);
    lastTick = tick;
    if (kind === 'tempo') usq = ch;
    else if (kind === 'sig') sig ??= { num: ch, den: a, usq };
    else if (kind === 'prog') prog[ch] = a;
    else if (kind === 'on') open.set(`${tr}.${ch}.${a}`, { t: sec, pitch: a, vel: b / 127, prog: prog[ch], drum: ch === 9 });
    else {
      const n = open.get(`${tr}.${ch}.${a}`);
      if (n) {
        n.dur = Math.max(0.02, sec - n.t);
        notes.push(n);
        open.delete(`${tr}.${ch}.${a}`);
      }
    }
  }
  notes.sort((x, y) => x.t - y.t);
  const beat = (sig?.usq ?? usq) / 1e6;
  const bar = beat * (sig ? (sig.num * 4) / sig.den : 4);
  const last = notes.reduce((m, n) => Math.max(m, n.t + (n.drum ? 0 : n.dur)), 0);
  return { notes, bar, length: Math.ceil(last / bar - 0.02) * bar };
}

// The instruments, on any audio context (the game's, or an offline one in
// tests), into `out`: two distorted guitars hard left and right, a bass, a
// square lead with an echo, a pad, and a drum kit, through one room and a
// compressor. note() plays a MIDI note at time t by its General MIDI program.
export class Band {
  constructor(ctx, out) {
    this.ctx = ctx;
    const rate = ctx.sampleRate;
    let seed = 365; // the same noise every time
    const rnd = (this.rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    });
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 4;
    comp.attack.value = 0.005;
    comp.release.value = 0.15;
    this.mix = ctx.createGain();
    this.mix.gain.value = 0.55;
    this.mix.connect(comp).connect(out);
    // a dark, short hall for the drums, pad and lead
    const ir = ctx.createBuffer(2, Math.floor(rate * 1.6), rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < d.length; i++) d[i] = (rnd() * 2 - 1) * Math.exp((-i / rate) * 3.2);
    }
    const verb = ctx.createConvolver();
    verb.buffer = ir;
    this.verbIn = ctx.createGain();
    this.verbIn.gain.value = 0.3;
    this.verbIn.connect(this.filt('lowpass', 3500)).connect(verb).connect(this.mix);
    this.noise = ctx.createBuffer(1, rate * 2, rate);
    const nd = this.noise.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = rnd() * 2 - 1;
    // the guitars' amps: tightened lows, hard clipping, scooped mids, a dull cabinet
    const curve = new Float32Array(2048);
    for (let i = 0; i < curve.length; i++) {
      const x = (i / (curve.length - 1)) * 2 - 1;
      curve[i] = Math.tanh(x * 3.2) * 0.9 + 0.1 * Math.tanh(x * 12);
    }
    this.amps = [-0.85, 0.85].map((pan) => {
      const input = ctx.createGain();
      const drive = ctx.createGain();
      drive.gain.value = 9;
      const shaper = ctx.createWaveShaper();
      shaper.curve = curve;
      shaper.oversample = '2x';
      const low = this.filt('lowshelf', 110);
      low.gain.value = 7;
      const scoop = this.filt('peaking', 650, 0.9);
      scoop.gain.value = -7;
      const bite = this.filt('peaking', 2000, 1.2);
      bite.gain.value = 3;
      const level = ctx.createGain();
      level.gain.value = 0.22;
      input.connect(this.filt('highpass', 130, 0.7)).connect(drive).connect(shaper).connect(low).connect(scoop).connect(bite)
        .connect(this.filt('lowpass', 4600, 0.8)).connect(level).connect(this.panned(pan));
      return input;
    });
    this.bassBus = ctx.createGain();
    this.bassBus.gain.value = 0.2;
    this.bassBus.connect(this.filt('lowpass', 320, 1)).connect(this.mix);
    this.drums = ctx.createGain();
    this.drums.gain.value = 0.55;
    this.drums.connect(this.mix);
    this.drums.connect(this.verbIn);
    this.leadBus = ctx.createGain();
    this.leadBus.gain.value = 0.07;
    const leadLp = this.filt('lowpass', 3200, 0.6);
    const echo = ctx.createDelay(1);
    echo.delayTime.value = 0.32;
    const fb = ctx.createGain();
    fb.gain.value = 0.3;
    this.leadBus.connect(leadLp);
    leadLp.connect(this.panned(0.15));
    leadLp.connect(this.verbIn);
    leadLp.connect(echo);
    echo.connect(fb).connect(echo);
    echo.connect(this.panned(-0.35));
    this.padBus = ctx.createGain();
    this.padBus.gain.value = 0.025;
    const padLp = this.filt('lowpass', 1400, 0.5);
    this.padBus.connect(padLp);
    padLp.connect(this.mix);
    padLp.connect(this.verbIn);
  }

  filt(type, f, q) {
    const n = this.ctx.createBiquadFilter();
    n.type = type;
    n.frequency.value = f;
    if (q !== undefined) n.Q.value = q;
    return n;
  }

  panned(pan) {
    if (!this.ctx.createStereoPanner) return this.mix;
    const p = this.ctx.createStereoPanner();
    p.pan.value = pan;
    p.connect(this.mix);
    return p;
  }

  // up fast, hold, die away by `end`
  env(t, peak, end, hold = 0) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.003);
    if (hold > 0.003) g.gain.setValueAtTime(peak, t + hold);
    g.gain.exponentialRampToValueAtTime(0.0008, Math.max(end, t + 0.01));
    return g;
  }

  osc(type, f, t, end, out) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.value = f;
    o.connect(out);
    o.start(t);
    o.stop(end + 0.02);
    return o;
  }

  hiss(t, end, out) {
    const s = this.ctx.createBufferSource();
    s.buffer = this.noise;
    s.connect(out);
    s.start(t, this.rnd() * 0.3);
    s.stop(end + 0.02);
  }

  // One MIDI note: t, dur in seconds of the context's clock, vel 0 to 1
  note({ pitch, vel, prog, drum }, t, dur) {
    if (drum) return this.hit(pitch, t, vel);
    const hz = 440 * Math.pow(2, (pitch - 69) / 12);
    if (prog >= 24 && prog <= 31) return this.guitar(t, dur, hz, vel);
    if (prog >= 32 && prog <= 39) return this.bass(t, dur, hz, vel);
    if (prog >= 88 && prog <= 95) return this.pad(t, dur, hz, vel);
    return this.lead(t, dur, hz, vel);
  }

  // A guitar note: short ones are palm-muted chugs (a dull, fast-dying
  // filter), long ones ring; on both takes a few ms apart
  guitar(t, dur, hz, vel) {
    const muted = dur < 0.2;
    this.amps.forEach((input, side) => {
      const ts = t + side * 0.004 + this.rnd() * 0.004;
      const stop = muted ? ts + Math.min(dur + 0.04, 0.15) : ts + dur;
      const g = this.env(ts, (muted ? 0.85 : 0.6) * (0.7 + 0.3 * vel), stop, muted ? 0 : Math.max(0, dur - 0.06));
      const f = this.filt('lowpass', muted ? 950 : 5200, muted ? 1.4 : 0.7);
      if (muted) f.frequency.exponentialRampToValueAtTime(320, stop);
      g.connect(f).connect(input);
      this.osc('sawtooth', hz, ts, stop, g).detune.value = (this.rnd() - 0.5) * 12;
    });
  }

  bass(t, dur, hz, vel) {
    const stop = t + dur;
    const hold = Math.max(0, dur - 0.05);
    const g = this.env(t, vel, stop, hold);
    g.connect(this.bassBus);
    this.osc('sine', hz, t, stop, g);
    const s = this.env(t, 0.35 * vel, stop, hold);
    s.connect(this.bassBus);
    this.osc('sawtooth', hz, t, stop, s);
  }

  // the lead: a square wave with a little vibrato on held notes
  lead(t, dur, hz, vel) {
    const end = t + dur;
    const g = this.env(t, vel, end, Math.max(0, dur - 0.05));
    g.connect(this.leadBus);
    const o = this.osc('square', hz, t, end, g);
    if (dur > 0.25) {
      const vib = this.ctx.createOscillator();
      vib.frequency.value = 5.5;
      const depth = this.ctx.createGain();
      depth.gain.setValueAtTime(0, t);
      depth.gain.linearRampToValueAtTime(9, t + Math.min(dur, 0.4));
      vib.connect(depth).connect(o.detune);
      vib.start(t);
      vib.stop(end + 0.02);
    }
  }

  pad(t, dur, hz, vel) {
    const end = t + dur;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, t + Math.min(0.5, dur / 2));
    g.gain.setValueAtTime(vel, Math.max(t + Math.min(0.5, dur / 2), end - 0.3));
    g.gain.linearRampToValueAtTime(0, end);
    g.connect(this.padBus);
    for (const d of [-7, 7]) this.osc('sawtooth', hz, t, end, g).detune.value = d;
  }

  // the kit, by General MIDI drum note
  hit(note, t, vel) {
    if (note === 35 || note === 36) return this.kick(t, vel);
    if (note === 37 || note === 38 || note === 40) return this.snare(t, vel);
    if (note === 42 || note === 44) return this.hat(t, 0.05, vel);
    if (note === 46) return this.hat(t, 0.22, vel);
    if (note === 52 || note === 55) return this.metal(t, 0.45, 0.24 * vel, 3000);
    if (note === 49 || note === 57) return this.metal(t, 1.6, 0.4 * vel, 4200);
    if (note === 51 || note === 53 || note === 59) return this.hat(t, 0.3, vel * 0.8, 5000);
    if (note >= 41 && note <= 50) return this.tom(t, note, vel);
  }

  kick(t, vel) {
    const g = this.env(t, 1.1 * vel, t + 0.3);
    g.connect(this.drums);
    const o = this.osc('sine', 165, t, t + 0.3, g);
    o.frequency.setValueAtTime(165, t);
    o.frequency.exponentialRampToValueAtTime(48, t + 0.07);
    const c = this.env(t, 0.5 * vel, t + 0.012);
    c.connect(this.filt('highpass', 2500)).connect(this.drums);
    this.hiss(t, t + 0.012, c);
  }

  snare(t, vel) {
    const g = this.env(t, 0.8 * vel, t + 0.2);
    g.connect(this.filt('bandpass', 1900, 0.7)).connect(this.drums);
    this.hiss(t, t + 0.2, g);
    const b = this.env(t, 0.5 * vel, t + 0.11);
    b.connect(this.drums);
    this.osc('triangle', 210, t, t + 0.11, b).frequency.exponentialRampToValueAtTime(165, t + 0.1);
  }

  hat(t, len, vel, f = 7500) {
    const g = this.env(t, 0.22 * vel, t + len);
    g.connect(this.filt('highpass', f)).connect(this.drums);
    this.hiss(t, t + len, g);
  }

  tom(t, note, vel) {
    const g = this.env(t, 0.8 * vel, t + 0.35);
    g.connect(this.drums);
    const f = 70 + (note - 41) * 14;
    this.osc('sine', f * 1.6, t, t + 0.35, g).frequency.exponentialRampToValueAtTime(f, t + 0.1);
  }

  // a china or a crash: noise and a few clashing partials
  metal(t, len, v, f) {
    const g = this.env(t, v, t + len);
    const hp = this.filt('highpass', f);
    g.connect(hp).connect(this.drums);
    this.hiss(t, t + len, g);
    const r = this.env(t, v * 0.18, t + len * 0.8);
    r.connect(hp);
    for (const p of [587, 845, 1173, 1659]) this.osc('square', p * (0.98 + this.rnd() * 0.04), t, t + len * 0.8, r);
  }
}

// Plays a parsed song round and round on a Band, from `start` (context time):
// every TICK it schedules the notes due in the next AHEAD seconds. stop() ends it.
export class MidiLoop {
  constructor(band, song, start) {
    this.band = band;
    this.song = song;
    this.start = start;
    this.lap = 0;
    this.i = 0;
    this.timer = setInterval(() => this.pump(), TICK * 1000);
    this.pump();
  }

  pump() {
    const { ctx } = this.band;
    const { notes, length } = this.song;
    if (!notes.length || length <= 0) return;
    const until = ctx.currentTime + AHEAD;
    for (;;) {
      if (this.i >= notes.length) {
        this.i = 0;
        this.lap++;
      }
      const n = notes[this.i];
      const t = this.start + this.lap * length + n.t;
      if (t > until) break;
      // (a note the scheduler came to late, after the tab slept, is skipped)
      if (t > ctx.currentTime - 0.05) this.band.note(n, Math.max(t, ctx.currentTime), Math.min(n.dur, length - n.t));
      this.i++;
    }
  }

  stop() {
    clearInterval(this.timer);
  }
}
