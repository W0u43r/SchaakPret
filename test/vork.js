/* Echte vork: het stuk dat zet valt daarna twee stukken aan (of de koning en een stuk). Een promotie telt niet: dan komt de winst van de nieuwe dame. */
const VORK = (() => {
  const W = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 99 };
  const echt = ([fen, eerst, op]) => {
    const u = (s, x) => Schaak.zetten(s).find((z) => Schaak.veld(z.van) + Schaak.veld(z.naar) + (z.prom || "") === x); let s = Schaak.lees(fen); s = Schaak.doe(s, u(s, eerst));
    return op.split(" ").some((x, i) => {
      const z = u(s, x), na = Schaak.doe(s, z), mijn = s; s = na; if (i || z.prom) return false;
      const om = { ...na, beurt: mijn.beurt, ep: -1 }, raak = Schaak.zetten(om, true).filter((m) => m.van === z.naar && m.slag && (Schaak.schaak(na) ? m.slag.toLowerCase() !== "k" : true) && W[m.slag.toLowerCase()] >= 3).length;
      return raak + (Schaak.schaak(na) ? 1 : 0) >= 2;
    });
  };
  return { echt };
})();
