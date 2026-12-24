"""How each of them moves (run by trio.py). Frames as the game reads them (js/game.js
updateHandView): Strike winds up to 4 (where a heavy holds), lands on 7, back by 30;
a special lets go on 9 and is back by 33."""
if who=='manager':
 # the board in his right fist by its edge, thumb over the front; the other hand
 # comes across to put his weight behind it
 GRIP=(Vector((13.6,2.2,-9)),frame((-1,.12,.18),(0,-1,.05)))
 BRACE=(Vector((-13.8,3.0,-6)),frame((.62,.05,.78),(.1,1,0)))
 EDGE=(four((8,26,16),(8,24,16),(10,26,18),(12,28,18)),(40,58,8),1)
 PUSHING=(four((14,18,10)),(20,20,10),3)
 POINT=(four((4,6,4),(8,8,4),(82,92,54),(84,92,54)),(52,46,40),-5)
 # (low, to the right, and leaning back: any higher and it hid whoever was in front of him)
 rest=(Vector((25,52,-32)),turn(-36,-12,8))
 away=(Vector((-24,44,-24)),frame((.36,.6,.7),(.5,.7,-.45)))
 def moves(board,left,brace,shape):
  def pose(f):
   p,q=track(board,f);put('Board',p,q,f)
   arm_(1,p+q@GRIP[0],q@GRIP[1],(52,12,-46),f);fingers(1,EDGE,f)
   lp,lq=track(left,f);k=track(brace,f)
   bp,bq=p+q@BRACE[0],q@BRACE[1]
   arm_(-1,lp.lerp(bp,k),mix(lq,bq,k),(-50,10,-44),f);fingers(-1,track(shape,f),f)
  return pose
 def idle(f):
  w=sin(tau*f/60);v=sin(tau*f/30+.6)
  p,q=rest;p=p+Vector((.25*w,0,.45*w+.12*v));q=turn(.8*w,.6*v,.7*w)@q
  put('Board',p,q,f);arm_(1,p+q@GRIP[0],q@GRIP[1],(52,12,-46),f)
  tap=max(0,sin(tau*f/20))*(1 if 20<=f<=40 else 0)   # (a finger drumming: he's waiting to be paid)
  e=list(EDGE[0]);fingers(1,(tuple(e),(40,58-10*tap,8+8*tap),1),f)
  lp,lq=away;arm_(-1,lp+Vector((.3*v,0,.5*w)),turn(2*w,0,0)@lq,(-50,10,-44),f)
  fingers(-1,mix(LOOSE,(four((20,26,16),(28,34,20),(36,42,24),(44,48,28)),(6,10,16),2),.5+.5*w),f)
 action('Idle',60,idle)
 action('Strike',30,moves(
  [(0,rest),(4,(Vector((20,42,-23)),turn(-28,8,9))),(7,(Vector((3,68,-14)),turn(-6,-6,2))),(10,(Vector((4,64,-17)),turn(-8,-10,0))),(16,(Vector((14,54,-23)),turn(-22,-14,4))),(30,rest)],
  [(0,away),(4,(Vector((-12,33,-15)),away[1])),(16,(Vector((-20,42,-24)),away[1])),(30,away)],
  [(0,0),(4,.8),(6,1),(11,1),(17,0),(30,0)],
  [(0,LOOSE),(4,PUSHING),(12,PUSHING),(18,LOOSE)]))
 # his special: the board goes up over everybody's heads, like an umbrella, and the other hand waves them in under it
 over=(Vector((9,50,27)),turn(62,-6,4))
 wave=(Vector((-17,44,-6)),frame((.3,.75,.6),(.6,.2,-.75)))
 action('Cover',33,moves(
  [(0,rest),(4,(Vector((22,46,-28)),turn(-30,-10,8))),(9,over),(12,(over[0]+Vector((0,0,-1.2)),over[1])),(20,over),(25,(Vector((36,48,8)),turn(10,-20,14))),(29,(Vector((36,50,-22)),turn(-20,-16,12))),(33,rest)],
  [(0,away),(9,wave),(13,(wave[0]+Vector((5,-3,-1)),wave[1])),(17,wave),(21,(wave[0]+Vector((5,-3,-1)),wave[1])),(33,away)],
  [(0,0),(33,0)],[(0,LOOSE),(33,LOOSE)]))

