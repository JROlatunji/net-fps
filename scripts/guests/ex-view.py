"""blender -b --python-exit-code 1 -P scripts/guests/ex-view.py
Camera at the origin looking down Blender +Y, dimensions in cm.
"""
import bpy as b, os, sys
flower="--flower" in sys.argv
maid="--maid" in sys.argv or flower
bartender="--bartender" in sys.argv
crasher="--crasher" in sys.argv or bartender
ring="--ring" in sys.argv
asset="BartenderHands" if bartender else "FlowerHands" if flower else "RingHands" if ring else "CrasherHands" if crasher else "MaidHands" if maid else "ExHands"
from math import sin,cos,tau,radians
from mathutils import Vector,Quaternion
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
path=os.path.abspath('additions/'+asset)
arm=b.data.armatures.new(asset)
rig=b.data.objects.new(asset,arm)
s.collection.objects.link(rig)
b.context.view_layer.objects.active=rig
b.ops.object.mode_set(mode='EDIT')
def bone(name,p,parent=None):
 e=arm.edit_bones.new(name)
 e.head=Vector(p)*.01
 e.tail=e.head+Vector((0,0,.025))
 if parent:e.parent=arm.edit_bones[parent]
V=[];F=[];UV=[];W=[]
def vert(p,w):
 V.append(tuple(v*.01 for v in p));W.append(w);return len(V)-1
def face(ids,uv):
 F.append(ids);UV.append(uv)
def strip(rows,u,v,cap=False):
 n=len(rows[0])
 for j,(A,B) in enumerate(zip(rows,rows[1:])):
  for i in range(n):
   k=(i+1)%n
   x,X=u[i%len(u)];y,Y=v[j:j+2]
   face([A[i],A[k],B[k],B[i]],[(x,y),(X,y),(X,Y),(x,Y)])
 if cap:
  x,X=u[0]
  face(rows[-1],[(x+(X-x)*(.5+.4*sin(i*tau/n)),v[-1]+1+cos(i*tau/n)) for i in range(n)])
