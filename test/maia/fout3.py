# gebruik: fout3.py <stockfish>   Speelt elk goed antwoord uit fout2.json verder uit: 16 halve zetten met evaluatie, naar fout3.json
import subprocess,sys,json,time
from concurrent.futures import ThreadPoolExecutor
N=16; eng=sys.argv[1]; taken=sorted({(f[2],tuple(pv)) for f in json.load(open("fout2.json")) for pv in f[3]}); t0=time.time()
def werk(d):
    p=subprocess.Popen([eng],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1); p.stdin.write("setoption name Hash value 64\n"); uit={}
    def zoek(k,ms_,ms):
        p.stdin.write(f"position fen {k} 0 1 moves {' '.join(ms_)}\ngo movetime {ms}\n"); p.stdin.flush(); v=None; pv=[]
        for l in p.stdout:
            t=l.split()
            if "score" in t and "upperbound" not in t and "lowerbound" not in t:
                i=t.index("score"); x=int(t[i+2]); v=x if t[i+1]=="cp" else (10000-abs(x))*(1 if x>0 else -1); pv=t[t.index("pv")+1:] if "pv" in t else []
            if t and t[0]=="bestmove": return v,pv
    for k,pv in d:
        wit=k.split()[1]=="w"; rij=[pv[0]]; ev=[]
        while True:
            n=len(rij)-1; vast=n<len(pv)-1; v,best=zoek(k,rij,150 if vast else 250)
            aan=wit==(len(rij)%2==0); ev.append(v if aan else -v)   # vanuit wit; mat op het bord: v = 10000 tegen wie aan zet is
            if n>=N or not best: break
            rij.append(best[0] if not vast or abs(v)>9000 else pv[n+1])
        uit[k+"|"+pv[0]]=[rij[1:],ev]
    p.stdin.write("quit\n"); p.stdin.flush(); return uit
R={}
for u in ThreadPoolExecutor(7).map(werk,[taken[i::7] for i in range(7)]): R.update(u)
json.dump(R,open("fout3.json","w")); print(len(R),"antwoorden",round(time.time()-t0),"s")
