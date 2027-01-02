"""Grace's face, in each of her six moods, after her portrait in the game (images/grace): a soft oval, clear blue-grey eyes, a slim straight
nose, a warm smile. Painted in the women's units (scripts/guests/women/paint.py), across from the middle of her face, and down, but at twice
their size, and gently: no hollows in her cheeks, no lines round her mouth, nothing outlined (the first go had all three, and was unkind).
"""
from PIL import Image

MOOD = {  # lid: how open her eyes are. brow: how far down her brow goes, by her nose and at the tail
    'calm': dict(lid=0.84, brow=(0, 0), mouth='smile', blush=0.5),
    'relieved': dict(lid=0.7, brow=(-8, -4), mouth='grin', blush=0.65),
    'determined': dict(lid=0.82, brow=(16, -6), mouth='set', blush=0.32),
    'angry': dict(lid=0.8, brow=(30, -10), mouth='shout', blush=0.4),
    'shocked': dict(lid=1.16, brow=(-16, -8), mouth='oh', blush=0.32),
    'panicked': dict(lid=1.12, brow=(-24, 10), mouth='wail', blush=0.32),
}


def face(wp, L, mood, size):
    Part, curve, mix = wp.Part, wp.curve, wp.mix
    M = MOOD[mood]
    S, lit, lip = L['shade'], L['light'], L['lip']
    soft = mix(L['skin'], S, 0.55)
    dark, mouth = (70, 46, 42), (112, 42, 48)
    f = Part('face', wp.FACE_BOX, L['skin'])
    f.oval(0, 660, 210, 330, lit, 0.35, 3)
    for s in (-1, 1):
        f.oval(s * 196, 772, 80, 50, L['blush'], M['blush'], 2.2)
        f.oval(s * 156, 604, 96, 40, soft, 0.5, 1.2)
        f.line([(s * 40, 590), (s * 30, 680), (s * 34, 760)], 1.2, soft, 0.5, 0.7)
        f.oval(s * 20, 822, 11, 6, mix(S, dark, 0.45), 0.7, 0.2)
    f.line([(0, 610), (0, 790)], 1.3, lit, 0.7, 0.5)
    f.oval(0, 796, 20, 14, lit, 0.6, 0.5)
    f.line([(-38, 818), (0, 832), (38, 818)], 0.7, soft, 0.8, 0.3)

    lid = M['lid']
    for s in (-1, 1):
        Y = lambda y: 640 + (y - 640) * lid
        top = [(s * 76, 650), (s * 104, Y(612)), (s * 152, Y(590)), (s * 200, Y(600)), (s * 238, 630)]
        low = [(s * 238, 630), (s * 204, Y(666)), (s * 152, Y(682)), (s * 106, Y(672)), (s * 76, 650)]
        almond = curve(top) + curve(low)
        ins = f.mask(almond, 0.1)
        f.area(almond, (248, 244, 240), 1, 0.1)
        f.oval(s * 155, 637, 43, 47, mix(L['iris'], (24, 36, 56), 0.5), 1, 0.08, ins)
        f.oval(s * 155, 640, 35, 39, L['iris'], 1, 0.12, ins)
        f.oval(s * 155, 658, 24, 16, mix(L['iris'], (255, 255, 255), 0.5), 0.8, 0.25, ins)
        f.oval(s * 155, 636, 17, 19, (22, 20, 28), 1, 0.06, ins)
        f.oval(s * 155 + 15, 619, 11, 11, (255, 255, 255), 1, 0.05, ins)
        # her lashes: a clean dark line, lifting at the outside
        f.taper([(s * 74, 650), (s * 104, Y(610)), (s * 152, Y(587)), (s * 202, Y(596)), (s * 238, 624), (s * 254, 608)], [0.25, 0.65, 0.9, 1.0, 0.85, 0.2], dark, 0.95, 0.06)
        f.line([(s * 100, Y(586)), (s * 152, Y(566)), (s * 208, Y(576)), (s * 240, 600)], 0.45, mix(S, dark, 0.2), 0.5, 0.2)
        f.taper([(s * 236, 634), (s * 204, Y(669)), (s * 152, Y(686))], [0.4, 0.3, 0.15], dark, 0.4, 0.12)
        a, b = M['brow']
        f.taper([(s * x, y) for x, y in [(72, 562 + a), (124, 550 + a * 0.5), (192, 541 + (a + b) * 0.2), (258, 560 + b)]], [0.9, 1.25, 1.05, 0.35], L['brow'], 0.92, 0.18)

    ring = lambda up, dn: curve(up) + curve(dn[::-1])
    k = M['mouth']
    deep = mix(lip, (120, 40, 50), 0.55)

    def open_(out, hole, teeth, tongue=None):
        f.area(ring(*out), lip, 1, 0.25)
        f.area(ring(*hole), mouth, 1, 0.12)
        ins = f.mask(ring(*hole), 0.12)
        f.area([(-200, 880), (200, 880), (200, teeth), (-200, teeth)], (252, 247, 240), 1, 0.1, ins)
        if tongue:
            f.oval(0, tongue, 44, 18, (206, 104, 108), 1, 0.2, ins)
        f.oval(0, out[1][len(out[1]) // 2][1] - 12, 32, 6, lit, 0.5, 0.3)
    if k == 'set':  # closed, and full
        c, w = 938, 92
        f.area(ring([(-w, c), (-w * 0.5, 920), (-20, 912), (0, 917), (20, 912), (w * 0.5, 920), (w, c)], [(-w, c), (-w * 0.55, 964), (0, 982), (w * 0.55, 964), (w, c)]), lip, 1, 0.25)
        f.taper([(-w - 8, c - 3), (-w * 0.5, 938), (0, 944), (w * 0.5, 938), (w + 8, c - 3)], [0.35, 0.6, 0.55, 0.6, 0.35], deep, 0.9, 0.12)
        f.oval(0, 963, 34, 7, lit, 0.55, 0.3)
    elif k == 'smile':
        open_(([(-118, 908), (-58, 904), (0, 908), (58, 904), (118, 908)], [(-118, 908), (-74, 964), (0, 988), (74, 964), (118, 908)]),
              ([(-98, 916), (0, 920), (98, 916)], [(-98, 916), (-58, 950), (0, 965), (58, 950), (98, 916)]), 968)
    elif k == 'grin':
        open_(([(-134, 902), (-64, 900), (0, 904), (64, 900), (134, 902)], [(-134, 902), (-82, 972), (0, 1000), (82, 972), (134, 902)]),
              ([(-114, 911), (0, 916), (114, 911)], [(-114, 911), (-68, 960), (0, 980), (68, 960), (114, 911)]), 982)
    elif k == 'shout':
        open_(([(-82, 924), (-40, 908), (0, 914), (40, 908), (82, 924)], [(-82, 924), (-62, 1002), (0, 1026), (62, 1002), (82, 924)]),
              ([(-64, 932), (0, 926), (64, 932)], [(-64, 932), (-46, 990), (0, 1006), (46, 990), (64, 932)]), 946, 994)
    elif k == 'wail':
        open_(([(-72, 934), (-36, 912), (0, 916), (36, 912), (72, 934)], [(-72, 934), (-66, 1002), (0, 1026), (66, 1002), (72, 934)]),
              ([(-54, 942), (0, 928), (54, 942)], [(-54, 942), (-48, 990), (0, 1006), (48, 990), (54, 942)]), 944, 996)
    else:
        open_(([(-54, 944), (-28, 916), (0, 919), (28, 916), (54, 944)], [(-54, 944), (-38, 1002), (0, 1016), (38, 1002), (54, 944)]),
              ([(-38, 948), (0, 931), (38, 948)], [(-38, 948), (-26, 988), (0, 999), (26, 988), (38, 948)]), 938)
    if k in ('smile', 'grin'):  # (only where her cheeks lift, and only just)
        for s in (-1, 1):
            f.line([(s * 92, 846), (s * 144, 874), (s * 160, 912)], 0.7, S, 0.38, 0.5)
    f.oval(0, 1030, 46, 8, soft, 0.45, 0.7)
    f.area([(-330, 200), (330, 200), (330, 520), (0, 506), (-330, 520)], soft, 0.55, 1.0)  # what her fringe throws on her forehead
    f.area([(-330, 200), (330, 200), (330, 466), (-330, 466)], L['hair'][1], 1, 0.2)
    return f.im.resize((size, size), Image.BOX)
