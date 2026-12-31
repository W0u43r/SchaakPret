/* Oefenpartij vanuit een opening, tegen iemand van de gekozen rating. In bekende stellingen speelt hij wat mensen op die rating spelen (Maia).
   Daarna kiest hij uit de zetten die Stockfish kort bekijkt, met de vergissingen die bij de rating horen. */
const Mens = (() => {
  const PUNT = [600, 1000, 1500, 2000, 2600], tussen = (elo, w) => { const i = Math.max(0, Math.min(3, PUNT.findIndex((p) => elo <= p) - 1)), d = Math.max(0, Math.min(1, (elo - PUNT[i]) / (PUNT[i + 1] - PUNT[i]))); return w[i] + (w[i + 1] - w[i]) * d; };
  /* Hoe diep hij kijkt, hoeveel honderdsten van een pion hij niet ziet, en hoe vaak hij zich echt vergist. */
  const soort = (elo) => ({ diep: Math.round(tussen(elo, [2, 4, 6, 9, 13])), marge: tussen(elo, [75, 45, 26, 13, 5]), mis: tussen(elo, [.16, .1, .06, .03, .01]) });
  /* rij: [{ zet, cp }], beste eerst. vorig: de zet die net is gedaan. */
  function kies(rij, elo, vorig, lot = Math.random) {
    const { marge, mis } = soort(elo), m = lot() < mis ? marge * 5 : marge, top = rij[0].cp;
    const gewicht = rij.map(({ zet, cp }) => Math.exp(-Math.min(2000, top - cp) / m) * (vorig?.slag && zet.naar === vorig.naar ? 6 : zet.slag ? 1.6 : 1)); let r = lot() * gewicht.reduce((a, b) => a + b, 0), n = 0;
    while (n < rij.length - 1 && (r -= gewicht[n]) > 0) n++; return rij[n].zet;
  }
  async function zet(s, elo, vorig) {
    const boek = kansen(Schaak.sleutel(s), elo), som = boek.reduce((t, m) => t + m.p, 0);
    if (som > .6) { let r = Math.random() * som, n = 0; while (n < boek.length - 1 && (r -= boek[n].p) > 0) n++; return Schaak.vind(s, boek[n].san); }
    const rij = await Motor.veel(s, `depth ${soort(elo).diep} movetime 600`); return rij.length ? kies(rij, elo, vorig) : (await Motor.vraag(s, "depth 4")).zet;
  }
  return { zet, kies, soort };
})();

/* Een gespeelde partij doorlopen, met knoppen of de pijltjestoetsen. alle = [{ s, z, san, weg, beste }]: s is de stand voor de zet, weg het verlies aan winstkans.
   meet(stand) geeft de evaluatie. Begint bij de laatste stand; geeft een functie om naar de stand na n zetten te gaan. */
