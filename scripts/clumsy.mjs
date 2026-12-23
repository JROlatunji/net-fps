// A clumsy pretend player, for testing how hard a room is on real people (bots
// never panic or miss: Quarantine was tuned on them and nobody could play it).
// They look again every half second or so, turn no faster than a thumb can, aim a bit
// off, swing at whatever's nearest whenever something's close, and only
// otherwise head for who they're after.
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
  // me: { x, z }; foes: [{ id, x, z }] near enough to see; prey: { id, x, z } or null (who they've heard shouted)
  input(me, foes, prey, dt) {
    if ((this.think -= dt) <= 0) {
      this.think = 0.45 + this.rnd() * 0.4;
      const near = foes.map((f) => [Math.hypot(f.x - me.x, f.z - me.z), f]).sort((a, b) => a[0] - b[0])[0];
      this.fight = near && near[0] < 3.2;
      this.at = this.fight ? near[1] : prey;
      this.off = (this.rnd() - 0.5) * 0.44;
    }
    // (they follow it with their eyes, a bit behind)
    const now = this.at && [...foes, prey].find((o) => o && o.id === this.at.id);
    if (now) this.at = now;
    let f = 0;
    if (this.at) {
      const want = Math.atan2(me.x - this.at.x, me.z - this.at.z) + this.off;
      const d = Math.atan2(Math.sin(want - this.yaw), Math.cos(want - this.yaw));
      this.yaw += Math.max(-3.4 * dt, Math.min(3.4 * dt, d));
      f = Math.hypot(this.at.x - me.x, this.at.z - me.z) > 1.6 && Math.abs(d) < 1.2 ? 1 : 0;
    }
    // (up against something: round it)
    if (f && Math.hypot(me.x - (this.wx ?? 1e9), me.z - (this.wz ?? 1e9)) < 0.02) this.stuck = (this.stuck ?? 0) + dt;
    else if (this.stuck > 0) this.stuck -= dt * 0.3;
    [this.wx, this.wz] = [me.x, me.z];
    if (this.stuck > 0.3) (this.side = this.rnd() < 0.5 ? 1 : -1, this.sideT = 0.9, this.stuck = 0);
    this.sideT = Math.max(0, (this.sideT ?? 0) - dt);
    // (two clicks a second or so)
    this.held = (this.held + dt) % 0.5;
    const close = this.at && Math.hypot(this.at.x - me.x, this.at.z - me.z) < 2.6;
    return { f: this.sideT ? 0.2 : f, s: this.sideT ? this.side : 0, yaw: this.yaw, pitch: 0, dt, atk: Boolean(close) && this.held < 0.1 };
  }
}
