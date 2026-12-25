"""How much of her legs comes through the skirt, frame by frame: python3 scripts/guests/women/check.py [folder]
For every frame of every clip, each point of a leg that's above the hem is followed outward from the middle of
her; if there's no skirt outside it, it's through."""
import bpy, os, sys
from mathutils import Vector
from mathutils.bvhtree import BVHTree

here = os.path.dirname(os.path.abspath(__file__))
folder = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '../../../models/roster')
worst = 0
for name in ('MaidOfHonour', 'FlowerGirl', 'ExGirlfriend'):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(folder, name + '.glb'))
    sc = bpy.context.scene
    ob = next(o for o in sc.objects if o.type == 'MESH' and o.find_armature())
    rig = ob.find_armature()
    names = [g.name for g in ob.vertex_groups]
    top = [max(v.groups, key=lambda g: g.weight).group for v in ob.data.vertices]
    kind = [names[t] for t in top]
    skirt = {i for i, k in enumerate(kind) if k.startswith(('Skirt', 'Hem'))}
    faces = [tuple(p.vertices) for p in ob.data.polygons if all(v in skirt for v in p.vertices)]
    leg = [i for i, k in enumerate(kind) if k.startswith(('Thigh', 'Shin'))]
    for t in rig.animation_data.nla_tracks:
        t.mute = True
    for act in sorted(bpy.data.actions, key=lambda a: a.name):
        rig.animation_data.action = act
        rig.animation_data.action_slot = act.slots[0]
        through, total, deep = 0, 0, 0
        a, b = (int(round(f)) for f in act.frame_range)
        for f in range(a, b + 1):
            sc.frame_set(f)
            ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get())
            P = [ev.matrix_world @ v.co for v in ev.data.vertices]
            tree = BVHTree.FromPolygons(P, faces)
            mid = rig.matrix_world @ rig.pose.bones['Hips'].head
            low = min(P[i].z for i in skirt)
            for i in leg:
                p = P[i]
                if p.z > mid.z - 0.12 or p.z < low + 0.1:
                    continue
                out = Vector((p.x - mid.x, p.y - mid.y, 0))
                if out.length < 0.04:
                    continue
                total += 1
                hit = tree.ray_cast(p, out.normalized())
                if hit[0] is None:
                    back = tree.ray_cast(p, -out.normalized())
                    if back[0] is not None and back[3] < 0.12:  # (else she's shown a leg where it's torn)
                        through += 1
                        deep = max(deep, back[3])
        print(f'{name:14} {act.name:8} {through}/{total} points through, at most {deep * 100:.1f} cm')
        worst = max(worst, deep)
print('WORST', round(worst * 100, 1), 'cm')
