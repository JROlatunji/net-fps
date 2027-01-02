// npm ci && node scripts/build-ruins.mjs
import { build } from 'esbuild';
import { mkdirSync, writeFileSync } from 'node:fs';
const result = await build({
  entryPoints: ['js/ruins-view.js'],
  loader: { '.glb': 'binary' },
  bundle: true,
  minify: true,
  write: false,
});
mkdirSync('dist', { recursive: true });
writeFileSync(
  'dist/Aftermath.html',
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1,user-scalable=no">
<title>Level 4 · Wellington after Yog-Sausoth</title>
<style>
*{box-sizing:border-box;user-select:none;touch-action:none}
body{margin:0;background:#1a111d;color:#fff6d2;overflow:hidden;font:bold 15px monospace}
canvas{display:block}
button{background:#1e1522de;color:inherit;border:1px solid #ffe5a477;padding:9px 14px;font:inherit;cursor:pointer}
button:hover,button:active{color:#221423;background:#ffbf54}
#drive{position:fixed;bottom:10%;left:50%;transform:translateX(-50%);font:bold 18px monospace;letter-spacing:2px;padding:13px 25px;white-space:nowrap;border:2px solid #ffce72;box-shadow:4px 4px #311224}
#hud{position:fixed;top:12px;left:12px;right:12px;display:flex;align-items:center;gap:8px;text-shadow:1px 2px #170d18}
#status{background:#180f1ad9;padding:8px 10px;border-left:4px solid #ffc55b}
#track{height:5px;flex:1;background:#180f1a9c}#bar{background:#ffd267;height:100%;width:0}
a{position:fixed;bottom:0;right:0;background:#151122ac;color:#e5d7dc;font:11px sans-serif;padding:3px}
#touch{display:none;position:fixed;bottom:23px;left:12px;right:12px;justify-content:space-between}
#touch button{font-size:20px;min-width:54px;padding:15px}
@media(pointer:coarse){body.running #touch{display:flex}}
@media(max-width:600px){#hud{font-size:11px;gap:4px}button{padding:8px}}
</style><body>
<div id="hud"><span id="status">WELLINGTON</span><div id="track"><div id="bar"></div></div>
<button id="mute" aria-label="Toggle sound">SND</button><button id="pause" aria-label="Play or pause">II</button></div>
<button id="drive" disabled>LOADING</button>
<div id="touch"><div><button data-key="ArrowLeft">◀</button><button data-key="ArrowRight">▶</button></div>
<div><button data-key="ArrowDown">▼</button><button data-key="ShiftLeft">▲</button></div></div>
<a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">Road © OpenStreetMap contributors</a>
<script>${result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script></body></html>`,
);