def rot(axis,deg):return Quaternion(axis,radians(deg))
def rx(x):return rot((1,0,0),x)
def ry(x):return rot((0,1,0),x)
def rz(x):return rot((0,0,1),x)
sides=[(1,'_R')] if bartender else [(-1,'_L'),(1,'_R')]
bone('Root',(0,0,0))
for sign,l in sides:
 wrist='Wrist'+l; sleeve='Sleeve'+l
 def point(x,y,z):return (sign*(21+x),43+y,-19+z)
 bone(wrist,point(0,0,0),'Root')
 bone(sleeve,point(0,0,0),wrist)
 def cross(x,y,z,r,d,w):
  return [vert(point(x+r*u,y+d*v,z),w) for u,v in [(-.86,-.92),(.86,-.92),(1,0),(.83,.92),(-.83,.92),(-1,0)]]
 if maid:
  palm=[cross(0,0,-9,3.05,2.43,sleeve),cross(0,0,-1,2.51,1.87,sleeve),
        cross(0,0,2,2.83,1.66,wrist),cross(.05,0,6.8,3.77,1.14,wrist),cross(.12,0,8.15,3.53,.96,wrist)]
 else:
  palm=[cross(0,0,-9,3.75,2.95,sleeve),cross(0,0,-1,3.24,2.35,sleeve),
        cross(0,0,2,3.56,2,wrist),cross(.05,0,6.8,4.64,1.39 if crasher or ring else 1.72,wrist),cross(.12,0,8.25,4.12,1.04 if crasher or ring else .88,wrist)]
 strip(palm,[(1,63),(5,12),(12,22),(23,45),(45,54),(54,61)],[126,93,71,32,12],True)
 # Two bending segments per digit. The nails sit on the back of the distal joint.
 for i,(x,y,z,length,spread) in enumerate([(-3,0,8.3,7.7,-.22),(-.88,0,8.6,8.45,-.07),(1.23,0,8.3,7.8,.09),(3.17,.2,7.9,6.35,.27),(-2.7,.6,2.65,7.6,-.72)]):
  if maid:
   x*=.84
   spread*=.86
   length*=1.04
  name=['Index','Middle','Ring','Little','Thumb'][i]
  base=name+l;tip=name+'Tip'+l
  def digit(t,dx=0,dy=0):
   return point(x+spread*length*t+dx,y+(.86 if i==4 else .12)*t+dy,z+length*t-spread*dx)
  bone(base,digit(0),wrist);bone(tip,digit(.51),base)
  rows=[]
  width=[1,.99,.95,.83,1.2][i]
  for t,r,w in [(-.10,1.24,wrist),(.51,1,base),(.86,.9,tip),(1,.68,tip)]:
   if maid:r*=[.81,.8,.76,.71][len(rows)]
   rows.append([vert(digit(t,u*r*width,v*r),w) for u,v in [(-.88,-.85),(.88,-.85),(.91,.79),(-.91,.79)]])
  # The proximal ring stays embedded in the palm as the fingers curl.
  strip(rows,[(65,87)],[85,47,24,7],True)
  if crasher or ring:
   nail=[(.81,-.56,-.89),(.81,.56,-.89),(.98,.42,-.62),(.98,-.42,-.62)]
   face([vert(digit(t,u*width,d),tip) for t,u,d in nail],[(29,74)]*4)
   continue
  if maid:
   # Almond tips, with a narrow pearl edge on the rose manicure.
   nail=[(.78,-.38,-.76),(.78,.38,-.76),(.92,.49,-.61),(1.07,.3,-.45),
         (1.12,0,-.42),(1.07,-.3,-.45),(.92,-.49,-.61)]
   face([vert(digit(t,u*width,d),tip) for t,u,d in nail],
        [(66,124),(85,124),(86,111),(82,96),(76,92),(70,96),(65,111)])
   continue
  # A talon: a horn out of the end of the finger, ridged along its back, hooking over towards the palm.
  # Each ring: how far past the root (cm), towards the palm, half width, half depth.
  long=[1.38,1.52,1.42,1.18,1.0][i]
  horn=[]
  for out,h,w,d in [(-1.1,-.12,1.0,.88),(1.4,-.6,.88,.78),(4.0,-.4,.56,.52)]:  # (not z: digit's using that)
   horn.append([vert(digit(.9+out*long/length,u*w*width,h+v*d),tip) for u,v in [(0,-1.15),(1,-.1),(.62,.8),(-.62,.8),(-1,-.1)]])
  point_=vert(digit(.9+6.4*long/length,0,1.5),tip)
  for j,(A,B) in enumerate(zip(horn,horn[1:])):
   for k in range(5):
    m=(k+1)%5
    x,X=[(120,125),(125,127),(126,127),(127,125),(113,120)][k]
    y,Y=[58,37,16][j:j+2]
    face([A[k],A[m],B[m],B[k]],[(x,y),(X,y),(X,Y),(x,Y)])
  for k in range(5):
   m=(k+1)%5
   x,X=[(120,125),(125,127),(126,127),(127,125),(113,120)][k]
   face([horn[-1][k],horn[-1][m],point_],[(x,16),(X,16),(120,2)])
 if maid:
  if flower:
   strip([cross(0,0,-45,5.4,4.5,sleeve),cross(0,0,-21,4.16,3.46,sleeve),palm[0]],[(6,57)],[125,112,100])
   continue
  rows=[cross(0,0,z,r,r*.9,sleeve) for z,r in [(-42,7),(-21,6),(-17,6.5),(-15,5.5),(-14,5.6)]]
  strip(rows,[(90,126)],[126,109,93,106,89])
  strip([cross(0,0,-15,3.83,3.3,sleeve),palm[0]],[(5,56)],[126,109])
  continue
 if crasher or ring:
  if ring:
   cuff=[cross(0,0,z,r,r*.83,sleeve) for z,r in [(-8,5.2),(-7.5,5.3),(-2,4.53),(-1.6,4.1)]]
   strip(cuff,[(89,126)],[98,97,90,89])
   coat=[cross(0,0,z,r,r*.87,sleeve) for z,r in [(-46,8),(-19,7.15),(-12,6.35),(-10,6.85),(-8,5.1)]]
   strip(coat,[(89,126),(90,103),(102,124)],[127,118,110,105,99])
   continue
  if bartender:
   elbow=cross(0,0,-17,5.2,4.55,sleeve)
   strip([elbow,palm[0]],[(2,62)],[127,112])
   folds=[cross(0,0,z,r,r*.9,sleeve) for z,r in [(-46,8.4),(-24,7.6),(-21,7),(-19,7.65),(-16,7.4),(-14,6.5),(-14,4.65)]]
   strip(folds,[(89,126),(90,110)],[127,118,115,111,102,96,90])
   continue
  cuff=[cross(0,0,z,r,r*.83,sleeve) for z,r in [(-8,5.3),(-4,4.64),(-2,4.5)]]
  strip(cuff,[(89,126)],[97,94,90])
  coat=[cross(0,0,z,r,r*.87,sleeve) for z,r in [(-46,8),(-19,6.55),(-9,6.04),(-6,5.77)]]
  for i,v in enumerate(coat[-1]):
   x,y,z=V[v];V[v]=(x,y,z+.01*[1,-1,0,1,0,-1][i])
  strip(coat,[(89,126),(90,98),(100,124)],[127,119,105,99])
  strip([coat[-1],cuff[1]],[(89,95)],[105,101])
  continue
 # Scalloped, torn wine-red sleeve hem and pleats.
 rows=[]
 for z,r in [(-40,6.4),(-18,5.35),(-10,4.32),(-6,4.24)]:
  rows.append([vert(point(r*sin(k*tau/12),-r*.9*cos(k*tau/12),z+([2,-2,1,-1,3,-2,2,-1,3,-2,1,-1][k] if z==-6 else 0)),sleeve) for k in range(12)])
 strip(rows,[(89,99),(99,110)],[124,81,41,8])
 if sign<0:
  # Broken silver cuff with a short loose chain on the outside of the wrist.
  rows=[]
  for k in range(13):
   a=.35+(tau-.70)*k/12
   rows.append([vert(point((3.89+dr)*sin(a),-(3.13+dr)*cos(a),-2.2+h),sleeve)
                for dr,h in [(-.21,-.74),(.28,-.56),(.28,.56),(-.21,.74)]])
  strip(rows,[(113,126)],[67+i*4 for i in range(13)],True)
  for k in range(3):
   link=[]
   for j in range(7):
    a=j*tau/6
    link.append([vert(point(-1.26-.35*k+.46*r*sin(a),-2.98-.15*k,-2.13-.81*k+.69*r*cos(a)),sleeve) for r in [.5,1]])
   for a,c in zip(link,link[1:]):face([*a,*reversed(c)],[(113,81),(126,81),(126,86),(113,86)])
