import bpy as b,os,sys
from mathutils import Vector as V,Quaternion as Q
from math import *
names=['Intern','TopHat','Veil','BowTie','Flowers','PartyHat','Balloons']
skin=(99,6,124,74);cloth=(67,4,93,73);shadow=(35,112,59,125);gear=(66,82,125,125)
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
def body():
 bone('Root',(0,0,0),(0,0,15),None)
 bone('Hips',(0,0,93),(0,0,115));bone('Spine',(0,0,115),(0,-4,154),'Hips')
 bone('Head',(0,-4,154),(0,-15,189),'Spine')
 bone('Eye',(0,-23,177),(0,-31,177),'Head')
 # fitted coat shoulders, waist, hips
 for i,(z,r,d,y,w,v) in enumerate([(156,10,8,-6,'Spine',1),(146,25,13,-3,'Spine',10),(114,17,10,0,{'Spine':.4,'Hips':.6},41),(94,21,12,0,'Hips',53)]):
  ring=[pt((r*x,y+d*dy,z),w) for x,dy in [(-1,-.55),(0,-1),(1,-.55),(.87,.73),(0,1),(-.87,.73)]]
  if i:
   join(last,ring,lambda k:(2+30*k,prev,32+30*k,v) if k<2 else (67,prev*.68,93,v*.68))
  else:cap(ring,cloth)
  last=ring;prev=v
 for a,suf in [(1,'.L'),(-1,'.R')]:
  # slit hem. lateral corner is weighted to the stride
  T=bone('Thigh'+suf,(a*10,0,94),(a*17,6,51),'Hips')
  S=bone('Shin'+suf,(a*17,6,51),(a*18,0,9),T)
  D=bone('Foot'+suf,(a*18,0,9),(a*18,-16,4),S)
  j=1 if a>0 else -1
  ids=[last[(1+j*i)%6] for i in range(4)]
  low=[pt((a*x,y,z),{T:.84,'Hips':.16}) for x,y,z in [(5,-13,63),(29,-8,65),(26,12,62),(4,14,62)]]
  for k in range(3):face([ids[k],ids[k+1],low[k+1],low[k]],(32,53,32+30*a,78) if k==0 else (67,44,93,61))
  # calf taper and long bare feet
  for k,(x,y,z,r,d,w) in enumerate([(11,0,84,9,9,T),(17,6,51,7,7,{T:.5,S:.5}),(17,6,37,7.4,8,S),(18,0,9,4.8,5,{S:.5,D:.5}),(18,-6,1,7,14,D)]):
   row=loop((a*x,y,z),r,d,w)
   if k==3:row=[pt((a*18+x,y,z),w) for x,y,z in [(4,-5,8),(4,4,10),(-4,4,10),(-4,-5,8)]]
   if k==4:
    row=[pt((18*a+dx,y,z),D) for dx,y,z in [(5.6,-19,.1),(4.6,5,0),(-4.6,5,0),(-5.6,-19,.1)]]
   if k:join(old,row,skin)
   old=row
  cap(row,skin)
  # skull petals. atlas carries the fine teeth and staple rows
  jaw=bone('Petal'+suf,(a*4,-13,156),(a*11,-14,195),'Head')
  for k,(z,x,y,r,d,v) in enumerate([(149,3,-14,5,11,126),(177,10,-16,9.5,15,103),(192,11,-14,7.5,13,89),(200,9,-13,3,8,81)]):
   row=[pt((a*((x+r*u) if v0<.45 else (max(0,z-189)*.46 if u<0 else x*.78)),y+v0*d,z+top-(max(0,z-188)*.7 if v0>.45 else 0)),jaw if v0<.45 or (u<0 and z>189) else "Head") for u,v0,top in [(-.45,-.96,0),(.46,-.87,0),(1,.04,0),(.02,1.12,0),(-1,.48,0)]]
   if k:
    ends=[10,26,30,27,1,10]
    join(old,row,lambda j:(ends[j],prev,ends[j+1],v) if j in [0,1,4] else (25,prev,30,v))
   old=row;prev=v
  cap(row,(17,83,30,103))
 # central throat recess and wet eye
 h='Head'
 outline=[pt((x,y,z),h) for x,y,z in [(-8,-23,157),(0,-25,151),(8,-23,157),(13,-22,185),(0,-18,188),(-13,-22,185)]]
 cap(outline,shadow)
 eye=[pt((8.1*cos(i*pi/4),-27,177+8.1*sin(i*pi/4)),'Eye') for i in range(8)]
 c=pt((0,-31,177),'Eye')
 for i in range(8):
  face([eye[i],eye[(i+1)%8],c],[(46+13*cos(j*pi/4),94-13*sin(j*pi/4)) for j in [i,i+1]]+[(46,94)])
 print('BODY',count())
 for a,suf in [(1,'.L'),(-1,'.R')]:
  for j,(x,y,z,ex,ey,ez,wx,wy,wz) in enumerate([(18,-4,145,40,-11,128,55,-31,119),(17,4,127,43,8,108,61,1,86),(16,1,111,30,0,92,39,-12,68)]):
   pre=['High','Middle','Low'][j];p=V((a*x,y,z));q=V((a*ex,ey,ez));r=V((a*wx,wy,wz))
   u=bone(pre+'Arm'+suf,p,q,'Spine' if j<2 else 'Hips')
   fore=bone(pre+'Fore'+suf,q,r,u)
   wrist=bone(pre+'Hand'+suf,r,r+V((a*2,0,-10)),fore)
   arms.append((a,j,p,q,r,u,fore,wrist))
   for k,(mid,width,w) in enumerate([(p,8.6 if not j else 5.3,{u:.45,arm.edit_bones[u].parent.name:.55}),(q,6 if not j else 4.2,{u:.5,fore:.5}),(r,3.6,{fore:.32,wrist:.68}),(r+V((a*2,-1,-10)),6.9,wrist)]):
    row=[pt(mid+V((a*dx*width,dy*width,dx*width*(.58 if k<2 else .13))),w) for dx,dy in [(-1,-.45),(1,-.45),(0,1)]]
    if k:join(old,row,(68,35,93,78) if k==1 and j==0 else (100,15,122,57) if k==2 else skin)
    old=row
   for finger in range(6):
    f=finger-2.5
    base=r+V((a*(2+f*2.18),-3.86,-9.4+f*.28))
    bend=base+V((a*f*1.4,-1.6,-6.5+abs(f)*.6))
    tip=bend+V((-a*f*.6,-3,-5.4+abs(f)*.72))
    if finger==0:base.z+=2;base.x+=a*.35;bend.z+=6;tip.z+=6
    key=bone(pre+'Digit'+str(finger)+suf,base,bend,wrist)
    fingers.append((key,j,a,finger))
    edge=V((1.12,.32,0))
    left=pt(base-edge,wrist);right=pt(base+edge,wrist);end=pt(tip,key)
    if index==6 or finger in (0,1,5):
     m=pt(bend+edge*a,key)
     face([left,right,m,end],skin)
    else:
     m=pt(bend+edge*.78,key);n=pt(bend-edge*.78,key)
     face([left,right,m,n],skin);face([n,m,end],skin)
 print('HANDS',count())
