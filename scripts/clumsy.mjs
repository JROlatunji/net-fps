// A clumsy pretend player, for testing how hard a room is on real people (bots
// never panic or miss: Quarantine was tuned on them and nobody could play it).
// They look again every half second or so, turn no faster than a thumb can, aim a bit
// off, swing at whatever's nearest whenever something's close, and only
// otherwise go where they mean to.
export class Clumsy {
  constructor(seed = 1) {
    this.s = seed * 7919 + 13;
    this.yaw = 0;
    this.think = 0;
    this.held = 0;
  }
  rnd() {
    return ((this.s = (this.s * 16807) % 2147483647) % 100000) / 100000;
  }
  // me: { x, z }; foes: [{ id, x, z }] near enough to see; goal: { x, z } where they mean to be, or null;
  // o.rush: they're being chased, so they keep going rather than stop and fight;
  // o.hit: { x, z } something to hit when they're by it (a button), once they've noticed it wants hitting
  input(me, foes, goal, dt, { rush = false, hit = null } = {}) {
    this.noticed = hit ? (this.noticed ?? 0) + dt : 0;
    const btn = hit && this.noticed > 0.5 && Math.hypot(hit.x - me.x, hit.z - me.z) < 2.6 ? hit : null;
    if ((this.think -= dt) <= 0) {
      this.think = 0.45 + this.rnd() * 0.4;
      const near = foes.map((f) => [Math.hypot(f.x - me.x, f.z - me.z), f]).sort((a, b) => a[0] - b[0])[0];
      this.fight = near && near[0] < (rush ? 1.3 : 3.2) ? near[1] : null;
      this.off = (this.rnd() - 0.5) * 0.44;
    }
    // (they follow it with their eyes, a bit behind)
    if (this.fight) this.fight = foes.find((o) => o.id === this.fight.id) ?? null;
    const at = btn ?? this.fight ?? goal;
    let f = 0;
    if (at) {
      const d = Math.atan2(Math.sin(Math.atan2(me.x - at.x, me.z - at.z) + this.off - this.yaw), Math.cos(Math.atan2(me.x - at.x, me.z - at.z) + this.off - this.yaw));
      this.yaw += Math.max(-3.4 * dt, Math.min(3.4 * dt, d));
      f = Math.hypot(at.x - me.x, at.z - me.z) > (at === goal ? 0.7 : 1.6) && Math.abs(d) < 1.2 ? 1 : 0;
    }
    // (up against something: round it)
    if (f && Math.hypot(me.x - (this.wx ?? 1e9), me.z - (this.wz ?? 1e9)) < 0.02) this.stuck = (this.stuck ?? 0) + dt;
    else if (this.stuck > 0) this.stuck -= dt * 0.3;
    [this.wx, this.wz] = [me.x, me.z];
    if (this.stuck > 0.3) (this.side = this.rnd() < 0.5 ? 1 : -1, this.sideT = 0.9, this.stuck = 0);
    this.sideT = Math.max(0, (this.sideT ?? 0) - dt);
    // (two clicks a second or so, at anything close)
    this.held = (this.held + dt) % 0.5;
    const close = at && at !== goal && Math.hypot(at.x - me.x, at.z - me.z) < 2.6;
    const sure = !btn || at !== btn || Math.abs(Math.atan2(Math.sin(Math.atan2(me.x - at.x, me.z - at.z) - this.yaw), Math.cos(Math.atan2(me.x - at.x, me.z - at.z) - this.yaw))) < 0.24; // (they look at a button before they hit it)
    return { f: this.sideT ? 0.2 : f, s: this.sideT ? this.side : 0, yaw: this.yaw, pitch: 0, dt, atk: Boolean(close) && sure && this.held < 0.1 };
  }
}
