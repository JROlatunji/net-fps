// TEMPORARY, FOR PLAYTESTING ONLY (the Groom, Dec 25: “record our play session and learn from it”). With PLAYTEST off (js/party.js) it does nothing.
//
// Whoever's hosting keeps a recording of the wedding's bar as it's played: where everybody is and what they're pressing, what each bot's trying to do, the
// enemies, and what becomes of the concoction. It stays in the page's memory, goes nowhere by itself, and has no names in it, only who they're playing.
// The pause menu's “Save bar recording” makes a file of it, and scripts/read-recording.mjs says what happened. (Rules-side: no three.js, no DOM, but for save.)
//
// Taking it out: delete this file, scripts/read-recording.mjs and scripts/test-record.mjs, and every line with BARRECORD on it.

import { PLAYTEST } from './party.js';

const EVERY = 0.2; // s between two looks at everybody
const HORDE = 2; // the enemies, every so many of those
const MOST = 9000; // looks kept: half an hour. The oldest go first
const DULL = new Set(['swing', 'hit', 'windup', 'step', 'shot']); // (events by the hundred that say nothing)
const cm = (v) => Math.round((v ?? 0) * 100);
const tenth = (v) => Math.round((v ?? 0) * 10) / 10;

export class Recorder {
  constructor() {
    this.looks = [];
    this.events = [];
    this.world = null;
    this.game = 0; // which game it's from: one after another, all in the same file
  }

  get any() {
    return this.looks.length > 0;
  }

  // Every frame, on the host. bots: its BotTeam
  look(w, bots) {
    if (w?.dir.stage !== 'chem' || !w.dir.c || w.dir.c.done) return;
    if (w !== this.world) (this.world = w), this.game++, (this.next = 0), (this.seq = w.log.at(-1)?.seq ?? 0);
    for (const e of w.log) {
      if (e.seq <= this.seq) continue;
      this.seq = e.seq;
      if (DULL.has(e.k)) continue;
      const { k, id, p, to, why, dmg, by, n } = e;
      this.events.push({ g: this.game, t: tenth(e.t), k, id, p, to, why, dmg, by, n });
    }
    if (w.time < this.next) return;
    this.next = w.time + EVERY;
    const { c } = w.dir;
    const h = w.horde;
    const all = [...w.players.values()];
    const look = {
      g: this.game,
      t: tenth(w.time),
      c: [c.act, c.poured, c.by ?? null, tenth(c.t), tenth(c.fuse), c.lost ?? 0],
      land: c.land ? [cm(c.land[0]), cm(c.land[2])] : undefined,
      rows: c.walls?.map((r) => [r.gate, r.state, tenth(r.k)]),
      // each of you: id, who, a bot?, x, z, y (cm), which way they're looking (hundredths of a rad: yaw, pitch), health; then a bit each: 1 down, 2 green,
      // 4 under a pile of rats, 8 attack held, 16 E held; how many rats are on them; and what a bot's up to: its job, for whom
      p: all.map((p) => [p.id, p.c.role, p.bot ? 1 : 0, cm(p.m.x), cm(p.m.z), cm(p.m.y), cm(p.m.yaw), cm(p.m.pitch), Math.round(p.c.hp),
        (p.c.down ? 1 : 0) | (p.mut ? 2 : 0) | (p.under ? 4 : 0) | (p.c.atk ? 8 : 0) | (p.c.useHeld ? 16 : 0), p.hung ?? 0, bots?.bots.get(p.id)?.job ?? null]),
      n: h.alive,
    };
    // the enemies: kind, x, z (tenths of a metre), what it's doing, where it's clinging
    if (this.looks.length % HORDE === 0) {
      look.h = [];
      for (let i = 0; i < h.used; i++) if (h.on[i]) look.h.push(h.kind[i], Math.round(h.x[i] * 10), Math.round(h.z[i] * 10), h.state[i], h.cling[i]);
    }
    this.looks.push(JSON.stringify(look)); // (as text: it's a tenth of the memory)
    if (this.looks.length > MOST) this.looks.splice(0, 500);
    if (this.events.length > MOST * 2) this.events.splice(0, 1000);
  }

  text() {
    return `{"bar":1,"events":${JSON.stringify(this.events)},\n"looks":[\n${this.looks.join(',\n')}\n]}`;
  }

  async save() {
    let blob = new Blob([this.text()], { type: 'application/json' });
    let name = `bar-recording-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.json`;
    if (globalThis.CompressionStream) {
      blob = await new Response(blob.stream().pipeThrough(new CompressionStream('gzip'))).blob();
      name += '.gz';
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }
}

export const recorder = PLAYTEST ? new Recorder() : null;
