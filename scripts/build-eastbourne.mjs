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
<style>body{margin:0;overflow:hidden;background:#151628;touch-action:none}canvas{display:block;cursor:grab}canvas:active{cursor:grabbing}</style>
<body><script>${result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script></body></html>`,
);
