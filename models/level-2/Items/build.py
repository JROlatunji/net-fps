"""What comes off the bride, and what you carry: the magnet (her ring) and the power supply (her heart).
    python build.py <concept.jpg>       (Python 3.13 with `pip install bpy==5.3.1 pillow numpy`)
Cuts each one's 128 x 128 texture out of the Groom's concept picture, and writes ../Magnet.glb and ../PowerSupply.glb.
They face -Y here (+Z in the .glb), in metres, their middles at 0."""
import math
import os
import sys

import bpy
import bmesh
import numpy as np
from mathutils import Vector as V
from PIL import Image, ImageEnhance

HERE = os.path.dirname(os.path.abspath(__file__))
pic = Image.open(sys.argv[1]).convert('RGB')
src = np.asarray(pic)
K = pic.size[0] / 2000
sin, cos, pi = math.sin, math.cos, math.pi


def sample(x, y):
    return src[(y * K).astype(int).clip(0, src.shape[0] - 1), (x * K).astype(int).clip(0, src.shape[1] - 1)]


def quad(w, h, tl, tr, br, bl):
    """A slanted four-sided bit of the picture, squared up."""
    u, v = np.meshgrid(np.linspace(0, 1, w * 4), np.linspace(0, 1, h * 4))
    p = [tl[i] * (1 - u) * (1 - v) + tr[i] * u * (1 - v) + br[i] * u * v + bl[i] * (1 - u) * v for i in (0, 1)]
    return Image.fromarray(sample(*p)).resize((w, h), Image.LANCZOS)


PULSE = {'Aura': (0.12, 0)}  # how much bigger it swells, and how far round it turns


