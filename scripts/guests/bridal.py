"""Maid of Honour geometry and poses for the shared first-person hand generator."""
def model():
 def solid(ids,k):face(ids,[(90+k*5,84)]*len(ids))
 def roses(p,r,cream=False):
  # Shallow faceted cups, with the texture continuing across the creases.
  c=60 if cream else 20
  mid=p(0,0,.36*r)
  rim=[];uv=[]
  for i in range(8):
   a=i*tau/8
   rim.append(p(r*cos(a),r*sin(a),(.24 if i%2 else 0)*r))
   uv.append((108+18*cos(a),c+18*sin(a)))
  for i in range(8):
   j=(i+1)%8
   face([mid,rim[i],rim[j]],[(108,c),uv[i],uv[j]])
 def leaves(p,n,r):
  for i in range(n):
   a=i*tau/n
   def leaf(x,y,d):return p(r*(x*cos(a)-y*sin(a)),r*(x*sin(a)+y*cos(a)),r*d)
   tip=leaf(1.14+.18*sin(7*a),0,.03)
   base=leaf(.29,0,-.1)
   for side in [-1,1]:
    solid([base,leaf(.76,.185*side,.09),tip],(i%2)+(side>0))
 # Wrist ribbon, bow and miniature pink roses
 strip([[vert((-21+3.04*sin(i*tau/10),43-2.44*cos(i*tau/10),-19+z),'Sleeve_L') for i in range(10)] for z in [-4,-2]],[(90,121)],[92,114])
 def corsage(x,y,d):return vert((-21+x,40.55-d,-22+y),'Sleeve_L')
 leaves(corsage,8,4.1)
 for x,y,r in [(-1,.2,2.15),(1.4,-.4,1.58)]:
  roses(lambda u,v,w:corsage(x+u,y+v,w+.7),r)
 for i in [1,-1]:
  solid([corsage(1,-1,1),corsage(3*i,-5,1),corsage(4*i,-4,1)],5)
 bone('Bouquet',(21,46,-11),'Wrist_R')
 def pos(u,h,d):return (21-h,46+u,-11-d)
 def stem(u,h,d):return vert(pos(u,h,d),'Bouquet')
 start=sum(len(f)-2 for f in F)
 rings=[[stem(r*cos(i*tau/6),z,r*sin(i*tau/6)) for i in range(6)] for z,r in [(-9,2.35),(-5,1.56),(5,1.6),(10,4.3)]]
 strip(rings[:2],[(90,90),(95,95),(100,100)],[83,85])
 solid(rings[0],1)
 strip(rings[1:3],[(106,106)],[82,86])
 strip(rings[2:],[(90,90),(95,95)],[83,85])
 leaves(lambda u,v,d:stem(u,15+v,d),14,8.8)
 for i in range(6):
  a=tau*i/6+.35
  roses(lambda u,v,w:stem(5.35*cos(a)+u,15+5.35*sin(a)+v,1.65+w-.18*(u*cos(a)+v*sin(a))),3.48,i%2)
 roses(lambda u,v,w:stem(u,15+v,3.35+w),3.75)
 for side,name in sides:
  bone('Ribbon'+name,pos(0,6,2),'Bouquet')
  rows=[]
  for u,h,d in [(0,6,2),(3,5,3),(5,1,4),(4,-4,5),(6,-8,5)]:
   rows.append([vert(pos(side*(u+t),h+t*.45,d),'Ribbon'+name) for t in [-.81,.81]])
  for i,(a,b1) in enumerate(zip(rows,rows[1:])):
   face([*a,*b1[::-1]],[(90,92),(102,92),(102,116),(90,116)])
 print('Weapon triangles',sum(len(f)-2 for f in F)-start)

def animate(key,ctx):
 # right wrist position, shaft angle, forearm roll and grip
 rest=(23,43,-17,63,83,1)
 wind=(26,41,-9,117,81,1)
 hit=(12,55,-13,35,84,1)
 out=(9,52,-18,9,54,1)
 low=(27,38,-52,70,58,1)
 for action,poses in [
  ('Idle',[(i,rest) for i in range(0,61,5)]),
  ('Strike',[(0,rest),(4,wind),(7,hit),(11,out),(17,(21,41,-24,43,65,1)),(25,rest),(30,rest)]),
  ('Toss',[(0,rest),(5,wind),(8,(15,53,-14,48,64,.86)),(9,(12,56,-14,43,62,.6)),(12,(14,59,-13,-27,31,.07)),(17,(16,53,-16,-24,37,.18)),(23,(27,37,-49,-14,40,.4)),(25,low),(30,rest),(33,rest)])]:
  clip=b.data.actions.new(action);clip.use_fake_user=True;rig.animation_data.action=clip
  for f0,(x,y,z,a,roll,grip) in poses:
   ctx['f']=f0+1
   t=sin(tau*f0/60) if action=='Idle' else 0
   lift=sin(min(1,f0/24)*tau/2) if action=='Toss' else 0
   recoil=sin(min(1,f0/18)*tau/2) if action=='Strike' else 0
   for side,l in sides:
    if side>0:
     X,Y,Z=x,y,z+.48*t
     q=ry(a+t)@rx(-roll)
    else:
     X,Y,Z=-21-3*recoil+7*lift,43+6*lift,-17+.53*t+4*lift
     q=ry(28-8*lift)@rx(-18)@rz(-15)
    key('Wrist'+l,q,(X-side*21,Y-43,Z+19))
    direction=Vector((side*43-X,14-Y,-44-Z))
    key('Sleeve'+l,q.inverted()@Vector((0,0,-1)).rotation_difference(direction.normalized()))
    for j,n in enumerate(['Index','Middle','Ring','Little','Thumb']):
     curl=grip if side>0 else [.15,.21,.28,.37,.24][j]+.1*recoil-.09*lift+.024*t
     if j==4:
      key(n+l,ry(side*(32*curl-5))@rx(-curl*28))
      key(n+'Tip'+l,ry(side*24*curl)@rx(-38*curl))
     else:
      key(n+l,ry(-side*(j-1.5)*8*curl)@rx(-(78+j*3)*curl))
      key(n+'Tip'+l,rx(-93*curl))
    lag=(25*sin(f0*.42) if action!='Idle' else t*5)
    key('Ribbon'+l,rz(lag)@ry(side*lag*.65))
   shaft=rig.pose.bones['Bouquet']
   shaft.scale=(.0001,)*3 if action=='Toss' and 9<=f0<25 else (1,)*3
   shaft.keyframe_insert('scale',frame=f0+1)
  rig.animation_data.action=None
