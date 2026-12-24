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
name='PeerReview'
low='--low' in sys.argv
lit=set()
skin=(80,78,109,83);iron=(66,112,125,126);lining=(65,79,78,110);shadow=(28,88,33,94)
sides=[(-1,'.R'),(1,'.L')]
def pivot(n,p,parent):return bone(n,p,V(p)+V((0,0,6)),parent)
def patch(points,w,tex,litEye=False):
 if litEye:lit.add(len(F))
 face([pt(q,w) for q in points],tex)
def loop(p,rx,ry,w,N,a=0):
 return [pt(V(p)+rot(0,0,a)@V((rx*sin(tau*j/N),-ry*cos(tau*j/N),0)),w) for j in range(N)]
def body():
 bone('Root',(0,0,0),(0,0,14),None)
 hip=pivot('Hips',(0,0,106),'Root');back=pivot('Spine',(0,0,125),hip)
 neck=pivot('Column',(0,0,189),back)
 for i,n in sides:pivot('Hem'+n,(i*15,0,75),hip)
 # Pleated robe and pointed yoke
 N=12 if low else 32
 prev=None
 rows=[(191,13,12,1),(174,32,17,11),(134,27,16,33),(76,30,20,60),(16,36,25,86),(0,43,32,95)]
 for j,(z,x,y,v) in enumerate(rows):
  ring=[]
  for k in range(N):
   t=tau*k/N;s=sin(t);c=cos(t)
   fold=(1 if k%2 else -1)*[0,.5,1,1.5,2,3][j]
   h=z-(14*max(0,c)**6 if j==0 else 0)+(2*(k%2) if j==5 else 0)
   if j==1:h+=8*abs(s)**4
   n='.L' if s>0 else '.R'
   w=back if j<2 else ({hip:.42,back:.58} if j==2 else (hip if j==3 else 'Hem'+n))
   ring.append(pt(((x+fold)*s,-(y+fold)*c,h),w))
  if prev:
   for k in range(N):
    l=(k+1)%N
    u=1+62*((k+N//4)%(N//2))/(N//2)
    face([prev[k],prev[l],ring[l],ring[k]],(u,pv,u+124/N,v))
  prev=ring;pv=v
 cap(prev,shadow)
 print('ROBE',count())
 # The face is a continuous column. Repeat the eye field front and back.
 N=8 if low else 24
 prev=None
 for j,(z,r,v) in enumerate([(251,6,1),(247,11,6),(235,13,21),(203,11.7,59),(179,10,76)]):
  ring=loop((0,0,z),r,r,neck,N) if j!=4 else [pt((10*sin(tau*l/N),-11*cos(tau*l/N),191-14*max(0,cos(tau*l/N))**6),neck) for l in range(N)]
  if prev:
   for k in range(N):
    l=(k+1)%N
    u=64+64*((k+N//4)%(N//2))/(N//2)
    lit.add(len(F));face([prev[k],prev[l],ring[l],ring[k]],(u,pv,u+128/N,v))
  else:
   for k in range(1,N-1):
    lit.add(len(F));face([ring[0],ring[k],ring[k+1]],[(96+15*sin(tau*j/N),94-14*cos(tau*j/N)) for j in [0,k,k+1]])
  prev=ring;pv=v
 # The raised lids use the same UV islands as the eyes under them.
 if not low:
  for row in range(6):
   v=6+row*10
   z=247-(v-6)*.8 if v<=21 else 235-(v-21)*32/38
   r=11+(v-6)*2/15 if v<=21 else 13-(v-21)*2/38
   for k in range(8):
    t=pi*((5+6*(row%2))/64-.5)+tau*k/8
    center=pt(((r+1.05)*sin(t),-(r+1.05)*cos(t),z),neck)
    ring=[];uv=[]
    for l in range(8):
     a=tau*l/8;T=t+.26*cos(a);R=r-.22
     ring.append(pt((R*sin(T),-R*cos(T),z+3.3*sin(a)),neck))
     uv.append((96+13*cos(a),94-10*sin(a)))
    for l in range(8):
     lit.add(len(F));face([center,ring[l-1],ring[l]],[(96,94),uv[l-1],uv[l]])
 print('HEAD',count())
 # Tilted iron circlet with nail heads and projecting points
 halo=pivot('Halo',(0,0,251),neck)
 def crown(t,r,h):return V((0,0,253))+rot(19,0,-7)@V((r*sin(t),-r*cos(t),h))
 N=12 if low else 32
 rings=[]
 for r,h in ([(21,-1.4),(22,1.4)] if low else [(20,-1),(22,-1),(22,1),(20,1),(20,-1)]):
  ring=[pt(crown(tau*k/N,r,h),halo) for k in range(N)]
  if rings:join(rings[-1],ring,iron)
  rings.append(ring)
 for j in range(8):
  t=tau*j/8
  a=crown(t-.082,21,0);b0=crown(t+.082,21,0);c=crown(t,21,2.6);end=crown(t,31,1)
  patch([a,c,end],halo,iron);patch([c,b0,end],halo,iron)
  if not low:
   patch([a,b0,end],halo,iron)
   patch([a,b0,crown(t,13,0)],halo,iron)
 print('HALO',count())
 for i,n in sides:
  arm=pivot('Upper'+n,(i*26,0,176),back);elbow=pivot('Elbow'+n,(i*35,0,135),arm)
  hand=pivot('Hand'+n,(i*42,-5,101),elbow)
  cloth=pivot('Silk'+n,(i*40,3,109),elbow)
  N=5 if low else 12
  prev=None
  for x,y,z,r,w in [(25,0,181,6,arm),(29,0,169,11,arm),(36,0,135,9,elbow),(42,-4,102,11,elbow)]:
   ring=loop((i*x,y,z),r,r,w,N)
   if prev:join(prev,ring,lambda k:(1+(k%3)*20,97,20+(k%3)*20,126))
   prev=ring
  cap(ring,shadow)
  # Dark, eye-lined hanging sleeve folds
  for edge in [-1,1]:
   patch([(i*31,edge*3,105),(i*43,edge*4,104),(i*38,edge*6,79),(i*32,edge*4,87)],cloth,lining,True)
  N=4 if low else 10
  a=loop((i*42,-5,104),4,4,hand,N)
  c=loop((i*43,-7,85),7.5,5,hand,N)
  for k in range(N):
   j=(k+1)%N;u=81+30*((k+N//4)%(N//2))/(N//2)
   lit.add(len(F));face([a[k],a[j],c[j],c[k]],(u,80,u+60/N,109))
  cap(c,skin)
  for j in range(5):
   thumb=j==4
   x=43+(j-1.5)*2.9 if not thumb else 39
   z=86 if not thumb else 94
   start=V((i*x,-7,z));mid=V((i*(x+(j-1)*.55),-9,78)) if not thumb else V((i*34,-9,89))
   end=V((i*(x-.8),-13,69+abs(j-1)*2)) if not thumb else V((i*33,-12,84))
   kn=pivot('Digit%d'%j+n,start,hand);tip=pivot('Tip%d'%j+n,mid,kn)
   if low:
    r=V((1.35,0,0));q=V((1,0,0))
    a=[pt(start-r,kn),pt(start+r,kn),pt(mid+q,tip),pt(mid-q,tip)]
    face(a,skin)
    if thumb:face([a[3],a[2],pt(end,tip)],skin)
    else:face([a[3],a[2],pt(end+q*.65,tip),pt(end-q*.65,tip)],skin)
   else:
    a=loop(start,1.75,1.75,kn,5);c=loop(mid,1.35,1.35,tip,5);d=loop(end,.7,.7,tip,5)
    join(a,c,skin);join(c,d,skin);cap(d,skin)
def create():
 global size,arm,rig,P,W,F,U,s,arms,fingers,obj
 b.ops.wm.read_factory_settings(use_empty=True)
 s=b.context.scene;arm=b.data.armatures.new('Lab.Stalker');rig=b.data.objects.new(name,arm);s.collection.objects.link(rig);b.context.view_layer.objects.active=rig
 b.ops.object.mode_set(mode='EDIT')
 P=[];F=[];U=[];W=[];arms=[];fingers=[]
 body()
 lo=min(p[2] for p in P);k=2.6/(max(p[2] for p in P)-lo)
 size=k
 def scale(p):return (V(p)-V((0,0,lo)))*k
 P[:]=[scale(p) for p in P]
 for e in arm.edit_bones:e.head=scale(e.head);e.tail=scale(e.tail)
 b.ops.object.mode_set(mode='OBJECT');arm.display_type='STICK';rig.show_in_front=True
 m=b.data.meshes.new(name+'.mesh');m.from_pydata(P,[],F);m.update()
 obj=b.data.objects.new(name+'.body',m);s.collection.objects.link(obj)
 uv=m.uv_layers.new()
 # Separate the emissive faces before Blender triangulates.
 for j in lit:m.polygons[j].use_smooth=True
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
 glow=mat.copy();glow.name="Watchers";tree=glow.node_tree;shader=tree.nodes.get("Principled BSDF");tree.links.new(next(t for t in tree.nodes if t.type=="TEX_IMAGE").outputs[0],shader.inputs["Emission Color"]);shader.inputs["Emission Strength"].default_value=.19;obj.data.materials.append(glow)
 for p in m.polygons:
  if p.use_smooth:p.material_index=1;p.use_smooth=False
 s.render.fps=24;s.frame_start=1;s.frame_end=49
 rig.animation_data_create()
def save():
 b.ops.export_scene.gltf(filepath=os.path.abspath(name+'.glb'),export_armature_object_remove=True,export_animation_mode='ACTIONS',export_rest_position_armature=True,export_extras=True,export_optimize_animation_size=False)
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
 for clip,frames in [('Idle',48),('Walk',16),('Grab',38)]:
  act=b.data.actions.new(clip);act.use_fake_user=True;rig.animation_data.action=act;old={}
  if clip=='Grab':
   for lab,num in [('Reach',8),('Contact',14),('Hold',19),('Release',28)]:act.pose_markers.new(lab).frame=num
  for f in range(frames+1):
   world={'Root':Q()};a=tau*f/frames
   walk=clip=='Walk';grab=clip=='Grab'
   grabLean=grab*win(f,4,13,25,37)
   surge=grab*win(f,7,12,15,22)
   close=grab*win(f,12,18,26,34)
   orient('Hips',rot(0,0,walk*2*sin(a)))
   local('Spine',rot(5*walk+9*grabLean+4*surge,0,grab*5*win(f,1,9,10,18)))
   local('Column',rot(-4*walk-6*grabLean,-6*close,0))
   local('Halo',rot())
   for i,n in sides:
    loc('Hem'+n,(0,size*(walk*(11+4*i*sin(a)) + 6*grabLean),0))
    t=f-(3 if i>0 else 0)
    reach=grab*win(t,1,12,24,35)
    wind=grab*win(t,0,5,5,11)
    local('Upper'+n,rot(-77*reach+13*wind+walk*(12+4*i*sin(a)),-i*(7*wind+8*reach),-i*(10*reach+10*close)))
    local('Elbow'+n,rot(-18*reach-13*wind+walk*3*i*sin(a),0,0))
    orient('Hand'+n,rot(-148*reach+17*close-10*wind+walk*10,i*(9+6*reach),-i*10*reach)@rot(0,0,i*18*reach))
    orient('Silk'+n,rot(15*walk+8*grabLean+3*walk*sin(2*a),0,0))
    for j in range(5):
     local('Digit%d'%j+n,rot(3*reach-(42 if j!=4 else 18)*close,i*(j-1.5)*(-9*reach+5*close),0))
     local('Tip%d'%j+n,rot(-54*close+10*reach))
  rig.animation_data.action=None
 for p in rig.pose.bones:p.matrix_basis.identity()
def blend():
 rig.animation_data.action=b.data.actions['Idle'];s.frame_set(1)
 for ar in b.context.screen.areas:
  if ar.type=='VIEW_3D':
   sp=ar.spaces.active;sp.overlay.show_overlays=False;sp.shading.color_type='TEXTURE'
   sp.region_3d.view_rotation=rot(87,0,8);sp.region_3d.view_location=(0,0,1.3);sp.region_3d.view_distance=4.45
 b.context.view_layer.objects.active=rig;rig.select_set(True);obj.select_set(False)
 b.context.preferences.filepaths.save_version=0
 b.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'.blend'),compress=True)
create();print("TOTAL",count());animate();save();blend()
