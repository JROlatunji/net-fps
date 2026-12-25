import bpy as b,os,sys
from mathutils import Vector as V,Quaternion as Q
from math import *
def bone(n,p,q,parent='Root'):
 e=arm.edit_bones.new(n);e.head=V(p)*.01;e.tail=V(q)*.01
 if parent:e.parent=arm.edit_bones[parent]
 return n
def pt(p,w):
 P.append(tuple(V(p)*.01));W.append({w:1} if type(w)==str else w);return len(P)-1
def face(f,u):
 F.append(f)
 if type(u)==list:U.append(u);return
 x,y,X,Y=u;U.append([(x,y),(X,y),(X,Y),(x,Y)][:len(f)])
def join(a,c,u):
 for i in range(len(a)):
  j=(i+1)%len(a);face([a[i],a[j],c[j],c[i]],u(i) if callable(u) else u)
def cap(a,u):
 for i in range(1,len(a)-1):face([a[0],a[i],a[i+1]],u)
def count():return sum(len(f)-2 for f in F)
name='ControlGroup'
low='--low' in sys.argv
fur=(67,82,94,125);pink=(98,84,110,121);tail=(113,81,126,125)
tooth=(107,52,115,72);black=(96,52,103,71);steel=(118,52,125,69)
sides=[(-1,'.R'),(1,'.L')]
heads=[];limbs=[];tails=[]
def patch(points,w,tex):
 face([pt(p,w) for p in points],tex)
def spike(a,c,t,r,w,tex):
 patch([a,c,t],w,tex)
 if not low:
  patch([c,r,t],w,tex);patch([r,a,t],w,tex)
def tube(rows,N):
 prev=None
 for j,(p,r,w,tex) in enumerate(rows):
  d=(V(rows[min(len(rows)-1,j+1)][0])-V(rows[max(0,j-1)][0])).normalized()
  if not j:x=d.orthogonal().normalized()
  y=d.cross(x).normalized();x=y.cross(d).normalized()
  ring=[pt(V(p)+r*(x*cos(tau*k/N)+y*sin(tau*k/N)),w) for k in range(N)]
  if prev:join(prev,ring,tex)
  prev=ring
 if not low:cap(ring,tex)
def ear(p,x,z,w,tag=False):
 def v(a,b):return V(p)+a*V(x)+b*V(z)
 N=4 if low else 8
 ring=[(cos(tau*k/N),sin(tau*k/N)) for k in range(N)]
 for k in range(1,N-1):
  tri=[ring[0],ring[k],ring[k+1]]
  patch([v(a,b) for a,b in tri],w,[(79+a*13,64-b*14) for a,b in tri])
 if tag:
  a=[];c=[]
  for j in range(8):
   t=tau*j/8
   a.append(pt(v(.67+.49*cos(t),-.56+.45*sin(t))+V((0,-2.3,0)),w))
   c.append(pt(v(.67+.25*cos(t),-.56+.25*sin(t))+V((0,-2.3,0)),w))
  join(a,c,lambda k:steel if k%3 else black)