def accessory():
 if index==0:return
 h='Head'
 if index==1:
  # crooked stovepipe and brim
  cap(loop((0,-14,197),26,24,h,10),gear)
  a=loop((0,-14,196),17,17,h,6);c=loop((-4,-13,232),20,19,h,6)
  join(c,a,gear);cap(c,gear)
 if index==2:
  rows=[]
  for i,(z,w,y,depth,bind) in enumerate([(201,13,-15,13,h),(158,32,6,17,{'Head':.35,'Spine':.65}),(50,46,24,15,'Veil')]):
   row=[]
   for k in range(7):
    a=(k-3)*pi/6
    row.append(pt((w*sin(a),y+depth*cos(a)+3*(k%2),z+5*(k%2)-abs(k-3)*1.4),bind))
   if rows:joinveil=rows[-1]
   if rows:
    for k in range(6):face([joinveil[k],joinveil[k+1],row[k+1],row[k]],(66+9.8*k,82+18*(i-1),75.8+9.8*k,82+18*i))
   rows.append(row)
 if index==3:
  w='Spine'
  for a in (-1,1):
   def wing(u,y,r):return [pt((a*u,y+v,z+142+a*u*.12),w) for v,z in [(-3,-r),(-3,r),(3,r),(3,-r)]]
   l=wing(3,-21,4);r=wing(25,-19,12);join(l,r,lambda j:(84,84,124,123) if j%2 else (84,87,124,121));cap(r,gear)
  for a in [-1,1]:
   face([pt((x,-26+abs(x)*.5,z),w) for x,z in [(0,136),(6*a,137),(6*a,147),(0,148)]],(66,82,79,95))
 if index==4:
  for i in range(12):
   t=i*tau/12
   row=[pt((20*sin(t)+dx*cos(t),-14-18*cos(t)+dx*sin(t),196+dz+2*sin(t*3)),h) for dx,dz in [(-9,8),(9,8),(9,-8),(-9,-8)]]
   face(row,gear)
 if index==5:
  rim=loop((0,-14,194),18,18,h,12);tip=pt((-13,-14,235),h)
  for j in range(12):face([rim[j],rim[(j+1)%12],tip],[(67,125),(89,125),(77,81)])
  cap(rim,gear)
  face([pt((x,y,z),h) for x,y,z in [(-11,-14,234),(-13,-14,237),(-15,-14,234),(-13,-14,232)]],gear)
 if index==6:
  # A level bunch follows the wrist, independent of its roll.
  wx,wy,wz=55,-31,119
  for i,(dx,dy,z) in enumerate([(8,-2,231),(32,2,229),(54,0,232),(17,4,251),(45,-4,250),(31,0,269)]):
   x=wx+dx;y=wy+dy
   w='Balloons'
   for t in (0,pi/3,2*pi/3):
    row=[pt((x+u*cos(t),y+u*sin(t),z+dz),w) for u,dz in [(-16,19),(16,19),(16,-19),(-16,-19)]]
    face(row,(65,81,127,126))
   face([pt((wx+v,wy,wz),'HighHand.L') for v in [-.55,.55]]+[pt((x+v,y,z-18),w) for v in [0]],(80,90,92,102))
