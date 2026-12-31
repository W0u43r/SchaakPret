/* Stockfish (motor/, GPLv3) in een eigen worker. Alle vragen gaan een voor een. */
const Motor = (() => {
  let w, klaar, luister, rij = Promise.resolve();
  /* In de Mac-app kan een worker niet bij de bestanden van de app; dan haalt de pagina ze op. */
  async function bron() {
    const js = "motor/stockfish-19-lite-single.js"; if (location.protocol.startsWith("http")) return js;
    const blob = async (u, type) => URL.createObjectURL(new Blob([await (await fetch(u)).arrayBuffer()], { type }));
    return `${await blob(js, "text/javascript")}#${encodeURIComponent(await blob(js.replace(".js", ".wasm"), "application/wasm"))}`;
  }
  function start() {
    return klaar = klaar || bron().then((url) => new Promise((ok, mis) => {
      w = new Worker(url);
      const stop = setTimeout(() => fout(new Error("Stockfish reageert niet")), 30000);
      const fout = (e) => { clearTimeout(stop); klaar = null; w.terminate(); mis(e instanceof Error ? e : new Error("Stockfish kon niet laden")); };
      w.onerror = fout;
      w.onmessage = (e) => { const t = String(e.data); if (t.startsWith("uciok")) w.postMessage("isready"); else if (t.startsWith("readyok") && !luister) { clearTimeout(stop); ok(); } else luister?.(t); };
      w.postMessage("uci");
    })).catch((e) => { klaar = null; throw e; });
  }
  /* Verwachte zettenreeks, van e2e4-notatie naar zetten. */
  function lees(s, pv) {
    const uit = [];
    for (const u of pv.trim().split(" ").slice(0, 10)) { const z = Schaak.zetten(s).find((x) => Schaak.veld(x.van) + Schaak.veld(x.naar) + (x.prom || "") === u); if (!z) break; uit.push(z); s = Schaak.doe(s, z); }
    return uit;
  }
  /* sterkte: null = voluit, anders Skill Level 0 t/m 20. Geeft { cp, mat, zet } vanuit wie aan zet is. */
  function vraag(s, go, sterkte = null) {
    const taak = async () => {
      await start(); w.postMessage(`setoption name Skill Level value ${sterkte ?? 20}`);
      return new Promise((ok) => {
        const uit = { cp: 0, mat: 0, zet: null, lijn: [] }; let pv = "";
        luister = (t) => {
          const m = t.match(/ score (cp|mate) (-?\d+)(?! (?:upper|lower)bound)/);
          if (m && !/ multipv [2-9]/.test(t)) { uit.mat = m[1] === "mate" ? +m[2] : 0; uit.cp = m[1] === "cp" ? +m[2] : Math.sign(+m[2]) * 10000; pv = t.split(" pv ")[1] || ""; }
          if (t.startsWith("bestmove")) {
            luister = null; const u = t.split(" ")[1];
            uit.zet = Schaak.zetten(s).find((z) => Schaak.veld(z.van) + Schaak.veld(z.naar) + (z.prom || "") === u) || null; if (pv.startsWith(u)) uit.lijn = lees(s, pv); ok(uit);
          }
        };
        w.postMessage(`position fen ${Schaak.sleutel(s)} 0 1`); w.postMessage(`go ${go}`);
      });
    };
    return rij = rij.catch(() => {}).then(taak);
  }
  /* Alle zetten met hun waarde na een korte blik, beste eerst: [{ zet, cp }]. Mat telt als ruim tienduizend. */
  function veel(s, go) {
    const taak = async () => {
      await start(); w.postMessage("setoption name Skill Level value 20"); w.postMessage(`setoption name MultiPV value ${Math.min(60, Schaak.zetten(s).length)}`);
      return new Promise((ok) => {
        const uit = new Map();
        luister = (t) => {
          const m = t.match(/ score (cp|mate) (-?\d+)(?! (?:upper|lower)bound).* pv (\S+)/); if (m) uit.set(m[3], m[1] === "cp" ? +m[2] : Math.sign(+m[2]) * (11000 - Math.abs(+m[2]) * 10));
          if (t.startsWith("bestmove")) { luister = null; w.postMessage("setoption name MultiPV value 1"); ok(Schaak.zetten(s).map((z) => ({ zet: z, cp: uit.get(Schaak.veld(z.van) + Schaak.veld(z.naar) + (z.prom || "")) })).filter((x) => x.cp !== undefined).sort((a, b) => b.cp - a.cp)); }
        };
        w.postMessage(`position fen ${Schaak.sleutel(s)} 0 1`); w.postMessage(`go ${go}`);
      });
    };
    return rij = rij.catch(() => {}).then(taak);
  }
  /* Winstkans van -1 tot 1, met de formule van Lichess. */
  const kans = (r) => (r.mat ? Math.sign(r.mat) : 2 / (1 + Math.exp(-.00368208 * Math.max(-1000, Math.min(1000, r.cp)))) - 1);
  /* Kans vanuit wie aan zet is, ook als de partij uit is. */
  async function kansVan(s, go = "depth 12 movetime 400") {
    if (!Schaak.zetten(s).length) { const m = Schaak.schaak(s); return { kans: m ? -1 : 0, cp: m ? -10000 : 0, mat: 0, zet: null, lijn: [] }; }
    const r = await vraag(s, go); return { ...r, kans: kans(r) };
  }
  return { vraag, veel, kansVan, kans, lees };
})();
