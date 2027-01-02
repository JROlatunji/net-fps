"""Grace's face, in each of her six moods, after her portrait in the game (images/grace): long and oval, cheekbones, a long straight
nose, clear blue-grey eyes, a wide mouth, and a fringe cut straight across just over her brows. Painted, like the women's are
(scripts/guests/women/paint.py), in the same units: across from the middle of her face, and down. Nothing's cut out of the portrait.
"""
import math

# lid: how open her eyes are. brow: how far up each end of it goes, by her nose and at the tail. iris: how much of it shows.
MOOD = {
    'calm': dict(lid=1.0, brow=(0, 0), mouth='smile', cheek=1.0),
    'relieved': dict(lid=0.7, brow=(-10, -4), mouth='grin', cheek=1.5),
    'determined': dict(lid=0.94, brow=(26, -8), mouth='set', cheek=0.5),
    'angry': dict(lid=0.86, brow=(44, -16), mouth='shout', cheek=0.5),
    'shocked': dict(lid=1.26, brow=(-20, -6), mouth='oh', cheek=0.5),
    'panicked': dict(lid=1.2, brow=(-34, 18), mouth='wail', cheek=0.6),
}


def face(wp, L, atlas, mood):
    Part, curve, mix = wp.Part, wp.curve, wp.mix
    M = MOOD[mood]
    S, lit, lip, H = L['shade'], L['light'], L['lip'], L['hair']
    dk, mouth = (104, 54, 46), (74, 24, 28)
    f = Part('face', wp.FACE_BOX, L['skin'])
    both = lambda pts: [pts, [(-x, y) for x, y in pts]]
    # the planes of it: her temples, the hollow under each cheekbone, and a long jaw
    for q in both([(330, 230), (330, 1180), (112, 1180), (176, 1070), (236, 920), (262, 760), (256, 480), (236, 330)]):
        f.area(q, S, 0.2, 1.8)
    for q in both([(300, 776), (226, 800), (150, 880), (178, 960), (262, 930)]):
        f.area(q, S, 0.22, 1.0)
    for s in (-1, 1):
        f.oval(s * 160, 596, 108, 46, S, 0.34, 1.0)
        f.oval(s * 196, 738, 84, 30, lit, 0.62, 1.0)
        f.oval(s * 210, 776, 70, 40, L['blush'], 0.34 * M['cheek'], 1.5)
        f.line([(s * 46, 570), (s * 36, 660), (s * 38, 770)], 1.4, S, 0.28 if s < 0 else 0.5, 0.6)
    # her nose: long and straight, the light down it
    f.line([(0, 576), (0, 700), (0, 812)], 1.7, lit, 0.8, 0.45)
    f.oval(0, 818, 30, 18, lit, 0.55, 0.4)
    f.line([(-58, 818), (-44, 850), (0, 866), (44, 850), (58, 818)], 0.9, mix(S, dk, 0.35), 0.7, 0.25)
    for s in (-1, 1):
        f.oval(s * 26, 852, 15, 8, dk, 0.75, 0.15)
    f.oval(0, 1104, 58, 30, lit, 0.45, 1.0)

    lid = M['lid']
    for s in (-1, 1):
        Y = lambda y: 634 + (y - 634) * lid
        top = [(s * 76, 644), (s * 114, Y(606)), (s * 166, Y(588)), (s * 220, Y(598)), (s * 266, 622)]
        low = [(s * 266, 622), (s * 222, Y(654)), (s * 166, Y(670)), (s * 114, Y(662)), (s * 76, 644)]
        almond = curve(top) + curve(low)
        ins = f.mask(almond, 0.12)
        f.area(almond, (244, 238, 232), 1, 0.1)
        r = 0.86 if lid > 1.1 else 1  # (wide open, and there's white all round it)
        f.oval(s * 166, 630, 42 * r, 44 * r, mix(L['iris'], (20, 28, 40), 0.55), 1, 0.05, ins)
        f.oval(s * 166, 633, 32 * r, 34 * r, L['iris'], 1, 0.12, ins)
        f.oval(s * 166, 648, 22, 13, mix(L['iris'], (255, 255, 255), 0.45), 0.7, 0.2, ins)
        f.oval(s * 166, 630, 15, 17, (20, 18, 24), 1, 0.05, ins)
        f.oval(s * 166 + 14, 614, 11, 10, (255, 255, 255), 1, 0.05, ins)
        f.taper([(s * 78, 646), (s * 114, Y(603)), (s * 166, Y(584)), (s * 222, Y(594)), (s * 258, 620), (s * 276, 610)], [0.3, 0.8, 1.05, 1.15, 0.95, 0.2], (48, 32, 30), 0.95, 0.06)
        f.line([(s * 104, Y(588)), (s * 166, Y(564)), (s * 232, Y(578)), (s * 264, 602)], 0.5, mix(S, dk, 0.4), 0.55, 0.2)
        f.taper([(s * 258, 630), (s * 220, Y(659)), (s * 166, Y(675)), (s * 112, Y(666))], [0.6, 0.45, 0.35, 0.2], dk, 0.5, 0.1)
        # her brows: straight, and darker than her hair
        a, b = M['brow']
        bx = [(62, 562 + a), (124, 543 + a * 0.55), (204, 530 + (a + b) * 0.25), (262, 538 + b * 0.7), (298, 560 + b)]
        f.taper([(s * x, y) for x, y in bx], [0.7, 1.05, 0.95, 0.65, 0.25], L['brow'], 0.85, 0.15)
        if a > 20:  # (a frown)
            f.line([(s * 22, 560), (s * 15, 604)], 0.7, mix(S, dk, 0.4), 0.6, 0.2)
        if M['mouth'] in ('smile', 'grin'):
            f.line([(s * 78, 846), (s * 150, 876), (s * 182, 934)], 0.8, S, 0.5, 0.45)
        if M['mouth'] == 'grin':  # (her eyes crease)
            f.line([(s * 118, 690), (s * 176, 700), (s * 232, 682)], 0.6, S, 0.7, 0.3)
        if M['mouth'] in ('shout', 'wail'):
            f.line([(s * 70, 846), (s * 128, 904), (s * 134, 1000)], 0.8, mix(S, dk, 0.2), 0.5, 0.35)

    ring = lambda up, dn: curve(up) + curve(dn[::-1])
    def lips(out_up, in_up, in_dn, out_dn, teeth=None, low=None):
        f.area(ring(out_up, out_dn), lip, 1, 0.2)
        f.area(ring(in_up, in_dn), mouth, 1, 0.08)
        ins = f.mask(ring(in_up, in_dn), 0.1)
        if teeth:
            f.area([(-200, teeth[0]), (200, teeth[0]), (200, teeth[1]), (-200, teeth[1])], (250, 245, 236), 1, 0.05, ins)
        if low:
            f.oval(0, low, 60, 24, (196, 92, 92), 1, 0.1, ins)
        x, y = out_dn[len(out_dn) // 2]
        f.oval(0, y - 15, 40, 8, lit, 0.5, 0.25)
        f.oval(0, y + 30, 54, 10, S, 0.35, 0.6)

    k = M['mouth']
    if k == 'smile':
        lips([(-142, 916), (-70, 906), (0, 902), (70, 906), (142, 916)], [(-118, 924), (0, 922), (118, 924)], [(-118, 926), (-66, 962), (0, 974), (66, 962), (118, 926)],
             [(-142, 920), (-84, 992), (0, 1016), (84, 992), (142, 920)], (900, 974))
    elif k == 'grin':
        lips([(-160, 902), (-80, 898), (0, 896), (80, 898), (160, 902)], [(-136, 912), (0, 914), (136, 912)], [(-136, 914), (-78, 970), (0, 988), (78, 970), (136, 914)],
             [(-160, 906), (-94, 994), (0, 1020), (94, 994), (160, 906)], (900, 976))
    elif k == 'set':
        f.area(ring([(-108, 956), (-50, 932), (0, 938), (50, 932), (108, 956)], [(-108, 956), (-52, 1000), (0, 1012), (52, 1000), (108, 956)]), lip, 1, 0.1)
        f.taper([(-118, 960), (-50, 958), (0, 962), (50, 958), (118, 960)], [0.4, 0.8, 0.8, 0.8, 0.4], mouth, 1, 0.08)
        f.oval(0, 990, 40, 8, lit, 0.45, 0.25)
        f.oval(0, 1038, 62, 12, S, 0.5, 0.6)
    elif k == 'shout':
        lips([(-112, 926), (-56, 904), (0, 910), (56, 904), (112, 926)], [(-94, 934), (0, 926), (94, 934)], [(-100, 992), (-56, 1020), (0, 1028), (56, 1020), (100, 992)],
             [(-122, 994), (-66, 1044), (0, 1056), (66, 1044), (122, 994)], (900, 956), 1014)
    elif k == 'wail':
        lips([(-96, 932), (-50, 906), (0, 910), (50, 906), (96, 932)], [(-78, 942), (0, 926), (78, 942)], [(-106, 1006), (-56, 1032), (0, 1040), (56, 1032), (106, 1006)],
             [(-130, 1008), (-66, 1054), (0, 1066), (66, 1054), (130, 1008)], (900, 952), 1026)
    else:
        lips([(-78, 944), (-40, 912), (0, 914), (40, 912), (78, 944)], [(-58, 952), (-32, 930), (32, 930), (58, 952)], [(-62, 986), (-36, 1022), (0, 1032), (36, 1022), (62, 986)],
             [(-84, 984), (-46, 1044), (0, 1056), (46, 1044), (84, 984)], (900, 948))
    # her hair over her forehead, and what it throws on it (the fringe itself's its own piece, in front of this: figures.py)
    f.area([(-330, 200), (330, 200), (330, 530), (0, 514), (-330, 530)], S, 0.5, 0.7)
    f.area([(-330, 200), (330, 200), (330, 474), (-330, 474)], H[0], 1, 0.1)
    f.done(atlas)
