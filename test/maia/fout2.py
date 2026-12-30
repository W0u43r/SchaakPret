# gebruik: fout2.py <stockfish> <cache met scores voor de zet>
import subprocess,sys,json,time
from concurrent.futures import ThreadPoolExecutor
eng,cache=sys.argv[1:3]; C=json.load(open(cache)); rows=[l.rstrip("\n").split("\t") for l in open("fout1.tsv")]
def draai(ks,ms,mv):
    def w(d):
        p=subprocess.Popen([eng],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1); u={}; p.stdin.write(f"setoption name Hash value 64\nsetoption name MultiPV value {mv}\n")
        for k in d:
            p.stdin.write(f"position fen {k} 0 1\ngo movetime {ms}\n"); p.stdin.flush(); L={}
            for l in p.stdout:
                t=l.split()
                if "score" in t and "pv" in t and "upperbound" not in t and "lowerbound" not in t:
                    i=t.index("score"); v=int(t[i+2]); L[int(t[t.index("multipv")+1])]=[v if t[i+1]=="cp" else (10000-abs(v))*(1 if v>0 else -1),t[t.index("pv")+1:][:8]]
                if t and t[0]=="bestmove": u[k]=[L[i] for i in sorted(L)]; break
        p.stdin.write("quit\n"); p.stdin.flush(); return u
    r={}
    for u in ThreadPoolExecutor(6).map(w,[ks[i::6] for i in range(6)]): r.update(u)
    return r
t0=time.time(); a=draai(sorted({r[2] for r in rows}),150,1); print(len(a),"standen",round(time.time()-t0),flush=True)
kan=[r for r in rows if a[r[2]] and a[r[2]][0][0]>=90 and a[r[2]][0][0]+C[r[0]][0]>=80]
b=draai(sorted({r[2] for r in kan}),1500,5); uit=[]
for k,san,na in kan:
    L=b[na]; top=L[0][0]
    if top<100 or top+C[k][0]<90: continue
    cap=lambda v:min(v,900); goed=[x for x in L if cap(top)-cap(x[0])<=30 and (top<9000 or x[0]>9000)]; rest=L[len(goed):]
    if len(goed)>2 or not rest or cap(top)-cap(rest[0][0])<70: continue
    uit.append([k,san,na,[x[1] for x in goed],top,rest[0][0]])
json.dump(uit,open("fout2.json","w")); print(len(kan),"kandidaten",len(uit),"goed",round(time.time()-t0))
