// Metres, seconds and radians in the vertical plane of the falling deck.
// Only the host runs Box2D. Positive angles swing a hanging segment forward.
import { World, Vec2, Box, Circle, RevoluteJoint } from 'planck';
import { axis, chains } from './limbs.js';

export const STEP = 1/90;
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const pos = b => [b.getPosition().x,b.getPosition().y,b.getAngle()];
export const BOSS_RADIUS = 3.3;
export const BALL_RADIUS = 0.63;
// The fight's numbers, in one place (scripts/test-brawl-people.mjs measures them).
export const TUNE = {
  life:100, foe:130,          // health of each (the bars read percent)
  first:5,                    // s before Yog-Sausoth's first attack
  shotEvery:4.6, rushEvery:3.9, // s between attacks, far and close
  rage:0.5, rageEvery:0.8,    // under half its health, it attacks a fifth sooner
  shot:10, rush:10, fall:3,   // what each costs the Covenant (falls are often: ~9 a fight)
  punch:1.25, punchMax:24,    // damage per m/s of a fist or boot, and the most per blow
};

export class Brawl {
  constructor() {
    const world = this.world = new World(Vec2(0,-30));
    const deck = world.createBody();
    deck.createFixture(Box(30,1,Vec2(0,-1),0),{friction:1.45});
    for (const x of [-21,21]) deck.createFixture(Box(1,16,Vec2(x,12),0));
    this.t=0;
    this.hp=TUNE.life;
    this.enemy=TUNE.foe;
    this.cool=0;
    this.next=TUNE.first;
    this.hit=null;
    this.down=0;
    this.balls=[];
    this.boss=world.createDynamicBody({position:Vec2(12,7.5), gravityScale:0, fixedRotation:true});
    this.boss.createFixture(Circle(BOSS_RADIUS),{density:3,friction:0.3,restitution:0.18});
    this.spawn(-4);
    world.on('pre-solve', contact => this.contact(contact));
  }

  spawn(x) {
    for (const body of this.parts ?? []) this.world.destroyBody(body);
    this.parts=[];
    this.motors=[];
    // A body's origin is its upper socket, not its centre of mass.
    const part=(name,at,w,h,cx,cy,density,friction=0.48) => {
      const b=this.world.createDynamicBody({position:at,angularDamping:0.7,linearDamping:0.12,userData:name});
      b.createFixture(Box(w/2,h/2,Vec2(cx,cy),0),{density,friction,filterGroupIndex:-1});
      this.parts.push(b);
      return b;
    };
    const hinge=(a,b,low,high,torque) => {
      const j=this.world.createJoint(new RevoluteJoint({
        enableLimit:true, lowerAngle:low, upperAngle:high,
        enableMotor:true, maxMotorTorque:torque
      },a,b,b.getPosition()));
      this.motors.push({j,torque});
    };
    const torso=this.torso=part('body',Vec2(x,8.63),2.65,5.2,0,0.23,1.65);
    torso.createFixture(Circle(Vec2(0,3.25),1.08),{density:0.85,filterGroupIndex:-1});
    for (let i=0;i<4;i++) {
      const arm=i<2, side=i%2 ? 1 : -1;
      const base=Vec2(x+side*(arm ? 0.42 : 0.36),8.63+(arm ? 1.01 : -2.14));
      const a=arm ? 2.04 : 2.43, b=2.68;
      const upper=part(arm?'arm':'thigh',base,1.22,a,0,-a/2,arm?0.8:1.32);
      const lower=part(arm?'forearm':'shin',Vec2(base.x,base.y-a),1.5,b,0,-b/2,arm?0.74:1.1);
      const end=part(arm?'fist':'boot',Vec2(base.x,base.y-a-b),arm?1.68:3.25,arm?1.4:1.12,arm?0:0.46,arm?-0.65:-0.75,1.1,arm?0.45:2.2);
      hinge(torso,upper,arm?-1.3:-1,arm?2.7:1.24,arm?1250:4200);
      hinge(upper,lower,arm?-0.06:-1.91,arm?2.19:0.04,arm?920:3400);
      hinge(lower,end,-0.85,0.85,arm?400:2150);
    }
  }