def body():
 bone('Root',(0,0,0),(0,0,10),None)
 hip=bone('Hips',(0,13,45),(0,13,58))
 chest=bone('Chest',(0,4,48),(0,-26,51),hip)
 skull=bone('Alpha',(0,-25,52),(0,-46,56),chest)
 jaw=bone('Jaw',(0,-36,48),(0,-55,33),skull)
 # Axial rings, mapped symmetrically over the two exposed rib panels.
 N=8 if low else 12
 prev=None
 for y,z,r,h,u,w in [(-34,47,23,24,1,chest),(-14,47,36,31,14,chest),(12,46,37,34,42,hip),(37,45,23,25,63,hip)]:
  a=[pt((r*sin(tau*k/N),y,z+h*cos(tau*k/N)),w) for k in range(N)]
  if prev:
   for k in range(N):
    l=(k+1)%N
    def v(q):return 104-27*cos(tau*q/N)
    face([prev[k],prev[l],a[l],a[k]],[(pu,v(k)),(pu,v(l)),(u,v(l)),(u,v(k))])
  prev=a;pu=u
 cap(a,fur)
 # Annular muzzle and hinged throat. UV coordinates follow the lip line.
 N=10 if low else 16
 prev=None
 for j,(r,h,z,y,U,H,Y) in enumerate([(18,21,52,-30,30,38,40),(17,22,53,-46,30,38,40),(12,14,46,-55,19,24,51),(9,11,46,-42,13,16,51)]):
  a=[];uv=[]
  for k in range(N):
   t=tau*k/N;q=cos(t)
   w=jaw if q<-.1 else skull
   a.append(pt((r*sin(t),y-3*q-(5*abs(q) if j==2 else 0),z+h*q),w))
   uv.append((32+U*sin(t),Y-H*q))
  if prev:
   for k in range(N):
    l=(k+1)%N
    face([prev[k],prev[l],a[l],a[k]],[old[k],old[l],uv[l],uv[k]])
  prev=a;old=uv
 center=pt((0,-41,46),skull)
 for k in range(N):
  l=(k+1)%N;face([a[k],a[l],center],[uv[k],uv[l],(32,51)])
 for s,n in sides:
  ear((s*16,-43,72),(s*7,2,0),(s*2,0,8),skull,s==1 or not low)
  for top in [True,False]:
   for j in range(3 if low else 5):
    t=(j+.5)*(1.22/(3 if low else 5));x=s*11.7*sin(t);z=46+(14 if top else -14)*cos(t);y=-55-(8 if top else 2)*cos(t)
    # (Dec 26: longer, and pointing out at whoever it's after: the Groom)
    h=(9.5 if j==0 else 6.6)*(1 if top else -.86)
    spike((x-2.1,y,z),(x+2.1,y,z),(x*.86,y-(6.5 if j==0 else 5),z-h),(x,y+3,z),skull if top else jaw,tooth)
 patch([(-4,-63,64),(0,-65,60),(4,-63,64),(0,-63,66)],skull,[(26,19),(32,24),(38,19),(32,17)])
 for i,n in sides:
  patch([(0,-63,66),(i*4,-63,64),(i*9,-50,64),(0,-49,72)],skull,fur)
  if not low:
   patch([(i*4,-63,64),(0,-65,60),(i*9,-58,57),(i*9,-50,64)],skull,fur)
   patch([(0,-65,60),(i*9,-58,57),(0,-62,59)],skull,black)
   for j in range(5):
    y=-23+10*j
    spike((i*6,y,72),(i*14,y+3,71),(i*9,y+9,82+3*(j%2)),(0,y+3,75),chest if j<3 else hip,fur)
 print('CORE',count())
 # Fused satellite rats. Local +Y points from the atlas ear to the nose.
 for s,n in sides:
  for j,(x,y,z,yaw,pitch,size) in enumerate([(10,-13,72,38,31,1),(24,-12,61,61,7,1),(21,-29,44,43,-4,1.1),(13,-23,30,28,-23,.84),(29,15,49,107,0,.94),(19,17,65,92,17,.92),(15,29,49,149,-8,.92),(25,14,33,78,-15,.76)]):
   if low and j>=5:continue
   p=V((s*x,y,z));q=rot(-pitch,0,s*yaw)
   def v(a,b,c):return p+q@V((a,-b,c))*size
   w=bone('Rat%02d'%j+n,p,v(0,13,0),chest if y<0 else hip)
   heads.append((w,s,j))
   prev=None
   rows=[(0,8,9,125),(9,8,9,99),(17,5,6,81),(24,2,2.4,67)] if not low else [(0,9,10,124),(21,2,2.5,66)]
   for y0,r,h,u in rows:
    a=[pt(v(r*sin(tau*k/4),y0,h*cos(tau*k/4)+.15*y0),w) for k in range(4)]
    if prev:
     for k in range(4):
      l=(k+1)%4
      def f(t):return 23-22*cos(tau*t/4)
      face([prev[k],prev[l],a[l],a[k]],[(pu,f(k)),(pu,f(l)),(u,f(l)),(u,f(k))])
    prev=a;pu=u
   cap(a,pink)
   for m in ([s] if low else [-1,1]):
    ear(v(m*5,7,7),q@V((4*m,1,0)),q@V((m,-1,4)),w,not low and j==2 and m==s)
   if not low:
    for m in [-1,1]:
     spike(v(m*2,22,2),v(m*4,19,1),v(m*3,21,-2),v(m,19,2),w,tooth)
 print('HEADS',count())
 for s,n in sides:
  for back in (0,1):
   def p(x,y,z):return (s*x,y,z)
   if back:A,B,C,D=p(23,19,42),p(32,32,20),p(34,19,5),p(37,6,1.7)
   else:A,B,C,D=p(15,-19,36),p(19,-13,21),p(15,-31,5),p(16,-42,1.7)
   u=bone(('Rear' if back else 'Fore')+n,A,B,hip if back else chest)
   l=bone('Lower'+u,B,C,u);foot=bone('Paw'+u,C,D,l);limbs.append((s,back,u,l,foot))
   rows=[(A,14 if back else 9,u,fur),(B,8 if back else 6,l,fur),(C,3.4,foot,fur),(D,2,foot,pink)]
   if not low:rows.insert(1,((V(A)+V(B))/2,14 if back else 9,u,fur))
   tube(rows,3 if low else 6)
   for j in (-1,0,1):
    a=V(D)+V((j*2,1,.5))
    spike(a+V((-1.3,1,1)),a+V((1.3,1,1)),a+V((j*2,-5,0))-V((0,0,2.2)),a+V((0,-1,-1)),foot,pink)
  for j,(x,y,z) in enumerate([(30,-20,44),(31,12,42),(25,-9,34),(23,28,40),(26,-3,61),(12,26,62)]):
   if low and j>=3:continue
   A=V((s*x,y,z));B=A+V((s*10,-3,-7));C=B+V((s*2,-7,-10))
   w=bone('Scrabble%d'%j+n,A,B,chest if y<0 else hip);limbs.append((s,j,w,None,None))
   if low:patch([A+V((0,0,4)),A-V((0,0,4)),B,C],w,pink)
   else:
    tube([(A,4,w,fur),(B,3,w,fur),(C,1.8,w,pink)],4)
    for k in [-1,0,1]:patch([C+V((k-1,0,1)),C+V((k+1,0,1)),C+V((k*2,-1,-5))],w,pink)
 print('LEGS',count())
 for j in range(5 if low else 8):
  prev=None;rows=[];parent=hip
  for k in range(5 if low else 8):
   t=k/(4 if low else 7);a=j*2.4
   p=V((cos(a)*12+sin(7*t+j)*8*t,30+67*t-3*(j%3)*t,44+sin(a)*14+sin(t*7+2*j)*8-9*t))
   w=bone('Whip%d_%d'%(j,k),p,p+V((0,6,0)),parent);parent=w
   tails.append((w,j,t));r=3.1-2.65*t
   if low:
    c=[pt(p+V((0,0,r)),w),pt(p-V((0,0,r)),w)]
    if prev:face([prev[0],c[0],c[1],prev[1]],tail)
    prev=c
   else:rows.append((p,r,w,tail))
  if not low:tube(rows,4)
 if low:
  for s,n in sides:
   for k in range(1):
    patch([(s*9,-8+k*7,75),(s*4,-5+k*7,85),(s*2,-14+k*7,75)],hip,fur)