if maid or crasher or ring:
 import runpy
 custom=runpy.run_path(os.path.join(os.path.dirname(__file__),'bartender.py' if bartender else 'flower.py' if flower else 'bridal.py' if maid else 'ring.py' if ring else 'crasher.py'),init_globals=globals())
 custom['model']()
b.ops.object.mode_set(mode='OBJECT')
mesh=b.data.meshes.new(asset+' mesh')
mesh.from_pydata(V,[],F);mesh.update()
obj=b.data.objects.new(asset,mesh);s.collection.objects.link(obj)
uv=mesh.uv_layers.new()
for p,coords in zip(mesh.polygons,UV):
 for i,(u,v) in zip(p.loop_indices,coords):uv.data[i].uv=(u/128,1-v/128)
for name in set(W):
 group=obj.vertex_groups.new(name=name)
 group.add([i for i,w in enumerate(W) if w==name],1,'REPLACE')
obj.parent=rig;obj.modifiers.new('Skin','ARMATURE').object=rig
mat=b.data.materials.new(asset+' atlas');mat.use_nodes=True
nodes=mat.node_tree.nodes
tex=nodes.new('ShaderNodeTexImage');tex.image=b.data.images.load(path+'.png');tex.image.pack()
tex.interpolation='Closest';tex.location=(-500,300)
mat.node_tree.links.new(tex.outputs[0],nodes.get('Principled BSDF').inputs[0])
obj.data.materials.append(mat)
print('TRIS',sum(len(f)-2 for f in F))
s.render.fps=30
rig.animation_data_create()
def key(name,q,location=None):
 p=rig.pose.bones[name]
 basis=p.bone.matrix_local.to_quaternion()
 p.rotation_quaternion=basis.inverted()@q@basis
 p.keyframe_insert('rotation_quaternion',frame=f)
 if location is not None:
  p.location=basis.inverted()@Vector(location)*.01
  p.keyframe_insert('location',frame=f)