class Thing:
    def __init__(self, name):
        self.name, self.pts, self.faces, self.uvs, self.mats = name, [], [], [], []
        self.atlas = Image.new('RGB', (128, 128), (80, 84, 88))
        self.nodes = {}

    def flat(self, c, x, y):
        self.atlas.paste(c, (x, y, x + 8, y + 8))
        return ((x + 4) / 128, 1 - (y + 4) / 128)

    def face(self, ps, m, glow=0):
        k = len(self.pts)
        self.pts += [V(p) for p in ps]
        self.faces.append(list(range(k, k + len(ps))))
        self.uvs.append([m] * len(ps) if isinstance(m, tuple) else m)
        self.mats.append(glow)

    def tube(self, way, r, n, m, glow=0, shut=True):
        last = None
        for k, p in enumerate(way):
            p = V(p)
            q = (V(way[min(len(way) - 1, k + 1)]) - V(way[max(0, k - 1)])).normalized().to_track_quat('-Z', 'Y')
            rr = r[k] if isinstance(r, (list, tuple)) else r
            ring = [p + q @ V((rr * sin(2 * pi * i / n), -rr * cos(2 * pi * i / n), 0)) for i in range(n)]
            if last:
                for i in range(n):
                    self.face([last[i], last[(i + 1) % n], ring[(i + 1) % n], ring[i]], m, glow)
            if shut and k in (0, len(way) - 1):
                self.face(ring, m, glow)
            last = ring

    def mesh(self, a=0, b=None):
        """Faces a to b as an object."""
        fs = self.faces[a:b]
        me = bpy.data.meshes.new(self.name)
        me.from_pydata(self.pts, [], fs)
        lay = me.uv_layers.new(name='UV')
        i = 0
        for u in self.uvs[a:b]:
            for q in u:
                lay.data[i].uv = q
                i += 1
        for k, g in enumerate(self.mats[a:b]):
            me.polygons[k].material_index = g
        bm = bmesh.new()
        bm.from_mesh(me)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        inside = [f for f in bm.faces if f.material_index == 3]
        if inside:
            bmesh.ops.reverse_faces(bm, faces=inside)
        bm.to_mesh(me)
        bm.free()
        return me

    def lines(self, mats, field):
        """The field: a bone for every line, so each grows out of the ring, swells and shrinks back down to it.
        field: [(first face, last, where it grows from, how far behind the rest it is)]"""
        arm = bpy.data.armatures.new('Field.rig')
        rig = bpy.data.objects.new('FieldRig', arm)
        bpy.context.scene.collection.objects.link(rig)
        bpy.context.view_layer.objects.active = rig
        bpy.ops.object.mode_set(mode='EDIT')
        for i, (_, _, at, _) in enumerate(field):
            b = arm.edit_bones.new(f'Line{i}')
            b.head, b.tail = V(at), V(at) + V((0, 0, 0.02))
        bpy.ops.object.mode_set(mode='OBJECT')
        obs = []
        for i, (a, b, *_) in enumerate(field):
            me = self.mesh(a, b)
            for m in mats:
                me.materials.append(m)
            ob = bpy.data.objects.new('Field', me)
            bpy.context.scene.collection.objects.link(ob)
            ob.vertex_groups.new(name=f'Line{i}').add(range(len(me.vertices)), 1, 'REPLACE')
            obs.append(ob)
        bpy.ops.object.select_all(action='DESELECT')
        for ob in obs:
            ob.select_set(True)
        bpy.context.view_layer.objects.active = obs[0]
        bpy.ops.object.join()
        obs[0].parent = rig
        obs[0].modifiers.new('rig', 'ARMATURE').object = rig
        act = bpy.data.actions.new('Glow')
        rig.animation_data_create()
        rig.animation_data.action = act
        for i, (_, _, _, lag) in enumerate(field):
            q = rig.pose.bones[f'Line{i}']
            for f in range(0, 73, 4):
                t = f / 72 - lag
                # (out, a throb at its biggest, and all the way back down to the ring)
                k = 0.5 - 0.5 * cos(2 * pi * t)
                k = 0.40 + 0.60 * k ** 0.9 + 0.06 * k ** 3 * sin(6 * pi * t)
                q.scale = (k,) * 3
                q.keyframe_insert('scale', frame=f)

    def save(self, parts, field=()):
        """parts: [(object's name, its first face, its last)]"""
        path = os.path.join(HERE, self.name + '.png')
        ImageEnhance.Brightness(self.atlas).enhance(1.12).quantize(200, dither=Image.Dither.NONE).convert('RGB').save(path, optimize=True)
        bpy.ops.wm.read_factory_settings(use_empty=True)
        bpy.context.scene.render.fps = 24
        img = bpy.data.images.load(path)
        img.pack()
        mats = []
        for glow in (0, 1, 2, 3):  # (2: see-through as well, for what's only light. 3: and only its far side, so it's behind the thing and not over it)
            mat = bpy.data.materials.new(self.name + ('', '.glow', '.light', '.halo')[glow])
            mat.use_nodes = True
            nt = mat.node_tree
            bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
            tex = nt.nodes.new('ShaderNodeTexImage')
            tex.image = img
            tex.interpolation = 'Closest'
            nt.links.new(tex.outputs['Color'], bs.inputs['Base Color'])
            if glow:
                nt.links.new(tex.outputs['Color'], bs.inputs['Emission Color'])
                bs.inputs['Emission Strength'].default_value = 1
            bs.inputs['Roughness'].default_value = 1
            if glow >= 2:
                bs.inputs['Alpha'].default_value = 0.22
                mat.surface_render_method = 'BLENDED'
                mat.use_backface_culling = True
            mats.append(mat)
        for n, a, b in parts:
            me = self.mesh(a, b)
            for m in mats:
                me.materials.append(m)
            ob = bpy.data.objects.new(n, me)
            bpy.context.scene.collection.objects.link(ob)
            if n in PULSE:  # (it's alive: it swells and sinks, once a second and a half, in a clip called Glow)
                act = bpy.data.actions.new('Glow')
                ob.animation_data_create()
                ob.animation_data.action = act
                for f in range(0, 37, 6):
                    k = 1 + PULSE[n][0] * (0.5 - 0.5 * cos(2 * pi * f / 36))
                    ob.scale = (k,) * 3
                    ob.keyframe_insert('scale', frame=f)
                    ob.rotation_euler = (0, math.radians(PULSE[n][1]) * f / 36, 0)
                    ob.keyframe_insert('rotation_euler', frame=f)
                for c in act.layers[0].strips[0].channelbags[0].fcurves:
                    for q in c.keyframe_points:
                        q.interpolation = 'LINEAR'
        if field:
            self.lines(mats, field)
        bpy.ops.export_scene.gltf(filepath=os.path.join(HERE, '..', self.name + '.glb'), export_format='GLB', export_yup=True, export_animations=True, export_force_sampling=True, export_animation_mode='ACTIONS')
        print(self.name, 'TRIS', sum(len(f) - 2 for f in self.faces))