def create():
 global arm,rig,P,W,F,U,s,arms,fingers,obj
 b.ops.wm.read_factory_settings(use_empty=True)
 s=b.context.scene;arm=b.data.armatures.new('Lab.Pouncer');rig=b.data.objects.new(name,arm);s.collection.objects.link(rig);b.context.view_layer.objects.active=rig
 b.ops.object.mode_set(mode='EDIT')
 P=[];F=[];U=[];W=[];arms=[];fingers=[]
 body()
 lo=min(p[2] for p in P);k=.9/(max(p[2] for p in P)-lo)
 def scale(p):return (V(p)-V((0,0,lo)))*k
 P[:]=[scale(p) for p in P]
 for e in arm.edit_bones:e.head=scale(e.head);e.tail=scale(e.tail)
 b.ops.object.mode_set(mode='OBJECT');arm.display_type='STICK';rig.show_in_front=True
 m=b.data.meshes.new(name+'.mesh');m.from_pydata(P,[],F);m.update()
 obj=b.data.objects.new(name+'.body',m);s.collection.objects.link(obj)
 uv=m.uv_layers.new()
 for poly,t in zip(m.polygons,U):
  for i,(x,y) in zip(poly.loop_indices,t):uv.data[i].uv=(x/128,1-y/128)
 b.context.view_layer.objects.active=obj;obj.select_set(True)
 b.ops.object.mode_set(mode='EDIT');b.ops.mesh.select_all(action='SELECT');b.ops.mesh.normals_make_consistent(inside=False);b.ops.mesh.quads_convert_to_tris();b.ops.object.mode_set(mode='OBJECT')
 for n in arm.bones.keys():
  g=obj.vertex_groups.new(name=n)
  for i,w in enumerate(W):
   if n in w:g.add([i],w[n],'REPLACE')
 obj.parent=rig;obj.modifiers.new('Skin','ARMATURE').object=rig
 mat=b.data.materials.new('Quarantine • 128');mat.use_nodes=True;nt=mat.node_tree;t=nt.nodes.new('ShaderNodeTexImage');t.image=b.data.images.load(os.path.abspath(name+'.png'));t.image.pack();t.interpolation='Closest';t.location=(-580,300);bs=nt.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=.82;nt.links.new(t.outputs[0],bs.inputs[0]);obj.data.materials.append(mat)
 s.render.fps=24;s.frame_start=1;s.frame_end=97
 rig.animation_data_create()
