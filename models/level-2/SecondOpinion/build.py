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
name='SecondOpinion'
low='--low' in sys.argv
metal=(1,65,19,125);dark=(21,65,31,125);ivory=(33,67,47,125)
cloth=(51,82,69,125);mask=(73,81,92,103);silk=(73,106,91,125)
green=(97,27,126,43);spark=(112,116,126,126)
lit=set();legs=[];armspec=[]
def light():lit.add(len(F)-1)
def pivot(n,p,parent):
 return bone(n,p,V(p)+V((0,0,5)),parent)
def patch(p,w,tex,glow=False):
 face([pt(a,w) for a in p],tex)
 if glow:light()
def panel(x,y,z,r,h,w,tex,glow=False):
 patch([(x-r,y,z+h),(x+r,y,z+h),(x+r,y,z-h),(x-r,y,z-h)],w,tex,glow)
def rod(p,q,r,w,tex=metal,end=None,N=4,seal=False,glow=False):
 p,q=V(p),V(q);d=(q-p).normalized()
 x=V((0,-1,0)) if abs(d.y)<.94 else V((0,0,1))
 y=d.cross(x).normalized();x=y.cross(d)
 rings=[]
 for a,radius in [(p,r),(q,r if end is None else end)]:
  rings.append([pt(a+radius*(x*cos((j+.5)*tau/N)+y*sin((j+.5)*tau/N)),w) for j in range(N)])
 if glow:lit.update(range(len(F),len(F)+N))
 join(*rings,tex)
 if seal or not low:
  for ring in rings:cap(ring,tex)
def wheel(p,r,w,tex=(111,62,15),N=6,angle=0,glow=False,teeth=False):
 a=[];uv=[]
 for j in range(N):
  t=tau*j/N;f=1 if not teeth or j%2==0 else .79
  x=f*sin(t);z=f*cos(t)
  a.append(pt(V(p)+V((x*cos(angle),x*sin(angle),z))*r,w))
  uv.append((tex[0]+tex[2]*x,tex[1]-tex[2]*z))
 if teeth:
  c=pt(p,w)
  for j in range(N):
   k=(j+1)%N;face([a[j],a[k],c],[uv[j],uv[k],tex[:2]])
 else:
  for j in range(1,N-1):
   face([a[0],a[j],a[j+1]],[uv[0],uv[j],uv[j+1]])
   if glow:light()
def joint(p,r,w):
 if not low:rod(V(p)+V((0,-r*.8,0)),V(p)+V((0,r*.8,0)),r,w,dark,N=8)
 wheel(V(p)+V((0,-r*.85,0)),r,w,N=6 if low else 10)
def wire(path,w,r=1.3,tex=dark):
 for a,c in zip(path,path[1:]):
  if low:patch([V(a)+V((r,0,0)),V(c)+V((r,0,0)),V(c)-V((r,0,0)),V(a)-V((r,0,0))],w,tex)
  else:rod(a,c,r,w,tex,N=3)
