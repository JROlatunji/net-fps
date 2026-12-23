"""The Venue Manager's, Photographer's and Caterer's first-person hands.
  python scripts/guests/trio-atlas.py manager && blender -b -P scripts/guests/trio.py -- manager
(or any Python with the bpy package: python scripts/guests/trio.py -- manager)
Writes additions/<Name>Hands.glb and .blend. As ex-view.py: the camera's at the
origin looking down Blender +Y, in cm. A hand's own space: wrist at the origin,
fingers up +Z, palm facing +Y, thumb to the inside; the left is its mirror.
Every frame is keyed (30 a second), so a hand never slips off what it holds."""
import bpy,os,sys
from math import sin,cos,pi,tau,radians,exp
from mathutils import Matrix,Quaternion,Vector
who=sys.argv[sys.argv.index('--')+1]
asset={'manager':'ManagerHands','photo':'PhotoHands','caterer':'CatererHands'}[who]
path=os.path.abspath('additions/'+asset)
AW,AH=256,128
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
arm=bpy.data.armatures.new(asset);rig=bpy.data.objects.new(asset,arm)
scene.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig
bpy.ops.object.mode_set(mode='EDIT')
V=[];F=[];UV=[];W=[];HOME={};LIT=set()
def bone(name,p,parent=None):
 e=arm.edit_bones.new(name);e.head=Vector(p)*.01;e.tail=e.head+Vector((0,0,.025))
 if parent:e.parent=arm.edit_bones[parent]
 HOME[name]=(Vector(p),parent)
def vert(p,w):V.append(tuple(v*.01 for v in p));W.append(w);return len(V)-1
def face(ids,uv):F.append(ids);UV.append(uv)
def lathe(rows,uvs,vs,caps=(None,None)):
 """rows of vertex ids, joined; uvs: u at each corner round (one more than there are); vs: v of each row"""
 n=len(rows[0])
 for A,B,y,Y in zip(rows,rows[1:],vs,vs[1:]):
  for i in range(n):
   k=(i+1)%n;face([A[i],A[k],B[k],B[i]],[(uvs[i],y),(uvs[i+1],y),(uvs[i+1],Y),(uvs[i],Y)])
 for row,c,s in ((rows[0],caps[0],-1),(rows[-1],caps[1],1)):
  if c:
   ids=list(row) if s>0 else list(reversed(row));x,y,r=c
   face(ids,[(x+r*cos(i*tau/n),y+r*sin(i*tau/n)) for i in range(n)])
bone('Root',(0,0,0))

