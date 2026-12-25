"""The Father of the Bride, meshed, rigged and animated (it was the Venue
Manager; in the game's code he's still `manager`). From the Groom's concept
sheet: grey hair, ruffled shirt, a white rose, and a cheque from the Bank of
Dad strapped to his right arm.
  python3 scripts/guests/father-atlas.py && python3 scripts/guests/father.py
(any Python with bpy, or blender -b -P). Writes additions/FatherOfTheBride.glb
and .blend. In cm: he faces -Y, his left is +X.
Moving: every clip says where his feet and hands are and which way his cheque
faces; the knees and elbows follow. Every frame's keyed (24 a second)."""
import bpy,os
from math import sin,cos,pi,tau,radians,sqrt
from mathutils import Matrix,Quaternion,Vector as Vec
title='FatherOfTheBride';path=os.path.abspath('additions/'+title)
V=lambda x,y,z:Vec((x,y,z))
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
arm=bpy.data.armatures.new(title);rig=bpy.data.objects.new(title,arm)
scene.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig

# ---------------------------------------------------------------- bones
HEAD={};PARENT={}
bpy.ops.object.mode_set(mode='EDIT')
def bone(name,a,z,parent=None):
 e=arm.edit_bones.new(name);e.head=Vec(a)*.01;e.tail=Vec(z)*.01
 if parent:e.parent=arm.edit_bones[parent]
 HEAD[name]=Vec(a);PARENT[name]=parent
bone('Root',(0,0,0),(0,0,16));bone('Hips',(0,0,93),(0,0,111),'Root');bone('Spine',(0,0,111),(0,0,145),'Hips')
bone('Neck',(0,0,145),(0,0,155),'Spine');bone('Head',(0,0,155),(0,0,180),'Neck')
for a,l in((1,'.L'),(-1,'.R')):
 bone('Brow'+l,(a*1.2,-9.6,168),(a*5,-9,168.4),'Head')
 for names,pts,p in((('Thigh','Shin','Foot'),((9,0,92),(11,-2,50),(12.5,1,9),(14,-14,3)),'Hips'),
                    (('UpperArm','Forearm','Hand'),((20,0,143),(35,1,120),(50,-4,101),(56,-6,92)),'Spine')):
  for n,t,u in zip(names,pts,pts[1:]):bone(n+l,(a*t[0],*t[1:]),(a*u[0],*u[1:]),p);p=n+l
# the cheque's own axes at rest: along his forearm, up (his thumb's side), out
E0,W0=HEAD['Forearm.R'],HEAD['Hand.R']
CU=(W0-E0).normalized();CV=V(0,-1,0);CV=(CV-CU*CV.dot(CU)).normalized();CN=CU.cross(CV)
CO=E0+CU*20+CN*8.6
bone('Cheque',CO,CO+CU*12,'Forearm.R')
bpy.ops.object.mode_set(mode='OBJECT');arm.display_type='STICK';rig.show_in_front=True

# ---------------------------------------------------------------- mesh
P=[];F=[];UV=[];W=[]
def vert(p,w):P.append(Vec(p));W.append({w:1} if isinstance(w,str) else w);return len(P)-1
def face(f,uv):F.append(f);UV.append([uv(P[i]) for i in f] if callable(uv) else uv)
def strips(rows,us,vs,skip=()):
 """rows of the same number of points, joined round; us: u at each and back to the first"""
 n=len(rows[0])
 for A,B,y,Y in zip(rows,rows[1:],vs,vs[1:]):
  for i in range(n):
   if i in skip:continue
   k=(i+1)%n;face([A[i],A[k],B[k],B[i]],[(us[i],y),(us[i+1],y),(us[i+1],Y),(us[i],Y)])

