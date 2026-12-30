/* Zetten die niet in de opening zitten maar wel vaak voorkomen: stand erna, voor Stockfish. */
load(P+"/js/schaak.js");load(P+"/js/openingen.js");const K=JSON.parse(read("kans.json")),g=new Set();
for(const o of OPENINGEN){let b=0;while(o.lijnen.every(l=>l.zetten[b]&&l.zetten[b].san===o.lijnen[0].zetten[b].san))b++;const m=new Map();
 for(const l of o.lijnen){let r=K[Object.keys(K)[0]].w.map(()=>1);l.zetten.forEach((z,i)=>{if((i%2===0)===(o.kant==="w")||i<b)return;const e=m.get(z.voor)||{r,s:new Set()};e.s.add(z.san);m.set(z.voor,e);const p=K[z.voor].p[z.san];r=r.map((x,q)=>x*p[q]);});}
 for(const[k,e]of m)for(const[san,p]of Object.entries(K[k].p))if(!e.s.has(san)&&p.some((x,q)=>x*e.r[q]>=.018)){const s=Schaak.lees(k);g.add(k+"\t"+san+"\t"+Schaak.sleutel(Schaak.doe(s,Schaak.vind(s,san))));}}
g.forEach(x=>print(x));
