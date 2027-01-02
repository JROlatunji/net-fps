"""Grace, the bride: where her texture goes (CELL) and her body. paint.py paints it, from her photos.

Her body's the women's (scripts/guests/women/figures.py), the same eight-sided build and the same face, so she
sits with the rest of the wedding party. What's hers: her hair, up in a low bun with a heavy fringe, the long
earrings she wears in every photo, a strapless gown to the floor, a gold and flower crown and a veil.
"""
CELL = {  # x0, y0, x1, y1 of 128 (ex-effects.js saucedSkin counts on the face and the dress being where they are)
    'face': (0, 0, 48, 48), 'fringe': (48, 0, 88, 26), 'side': (88, 0, 128, 52), 'front': (0, 48, 48, 128), 'back': (48, 48, 80, 128),
    'arm': (80, 52, 96, 92), 'leg': (96, 52, 112, 92), 'hand': (112, 52, 128, 74), 'shoe': (80, 92, 104, 108),
    'skin': (48, 28, 58, 38), 'cloth': (58, 28, 68, 38), 'sole': (68, 28, 78, 38), 'strap': (78, 28, 88, 38), 'hair': (48, 38, 68, 48), 'sash': (68, 38, 88, 48),
    'corsage': (104, 92, 128, 116),
    # hers: the veil, the crown's gold, its flowers' second colour, pearl and ruby
    'veil': (80, 108, 104, 128), 'gold': (112, 74, 120, 82), 'pearl': (120, 74, 128, 82), 'ruby': (112, 82, 120, 90), 'lace': (120, 82, 128, 90),
    'bloom': (104, 116, 116, 128), 'white': (116, 116, 128, 128),
}
# what each part's painted in: x0, y0, x1, y1 of its own units. The head's are 0.02635 cm, from the middle of her face, down.
U = 0.02635
EYES = 163.4  # cm up: 628 in those units
FACE_BOX = (-325, 238, 325, 1172)
FRINGE_BOX = (-500, 6, 500, 500)
SIDE_BOX = (1506, 332, 1668, 592)  # (front of her head on the right)
DRESS = (462, 1078)
NARROW = 0.88  # (Grace's face is long and narrow: the women's, this much across)  # down the dress: 480 her collar, 704 her waist, 1078 the hem


# ---- the mesh over it: cm in, px out ----
def cell(name, u, v):
    x0, y0, x1, y1 = CELL[name]
    return x0 + 0.5 + min(1, max(0, u)) * (x1 - x0 - 1), y0 + 0.5 + min(1, max(0, v)) * (y1 - y0 - 1)


def head_uv(name, x, z):
    x0, y0, x1, y1 = FACE_BOX if name == 'face' else FRINGE_BOX
    return cell(name, (x / U - x0) / (x1 - x0), (628 + (EYES - z) / U - y0) / (y1 - y0))


def side_uv(px, z):  # px: across her seen from the side; her crown's at 334, her chin at 478
    x0, y0, x1, y1 = SIDE_BOX
    return cell('side', (px - x0) / (x1 - x0), (334 + (179.8 - z) * 4.8 - y0) / (y1 - y0))


def dress_uv(name, k, z, top=146.4, waist=106.5, hem=41.0):  # k: -1 to 1 across her
    y = 704 - (z - waist) / (top - waist) * (704 - 480) if z > waist else 704 + (waist - z) / (waist - hem) * (1078 - 704)
    return cell(name, 0.5 + k / 2, (y - DRESS[0]) / (DRESS[1] - DRESS[0]))


def smooth(a, b, x):
    k = min(1, max(0, (x - a) / (b - a)))
    return k * k * (3 - 2 * k)


