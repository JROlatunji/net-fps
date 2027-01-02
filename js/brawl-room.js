// The main game supplies its existing PeerJS connection to Level 4. The
// standalone practice and LAN transports keep their own room namespace.
// of the eight joints and releases stale inputs independently of the socket.
import { CHARACTERS, freeGuest, guestRole } from './party.js';
import { order, aims } from './limbs.js';
import { lanParty } from './lan-party.js';
import { linkConfig } from './relay.js';
import { berth, ride, spot, unberth } from './berths.js';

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
    this.pilots=Array(8).fill(null);
    // Level 4's white room (hangar.js): who's in their tank, and where the rest are.
    this.aboard=0;
    this.spots=Array(8).fill(null);
    this.rides=Array(8).fill(null);
    this.lobby=false;
    this.course='room'; // or 'harbour': the road to Eastbourne
    this.mine=order[0];
    this.code='';
    this.guest=false;
    this.occupied=1<<this.mine;
  }
  // Level 4 joins through the main game's existing four-letter room.
  session(observer=false) {
    this.integrated=true;
    return {room:this,code:this.code,isHost:!this.guest,observer,
      onEnd:fn=>{this.ended=fn;},leave:async()=>this.close()};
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
      this.pilots[member.seat]=null;
      this.occupied &= ~(1<<member.seat);
      unberth(this,member.seat);
      this.spots[member.seat]=null;
    };
    c.on('close',release);
    c.on('error',release);
    c.once('open',()=>{
      const seat=order.find(i=>!(this.occupied & (1<<i)));
      if (seat===undefined) { send(c,{full:true}); return c.close(); }
      member.seat=seat;
      if(this.integrated){
        const want=guestRole(c.metadata?.char);
        this.pilots[seat]=freeGuest(CHARACTERS.some(([id])=>id===want)?want:'groom',this.pilots.filter(Boolean));
      }
      this.occupied |= 1<<seat;
      this.members.set(c,member);
    });
    c.on('data',m=>{
      if (!this.members.has(c)) return;
      if(this.lobby && m?.at)this.spots[member.seat]=spot(m.at);
      if(this.lobby && m?.ride && this.aboard>>member.seat&1)this.rides[member.seat]=ride(m.ride)??this.rides[member.seat];
      if(this.lobby && m?.want!==undefined)this.seat(member,m.want);
      if(this.lobby && m?.out)unberth(this,member.seat);
      if (Number.isInteger(m?.keys) && m.from===member.seat) {
        member.keys=this.boss && aims(member.seat)
          ? (m.keys>=16 && m.keys<376 ? m.keys : 0) : m.keys & 15;
        member.last=performance.now();
      }
    });
  }
  // Into a tank. Whoever had that seat kept for them, and isn't in it, gets
  // the one this player leaves.
  seat(who,to) {
    const from=who===this?this.mine:who.seat;
    if(berth(this,from,to)===from)return;
    for(const m of this.members.values())if(m!==who && m.seat===to)m.seat=from;
    if(who!==this && this.mine===to)this.mine=from;
    if(who===this)this.mine=to;
    else who.seat=to;
  }
  claim(to) { this.guest?send(this.connection,{want:to}):this.seat(this,to); }
  leave() { this.guest?send(this.connection,{out:1}):unberth(this,this.mine); }
  walk(at) { this.guest?send(this.connection,{at}):this.spots[this.mine]=spot(at); }
  drive(at) { this.guest?send(this.connection,{ride:at}):this.rides[this.mine]=ride(at)??this.rides[this.mine]; }
  input(keys) { if (this.connection) send(this.connection,{from:this.mine,keys}); }
  combine(keys,now) {
    const all=Array(8).fill(0);
    if (this.mine>=0) all[this.mine]=keys;
    for (const m of this.members.values()) all[m.seat]=now-m.last<550 ? m.keys : 0;
    return all;
  }
  publish(state) {
    if(this.integrated)state={...state,level:4,pilots:this.pilots,course:this.course,...(this.lobby?{aboard:this.aboard,spots:this.spots,rides:this.rides}:{})};
    for (const [c,m] of this.members) send(c,{...state,mine:m.seat,occupied:this.occupied});
  }
  close() {
    this.ended=null;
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
