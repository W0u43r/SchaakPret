// jsc test/beginnen.js : controleert de opgaven. Met -e 'DUMP=1' komen de standen eruit voor Stockfish: fen, goede zetten (uci), alle zetten (uci=san).
load("js/schaak.js"); load("js/uitleg.js"); load("js/regels.js"); load("js/beginnen.js"); load("js/plannen.js"); let n = 0, fout = 0; const eis = (ok, t) => { n++; if (!ok) { fout++; print("FOUT", t); } };
const u = (z) => Schaak.veld(z.van) + Schaak.veld(z.naar) + (z.prom || "");
for (const [k, r] of [BEGIN, PLAN, { penning: PENNING, spies: SPIES }].flatMap((B) => Object.keys(B).flatMap((k) => B[k].map((r) => [k, r])))) {
  const s = Regels.start(r), zs = Schaak.zetten(s);
  if (r.soort === "begin") { const g = Regels.goede(r); eis(g.length === r.goed.length && g.length < zs.length, `${k} ${r.fen}: ${g.length} van ${r.goed.length}`); eis(r.vraag && r.reden, k); if (typeof DUMP !== "undefined") print([k, Schaak.sleutel(s), g.map(u).join(" "), zs.map((z) => `${u(z)}=${Schaak.schrijf(s, z)}`).join(" ")].join("\t")); }
  else { let t = s; for (const san of r.hulp.split(" ")) { const z = Schaak.vind(t, san); eis(z, `${k} hint ${san}`); eis(!Regels.klaar(r, t), `${k} te vroeg klaar`); eis(!Regels.kost(t, z), `${k} hint ${san} verliest iets`); t = Regels.stap(t, z); } eis(Regels.klaar(r, t) && r.hulp.split(" ").length === r.par, `${k}: hint komt niet uit`); }
}
if (typeof DUMP === "undefined") print(n, "controles, fouten:", fout);