# ---------------------------------------------------------------- hands
WRIST={1:Vector((21,43,-19)),-1:Vector((-21,43,-19))}
NAMES=['Index','Middle','Ring','Little']
def L(s):return '_R' if s>0 else '_L'
def hand(s):
 w0=WRIST[s];w='Wrist'+L(s);bone(w,w0,'Root')
 at=lambda x,y,z:(w0.x+s*x,w0.y+y,w0.z+z)
 # the palm: eight-sided, fuller at the heel and across the knuckles
 rows=[]
 for z,cx,hw,hd,cy in [(-3,0,2.75,2.05,.1),(0,0,2.8,1.95,.1),(2.4,-.1,3.45,2,.25),(5,0,4.05,1.8,.2),(7.2,.05,4.2,1.5,.05),(8.7,.1,3.95,1.12,0)]:
  rows.append([vert(at(cx+hw*x,cy+hd*y,z),w) for x,y in [(-.62,-1),(.62,-1),(1,-.42),(1,.42),(.6,1),(-.6,1),(-1,.42),(-1,-.42)]])
 u=[13,51,62,60,50,14,4,2,13]
 lathe(rows,u,[104,92,70,48,27,9],(None,(32,14,8)))
 # knuckles
 for x,z,r in [(-3,8.2,1.02),(-1,8.55,1.08),(1.05,8.3,1),(2.95,7.7,.86)]:
  k=[vert(at(x+r*a,-1.02+.1*b,z+r*c),w) for a,b,c in [(-.95,1,-.9),(.95,1,-.9),(.95,1,.9),(-.95,1,.9)]]+[vert(at(x,-1.78,z),w)]
  U=32+x*7.4
  for a,b in ((0,1),(1,2),(2,3),(3,0)):face([k[a],k[b],k[4]],[(U-3,20),(U+3,20),(U,14)])
 def digit(name,base,axis,length,radius,splits,lean,thumb=False):
  axis=Vector(axis).normalized();side=Vector((1,0,0));side=(side-axis*side.dot(axis)).normalized()
  if thumb:side=Vector((.42,-.88,.1));side=(side-axis*side.dot(axis)).normalized()
  back=axis.cross(side)                       # out of the back of the finger
  if back.y>0 and not thumb:back=-back
  if thumb:back=side.cross(axis);back=back if back.x<0 else -back
  P=lambda t,a,b:Vector(base)+axis*(length*t)+side*a+back*b
  joints=[0,*splits];bones=[]
  for i,t in enumerate(joints):
   n=name+['','Mid','Tip'][i if len(joints)==3 else (0,2)[i]]+L(s);bones.append(n)
   bone(n,at(*P(t,0,0)),bones[i-1] if i else w)
  rows=[];vs=[]
  marks=[(-.13,1.06,-1)]
  for i,t in enumerate(joints):
   nxt=joints[i+1] if i+1<len(joints) else 1
   if i:marks.append((t+.035,.99-.09*i,i))
   else:marks.append((.08,1.04,0))
   if nxt<1:marks.append((nxt-.045,1.03-.09*i,i))
  marks+=[(.88,.8,len(joints)-1),(.97,.62,len(joints)-1),(1.0,.36,len(joints)-1)]
  for t,r,b in marks:
   R=radius*r
   rows.append([vert(at(*P(t,R*x,R*y)),w if b<0 else bones[b]) for x,y in [(-.55,.92),(.55,.92),(1,.15),(.72,-.82),(-.72,-.82),(-1,.15)]])
   vs.append(86-79*max(0,t))
  lathe(rows,[70,82,88,84,68,64,70],vs,(None,(76,10,3)))
  # the nail, a little proud of the finger
  r=radius*.84;b=len(joints)-1
  nail=[(.77,-.52,1.0),(.77,.52,1.0),(.9,.6,.98),(1.0,.44,.72),(1.0,-.44,.72),(.9,-.6,.98)]
  ids=[vert(at(*P(t,r*x,r*y*.99)),bones[b]) for t,x,y in nail]
  face(ids if s>0 else ids[::-1],(lambda q:q if s>0 else q[::-1])([(68,126),(84,126),(86,108),(82,92),(70,92),(66,108)]))
 for n,x,z,l,r,spread in [('Index',-3,8.1,8.1,1.02,-.09),('Middle',-1,8.5,8.9,1.05,-.02),('Ring',1.05,8.2,8.3,1,.05),('Little',2.95,7.6,6.6,.87,.14)]:
  digit(n,(x,.05,z),(spread,0,1),l,r,(.43,.72),0)
 digit('Thumb',(-2.75,.75,2.3),(-.62,.2,.76),7.6,1.22,(.52,),0,True)
 # the forearm: aimed on its own, from the wrist to an elbow out of sight
 sl='Sleeve'+L(s);bone(sl,w0,w)
 n=10
 def ring(z,r,flat=.88,wob=0,dx=0,dy=0):
  return [vert(at(dx+r*(1+wob*sin(3*i+z))*sin(i*tau/n+pi/n+pi),dy-r*flat*(1+wob*cos(2*i+z))*cos(i*tau/n+pi/n+pi)*-1*-1,z),sl) for i in range(n)]
 u=[88+40*i/n for i in range(n+1)]
 skin=[ring(z,r,.8) for z,r in [(-15,3.6),(-6,3.05),(-1.6,2.7),(.4,2.5)]]
 lathe(skin,[2+60*i/n for i in range(n+1)],[126,118,104,96])
 if who=='manager':
  cuff=[ring(z,r) for z,r in [(-9,4.45),(-3.1,4.05),(-2.7,3.7),(-3.6,3.0)]];lathe(cuff,u,[29,6,2,29])
  coat=[ring(z,r,.9,w1) for z,r,w1 in [(-46,8.6,.05),(-30,7.4,.04),(-20,6.5,.03),(-11,5.75,.02),(-5.6,5.3,0),(-5.2,4.9,0),(-7,4.3,0)]];lathe(coat,u,[127,104,82,58,33,31,40])
 elif who=='photo':
  cuff=[ring(z,r,.9,w1) for z,r,w1 in [(-10.5,4.7,0),(-9.8,5.15,.01),(-4.4,4.75,.01),(-3.9,4.35,0),(-5.6,3.2,0)]];lathe(cuff,u,[30,28,3,1,28])
  coat=[ring(z,r,.9,w1) for z,r,w1 in [(-46,9,.05),(-33,8.2,.05),(-24,7.5,.06),(-17,7.4,.05),(-12.5,6.4,.03),(-10,5.0,0)]];lathe(coat,u,[127,106,84,62,40,31])
 else:
  cuff=[ring(z,r,.9,w1) for z,r,w1 in [(-13.4,5.6,0),(-13,6.15,.01),(-5.2,5.55,.015),(-4.6,5.15,0),(-6.4,3.3,0)]];lathe(cuff,u,[26,23,3,1,24])
  coat=[ring(z,r,.92,w1) for z,r,w1 in [(-46,9.6,.05),(-32,8.7,.06),(-23,7.7,.05),(-17,7.2,.04),(-12.8,5.9,.0)]];lathe(coat,u,[127,107,80,54,32])
 if who=='manager' and s<0:
  # his watch, over the cuff
  strap=[ring(z,r,.9) for z,r in [(-8.4,4.55),(-8.2,4.8),(-6.0,4.65),(-5.8,4.4)]]
  # (it's on the wrist proper, showing past the sleeve)
  for row in strap:
   for i in row:
    x,y,z=V[i];V[i]=(x,y,z+.026)
  lathe(strap,[200+28*i/n for i in range(n+1)],[127,122,102,97])
  f=[[vert(at(r*cos(k*tau/10),-h,-4.5+r*sin(k*tau/10)),sl) for k in range(10)] for r,h in [(2.2,3.7),(2.2,4.75),(1.75,4.95)]]
  if s<0:f=[r[::-1] for r in f]
  lathe(f,[229+2.5*k for k in range(11)],[122,119,118],(None,None))
  face(f[-1],[(241.5-11.5*cos(k*tau/10)*(1),111.5-11.5*sin(k*tau/10)) for k in (range(9,-1,-1) if s<0 else range(10))])
