// A TV, a laptop and a phone through the end of Level 1: Shub-Dogoth dies, the cake goes up, the subway, the scorecard,
// Play again. Screenshots of each into <folder>. node scripts/release/ending.cjs <folder> <url of a served dist/>
const {chromium,devices}=require('playwright');(async()=>{const args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-features=WebRtcHideLocalIpsWithMdns','--disable-background-timer-throttling','--disable-renderer-backgrounding'];
const O=process.argv[2],b=await chromium.launch({args,proxy:{server:process.env.HTTPS_PROXY,bypass:'127.0.0.1'}});const bad=[];
const open=async(n,o,ch,name)=>{const p=await(await b.newContext(o)).newPage();p.on('pageerror',e=>bad.push(n+e.stack.slice(0,300)));await p.addInitScript(([c,nm])=>localStorage.setItem('net-shooter-settings',JSON.stringify({character:c,name:nm,bots:[]})),[ch,name]);await p.goto((process.argv[3]||'http://127.0.0.1:8123/')+'?map=25');await p.waitForFunction(()=>window.__game?.stats.frames>1,null,{timeout:60000});return p};
const tv=await open('tv',{viewport:{width:960,height:540}},'groom','');await tv.evaluate(()=>document.querySelector('[data-action="roomWatch"]').click());await tv.waitForFunction(()=>__game.net?.code,null,{timeout:30000});const code=await tv.evaluate(()=>__game.net.code);
const join=async(p,nm)=>{await p.evaluate(([c,nm])=>{const n=document.querySelector('input[name=name],#name');if(n){n.value=nm;n.dispatchEvent(new Event('input',{bubbles:true}))}document.querySelector('[data-room-form] [name=code]').value=c;document.querySelector('[data-room-form]').requestSubmit()},[code,nm]);await p.waitForFunction(()=>__game.net?.entities()['d:0'],null,{timeout:30000})};
const pc=await open('pc',{viewport:{width:640,height:360}},'groom','Jamal');await join(pc,'Jamal');
const {defaultBrowserType,...ph}=devices['iPhone 13 landscape'];const m=await open('phone',{...ph,deviceScaleFactor:1},'caterer','Sam');await join(m,'Sam');
await tv.evaluate(()=>{const w=__game.net.world;for(const k of [1,2])__game.bots.add(['dj','photo'][k-1]);w.checkpoint=9;w.dir.told.add('mass0');w.fail=.05});await tv.waitForFunction(()=>__game.net.world.dir.stage==='franken'&&__game.net.world.dir.t>1,null,{timeout:30000});
await tv.evaluate(()=>{const w=__game.net.world;const P=[...w.players.values()].filter(p=>!p.bot);const [a,c]=P;a.c.kills=41;c.c.kills=72;a.ups=1;c.ups=3;a.downs=4;c.downs=0;w.horde.dealt=new Map([[a.id,300],[c.id,900]]);w.horde.hp[w.horde.id.indexOf(w.dir.bossId)]=0;Object.assign(w.horde.mass,{ph:6,t:0,jump:null})});
await tv.waitForFunction(()=>__game.net.world.horde.mass.t>11.6,null,{timeout:40000});await tv.screenshot({path:O+'/t0-launch.png'});
await tv.waitForFunction(()=>__game.net.world.dir.stage==='leave'&&__game.net.world.dir.t>1.5,null,{timeout:30000});await m.screenshot({path:O+'/t1-phone.png'});
const place=(who,x,z,y)=>tv.evaluate(([who,x,z,y])=>{const f=__game.scenery;const gl=f.scene.children.filter(o=>o.geometry?.type==='SphereGeometry'&&o.material===f.globe).map(o=>o.position);const m=f.metroWay,ax=(gl[0].x+gl[1].x)/2-m*5.3,az=gl[0].z+48;const w=__game.net.world;const p=[...w.players.values()].filter(p=>!p.bot)[who];Object.assign(p.m,{x:ax+m*x,z:az+z,y,vx:0,vy:0,vz:0})},[who,x,z,y]);
await place(0,3,-61,-6);await tv.waitForTimeout(1500);await tv.screenshot({path:O+'/t2-tv.png'});await place(0,0,-67.5,-6);await tv.waitForTimeout(700);await place(1,4,-67.5,-6);
await tv.waitForFunction(()=>__game.net.world.dir.go!==undefined,null,{timeout:30000});for(const t of [2.6,3.6]){await tv.waitForFunction(t=>__game.net.world.dir.stage!=='leave'||__game.net.world.dir.t-__game.net.world.dir.go>t,t,{timeout:30000});await Promise.all([tv.screenshot({path:O+`/t3-${t}-tv.png`}),m.screenshot({path:O+`/t4-${t}-phone.png`})])}
await tv.waitForFunction(()=>__game.net.world.dir.stage==='demo',null,{timeout:30000});
const T=()=>tv.evaluate(()=>[__game.net.world.dir.stage,+__game.net.world.dir.t.toFixed(1),JSON.stringify(__game.net.world.dir.card)]);
const until=(n)=>tv.waitForFunction(n=>__game.net.world.dir.t>n,n,{timeout:40000});
await until(2);await tv.screenshot({path:O+'/c1-tv.png'});await pc.screenshot({path:O+'/c2-pc.png'});await m.screenshot({path:O+'/c3-phone.png'});console.log(await T());
await until(8.6);await m.waitForTimeout(500);await m.screenshot({path:O+'/c4-give.png'});
const pick=await m.$('.sc-pick');console.log('pick',!!pick);for(let i=0;i<4;i++){const e=await m.$('.sc-pick');if(!e)break;await e.tap();await m.waitForTimeout(900)}
await tv.waitForTimeout(1500);console.log(await T());await pc.screenshot({path:O+'/c5-drink.png'});await tv.screenshot({path:O+'/c6-final.png'});await m.screenshot({path:O+'/c7-phone-final.png'});
console.log('pc paused?',await pc.evaluate(()=>[document.body.className,!!document.pointerLockElement]));
await tv.click('.again');await tv.waitForTimeout(3000);console.log('again',await T(),await Promise.all([tv,pc,m].map(p=>p.evaluate(()=>[document.body.className,__game.hud.cardOn]))));
console.log('bad',bad);await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
