# Rebase animation timelines to zero and omit invariant bind channels.
import struct,json
import sys;path=sys.argv[1]
f=open(path,'rb').read()
def u(x):return struct.pack('<I',x)
size=struct.unpack_from('<I',f,12)[0]
g=json.loads(f[20:20+size]);buf=bytearray(f[28+size:])
def get(i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
 return v.get('byteOffset',0)+a.get('byteOffset',0)
times=set()
for a in g['animations']:
 cs=[];ss=[]
 for c in a['channels']:
  s=a['samplers'][c['sampler']];n=g['nodes'][c['target']['node']];k=c['target']['path']
  if k=='scale' and not n['name'].startswith(('Gut','Escape')):continue
  if k=='translation' and n['name'] not in ['Hips','Gut','Escape.L','Escape.R','Press.L','Press.R','Jaw.L','Jaw.R']:continue
  if k=='rotation' and n['name'] in ['Root','Mouth','Grab']:continue
  times.add(s['input']);c['sampler']=len(ss);cs.append(c);ss.append(s)
 a['channels']=cs;a['samplers']=ss
for i in times:
 a=g['accessors'][i];start=get(i)
 for j in range(a['count']):
  off=start+j*4
  value=struct.unpack_from('<f',buf,off)[0]
  struct.pack_into('<f',buf,off,round(value*24-1)/24)
 a['min']=[0];a['max']=[round(a['max'][0]*24-1)/24]
# Compact and deduplicate immutable buffer data.
arr=[];views=[];data=bytearray();cache={};mapped={}
def view(i):
 v=g['bufferViews'][i];off=v.get('byteOffset',0);raw=buf[off:off+v['byteLength']]
 key=(bytes(raw),v.get('target'),v.get('byteStride'))
 if key not in cache:
  cache[key]=len(views);views.append(dict(v,byteOffset=len(data)));data.extend(raw);data.extend(bytes(-len(data)%4))
 return cache[key]
def ref(obj,key):
 i=obj[key]
 if i not in mapped:
  a=g['accessors'][i];mapped[i]=len(arr);arr.append(dict(a,bufferView=view(a['bufferView'])))
 obj[key]=mapped[i]
for p in g['meshes'][0]['primitives']:
 ref(p,'indices')
 for key in p['attributes']:ref(p['attributes'],key)
for sk in g['skins']:ref(sk,'inverseBindMatrices')
for a in g['animations']:
 for s in a['samplers']:ref(s,'input');ref(s,'output')
for im in g['images']:im['bufferView']=view(im['bufferView'])
g['bufferViews']=views;g['accessors']=arr;g['buffers'][0]['byteLength']=len(data);g['samplers'][0]['minFilter']=9728
if "Flowers" in path or "Balloons" in path:g["materials"][0].update(alphaMode="MASK",alphaCutoff=0.5)
j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
open(path,'wb').write(b'glTF'+u(2)+u(28+len(j)+len(data))+u(len(j))+b'JSON'+j+u(len(data))+b'BIN\0'+data)
