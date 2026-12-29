/* Schaakregels: zetten genereren, uitvoeren, notatie lezen en schrijven. Bord = 64 velden, a8 = 0, h1 = 63. */
const Schaak = (() => {
  const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  const RICHT = { n: [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
  RICHT.q = RICHT.k = [...RICHT.b, ...RICHT.r];
  const kleur = (p) => (p === p.toUpperCase() ? "w" : "b");
  const veld = (n) => "abcdefgh"[n & 7] + (8 - (n >> 3));
  const nr = (s) => "abcdefgh".indexOf(s[0]) + (8 - +s[1]) * 8;

  function lees(fen) {
    const [b, beurt, rok, ep] = fen.split(" "), bord = [];
    for (const c of b) if (c > "0" && c < "9") for (let i = 0; i < +c; i++) bord.push(null); else if (c !== "/") bord.push(c);
    return { bord, beurt, rok: rok === "-" ? "" : rok, ep: ep === "-" ? -1 : nr(ep) };
  }
  const begin = () => lees(START);

  /* Unieke sleutel van een stelling. En passant telt alleen mee als er echt geslagen kan worden. */
  function sleutel(s, metEp = true) {
    let uit = "", leeg = 0;
    s.bord.forEach((p, i) => {
      if (p) { if (leeg) uit += leeg; leeg = 0; uit += p; } else leeg++;
      if ((i & 7) === 7) { if (leeg) uit += leeg; leeg = 0; if (i < 63) uit += "/"; }
    });
    const ep = metEp && s.ep >= 0 && zetten(s).some((z) => z.ep) ? veld(s.ep) : "-";
    return `${uit} ${s.beurt} ${s.rok || "-"} ${ep}`;
  }

  function aangevallen(s, n, door) {
    const { bord } = s, x = n & 7, y = n >> 3, pr = door === "w" ? 1 : -1;
    for (const dx of [-1, 1]) { const X = x + dx, Y = y + pr; if (X >= 0 && X < 8 && Y >= 0 && Y < 8 && bord[Y * 8 + X] === (door === "w" ? "P" : "p")) return true; }
    for (const t of ["n", "k", "b", "r"]) for (const [dx, dy] of RICHT[t]) {
      let X = x + dx, Y = y + dy;
      while (X >= 0 && X < 8 && Y >= 0 && Y < 8) {
        const p = bord[Y * 8 + X];
        if (p) { const q = p.toLowerCase(); if (kleur(p) === door && (q === t || (q === "q" && (t === "b" || t === "r")))) return true; break; }
        if (t === "n" || t === "k") break;
        X += dx; Y += dy;
      }
    }
    return false;
  }
  /* Zonder koning op het bord (leerspelletjes) bestaat er geen schaak. */
  const schaak = (s, k = s.beurt) => { const n = s.bord.indexOf(k === "w" ? "K" : "k"); return n >= 0 && aangevallen(s, n, k === "w" ? "b" : "w"); };

  function doe(s, z) {
    const bord = s.bord.slice(), p = bord[z.van];
    bord[z.van] = null; bord[z.naar] = z.prom ? (s.beurt === "w" ? z.prom.toUpperCase() : z.prom) : p;
    if (z.ep) bord[z.naar + (s.beurt === "w" ? 8 : -8)] = null;
    if (z.rok) { const [a, b] = z.naar > z.van ? [z.naar + 1, z.naar - 1] : [z.naar - 2, z.naar + 1]; bord[b] = bord[a]; bord[a] = null; }
    let rok = s.rok;
    if (rok) {
      if (p === "K") rok = rok.replace(/[KQ]/g, ""); if (p === "k") rok = rok.replace(/[kq]/g, "");
      for (const [n, c] of [[63, "K"], [56, "Q"], [7, "k"], [0, "q"]]) if (z.van === n || z.naar === n) rok = rok.replace(c, "");
    }
    return { bord, beurt: s.beurt === "w" ? "b" : "w", rok, ep: z.dubbel ? (z.van + z.naar) / 2 : -1 };
  }

  function ruw(s, alleenSlag) {
    const { bord, beurt } = s, uit = [], ander = beurt === "w" ? "b" : "w";
    for (let n = 0; n < 64; n++) {
      const p = bord[n]; if (!p || kleur(p) !== beurt) continue;
      const t = p.toLowerCase(), x = n & 7, y = n >> 3;
      if (t === "p") {
        const d = beurt === "w" ? -1 : 1, laatste = beurt === "w" ? 0 : 7, start = beurt === "w" ? 6 : 1;
        const zet = (naar, extra) => { if (naar >> 3 === laatste) for (const prom of "qrbn") uit.push({ van: n, naar, p, prom, ...extra }); else uit.push({ van: n, naar, p, ...extra }); };
        if (!bord[n + 8 * d] && (!alleenSlag || y + d === laatste)) {
          zet(n + 8 * d); if (!alleenSlag && y === start && !bord[n + 16 * d]) uit.push({ van: n, naar: n + 16 * d, p, dubbel: true });
        }
        for (const dx of [-1, 1]) {
          if (x + dx < 0 || x + dx > 7) continue; const m = n + 8 * d + dx;
          if (bord[m] && kleur(bord[m]) === ander) zet(m, { slag: bord[m] }); else if (m === s.ep) uit.push({ van: n, naar: m, p, slag: beurt === "w" ? "p" : "P", ep: true });
        }
        continue;
      }
      for (const [dx, dy] of RICHT[t]) {
        let X = x + dx, Y = y + dy;
        while (X >= 0 && X < 8 && Y >= 0 && Y < 8) {
          const m = Y * 8 + X, q = bord[m];
          if (q) { if (kleur(q) === ander) uit.push({ van: n, naar: m, p, slag: q }); break; }
          if (!alleenSlag) uit.push({ van: n, naar: m, p });
          if (t === "n" || t === "k") break;
          X += dx; Y += dy;
        }
      }
      if (t === "k" && !alleenSlag) {
        const [k, d] = beurt === "w" ? ["K", "Q"] : ["k", "q"];
        if ((s.rok.includes(k) || s.rok.includes(d)) && !aangevallen(s, n, ander)) {
          if (s.rok.includes(k) && !bord[n + 1] && !bord[n + 2] && !aangevallen(s, n + 1, ander)) uit.push({ van: n, naar: n + 2, p, rok: true });
          if (s.rok.includes(d) && !bord[n - 1] && !bord[n - 2] && !bord[n - 3] && !aangevallen(s, n - 1, ander)) uit.push({ van: n, naar: n - 2, p, rok: true });
        }
      }
    }
    return uit;
  }
  const zetten = (s, alleenSlag) => ruw(s, alleenSlag).filter((z) => !schaak(doe(s, z), s.beurt));

  function schrijf(s, z) {
    let uit;
    if (z.rok) uit = z.naar > z.van ? "O-O" : "O-O-O";
    else if (z.p.toLowerCase() === "p") uit = (z.slag ? veld(z.van)[0] + "x" : "") + veld(z.naar) + (z.prom ? "=" + z.prom.toUpperCase() : "");
    else {
      const zelfde = zetten(s).filter((o) => o.p === z.p && o.naar === z.naar && o.van !== z.van), v = veld(z.van);
      let hulp = "";
      if (zelfde.length) hulp = !zelfde.some((o) => veld(o.van)[0] === v[0]) ? v[0] : !zelfde.some((o) => veld(o.van)[1] === v[1]) ? v[1] : v;
      uit = z.p.toUpperCase() + hulp + (z.slag ? "x" : "") + veld(z.naar);
    }
    const na = doe(s, z);
    return uit + (schaak(na) ? (zetten(na).length ? "+" : "#") : "");
  }
  /* Zoekt de zet bij een notatie. Geeft niets terug als die niet kan of dubbelzinnig is. */
  function vind(s, san) {
    const t = san.replace(/[+#!?]/g, ""); let ms;
    if (t[0] === "O") ms = zetten(s).filter((z) => z.rok && z.naar > z.van === (t === "O-O"));
    else {
      const m = t.match(/^([KQRBN]?)([a-h]?)([1-8]?)x?([a-h][1-8])(?:=([QRBN]))?$/); if (!m) return;
      const p = m[1] || "P", stuk = s.beurt === "w" ? p : p.toLowerCase(), naar = nr(m[4]), prom = m[5]?.toLowerCase();
      ms = ruw(s).filter((z) => z.p === stuk && z.naar === naar && !z.rok && z.prom === prom && (!m[2] || veld(z.van)[0] === m[2]) && (!m[3] || veld(z.van)[1] === m[3])).filter((z) => !schaak(doe(s, z), s.beurt));
    }
    return ms.length === 1 ? ms[0] : undefined;
  }
  /* Nederlandse notatie: K D T L P in plaats van K Q R B N. */
  const nl = (san) => san.replace(/[QRBN]/g, (c) => ({ Q: "D", R: "T", B: "L", N: "P" })[c]);

  return { START, begin, lees, aangevallen, sleutel, zetten, doe, schaak, schrijf, vind, nl, veld, nr, kleur };
})();
