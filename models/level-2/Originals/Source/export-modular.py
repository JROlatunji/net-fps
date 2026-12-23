"""Run from models/level-2 with Blender 4.3, then pack each top-level GLB with Source/pack.py."""
import bpy as b, os
from mathutils import Vector
def load(name):
 b.ops.wm.open_mainfile(filepath=os.path.abspath('Originals/Blender/'+name+'.blend'))
 rig=next(o for o in b.context.scene.objects if o.type=='ARMATURE')
 rig.animation_data_clear()
 for p in rig.pose.bones:p.matrix_basis.identity()
 b.context.view_layer.update()
 return rig
def save(name):
 b.ops.export_scene.gltf(filepath=os.path.abspath(name+'.glb'),export_armature_object_remove=True,export_animation_mode='ACTIONS',export_rest_position_armature=True,export_extras=True)
 b.context.preferences.filepaths.save_version=0
 if name=='Intern':
  rig.animation_data_create();rig.animation_data.action=b.data.actions['Idle'];b.context.scene.frame_set(1)
 b.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'.blend'),compress=True)
import runpy,sys
sys.argv.extend(['--','accessoryOnly'])
gen=runpy.run_path('Originals/Source/model.py')['accessory']
rig=load('Intern')
b.context.view_layer.objects.active=rig
b.ops.object.mode_set(mode='EDIT')
sockets={'HeadSocket':('Head',(0,-.14,1.96)),'NeckSocket':('Spine',(0,-.21,1.42)),'HandSocket':('Balloons',(.55,-.31,1.19))}
for n,(parent,p) in sockets.items():
 e=rig.data.edit_bones.new(n);e.head=Vector(p);e.tail=e.head+Vector((0,0,.07));e.parent=rig.data.edit_bones[parent]
b.ops.object.mode_set(mode='OBJECT')
b.data.actions['Grab'].name='Claw'
rig.animation_data_create()
save('Intern')
for src in ['TopHat','Veil','BowTie','Flowers','PartyHat','Balloons']:
 rig=load(src)
 obj=next(o for o in b.context.scene.objects if o.type=='MESH')
 socket='NeckSocket' if src=='BowTie' else 'HandSocket' if src=='Balloons' else 'HeadSocket'
 origin=Vector(sockets[socket][1])
 old=obj.data
 # Rebuild only the garment in its socket's local space.
 env=gen.__globals__
 env.update(index=env['names'].index(src),P=[],F=[],U=[],W=[])
 gen()
 name='FlowerCrown' if src=='Flowers' else src
 mesh=b.data.meshes.new(name)
 mesh.from_pydata([Vector(v)-origin for v in env['P']],[],env['F'])
 mesh.update();uv=mesh.uv_layers.new()
 for poly,coords in zip(mesh.polygons,env['U']):
  for j,(x,y) in zip(poly.loop_indices,coords):uv.data[j].uv=(x/128,1-y/128)
 mesh.materials.append(old.materials[0])
 obj.modifiers.clear();obj.parent=None;obj.vertex_groups.clear();obj.data=mesh;obj.name=name
 b.data.objects.remove(rig,do_unlink=True)
 for act in list(b.data.actions):b.data.actions.remove(act)
 b.data.meshes.remove(old)
 b.context.view_layer.objects.active=obj;obj.select_set(True)
 b.ops.object.mode_set(mode='EDIT');b.ops.mesh.select_all(action='SELECT');b.ops.mesh.normals_make_consistent(inside=False);b.ops.mesh.quads_convert_to_tris();b.ops.object.mode_set(mode='OBJECT')
 for area in b.context.screen.areas:
  if area.type=='VIEW_3D':
   sp=area.spaces.active.region_3d;sp.view_location=sum((v.co for v in mesh.vertices),Vector())/len(mesh.vertices);sp.view_distance=3 if src in ['Balloons','Veil'] else 1.2
 save(name)
