// jsc test/plan.js : elke planvraag hoort bij een variant, de zetten kunnen en het goede plan is echt beter
load("js/schaak.js"); load("js/openingen.js"); load("js/planvragen.js"); let n = 0, fout = 0; const eis = (x, t) => { n++; if (!x) { fout++; print(t); } };
for (const k in PLANVRAGEN) {
  const [oi, li] = k.split("/"), o = OPENINGEN.find((x) => x.id === oi), l = o?.lijnen.find((x) => x.id === li); eis(l, `${k} bestaat niet`); if (!l) continue;
  let s = Schaak.begin(); for (const z of l.zetten) s = Schaak.doe(s, Schaak.vind(s, z.san)); const [tegen, opties] = PLANVRAGEN[k], t = Schaak.vind(s, tegen); eis(t && Schaak.schrijf(s, t) === tegen, `${k}: ${tegen}`); s = Schaak.doe(s, t);
  eis(opties.length === 3 && new Set(opties.map((x) => x[2])).size === 3, `${k}: drie plannen`); const teken = o.kant === "w" ? 1 : -1;
  for (const [i, [san, cp, plan, waarom]] of opties.entries()) { const z = Schaak.vind(s, san); eis(z && Schaak.schrijf(s, z) === san, `${k}: ${san}`); eis(plan && /[.!]$/.test(waarom), `${k}: tekst ${san}`); if (i) eis((opties[0][1] - cp) * teken >= 30, `${k}: ${san} is niet slechter`); }
}
for (const o of OPENINGEN) eis(Object.keys(PLANVRAGEN).some((k) => k.startsWith(`${o.id}/`)), `${o.id}: geen planvraag`);
print(`${Object.keys(PLANVRAGEN).length} planvragen, ${n} controles, fouten: ${fout}`);
