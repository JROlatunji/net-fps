// Optional local party server. Serves the build, never the source tree.
// The host is authoritative. Guests only send their own movement mask.
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { networkInterfaces } from 'node:os';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary'};
const valid=id=>typeof id==='string' && /^tddup-limbs-v1-[A-Z]{4}$/.test(id);
export function partyServer() {
  const http=createServer((req,res)=>{
    let path;
    try { path=new URL(req.url,'http://localhost').pathname; }
    catch { return res.writeHead(400).end(); }
    if (path==='/') return res.writeHead(302,{Location:'/combine.html?lan'}).end();
    const file=resolve(root,'.'+path);
    try {
      if (!file.startsWith(resolve(root)+sep) || !statSync(file).isFile()) return res.writeHead(404).end();
    } catch { return res.writeHead(404).end(); }
    res.setHeader('Content-Type',types[extname(file)] ?? 'application/octet-stream');
    createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  });
  const rooms=new Map();
  const wss=new WebSocketServer({server:http,path:'/limbs',maxPayload:8192});
  const send=(ws,m)=>{ if (ws?.readyState===1 && ws.bufferedAmount<64000) ws.send(JSON.stringify(m)); };
  wss.on('connection',(ws,req)=>{
    if (req.headers.origin!=='http://'+req.headers.host && req.headers.origin!=='https://'+req.headers.host) return ws.close();
    let room, n, host=false;
    ws.on('error',()=>ws.terminate());
    ws.on('message',bytes=>{
      let m;
      try { m=JSON.parse(bytes); } catch { return ws.close(); }
      if (!m || typeof m!=='object') return ws.close();
      if (!room) {
        if (m.host===null) return send(ws,{ready:true});
        if (valid(m.host) && !rooms.has(m.host)) {
          host=true;
          room={id:m.host,ws,guests:new Map(),last:0};
          rooms.set(room.id,room);
          return send(ws,{ready:true});
        }
        if (!valid(m.join) || !rooms.has(m.join)) return ws.close();
        room=rooms.get(m.join);
        if (room.guests.size>=8) return ws.close();
        n=++room.last;
        room.guests.set(n,ws);
        send(room.ws,{n,joined:true});
        return send(ws,{n:0,joined:true});
      }
      if (host) {
        if (m.drop) room.guests.get(m.drop)?.close();
        else send(room.guests.get(m.n),{n:0,data:m.data});
      } else if (Number.isInteger(m.data?.keys)) {
        send(room.ws,{n,data:{keys:m.data.keys,from:m.data.from}});
      }
    });
    ws.on('close',()=>{
      if (!room) return;
      if (host) {
        rooms.delete(room.id);
        for (const guest of room.guests.values()) guest.close();
      } else if (room.guests.delete(n)) send(room.ws,{n,left:true});
    });
  });
  return http;
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
  const port=Number(process.env.PORT)||3090;
  partyServer().listen(port,'0.0.0.0',()=>{
    console.log('Open http://localhost:'+port+'/ on this computer.');
    for (const addr of Object.values(networkInterfaces()).flat()) {
      if (addr.family==='IPv4' && !addr.internal) console.log('On the same network try http://'+addr.address+':'+port+'/');
    }
  });
}
