"""What the Mother of the Groom's body and her hands are both built with: points, faces, a rig, and out as a .glb."""
import bpy, os
from math import cos, sin, tau
from mathutils import Matrix, Vector


def V(x, y, z):
    return Vector((x, y, z))


class Build:
    """One rig, and as many meshes as it wears, each with a texture. Everything's in cm."""

    def __init__(self, title):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        self.title, self.scene = title, bpy.context.scene
        self.arm = bpy.data.armatures.new(title)
        self.rig = bpy.data.objects.new(title, self.arm)
        self.scene.collection.objects.link(self.rig)
        bpy.context.view_layer.objects.active = self.rig
        self.HEAD, self.PARENT = {}, {}

    def bones(self, rows):
        bpy.ops.object.mode_set(mode='EDIT')
        for name, a, z, parent in rows:
            e = self.arm.edit_bones.new(name)
            e.head, e.tail = Vector(a) * 0.01, Vector(z) * 0.01
            if parent:
                e.parent = self.arm.edit_bones[parent]
            self.HEAD[name], self.PARENT[name] = Vector(a), parent
        bpy.ops.object.mode_set(mode='OBJECT')
        self.REST = {b.name: b.matrix_local.to_quaternion() for b in self.arm.bones}

    def start(self):
        self.P, self.F, self.UV, self.W = [], [], [], []

    def vert(self, p, w):
        self.P.append(Vector(p))
        w = {w: 1} if isinstance(w, str) else {k: x for k, x in w.items() if x > 0.004}
        t = sum(w.values())
        self.W.append({k: x / t for k, x in w.items()})
        return len(self.P) - 1

    def face(self, ids, uv):
        """uv: px in the atlas, one a corner; or a function of a corner's place; or one px for all of it"""
        if callable(uv):
            uv = [uv(self.P[i]) for i in ids]
        elif not hasattr(uv[0], '__len__'):
            uv = [uv] * len(ids)
        keep = [n for n in range(len(ids)) if ids[n] not in ids[:n]]
        if len(keep) > 2:
            self.F.append([ids[n] for n in keep])
            self.UV.append([uv[n] for n in keep])

    def strips(self, rows, us, vs, closed=True, skip=()):
        """rows of the same number of points, joined; us: across at each (and back to the first); vs: down at each row"""
        n = len(rows[0])
        for A, B, y, Y in zip(rows, rows[1:], vs, vs[1:]):
            for i in range(n if closed else n - 1):
                if i not in skip:
                    k = (i + 1) % n
                    self.face([A[i], A[k], B[k], B[i]], [(us[i], y), (us[i + 1], y), (us[i + 1], Y), (us[i], Y)])

    def tube(self, rows, box, n=5, ref=V(0, -1, 0), jag=0):
        """rows: (centre, along, half width, half depth, weight); box: its patch, mirrored round. jag: how ragged its last row is"""
        out = []
        for j, (c, ax, r, h, w) in enumerate(rows):
            ax = Vector(ax).normalized()
            f = (ref - ax * ref.dot(ax)).normalized()
            s = ax.cross(f)
            pull = lambda i: ax * (jag if i % 2 else -jag) if j == len(rows) - 1 else Vector()
            out.append([self.vert(Vector(c) + f * h * cos(i * tau / n) + s * r * sin(i * tau / n) + pull(i), w) for i in range(n)])
        x0, y0, x1, y1 = box
        ln = [0]
        for a, b in zip(rows, rows[1:]):
            ln.append(ln[-1] + (Vector(b[0]) - Vector(a[0])).length)
        self.strips(out, [x0 + (x1 - x0) * (1 - abs(1 - 2 * i / n)) for i in range(n + 1)], [y0 + (y1 - y0) * t / ln[-1] for t in ln])
        return out

    def mesh(self, name, png, size):
        """what's been laid down since start(), as one mesh"""
        me = bpy.data.meshes.new(name)
        me.from_pydata([p * 0.01 for p in self.P], [], self.F)
        me.update()
        ob = bpy.data.objects.new(name, me)
        self.scene.collection.objects.link(ob)
        uv = me.uv_layers.new()
        for poly, coords in zip(me.polygons, self.UV):
            for i, (x, y) in zip(poly.loop_indices, coords):
                uv.data[i].uv = (x / size[0], 1 - y / size[1])
        bpy.ops.object.select_all(action='DESELECT')
        bpy.context.view_layer.objects.active = ob
        ob.select_set(True)
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.mesh.normals_make_consistent(inside=False)
        bpy.ops.mesh.quads_convert_to_tris(quad_method='SHORTEST_DIAGONAL')
        bpy.ops.object.mode_set(mode='OBJECT')
        for bone in self.arm.bones.keys():
            g = ob.vertex_groups.new(name=bone)
            for i, w in enumerate(self.W):
                if bone in w:
                    g.add([i], w[bone], 'REPLACE')
        ob.parent = self.rig
        ob.modifiers.new('Skin', 'ARMATURE').object = self.rig
        mat = bpy.data.materials.new(name)
        mat.use_nodes = True
        tex = mat.node_tree.nodes.new('ShaderNodeTexImage')
        tex.image = bpy.data.images.load(png)
        tex.image.pack()
        tex.interpolation = 'Closest'
        bs = mat.node_tree.nodes.get('Principled BSDF')
        bs.inputs['Roughness'].default_value = 0.87
        mat.node_tree.links.new(tex.outputs[0], bs.inputs[0])
        me.materials.append(mat)
        print(name, len(me.polygons), 'triangles')

    def action(self, name, frames, fps, pose):
        """a clip with every frame keyed: pose(f) keys frame f"""
        self.scene.render.fps = fps
        self.rig.animation_data_create()
        clip = bpy.data.actions.new(name)
        clip.use_fake_user = True
        self.rig.animation_data.action = clip
        for f in range(frames + 1):
            pose(f)
        for layer in clip.layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    for c in bag.fcurves:
                        for k in c.keyframe_points:
                            k.interpolation = 'LINEAR'
        self.rig.animation_data.action = None

    def export(self, path):
        for b in self.rig.pose.bones:
            b.matrix_basis.identity()
        bpy.ops.export_scene.gltf(filepath=path, export_armature_object_remove=True, export_animation_mode='ACTIONS',
                                  export_rest_position_armature=True, export_force_sampling=False, export_optimize_animation_size=True)
        print(path, os.path.getsize(path) // 1024, 'KB,', len(self.arm.bones), 'bones')


def frame(u, h):
    u = Vector(u).normalized()
    h = Vector(h)
    h = (h - u * h.dot(u)).normalized()
    return Matrix((u, h, u.cross(h))).transposed()


def swing(u, h, U, H):
    """the turn that takes direction u (with h beside it) to U (with H)"""
    return (frame(U, H) @ frame(u, h).transposed()).to_quaternion()


def mix(A, B, t):
    if isinstance(A, dict):
        return {k: mix(A[k], B[k], t) for k in A}
    if isinstance(A, tuple):
        return tuple(mix(a, b, t) for a, b in zip(A, B))
    return A + (B - A) * t


def track(keys, f):
    """keys: [(frame, pose)], eased between"""
    for (a, A), (b, B) in zip(keys, keys[1:]):
        if f <= b:
            t = max(0, (f - a) / (b - a))
            return mix(A, B, t * t * (3 - 2 * t))
    return keys[-1][1]
