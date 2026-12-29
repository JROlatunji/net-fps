// The roar one of the big ones gives as he goes, in level 3's last fight (the Groom, Dec 29: “He needs to roar as he dies”). They'd one before, but it was a yelp a long way off, under the music. So this one's the whole room: the
// same roar three times over, low, lower and lowest, with nothing taken off it for how far away he is, and everything else gets out of its way. How it's done is Claude's, NOT approved.
export function bellow(sound, { long = 2.4, low = 1 } = {}) {
  const ctx = sound?.ctx;
  const takes = sound?.takes?.get?.('sdRoar');
  if (!ctx || ctx.state !== 'running' || !takes?.length) return false;
  const t = ctx.currentTime;
  const out = ctx.createGain();
  const warm = ctx.createBiquadFilter();
  (warm.type = 'lowshelf'), (warm.frequency.value = 180), (warm.gain.value = 7);
  out.gain.setValueAtTime(1.5, t), out.gain.setValueAtTime(1.5, t + long * 0.6), out.gain.exponentialRampToValueAtTime(0.01, t + long + 0.5);
  out.connect(warm).connect(sound.fx);
  let live = 0;
  // [s in, how high, how loud]
  for (const [at, rate, level] of [[0, 0.62, 1], [0.05, 0.44, 1.1], [0.12, 0.3, 0.9], [long * 0.42, 0.5, 0.9], [long * 0.5, 0.36, 0.9]]) {
    const [buffer, gain] = takes[live % takes.length];
    const src = ctx.createBufferSource();
    const g = ctx.createGain();
    (src.buffer = buffer), src.playbackRate.setValueAtTime(rate * low * 1.12, t + at), src.playbackRate.linearRampToValueAtTime(rate * low * 0.78, t + at + long); // (and it goes down as it goes)
    (g.gain.value = gain * level), src.connect(g).connect(out), src.start(t + at), live++;
    src.onended = () => { src.disconnect(), g.disconnect(); if (!--live) out.disconnect(), warm.disconnect(); };
  }
  const dip = sound.musicDip?.gain;
  if (dip) dip.cancelScheduledValues(t), dip.setTargetAtTime(0.12, t, 0.06), dip.setTargetAtTime(1, t + long, 0.7);
  return true;
}