def create():
 global arm,rig,P,W,F,U,s,arms,fingers,obj
 b.ops.wm.read_factory_settings(use_empty=True)
 s=b.context.scene;arm=b.data.armatures.new('Lab.Horde');rig=b.data.objects.new(name,arm);s.collection.objects.link(rig);b.context.view_layer.objects.active=rig
 b.ops.object.mode_set(mode='EDIT')
 P=[];F=[];U=[];W=[];arms=[];fingers=[]
 body()
 bone('Veil',(0,16,158),(0,25,65),'Spine')
 bone('Balloons',(55,-31,119),(55,-31,241),'HighHand.L')
 accessory();print('TOTAL',count(),len(arm.edit_bones))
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
 mat=b.data.materials.new('Quarantine • 128');mat.use_nodes=True;nt=mat.node_tree;t=nt.nodes.new('ShaderNodeTexImage');t.image=b.data.images.load(os.path.abspath('Textures/'+name+'.png'));t.image.pack();t.interpolation='Closest';t.location=(-580,300);bs=nt.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=.82;nt.links.new(t.outputs[0],bs.inputs[0]);obj.data.materials.append(mat)
 if index in (4,6):
  mat.surface_render_method='DITHERED'
  nt.links.new(t.outputs[1],bs.inputs['Alpha'])
 s.render.fps=24;s.frame_start=1;s.frame_end=49
 rig.animation_data_create()