# --- his head: eight points a row, from the middle of his face round by his left
TOP=183.5
fv=lambda z:.5+(181.5-z)/28.5*47 if z<177 else 7.4-(z-177.6)/4*6.4   # (the top 8 rows are hair)
rows=[]
#  height, front, (corner x,y), (side x,y), (behind x,y), back
for z,f,cx,cy,sx,sy,bx,by,bk in(
 (153,-7.2,3.2,-6.2,4.8,-1.5,4,3,4.5),
 (157.5,-9.3,4.6,-7.4,7.2,-1,5.6,5.2,7),
 (165,-9.7,5.7,-7.7,8.7,-.4,7.6,8,10.8),
 (176.2,-9.4,6,-7.6,9.1,0,8,8.8,11.6),
 (177.6,-10.7,6.9,-8.7,9.8,-.3,8.4,8.8,11.5),   # (his hair comes out over his forehead)
 (181.6,-8.8,5.6,-7.3,7.6,0,6.4,7,8.4)):
 rows.append([vert((q[0]*1.08,q[1]*1.03,z),'Head') for q in((0,f),(cx,cy),(sx,sy),(bx,by),(0,bk),(-bx,by),(-sx,sy),(-cx,cy))])
rows.append([vert((0,-1,TOP),'Head')])
zs=[P[r[0]].z for r in rows]
FU=[24,38,47.5,24,24,24,.5,10,24]
for a,b,z,Z in zip(rows[:-1],rows[1:-1],zs,zs[1:]):
 y,Y=fv(z),fv(Z)
 for i,(u,U) in {0:(24,38),1:(38,47.6),6:(.4,10),7:(10,24)}.items():
  k=(i+1)%8;face([a[i],a[k],b[k],b[i]],[(u,y),(U,y),(U,Y),(u,Y)])
 for i,(u,U) in {2:(48.4,56),3:(56,63.6),4:(63.6,56),5:(56,48.4)}.items():
  k=(i+1)%8;face([a[i],a[k],b[k],b[i]],[(u,y),(U,y),(U,Y),(u,Y)])
for i in range(8):
 k=(i+1)%8;u=108.5+1.1*i;face([rows[-2][i],rows[-2][k],rows[-1][0]],[(u,122),(u+1.1,122),(u+.5,111)])
face(rows[0][::-1],[(24+9*sin(i*pi/4),44.5-1.5*cos(i*pi/4)) for i in range(8)][::-1])
# his nose, ears and brows
nose=[vert(p,'Head') for p in((0,-9.7,168.2),(2,-9.3,162.3),(0,-12.4,162.8),(-2,-9.3,162.3))]
nu=lambda p:(24+p.x*1.9,fv(p.z)+(1.2 if p.y<-11 else 0))
face([nose[0],nose[3],nose[2]],nu);face([nose[0],nose[2],nose[1]],nu);face([nose[3],nose[1],nose[2]],[(22,31),(26,31),(24,30)])
for a in(1,-1):
 ear=[vert((a*x*1.08,y,z),'Head') for x,y,z in((8.5,-1,169.2),(10.3,2.4,169.6),(9.6,2,162.8),(8,-1.2,162.4))]
 face(ear,[(118.5,108.5),(127.5,108.5),(126.5,127.5),(118.5,127.5)])
 back=vert((a*7.6,3,166),'Head');face([ear[1],ear[2],back],[(122,125),(124,127),(120,126)])
 b='Brow.L' if a>0 else 'Brow.R'
 br=[vert((a*x,y,z),b) for x,y,z in((1.1,-10.1,167.6),(6.3,-8.3,168.4),(6.2,-8.5,170),(1.1,-10.3,169.6))]
 face(br[:4],[(105,85.5),(116,85.5),(116,81.5),(105,81.5)])

# --- neck and a stiff collar
ring=lambda z,r,d,y,w,n=5,t=0:[vert((r*sin(t+i*tau/n),y-d*cos(t+i*tau/n),z),w) for i in range(n)]
strips([ring(146,5.4,5.2,1,'Neck'),ring(156.5,5.2,5.4,.4,'Head')],[20,24,28,31,24,20],[46,41])
strips([ring(146.5,7.6,7.2,.8,'Spine'),ring(151.6,6.3,6.3,.9,'Neck')],[109,113,117,120,124,127],[96,89])

