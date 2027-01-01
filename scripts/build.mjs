#!/usr/bin/env node
// The game, built into dist/ (npm run build): what a static host serves.
//
// - js/main.js bundled with three.js and NET (@net-mesh/browser) from
//   node_modules. NET (js/net.js) stays its own chunk, loaded only when co-op
//   is opened, so solo never loads it.
// - NET's WebAssembly leaf (net_leaf.js and net_leaf_bg.wasm), copied next to
//   the chunks: NET imports it at run time from beside its own code, which no
//   bundler can follow.
// - the page and the styles.
// - the Wedding Roster models (models/roster/*.glb, loaded by js/cast.js).
// - the soundtrack (audio/*.mp3) and every other sound (audio/sounds.bin, made
//   by scripts/sounds.py), played by js/audio.js.
// - Grace's call portraits (images/grace/*.jpg, shown by js/hud.js), and her
//   recorded lines if any (audio/grace/, listed in voices.json for js/audio.js).
//
// scripts/dev.mjs (npm start) imports this to rebuild on every change.
import { context, build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { write as timeVoices } from './voice-lengths.mjs';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const out = join(root, 'dist');
const leaf = join(root, 'node_modules', '@net-mesh', 'browser', 'dist');

async function copyStatic() {
  mkdirSync(join(out, 'js'), { recursive: true });
  copyFileSync(join(root, 'level-4.html'), join(out, 'level-4.html'));
  let combine = readFileSync(join(root, 'combine.html'), 'utf8');
  // Keep the shared page URL stable while invalidating changed entry bundles.
  let html = readFileSync(join(root, 'index.html'), 'utf8');
  const build = createHash('sha256');
  for (const file of entries) {
    const version = createHash('sha256').update(readFileSync(join(out, file))).digest('hex').slice(0, 12);
    html = html.replace('"' + file + '"', '"' + file + '?v=' + version + '"');
    combine = combine.replace('"' + file + '"', '"' + file + '?v=' + version + '"');
    build.update(version);
  }
  // The page itself can sit in a phone's cache for minutes after a deploy
  // (GitHub Pages serves it with max-age=600), still naming the old entry
  // bundles. So it asks for version.json past every cache and, if a newer
  // build is out, reloads once at a URL no cache has seen (?b=<build>).
  writeFileSync(join(out, 'combine.html'), combine);
  const id = build.digest('hex').slice(0, 12);
  writeFileSync(join(out, 'version.json'), JSON.stringify({ v: id }) + '\n');
  const fresh = `<script>(()=>{const v='${id}';fetch('version.json?t='+Date.now(),{cache:'no-store'}).then((r)=>r.json()).then(({v:now})=>{const u=new URL(location.href);if(now&&now!==v&&u.searchParams.get('b')!==now){u.searchParams.set('b',now);location.replace(u)}}).catch(()=>{})})()</script>`;
  html = html.replace('<script type="module"', fresh + '\n  <script type="module"');
  writeFileSync(join(out, 'index.html'), html);
  for (const file of ['net_leaf.js', 'net_leaf_bg.wasm']) copyFileSync(join(leaf, file), join(out, 'js', file));
  mkdirSync(join(out, 'models', 'roster'), { recursive: true });
  for (const file of readdirSync(join(root, 'models', 'roster'))) {
    if (file.endsWith('.glb')) copyFileSync(join(root, 'models', 'roster', file), join(out, 'models', 'roster', file));
  }
  // (level 2's, the ones the game draws so far: js/cast.js)
  mkdirSync(join(out, 'models', 'level-2'), { recursive: true });
  for (const file of ['Intern', 'DrQuench', 'Person1', 'Person2', 'Person3', 'Person4', 'Psycho', 'Breakthrough', 'ControlGroup', 'RatMaw', 'Bride', 'Magnet', 'PeerReview', 'SecondOpinion', 'TopHat', 'Veil', 'FlowerCrown', 'PartyHat', 'BowTie', 'Balloons'].map((n) => n + '.glb')) copyFileSync(join(root, 'models', 'level-2', file), join(out, 'models', 'level-2', file));
  // Grace's call portraits (js/hud.js shows them), cut from her emotion sheet
  mkdirSync(join(out, 'images', 'grace'), { recursive: true });
  for (const file of readdirSync(join(root, 'images', 'grace'))) {
    if (file.endsWith('.jpg')) copyFileSync(join(root, 'images', 'grace', file), join(out, 'images', 'grace', file));
  }
  // the picture on his welcome sign (js/wedding.js)
  copyFileSync(join(root, 'models', 'level-2', 'BrideFace.png'), join(out, 'models', 'level-2', 'BrideFace.png'));
  mkdirSync(join(out, 'models', 'level-4'), { recursive: true }); // (Grace, for Bridezilla: js/grace-figure.js)
  for (const file of ['Grace.glb', 'GraceFaces.png']) copyFileSync(join(root, 'models', 'level-4', file), join(out, 'models', 'level-4', file));
  mkdirSync(join(out, 'images', 'guests'), { recursive: true });
  for (const file of readdirSync(join(root, 'images', 'guests'))) copyFileSync(join(root, 'images', 'guests', file), join(out, 'images', 'guests', file));
  mkdirSync(join(out, 'images', 'wedding'), { recursive: true });
  for (const file of readdirSync(join(root, 'images', 'wedding'))) copyFileSync(join(root, 'images', 'wedding', file), join(out, 'images', 'wedding', file));
  // the pictures on the Photographer's camera (js/photoview.js)
  mkdirSync(join(out, 'images', 'photos'), { recursive: true });
  copyFileSync(join(root, 'images', 'photos', 'camera.png'), join(out, 'images', 'photos', 'camera.png'));
  // the three who lead the cult, when they speak (js/cultcall.js)
  mkdirSync(join(out, 'images', 'cult'), { recursive: true });
  for (const file of readdirSync(join(root, 'images', 'cult'))) copyFileSync(join(root, 'images', 'cult', file), join(out, 'images', 'cult', file));
  // Dr Quench on level 2's screens (js/lab.js), cut from the Groom's concept picture
  mkdirSync(join(out, 'images', 'quench'), { recursive: true });
  for (const file of readdirSync(join(root, 'images', 'quench'))) copyFileSync(join(root, 'images', 'quench', file), join(out, 'images', 'quench', file));
  // what a link to the game shows, in a message (index.html og:image)
  copyFileSync(join(root, 'images', 'share.jpg'), join(out, 'images', 'share.jpg'));
  copyFileSync(join(root, 'images', 'earth.png'), join(out, 'images', 'earth.png')); // (js/earth.js)
  // Everybody's space suit (js/spacesuit.js)
  mkdirSync(join(out, 'images', 'suits'), { recursive: true });
  for (const file of readdirSync(join(root, 'images', 'suits'))) copyFileSync(join(root, 'images', 'suits', file), join(out, 'images', 'suits', file));
  // The guests' faces, for the scorecard (js/hud.js card)
  mkdirSync(join(out, 'images', 'faces'), { recursive: true });
  for (const file of readdirSync(join(root, 'images', 'faces'))) copyFileSync(join(root, 'images', 'faces', file), join(out, 'images', 'faces', file));
  // Grace's recordings, if any (audio/grace/<line id>.mp3, .m4a or .wav: see
  // js/grace.js), and voices.json listing them, which js/audio.js reads
  // (a line with no recording plays silent)
  // (a recording of a line she no longer says stays in the repo, unshipped)
  const { LINES, START2 } = await import('../js/grace.js?' + Date.now());
  const said = (id) => id in LINES || (id.startsWith('start2_') && id.slice(7) in START2);
  const voices = {};
  // (made again? Then it's a new address, or a browser that's got the old one plays that, with the new words on the screen)
  const stamp = (path) => '?' + createHash('sha256').update(readFileSync(path)).digest('hex').slice(0, 8);
  const voiceDir = join(root, 'audio', 'grace');
  mkdirSync(join(out, 'audio', 'grace'), { recursive: true });
  if (existsSync(voiceDir)) {
    for (const file of readdirSync(voiceDir).sort()) {
      const m = file.match(/^(.+)\.(mp3|m4a|wav)$/i);
      if (!m || !said(m[1]) || (voices[m[1]] && !/\.mp3$/i.test(file))) continue; // (an mp3 wins over another format)
      voices[m[1]] = file + stamp(join(voiceDir, file));
      copyFileSync(join(voiceDir, file), join(out, 'audio', 'grace', file));
    }
  }
  // (a computer reads the ones nobody's recorded yet: scripts/placeholder-voices.py. A real recording always wins)
  const stand = join(root, 'audio', 'placeholder');
  if (existsSync(stand)) for (const file of readdirSync(stand)) {
    const id = file.replace(/\.mp3$/, '');
    if (id === file || !said(id) || voices[id]) continue;
    voices[id] = 'placeholder-' + file + stamp(join(stand, file));
    copyFileSync(join(stand, file), join(out, 'audio', 'grace', 'placeholder-' + file));
  }
  writeFileSync(join(out, 'audio', 'grace', 'voices.json'), JSON.stringify(voices) + '\n');
  // the soundtrack, the sounds and whose they are (js/audio.js plays them)
  mkdirSync(join(out, 'audio'), { recursive: true });
  for (const file of readdirSync(join(root, 'audio'))) {
    if (/\.(mp3|bin)$/.test(file) || file === 'CREDITS.txt') copyFileSync(join(root, 'audio', file), join(out, 'audio', file));
  }
}

const entries = ['js/main.js', 'js/combine-view.js', 'css/brawl.css', 'css/style.css', 'css/cultcall.css'];
const options = (dev) => ({
  absWorkingDir: root,
  entryPoints: entries,
  outbase: '.',
  outdir: out,
  entryNames: '[dir]/[name]',
  chunkNames: 'js/[name]-[hash]',
  bundle: true,
  splitting: true,
  format: 'esm',
  target: 'es2022',
  minify: !dev,
  sourcemap: dev ? 'linked' : false,
  // (the fonts come from Google Fonts, as the page links them)
  external: ['https://*'],
  logLevel: 'info',
  plugins: [{ name: 'static', setup: (b) => b.onEnd(result => { if (!result.errors.length) return copyStatic(); }) }],
});

// Rebuilds on every change to the code or the styles (the page itself is
// copied on each rebuild; dev.mjs serves it straight from the source)
export async function watch() {
  timeVoices();
  rmSync(out, { recursive: true, force: true });
  const ctx = await context(options(true));
  await ctx.watch();
  return ctx;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  timeVoices(); // (before it's bundled)
  rmSync(out, { recursive: true, force: true });
  await build(options(false));
}