def parts(m, who, B, K):
    """Her body, one piece from her jaw to her wrists; her hair, skirt and shoes. m: build.py's Mesh.
    About as many triangles as the men, every face flat, and few enough that you can count them."""
    import math
    from mathutils import Vector
    lerp = lambda a, b, k: a + (b - a) * k
    TAU = math.tau
    chest, waist, hips, limbs = K['chest'], K['waist'], K['hips'], K['limbs']

    # two rings of points joined up, each to whichever's nearest round: her jaw to her neck, her arms to her shoulders
    def join(inner, outer, turn, uv, mid):
        inner, outer = sorted(inner, key=turn), sorted(outer, key=turn)
        i = j = 0
        far = lambda ring, k: turn(ring[k % len(ring)]) + TAU * (k // len(ring))
        while i < len(inner) or j < len(outer):
            a, b = inner[i % len(inner)], outer[j % len(outer)]
            if j >= len(outer) or (i < len(inner) and far(inner, i + 1) <= far(outer, j + 1)):
                i += 1
                tri = [a, inner[i % len(inner)], b]
            else:
                j += 1
                tri = [a, outer[j % len(outer)], b]
            A, B_, C = [Vector(m.V[v]) for v in tri]
            if (B_ - A).cross(C - A).dot((A + B_ + C) / 3 - Vector(mid)) < 0:
                tri = tri[::-1]
            m.f(tri, [uv(v) for v in tri])

    # ---- body and skirt: eight sides, a flat one in front, one behind and one each side ----
    N = 8
    ang = [TAU * (i + 0.5) / N for i in range(N)]
    X = [math.sin(a) / math.sin(TAU * 1.5 / N) for a in ang]
    C = [math.cos(a) / math.cos(TAU * 0.5 / N) for a in ang]

    def around(rows, open_=()):  # rows: (z, half width, front, back, how much of the picture's width it is, weights)
        ids = []
        for z, w, f, k, _, g in rows:
            jag = (lambda i: (4.2 if i % 2 else -2.4)) if who == 'ex' and z == K['hem'] else (lambda i: 0)  # (the Ex's hem's in points)
            ids.append([m.v((w * X[i], -(f if C[i] > 0 else k) * C[i] + 0.8 * smooth(106, 140, z), z + jag(i)), g(i, z)) for i in range(N)])
        for j in range(len(rows) - 1):
            for i in range(N):
                if (j, i) in open_:
                    continue
                e = (i + 1) % N
                back = 1 < i < 5
                side = i in (1, 5)
                q = [(ids[j][i], i, j), (ids[j][e], e, j), (ids[j + 1][e], e, j + 1), (ids[j + 1][i], i, j + 1)]
                far = lambda i_: 0.90 * X[i_]
                if side:  # (each side's a strip off the edge of the front)
                    far = lambda i_, i=i: (0.90 if i_ in (1, 6) else 1.0) * (1 if i == 1 else -1)
                m.f([v for v, _, _ in q], [dress_uv('back' if back else 'front', far(i_) * rows[j_][4], rows[j_][0], hem=K['hem']) for _, i_, j_ in q])
        return ids

    def trunk(i, z):
        hip, up = 1 - smooth(103, 112, z), smooth(112, 127, z)
        if 134 < z < 142 and i in (1, 2, 5, 6):
            return {'Chest': 0.65, 'Shoulder' + ('.L' if i < 4 else '.R'): 0.35}
        return {'Chest': 0.5, 'Neck': 0.5} if z > 144 else {'Hips': hip, 'Chest': (1 - hip) * up, 'Spine': (1 - hip) * (1 - up)}

    mid = lerp(94, K['hem'], 0.5)

    def cloth(i, z):
        h1, h2 = 1 - smooth(84, 99, z), 1 - smooth(mid - 9, mid + 9, z)
        g = {'Hips': 1 - h1}
        for ch in (i, (i + 1) % 8):
            g[f'Skirt.{ch}'], g[f'Hem.{ch}'] = h1 * (1 - h2) / 2, h1 * h2 / 2
        return dict(sorted(g.items(), key=lambda kv: -kv[1])[:4])
    m.smooth = False
    # in at the waist, close over her hips, and out from the knee
    body = around([(104.4, 10.2 * waist, 7.4 * waist, 7.6 * waist, 1, trunk), (109.5, 9.7 * waist, 7.2 * waist, 7.2 * waist, 1, trunk), (118.0, 11.9 * waist, 8.6, 8.0, 1, trunk), (127.6, 14.2 * chest, 11.6 * K['bust'], 9.0, 1, trunk),
                   (138.2, 13.7 * chest, 8.8, 8.6, 1, trunk), (145.4, 5.8, 4.8, 5.8, 0.42, trunk)], {(3, 1), (4, 1), (3, 5), (4, 5)})
    W, hem = K['wide'], K['hem']
    around([(hem, W, W * 0.88, W * 0.92, 1, cloth), (lerp(hem, 92, 0.42), lerp(W, 18.2 * hips, 0.62), lerp(W * 0.86, 13.8 * hips, 0.62), lerp(W * 0.9, 15.6 * hips, 0.62), 1, cloth),
            (91, 17.6 * hips, 12.4 * hips, 16.0 * hips, 1, cloth), (99, 15.2 * hips, 10.4 * hips, 13.0 * hips, 1, cloth), (106.4, 10.7 * waist, 7.9 * waist, 8.1 * waist, 1, cloth)])

    # ---- head: five points across her face, and her jaw down into her neck ----
    # (hers is a soft oval: rounder than the others', seven points across, its shading smoothed, and wide enough in front that her eyes don't run round the side of it)
    m.smooth = True
    F = [(173.4, (0, -7.6), (3.0, -7.0), (5.6, -4.6), (7.2, -0.4)),
         (166.9, (0, -9.4), (3.2, -9.0), (6.2, -6.6), (7.9, -0.8)),
         (161.4, (0, -9.3), (3.3, -8.9), (6.3, -6.6), (7.9, -0.9)),
         (157.2, (0, -9.6), (3.0, -9.0), (5.7, -6.4), (7.3, -0.6)),
         (153.4, (0, -9.4), (2.3, -8.7), (4.3, -6.0), (6.1, 0.2)),
         (150.2, (0, -9.0), (1.9, -8.4), (3.3, -6.1), (4.9, 1.6))]
    up = {5: (0, 0.2, 1.1, 3.6), 4: (0, 0, 0.4, 1.9)}
    rows = []
    for q, (z, *pts) in enumerate(F):
        half = [(x, y + 0.6, z + dz) for (x, y), dz in zip(pts, up.get(q, (0, 0, 0, 0)))]
        rows.append([m.v((-x, y, zz), 'Head') for x, y, zz in half[:0:-1]] + [m.v(c, 'Head') for c in half])
    rows = rows[::-1]
    face = lambda q: head_uv('face', max(-8.2, min(8.2, m.V[q][0])), m.V[q][2])
    for lo, hi in zip(rows, rows[1:]):
        for i in range(6):
            a, b, c, d = lo[i], lo[i + 1], hi[i + 1], hi[i]
            for tri in ([[a, b, c], [a, c, d]] if i < 3 else [[a, b, d], [b, c, d]]):  # (cut the same way each side)
                m.f(tri, [face(q) for q in tri])
    tip, top, l, r = [m.v(p, 'Head') for p in ((0, -10.3, 159.0), (0, -8.8, 164.6), (1.15, -8.7, 158.1), (-1.15, -8.7, 158.1))]
    for tri in ((top, r, tip), (top, tip, l), (tip, r, l)):
        m.f(list(tri), [face(q) for q in tri])
    back = {q: (m.v((q * 5.2, 7.0, 154.4), 'Head'), m.v((q * 6.6, 7.4, 169.5), 'Head')) for q in (-1, 1)}
    plain = cell('skin', 0.5, 0.9)
    for q, i in ((1, 6), (-1, 0)):
        lo, hi, bl, bh = rows[0][i], rows[-1][i], *back[q]
        mids = [r_[i] for r_ in rows]
        ids = mids[::-1] + [bl, bh] if q > 0 else mids + [bh, bl]
        m.f(ids, [plain] * len(ids))
    # (under her jaw's its own flat piece, all in the one shade, and goes straight back to a slim neck: smoothed into her chin, it was a second chin)
    m.smooth = False
    under = [m.v(m.V[q], 'Head') for q in (*rows[0], back[1][0], back[-1][0])]
    skin = lambda v: cell('skin', 0.5, 0.35 + 0.6 * min(1, max(0, (152.5 - m.V[v][2]) / 7.0)))
    throat = [m.v((4.0 * X[i], 2.2 - (3.5 if C[i] > 0 else 4.6) * C[i], 152.4 - 0.4 * C[i]), {'Neck': 0.55, 'Head': 0.45}) for i in range(N)]
    m.grid([body[-1], throat], lambda j, i: skin((body[-1], throat)[j][i % N]))
    turn = lambda v: math.atan2(m.V[v][0], 2.2 - m.V[v][1]) % TAU
    join(throat, under, turn, lambda v: cell('skin', 0.5, 0.35), (0, 0, 158))  # (all off the one patch, or it'd be drawn right across the atlas)

    # ---- hair: a few big locks ----
    if who in ('ex', 'grace'):  # up, and coming down
        HAIR = [[(0, -7.6, 178.2), (0, -10.2, 171.8)], [(7.4, -4.6, 177.2), (9.4, -6.2, 165.0)], [(8.7, 1.8, 177.2), (9.9, 0.8, 159.0)], [(7.6, 9.0, 176.0), (6.8, 7.8, 154.0)], [(0, 11.8, 175.4), (0, 8.8, 152.6)]]
        if who == 'grace':  # all of it back, behind her ears, but for a fringe cut straight across, down to her brows
            # (the fringe's ends just over her forehead: below that it's the fringe in her photo, down to her brows, on her face)
            HAIR = [[(0, -5.0, 178.6), (0, -8.2, 175.0), (0, -8.8, 171.2)], [(5.2, -3.4, 178.0), (7.2, -5.2, 173.4), (7.7, -4.2, 168.8)],
                    [(7.0, 1.6, 177.8), (8.6, 2.8, 169.0), (8.0, 4.6, 160.5)], [(5.8, 8.4, 176.8), (7.0, 9.4, 167.0), (5.8, 8.8, 157.0)], [(0, 10.8, 176.6), (0, 11.6, 167.0), (0, 9.4, 155.0)]]
    else:
        HAIR = [[(0, -7.6, 178.2), (0, -10.2, 171.8)], [(7.4, -4.6, 177.2), (9.4, -6.2, 165.0)],
                [(8.8, 1.8, 177.0), (11.2, -1.4, 163.0), (12.6, -0.4, 149.5), (11.0, -4.6, 131.0)],
                [(7.8, 9.2, 175.8), (11.4, 9.6, 162.0), (13.6, 8.4, 147.5), (10.2, 9.2, 128.0)],
                [(0, 12.0, 175.2), (0, 13.6, 162.0), (0, 15.4, 146.0), (0, 13.8, 125.0)]]
    ACROSS = [1662, 1652, 1622, 1580, 1540]
    cols = [(1, k) for k in range(5)] + [(-1, k) for k in (3, 2, 1)]
    deep = max(map(len, HAIR))
    put, grid = {}, []
    for j in range(deep):
        row = []
        for i, (q, k) in enumerate(cols):
            t = min(j, len(HAIR[k]) - 1)
            if (i, t) not in put:
                x, y, z = HAIR[k][t]
                if who == 'flower' and k in (2, 3) and t > 1:  # (swept over to her left: behind her shoulder on the right, and down in front on the left)
                    x, y, z = (x - 1.6, y + (7.5 if k == 2 else 2.0), z + 3) if q < 0 else (x + 0.4, y - (3.4 if k == 2 else 3.0), z - 4.5)
                g, l = 'Head', '.L' if q > 0 else '.R'
                if k >= 2 and who not in ('ex', 'grace'):
                    h1, h2 = 1 - smooth(146, 161, z), 1 - smooth(129, 145, z)
                    g = {'Head': 1 - h1, 'Hair.1': h1 * (1 - h2), 'Hair.2': h1 * h2} if k == 4 else {'Head': 1 - h1, 'Lock.1' + l: h1 * (1 - h2), 'Lock.2' + l: h1 * h2} if k == 2 else \
                        {'Head': 1 - h1, 'Lock.1' + l: h1 * 0.5, 'Hair.1': h1 * 0.5 * (1 - h2), 'Hair.2': h1 * 0.5 * h2}
                put[(i, t)] = m.v((q * x, y, z), g)
            row.append(put[(i, t)])
        grid.append(row)

    def hair_uv(v, k, front):
        x, y, z = m.V[v]
        if front:
            return head_uv('fringe', x, z)
        if who not in ('ex', 'grace') and k == 2 and z < 164:  # (in front of her ear: off the waves)
            return side_uv(1604 - 22 * (164 - z) / 30, max(z, 133))
        return side_uv(ACROSS[k] + (max(0, 1600 - ACROSS[k]) * smooth(162, 170, z) if k > 2 else 0), z)
    n = len(cols)
    for j in range(deep - 1):
        for i in range(n):
            e = (i + 1) % n
            ids = [grid[j + 1][i], grid[j + 1][e], grid[j][e], grid[j][i]]
            ks = [cols[i][1], cols[e][1], cols[e][1], cols[i][1]]
            keep = [a for a in range(4) if ids[a] not in ids[:a]]
            if len(keep) > 2:
                m.f([ids[a] for a in keep], [hair_uv(ids[a], ks[a], max(ks) <= 1) for a in keep])
    crown = m.v((0, 1.8, 180.2 if who != 'grace' else 179.6), 'Head')
    for i in range(n):
        m.f([crown, grid[0][i], grid[0][(i + 1) % n]], [cell('hair', 0.5, 0.1), cell('hair', i % 2, 0.9), cell('hair', (i + 1) % 2, 0.9)])
    if who == 'ex':
        lock = lambda path, n_: m.tube(path, n_, lambda j, i: cell('hair', 0.1 + 0.8 * i / n_, j / (len(path) - 1)))
        lock([((0.8, 9.0, 171.5), 2.8, 2.6, 'Head'), ((1.0, 13.4, 173.4), 5.6, 5.2, {'Head': 0.65, 'Hair.1': 0.35}), ((0.8, 18.0, 176), 2.6, 2.4, {'Head': 0.5, 'Hair.1': 0.5})], 5)
        for q, l, more in ((1, '.L', 0), (-1, '.R', 5)):  # strands down either side of her face
            a = 'Lock.1' + l
            lock([((q * 8.8, -5.8, 168), 0.8, 1.2, 'Head'), ((q * 10.4, -5.0, 157), 1.2, 1.9, {'Head': 0.5, a: 0.5}), ((q * 9.8, -6.2, 142 + more), 0.02, 0, a)], 3)
        lock([((-4.6, 7.0, 156), 1.6, 1.0, 'Head'), ((-6.0, 9.4, 142), 0.02, 0, 'Hair.1')], 3)
        path = [(12.4, -9.4, 133.6), (19.6, -4.2, 131.6), (19.8, 5.2, 131.6), (12.0, 9.2, 133)]  # the strap that's off her shoulder
        band = [[m.v((-a, b, c + e), 'Chest' if k in (0, 3) else 'UpperArm.R') for e in (-0.9, 0.9)] for k, (a, b, c) in enumerate(path)]
        m.grid(band, lambda j, i: cell('sole', 0.5, 0.5), closed=False, flip=True)

    m.smooth = False
    if who == 'grace':
        extras(m)

    # ---- arms, hands, legs, shoes ----
    at = lambda a, b, k: a + (b - a) * k
    for q, l in ((1, '.L'), (-1, '.R')):
        S, E, H, T = [Vector(B[k + l][0]) for k in ('UpperArm', 'Forearm', 'Hand')] + [Vector(B['Hand' + l][1])]
        sh, ua, fo, ha = [k + l for k in ('Shoulder', 'UpperArm', 'Forearm', 'Hand')]
        side = Vector((0, -1, 0)) if q > 0 else Vector((0, 1, 0))
        R = [(S + Vector((-q * 0.6, 0, -1.4)), 4.2, 4.6, {ua: 0.5, sh: 0.5}, 0.05), (at(S, E, 0.4), 3.9, 4.1, ua, 0.35), (E, 3.1, 3.3, {ua: 0.5, fo: 0.5}, 0.62), (at(E, H, 0.32), 3.4, 3.4, fo, 0.75), (H, 2.1, 1.9, {fo: 0.5, ha: 0.5}, 1)]
        arm = m.tube([(p, a * limbs, b * limbs, g) for p, a, b, g, _ in R], 5, lambda j, i: cell('arm', abs((i / 2.5) % 2 - 1), R[j][4]), side=side, close=(False, False))
        a, b = (1, 2) if q > 0 else (6, 5)
        hole = [body[3][a], body[3][b], body[4][b], body[5][b], body[5][a], body[4][a]]
        join(arm[0], hole, lambda v: math.atan2(m.V[v][2] - 137, m.V[v][1] - 0.6) % TAU, lambda v: cell('arm', 0.5, 0.03), (q * 9, 0.6, 134))
        d = (T - H).normalized()
        inn = Vector((-q, -0.35, -0.3))
        inn = (inn - d * inn.dot(d)).normalized()
        fwd = inn.cross(d) * q
        fwd = fwd if fwd.y < 0 else -fwd
        P = lambda a, k=0: H + d * a + inn * k
        hand = [[m.v(P(a, k) + fwd * f * wd + inn * t * th, ha) for f, t in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for a, k, wd, th in ((1.8, 0, 2.6, 1.7), (11.2, 1.9, 2.1, 0.8))]
        v0 = [Vector(m.V[a]) for a in (hand[0][0], hand[0][1], hand[0][3])]
        flip = (v0[1] - v0[0]).cross(v0[2] - v0[0]).dot(d) < 0
        m.grid(hand, lambda j, i: cell('hand', i % 2, (0.02, 0.98)[j]), flip=flip)
        join(arm[-1], hand[0], lambda v: math.atan2((Vector(m.V[v]) - H).dot(inn), (Vector(m.V[v]) - H).dot(fwd)) % TAU, lambda v: cell('arm', 0.5, 0.97), H)
        m.f(hand[1][::-1] if flip else hand[1], [cell('hand', 0.6, 0.95)] * 4)
        m.tube([(P(2.0, 0.6) + fwd * 2.0, 1.2, 1.1, ha), (P(7.0, 1.8) + fwd * 4.2, 0.02, 0, ha)], 3, lambda j, i: cell('arm', 0.5, 0.95), side=inn, close=(False, False))
        if who == 'ex':  # claws
            # (talons: three-sided, spread, hooked over towards her palm; and one on her thumb. Twice life size, or nobody'd see them)
            talons = [(P(9.6, 1.5) + fwd * (k - 1.5) * 1.6, d + fwd * (k - 1.5) * 0.24, 1 - 0.09 * abs(k - 1.3)) for k in range(4)] + [(P(5.6, 1.5) + fwd * 3.6, d * 0.8 + fwd * 0.6, 0.72)]
            for root, out, size in talons:
                out = out.normalized()
                wide = (fwd - out * fwd.dot(out)).normalized()
                ring = lambda o, r: [m.v(o + v * r, ha) for v in (-wide, wide, inn * 0.9)]
                a, b, c = ring(root, 1.35), ring(root + out * 6.0 * size - inn * 1.0, 1.0), m.v(root + out * 12.5 * size + inn * 4.0, ha)
                away = lambda ids: (Vector(m.V[ids[1]]) - Vector(m.V[ids[0]])).cross(Vector(m.V[ids[2]]) - Vector(m.V[ids[0]])).dot(sum((Vector(m.V[v]) for v in ids), Vector()) / len(ids) - root - out * 4)
                for k in range(3):
                    e = (k + 1) % 3
                    shade = (0.2, 0.8, 0.8)[k]
                    for ids, uv in (([a[k], a[e], b[e], b[k]], (0.95, 0.95, 0.45, 0.45)), ([b[k], b[e], c], (0.45, 0.45, 0.04))):
                        uv = [cell('corsage', shade, v) for v in uv]
                        m.f(*((ids, uv) if away(ids) > 0 else (ids[::-1], uv[::-1])))
        if who == 'maid' and q > 0:  # her corsage: a rose, folded over her wrist
            o = Vector((0.75, -0.6, 0.25)).normalized()
            x = o.cross(d).normalized()
            c = at(E, H, 0.92) + o * 2.8
            mid_ = m.v(c + o * 1.4, fo)
            rim = [m.v(c + (x * a + d * b) * 3.6 - o * 0.6, fo) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
            uv = [(0, 0), (1, 0), (1, 1), (0, 1)]
            for a in range(4):
                b = (a + 1) % 4
                m.f([mid_, rim[a], rim[b]], [cell('corsage', 0.5, 0.5), cell('corsage', *uv[a]), cell('corsage', *uv[b])])
        th, sn, ft, to = [k + l for k in ('Thigh', 'Shin', 'Foot', 'Toe')]
        T, J, A, L = [Vector(B[k][0]) for k in (th, sn, ft, to)]
        bk = Vector((0, 1, 0))
        R = [(A + Vector((0, 0, -1.6)), 2.4, 2.9, ft, 1), (at(J, A, 0.36) + bk * 1.2, 4.4, 5.0, sn, 0.4), (J, 3.9, 4.3, {sn: 0.5, th: 0.5}, 0.08), (at(T, J, 0.45), 6.6, 7.0, th, 0)]
        m.tube([(p, a * limbs, b * limbs, g) for p, a, b, g, _ in R], 5, lambda j, i: cell('leg', abs((i / 2.5) % 2 - 1), R[j][4]), close=(False, False), phase=0.75)
        h = B[ft][0][2] - 7.6
        dx = L.x - A.x
        bare = who == 'ex' and q < 0
        shoe = []
        for y, z0, z1, wd, g in [(5.4, h * 0.95 + 0.2, h + 6.0, 2.6, ft), (-9.0, 0.2, 4.4, 3.8, {ft: 0.5, to: 0.5}), (-17.4, 0.2, 2.0, 1.9 if not bare else 2.9, to)]:
            x0 = A.x + dx * min(1, max(0, (1.6 - y) / 11.8))
            shoe.append([m.v((x0 + sx * wd * (1 if low else 0.75), y, z0 if low else z1), g) for sx, low in ((1, True), (1, False), (-1, False), (-1, True))])
        # (the shoe from the side, on both sides of it; its top's the top of that)
        for j in range(2):
            for a in range(4):
                b = (a + 1) % 4
                ids = [shoe[j][a], shoe[j][b], shoe[j + 1][b], shoe[j + 1][a]]
                down = lambda v: 1 - (m.V[v][2] - 0.2) / (h + 6.4)
                uv = [cell('sole', 0.5, 0.5)] * 4 if a == 3 else [cell('shoe', (6.4 - m.V[v][1]) / 24, down(v)) for v in ids]
                m.f(ids, [cell('arm', 0.5, 0.9)] * 4 if bare else uv)
        end = cell('arm', 0.5, 0.9) if bare else cell('strap', 0.5, 0.5)
        m.f(shoe[0][::-1], [end] * 4)
        m.f(shoe[-1], [end] * 4)
        if h > 3 and not bare:  # the heel: three sides
            c = Vector((A.x, 3.8, 0))
            m.tube([(c, 0.8, 0.8, ft), (c + Vector((0, 0, h + 1.0)), 1.9, 1.7, ft)], 3, lambda j, i: cell('sole', 0.5, 0.5), close=(False, False))


def extras(m):
    """What's hers: the fringe, her ears, the bun, her earrings, the crown and the veil. All on her head, but the veil, which has its own three bones."""
    import math
    from mathutils import Vector
    TAU = math.tau
    hair = lambda j, i, n, rows: cell('hair', 0.1 + 0.8 * i / n, j / (rows - 1))
    # the fringe: a thick one, straight across and round to her temples, standing off her forehead, its ends in pieces (the gaps are cut out of its picture)
    F = [(-8.5, -2.0), (-7.0, -6.4), (-4.4, -9.4), (-1.6, -10.9), (1.6, -10.9), (4.4, -9.4), (7.0, -6.4), (8.5, -2.0)]
    rows = [[m.v((x * k, y * k + (1 - k) * 2, z + (0, 0.3, 1.5)[(abs(x) > 6) + (abs(x) > 8)] * (z < 167.5)), 'Head') for x, y in F] for k, z in ((0.96, 166.5), (0.99, 170.6), (0.92, 175.6), (0.62, 178.6))]
    m.grid(rows, lambda j, i: cell('fringe', i / 7, (1, 0.62, 0.16, 0)[j]), closed=False)
    for q in (-1, 1):  # an ear: a wedge, standing off behind her cheekbone
        e = [m.v((q * x, y, z), 'Head') for x, y, z in ((7.3, 1.0, 162.0), (7.4, 3.2, 162.6), (7.0, 1.8, 158.6), (8.1, 2.6, 161.6))]
        for tri in ((0, 3, 1), (0, 2, 3), (1, 3, 2)):
            m.f([e[t] for t in (tri if q > 0 else tri[::-1])], [cell('arm', 0.5, 0.95), cell('arm', 0.1, 0.5), cell('arm', 0.5, 0.6)])
    # the bun: low at the back of her head, wound round on itself
    path = [((0, 8.6, 159.0), 2.4, 2.4, 'Head'), ((0, 11.0, 158.6), 5.0, 4.6, 'Head'), ((0, 14.6, 157.6), 5.2, 4.6, 'Head'), ((0, 17.2, 157.0), 0.02, 0, 'Head')]
    m.tube(path, 6, lambda j, i: hair(j, i, 6, len(path)), side=Vector((1, 0, 0)), close=(False, False))
    # her earrings: long and pale, from her lobes to her collarbones
    for q in (-1, 1):
        drop = [((q * 8.4, 1.8, 158.6), 0.5, 0.5, 'Head'), ((q * 8.6, 1.4, 156.4), 0.34, 0.34, 'Head'), ((q * 8.8, 0.8, 145.0), 0.62, 0.62, 'Head')]
        m.tube(drop, 3, lambda j, i: cell('gold' if j < 1 else 'pearl', i / 3, j / 3), side=Vector((0, 1, 0)), close=(False, True))
    # the crown: a gold band round her head, tipped up at the front, flowers all round it, and five gold points at the front
    def band(a, out=0.0, up=0.0):  # a: round from the front (0) to her left (+)
        x = (7.6 + out) * math.sin(a)
        y = (1.8 - (8.4 + out) * math.cos(a)) if math.cos(a) > 0 else (1.8 - (10.0 + out) * math.cos(a))
        z = 175.8 + 2.4 * math.cos(a) + up
        return Vector((x, y, z))
    N = 12
    rows = [[m.v(band(TAU * i / N, d, u), 'Head') for i in range(N)] for d, u in ((0.9, -0.7), (1.1, 0.9))]
    for j in range(1):
        for i in range(N):
            k = (i + 1) % N
            m.f([rows[j][i], rows[j][k], rows[j + 1][k], rows[j + 1][i]], [cell('gold', 0.5, (0.2, 0.5, 0.8)[j])] * 4)
    for i in range(-2, 3):  # the points, tallest in the middle, a ruby on the middle one
        a = i * 0.34
        h = 5.4 - 1.2 * abs(i)
        base = [band(a + da, 1.1, 0.4) for da in (-0.13, 0.13)]
        fwd = Vector((math.sin(a), -math.cos(a), 0))
        tip = (base[0] + base[1]) / 2 + Vector((0, 0, h)) + fwd * 0.6
        back = (base[0] + base[1]) / 2 - fwd * 0.9
        ids = [m.v(p, 'Head') for p in (*base, back, tip)]
        for tri in ((0, 1, 3), (1, 2, 3), (2, 0, 3)):
            m.f([ids[t] for t in tri], [cell('gold', 0.3 + 0.2 * t, 0.3) for t in tri])
        bead = (base[0] + base[1]) / 2 + Vector((0, 0, h * 0.4)) + fwd * 0.9
        r = 1.1 if i == 0 else 0.55
        g = [m.v(bead + v * r, 'Head') for v in (Vector((0, 0, 1.3)), Vector((1, 0, 0)), -fwd * 0.6, Vector((-1, 0, 0)), fwd * 0.8, Vector((0, 0, -1.3)))]
        for a_, b_ in ((1, 4), (4, 3), (3, 2), (2, 1)):
            for end in (0, 5):
                tri = [g[end], g[a_], g[b_]] if end == 0 else [g[end], g[b_], g[a_]]
                m.f(tri, [cell('ruby' if i == 0 else 'pearl', 0.5, 0.5)] * 3)
    # the flowers on it: a rose, a white one, a rose... each two cards crossed
    for i in range(N):
        a = TAU * (i + 0.5) / N
        if abs(math.sin(a / 2)) < 0.22:  # (not over the points)
            continue
        c = band(a, 1.6, 0.2)
        n_ = (c - Vector((0, 1.8, c.z))).normalized()
        side = Vector((0, 0, 1)).cross(n_).normalized()
        r = 1.7 if i % 2 else 1.5
        name = 'corsage' if i % 2 else 'bloom'
        for d1, d2 in ((side, Vector((0, 0, 1))), ((side + n_ * 0.9).normalized(), Vector((0, 0, 1)))):
            q4 = [m.v(c + (d1 * x + d2 * y) * r + n_ * 0.4, 'Head') for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
            uv = [cell(name, 0, 1), cell(name, 1, 1), cell(name, 1, 0), cell(name, 0, 0)]
            m.f(q4, uv)
    # the veil: from under the back of the crown, out round her shoulders and down past her hips. Sheer: its picture has holes in it
    Z = [(174.0, 7.5, 0.0), (160.0, 12.5, 0.12), (140.0, 21.0, 0.36), (118.0, 27.5, 0.64), (96.0, 32.0, 1.0)]
    cols = 9
    grid = []
    for j, (z, wide, k) in enumerate(Z):
        row = []
        for i in range(cols):
            a = (i / (cols - 1) - 0.5) * math.radians(160 - 50 * k)  # (behind her: never round in front of her arms)
            x = wide * math.sin(a)
            y = 2.0 + (10.6 + 7.0 * k) * math.cos(a) * (0.9 if j == 0 else 1) + 3.0 * k
            w = {0: {'Head': 1}, 1: {'Head': 0.45, 'Veil.1': 0.55}, 2: {'Veil.1': 0.6, 'Veil.2': 0.4}, 3: {'Veil.2': 0.6, 'Veil.3': 0.4}, 4: {'Veil.3': 1}}[j]
            row.append(m.v((x, y, z), w))
        grid.append(row)
    uv = lambda j, i: cell('veil', i / (cols - 1), j / (len(Z) - 1))
    m.grid(grid, uv, closed=False)
