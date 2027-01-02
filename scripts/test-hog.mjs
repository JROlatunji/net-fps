// How a dinotank drives (js/hog.js, js/proving.js), with nothing drawn: node scripts/test-hog.mjs
import assert from 'node:assert/strict';
import { HOG, Hog } from '../js/hog.js';
import { RAMPS, ROOM, TARGETS, floor, height } from '../js/proving.js';
const DT = 1 / 120;
const SIZES = [[5.2, 7.1, 10.7], [3.5, 4.6, 8.1], [4.6, 8.1, 10.7], [3.5, 3.4, 10.1]].map(([x, y, z]) => ({ x, y, z }));
const run = (h, s, input, each) => { for (let t = 0; t < s; t += DT) h.step(DT, typeof input === 'function' ? input(t) : input), each?.(t), assert.ok(Number.isFinite(h.p.x + h.p.y + h.p.z + h.q.x + h.v.x), 'NaN'); return h; };
const up = (h) => 1 - 2 * (h.q.x ** 2 + h.q.z ** 2);
for (const size of SIZES) {
  const h = new Hog(size, -25, 5);
  run(h, 2, {});
  const foot = h.foot(h.p.clone()).y;
  assert.ok(Math.abs(foot) < 0.08 && h.v.length() < 0.05 && up(h) > 0.999, 'sits level on its tracks: ' + foot.toFixed(3));
  // flat out, in a straight line (along the flat end)
  let at = 0;
  h.put(ROOM.x0 + 12, 5, Math.PI / 2), run(h, 6, { throttle: 1, look: Math.PI / 2 }, (t) => { if (!at && h.speed > HOG.top * 0.9) at = t; });
  assert.ok(at > 2 && at < 3.8, 'about three seconds to get going: ' + at.toFixed(2));
  // it goes round to where you're looking, and stays pointing there
  h.put(-60, 5, Math.PI / 2), run(h, 0.8, { throttle: 1, look: Math.PI / 2 });
  const way = (look, s, brake) => { h.put(-60, 15, Math.PI / 2), run(h, 1.6, { throttle: 1, look: Math.PI / 2 }); const v = h.speed; let slid = 0; run(h, s, { throttle: 1, look, brake }, () => (slid = Math.max(slid, Math.abs(Math.atan2(h.side, h.speed))))); return [h.heading, slid, up(h), v]; };
  const [to, grip] = way(0.9, 1.6), [swung, slide, level] = way(0.2, 1.2, true);
  assert.ok(Math.abs(to - 0.9) < 0.12, 'points where you look: ' + to.toFixed(2));
  assert.ok(slide > grip * 1.5 && slide > 0.35 && level > 0.7, `the handbrake brings the back round: ${slide.toFixed(2)} against ${grip.toFixed(2)}`);
  // standing still, looking round doesn't turn it
  h.put(-25, 5), run(h, 1, { look: 2 }), assert.ok(Math.abs(h.heading) < 0.03);
  // backwards
  run(h, 2.5, { throttle: -1, look: 0 }), assert.ok(h.speed < -7 && h.speed > -HOG.back - 1 && Math.abs(h.heading) < 0.1, 'backs up straight ' + h.speed.toFixed(1));
  // off the big ramp, flying, and down on its feet
  let air = 0;
  h.put(0, 4), run(h, 6, { throttle: 1, look: 0 }, () => (air = Math.max(air, h.air)));
  assert.ok(air > 0.7 && up(h) > 0.8, `flies ${air.toFixed(2)} s, lands ${up(h).toFixed(2)}`);
  // on its back: it gets up
  h.put(-25, 8), (h.p.y += 3), h.q.set(0, 0, 1, 0.03).normalize(), run(h, 6, {}), assert.ok(up(h) > 0.95, 'gets up: ' + up(h).toFixed(2));
  console.log(`${size.x} x ${size.y} x ${size.z}: 90% of top speed in ${at.toFixed(1)} s, slides ${(slide * 57).toFixed(0)}° on the handbrake (${(grip * 57).toFixed(0)}° without), ${air.toFixed(1)} s in the air, gets up`);
}
// anybody, anyhow, for two minutes each: it's still in the room, above the floor, and usually the right way up
let good = 0, all = 0;
for (let n = 0; n < 8; n++) {
  const h = new Hog(SIZES[n % 4], n * 8 - 28, 0);
  let look = 0, throttle = 1, brake = false, s = n * 7919 + 1;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  run(h, 120, (t) => { if (rnd() < DT * 0.9) (look += (rnd() - 0.5) * 4), (throttle = rnd() < 0.8 ? 1 : -1), (brake = rnd() < 0.15); return { throttle, look, brake }; }, () => {
    assert.ok(h.p.x > ROOM.x0 && h.p.x < ROOM.x1 && h.p.z > ROOM.z0 && h.p.z < ROOM.z1 && h.p.y > floor(h.p.x, h.p.z) - 0.2 && h.p.y < 60, 'out of the room');
    all++, (good += up(h) > 0.5);
  });
}
assert.ok(good / all > 0.9, 'the right way up ' + ((100 * good) / all).toFixed(0) + '%');
for (const [x, z] of TARGETS) assert.ok(x > ROOM.x0 + 5 && x < ROOM.x1 - 5 && z < ROOM.z1 - 5 && height(x, z) >= 0);
assert.ok(height(0, 54.9) > 4.5 && height(0, 54.9, 0) < 1 && RAMPS.length);
console.log(`Sixteen minutes of bad driving: the right way up ${((100 * good) / all).toFixed(0)}% of the time`);