def save():
 b.ops.export_scene.gltf(filepath=os.path.abspath('GLB/'+name+'.glb'),export_armature_object_remove=True,export_animation_mode='ACTIONS',export_rest_position_armature=True,export_extras=True)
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
 for clip,frames in [('Idle',48),('Walk',26),('Run',12),('Grab',24),('Hit',12),('Death',36)]:
  act=b.data.actions.new(clip);act.use_fake_user=True;rig.animation_data.action=act;old={}
  if clip=='Grab':
   for n,k in [('Reach',7),('Contact',12),('Release',17)]:act.pose_markers.new(n).frame=k
  for f in range(frames+1):
   world={'Root':Q()};t=f/frames;angle=t*tau;wave=sin(angle)
   walk=clip=='Walk';run=clip=='Run';dying=clip=='Death';pace=walk+run
   hit=sin(pi*t)*(1-t)*1.7*(clip=='Hit');fall=ease((f-4)/21)*dying
   wind=win(f,0,6,6,11)*(clip=='Grab');grab=win(f,6,11,15,24)*(clip=='Grab')
   hip=rot(-6*run+10*hit-84*fall,3*wave*pace,5*wave*pace)
   shift=V((2.7*wave*pace,6*wind-13*grab+5*hit, -5-5*run+2.2*sin(2*angle)*pace+wave*(clip=='Idle')-5*grab-76*fall))
   orient('Hips',hip);loc('Hips',shift)
   local('Spine',rot(7+2*wave+3*run-13*wind+12*grab-19*hit-13*fall,2*wave-12*hit,-9*wave*pace+6*wind))
   local('Head',rot(-5+3*sin(angle*2)+12*wind-12*grab-11*hit+21*fall,4*wave+9*hit,2*wave-5*wind))
   for a,suf in [(1,'.L'),(-1,'.R')]:
    local('Petal'+suf,rot(0,a*(2+2*sin(2*angle)+13*grab-4*wind+6*hit+8*fall),0))
    phase=(t+.5*(a>0))%1
    # Solve each backward knee against a planted contact and raised return arc.
    stance=.42 if run else .57
    travel=(5.5 if run else 1.2)*100*(frames/24)*stance
    u=(phase-stance)/(1-stance)
    swing=sin(max(0,u)*pi)**2
    travel*=phase/stance-.5 if phase<=stance else .5-ease(u)
    start=V((0,0,93))+shift+hip@V((10*a,0,1))
    target=V((18*a,(travel+1)*pace+6*a*(1-pace),9+swing*(23*run+11*walk)))
    delta=target-start;d=min(85,delta.length);direction=delta.normalized()
    r1=V((7,6,-43)).length;r2=V((1,-6,-42)).length
    h=(d*d+r1*r1-r2*r2)/(2*d)
    bend=V((a*.12,1,0));bend=(bend-direction*bend.dot(direction)).normalized()
    knee=start+direction*h+bend*sqrt(max(0,r1*r1-h*h))
    qt=V((a*7,6,-43)).rotation_difference(knee-start)
    qs=V((a,-6,-42)).rotation_difference(start+direction*d-knee)
    orient('Thigh'+suf,qt.slerp(rot(-79,a*13,0),fall))
    orient('Shin'+suf,qs.slerp(rot(-88,a*6,0),fall))
    orient('Foot'+suf,rot(18*swing-70*fall,0,5*a))
   orient('Eye',rot(4*sin(angle*2),0,9*sin(angle)))
   local('Veil',rot(7+4*wave+7*run+6*grab-26*fall,0,4*wave))
   for a,j,p,q,r,u,fore,wrist in arms:
    phase=angle+a*.9+j*1.19
    wag=a*wave*pace*(1 if j!=1 else -1)*(18+12*run)
    for k,n in enumerate([u,fore,wrist]):
     push=win(f,5+j*.85+k*.38,10+j*.57,15+j*.3,23.99)*(clip=='Grab')
     start=rot(-9+wag+6*sin(phase)-wind*28+hit*20, a*(-3 if j==0 else 0),a*(1-3*k+4*cos(phase)))
     v=[q-p,r-q,V((a*2,0,-10))][k]
     target=V((a*([.18,.65,.26][j] if k==0 else [-.12,.15,-.22][j]),-1,[.16,.035,-.19][j]-.08*k))
     if k==2:target=V((a*.12,-.68,-.93))
     end=v.rotation_difference(target)
     death=rot(-65,a*(12-j*8),a*(j-1)*20)
     orient(n,start.slerp(end,push).slerp(death,fall))
   for key,j,a,k in fingers:
    phase=(j*2.7+k*1.7+a*.7)
    curl=9*sin((3+k%3)*angle+phase)+20*win(f,10,14,16,22)*(clip=='Grab')-15*wind
    local(key,rot(-curl,a*(k-2.5)*sin(angle*2+phase)*3+8*fall,0))
   orient('Balloons',rot(3*wave,5+4*sin(angle)-6*grab,0))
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
 b.ops.wm.save_as_mainfile(filepath=os.path.abspath('Blender/'+name+'.blend'),compress=True)
for index,name in enumerate(names):
 if '--' in sys.argv and name not in sys.argv[sys.argv.index('--')+1:]:continue
 create()
 assert count()==(396 if index==0 else 420)
 animate()
 save()
 blend()
