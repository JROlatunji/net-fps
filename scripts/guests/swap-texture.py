# Put a regenerated atlas PNG into an existing GLB without Blender, for a
# texture-only change: geometry, rig, UVs and animations stay byte for byte.
# Usage: python3 scripts/guests/swap-texture.py models/roster/X.glb additions/X.png
import json,struct,sys
glb,png=sys.argv[1],sys.argv[2]
b=open(glb,'rb').read()
n=struct.unpack_from('<I',b,12)[0]
j=json.loads(b[20:20+n]);o=20+n
bl=struct.unpack_from('<I',b,o)[0];bin_=b[o+8:o+8+bl]
assert len(j['images'])==1 and len(j['buffers'])==1
new=open(png,'rb').read()
iv=j['images'][0]['bufferView']
views=j['bufferViews']
parts=[]
for k,v in sorted(enumerate(views),key=lambda kv:kv[1].get('byteOffset',0)):
 s=v.get('byteOffset',0);data=new if k==iv else bin_[s:s+v['byteLength']]
 parts.append((k,data))
out=b''
for k,data in parts:
 out+=b'\0'*(-len(out)%4)
 views[k]['byteOffset']=len(out);views[k]['byteLength']=len(data);out+=data
out+=b'\0'*(-len(out)%4)
j['buffers'][0]['byteLength']=len(out)
js=json.dumps(j,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
body=struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(out),0x004E4942)+out
open(glb,'wb').write(struct.pack('<III',0x46546C67,2,12+len(body))+body)
print(glb,len(b),'->',12+len(body))
