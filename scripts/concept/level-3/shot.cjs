// Level 3's concept pictures (docs/images/level-3/concept), modelled in code and drawn by the game's own PS1 renderer.
// npm ci, then: node scripts/concept/level-3/shot.cjs [devoted bosses first dark arrays altar]. None of this is in the game.
const ROOT=require('path').join(__dirname,'../../..');
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const OUT=path.join(ROOT,'docs/images/level-3/concept');
const NAMES={devoted:'1-the-devoted',bosses:'2-the-three',first:'3-watching-the-cake',dark:'4-the-dark-side',arrays:'5-the-solar-arrays',altar:'6-the-last-deck'};
(async()=>{fs.mkdirSync(OUT,{recursive:true});const js=require('esbuild').buildSync({entryPoints:[__dirname+'/main.js'],bundle:true,write:false,logLevel:'error',nodePaths:(process.env.NODE_PATH||'').split(':').filter(Boolean)}).outputFiles[0].text;
const s=http.createServer((q,r)=>{if(q.url==='/'){r.setHeader('content-type','text/html');return r.end('<body><script src="/b.js"></script>')}if(q.url==='/b.js')return r.end(js);try{r.end(fs.readFileSync(path.join(ROOT,'models/roster',path.basename(q.url))))}catch{r.statusCode=404;r.end()}}).listen(8123);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();p.on('console',m=>/error|warn/i.test(m.type())&&!/toNonIndexed|GL Driver/.test(m.text())&&console.log(m.text().slice(0,300)));p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));await p.goto('http://localhost:8123/');
for(const n of process.argv.length>2?process.argv.slice(2):Object.keys(NAMES)){try{const d=await p.evaluate(n=>shoot(n),n);fs.writeFileSync(path.join(OUT,NAMES[n]+'.png'),Buffer.from(d.split(',')[1],'base64'));console.log(n)}catch(e){console.log(n,e.message.slice(0,500))}}
await b.close();s.close()})();
