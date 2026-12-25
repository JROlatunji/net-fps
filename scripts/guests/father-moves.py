"""How the Father of the Bride moves (run by father.py). A pose is a dict:
 hips (across, back, up: cm off standing), h/s/n = turns of his hips, spine and
 head (yaw to his left, forward, sideways to his left: degrees, each on top of
 the last), brow = how far down they've come (0..1), footL/footR = (x, y, toe
 down in degrees, off the floor), wristL/wristR = off that shoulder in his
 chest's own space (outward, back, up), elbowL/R = which way it sticks out,
 face = which way the cheque does, palm = (how much, fingers, palm) for his left
The game reads these by name and time (js/game.js CAST_MOVES)."""
ORDER=['Hips','Spine','Neck','Head','Brow.L','Brow.R','UpperArm.L','Forearm.L','Hand.L','UpperArm.R','Forearm.R','Hand.R','Cheque','Thigh.L','Shin.L','Foot.L','Thigh.R','Shin.R','Foot.R']
REST={b.name:b.matrix_local.to_quaternion() for b in arm.bones}
def turn(yaw=0,fwd=0,side=0):return Quaternion((0,0,1),radians(yaw))@Quaternion((1,0,0),radians(fwd))@Quaternion((0,1,0),radians(side))
def frame(u,h):
 u=u.normalized();h=(h-u*h.dot(u)).normalized();return Matrix((u,h,u.cross(h))).transposed()
def swing(u,h,U,H):return (frame(U,H)@frame(u,h).transposed()).to_quaternion()
def bend(a,b,la,lb,pole):
 """where the joint between goes"""
 d=b-a;D=min(d.length,la+lb-.05);u=d.normalized();x=(la*la-lb*lb+D*D)/(2*D)
 p=(pole-u*pole.dot(u)).normalized();return a+u*x+p*sqrt(max(0,la*la-x*x)),a+u*D
def sole(p):
 """how high his ankle is with the foot pitched p and touching the floor"""
 r=radians(abs(p));return (16 if p>0 else 7)*sin(r)+9*cos(r)
last={}
def setpose(p,f):
 D={'Root':Quaternion()};X={'Root':HEAD['Root']}
 def fk(n):q=PARENT[n];X[n]=X[q]+D[q]@(HEAD[n]-HEAD[q]);return X[n]
 fk('Hips');X['Hips']=X['Hips']+Vec(p['hips']);D['Hips']=turn(*p['h'])
 fk('Spine');D['Spine']=D['Hips']@turn(*p['s'])
 fk('Neck');fk_=turn(*(v*.35 for v in p['n']));D['Neck']=D['Spine']@fk_
 fk('Head');D['Head']=D['Spine']@turn(*p['n'])
 for l,a in(('.L',1),('.R',-1)):
  fk('Brow'+l);X['Brow'+l]=X['Brow'+l]+D['Head']@V(-a*.35*p['brow'],-.2*p['brow'],-.9*p['brow'])
  D['Brow'+l]=D['Head']@turn(0,0,a*13*p['brow'])
  # legs
  th,sh,ft=('Thigh'+l,'Shin'+l,'Foot'+l);fx,fy,pt,off=p['foot'+l[1]]
  la,lb=(HEAD[sh]-HEAD[th]).length,(HEAD[ft]-HEAD[sh]).length
  hip=fk(th);ank=V(a*fx,fy,sole(pt)+off);kp=V(a*.28,-1,0)
  k,ank=bend(hip,ank,la,lb,kp);r=V(0,-1,0)
  D[th]=swing(HEAD[sh]-HEAD[th],r,k-hip,kp);X[sh]=k
  D[sh]=swing(HEAD[ft]-HEAD[sh],r,ank-k,kp);X[ft]=ank
  D[ft]=turn(a*9,pt)
  # arms
  up,fo,ha=('UpperArm'+l,'Forearm'+l,'Hand'+l);ch=D['Spine']
  la,lb=(HEAD[fo]-HEAD[up]).length,(HEAD[ha]-HEAD[fo]).length
  sh_=fk(up);w=V(*p['wrist'+l[1]]);w.x*=a;e=V(*p['elbow'+l[1]]);e.x*=a
  pole=ch@e;el,wr=bend(sh_,sh_+ch@w,la,lb,pole)
  s0,e0,w0=HEAD[up],HEAD[fo],HEAD[ha];r=e0-(s0+w0)/2
  D[up]=swing(e0-s0,r,el-sh_,pole);X[fo]=el;X[ha]=wr
  if a<0:
   n=ch@V(*p['face']);D[fo]=swing(CU,CN,wr-el,n);D[ha]=D[fo]
   X['Cheque']=el+D[fo]@(HEAD['Cheque']-e0);D['Cheque']=D[fo]
  else:
   D[fo]=swing(w0-e0,r,wr-el,pole);k,fi,pa=p['palm'];z=arm.bones[ha].tail_local-arm.bones[ha].head_local
   D[ha]=D[fo] if k<=0 else D[fo].slerp(swing(z,V(-1,0,-.6),ch@V(*fi),ch@V(*pa)),k)
 for n in ORDER:
  q=PARENT[n];r=REST[n];b=rig.pose.bones[n]
  L=(D[q]@r).inverted()@D[n]@r
  if n in last and last[n].dot(L)<0:L=-L
  last[n]=L.copy();b.rotation_quaternion=L;b.keyframe_insert('rotation_quaternion',frame=f+1)
  if n=='Hips' or n[:4]=='Brow':
   b.location=(D[q]@r).inverted()@(X[n]-X[q]-D[q]@(HEAD[n]-HEAD[q]))*.01;b.keyframe_insert('location',frame=f+1)
