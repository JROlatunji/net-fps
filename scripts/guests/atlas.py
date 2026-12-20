from PIL import Image,ImageDraw
import random,math,sys
random.seed(42)
for i,name in enumerate(['MaidOfHonour','FlowerGirl','RingBearer','Bartender','ExGirlfriend']):
 cloth,trim,hair,legs=[('e49699','874958','d49b5c','f5c2ae'),('fff1d0','ab9067','a94921','f3bfab'),('485133','27261b','5b3121','493c30'),('35323a','161721','3d2b24','323039'),('96253c','481728','40201b','dd9e83')][i]
 skin=['f0b899','f3bca4','d59b77','c78a62','e9aa8b'][i]
 fem=i in [0,1,4]
 def rgb(c):return tuple(bytes.fromhex(c))
 def shade(c,v):return tuple(max(0,min(255,int(k+v))) for k in rgb(c))
 im=Image.new('RGB',(128,128),rgb(skin));d=ImageDraw.Draw(im)
 def rect(a,c):d.rectangle(a,rgb(c))
 def line(a,c,w=1):d.line(a,rgb(c),width=w)
 for y in range(128):
  for x in range(128):
   c=skin;v=0
   if y>=48:
    c=cloth if x<64 else legs
    v=13*math.cos((x+y*.07)*.53)+8*math.cos(x*.45)-.16*(y-70)
    if x<64 and i==2 and (x%10==1 or y%10==0):v+=32
    if x>=64 and y<81:c='fff1d1'
    if x>=96 and y<81:c=trim
    if x>=96 and y>=81:
     c=skin
     if fem:v=3-(y-90)*.14
   elif x>=48 and x<96:
    c=hair;v=16*math.sin(x*1.15+y*.2)+12*math.sin(x*.55-y*.11)+14*math.sin(y*.1)
   elif x<48:v=13-abs(x-24)*1.55-abs(y-20)*.68
   im.putpixel((x,y),shade(c,v))
 for a in [-1,1]:
  x=24+9*a
  line([(x-5*a,16),(x+2*a,13 if i!=4 else 17),(x+6*a,15 if i!=4 else 19)],hair if i!=0 else '754128',2)
  if i==4:
   d.ellipse((x-7,15,x+7,26),fill='#743f49')
   d.ellipse((x-6,16,x+6,25),fill='#35212e')
   d.ellipse((x-5,17,x+5,23),fill='#100e18')
  d.ellipse((x-4,18,x+4,21),fill='#fff1d8')
  d.ellipse((x-2,17,x+2,22),fill='#38221f')
  line([(x-4*a,18),(x+3*a,17),(x+6*a,16)],'361f23',2)
  im.putpixel((x-1,19),(255,244,230))
  if i==4:
   line([(x-4*a,22),(x,23),(x+5*a,21),(x+7*a,17)],'100c18',2)
   for offset,end in [(-2,29),(1,34 if a<0 else 32),(4,30 if a<0 else 33)]:
    u=x+offset*a
    line([(u,23),(u-a,27),(u,end)],'613945',3)
    line([(u,22),(u-a,26),(u,end-1)],'19121e',2 if offset==1 else 1)
  elif fem:line([(x-2,26),(x+3,25)],'dc8872',2)
 line([(23,22),(22,29),(26,29)],'ae6252');line([(24,23),(24,28)],'ffdabb',2)
 line([(17,34),(22,36),(27,36),(31,34)],'993641' if fem else '733d37',3)
 if i in [0,1]:line([(19,34),(28,34)],'fff4da',2)
 if i==4:
  d.polygon([(16,37),(21,33),(24,34),(26,33),(32,37),(25,39),(21,38)],'#100c16')
  line([(21,37),(26,37)],'50334a')
  rect((122,2,127,9),'720c28')
  rect((122,10,127,17),'f34059')
 if i==3:
  for a in (-1,1):d.polygon([(24,30),(24+7*a,31),(24+13*a,36),(24+9*a,36),(24,34)],'#291a19')
 if i==1:
  for j in range(38):
   x=random.randint(3,59);y=random.randint(60,122)
   line([(x-2,y+4),(x,y+1),(x+3,y-3)],'839369',2);line([(x,y),(x-3,y-1)],'829575',2)
   rect((x,y-2,x+2,y),'e3a786')
 if fem:
  for j in range(5):
   line([(8,59+j*3),(33,79+j*2),(46,84+j)],trim)
  d.polygon([(0,48),(63,48),(53,59),(42,56),(32,62),(21,56),(11,59)],'#'+skin)
  rect((0,80,63,84),trim);rect((0,81,63,83),cloth)
 else:
  d.polygon([(14,48),(50,48),(32,72)],'#ffedce')
  for y in [73,78,83,88]:rect((31,y,33,y+1),'d9a549')
  if i==2:
   for a in (-1,1):
    d.polygon([(32,54),(32+8*a,51),(32+8*a,57)],'#221919')
   # Metal colours for the pendant in an unused corner of the atlas.
   for k,c in enumerate(['854012','bd6b15','f8a526','ffdc56','fff6b1']):
    rect((122,2+7*k,127,8+7*k),c)
  else:
   rect((0,86,63,127),'efdbbd')
   for y in [120,122]:line([(0,y),(63,y)],'8d8176')
 for y in range(128):
  for x in range(128):
   v=random.randrange(-7,8);im.putpixel((x,y),tuple(min(255,max(0,k+v)) for k in im.getpixel((x,y))))
 im.save('additions/'+name+'.png')