hand(1);hand(-1)

# ---------------------------------------------------------------- props (built round their own origin)
def box(name,o,c,size,uv,taper=1,bevel=0):
 """uv: {side: (x0,y0,x1,y1)} for front (-y, to the viewer), back, left, right, top, bottom; '*' for the rest"""
 o=Vector(o);x,y,z=c;a,b,h=(v/2 for v in size)
 P=lambda X,Y,Z:vert(o+Vector((x+X*a*(taper if Z>0 else 1),y+Y*b,z+Z*h)),name)
 c8={(X,Y,Z):(X,Y,Z) for X in(-1,1) for Y in(-1,1) for Z in(-1,1)}
 for side,q in {'front':[(-1,-1,-1),(1,-1,-1),(1,-1,1),(-1,-1,1)],'back':[(1,1,-1),(-1,1,-1),(-1,1,1),(1,1,1)],
   'left':[(-1,1,-1),(-1,-1,-1),(-1,-1,1),(-1,1,1)],'right':[(1,-1,-1),(1,1,-1),(1,1,1),(1,-1,1)],
   'top':[(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)],'bottom':[(-1,1,-1),(1,1,-1),(1,-1,-1),(-1,-1,-1)]}.items():
  r=uv.get(side,uv.get('*'))
  if r:X0,Y0,X1,Y1=r;face([P(*k) for k in q],[(X0,Y1),(X1,Y1),(X1,Y0),(X0,Y0)])
