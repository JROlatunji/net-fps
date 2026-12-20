"""Single stem throw and basket support, Blender +Y forward, centimetres."""
def model():
 start=sum(len(f)-2 for f in F)
 bone('Rose',(21,45,-11),'Wrist_R')
 def rose(h,u,d):
  return vert((21-h,45+.78*u+.63*d,-11+.63*u-.78*d),'Rose')
 # Tapered stem and three folded leaves.
 rows=[[rose(h,.39*cos(i*tau/4),.39*sin(i*tau/4)) for i in range(4)] for h in (-13,12)]
 strip(rows,[(90,90),(95,95),(100,100),(95,95)],[82,85])
 for h,side in [(3,1),(5.5,-1),(8,1)]:
  a=rose(h,0,0);tip=rose(h+2.7,side*6,0)
  for sign in [-1,1]:
   x=95+5*(sign>0)
   face([a,rose(h+1.4+sign*1.7,side*3,.66),tip],[(x,84)]*3)
 # Raised petal cup with a curled centre and shaded outer petals.
 base=rose(9,0,0)
 core=rose(14,0,3.45)
 rim=[];uv=[]
 for i in range(9):
  a=i*tau/9
  rim.append(rose(14+4.3*sin(a),4*cos(a),1.45+.65*sin(a*3)))
  uv.append((108-18*cos(a),20-18*sin(a)))
 for i in range(9):
  j=(i+1)%9
  face([core,rim[i],rim[j]],[(108,20),uv[i],uv[j]])
  face([base,rim[i],rim[j]],[(108,37),uv[i],uv[j]])
 # Hanging basket pivots around the point grasped on the arch.
 bone('Basket',(-21,54,-16),'Root')
 def basket(x,y,z):return vert((-13+x,54+y,-21+z),'Basket')
 def circle(r,z):return [basket(r*sin(i*tau/8),-r*cos(i*tau/8),z) for i in range(8)]
 rows=[circle(7,-9),circle(9.4,-1),circle(9.7,0),circle(8.8,.25)]
 strip(rows,[(89,107),(108,126)],[126,94,91,89])
 top=basket(0,0,3.6)
 def tile(i):return (108+18*sin(i*tau/8),60-18*cos(i*tau/8))
 for i in range(8):
  face([top,rows[-1][i],rows[-1][(i+1)%8]],[(108,60),tile(i),tile(i+1)])
 arch=[]
 for i in range(8):
  a=i*tau/14
  arch.append([basket((9.2+r)*cos(a),d,(12+r)*sin(a)) for r,d in [(-.82,-.58),(.82,-.58),(0,.85)]])
 strip(arch,[(89,126)],[91+i*4 for i in range(8)])
 print('Rose and basket triangles',sum(len(f)-2 for f in F)-start)

def animate(key,ctx):
 # Frame 7 releases the rose. Recover below the sightline before re-gripping.
 rest=(23,45,-14,118,108,.91)
 wind=(19,40,-8,138,113,1)
 low=(24,38,-45,105,104,1)
 for action,poses in [
  ('Idle',[(i,rest) for i in range(0,61,5)]),
  ('Strike',[(0,rest),(4,wind),(6,(16,50,-11,111,95,.96)),(7,(15,56,-12,13,46,.35)),
   (10,(12,58,-12,-46,27,.14)),(14,(14,53,-16,-47,26,.24)),(19,(20,42,-33,-11,46,.4)),(22,low),(28,(23,44,-13,120,108,1)),(30,rest)]),
  ('PetalHeal',[(0,rest),(4,low),(6,(20,40,-28,-18,19,.35)),(9,(17,44,-15,-32,19,.12)),
   (14,(20,45,-14,-30,19,.06)),(20,(24,46,-16,-22,19,.1)),(25,low),(30,rest),(33,rest)])]:
  clip=b.data.actions.new(action);clip.use_fake_user=True;rig.animation_data.action=clip
  for f,(x,y,z,tilt,roll,grip) in poses:
   ctx['f']=f+1
   sway=sin(tau*f/60) if action=='Idle' else 0
   toss=sin(min(1,f/22)*tau/2) if action=='Strike' else 0
   heal=min(1,f/9,max(0,(25-f)/5)) if action=='PetalHeal' else 0
   dy=.4*sway-1.4*toss+1.2*heal
   key('Basket',rz(4*toss)@rx(3*sway-7*toss+6*heal),(1.5*toss,0,dy))
   for side,l in sides:
    if side>0:
     X,Y,Z=x+.3*sway,y,z+.47*sway
     if action=='PetalHeal' and 6<=f<=20:
      q=ry(tilt)@rx(-19)@rz(180)
     else:
      q=ry(tilt+1.75*sway)@rx(-roll)
    else:
     X,Y,Z=-26+1.5*toss+6*heal,47,-20+dy+6*heal
     q=ry(38-12*heal)@rx(-28+6*heal)@rz(-23+8*heal)
    key('Wrist'+l,q,(X-side*21,Y-43,Z+19))
    direction=Vector((side*43-X,14-Y,-44-Z))
    key('Sleeve'+l,q.inverted()@Vector((0,0,-1)).rotation_difference(direction.normalized()))
    for j,n in enumerate(['Index','Middle','Ring','Little','Thumb']):
     curl=grip if side>0 else (.54+.08*toss)*(1-.85*heal)
     if j==4:
      key(n+l,ry(side*(42*curl-5))@rx(-curl*30))
      key(n+'Tip'+l,ry(side*24*curl)@rx(-42*curl))
     else:
      key(n+l,ry(-side*(j-1.5)*8*curl)@rx(-(68+j*4)*curl))
      key(n+'Tip'+l,rx(-98*curl))
   stem=rig.pose.bones['Rose']
   released=(action=='Strike' and 7<=f<22) or (action=='PetalHeal' and 4<f<25)
   stem.scale=(.0001,)*3 if released else (1,)*3
   stem.keyframe_insert('scale',frame=f+1)
  rig.animation_data.action=None
