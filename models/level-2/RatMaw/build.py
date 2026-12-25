# A rat off the Control Group, as it looks when it's on YOU: one great open mouth, teeth and all, pointed at the lens.
# Drawn right up against the camera (js/maws.js). +Z in the .glb is towards whoever's looking. The mouth's about 1 m high; the game sizes it.
#   python3 atlas.py && python build.py      (python: one with bpy 4.3 in it; pip install bpy==4.3.0 on Python 3.11). Writes ../RatMaw.glb and .blend
import os, sys
import bpy
from math import sin, cos, pi, tau, radians, hypot
from mathutils import Vector as V, Quaternion as Q
import random as R
R.seed(5)
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.fps = 24

# (x: right as you look out of it, f: towards you, u: up) → Blender's
def B(x, f, u): return V((x, -f, u))
P, W, C, F, U = [], [], [], [], []
bones = {}
def rot(x=0, y=0, z=0): return Q((0, 0, 1), radians(z)) @ Q((0, 1, 0), radians(y)) @ Q((1, 0, 0), radians(x))
def bone(n, head, tail, parent): bones[n] = (V(head), V(tail), parent); return n
def pt(p, w, c=1.0):
    P.append(V(p)); W.append({w: 1.0} if isinstance(w, str) else w); C.append((c, c, c) if isinstance(c, (int, float)) else c); return len(P) - 1
def face(ids, uv): F.append(ids); U.append([(x / 128, 1 - y / 128) for x, y in uv])
def box(r, u, v): return (r[0] + (r[2] - r[0]) * (.02 + .96 * u), r[1] + (r[3] - r[1]) * (.02 + .96 * v))
FUR, LIP, GUM, THROAT, TONGUE, TOOTH, SPIT, EAR, PAW, EYE, NOSE, CLAW = (0, 0, 64, 64), (64, 0, 128, 40), (0, 64, 64, 96), (0, 96, 64, 128), (64, 40, 96, 72), (96, 40, 112, 72), (112, 40, 128, 72), (64, 72, 96, 104), (96, 72, 128, 104), (64, 104, 88, 128), (88, 104, 104, 128), (104, 104, 128, 128)

bone('Root', B(0, -1.2, 0), B(0, -1, 0), None)
bone('Neck', B(0, -1.0, 0), B(0, -.5, 0), 'Root')
bone('Skull', B(0, -.45, .05), B(0, .2, .25), 'Neck')
bone('Jaw', B(0, -.38, -.05), B(0, .2, -.45), 'Skull')
bone('Snout', B(0, .1, .42), B(0, .45, .48), 'Skull')

def ease(a, b, x):
    k = max(0, min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k)
def hold(q, snout=False):  # q: cos of how far round from the top
    j = 1 - ease(-.4, .4, q)
    if j <= .001: return {'Snout': .7, 'Skull': .3} if snout and q > .75 else {'Skull': 1.0}
    if j >= .999: return {'Jaw': 1.0}
    return {'Jaw': j, 'Skull': 1 - j}

# --- the head: rings from its shoulders forward to the lips, and back in, down its throat ---
N = 24
# (half width, up, down, forward at the top, at the corners of its mouth, at the chin, shade, rough)
RINGS = [(.70, .62, .60, -1.25, -1.25, -1.25, .5, .03), (.74, .70, .60, -.62, -.62, -.66, .72, .05), (.64, .70, .60, -.12, -.30, -.18, .92, .04), (.50, .60, .64, .22, -.12, .12, 1.0, .02),
         (.445, .50, .60, .40, -.03, .25, .95, .012), (.40, .43, .53, .40, -.05, .27, .9, 0), (.35, .34, .45, .26, -.12, .17, .8, 0), (.27, .25, .33, .0, -.24, -.02, .55, 0), (.19, .17, .2, -.32, -.42, -.34, .3, 0), (.07, .07, .07, -.62, -.62, -.62, .1, 0)]
