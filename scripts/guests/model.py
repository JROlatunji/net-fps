import bpy as b,os
from math import *
from mathutils import Vector,Quaternion
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
import sys
I=int(sys.argv[-1])
title=['MaidOfHonour','FlowerGirl','RingBearer','Bartender','ExGirlfriend'][I]
path=os.path.abspath('additions/'+title)
dress=I in [0,1,4]
arm=b.data.armatures.new(title);rig=b.data.objects.new(title,arm);s.collection.objects.link(rig);b.context.view_layer.objects.active=rig
b.ops.object.mode_set(mode='EDIT')
def bone(name,a,z,parent=None):
 e=arm.edit_bones.new(name);e.head=Vector(a)*.01;e.tail=Vector(z)*.01
 if parent:e.parent=arm.edit_bones[parent]
bone('Root',(0,0,0),(0,0,16));bone('Hips',(0,0,93),(0,0,111),'Root');bone('Spine',(0,0,111),(0,0,145),'Hips');bone('Neck',(0,0,145),(0,0,159),'Spine');bone('Head',(0,0,159),(0,0,182),'Neck')
for a,l in [(1,'.L'),(-1,'.R')]:
 for names,pts,p in [(['Thigh','Shin','Foot'],[(9,0,94),(12,-3,51),(14,0,9),(15,-17,5)],'Hips'),(['UpperArm','Forearm','Hand'],[(21,0,144),(36,-1,122),(52,-5,103),(58,-7,94)],'Spine')]:
  for n,t,u in zip(names,pts,pts[1:]):
   bone(n+l,(a*t[0],*t[1:]),(a*u[0],*u[1:]),p);p=n+l


b.ops.object.mode_set(mode='OBJECT');arm.display_type='STICK';rig.show_in_front=True
V=[];F=[];UV=[];W=[]
def vert(p,w):
 V.append(tuple(i*.01 for i in p));W.append({w:1} if isinstance(w,str) else w);return len(V)-1
def face(f,uv):
 F.append(f);UV.append(uv)
def loft(rows,U,T,caps='bt'):
 n=len(rows[0])
 for j,(A,B) in enumerate(zip(rows,rows[1:])):
  for i in range(n):
   k=(i+1)%n;x,y=U[i] if isinstance(U[i],tuple) else U[i:i+2];u,v=T[j:j+2]
   face([A[i],A[k],B[k],B[i]],[(x,u),(y,u),(y,v),(x,v)])
 for j,c in [(0,'b'),(-1,'t')]:
  if c in caps:
   x=U[0][0]+2 if isinstance(U[0],tuple) else U[1];y=T[j]
   face(rows[j],[(x+1.3*cos(i*tau/n),y+1.3*sin(i*tau/n)) for i in range(n)])
