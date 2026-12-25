// The picture of the bride's church in docs/level-2.md, drawn from the numbers the game uses (js/pewplan.js, js/order.js): run it again if they change.
// node scripts/plan-chapel.mjs      (needs Playwright; writes docs/images/level-2/5-the-chapel.png)
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { NAMES, PEW, PLANS, halfOf } from '../js/pewplan.js';
import { BRIDE as K } from '../js/level2.js';
import { guestOf } from '../js/pews.js';
import { SERVICE } from '../js/order.js';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? '/opt/node22/lib/node_modules/playwright');
const out = fileURLToPath(new URL('../docs/images/level-2/5-the-chapel.png', import.meta.url));
const [X0, X1, Z0, Z1] = [-0.6, 27.6, -285.3, -236.3];
const S = 8.1; // px a metre
const at = (x, z) => [(x - X0) * S, (z - Z0) * S];
const box = (x0, x1, z0, z1, extra) => `<rect x="${(x0 - X0) * S}" y="${(z0 - Z0) * S}" width="${(x1 - x0) * S}" height="${(z1 - z0) * S}" ${extra}/>`;
const dot = (x, z, r, extra) => `<circle cx="${at(x, z)[0]}" cy="${at(x, z)[1]}" r="${r}" ${extra}/>`;
// The room, from above: her at the top, the doors at the bottom
const room = (n) => {
  const plan = PLANS[n];
  let s = box(X0, X1, Z0, Z1, 'fill="#0d1117" stroke="#2b3340" stroke-width="3" rx="8"') + box(12.2, 14.8, Z0 + 4, Z1, 'fill="#4a1620"');
  plan.forEach(([x, z, turn], k) => {
    const [hx, hz] = halfOf(turn);
    s += box(x - hx, x + hx, z - hz, z + hz, 'fill="#8a5634" stroke="#c98a5a" stroke-width="1" rx="2"');
    for (let j = 0; j < 3; j++) if (guestOf(n, n - 1, k, j)) s += dot(x + (turn % 2 ? 0 : PEW.seats[j]), z + (turn % 2 ? PEW.seats[j] : 0), 3.2, 'fill="#ff5d52"');
  });
  for (const b of K.buttons) s += box(b.x - 0.6, b.x + 0.6, Z1 - 0.9, Z1 - 0.2, 'fill="#ffce4a"');
  s += dot(K.stand.x, K.stand.z, 7, 'fill="#5ee08a"') + dot(K.home.x, K.home.z, 13, 'fill="#93a09a"') + dot(K.home.x, K.home.z, 6, 'fill="none" stroke="#a87bff" stroke-width="4"');
  return `<svg viewBox="-2 -2 ${(X1 - X0) * S + 4} ${(Z1 - Z0) * S + 4}">${s}</svg>`;
};
const arrow = (x0, y0, x1, y1, c) => `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${c}" stroke-width="5" marker-end="url(#h${c.slice(1)})"/>`;
const head = (c) => `<marker id="h${c.slice(1)}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
// Each thing she does, in a little church of its own
const icon = (body) => `<svg width="176" height="150"><defs>${['#c9a0ff', '#ff5d52', '#e8b27a'].map(head).join('')}</defs><rect x="2" y="2" width="172" height="146" rx="8" fill="#0d1117" stroke="#2b3340" stroke-width="3"/>${body}<circle cx="88" cy="26" r="11" fill="#93a09a"/><circle cx="88" cy="26" r="5" fill="none" stroke="#a87bff" stroke-width="3"/></svg>`;
const you = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="#f4efe6"/>`;
const pew = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#8a5634" stroke="#c98a5a"/>`;
const TRICKS = {
  pulse: ['Rings along the floor', 'JUMP', icon(`${[34, 62, 92].map((r) => `<circle cx="88" cy="26" r="${r}" fill="none" stroke="#a87bff" stroke-width="5" stroke-dasharray="9 4"/>`).join('')}${you(88, 134)}`)],
  sweep: ['Pews, wherever most of you are', 'JUMP', icon(`${[34, 60, 86, 112].map((y) => pew(24, y, 9, 23)).join('')}${arrow(44, 58, 150, 58, '#e8b27a')}${arrow(44, 112, 150, 112, '#e8b27a')}${you(100, 85)}`)],
  pipes: ['The organ, rolling down the room', 'JUMP', icon(`<rect x="12" y="52" width="152" height="9" rx="4" fill="#c4b47c"/><rect x="12" y="82" width="152" height="9" rx="4" fill="#c4b47c"/>${arrow(40, 98, 40, 128, '#e8b27a')}${arrow(136, 98, 136, 128, '#e8b27a')}${you(88, 128)}`)],
  wall: ['A wall of field lines', 'FIND THE GAP', icon(`${[[8, 48], [84, 132]].map(([a, b]) => Array.from({ length: Math.floor((b - a) / 8) + 1 }, (_, n) => `<line x1="${a + n * 8}" y1="56" x2="${a + n * 8 + 3}" y2="92" stroke="#a87bff" stroke-width="4"/>`).join('')).join('')}<rect x="54" y="92" width="26" height="50" fill="#5affc0" opacity=".3"/><rect x="138" y="92" width="26" height="50" fill="#5affc0" opacity=".3"/>${you(67, 122)}`)],
  throw: ['A power supply, off the wedding list', 'MOVE', icon(`<rect x="26" y="40" width="20" height="30" rx="2" fill="#e6ebe6"/><ellipse cx="36" cy="55" rx="26" ry="22" fill="none" stroke="#a87bff" stroke-width="3"/>${arrow(56, 68, 104, 108, '#ff5d52')}<circle cx="118" cy="118" r="18" fill="none" stroke="#ff5d52" stroke-width="4"/>${you(150, 78)}`)],
};
const NEW = ['A practice. One of each, and hardly any guests', 'More of it, more often. Things over your head', 'Two rings, twice as much thrown, pews there and back. The wall. The organ', 'Three rings, three sweeps, and some of what she throws comes back'];
const html = `<style>
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&display=swap');
*{box-sizing:border-box;margin:0}body{background:#10141b;color:#f4efe6;font:500 25px/1.3 Rajdhani,'DejaVu Sans Condensed',sans-serif;width:1080px;padding:32px 48px 40px}
h1{font-size:46px;text-align:center;letter-spacing:.02em}.sub{text-align:center;color:#8b93a3;font-size:28px;margin-bottom:26px}
section{border:4px solid var(--c);border-radius:16px;background:#161c26;padding:22px 24px;margin-bottom:22px}h2{color:var(--c);font-size:32px;margin-bottom:6px;letter-spacing:.02em}p{color:#d9d6cf}
.four{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px;text-align:center}.four svg{width:100%;height:auto}.four b{display:block;font-size:25px;margin-bottom:4px}
.five{display:grid;grid-template-columns:repeat(5,1fr);gap:9px;margin-top:14px;text-align:center;line-height:1.1}.five b{display:block;color:#5ee08a;font-size:27px;margin-top:4px}.five span{font-size:21px;color:#d9d6cf}
ol{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:0;list-style:none;margin-top:12px}li{background:#0d1117;border-radius:10px;padding:12px 14px;font-size:23px;line-height:1.15}li b{display:block;color:var(--c);font-size:24px;margin-bottom:4px}
.key{display:flex;gap:24px;justify-content:center;font-size:21px;color:#8b93a3;margin-top:10px}.key i{display:inline-block;width:15px;height:15px;border-radius:50%;margin-right:7px;vertical-align:-1px}</style>
<h1>THE CHAPEL</h1><div class="sub">Everything in the room gets up, or gets thrown</div>
<section style="--c:#ffce4a"><h2>IT’S NEVER THE SAME ROOM TWICE</h2><p>Every cable you melt, all twenty pews go up in the air and come down somewhere else, guests and all.</p>
<div class="four">${[1, 2, 3, 4].map((n) => `<div><b>${NAMES[n]}</b>${room(n)}</div>`).join('')}</div>
<div class="key"><span><i style="background:#93a09a"></i>her</span><span><i style="background:#8a5634;border-radius:3px"></i>pews</span><span><i style="background:#ff5d52"></i>guests</span><span><i style="background:#5ee08a"></i>the punch</span><span><i style="background:#ffce4a;border-radius:3px"></i>the buttons</span></div></section>
<section style="--c:#ff5d52"><h2>THE CONGREGATION GETS UP</h2><p>A pew at a time, whoever’s nearest you. Hit one that’s sat down, and they’re all up.</p></section>
<section style="--c:#a87bff"><h2>AND SHE THROWS THE CHURCH AT YOU</h2><div class="five">${Object.values(TRICKS).map(([say, go, pic]) => `<div>${pic}<b>${go}</b><span>${say}</span></div>`).join('')}</div></section>
<section style="--c:#8fe3ff;margin:0"><h2>HOW IT BUILDS</h2><ol>${NEW.map((s, n) => `<li><b>${['First cable', 'Second', 'Third', 'The last one'][n]}</b>${s}</li>`).join('')}</ol></section>`;
if (SERVICE.length !== NEW.length) throw new Error('order.js has changed: so must this');
const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 1080, height: 900 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out, fullPage: true });
await b.close();
console.log(out);
