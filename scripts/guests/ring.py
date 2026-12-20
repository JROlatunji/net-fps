"""Ring Bearer. Grip runs along the local -X axis of the right wrist."""
def model():
 start=sum(len(f)-2 for f in F)
 bone('Sword',(21,45.15,-10.6),'Wrist_R')
 def sword(h,u,d):
  return vert((21-h,45.15+.8*u+.6*d,-10.6+.6*u-.8*d),'Sword')
 def panel(ids,k):
  face(ids,[(93+10*(k%4),10+22*(k//4))]*len(ids))
 def connect(a,b,palette):
  for i in range(len(a)):
   j=(i+1)%len(a)
   panel([a[i],a[j],b[j],b[i]],palette[i%len(palette)])
 # Faceted pommel, hide binding and upturned quillons.
 prev=None
 for h,r,color in [(-10,.75,7),(-8,2.25,5),(-6,1.4,6),(5.6,1.4,12)]:
  row=[sword(h,r*cos(i*tau/5),r*sin(i*tau/5)) for i in range(5)]
  if prev:connect(prev,row,[color,color+1,color,color+1,color])
  else:panel(row,5)
  prev=row
 prev=None
 for u,h,w in [(-7.7,8.4,.21),(-3,6,1),(0,6.1,1.65),(3,6,1),(7.7,8.4,.21)]:
  row=[sword(h-w,u,0),sword(h,u,w),sword(h+w,u,0)]
  if prev:connect(prev,row,[7,5,6])
  prev=row
 # A flared leaf with a central ridge and two fine cyan cutting edges.
 prev=None
 for h,r,z in [(6.2,2.35,.9),(12,1.51,.63),(23,3.02,1),(29,2.36,.74),(37,.025,.02)]:
  row=[sword(h,r*x,z*y) for x,y in [(-1,0),(-.77,.32),(0,1),(.77,.32),(1,0),(0,-.54)]]
  if prev:connect(prev,row,[0,2,3,1,4,2])
  prev=row
 print('Sword triangles',sum(len(f)-2 for f in F)-start)
 # A hollow, bevelled gold band in the left palm.
 bone('GoldRing',(-21,46,-13.6),'Wrist_L')
 rows=[]
 for i in range(14):
  a=i*tau/14
  rows.append([vert((-21+r*cos(a),46+d+.28*r*sin(a),-13.6+r*sin(a)),'GoldRing')
    for r,d in [(1.33,-.46),(2.27,-.46),(2.27,.32),(1.98,.63),(1.33,.48)]])
 for i,row in enumerate(rows):
  connect(row,rows[(i+1)%14],[9,11,8 if i%5 else 10,10 if i%4 else 8,9])

def animate(key,ctx):
 rest=(26,51,-18,78,112)
 wind=(20,49,-9,133,104)
 hit=(15,63,-17,43,96)
 follow=(-2,59,-20,6,88)
 for action,poses in [
  ('Idle',[(i,rest) for i in range(0,61,5)]),
  ('Strike',[(0,rest),(4,wind),(6,(21,57,-12,85,105)),(7,hit),(11,follow),
             (16,(11,51,-26,29,98)),(23,(24,49,-19,66,111)),(27,(24,51,-17,78,112)),(30,rest)]),
  ('Hide',[(0,rest),(5,(26,51,-20,72,113)),(9,(27,51,-19,74,110)),
           (13,(27,51,-18,76,112)),(19,(26,51,-18,75,112)),(27,rest),(33,rest)])]:
  clip=b.data.actions.new(action);clip.use_fake_user=True;rig.animation_data.action=clip
  for frame,(x,y,z,a,roll) in poses:
   ctx['f']=frame+1
   wave=sin(tau*frame/60) if action=='Idle' else 0
   lift=min(1,frame/9,max(0,(27-frame)/8)) if action=='Hide' else 0
   for side,l in sides:
    if side>0:
     X,Y,Z=x+.28*wave,y,z+.48*wave
     q=ry(a+1.4*wave)@rx(-roll)
    else:
     X,Y,Z=-28+13*lift,43,-51+36*lift
     q=ry(36)@rx(-19)@rz(180)
    key('Wrist'+l,q,(X-side*21,Y-43,Z+19))
    direction=Vector((side*48-X,15-Y,-48-Z))
    key('Sleeve'+l,q.inverted()@Vector((0,0,-1)).rotation_difference(direction.normalized()))
    for j,n in enumerate(['Index','Middle','Ring','Little','Thumb']):
     curl=1 if side>0 else .72-.63*lift
     if j==4:
      key(n+l,ry(side*(47*curl-7))@rx(-curl*30))
      key(n+'Tip'+l,ry(side*22*curl)@rx(-39*curl))
     else:
      key(n+l,ry(-side*(j-1.5)*7*curl)@rx(-(65+j*1.7)*curl))
      key(n+'Tip'+l,rx(-98*curl))
   key('GoldRing',rx(12*lift), (0,lift*.85,0))
  rig.animation_data.action=None
