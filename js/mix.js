// What level 3's last fight sounds like: every gun, loading it, the gauntlet, and what's hit. The other agent's mix (animations/party-transformations/arsenal/mix.js, at 3457329 on
// claude/party-transformations) and their bank of sounds (audio/arsenal.bin, made by soundbank.py next to it; audio/CREDITS.txt), as they were. What's ours, to fit it into the game:
// - it's fetched, once, the first time it's wanted, and there's one of these for the whole game (gunfire.js);
// - it goes out through the game's own (audio.js bed), so it dips under whoever's talking and goes by the volume in Settings. The game's got a limiter on the end of that already, so the
//   compressor in here is left out, and only its soft top (guard) is kept;
// - what somebody else does is heard from where they are (`at`), and you never hear that they're running out;
// - steps, jets and landing are the game's own already, so they aren't here.
/* eslint-disable */
import { gulp } from './implode.js';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
// Same IMA ADPCM layout as js/audio.js. Cache each take once per context.
const INDEX = [-1, -1, -1, -1, 2, 4, 6, 8];
const STEPS = [
  7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97,
  107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724,
  796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026,
  4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500,
  20350, 22385, 24623, 27086, 29794, 32767,
];
function unpack(bytes, at, out) {
  let v = 0;
  let k = 0;
  for (let i = 0; i < out.length; i++) {
    const c = i & 1 ? bytes[at + (i >> 1)] >> 4 : bytes[at + (i >> 1)] & 15;
    const s = STEPS[k];
    const d = (s >> 3) + (c & 4 ? s : 0) + (c & 2 ? s >> 1 : 0) + (c & 1 ? s >> 2 : 0);
    v = Math.max(-32768, Math.min(32767, c & 8 ? v - d : v + d));
    k = Math.max(0, Math.min(88, k + INDEX[c & 7]));
    out[i] = v / 32768;
  }
}
let fetched;
export const loadBank = () => (fetched ??= fetch('audio/arsenal.bin').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('audio/arsenal.bin: ' + r.status)))).then((b) => new Uint8Array(b)).catch((e) => ((fetched = null), Promise.reject(e))));
export function createMix(ctx, output, bytes) {
  const start = 4 + new DataView(bytes.buffer, bytes.byteOffset).getUint32(0, true);
  const bank = JSON.parse(new TextDecoder().decode(bytes.subarray(4, start)));
  const cache = new Map(),
    takes = new Map(),
    voices = [],
    last = new Map();
  const input = ctx.createGain(),
    master = ctx.createGain();
  // Soft peak guard for the first transient of clustered hits.
  const guard = ctx.createWaveShaper();
  guard.curve = Float32Array.from({ length: 2049 }, (_, i) => 0.95 * Math.tanh((i / 1024 - 1) * 1.42));
  input.connect(guard).connect(master).connect(output);
  master.gain.value = 0.82;
  // Short, asymmetric deck reflections. No feedback, so automatic fire cannot
  // build an endless echo tail. High-pass the return to leave space for the next shot.
  const send = ctx.createGain(),
    high = ctx.createBiquadFilter(),
    low = ctx.createBiquadFilter();
  high.type = 'highpass';
  high.frequency.value = 235;
  low.frequency.value = 4400;
  send.connect(high).connect(low);
  for (const [delay, pan, volume] of [
    [0.032, -0.67, 0.132],
    [0.057, 0.68, 0.113],
    [0.101, -0.28, 0.083],
    [0.158, 0.49, 0.061],
    [0.23, -0.74, 0.039],
  ]) {
    const d = ctx.createDelay(0.4),
      p = ctx.createStereoPanner(),
      g = ctx.createGain();
    d.delayTime.value = delay;
    p.pan.value = pan;
    g.gain.value = volume;
    low.connect(d).connect(p).connect(g).connect(input);
  }
  // A diffuse stereo decay behind the discrete reflections.
  const room = ctx.createConvolver(),
    ir = ctx.createBuffer(2, Math.round(0.73 * ctx.sampleRate), ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const a = ir.getChannelData(c);
    for (let j = 0; j < a.length; j++) {
      const t = j / ctx.sampleRate;
      a[j] = t < 0.027 ? 0 : (Math.random() * 2 - 1) * Math.exp(-7 * t);
    }
  }
  room.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = 0.38;
  low.connect(room).connect(wet).connect(input);
  const dry = ctx.createGain();
  dry.connect(input);
  dry.connect(send);
  let deathBus;
  function play(name, gain, rate = 1, pan = 0, delay = 0, gap = 0) {
    const now = ctx.currentTime;
    if (now - (last.get(name) ?? -1) < gap) return;
    for (let j = voices.length - 1; j >= 0; j--) if (voices[j] <= now) voices.splice(j, 1);
    if (voices.length >= 36 && gain < 0.29) return;
    last.set(name, now);
    const def = bank[name],
      index = ((takes.get(name) ?? -1) + 1) % def.t.length;
    takes.set(name, index);
    const [at, n, level] = def.t[index];
    if (!cache.has(at)) {
      const b = ctx.createBuffer(1, n, def.r);
      unpack(bytes, start + at, b.getChannelData(0));
      cache.set(at, b);
    }
    const src = ctx.createBufferSource(),
      p = ctx.createStereoPanner(),
      g = ctx.createGain();
    src.buffer = cache.get(at);
    src.playbackRate.value = rate * (0.976 + Math.random() * 0.048);
    p.pan.value = clamp(pan, -1, 1);
    g.gain.value = gain * level;
    src.connect(g).connect(p).connect(dry);
    src.start(now + delay);
    voices.push(now + delay + src.buffer.duration / src.playbackRate.value);
  }
  // Keep impact position relative to the camera even during strafes and free look.
  function space(point, cam) {
    const local = point.clone().applyMatrix4(cam.matrixWorldInverse),
      d = local.length();
    return [clamp((local.x / Math.max(0.1, d)) * 1.45, -0.95, 0.95), clamp(6 / (d + 2), 0.28, 1)];
  }
  // Ours: the klaxon, while your shield's gone (his, Dec 28). One blast of it: two horns a rough fifth apart, not quite in tune, winding up as they start, through a tin box
  let horn;
  function klaxon(gain) {
    const t = ctx.currentTime,
      out = ctx.createGain(),
      tin = ctx.createBiquadFilter(),
      rasp = ctx.createWaveShaper();
    rasp.curve = Float32Array.from({ length: 257 }, (_, i) => Math.tanh(((i - 128) / 128) * 4));
    (tin.type = 'bandpass'), (tin.frequency.value = 1050), (tin.Q.value = 0.9);
    out.gain.setValueAtTime(0, t), out.gain.linearRampToValueAtTime(gain, t + 0.02), out.gain.setValueAtTime(gain, t + 0.33), out.gain.linearRampToValueAtTime(0, t + 0.42);
    rasp.connect(tin).connect(out).connect(dry);
    for (const [f, k] of [[311, 0.5], [314.5, 0.4], [466, 0.42]]) {
      const o = ctx.createOscillator(),
        g = ctx.createGain();
      (o.type = 'sawtooth'), (g.gain.value = k);
      o.frequency.setValueAtTime(f * 0.72, t), o.frequency.exponentialRampToValueAtTime(f, t + 0.07), o.frequency.setValueAtTime(f, t + 0.3), o.frequency.exponentialRampToValueAtTime(f * 0.86, t + 0.42);
      o.connect(g).connect(rasp), o.start(t), o.stop(t + 0.44);
    }
    horn = out;
  }
  function hush() {
    if (horn) horn.gain.cancelScheduledValues(ctx.currentTime), horn.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
    horn = null;
  }
  function reset() {
    hush();
    if (deathBus) {
      deathBus.gain.setTargetAtTime(0, ctx.currentTime, 0.014);
      deathBus = null;
    }
    last.clear();
  }
  return {
    ctx,
    reset,
    klaxon,
    hush,
    volume(v) {
      master.gain.setTargetAtTime(clamp(v, 0, 1), ctx.currentTime, 0.012);
    },
    // somebody else's: shot, or strike, or it landing, from over there
    at(what, i, n, point, cam) {
      const [pan, g] = space(point, cam);
      if (what === 'shot') play('gun' + i, ([2, 3, 7, 8, 10, 12].includes(i) ? 0.62 : 0.46) * g * g, 1 + n * 0.035, pan, 0, 0.02);
      else if (what === 'load') play('seat', 0.26 * g * g, 1, pan, 0.6, 0.1);
      else play((what === 'cast' ? 'cast' : 'slam') + n, 0.5 * g * g, 1, pan, 0, 0.05);
    },
    shot(i, remaining, burst) {
      // Small pitch ramp across a pulse burst. A dry ratchet warns of the last three rounds.
      const heavy = [2, 3, 7, 8, 10, 12].includes(i);
      play('gun' + i, heavy ? 0.78 : 0.62, 1 + burst * 0.035, 0.09);
      if (heavy) play('rack', 0.17, i === 7 ? 0.76 : 1, 0.32, 0.12);
      if (i === 7 || i === 12) play('brass', 0.135, 0.91, 0.69, 0.31);
      if (remaining < 3) play(remaining ? 'release' : 'lock', 0.26, remaining ? 1.48 : 0.67, 0.24, 0.046);
    },
    reload(i, p, previous) {
      // Cue against the same normalised poses as reload.js, including the cylinder
      // ejection and the two separate shell contacts. Skipped frames still fire once.
      const cross = (a) => previous < a && p >= a;
      const rate = [1.1, 0.98, 0.78, 0.85, 1.04, 1.28, 1.19, 0.89, 0.76, 1.13, 0.83, 1.18, 0.82, 1.21][i];
      if (cross(0.04)) play('hiss', 0.17, rate, -0.35);
      if (cross(0.156)) {
        play('release', 0.42, rate, 0.16);
        play('rack', 0.27, rate, -0.18, 0.029);
      }
      if (i === 0 && cross(0.212)) {
        play('cork', 0.58, 1, -0.24);
        play('glass', 0.16, 1.21, -0.32, 0.096);
      }
      if (i === 7)
        for (let j = 0; j < 6; j++)
          if (cross(0.25 + j * 0.032)) play('brass', 0.225, 0.71 + 0.09 * j, -0.46 + j * 0.17, j * 0.006);
      if (cross(0.39)) play('rush', 0.16, 1.21 * rate, -0.5);
      if (cross(0.522)) play('release', 0.25, 1.25 * rate, -0.23);
      if (cross(0.61)) {
        play('seat', 0.56, rate, -0.13);
        if (i === 3 || i === 10) play('seat', 0.37, rate * 1.35, 0.19, 0.045);
        if (i === 4 || i === 9)
          for (let j = 0; j < 4; j++) play('release', 0.16, 1.35 + j * 0.17, 0.13, j * 0.039);
      }
      if (cross(0.702)) play('rack', 0.34, rate, -0.08);
      if (cross(i === 7 ? 0.722 : 0.79)) play('lock', 0.49, rate, 0.15);
      if (cross(0.824)) play([0, 11, 13].includes(i) ? 'glass' : 'coil', 0.19, rate, 0.23);
    },
    impact(point, cam, dead, crit) {
      const [pan, g] = space(point, cam);
      play(dead ? 'break' : 'body', 0.4 * g, dead ? 0.94 : 1.08, pan, 0.015, 0.044);
      if (crit) play('critical', 0.235, 1.12, pan * 0.52, 0.028, 0.055);
    },
    miss(point, cam) {
      const [pan, g] = space(point, cam);
      play('deck', 0.27 * g, 0.83, pan, 0.056, 0.11);
    },
    death(point, cam, slow) {
      // Preserve the original rising suction and closing pop. Share one per nearby
      // cluster, with position and delay determined by the first eye in that cluster.
      const now = ctx.currentTime;
      if (now - (last.get('eye') ?? -1) < 0.17) return;
      last.set('eye', now);
      if (!deathBus) {
        deathBus = ctx.createGain();
        deathBus.connect(dry);
      }
      const [pan, g] = space(point, cam),
        p = ctx.createStereoPanner();
      p.pan.value = pan;
      p.connect(deathBus);
      gulp(ctx, p, now, 0.245 * g, slow);
    },
    cast(combo) {
      play('cast' + combo, 0.58, 1, -0.46);
      play('rush', 0.23, 1.36, -0.35, 0.036);
    },
    slam(combo, count) {
      play('slam' + combo, [0.75, 0.73, 0.86][combo], 1, combo === 1 ? 0.28 : 0);
      if (count) play('break', 0.41, 0.84, -0.18, 0.052);
      if (combo === 1) play('glass', 0.24, 0.71, 0.63, 0.09);
      if (combo === 2) play('land', 0.42, 0.7, 0, 0.09);
    },
    // your shield, or somebody else's: it breaks, it starts mending, and it's whole again
    shield(what, point, cam) {
      const [pan, g] = point ? space(point, cam) : [0, 1];
      if (what === 'break') play('glass', 0.8 * g, 0.72, pan, 0, 0.2), play('break', 0.5 * g, 0.8, pan, 0.03, 0.2);
      else if (what === 'mend') play('coil', 0.34 * g, 0.9, pan, 0, 1), play('rush', 0.24 * g, 1.3, pan, 0.1, 1);
      else play('lock', 0.34 * g, 1.35, pan, 0, 0.5), play('glass', 0.13 * g, 1.8, pan, 0.03, 0.5);
    },
    // one of them going for somebody: a claw through the air, or down on the deck
    claw(point, cam, down, got) {
      const [pan, g] = space(point, cam);
      if (down) play('deck', 0.62 * g, 0.7, pan, 0, 0.06), play('scrape', 0.3 * g, 0.8, pan, 0.04, 0.06);
      else play('scrape', (got ? 0.42 : 0.24) * g, 1.15, pan, 0, 0.05), got && play('body', 0.3 * g, 1.1, pan, 0.01, 0.05);
    },
    nearby(point, cam, breathing) {
      const [pan, g] = space(point, cam);
      if (breathing) play('breath', 0.13 * g, 0.84, pan, 0, 1.23);
      else play('scrape', 0.093 * g, 1.42, pan, 0, 0.165);
    },
  };
}
