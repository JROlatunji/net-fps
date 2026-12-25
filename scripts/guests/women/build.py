"""The Maid of Honour, the Flower Girl and the Ex-Girlfriend: the rig, and all of it put together
(figures.py: the mesh. paint.py: the texture. moves.py: the moves).

python3 scripts/guests/women/build.py [out folder] [maid flower ex]     (pip install bpy==5.3.1 pillow)
Writes MaidOfHonour.glb and the rest, in place of models/roster's unless it's told where.
Centimetres here, facing -Y, her left +X; metres in the file. The arms' joints keep their names and
sizes near enough for js/party-view.js, which swings the arms in the game.
"""
import bpy, math, os, sys, tempfile
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import figures, moves, paint

FILES = {'maid': 'MaidOfHonour', 'flower': 'FlowerGirl', 'ex': 'ExGirlfriend'}
# All three are grown women (the Groom's): the Flower Girl's 19, the Maid of Honour 25, the Ex 30, and each is built for it.
# heel: how high her heel's lifted (cm). hem: the skirt's. wide: at the hem. size: all of her.
# chest (width), bust (depth), waist, hips, limbs: against the shape in figures.py
KIT = {
    'maid': dict(heel=5.0, hem=48, wide=23.5, size=0.985, chest=1.02, bust=1.17, waist=0.92, hips=1.09, limbs=1.0),
    'flower': dict(heel=5.6, hem=40, wide=24.5, size=1.0, chest=1.0, bust=1.08, waist=0.90, hips=1.04, limbs=0.97),
    'ex': dict(heel=6.0, hem=54, wide=22.5, size=1.0, chest=1.05, bust=1.24, waist=0.95, hips=1.14, limbs=1.04),
}
TAU = math.tau


def lerp(a, b, k):
    return a + (b - a) * k


def smooth(a, b, x):
    k = min(1, max(0, (x - a) / (b - a)))
    return k * k * (3 - 2 * k)


class Mesh:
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

    # rows of points, each a list of ids; outward if they go round anticlockwise from above and up.
    # uv(j, i): px for row j, column i (i goes one past the end when closed)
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

    # a tube along a path: [(point, half width, half depth, weights)], its sides facing out whichever way it runs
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
        # (x, y, t is right-handed: that's anticlockwise about t, so outward)
        self.grid(rows, uv)
        for end, (row, at) in enumerate([(rows[0], 0), (rows[-1], len(rows) - 1)]):
            if close[end] and row[0] != row[1]:
                self.f(row[::-1] if end == 0 else row, [uv(at, 0)] * n)
        return rows


def skeleton(who):
    K = KIT[who]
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
    B['Hair.1'] = ((0, 9.5, 161), (0, 11, 146), 'Head')
    B['Hair.2'] = ((0, 11, 146), (0, 11.5, 128), 'Hair.1')
    for s, l in ((1, '.L'), (-1, '.R')):
        B['Lock.1' + l] = ((s * 8.6, 1, 158), (s * 9.6, -2.5, 143), 'Head')
        B['Lock.2' + l] = ((s * 9.6, -2.5, 143), (s * 9.6, -7, 126), 'Lock.1' + l)
    mid = lerp(94, K['hem'], 0.5)
    for c in range(8):
        a = TAU * c / 8
        u = lambda r: (r * math.sin(a), -r * 0.85 * math.cos(a))
        B[f'Skirt.{c}'] = ((*u(13), 96), (*u(lerp(17, K['wide'], 0.5)), mid), 'Hips')
        B[f'Hem.{c}'] = ((*u(lerp(17, K['wide'], 0.5)), mid), (*u(K['wide']), K['hem']), f'Skirt.{c}')
    return B


def build(who, out):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    K = KIT[who]
    B = skeleton(who)
    u = 0.01 * K['size']
    data = bpy.data.armatures.new(FILES[who])
    rig = bpy.data.objects.new(FILES[who], data)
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
    figures.parts(m, who, B, K)
    me = bpy.data.meshes.new(FILES[who])
    me.from_pydata([Vector(p) * u for p in m.V], [], m.F)
    me.update()
    assert len(me.polygons) == len(m.F)
    ob = bpy.data.objects.new(FILES[who], me)
    sc.collection.objects.link(ob)
    layer = me.uv_layers.new()
    for poly, uv, soft in zip(me.polygons, m.UV, m.soft):
        poly.use_smooth = soft  # (all flat, like the others)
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
    png = os.path.join(tempfile.mkdtemp(), who + '.png')
    paint.paint(who, png)
    mat = bpy.data.materials.new('Vintage • 128')
    mat.use_nodes = True
    tree = mat.node_tree
    t = tree.nodes.new('ShaderNodeTexImage')
    t.image = bpy.data.images.load(png)
    t.image.pack()
    t.interpolation = 'Closest'
    bsdf = tree.nodes.get('Principled BSDF')
    bsdf.inputs['Roughness'].default_value = 0.87
    tree.links.new(t.outputs[0], bsdf.inputs[0])
    me.materials.append(mat)

    moves.make(who, rig, B, K, u)
    path = os.path.join(out, FILES[who] + '.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_armature_object_remove=True, export_animation_mode='ACTIONS', export_rest_position_armature=True,
                              export_optimize_animation_size=True)
    print('BUILT', path, len(me.polygons), 'triangles', len(B), 'bones', os.path.getsize(path) // 1024, 'KB')


if __name__ == '__main__':
    args = sys.argv[1:]
    here = os.path.dirname(os.path.abspath(__file__))
    out = args.pop(0) if args and args[0] not in KIT else os.path.join(here, '../../../models/roster')
    for who in args or KIT:
        build(who, os.path.abspath(out))