# Wrist coordinates, forward lean, inward tilt, roll and finger tension.
rest=(21,43,-19,28,25,8,.23)
wind=(27,39,-11,-4,36,16,.73)
contact=(13,50,-10,12,60,5,.31)
follow=(-1,48,-16,21,70,-4,.48)
cup=(14.6,37,-17,14,13,25,.15)
if maid or crasher or ring:custom["animate"](key,globals())
for action,frames in [] if maid or crasher or ring else [('Idle',60),('SlashRight',30),('SlashLeft',30),('SonicScream',33)]:
 clip=b.data.actions.new(action);clip.use_fake_user=True;rig.animation_data.action=clip
 for side,l in sides:
  active=action==('SlashLeft' if side<0 else 'SlashRight')
  if action=='Idle':poses=[(i,rest) for i in range(0,61,3)]
  elif action=='SonicScream':
   poses=[(0,rest),(4,(18,38,-14,20,30,17,.4)),(9,cup),(11,(14.5,39,-16,15,14,27,.12)),(14,cup),(17,(14.7,37,-16.5,13,13,26,.13)),(20,cup),(23,(14.7,37,-17,13,14,26,.13)),(26,cup),(33,rest)]
  elif active:poses=[(0,rest),(4,wind),(7,contact),(12,follow),(17,(13,42,-22,47,47,8,.65)),(24,(22,43,-20,29,22,9,.3)),(30,rest)]
  else:poses=[(0,rest),(4,(22,44,-19,29,31,13,.65)),(10,(28,43,-23,31,12,10,.4)),(21,rest),(30,rest)]
  for frame,(x,y,z,lean,tilt,roll,curl) in poses:
   f=frame+1
   if action=='Idle':
    t=tau*frame/60
    z+=.48*sin(t)+.12*sin(7*t)*side
    tilt+=1.2*sin(t)+.56*sin(9*t)
    curl+=.042*sin(7*t)*side
   q=ry(-side*tilt)@rx(-lean)@rz(side*roll)
   key('Wrist'+l,q,(side*(x-21),y-43,z+19))
   # Aim the rigid forearm past the lower corner of the frame.
   direction=Vector((side*(41-x),16-y,-43-z))
   key('Sleeve'+l,q.inverted()@Vector((0,0,-1)).rotation_difference(direction.normalized()))
   for j,n in enumerate(['Index','Middle','Ring','Little','Thumb']):
    jcurl=(.77 if j==4 else .94+j*.08)*curl
    # a claw: knuckles back and spread, the ends hooked over (less so round her mouth)
    # (never so far that the talons point away from you: they're what there is to see)
    hook=.35 if action=='SonicScream' and 4<=frame<=26 else .15 if active and frame in (7,12) else 1 if active and frame==4 else .3
    fan=side*(j-1.5)*(2*curl-5*hook) if j<4 else side*(-8+19*curl)
    key(n+l,ry(fan)@rx(-jcurl*42+(13*hook if j<4 else 0)))
    key(n+'Tip'+l,rx(-jcurl*57-(30 if j<4 else 16)*hook))
 rig.animation_data.action=None
for p in rig.pose.bones:p.matrix_basis.identity()
s.frame_start=1;s.frame_end=61
b.ops.export_scene.gltf(filepath=path+'.glb',export_armature_object_remove=True,
 export_animation_mode='ACTIONS',export_rest_position_armature=True,export_force_sampling=False)
rig.animation_data.action=b.data.actions['Idle'];s.frame_set(1)
arm.display_type='STICK'
b.ops.wm.save_as_mainfile(filepath=path+'.blend')