def spun(name,o,axis,rows,n,u0,u1,vs,caps=(None,None),turn=0,squash=1):
 """rows: (along, radius) about an axis through o; u runs round, its middle to the viewer"""
 o=Vector(o);axis=Vector(axis).normalized();ref=Vector((0,-1,0)) if abs(axis.y)<.9 else Vector((0,0,1))
 e=(ref-axis*ref.dot(axis)).normalized();f=axis.cross(e)
 lathe([[vert(o+axis*h+(e*cos(turn+pi+(i)*tau/n)*squash+f*sin(turn+pi+(i)*tau/n))*r,name) for i in range(n)] for h,r in rows],
  [u0+(u1-u0)*i/n for i in range(n+1)],vs,caps)

if who=='manager':
 O=Vector((8,46,-8));bone('Board',O,'Root')
 w,h=25,35
 steel=(202,30,254,50)
 box('Board',O,(0,.55,0),(w,.9,h),{'back':(200,52,256,96),'front':(202,8,212,20),'*':steel})
 # a raised rim to hit things with, riveted; the tab, lifting at a corner
 for x in(-w/2,w/2):box('Board',O,(x,.35,0),(1.5,1.9,h+1.4),{'front':(201,29,255,51),'*':steel})
 for z in(-h/2,h/2):box('Board',O,(0,.35,z),(w,1.9,1.5),{'front':(201,29,255,51),'*':steel})
 pw,ph=10.9,15.9
 g=[[vert(O+Vector((x*pw,-.08-(.9 if (x,z)==(1,-1) else .12 if z<0 else 0),z*ph-.5)),'Board') for x in(-1,0,1)] for z in(1,0,-1)]
 for j in range(2):
  for i in range(2):face([g[j+1][i],g[j+1][i+1],g[j][i+1],g[j][i]],[(128+36*i,116-58*(1-j)),(164+36*i,116-58*(1-j)),(164+36*i,58*j),(128+36*i,58*j)])
 # the clip: a sprung jaw, its two arms, a ring to hang it by
 box('Board',O,(0,-.7,h/2-1.7),(11,1.5,3.4),{'front':(212,5,244,22),'*':(202,2,212,26)},.9)
 box('Board',O,(0,-1.5,h/2+.5),(7.5,.9,2.6),{'front':(214,2,242,10),'*':(202,2,212,26)},.72)
 for x in(-2.4,2.4):spun('Board',O+Vector((x,-1.6,h/2+1.6)),(0,-1,0),[(0,.75),(.5,.6)],6,240,250,[34,38],(None,(250,39,2)))