def ring(j, t):
    rx, up, dn, ft, fs, fb, sh, rough = RINGS[j]
    q, s = cos(t), sin(t)
    a = abs(q) ** 1.35
    f = fs + ((ft if q > 0 else fb) - fs) * a
    # (squarer than round at the bottom, and drawn in to its nose at the top)
    x = rx * s * (1 - (.20 if j in (3, 4) else .06) * max(0, q) ** 2)
    return B(x, f, (up if q > 0 else dn) * q)
rows = []
for j in range(len(RINGS)):
    row = []
    for k in range(N):
        t = tau * k / N; q = cos(t)
        p = ring(j, t); r = RINGS[j][7]
        p = p + V((R.uniform(-r, r), R.uniform(-r, r), R.uniform(-r, r)))
        w = {'Neck': 1.0} if j == 0 else ({'Neck': .45, 'Skull': .55} if j == 1 else hold(q, j in (3, 4, 5)))
        if j >= 8: w = {'Skull': 1.0}
        row.append(pt(p, w, RINGS[j][6] * (.86 + .14 * q)))
    rows.append(row)
SKIN = [(FUR, 1, .5), (FUR, .5, 0), (LIP, 1, .62), (LIP, .62, .12), (LIP, .12, 0), (GUM, 0, .3), (GUM, .3, .8), (THROAT, 0, .45), (THROAT, .45, 1)]
for j in range(len(RINGS) - 1):
    tex, v0, v1 = SKIN[j]
    rep = 2 if tex in (FUR, LIP) else 1
    for k in range(N):
        l = (k + 1) % N
        a = (k * rep % N) / N; b = a + rep / N
        face([rows[j][k], rows[j][l], rows[j + 1][l], rows[j + 1][k]], [box(tex, a, v0), box(tex, b, v0), box(tex, b, v1), box(tex, a, v1)])

face(rows[-1], [box(THROAT, .5, 1)] * N) # (no light at the end of it)

# --- teeth: curved, four-sided, and all of them coming at you ---
def tooth(p, d, inward, size, r, w, bend=.35, seg=3, shade=1.0):
    d = V(d).normalized(); side = d.cross(V(inward)).normalized(); front = side.cross(d).normalized()
    prev = None
    for i in range(seg):
        v = i / seg
        c = V(p) + d * size * v + front * -bend * size * v * v
        rr = r * (1 - v * .72)
        row = [pt(c + side * rr * a + front * rr * .75 * b, w, shade * (.62 + .38 * v)) for a, b in ((1, 0), (0, 1), (-1, 0), (0, -1))]
        if prev:
            for k in range(4):
                l = (k + 1) % 4
                face([prev[k], prev[l], row[l], row[k]], [box(TOOTH, k % 2, pv), box(TOOTH, (k % 2) ^ 1, pv), box(TOOTH, (k % 2) ^ 1, v), box(TOOTH, k % 2, v)])
        prev, pv = row, v
    tip = pt(V(p) + d * size + front * -bend * size, w, shade)
    for k in range(4): face([prev[k], prev[(k + 1) % 4], tip], [box(TOOTH, 0, pv), box(TOOTH, 1, pv), box(TOOTH, .5, 1)])
def gum(j, t, k=.5):
    return ring(j, t).lerp(ring(j + 1, t), k)
