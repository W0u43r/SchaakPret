/* Stellingen waar de tegenstander aan zet is -> regel voor maia: sleutel \t bits \t wettige zetten (uci=san) */
load(P+"/js/schaak.js"); load(P+"/js/openingen.js");
const idx=JSON.parse(read("all_moves.json"));
function regel(k){ const s=Schaak.lees(k), zw=s.beurt==="b", bits=Array(768).fill(0);
  s.bord.forEach((p,n)=>{ if(!p) return; const x=n&7, rang=8-(n>>3); const wit=p===p.toUpperCase(), r=zw?9-rang:rang, eigen=zw?!wit:wit; bits[((r-1)*8+x)*12+"PNBRQK".indexOf(p.toUpperCase())+(eigen?0:6)]=1; });
  const m=(v)=>zw?v[0]+(9-+v[1]):v;
  const zs=Schaak.zetten(s).map(z=>{const u=m(Schaak.veld(z.van))+m(Schaak.veld(z.naar))+(z.prom||""); if(!(u in idx)) throw Error("geen index "+u+" "+k); return idx[u]+"="+Schaak.schrijf(s,z);});
  return k+"\t"+bits.join("")+"\t"+zs.join(" "); }
if(typeof FENS!=="undefined") FENS.forEach(k=>print(regel(k)));
else { const g=new Set(); for(const o of OPENINGEN)for(const l of o.lijnen)l.zetten.forEach((z,i)=>{ if((i%2===0)!==(o.kant==="w")&&!g.has(z.voor)){g.add(z.voor);print(regel(z.voor));}}); }
