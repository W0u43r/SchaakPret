/* Voortgang op dit apparaat, apart per speler. Elke eigen openingszet is een kaart die op tijd terugkomt.
   d.modus = de speler van nu; d[id] = zijn voortgang. De spelers "volw" en "kind" komen uit de eerste versie van de app en houden daarom die sleutel. */
const Opslag = (() => {
  const SLEUTEL = "schaakpret.v1", WACHT = [0, 1, 3, 7, 14, 30, 60];
  const leeg = () => ({ kaarten: {}, lijnen: {} });
  let d; try { d = JSON.parse(localStorage.getItem(SLEUTEL)); } catch {}
  d = { modus: "volw", geluid: true, kind: leeg(), volw: leeg(), ...d };
  /* start: "pad" of "openingen". uitleg: "kind" (eenvoudig) of "volw". diep: tot welke zet je openingen oefent, 0 = alles. */
  d.spelers = d.spelers || [{ id: "volw", naam: NAMEN.volw || "Speler 1", figuur: "K", kleur: 0, start: "openingen", uitleg: "volw", diep: 0 }, { id: "kind", naam: NAMEN.kind || "Speler 2", figuur: "N", kleur: 1, start: "openingen", uitleg: "kind", diep: 0 }];
  if (!d.spelers.some((s) => s.id === d.modus)) d.modus = d.spelers[0].id;
  const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(d)); } catch {} };
  const vandaag = () => { const n = new Date(); return Math.floor((n - n.getTimezoneOffset() * 60000) / 864e5); };
  const deel = () => (d[d.modus] = d[d.modus] || leeg()), speler = () => d.spelers.find((s) => s.id === d.modus);
  /* Voortgang op het leerpad: st = sterren per level, vrij = werelden die open zijn door de indeling of een gewonnen baas. */
  const pad = () => (deel().pad = deel().pad || { st: {}, vrij: 1, baas: {}, badges: {}, dag: 0, goed: 0 });
  return {
    get id() { return d.modus; }, get spelers() { return d.spelers; }, get speler() { return speler(); },
    get kind() { return speler().uitleg === "kind"; }, kies(id) { d.modus = id; bewaar(); },
    bewaarSpeler(s) { const i = d.spelers.findIndex((x) => x.id === s.id); if (i < 0) d.spelers.push(s); else d.spelers[i] = s; bewaar(); },
    wegSpeler(id) { d.spelers = d.spelers.filter((s) => s.id !== id); delete d[id]; try { localStorage.removeItem(`schaakpret.partijen.${id}`); } catch {} if (d.modus === id) d.modus = d.spelers[0].id; bewaar(); },
    get geluid() { return d.geluid; }, wisselGeluid() { d.geluid = !d.geluid; bewaar(); },
    /* "licht", "donker" of leeg: dan volgt de app het apparaat. */
    get thema() { return d.thema; }, zetThema(t) { if (t) d.thema = t; else delete d.thema; bewaar(); },
    get pad() { return pad(); }, bewaar, vandaag,
    kaart: (k) => deel().kaarten[k],
    /* goed = in een keer goed. Een kaart klimt alleen als hij aan de beurt was; een fout zet hem terug op vandaag. */
    antwoord(k, goed) {
      const c = deel().kaarten[k], nu = vandaag();
      if (!goed) deel().kaarten[k] = { b: 0, d: nu };
      else if (!c) deel().kaarten[k] = { b: 1, d: nu + WACHT[1] };
      else if (c.d <= nu) { const b = Math.min(c.b + 1, WACHT.length - 1); deel().kaarten[k] = { b, d: nu + WACHT[b] }; }
      bewaar();
    },
    aanDeBeurt: () => Object.keys(deel().kaarten).filter((k) => deel().kaarten[k].d <= vandaag()),
    sterren: (l) => deel().lijnen[l] || 0,
    geefSterren(l, n) { if (n > (deel().lijnen[l] || 0)) { deel().lijnen[l] = n; bewaar(); } },
    /* Alle varianten door elkaar: hoe vaak elke variant in deze ronde al foutloos ging. */
    mixTel: (id) => ({ ...deel().mix?.[id] }), zetMixTel(id, tel) { const m = (deel().mix = deel().mix || {}); if (tel) m[id] = tel; else delete m[id]; bewaar(); },
    wis() { d[d.modus] = leeg(); bewaar(); },
  };
})();
