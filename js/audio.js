// Tiny synthesized sound effects, so the game ships without audio assets:
// the bottle's swings and hits, kills, blocks, the cork gun, the horde.
export class Sound {
  constructor() {
    this.ctx = null;
    this.volume = 0.6;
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
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  setVolume(volume) {
    this.volume = volume;
    if (this.master) this.master.gain.value = volume;
  }

  noiseBurst(t, duration, type, frequency, peak) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peak, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    src.connect(filter).connect(gain).connect(this.master);
    src.start(t);
    src.stop(t + duration);
  }

  tone(t, type, from, to, duration, peak) {
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + duration);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peak, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(gain).connect(this.master);
    osc.start(t);
    osc.stop(t + duration);
  }

  // `level` scales the loudness, e.g. quieter for someone else's hit

  // A swing through the air: a filtered noise sweep (every swing, hit or miss)
  swoosh(weight = 1) {
    if (!this.ctx) return;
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
    src.connect(filter).connect(gain).connect(this.master);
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
      case 'alarm': // a special's arrival, a laser locking on
        this.tone(t, 'square', 880, 660, 0.2, 0.05 * level);
        break;
      case 'slam': // the boss's ladle
        this.noiseBurst(t, 0.4, 'lowpass', 300, 0.5 * level);
        this.tone(t, 'sine', 70, 30, 0.5, 0.4 * level);
        break;
      case 'power': // the breaker, thrown
        this.tone(t, 'sawtooth', 60, 240, 1.2, 0.08);
        break;
    }
  }
}
