"""How each of them moves (run by trio.py). Frames as the game reads them (js/game.js
updateHandView): Strike winds up to 4 (where a heavy holds), lands on 7, back by 30;
a special lets go on 9 and is back by 33."""
if who=='manager':
 # the cheque's strapped along his right forearm; the other hand comes across to put
 # his weight behind it
 GRIP=(Vector((4.4,-7,0)),frame((-1,.02,.04),(0,-1,0)))
 BRACE=(Vector((-17,-3.4,-8)),frame((.42,.05,.9),(.1,1,0)))
 HOLD=(four((70,86,46)),(34,44,30),-2)
 PUSHING=(four((8,12,8)),(4,14,8),4)
 STOP=(four((-4,3,3)),(-6,0,2),6)
 # (low, to the right, and leaning back: any higher and it hides whoever's in front of him)
 rest=(Vector((24,55,-29.5)),turn(-34,-14,4))
 away=(Vector((-24,44,-24)),frame((.36,.6,.7),(.5,.7,-.45)))
 def shield(p,q,f):
  put('Board',p,q,f);wp=p+q@GRIP[0]
  arm_(1,wp,q@GRIP[1],wp+q@Vector((30,-3,0)),f);fingers(1,HOLD,f)
 def moves(board,left,brace,shape):
  def pose(f):
   p,q=track(board,f);shield(p,q,f)
   lp,lq=track(left,f);k=track(brace,f)
   bp,bq=p+q@BRACE[0],q@BRACE[1]
   arm_(-1,lp.lerp(bp,k),mix(lq,bq,k),(-50,10,-44),f);fingers(-1,track(shape,f),f)
  return pose
 def idle(f):
  w=sin(tau*f/60);v=sin(tau*f/30+.6)
  p,q=rest;shield(p+Vector((.25*w,0,.45*w+.12*v)),turn(.8*w,.6*v,.7*w)@q,f)
  lp,lq=away;arm_(-1,lp+Vector((.3*v,0,.5*w)),turn(2*w,0,0)@lq,(-50,10,-44),f)
  fingers(-1,mix(LOOSE,(four((20,26,16),(28,34,20),(36,42,24),(44,48,28)),(6,10,16),2),.5+.5*w),f)
 action('Idle',60,idle)
 action('Strike',30,moves(
  [(0,rest),(4,(Vector((23,44,-25)),turn(-34,6,10))),(7,(Vector((3,70,-17)),turn(-20,-5,2))),(10,(Vector((4,66,-19)),turn(-21,-9,0))),(16,(Vector((14,56,-25)),turn(-27,-14,4))),(30,rest)],
  [(0,away),(4,(Vector((-12,33,-15)),away[1])),(16,(Vector((-20,42,-24)),away[1])),(30,away)],
  [(0,0),(4,.7),(6,1),(11,1),(17,0),(30,0)],
  [(0,LOOSE),(4,PUSHING),(12,PUSHING),(18,LOOSE)]))
 # his special: the cheque goes up over everybody's heads, like an umbrella, and the other
 # hand comes up flat, that's quite far enough
 over=(Vector((7,54,31)),turn(-6,58,3))
 stop=(Vector((-17,50,-15)),frame((.06,.12,1),(.05,1,-.12)))
 shake=lambda x:(stop[0]+Vector((x,2,0)),turn(-x*4,0,x*3)@stop[1])
 action('Cover',33,moves(
  [(0,rest),(4,(Vector((25,46,-30)),turn(-32,-6,10))),(9,over),(12,(over[0]+Vector((0,0,-1.4)),over[1])),(21,over),(25,(Vector((33,50,10)),turn(-24,10,10))),(29,(Vector((29,53,-20)),turn(-32,-12,11))),(33,rest)],
  [(0,away),(5,(Vector((-19,36,-17)),stop[1])),(9,(stop[0]+Vector((0,6,1)),stop[1])),(12,shake(1.5)),(15,shake(-1.5)),(18,shake(1.5)),(21,shake(0)),(33,away)],
  [(0,0),(33,0)],[(0,LOOSE),(6,STOP),(21,STOP),(33,LOOSE)]))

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

