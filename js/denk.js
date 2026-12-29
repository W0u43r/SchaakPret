/* Kleine rekenaar: ziet of een zet direct materiaal kost, en met welk antwoord. Geen sterke schaakcomputer. */
const Denk = (() => {
  const W = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  const stand = (s) => { let t = 0; for (const p of s.bord) if (p) t += (Schaak.kleur(p) === s.beurt ? 1 : -1) * W[p.toLowerCase()]; return t; };
  const orde = (z) => (z.slag ? 10 * W[z.slag.toLowerCase()] - W[z.p.toLowerCase()] + 5000 : 0) + (z.prom ? 900 : 0);
  function rust(s, a, b, d) {
    const nu = stand(s); if (nu >= b || d === 0) return nu; if (nu > a) a = nu;
    for (const z of Schaak.zetten(s, true).sort((x, y) => orde(y) - orde(x))) { const w = -rust(Schaak.doe(s, z), -b, -a, d - 1); if (w >= b) return w; if (w > a) a = w; }
    return a;
  }
  function zoek(s, d, a, b, lijn) {
    if (d === 0) return rust(s, a, b, 6);
    const zs = Schaak.zetten(s); if (!zs.length) return Schaak.schaak(s) ? -20000 - d : 0;
    for (const z of zs.sort((x, y) => orde(y) - orde(x))) {
      const onder = [], w = -zoek(Schaak.doe(s, z), d - 1, -b, -a, onder);
      if (w > a) { a = w; if (lijn) { lijn.length = 0; lijn.push(z, ...onder); } }
      if (a >= b) break;
    }
    return a;
  }
  /* Wat kost deze zet? Geeft { verlies (in honderdsten pion), antwoord, mat } */
  function kosten(s, z) {
    const voor = stand(s), na = Schaak.doe(s, z), lijn = [], w = -zoek(na, 2, -99999, 99999, lijn);
    return { verlies: voor - w, mat: w < -15000, antwoord: lijn[0] ? Schaak.schrijf(na, lijn[0]) : null };
  }
  return { kosten };
})();
