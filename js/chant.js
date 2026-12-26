// The hotdog cult's chant (audio/chant.mp3, made by scripts/chant.py), for as long as it's asked for: opening.js asks every frame, as liftoff.js does for the
// engines (roar.js). It dies away by itself a moment after nobody asks, so a skipped scene or a trip to the menu can't leave it going.
const LONG = 9.6; // s, and it goes round

// level: 0 to about 1; hz: how much of the top of it gets to you; at: s into it, so it's in time with them
export function chant(sound, level, hz = 9000, at = 0) {
  const { ctx, bed } = sound ?? {};
  if (!ctx || !bed || ctx.state !== 'running') return;
  sound.chanting ??= sound.decode('audio/chant.mp3').then((b) => (sound.chanting = b)).catch(() => (sound.chanting = null));
  let c = sound.chants;
  if (!c) {
    if (level < 0.01 || !(sound.chanting?.duration > 0)) return;
    const src = Object.assign(ctx.createBufferSource(), { buffer: sound.chanting, loop: true, loopStart: 0.05, loopEnd: 0.05 + LONG });
    const filter = Object.assign(ctx.createBiquadFilter(), { type: 'lowpass' });
    const gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(filter).connect(gain).connect(bed);
    src.start(0, 0.05 + (((at % LONG) + LONG) % LONG));
    c = sound.chants = { src, filter, gain };
    src.onended = () => gain.disconnect();
  }
  const t = ctx.currentTime;
  const g = c.gain.gain;
  g.cancelScheduledValues(t);
  g.setTargetAtTime(level * 1.1, t, level ? 0.08 : 0.02);
  g.setTargetAtTime(0, t + 0.4, 0.1);
  c.filter.frequency.setTargetAtTime(hz, t, 0.1);
  clearTimeout(c.off);
  c.off = setTimeout(() => (c.src.stop(), sound.chants === c && (sound.chants = null)), 1600);
}
