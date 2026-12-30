"""Rekent alle zetten na met Stockfish.
Gebruik: python3 stockfish.py <stockfish> dump.txt cache.json   (scores worden bewaard, alleen nieuwe stellingen kosten rekentijd)
dump.txt maak je met: jsc -e 'DUMP=1' test/inhoud.js > dump.txt"""
import subprocess, sys, json, os
from concurrent.futures import ThreadPoolExecutor
eng, dump, cache = sys.argv[1:4]
rows = [l.rstrip("\n").split("\t")[1:] for l in open(dump) if l.startswith("P\t")]
E = json.load(open(cache)) if os.path.exists(cache) else {}
ks = [k for k in sorted({r[0] for r in rows} | {r[2] for r in rows}) if not E.get(k)]
def werk(deel):
    if not deel: return {}
    p = subprocess.Popen([eng], stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True, bufsize=1); uit = {}
    p.stdin.write("uci\nsetoption name Hash value 64\nisready\n")
    for k in deel:
        p.stdin.write(f"position fen {k} 0 1\ngo movetime 750\n"); p.stdin.flush(); laatst = None
        for l in p.stdout:
            t = l.split()
            if "score" in t and "pv" in t and "upperbound" not in t and "lowerbound" not in t:
                i = t.index("score"); v = int(t[i + 2]); laatst = [v if t[i + 1] == "cp" else (10000 if v > 0 else -10000), t[t.index("pv") + 1:][:7], int(t[t.index("depth") + 1])]
            if l.startswith("bestmove"): break
        uit[k] = laatst or [-10000, [], 99]  # geen zetten meer: mat
    p.stdin.write("quit\n"); p.stdin.flush(); p.wait(); return uit
with ThreadPoolExecutor(6) as ex:
    for u in ex.map(werk, [ks[i::6] for i in range(6)]): E.update(u)
json.dump(E, open(cache, "w"))
print("nieuw:", len(ks), "zonder score:", [k for k in ks if not E[k]], "minste diepte:", min(v[2] for v in E.values() if v))
for r in rows:
    a, b = E[r[0]], E[r[2]]; eigen = r[6] == "true"; verlies = (a[0] + b[0]) / 100
    if verlies >= (.35 if eigen else .7): print("EIGEN" if eigen else "tegen", f"{r[3]}/{r[4]} zet {int(r[5])//2+1} {r[1]} -{verlies:.2f} | beter {' '.join(a[1])} ({a[0]/100}) | erna {' '.join(b[1])} ({b[0]/100})")
eind = {(r[3], r[4]): r[2] for r in rows}
print("eind vanuit wit:", ", ".join(f"{a}/{b} {E[k][0] / 100 * (1 if ' w ' in k else -1):+.2f}" for (a, b), k in eind.items()))
