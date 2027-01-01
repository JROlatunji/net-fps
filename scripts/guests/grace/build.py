"""Grace, the bride, as a rigged and animated model: mesh, rig, texture and clips, all from this folder and her photos.

    /tmp/bpyenv/bin/python scripts/guests/grace/build.py [out folder]     (Python 3.13: pip install bpy==5.3.1 pillow numpy)

Writes Grace.glb (one skinned mesh, one 256 x 256 texture, her clips) and GraceFaces.png (her six faces, for the
game to swap in: js/bridezilla.js) to models/level-4, unless it's told where. She's built the way the Maid of Honour,
the Flower Girl and the Ex are (scripts/guests/women): centimetres here, facing -Y, her left +X; metres in the file,
facing +Z, feet at 0. Her clips are in moves.py.
"""
import bpy, math, os, sys, tempfile
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import figures, look, moves

# against the women's shape (figures.py): she's slim, long in the neck and the arm, with a gown to the floor
KIT = dict(heel=4.0, hem=2.5, wide=33.0, size=0.995, chest=0.98, bust=1.06, waist=0.88, hips=1.02, limbs=0.95)
TAU = math.tau


def lerp(a, b, k):
    return a + (b - a) * k


class Mesh:  # (the women's: scripts/guests/women/build.py)
    def __init__(self):
        self.V, self.W, self.F, self.UV, self.soft = [], [], [], [], []
        self.smooth = False

    def v(self, p, w):
        self.V.append(tuple(p))
        w = {w: 1} if isinstance(w, str) else {k: x for k, x in w.items() if x > 0.004}
        assert len(w) <= 4, w
        t = sum(w.values())
        self.W.append({k: x / t for k, x in w.items()})
        return len(self.V) - 1

    def f(self, ids, uv):
        self.F.append(ids)
        self.UV.append(uv)
        self.soft.append(self.smooth)

    def grid(self, rows, uv, closed=True, flip=False):
        n = len(rows[0])
        for j in range(len(rows) - 1):
            for i in range(n if closed else n - 1):
                k = (i + 1) % n
                ids = [rows[j][i], rows[j][k], rows[j + 1][k], rows[j + 1][i]]
                t = [uv(j, i), uv(j, i + 1), uv(j + 1, i + 1), uv(j + 1, i)]
                keep = [m for m in range(4) if ids[m] not in ids[:m]]
                if len(keep) < 3:
                    continue
                ids, t = [ids[m] for m in keep], [t[m] for m in keep]
                if flip:
                    ids, t = ids[::-1], t[::-1]
                self.f(ids, t)

    def tube(self, path, n, uv, side=Vector((1, 0, 0)), close=(True, True), phase=0.5):
        rows, mids = [], [Vector(p[0]) for p in path]
        for j, (p, rx, ry, w) in enumerate(path):
            t = (mids[min(j + 1, len(path) - 1)] - mids[max(j - 1, 0)]).normalized()
            x = (side - t * side.dot(t)).normalized()
            y = t.cross(x)
            if rx < 0.02:
                rows.append([self.v(p, w)] * n)
            else:
                rows.append([self.v(Vector(p) + x * rx * math.cos(TAU * (i + phase) / n) + y * ry * math.sin(TAU * (i + phase) / n), w) for i in range(n)])
        self.grid(rows, uv)
        for end, (row, at) in enumerate([(rows[0], 0), (rows[-1], len(rows) - 1)]):
            if close[end] and row[0] != row[1]:
                self.f(row[::-1] if end == 0 else row, [uv(at, 0)] * n)
        return rows