# ================= the magnet: 12 cm across ================================================================================
m = Thing('Magnet')
# its carved face, unrolled: across is round it (from the top, clockwise), down is from the outside in
th, v = np.meshgrid(np.linspace(0, 2 * pi, 512), np.linspace(0, 1, 128))
rx, ry = 195 + (106 - 195) * v, 230 + (132 - 230) * v
m.atlas.paste(Image.fromarray(sample(440 + 8 * v + rx * np.sin(th), 675 - ry * np.cos(th))).resize((128, 40), Image.LANCZOS), (0, 0))
m.atlas.paste(quad(64, 24, (196, 610), (240, 590), (240, 800), (196, 790)), (0, 40))
m.atlas.paste(quad(24, 32, (425, 440), (475, 445), (475, 565), (430, 565)), (64, 40))
m.atlas.paste(quad(24, 32, (430, 795), (478, 795), (478, 905), (432, 905)), (88, 40))
hexs = m.flat((186, 190, 194), 0, 72)
field = m.flat((190, 84, 255), 8, 72)
R, Ri, D, n = 0.060, 0.0330, 0.0145, 16
sq = lambda x, y, w, h, i, j: ((x + w * i) / 128, 1 - (y + h * j) / 128)
for k in range(n):
    a, b = 2 * pi * k / n, 2 * pi * (k + 1) / n
    P = lambda r, t, y: (r * sin(t), y, r * cos(t))
    # (seen from the front, +X is on the right)
    u0, u1 = k / n * 0.99 + 0.004, (k + 1) / n * 0.99 + 0.004
    for y in (-D, D):
        m.face([P(R * 0.96, a, y), P(R * 0.96, b, y), P(Ri, b, y), P(Ri, a, y)], [sq(0, 0, 128, 40, u0, 0.06), sq(0, 0, 128, 40, u1, 0.06), sq(0, 0, 128, 40, u1, 0.95), sq(0, 0, 128, 40, u0, 0.95)])
        s = y * 0.84
        m.face([P(R * 0.96, a, y), P(R * 0.96, b, y), P(R, b, s), P(R, a, s)], hexs)
    g = (k % 4) / 4
    side = [sq(0, 40, 64, 24, g, 0.05), sq(0, 40, 64, 24, g + 0.25, 0.05), sq(0, 40, 64, 24, g + 0.25, 0.95), sq(0, 40, 64, 24, g, 0.95)]
    m.face([P(R, a, -D * 0.84), P(R, b, -D * 0.84), P(R, b, D * 0.84), P(R, a, D * 0.84)], side)
    m.face([P(Ri, a, -D), P(Ri, b, -D), P(Ri, b, D), P(Ri, a, D)], side)
# the copper wire round the top, the gold tape round the bottom
for up, x0 in ((1, 64), (-1, 88)):
    w, e = 0.0095, 0.0022
    zo, zi, y = up * (R + e), up * (Ri - e), D + e
    q = [sq(x0, 40, 24, 32, 0.08, 0.05), sq(x0, 40, 24, 32, 0.92, 0.05), sq(x0, 40, 24, 32, 0.92, 0.95), sq(x0, 40, 24, 32, 0.08, 0.95)]
    m.face([(-w, -y, zo), (w, -y, zo), (w, -y, zi), (-w, -y, zi)], q)
    m.face([(-w, y, zo), (w, y, zo), (w, y, zi), (-w, y, zi)], q)
    for z in (zo, zi):
        m.face([(-w, -y, z), (w, -y, z), (w, y, z), (-w, y, z)], q)
    for x in (-w, w):
        m.face([(x, -y, zo), (x, y, zo), (x, y, zi), (x, -y, zi)], q)
body = len(m.faces)
# its field, like the Groom's own plot of one: the real field of a coil the ring's size (Biot-Savart), its lines
# traced through the middle and back round the outside, and brighter where it's stronger
COIL = 0.0465
turn_ = np.linspace(0, 2 * pi, 181)[:-1]
wire = np.stack([COIL * np.cos(turn_), COIL * np.sin(turn_), 0 * turn_], 1)
bits = np.stack([-np.sin(turn_), np.cos(turn_), 0 * turn_], 1) * COIL * (turn_[1] - turn_[0])


def B(r, y):
    """The field r out from the axis and y along it: (out, along)."""
    d = np.array([r, 0, y]) - wire
    b = (np.cross(bits, d) / np.linalg.norm(d, axis=1)[:, None] ** 3).sum(0)
    return np.array([b[0], b[2]])


def trace(r0, far=None):
    """One line, from the middle of the hole till it's level with the ring again outside it (or `far` away)."""
    p, way = np.array([r0, 0.0]), [np.array([r0, 0.0])]
    u = lambda q: (lambda b: b / np.linalg.norm(b))(B(*q))
    for _ in range(1400):
        h = 0.0006 + 0.012 * max(0, np.hypot(p[0] - COIL, p[1]) - 0.012)
        p = p + h * u(p + h / 2 * u(p))
        way.append(p)
        if (far and np.hypot(*p) > far) or (p[1] <= 0 and p[0] > COIL):
            break
    return np.array(way)