def sq(x,y,z,r,h,w,a=1):
 return [vert((a*(x+r*i),y+h*j,z),w) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
def ring(z,x,h,y,n,w,ang):
 return [vert((x*sin(ang+i*tau/n),y-h*cos(ang+i*tau/n),z),w) for i in range(n)]
skin=(99,123);hair=(50,91);cloth=(2,61);pants=(65,93);cream=(66,91);trim=(99,125)
def shape(rows,u,v,caps='bt'):
 loft(rows,[u]*(len(rows[0])),v,caps)
def oval(x,y,z,r,h,H,w,u=hair,v=(40,20,4),n=5):
 if n<=5:
  mid=[vert((x+r*sin(i*tau/n),y+h*cos(i*tau/n),z),w) for i in range(n)]
  for a in [-1,1]:
   end=vert((x,y,z+a*H),w)
   for i in range(n):face([mid[i],mid[(i+1)%n],end],[(u[0],v[1]),(u[1],v[1]),(sum(u)/2,v[0 if a<0 else 2])])
  return
 shape([[vert((x+r*k*sin(i*tau/n),y+h*k*cos(i*tau/n),z+j*H),w) for i in range(n)] for j,k in [(-1,.45),(0,1),(1,.55)]],u,v)
def patch(points,w,x,y,X,Y):
 face([vert(p,w) for p in points],[(x,y),(X,y),(X,Y),(x,Y)])
# One continuous fitted dress. Each row gives the height, half-width,
# centre front depth, back depth, spine influence and atlas row.
def fitted_dress():
 waist={0:12.2,1:12.6,4:11.9}[I]
 hem={0:39,1:40,4:55}[I]
 # Keep the cloth clear of the thighs. The back falls from the seat
 # into the skirt, whereas the front hangs from the lower abdomen.
 rows=[]
 for z,width,front,back,spine,v in [
  (hem,30,24,24,0,126),(82,22.6,15,18.6,0,98),(87,22.1,13.4,19.6,0,95),
  (91,21.5,12,19.8,0,93),(96,20,11.5,18.3,0,91),(100,18.7,11.1,15.1,0,89),
  (110,waist+.6,9.6,9.5,.12,84),(115,waist,9.6,9.4,.45,80),
  (124,14.7,11.9,10.4,.88,72),(128,16.9,16.1,11,1,68),
  (134,18.6,18,11.4,1,63),(137,18.6,16.95,11.6,1,60),(140,18.4,14.1,11.7,1,58),
  (146,20,9.7,10.1,1,52),(152,9,7,7,1,49)]:
  row=[]
  for k in range(12):
   a=(k-3)*pi/6
   x,c=sin(a),cos(a)
   j=abs(k-3)
   y=-(front if c>0 else back)*c
   # Shape the fabric over the rib cage and blend it into the armhole.
   if j==1:
    y-={124:.65,128:2.85,134:3.55,137:3.1,140:2.05,146:.45}.get(z,0)
   if j==2:
    y+={128:.65,134:1.1,137:.8,140:.45}.get(z,0)
   if j in (5,7) and z in (82,87,91,96,100):
    y+={82:.95,87:1.65,91:2.1,96:1.8,100:1.2}[z]
   w={'Hips':1-spine,'Spine':spine}
   h=z
   if z==hem or z==82:
    side='Thigh.L' if x>0 else 'Thigh.R'
    weight=(.96 if z==hem else .38)*min(1,abs(x)*2.1)
    w={side:weight,'Hips':1-weight}
    if j in (2,4) and z==hem:
     y-=5
    if z==hem:
     p=1+.05*(-1)**k
     x*=p;y*=p
     h+=(3 if k%2 else 0)+(8 if I==4 and k==5 else 0)
   if z==146:h-=abs(x)
   if z==152:h-=2.5*abs(x)
   row.append(vert((width*x,y,h),w))
  rows.append((row,v))
 # Map the back separately so the front wrap and neckline never repeat.
 for (a,v),(b,t) in zip(rows,rows[1:]):
  for k in range(12):
   q=(k+1)%12
   u=1.5+10*(k%6)
   v0,t0=v,t
   if k>=6 and v<=80:
    # Unadorned woven panel behind the shoulders.
    if v<=63:
     u=99+4*(k%6)
     face([a[k],a[q],b[q],b[k]],[(u,114),(u+4,114),(u+4,91),(u,91)])
     continue
    v0,t0=({80:120,72:109,68:101}[v],{72:109,68:101,63:94}[t])
   face([a[k],a[q],b[q],b[k]],[(u,v0),(u+10,v0),(u+10,t0),(u,t0)])
 face(rows[-1][0],[(110+6*cos(i*pi/6),106+6*sin(i*pi/6)) for i in range(12)])
 # Fabric straps over the shoulder line, attached to the spine.
 for side in [-1,1]:
  span=2.45 if I==1 else 1.12
  strap=[]
  for x,y,z in [(11.8,-14.5,136),(12.8,-11.3,141),(13,-7.9,146),(13,0,149.4),(13,7.8,146),(12,10,134)]:
   strap.append([vert((side*(x+d*span),y,z),'Spine') for d in (-1,1)])
  for a,b in zip(strap,strap[1:]):
   face([*a,*reversed(b)],[(8,86),(13,86),(13,92),(8,92)])
 # Sash knot and tails follow the waist and rest against the skirt.
 for a in (-1,1):
  patch([(5,-9.6,112),(9,-9.6,112),(8+4*a,-12.9+2*a,87),(5+4*a,-13.4+1.6*a,86)],'Hips',5,79,22,91)
  patch([(6,-10,113),(6+6*a,-10.7,116),(6+7*a,-10.8,108),(6,-10,110)],'Hips',6,81,19,90)

if dress:
 fitted_dress()
else:
 layers=[(95,17,11,'Hips'),(113,19,10,'Hips'),(132,23,14,'Spine'),(146,25,12,'Spine'),(152,11,8,'Spine')]
 loft([ring(z,r,h,0,8,w,-3*pi/8) for z,r,h,w in layers],[(1,20),(20,44),(44,62)]+[(1,8)]*5,[94,82,65,52,49])
shape([sq(0,0,z,5,5,w) for z,w in [(147,'Neck'),(163,'Head')]],skin,[113,90],'')
if I==3:
 n=8
 rows=[]
 for j,(z,r,h) in enumerate([(59,22,18),(88,21,14),(101,21,14)]):
  row=[]
  for k in range(n):
   a=(k-.5)*tau/n;x=sin(a);p=1+.05*(-1)**k if not j else 1
   boneName='Thigh.L' if x>0 else 'Thigh.R';blend=.69*min(1,abs(x)*2) if j==0 else 0
   row.append(vert((x*r*p,-h*cos(a)*p,z+((3 if k%2 else 0)+(8 if I==4 and k==2 else 0) if not j else 0)),{boneName:blend,'Hips':1-blend}))
  rows.append(row)
 loft(rows,[(2+15*(i%4),17+15*(i%4)) for i in range(n)],[126,96,85],'')
 for a in [-1,1]:
  patch([(6,-12,112),(11,-12,112),(10+10*a,-16,86),(5+9*a,-16,85)],'Hips',5,79,22,91)
  patch([(8,-14,112),(8+8*a,-15,116),(8+10*a,-15,107),(8,-14,109)],'Hips',6,81,19,90)
for a,l in [(1,'.L'),(-1,'.R')]:
 th,sh,ft,up,fo,ha=[n+l for n in ['Thigh','Shin','Foot','UpperArm','Forearm','Hand']]
 def limb(data,u,v,caps=''):
  shape([sq(x,y,z,r,h,w,a) for x,y,z,r,h,w in data],u,v,caps)
 if dress:
  # Follow the shin axis through a narrow ankle, calf belly and knee.
  # Use the plain skin swatch, keeping all pleating on the dress.
  def contour(x,y,z,r,d,w):
   return [vert((a*(x+r*sin(k*pi/4)),y-d*cos(k*pi/4),z),w) for k in range(8)]
  ankle={ft:.45,sh:.55}
  leg=[(14,0,8,2.95,3.65,ankle),(13.8,0,14,2.65,3.1,sh),
       (13.4,.1,24,3.4,4.2,sh),(13,-.15,34,4.65,5.35,sh),
       (12.5,-1.45,41,4.5,4.95,sh),(12.1,-2.65,48,3.85,4.25,{sh:.8,th:.2}),
       (12,-3,51,4.15,4.5,{sh:.5,th:.5}),(11.6,-2,57,4.65,5,th),
       (10.8,-1,69,6.25,6.8,th)]
  shape([contour(*q) for q in leg],skin,[115,113,110,105,102,99,97,94,90],'')
  barefoot=I==4 and a<0
  # Round the toe box and join the shoe to the same blended ankle.
  shoe=[]
  for z,r,d,y in [(0,4.6,11.25,-6.1),(3.3,4.5,11.15,-6.1),(5,3.85,7,-2.65)]:
   shoe.append([vert((a*(14+(r+.55*cos(t))*sin(t)+.8*cos(t)),y-d*cos(t),z),ft)
                for t in [k*pi/4 for k in range(8)]])
  shoe.append(contour(*leg[0]))
  shape(shoe,skin if barefoot else (103,106) if I==4 else cream,
        [115,114,112,110] if barefoot else [73,71,68,65],'b')
  if not barefoot:
   shape([contour(14,0,z,3.15,3.85,ankle) for z in (9,10.3)],trim,[70,65],'')
 else:
  limb([(15,-6,0,5,12,ft),(15,-6,5,5,12,ft),(14,0,9,4,5,ft)],skin if I==2 else pants,[118,107,97],'bt')
  leg=[(14,0,7,4,5,sh),(14,0,33,5.3,6,sh),(12,-3,51,5.5,6,{sh:.5,th:.5}),(9,0,96,8,9,th)]
  limb(leg[:3] if I==2 else leg,skin if I==2 else pants,[124,110,102,88])
  if I==2:limb([(12,-2,39,7,8,sh),(12,-3,52,7,8,{th:.5,sh:.5}),(9,0,98,9,10,th)],pants,[125,101,85],'b')
 def arms(data,u,v):
  shape([[vert((a*(x+dx*r),y+dy*r,z+dx*r*.5),w) for dx,dy in [(-1,-1),(1,-1),(1,1),(-1,1)]] for x,y,z,r,w in data],u,v,'b')
 elbow=(36,-1,122,6.6,{up:.5,fo:.5})
 if dress:
  # Elliptical sections along the arm, sharing elbow and wrist vertices.
  sections=[
   (17,0,147.5,3.4,3.8,{up:.18,'Spine':.82}),
   (21,0,141,5.3,5.2,{up:.8,'Spine':.2}),
   (27,-.4,134,4.5,4.6,up),
   (36,-1,122,3.45,3.6,{up:.5,fo:.5}),
   (40,-2,117,3.85,3.8,fo),
   (52,-5,103,2.65,2.3,{fo:.55,ha:.45}),
   (55,-6,98,3.2,2,ha),
   (57,-8,93,2.25,1.3,ha)]
  def section(x,y,z,r,d,w):
   return [vert((a*(x+r*cos(t)*.86),y+d*sin(t),z+r*cos(t)*.51),w)
           for t in [k*pi/3 for k in range(6)]]
  shape([section(*q) for q in sections],skin,[89,92,95,99,101,108,112,116])
  oval(52.5*a,-7.7,98,1.55,1.5,3.4,ha,skin,[110,104,99],4)
  if I==4:
   # Four splayed, hooked nails on each hand, with a chipped bright edge.
   for finger,length in enumerate([6,7.5,7,5.5]):
    offset=finger-1.5
    def claw_point(t,dx,dy):
     spread=offset*(1.36+1.35*t)+dx
     return vert((a*(56.4+spread*.87+2.6*t),-7.7+dy-3*t*t,
                  94.6+spread*.49-length*t),ha)
    base=[claw_point(0,x,y) for x,y in [(-.78,-.64),(.78,-.64),(0,.85)]]
    bend=[claw_point(.58,x,y) for x,y in [(-.6,-.48),(.6,-.48),(0,.64)]]
    tip=claw_point(1,0,0)
    for j in range(3):
     k=(j+1)%3
     v=11 if j==0 else 3
     face([base[j],base[k],bend[k],bend[j]],[(123,v),(126,v),(126,v+4),(123,v+4)])
     face([bend[j],bend[k],tip],[(123,v),(126,v),(125,v+4)])
   shape([section(21,0,141,5.65,5.5,up),section(22.3,0,139,5.55,5.4,up)],cloth,[101,97],'')
 else:
  arms([(18,0,145,7.5,{up:.52,'Spine':.48}),elbow],cream,[51,77])
  arms([elbow,(52,-5,103,4.8,fo)],cream if I==2 else skin,[74,50] if I==2 else [90,119])
  limb([(52,-5,104,3.6,4,ha),(56,-7,97,4.3,4.1,ha),(57,-8,93,3,3.3,ha)],skin,[89,99,115],'t')
 if I==3:arms([(34,-1,125,8,up),(37,-1,121,8,up)],cream,[51,78])
 if I==0 and a==1:oval(52,-9,103,4,3,3,ha,cloth,[100,85,98],4)

# sculpted face and hair
rows=[ring(z,r,h,y,8,'Head',-3*pi/8) for z,r,h,y in [(157,6.2 if dress else 7.3,5,-4.4),(162,9.25,9.5,-1.5),(170,10.6,11,0),(177,9.8,10,0)]]
loft(rows,[(1,17),(17,31),(31,47)]+[(102,119)]*5,[46,36,18,3],'b')
shape([rows[-1],ring(181,10.7,11.6,1,8,'Head',-3*pi/8),ring(185,6,7,1,8,'Head',-3*pi/8)],hair,[44,22,4],'t')
oval(0,7,170,11,7,13,'Head',n=6)
for a in [-1,1]:
 oval(8*a,-4,175,4,5,7,'Head',n=6)
 if I in [0,1]:
  oval(9*a,6,158,6,8,19,'Neck',n=6)
  oval(11*a,5,146,5,6,9,'Spine')
 if I==2:
  face([vert((x*a,y,z),'Head') for x,y,z in [(8,-3,164),(15,0,173),(9,-3,171)]],[(100,110),(119,115),(107,99)])
  oval(6*a,-7,179,5,5,5,'Head',n=4)
 if I==4:oval(9*a,-6,168,1.5,2,10,'Head',n=4)
if I==4:oval(0,13,173,8,7,7,'Head')
if I==1:
 for j in range(9):
  a=j*tau/9;oval(11*sin(a),-11*cos(a),178+sin(a)*2,2.4,2.5,2.4,'Head',cream if j%2 else cloth,[66,60,54] if j%2 else [101,90,80],3)
if I==2:
 patch([(19,-1,97),(24,-1,100),(35,-2,61),(31,-2,58)],'Hips',66,87,79,122)
 # Open gold band, suspension loop and chain share the torso skin and atlas.
 def gold_quad(points,tone):
  v=3+tone*7
  face(points,[(123,v),(126,v),(126,v+4),(123,v+4)])
 def band(count,radius,thickness,place):
  rows=[]
  for i in range(count):
   a=tau*i/count
   rows.append([vert(place((radius+dr)*sin(a),depth,(radius+dr)*cos(a)),'Spine')
                for dr,depth in [(0,-thickness),(thickness,0),(0,thickness),(-thickness,0)]])
  for i,A in enumerate(rows):
   B=rows[(i+1)%count]
   shine=cos(tau*(i+.5)/count+.68)
   for j in range(4):
    k=(j+1)%4
    tone=[4 if shine>.85 else 3 if shine>0 else 2,1,0,3 if shine<-.45 else 2][j]
    gold_quad([A[j],B[j],B[k],A[k]],tone)
 band(16,5.15,1.27,lambda x,y,z:(x,-15.25+y,126+z))
 band(8,1.85,.68,lambda x,y,z:(y,-15.15+x,132.65+z))
 for side in (-1,1):
  chain=[]
  for x,y,z in [(0,-15.35,134.2),(7.4,-13.25,140),(9,-11.7,146),(7,-6,151),(6,0,151)]:
   chain.append([vert((side*(x+dx),y+dy,z),'Spine') for dx,dy in [(-.78,0),(0,-.64),(.78,0),(0,.64)]])
  for A,B in zip(chain,chain[1:]):
   for j,tone in enumerate([4,2,0,1]):
    k=(j+1)%4
    gold_quad([A[j],A[k],B[k],B[j]],tone)
# Facial relief
face([vert(p,'Head') for p in [(-1.8,-10.5,165),(0,-13,165),(1.8,-10.5,165),(0,-10.6,171)]],[(21,29),(23,27),(27,29),(24,20)])
# shoulders slope into the neckline; broaden the front plane of the face.
for i,(x,y,z) in enumerate(V):
 if 'Head' in W[i] and abs(x)>.07 and y<0 and y>-.049 and z>1.6 and z<1.77:
  V[i]=(x,y-.023,z)
m=b.data.meshes.new(title);m.from_pydata(V,[],F);m.update()
o=b.data.objects.new(title,m);s.collection.objects.link(o)
uv=m.uv_layers.new()
for poly,coords in zip(m.polygons,UV):
 for i,(x,y) in zip(poly.loop_indices,coords):uv.data[i].uv=(x/128,1-y/128)
b.context.view_layer.objects.active=o;o.select_set(True)
b.ops.object.mode_set(mode='EDIT');b.ops.mesh.select_all(action='SELECT');b.ops.mesh.normals_make_consistent(inside=False);b.ops.mesh.quads_convert_to_tris();b.ops.object.mode_set(mode='OBJECT')
print('TRIS',len(m.polygons))
for name in arm.bones.keys():
 g=o.vertex_groups.new(name=name)
 for i,w in enumerate(W):
  if name in w:g.add([i],w[name],'REPLACE')
o.parent=rig;o.modifiers.new('Skin','ARMATURE').object=rig
mat=b.data.materials.new('Vintage • 128');mat.use_nodes=True;nt=mat.node_tree;t=nt.nodes.new('ShaderNodeTexImage');t.image=b.data.images.load(path+'.png');t.image.pack();t.interpolation='Closest';t.location=(-580,300);bs=nt.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=.87;nt.links.new(t.outputs[0],bs.inputs[0]);o.data.materials.append(mat)
s.render.fps=24;s.frame_start=1;s.frame_end=48
rig.animation_data_create()
def pose(n,x=0,y=0,z=0,h=0):
 p=rig.pose.bones[n];q=p.bone.matrix_local.to_quaternion()
 p.rotation_quaternion=q.inverted()@Quaternion((0,0,1),radians(z))@Quaternion((1,0,0),radians(x))@Quaternion((0,1,0),radians(y))@q
 p.keyframe_insert('rotation_quaternion',frame=f)
 if n=='Hips':
  p.location=q.inverted()@Vector((0,0,h*.01));p.keyframe_insert('location',frame=f)
for name,length in [('Idle',48),('Walk',24),('Run',16),('Strike',10),('Special',26)]:
 ac=b.data.actions.new(name);ac.use_fake_user=True;rig.animation_data.action=ac
 for f in range(1,length+2):
  t=(f-1)/length;wave=cos(t*tau);stride=(23 if dress or I==3 else 30) if name=='Run' else 17 if name=='Walk' else 0
  move=sin(pi*t)**2 if name in ['Strike','Special'] else 0
  pose('Hips',0,0,wave*stride*.15,-abs(wave)*stride*.14+.35*sin(t*tau))
  pose('Spine',stride*.19+move*(10 if I!=3 else -10),0,move*19-wave*stride*.23)
  pose('Head',-stride*.13+move*(-21 if I in [3,4] and name=='Special' else 4),2*wave,-move*10)
  for a,l in [(1,'.L'),(-1,'.R')]:
   step=wave*stride*a;bend=max(0,a*sin(t*tau))*stride*1.6
   pose('Thigh'+l,step-bend*.43);pose('Shin'+l,bend);pose('Foot'+l,-step-bend*.57)
   pose('UpperArm'+l,-step-65*move,a*23);pose('Forearm'+l,-17-stride*.7-15*move)
 rig.animation_data.action=None
for p in rig.pose.bones:p.matrix_basis.identity()
b.ops.export_scene.gltf(filepath=path+'.glb',export_armature_object_remove=True,export_animation_mode='ACTIONS',export_rest_position_armature=True)
rig.animation_data.action=b.data.actions['Idle'];s.frame_set(1)
b.ops.wm.save_as_mainfile(filepath=path+'.blend')
