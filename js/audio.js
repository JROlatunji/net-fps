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
// Over the night, the music (renderMusic, at the end): a looping djent track.
const VERB = [0.16, 0.16, 0.14, 0.5, 0.06, 0.1]; // echo by section
const VERB_UNDER = 0.42; // a cellar, a stairwell: you hear the ceiling
const MAX_PLACED = 14; // placed sounds a quarter-second (a big fight's cap)
const MUSIC_GAIN = 0.45; // the music at 100%, under the sounds (it's drawn to peak at 0.9)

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
    this.music = null; // the looping source, once drawn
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

  // Draw the loop (once, the first time it's wanted) and play it for good,
  // fading in. Off (0) it isn't drawn at all.
  startMusic() {
    if (this.music || this.musicLevel <= 0 || !this.musicOut) return;
    this.music = 'drawing';
    renderMusic().then((buffer) => {
      if (!buffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      src.connect(this.musicOut);
      const t = this.ctx.currentTime;
      src.start(t);
      this.musicOut.gain.cancelScheduledValues(t);
      this.musicOut.gain.setValueAtTime(0, t);
      this.musicOut.gain.linearRampToValueAtTime(this.musicLevel * MUSIC_GAIN, t + 2);
      this.music = src;
    }).catch((error) => {
      console.warn('music: not drawn', error);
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

// --- The music: an endless groovy djent loop, synthesised like everything else ---
//
// A MIDI-style metal track (Jamal's ask, Dec 20: "infinitely looped midi
// djent groovy metal"): a seven-string's low B chugging in syncopated
// groups, the kick locked to the guitar, half-time snare, china on the
// quarters, a pad and a square-wave lead on top. Bm9, Gmaj7, D and A.
// It's drawn once, when audio is first allowed, into an OfflineAudioContext
// (about 40 s, 20 bars at 120 BPM), its echo tail folded back onto its start,
// and played as a looping buffer: no gap at the seam, nothing per frame.
//
// The song is data. A riff is a string, one character a 16th:
//   a-z  a palm-muted chug on the low B string at fret 0-25
//   A-Z  an open power chord at fret 0-25 (root, fifth, octave)
//   .    keep ringing        -  silence
// Every guitar note brings the kick and the bass with it.
const BPM = 120;
const LOW_B = 61.735; // B1, a seven-string's low string
const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const CHORDS = {
  Bm9: [59, 62, 66, 73],
  G: [55, 59, 62, 66], // Gmaj7
  D: [62, 66, 69, 76], // Dadd9
  A: [57, 61, 64, 66], // A6
};
// the main groove (4 bars), played twice
const RIFF_A = 'a--aa-a-a--aa-a-' + 'a--aa-a-b-a-D...' + 'a--aa-a-a--aa-a-' + 'a-a-a-b-H...F...';
const RIFF_B = [
  'a-a--a-aa-a--a-a', 'a-a--a-aa-a-A...',
  'i-i--i-ii-i--i-i', 'i-i--i-ii-i-I...',
  'd-d--d-dd-d--d-d', 'd-d--d-dd-d-D...',
  'k-k--k-kk-k--k-k', 'K...H...a-ab-bc-',
].join('');
// the breakdown: a seven-step chug against the four-four, then back to the top
const RIFF_C = 'a--a-a-'.repeat(8) + 'b-a-A...';
// [step from the section's start, MIDI note, length in 16ths]
const HOOK = [[0, 78, 6], [6, 76, 2], [8, 74, 4], [12, 76, 4], [16, 71, 8], [24, 74, 4], [28, 73, 4],
  [32, 78, 6], [38, 81, 2], [40, 78, 4], [44, 76, 4], [48, 74, 6], [54, 73, 2], [56, 71, 8]];
const HOOK_B = [[0, 83, 4], [4, 81, 4], [8, 78, 8], [16, 81, 4], [20, 78, 4], [24, 76, 8],
  [32, 79, 6], [38, 78, 2], [40, 74, 8], [48, 76, 4], [52, 78, 4], [56, 79, 8],
  [64, 78, 4], [68, 76, 4], [72, 74, 8], [80, 76, 4], [84, 78, 4], [88, 81, 8],
  [96, 81, 6], [102, 83, 2], [104, 85, 8], [112, 83, 4], [116, 81, 4], [120, 78, 8]];
// snare: 'half' on 3, 'back' on 2 and 4; cymbal: 'china' quarters, 'ride' eighths;
// pads: one chord a 2 bars; lead: [notes, from step]
const SONG = [
  { riff: RIFF_A + RIFF_A, snare: 'half', cym: 'china', pads: ['Bm9', 'G', 'Bm9', 'A'], lead: [HOOK, 64] },
  { riff: RIFF_B, snare: 'back', cym: 'ride', pads: ['Bm9', 'G', 'D', 'A'], lead: [HOOK_B, 0], crash: 32 },
  { riff: RIFF_C, snare: 'half', cym: 'china', pads: [] },
];

// A tiny seeded random, so the loop is the same every time
function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// Draw the loop. rate: sample rate (lower is lighter; nothing up there above
// 12 kHz anyway). only: one part alone (guitar, bass, drums, pad, lead), for
// tests; raw: not levelled (tests compare the parts). Resolves to a stereo AudioBuffer that loops without a seam.
export async function renderMusic(rate = 32000, only = null, raw = false) {
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!OAC) return null;
  const S = 60 / BPM / 4; // one 16th
  const steps = SONG.reduce((n, s) => n + s.riff.length, 0);
  const loop = steps * S;
  const TAIL = 2.5;
  const ctx = new OAC(2, Math.ceil((loop + TAIL) * rate), rate);
  const rnd = seeded(365);
  const on = (part) => !only || only === part;

  const mix = ctx.createGain();
  mix.connect(ctx.destination);
  // one room for the drums, the pad and the lead (a dark, short hall)
  const ir = ctx.createBuffer(2, Math.floor(rate * 1.8), rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < d.length; i++) d[i] = (rnd() * 2 - 1) * Math.exp((-i / rate) * 3);
  }
  const verb = ctx.createConvolver();
  verb.buffer = ir;
  const verbIn = ctx.createGain();
  verbIn.gain.value = 0.35;
  const verbLp = ctx.createBiquadFilter();
  verbLp.type = 'lowpass';
  verbLp.frequency.value = 3500;
  verbIn.connect(verbLp).connect(verb).connect(mix);
  const noise = ctx.createBuffer(1, rate * 2, rate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = rnd() * 2 - 1;

  const filt = (type, f, q) => {
    const n = ctx.createBiquadFilter();
    n.type = type;
    n.frequency.value = f;
    if (q !== undefined) n.Q.value = q;
    return n;
  };
  const panned = (pan) => {
    if (!ctx.createStereoPanner) return mix;
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    p.connect(mix);
    return p;
  };
  // an envelope: up fast, hold, die away by `end`
  const env = (t, peak, end, hold = 0) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.003);
    if (hold > 0) g.gain.setValueAtTime(peak, t + hold);
    g.gain.exponentialRampToValueAtTime(0.0008, end);
    return g;
  };
  const osc = (type, f, t, end, out) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = f;
    o.connect(out);
    o.start(t);
    o.stop(end + 0.02);
    return o;
  };
  const hiss = (t, end, out) => {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    s.connect(out);
    s.start(t, rnd() * 0.5);
    s.stop(end + 0.02);
  };

  // The guitars: two takes, hard left and right, each through its own amp
  // (tightened lows, hard clipping, scooped mids, a dull cabinet)
  const curve = new Float32Array(2048);
  for (let i = 0; i < curve.length; i++) {
    const x = (i / (curve.length - 1)) * 2 - 1;
    curve[i] = Math.tanh(x * 3.2) * 0.9 + 0.1 * Math.tanh(x * 12);
  }
  const amp = (pan) => {
    const input = ctx.createGain();
    const tight = filt('highpass', 130, 0.7);
    const drive = ctx.createGain();
    drive.gain.value = 9;
    const shaper = ctx.createWaveShaper();
    shaper.curve = curve;
    shaper.oversample = '2x';
    const low = filt('lowshelf', 110);
    low.gain.value = 7;
    const scoop = filt('peaking', 650, 0.9);
    scoop.gain.value = -7;
    const bite = filt('peaking', 2000, 1.2);
    bite.gain.value = 3;
    const cab = filt('lowpass', 4600, 0.8);
    const out = ctx.createGain();
    out.gain.value = 0.22;
    input.connect(tight).connect(drive).connect(shaper).connect(low).connect(scoop).connect(bite).connect(cab).connect(out).connect(panned(pan));
    return input;
  };
  const amps = [amp(-0.85), amp(0.85)];

  // the bass: a sine and a dull saw on the guitar's root, centred
  const bassBus = ctx.createGain();
  bassBus.gain.value = 0.2;
  const bassLp = filt('lowpass', 320, 1);
  bassBus.connect(bassLp).connect(mix);

  const drums = ctx.createGain();
  drums.gain.value = 0.55;
  drums.connect(mix);
  drums.connect(verbIn);

  const kick = (t, v = 1) => {
    const g = env(t, 1.1 * v, t + 0.32);
    g.connect(drums);
    const o = osc('sine', 165, t, t + 0.32, g);
    o.frequency.setValueAtTime(165, t);
    o.frequency.exponentialRampToValueAtTime(48, t + 0.07);
    const c = env(t, 0.5 * v, t + 0.012);
    c.connect(filt('highpass', 2500)).connect(drums);
    hiss(t, t + 0.012, c);
  };
  const snare = (t, v = 1) => {
    const g = env(t, 0.8 * v, t + 0.2);
    g.connect(filt('bandpass', 1900, 0.7)).connect(drums);
    hiss(t, t + 0.2, g);
    const b = env(t, 0.5 * v, t + 0.11);
    b.connect(drums);
    const o = osc('triangle', 210, t, t + 0.11, b);
    o.frequency.exponentialRampToValueAtTime(165, t + 0.1);
  };
  const metal = (t, len, v, f) => {
    const g = env(t, v, t + len);
    const hp = filt('highpass', f);
    g.connect(hp).connect(drums);
    hiss(t, t + len, g);
    // a few clashing partials: the trashy ring of a china
    const r = env(t, v * 0.18, t + len * 0.8);
    r.connect(hp);
    for (const p of [587, 845, 1173, 1659]) osc('square', p * (0.98 + rnd() * 0.04), t, t + len * 0.8, r);
  };
  const hat = (t, v = 1) => {
    const g = env(t, 0.22 * v, t + 0.05);
    g.connect(filt('highpass', 7500)).connect(drums);
    hiss(t, t + 0.05, g);
  };

  // a guitar note: fret on the low B, muted (a short dull chug) or open (a
  // chord ringing until `end`), on both takes a few ms apart
  const guitar = (t, end, fret, open) => {
    const root = LOW_B * Math.pow(2, fret / 12);
    const freqs = open ? [root, root * Math.pow(2, 7 / 12), root * 2] : [root];
    amps.forEach((input, side) => {
      const ts = t + side * 0.004 + rnd() * 0.004;
      const stop = open ? end : Math.min(end, ts + 0.15);
      const g = env(ts, open ? 0.6 : 0.85 + rnd() * 0.15, stop, open ? Math.max(0, stop - ts - 0.06) : 0);
      const f = filt('lowpass', open ? 5200 : 950, open ? 0.7 : 1.4);
      if (!open) f.frequency.exponentialRampToValueAtTime(320, stop);
      g.connect(f).connect(input);
      for (const hz of freqs) {
        const o = osc('sawtooth', hz, ts, stop, g);
        o.detune.value = (rnd() - 0.5) * 12;
      }
    });
  };
  const bass = (t, end, fret, open) => {
    const hz = LOW_B * Math.pow(2, fret / 12);
    const stop = open ? end : Math.min(end, t + 0.18);
    const g = env(t, 1, stop, open ? Math.max(0, stop - t - 0.05) : 0);
    g.connect(bassBus);
    osc('sine', hz, t, stop, g);
    const s = env(t, 0.35, stop, open ? Math.max(0, stop - t - 0.05) : 0);
    s.connect(bassBus);
    osc('sawtooth', hz, t, stop, s);
  };

  // the pad: a slow, wide chord under everything, mostly room
  const padBus = ctx.createGain();
  padBus.gain.value = 0.025;
  const padLp = filt('lowpass', 1400, 0.5);
  padBus.connect(padLp);
  padLp.connect(mix);
  padLp.connect(verbIn);
  const pad = (t, end, notes) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + 0.5);
    g.gain.setValueAtTime(1, end - 0.4);
    g.gain.linearRampToValueAtTime(0, end);
    g.connect(padBus);
    for (const m of notes) for (const d of [-7, 7]) {
      const o = osc('sawtooth', midiHz(m), t, end, g);
      o.detune.value = d;
    }
  };

  // the lead: a square wave, a little vibrato, a dotted-eighth echo
  const leadBus = ctx.createGain();
  leadBus.gain.value = 0.07;
  const leadLp = filt('lowpass', 3200, 0.6);
  const echo = ctx.createDelay(1);
  echo.delayTime.value = S * 3;
  const fb = ctx.createGain();
  fb.gain.value = 0.32;
  leadBus.connect(leadLp);
  leadLp.connect(panned(0.15));
  leadLp.connect(verbIn);
  leadLp.connect(echo);
  echo.connect(fb).connect(echo);
  echo.connect(panned(-0.35));
  const lead = (t, len, m) => {
    const end = t + len;
    const g = env(t, 1, end, Math.max(0, len - 0.08));
    g.connect(leadBus);
    const o = osc('square', midiHz(m), t, end, g);
    const vib = ctx.createOscillator();
    vib.frequency.value = 5.5;
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(0, t);
    depth.gain.linearRampToValueAtTime(9, t + Math.min(len, 0.4));
    vib.connect(depth).connect(o.detune);
    vib.start(t);
    vib.stop(end + 0.02);
  };

  // Lay it all out, section by section
  let at = 0; // the section's first step
  for (const sec of SONG) {
    const r = sec.riff;
    const notes = []; // [step, fret, open, length]
    for (let i = 0; i < r.length; i++) {
      const c = r[i];
      if (c === '.' || c === '-') continue;
      let len = 1;
      while (i + len < r.length && r[i + len] === '.') len++;
      const open = c >= 'A' && c <= 'Z';
      notes.push([i, c.toLowerCase().charCodeAt(0) - 97, open, len]);
    }
    for (const [i, fret, open, len] of notes) {
      const t = (at + i) * S;
      const end = t + len * S;
      if (on('guitar')) guitar(t, end, fret, open);
      if (on('bass')) bass(t, end, fret, open);
      if (on('drums')) kick(t, open ? 1 : 0.85 + rnd() * 0.15);
    }
    if (on('drums')) {
      for (let i = 0; i < r.length; i++) {
        const t = (at + i) * S;
        const beat = i % 16;
        if (sec.snare === 'half' ? beat === 8 : beat === 4 || beat === 12) snare(t);
        else if (beat % 2 === 1 && rnd() < 0.12) snare(t, 0.25); // ghost notes
        if (sec.cym === 'china' && beat % 4 === 0) metal(t, 0.45, 0.24, 3000);
        if (sec.cym === 'ride' && beat % 2 === 0) hat(t, beat % 4 === 0 ? 1 : 0.6);
        if (sec.crash !== undefined && i % sec.crash === 0) metal(t, 1.6, 0.4, 4200);
      }
    }
    if (on('pad')) {
      sec.pads.forEach((name, k) => pad((at + k * 32) * S, (at + k * 32 + 32) * S, CHORDS[name]));
    }
    if (on('lead') && sec.lead) {
      const [line, from] = sec.lead;
      for (const [i, m, len] of line) lead((at + from + i) * S, len * S, m);
    }
    at += r.length;
  }

  const done = new Promise((resolve) => (ctx.oncomplete = (e) => resolve(e.renderedBuffer)));
  const started = ctx.startRendering();
  const full = await (started && started.then ? started : done);

  // Fold the tail past the loop's end back onto its start, so the last
  // bar's ring carries over the seam; then level it
  const n = Math.round(loop * rate);
  const out = ctx.createBuffer(2, n, rate);
  let peak = 0;
  const chans = [];
  for (let ch = 0; ch < 2; ch++) {
    const src = full.getChannelData(ch);
    const d = new Float32Array(n);
    d.set(src.subarray(0, n));
    for (let i = n; i < src.length; i++) d[i - n] += src[i];
    for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(d[i]));
    chans.push(d);
  }
  const scale = peak > 0 && !raw ? 0.9 / peak : 1;
  chans.forEach((d, ch) => {
    for (let i = 0; i < n; i++) d[i] *= scale;
    out.copyToChannel(d, ch);
  });
  return out;
}
