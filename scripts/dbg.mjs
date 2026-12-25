import { play } from './test-together.mjs';
const [, , n, seed, how, skill, from, to] = process.argv;
let last = '';
play(Number(n), Number(seed), how, skill, (w, t) => {
  const c = w.dir.c;
  if (!c || t < Number(from) || t > Number(to) || Math.floor(t) === Math.floor(t - 1 / 30)) return;
  console.log(t.toFixed(0), c.poured, c.act, 'mix', c.mix?.toFixed(2), 'fuse', c.fuse?.toFixed(1), 'by', c.by, 'on', (c.on ?? []).join(''), 'posts', JSON.stringify(c.posts ?? {}), '|', [...w.players.values()].map((p) => `${p.id}${p.side ? 'g' : 'b'}${p.mut ? 'M' : ''} ${p.m.x.toFixed(1)},${p.m.z.toFixed(1)} ${p.c.hp | 0}${p.hung ? '+' + p.hung : ''}${p.under ? 'U' : ''}${p.c.down ? 'D' : ''}`).join(' | '), '| rats', w.horde.alive);
});
