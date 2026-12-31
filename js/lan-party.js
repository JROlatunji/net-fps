// Optional local Wi-Fi transport for the fight. Same host and seat protocol
// as the WebRTC game. A single socket multiplexes the TV's guest links.
export function lanParty(id) {
  const listeners=new Map(), clients=new Map();
  const socket=new WebSocket('/limbs');
  const emit=(name,...args)=>listeners.get(name)?.(...args);
  const send=packet=>socket.send(JSON.stringify(packet));
  function connection(n) {
    const events=new Map();
    const c={
      dataChannel:socket, open:false,
      on:(name,fn)=>events.set(name,fn), once:(name,fn)=>events.set(name,fn),
      emit:(name,...args)=>events.get(name)?.(...args),
      send:data=>send({n,data}), close:()=>send({drop:n}),
    };
    clients.set(n,c);
    return c;
  }
  socket.onopen=()=>send({host:id ?? null});
  socket.onerror=()=>emit('error');
  socket.onclose=()=>emit('error');
  socket.onmessage=({data})=>{
    const m=JSON.parse(data);
    if (m.ready) return emit('open');
    if (m.joined) {
      const c=id ? connection(m.n) : clients.get(0);
      if (id) emit('connection',c);
      c.open=true;
      return c.emit('open');
    }
    const c=clients.get(m.n);
    if (!c) return;
    if (m.left) {
      clients.delete(m.n);
      c.open=false;
      c.emit('close');
    } else c.emit('data',m.data);
  };
  return {
    on:(name,fn)=>listeners.set(name,fn), once:(name,fn)=>listeners.set(name,fn),
    connect:room=>{send({join:room}); return connection(0);},
    destroy:()=>socket.close(),
  };
}
