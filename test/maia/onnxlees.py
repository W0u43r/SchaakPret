import struct,sys
def var(b,i):
    r=s=0
    while 1:
        c=b[i]; i+=1; r|=(c&127)<<s; s+=7
        if c<128: return r,i
def velden(b):
    i=0;n=len(b);u=[]
    while i<n:
        t,i=var(b,i); f,w=t>>3,t&7
        if w==0: v,i=var(b,i)
        elif w==2: l,i=var(b,i); v=b[i:i+l]; i+=l
        elif w==5: v=b[i:i+4]; i+=4
        elif w==1: v=b[i:i+8]; i+=8
        else: raise Exception(w)
        u.append((f,w,v))
    return u
def ints(fs,k):
    r=[]
    for f,w,v in fs:
        if f==k:
            if w==0: r.append(v)
            else:
                i=0
                while i<len(v): x,i=var(v,i); r.append(x)
    return [x-(1<<64) if x>>63 else x for x in r]
def s(fs,k): return [bytes(v).decode() for f,w,v in fs if f==k]
def tensor(b):
    fs=velden(b); raw=[v for f,w,v in fs if f==9]
    return dict(naam=(s(fs,8) or [""])[0],dims=ints(fs,1),type=ints(fs,2)[0],raw=raw[0] if raw else None,f=b"".join(v for f,w,v in fs if f==4),i=ints(fs,7)or ints(fs,5))
def attr(b):
    fs=velden(b); n=s(fs,1)[0]; d={}
    for f,w,v in fs:
        if f==2: return n,struct.unpack("<f",v)[0]
        if f==3: return n,ints(fs,3)[0]
        if f==4: return n,bytes(v).decode()
        if f==5: return n,tensor(v)
        if f==8: return n,ints(fs,8)
    return n,0
def laad(p):
    m=velden(memoryview(open(p,"rb").read())); g=velden([v for f,w,v in m if f==7][0])
    ns=[]
    for f,w,v in g:
        if f==1:
            q=velden(v); ns.append(dict(op=s(q,4)[0],i=s(q,1),o=s(q,2),a=dict(attr(x) for f2,_,x in q if f2==5)))
    def io(k):
        r=[]
        for f,w,v in g:
            if f==k:
                q=velden(v); sh=[]
                try:
                    tt=velden([x for a,b,x in velden([x for a,b,x in q if a==2][0]) if a==1][0]); sh=[ints(velden(x),1) or s(velden(x),2) for a,b,x in velden([x for a,b,x in tt if a==2][0])]
                except Exception as e: pass
                r.append((s(q,1)[0],sh))
        return r
    return ns,{t["naam"]:t for t in(tensor(v) for f,w,v in g if f==5)},io(11),io(12)