def body():
 bone('Root',(0,0,0),(0,0,10),None)
 hip=pivot('Hips',(0,0,94),'Root')
 trunk=pivot('Cabinet',(0,0,111),hip)
 head=pivot('Lamp',(0,-8,243),trunk)
 bulb=pivot('Bulb',(0,-17.6,243),head)
 hatch=pivot('Shutter',(0,-27,180),trunk)
 core=pivot('Core',(0,-26,148),trunk)
 # Bevelled enamel case and carriage.
 prev=None
 for z,x,y,w in [(112,27,19,trunk),(118,34,25,trunk),(182,34,25,trunk),(200,24,18,trunk)]:
  ring=[pt(p,w) for p in [(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]]
  if prev:join(ring,prev,lambda j:(.6,.6,48,60) if j==0 and z==182 else ivory)
  else:cap(ring,ivory)
  prev=ring
 cap(prev,ivory)
 rod((0,0,102),(0,0,115),20,hip,dark,N=6)
 rod((0,0,81),(0,0,103),19,hip,ivory,26,N=6,seal=True)
 patch([(-15,-20,199),(15,-20,199),(15,-27,184),(-15,-27,184)],trunk,(96,1,127,24))
 wheel((0,-25.7,146),16,core,(24,34,11),10,glow=True)
 panel(0,-27,153,28,27,hatch,(51,47,93,78))
 if not low:
  for i in [-1,1]:
   rod((i*28,-27,126),(i*28,-27,179),2,hatch,dark)
   rod((i*28,-26,117),(i*28,-26,181),2.1,trunk,metal)
  for j in range(5):rod((-27,-28,130+j*10),(27,-28,130+j*10),1,hatch,metal)
  for j in range(5):rod((-18,25.5,169-j*4),(18,25.5,169-j*4),1.6,trunk,dark)
  wire([(25,18,170),(42,29,152),(45,32,118),(36,34,109),(25,25,119)],trunk,2)
 rod((0,0,199),(0,-8,244),7,trunk)
 rod((0,-16,243),(0,-1,243),26,head,metal,21,N=10 if low else 16,seal=True)
 wheel((0,-17,243),25,head,(72,22,22),12 if low else 20,glow=True)
 wheel((0,-17.6,243),6,bulb,(102,120,4),8,glow=True)
 for s in (-1,1):
  patch([(0,-11,213),(s*17,-10,222),(s*20,-12,213),(0,-13,210)],trunk,silk)
  patch([(s*3,-12,214),(s*7,-11,214),(s*17,-20,202),(s*10,-21,203)],trunk,silk)
 rod((0,-2,209),(0,-3,215),9,trunk,silk,N=4)
 print('TORSO',count())
 for s in (-1,1):
  for e in (-1,1):
   n=('Front' if e<0 else 'Rear')+('.L' if s>0 else '.R')
   p=V((s*15,e*12,94));a=V((s*34,e*32,71));b0=V((s*69,e*55,96));foot=V((s*82,e*78,0))
   thigh=pivot('Knee'+n,a,hip);shin=pivot('Shin'+n,b0,thigh)
   legs.append((s,e,a,b0,foot,thigh,shin))
   rod(p,a,8,hip,metal,6);rod(a,b0,7,thigh,metal,9)
   ankle=foot.lerp(b0,.24)
   rod(b0,ankle,9,shin,metal,5);rod(ankle,foot,5,shin,metal,0.6)
   for q,r,w in [(a,6,thigh),(b0,8,shin),(ankle,5,shin)]:joint(q,r,w)
   if not low:
    joint(p,8,hip);wire([a,a.lerp(b0,.4)-V((0,0,10)),a.lerp(b0,.75)-V((0,0,8)),b0],thigh)
 print('LEGS',count())
 for tag,s,high in [('Saw',-1,True),('Inject',1,True),('Clamp',-1,False),('Blades',1,False)]:
  p=V((s*32,0,183 if high else 161))
  a=V((s*(68 if high else 78),-3,211 if high else 143))
  c=V((s*(61 if high else 99),-15,251 if high else 103))
  u=pivot(tag+'Arm',p,trunk);v=pivot(tag+'Elbow',a,u);w=pivot(tag+'Wrist',c,v)
  armspec.append((tag,s,high,p,a,c,u,v,w))
  rod(p,a,7,u,metal,5);rod(a,c,6,v,metal,5)
  for pos,r,l in [(p,9,u),(a,6,v),(c,5,w)]:joint(pos,r,l)
  if high:wire([p,p.lerp(a,.55)-V((0,0,15)),a],u)
  if tag=='Saw':
   h=c+V((4,-6,23));disc=pivot('Rotor',h,w)
   rod(c,h,5,w);wheel(h,22,disc,(112,97,15),32 if low else 50,teeth=True)
   joint(h,5,w)
  if tag=='Inject':
   d=V((-.61,-.42,.67)).normalized()
   def syringe(a,b,r,tex=metal,end=None,glow=False):rod(c+a*d,c+b*d,r,w,tex,end,4 if low else 9,True,glow)
   syringe(-25,-10,2);syringe(-26,-23,6);syringe(-12,3,8)
   syringe(3,23,7,green,6,True);syringe(23,27,4,metal,2);syringe(27,48,1.3,metal,.15)
  if tag=='Clamp':
   for i in (-1,1):
    finger=pivot('Forceps'+str(i),c,w)
    k=c+V((12*i,-3,-18));tip=c+V((8*i,-6,-30))
    rod(c,k,3.7,finger);rod(k,tip,3,finger,metal,1.3)
    if not low:
     q=c+V((-7*i,0,10))
     rod(c,q,2,finger)
     for j in range(8):
      def at(l):return q+V((4*cos(l*pi/4),0,5*sin(l*pi/4)))
      rod(at(j),at(j+1),1,finger,N=3)
   drape=pivot('Drape',p.lerp(a,.55),u)
   for j in range(3):
    x=-50-6*j
    patch([(x,-12,159-j*3),(x-6,-12,156-j*3),(x-7,-16,110+(j%2)*9),(x,-17,118-j*3)],drape,cloth)
  if tag=='Blades':
   rod(c,c+V((0,-4,-12)),5,w,metal,9)
   for i in range(-2,3):
    base=c+V((3*i,-4,-10));mid=base+V((4*i,-3,-12));tip=mid+V((4*i,-2,-14+abs(i)))
    kn=pivot('Scalpel'+str(i),base,w)
    if low:patch([base+V((-1,0,0)),base+V((1,0,0)),mid+V((2,0,0)),mid-V((2,0,0))],kn,dark)
    else:rod(base,mid,1.8,kn,dark)
    patch([mid-V((2,0,0)),mid+V((2,0,0)),tip],kn,metal)
   hook=p.lerp(a,.6);strap=pivot('Mask',hook,u)
   wire([hook+V((-6,-9,-15)),hook+V((1,0,4)),hook+V((6,-9,-15))],strap,.7,silk)
   panel(hook.x,-10,128,7,9,strap,mask)
 strap=pivot("Strap",(29,-6,115),trunk)
 patch([(27,-6,115),(33,-6,115),(42,-10,96),(37,-10,96)],strap,dark)
 patch([(37,-10,96),(42,-10,96),(34,-12,84)],strap,dark)
 for side in (-1,1):
  p=V((side*49,-8,193));w=pivot("Arc"+str(side),p,"SawArm" if side<0 else "InjectArm")
  for j in range(5):
   t=tau*j/5;d=V((cos(t),0,sin(t)));v=V((-sin(t),0,cos(t)))
   patch([p-v,p+v,p+d*(7+j)],w,spark,True)
 print('TOOLS',count())
def create():
 global size,arm,rig,P,W,F,U,s,arms,fingers,obj
 b.ops.wm.read_factory_settings(use_empty=True)
 s=b.context.scene;arm=b.data.armatures.new('Lab.Surgeon');rig=b.data.objects.new(name,arm);s.collection.objects.link(rig);b.context.view_layer.objects.active=rig
 b.ops.object.mode_set(mode='EDIT')
 P=[];F=[];U=[];W=[];arms=[];fingers=[]
 body()
 lo=min(p[2] for p in P);k=3/(max(p[2] for p in P)-lo)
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
 glow=mat.copy();glow.name="Arc light";tree=glow.node_tree;shader=tree.nodes.get("Principled BSDF");tree.links.new(next(t for t in tree.nodes if t.type=="TEX_IMAGE").outputs[0],shader.inputs["Emission Color"]);shader.inputs["Emission Strength"].default_value=.85;obj.data.materials.append(glow)
 for p in m.polygons:
  if p.use_smooth:p.material_index=1;p.use_smooth=False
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
 for clip,frames in [('Idle',96),('Walk',12),('Operate',30),('Open',48),('Slam',36),('Death',48)]:
  act=b.data.actions.new(clip);act.use_fake_user=True;rig.animation_data.action=act;old={}
  if clip=='Slam':act.pose_markers.new('Contact').frame=18
  if clip=='Operate':act.pose_markers.new('Exposed').frame=26
  for f in range(frames+1):
   world={'Root':Q()};t=f/frames;a=t*tau
   walk=clip=='Walk';idle=clip=='Idle';opened=clip=='Open';op=clip=='Operate';slam=clip=='Slam';dead=clip=='Death'
   show=opened+op*ease((f-5)/20)
   prime=slam*win(f,0,9,10,16)
   impact=slam*win(f,10,17,20,35)
   fall=dead*ease((f-6)/28)
   shock=dead*sin(6*a)*(1-t)
   twitch=idle*(win(t,.13,.16,.22,.33)-win(t,.65,.69,.71,.76))
   slide=V((walk*5*sin(a),0,-walk*(4+3*cos(2*a))-6*show-13*impact-55*fall))
   orient('Hips',rot());loc('Hips',slide*size)
   local('Cabinet',rot(10*show-8*prime+11*impact+22*fall+4*shock,3*walk*sin(a)+15*fall,6*twitch+4*walk*sin(a)+4*opened*sin(a)))
   local('Lamp',rot(6+15*show+10*impact+33*fall+4*sin(3*a),10*twitch+13*shock,17*idle*sin(a)+6*sin(2*a)))
   local('Shutter',rot(-5-103*show-35*fall))
   loc('Shutter',(0,-5*show*size,0))
   flash=1-.94*(win(t,.12,.14,.16,.18)+win(t,.19,.21,.23,.24))
   scale('Bulb',(max(.01,flash*(1-fall)),)*3)
   scale('Core',((1+.09*sin(4*a))*(1-.98*fall),)*3)
   local('Strap',rot(12*sin(3*a)+14*impact,8*cos(2*a)))
   for side in (-1,1):
    flash=win(t,.16,.18,.19,.23) if side<0 else win(t,.67,.69,.71,.74)
    scale('Arc'+str(side),(max(.001,flash*(1-fall)),)*3)
   # Two-link mechanical legs track the ground while opposing pairs step.
   for side,e,A,B,F0,u,v in legs:
    phase=a+(pi if side*e<0 else 0)
    target=F0+V((side*32*fall,e*21*fall+-walk*34*sin(phase),walk*21*max(0,cos(phase))**2))
    d=target-A-slide;L=d.length;d.normalize()
    r=(B-A).length;h=(F0-B).length
    pole=V((side,e,1));pole=(pole-d*pole.dot(d)).normalized()
    along=(L*L+r*r-h*h)/(2*L)
    mid=d*along+pole*sqrt(max(0,r*r-along*along))
    orient(u,(B-A).rotation_difference(mid))
    orient(v,(F0-B).rotation_difference(d*L-mid))
   for j,(tag,side,high,p,bend,c,u,v,w) in enumerate(armspec):
    shake=sin(a*(j+2)+j)*3+sin(7*a+.7*j)*twitch*7
    reach=show*(.76 if high else .94)+impact*(1 if high else .77)
    local(u,rot(shake+reach*(50 if high else -43)-prime*13,side*(fall*33-prime*23+impact*22),-side*(reach*(29 if high else 23)+walk*6*sin(a))))
    orient(v,world['Cabinet']@rot((shake*1.4+reach*(133 if high else -62)+fall*(144 if high else -78)),side*(13*prime+10*shock),-side*reach*22))
    orient(w,world['Cabinet']@rot(reach*(142 if high else -51)+fall*(137 if high else -56)+shake,side*shake,side*(18+7*sin(2*a+j)-(4 if tag=='Saw' else 65)*reach)))
   orient('Rotor',rot(12*show+22*impact,0,-15+13*show)@rot(0,360*(8 if idle else 4)*(t if not dead else 2*t-t*t),0))
   local('Drape',rot(9*sin(2*a)+24*impact,7*sin(a)))
   local('Mask',rot(14*sin(a)-15*impact,6*sin(3*a)))
   for side in (-1,1):local('Forceps'+str(side),rot(0,side*(10+8*sin(3*a)+5*impact)))
   for k in range(-2,3):local('Scalpel'+str(k),rot(0,k*(6*sin(2*a)-6*prime)))
  if dead:
   for frame in range(1,frames+2):
    s.frame_set(frame)
    mesh=obj.evaluated_get(b.context.evaluated_depsgraph_get()).data
    dz=-min(v.co.z for v in mesh.vertices)
    if dz>0:
     pb=rig.pose.bones["Hips"];pb.location+=pb.bone.matrix_local.to_quaternion().inverted()@V((0,0,dz));pb.keyframe_insert("location",frame=frame)
  rig.animation_data.action=None
 for p in rig.pose.bones:p.matrix_basis.identity()
def blend():
 rig.animation_data.action=b.data.actions['Idle'];s.frame_set(1)
 for ar in b.context.screen.areas:
  if ar.type=='VIEW_3D':
   sp=ar.spaces.active;sp.overlay.show_overlays=False;sp.shading.color_type='TEXTURE'
   sp.region_3d.view_rotation=rot(87,0,8);sp.region_3d.view_location=(0,0,1.5);sp.region_3d.view_distance=5.3
 b.context.view_layer.objects.active=rig;rig.select_set(True);obj.select_set(False)
 b.context.preferences.filepaths.save_version=0
 b.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'.blend'),compress=True)
create();print("TOTAL",count());animate();save();blend()
