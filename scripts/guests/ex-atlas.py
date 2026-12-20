"""Run with Python and Pillow from repo root before ex-view.py."""
from PIL import Image,ImageDraw
import random,math,os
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
d.rectangle((114,9,116,39),'#ff6070')
d.rectangle((114,12,115,22),'#fff3dc')
d.rectangle((124,0,127,57),'#790627')
im.save('additions/ExHands.png')