function naspelen(bord, alle, zwart, meet) {
  const r = ronde, laatste = alle.length, balk = evalBalk(), standen = [...alle.map((x) => x.s), Schaak.doe(alle[laatste - 1].s, alle[laatste - 1].z)]; let nu = laatste;
  const teken = (x) => (x.weg >= .3 ? "??" : x.weg >= .2 ? "?" : "");
  $("#acties").insertAdjacentHTML("beforebegin", `<div class="knoppen" id="stappen" role="group" aria-label="Door de partij lopen">${[["eerste", "«", "Naar het begin"], ["vorige", "‹", "Zet terug"], ["volgende", "›", "Zet vooruit"], ["laatste", "»", "Naar het einde"]].map(([id, t, u]) => `<button class="knop" data-stap="${id}" aria-label="${u}">${t}</button>`).join("")}</div><p id="stap" aria-live="polite"></p>`);
  $("#zettenlijst").innerHTML = alle.map((x, n) => `${n % 2 ? "" : `${n / 2 + 1}.`}<button class="link zet" data-zet="${n + 1}">${nl(x.san)}${teken(x)}</button>`).join(" ");
  function ga(n) {
    n = Math.max(0, Math.min(laatste, n)); const x = alle[n - 1];
    if (n === nu + 1) { bord.speel(x.z); Geluid("zet"); } else bord.zetStelling(standen[n], { zwart, laatste: x ? [x.z.van, x.z.naar] : [] });
    nu = n; const s = standen[n];
    for (const b of document.querySelectorAll("[data-stap]")) b.disabled = /eerste|vorige/.test(b.dataset.stap) ? !n : n === laatste;
    for (const b of document.querySelectorAll("[data-zet]")) b.toggleAttribute("aria-current", +b.dataset.zet === n);
    $("#stap").innerHTML = x ? `${Math.floor((n - 1) / 2) + 1}${n % 2 ? "." : "…"} <b>${nl(x.san)}</b>${x.weg >= .1 && x.beste ? `. ${x.weg >= .3 ? "Een blunder." : x.weg >= .2 ? "Een fout." : "Niet de beste."} Beter was <b>${nl(Schaak.schrijf(x.s, x.beste))}</b>.` : ""}` : "Het begin van de partij";
    meet(s).then((a) => { if (!a || r !== ronde || nu !== n) return; const k = s.beurt === "w" ? 1 : -1; balk({ cp: a.cp * k, mat: a.mat * k }, zwart); if (a.zet) bord.pijl(a.zet.van, a.zet.naar); });
  }
  const stap = { eerste: () => 0, vorige: () => nu - 1, volgende: () => nu + 1, laatste: () => laatste }, toets = { ArrowLeft: "vorige", ArrowRight: "volgende", Home: "eerste", End: "laatste" };
  for (const b of document.querySelectorAll("[data-stap]")) b.onclick = () => ga(stap[b.dataset.stap]());
  for (const b of document.querySelectorAll("[data-zet]")) b.onclick = () => ga(+b.dataset.zet);
  /* Vóór het bord aan de beurt, want daar verplaatsen de pijltjestoetsen anders de cursor. */
  addEventListener("keydown", function luister(e) {
    if (r !== ronde) return removeEventListener("keydown", luister, true); if (!toets[e.key] || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault(); e.stopPropagation(); const n = stap[toets[e.key]](); if (n >= 0 && n <= laatste) ga(n);
  }, true);
  ga(laatste); return ga;
}

async function oefenPartij(o) {
  if (!o) { const g = strafOpeningen(); o = g[Math.floor(Math.random() * g.length)]; }
  const r = ronde, ik = o.kant, zwart = ik === "b", elo = tegenElo(), boek = new Map(); for (const l of lijnen(o)) l.zetten.forEach((z, i) => { if (eigenZet(o, i)) boek.set(z.voor, z.san); });
  tafel(o, "Oefenpartij", `#/${o.id}`); $("#balk").hidden = true; const bord = padBord(), vast = Math.min(splitsing(o), beginStand(o)), begin = naarStand(o.lijnen[0].zetten, vast), oud = [], gezien = {}, metingen = new Map();
  let s = begin, vorig = null, laatst = "", hier = true; const spel = []; bord.zetStelling(s, { zwart });
  const partij = () => { $("#zettenlijst").textContent = reeks([...o.lijnen[0].zetten.slice(0, vast).map((z) => z.san), ...spel.map((x) => x.san)]); };
  /* Elke stand wordt op de achtergrond bekeken, voor het overzicht na afloop. */
  const meet = (t) => { const k = Schaak.sleutel(t); if (!metingen.has(k)) metingen.set(k, Motor.kansVan(t, "depth 11 movetime 250").catch(() => null)); return metingen.get(k); };
  uitlegRegel({ tekst: `${o.naam} tegen iemand van ${elo}. Hij speelt wat spelers van die rating vaak spelen, ook hun fouten.` }); partij(); await wacht(700); if (r !== ronde) return;
  const uit = () => {
    const zs = Schaak.zetten(s), k = Schaak.sleutel(s), st = s.bord.filter((x) => x && !"kK".includes(x));
    if (!zs.length) return Schaak.schaak(s) ? (s.beurt === ik ? "Je staat mat" : "Schaakmat, jij wint!") : "Pat, gelijkspel";
    if (gezien[k] >= 3) return "Drie keer dezelfde stelling, gelijkspel"; if (!st.length || (st.length === 1 && /[nb]/i.test(st[0]))) return "Te weinig stukken, gelijkspel"; return "";
  };
  const doe = (z) => { spel.push({ s, z, san: Schaak.schrijf(s, z) }); bord.speel(z); Geluid("zet"); s = Schaak.doe(s, z); vorig = z; const k = Schaak.sleutel(s); gezien[k] = (gezien[k] || 0) + 1; partij(); };
  async function klaar(kopje) {
    hier = false; bord.vrij(false); zetKlaar = null; Geluid("klaar"); $("#acties").innerHTML = ""; vertel("", kopje, "Stockfish kijkt de zetten na…");
    let q = Schaak.begin(); const alle = [...o.lijnen[0].zetten.slice(0, vast).map(({ san }) => { const x = { s: q, san, z: Schaak.vind(q, san) }; q = Schaak.doe(q, x.z); return x; }), ...spel];
    for (const x of alle.slice(vast)) { const a = await meet(x.s), b = await meet(Schaak.doe(x.s, x.z)); if (r !== ronde) return; if (a?.zet && b) { x.weg = a.kans + b.kans; x.beste = a.zet; x.w = waarde(b, true); x.top = waarde(a); } }
    const erg = alle.map((x, n) => ({ ...x, n })).filter((x) => x.s.beurt === ik && x.weg >= .2).sort((a, b) => b.weg - a.weg).slice(0, 3).sort((a, b) => a.n - b.n);
    vertel("klaar", kopje, erg.length ? "Hier liet je het meeste liggen. Klik op een zet om de stelling te zien." : spel.length > 9 ? "Geen grote fouten gevonden. Goed gespeeld!" : "");
    if (erg.length) $("#verhaal").insertAdjacentHTML("beforeend", `<ul class="mist">${erg.map((f) => `<li><div><button class="link" data-fout="${f.n}">Zet ${Math.floor(f.n / 2) + 1}: ${nl(f.san)}</button><p>Beter was <b>${nl(Schaak.schrijf(f.s, f.beste))}</b>. Stand ${waardeTekst(f.w, zwart)} in plaats van ${waardeTekst(f.top, zwart)}.</p></div></li>`).join("")}</ul>`);
    $("#acties").innerHTML = `<button class="knop hoofd" id="weer">Nog een partij</button><a class="knop" href="#/${o.id}">Naar de opening</a>`; $("#weer").onclick = toon;
    const ga = naspelen(bord, alle, zwart, meet); for (const b of document.querySelectorAll("[data-fout]")) b.onclick = () => ga(+b.dataset.fout);
  }
  while (hier) {
    let e = uit(); if (e) return klaar(e); meet(s);
    if (s.beurt !== ik) {
      vertel("", "Je tegenstander denkt na…", laatst); let z; try { [z] = await Promise.all([Mens.zet(s, elo, vorig), wacht(600)]); } catch { if (r === ronde) { vertel("fout", "Stockfish kon niet laden", "Controleer je internet en probeer het opnieuw."); $("#acties").innerHTML = '<button class="knop hoofd" id="weer">Opnieuw</button>'; $("#weer").onclick = toon; } return; }
      if (r !== ronde) return; laatst = `${DAME[s.beurt]} speelde ${nl(Schaak.schrijf(s, z))}.`; doe(z); continue;
    }
    vertel("jij", Schaak.schaak(s) ? "Je staat schaak" : "Jij bent aan zet", laatst); $("#acties").innerHTML = `${oud.length ? '<button class="knop" id="terugzet">Zet terug</button>' : ""}${spel.length > 5 ? '<button class="knop" id="stoppen">Stop en bekijk</button>' : ""}`;
    const keus = await new Promise((ok) => { const weg = (x) => () => { zetKlaar = null; bord.vrij(false); ok(x); }; if ($("#terugzet")) $("#terugzet").onclick = weg("terug"); if ($("#stoppen")) $("#stoppen").onclick = weg("stop"); wachtZet(bord).then(ok); }); if (r !== ronde) return;
    if (keus === "stop") return klaar("Partij gestopt");
    if (keus === "terug") { const n = oud.pop(); while (spel.length > n) { const k = Schaak.sleutel(s); gezien[k]--; s = spel.pop().s; } vorig = spel[spel.length - 1]?.z || null; laatst = ""; bord.zetStelling(s, { zwart }); partij(); continue; }
    const les = boek.get(Schaak.sleutel(s)), san = Schaak.schrijf(s, keus); oud.push(spel.length); $("#acties").innerHTML = ""; doe(keus);
    if (les && les !== san) { vertel("", `In je opening speel je hier ${nl(les)}`, `${nl(san)} kan ook, maar dit is niet wat je hebt geleerd.`); $("#acties").innerHTML = '<button class="knop" id="over">Zet over</button><button class="knop hoofd" id="verder">Verder spelen</button>'; const w = await new Promise((ok) => { $("#over").onclick = () => ok(true); $("#verder").onclick = () => ok(false); }); if (r !== ronde) return; if (w) { gezien[Schaak.sleutel(s)]--; oud.pop(); s = spel.pop().s; vorig = spel[spel.length - 1]?.z || null; bord.zetStelling(s, { zwart }); partij(); } $("#acties").innerHTML = ""; }
  }
}

/* ---------- Jouw zwakke punten: fouten uit eigen partijen, gekoppeld aan levels van het leerpad ---------- */
const ZWAK = {
  matmis: ["Mat gemist", "Je kon mat zetten, maar speelde iets anders.", ["2/4", "2/5", "4/11", "6/4", "6/5", "14/5"]],
  mattegen: ["Mat niet zien aankomen", "Je zet gaf de ander mat in één.", ["4/11", "10/0", "14/4", "10/1"]],
  weggeven: ["Stukken laten staan", "Na je zet kon de ander zo een stuk pakken.", ["1/6", "1/7", "1/11", "4/2", "10/2"]],
  los: ["Een cadeau gemist", "Er stond een stuk los en je pakte het niet.", ["1/4", "4/0", "4/1", "4/6", "4/8"]],
  vork: ["Dubbele aanval gemist", "Je kon twee dingen tegelijk aanvallen.", ["4/3", "4/4", "4/5", "9/2", "9/3"]],
  penning: ["Penning gemist", "Je kon een stuk vastzetten.", ["4/9", "4/10", "9/4"]],
  aftrek: ["Aftrekaanval gemist", "Je kon met één zet twee stukken laten aanvallen.", ["9/0", "9/1"]],
  combi: ["Slaan of schaak gemist", "De beste zet was een slagzet of een schaak.", ["6/0", "6/1", "6/7", "14/0", "14/2", "6/8"]],
  eind: ["Eindspel", "De fout viel toen er nog weinig stukken waren.", ["5/3", "5/4", "16/0", "11/2", "16/3", "16/2"]],
  opening: ["Opening", "De fout viel in de eerste twaalf zetten.", []],
  plan: ["Rustige stellingen", "De beste zet was een rustige zet, en die vond je niet.", ["15/5", "15/0", "15/1", "15/2", "15/3"]],
};
const zwakCache = new Map();
/* Waar hoort deze fout bij? Alleen op het bord nagerekend, dus zonder Stockfish. */
function zwakSoort(s, gespeeld, beste, fase) {
  const na = Schaak.doe(s, gespeeld), nb = Schaak.doe(s, beste), matNa = (t) => Schaak.schaak(t) && !Schaak.zetten(t).length;
  if (matNa(nb)) return "matmis"; if (Schaak.zetten(na).some((z) => matNa(Schaak.doe(na, z)))) return "mattegen";
  if (Uitleg.kanWinnen(na) >= 250 && Uitleg.kanWinnen(nb) < 250) return "weggeven";
  const t = Uitleg.redenen(s, beste, { opening: false }).join(" ");
  if (/niet gedekt/.test(t) || (beste.slag && Uitleg.ruil(s, beste.naar) >= 250)) return "los"; if (/valt tegelijk/.test(t)) return "vork"; if (/ vast \(/.test(t)) return "penning"; if (/maakt de weg vrij/.test(t)) return "aftrek";
  return fase === "eind" ? "eind" : fase === "opening" ? "opening" : beste.slag || Schaak.schaak(nb) ? "combi" : "plan";
}
/* Per soort: hoe vaak, en hoeveel winstkans het samen kostte. De zwaarste eerst. */
function zwakkePunten(ps) {
  const m = {}; for (const p of ps) if (p.f?.length) {
    const id = `${p.i}/${p.f.length}`; if (!zwakCache.has(id)) { const zs = p.z.split(" "), op = new Map(p.f.map((f) => [f[0], f])), uit = []; let s = Schaak.begin(); for (let i = 0; i < zs.length; i++) { const z = Schaak.vind(s, zs[i]), f = op.get(i); if (!z) break; if (f) { const b = Schaak.vind(s, f[1]); if (b) uit.push([zwakSoort(s, z, b, f[3]), f[2]]); } s = Schaak.doe(s, z); } zwakCache.set(id, uit); }
    for (const [k, v] of zwakCache.get(id)) { (m[k] = m[k] || { k, n: 0, som: 0 }).n++; m[k].som += v; }
  }
  return Object.values(m).sort((a, b) => b.som - a.som);
}
/* Levels die bij een zwak punt horen: eerst wat nog geen drie sterren heeft. */
function zwakLevels(k, hoeveel = 3) {
  const alle = ZWAK[k][2].map((sl) => { const w = WERELDEN.findIndex((x) => x.levels.some((l) => l.sleutel === sl)), i = WERELDEN[w].levels.findIndex((l) => l.sleutel === sl); return { w, i, n: levelSter(w, i), naam: WERELDEN[w].levels[i].naam }; });
  return [...alle.filter((x) => x.n < 3), ...alle.filter((x) => x.n >= 3)].slice(0, hoeveel);
}
const zwakOpen = (sl) => Object.values(ZWAK).some((z) => z[2].includes(sl));
function zwakBlok(ps) {
  const rij = zwakkePunten(ps).filter((x) => x.n >= 2).slice(0, 4); if (!rij.length) return "";
  return `<h2>Jouw zwakke punten</h2><p>De fouten die je samen het meeste kostten, met levels om ze te oefenen.</p><ol class="varianten zwak">${rij.map(({ k, n }) => `<li><div><h3>${ZWAK[k][0]}</h3> <span class="zetten">${n}×</span><p>${ZWAK[k][1]}</p></div><div class="knoppen">${k === "opening" ? '<a class="knop" href="#/openingen">Openingen oefenen</a><a class="knop" href="#/straf">Straf de fout</a>' : zwakLevels(k).map((l) => `<a class="knop" href="#/pad/${l.w}/${l.i}">${l.naam}${l.n ? ` ${sterren(l.n)}` : ""}</a>`).join("")}</div></li>`).join("")}</ol>`;
}
