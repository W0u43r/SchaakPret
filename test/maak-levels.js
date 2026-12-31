// jsc test/maak-levels.js > js/opgaven.js : maakt de opgaven voor de leerspelletjes. Zelfde zaad = zelfde opgaven.
load("js/schaak.js"); load("js/uitleg.js"); load("js/regels.js");
let zaad = 20261; const rnd = (n) => { zaad = (zaad + 0x6d2b79f5) | 0; let x = Math.imul(zaad ^ (zaad >>> 15), 1 | zaad); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) % n; }, kies = (a) => a[rnd(a.length)];
const fen = (b) => Schaak.sleutel({ bord: b, beurt: "w", rok: "", ep: -1 }, false).split(" ")[0], V = Schaak.veld;
function vrij(b, pion) { for (;;) { const n = rnd(64); if (!b[n] && (!pion || (n > 15 && n < 48))) return n; } }
const gebruikt = new Set();
function zoek(maak, goed) { for (let i = 0; i < 60000; i++) { const r = maak(); if (r && goed(r) && !gebruikt.has(r.fen + r.doel)) { gebruikt.add(r.fen + r.doel); return r; } } throw new Error("niets gevonden"); }
// pad: held, aantal sterren, aantal eigen pionnen in de weg, gewenste lengte
const ster = (held, n, muur, par) => zoek(() => { const b = Array(64).fill(null), h = vrij(b), doel = []; b[h] = held; for (let i = 0; i < muur; i++) b[vrij(b, true)] = "P"; while (doel.length < n) { const d = vrij(b); if (!doel.includes(V(d))) doel.push(V(d)); } return { soort: "ster", fen: fen(b), held, doel }; },
  (r) => { r.par = Regels.oplossing(r).length; if (r.par !== par) return false; if (!muur) return true; const kaal = { ...r, fen: r.fen.replace(/P/g, "1") }; const s = Regels.start(r); s.bord = s.bord.map((p) => (p === "P" ? null : p)); return Regels.oplossing(kaal, s).length < par; });
const slaan = (held, stukken) => zoek(() => { const b = Array(64).fill(null); b[vrij(b)] = held; for (const p of stukken) b[vrij(b, p === "p")] = p; return { soort: "slaan", fen: fen(b), held }; }, (r) => { r.par = Regels.oplossing(r).length; const e = Regels.start(r); return r.par === stukken.length && Regels.mag(r, e).filter((z) => z.slag).length <= (stukken.length > 2 ? 2 : 1); });
const veilig = (held, wachters, par) => zoek(() => { const b = Array(64).fill(null); b[vrij(b)] = held; for (const p of wachters) b[vrij(b, p === "p")] = p; const d = vrij(b); return { soort: "veilig", fen: fen(b), held, doel: [V(d)] }; },
  (r) => { const s = Regels.start(r); if (Regels.geraakt(s, s.bord.indexOf(held)) || Regels.geraakt({ ...s, bord: s.bord.map((p) => (p === held ? null : p)) }, s.over[0])) return false; const o = Regels.oplossing(r); r.par = o.length; return r.par === par && !o.some((z) => z.slag) && (Regels.oplossing({ ...r, soort: "ster" }).length < par || (par === 2 && Regels.mag(r, s).some((z) => { const n = Regels.stap(s, z); return Regels.geraakt(n, z.naar) && Regels.mag(r, n).some((y) => y.naar === s.over[0]); }))); });
const pion = (zwart, slagen) => zoek(() => { const b = Array(64).fill(null); b[48 + rnd(8)] = "P"; for (const p of zwart) b[8 + rnd(40)] = p; return { soort: "pion", fen: fen(b), held: "P" }; }, (r) => { if (r.fen.replace(/[^a-z]/g, "").length !== zwart.length) return false; const o = Regels.oplossing(r); r.par = o.length; return o.length && o.filter((z) => z.slag).length >= slagen; });
const duurste = (held, zwart) => zoek(() => { const b = Array(64).fill(null); b[vrij(b)] = held; for (const p of zwart) b[vrij(b, p === "p")] = p; return { soort: "duurste", fen: fen(b), held }; }, (r) => { const s = Regels.start(r), sl = Regels.mag(r, s).filter((z) => z.slag); return sl.length === zwart.length && Regels.goede(r).length === 1 && sl.every((z) => !Schaak.zetten(Schaak.doe(s, z), true).some((x) => x.naar === z.naar)); });
const gratis = (held, zwart) => zoek(() => { const b = Array(64).fill(null); b[vrij(b)] = held; for (const p of zwart) b[vrij(b, p === "p")] = p; return { soort: "gratis", fen: fen(b), held }; }, (r) => { const s = Regels.start(r), sl = Regels.mag(r, s).filter((z) => z.slag); return sl.length >= 2 && Regels.goede(r).length === 1 && !Regels.geraakt(s, s.bord.indexOf(held)) && sl.every((z) => Regels.oordeel(r, s, z).goed || Regels.W[z.slag.toLowerCase()] < Regels.W[held.toLowerCase()]); });
const red = (wit, zwart, blijft) => zoek(() => { const b = Array(64).fill(null); for (const p of wit) b[vrij(b, p === "P")] = p; for (const p of zwart) b[vrij(b, p === "p")] = p; return { soort: "red", fen: fen(b), held: "PNBRQ" }; },
  (r) => { const s = Regels.start(r), z = { ...s, beurt: "b" }, bedreigd = []; s.bord.forEach((p, n) => { if (p && Schaak.kleur(p) === "w" && Uitleg.ruil(z, n) > 0) bedreigd.push(n); }); if (bedreigd.length !== 1) return false; const g = Regels.goede(r), alle = Regels.mag(r, s).length;
    if (!g.length || g.length > (blijft ? 5 : 8) || alle < g.length * 2 || g.some((x) => x.slag)) return false; r.let = V(bedreigd[0]); return blijft ? g.every((x) => x.van !== bedreigd[0]) : Regels.W[s.bord[bedreigd[0]].toLowerCase()] >= 5; });
