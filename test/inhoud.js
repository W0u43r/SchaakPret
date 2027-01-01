load("js/schaak.js"); load("js/openingen.js"); load("js/evaluaties.js"); load("js/maia.js");
let fouten=0; const posities={};
for(const o of OPENINGEN){const keus={};let ids={};
 for(const l of o.lijnen){ if(ids[l.id])print("dubbel id",l.id);ids[l.id]=1;
  if((EVALUATIES[o.id+"/"+l.id]||[]).length!==l.zetten.length+1){print("evaluatie klopt niet, draai test/evaluaties.js",o.id,l.id);fouten++}
  if(!l.intro||!l.na){print("mist tekst",o.id,l.id);fouten++}
  l.zetten.forEach((z,i)=>{const eigen=(i%2===0)===(o.kant==="w");
   if(!eigen&&!(MAIA.zetten[z.voor]||"").split(" ").some(r=>r.split(":")[0]===z.san)){print("geen kans, draai test/maia/maak.sh",o.id,l.id,z.san);fouten++}
   if(eigen){ if(keus[z.voor]&&keus[z.voor]!==z.san){print("CONFLICT",o.id,l.id,i,keus[z.voor],z.san);fouten++} keus[z.voor]=z.san; if(z.tekst&&z.tekst.some((t)=>new RegExp(`\\b(dekt|beschermt|verdedigt) ${Schaak.veld(z.naar)}\\b`,"i").test(t))){print("dekt zichzelf",o.id,l.id,z.san);fouten++} if(!z.tekst){print("geen uitleg",o.id,l.id,Math.floor(i/2)+1,z.san);fouten++}}
   posities[z.voor+"|"+z.san]=[o.id,l.id,i,eigen,z.na];});
  for(const [n,e] of [["eind",l.zetten.length],["kind",l.kindEinde]]) if(((e-1)%2===0)!==(o.kant==="w")){ print("eindigt op zet tegenstander",o.id,l.id,n,e);fouten++}
 }}
print(OPENINGEN.map(o=>o.id+" "+o.lijnen.length+"/"+o.lijnen.filter(l=>l.kind).length).join(", "),"fouten:",fouten);
if(typeof DUMP!=="undefined")for(const k in posities){const [o,l,i,e,na]=posities[k];print("P\t"+[k.split("|")[0],k.split("|")[1],na,o,l,i,e].join("\t"))}