def seed(R):
    """Where in the hole the line that comes back R out starts."""
    lo, hi = 0.002, 0.034
    for _ in range(11):
        k = (lo + hi) / 2
        lo, hi = (k, hi) if trace(k)[-1][0] > R else (lo, k)
    return (lo + hi) / 2


# weak to strong: nearly black, purple, then hot pink-white
ramp = [(48, 10, 78), (74, 16, 118), (104, 24, 164), (138, 36, 212), (172, 58, 246), (200, 92, 255), (226, 146, 255), (252, 214, 255)]
shade = [m.flat(c, 16 + 8 * k, 72) for k, c in enumerate(ramp)]
top = np.linalg.norm(B(0.030, 0))


def line(way2, a, thick):
    """A line given as (out, along), a round the ring."""
    c = V((sin(a), 0, cos(a)))
    way = [c * float(r) + V((0, float(y), 0)) for r, y in way2]
    for k in range(len(way) - 1):
        q = (way2[k] + way2[k + 1]) / 2
        g = (math.log10(np.linalg.norm(B(*q)) / top) + 2.3) / 2.2
        ends = [way[max(0, k - 1)], way[k], way[k + 1], way[min(len(way) - 1, k + 2)]]
        rings = []
        for i in (1, 2):
            t = (ends[i + 1] - ends[i - 1]).normalized().to_track_quat('-Z', 'Y')
            rings.append([ends[i] + t @ V((thick * sin(2 * pi * n / 3), thick * cos(2 * pi * n / 3), 0)) for n in range(3)])
        for n in range(3):
            m.face([rings[0][n], rings[0][(n + 1) % 3], rings[1][(n + 1) % 3], rings[1][n]], shade[max(0, min(7, int(g * 8)))], 1)


def few(way, n):
    """The same line in n steps, short ones where it bends."""
    d = np.diff(way, axis=0)
    L = np.linalg.norm(d, axis=1)
    bend = np.abs(np.diff(np.unwrap(np.arctan2(d[:, 1], d[:, 0])), prepend=0))
    bend[0] = 0
    s_ = np.concatenate([[0], np.cumsum(L / L.sum() + 1.5 * bend / max(1e-9, bend.sum()))])
    at = np.linspace(0, s_[-1], n + 1)
    return np.stack([np.interp(at, s_, way[:, i]) for i in (0, 1)], 1)


FIELD = []
ROUND = 6  # (few enough to see each one: the Groom, Dec 25)
for level, (R, n) in enumerate(((0.078, 6), (0.115, 8), (0.185, 10))):
    half = few(trace(seed(R)), n)
    whole = np.concatenate([(half * (1, -1))[::-1], half[1:]])
    for q in range(ROUND):
        a = 2 * pi * (q + 0.5 * (level % 2)) / ROUND
        first = len(m.faces)
        line(whole, a, 0.00140 + 0.00015 * level)
        FIELD.append((first, len(m.faces), V((sin(a), 0, cos(a))) * COIL, 0.07 * level + 0.05 * sin(a * 2)))
# and the ones up the middle, that go off into the distance
for q in range(2):
    a = 2 * pi * (q + 0.25) / 2
    half = few(trace(0.0065, 0.26), 8)
    first = len(m.faces)
    line(np.concatenate([(half * (1, -1))[::-1], half[1:]]), a, 0.0016)
    FIELD.append((first, len(m.faces), V((0, 0, 0)), 0.2))
m.save([('Magnet', 0, body)], FIELD)

