/* Voortgang gelijk houden tussen apparaten, via een geheime gist in het GitHub-account van de speler.
   Samenvoegen verwijdert nooit iets omdat het aan de andere kant ontbreekt: sterren en badges tellen op, een kaart of speler die het laatst veranderde wint,
   en wissen of verwijderen staat er met een tijd bij. Alleen tellers hebben de vorige stand (basis) nodig: online + wat er hier bij kwam. */
const Sync = (() => {
  const CFG = "schaakpret.sync", BASIS = "schaakpret.syncbasis", BESTAND = "schaakpret.json", API = "https://api.github.com", VERSIE = 1;
  const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
  /* Tekst met vaste volgorde, om te zien of twee standen gelijk zijn. */
  const tekst = (v) => JSON.stringify(v, (_, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x));
  const samen = (a, b, kies) => { a = obj(a); b = obj(b); const uit = {}; for (const k of new Set([...Object.keys(b), ...Object.keys(a)])) uit[k] = k in a && k in b ? kies(a[k], b[k]) : k in a ? a[k] : b[k]; return uit; };
  const hoogste = (a, b) => Math.max(a || 0, b || 0), grootste = (a, b) => (tekst(a) >= tekst(b) ? a : b);
  /* Welke wereld ligt verder op het pad? Wereld-ids staan niet op volgorde (leerpad.js). */
  const verst = (a, b) => (typeof verste === "function" ? verste(a, b) : Math.max(a, b));
  const kaart = (a, b) => ((a.t || 0) !== (b.t || 0) ? ((a.t || 0) > (b.t || 0) ? a : b) : a.d !== b.d ? (a.d > b.d ? a : b) : a.b >= b.b ? a : b);
  const teller = (b, h, o) => Math.max(h || 0, (o || 0) + (h || 0) - (b || 0));

  function pad(b, h, o) {
    if (!h || !o) return h || o; b = obj(b); const uit = { ...o, ...h }, eigen = (k) => (tekst(h[k]) === tekst(b[k]) ? o[k] : h[k]);
    for (const k of ["st", "baas"]) uit[k] = samen(h[k], o[k], hoogste);
    uit.badges = samen(h.badges, o.badges, Math.min); uit.vrij = verst((h.vrij || 1) - 1, (o.vrij || 1) - 1) + 1; uit.dag = hoogste(h.dag, o.dag);
    for (const k of ["straf", "plan", "eigen"]) if (h[k] || o[k]) uit[k] = samen(h[k], o[k], hoogste);
    if (h.race || o.race) uit.race = hoogste(h.race, o.race);
    for (const k of ["goed", "mat", "hersteld", "dagen"]) if (h[k] || o[k] || k === "goed") uit[k] = teller(b[k], h[k], o[k]);
    if (h.dag && h.dag === o.dag && b.dag !== h.dag && uit.dagen > 1) uit.dagen = Math.max(h.dagen || 0, o.dagen || 0, uit.dagen - 1); // dezelfde dagpuzzel op twee apparaten
    if (h.ingedeeld && o.ingedeeld) uit.start = "start" in b ? eigen("start") : verst(h.start || 0, o.start || 0); else if (o.ingedeeld) { uit.ingedeeld = true; uit.start = o.start; }
    if (h.bord || o.bord) uit.bord = eigen("bord") || h.bord || o.bord;
    if (h.fout || o.fout) { const H = h.fout || [], O = o.fout || [], B = new Set(b.fout || []); uit.fout = [...H.filter((x) => O.includes(x) || !B.has(x)), ...O.filter((x) => !H.includes(x) && !B.has(x))].slice(0, 60); }
    return uit;
  }
  function deel(b, h, o) {
    if (!h || !o) return h || o; if ((h.w || 0) !== (o.w || 0)) return (h.w || 0) > (o.w || 0) ? h : o; // opnieuw begonnen
    if ((obj(b).w || 0) !== (h.w || 0)) b = null; const uit = { ...o, ...h };
    uit.kaarten = samen(h.kaarten, o.kaarten, kaart); uit.lijnen = samen(h.lijnen, o.lijnen, hoogste);
    if (h.mixt || o.mixt || h.mix || o.mix) {
      uit.mix = {}; uit.mixt = samen(h.mixt, o.mixt, hoogste);
      for (const k of new Set([...Object.keys(obj(h.mix)), ...Object.keys(obj(o.mix))])) { const th = obj(h.mixt)[k] || 0, to = obj(o.mixt)[k] || 0, m = th === to ? samen(obj(h.mix)[k], obj(o.mix)[k], hoogste) : obj(th > to ? h.mix : o.mix)[k]; if (m) uit.mix[k] = m; }
    }
    if (h.mixg || o.mixg) uit.mixg = samen(h.mixg, o.mixg, (x, y) => ((x.t || 0) !== (y.t || 0) ? (x.t > y.t ? x : y) : grootste(x, y)));
    if (h.her && o.her) uit.her = h.her.d !== o.her.d ? (h.her.d > o.her.d ? h.her : o.her) : { d: h.her.d, n: Math.max(h.her.n, o.her.n) };
    const p = pad(obj(b).pad, h.pad, o.pad); if (p) uit.pad = p; return uit;
  }
  /* Een stand is { spelers, weg: { id: tijd }, data: { id: voortgang } }. standaard(s) = een speler die nog nooit is aangepast. */
  function voeg(basis, hier, online, standaard = () => false) {
    const weg = samen(hier.weg, online.weg, hoogste), H = new Map(hier.spelers.map((s) => [s.id, s])), O = new Map(online.spelers.map((s) => [s.id, s]));
    const kies = (a, b) => (!a || !b ? a || b : (a.t || 0) !== (b.t || 0) ? ((a.t || 0) > (b.t || 0) ? a : b) : standaard(a) !== standaard(b) ? (standaard(a) ? b : a) : grootste(a, b));
    const alle = [...new Set([...O.keys(), ...H.keys()])].map((id) => kies(H.get(id), O.get(id))); let spelers = alle.filter((s) => !(weg[s.id] > (s.t || 0)));
    if (!spelers.length) { const s = alle.sort((a, b) => (b.t || 0) - (a.t || 0) || (a.id < b.id ? -1 : 1))[0]; delete weg[s.id]; spelers = [s]; }
    const data = {}; for (const { id } of spelers) { const x = deel(obj(basis?.data)[id], hier.data[id], online.data[id]); if (x) data[id] = x; }
    return { spelers, weg, data };
  }
  /* Eerste keer koppelen: een speler met dezelfde naam is dezelfde speler, ook als hij op elk apparaat apart is gemaakt. */
  function zelfde(hier, online) {
    const naam = (s) => s.naam.trim().toLowerCase(), uit = {};
    for (const s of hier.spelers) { const o = online.spelers.find((x) => naam(x) === naam(s)); if (o && o.id !== s.id && !online.spelers.some((x) => x.id === s.id) && !hier.spelers.some((x) => x.id === o.id)) uit[s.id] = o.id; }
    return uit;
  }
  /* Van de vorige stand is alleen nodig wat met verschillen werkt. */
  const klein = (st) => ({ data: Object.fromEntries(Object.entries(st.data).map(([id, x]) => { const p = obj(x.pad), q = {}; for (const k of ["goed", "mat", "hersteld", "dagen", "dag", "start", "bord", "fout"]) if (k in p) q[k] = p[k]; return [id, { w: x.w || 0, pad: q }]; })) });

  const lees = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, cfg = () => lees(CFG) || {}, zet = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  async function gh(pad, method = "GET", body) {
    const r = await fetch(API + pad, { method, cache: "no-store", headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${cfg().code}`, ...(body ? { "Content-Type": "application/json" } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) });
    if (r.status === 401) throw new Error("De code klopt niet of is verlopen.");
    if (r.status === 404 && pad.startsWith("/gists/")) throw Object.assign(new Error("Het bestand op GitHub is weg."), { weg: true });
    if (r.status === 429 || (r.status === 403 && r.headers.get("x-ratelimit-remaining") === "0")) throw new Error("GitHub vraagt om even te wachten. Het gaat later vanzelf verder.");
    if (r.status === 403 || r.status === 404) throw new Error("Deze code mag geen bestand bewaren. Maak een code met het vinkje gist.");
    if (!r.ok) throw new Error(`GitHub gaf een fout (${r.status}).`);
    return r.json();
  }
  async function zoek() { for (let p = 1; p <= 5; p++) { const l = await gh(`/gists?per_page=100&page=${p}`), g = l.find((x) => x.files?.[BESTAND]); if (g) return g.id; if (l.length < 100) break; } return null; }
  async function haal(id) {
    const f = (await gh(`/gists/${id}`)).files?.[BESTAND]; if (!f) return null; let d, t = f.content;
    if (f.truncated) { const r = await fetch(f.raw_url, { cache: "no-store" }); if (!r.ok) throw new Error(`GitHub gaf een fout (${r.status}).`); t = await r.text(); }
    /* Nooit overschrijven wat niet te lezen is. */
    try { d = JSON.parse(t); } catch { throw new Error("Het bestand op GitHub is niet te lezen. Er is niets veranderd."); }
    if (d.versie > VERSIE) throw new Error("Een ander apparaat heeft een nieuwere versie van SchaakPret. Open de app hier opnieuw.");
    if (!Array.isArray(d.spelers) || !d.spelers.length || !d.data) throw new Error("Het bestand op GitHub is niet te lezen. Er is niets veranderd.");
    return { spelers: d.spelers, weg: obj(d.weg), data: d.data };
  }
  /* Eén keer gelijk maken. Geeft true als er hier iets veranderd is. */
  let bezig = null;
  function nu() {
    return bezig = bezig || (async () => {
      const code = cfg().code; if (!code) throw new Error("Nog niet gekoppeld."); const onthoud = (x) => { if (cfg().code === code) zet(CFG, { ...cfg(), ...x }); };
      let id = cfg().gist || await zoek(), online = null;
      if (id) try { online = await haal(id); } catch (e) { if (!e.weg) throw e; id = await zoek(); online = id ? await haal(id) : null; }
      let veranderd = false; const basis = lees(BASIS); if (online && !basis) for (const [van, naar] of Object.entries(zelfde(Opslag.staat(), online))) { Opslag.hernoem(van, naar); veranderd = true; }
      const hier = Opslag.staat(), st = online ? voeg(basis, hier, online, Opslag.standaard) : hier;
      if (!online || tekst(st) !== tekst(online)) {
        const files = { [BESTAND]: { content: JSON.stringify({ app: "schaakpret", versie: VERSIE, ...st }) } }, description = "SchaakPret voortgang (wordt door de app bijgehouden)";
        if (id) await gh(`/gists/${id}`, "PATCH", { description, files }); else id = (await gh("/gists", "POST", { description, public: false, files })).id;
      }
      if (cfg().code !== code) return veranderd; // intussen ontkoppeld
      /* Wat er tijdens het versturen hier bij kwam, blijft staan en gaat de volgende keer mee. */
      const toen = tekst(Opslag.staat()), eind = toen === tekst(hier) ? st : voeg(klein(hier), Opslag.staat(), st, Opslag.standaard);
      zet(BASIS, klein(st)); onthoud({ gist: id, laatst: Date.now() });
      if (tekst(eind) !== toen) { Opslag.neemOver(eind); veranderd = true; } return veranderd;
    })().finally(() => { bezig = null; });
  }
  async function koppel(code) { const oud = cfg(); zet(CFG, { code: code.trim() }); try { await gh("/gists?per_page=1"); } catch (e) { if (oud.code) zet(CFG, oud); else localStorage.removeItem(CFG); throw e; } }
  /* De basis blijft staan: wie later opnieuw koppelt, telt dan niets dubbel. */
  const ontkoppel = () => localStorage.removeItem(CFG);

  /* Vanzelf: bij het openen, kort na een verandering en als je terugkomt in de app. */
  let klok, meld = () => {}, laatstTijd = 0, stand = { soort: "", tekst: "" };
  const zeg = (soort, t) => { stand = { soort, tekst: t }; meld(stand, false); };
  function draai() {
    clearTimeout(klok); klok = null; if (!cfg().code) return Promise.resolve(); laatstTijd = Date.now(); zeg("bezig", "Bezig met synchroniseren…");
    return nu().then((v) => { stand = { soort: "ok", tekst: "Alles is gelijk." }; meld(stand, v); }, (e) => zeg("fout", e instanceof TypeError ? "Geen internet. Het gaat later vanzelf verder." : e.name === "QuotaExceededError" ? "De opslag van dit apparaat is vol." : e.message));
  }
  const plan = () => { if (!cfg().code) return; clearTimeout(klok); klok = setTimeout(draai, 5000); };
  function begin(f) { meld = f; Opslag.naBewaren = plan; document.addEventListener("visibilitychange", () => { if (document.hidden ? klok : Date.now() - laatstTijd > 30000) draai(); }); addEventListener("online", draai); draai(); }
  return { voeg, zelfde, klein, tekst, nu, koppel, ontkoppel, draai, begin, get aan() { return !!cfg().code; }, get laatst() { return cfg().laatst || 0; }, get stand() { return stand; } };
})();
