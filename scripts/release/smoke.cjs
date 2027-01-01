// A TV hosting and a guest over WebRTC, bots playing a random city, then another game: any page error shows in `bad`.
// node scripts/release/smoke.cjs <url of a served dist/> [folder for screenshots]
const {chromium}=require('playwright');(async()=>{const args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-features=WebRtcHideLocalIpsWithMdns','--disable-background-timer-throttling','--disable-renderer-backgrounding'];
const b=await chromium.launch({args,executablePath:process.env.CHROMIUM,proxy:{server:process.env.HTTPS_PROXY,bypass:'127.0.0.1'}});const bad=[];
const open=async(n,w=300,h=170)=>{const p=await(await b.newContext({viewport:{width:w,height:h}})).newPage();// Local smoke pages cannot request production TURN credentials. When a
// loopback relay is supplied, keep the same PeerJS signalling and WebRTC checks.
if(process.env.LOCAL_TURN_PASSWORD && process.argv[2]?.startsWith('http://127.0.0.1:')){
  await p.route('https://party-relay.olatunji-jamal.workers.dev/',route=>route.fulfill({json:{iceServers:[{urls:'turn:127.0.0.1:3478?transport=tcp',username:'smoke',credential:process.env.LOCAL_TURN_PASSWORD}]}}));
}
p.on('pageerror',e=>bad.push(n+e.stack.slice(0,300)));await p.goto((process.argv[2]||'http://127.0.0.1:8123/'));await p.waitForFunction(()=>window.__game?.stats.frames>1,null,{timeout:60000});return p};
const tv=await open('tv',960,540);await tv.evaluate(()=>document.querySelector('[data-action="roomWatch"]').click());await tv.waitForFunction(()=>__game.net?.code,null,{timeout:30000});const code=await tv.evaluate(()=>__game.net.code);
const g=await open('g');await g.evaluate(c=>{document.querySelector('[data-room-form] [name=code]').value=c;document.querySelector('[data-room-form]').requestSubmit()},code);await g.waitForFunction(()=>__game.net?.entities()['d:0'],null,{timeout:30000});await g.waitForTimeout(1500);
const map=(p)=>p.evaluate(()=>[__game.net.entities()['d:0'].map,__game.mapN,__game.scenery===__game.block.scenery,__game.scenery.arrows?.length,__game.city.children.length]);
console.log('tv',await map(tv),'guest',await map(g));
await tv.evaluate(()=>{for(const c of ['dj','photo','maid','caterer'])__game.bots.add(c);const w=__game.net.world;for(let i=0;i<1;i++)w.checkpoint=1;w.fail=.05});await tv.waitForTimeout(500);
// play it on for real with bots, filming
for(let i=0;i<4;i++){await tv.waitForTimeout(5000);if(process.argv[3])await tv.screenshot({path:process.argv[3]+`/tv${i}.png`});console.log(await tv.evaluate(()=>{const w=__game.net.world;return [w.dir.stage,w.run?.at|0,w.horde.alive,__game.stats.fps]}))}
// over: another city for the next game, on both
await tv.evaluate(()=>{const w=__game.net.world;w.dir.stage='demo';__game.net.replay()});await tv.waitForTimeout(2500);console.log('again: tv',await map(tv),'guest',await map(g));
await g.evaluate(()=>__game.toMenu());await g.waitForTimeout(500);console.log('menu',await g.evaluate(()=>[__game.mapN,__game.scenery===__game.block.scenery,__game.scenery.root.visible]));
console.log('bad',bad);await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