// koningen: schaak geven of mat in een, met losse stukken
const koning = (soort, wit, zwart, rand) => zoek(() => { const b = Array(64).fill(null), k = rand ? kies([0, 1, 2, 3, 4, 5, 6, 7, 8, 16, 24, 32, 40, 15, 23, 31, 39, 47, 56, 63]) : vrij(b); b[k] = "k"; for (const p of "K" + wit) b[vrij(b, p === "P")] = p; for (const p of zwart) b[vrij(b, p === "p")] = p; return { soort, fen: fen(b), held: "KPNBRQ" }; },
  (r) => { const s = Regels.start(r); if (Schaak.schaak(s, "b") || Schaak.schaak(s, "w")) return false; if (!Schaak.zetten({ ...s, beurt: "b" }).length) return false; const g = Regels.goede(r); if (soort === "mat") return g.length === 1; const alle = Regels.mag(r, s).filter((z) => Schaak.schaak(Schaak.doe(s, z), "b")); return g.length >= 1 && g.length <= 2 && alle.length > g.length; });
// bijzondere zetten
const mijnen = (wachters, par) => zoek(() => { const b = Array(64).fill(null); b[vrij(b)] = "K"; for (const p of wachters) b[vrij(b, p === "p")] = p; const d = vrij(b); return { soort: "veilig", fen: fen(b), held: "K", doel: [V(d)] }; },
  (r) => { const s = Regels.start(r), k = s.bord.indexOf("K"), d = s.over[0], recht = Math.max(Math.abs((k & 7) - (d & 7)), Math.abs((k >> 3) - (d >> 3))); if (recht < 2 || Regels.geraakt(s, k)) return false; const o = Regels.oplossing(r); r.par = o.length; return r.par >= par && r.par > recht && !o.some((z) => z.slag); });
const rokade = (n, zwart, eigen) => zoek(() => { const b = Array(64).fill(null); b[60] = "K"; b[56] = b[63] = "R"; for (const x of [48, 49, 50, 51, 52, 53, 54, 55]) if (rnd(3)) b[x] = "P"; for (const p of eigen) b[p === "N" ? kies([57, 62]) : p === "B" ? kies([58, 61]) : 59] = p; b[kies([6, 2])] = "k"; for (const p of zwart) { const v = vrij(b, true); b[v] = p; } return { soort: "rok", fen: fen(b), held: "K", rok: "KQ" }; }, (r) => !Schaak.schaak(Regels.start(r), "w") && !Schaak.schaak(Regels.start(r), "b") && Regels.goede(r).length === n && Regels.mag(r, Regels.start(r)).length >= 3);
const voorbij = (wit, zwart) => zoek(() => { const b = Array(64).fill(null), x = rnd(8), d = x === 0 ? 1 : x === 7 ? -1 : kies([1, -1]); b[24 + x] = "P"; b[24 + x + d] = "p"; const ep = 16 + x + d, van = 8 + x + d; b[ep] = b[van] = "x"; b[kies([4, 5, 6, 2])] ||= "k"; b[kies([60, 61, 62, 58])] = "K"; for (const p of wit) b[vrij(b, p === "P")] = p; for (const p of zwart) b[vrij(b, p === "p")] = p; b[ep] = b[van] = null; return { soort: "ep", fen: fen(b), held: "KPNBRQ", ep: V(ep), vorig: [V(van), V(24 + x + d)] }; },
  (r) => { const s = Regels.start(r); if (!s.bord.includes("k") || Schaak.schaak(s, "w") || Schaak.schaak(s, "b") || Schaak.schaak({ ...s, bord: s.bord.map((p, n) => (n === Schaak.nr(r.vorig[1]) ? null : n === Schaak.nr(r.vorig[0]) ? "p" : p)) }, "b")) return false; const z = Regels.goede(r); return z.length === 1 && !Uitleg.ruil(Schaak.doe(s, z[0]), z[0].naar) && Regels.mag(r, s).some((q) => q.slag && !q.ep); });
