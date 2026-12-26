"""Pixel art for the Father of the Bride's (`manager`), Photographer's and Caterer's first-person
hands: 256x128, skin on the left as ex-atlas.py lays it out, cloth in the
40 px column after it, their props on the right half. The cheque is the one
on the Father's own model (father-atlas.py, run first).
Run from the repository root: python3 scripts/guests/trio-atlas.py manager|photo|caterer"""
import io,json,math,os,random,struct,sys
from PIL import Image,ImageDraw
who=sys.argv[1]
rng=random.Random(7)
os.makedirs('additions',exist_ok=True)
im=Image.new('RGB',(256,128))
d=ImageDraw.Draw(im)
def clamp(c):return tuple(max(0,min(255,int(round(v)))) for v in c)
def tint(c,v):return clamp(k+v for k in c)
def rgb(h):return tuple(int(h[i:i+2],16) for i in (1,3,5))
def noise(box,base,f=lambda x,y:0,grain=4):
 for y in range(box[1],box[3]):
  for x in range(box[0],box[2]):im.putpixel((x,y),tint(base,f(x,y)+rng.randint(-grain,grain)))
def roster(name):
 """The atlas inside one of the roster's models"""
 raw=open(f'models/roster/{name}.glb','rb').read()
 n=struct.unpack('<I',raw[12:16])[0]
 g=json.loads(raw[20:20+n]);v=g['bufferViews'][g['images'][0]['bufferView']]
 at=28+n+v.get('byteOffset',0)
 return Image.open(io.BytesIO(raw[at:at+v['byteLength']])).convert('RGB')

# --- skin: the back of the hand and wrist (0..63), a finger (64..87), a nail under it
skin={'manager':(212,152,120),'photo':(214,146,110),'caterer':(236,170,138),'dj':(208,136,98)}[who]
def hand(x,y):
 v=8-abs(32-x)*.72                                     # round
 v-=17*math.exp(-((y-17)/5.5)**2)*(.55+.45*math.cos((x-9)*.42)) # between the knuckles
 v+=6*math.exp(-((y-58)/16)**2)-9*(y>86)*min(1,(y-86)/20)     # the heel of it, and into the cuff's shade
 return v
noise((0,0,64,128),skin,hand,3)
for i,x in enumerate([9,24,39,54]):
 d.ellipse((x-6,11,x+6,22),fill=tint(skin,-26))
 d.ellipse((x-4,12,x+4,18),fill=tint(skin,22))
 d.line((x-3,19,x+3,19),fill=tint(skin,-40))
 end=32+(x-32)*.5
 d.line([(x-1,23),(end-1,60)],fill=tint(skin,-15),width=2)
 d.line([(x+1,23),(end+1,59)],fill=tint(skin,15),width=2)
for x,y,X,Y in [(17,34,23,72),(23,72,30,88),(44,38,40,66)]:d.line((x,y,X,Y),fill=tint((skin[0]-34,skin[1]-10,skin[2]+2),0))
for y in (96,100):d.arc((8,y-5,56,y+5),200,340,fill=tint(skin,-28))
if who=='photo':  # out in all weathers
 for _ in range(26):
  x,y=rng.randrange(4,60),rng.randrange(26,92);im.putpixel((x,y),tint(skin,-34))
if who=='caterer': # an oven burn, and a plaster on the knuckle
 d.line((40,52,52,47),fill='#b5543f',width=2);d.line((41,54,51,50),fill='#f3b79a')
 d.rectangle((17,9,31,17),fill='#e6b98c');d.rectangle((21,9,27,17),fill='#f4d9b8')
noise((64,0,88,90),skin,lambda x,y:9-abs(76-x)*2.3-(16 if y%26<2 else 0)+(9 if y%26 in (4,5,6) else 0)-(10 if y<9 else 0),3)
for y in (25,51,77):
 d.line((69,y,83,y),fill=tint(skin,-46));d.line((70,y+2,82,y+2),fill=tint(skin,-24))