elif who=='photo':
 O=Vector((9,40,-9));bone('Camera',O,'Root')
 skin=(130,2,170,38);top=(174,2,254,18);edge=(174,22,254,38)
 box('Camera',O,(0,0,0),(15.5,6.2,9.4),{'front':(174,22,254,38),'top':top,'*':skin})
 box('Camera',O,(-1.9,-3.25,-.3),(9.9,.7,7.5),{'front':(128,40,200,96),'*':(128,40,136,60)})
 box('Camera',O,(-1.9,-3.62,-.3),(8.6,.02,6.3),{'front':(133,45,195,91)});LIT.add(len(F)-1)
 box('Camera',O,(5.35,-3.25,-.6),(3.7,.6,7.2),{'front':(200,40,228,96),'*':(200,40,206,60)})
 # the grip, its shutter button; the hump and eyepiece; two dials
 box('Camera',O,(6.9,1.2,-.4),(4.4,7.4,9),{'*':skin})
 spun('Camera',O+Vector((6.7,3.2,4.1)),(0,0,1),[(0,1.25),(.55,1.15),(.8,.75)],8,204,220,[90,80,78],(None,(212,49,3)))
 box('Camera',O,(-1.2,.4,5.9),(6.6,6,3),{'top':top,'front':(174,4,220,18),'*':edge},.7)
 box('Camera',O,(-1.2,-3,5.9),(3.4,1.3,2),{'front':(129,41,131,43),'*':skin})
 for x in(3.6,-6):spun('Camera',O+Vector((x,-.4,4.7)),(0,0,1),[(0,1.5),(1.2,1.5),(1.25,1.2)],10,172,252,[38,24,20],(None,(213,84,8)))
 # the lens, away from you
 spun('Camera',O+Vector((-1.2,3,-.4)),(0,1,0),[(0,3.6),(1.2,4),(5.5,4),(5.6,4.4),(9.6,4.4),(10,4.75),(12.6,4.75),(12.6,3.6),(11.4,3.4)],12,228,256,[96,92,84,90,74,70,68,68,72],(None,(242,54,13)))
 # the flash: foot, neck, a head tipped forward, its tube facing out
 box('Camera',O,(-1.2,.6,7.7),(3,3,1),{'*':(130,98,154,126)})
 box('Camera',O,(-1.2,.9,9),(5.2,3.4,1.8),{'*':(130,98,154,126)})
 box('Camera',O,(-1.2,1.9,11.7),(8.6,6.4,3.9),{'back':(156,96,200,128),'top':(158,98,198,110),'front':(130,98,154,126),'*':(130,98,154,126)})
 box('Camera',O,(-1.2,-1.4,11.7),(3.2,.3,1),{'front':(204,43,220,53)})
 # it going off: rays and a white middle, no size at all until then
 B=O+Vector((-1.2,5.4,11.9));bone('Glare',B,'Camera')
 for k in range(12):
  a=k*tau/12+.13;r=(17,8,12,7)[k%4]
  q=[(0,0),(.3,-.055),(1,0),(.3,.055)]
  face([vert(B+Vector((r*(x*cos(a)-y*sin(a)),0,r*(x*sin(a)+y*cos(a)))),'Glare') for x,y in q],[(236,104),(240,102),(246,108),(240,114)])
 spun('Glare',B-Vector((0,.4,0)),(0,-1,0),[(0,5.2),(.5,2.6)],10,230,254,[100,116],(None,(242,106,4)))
 # the strap, slung from its lugs
 for x0,x1,z1 in[(-7.9,-14,-26),(7.9,15,-26)]:
  p=[vert(O+Vector((x,y,z)),'Camera') for x,y,z in[(x0,-.7,3.4),(x0,.7,3.4),(x0*1.25,-3.4,-5),(x0*1.25,-2,-5.6),(x1,-13,z1),(x1,-11,z1)]]
  face([p[0],p[1],p[3],p[2]],[(140,2),(150,2),(150,20),(140,20)]);face([p[2],p[3],p[5],p[4]],[(140,2),(150,2),(150,38),(140,38)])
 # a tin of film, with a tongue of it loose
 R=WRIST[1]+Vector((0,4.1,8));bone('Reel',R,'Wrist_R')
 spun('Reel',R-Vector((3.4,0,0)),(1,0,0),[(0,3.7),(.2,3.9),(1,3.9),(1.05,3.1),(5.6,3.1),(5.7,3.9),(6.6,3.9),(6.8,3.7)],12,200,228,[98,97,110,113,126,97,110,98],((214,104,6),(214,104,6)))
 spun('Reel',R-Vector((4.1,0,0)),(1,0,0),[(0,.9),(8.2,.9)],6,202,214,[98,108],((214,104,3),(214,104,3)))
 film=[[vert(R+Vector((x,y,z)),'Reel') for x in(-2.2,2.2)] for y,z in[(3.1,.4),(4.4,-2.6),(3.6,-5.8),(5.2,-8.6)]]
 for A,B2,v in zip(film,film[1:],(0,1,2)):face([A[0],A[1],B2[1],B2[0]],[(200+9*v,112),(200+9*v,127),(209+9*v,127),(209+9*v,112)])