const uitschaak = (wit, zwart, hoe) => zoek(() => { const b = Array(64).fill(null); b[40 + rnd(24)] = "K"; b[rnd(24)] = "k"; for (const p of wit) b[vrij(b, p === "P")] = p; for (const p of zwart) b[vrij(b, p === "p")] = p; return { soort: "uit", fen: fen(b), held: "KPNBRQ" }; },
  (r) => { const s = Regels.start(r); if (!Schaak.schaak(s, "w") || Schaak.schaak(s, "b")) return false; const alle = Regels.mag(r, s), g = Regels.goede(r); if (!g.length || g.length > 2 || alle.length < g.length + 2) return false; return hoe === "slaan" ? g.every((z) => z.slag) : hoe === "tussen" ? g.every((z) => z.p !== "K" && !z.slag) : g.every((z) => z.p === "K"); });
const patval = (wit, zwart) => zoek(() => { const b = Array(64).fill(null); b[kies([0, 1, 2, 3, 7, 6, 8, 16, 24, 15, 23, 31])] = "k"; for (const p of "K" + wit) b[vrij(b, p === "P")] = p; for (const p of zwart) b[vrij(b, p === "p")] = p; return { soort: "mat", fen: fen(b), held: "KPNBRQ" }; },
  (r) => { const s = Regels.start(r); if (Schaak.schaak(s, "b") || Schaak.schaak(s, "w") || Regels.goede(r).length !== 1) return false; return Regels.mag(r, s).some((z) => { const n = Schaak.doe(s, z); return !Schaak.schaak(n) && !Schaak.zetten(n).length; }); });
const pat = (wit, zwart) => zoek(() => { const b = Array(64).fill(null); b[kies([0, 1, 7, 6, 8, 15, 16, 23, 24, 31])] = "k"; for (const p of "K" + wit) b[vrij(b, p === "P")] = p; for (const p of zwart) b[vrij(b, p === "p")] = p; return { soort: "pat", fen: fen(b), held: "KPNBRQ" }; },
  (r) => { const s = Regels.start(r); return !Schaak.schaak(s, "b") && !Schaak.schaak(s, "w") && Schaak.zetten({ ...s, beurt: "b" }).length > 0 && Regels.goede(r).length === 1; });