# --- the jacket: planar off the sheet in front, plain cloth round the back
HW=[(83,21.5),(102,18.2),(113,18.6),(131,20.6),(143.5,19.5),(149,8)]
def jacket(p):
 z=p.z
 for (a,A),(b,B) in zip(HW,HW[1:]):
  if z<=b:h=A+(B-A)*max(0,(z-a)/(b-a));break
 else:h=8
 return(32+31.4*max(-1,min(1,p.x/max(h,15))),128-(z-82.5)/67*79.5)
rows=[]
for z,w,f,b,wt in((83,21.5,11.5,12.5,None),(102,18.2,11.2,10.5,{'Hips':1}),(131,20.6,12.4,12.2,'Spine'),(143.5,19.5,8.8,9.6,'Spine'),(149,8,5.6,6.2,'Spine')):
 row=[]
 for i in range(8):
  x,y=[(0,-1),(.62,-.9),(1,0),(.62,.9),(0,1),(-.62,.9),(-1,0),(-.62,-.9)][i]
  q=wt
  if wt is None:                                     # the skirts of it go with his legs, a bit
   s='Thigh.L' if x>0 else 'Thigh.R';k=.55*min(1,abs(x)*1.6);q={s:k,'Hips':1-k} if x else 'Hips'
  dz=-1.2 if z==143.5 and abs(x)==1 else 0
  row.append(vert((x*w,(f if y<0 else b)*y,z+dz),q))
 rows.append(row)
for A,B in zip(rows,rows[1:]):
 for i in(0,1,6,7):k=(i+1)%8;face([A[i],A[k],B[k],B[i]],jacket)
 y,Y=(127.5-(P[r[0]].z-83)/66*39 for r in(A,B))
 for i,(u,U) in {2:(84.5,89),3:(89,95.5),4:(95.5,102),5:(102,107.5)}.items():k=(i+1)%8;face([A[i],A[k],B[k],B[i]],[(u,y),(U,y),(U,Y),(u,Y)])
# the rose, standing up off his lapel
R=[vert((x,y,z),'Spine') for x,y,z in((6.3,-12.4,138),(11.4,-11,138),(11,-9.8,143),(6.6,-10.4,143),(8.8,-14,140.4))]
for q in((0,1,4),(1,2,4),(2,3,4),(3,0,4)):face([R[i] for i in q],[(((41.5,64.5),(50,64.5),(49.5,58.5),(42,58.5),(45.8,61.5)))[i] for i in q])

# --- arms, legs, hands and shoes
def tube(rows,box,n=5,ref=V(0,-1,0)):
 """rows: (centre, along, radius, depth, weight); box: its patch of the atlas, mirrored round"""
 out=[]
 for c,ax,r,h,w in rows:
  ax=Vec(ax).normalized();f=(ref-ax*ref.dot(ax)).normalized();s=ax.cross(f)
  out.append([vert(Vec(c)+f*h*cos(i*tau/n)+s*r*sin(i*tau/n),w) for i in range(n)])
 x0,y0,x1,y1=box;ln=[0]
 for a,b in zip(rows,rows[1:]):ln.append(ln[-1]+(Vec(b[0])-Vec(a[0])).length)
 us=[x0+(x1-x0)*(1-abs(1-2*i/n)) for i in range(n+1)]
 strips(out,us,[y0+(y1-y0)*t/ln[-1] for t in ln]);return out