for top in (True, False):
    base = 0 if top else pi
    # the great front pair: a rat's, and too long
    for s in (-1, 1):
        t = base + s * (.17 if top else .15)
        p = gum(5, t, .15)
        q = cos(t)
        tooth(p, B(-s * .02, .80, -.72 if top else .62), B(0, .3, -1 if top else 1), .50 if top else .42, .078, hold(q, top), .22 if top else .3, 4, 1.05)
    # the rest of them, down to the corners, no two the same
    for s in (-1, 1):
        for i in range(6):
            a = .46 + i * .235
            t = base + s * a
            p = gum(5, t, .3); q = cos(t)
            inn = B(-sin(t), 0, -q)
            size = (.33 - .026 * i) * R.uniform(.75, 1.22)
            tooth(p, B(-sin(t) * .62, .95 + R.uniform(-.15, .15), -q * .62) + V((R.uniform(-.14, .14), 0, R.uniform(-.1, .1))), inn, size, .056 - .004 * i, hold(q), .3)
        # and a row behind that, pointing the way you'd go
        for i in range(6):
            t = base + s * (.13 + i * .25); q = cos(t)
            p = gum(6, t, .35)
            tooth(p, B(-sin(t) * .9, .75, -q * .9), B(-sin(t), 0, -q), .19 * R.uniform(.8, 1.25), .036, hold(q), .3, 2, .82)

# --- its tongue ---
last = None; par = 'Jaw'
T = [(-.42, -.20, .13), (-.18, -.25, .135), (.06, -.27, .12), (.28, -.25, .095), (.46, -.18, .06)]
for i, (f, u, r) in enumerate(T):
    w = par if i == len(T) - 1 else bone('Tongue%d' % i, B(0, f, u), B(0, T[i + 1][0], T[i + 1][1]), par); par = w
    row = [pt(B(r * a, f, u + r * .42 * b - (.02 if a == 0 and b > 0 else 0)), w, .5 + .13 * i) for a, b in ((1, 0), (.55, 1), (0, .75), (-.55, 1), (-1, 0), (0, -1))]
    if last:
        for k in range(6):
            l = (k + 1) % 6; g = lambda q: min(1, q / 4) if q < 5 else .5
            face([last[k], last[l], row[l], row[k]], [box(TONGUE, g(k), (i - 1) / 4), box(TONGUE, g(l), (i - 1) / 4), box(TONGUE, g(l), i / 4), box(TONGUE, g(k), i / 4)])
    last = row
face(last, [box(TONGUE, .5 + .3 * cos(k), .9) for k in range(6)])

# --- spit, strung from the top teeth to the bottom ones ---
for x, f in ((-.21, .20), (.12, .30), (.25, .12)):
    a = B(x, f, .22); c = B(x * 1.12, f - .04, -.30); m = a.lerp(c, .5)
    e = B(.011, 0, 0)
    top = [pt(a - e * 1.6, 'Skull', 1), pt(a + e * 1.6, 'Skull', 1)]
    mid = [pt(m - e * .4, {'Skull': .5, 'Jaw': .5}, .9), pt(m + e * .4, {'Skull': .5, 'Jaw': .5}, .9)]
    bot = [pt(c - e, 'Jaw', 1), pt(c + e, 'Jaw', 1)]
    for p, q in ((top, mid), (mid, bot)): face([p[0], p[1], q[1], q[0]], [box(SPIT, 0, 0), box(SPIT, 1, 0), box(SPIT, 1, 1), box(SPIT, 0, 1)])

# --- its face: eyes, nose, ears, whiskers, and a brow to scowl with ---
def ball(c, r, w, tex, look, n=8, sh=1.0):
    look = V(look).normalized(); x = look.cross(V((0, 0, 1))).normalized(); y = x.cross(look)
    prev = [pt(V(c) + look * r, w, sh)]; pr = 0
    for a, rad in ((.75, .42), (1.5, 1.0)):
        row = [pt(V(c) + (look * cos(a) + (x * cos(tau * k / n) + y * sin(tau * k / n)) * sin(a)) * r, w, sh * (1 if a < 1 else .7)) for k in range(n)]
        for k in range(n):
            l = (k + 1) % n; g = lambda q, z: box(tex, .5 + .5 * z * cos(tau * q / n), .5 - .5 * z * sin(tau * q / n))
            if len(prev) == 1: face([prev[0], row[k], row[l]], [box(tex, .5, .5), g(k, rad), g(l, rad)])
            else: face([prev[k], row[k], row[l], prev[l]], [g(k, pr), g(k, rad), g(l, rad), g(l, pr)])
        prev, pr = row, rad
