// jsc test/straf.js : elke fout en elk antwoord is een geldige zet, het vervolg klopt en er is een kans bekend
load("js/schaak.js"); load("js/maia.js"); load("js/uitleg.js"); load("js/straf.js"); let n = 0, fout = 0, met = 0;
for (const k in STRAF) for (const [san, goed, cp] of STRAF[k]) {
  n++; const s = Schaak.lees(k), z = Schaak.vind(s, san); if (!z || !(MAIA.zetten[k] || "").split(" ").some((r) => r.split(":")[0] === san)) { fout++; print("fout of kans ontbreekt", k, san); continue; }
  const na = Schaak.doe(s, z); if ((na.beurt === "w") !== cp > 0) { fout++; print("evaluatie andersom", k, san); }
  for (const g of goed) {
    const [a, pv, evs, lang] = g.split(":"), y = Schaak.vind(na, a); if (!y) { fout++; print("antwoord kan niet", k, san, a); continue; }
    let t = Schaak.doe(na, y); const lijn = []; for (const u of pv.split(" ").filter(Boolean)) { const m = Schaak.zetten(t).find((q) => Schaak.veld(q.van) + Schaak.veld(q.naar) + (q.prom || "") === u); if (!m) { fout++; print("vervolg kan niet", k, san, a, u); break; } lijn.push(m); t = Schaak.doe(t, m); }
    if (evs.split(" ").filter(Boolean).length !== +lang || +lang > lijn.length || evs.split(" ").filter(Boolean).some((e) => !/^-?\d+$/.test(e))) { fout++; print("evaluaties kloppen niet", k, san, a); }
    const r = Uitleg.zin(na, y, { lijn: lijn.slice(0, 10), mat: Math.abs(cp) > 9000 && Math.abs(cp) < 10000 ? 10000 - Math.abs(cp) : 0, vorige: { slag: z.slag, naar: z.naar }, opening: true }); if (r) met++; if (typeof TOON !== "undefined" && n % 45 === 0) print(k, san, "->", a, cp, "|", r);
  }
}
print(n, "fouten,", met, "antwoorden met uitleg, problemen:", fout);