def save():
 b.ops.export_scene.gltf(filepath=os.path.abspath(name+'.glb'),export_armature_object_remove=True,export_animation_mode='ACTIONS',export_rest_position_armature=True,export_extras=True)
def rot(x=0,y=0,z=0):
 return Q((0,0,1),radians(z))@Q((0,1,0),radians(y))@Q((1,0,0),radians(x))
def ease(t):
 t=min(1,max(0,t));return t*t*(3-2*t)
def win(t,a,c,d,e):
 return ease((t-a)/(c-a))*(1-ease((t-d)/(e-d)))
def animate():
 def orient(n,q):
  pb=rig.pose.bones[n];B=pb.bone.matrix_local.to_quaternion()
  v=B.inverted()@world[pb.parent.name].inverted()@q@B
  if n in old and old[n].dot(v)<0:v.negate()
  old[n]=v;world[n]=q;pb.rotation_quaternion=v;pb.keyframe_insert('rotation_quaternion',frame=f+1)
 def local(n,q):orient(n,world[rig.pose.bones[n].parent.name]@q)
 def loc(n,v):
  pb=rig.pose.bones[n];pb.location=pb.bone.matrix_local.to_quaternion().inverted()@(V(v)*.01);pb.keyframe_insert('location',frame=f+1)
 def scale(n,v):
  pb=rig.pose.bones[n];pb.scale=v;pb.keyframe_insert('scale',frame=f+1)
 for clip,frames in [('Idle',96),('Gallop',10),('Leap',18),('Pin',24)]:
  act=b.data.actions.new(clip);act.use_fake_user=True;rig.animation_data.action=act;old={}
  if clip=='Leap':
   for lab,num in [('Takeoff',5),('Contact',16)]:act.pose_markers.new(lab).frame=num
  for f in range(frames+1):
   world={'Root':Q()};t=f/frames;a=t*tau
   run=clip=='Gallop';idle=clip=='Idle';pin=clip=='Pin';jump=clip=='Leap'
   stretch=jump*win(f,3,7,11,16);coil=jump*win(f,0,3,3,6)
   bite=pin*(win(t,.07,.16,.20,.36)+.82*win(t,.49,.57,.63,.91))
   hold=pin+jump*ease((f-12)/6)
   snatch=idle*(win(t,.15,.2,.21,.28)+win(t,.64,.69,.72,.86))
   roll=idle*3*sin(3*a)+run*5*sin(a)+pin*6*sin(2*a)
   orient('Hips',rot(run*7*sin(a)+coil*9-10*stretch+hold*4,roll,run*4*cos(a)))
   loc("Hips",(0,0,0))
   local('Chest',rot(2*idle*sin(4*a)+3*run*cos(a)-8*stretch+6*bite,-roll*.5,4*idle*sin(2*a)))
   local('Alpha',rot(-4-8*snatch+15*bite+5*run*sin(a)+6*hold,6*idle*sin(2*a)+9*snatch,10*idle*sin(a)+7*pin*sin(2*a)))
   # (its mouth's open all the time it's after you, or on you: only ever half shut, biting)
   local('Jaw',rot(-9-6*idle*sin(6*a)-17*snatch+run*(17+9*sin(2*a))+18*jump+8*stretch+pin*19-24*bite))
   for w,s,j in heads:
    phase=a*(2+j%3 if idle else 1)+j*2.1+s
    local(w,rot(11*sin(phase)+4*sin(phase*3)+12*hold,6*cos(phase),s*13*sin(phase*2)+s*6*stretch))
   for s,j,u,l,foot in limbs:
    if not l:
     phase=a*(5+j%3 if idle else 2)+j*2+s
     local(u,rot(31*sin(phase)-31*stretch,-s*(13+18*cos(phase)),19*sin(phase)))
     continue
    stride=sin(a+j*pi+s*.46)*run
    lift=max(0,cos(a+j*pi+s*.46))*run
    local(u,rot(40*stride+(-34 if not j else 55)*stretch+22*coil-16*hold+6*bite,-s*(24*stretch+9*hold+6*coil),0))
    local(l,rot(-31*lift-32*coil+(35 if not j else 34)*stretch+6*hold))
    local(foot,rot(-32*stride+25*lift+(13 if not j else 53)*stretch))
   for w,j,q in tails:
    phase=a*(3 if idle else 1)-6*q+j*1.8
    orient(w,rot(16*sin(phase)+8*stretch+6*hold,0,14*cos(phase+j)+8*sin(a)))
  # Floor correction is baked on Hips so the root stays stationary.
  offsets=[]
  for frame in range(1,frames+2):
   b.context.scene.frame_set(frame)
   mesh=obj.evaluated_get(b.context.evaluated_depsgraph_get()).data
   offsets.append(-min(v.co.z for v in mesh.vertices))
  for frame,dz in enumerate(offsets,1):
   if abs(dz)>.00001:
    b.context.scene.frame_set(frame);pb=rig.pose.bones['Hips']
    pb.location+=pb.bone.matrix_local.to_quaternion().inverted()@V((0,0,dz))
    pb.keyframe_insert('location',frame=frame)
  rig.animation_data.action=None
 for p in rig.pose.bones:p.matrix_basis.identity()
def blend():
 rig.animation_data.action=b.data.actions['Idle'];s.frame_set(1)
 for ar in (b.context.screen.areas if b.context.screen else []):
  if ar.type=='VIEW_3D':
   sp=ar.spaces.active;sp.overlay.show_overlays=False;sp.shading.color_type='TEXTURE'
   sp.region_3d.view_rotation=rot(87,0,8);sp.region_3d.view_location=(0,0,.43);sp.region_3d.view_distance=2.3
 b.context.view_layer.objects.active=rig;rig.select_set(True);obj.select_set(False)
 b.context.preferences.filepaths.save_version=0
 b.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'.blend'),compress=True)
create();print("TOTAL",count());animate();save();blend()
