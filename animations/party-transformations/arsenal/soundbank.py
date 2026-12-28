"""Rebuild the arsenal effects from the game's SFX pack and original synthesis.
Run with Python 3, NumPy and SciPy. Sources and licences are in audio/CREDITS.txt.
The output uses the existing game ADPCM format, with a separate table of takes.
"""
import json
import struct
import sys
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, iirpeak, lfilter, resample_poly
from functools import lru_cache

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / 'scripts'))
from sounds import STEP, IDX, adpcm

R = 32000
rng = np.random.default_rng(4371)
raw = (ROOT / 'audio/sounds.bin').read_bytes()
size = struct.unpack_from('<I', raw)[0]
table = json.loads(raw[4:4+size])
bank = {}
data = bytearray()


@lru_cache(None)
def take(name, variant):
    spec = table[name]
    start, count, _ = spec['t'][variant % len(spec['t'])]
    result = np.empty(count)
    v = k = 0
    for j in range(count):
        c = (raw[4 + size + start + j//2] >> (4*(j % 2))) & 15
        s = STEP[k]
        step = (s >> 3) + (s if c & 4 else 0) + (s >> 1 if c & 2 else 0) + (s >> 2 if c & 1 else 0)
        v = min(32767, max(-32768, v + (-step if c & 8 else step)))
        k = min(88, max(0, k + IDX[c & 7]))
        result[j] = v / 32768
    return resample_poly(result, R, spec['r'])


def time(d):
    return np.arange(round(R*d))/R


def band(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], fs=R, btype='bandpass', output='sos'), x)


def rms(x):
    return np.sqrt(np.mean(x*x)+1e-12)


def sample(name, d, rate=1, lo=40, hi=12500, variant=0):
    src = take(name, variant)
    x = band(np.interp(time(d)*rate*R, np.arange(len(src)), src, right=0), lo, hi)
    return x / max(.03, np.abs(x).max())


def air(d, lo, hi, decay=5, rise=.0006):
    t = time(d)
    x = band(rng.normal(size=t.size), lo, hi)
    return x/rms(x)*np.minimum(1, t/rise)*np.exp(-decay*t/d)


def bend(d, start, end, sweep, decay=6, grit=0):
    t = time(d)
    phase = 2*np.pi*(end*t + (start-end)*sweep*(1-np.exp(-t/sweep)))
    return np.sin(phase + grit*np.sin(phase*2.71)*np.exp(-t/.043))*np.exp(-t*decay/d)


def ring(d, hz, q=14):
    t = time(d)
    x = lfilter(*iirpeak(hz, q, fs=R), rng.normal(size=len(t)))
    return x/rms(x)*np.exp(-5*t/d)


def mix(*layers):
    out = np.zeros(max(round(start*R)+len(x) for start, vol, x in layers))
    for start, vol, x in layers:
        a = round(start*R)
        out[a:a+len(x)] += x*vol
    return out