  drive(inputs) {
    const trunk=this.torso;
    // A limited reaction wheel resists tipping. No translation or gait
    // controller: the only purchase on the deck is contact friction.
    const a=trunk.getAngle();
    if (!this.down) trunk.applyTorque(clamp(-5300*a-1520*trunk.getAngularVelocity(),-2550,2550),true);
    for (let i=0;i<4;i++) {
      const [upper,lower]=chains[i];
      const x=axis(inputs[upper]), y=axis(inputs[lower]), z=axis(inputs[lower],2);
      const goals=i<2 ?
        [0.12+(x<0?1.01:1.65)*x,0.82+(y<0?0.82:1.23)*y,0.8*z] :
        [0.12+0.71*x,-0.23+(y<0?1.14:0.23)*y,0.11+0.69*z];
      for (let k=0;k<3;k++) {
        const {j,torque}=this.motors[3*i+k];
        j.setMaxMotorTorque(this.down ? 0 : torque);
        const max=i<2 ? 8.4 : 4.1;
        j.setMotorSpeed(clamp(11*(goals[k]-j.getJointAngle()),-max,max));
      }
    }
  }

  contact(c) {
    let a=c.getFixtureA().getBody(), b=c.getFixtureB().getBody();
    if (this.parts.includes(a)) [a,b]=[b,a];
    if (!this.parts.includes(b) || this.down) return;
    const part=b.getUserData();
    const guard=part==='fist' || part==='forearm';
    const point=c.getWorldManifold(null).points[0];
    const ball=a.getUserData();
    if (ball?.shot && !ball.spent) {
      ball.spent=true;
      this.impact(point,guard?'block':'hurt',guard?0:TUNE.shot);
    }
    if (a!==this.boss || this.cool>0) return;
    const v=b.getLinearVelocityFromWorldPoint(point);
    const n=Vec2.sub(a.getPosition(),point);
    n.normalize();
    const strike=Vec2.dot(v,n);
    if ((part==='fist' || part==='boot') && strike>2.6) {
      this.impact(point,'strike',clamp(Math.round(strike*TUNE.punch),5,TUNE.punchMax));
      this.cool=0.4;
    } else if (this.lunge && !guard) {
      this.impact(point,'hurt',TUNE.rush);
      this.cool=0.85;
    }
  }

  impact(point,kind,damage) {
    this.hit=[this.t,point.x,point.y,kind];
    if (kind==='strike') this.enemy=Math.max(0,this.enemy-damage);
    else this.hp=Math.max(0,this.hp-damage);
  }

  step(inputs=[]) {
    if (!this.hp || !this.enemy) return;
    this.t+=STEP;
    this.cool-=STEP;
    const p=this.torso.getPosition();
    if (this.down) {
      this.down=Math.max(0,this.down-STEP);
      if (!this.down) this.spawn(clamp(p.x,-15,6));
    } else if (Math.abs(this.torso.getAngle())>1.39 || p.y<2.95) {
      this.down=2.1;
      this.impact(p,'hurt',TUNE.fall);
    }
    this.drive(inputs);
    const q=this.boss.getPosition(), v=this.boss.getLinearVelocity();
    // Wind up, then aim at the position the torso occupied when fired.
    const close=q.x-p.x<11;
    if (this.t>=this.next) {
      const rage=this.enemy<TUNE.rage*TUNE.foe ? TUNE.rageEvery : 1;
      this.next=this.t+rage*(close?TUNE.rushEvery:TUNE.shotEvery);
      if (close) this.rush=this.t;
      else {
        const shot=this.world.createDynamicBody({position:Vec2(q.x-4,q.y),gravityScale:0,bullet:true,userData:{shot:true}});
        shot.createFixture(Circle(BALL_RADIUS),{density:3.8,restitution:0.26});
        shot.setLinearVelocity(Vec2(-14,clamp((p.y-q.y)*14/(q.x-4-p.x),-5,5)));
        this.balls.push(shot);
      }
    }
    const since=this.t-(this.rush ?? -10);
    this.lunge=since<0.62;
    const reach=this.lunge ? 3.55*Math.sin(since*Math.PI/0.62) : 0;
    const aim=12-reach+Math.max(0,1-(this.next-this.t))*1.55;
    this.boss.applyForceToCenter(Vec2(3400*(aim-q.x)-780*v.x,2400*(7.5+1.35*Math.sin(1.38*this.t)-q.y)-680*v.y),true);
    this.world.step(STEP,18,8);
    this.balls=this.balls.filter(b=>{
      if (!b.getUserData().spent && b.getPosition().x>-18.9 && b.getPosition().y>0.7) return true;
      this.world.destroyBody(b);
      return false;
    });
  }
  snapshot() {
    return {t:this.t,hp:100*this.hp/TUNE.life,enemy:100*this.enemy/TUNE.foe,down:this.down,parts:this.parts.map(pos),
      boss:pos(this.boss),balls:this.balls.map(pos),hit:this.hit,wind:Math.max(0,1-this.next+this.t),lunge:this.lunge};
  }
}
