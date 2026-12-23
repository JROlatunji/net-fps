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
def loop(p,r,d,w,n=4):
 return [pt((p[0]+r*sin((i+.5)*tau/n),p[1]-d*cos((i+.5)*tau/n),p[2]),w) for i in range(n)]
name='Breakthrough'
skin=(83,51,107,104);cloth=(112,51,125,93);dark=(83,112,105,124);gold=(113,104,125,125)
def body():
 bone('Root',(0,0,0),(0,0,15),None)
 bone('Hips',(0,0,84),(0,0,112))
 bone('Spine',(0,0,132),(0,0,161),'Hips')
 bone('Head',(0,-9,150),(0,-9,183),'Spine')
 bone('Gut',(0,0,104),(0,0,121),'Hips')
 for i,n in [(1,'.L'),(-1,'.R')]:
  bone('Flap'+n,(30*i,-30,103),(30*i,-30,120),'Gut')
  bone('Escape'+n,(8*i,-28,101),(8*i,-28,120),'Gut')
  bone('Press'+n,(0,-43,104),(0,-43,117),'Flap'+n)
  bone('Jaw'+n,(0,-42,101),(0,-42,90),'Press'+n)
 def relief(rings):
  # Replace the front panels with two sculpted halves sharing the same UV seam.
  for i,n in [(1,'.L'),(-1,'.R')]:
   uv={}
   def mark(index,u,v):
    uv[index]=(40+i*u,v)
    return index
   def sculpt(u,v,depth,strength,jaw=0):
    z=111-(v-36)*1.26
    weights={'Flap'+n:1-strength,'Press'+n:strength*(1-jaw),'Jaw'+n:strength*jaw}
    return mark(pt((i*u*1.25,-depth,z),{k:w for k,w in weights.items() if w>0}),u,v)
   outer=[mark(r[i],16,y) for r,y in zip(rings,[20,36,53,65])]
   center=[mark(rings[0][0],0,20)]
   # Forehead, bridge, nose, upper lip, hollow throat, lower lip and chin
   center += [sculpt(*row) for row in [
    (0,30,44,.64),(0,35,48,1),(0,41,52,1),(0,43,48,1),
    (0,45,49,1),(0,51,40,1,.45),(0,57,47,1,1),(0,60,43,.85,1)]]
   center.append(mark(rings[-1][0],0,65))
   cheek=[sculpt(*row) for row in [
    (8,29,41,.36),(6,34,47,.89),(6,38,44,.86),(7,41,47,.88),
    (6,44,47,.94),(7,49,46,.92,.24),(6,54,45,.86,.65),
    (4,57,46,.92,1),(7,60,39,.47,1)]]
   def strip(a,c):
    while len(a)>1 or len(c)>1:
     if len(c)==1 or (len(a)>1 and uv[a[1]][1]<uv[c[1]][1] and not (a[0]==cheek[3] and c[0]==outer[1])):
      tri=[a[0],c[0],a[1]];a=a[1:]
     else:
      tri=[a[0],c[0],c[1]];c=c[1:]
     face(tri,[uv[x] for x in tri])
   strip(center,cheek)
   strip([center[0]]+cheek[:4],outer[:2])
   strip(cheek[3:]+[center[-1]],outer[1:])
 def shell(rows,N,columns,head=False):
  last=None;rings=[]
  for j,(z,r,y,d,v,bv) in enumerate(rows):
   a={}
   for k in range(-N//2,N//2):
    w='Head' if head else ['Spine','Spine',{'Spine':.7,'Gut':.3},'Gut','Gut','Hips','Hips'][j]
    p=(r*sin(tau*k/N),y-d*cos(tau*k/N),z+(8*(k%2) if j==6 else 0))
    if not head and j in (3,4):
     if k==0:
      a[100]=pt(p,'Flap.R');w='Flap.L'
     if abs(k)==1:w={'Gut':.7,'Flap.L' if k>0 else 'Flap.R':.3}
    a[k]=pt(p,w)
   a[N//2]=a[-N//2];a.setdefault(100,a[0])
   if not head and 2<=j<=5:rings.append(a)
   if last:
    for k in range(-N//2,N//2):
     if not head and 3<=j<=5 and k in (-1,0):continue
     l=100 if k==-1 else k+1
     f=[last[k],last[l],a[l],a[k]]
     h=N//4
     if -h<=k<h:uv=(columns[k+h],pv,columns[k+h+1],v)
     elif head:uv=skin
     else:
      ix=(k-h)%N;uv=(columns[ix],pb,columns[ix+1],bv)
     face(f,uv)
   elif head:cap([a[k] for k in range(-4,4)],skin)
   last=a;pv=v;pb=bv
  if not head:relief(rings)
 shell([(162,20,0,17,1,81),(148,36,0,23,10,86),(134,33,-2,26,20,91),(111,39,-7,37,36,100),(91,40,-7,36,53,108),(70,34,0,29,65,117),(50,37,0,31,78,126)],12,[1,9,24,40,56,71,78])
 shell([(190,7,-12,8,1,0),(184,12,-13,12,9,0),(171,13,-15,14,23,0),(161,19,-12,20,36,0),(147,17,-10,19,48,0)],8,[81,92,104,116,126],True)
 cap([pt((x,y,z),'Gut') for x,y,z in [(0,-27,134),(28,-24,113),(27,-24,90),(0,-26,70),(-27,-24,90),(-28,-24,113)]],dark)
 for i,n in [(1,'.L'),(-1,'.R')]:
  def pos(x,y,z):return (i*x,y,z)
  hip=bone('Thigh'+n,pos(19,0,73),pos(23,-6,43),'Hips')
  shin=bone('Shin'+n,pos(23,-6,43),pos(22,0,9),hip)
  foot=bone('Foot'+n,pos(22,0,9),pos(24,-16,5),shin)
  a=None
  for x,y,z,r,d,w in [(19,0,73,16,16,hip),(25,-6,43,13,12,shin),(21,0,11,8,8,foot),(24,-7,5,11,20,foot),(24,-7,0,11,20,foot)]:
   c=loop(pos(x,y,z),r,d,w)
   if a:join(a,c,skin)
   a=c
  cap(a,skin)
  up=bone('Arm'+n,pos(29,0,147),pos(49,-10,115),'Spine')
  low=bone('Elbow'+n,pos(49,-10,115),pos(38,-38,92),up)
  hand=bone('Hand'+n,pos(38,-38,92),pos(24,-45,90),low)
  a=None
  for x,y,z,r,d,w,tilt in [(29,0,154,9,11,up,25),(40,-3,130,14,15,up,26),(49,-10,115,10,10,low,0),(46,-22,105,10,11,low,-35),(38,-38,92,6,6,hand,-55),(30,-44,90,8,5,hand,-82)]:
   c=[]
   for k in range(4):
    t=(k+.5)*tau/4;dx=r*sin(t)
    c.append(pt(pos(x+dx*cos(radians(tilt)),y-d*cos(t),z+dx*sin(radians(tilt))+(8*(k%2) if z==130 else 0)),w))
   if a:join(a,c,cloth if z==130 else skin)
   a=c
  cap(a,skin)
  for k in range(4):
   z=85+3.1*k
   face([pt(pos(x,y,Z),hand) for x,y,Z in [(32,-47,z),(32,-47,z+4.5),(19+2*abs(k-2),-46,z+3)]],skin)
  face([pt(pos(x,y,z),hand) for x,y,z in [(36,-43,96),(32,-46,93),(24,-45,100),(28,-44,101)]],skin)
  def e(x,y,z):return pt(pos(x,y,z),'Escape'+n)
  a=[e(4,-25,99),e(12,-25,99)];c=[e(9,-46,106),e(16,-46,106)];d=[e(8,-49,116),e(21,-49,116)]
  face(a+c[::-1],gold);face(c+d[::-1],gold)
  for k in range(4):
   x=8+k*3.25;face([e(x,-49,115),e(x+3.5,-49,115),e(5+k*6,-52,127-abs(k-1)*2)],gold)
  face([c[0],d[0],e(1,-51,115)],gold)
def create():
 global arm,rig,P,W,F,U,s,arms,fingers,obj
 b.ops.wm.read_factory_settings(use_empty=True)
 s=b.context.scene;arm=b.data.armatures.new('Lab.Bomber');rig=b.data.objects.new(name,arm);s.collection.objects.link(rig);b.context.view_layer.objects.active=rig
 b.ops.object.mode_set(mode='EDIT')
 P=[];F=[];U=[];W=[];arms=[];fingers=[]
 body()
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
 s.render.fps=24;s.frame_start=1;s.frame_end=49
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
 for clip,frames in [('Idle',48),('Walk',16),('Swell',30),('Burst',28)]:
  act=b.data.actions.new(clip);act.use_fake_user=True;rig.animation_data.action=act;old={}
  if clip=='Burst':act.pose_markers.new('Release').frame=7
  for f in range(frames+1):
   world={'Root':Q()};t=f/frames;angle=t*tau;wave=sin(angle)
   run=clip=='Walk';bust=clip=='Burst';idle=clip=='Idle'
   leap=run*wave;breath=wave*idle
   swell=ease(t) if clip=='Swell' else bust*(1-ease(f/9))
   split=bust*ease((f-2)/5);fall=bust*ease((f-7)/17)
   beat=swell*sin(4*angle)*(not bust)
   orient('Hips',rot(-89*fall,2*breath+5*leap,8*leap))
   loc('Hips',(4*leap,38*fall,0))
   local('Spine',rot(7*run-10*swell+2*breath+7*fall,-7*leap+4*beat,-13*leap))
   local('Head',rot(-17*swell+8*beat+4*breath+9*fall,6*breath+10*leap+8*swell,-9*breath))
   local('Gut',rot(2*leap,0,0))
   k=1+.18*swell+.025*breath+.03*beat-.12*split
   scale('Gut',(k,1+(k-1)*.6,k));loc('Gut',(0,-3*swell,2*run*cos(2*angle)))
   for i,n in [(1,'.L'),(-1,'.R')]:
    lift=run*max(0,i*cos(angle))
    local('Thigh'+n,rot(i*37*leap+lift*22+12*fall,-i*6*fall,0))
    local('Shin'+n,rot(-44*lift-12*fall))
    local('Foot'+n,rot(-i*32*leap+11*lift))
    local('Arm'+n,rot(-12*i*leap+14*swell+19*split,-i*(8*swell+28*split),i*5*breath))
    local('Elbow'+n,rot(3*breath-6*swell,0,i*(12*swell+12*split)))
    local('Hand'+n,rot(6*beat,6*leap,0))
    local('Flap'+n,rot(0,0,i*76*split))
    # Both sides stay locked together until the flaps peel apart.
    pressure=(.04+.32*win(t,.12,.34,.39,.64)+.12*win(t,.64,.76,.78,.92))
    if run:pressure=.13+.09*sin(2*angle)
    if clip=='Swell':pressure=.04+.55*win(f,1,8,9,15)+.96*ease((f-12)/16)
    if bust:pressure=1-ease((f-1)/5)
    local('Press'+n,rot(-6*pressure))
    loc('Press'+n,(0,-14*pressure,1.5*pressure))
    local('Jaw'+n,rot(7*pressure))
    loc('Jaw'+n,(0,0,-2.5*pressure))
    out=bust*win(f,3,8,12,20)
    local('Escape'+n,rot(out*(-14+i*12),i*out*(7+9*wave),i*12*out))
    loc('Escape'+n,(i*out*(-4),10-23*out,i*6*out))
    scale('Escape'+n,(.06+out,)*3)
  # Floor correction is baked on Hips so the root stays stationary.
  offsets=[]
  for frame in range(1,frames+2):
   s.frame_set(frame)
   mesh=obj.evaluated_get(b.context.evaluated_depsgraph_get()).data
   offsets.append(-min(v.co.z for v in mesh.vertices))
  for frame,dz in enumerate(offsets,1):
   if abs(dz)>.00001:
    s.frame_set(frame);pb=rig.pose.bones['Hips']
    pb.location+=pb.bone.matrix_local.to_quaternion().inverted()@V((0,0,dz))
    pb.keyframe_insert('location',frame=frame)
  rig.animation_data.action=None
 for p in rig.pose.bones:p.matrix_basis.identity()
def blend():
 rig.animation_data.action=b.data.actions['Idle'];s.frame_set(1)
 for ar in b.context.screen.areas:
  if ar.type=='VIEW_3D':
   sp=ar.spaces.active;sp.overlay.show_overlays=False;sp.shading.color_type='TEXTURE'
   sp.region_3d.view_rotation=rot(87,0,8);sp.region_3d.view_location=(0,0,1.1);sp.region_3d.view_distance=3.65
 b.context.view_layer.objects.active=rig;rig.select_set(True);obj.select_set(False)
 b.context.preferences.filepaths.save_version=0
 b.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'.blend'),compress=True)
create();print("TOTAL",count());assert count()==448;animate();save();blend()
