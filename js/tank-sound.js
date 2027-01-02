// What a dinotank sounds like going: two notes and a growl, up through four gears as it gets faster, like the Warthog's. And its roar, which is its horn. Made up as it goes, so there's no file
// for any of it. ctx, out: the game's own sound (audio.js), so it goes by its volume.
export function engine(ctx, out) {
  const gain = ctx.createGain(), low = ctx.createBiquadFilter(), pan = ctx.createStereoPanner?.();
  (gain.gain.value = 0), (low.type = 'lowpass'), (low.frequency.value = 300), (low.Q.value = 3);
  const notes = [['sawtooth', 1, 0.5], ['square', 0.5, 0.34], ['sawtooth', 2.02, 0.14]].map(([type, k, level]) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    (o.type = type), (g.gain.value = level), o.connect(g).connect(low), o.start();
    return [o, k];
  });
  pan ? low.connect(gain).connect(pan).connect(out) : low.connect(gain).connect(out);
  return {
    // speed: 0 to 1 of its most; push: how hard it's being driven, 0 to 1; level, side: how loud and where
    set(speed, push, level, side = 0) {
      const t = ctx.currentTime, s = Math.min(1, Math.abs(speed)), gears = [0, 0.24, 0.48, 0.74, 1.01], i = gears.findIndex((g, n) => s >= g && s < gears[n + 1]);
      const rev = 0.3 + 0.7 * ((s - gears[i]) / (gears[i + 1] - gears[i])) * (i ? 0.72 : 1) + (i ? 0.2 : 0);
      for (const [o, k] of notes) o.frequency.setTargetAtTime((34 + 62 * rev + 12 * push) * k, t, 0.06);
      low.frequency.setTargetAtTime(170 + 620 * rev * (0.45 + 0.55 * push), t, 0.08);
      gain.gain.setTargetAtTime(level * (0.1 + 0.12 * push + 0.05 * rev), t, 0.08), pan?.pan.setTargetAtTime(side, t, 0.1);
    },
    stop() { gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05); for (const [o] of notes) o.stop(ctx.currentTime + 0.3); setTimeout(() => (pan ?? gain).disconnect(), 400); },
  };
}
// (big: a deep one, or not)
export function roar(ctx, out, big = 1, level = 1) {
  const t = ctx.currentTime, long = 1.15, g = ctx.createGain(), f = ctx.createBiquadFilter(), o = ctx.createOscillator(), shake = ctx.createOscillator(), depth = ctx.createGain();
  const n = ctx.createBufferSource(), b = ctx.createBuffer(1, ctx.sampleRate * long, ctx.sampleRate), d = b.getChannelData(0), ng = ctx.createGain();
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  (n.buffer = b), (ng.gain.value = 0.5), (o.type = 'sawtooth'), (f.type = 'bandpass'), (f.Q.value = 1.4);
  o.frequency.setValueAtTime(150 / big, t), o.frequency.linearRampToValueAtTime(230 / big, t + 0.18), o.frequency.exponentialRampToValueAtTime(62 / big, t + long);
  (shake.frequency.value = 31 / big), (depth.gain.value = 46 / big), shake.connect(depth).connect(o.frequency);
  f.frequency.setValueAtTime(420, t), f.frequency.linearRampToValueAtTime(1300 / big, t + 0.2), f.frequency.exponentialRampToValueAtTime(260, t + long);
  g.gain.setValueAtTime(0.0001, t), g.gain.exponentialRampToValueAtTime(0.9 * level + 0.001, t + 0.07), g.gain.setValueAtTime(0.9 * level + 0.001, t + 0.5), g.gain.exponentialRampToValueAtTime(0.0001, t + long);
  o.connect(f), n.connect(ng).connect(f), f.connect(g).connect(out);
  for (const q of [o, shake, n]) q.start(t), q.stop(t + long);
  o.onended = () => g.disconnect();
}
