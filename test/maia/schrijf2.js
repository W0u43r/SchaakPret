/* Goed antwoord = zet:vervolg:evaluatie voor wit na elke zet van het vervolg:aantal zetten om te laten zien (tot de winst binnen is). */
load(P+"/js/schaak.js");load(P+"/js/uitleg.js");const F=JSON.parse(read("fout2.json")),V=JSON.parse(read("fout3.json")),m={},tel={mat:0,stuk:0,stand:0},len={};
const W={p:100,n:320,b:330,r:500,q:900,k:0},saldo=(s,k)=>s.bord.reduce((t,p)=>t+(p?(Schaak.kleur(p)===k?1:-1)*W[p.toLowerCase()]:0),0);
const zetVan=(s,u)=>Schaak.zetten(s).find(z=>Schaak.veld(z.van)+Schaak.veld(z.naar)+(z.prom||"")===u);
for(const[k,san,na,goed,top]of F){const voor=Schaak.lees(k),s=Schaak.lees(na),ik=s.beurt,start=saldo(voor,ik),g=goed.map(pv=>{
  const eerste=zetVan(s,pv[0]),[rij,ev]=V[na+"|"+pv[0]];let t=Schaak.doe(s,eerste);const st=[t];for(const u of rij)st.push(t=Schaak.doe(t,zetVan(t,u)));
  /* Rustig: niemand slaat, geeft schaak of kan nog iets terugpakken. */
  const zs=rij.map((u,i)=>zetVan(st[i],u)),rust=[];st.forEach((x,i)=>{const v=zs[i];if(i<st.length-1&&!v.slag&&!v.prom&&!Schaak.schaak(x)){const w=saldo(x,ik)-start,hij=x.beurt===ik?{...x,beurt:ik==="w"?"b":"w",ep:-1}:x;rust.push([i,w-Uitleg.kanWinnen(hij)]);}});
  const uit=st[st.length-1],mat=Schaak.schaak(uit)&&!Schaak.zetten(uit).length,eind=rust.length?rust[rust.length-1][1]:0;let n=Math.min(12,rij.length);
  if(mat){n=rij.length;tel.mat++;}
  else if(eind>=90){let i=rust.length-1;while(i>0&&rust[i-1][1]>=eind-(eind>=300?130:50))i--;n=Math.max(rust[i][0],Math.min(3,rij.length));tel.stuk++;}
  else{const w=x=>x*(ik==="w"?1:-1);while(n>4&&w(ev[n])<Math.min(top,900)*.85)n--;tel.stand++;}
  len[n]=(len[n]||0)+1;const houd=Math.max(n,8);
  return[Schaak.schrijf(s,eerste),rij.slice(0,houd).join(" "),ev.slice(1,n+1).join(" "),n].join(":");});
 (m[k]=m[k]||[]).push([san,g,ik==="w"?top:-top]);}
if(typeof STIL==="undefined")print("/* Veelgemaakte fouten van tegenstanders. Per stelling: [foute zet, [goede antwoorden, zie hieronder], evaluatie voor wit]. Gemaakt door test/maia/maak.sh.\n   Antwoord = zet:verwacht vervolg:evaluatie voor wit na elke getoonde zet:aantal zetten om te laten zien. */\nconst STRAF = {\n"+Object.entries(m).map(([k,v])=>`  "${k}": ${JSON.stringify(v)}`).join(",\n")+"\n};");else print(JSON.stringify(tel),JSON.stringify(len));