elif who=='dj':
 # the microphone's his club. The other hand keeps the beat; and for the drop, he drops it, and yanks it back up by the cable
 def club(x,y,z,a,r):return (Vector((x,y,z)),RY(a)@RX(-r))
 OFF=HOME['Mic'][0]-HOME['Wrist_R'][0]
 def held(h):return h[0]+h[1]@OFF,h[1]
 rest=club(21,45,-18,108,108)
 beat=(Vector((-23,46,-22)),frame((.34,.55,.76),(.55,.62,-.45)))
 up=(Vector((-15,50,-9)),frame((.05,.18,1),(.1,1,-.18)))
 FLAT=(four((-6,2,2)),(-16,-4,2),7)
 GRAB=(four((52,66,40),(54,68,42),(56,68,42),(58,66,40)),(20,34,28),0)
 def pose_(right,left,rs,ls,f,mic=None):
  arm_(1,right[0],right[1],(47,10,-46),f);fingers(1,rs,f)
  p,q=mic or held(right);put('Mic',p,q,f)
  # (it swings a bit behind)
  tail=q@Vector((1,0,0));put('Cable',p+q@Vector((8.8,0,0)),turn(0,10*tail.y,-14*tail.x),f)
  arm_(-1,left[0],left[1],(-46,10,-46),f);fingers(-1,ls,f)
 def idle(f):
  # (four to the bar, all on the one spot)
  w=sin(tau*f/60);b=abs(sin(tau*f/60))**.6;v=sin(tau*f/30)
  pose_((rest[0]+Vector((.3*w,0,.5*w)),RY(1.6*w)@rest[1]),(beat[0]+Vector((.2*w,.3*b,1.5*b)),turn(0,5*b,2*w)@beat[1]),FIST,mix(LOOSE,(four((26,34,20),(32,40,24),(38,46,28),(44,50,30)),(10,16,20),2),.5+.5*v),f)
 action('Idle',60,idle)
 def strike(f):
  r=track([(0,rest),(4,club(26,37,-5,142,104)),(7,club(11,57,-14,52,96)),(11,club(-6,51,-21,14,86)),(16,club(6,43,-27,40,84)),(23,club(22,42,-20,98,102)),(30,rest)],f)
  l=track([(0,beat),(4,(beat[0]+Vector((3,-3,2)),beat[1])),(8,(beat[0]+Vector((-7,-4,-7)),turn(-10,-8,0)@beat[1])),(17,(beat[0]+Vector((-7,-4,-7)),turn(-10,-8,0)@beat[1])),(28,beat),(30,beat)],f)
  pose_(r,l,FIST,LOOSE,f)
 action('Strike',30,strike)
 # out at arm's length, and he lets go on 7: it's gone by 14
 out=(Vector((8,58,3)),RY(72)@RX(-104))
 wait=(Vector((12,55,-3)),RY(60)@RX(-84))
 yank=(Vector((17,47,6)),RY(96)@RX(-102))
 def drop(f):
  r=track([(0,rest),(5,out),(9,(out[0]+Vector((.6,0,2.4)),out[1])),(17,wait),(20,(wait[0]+Vector((0,-2,-7)),wait[1])),(24,yank),(33,rest)],f)
  l=track([(0,beat),(6,up),(8,(up[0]+Vector((0,3,3)),up[1])),(12,up),(16,(up[0]+Vector((0,2,2.4)),up[1])),(20,up),(31,beat),(33,beat)],f)
  rs=track([(0,FIST),(5,FIST),(7,FLAT),(15,OPEN),(19,GRAB),(22,OPEN),(25,FIST),(33,FIST)],f)
  mic=None
  if 6<f<25:
   p,q=held(out)
   if f<=16:t=(f-6)/30;mic=(p+Vector((0,2*t,-700*t*t)),RY(-260*t)@q)
   else:
    # (back up it comes, a bit higher than his hand, and down into it)
    to,tq=held(yank);k=min(1,max(0,(f-17)/7))
    mic=(Vector((to.x+3*(1-k),to.y+2*(1-k),to.z-72*(1-k)**1.6+9*sin(pi*k)*k)),RY(200*(1-k))@tq)
  pose_(r,l,rs,track([(0,LOOSE),(6,FLAT),(20,FLAT),(30,LOOSE)],f),f,mic)
 action('BassDrop',33,drop)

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
