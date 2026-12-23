# Grace's new recordings to the game's loudness (-16.5 LUFS, -14 for her stress voice): python3 level.py <folder with
# the mp3s and made.json, from grace-lines.zip> <folder to write to>. Then copy them into audio/grace/.
import subprocess,re,json,glob,os,sys
IN,OUT=[p.rstrip('/')+'/' for p in sys.argv[1:3]];os.makedirs(OUT,exist_ok=True);made=json.load(open(IN+'made.json'))
def lufs(f):
    o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.search(r'Integrated loudness:\s+I:\s+(-?[\d.]+)',o)[1]),float(re.findall(r'Peak:\s+(-?[\d.]+)',o)[-1])
out=[]
for f in sorted(glob.glob(IN+'*.mp3')):
    k=os.path.basename(f);want=-14 if made[k[:-4]]['voice']=='stress' else -16.5
    src=f;I,_=lufs(f);g=want-I
    for _ in range(3): # (the limiter takes some back)
        subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af',f'volume={g}dB,aresample=96000,alimiter=limit=0.83:attack=3:release=60:level=0,aresample=24000','-ac','1','-b:a','96k',OUT+k],check=True)
        J,p=lufs(OUT+k)
        if abs(J-want)<.6: break
        g+=want-J
    out.append((J-want,p,k,I,J))
print('off target:',[o for o in out if abs(o[0])>1.2]);print('loudest peak',max(o[1] for o in out),len(out))