def save(name, x, drive=1.25):
    # Preserve brief attacks while keeping the long tail clear of quantisation chatter.
    x = band(np.tanh(drive*x), 34, 13100)
    x[:12] *= np.linspace(0,1,12)
    x[-180:] *= np.linspace(1,0,180)
    x *= .93 / max(.01, abs(x).max())
    power = np.convolve(x[:min(R//2,len(x))]**2, np.ones(320)/320, 'valid')
    gain = min(1.1, .39/np.sqrt(max(power)))
    bank.setdefault(name, {'r':R, 't':[]})['t'].append([len(data),len(x),round(float(gain),5)])
    data.extend(adpcm(x))


# Base resonance, energy sweep, pressure duration and the physical layer for each weapon.
profiles = [
    (76, 1580, .35, 'hitBottle'), (93, 2160, .29, 'clang'),
    (49, 660, .61, 'hitShield'), (57, 430, .55, 'boxBreak'),
    (81, 420, .31, 'burn'), (97, 1920, .34, 'hitClaw'),
    (86, 2870, .31, 'vanish'), (58, 570, .60, 'grenade'),
    (45, 3210, .86, 'flash'), (65, 990, .26, 'hitMic'),
    (53, 1280, .63, 'shieldBreak'), (107, 2460, .34, 'swingFlowers'),
    (63, 780, .55, 'heavy'), (92, 3540, .38, 'petals')
]
for i,(bass,energy,d,source) in enumerate(profiles):
    for n in range(3):
        f = rng.uniform(.94,1.06)
        weight = d > .4
        # Supersonic crack, pressure wave, fractured plasma core, bolt return and gas bleed.
        layers = [
            (0,.55,air(.046,1400,11700,6,.00015)),
            (.001,.48,air(.088,240,3700,4)),
            (.003,1.1,bend(d,335*f,bass,.009,7,.39)),
            (.004,.49,air(d,64,495,7)),
            (.007,.64,sample(source,d,.77*f,160,9200,n)*np.exp(-time(d)*4/d)),
            (.006,.41,bend(.21,energy*f,energy*.17,.019,6,.98)),
            (.021,.22,air(d,610,6500,6,.006)),
            (.044 if not weight else .081,.31,sample('cartShake',.116,1.47*f,690,7500,n)),
            (.074,.15,ring(d,670*f,6)),
        ]
        if weight:
            layers += [(.021,.62,sample('bomberBurst',d,.72,40,2700,n)),(.035,.47,bend(d,120,44,.051))]
        if i==0: # champagne pressure, glass harmonics, fine bubbles
            layers += [(.011,.32,sample('pop',.18,1.35)),(.039,.13,ring(.23,3060,65))]
            layers += [(.04+k*.017,.14,bend(.054,930+k*160,1700+k*300,.011)) for k in range(4)]
        elif i==1:
            layers += [(.024,.26,ring(.23,1210,42)),(.038,.2,ring(.19,2570,56))]
        elif i==2:
            layers += [(.027,.6,ring(.38,157,4)),(.092,.5,sample('sdLand',.41,1.45))]
        elif i in (3,10):
            layers += [(j*.006,.61,air(.16,110+170*j,4600+920*j)) for j in range(1,5)]
            layers += [(.11,.49,sample('boxBreak' if i==3 else 'hitSword',.32,1.52,460))]
        elif i==4:
            layers += [(.012,.44,air(.29,275,2400,4)*(.75+.25*np.sin(time(.29)*297)))]
        elif i==5:
            layers += [(.028,.52,bend(.23,319,1710,.047,5,.74))]
        elif i==6:
            layers += [(.032,.37,bend(.22,1270,500,.074,4,.28))]
        elif i==7:
            layers += [(.011,.9,sample('popBig',.46,.79)),(.123,.38,sample('clang',.21,1.62,900))]
        elif i==8:
            layers += [(.008,.72,air(.23,400,12200)),(.017,.54,bend(.68,4340,230,.069,6,.86)),
                       (.126,.45,sample('gate',.49,1.56,190,2500))]
        elif i==9:
            layers += [(0,1.1,bend(.22,216,53,.018,5,1.2)),(.038,.32,bend(.13,450,160,.018,5,1.4))]
        elif i==11:
            layers += [(.023,.33,bend(.25,730,1640,.075,4)),(.042,.18,ring(.31,2130,57))]
        elif i==12:
            layers += [(.025,.53,sample('burn',.31,1.39)),(.095,.43,sample('cartShake',.23,.67))]
        else:
            layers += [(.021+j*.013,.17,ring(.26,rng.uniform(2900,7600),59)) for j in range(6)]
        save(f'gun{i}',mix(*layers),1.48)

# Mechanical contacts are kept separate so they stay on the animation's exact frames.
for n in range(3):
    for name,base,d,f,hz in [
        ('release','cartShake',.115,390,3200),('rack','door',.165,217,2050),
        ('seat','hitShield',.19,128,920),('lock','hitMic',.122,286,4100),
        ('step','stepMetal',.28,92,1050),('land','land',.39,70,460),
        ('body','hitBeer',.19,119,1550),('critical','shieldBreak',.26,231,3710),
        ('break','boxBreak',.43,132,2380),('deck','clang',.24,874,4800),
        ('scrape','stepHard',.24,213,1650)]:
        k=rng.uniform(.91,1.09)
        x=[(0,.92,sample(base,d,k,55,12700,n)),(.002,.52,bend(d,f*2.6,f*.61,.009,9,.24)),
           (.001,.27,air(d,hz*.28,min(12600,hz*4),10)),(.024,.15,ring(d*.8,hz,9))]
        if name in ('critical','deck','break'):
            x+=[(.011,.28,bend(.19,3650,1420,.031,6)),(.081,.14,ring(.24,5400*k,59))]
        save(name,mix(*x))
    save('brass',mix((0,.31,air(.056,1200,11000)),(.002,.2,ring(.18,4100+n*291,80)),(.015,.25,ring(.16,2320+n*95,50))))
    save('hiss',mix((0,.32,air(.32,1130,7700,4,.052)),(.031,.71,sample('swing',.26,1.26,310,8100,n))))
    save('glass',mix(*[(j*.019,.27,ring(.34,rng.uniform(2300,7300),62)) for j in range(6)]))
    save('rush',mix((0,.74,sample('swingHeavy',.39,.88,140,6300,n)),(.03,.32,air(.36,120,2100,4,.11))))
    save('breath',mix((0,.68,sample('sdBreath',.79,1.43,180,5100,n)),(.09,.18,air(.58,140,960,3,.09))))
save('cork',mix((0,1,sample('popBig',.32,1.19)),(.003,.71,bend(.17,714,107,.015)),(.04,.38,air(.61,1820,9600,4,.024)),(.053,.49,sample('fizzing',.69,1.26))))
save('coil',mix((0,.24,air(.27,800,4900,3,.06)),(.01,.33,bend(.31,460,1690,.19,4,.45))))
save('jet',mix((0,.67,sample('jump',.5,.85)),(.01,.52,air(.56,87,1270,4,.04)),(.007,.29,air(.46,850,7800,4,.026))))
for j,source in enumerate(['swingHeavy','swingSword','bassDrop']):
    t=time(.22)
    charge=air(.22,140+j*163,4400+j*1240,0)*(.07+.36*(t/.22)**2)
    save(f'cast{j}',mix((0,.67,sample(source,.25,1.16)),(0,.81,charge),
        (0,.39,bend(.22,[216,630,95][j],[1140,2980,553][j],.23,0,1.22)*(t/.22)**1.6)))
    save(f'slam{j}',mix((0,.94,sample(['hitShield','hitSword','sdLand'][j],.62,.86)),
        (.006,1.04,bend(.59,244,[64,111,38][j],.026,6,.72)),
        (.002,.54,air(.31,220,8300)),(.016,.43,air(.64,60,850)),
        (.024,.66,sample(['heavy','swingSword','bomberBurst'][j],.71,.73,80,6400)),
        (.07,.22,ring(.48,[812,2520,192][j],17))))
head=json.dumps(bank,separators=(',',':')).encode()
(HERE/'arsenal.bin').write_bytes(struct.pack('<I',len(head))+head+data)
print(len(bank),'cues,',sum(len(b['t']) for b in bank.values()),'takes,',len(data),'bytes')