def mix(A,B,t):
 if isinstance(A,dict):return {k:mix(A[k],B[k],t) for k in A}
 if isinstance(A,tuple):return tuple(mix(a,b,t) for a,b in zip(A,B))
 return A+(B-A)*t
def track(keys,f):
 for (a,A),(b,B) in zip(keys,keys[1:]):
  if f<=b:t=max(0,(f-a)/(b-a));return mix(A,B,t*t*(3-2*t))
 return keys[-1][1]
scene.render.fps=24;rig.animation_data_create()
def action(name,frames,pose):
 clip=bpy.data.actions.new(name);clip.use_fake_user=True;rig.animation_data.action=clip;last.clear()
 for f in range(frames+1):setpose(pose(f),f)
 for layer in clip.layers:
  for strip in layer.strips:
   for bag in strip.channelbags:
    for c in bag.fcurves:
     for k in c.keyframe_points:k.interpolation='LINEAR'
 rig.animation_data.action=None
add=lambda a,*b:tuple(x+y for x,y in zip(a,b))

# planted, unimpressed, the cheque at his side and a bit in front of him
STAND=dict(hips=(0,0,-1.6),h=(-6,1,0),s=(2,2,0),n=(5,4,0),brow=.35,
 footL=(13,-5,0,0),footR=(15,5,0,0),
 wristL=(9,-5,-46),elbowL=(.7,.9,0),wristR=(5,-24,-30),elbowR=(.75,.6,-.5),face=(-.82,-.55,.12),palm=(0,(0,0,-1),(-1,0,0)))
def idle(f):
 a=tau*f/48;b=sin(a);p=dict(STAND)
 p['hips']=(.5*sin(a),0,-1.6+.35*b);p['s']=(2,2-1.1*b,0);p['n']=(5+5*sin(a+.6),4+.8*sin(a+1),1.5*sin(a))
 p['wristR']=add(STAND['wristR'],0,.6*b,.9*b);p['wristL']=add(STAND['wristL'],.4*b,-.8*sin(a+.5),.5*b)
 return p
action('Idle',48,idle)

def gait(f,n,stride,stance,lift,toe,heel):
 """one foot through its step: on the floor going back at a steady speed, then over"""
 t=(f/n)%1
 if t<stance:
  k=t/stance;pt=-heel*max(0,1-k*4)+toe*max(0,(k-.62)/.38)**1.5
  return -stride+2*stride*k,pt,0
 k=(t-stance)/(1-stance);s=k*k*(3-2*k)
 return stride-2*stride*s,toe*(1-k)**1.4-heel*k**2,lift*sin(pi*k)**1.2
def walk(f):
 a=tau*f/24;p=dict(STAND)
 for l,o,x in(('L',0,9.5),('R',12,9.5)):y,pt,z=gait(f+o,24,27,.56,7,34,20);p['foot'+l]=(x,y,pt,z)
 c=cos(a)                                            # (1: his left foot's furthest forward)
 p.update(hips=(1.3*sin(a),0,-3.6-1.2*cos(2*a)),h=(-7*c,3,-1.4*sin(a)),s=(12*c-2,3,1.2*sin(a)),n=(-4*c,-1,0),
  wristL=(8-1.5*abs(c),-3+17*c,-45+3.5*abs(c)),elbowL=(.5,1,0),wristR=(4,-24-3.5*c,-29+.8*cos(2*a)))
 return p
