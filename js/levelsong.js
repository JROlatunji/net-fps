// Level 3's music (the Groom, Dec 27): it starts as Jamal says which way you're going (“Round the outside”), and plays round and round from then on, whether anybody's fighting or not. It
// fades for whoever's talking, and nearly right away for the three who lead the cult (audio.js under).
// Through the portal it fades right out, for that place's own music (his; otherworld.js), and it's back as you leave. It's still going, silently, so it comes back on the beat.
// It's started by the level's clock, on the beat of it, and goes round in a whole number of bars. So it's the same bar for everybody, and by the time you get to Ghrill she and it are together
// already (answersview.js).
import { LOCK_SAYS } from './level3.js';
import { MUSIC_3, MUSIC_4 } from './audio.js';

// Another song? Put it in here, and make BEAT (answers.js) a whole number of its beats. at: s into the file, as the browser plays it, that the first bar starts; bar: s; long: s of it to go
// round, a whole number of bars
const SONGS = { [MUSIC_3]: { at: 0.05, bar: 1.6, long: 166.4 } }; // (Beneath the Iron Mantle: 150 beats a minute. 104 bars: after that the file dies away to nothing)
const SAYS = LOCK_SAYS.find(([, id]) => id === 'suitup4')[0];
const APART = 0.12; // s it can be from the clock, in front of Ghrill, before it's put back
const round = (s, of) => ((s % of) + of) % of;
const apart = (s, of) => round(s + of / 2, of) - of / 2;
// s from a sound being played to you hearing it: a lot, on wireless headphones
export const late = (ctx) => Math.min(0.4, ctx?.outputLatency || ctx?.baseLatency || 0);

// Every frame. T: the level's clock; strict: it matters that it's in step; away: you're through the portal. Says what the time is by the song, as you're hearing it: or the clock's, if there isn't one
export function levelSong(sound, T, strict, away) {
  if (!sound) return T;
  sound.always = T >= SAYS;
  const { ctx } = sound;
  const song = SONGS[sound.song];
  if (!sound.always || !song || !ctx || ctx.state !== 'running' || !sound.musicOut || !(sound.musicLevel > 0) || typeof sound.track?.getChannelData !== 'function') return T;
  const t = ctx.currentTime;
  // (the first bar line on the clock once he's started saying it)
  const first = Math.ceil((SAYS + song.at) / song.bar) * song.bar;
  let from = round(T + late(ctx) - first, song.long);
  const A = sound.levelSong;
  if (A && A.src === sound.music) {
    if (A.away !== away) {
      A.away = away;
      A.up.gain.cancelScheduledValues(t), A.up.gain.setValueAtTime(A.up.gain.value, t), A.up.gain.setTargetAtTime(away ? 0 : 1, t, away ? 0.35 : 0.8);
    }
    const by = apart(t - late(ctx) - A.t0 - T, song.bar);
    if (Math.abs(by) < APART || !strict || T === A.T) A.off = 0; // (and not while it's paused)
    else A.off ||= t;
    A.T = T;
    // (put right once it's stayed wrong for a bit, by as little as it takes, and not over and over on a machine that can't keep up)
    if (!A.off || t - A.off < 0.6 || t - A.set < 6) return T + by;
    from = round(t - A.t0 - A.first - by, song.long);
  }
  const src = Object.assign(ctx.createBufferSource(), { buffer: sound.track, loop: true, loopStart: song.at, loopEnd: song.at + song.long });
  const up = ctx.createGain();
  up.gain.setValueAtTime(0, t), up.gain.linearRampToValueAtTime(away ? 0 : 1, t + 0.06);
  src.connect(up).connect(sound.musicOut);
  src.onended = () => up.disconnect();
  src.start(t, song.at + from);
  sound.music?.stop(t + 0.04);
  // (t0: when the clock would have been at 0, by it)
  (sound.music = src), (sound.musicT0 = t - song.at - from), (sound.levelSong = { src, up, away, t0: t - from - first, first, set: t, off: 0, T });
  return T;
}