nail={'manager':'#e8c2ac','photo':'#e6b79c','caterer':'#f0c4ae','dj':'#e3b08c'}[who]
d.rectangle((64,90,87,127),fill=tint(skin,-18))
d.rounded_rectangle((66,92,85,126),5,fill=nail)
d.rectangle((67,93,84,97),fill='#fff3e6')
d.ellipse((69,115,82,130),fill=tint(rgb(nail),14))
d.line((70,100,70,112),fill='#ffffff',width=2)

def text(x,y,s,c,big=1):
 """3x5 letters"""
 L={'A':'757 5 5'}
 glyph={'A':(2,5,7,5,5),'B':(6,5,6,5,6),'C':(3,4,4,4,3),'D':(6,5,5,5,6),'E':(7,4,6,4,7),'F':(7,4,6,4,4),'G':(3,4,5,5,3),'H':(5,5,7,5,5),'I':(7,2,2,2,7),'K':(5,5,6,5,5),'L':(4,4,4,4,7),
  'M':(5,7,7,5,5),'N':(6,5,5,5,5),'O':(2,5,5,5,2),'P':(6,5,6,4,4),'R':(6,5,6,5,5),'S':(3,4,2,1,6),'T':(7,2,2,2,2),'U':(5,5,5,5,7),'V':(5,5,5,5,2),'Y':(5,5,2,2,2),
  '0':(7,5,5,5,7),'1':(2,6,2,2,7),'2':(6,1,2,4,7),'4':(5,5,7,1,1),'5':(7,4,6,1,6),'6':(3,4,7,5,7),'8':(7,5,7,5,7),'/':(1,1,2,4,4),'.':(0,0,0,0,2),' ':(0,0,0,0,0),'-':(0,0,7,0,0)}
 for ch in s:
  for j,row in enumerate(glyph[ch]):
   for i in range(3):
    if row&(4>>i):d.rectangle((x+i*big,y+j*big,x+i*big+big-1,y+j*big+big-1),fill=c)
  x+=4*big