const O = {};
if (typeof arguments === "undefined" || arguments[0] !== "nieuw") Object.assign(O, {
  toren: [ster("R", 1, 0, 1), ster("R", 1, 0, 2), ster("R", 2, 0, 3), ster("R", 3, 0, 4)],
  toren2: [ster("R", 1, 4, 3), ster("R", 1, 6, 3), ster("R", 2, 6, 4), ster("R", 2, 8, 5)],
  loper: [ster("B", 1, 0, 1), ster("B", 1, 0, 2), ster("B", 2, 0, 3), ster("B", 3, 0, 4)],
  loper2: [ster("B", 1, 5, 3), ster("B", 2, 5, 4), ster("B", 2, 7, 5)],
  dame: [ster("Q", 1, 0, 1), ster("Q", 2, 0, 2), ster("Q", 3, 0, 3), ster("Q", 4, 3, 5)],
  koning: [ster("K", 1, 0, 2), ster("K", 1, 0, 3), ster("K", 2, 0, 4), ster("K", 2, 3, 5)],
  paard: [ster("N", 1, 0, 1), ster("N", 1, 0, 1), ster("N", 1, 0, 2), ster("N", 1, 0, 2)],
  paard2: [ster("N", 2, 0, 3), ster("N", 1, 0, 3), ster("N", 2, 0, 4), ster("N", 3, 0, 5)],
  pion: [pion("p", 0), pion("nb", 1), pion("rnp", 2), pion("rnbp", 2)],
  slaan1: [slaan("R", "nb"), slaan("R", "pnb"), slaan("B", "rnp"), slaan("B", "rnpp")],
  slaan2: [slaan("Q", "rnb"), slaan("Q", "rnbp"), slaan("Q", "rrnbp")],
  slaan3: [slaan("N", "pb"), slaan("N", "rbp"), slaan("N", "rbpp"), slaan("N", "qrbpp")],
  duurste: [duurste("R", "pq"), duurste("B", "rn"), duurste("Q", "pnr"), duurste("N", "pbr"), duurste("Q", "bqr")],
  gratis: [gratis("R", "bnp"), gratis("Q", "nbp"), gratis("Q", "rnp"), gratis("R", "nnpp"), gratis("Q", "rbnp")],
  veilig: [veilig("R", "b", 2), veilig("R", "bn", 3), veilig("Q", "rb", 3), veilig("N", "bp", 4), veilig("R", "rbn", 4)],
  red: [red("QN", "bp", false), red("RP", "bp", false), red("QBP", "nr", false), red("RNP", "bnp", false)],
  bescherm: [red("RP", "b", true), red("BP", "r", true), red("QP", "nb", true), red("RNP", "rb", true)],
  schaak: [koning("schaak", "R", "n"), koning("schaak", "B", "r"), koning("schaak", "Q", "rn"), koning("schaak", "NB", "rb"), koning("schaak", "QN", "rbp")],
  mat: [koning("mat", "RR", "", true), koning("mat", "Q", "", true), koning("mat", "RR", "p", true), koning("mat", "QR", "pp", true), koning("mat", "QB", "ppr", true), koning("mat", "QN", "ppb", true)],
  t1: [ster("N", 1, 0, 1), ster("B", 1, 0, 1), ster("R", 1, 0, 1), ster("N", 1, 0, 1)],
  t2: [gratis("Q", "nbpp"), gratis("R", "bnpp"), red("QN", "bn", false), gratis("Q", "rnbp")],
  t3: [koning("mat", "QR", "p", true), koning("mat", "RR", "pn", true), koning("mat", "QB", "pp", true), koning("mat", "QN", "pp", true)],
  mix: [gratis("Q", "rrnp"), red("QRP", "bn", false), duurste("Q", "nrq"), red("NBP", "rp", true), slaan("N", "rnbp"), veilig("Q", "rbn", 3)],
});
zaad = 777; Object.assign(O, {
  rok1: [rokade(2, "", ""), rokade(1, "", "N"), rokade(1, "", "B"), rokade(1, "", "NQ")],
  rok2: [rokade(1, "b", ""), rokade(1, "r", ""), rokade(1, "bn", ""), rokade(1, "rb", ""), rokade(1, "qn", "")],
  ep: [voorbij("", "n"), voorbij("N", "p"), voorbij("RP", "bp"), voorbij("BP", "npp"), voorbij("RNP", "rbpp")],
  uit1: [uitschaak("R", "r", "weg"), uitschaak("NP", "bn", "weg"), uitschaak("RP", "q", "slaan"), uitschaak("BN", "rn", "slaan"), uitschaak("QP", "rb", "slaan")],
  uit2: [uitschaak("R", "r", "tussen"), uitschaak("BP", "rn", "tussen"), uitschaak("RN", "qp", "tussen"), uitschaak("NB", "qr", "slaan"), uitschaak("QN", "qb", "tussen")],
  patval: [patval("Q", ""), patval("QP", ""), patval("QR", ""), patval("QN", "p"), patval("QB", "pp")],
  pat: [pat("Q", ""), pat("R", "p"), pat("QN", "p"), pat("RB", "pp"), pat("QP", "pp")],
  dame2: [ster("Q", 1, 6, 2), ster("Q", 2, 6, 3), ster("Q", 3, 8, 5), ster("Q", 4, 8, 6)],
  koning2: [mijnen("n", 3), mijnen("bn", 4), mijnen("rb", 4), mijnen("bbn", 5)],
  slaan4: [slaan("R", "nbpp"), slaan("B", "rnnpp"), slaan("Q", "rnbpp"), slaan("N", "rrnbpp")],
  gratis2: [gratis("Q", "rrnb"), gratis("N", "rbp"), gratis("Q", "qrnb"), gratis("R", "rnbpp"), gratis("Q", "rrbnp")],
  red2: [red("QRN", "bnp", false), red("RBNP", "qp", false), red("RBP", "bn", true), red("QRBP", "nbp", false), red("RBNP", "rnp", true)],
  schaak2: [koning("schaak", "RN", "bnp"), koning("schaak", "BN", "rnp"), koning("schaak", "QB", "rbp"), koning("schaak", "RB", "qnp"), koning("schaak", "QRN", "rbnp")],
  mat2: [koning("mat", "RB", "pp", true), koning("mat", "RN", "pp", true), koning("mat", "QP", "r", true), koning("mat", "BBN", "p", true), koning("mat", "RRP", "rn", true), koning("mat", "QNB", "rpp", true)],
});
// geen twee keer hetzelfde beginveld: zet deze twee op de kop
for (const r of [O.paard[3], O.paard2[0]]) { r.fen = r.fen.split("/").reverse().join("/"); r.doel = r.doel.map((v) => v[0] + (9 - v[1])); }
print("/* Gemaakt door test/maak-levels.js; niet met de hand aanpassen. par = kleinste aantal zetten. */\nconst OPGAVEN = " + JSON.stringify(O).replace(/\],"/g, '],\n"') + ";");