for s in (-1, 1):
    n = '.L' if s > 0 else '.R'
    ball(B(s * .30, .14, .60), .115, 'Skull', EYE, B(s * .30, 1, .12))
    # (a lid of skin, down over the inside of it)
    a = [pt(B(s * x, f, u), 'Skull', c) for x, f, u, c in ((.10, .32, .60, .7), (.24, .31, .665, .8), (.44, .16, .755, .9), (.40, -.04, .80, .9), (.12, .02, .76, .8))]
    face(a, [box(LIP, u, v) for u, v in ((.1, .4), (.4, .3), (.9, .4), (.9, 1), (.1, 1))])
    ear = bone('Ear' + n, B(s * .42, -.35, .72), B(s * .66, -.42, .94), 'Skull')
    c = B(s * .62, -.38, .86); K = 11
    # (folded back and chewed, the one more than the other)
    bit = [1, 1.05, .98, 1.08, 1.0, .9, .85, .9, 1, 1, .95] if s > 0 else [1, .98, .55, 1.1, .72, .95, .85, .9, 1, .8, 1]
    rim = [pt(c + rot(0, s * 38, 0) @ B(.17 * bit[k] * cos(tau * k / K) * s, -.10 * abs(sin(tau * k / K)), .27 * bit[k] * sin(tau * k / K)), ear, .8 if k % 3 else .6) for k in range(K)]
    mid = pt(c + B(-s * .04, -.10, -.04), ear, .55)
    for k in range(K): face([rim[k], rim[(k + 1) % K], mid], [box(EAR, .5 + .5 * cos(tau * k / K), .5 - .5 * sin(tau * k / K)), box(EAR, .5 + .5 * cos(tau * (k + 1) / K), .5 - .5 * sin(tau * (k + 1) / K)), box(EAR, .5, .6)])
    for i in range(4):
        p = B(s * .24, .33, .47 - .05 * i); e = B(s * (.86 + .06 * (i % 2)), .42 - .08 * i, .62 - .19 * i)
        m = p.lerp(e, .5) + B(0, .08, .05)
        q = [pt(p + B(0, 0, .010), 'Snout', .55), pt(p - B(0, 0, .010), 'Snout', .55), pt(m - B(0, 0, .007), 'Snout', .6), pt(m + B(0, 0, .007), 'Snout', .6), pt(e, 'Snout', .8)]
        face(q[:4], [box(SPIT, a, b) for a, b in ((0, 0), (0, 1), (1, 1), (1, 0))]); face([q[3], q[2], q[4]], [box(SPIT, a, b) for a, b in ((0, 0), (0, 1), (1, 1))])
ball(B(0, .40, .54), .095, 'Snout', NOSE, B(0, 1, .25), 6)

# --- its fists: up either side, and into you ---
def tube(rows, n, tex, ends):
    prev = None
    for i, (p, r, w, sh) in enumerate(rows):
        dd = (V(rows[min(i + 1, len(rows) - 1)][0]) - V(rows[max(0, i - 1)][0])).normalized()
        x = dd.cross(V((.13, .3, 1))).normalized(); y = x.cross(dd)
        row = [pt(V(p) + (x * cos(tau * k / n) + y * sin(tau * k / n)) * r, w, sh) for k in range(n)]
        if prev:
            t, a, b = tex[i - 1]
            for k in range(n):
                l = k + 1; face([prev[k], prev[l % n], row[l % n], row[k]], [box(t, k / n, a), box(t, l / n, a), box(t, l / n, b), box(t, k / n, b)])
        prev = row
