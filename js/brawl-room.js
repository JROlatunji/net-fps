// A separate PeerJS namespace keeps party-game rooms and limb rooms apart.
// Only masks cross from guest to host. The host binds each connection to one
// of the eight joints and releases stale inputs independently of the socket.
import { order, aims } from './limbs.js';
import { lanParty } from './lan-party.js';
import { linkConfig } from './relay.js';

const prefix='tddup-limbs-v4-';
const letters='ABCDEFGHJKLMNPQRSTUVWXYZ';
const code=()=>Array.from({length:4},()=>letters[Math.floor(Math.random()*letters.length)]).join('');
const valid=n=>Number.isInteger(n) && n>=0 && n<8;
const send=(c,data)=>{
  if (c.open && c.dataChannel?.bufferedAmount<48000) c.send(data);
};

export class Room {
  constructor(boss=false) {
    this.boss=boss;
    this.members=new Map();
    this.mine=order[0];
    this.code='';
    this.guest=false;
    this.occupied=1<<this.mine;
  }
  async open(joinCode,onState,onError,observer=false) {
    this.guest=!!joinCode;
    this.code=joinCode || code();
    if (observer || this.guest) { this.mine=-1; this.occupied=0; }
    const id=this.guest ? undefined : prefix+this.code;
    const peer=this.peer=new URLSearchParams(location.search).has('lan') ?
      lanParty(id) : new (await import('peerjs')).Peer(id,{config:await linkConfig()});
    await new Promise((resolve,reject)=>{
      let connected=false;
      const fail=()=>{
        if (this.peer!==peer) return;
        this.close();
        if (connected) onError();
        else reject(Error('Room unavailable'));
      };
      const timer=setTimeout(fail,16000);
      const ready=()=>{ clearTimeout(timer); connected=true; resolve(); };
      peer.on('error',e=>{
        if (connected && !this.guest && !peer.destroyed && e.type==='webrtc') return;
        fail();
      });
      peer.on('disconnected',()=>{ if (!peer.destroyed) peer.reconnect(); });
      if (!this.guest) {
        peer.on('connection',c=>this.accept(c));
        peer.once('open',ready);
      } else {
        peer.once('open',()=>{
          const c=this.connection=peer.connect(prefix+this.code,{serialization:'json',reliable:true});
          c.on('close',fail);
          c.on('error',fail);
          c.on('data',state=>{
            if (!valid(state?.mine)) return fail();
            this.mine=state.mine;
            this.occupied=state.occupied;
            if (!connected) ready();
            onState(state);
          });
        });
      }
    });
  }
  accept(c) {
    const member={seat:-1,keys:0,last:0};
    const release=()=>{
      if (!this.members.delete(c)) return;
      this.occupied &= ~(1<<member.seat);
    };
    c.on('close',release);
    c.on('error',release);
    c.once('open',()=>{
      const seat=order.find(i=>!(this.occupied & (1<<i)));
      if (seat===undefined) { send(c,{full:true}); return c.close(); }
      member.seat=seat;
      this.occupied |= 1<<seat;
      this.members.set(c,member);
    });
    c.on('data',m=>{
      if (!this.members.has(c)) return;
      if (Number.isInteger(m?.keys) && m.from===member.seat) {
        member.keys=this.boss && aims(member.seat)
          ? (m.keys>=16 && m.keys<376 ? m.keys : 0) : m.keys & 15;
        member.last=performance.now();
      }
    });
  }
  input(keys) { if (this.connection) send(this.connection,{from:this.mine,keys}); }
  combine(keys,now) {
    const all=Array(8).fill(0);
    if (this.mine>=0) all[this.mine]=keys;
    for (const m of this.members.values()) all[m.seat]=now-m.last<550 ? m.keys : 0;
    return all;
  }
  publish(state) {
    for (const [c,m] of this.members) send(c,{...state,mine:m.seat,occupied:this.occupied});
  }
  close() {
    const p=this.peer;
    this.peer=null;
    p?.destroy();
    this.members.clear();
    this.mine=order[0];
    this.occupied=1<<this.mine;
    this.guest=false;
    this.code='';
    this.connection=null;
  }
}
