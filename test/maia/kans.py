import sys,struct,math,subprocess,json,time
R=list(map(int,sys.argv[3].split(","))); rows=[l.rstrip("\n").split("\t") for l in open(sys.argv[1])]
inv=[f"{r[1]} {e} {e}\n" for r in rows for e in R]; n=6; t0=time.time()
dl=[inv[len(inv)*i//n:len(inv)*(i+1)//n] for i in range(n)]
from concurrent.futures import ThreadPoolExecutor
def w(d): return subprocess.run(["./maia"],input="".join(d).encode(),capture_output=True,check=True,env={"VECLIB_MAXIMUM_THREADS":"1"}).stdout
b=b"".join(ThreadPoolExecutor(n).map(w,dl)); assert len(b)==len(inv)*4355*4; uit={}; q=0
for r in rows:
    z=[x.split("=",1) for x in r[2].split(" ")]; d={s:[] for _,s in z}; v=[]
    for e in R:
        f=struct.unpack_from("<4355f",b,q); q+=4355*4; l=[f[int(i)] for i,_ in z]; m=max(l); p=[math.exp(x-m) for x in l]; s=sum(p)
        for (_,san),x in zip(z,p): d[san].append(round(x/s,4))
        h=max(f[4352:]); u=[math.exp(x-h) for x in f[4352:]]; v.append(round((u[2]+u[1]/2)/sum(u),3))
    uit[r[0]]={"p":d,"w":v}
json.dump(uit,open(sys.argv[2],"w")); print(len(rows),"stellingen",round(time.time()-t0,1),"s")
