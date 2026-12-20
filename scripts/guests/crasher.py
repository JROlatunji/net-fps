"""First-person beer club, camera at origin facing +Y. Grip spans the neck."""
def model():
 bone('Beer',(21,45.15,-10.6),'Wrist_R')
 rows=[]
 for h,r in [(-9,1.85),(-8,1.93),(-7.6,1.36),(4,1.54),(7,4.15),(9,4.65),(23,4.65),(24,4.28)]:
  rows.append([vert((21-h,45.15+r*sin(i*tau/8-tau/4+.74),-10.6-r*cos(i*tau/8-tau/4+.74)),'Beer') for i in range(8)])
 strip(rows,[(89,98),(98,108),(108,118),(118,127)],[1,4,6,25,30,34,82,86])
 for end in [rows[0],rows[-1]]:
  face(end,[(92+3*sin(i*tau/8),19+3*cos(i*tau/8)) for i in range(8)])

def animate(key,ctx):
 rest=(21,42,-15,103,114,1)
 wind=(22,37,-8,132,104,1)
 hit=(14,54,-16,43,98,1)
 follow=(4,49,-20,14,75,1)
 low=(26,39,-55,88,80,1)
 for action,poses in [
  ('Idle',[(i,rest) for i in range(0,61,5)]),
  ('Strike',[(0,rest),(4,wind),(6,(19,47,-10,78,82,1)),(7,hit),(11,follow),
             (16,(13,43,-24,34,73,1)),(23,(22,40,-18,85,79,1)),(27,(22,42,-14,106,114,1)),(30,rest)]),
  ('Toss',[(0,rest),(5,(24,36,-7,141,84,1)),(8,(18,48,-11,87,83,1)),
           (9,(12,55,-14,53,70,.7)),(12,(13,59,-13,-20,34,.16)),
           (17,(17,51,-16,-24,29,.25)),(23,(26,38,-49,-18,45,.5)),(25,low),(30,(22,41,-14,106,114,1)),(33,rest)])]:
  clip=b.data.actions.new(action);clip.use_fake_user=True;rig.animation_data.action=clip
  for frame,(x,y,z,a,roll,grip) in poses:
   ctx['f']=frame+1
   wave=sin(tau*frame/60) if action=='Idle' else 0
   brace=sin(min(1,frame/21)*tau/2) if action!='Idle' else 0
   for side,l in sides:
    if side>0:
     X,Y,Z=x+.34*wave,y,z+.65*wave
     q=ry(a+2*wave)@rx(-roll)
    else:
     X,Y,Z=-22-4*brace,43,-18+.46*wave-3*brace
     q=ry(36-6*brace)@rx(-17)@rz(-14)
    key('Wrist'+l,q,(X-side*21,Y-43,Z+19))
    direction=Vector((side*43-X,14-Y,-44-Z))
    key('Sleeve'+l,q.inverted()@Vector((0,0,-1)).rotation_difference(direction.normalized()))
    for j,n in enumerate(['Index','Middle','Ring','Little','Thumb']):
     curl=grip if side>0 else [.26,.31,.42,.53,.36][j]+.12*brace+.03*wave
     if j==4:
      key(n+l,ry(side*(47*curl-7))@rx(-curl*30))
      key(n+'Tip'+l,ry(side*22*curl)@rx(-39*curl))
     else:
      key(n+l,ry(-side*(j-1.5)*7*curl)@rx(-(65+j*1.7)*curl))
      key(n+'Tip'+l,rx(-98*curl))
   bottle=rig.pose.bones['Beer']
   bottle.scale=(.0001,)*3 if action=='Toss' and 9<=frame<25 else (1,)*3
   bottle.keyframe_insert('scale',frame=frame+1)
  rig.animation_data.action=None
