// npm ci && node scripts/build-eastbourne.mjs
import { build } from 'esbuild';
import { mkdirSync, writeFileSync } from 'node:fs';
const result = await build({ entryPoints: ['js/eastbourne-view.js'], bundle: true, minify: true, write: false });
mkdirSync('dist', { recursive: true });
writeFileSync(
  'dist/Eastbourne.html',
  `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Wellington to Eastbourne · Level 4</title>
<style>body{margin:0;overflow:hidden;background:#151628;touch-action:none}canvas{display:block;cursor:grab}canvas:active{cursor:grabbing}
aside{position:fixed;bottom:0;right:0;color:white;background:#122337cc;font:12px system-ui;padding:4px 8px}
a,button{color:inherit}button{font:bold 13px monospace;border:0;background:transparent;cursor:pointer}
#route{position:fixed;bottom:30px;right:6px;width:min(420px,92vw,110vh);cursor:pointer}
[hidden]{display:none}</style>
<body><canvas hidden id="route" width="840" height="560" aria-label="Harbour route. Tap a point on the road to move there."></canvas>
<aside><button id="mapButton" aria-expanded="false">Map [M]</button> · Road © <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></aside>
<script>${result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script></body></html>`,
);
