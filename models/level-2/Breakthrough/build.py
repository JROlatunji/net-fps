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
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from layout import prints
from mathutils.geometry import delaunay_2d_cdt
sides=[(1,'.L'),(-1,'.R')]
lite='--lite' in sys.argv
def unit(x):return max(0,min(x,1))
def axis(u,i):
 a=pi*u/80
 return V((i*sin(a),-cos(a),0))
def body():
 bone('Root',(0,0,0),(0,0,12),None)
 bone('Hips',(0,0,81),(0,0,101))
 bone('Spine',(0,0,132),(0,0,153),'Hips')
 bone('Head',(0,-11,151),(0,-11,177),'Spine')
 bone('Gut',(0,0,104),(0,0,122),'Hips')
 shared={}
 # Anatomical relief is part of the continuous abdominal skin.
 for i,n in sides:
  def pivot(tag,x,y,z,parent):
   return bone(tag+n,(x*i,y,z),(x*i,y,z+6),parent)
  flap=pivot('Flap',28,-33,101,'Gut')
  mask=pivot('Mask',0,-48,102,flap)
  jaw=pivot('Jaw',0,-47,100,mask)
  brow=pivot('Brow',8,-48,112,mask)
  pivot('Escape',8,-29,99,'Gut')
  uv={};points={}
  def put(u,v,w,depth=0):
   key=(u,v)
   if key in points:return
   # Radial loft from ribcage to belt
   bulge=sin(pi*(v-21)/42)
   p=axis(u,i)*(32+11*bulge+depth)
   p.y=p.y*.94-3-7*bulge;p.z=134-(v-21)*1.45
   if u==80 or (u==0 and v in (21,63)):
    if key not in shared:shared[key]=pt(p,w)
    idx=shared[key]
   else:idx=pt(p,w)
   points[key]=idx
  def base(u,v):
   edge=unit(min(v-21,63-v)/10)
   return {'Gut':edge,'Spine' if v<42 else 'Hips':1-edge}
  step=10 if lite else 8
  for u in range(0,81,step):
   for v in [21,63]:put(u,v,base(u,v))
  for u in [40,80]:
   for v in ([35,49] if lite else [28,35,42,49,56]):put(u,v,base(u,v))
  for u,v,d,a,j,h in [
   (0,28,1,.36,0,0),(0,33,4,.78,0,0),(0,37,4,1,0,0),(0,41,9,1,0,0),
   (0,43,4,1,0,0),(0,45,6,1,0,0),(0,51,-5,1,.44,0),(0,57,6,1,1,0),(0,60,4,.86,1,0),
   (7,30,1,.45,0,0),(5,34,5,1,0,.88),(5,38,.2,1,0,.38),(8,41,4,.9,0,0),
   (4,44,4,1,0,0),(6,50,4,1,.35,0),(5,56,4,.96,.85,0),(8,59,1,.48,.7,0),
   (11,35,1,.4,0,.4),(10,47,2,.55,.3,0)] + ([] if lite else [
   (2,38,2,1,0,.25),(2,42,5,1,0,0),(9,34,4,.73,0,.7),(7,39,1,1,0,.3),
   (3,46,5,1,0,0),(4,48,-1,1,.23,0),(4,53,-1,1,.62,0),(3,56,4,1,.9,0),
   (8,45,3,.86,.1,0),(7,54,3,.89,.66,0),(3,59,5,.9,1,0),(12,41,1,.22,0,0)]):
   weights={flap:1-a,mask:a*(1-j-h),jaw:a*j,brow:a*h}
   put(u,v,{k:q for k,q in weights.items() if q>0},d)
  for m,(u,v,t,r) in enumerate(prints):
   p=axis(u,i)*40
   palm=pivot('Palm'+str(m),abs(p.x),p.y-10,134-(v-21)*1.45,'Gut')
   fingers=pivot('Digits'+str(m),abs(p.x),p.y-10,139-(v-21)*1.45,palm)
   def press(x,y,g,f):
    a=u+r*(x*cos(t)+y*sin(t));b=v+r*(x*sin(t)-y*cos(t))
    if 1<a<79 and 21<b<63:
     put(a,b,{k:q for k,q in [('Gut',1-g),(palm,g*(1-f)),(fingers,g*f)] if q>0},g*3)
   press(0,0,1,0)
   if lite:
    press(-4,6,.74,.9);press(3,8,.83,.9);press(-5,-2,.12,0);press(5,-2,.12,0);press(0,11,.24,.6)
    continue
   for x,y in [(-3,2),(3,2),(-2,-3),(2,-3)]:press(x,y,.91,0)
   for x,y in [(-6,-3),(0,-6),(6,-3),(-7,4),(7,5),(0,13),(-4,12),(5,11)]:press(x,y,.05,0)
   for k,h in enumerate([5,9,11,10,8]):
    x=k-2;press(x*2.6,h,.86,.98);press(x*1.8,h*.68,.96,.68)
    if k:press((x-.5)*2.35,h*.83,.57,.73)
  if not lite:
   for u in range(5,80,5):
    for v in range(25,62,6):
     if min(hypot(u-a,v-b) for a,b in points)>4:put(u,v,base(u,v))
  coords=list(points)
  _,_,faces,orig,_,_=delaunay_2d_cdt([V(q) for q in coords],[],[],0,.00001)
  for tri in faces:
   xy=[coords[orig[k][0]] for k in tri]
   front=sum(x for x,y in xy)<120
   face([points[k] for k in xy],[(min(79,max(1,40+i*(x if front else 80-x))),y if front else y+59) for x,y in xy])
  # Coat, torn hem and chest
  for start,rows in [(21,[(148,36,24,10,'Spine'),(160,20,17,1,'Spine')]),(63,[(68,34,30,67,'Hips'),(48,38,32,78,'Hips')])]:
   prev=[points[u,start] for u in range(0,81,step)];pv=start
   for z,r,d,v,w in rows:
    ring=[]
    for u in range(0,81,step):
     key=u,z
     if key not in shared or u not in (0,80):
      a=axis(u,i);shared[key]=pt((a.x*r,a.y*d,z+(7*((u//step)%2) if z==48 else 0)),w)
     ring.append(shared[key])
    for k in range(len(ring)-1):
     def tex(j,t):
      x=j*step
      return (min(79,max(1,40+i*(x if k*step<40 else 80-x))),t if k*step<40 else (78+t*.1 if t<30 else 122+(t-63)*.33))
     face([prev[k],prev[k+1],ring[k+1],ring[k]],[tex(k,pv),tex(k+1,pv),tex(k+1,v),tex(k,v)])
    prev=ring;pv=v
 print('BODY',count())
 cap([pt(p,'Gut') for p in [(0,-26,133),(29,-26,115),(28,-26,87),(0,-24,71),(-28,-26,87),(-29,-26,115)]],dark)
 prev=None
 for z,r,d,y,v in [(190,6,7,-13,1),(186,11,11,-14,8),(175,13,14,-15,19),(165,14,15,-16,34),(157,20,19,-11,41),(148,16,16,-10,46)]:
  ring=[pt((r*sin(j*pi/4),y-d*cos(j*pi/4),z),'Head') for j in range(-2,6)]
  if prev:join(prev,ring,lambda k:(81+k*11.3,pv,81+(k+1)*11.3,v) if k<4 else skin)
  else:cap(ring,skin)
  prev=ring;pv=v
 def loft(rows,N):
  prev=None
  for p,r,d,w,angle,tex,tear in rows:
   ring=[]
   for j in range(N):
    t=tau*(j+.5)/N;x=r*sin(t)
    ring.append(pt((p[0]+i*x*cos(radians(angle)),p[1]-d*cos(t),p[2]+x*sin(radians(angle))+tear*(j%2)),w))
   if prev:join(prev,ring,tex)
   prev=ring
  cap(prev,skin)
 for i,n in sides:
  def xyz(x,y,z):return (i*x,y,z)
  thigh=bone('Thigh'+n,xyz(20,0,74),xyz(25,-9,43),'Hips')
  calf=bone('Calf'+n,xyz(25,-9,43),xyz(22,0,10),thigh)
  foot=bone('Foot'+n,xyz(22,0,10),xyz(25,-20,4),calf)
  loft([(xyz(19,0,72),15,16,thigh,0,skin,0),(xyz(25,-9,43),11,11,calf,0,skin,0),
        (xyz(24,-3,31),10,11,calf,0,skin,0),(xyz(22,0,10),7,7,foot,0,skin,0),
        (xyz(25,-8,5),10,19,foot,0,skin,0),(xyz(25,-8,0),10,19,foot,0,skin,0)],4 if lite else 7)
  arm=bone('Arm'+n,xyz(29,0,147),xyz(49,-7,112),'Spine')
  elbow=bone('Elbow'+n,xyz(49,-7,112),xyz(50,-30,86),arm)
  hand=bone('Hand'+n,xyz(50,-30,86),xyz(42,-39,74),elbow)
  loft([(xyz(27,0,156),8,10,arm,20,cloth,0),(xyz(36,0,144),13,15,arm,24,cloth,0),
        (xyz(41,-4,126),13,14,arm,21,cloth,6),(xyz(49,-7,112),9,10,elbow,10,skin,0),
        (xyz(52,-17,103),10,11,elbow,-7,skin,0),(xyz(50,-30,86),6,6,hand,-20,skin,0),
        (xyz(46,-35,78),8,5,hand,-26,skin,0)],5 if lite else 8)
  for j in range(5):
   x=40+j*2.6;z=81-j
   p=[xyz(x,-37,z),xyz(x-3,-41,z-5),xyz(x-7,-40,z-9+abs(j-2))]
   if j==0:p=[xyz(43,-36,85),xyz(37,-39,84),xyz(34,-39,80)]
   if lite:face([pt(q,hand) for q in [p[0],xyz(x+3,-37,z),p[2]]],skin)
   else:loft([(q,r,r,hand,-32,skin,0) for q,r in zip(p,[2.2,1.9,1.2])],4)
  def e(x,y,z):return pt(xyz(x,y,z),'Escape'+n)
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
 for poly in m.polygons:
  poly.use_smooth=all(0.72 < m.vertices[j].co.z < 1.35 for j in poly.vertices)
 for n in arm.bones.keys():
  g=obj.vertex_groups.new(name=n)
  for i,w in enumerate(W):
   if n in w:g.add([i],w[n],'REPLACE')
 obj.parent=rig;obj.modifiers.new('Skin','ARMATURE').object=rig
 mat=b.data.materials.new('Quarantine • 128');mat.use_nodes=True;nt=mat.node_tree;t=nt.nodes.new('ShaderNodeTexImage');t.image=b.data.images.load(os.path.abspath(name+'.png'));t.image.pack();t.interpolation='Closest';t.location=(-580,300);bs=nt.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=.82;nt.links.new(t.outputs[0],bs.inputs[0]);obj.data.materials.append(mat)
 s.render.fps=24;s.frame_start=1;s.frame_end=145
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
 for clip,frames in [('Idle',144),('Walk',16),('Swell',30),('Burst',28)]:
  act=b.data.actions.new(clip);act.use_fake_user=True;rig.animation_data.action=act;old={}
  if clip=='Burst':act.pose_markers.new('Release').frame=7
  for f in range(frames+1):
   world={'Root':Q()};t=f/frames;angle=t*tau;wave=sin(angle)
   run=clip=='Walk';bust=clip=='Burst';idle=clip=='Idle'
   leap=run*wave;breath=sin(2*angle)*idle
   swell=ease(t) if clip=='Swell' else bust*(1-ease(f/9))
   split=bust*ease((f-2)/5);fall=bust*ease((f-7)/17)
   beat=swell*sin(4*angle)*(not bust)
   # Periodic asymmetric contractions. Stagger onset and recoil.
   def knock(c,rise,release):
    dt=(t-c+.5)%1-.5
    return ease(1-abs(dt)/(rise if dt<0 else release))
   force=.26+.57*knock(.04,.1,.14)+.8*knock(.26,.055,.17)+.46*knock(.45,.09,.095)+.91*knock(.62,.058,.2)+.55*knock(.85,.08,.12)
   strain=force if idle else .48+.21*wave if run else (.60+.55*swell+.16*beat)*(1-split)
   twitch=sin(7*angle+.5)*idle
   gape=(.45+.35*sin(5*angle+.8)+.18*twitch) if idle else .55+.35*swell
   orient('Hips',rot(-89*fall,1.5*breath+5*leap,8*leap))
   loc('Hips',(4*leap,38*fall,0))
   local('Spine',rot(7*run-10*swell+2*breath+7*fall,-7*leap+4*beat,-13*leap+2*breath))
   local('Head',rot(-17*swell+8*beat+4*breath+9*fall-7*strain,9*wave*idle+10*leap+8*swell,-7*breath+2*twitch))
   local('Gut',rot(2*leap,0,0))
   k=1+.13*swell+.025*breath+.03*beat-.1*split
   scale('Gut',(k,1+(k-1)*.6,k));loc('Gut',(0,-3*swell,2*run*cos(2*angle)))
   for i,n in sides:
    lift=run*max(0,i*cos(angle))
    local('Thigh'+n,rot(i*37*leap+lift*22+12*fall,-i*6*fall,0))
    local('Calf'+n,rot(-44*lift-12*fall))
    local('Foot'+n,rot(-i*32*leap+11*lift))
    local('Arm'+n,rot(-13*i*leap+12*swell+17*split+3*breath,-i*(13+8*swell+20*split),i*3*breath))
    local('Elbow'+n,rot(4*breath-8*swell+4*strain,0,i*(10*swell+12*split)))
    local('Hand'+n,rot(6*beat+5*twitch,6*leap,0))
    local('Flap'+n,rot(0,0,i*72*split))
    local('Mask'+n,rot(-5*strain,4*breath,5*breath))
    loc('Mask'+n,(1.6*breath,-13*strain,1.25*twitch))
    local('Jaw'+n,rot(12*gape))
    loc('Jaw'+n,(0,0,-3*gape))
    loc('Brow'+n,(0,-1.4*strain,i*twitch))
    for m,(u,v,_,_) in enumerate(prints):
     phase=(m*.19+.21*i)%1
     pulse=.19+.8*knock(phase,.053,.175)+.6*knock(phase+.31,.115,.08)+.86*knock(phase+.57,.075,.13)+.49*knock(phase+.81,.062,.09)
     push=pulse if idle else .5+.32*sin(angle+phase*tau) if run else (.45+.55*swell+.18*beat)*(1-split)
     drag=sin(5*angle+phase*tau)*(idle or run)
     normal=axis(u,i)
     local('Palm'+str(m)+n,Q(normal,radians(6*drag)))
     local('Digits'+str(m)+n,Q(normal.cross(V((0,0,1))),radians(9*(push-.45)+4*drag)))
     loc('Palm'+str(m)+n,normal*((6 if m==2 else 9)*push)+V((0,0,1.85*drag)))
     loc('Digits'+str(m)+n,normal*(1.85*drag+1.6*push)+V((0,0,1.1*drag)))
    out=bust*win(f,3,8,12,20)
    local('Escape'+n,rot(out*(-14+i*12),i*out*(7+9*wave),i*12*out))
    loc('Escape'+n,(-4*i*out,10-27*out,i*6*out))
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
create();print("TOTAL",count());animate();save();blend()
