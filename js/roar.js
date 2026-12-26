// The rocket's engines: one long roar, for as long as it's asked for (liftoff.js asks every frame). Made here out of noise: nothing recorded.
// It dies away by itself a moment after nobody asks, so a skipped scene or a trip to the menu can't leave it running.

// level: 0 to about 1; hz: how much of the top of it gets to you
export function roar(sound, level, hz = 900) {
  const { ctx, bed } = sound ?? {};
  if (!ctx || !bed || ctx.state !== 'running') return;
  let r = sound.engine;
  if (!r) {
    if (level < 0.01) return;
    const long = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, long, ctx.sampleRate);
    const x = buffer.getChannelData(0);
    let [low, slow] = [0, 0];
    for (let i = 0; i < long; i++) {
      const n = Math.random() * 2 - 1;
      low += (n - low) * 0.06;
      // (and it crackles)
      if (i % 700 === 0) slow = 0.55 + 0.45 * Math.random();
      x[i] = Math.tanh((low * 5 + n * 0.22) * slow);
    }
    for (let i = 0, f = ctx.sampleRate * 0.1; i < f; i++) x[i] = x[i] * (i / f) + x[long - f + i | 0] * (1 - i / f); // (no click where it comes round)
    const src = Object.assign(ctx.createBufferSource(), { buffer, loop: true, loopEnd: 2.9 });
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(filter).connect(gain).connect(bed);
    src.start();
    r = sound.engine = { src, filter, gain };
    src.onended = () => gain.disconnect();
  }
  const t = ctx.currentTime;
  const g = r.gain.gain;
  g.cancelScheduledValues(t);
  g.setTargetAtTime(level, t, 0.06);
  g.setTargetAtTime(0, t + 0.4, 0.12);
  r.filter.frequency.setTargetAtTime(hz, t, 0.08);
  clearTimeout(r.off);
  r.off = setTimeout(() => (r.src.stop(), sound.engine === r && (sound.engine = null)), 1800);
}
