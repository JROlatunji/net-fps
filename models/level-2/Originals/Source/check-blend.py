import bpy,glob,os
for file in sorted(glob.glob("Blender/*.blend")):
 bpy.ops.wm.open_mainfile(filepath=os.path.abspath(file))
 a=bpy.data
 assert len(a.actions)==6 and len(a.armatures[0].bones)==69
 assert any(i.packed_file for i in a.images)
 assert len(a.meshes[0].polygons)==(396 if 'Intern' in file else 420)
 print("Verified",file)
