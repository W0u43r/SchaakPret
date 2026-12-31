/* Zegt in woorden waarom een zet goed is. Alleen redenen die op het bord na te rekenen zijn; is er geen, dan komt er niets terug. */
const Uitleg = (() => {
  const W = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 9999 }, NAAM = { p: "de pion", n: "het paard", b: "de loper", r: "de toren", q: "de dame", k: "de koning" };
  const { kleur, veld, doe, schaak, zetten, schrijf, nl } = Schaak, soort = (p) => p.toLowerCase(), w = (p) => W[soort(p)], ander = (k) => (k === "w" ? "b" : "w");
  const noem = (s, n) => `${NAAM[soort(s.bord[n])]} op ${veld(n)}`, passen = (s) => ({ ...s, beurt: ander(s.beurt), ep: -1 });
  const saldo = (s, k) => s.bord.reduce((t, p) => t + (p && soort(p) !== "k" ? (kleur(p) === k ? w(p) : -w(p)) : 0), 0);

  /* Wat wint wie aan zet is door op veld n te slaan, als beide kanten verstandig terugslaan? */
  function ruil(s, n) {
    const z = zetten(s, true).filter((x) => x.naar === n && x.slag).sort((a, b) => w(a.p) - w(b.p))[0]; if (!z) return 0;
    return Math.max(0, w(z.slag) + (z.prom ? 800 : 0) - ruil(doe(s, z), n));
  }
  /* Eerste stuk vanaf veld n in elke richting, met het stuk daarachter. */
  function stralen(s, n) {
    const t = soort(s.bord[n]), uit = [];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      if (t === "r" && dx && dy || t === "b" && !(dx && dy) || !"rbq".includes(t)) continue; const raak = [];
      for (let x = (n & 7) + dx, y = (n >> 3) + dy; x >= 0 && x < 8 && y >= 0 && y < 8 && raak.length < 2; x += dx, y += dy) if (s.bord[y * 8 + x]) raak.push(y * 8 + x);
      uit.push(raak);
    }
    return uit;
  }
  /* Velden met vijandelijke stukken die het stuk op n aanvalt, los van wie aan zet is. */
  function valtAan(s, n) {
    const t = soort(s.bord[n]), k = kleur(s.bord[n]), x = n & 7, y = n >> 3; let v;
    if ("rbq".includes(t)) v = stralen(s, n).map((r) => r[0]);
    else { const d = t === "n" ? [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]] : t === "p" ? [[1, k === "w" ? -1 : 1], [-1, k === "w" ? -1 : 1]] : [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]; v = d.filter(([a, b]) => x + a >= 0 && x + a < 8 && y + b >= 0 && y + b < 8).map(([a, b]) => (y + b) * 8 + x + a); }
    return v.filter((m) => m !== undefined && s.bord[m] && kleur(s.bord[m]) !== k);
  }
  const matIn1 = (s) => zetten(s).find((z) => { const na = doe(s, z); return schaak(na) && !zetten(na).length; });
  const hoeveel = (n) => (n >= 850 ? "de dame" : n >= 460 && n <= 540 ? "een toren" : n >= 300 && n <= 340 ? "een stuk" : n >= 150 && n <= 190 ? "de kwaliteit (toren tegen loper of paard)" : n >= 90 && n <= 130 ? "een pion" : n >= 190 ? "materiaal" : "");

  /* Wat wie aan zet is meteen kan (terug)slaan. */
  const terugTeHalen = (s) => Math.max(0, ...[...new Set(zetten(s, true).filter((z) => z.slag).map((z) => z.naar))].map((n) => ruil(s, n)));

  /* Materiaalwinst volgens de lijn van Stockfish, gemeten op het laatste rustige moment binnen acht halve zetten. */
  function winst(s, z, lijn, start) {
    const ik = s.beurt, rij = [z, ...lijn].slice(0, 9); let t = s, eind = null; const st = [];
    rij.forEach((m, i) => { t = doe(t, m); const v = rij[i + 1]; st.push(saldo(t, ik) - start); if (v && !v.slag && !v.prom && !schaak(t)) { eind = i; st[i] -= terugTeHalen(t.beurt === ik ? passen(t) : t); } });
    if (eind === null || st[eind] < 90) return null;
    let i = eind; while (i > 0 && st[i - 1] >= 90) i--; // het moment waarop de winst binnen is
    if (i > 4) return null;
    let u = s; const tekst = rij.slice(0, i + 1).map((m) => { const x = nl(schrijf(u, m)); u = doe(u, m); return x; });
    return { n: st[eind], tekst: tekst.slice(1) };
  }

  /* z = de zet, lijn = wat Stockfish daarna verwacht, mat = in hoeveel zetten mat (0 = nee), vorige = de zet ervoor, opening = nog in de openingsfase. */
  function redenen(s, z, { lijn = [], mat = 0, vorige = null, opening = false } = {}) {
    const ik = s.beurt, na = doe(s, z), uit = [], n = z.naar, mijn = na.bord[n];
    if (schaak(na) && !zetten(na).length) return ["zet mat"];
    if (mat > 0) return [`leidt tot mat in ${mat} ${mat === 1 ? "zet" : "zetten"}`];
    const terug = vorige?.slag && vorige.naar === n, start = saldo(s, ik) + (vorige?.slag ? w(vorige.slag) : 0), wint = winst(s, z, lijn, start), veiligHier = !ruil(na, n), P = passen(na), geenSchaak = !schaak(na);

    if (z.prom) uit.push(z.prom === "q" ? "haalt een nieuwe dame" : `promoveert tot ${NAAM[z.prom].split(" ")[1]}`);
    else if (terug && !(wint && hoeveel(wint.n))) uit.push(`slaat ${NAAM[soort(z.slag)]} terug`);
    else if (z.slag && !z.ep && !zetten(na, true).some((x) => x.naar === n)) { if (wint) return [`pakt ${noem(s, n)}, ${soort(z.slag) === "n" ? "dat" : "die"} niet gedekt staat`]; }

    // Dubbele aanval, penning, aftrekaanval
    if (veiligHier && !z.prom) {
      const doel = valtAan(na, n).filter((m) => soort(na.bord[m]) === "k" || (soort(na.bord[m]) !== "p" && (w(na.bord[m]) > w(mijn) + 50 || ruil(geenSchaak ? P : { ...P }, m) > 0))).sort((a, b) => w(na.bord[b]) - w(na.bord[a]));
      if (doel.length > 1) uit.push(`valt tegelijk ${noem(na, doel[0])} en ${noem(na, doel[1])} aan`);
      else {
        const pen = stralen(na, n).find(([a, b]) => a !== undefined && b !== undefined && kleur(na.bord[a]) !== ik && kleur(na.bord[b]) !== ik && !"pk".includes(soort(na.bord[a])) && (soort(na.bord[b]) === "k" || soort(na.bord[b]) === "q") && w(na.bord[b]) > w(na.bord[a]) && w(na.bord[b]) > w(mijn));
        const al = pen && s.bord[z.van] && stralen(s, z.van).some(([a, b]) => a === pen[0] && b === pen[1]);
        if (pen && !al) uit.push(`zet ${noem(na, pen[0])} vast (daarachter staat ${NAAM[soort(na.bord[pen[1]])]})`);
      }
    }
    for (let m = 0; m < 64 && !uit.length; m++) if (m !== n && na.bord[m] && kleur(na.bord[m]) === ik && "rbq".includes(soort(na.bord[m])) && !z.rok) {
      const oud = valtAan(s, m), nieuw = valtAan(na, m).find((q) => !oud.includes(q) && soort(na.bord[q]) !== "p" && w(na.bord[q]) > w(na.bord[m]));
      if (nieuw !== undefined) uit.push(`maakt de weg vrij voor ${noem(na, m)}, die nu ${noem(na, nieuw)} aanvalt`);
    }
    if (wint && hoeveel(wint.n)) { const [a, b, c, d] = wint.tekst; uit.push(`wint ${hoeveel(wint.n)}${b ? `, bijvoorbeeld na ${a} ${b}${d ? ` ${c} ${d}` : ""}` : ""}`); }
    if (uit.length && !terug) return uit.slice(0, 2);

    // Verdedigen: wat dreigde er als ik niets deed?
    if (!schaak(s)) {
      const dreig = passen(s), m = matIn1(dreig);
      if (m && !matIn1(na)) return [...uit, `voorkomt mat met ${nl(schrijf(dreig, m))}`];
      const gevaar = []; for (let q = 0; q < 64; q++) if (s.bord[q] && kleur(s.bord[q]) === ik && !"pk".includes(soort(s.bord[q])) && ruil(dreig, q) >= 100) gevaar.push(q);
      gevaar.sort((a, b) => w(s.bord[b]) - w(s.bord[a]));
      const g = gevaar[0];
      if (g !== undefined && !z.slag) {
        if (g === z.van && !ruil(na, n)) uit.push(`brengt ${NAAM[soort(mijn)]} in veiligheid`);
        else if (g !== z.van && geenSchaak && !ruil(na, g)) uit.push(`beschermt ${noem(s, g)}`);
      }
    }
    // Aanvallen
    if (geenSchaak && veiligHier) {
      const m = matIn1(P); if (m && !matIn1(passen(s))) return [...uit, `dreigt mat met ${nl(schrijf(P, m))}`].slice(0, 2);
      const q = valtAan(na, n).filter((x) => !"pk".includes(soort(na.bord[x])) && ruil(P, x) >= 100).sort((a, b) => w(na.bord[b]) - w(na.bord[a]))[0];
      if (q !== undefined && !(s.bord[z.van] && valtAan(s, z.van).includes(q))) uit.push(`valt ${noem(na, q)} aan`);
    }
    if (uit.length) return uit.slice(0, 2);

    // Rustige zetten
    const t = soort(z.p), x = n & 7, y = n >> 3, rij = ik === "w" ? 7 : 0;
    if (z.rok) return ["brengt je koning in veiligheid en je toren in het spel"];
    if (t === "p") {
      const v = ik === "w" ? -1 : 1; let vrij = true; for (let Y = y + v; Y >= 0 && Y < 8; Y += v) for (const X of [x - 1, x, x + 1]) if (X >= 0 && X < 8 && na.bord[Y * 8 + X] === (ik === "w" ? "p" : "P")) vrij = false;
      if (vrij && veiligHier && (ik === "w" ? y <= 3 : y >= 4)) return ["brengt de vrijpion dichter bij de overkant"];
      if (opening && !z.slag && (x === 3 || x === 4) && (y === 3 || y === 4)) return ["pakt ruimte in het midden"];
    }
    if (t === "r" && !z.slag && (n & 7) !== (z.van & 7)) { let p = 0; for (let Y = 0; Y < 8; Y++) if (na.bord[Y * 8 + x] && soort(na.bord[Y * 8 + x]) === "p") p++; if (!p) return [`zet de toren op de open ${"abcdefgh"[x]}-lijn`]; }
    if (opening && (t === "n" || t === "b") && z.van >> 3 === rij && y !== rij && !z.slag) return [`brengt ${NAAM[t]} in het spel`];
    return [];
  }
  /* Hele zin, of een lege tekst. zelf = false: de zet is van de tegenstander. */
  function zin(s, z, opties = {}, zelf = true) {
    const r = redenen(s, z, opties); if (!r.length) return ""; const t = r.join(" en ");
    return `${zelf ? nl(schrijf(s, z)) : "Dat"} ${zelf ? t : t.replace("je koning", "de koning").replace("je toren", "de toren")}.`;
  }
  return { zin, redenen, ruil, kanWinnen: terugTeHalen };
})();