if who=='manager':
 # --- a white cuff, and the dark navy of his suit
 noise((88,0,128,30),(232,230,224),lambda x,y:-abs(108-x)*.5-(24 if y in (3,4) else 0),3)
 def cloth(x,y):
  return 9*math.sin(x*.31+y*.05)+8*math.sin(y*.16+x*.1)+(9 if (x+y//2)%26<9 else 0)
 noise((88,30,128,128),(44,49,62),cloth,2)
 d.line((88,31,127,31),fill='#15171e',width=2);d.line((88,36,127,36),fill='#5a6276')
 for y in (43,52,61):
  d.ellipse((117,y,124,y+7),fill='#12141a');d.ellipse((118,y+1,122,y+5),fill='#4c5364')
 # --- the back of the cheque, stood on end, printed fainter (and the right way round, so
 # whoever's holding it can read it); the front of it, smaller: only what he's hitting sees that (father-atlas.py drew it)
 front=Image.open('additions/Cheque.png')
 noise((128,0,184,122),(198,210,216),lambda x,y:-(9 if (x*2+y)%61<14 else 0),2)
 back=front.transpose(Image.Transpose.FLIP_LEFT_RIGHT).transpose(Image.Transpose.ROTATE_270)
 im.paste(Image.blend(im.crop((128,0,168,88)),back,.42),(128,0))
 im.paste(front.resize((56,25),Image.Resampling.BILINEAR),(200,60))
 # --- leather: stitched, a rivet at each end; the card's edge
 noise((200,0,256,28),(124,76,44),lambda x,y:-(30 if y in (0,1,26,27) else 0)+(20 if y in (3,4) else 0)+6*math.sin(x*.6),5)
 for x in range(204,254,5):
  for y in (6,21):d.line((x,y,x+2,y),fill='#d9a873')
 noise((200,28,256,52),(226,231,232),lambda x,y:-(26 if y>47 else 0),3)
 noise((200,96,228,128),(150,142,128),lambda x,y:30-3*math.hypot(x-214,y-112),4)
 # --- PlayStation pixels: twice the size (but for the cheque's print), sixteen colours a piece
 for box in((0,0,64,128),(64,0,88,128),(88,0,128,30),(88,30,128,128),(200,0,256,28)):
  q=im.crop(box);w,h=q.size
  q=q.resize((w//2,h//2),Image.Resampling.BOX).quantize(16,Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB').resize((w,h),0)
  im.paste(q,box[:2])
 im=im.point([v>>3<<3|v>>5 for v in range(256)]*3)
 im.save('additions/FatherHands.png')

elif who=='photo':
 # --- a khaki field jacket, its cuff strapped and buttoned
 k=(150,132,86)
 noise((88,0,128,30),(136,118,76),lambda x,y:-abs(108-x)*.4-(34 if y in (2,27) else 0)+(18 if y in (3,26) else 0),4)
 d.rectangle((96,8,121,22),fill='#7a6640');d.rectangle((97,9,120,20),fill='#a08a58');d.line((97,9,120,9),fill='#c7b17a')
 d.ellipse((111,11,118,18),fill='#4a3a22');d.ellipse((112,12,116,16),fill='#c8a26a')
 noise((88,30,128,128),k,lambda x,y:15*math.sin(y*.17+x*.13)+10*math.sin(x*.42+y*.08)-(9 if (x+y)%6==0 else 0),4)
 d.rectangle((91,62,124,104),fill='#6f5c38');d.rectangle((92,63,123,102),fill='#9b8653') # a pocket up the arm
 d.polygon([(91,62),(124,62),(124,74),(107,80),(91,74)],fill='#ab965f');d.line([(91,74),(107,80),(124,74)],fill='#5b4a2b')
 d.ellipse((104,71,110,77),fill='#4a3a22');d.point((106,73),fill='#e4cf9b')
 for y in (66,99):
  for x in range(93,123,3):d.point((x,y),fill='#cbb884')
 # --- the camera: leatherette, magnesium, its screen
 noise((128,0,172,40),(34,35,40),lambda x,y:(11 if (x*3+y*5)%7<2 else 0)-(6 if (x+y)%4==0 else 0),3) # leatherette
 noise((172,0,256,20),(62,65,74),lambda x,y:(28 if y in (1,2) else 0)-(22 if y>16 else 0),3)         # top plate
 noise((172,20,256,40),(46,48,55),lambda x,y:(20 if y==20 else 0)-(14 if y>36 else 0),3)              # body edge
 d.rectangle((128,40,199,95),fill='#101216');d.rectangle((130,42,197,93),fill='#24262d')
 d.rectangle((132,44,195,91),fill='#0b1a2c')
 # (on it: somebody you'd rather not have in the picture)
 for y in range(45,91):
  for x in range(133,195):im.putpixel((x,y),clamp((20+(91-y)*.5+rng.randint(-3,3),40+(91-y)*.55,72+(y-45)*.4)))
 d.rectangle((133,80,194,90),fill='#2c2a30');d.line((133,80,194,80),fill='#8a6a3a')
 for x,h in [(135,16),(143,24),(180,20),(187,28)]:d.rectangle((x,80-h,x+7,80),fill='#121622');d.point((x+2,84-h),fill='#ffd27a');d.point((x+5,88-h),fill='#ffd27a')
 d.rounded_rectangle((152,51,176,90),8,fill='#c9893f');d.rounded_rectangle((156,48,172,90),8,fill='#a83a24');d.line((159,50,159,86),fill='#d8644a',width=2)
 d.ellipse((156,57,163,64),fill='#f6f2e4');d.ellipse((165,56,172,63),fill='#f6f2e4');d.rectangle((159,60,161,62),fill='#111');d.rectangle((167,59,169,61),fill='#111')
 d.rectangle((158,69,170,77),fill='#1c0a08');[d.rectangle((x,69,x+1,71),fill='#f3e3b0') for x in (159,163,167)]
 d.line([(160,49),(164,52),(168,49)],fill='#ffd12e',width=2)
 for a,b2,c,e in [(136,48,142,48),(136,48,136,54),(191,48,185,48),(191,48,191,54),(136,88,142,88),(136,88,136,82),(191,88,185,88),(191,88,191,82)]:d.line((a,b2,c,e),fill='#e8f6ff')
 d.ellipse((139,51,142,54),fill='#ff3b2e');text(180,83,'F2.8'.replace('F','F'),'#e8f6ff') if False else None
 text(138,83,'1/250','#d9f2ff')
 # buttons and a wheel beside the screen
 d.rectangle((200,40,227,95),fill='#2a2c33')
 for y,c in [(45,'#c9362c'),(55,'#8d95a3'),(65,'#8d95a3')]:d.ellipse((208,y,216,y+8),fill='#111217');d.ellipse((209,y+1,214,y+6),fill=c)
 d.ellipse((203,75,224,94),fill='#14151a');d.ellipse((205,77,222,92),fill='#4a4e59');d.ellipse((210,81,217,88),fill='#cfd6e0')
 # the glass, end on
 lens=roster('Photographer').crop((99,2,127,30))
 im.paste(lens.resize((28,28),0),(228,40))
 # the barrel: rubber ribs, a red ring, engraved numbers
 noise((228,68,256,96),(30,31,35),lambda x,y:(22 if x%4==0 else 0)+(14 if y in (68,95) else 0),3)
 d.rectangle((228,88,255,90),fill='#d8362b')
 # the flash: its head, its bulb
 noise((128,96,156,128),(40,42,48),lambda x,y:22 if y in (97,98) else 0,3)
 d.rectangle((156,96,199,127),fill='#c9d6e6')
 for x in range(156,200,4):d.line((x,96,x,127),fill='#f7fbff',width=2)
 d.rectangle((156,96,199,127),outline='#50555f')
 # the reel: tin, a label, film coming off it; and a flash going off
 noise((200,96,228,112),(120,128,140),lambda x,y:30*math.cos((x-206)*.35)+(18 if y in (97,110) else 0),3)
 d.rectangle((200,112,227,127),fill='#18181d')
 for x in range(201,228,5):d.rectangle((x,113,x+2,115),fill='#e9dcc0');d.rectangle((x,124,x+2,126),fill='#e9dcc0');d.rectangle((x,117,x+3,122),fill='#7b5a32')
 d.rectangle((228,96,255,127),fill='#ffffff');d.rectangle((228,120,255,127),fill='#ffd21f');d.rectangle((228,120,240,127),fill='#d8362b')
 im.save('additions/PhotoHands.png')

elif who=='dj':
 # --- his arm: no cuff to be in the shade of, so it's lit all the way up, with the hair on it
 noise((0,90,64,128),skin,lambda x,y:8-abs(32-x)*.62-(y-90)*.16,3)
 for _ in range(46):
  x,y=rng.randrange(3,60),rng.randrange(98,127);d.line((x,y,x+1,y+1),fill=tint(skin,-24))
 # --- wristbands: a gold VIP one, a neon one, a purple one (his T-shirt's purple)
 def band(y0,base,ink):
  noise((88,y0,128,y0+10),rgb(base),lambda x,y:-(26 if y in(y0,y0+9) else 0)+(18 if y==y0+1 else 0),4)
  for x in range(90,128,6):
   d.line((x,y0+3,x+2,y0+5),fill=ink);d.line((x+2,y0+5,x,y0+7),fill=ink) # (a zigzag: it's the same whichever arm it's on)
 band(0,'#e0aa3e','#3a2208');band(10,'#3fe0b4','#0f6a58');band(20,'#8a52a8','#f4d9ff')
 # --- the microphone: a black barrel, gold at the collar, a lit switch; and its steel mesh
 noise((128,0,192,96),(38,38,48),lambda x,y:30*math.cos((x-146)*.13)-(5 if y%9==0 else 0),3)
 noise((128,46,192,58),(212,160,54),lambda x,y:38*math.cos((x-146)*.13)-(30 if y in(46,57) else 0),4)
 noise((128,28,192,38),(120,126,140),lambda x,y:36*math.cos((x-146)*.13)-(30 if y in(28,37) else 0),4)
 for y in(66,70,74,78,82):d.line((128,y,191,y),fill='#191922')
 noise((192,0,256,64),(150,158,174),lambda x,y:34*math.cos((x-214)*.1)+16*math.cos((y-14)*.09)-(46 if (x+y)%4==0 or (x-y)%4==0 else 0),4)
 d.rectangle((192,28,255,36),fill='#23242c');d.line((192,29,255,29),fill='#5a5e6c')
 noise((192,96,232,128),(32,32,40),lambda x,y:0,3)
 d.rectangle((214,98,230,108),fill='#12131a');d.rectangle((216,100,228,106),fill='#77ffd6');d.rectangle((216,100,220,106),fill='#d9fff4')
 noise((232,96,256,128),(30,30,36),lambda x,y:22*math.cos((x-238)*.35)+(10 if y%4==0 else 0),3)
 im.save('additions/DJHands.png')

else:
 # --- chef's whites: the cuff turned back, a line of piping, knotted buttons
 noise((88,0,128,30),(234,233,226),lambda x,y:-abs(108-x)*.35-(30 if y in (24,25) else 0)-(10 if x%11==0 else 0),3)
 d.line((88,6,127,6),fill='#b8322a',width=2)
 for x in (97,117):d.ellipse((x-4,11,x+4,19),fill='#8f8d86');d.ellipse((x-3,12,x+2,17),fill='#ffffff')
 noise((88,30,128,128),(224,222,214),lambda x,y:16*math.sin(y*.15+x*.12)+9*math.sin(x*.33-y*.09)-6,3)
 for x,y,r,c in [(101,58,5,'#b7372b'),(106,63,2,'#b7372b'),(97,66,2,'#c5493a'),(118,84,4,'#d79a1c'),(113,89,2,'#d79a1c')]:d.ellipse((x-r,y-r,x+r,y+r),fill=c)
 for y in range(108,128):  # a tea towel's end tucked in the crook
  for x in range(88,128):im.putpixel((x,y),tint((236,226,204) if (x//5+y//5)%2 else (178,60,50),rng.randint(-4,4)))
 # --- tomato: a faceted glass bottle, 80 px round
 def glass(x,y):
  f=(x-128)%10
  return [34,58,14,0,-6,-10,-14,-22,-30,-8][f]
 noise((128,0,208,96),(158,24,18),glass,4)
 noise((128,0,208,10),(228,226,216),lambda x,y:-((x-128)%5==0)*40+(16 if y<2 else 0)-(40 if y>8 else 0),3)  # the cap's ribs
 d.rectangle((128,34,207,78),fill='#f2e6c4');d.rectangle((128,35,207,37),fill='#c8952f');d.rectangle((128,75,207,77),fill='#c8952f')
 for X in (128,168):
  d.ellipse((X+10,39,X+30,58),fill='#7d1710');d.ellipse((X+11,39,X+29,57),fill='#d8301f');d.ellipse((X+14,41,X+20,46),fill='#ff8d6a')
  d.polygon([(X+20,43),(X+13,39),(X+18,38),(X+20,35),(X+22,38),(X+27,39)],fill='#3f8a34')
  text(X+9,63,'TOMATO','#8a1b12')
  d.line((X+9,71,X+31,71),fill='#c8952f')
 for x in range(128,208,10):
  for y in range(34,78):im.putpixel((x,y),tint(im.getpixel((x,y)),-34));im.putpixel((x+1,y),tint(im.getpixel((x+1,y)),18))
 # --- mustard: a squeezy bottle, 48 px round
 noise((208,0,256,96),(238,178,14),lambda x,y:26*math.cos((x-222)*.16)-(22 if (y%24)<2 else 0)+(12 if (y%24) in (3,4) else 0),4)
 d.rectangle((208,30,255,64),fill='#b8281c');d.rectangle((208,31,255,32),fill='#ffe9a8');d.rectangle((208,62,255,63),fill='#ffe9a8')
 text(218,38,'MUST','#fff4cf',2);text(222,51,'ARD','#fff4cf',2)
 noise((128,96,176,128),(198,40,28),lambda x,y:26*math.cos((x-142)*.16)-(30 if (x%6)==0 else 0),4) # its cap and spout
 # --- lids and bases; what comes out
 noise((176,96,208,128),(150,20,16),lambda x,y:30-1.9*math.hypot(x-190,y-110),4)
 noise((208,96,256,128),(250,196,20),lambda x,y:24*math.sin(x*.5+y*.35),6)
 im.save('additions/CatererHands.png')