for s in (-1, 1):
    n = '.L' if s > 0 else '.R'
    a, b, c = B(s * .62, -.75, -.42), B(s * .98, -.25, -.62), B(s * .80, .42, -.50)
    up = bone('Arm' + n, a, b, 'Neck'); lo = bone('Fore' + n, b, c, up); paw = bone('Paw' + n, c, c + B(-s * .05, .2, .08), lo)
    tube([(a, .20, up, .55), (a.lerp(b, .6), .16, up, .75), (b, .115, lo, .85), (b.lerp(c, .7), .07, lo, 1), (c, .065, paw, 1)], 6, [(FUR, 1, .6), (FUR, .6, .3), (FUR, .3, 0), (PAW, .6, 1)], None)
    palm = c + B(0, .07, .02)
    ball(palm, .095, paw, PAW, B(0, 1, .2), 6)
    for i in range(4):
        z = (i - 1.5)
        k0 = palm + B(z * .055, .03, .045 - .012 * abs(z)); k1 = k0 + B(z * .055, .10, .11 - .02 * abs(z)); k2 = k1 + B(z * .015, .12, -.02); k3 = k2 + B(0, .10, -.10)
        fin = bone('Claw%d' % i + n, k0, k1, paw)
        tube([(k0, .030, paw, .9), (k1, .026, fin, 1), (k2, .020, fin, 1)], 4, [(PAW, .1, .5), (PAW, .5, .9)], None)
        q = [pt(k2 + V(e) * .021, fin, .8) for e in ((1, 0, 0), (-.5, 0, .9), (-.5, 0, -.9))]; tip = pt(k3, fin, 1.1)
        for j in range(3): face([q[j], q[(j + 1) % 3], tip], [box(CLAW, 0, 0), box(CLAW, 1, 0), box(CLAW, .5, 1)])

# --- and it's not the only one in there: the rest of them it's grown into, and they want some ---
KIDS = [(-.62, -.18, .60, -38, 26, .40), (.70, -.22, .36, 40, 12, .44), (-.74, -.20, -.06, -46, -6, .42), (.62, -.24, -.50, 34, -30, .38), (-.44, -.24, -.70, -22, -38, .36)]
for i, (x, f, u, yaw, pitch, z) in enumerate(KIDS):
    o = B(x, f, u); q = rot(-pitch, 0, yaw)
    def v(a, b, c): return o + (q @ B(a, b, c)) * z
    rat = bone('Rat%d' % i, o, v(0, .5, 0), 'Skull'); jaw = bone('RatJaw%d' % i, v(0, .0, -.08), v(0, .5, -.3), rat)
    n = 7
    for w, up in ((rat, 1), (jaw, -1)):
        prev = None
        # (each half: over the top of it, and across the roof of its mouth)
        for j, (y, rx, h, c) in enumerate(((-.35, .40, .42, .55), (.05, .37, .38, .85), (.42, .22, .22, 1), (.74 if up > 0 else .60, .09, .10, 1))):
            lift = up * (.02 + .30 * max(0, y))
            row = [pt(v(rx * cos(pi * k / (n - 1)), y, lift + up * h * sin(pi * k / (n - 1)) * (1 if up > 0 else .62)), w, c * (1 if up > 0 else .75)) for k in range(n)]
            if prev:
                for k in range(n - 1): face([prev[k], prev[k + 1], row[k + 1], row[k]], [box(FUR if j < 2 else LIP, k / n, 1 - (j - 1) / 3), box(FUR if j < 2 else LIP, (k + 1) / n, 1 - (j - 1) / 3), box(FUR if j < 2 else LIP, (k + 1) / n, 1 - j / 3), box(FUR if j < 2 else LIP, k / n, 1 - j / 3)])
                face([prev[0], prev[-1], row[-1], row[0]], [box(GUM, 0, 1 - (j - 1) / 3), box(GUM, 1, 1 - (j - 1) / 3), box(GUM, 1, 1 - j / 3), box(GUM, 0, 1 - j / 3)])
            prev = row
        face(prev, [box(NOSE if up > 0 else LIP, k / n, .3) for k in range(n)])
        for m in (-1, 1):
            for y, big in ((.66 if up > 0 else .54, .30), (.44, .19), (.22, .16)):
                rx = .37 + (.09 - .37) * max(0, (y - .05)) / .69
                tooth(v(m * rx * (.5 if big > .25 else .85), y, up * (.02 + .3 * y)), q @ B(-m * .12, .55, -up), q @ B(0, 1, 0), big * z, .05 * z, w, .15, 2, 1)
    for m in (-1, 1):
        ball(v(m * .25, .22, .33), .10 * z, rat, EYE, q @ B(m * .8, .7, .5), 6)
        e = [pt(v(m * a, b, c), rat, s) for a, b, c, s in ((.16, -.12, .40, .7), (.12, -.14, .68, .95), (.34, -.12, .80, 1), (.50, -.12, .62, .95), (.38, -.12, .36, .7))]
        face(e, [box(EAR, a, b) for a, b in ((.3, 1), (0, .4), (.5, 0), (1, .4), (.8, 1))])

