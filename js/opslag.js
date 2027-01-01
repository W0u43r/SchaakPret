/* Voortgang op dit apparaat, apart per speler. Elke eigen openingszet is een kaart die op tijd terugkomt.
   d.modus = de speler van nu; d[id] = zijn voortgang. De spelers "volw" en "kind" komen uit de eerste versie van de app en houden daarom die sleutel. */
const Opslag = (() => {
  const SLEUTEL = "schaakpret.v1", WACHT = [0, 1, 3, 7, 14, 30, 60];
  const leeg = () => ({ kaarten: {}, lijnen: {} });
  let d; try { d = JSON.parse(localStorage.getItem(SLEUTEL)); } catch {}
  d = { modus: "volw", geluid: true, kind: leeg(), volw: leeg(), ...d };
  /* start: "pad" of "openingen". uitleg: "kind" (eenvoudig) of "volw". diep: tot welke zet je openingen oefent, 0 = alles. */
  const BEGIN = [{ id: "volw", naam: NAMEN.volw || "Speler 1", figuur: "K", kleur: 0, start: "openingen", uitleg: "volw", diep: 0 }, { id: "kind", naam: NAMEN.kind || "Speler 2", figuur: "N", kleur: 1, start: "openingen", uitleg: "kind", diep: 0 }];
  d.spelers = d.spelers || BEGIN.map((s) => ({ ...s }));
  if (!d.spelers.some((s) => s.id === d.modus)) d.modus = d.spelers[0].id;
  const schrijf = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(d)); } catch {} };
  let naBewaren = () => {}; const bewaar = () => { schrijf(); naBewaren(); };
  /* Tijd van een verandering, zodat bij het synchroniseren de laatste wint (js/sync.js). */
  const tijd = () => Math.floor(Date.now() / 1000);
  /* Past een object aan zonder het te vervangen, want een oefening die bezig is houdt het vast. */
  const vul = (doel, bron) => { const plat = (x) => x && typeof x === "object" && !Array.isArray(x); for (const k in doel) if (!(k in bron)) delete doel[k]; for (const k in bron) if (plat(doel[k]) && plat(bron[k])) vul(doel[k], bron[k]); else doel[k] = bron[k]; };
  const weg = (id) => { delete d[id]; try { localStorage.removeItem(`schaakpret.partijen.${id}`); } catch {} };
  const vandaag = () => { const n = new Date(); return Math.floor((n - n.getTimezoneOffset() * 60000) / 864e5); };
  const deel = () => (d[d.modus] = d[d.modus] || leeg()), speler = () => d.spelers.find((s) => s.id === d.modus);
  /* Voortgang op het leerpad: st = sterren per level, vrij = werelden die open zijn door de indeling of een gewonnen baas. */
  const pad = () => (deel().pad = deel().pad || { st: {}, vrij: 1, baas: {}, badges: {}, dag: 0, goed: 0 });
  return {
    get id() { return d.modus; }, get spelers() { return d.spelers; }, get speler() { return speler(); },
    get kind() { return speler().uitleg === "kind"; }, kies(id) { d.modus = id; bewaar(); },
    bewaarSpeler(s) { s = { ...s, t: tijd() }; const i = d.spelers.findIndex((x) => x.id === s.id); if (i < 0) d.spelers.push(s); else d.spelers[i] = s; bewaar(); },
    wegSpeler(id) { d.spelers = d.spelers.filter((s) => s.id !== id); weg(id); (d.weg = d.weg || {})[id] = tijd() + 1; if (d.modus === id) d.modus = d.spelers[0].id; bewaar(); },
    get geluid() { return d.geluid; }, wisselGeluid() { d.geluid = !d.geluid; bewaar(); },
    /* "licht", "donker" of leeg: dan volgt de app het apparaat. */
    get thema() { return d.thema; }, zetThema(t) { if (t) d.thema = t; else delete d.thema; bewaar(); },
    get pad() { return pad(); }, bewaar, vandaag,
    kaart: (k) => deel().kaarten[k],
    /* goed = in een keer goed. Een kaart klimt alleen als hij aan de beurt was; een fout zet hem terug op vandaag. */
    antwoord(k, goed) {
      const c = deel().kaarten[k], nu = vandaag();
      if (!goed) deel().kaarten[k] = { b: 0, d: nu, t: tijd() };
      else if (!c) deel().kaarten[k] = { b: 1, d: nu + WACHT[1], t: tijd() };
      else if (c.d <= nu) { const b = Math.min(c.b + 1, WACHT.length - 1); deel().kaarten[k] = { b, d: nu + WACHT[b], t: tijd() }; }
      bewaar();
    },
    /* Hoeveel herhalingen er vandaag goed gingen, voor het dagdoel. */
    get herhaald() { const h = deel().her; return h?.d === vandaag() ? h.n : 0; }, telHerhaling() { deel().her = { d: vandaag(), n: this.herhaald + 1 }; bewaar(); },
    aanDeBeurt: () => Object.keys(deel().kaarten).filter((k) => deel().kaarten[k].d <= vandaag()),
    sterren: (l) => deel().lijnen[l] || 0,
    geefSterren(l, n) { if (n > (deel().lijnen[l] || 0)) { deel().lijnen[l] = n; bewaar(); } },
    /* Alle varianten door elkaar: hoe vaak elke variant in deze ronde al foutloos ging. */
    mixTel: (id) => ({ ...deel().mix?.[id] }), zetMixTel(id, tel) { const m = (deel().mix = deel().mix || {}); if (tel) m[id] = tel; else delete m[id]; (deel().mixt = deel().mixt || {})[id] = tijd(); bewaar(); },
    /* De varianten die nu door elkaar meedoen (v) en hoe vaak ze in deze ronde foutloos gingen (tel). Zonder v kiest de app. */
    mixGroep: (id) => deel().mixg?.[id] || {}, zetMixGroep(id, v, tel = {}) { (deel().mixg = deel().mixg || {})[id] = v ? { t: tijd(), v, tel } : { t: tijd() }; bewaar(); },
    wis() { d[d.modus] = { ...leeg(), w: tijd() }; bewaar(); },
    /* Voor het synchroniseren. Wie er speelt, geluid en licht of donker blijven per apparaat. */
    set naBewaren(f) { naBewaren = f; }, standaard: (s) => BEGIN.some((b) => Object.keys({ ...b, ...s }).every((k) => b[k] === s[k])),
    staat() { const data = {}; for (const { id } of d.spelers) data[id] = d[id] || leeg(); return JSON.parse(JSON.stringify({ spelers: d.spelers, weg: d.weg || {}, data })); },
    neemOver(st) {
      for (const s of d.spelers) if (!st.spelers.some((x) => x.id === s.id)) weg(s.id);
      d.spelers = st.spelers; d.weg = st.weg; for (const { id } of d.spelers) { d[id] = d[id] || leeg(); vul(d[id], st.data[id] || leeg()); }
      if (!d.spelers.some((s) => s.id === d.modus)) d.modus = d.spelers[0].id; schrijf();
    },
    hernoem(van, naar) {
      d.spelers.find((s) => s.id === van).id = naar; d[naar] = d[van] || leeg(); if (d.modus === van) d.modus = naar;
      try { const k = "schaakpret.partijen.", p = localStorage.getItem(k + van); if (p) { localStorage.setItem(k + naar, p); } } catch {} weg(van); schrijf();
    },
  };
})();