elif who=='photo':
 # both hands on it: the right round the grip, a finger on the button; the left
 # under the lens
 GRIP=(Vector((12.7,-1.2,-4.4)),frame((-.34,.2,.92),(-.62,.78,.05)))
 UNDER=(Vector((-14.5,1.2,-10.5)),frame((.72,.6,.32),(.42,-.12,.9)))
 def ON(press):return (four((44+9*press,38+20*press,16+18*press),(74,64,38),(78,66,40),(80,66,40)),(16,30,26),-1)
 CRADLE=(four((26,40,24),(24,40,24),(26,40,24),(32,42,26)),(26,30,26),4)
 HOLD=(four((44,56,30),(46,58,30),(48,58,30),(52,58,30)),(10,40,30),1)
 rest=(Vector((10,43,-13)),turn(6,-12,4))
 aim=(Vector((2.8,34,-16.4)),turn(0,-3,0))
 def camera(p,q,press,f,glare=.0001,right=None,rs=None,reel=.0001,k=1):
  put('Camera',p,q,f);put('Glare',p+q@(HOME['Glare'][0]-HOME['Camera'][0]),q@RY(f*17),f,glare)
  gp,gq=p+q@GRIP[0],q@GRIP[1]
  if right:gp,gq=gp.lerp(right[0],1-k),mix(gq,right[1],1-k)
  arm_(1,gp,gq,(47,8,-44),f);fingers(1,mix(rs,ON(press),k) if rs else ON(press),f)
  wp,wq=WORLD['Wrist_R'];put('Reel',wp+wq@(HOME['Reel'][0]-HOME['Wrist_R'][0]),wq,f,reel)
  arm_(-1,p+q@UNDER[0],q@UNDER[1],(-36,8,-46),f);fingers(-1,CRADLE,f)
 def idle(f):
  w=sin(tau*f/60);v=sin(tau*f/30+1);z=sin(tau*f/60-.8)
  camera(rest[0]+Vector((.3*w,0,.5*w)),turn(.9*z,.7*v,.8*w)@rest[1],max(0,sin(tau*(f-32)/16))*.35 if 32<=f<=40 else 0,f)
 action('Idle',60,idle)
 def shot(f):
  p,q=track([(0,rest),(4,aim),(7,(aim[0]+Vector((0,1.5,0)),aim[1])),(9,(aim[0]+Vector((.3,-3.2,1.2)),turn(0,9,-2))),(13,(aim[0]+Vector((0,.6,-.4)),turn(0,-2,0))),(17,aim),(30,rest)],f)
  camera(p,q,track([(0,0),(4,.25),(6,1),(10,1),(14,0)],f),f,track([(0,.0001),(5.9,.0001),(7,1.25),(9,.8),(11,.0001)],f))
 action('Strike',30,shot)
 low=(Vector((-7,43,-19)),turn(16,-20,-9))
 back=(Vector((23,38,-3)),frame((.12,-.3,.95),(-.75,.6,.3)))
 gone=(Vector((9,62,0)),frame((-.12,.93,-.3),(-.1,-.3,-1)))
 def toss(f):
  p,q=track([(0,rest),(5,low),(24,low),(33,rest)],f)
  r=track([(0,(Vector((33,30,-34)),back[1])),(2,(Vector((33,30,-34)),back[1])),(5,back),(6,(back[0]+Vector((.5,-1.5,1)),back[1])),(9,gone),(13,(Vector((0,56,-16)),frame((-.3,.8,-.5),(0,-.5,-.9)))),(20,(Vector((14,40,-30)),frame((-.3,.6,.4),(-.6,-.5,0)))),(33,(Vector((14,40,-26)),frame((-.3,.6,.4),(-.6,-.5,0))))],f)
  k=track([(0,1),(2.5,0),(19,0),(28,1)],f)
  camera(p,q,0,f,right=r,rs=track([(0,HOLD),(7,HOLD),(9,OPEN),(16,LOOSE),(26,ON(0))],f),reel=1 if 2<f<9 else .0001,k=k)
 action('FilmToss',33,toss)

