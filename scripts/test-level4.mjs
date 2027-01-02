// Run against a served build. Same canvas and document through the level picker,
// Solo, the main four-letter room and the return to the game menu.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=process.argv[2]??'http://127.0.0.1:8148/';
const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding'],proxy:process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY,bypass:'127.0.0.1'}:undefined});
const errors=[];
async function open(){
  const p=await b.newPage({viewport:{width:740,height:390},hasTouch:true});
  p.setDefaultTimeout(90000);
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack?.slice(0,400));});
  if(process.env.LOCAL_TURN_PASSWORD && url.startsWith('http://127.0.0.1:')) {
    await p.route('https://party-relay.olatunji-jamal.workers.dev/',route=>route.fulfill({json:{iceServers:[{urls:'turn:127.0.0.1:3478?transport=tcp',username:'smoke',credential:process.env.LOCAL_TURN_PASSWORD}]}}));
  }
  await p.goto(url);
  await p.waitForFunction(()=>window.__game?.stats.frames>1);
  await p.evaluate(()=>window.originalGame=__game);
  return p;
}
const menu=(p,action)=>p.tap('#menus [data-action="'+action+'"]');
async function select(p,mode){
  await p.tap('#start-at');
  await p.locator('#starts').getByText(mode,{exact:true}).tap();
  assert.equal(new URL(p.url()).searchParams.get('level'),'4');
}
async function check(p){
  assert.ok(await p.evaluate(()=>window.originalGame===window.__game && __game.level4.renderer.domElement===document.querySelector('#game')));
}
try{
  const h=await open();
  console.log('Main loaded');
  for(const [mode,selector] of [['Walk & jump tutorial','.lesson'],['Combine replay','.bride-title'],['Boss fight','.yog-status']]){
    await select(h,mode);
    await menu(h,'play');
    await menu(h,'solo');
    await h.waitForSelector(selector,{state:mode==='Combine replay'?'attached':'visible'});
    await check(h);
    if(process.env.SHOTS)await h.screenshot({path:'/tmp/mode-'+selector+'.jpg'});
    await h.tap('[data-mode=menu]');
    await h.waitForSelector('#start-at');
    assert.equal(await h.locator('#brawl').count(),0);
    console.log(mode,'OK');
  }
  const g=await open();
  for(const p of [g,h]){
    await menu(p,'play');
    await menu(p,'coop');
  }
  await menu(h,'roomHost');
  await h.waitForSelector('#brawl[data-phase=lobby]');
  const code=await h.locator('#room').innerText();
  console.log('Host ready');
  await g.fill('#menus [name=code]',code);
  await g.tap('#menus [data-room-form] button[type=submit]');
  await g.waitForSelector('.guest[data-phase=lobby]');
  await check(g);
  console.log('Guest from default level joined');
  await h.tap('#brawl [data-action=play]');
  await g.waitForSelector('[data-phase=link]');
  // (out of the white room: js/hangar.js, scripts/test-hangar.mjs)
  for(const p of [h,g])await p.waitForFunction(()=>!__game.level4.hangar);
  const pilots=await h.evaluate(()=>__game.level4.show.people.crew.map(c=>c.char));
  assert.equal(new Set(pilots).size,8);
  assert.deepEqual(await g.evaluate(()=>__game.level4.show.people.crew.map(c=>c.char)),pilots);
  await g.waitForSelector('[data-phase=fight]',{timeout:180000});
  const touch=await g.context().newCDPSession(g);
  const stick=(type,x,y)=>touch.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]});
  await stick('touchStart',110,270);
  await stick('touchMove',135,210);
  await h.waitForFunction(()=>__game.level4.room.combine(0,performance.now())[3]===1);
  await stick('touchEnd');
  await h.waitForFunction(()=>__game.level4.room.combine(0,performance.now())[3]===0);
  console.log('Remote touch knee bent and released');
  await h.keyboard.press('Escape');
  await h.tap('#brawl [data-action=quit]');
  for(const p of [h,g])await p.waitForSelector('#start-at');
  assert.deepEqual(errors,[]);
  console.log('Shared fight, remote knee and return to main OK');
}finally{await b.close();}
