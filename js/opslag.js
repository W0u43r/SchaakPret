/* Voortgang op dit apparaat, apart voor kind en volwassene. Elke eigen zet is een kaart die op tijd terugkomt. */
const Opslag = (() => {
  const SLEUTEL = "schaakpret.v1", WACHT = [0, 1, 3, 7, 14, 30, 60];
  const leeg = () => ({ kaarten: {}, lijnen: {} });
  let d; try { d = JSON.parse(localStorage.getItem(SLEUTEL)); } catch {}
  d = { modus: "volw", geluid: true, kind: leeg(), volw: leeg(), ...d };
  const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(d)); } catch {} };
  const vandaag = () => { const n = new Date(); return Math.floor((n - n.getTimezoneOffset() * 60000) / 864e5); };
  const deel = () => d[d.modus];
  return {
    get kind() { return d.modus === "kind"; }, zetModus(m) { d.modus = m; bewaar(); },
    get geluid() { return d.geluid; }, wisselGeluid() { d.geluid = !d.geluid; bewaar(); },
    /* "licht", "donker" of leeg: dan volgt de app het apparaat. */
    get thema() { return d.thema; }, zetThema(t) { if (t) d.thema = t; else delete d.thema; bewaar(); },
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
    wis() { d[d.modus] = leeg(); bewaar(); },
  };
})();