# ---------- into Blender ----------
arm = bpy.data.armatures.new('RatMaw'); rig = bpy.data.objects.new('RatMaw', arm); sc.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode='EDIT')
for n, (h, t, p) in bones.items():
    e = arm.edit_bones.new(n); e.head, e.tail = h, t
    if p: e.parent = arm.edit_bones[p]
bpy.ops.object.mode_set(mode='OBJECT')
me = bpy.data.meshes.new('RatMaw.mesh'); me.from_pydata([tuple(p) for p in P], [], F); me.update()
ob = bpy.data.objects.new('RatMaw.body', me); sc.collection.objects.link(ob)
uv = me.uv_layers.new(); col = me.color_attributes.new('Shade', 'FLOAT_COLOR', 'POINT')
for poly, t in zip(me.polygons, U):
    for i, q in zip(poly.loop_indices, t): uv.data[i].uv = q
for i, c in enumerate(C): col.data[i].color = (*[min(1, max(0, k)) ** 1.6 for k in c], 1)
me.color_attributes.active_color = col; me.color_attributes.render_color_index = 0
for n in bones:
    g = ob.vertex_groups.new(name=n)
    for i, w in enumerate(W):
        if n in w: g.add([i], w[n], 'REPLACE')
ob.parent = rig; ob.modifiers.new('Skin', 'ARMATURE').object = rig
bpy.context.view_layer.objects.active = ob; ob.select_set(True)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.quads_convert_to_tris(); bpy.ops.object.mode_set(mode='OBJECT')
mat = bpy.data.materials.new('Maw'); mat.use_nodes = True; nt = mat.node_tree
tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = bpy.data.images.load(os.path.join(HERE, 'RatMaw.png')); tx.image.pack(); tx.interpolation = 'Closest'
nt.links.new(tx.outputs[0], nt.nodes['Principled BSDF'].inputs[0]); nt.nodes['Principled BSDF'].inputs['Roughness'].default_value = .8
me.materials.append(mat)
print('TRIANGLES', len(me.polygons), 'BONES', len(bones))

# ---------- how it moves ----------
# turn a bone about the model's own axes: x + tips it up (its nose to the ceiling), y rolls it, z turns it
rig.animation_data_create()
for pb in rig.pose.bones: pb.rotation_mode = 'QUATERNION'
def pose(turns, moves, f):
    for pb in rig.pose.bones:
        rest = pb.bone.matrix_local.to_quaternion()
        t = turns.get(pb.name, (0, 0, 0))
        q = rest.inverted() @ rot(-t[0], t[1], t[2]) @ rest
        if pb.name in was and was[pb.name].dot(q) < 0: q.negate()
        was[pb.name] = q; pb.rotation_quaternion = q; pb.keyframe_insert('rotation_quaternion', frame=f)
        if pb.name in ('Neck', 'Root'):
            pb.location = rest.inverted() @ B(*moves.get(pb.name, (0, 0, 0))); pb.keyframe_insert('location', frame=f)