// The last fight's (the Groom, Dec 28: “I want the song to start normally and once played through to the metal breakdown, loop the breakdown”). It starts at the top with the transformation, and
// never stops after that: you going down, or starting again, makes no odds to it. 120 beats a minute; the breakdown's 16 bars, 32 s, and these are just ahead of the first beat of it and of
// what comes after, where it's quiet enough and near enough the same that you can't hear the join
// How loud it is, next to every other song: the first quarter of a minute of it's 7 dB quieter than the rest, and it's got the whole transformation on top of it, so that's brought right up (he
// couldn't hear it, Dec 28); and a bit over the others all through, since there's so much shooting. s: from when till when it comes down, as the drums come in
const LOUD = { intro: 5, down: [13, 15.6], rest: 1.6 };
export const BREAKDOWN = { at: 48.00646, long: 32 };
// Every frame of it. T: s into the transformation, while you're watching that; if you never saw it (you've come in in the middle), it's the breakdown
export function fightSong(sound, T) {
  if (!sound) return;
  // (you've seen it start: it's from the top, whenever it gets here)
  if (T !== undefined && !sound.music) sound.fromTop = true;
  sound.always = true;
  const { ctx } = sound;
  // (transforming all over again: from the top)
  if (sound.song === MUSIC_4 && sound.music && T !== undefined && T < 0.5 && ctx.currentTime - sound.musicT0 > 3) sound.music.stop(), (sound.music = null), (sound.fromTop = true);
  if (sound.song !== MUSIC_4 || sound.music || !ctx || ctx.state !== 'running' || !sound.musicOut || !(sound.musicLevel > 0) || typeof sound.track?.getChannelData !== 'function') return;
  const { at, long } = BREAKDOWN;
  const t = ctx.currentTime;
  const from = sound.fromTop ? 0 : at;
  sound.fromTop = false;
  const src = Object.assign(ctx.createBufferSource(), { buffer: sound.track, loop: true, loopStart: at, loopEnd: at + long });
  const up = ctx.createGain();
  // (in the middle: not all at once. From the top it's as loud as it's meant to be from the first note: it's quiet enough to begin with, and audio.js would bring it up slowly)
  if (from) up.gain.setValueAtTime(0, t), up.gain.linearRampToValueAtTime(LOUD.rest, t + 0.25);
  else up.gain.setValueAtTime(LOUD.intro, t), up.gain.setValueAtTime(LOUD.intro, t + LOUD.down[0]), up.gain.exponentialRampToValueAtTime(LOUD.rest, t + LOUD.down[1]);
  sound.fullOn();
  src.connect(up).connect(sound.musicOut);
  src.onended = () => up.disconnect();
  src.start(t, from);
  (sound.music = src), (sound.musicT0 = t - from);
}

// And for Ghrill's concert (choirsong.js): what's playing dies away, and the breakdown comes in from the top of it (or `from` s into it) at exactly `at`, by the sound's own clock, so that everybody's on the same beat from there on
export function dropIn(sound, at, from = 0) {
  const { ctx } = sound ?? {};
  if (sound?.song !== MUSIC_4 || !ctx || !sound.musicOut || !(sound.musicLevel > 0) || typeof sound.track?.getChannelData !== 'function') return;
  const { at: top, long } = BREAKDOWN;
  const t = ctx.currentTime;
  const was = sound.music;
  if (was) {
    // (it's got its own gain in the way of it: so it's let go of, and faded by way of another)
    const down = ctx.createGain();
    try { was.disconnect(), was.connect(down).connect(sound.musicOut), down.gain.setValueAtTime(LOUD.rest, t), down.gain.setTargetAtTime(at - t > 1 ? 0.12 : LOUD.rest, t, 0.35), was.stop(at); } catch { /* (it had stopped) */ }
  }
  const src = Object.assign(ctx.createBufferSource(), { buffer: sound.track, loop: true, loopStart: top, loopEnd: top + long });
  const up = ctx.createGain();
  up.gain.value = LOUD.rest;
  src.connect(up).connect(sound.musicOut);
  src.onended = () => up.disconnect();
  src.start(at, top + (from % long));
  (sound.music = src), (sound.musicT0 = at - top - (from % long));
}