else:
 # the tomato bottle, by the neck (its grip along the hand's own -X)
 T=WRIST[1]+Vector((0,2.35,8.2));bone('Tomato',T,'Wrist_R')
 spun('Tomato',T,(-1,0,0),[(-9.6,1.9),(-9.2,2.25),(-6.6,2.25),(-6.3,1.75),(-6,2),(-5.2,1.62),(3.6,1.75),(6.6,2.5),(9.6,4.5),(11,5.05),(12.2,4.75),(21.4,4.75),(22.6,5.1),(24.6,5.1),(25.4,4.4)],8,128,208,[2,1,9,11,12,14,20,24,29,32,78,34,31,24,14],((192,112,12),(192,112,14)),turn=pi/8+pi/2)
 # mustard, in the other fist, spout up
 M=WRIST[-1]+Vector((0,3.9,7.6));bone('Mustard',M,'Wrist_L')
 spun('Mustard',M,(1,0,0),[(-10.5,3.3),(-9.8,3.75),(-3,3.6),(0,3.35),(3,3.6),(7.6,3.75),(9,3.3)],10,208,256,[94,90,64,48,32,8,2],((232,112,12),(152,112,10)),turn=-3.0)
 spun('Mustard',M,(1,0,0),[(9,3),(11,2.85),(11.3,1.7),(16.6,.62)],10,128,176,[126,112,110,98],(None,(152,112,3)))
 # the squirt: a rope of it out of the spout, gone unless he's squeezing
 Q=M+Vector((16.4,0,0));bone('Squirt',Q,'Mustard')
 spun('Squirt',Q,(1,0,0),[(0,.6),(3,1.5),(8,1.15),(14,2.1),(22,1.6),(33,3.1),(46,1.1)],6,210,254,[98,104,110,98,116,104,126])

bpy.ops.object.mode_set(mode='OBJECT')
mesh=bpy.data.meshes.new(asset+' mesh');mesh.from_pydata(V,[],F);mesh.update()
obj=bpy.data.objects.new(asset,mesh);scene.collection.objects.link(obj)
uv=mesh.uv_layers.new()
for p,coords in zip(mesh.polygons,UV):
 for i,(x,y) in zip(p.loop_indices,coords):uv.data[i].uv=(x/AW,1-y/AH)
for name in dict.fromkeys(W):
 obj.vertex_groups.new(name=name).add([i for i,w in enumerate(W) if w==name],1,'REPLACE')
obj.parent=rig;obj.modifiers.new('Skin','ARMATURE').object=rig
mat=bpy.data.materials.new(asset+' atlas');mat.use_nodes=True
tex=mat.node_tree.nodes.new('ShaderNodeTexImage');tex.image=bpy.data.images.load(path+'.png');tex.image.pack();tex.interpolation='Closest'
mat.node_tree.links.new(tex.outputs[0],mat.node_tree.nodes.get('Principled BSDF').inputs[0])
mesh.materials.append(mat)
# what gives its own light, in every lighting (js/game.js hands): the camera's screen, its flash
glow=mat.copy();glow.name='Glow';mesh.materials.append(glow)
for p in mesh.polygons:
 if W[p.vertices[0]]=='Glare' or p.index in LIT:p.material_index=1
print(asset,'triangles',sum(len(f)-2 for f in F),'bones',len(arm.bones))

# ---------------------------------------------------------------- moving it
scene.render.fps=30;rig.animation_data_create()
def frame(z,y):
 """a hand's rotation, from where its fingers point and where its palm faces"""
 z=Vector(z).normalized();y=Vector(y);y=(y-z*y.dot(z)).normalized();x=y.cross(z)
 return Matrix((x,y,z)).transposed().to_quaternion()
def turn(yaw=0,pitch=0,roll=0):
 return Quaternion((0,0,1),radians(yaw))@Quaternion((1,0,0),radians(pitch))@Quaternion((0,1,0),radians(roll))
def ease(t):return t*t*(3-2*t)
def track(keys,f):
 """keys: [(frame, value)], a value a number, vector, quaternion or a tuple of them; ease between"""
 if f<=keys[0][0]:return keys[0][1]
 for (a,A),(b,B) in zip(keys,keys[1:]):
  if f<=b:return mix(A,B,ease((f-a)/(b-a)))
 return keys[-1][1]