def flat(points,w,uv):face([vert(p,w) for p in points],uv)
for a,l in((1,'.L'),(-1,'.R')):
 m=lambda x,y,z:V(a*x,y,z)
 up,fo,ha,th,sh,ft=(n+l for n in('UpperArm','Forearm','Hand','Thigh','Shin','Foot'))
 S,E,Wr,T=m(20,0,143),m(35,1,120),m(50,-4,101),m(56,-6,92)
 u1,u2=(E-S).normalized(),(Wr-E).normalized()
 tube([(m(16.5,0,140.5),m(1,0,-.18),6.8,7.2,{up:.3,'Spine':.7}),(m(22.5,.2,137.6),m(.8,0,-.6),6.7,7,up),(E,u1+u2,4.9,5.4,{up:.5,fo:.5}),(E+u2*21,u2,4.3,4.7,fo)],(104.5,.5,127.5,39.5))
 tube([(E+u2*20,u2,3.5,3.8,fo),(E+u2*23.6,u2,3.4,3.7,fo)],(109,89,127,96))
 # the hand: x across it, y through it (palm to his leg), z along the fingers
 hz=(T-Wr).normalized();hx=V(0,-1,0);hx=(hx-hz*hx.dot(hz)).normalized();hy=hx.cross(hz)*(1 if a>0 else -1)
 H=lambda x,y,z:Wr+hx*x+hy*y+hz*z
 fist=a<0
 sec=((-1.5,2.4,1.9,0),(3.2,4,1.8,0),(7.2,3.9,1.6,0),(8.4,3.5,1.9,-2.4) if fist else (15.5,3.2,.8,.8))
 hr=[[vert(H(x*w,y*t+dy,z),ha) for x,y in((1,-1),(-1,-1),(-1,1),(1,1))] for z,w,t,dy in sec]
 for A,B,y,Y in zip(hr,hr[1:],(88.5,93,96.5),(93,96.5,107.5)):
  for i,(u,U) in enumerate(((83.5,64.5),(65,68),(64.5,83.5),(68,65))):k=(i+1)%4;face([A[i],A[k],B[k],B[i]],[(u,y),(U,y),(U,Y),(u,Y)])
 face(hr[-1],[(66,100),(82,100),(82,106),(66,106)])
 if fist:                                             # fingers come back round the handle
  c=[vert(H(x*3.5,y,z),ha) for x,y,z in((1,-4.4,8.2),(-1,-4.4,8.2),(-1,-5,3.6),(1,-5,3.6))]
  face([hr[-1][0],hr[-1][1],c[1],c[0]],[(64.5,97),(83.5,97),(83.5,101),(64.5,101)]);face(c,[(64.5,101),(83.5,101),(83.5,107),(64.5,107)])
 th_=[vert(H(*p),ha) for p in((((3.2,1.2,1),(3.6,1,4.4),(3.4,-3,2.6),(2.6,-5.6,7.4)) if fist else ((3,1,0),(3.4,-.8,3.6),(3.4,1.8,4),(7.2,1.2,8.2))))]
 for q in((0,1,3),(1,2,3),(2,0,3)):face([th_[i] for i in q],[(66,90),(72,90),(69,95)])
 # trousers
 H0,K,A=m(9,0,92),m(11,-2,50),m(12.5,1,9)
 tube([(m(8.6,.5,96),(0,0,-1),8.6,9.6,{th:.4,'Hips':.6}),(m(10,-.6,72),K-H0,7.8,8.4,th),(K,A-H0,6.2,6.6,{th:.5,sh:.5}),(m(12.4,1.2,7),A-K,6.4,7.4,sh)],(104.5,40.5,127.5,79.5))
 shoe=[]
 for y,w,t,b in((7.5,3.8,8.5,0),(-5,4.8,7.4,0),(-19,3.6,2.8,0)):
  shoe.append([vert(m(12.8+w*x-(y*.06),y,t if z else b),ft) for x,z in((-1,0),(-.8,1),(.8,1),(1,0))])
 for A_,B_,y,Y in zip(shoe,shoe[1:],(108.5,113),(113,123)):
  for i,(u,U) in enumerate(((64.5,68),(66,82),(80,83.5))):face([A_[i],A_[i+1],B_[i+1],B_[i]],[(u,y),(U,y),(U,Y),(u,Y)])
  face([A_[3],A_[0],B_[0],B_[3]],[(66,126),(82,126),(82,127),(66,127)])
 face(shoe[0],[(66,125),(66,121),(82,121),(82,125)]);face(shoe[-1],[(66,126),(66,123),(82,123),(82,126)])

