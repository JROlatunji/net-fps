// Built LAN host, idle right hip, remote right knee and six empty seats.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {once} from 'node:events';
import {WebSocket} from 'ws';
import {partyServer} from './lan-party.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=partyServer().listen(0,'127.0.0.1');
await once(server,'listening');
const url='http://127.0.0.1:'+server.address().port;
let browser,guest,timer;
try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--enable-unsafe-swiftshader']});
  const host=await browser.newPage({viewport:{width:640,height:360}});
  host.on('pageerror',e=>console.error(e));
  await host.goto(url+'/combine.html?boss&lan');
  await host.click('[data-action=roomHost]');
  await host.waitForSelector('[data-phase=lobby]');
  const code=await host.locator('#room').innerText();
  guest=new WebSocket(url.replace('http','ws')+'/limbs',{origin:url});
  await once(guest,'open');
  guest.send(JSON.stringify({join:'tddup-limbs-v4-'+code}));
  let state;
  guest.on('message',m=>{state=JSON.parse(m).data;});
  await host.waitForFunction(async()=> (await import(document.querySelector('script[type=module][src]').src)).fight.room.occupied===72);
  await host.click('[data-action=play]');
  await host.waitForSelector('[data-phase=fight]',{timeout:120000});
  let keys=0;
  timer=setInterval(()=>guest.send(JSON.stringify({data:{from:3,keys}})),80);
  async function check(mask,expected){
    keys=mask;
    for(let i=0;i<100;i++){
      await new Promise(resolve=>setTimeout(resolve,50));
      if(state?.phase!=='fight' || state.inputs[3]!==mask)continue;
      assert.equal(state.mine,3);
      assert.deepEqual([3,4,6,7].map(n=>state.inputs[n]),expected);
      return;
    }
    assert.fail('No knee update for '+mask);
  }
  await check(1,[1,2,0,1]);
  await check(0,[0,0,0,0]);
  await host.evaluate(async()=>{
    const enemy=(await import(document.querySelector('script[type=module][src]').src)).fight.sim.enemy;
    enemy.state.round=2;
    enemy.startAttack();
  });
  await check(1,[1,1,0,2]);
  await check(2,[2,2,0,0]);
  console.log('LAN stride, release, shared crouch and straighten with idle host hip OK.');
}finally{
  clearInterval(timer);
  guest?.close();
  await browser?.close();
  server.close();
}
