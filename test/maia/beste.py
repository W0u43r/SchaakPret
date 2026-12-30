import subprocess,sys,json
from concurrent.futures import ThreadPoolExecutor
eng=sys.argv[1]; ks=sorted({l.rstrip("\n").split("\t")[2] for l in open("kand.tsv")})
def w(d):
    p=subprocess.Popen([eng],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1); u={}; p.stdin.write("setoption name Hash value 64\n")
    for k in d:
        p.stdin.write(f"position fen {k} 0 1\ngo movetime 750\n"); p.stdin.flush()
        for l in p.stdout:
            t=l.split()
            if "score" in t and "pv" in t and "upperbound" not in t and "lowerbound" not in t: i=t.index("score"); v=int(t[i+2]); cp=v if t[i+1]=="cp" else(10000 if v>0 else -10000)
            if t and t[0]=="bestmove": u[k]=[t[1],cp]; break
    p.stdin.write("quit\n"); p.stdin.flush(); return u
r={}
for u in ThreadPoolExecutor(6).map(w,[ks[i::6] for i in range(6)]): r.update(u)
json.dump(r,open("beste.json","w")); print(len(r),"antwoorden")
