import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
R=48000
rng=np.random.default_rng(13)
a=np.zeros((R*10,2))
def noise(n,l,h):
 y=sosfilt(butter(3,[l,h],fs=R,btype='bandpass',output='sos'),rng.normal(size=n))
 return y/np.std(y)
def put(t,x,p=0):
 i=round(t*R)
 a[i:i+len(x)]+=x[:,None]*np.sqrt([1-p,1+p])
def chirp(t,b,f,d):
 return np.sin(6.283185*(b*t+f*d*(1-np.exp(-t/d))))
t=np.arange(R*8)/R
for p in [-.78,.78]:
 put(0,.055*noise(len(t),40,145)+.022*noise(len(t),270,1300)*(1+t/5),p)
u=np.arange(R)/R
put(0,.2*noise(R,250,2200)*np.exp(-((u-.42)/.13)**2))
for j in range(92):
 p=rng.uniform(-.85,.85)
 put(j/12,.083*noise(R,65,275)*np.exp(-u*27)+.034*noise(R,1100,4100)*np.exp(-u*32),p)
 if j%5==0:
  put(j/12,.065*np.tanh(3*chirp(u,rng.uniform(110,235),270,.28)+noise(R,190,480)*.75)*np.sin(np.pi*u)**4,p)
for j in range(12):
 for i in range(3):
  tm=.7+j*.6+i*4/30
  f=rng.uniform(.9,1.1)
  blast=1.17*chirp(u,61,221*f,.013)*np.exp(-u*23)+.6*chirp(u,364*f,1800,.024)*np.exp(-u*28)
  blast+=.62*noise(R,180,1750)*np.exp(-u*31)+.35*noise(R,3200,9200)*np.exp(-u*71)
  put(tm,blast,.1)
  put(tm+.032,.33*noise(R,110,440)*np.exp(-u*18)+.17*noise(R,2300,7150)*np.exp(-u*33),-.25)
  if i==2:put(tm+.044,(.32*chirp(u,49,126,.05)+.26*noise(R,60,780)+.086*chirp(u,1343,530,.03))*np.exp(-u*8),-.14)
for d,g in [(.065,.14),(.125,.092),(.225,.06),(.343,.04)]:
 k=int(d*R);a[k:]+=a[:-k,::-1]*g
out=.94*np.tanh(a[:8*R]*.91)*np.minimum(1,(8-t)*5)[:,None]
write('shots.wav',R,np.int16(out*32767))