def mix(A,B,t):
 if isinstance(A,Quaternion):return A.slerp(B if A.dot(B)>=0 else -B,t)
 if isinstance(A,Vector):return A.lerp(B,t)
 if isinstance(A,(tuple,list)):return tuple(mix(a,b,t) for a,b in zip(A,B))
 return A+(B-A)*t
WORLD={}
def put(name,pos,q,f,scale=1):
 """set a bone from where it should be in the world"""
 home,parent=HOME[name]
 if parent in WORLD:pp,pq=WORLD[parent];ph=HOME[parent][0]
 else:pp,pq,ph=Vector(),Quaternion(),Vector()
 WORLD[name]=(Vector(pos),q.copy())
 local=pq.inverted()@q;shift=pq.inverted()@(Vector(pos)-pp)-(home-ph)
 b=rig.pose.bones[name];base=b.bone.matrix_local.to_quaternion()
 r=base.inverted()@local@base
 if name in LAST and LAST[name].dot(r)<0:r=-r
 LAST[name]=r.copy();b.rotation_quaternion=r;b.location=base.inverted()@shift*.01;b.scale=(scale,)*3
 for ch in ('rotation_quaternion',)+(('location',) if name.startswith('Wrist') or not parent or parent=='Root' or name in ('Tomato','Mustard') else ())+(('scale',) if name in ('Glare','Reel','Squirt') else ()):b.keyframe_insert(ch,frame=f+1)
def curl(name,q,f):
 home,parent=HOME[name];pp,pq=WORLD[parent]
 put(name,pp+pq@(home-HOME[parent][0]),pq@q,f)
LAST={}
RX=lambda a:Quaternion((1,0,0),radians(a))
RY=lambda a:Quaternion((0,1,0),radians(a))
RZ=lambda a:Quaternion((0,0,1),radians(a))
def fingers(s,g,f):
 """g: ((base,mid,tip) x4, thumb (across, down, tip), spread)"""
 four,thumb,spread=g
 for j,(n,(a,b,c)) in enumerate(zip(NAMES,four)):
  curl(n+L(s),RY(s*(j-1.5)*spread)@RX(-a),f);curl(n+'Mid'+L(s),RX(-b),f);curl(n+'Tip'+L(s),RX(-c),f)
 across,down,tip=thumb
 curl('Thumb'+L(s),RY(s*across)@RX(-down),f);curl('ThumbTip'+L(s),RY(s*tip*.5)@RX(-tip),f)
def arm_(s,pos,q,elbow,f):
 put('Wrist'+L(s),pos,q,f)
 d=(Vector(elbow)-Vector(pos)).normalized()
 own=q@Vector((0,0,-1));put('Sleeve'+L(s),pos,own.rotation_difference(d)@q,f)
four=lambda *a:tuple(a) if len(a)==4 else (a[0],)*4
FIST=(four((72,88,52),(76,90,54),(78,90,54),(80,88,52)),(30,38,34),-3)
LOOSE=(four((16,20,12),(22,28,16),(30,36,20),(38,42,24)),(4,8,14),3)
OPEN=(four((2,4,2)),(-10,0,4),5)
def action(name,frames,pose):
 clip=bpy.data.actions.new(name);clip.use_fake_user=True;rig.animation_data.action=clip;LAST.clear()
 for f in range(frames+1):WORLD.clear();pose(f)
 # (every frame's there, so straight lines between them will do)
 for layer in clip.layers:
  for strip in layer.strips:
   for bag in strip.channelbags:
    for c in bag.fcurves:
     for k in c.keyframe_points:k.interpolation='LINEAR'
 rig.animation_data.action=None
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'trio-moves.py')).read(),'trio-moves.py','exec'))
for b in rig.pose.bones:b.matrix_basis.identity()
scene.frame_start=1;scene.frame_end=61
bpy.ops.export_scene.gltf(filepath=path+'.glb',export_armature_object_remove=True,export_animation_mode='ACTIONS',
 export_rest_position_armature=True,export_force_sampling=False,export_optimize_animation_size=True)
rig.animation_data.action=bpy.data.actions['Idle'];scene.frame_set(1);arm.display_type='STICK'
bpy.ops.wm.save_as_mainfile(filepath=path+'.blend')
