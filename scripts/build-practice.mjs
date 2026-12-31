// node scripts/build-practice.mjs [boss|jump|shield|right-arm|...] [destination.html]
// Embed just the eight pilots and their textures for offline file:// play.
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';
import { CAST_FILES } from '../js/cast.js';
import { soloSeat, seats } from '../js/limbs.js';

const seat=process.argv[2] ?? 'shield';
if (seat!=='boss' && seat!=='jump' && soloSeat(seat)<0) throw Error('Choose a role from '+seats.join(', '));
const dest=process.argv[3] ?? 'practice-'+seat+'.html';
const assets={};
if(seat==='boss')for(const [path,type] of [['models/level-4/Grace.glb','model/gltf-binary'],['models/level-4/GraceFaces.png','image/png']]){
  assets[path]='data:'+type+';base64,'+readFileSync(path).toString('base64');
}
assets['audio/fanfare.mp3']='data:audio/mpeg;base64,'+readFileSync('audio/fanfare.mp3').toString('base64');
for(const who of ['groom','bestman','dj','ex','manager','maid','flower','ring']) {
  for (const file of ['models/roster/'+CAST_FILES[who]+'.glb','images/suits/'+who+'.png','images/faces/'+who+'.jpg']) {
    const type=file.endsWith('.glb') ? 'model/gltf-binary' : file.endsWith('.jpg') ? 'image/jpeg' : 'image/png';
    assets[file]='data:'+type+';base64,'+readFileSync(file).toString('base64');
  }
}
const bundle=await build({
  stdin:{resolveDir:process.cwd(),contents:`
    import {DefaultLoadingManager} from 'three';
    const files=${JSON.stringify(assets)};
    DefaultLoadingManager.setURLModifier(url=>files[url.split('?')[0]] ?? url);
    await import('./js/combine-view.js');
  `},
  bundle:true, format:'esm', minify:true, write:false, legalComments:'inline'
});
const packed=gzipSync(bundle.outputFiles[0].contents,{level:9}).toString('base64');
const css=readFileSync('css/brawl.css','utf8');
const html=readFileSync('combine.html','utf8')
  .replace('The Covenant · Til Death Do Us Part-y',seat==='boss'?'Bridezilla · Yog-Sausoth':'$&')
  .replace('<html lang="en">',seat==='boss'?'<html lang="en" data-boss>':seat==='jump'?'<html lang="en" data-jump>':'<html lang="en" data-solo="'+seat+'">')
  .replace('<link rel="stylesheet" href="css/brawl.css">',()=>'<style>'+css+'</style>')
  .replace('<script type="module" src="js/combine-view.js"></script>',()=>`<script type="module">
  try {
    const packed=Uint8Array.from(atob('${packed}'),c=>c.charCodeAt(0));
    const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));
    const url=URL.createObjectURL(new Blob([await new Response(stream).arrayBuffer()],{type:'text/javascript'}));
    try { await import(url); } finally { URL.revokeObjectURL(url); }
  } catch(error) {
    document.getElementById('load').textContent='Open this file in a current browser with WebGL 2 enabled.';
    console.error(error);
  }
</script>`);
writeFileSync(dest,html);
console.log(dest,Buffer.byteLength(html),'bytes');
