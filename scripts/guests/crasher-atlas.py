"""Amber lager, scratched suit fabric and a frayed linen cuff."""
def paint(im,d,rng):
 for y in range(88):
  for x in range(88,128):
   light=[-15,14,26,6,-4,12,62,28,-10,-28][(x-88)//4]
   v=light+rng.randrange(-5,6)
   if y in (1,4,30,81,85): v+=47
   if y in (3,6,82,86): v-=32
   im.putpixel((x,y),tuple(max(0,k+v) for k in (110,50,22)))
 gold='#d6a15e'
 ivory='#fff1c6'
 for i,c in enumerate([gold,'#5b311d',ivory,'#b68249',gold]):
  d.ellipse((91+i,37+i,124-i,76-i),c)
 for j in [43,46,67,70]:
  d.line((102,j,113,j),ivory)
 d.rectangle((89,49,126,64),ivory)
 d.rectangle((89,50,126,63),'#223533')
 for i,rows in enumerate([[6,5,6,5,6],[7,4,6,4,7],[7,4,6,4,7],[6,5,6,5,5]]):
  for y,row in enumerate(rows):
   for x in range(3):
    if row & (4>>x):
     u=93+i*8+x*2
     d.rectangle((u,52+y*2,u+1,53+y*2),ivory)
 d.line((116,33,116,42),'#ffe5b0',2)
 d.line((117,71,117,79),'#edb876')
 for y in range(89,128):
  for x in range(88,128):
   v=rng.randrange(-5,5)+[6,-3,3,-9,12][(x+y//4)//5%5]
   base=(212,199,175) if y<98 else (45,46,54)
   im.putpixel((x,y),tuple(k+v for k in base))
 d.polygon([(91,106),(108,109),(116,105),(108,112),(108,116)],'#161419')
 d.line([(94,106),(106,109),(116,105)],'#95715b',2)
 d.line([(97,108),(107,114)],'#766354')
 for x,y in [(120,117),(95,122),(113,99),(118,93)]:
  d.ellipse((x-2,y-2,x+2,y+1),'#786145')
 for x,y in [(10,19),(24,14),(43,23),(34,48),(74,46)]:
  d.line((x-2,y+2,x+2,y-1),'#ba6249',2)
  d.line((x-2,y+4,x+1,y+2),'#ffcb9a')
 # Narrow the type to stay readable across the two front facets.
 band=im.crop((92,51,124,63)).resize((24,12),resample=0)
 d.rectangle((90,51,125,62),'#223533')
 im.paste(band,(96,51))
