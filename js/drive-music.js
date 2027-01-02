// Level 4's driving music (his, Jan 2: the song off the lyrics video he sent, “the music for the driving level”): audio/defiance.mp3, as it came, round and round for as long as you're in
// the white room or on the road (hangar.js). Fetched only then: nothing else in the game wants it. It goes through the game's own music (audio.js), so Settings > Music turns it up and down,
// and it dips when Grace talks, as all music does. Paused, it waits where it was; quit, it's gone.
export const DRIVE_SONG = 'audio/defiance.mp3';
const GAIN = 0.3; // (as audio.js has the other songs at 100%: it's mastered as loud as they are)

// volume: Settings > Music, 0 to 1. Not sound.musicLevel: that's turned all the way down for level 4, so the rest of the game's songs keep out of it (main.js enterBride)
export function driveMusic(sound, volume) {
  let bytes = fetch(DRIVE_SONG).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(DRIVE_SONG + ': ' + r.status)))).catch((e) => (console.warn(e), null));
  let track = null, src = null, out = null, from = 0, t0 = 0, held = false, gone = false, asked = false;
  const level = () => (held ? 0 : volume() * GAIN);
  function start() {
    const { ctx } = sound;
    out ??= ctx.createGain();
    out.gain.value = 0, out.connect(sound.musicDip ?? sound.master ?? ctx.destination);
    src = ctx.createBufferSource();
    (src.buffer = track), (src.loop = true), src.connect(out), src.start(ctx.currentTime, from % track.duration), (t0 = ctx.currentTime - from);
    out.gain.setTargetAtTime(level(), ctx.currentTime, 0.6);
  }
  return {
    // every frame: it starts once there's sound to start it with (after a press of something: browsers), and follows Settings > Music
    step() {
      if (gone || !sound?.ctx || sound.ctx.state !== 'running' || !sound.musicDip) return;
      if (!track && !asked && bytes) (asked = true), bytes.then((b) => b && sound.ctx.decodeAudioData(b)).then((b) => (track = b ?? null), () => (track = null)), (bytes = null);
      if (!track) return;
      if (!src && !held) start();
      else if (out) out.gain.setTargetAtTime(level(), sound.ctx.currentTime, 0.2);
    },
    // paused: it fades, stops, and picks up from there
    hold(yes) {
      if (gone || yes === held) return;
      held = yes;
      if (!src) return;
      const t = sound.ctx.currentTime;
      if (yes) (from = t - t0), out.gain.setTargetAtTime(0, t, 0.05), src.stop(t + 0.3), (src = null);
    },
    stop() {
      if (gone) return;
      gone = true;
      if (!src) return;
      const t = sound.ctx.currentTime;
      out.gain.setTargetAtTime(0, t, 0.25), src.stop(t + 1.5), (src.onended = () => out.disconnect());
    },
    get playing() { return Boolean(src); },
    get out() { return out; }, // (for scripts/test-hangar.mjs)
  };
}
