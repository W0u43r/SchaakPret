/* Maakt js/evaluaties.js uit de scores van test/stockfish.py.
   jsc -e 'CACHE="cache.json"' test/evaluaties.js > js/evaluaties.js */
load("js/schaak.js"); load("js/openingen.js");
const E = JSON.parse(read(CACHE)), mist = new Set(), uit = [];
for (const o of OPENINGEN) for (const l of o.lijnen) {
  const ks = l.zetten.map((z) => z.voor); ks.push(l.zetten[l.zetten.length - 1].na);
  uit.push(`  "${o.id}/${l.id}": [${ks.map((k) => { if (!E[k]) { mist.add(k); return 0; } return k.includes(" w ") ? E[k][0] : -E[k][0] || 0; }).join(",")}]`);
}
if (mist.size) throw new Error(`Geen score voor ${mist.size} stellingen: ${[...mist].slice(0, 3).join(" ; ")}`);
print("/* Evaluatie per variant, voor en na elke zet: honderdsten van een pion, + is goed voor wit, 10000 = mat. Gemaakt door test/evaluaties.js. */\nconst EVALUATIES = {\n" + uit.join(",\n") + "\n};");
