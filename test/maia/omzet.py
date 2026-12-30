import struct,array
from onnxlees import *
ns,W,i,o=laad("maia3.onnx"); g=open("graaf.txt","w"); b=open("gewicht.bin","wb"); ids={}
def nr(x): return ids.setdefault(x,len(ids))
def waarden(t):
    n=1
    for d in t["dims"]: n*=d
    r=t["raw"]
    if t["type"]==10:
        w=struct.unpack(f"<{n}e",r) if r is not None else struct.unpack(f"<{n}e",struct.pack(f"<{n}H",*t["i"]))
    elif t["type"]==1: w=struct.unpack(f"<{n}f",r if r is not None else t["f"])
    elif t["type"]==7: w=struct.unpack(f"<{n}q",r) if r is not None else t["i"]
    else: raise Exception(t["type"])
    return array.array("f",[max(-1e9,min(1e9,x)) if t["type"]==7 else x for x in w])
for k in W.values():
    w=waarden(k); print("W",nr(k["naam"]),len(k["dims"]),*k["dims"],file=g); w.tofile(b)
for n in ns:
    a=n["a"]; e=""
    if "value" in a: a["value"]=waarden(a["value"])[0]
    if n["op"]=="Einsum": n["op"]="EinOI" if "oi" in a["equation"] else "EinBB"
    ax=a.get("axis",0); perm=a.get("perm",a.get("axes",[]))
    print("N",n["op"],len(n["i"]),*[nr(x) for x in n["i"]],nr(n["o"][0]),ax,a.get("keepdims",1),repr(float(a.get("value",a.get("epsilon",0)))),len(perm),*perm,file=g)
print("I",*[nr(x[0]) for x in i],*[nr(x) for x in("logits_move","logits_value")],file=g)
for c in("/model/Constant_5_output_0","/model/Constant_6_output_0","/model/Constant_8_output_0"): print(c,list(waarden(W[c])))