# --- the cheque: thick card, printed one side, with a strap for his arm and a handle
C=lambda u,v,n:CO+CU*u+CV*v+CN*n
hw,hh,t=39,17.7,.9
fr=[vert(C(u,v,t),'Cheque') for u,v in((-hw,-hh),(hw,-hh),(hw,hh),(-hw,hh))]
bk=[vert(C(u,v,-t),'Cheque') for u,v in((-hw,-hh),(hw,-hh),(hw,hh),(-hw,hh))]
# (it's stored on its end: along it is down the atlas, its top edge to the right)
face(fr,[(64.1,.1),(64.1,87.9),(103.9,87.9),(103.9,.1)])
face(bk[::-1],[(109,99),(127,99),(127,107),(109,107)])
for i in range(4):k=(i+1)%4;face([fr[k],fr[i],bk[i],bk[k]],[(109,89),(127,89),(127,91),(109,91)])
lea=[(118.5,81),(127.5,81),(127.5,87),(118.5,87)]
def loop(u,half,high,wide,foot):
 pts=[(-half-foot,-t),(-half*.8,-t-high),(half*.8,-t-high),(half+foot,-t)]
 L=[[vert(C(u+d,v,n),'Cheque') for d in(-wide/2,wide/2)] for v,n in pts]
 for A,B in zip(L,L[1:]):face([A[0],A[1],B[1],B[0]],lea)
loop(-6,6.2,13.6,5,1.5)
hu=(HEAD['Hand.R']-CO).dot(CU)+5.6
pts=[(-7.5,-t),(-5.6,-11.2),(5.6,-11.2),(7.5,-t)]
L=[[vert(C(hu+d,v,n),'Cheque') for d in(-1.3,1.3)] for v,n in pts]
for A,B in zip(L,L[1:]):face([A[0],A[1],B[1],B[0]],lea)

mesh=bpy.data.meshes.new(title);mesh.from_pydata([p*.01 for p in P],[],F);mesh.update()
obj=bpy.data.objects.new(title+' mesh',mesh);scene.collection.objects.link(obj)
uv=mesh.uv_layers.new()
for poly,coords in zip(mesh.polygons,UV):
 for i,(x,y) in zip(poly.loop_indices,coords):uv.data[i].uv=(x/128,1-y/128)
bpy.context.view_layer.objects.active=obj;obj.select_set(True)
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.mesh.quads_convert_to_tris();bpy.ops.object.mode_set(mode='OBJECT')
print(title,'triangles',len(mesh.polygons))
for name in arm.bones.keys():
 g=obj.vertex_groups.new(name=name)
 for i,w in enumerate(W):
  if name in w:g.add([i],w[name],'REPLACE')
obj.parent=rig;obj.modifiers.new('Skin','ARMATURE').object=rig
mat=bpy.data.materials.new('Bank of Dad • 128');mat.use_nodes=True;nt=mat.node_tree
tex=nt.nodes.new('ShaderNodeTexImage');tex.image=bpy.data.images.load(path+'.png');tex.image.pack();tex.interpolation='Closest'
bs=nt.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=.87;nt.links.new(tex.outputs[0],bs.inputs[0]);mesh.materials.append(mat)

# ---------------------------------------------------------------- moving him
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'father-moves.py')).read(),'father-moves.py','exec'))
for b in rig.pose.bones:b.matrix_basis.identity()
bpy.ops.export_scene.gltf(filepath=path+'.glb',export_armature_object_remove=True,export_animation_mode='ACTIONS',export_rest_position_armature=True,
 export_force_sampling=False,export_optimize_animation_size=True)
rig.animation_data.action=bpy.data.actions['Idle'];scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=path+'.blend')