action('Walk',24,walk)
def run(f):
 a=tau*f/16;p=dict(STAND);c=cos(a-.35)
 for l,o in(('L',0),('R',8)):y,pt,z=gait(f+o,16,36,.38,24,50,8);p['foot'+l]=(8,y+4,pt,z)
 p.update(hips=(.8*sin(a),0,-6+2.6*cos(2*a-2.4)),h=(-10*c,9,0),s=(17*c-4,11,0),n=(-6*c,-14,0),brow=.6,
  wristL=(5-3*c,-14+21*c,-25-6*c),elbowL=(.55,1,-.25),wristR=(1,-29-3*c,-19+1.2*cos(2*a)),elbowR=(.95,.35,-.45),face=(-.55,-.82,.1))
 return p
action('Run',16,run)

# the cheque comes back over his hip, then the whole of it goes into them, edge to edge (the
# game holds frame 7 while a heavy's winding up)
wind={**STAND,**dict(hips=(-2,7,-5),h=(-26,-3,0),s=(-22,-4,-3),n=(40,8,3),brow=.8,footL=(12,-17,0,0),footR=(15,13,0,0),
 wristL=(1,-25,-21),elbowL=(.8,.5,-.6),wristR=(4,-10,-20),elbowR=(.7,1,-.1),face=(-.6,-.8,.1))}
bash={**wind,**dict(hips=(3,-13,-8),h=(16,9,0),s=(20,13,0),n=(-24,-12,0),brow=1,footL=(12,-27,0,0),footR=(14,17,28,0),
 wristL=(-5,-20,-17),elbowL=(.9,.3,-.4),wristR=(-17,-36,-5),elbowR=(1,-.35,-.1),face=(-.1,-1,.12))}
shoved={**bash,**dict(hips=(3,-11,-7),s=(24,10,0),wristR=(-19,-31,-8))}
action('ShieldBash',28,lambda f:track([(0,STAND),(5,wind),(7,wind),(9,bash),(12,{**bash,'wristR':(-16,-37,-4)}),(17,shoved),(28,STAND)],f))

guard={**STAND,**dict(hips=(0,2,-8),h=(4,4,0),s=(2,7,0),n=(-3,2,0),brow=.8,footL=(17,-9,0,0),footR=(18,9,0,0),
 wristL=(-13,-24,-17),elbowL=(.8,.4,-.6),wristR=(-13,-32,-8),elbowR=(1,-.1,-.4),face=(-.12,-1,.1))}
action('Block',32,lambda f:track([(0,STAND),(6,guard),(16,{**guard,'hips':(0,2,-8.6)}),(24,guard),(32,STAND)],f))

# his special. The cheque goes up in front, the other palm comes out flat (that's quite far
# enough), and he looks at them, and slowly shakes his head. It takes effect on frame 12
stop={**guard,**dict(hips=(0,0,-7),h=(-8,3,0),s=(-12,2,0),n=(20,7,0),brow=.8,
 wristL=(7,-37,2),elbowL=(.7,.1,-.8),wristR=(0,-27,-17),elbowR=(1,.1,-.5),face=(-.5,-.85,.12),palm=(1,(.05,-.12,1),(0,-1,-.1)))}
draw={**stop,**dict(hips=(0,5,-4),s=(-18,-6,0),n=(24,0,0),brow=.2,wristL=(8,-13,-4),elbowL=(.7,.6,-.8),palm=(.85,(0,-.3,1),(0,-1,0)))}
def glare(f):
 p=track([(0,STAND),(6,draw),(10,{**stop,'wristL':(6,-41,3)}),(13,stop),(38,stop),(52,STAND)],f)
 if 14<f<38:
  k=sin(pi*(f-14)/24)**.7;p={**p,'n':add(p['n'],-13*sin(tau*(f-14)/12)*k,2*k,0),'wristL':add(p['wristL'],0,-1.2*k*sin(tau*(f-14)/12),0)}
 return p
action('DisapprovingGlare',52,glare)
