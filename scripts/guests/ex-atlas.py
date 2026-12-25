"""Run with Python and Pillow from repo root before ex-view.py."""
from PIL import Image,ImageDraw
import sys,random,math,os
os.makedirs('additions',exist_ok=True)
rng=random.Random(14)
im=Image.new('RGB',(128,128))
d=ImageDraw.Draw(im)
for y in range(128):
 for x in range(128):
  if x<64:
   base=(242,178,144)
   v=6-abs(32-x)*.8-15*math.exp(-((y-16)/6)**2)
  elif x<88:
   base=(241,169,139)
   v=9-abs(76-x)*2.7-15*(y%22<3)
  elif x<112:
   base=(138,24,56)
   v=19*math.cos(.54*x+.03*y)+9*math.sin(.23*y+.5*x)
  elif y<64:
   base=(196,13,40)
   v=22-abs(120-x)*6-20*(y//9%2)
  else:
   base=(160,170,181)
   v=[80,-18,38,-57,14][y//4%5]
  v+=rng.randint(-5,5)
  im.putpixel((x,y),tuple(max(0,min(255,round(k+v))) for k in base))
# Tendons, scrape marks, bruised knuckles and creases.
for x in [9,24,39,54]:
 d.ellipse((x-6,10,x+6,22),'#d78976')
 d.ellipse((x-4,12,x+4,17),'#ffceb1')
 d.line([(x,22),(32+(x-32)*.52,59)],'#e39c80',2)
 d.line([(x+2,22),(32+(x-32)*.52+2,60)],'#ffc59f',2)
if '--ring' in sys.argv:
 # Blade bevels, gilt band, blued steel, leather, linen and cuff.
 for i,c in enumerate(['#ecffff','#6be4ff','#3283c1','#bdfaff','#416b99','#b1dbfc','#536e8f','#2c3d56',
                       '#ffe780','#be7120','#fff8cc','#ffad2c','#4e291e','#884631','#c7804c','#263954']):
  x=88+(i%4)*10
  y=i//4*22
  d.rectangle((x,y,x+9,y+21),c)
 for y in range(89,128):
  for x in range(88,128):
   v=int(10*math.cos(x*.49+y*.14)+rng.randrange(-4,5))
   if y>98:v+=int(13*math.sin(y*.74+x*.19))
   im.putpixel((x,y),(222+v,203+v,169+v))
 for y in (89,97,99):
  d.line((88,y,127,y),'#8f7252')
 d.ellipse((105,90,109,96),'#ac825e','#66462e')
 d.line((106,91,108,91),'#fff1bd')
 im.save('additions/RingHands.png')
 sys.exit()
if '--bartender' in sys.argv:
 import runpy
 runpy.run_path(os.path.join(os.path.dirname(__file__),'wine-atlas.py'))['paint'](im,d,rng)
 im.save('additions/BartenderHands.png')
 sys.exit()
if '--crasher' in sys.argv:
 import runpy
 runpy.run_path(os.path.join(os.path.dirname(__file__),'crasher-atlas.py'))['paint'](im,d,rng)
 im.save('additions/CrasherHands.png')
 sys.exit()
if '--maid' in sys.argv or '--flower' in sys.argv:
 # Keep the fingers and knuckles softly shaded at small screen sizes.
 for y in range(128):
  for x in range(88):
   if x>=64 and y>=90:continue
   v=int(5-abs(x-(32 if x<64 else 76))*(.46 if x<64 else 1.35)+rng.randrange(-3,4))
   im.putpixel((x,y),(244+v,184+v,153+v))
 d.rectangle((64,90,87,127),'#b53b5c')
 d.ellipse((65,91,86,123),'#ed7387')
 d.ellipse((69,96,81,119),'#ffacb3')
 d.line([(67,98),(76,101),(84,98)],'#ffede2',3)
 d.line([(71,105),(71,113)],'#fff1dc',2)
 # Satin pleats and the two rose tiles, with curling, offset petal margins.
 for x in range(88,128):
  for y in range(128):
   v=int(17*math.sin(x*.77+y*.08)+6*math.cos(y*.65)+rng.randrange(-4,5))
   im.putpixel((x,y),(226+v,151+v,157+v))
 for cy,palette in [(20,['#87233c','#bd4158','#fa737f','#ffb1a8','#ffddd4']),
                    (60,['#a15546','#da9175','#ffe1bb','#ffebcb','#fff9ea'])]:
  for radius,n in [(19,5),(12,4),(6,3)]:
   for j in range(n):
    a=math.tau*j/n+radius
    def petal(r,theta):
     return (108+r*math.cos(a+theta),cy+r*math.sin(a+theta))
    for i in range(5):
     r=radius-i*.64
     d.polygon([petal(r*.24,-.2),petal(r*.84,-.77),petal(r,-.3),petal(r,.35),petal(.75*r,.79),petal(.5*r,.68)],palette[[0,4,3,2,2][i]])
  d.ellipse((106,cy-2,109,cy+1),palette[0])
 for i,c in enumerate(['#335b44','#6c995e','#85a465','#fcf3db','#ba6670','#ffb9be','#90633e','#ffdae1']):
  d.rectangle((88+5*i,81,92+5*i,87),c)
 if '--flower' in sys.argv:
  # Basket weave, braided trim and a bed of pink and cream petals.
  for y in range(89,128):
   for x in range(88,128):
    u=(x+5*(y//5%2))%10
    v=[-50,21,9,0,-19][y%5]+[ -25,-8,0,8,15,18,14,10,6,0][u]
    im.putpixel((x,y),(165+v,105+v,56+v))
  d.rectangle((88,40,127,79),'#693827')
  for i in range(86):
   x=rng.randrange(88,128); y=rng.randrange(40,80)
   dark,light=rng.choice([('#b4254c','#ff6681'),('#db7990','#ffb3b7'),('#cd9968','#fff1cd')])
   d.ellipse((max(88,x-4),max(40,y-4),min(127,x+4),min(79,y+4)),dark)
   d.ellipse((max(88,x-3),max(40,y-3),min(127,x+2),min(79,y+1)),light)
  for x,y,c in [(106,61,'#ff98a4'),(111,57,'#fff3cf'),(113,64,'#ff496a')]:
   d.ellipse((x-4,y-3,x+4,y+3),'#b23d4b')
   d.ellipse((x-3,y-3,x+3,y+1),c)
  im.save('additions/FlowerHands.png')
 else:im.save('additions/MaidHands.png')
 sys.exit()
for x,y,l in [(18,38,18),(15,41,10),(39,29,11),(29,68,13),(7,22,8)]:
 d.line([(x,y+1),(x+l*.48,y+l+1)],'#ffccad',2)
 d.line([(x,y),(x+l*.48,y+l)],'#9c4847',2)
 d.line([(x+1,y+2),(x+l*.3,y+l*.64)],'#75293a')
for y in [22,44,66]:
 d.line([(69,y),(77,y+1),(82,y)],'#ac594c',2)
 d.line([(70,y+2),(79,y+3)],'#ffd3b2')
for y in [15,53,89]:
 d.polygon([(93,y),(106,y+7),(99,y+6)],'#430d26')
 d.polygon([(94,y+1),(104,y+6),(99,y+5)],'#e5a07d')
# Her talons, root at the bottom: burnt black, up through blood red to a bone point. The left of it's the lit side.
for y in range(64):
 for x in range(112,128):
  t=1-y/60+rng.uniform(-.035,.035)
  stops=[(0,(30,10,16)),(.22,(58,8,20)),(.42,(168,12,34)),(.72,(222,34,48)),(.86,(244,150,120)),(1.1,(255,236,206))]
  c=stops[-1][1]
  for (a,p),(z,q) in zip(stops,stops[1:]):
   if t<=z:
    k=max(0,(t-a)/(z-a));c=[m+(n-m)*k for m,n in zip(p,q)];break
  side=1.12 if x in (115,116) else 1.0 if x<121 else .72 if x<125 else .5
  im.putpixel((x,y),tuple(min(255,int(v*side)) for v in c))
# and the ends of her fingers gone dark with it
for y in range(4,30):
 for x in range(64,88):
  k=max(0,min(.8,(27-y)/17))
  im.putpixel((x,y),tuple(int(p+(q-p)*k) for p,q in zip(im.getpixel((x,y)),(74,20,34))))
im.save('additions/ExHands.png')