def bump(t, a, b, c, d): return ease(a, b, t) * (1 - ease(c, d, t))
SIDES = (('.L', 1), ('.R', -1))
def common(t, a, turns, frantic, open_):
    """What never stops: the rest of them snapping, its tongue, its ears, its claws working in. t: 0 to 1 round the loop, a: that in radians"""
    for i in range(5):
        turns['Tongue%d' % i] = (8 * sin(a * 2 - i * .9) + 5 * frantic * sin(a * 4 + i), 0, 9 * sin(a * 2 + 1 - i * .8) + 7 * sin(a * 3 - i))
        k = 2 + i % 2 + 2 * int(frantic)
        snap = max(0, sin(a * k + i * 2.1)) ** 2
        turns['Rat%d' % i] = (9 * sin(a * k + i * 1.7) + 8 * snap, 0, 13 * sin(a * (1 + i % 3) + i))
        turns['RatJaw%d' % i] = (14 - 30 * snap, 0, 0)
    for n, s in SIDES:
        turns['Ear' + n] = (0, s * 9 * sin(a * 3 + s), 12 * sin(a * 2 + s))
def clip(name, frames, fn):
    global was
    was = {}; act = bpy.data.actions.new(name); act.use_fake_user = True; rig.animation_data.action = act
    for f in range(frames + 1):
        turns, moves = fn(f / frames, f)
        pose(turns, moves, f + 1)
    rig.animation_data.action = None

# On you: rears back with its mouth as wide as it goes, throws itself at the lens, sinks them in, and worries at it like a dog with a sock. Two bites, not the same.
# It never shuts its mouth: the most it closes is on you
def gnaw(speed):
    def fn(t, f):
        a = tau * t; turns, moves = {}, {'Neck': [0, 0, 0]}
        common(t, a, turns, speed > 1, 1)
        up = jaw = yaw = roll = fwd = 0
        for off, s, big in ((0, 1, 1), (.5, -1, .82)):
            u = ((t - off) % 1) * 2  # (0 to 1 for this one's half; over 1, it's the other's)
            if u >= 1: continue
            rear = bump(u, 0, .22, .26, .38); lunge = bump(u, .24, .38, .72, 1.0); bite = bump(u, .34, .42, .60, .80)
            tear = bump(u, .42, .50, .70, .84) * sin(u * tau * 5.0)
            up += (13 * rear - 7 * lunge) * big; jaw += (-15 * rear - 4 * lunge + 27 * bite) * big
            yaw += s * (6 * rear + 3 * lunge) * big + 10 * tear; roll += s * 8 * lunge * big + 9 * tear
            fwd += (-.18 * rear + .36 * lunge) * big
        shiver = sin(a * 12) * 1.2
        turns['Neck'] = (up * .35, roll * .4, yaw * .5); turns['Skull'] = (up * .65 + shiver, roll * .6, yaw * .5)
        turns['Jaw'] = (jaw - 4 + shiver, 0, -yaw * .35)
        turns['Snout'] = (7 + 5 * sin(a * 6), 0, 5 * sin(a * 5))  # (sniffing at you, its lip curled up off its teeth)
        moves['Neck'] = (0, fwd, .02 * sin(a * 2))
        for n, s in SIDES:
            c = sin(a * 2 + (0 if s > 0 else pi)); dig = max(0, c)
            turns['Arm' + n] = (10 * c, 0, -s * 5 * c); turns['Fore' + n] = (9 * c - 8 * dig, 0, s * 6 * dig); turns['Paw' + n] = (-16 * dig + 8, 0, 6 * s * c)
            for i in range(4): turns['Claw%d' % i + n] = (-20 * dig + 6 * sin(a * 4 + i), 0, 0)
        return turns, moves
    return fn