else:
 # the glass bottle by its neck for clubbing; mustard in the left, held back till
 # it's wanted
 def club(x,y,z,a,r):return (Vector((x,y,z)),RY(a)@RX(-r))
 def squeezy(x,y,z,a,r,yaw=0):return (Vector((x,y,z)),RZ(yaw)@RY(-a)@RX(-r))
 rest=club(22,44,-17,106,112)
 other=squeezy(-23,47,-21,82,104,-6)
 HOLD=lambda k:(four((44+16*k,50+14*k,26+10*k),(46+16*k,52+14*k,28+10*k),(48+16*k,52+14*k,28+10*k),(52+14*k,52+14*k,28+10*k)),(14+10*k,34+8*k,26+8*k),0)
 def both(right,left,squeeze,f,jet=.0001):
  arm_(1,right[0],right[1],(49,14,-46),f);fingers(1,FIST,f)
  p,q=right;put('Tomato',p+q@(HOME['Tomato'][0]-HOME['Wrist_R'][0]),q,f)
  p,q=left;arm_(-1,p,q,(-46,12,-46),f);fingers(-1,HOLD(squeeze),f)
  m=p+q@(HOME['Mustard'][0]-HOME['Wrist_L'][0]);put('Mustard',m,q,f)
  put('Squirt',m+q@(HOME['Squirt'][0]-HOME['Mustard'][0]),q@RX(f*70),f,jet)
 def idle(f):
  w=sin(tau*f/60);v=sin(tau*f/30+.7)
  both((rest[0]+Vector((.35*w,0,.6*w)),RY(1.8*w)@rest[1]),(other[0]+Vector((-.2*w,0,.5*v)),RY(1.6*v)@other[1]),.15+.15*sin(tau*f/20),f)
 action('Idle',60,idle)
 def strike(f):
  r=track([(0,rest),(4,club(25,37,-7,136,108)),(7,club(13,56,-15,46,98)),(11,club(-4,51,-20,10,86)),(16,club(8,43,-26,38,84)),(23,club(23,42,-19,96,106)),(30,rest)],f)
  l=track([(0,other),(4,(other[0]+Vector((-2,-2,-1)),other[1])),(7,(other[0]+Vector((-9,-6,-10)),RY(-14)@other[1])),(17,(other[0]+Vector((-10,-6,-11)),RY(-14)@other[1])),(28,other),(30,other)],f)
  both(r,l,.2,f)
 action('Strike',30,strike)
 out=squeezy(-10,43,-17,14,98,72)
 def squirt(f):
  l=track([(0,other),(5,squeezy(-15,36,-14,42,100,40)),(9,out),(11,(out[0]+Vector((0,-2.4,.8)),RX(4)@out[1])),(14,out),(17,(out[0]+Vector((.5,-1.4,.5)),RX(3)@out[1])),(21,out),(33,other)],f)
  r=track([(0,rest),(6,club(28,38,-27,116,110)),(24,club(28,38,-27,116,110)),(33,rest)],f)
  both(r,l,track([(0,.1),(6,.1),(9,1),(12,.8),(15,1),(18,.8),(21,.9),(25,.1)],f),f,track([(0,.0001),(8.9,.0001),(9,.55),(11,1),(20,.9),(23,.0001)],f))
 action('Squirt',33,squirt)
