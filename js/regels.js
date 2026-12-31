/* Spelregels van de leerspelletjes. Alleen wit zet, zwart blijft staan. Een opgave: { soort, fen, held, doel }. Bij begin kan zwart: true, dan speelt de speler zwart.
   ster: land op alle sterren. slaan: pak alles. veilig: naar de ster zonder op een aangevallen veld te komen. pion: naar de overkant.
   begin: een van de zetten in goed, volgens de basisprincipes. opbouw: zet je stukken goed neer (js/beginnen.js).
   duurste / gratis / red / schaak / mat / rok / ep / uit / pat: een keuze van een zet. rok, ep: rechten in de stand; vorig: de zet die zwart net deed. */
const Regels = (() => {
  const W = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }, { doe, zetten, kleur, nr, aangevallen } = Schaak;
  const PAD = ["ster", "slaan", "veilig", "pion"], start = (r) => ({ ...Schaak.lees(`${r.fen} ${r.zwart ? "b" : "w"} ${r.rok || "-"} ${r.ep || "-"}`), over: (r.doel || []).map(nr) });
  const stap = (s, z) => ({ ...doe(s, z), beurt: "w", ep: -1, over: s.over.filter((n) => n !== z.naar), gerokeerd: z.rok ? (z.naar > z.van ? "kort" : "lang") : s.gerokeerd });
  const mag = (r, s) => zetten(s).filter((z) => (r.held.includes(r.zwart ? z.p.toUpperCase() : z.p)) && (!z.prom || z.prom === "q"));
  const geraakt = (s, n) => aangevallen(s, n, "b");
  /* Opbouwen: wat is er al gelukt? De lopers en paarden moeten van hun beginveld af zijn, een paard aan de rand telt niet. */
  const lijstje = (r, s) => { const op = (p) => s.bord.flatMap((x, n) => (x === p ? [n] : [])), N = op("N"), B = op("B"); return [["Twee pionnen in het midden", s.bord[nr("e4")] === "P" && s.bord[nr("d4")] === "P"], ["Paarden naar het midden toe", N.length === 2 && N.every((n) => n < 56 && (n & 7) % 7 !== 0)], ["Lopers buiten", B.length === 2 && B.every((n) => n < 56)], [r.lang ? "Gerokeerd naar de lange kant" : "Gerokeerd", !!s.gerokeerd && (!r.lang || s.gerokeerd === "lang")]]; };
  /* Wat kan zwart na deze zet slaan met winst? */
  const kost = (s, z) => { const na = doe(s, z); return zetten(na, true).filter((x) => x.slag).map((x) => [Uitleg.ruil(na, x.naar), x]).filter((x) => x[0] > 0).sort((a, b) => b[0] - a[0] || W[a[1].p.toLowerCase()] - W[b[1].p.toLowerCase()])[0]?.[1]; };
  const klaar = (r, s) => (r.soort === "opbouw" ? lijstje(r, s).every((x) => x[1]) : r.soort === "slaan" ? !s.bord.some((p) => p && kleur(p) === "b") : r.soort === "pion" ? s.bord.slice(0, 8).some((p) => p === "Q") : !s.over.length);
  /* Kortste oplossing vanaf een stand, als lijst zetten. Leeg als het niet kan. */
  function oplossing(r, s = start(r)) {
    const sl = (x) => x.bord.map((p) => p || ".").join("") + x.over.join(), gezien = new Set([sl(s)]); let rij = [[s, null]];
    while (rij.length && gezien.size < 30000) {
      const volgende = [];
      for (const k of rij) for (const z of mag(r, k[0])) {
        const n = stap(k[0], z), key = sl(n); if (gezien.has(key) || (r.soort === "veilig" && geraakt(n, z.naar))) continue; gezien.add(key);
        const knoop = [n, z, k]; if (klaar(r, n)) { const uit = []; for (let q = knoop; q && q[1]; q = q[2]) uit.unshift(q[1]); return uit; } volgende.push(knoop);
      }
      rij = volgende;
    }
    return [];
  }
  /* Keuzeopgaven: is deze zet goed? terug = wat zwart daarna kan slaan. */
  function oordeel(r, s, z) {
    const na = doe(s, z), terug = () => kost(s, z);
    if (r.soort === "begin") return { goed: r.goed.includes(Schaak.schrijf(s, z)), terug: terug() };
    if (r.soort === "duurste") { const best = Math.max(...mag(r, s).map((x) => (x.slag ? W[x.slag.toLowerCase()] : 0))); return { goed: !!z.slag && W[z.slag.toLowerCase()] === best }; }
    if (r.soort === "schaak") { const t = zetten(na).find((x) => x.naar === z.naar); return { goed: Schaak.schaak(na) && !t, terug: Schaak.schaak(na) ? t : undefined }; }
    if (r.soort === "mat") return { goed: Schaak.schaak(na) && !zetten(na).length };
    if (r.soort === "rok" || r.soort === "ep") return { goed: !!z[r.soort] };
    if (r.soort === "pat") return { goed: !Schaak.schaak(na) && !zetten(na).length };
    if (r.soort === "gratis") return { goed: !!z.slag && !zetten(na, true).some((x) => x.naar === z.naar), terug: zetten(na, true).find((x) => x.naar === z.naar) };
    const t = terug(); return { goed: !t, terug: t };
  }
  const goede = (r) => { const s = start(r); return mag(r, s).filter((z) => oordeel(r, s, z).goed); };
  return { W, PAD, start, stap, mag, geraakt, klaar, oplossing, oordeel, goede, lijstje, kost };
})();
