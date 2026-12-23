from PIL import Image,ImageDraw
import math as m,random
names=['Intern','TopHat','Veil','BowTie','Flowers','PartyHat','Balloons']
for index,name in enumerate(names):
 random.seed(72)
 A=Image.new('RGB',(128,128));D=ImageDraw.Draw(A)
 def rgb(h):return tuple(bytes.fromhex(h))
 def shade(c,v):return tuple(max(0,min(255,round(k+v))) for k in rgb(c))
 def line(p,c,w=1):D.line(p,rgb(c),w,joint='curve')
 def poly(p,c):D.polygon(p,rgb(c))
 def rect(p,c):D.rectangle(p,rgb(c))
 def oval(p,c):D.ellipse(p,rgb(c))
 for y in range(128):
  for x in range(128):
   v=5*m.sin(.35*x+.1*y)+6*m.cos(x*.62-y*.12)+4*m.sin(x*.85)-.23*y
   c='eeeade'
   if x>=96:c='b39895';v=7*m.sin((x-96)*.15)+1*m.sin(y*.25)+2*m.cos(x*.56)
   if y>=80:
    if x<32:c='c4b7aa';v=20*m.sin((x-12)*.22)+5*m.cos(y*.29)
    elif x<64:c='25131e'
    else:
     c=['e9e1d4','292533','f9f8f0','bf2330','41502e','ffde53','cbd0d5'][index]
     v=8*m.sin(x*.32+y*.05)+5*m.cos(x*.74)-.46*(y-96)
   A.putpixel((x,y),shade(c,v))
 for i in range(285):
  x=random.randrange(95);y=random.randrange(80)
  v=random.uniform(-.14,.04)-max(0,y-62)*.01
  D.rectangle((x,y,min(95,x+random.randrange(4)),min(79,y+random.randrange(4))),tuple(int(k*(1+v)) for k in A.getpixel((x,y))))
 # Scuffed cuff and jagged sleeve seam
 for x in range(66,95):
  y=73-int(abs((x-66)%8-4)*1.7)
  line([(x,y),(x,79)],'8b7676')
  line([(x,y-1),(x,y)],'504044')
  line([(x,y-3),(x,y-2)],'fffaf0')
 for a in [-1,1]:
  def side(p):return [(32+a*x,y) for x,y in p]
  line(side([(10,1),(17,11),(13,13),(16,17),(0,35)]),'514c49',2)
  line(side([(10,1),(17,11),(13,13),(16,17),(0,35)]),'f9f7ed')
  line(side([(28,48),(15,49),(15,64),(28,64)]),'94867a')
  line(side([(28,50),(16,51)]),'fffbed')
  for y in (28,40):
   poly(side([(31,y-7),(27,y-3),(22,y-5),(25,y),(20,y+5),(27,y+3),(31,y+8)]),'574143')
   line(side([(22,y-5),(25,y),(20,y+5)]),'fff9e7')
 poly([(19,0),(45,0),(32,30)],'464041')
 poly([(25,0),(39,0),(32,17)],'786965')
 line([(32,34),(33,79)],'786f68')
 for y in [44,52,60,68]:
  oval((34,y,36,y+2),'5f5552');rect((35,y,35,y),'ddd5c7')
 rect((44,20,54,30),'887e75');rect((45,21,53,29),'d4cfc1');rect((50,15,52,22),'27262b');rect((51,16,51,18),'989798')
 for x in [19,45]:
  line([(x,1),(32,35)],'252323',3)
  line([(x,1),(32,35)],'72675e')
 rect((30,31,34,36),'242227');rect((24,34,40,43),'4a4341');rect((25,35,39,42),'f9f7eb')
 rect((26,36,30,41),'b9b6ad');line([(32,37),(37,37)],'948c84');line([(32,39),(36,39)],'a69f94')
 # Face seam from the inner edge to the outer shell
 rect((0,80,11,127),'391b26');rect((9,80,12,127),'744049');rect((12,80,14,127),'46272e');rect((15,80,16,127),'ffebcf')
 for j,y in enumerate(range(81,126,5)):
  p=[(10,y),(2+j%4,y+3),(10,y+4)]
  poly(p,'c89e7c');line(p[:2],'fff3c1')
 for y in [88,99,112,121]:
  for k,c in [(2,'433538'),(1,'737077'),(0,'f3efdc')]:line([(11,y+k+1),(15,y+k-1),(22,y+k),(23,y+k+2)],c)
  rect((22,y+2,24,y+3),'534044')
 for r,c in [(13,'532d38'),(12,'955452'),(10,'282027'),(9,'bdaa60'),(8,'e5d782'),(6,'fff1a7')]:oval((46-r,94-r,46+r,94+r),c)
 oval((38,92,54,96),'201920');rect((40,93,52,95),'0a080c');rect((40,88,42,90),'ffffed');rect((51,91,52,92),'ffffff')
 rect((33,110,62,127),'341826')
 if index==1:rect((64,109,127,119),'494044');line([(64,109),(127,109)],'77695b')
 if index==2:
  for x in range(65,128,8):
   line([(x,82),(x-2,126)],'d2cfc8',2)
   line([(x+1,82),(x+1,126)],'fffefc')
   D.arc((x-4,116,x+4,124),0,180,'#a7a4a0',1)
 if index==3:
  for j in range(5):
   poly([(67,104),(124,83+j*10),(120,87+j*10)],'7d1621')
   line([(67,104),(121,87+j*10)],'ee4b42',2)
  rect((66,83,79,95),'8f1720');rect((68,84,78,92),'df3737')
 if index==4:
  for x,y,r in [(74,102,10),(116,101,11),(96,103,18)]:
   for i in range(8):
    a=i*m.pi/4;u=x+r*.58*m.cos(a);v=y+r*.58*m.sin(a);h=r*.4
    oval((u-h,v-h,u+h,v+h),'bbaa83');oval((u-h+1,v-h+1,u+h-1,v+h-1),'fffdeb')
   oval((x-4,y-4,x+4,y+4),'dcaa4d')
 if index==5:
  for j in range(-6,10):
   y=j*6+82;poly([(64,max(y,80)),(127,max(80,y+22)),(127,max(80,y+28)),(64,max(80,y+6))],['eb4661','ffe168','52b9b5','fff1d9'][j%4])
 if index==6:
  for x in range(64,128):
   for y in range(80,128):
    v=52-75*((x-90)/32)**2-71*((y-97)/26)**2+12*m.sin(x*.18)
    A.putpixel((x,y),shade('bbc1c6',v))
  oval((78,86,88,94),'ffffff');rect((75,95,78,98),'fbffff')
 for y in range(128):
  for x in range(128):
   v=random.randint(-6,6);A.putpixel((x,y),tuple(min(255,max(0,k+v)) for k in A.getpixel((x,y))))
 if index in (4,6):
  A=A.convert("RGBA")
  for y in range(80,128):
   for x in range(64,128):
    u=(x-96)/30;v=(y-102)/21
    if index==6:hide=u*u+v*v>1 and not (abs(u)<.09 and v>0)
    else:hide=abs(v)>.40 and A.getpixel((x,y))[0]<120
    if hide:A.putpixel((x,y),(0,0,0,0))
 A.save('Textures/'+name+'.png')