# Landing on you: from shut to all the way open, paws first
def latch(t, f):
    a = tau * t; turns = {}; common(t, a, turns, True, 1)
    o = ease(.05, .5, t); over = bump(t, .3, .55, .6, 1)
    turns['Neck'] = (10 * over, 0, 0); turns['Skull'] = (-14 * (1 - o) + 10 * over, 0, 0)
    turns['Jaw'] = (30 * (1 - o) - 12 * over - 4 * o, 0, 0); turns['Snout'] = (7 * o, 0, 0)
    for n, s in SIDES:
        turns['Arm' + n] = (24 * bump(t, 0, .3, .35, .8), 0, 0); turns['Fore' + n] = (26 * bump(t, 0, .3, .35, .8), 0, 0); turns['Paw' + n] = (8 * o, 0, 0)
        for i in range(4): turns['Claw%d' % i + n] = (26 * (1 - o), 0, 0)
    return turns, {'Neck': (0, -.35 * (1 - ease(.1, .6, t)) + .12 * over, 0)}
# Knocked off: head back, screaming
def off(t, f):
    a = tau * t; turns = {}; common(t, a, turns, True, 1); k = ease(0, .3, t)
    turns['Neck'] = (22 * k, 30 * t, 14 * sin(a)); turns['Skull'] = (16 * k, 0, 10 * sin(a * 2)); turns['Jaw'] = (-4 - 12 * k, 0, 0)
    for n, s in SIDES: turns['Arm' + n] = (45 * k + 20 * sin(a * 2 + s), 0, s * 40 * k); turns['Fore' + n] = (30 * sin(a * 2 + s), 0, 0)
    return turns, {}
clip('Gnaw', 43, gnaw(1)); clip('Frenzy', 26, gnaw(2)); clip('Latch', 12, latch); clip('Off', 12, off)
for pb in rig.pose.bones: pb.matrix_basis.identity()

bpy.ops.export_scene.gltf(filepath=os.path.join(HERE, '..', 'RatMaw.glb'), export_armature_object_remove=True, export_animation_mode='ACTIONS', export_rest_position_armature=True, export_vertex_color='ACTIVE', export_optimize_animation_size=True)
bpy.context.preferences.filepaths.save_version = 0
rig.animation_data.action = bpy.data.actions['Gnaw']
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, '..', 'RatMaw.blend'), compress=True)

# ---------- and what it looks like (python build.py --look: into look/, not kept) ----------
if '--look' in sys.argv:
    # (flat, as the game draws it: texture times shade)
    em = nt.nodes.new('ShaderNodeEmission'); vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Shade'; mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1
    nt.links.new(tx.outputs[0], mx.inputs[6]); nt.links.new(vc.outputs[0], mx.inputs[7]); nt.links.new(mx.outputs[2], em.inputs[0]); nt.links.new(em.outputs[0], nt.nodes['Material Output'].inputs[0])
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.angle = radians(55)
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 4; sc.cycles.device = 'CPU'; sc.cycles.use_denoising = False
    sc.render.resolution_x = sc.render.resolution_y = 360; sc.view_settings.view_transform = 'Standard'
    wd = bpy.data.worlds.new('w'); sc.world = wd; wd.color = (.05, .07, .09)
    os.makedirs('look', exist_ok=True)
    for name, act, f, at in [('front', 'Gnaw', 1, (0, 2.4, .05)), ('rear', 'Gnaw', 6, (0, 2.4, .05)), ('bite', 'Gnaw', 10, (0, 2.4, .05)), ('side', 'Gnaw', 6, (2.3, .9, .2)), ('latch', 'Latch', 4, (0, 2.4, .05)), ('frenzy', 'Frenzy', 16, (.5, 2.3, .1))]:
        rig.animation_data.action = bpy.data.actions[act]; sc.frame_set(f)
        cam.location = B(*at); cam.rotation_euler = (B(0, 0, .02) - cam.location).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(HERE, 'look', name + '.png'); bpy.ops.render.render(write_still=True)
