// What you see and hear of the portals' answers (answers.js has the rules): each lights up and sings as Ghrill brings it in, and one doesn't.
// Everything you see her do is by the music as you're hearing it, not by the level's clock: the song's started in step with the clock (levelsong.js), and from then on she follows the song. So she's on the
// beat whatever the clock does, and however late your headphones are.
import * as THREE from 'three';
import { BEAT, PAIRS, ROUND, facing, singing } from './answers.js';
import { late, levelSong } from './levelsong.js';

const NOTES = [174.6, 207.7, 261.6, 311.1, 349.2, 415.3]; // Hz, a pair each, in the song's key (F minor); the one on her left's a fifth up
const LOUD = 0.2; // a voice: under the music
const FAR = 0.3; // s, and then the portals don't go by the song
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const [SHUT, LIT, OPEN] = [[0x1f5f80, 0x04101a, 0.88], [0xe2faff, 0xc4f1ff, 0.95], [0x59d3e8, 0x2f9fb8, 0.6]].map(([a, b, c]) => [new THREE.Color(a), new THREE.Color(b), c]);
const ease = (k) => ((k = Math.max(0, Math.min(1, k))), k * k * (3 - 2 * k));
// how high her arms are, 0 to 1: right up on the beat itself, down after it, and up again just in time for the next
export const stroke = (k) => (k < 0.65 ? 1 - ease(k / 0.65) : ease((k - 0.65) / 0.35) ** 1.5);

export class Answers {
  constructor(look) {
    this.look = look;
    this.rings = look.rings.map((g, i) => {
      const own = [0, 1].map((k) => {
        const m = new THREE.MeshBasicMaterial({ fog: false, ...(k ? { transparent: true, depthWrite: false, side: THREE.DoubleSide } : {}) });
        look.mats.set(`answer${i}${k}`, m); // (so it goes with the rest of them)
        return (g.children[k].material = m);
      });
      return { g, rim: own[0], in: own[1] };
    });
  }

  // lord: her (leapshorror.js)
  update(clock, d, away, lord) {
    const { sound, camera } = this.look.game;
    const { x, y, z } = camera.position;
    const way = d.lp?.c ?? -1;
    const here = !away && facing(x, y - 1.5, z);
    const song = levelSong(sound, clock, here, away); // (all the way through the level, not only here: levelsong.js)
    // (a machine that can't keep up: she's still on the beat, but the portals go by the clock, or they'd look open when they're shut)
    const T = (this.T = Math.abs(song - clock) < FAR ? song : clock);
    const at = d.lp?.x === undefined ? singing(T) : { ...singing(T), b: -1, open: false }; // (they've been let out, and she isn't leading anybody: letout.js)
    const beat = singing(song).k;
    this.rings.forEach((o, i) => {
      const lit = at.b >= 0 && i !== way && PAIRS[at.b].includes(i) ? 1 - 0.75 * ease(at.k * 1.2) : 0;
      const from = at.open ? OPEN : SHUT;
      o.rim.color.lerpColors(from[0], LIT[0], lit), o.in.color.lerpColors(from[1], LIT[1], lit), (o.in.opacity = from[2] + (LIT[2] - from[2]) * lit);
    });
    // (she never stops keeping time; it's smaller while they're open)
    if (lord && !away && z > 5 && z < 80) lord.sway.value = (this.arms = at.open ? -0.1 + 0.6 * stroke(beat) : d.lp?.x !== undefined ? 0.5 + 0.7 * stroke(beat) : -0.7 + 1.9 * stroke(beat));
    if (!here || way < 0) return void (this.cue = undefined);
    // the next ones to sing, booked a little ahead, so they're dead on it and not on whichever frame comes next
    const { ctx } = sound ?? {};
    const soon = T + 0.15 + late(ctx);
    const next = d.lp?.x === undefined ? singing(soon) : { n: -1, b: -1 };
    const cue = next.n * 10 + next.b;
    if (cue === this.cue) return;
    const first = this.cue === undefined;
    this.cue = cue;
    if (first || next.b < 0) return;
    const wait = next.n * ROUND + next.b * BEAT - T - late(ctx);
    if (wait < -0.1) return;
    // (who's to your left and who's to your right)
    camera.getWorldDirection(_v);
    for (const i of PAIRS[next.b]) {
      if (i === way) continue;
      const p = this.rings[i].g.position;
      const l = Math.hypot(p.x - x, p.z - z) || 1;
      sing(sound, NOTES[next.b] * (i % 6 < 3 ? 1 : 1.498), (-(p.x - x) * _v.z + (p.z - z) * _v.x) / l, Math.max(0, wait));
    }
  }
}
const _v = V(0, 0, 0);

// One of them answering: a voice, more or less. wait: s from now
function sing(sound, hz, pan, wait) {
  const { ctx, fx } = sound ?? {};
  if (!ctx || !fx || ctx.state !== 'running') return;
  const t = ctx.currentTime + wait;
  const out = ctx.createGain();
  out.gain.setValueAtTime(0, t), out.gain.linearRampToValueAtTime(LOUD, t + 0.025), out.gain.setTargetAtTime(0, t + 0.36, 0.13);
  const side = ctx.createStereoPanner?.();
  if (side) (side.pan.value = Math.max(-0.9, Math.min(0.9, pan))), out.connect(side).connect(fx);
  else out.connect(fx);
  const mouths = [[620, 7, 1], [1050, 9, 0.6], [2500, 9, 0.2]].map(([f, q, g]) => {
    const b = Object.assign(ctx.createBiquadFilter(), { type: 'bandpass' });
    const v = ctx.createGain();
    (b.frequency.value = f), (b.Q.value = q), (v.gain.value = g), b.connect(v).connect(out);
    return b;
  });
  const all = [0.5, 0.996, 1, 1.005].map((k) => {
    const o = Object.assign(ctx.createOscillator(), { type: 'sawtooth' });
    o.frequency.setValueAtTime(hz * k * 0.94, t), o.frequency.exponentialRampToValueAtTime(hz * k, t + 0.05);
    for (const b of mouths) o.connect(b);
    o.start(t), o.stop(t + 1.1);
    return o;
  });
  all[0].onended = () => (out.disconnect(), side?.disconnect());
}