def skeleton(K):
    h = K['heel']
    B = {}  # name: (head, tail, parent)
    B['Root'] = ((0, 0, 0), (0, 0, 16), None)
    B['Hips'] = ((0, 0, 92), (0, 0, 106), 'Root')
    B['Spine'] = ((0, 0.6, 106), (0, 0.8, 121), 'Hips')
    B['Chest'] = ((0, 0.8, 121), (0, 1.6, 144), 'Spine')
    B['Neck'] = ((0, 1.6, 144), (0, 0.6, 152), 'Chest')
    B['Head'] = ((0, 0.6, 152), (0, 0.6, 177), 'Neck')
    for s, l in ((1, '.L'), (-1, '.R')):
        B['Shoulder' + l] = ((s * 3, 0.6, 141), (s * 15.2, 0.8, 139.2), 'Chest')
        B['UpperArm' + l] = ((s * 15.2, 0.8, 139.2), (s * 27.6, 1.8, 116.6), 'Shoulder' + l)
        B['Forearm' + l] = ((s * 27.6, 1.8, 116.6), (s * 38.4, -1.6, 95.8), 'UpperArm' + l)
        B['Hand' + l] = ((s * 38.4, -1.6, 95.8), (s * 42.0, -3.2, 87.6), 'Forearm' + l)
        B['Thigh' + l] = ((s * 8.2, 0, 90), (s * 7.6, -1.4, 48.5), 'Hips')
        B['Shin' + l] = ((s * 7.6, -1.4, 48.5), (s * 6.8, 1.6, 7.6 + h), 'Thigh' + l)
        B['Foot' + l] = ((s * 6.8, 1.6, 7.6 + h), (s * 7.4, -10.2, 2.2), 'Shin' + l)
        B['Toe' + l] = ((s * 7.4, -10.2, 2.2), (s * 7.4, -16, 1.4), 'Foot' + l)
    # (no bones for her hair: it's all up, and goes where her head goes)
    mid = lerp(94, K['hem'], 0.5)
    for c in range(8):
        a = TAU * c / 8
        u = lambda r: (r * math.sin(a), -r * 0.85 * math.cos(a))
        B[f'Skirt.{c}'] = ((*u(13), 96), (*u(lerp(17, K['wide'], 0.5)), mid), 'Hips')
        B[f'Hem.{c}'] = ((*u(lerp(17, K['wide'], 0.5)), mid), (*u(K['wide']), K['hem']), f'Skirt.{c}')
    # her veil: down from under the back of her crown
    B['Veil.1'] = ((0, 10.6, 172), (0, 14.5, 140), 'Head')
    B['Veil.2'] = ((0, 14.5, 140), (0, 18.5, 118), 'Veil.1')
    B['Veil.3'] = ((0, 18.5, 118), (0, 22.0, 96), 'Veil.2')
    return B


def build(out):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    K = KIT
    B = skeleton(K)
    u = 0.01 * K['size']
    data = bpy.data.armatures.new('Grace')
    rig = bpy.data.objects.new('Grace', data)
    sc.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode='EDIT')
    for name, (h, t, p) in B.items():
        e = data.edit_bones.new(name)
        e.head, e.tail = Vector(h) * u, Vector(t) * u
        if p:
            e.parent = data.edit_bones[p]
    bpy.ops.object.mode_set(mode='OBJECT')

    m = Mesh()
    figures.parts(m, 'grace', B, K)
    me = bpy.data.meshes.new('Grace')
    me.from_pydata([Vector(p) * u for p in m.V], [], m.F)
    me.update()
    assert len(me.polygons) == len(m.F)
    ob = bpy.data.objects.new('Grace', me)
    sc.collection.objects.link(ob)
    layer = me.uv_layers.new()
    for poly, uv, soft in zip(me.polygons, m.UV, m.soft):
        poly.use_smooth = soft
        for i, (x, y) in zip(poly.loop_indices, uv):
            layer.data[i].uv = (x / 128, 1 - y / 128)
    for name in B:
        g = ob.vertex_groups.new(name=name)
        for i, w in enumerate(m.W):
            if name in w:
                g.add([i], w[name], 'REPLACE')
    ob.parent = rig
    ob.modifiers.new('Skin', 'ARMATURE').object = rig
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.quads_convert_to_tris(quad_method='SHORTEST_DIAGONAL')
    bpy.ops.object.mode_set(mode='OBJECT')
    tmp = tempfile.mkdtemp()
    png = os.path.join(tmp, 'Grace.png')
    strip = look.paint(png)
    strip.save(os.path.join(out, 'GraceFaces.png'), optimize=True)
    mat = bpy.data.materials.new('Grace • 256')
    mat.use_nodes = True
    tree = mat.node_tree
    t = tree.nodes.new('ShaderNodeTexImage')
    t.image = bpy.data.images.load(png)
    t.image.pack()
    t.interpolation = 'Closest'
    bsdf = tree.nodes.get('Principled BSDF')
    bsdf.inputs['Roughness'].default_value = 0.87
    tree.links.new(t.outputs[0], bsdf.inputs[0])
    # the veil's lace and the crown's flowers have holes in them: alpha, cut at a half
    cut = tree.nodes.new('ShaderNodeMath')
    cut.operation = 'ROUND'
    tree.links.new(t.outputs[1], cut.inputs[0])
    tree.links.new(cut.outputs[0], bsdf.inputs['Alpha'])
    mat.use_backface_culling = False  # (the veil's seen from both sides)
    me.materials.append(mat)

    moves.make(rig, B, K, u)
    path = os.path.join(out, 'Grace.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_armature_object_remove=True, export_animation_mode='ACTIONS', export_rest_position_armature=True,
                              export_optimize_animation_size=True)
    print('BUILT', path, len(me.polygons), 'triangles', len(B), 'bones', os.path.getsize(path) // 1024, 'KB')


if __name__ == '__main__':
    args = sys.argv[1:]
    out = os.path.abspath(args[0] if args else os.path.join(HERE, '../../../models/level-4'))
    os.makedirs(out, exist_ok=True)
    build(out)