# ================= the power supply: 25 cm wide ===============================================================================
p = Thing('PowerSupply')
p.atlas.paste(quad(72, 72, (900, 540), (1276, 492), (1276, 868), (903, 945)), (0, 0))
p.atlas.paste(quad(36, 72, (793, 530), (900, 572), (904, 925), (795, 868)), (72, 0))
p.atlas.paste(quad(48, 16, (905, 520), (1230, 488), (1230, 497), (905, 530)), (0, 72))
steel, brown, black, copper = p.flat((150, 154, 156), 0, 96), p.flat((72, 60, 50), 8, 96), p.flat((38, 38, 40), 16, 96), p.flat((178, 62, 44), 24, 96)
W, H, Dp, C = 0.125, 0.118, 0.062, 0.022
oct_ = [(-W + C, H), (W - C, H), (W, H - C), (W, -H + C), (W - C, -H), (-W + C, -H), (-W, -H + C), (-W, H - C)]
fu = lambda x, z: ((0.5 + x / (2 * W)) * 71 / 128, 1 - (0.5 - z / (2 * H)) * 71 / 128)
p.face([(x, -Dp, z) for x, z in oct_], [fu(x, z) for x, z in oct_])
p.face([(x, Dp, z) for x, z in oct_], [sq(72, 0, 36, 72, 0.5 + x / (2 * W) * 0.96, 0.5 - z / (2 * H) * 0.45) for x, z in oct_])
for k in range(8):
    (x0, z0), (x1, z1) = oct_[k], oct_[(k + 1) % 8]
    if k in (2, 6):
        t = [sq(72, 0, 36, 72, i, j) for i, j in ((0.97, 0.08), (0.97, 0.94), (0.03, 0.94), (0.03, 0.08))]
        if z1 > z0:
            t = [t[1], t[0], t[3], t[2]]
    else:
        t = [sq(0, 72, 48, 16, i, j) for i, j in ((0.05, 0.9), (0.95, 0.9), (0.95, 0.1), (0.05, 0.1))]
    p.face([(x0, -Dp, z0), (x1, -Dp, z1), (x1, Dp, z1), (x0, Dp, z0)], t)
# the round window: a rim stood out from the front, and the glass in it, alight
cx, cz, r0, r1, n = 0.0125, -0.003, 0.083, 0.070, 12
for k in range(n):
    a, b = 2 * pi * (k + 0.5) / n, 2 * pi * (k + 1.5) / n
    Q = lambda r, t, y: (cx + r * sin(t), y, cz + r * cos(t))
    f = lambda q: fu(q[0], q[2])
    o0, o1, i0, i1 = Q(r0, a, -Dp - 0.010), Q(r0, b, -Dp - 0.010), Q(r1, a, -Dp - 0.010), Q(r1, b, -Dp - 0.010)
    p.face([Q(r0, a, -Dp), Q(r0, b, -Dp), o1, o0], steel)
    p.face([o0, o1, i1, i0], [f(o0), f(o1), f(i1), f(i0)])
    p.face([i0, i1, (cx, -Dp - 0.022, cz)], [f(i0), f(i1), f((cx, 0, cz))], 1)
# handle
for s in (-1, 1):
    p.tube([(s * 0.056, 0, H - 0.002), (s * 0.056, 0, H + 0.034), (s * 0.044, 0, H + 0.047)], 0.0085, 4, steel)
p.tube([(-0.050, 0, H + 0.047), (0.050, 0, H + 0.047)], 0.0115, 6, brown)
# torn-off cables
for way in ([(-W, -0.028, -0.055), (-W - 0.020, -0.034, -0.062), (-W - 0.028, -0.040, -0.095), (-W - 0.045, -0.046, -0.112)], [(-W, 0.012, -0.055), (-W - 0.026, 0.012, -0.058), (-W - 0.030, 0.006, -0.110), (-W - 0.018, 0.0, -0.135)], [(W, 0.0, -0.030), (W + 0.022, -0.004, -0.040), (W + 0.020, -0.010, -0.095), (W + 0.006, -0.020, -0.125)]):
    p.tube(way, 0.0068, 4, black)
    d = (V(way[-1]) - V(way[-2])).normalized()
    p.tube([way[-1], V(way[-1]) + d * 0.016 + V((0, -0.004, 0))], [0.003, 0.0008], 3, copper)
body = len(p.faces)
# its glow: yellow, all round it, thinner further out
gold = p.flat((255, 196, 24), 32, 96)
for k in range(5):
    g = 0.018 + 0.021 * k
    rows = []
    for v in range(1, 6):
        a = pi * v / 6
        row = []
        for u in range(10):
            b = 2 * pi * (u + 0.5) / 10
            # (a box's shape near the box, rounder the further out it is)
            sq_ = lambda t, e: math.copysign(abs(t) ** e, t)
            e = 0.45 + 0.12 * k
            row.append(((W + g) * sq_(sin(b), e) * sin(a) ** e, (Dp + g + 0.012) * sq_(cos(b), e) * sin(a) ** e, 0.012 + (H + 0.018 + g) * sq_(cos(a), e)))
        rows.append(row)
    for top, z in ((rows[0], 1), (rows[-1], -1)):
        t = (0, 0, 0.012 + z * (H + 0.018 + g))
        for u in range(10):
            p.face([top[u], top[(u + 1) % 10], t], gold, 3)
    for a, b in zip(rows, rows[1:]):
        for u in range(10):
            p.face([a[u], a[(u + 1) % 10], b[(u + 1) % 10], b[u]], gold, 3)
p.save([('PowerSupply', 0, body), ('Aura', body, None)])
