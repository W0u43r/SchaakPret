/* Zetten van de tegenstander die op een rating minstens 4% kans hebben en niet in die opening zitten: stelling, zet, stand erna. */
load(P+"/js/schaak.js");load(P+"/js/openingen.js");const K=JSON.parse(read("kans.json")),g=new Set();
for(const o of OPENINGEN){const m=new Map();for(const l of o.lijnen)l.zetten.forEach((z,i)=>{if((i%2===0)!==(o.kant==="w")&&i>=2)(m.get(z.voor)||m.set(z.voor,new Set()).get(z.voor)).add(z.san);});
 for(const[k,b]of m)for(const[san,p]of Object.entries(K[k].p))if(!b.has(san)&&p.slice(0,9).some(x=>x>=.04)){const s=Schaak.lees(k);g.add(k+"\t"+san+"\t"+Schaak.sleutel(Schaak.doe(s,Schaak.vind(s,san))));}}
g.forEach(x=>print(x));
