/* Schermen en training. */
const $ = (s, el = document) => el.querySelector(s);
const scherm = $("#scherm"), T = (paar) => paar ? paar[Opslag.kind ? 1 : 0] : "", nl = Schaak.nl;
const DAME = { w: "Wit", b: "Zwart" };
/* Zetten van een variant, tot waar deze speler wil oefenen. Altijd minstens twee eigen zetten na het begin van de opening. */
const eigenaar = new Map(OPENINGEN.flatMap((o) => o.lijnen.map((l) => [l, o])));
const DIEPTES = [4, 6, 8, 10, 0];
function zettenVan(l) {
  const o = eigenaar.get(l), alle = Opslag.kind ? l.zetten.slice(0, l.kindEinde) : l.zetten, diep = Opslag.speler.diep; if (!diep) return alle;
  return alle.slice(0, Math.max(o.kant === "w" ? diep * 2 - 1 : diep * 2, beginStand(o) + 4));
}
/* Varianten die door het inkorten hetzelfde worden, tellen als een. */
function lijnen(o) {
  const gezien = new Set();
  return o.lijnen.filter((l) => l.kind || !Opslag.kind).filter((l) => { const k = zettenVan(l).map((z) => z.san).join(" "); return !gezien.has(k) && gezien.add(k); });
}
const eigenZet = (o, i) => (i % 2 === 0) === (o.kant === "w");
const kaartId = (o, z) => `${o.id}|${z.voor}`;
/* Sterren gelden voor de diepte waarop je oefende; een diepere versie telt ook voor een kortere. */
const lijnId = (o, l) => `${o.id}/${l.id}${zettenVan(l).length < (Opslag.kind ? l.kindEinde : l.zetten.length) ? `@${Opslag.speler.diep}` : ""}`;
const lijnSter = (o, l) => Math.max(Opslag.sterren(lijnId(o, l)), Opslag.sterren(`${o.id}/${l.id}`), ...DIEPTES.filter((d) => d > Opslag.speler.diep && Opslag.speler.diep).map((d) => Opslag.sterren(`${o.id}/${l.id}@${d}`)));
/* Alle varianten door elkaar: elke variant twee keer foutloos geeft drie sterren en de badge van de opening. */
const MIXKEER = 2;
const mixId = (o) => `${o.id}/mix${lijnen(o).some((l) => lijnId(o, l).includes("@")) ? `@${Opslag.speler.diep}` : ""}`;
const mixSter = (o) => Math.max(Opslag.sterren(mixId(o)), Opslag.sterren(`${o.id}/mix`), ...DIEPTES.filter((d) => Opslag.speler.diep && d > Opslag.speler.diep).map((d) => Opslag.sterren(`${o.id}/mix@${d}`)));
const onderDeKnie = (o) => ["", ...DIEPTES.filter(Boolean).map((d) => `@${d}`)].some((d) => Opslag.sterren(`${o.id}/mix${d}`) >= 3);
function mixStand(o) {
  const tel = Opslag.mixTel(mixId(o)), ls = lijnen(o), keer = (l) => Math.min(MIXKEER, tel[lijnId(o, l)] || 0);
  return { tel, keer, goed: ls.reduce((n, l) => n + keer(l), 0), totaal: ls.length * MIXKEER, nieuw: ls.filter((l) => lijnSter(o, l) < 1) };
}
const aantal = (n) => `${n} ${n === 1 ? "variant" : "varianten"}`;
const sterren = (n) => `<span class="sterren" role="img" aria-label="${n} van 3 sterren">${[1, 2, 3].map((i) => `<i class="${i <= n ? "aan" : ""}">★</i>`).join("")}</span>`;
const nummer = (i) => `${Math.floor(i / 2) + 1}${i % 2 ? "…" : "."}`;
const naarStand = (zs, n) => { let s = Schaak.begin(); for (let i = 0; i < n; i++) s = Schaak.doe(s, Schaak.vind(s, zs[i].san)); return s; };

const Geluid = (() => {
  let ac; const toon = (f, t, duur, vorm = "sine", hard = .12) => { const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t; o.type = vorm; o.frequency.value = f; g.gain.setValueAtTime(hard, n); g.gain.exponentialRampToValueAtTime(.001, n + duur); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + duur); };
  return (soort) => { if (!Opslag.geluid) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume();
    if (soort === "zet") { toon(190, 0, .07, "triangle", .25); } else if (soort === "fout") toon(150, 0, .18, "triangle", .2); else [523, 659, 784].forEach((f, i) => toon(f, i * .1, .3)); } catch {} };
})();

/* Kaarten die nog bestaan in de huidige modus, met hun plek in een variant. */
function teHerhalen() {
  const aan = new Set(Opslag.aanDeBeurt()), uit = [];
  for (const o of OPENINGEN) for (const l of lijnen(o)) zettenVan(l).forEach((z, i) => { const k = kaartId(o, z); if (eigenZet(o, i) && aan.delete(k)) uit.push({ o, l, i }); });
  return uit;
}
/* Dagdoel: twintig kaarten per dag, ook als er veel meer klaarstaan. */
const DAGDOEL = 20;
const vandaagNog = () => Math.min(teHerhalen().length, Math.max(0, DAGDOEL - Opslag.herhaald));
/* Eerst wat laatst fout ging, daarna wat je het vaakst tegenkomt. Er zit wat toeval in, zodat niet steeds dezelfde kaarten komen. */
function kiesHerhalingen(n) {
  const kans = new Map(), gewicht = ({ o, l }) => { if (!kans.has(o)) kans.set(o, variantKans(o).per); return Math.max(.02, kans.get(o).get(l)?.p || 0); };
  return teHerhalen().map((c) => { const k = Opslag.kaart(kaartId(c.o, zettenVan(c.l)[c.i])); return { c, w: (k?.b === 0 ? 10 : 0) + Math.random() ** (1 / gewicht(c)) }; }).sort((a, b) => b.w - a.w).slice(0, n).map((x) => x.c).sort(() => Math.random() - .5);
}
function kop() {
  $("#thema").setAttribute("aria-label", Thema.zet() ? "Lichte weergave aanzetten" : "Donkere weergave aanzetten"); document.documentElement.dataset.modus = Opslag.kind ? "kind" : "volw"; document.documentElement.dataset.bord = Opslag.pad.bord || "hout";
  $("#speler").innerHTML = `${figuur(Opslag.speler)}<span>${veilig(Opslag.speler.naam)}</span>`; $("#speler").setAttribute("aria-label", `Speler: ${Opslag.speler.naam}. Wissel van speler`);
  $("#geluid").setAttribute("aria-pressed", Opslag.geluid); $("#geluid").setAttribute("aria-label", Opslag.geluid ? "Geluid staat aan" : "Geluid staat uit");
  const n = vandaagNog(); $("#herhaal").hidden = !n; $("#herhaal b").textContent = n;
}

const BRON = `Schaakstukken: Colin M.L. Burnett, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.nl">CC BY-SA 3.0</a>. Schaakcomputer: <a href="https://github.com/nmrugg/stockfish.js">Stockfish.js 19</a>, <a href="motor/LICENTIE-GPLv3.txt">GPLv3</a>. Kansen van tegenstanders berekend met <a href="https://maiachess.com">Maia-3</a> van CSSLab, Universiteit van Toronto.`;
const ELOSCHUIF = `<label for="elo">Rating van je tegenstander <output id="elogetal" for="elo"></output></label><input type="range" id="elo" min="600" max="2600" step="100">`;
/* Zet de schuif op de rating van deze speler. na = wat er bij een andere rating opnieuw getoond moet worden. */
function eloSchuif(na) {
  const zet = () => { const elo = tegenElo(); $("#elo").value = elo; $("#elogetal").textContent = elo; $("#elo").setAttribute("aria-valuetext", `Rating ${elo}`); na(elo); }; zet();
  $("#elo").oninput = (e) => { Opslag.bewaarSpeler({ ...Opslag.speler, tegen: +e.target.value }); zet(); };
}
function thuis() {
  const groep = (kant, titel) => `<h2>${titel}</h2><div class="rooster">${OPENINGEN.filter((o) => o.kant === kant).map((o) => {
    const ls = lijnen(o), klaar = ls.filter((l) => lijnSter(o, l) >= 2).length;
    return `<a class="kaart" href="#/${o.id}">${Bord.mini(naarStand(ls[0].zetten, beginStand(o)), kant === "b")}<div><h3>${o.naam}</h3><p class="zetten">${o.zetten}</p><p>${T(o.kort)}</p>
      <div class="balk" role="img" aria-label="${klaar} van ${ls.length} varianten gekend"><i style="width:${klaar / ls.length * 100}%"></i></div><small>${klaar} van ${ls.length} varianten gekend${mixSter(o) >= 3 ? ` · onder de knie ${sterren(3)}` : ""}</small></div></a>`;
  }).join("")}</div>`;
  scherm.innerHTML = `${tabs("openingen")}<h1>${Opslag.kind ? "Welke opening gaan we leren?" : "Kies een opening"}</h1>    <div class="diep"><span id="dieplabel">Openingen oefenen tot en met zet</span><div class="modus" role="group" aria-labelledby="dieplabel">${DIEPTES.map((d) => `<button data-diep="${d}" aria-pressed="${d === (Opslag.speler.diep || 0)}">${d || "Alles"}</button>`).join("")}</div>${Opslag.speler.diep ? "<small>Een opening die pas later begint, gaat iets verder.</small>" : ""}</div>
    <section class="tegen">${ELOSCHUIF}</section>
    ${eigenRij()}
    <div class="mixrij"><div><h3>Wat is je plan?</h3><p>De openingszetten zijn op. Kies uit drie plannen hoe je verder speelt.</p></div><a class="knop" href="#/plan">Oefenen</a></div>
    <div class="mixrij"><div><h3>Straf de fout</h3><p>Tien fouten die spelers van <span id="strafelo"></span> vaak maken in jouw openingen. Zoek steeds het beste antwoord.</p></div><a class="knop" href="#/straf">Oefenen</a></div>
    <div class="mixrij"><div><h3>Oefenpartij</h3><p>Een hele partij vanuit een van jouw openingen, tegen iemand die speelt en zich vergist als een mens.</p></div><a class="knop" href="#/partij">Spelen</a></div>
    ${teHerhalen().length ? `<div class="mixrij"><div><h3>Herhalen</h3><p>Vandaag ${Math.min(Opslag.herhaald, DAGDOEL)} van ${DAGDOEL} kaarten gedaan. Er staan er ${teHerhalen().length} klaar; je hoeft ze niet in één keer te doen.</p></div><a class="knop" href="#/herhaal">${vandaagNog() ? "Herhalen" : "Extra ronde"}</a></div>` : ""}${groep("w", "Jij speelt wit")}${groep("b", "Jij speelt zwart")}
    <p class="voet">${Sync.aan ? "Je voortgang staat op je apparaten en in je eigen GitHub-account." : "Je voortgang staat op dit apparaat."} <button class="link" id="wis">Voortgang van ${veilig(Opslag.speler.naam)} wissen</button><br>${BRON}</p>`;
  eloSchuif((elo) => { $("#strafelo").textContent = elo; });
  $("#wis").onclick = () => { if (confirm(`Alle sterren, badges en herhalingen van ${Opslag.speler.naam} wissen${Sync.aan ? ", ook op je andere apparaten" : ""}? Dit kan niet terug.`)) { Opslag.wis(); toon(); } };
  for (const b of document.querySelectorAll("[data-diep]")) b.onclick = () => { Opslag.bewaarSpeler({ ...Opslag.speler, diep: +b.dataset.diep }); const y = scrollY; kop(); thuis(); scrollTo(0, y); $(`[data-diep="${b.dataset.diep}"]`).focus({ preventScroll: true }); };
}
/* De stelling die bij de naam van de opening hoort: het aantal halve zetten in o.zetten. */
const beginStand = (o) => o.zetten.split(/\s+/).length;

/* ---------- Maia: wat spelen tegenstanders van een bepaalde rating? ---------- */
const tegenElo = () => Opslag.speler.tegen || (Opslag.kind ? 1000 : 1500);
const alsPerc = (p) => p < .01 ? "minder dan 1%" : `${Math.round(p * 100)}%`;
const kansCache = new Map();
/* Alle bekende zetten in een stelling met hun kans op deze rating, de vaakste eerst. goed en cp: het beste antwoord op een zet die niet in de app zit. */
function kansen(k, elo = tegenElo()) {
  const id = `${elo}|${k}`; if (kansCache.has(id)) return kansCache.get(id);
  const R = MAIA.ratings, x = Math.max(0, Math.min(R.length - 1, (elo - R[0]) / (R[1] - R[0]))), a = Math.floor(x), b = Math.min(a + 1, R.length - 1), lees = (t, n) => parseInt(t.substr(n * 2, 2), 36) / 1000;
  const uit = (MAIA.zetten[k] || "").split(" ").filter(Boolean).map((r) => { const [san, t, goed, cp] = r.split(":"); return { san, p: lees(t, a) + (lees(t, b) - lees(t, a)) * (x - a), goed, cp: +cp }; }).sort((m, n) => n.p - m.p);
  kansCache.set(id, uit); return uit;
}
const kansZet = (z) => kansen(z.voor).find((m) => m.san === z.san)?.p || 0;
/* Waar de varianten van een opening uit elkaar gaan; vanaf daar tellen de kansen. */
function splitsing(o) { let n = 0; while (o.lijnen.every((l) => l.zetten[n] && l.zetten[n].san === o.lijnen[0].zetten[n].san)) n++; return n; }
/* Kans dat een variant op het bord komt: tot de zet waarop hij van alle andere verschilt. */
function variantKans(o) {
  const ls = lijnen(o), uit = new Map();
  for (const l of ls) {
    const zs = zettenVan(l); let p = 1, groep = ls, i = splitsing(o);
    for (; i < zs.length && groep.length > 1; i++) { if (!eigenZet(o, i)) p *= kansZet(zs[i]); groep = groep.filter((x) => zettenVan(x)[i]?.san === zs[i].san); }
    uit.set(l, { p, pad: `${zs.slice(0, i).map((z) => z.san).join(" ")} ` });
  }
  const alle = [...uit.values()];
  return { per: uit, samen: alle.filter((a) => !alle.some((b) => b !== a && b.pad.startsWith(a.pad))).reduce((t, a) => t + a.p, 0) };
}
/* Veelgespeelde zetten waar deze opening nog geen variant voor heeft. */
function ontbreekt(o) {
  const boek = new Map(), begin = splitsing(o);
  for (const l of o.lijnen) { let p = 1; l.zetten.forEach((z, i) => { if (eigenZet(o, i)) return; if (i >= begin) { const b = boek.get(z.voor) || { p, zs: l.zetten.slice(0, i), sans: new Set() }; b.sans.add(z.san); boek.set(z.voor, b); p *= kansZet(z); } }); }
  const uit = [];
  for (const [k, b] of boek) for (const m of kansen(k)) if (!b.sans.has(m.san) && b.p * m.p >= .02) uit.push({ ...m, k, zs: b.zs, p: b.p * m.p });
  return uit.sort((a, b) => b.p - a.p).slice(0, 5);
}
const reeks = (sans) => sans.map((s, i) => (i % 2 ? "" : `${i / 2 + 1}.`) + nl(s)).join(" ");
/* Dezelfde stand kan ook in een andere opening van de app voorkomen. */
const elders = (o, m) => { const s = Schaak.lees(m.k), na = Schaak.sleutel(Schaak.doe(s, Schaak.vind(s, m.san))); return OPENINGEN.find((x) => x !== o && x.kant === o.kant && x.lijnen.some((l) => l.zetten.some((z) => z.voor === na))); };
function toonKansen(o) {
  const elo = tegenElo(), v = variantKans(o), mist = ontbreekt(o), begin = splitsing(o), pad = reeks(o.lijnen[0].zetten.slice(0, begin).map((z) => z.san));
  for (const [l, { p }] of v.per) $(`[data-kans="${l.id}"]`).textContent = alsPerc(p);
  $("#kanselo").textContent = elo; $("#dekking").textContent = `Na ${pad} komt ${alsPerc(v.samen)} van de partijen uit bij een van deze varianten.`;
  const fs = straffen([o]); $("#strafrij").hidden = !fs.length; $("#straftekst").textContent = `Zoek het beste antwoord op ${fs.length === 1 ? "een fout" : `${fs.length} fouten`} die spelers van ${elo} hier vaak maken. ${strafStand(fs)}.`;
  $("#mist").innerHTML = mist.length ? `<h2>Vaak gespeeld, nog zonder variant</h2><ul class="mist">${mist.map((m) => { const e = elders(o, m), s = nl(m.san); return `<li><div><strong>${reeks([...m.zs.map((z) => z.san), m.san])}</strong><p>${e ? `Dit staat bij <a href="#/${e.id}">${e.naam}</a>.` : m.goed ? `Goed antwoord op ${s}: <b>${nl(m.goed)}</b>. ${standTekst({ cp: m.cp }, o.kant === "b")}.` : ""}</p></div><span class="kans">${alsPerc(m.p)}</span></li>`; }).join("")}</ul>` : "";
}
/* Bij een zet van de tegenstander: hoe gewoon is die op deze rating? */
function kansRegel(z) {
  const p = kansZet(z), ook = kansen(z.voor).filter((m) => m.san !== z.san && m.p >= .1).slice(0, 2);
  return `<p class="kansregel">Op ${tegenElo()} speelt ${alsPerc(p)} dit.${ook.length ? ` Ook vaak: ${ook.map((m) => `${nl(m.san)} (${alsPerc(m.p)})`).join(" en ")}.` : ""}</p>`;
}

/* ---------- Straf de fout: veelgemaakte fouten van tegenstanders, met een duidelijk antwoord (js/straf.js) ---------- */
const strafId = (f) => `${f.k}|${f.san}`;
/* Fouten in de stellingen die deze speler oefent en die op de gekozen rating minstens 3% van de spelers maakt. */
function straffen(os) {
  const uit = new Map();
  for (const o of os) for (const l of lijnen(o)) zettenVan(l).forEach((z, i) => {
    if (eigenZet(o, i)) return;
    for (const [san, goed, cp] of STRAF[z.voor] || []) { const f = { o, l, i, k: z.voor, san, goed, cp, p: kansZet({ voor: z.voor, san }) }; if (f.p >= .03 && !uit.has(strafId(f))) uit.set(strafId(f), f); }
  });
  return [...uit.values()];
}
const strafKlaar = () => (Opslag.pad.straf = Opslag.pad.straf || {});
const strafOpeningen = () => { const g = OPENINGEN.filter((o) => lijnen(o).some((l) => lijnSter(o, l) >= 1)); return g.length ? g : OPENINGEN; };
const strafStand = (fs) => `${fs.filter((f) => strafKlaar()[strafId(f)]).length} van ${fs.length} gestraft`;
/* Stockfish telt mat in n als 10000 - n. */
const alsStand = (cp) => ({ cp, mat: Math.abs(cp) > 9000 && Math.abs(cp) < 10000 ? Math.sign(cp) * (10000 - Math.abs(cp)) : 0 });
/* Wat de speler met kleur ik tussen twee standen gewonnen heeft, in woorden. Leeg als er niets gewonnen is. */
function gewonnen(voor, na, ik) {
  const tel = (s, t) => s.bord.reduce((n, p) => n + (p && t.includes(p.toLowerCase()) ? (Schaak.kleur(p) === ik ? 1 : -1) : 0), 0), plus = [], min = []; let punten = 0;
  for (const [t, een, meer, w] of [["q", "de dame", "dames", 9], ["r", "een toren", "torens", 5], ["nb", "een stuk", "stukken", 3], ["p", "een pion", "pionnen", 1]]) {
    const n = tel(na, t) - tel(voor, t), a = Math.abs(n); punten += n * w; if (n) (n > 0 ? plus : min).push(a === 1 ? een : `${["", "", "twee", "drie", "vier"][a] || a} ${meer}`);
  }
  const som = (r) => r.length > 1 ? `${r.slice(0, -1).join(", ")} en ${r.at(-1)}` : r[0];
  return punten > 0 ? `Je wint ${som(plus)}${min.length ? ` voor ${som(min)}` : ""}.` : "";
}
/* Na het goede antwoord: zelf doorklikken tot je ziet wat de fout kost. Komt terug als de speler verder gaat. */
function strafVervolg(bord, balk, f, zet, [, pv, evs, aantalZetten], uitslag, laatste) {
  const zwart = f.o.kant === "b", ik = zwart ? "b" : "w", wie = DAME[zwart ? "w" : "b"], voor = Schaak.lees(f.k), ev = evs.split(" ").map(Number);
  const zetten = [zet], standen = [bord.stelling]; let n = 0;
  for (const u of pv.split(" ").slice(0, +aantalZetten)) { const s = standen.at(-1), z = Schaak.zetten(s).find((m) => Schaak.veld(m.van) + Schaak.veld(m.naar) + (m.prom || "") === u); if (!z) break; zetten.push(z); standen.push(Schaak.doe(s, z)); }
  const eind = standen.length - 1, begin = $("#zettenlijst").textContent, stelVoor = Schaak.doe(voor, Schaak.vind(voor, f.san)), namen = zetten.map((z, i) => Schaak.schrijf(i ? standen[i - 1] : stelVoor, z));
  $("#acties").innerHTML = `${eind ? '<button class="knop hoofd" id="door">Kijk verder</button><button class="knop" id="terugzet" disabled>Zet terug</button>' : ""}<button class="knop" id="verder">${laatste ? "Klaar" : "Volgende fout"}</button>`;
  const toonStap = () => {
    const s = standen[n], af = n === eind, wit0 = f.i + 1; balk(n ? alsStand(ev[n - 1]) : alsStand(f.cp), zwart);
    $("#zettenlijst").textContent = `${begin} ${namen.slice(0, n + 1).map((x, i) => ((wit0 + i) % 2 ? "" : `${(wit0 + i) / 2 + 1}.`) + nl(x)).join(" ")}`;
    let tekst = uitslag;
    if (n) {
      const z = zetten[n], van = standen[n - 1], jij = van.beurt === ik, reden = Uitleg.zin(van, z, { lijn: zetten.slice(n + 1), vorige: { slag: zetten[n - 1].slag, naar: zetten[n - 1].naar }, opening: true }, jij);
      tekst = blok(jij ? "jij" : "", `${jij ? "Jij speelt" : `${wie} speelt`} ${nl(namen[n])}`, reden);
      if (af) { const mat = Schaak.schaak(s) && !Schaak.zetten(s).length, w = gewonnen(voor, s, ik); tekst += blok("goed", mat ? "Schaakmat" : w ? "Hier zie je de winst" : "Hier zie je het verschil", mat ? `Daarom was ${nl(f.san)} een fout.` : `${w || "Er is geen stuk gewonnen, maar jouw stukken staan beter."} ${standTekst(alsStand(ev[n - 1]), zwart)}.`); }
    }
    $("#verhaal").innerHTML = tekst;
    if (!eind) return; $("#terugzet").disabled = !n; $("#door").disabled = af; $("#door").textContent = n ? "Volgende zet" : "Kijk verder"; $("#door").classList.toggle("hoofd", !af); $("#verder").classList.toggle("hoofd", af);
  };
  toonStap(); if (!eind) $("#verder").classList.add("hoofd");
  return new Promise((ok) => {
    $("#verder").onclick = ok; ($("#door") || $("#verder")).focus({ preventScroll: true }); if (!eind) return;
    $("#door").onclick = () => { if (n >= eind) return; bord.speel(zetten[++n]); Geluid("zet"); toonStap(); if (n === eind) $("#verder").focus({ preventScroll: true }); };
    $("#terugzet").onclick = () => { if (!n) return; n--; bord.zetStelling(standen[n], { laatste: [zetten[n].van, zetten[n].naar] }); toonStap(); if (!n) $("#door").focus({ preventScroll: true }); };
  });
}
async function strafDeFout(o) {
  const alle = straffen(o ? [o] : strafOpeningen()), klaar = strafKlaar(), terug = o ? `#/${o.id}` : "#/openingen", voor = alleSterren();
  if (!alle.length) { location.replace(terug); return; }
  /* Eerst wat je nog niet gestraft hebt; daarbinnen loten naar hoe vaak de fout voorkomt. */
  const rij = alle.map((f) => ({ f, lot: (klaar[strafId(f)] ? 0 : 1) + Math.random() ** (1 / (f.p * 10)) })).sort((a, b) => b.lot - a.lot).slice(0, 10).map((x) => x.f);
  tafel(o || { naam: "Alle openingen" }, "Straf de fout", terug); let opZet = () => {}, inEens = 0;
  const bord = Bord.maak($("#bord"), (z) => opZet(z)), balk = evalBalk();
  for (const [n, f] of rij.entries()) {
    const zwart = f.o.kant === "b", zs = zettenVan(f.l), wie = DAME[zwart ? "w" : "b"], vorige = Schaak.vind(naarStand(zs, f.i), f.san);
    $("#titel").textContent = o ? "Straf de fout" : f.o.naam; $("#balk i").style.width = `${n / rij.length * 100}%`; $("#acties").innerHTML = ""; $("#verhaal").innerHTML = "";
    $("#zettenlijst").textContent = reeks([...zs.slice(0, f.i).map((z) => z.san), f.san]);
    bord.zetStelling(naarStand(zs, f.i), { zwart }); balk(evalVan(f.o, f.l, f.i), zwart); await wacht(700);
    bord.speel(vorige); Geluid("zet"); balk(alsStand(f.cp), zwart); const s = bord.stelling, beste = Schaak.vind(s, f.goed[0].split(":")[0]);
    const intro = blok("", `${wie} speelt ${nl(f.san)}`, "Dat is een fout."); let schoon = true, hulp = 0;
    $("#verhaal").innerHTML = intro + blok("jij", "Straf de fout", "Welke zet is nu het sterkst?"); $("#acties").innerHTML = '<button class="knop" id="hint">Hint</button>';
    const help = () => { schoon = false; if (!hulp++) { bord.hint(beste.van); $("#hint").textContent = "Laat de zet zien"; } else { bord.pijl(beste.van, beste.naar); $("#hint")?.remove(); } }; $("#hint").onclick = help;
    const [zet, raak] = await new Promise((ok) => {
      opZet = (z) => {
        const san = Schaak.schrijf(s, z), raak = f.goed.map((g) => g.split(":")).find(([g]) => g === san); if (raak) return ok([z, raak]);
        const k = Denk.kosten(s, z), waarom = k.mat ? `Dan dreigt mat met ${nl(k.antwoord)}.` : k.verlies >= 200 ? `${wie} speelt dan ${nl(k.antwoord)} en jij verliest materiaal.` : "Die zet laat de kans liggen."; schoon = false;
        bord.terug(); Geluid("fout"); $("#verhaal").innerHTML = intro + blok("fout", `${nl(san)} is niet de sterkste zet`, `${waarom} Kijk wat er na ${nl(f.san)} niet meer klopt.`);
      };
      bord.vrij(true);
    });
    bord.vrij(false); bord.speel(zet); Geluid("zet"); if (schoon) { inEens++; klaar[strafId(f)] = 1; Opslag.bewaar(); }
    const mat = Math.abs(f.cp) > 9000 && Math.abs(f.cp) < 10000 ? 10000 - Math.abs(f.cp) : 0, uitleg = Uitleg.zin(s, zet, { lijn: Motor.lees(bord.stelling, raak[1]), mat, vorige: { slag: vorige.slag, naar: vorige.naar }, opening: true });
    const uitslag = blok("goed", `Goed gestraft: ${nl(Schaak.schrijf(s, zet))}`, `${uitleg} ${mat ? "" : `${standTekst({ cp: f.cp }, zwart)}.`}`.trim()).replace(/<\/div>$/, `<p class="kansregel">Op ${tegenElo()} maakt ${alsPerc(f.p)} deze fout.</p></div>`);
    await strafVervolg(bord, balk, f, zet, raak, uitslag, n === rij.length - 1);
  }
  Geluid("klaar"); $("#titel").textContent = "Straf de fout"; $("#balk i").style.width = "100%"; $("#zettenlijst").textContent = "";
  $("#verhaal").innerHTML = blok("klaar", `${inEens} van ${rij.length} in één keer gestraft`, `Op rating ${tegenElo()} heb je er nu ${strafStand(alle)}.`) + beloon(voor);
  $("#acties").innerHTML = `<button class="knop hoofd" id="weer">Nog een ronde</button><a class="knop" href="${terug}">Klaar</a>`; $("#weer").onclick = toon;
}

function opening(o) {
  const ls = lijnen(o), m = mixStand(o), geleerd = ls.length - m.nieuw.length;
  scherm.innerHTML = `<a class="terug" href="#/openingen">‹ Alle openingen</a><div class="opening"><div>${Bord.mini(naarStand(ls[0].zetten, beginStand(o)), o.kant === "b")}
    <h2>${Opslag.kind ? "Zo speel je het" : "De ideeën"}</h2><ul class="plan">${T(o.plan).map((p) => `<li>${p}</li>`).join("")}</ul></div>
    <div><h1>${o.naam}</h1><p class="zetten">${o.zetten}</p><p class="kort">${T(o.kort)}</p>
    ${ls.length > 1 ? `<div class="mixvak"><div class="mixrij"><div><h3>Varianten door elkaar</h3>${sterren(mixSter(o))}<p>${m.goed ? `${m.goed} van ${m.totaal} goed. ` : mixSter(o) >= 3 ? "Je hebt deze opening onder de knie. " : "Doe elke variant twee keer foutloos, dan heb je deze opening onder de knie. Dat mag in kleine rondes. "}${m.nieuw.length ? `Je moet nog ${aantal(m.nieuw.length)} leren.` : ""}</p></div>${geleerd > 1 ? `<a class="knop ${m.nieuw.length || mixSter(o) >= 3 ? "" : "hoofd"}" id="mixstart" href="#/${o.id}/mix">Oefenen</a>` : ""}</div>${geleerd > 2 ? mixKiesLijst(o, m) : ""}</div>` : ""}
    <section class="tegen">${ELOSCHUIF}<p id="dekking"></p></section>
    <div class="mixrij"><div><h3>Meest gespeeld</h3><p>Je tegenstander speelt wat je op <span id="kanselo"></span> het vaakst tegenkomt, de gewoonste zetten eerst.</p></div><a class="knop" href="#/${o.id}/kans">Oefenen</a></div>
    <div class="mixrij" id="strafrij"><div><h3>Straf de fout</h3><p id="straftekst"></p></div><a class="knop" href="#/${o.id}/straf">Oefenen</a></div>
    ${planVragen([o]).length ? `<div class="mixrij"><div><h3>Wat is je plan?</h3><p>Je kent de zetten, en dan? Kies hoe je verder speelt. ${planStand(planVragen([o]))}.</p></div><a class="knop" href="#/${o.id}/plan">Oefenen</a></div>` : ""}
    <div class="mixrij"><div><h3>Oefenpartij</h3><p>Speel deze opening in een hele partij, tegen iemand met de rating van de schuif.</p></div><a class="knop" href="#/${o.id}/partij">Spelen</a></div>
    <h2>Varianten</h2><ol class="varianten">${ls.map((l) => { const n = lijnSter(o, l); return `<li><div><h3>${l.naam}</h3>${sterren(n)}<p>${T(l.intro)}</p><p class="kansregel">Kans: <span data-kans="${l.id}"></span></p></div>
      <div class="knoppen"><a class="knop ${n ? "" : "hoofd"}" href="#/${o.id}/${l.id}/leer" aria-label="Leren: ${l.naam}">Leren</a><a class="knop ${n ? "hoofd" : ""}" href="#/${o.id}/${l.id}/oefen" aria-label="Oefenen: ${l.naam}">Oefenen</a></div></li>`; }).join("")}</ol><div id="mist"></div><p class="voet">Kansen geschat door Maia, een schaakprogramma dat leerde van miljoenen partijen van gewone spelers. De rating is die van Lichess.</p></div></div>`;
  eloSchuif(() => toonKansen(o)); mixKiezer(o);
}

/* ---------- Training ---------- */
let ronde = 0; // verhoogt bij elk nieuw scherm, zodat oude timers niets meer doen
const wacht = (ms) => { const r = ronde; return new Promise((ok) => setTimeout(() => r === ronde && ok(), ms)); };

function tafel(o, titel, terug) {
  scherm.innerHTML = `<div class="training"><div class="bordvak"><div class="bordplek"><div id="bord"></div></div></div><section class="paneel"><a class="terug" href="${terug}">‹ ${terug === "#/" ? "Stoppen" : o.naam}</a><h1 id="titel">${titel}</h1>
    <div class="balk" id="balk"><i></i></div><div id="verhaal" aria-live="polite"></div><div class="knoppen" id="acties"></div><p id="zettenlijst" class="zetten"></p></section></div>`;
}
const blok = (soort, kopje, tekst) => `<div class="blok ${soort}"><strong>${kopje}</strong>${tekst ? `<p>${tekst}</p>` : ""}</div>`;
/* Een evaluatie vanuit wit in woorden voor de speler. Het getal is vanuit wit: + is beter voor wit, − beter voor zwart. */
function standTekst(w, zwart) {
  const mat = !!w.mat || Math.abs(w.cp) >= 10000, jij = ((mat ? w.mat || w.cp : w.cp) > 0) !== zwart, pion = Math.abs(Math.round(w.cp / 10) / 10);
  if (mat) return jij ? "Jij zet mat" : "De tegenstander zet mat";
  const cijfer = waardeTekst({ cp: w.cp, mat: 0 });
  return pion < .35 ? `Ongeveer gelijk (${cijfer})` : `${jij ? "Jij staat" : "De tegenstander staat"} ${pion < 1 ? "iets" : pion < 2.5 ? "duidelijk" : "veel"} beter (${cijfer})`;
}
/* Evaluatiebalk naast het bord. toon({ cp, mat }, zwart) rekent vanuit wit; zwart = zwart staat onderaan. */
function evalBalk() {
  $(".bordvak").classList.add("met-eval"); $(".bordvak").insertAdjacentHTML("afterbegin", '<div id="eval" role="img"><i></i><b></b></div>'); $("#zettenlijst").insertAdjacentHTML("beforebegin", '<p id="evaltekst"></p>');
  const el = $("#eval"), tekst = $("#evaltekst");
  return (w, zwart) => {
    const mat = !!w.mat || Math.abs(w.cp) >= 10000, plus = mat ? (w.mat || w.cp) > 0 : w.cp >= 0, pion = Math.abs(Math.round(w.cp / 10) / 10), cijfer = mat ? "mat" : pion >= 10 ? String(Math.round(pion)) : metKomma(pion);
    const deel = mat ? (plus ? 100 : 0) : Math.max(5, Math.min(95, 50 + 50 * Motor.kans({ cp: w.cp, mat: 0 })));
    el.classList.toggle("zwart", zwart); $("i", el).style.height = `${deel}%`; $("b", el).textContent = cijfer; $("b", el).className = plus ? "w" : "b";
    tekst.textContent = standTekst(w, zwart);
    el.setAttribute("aria-label", `Evaluatie: ${tekst.textContent}`);
  };
}
const evalVan = (o, l, n) => ({ cp: EVALUATIES[`${o.id}/${l.id}`][n] });
const lijst = (zs, n) => { $("#zettenlijst").textContent = zs.slice(0, n).map((z, i) => (i % 2 ? "" : `${i / 2 + 1}.`) + nl(z.san)).join(" "); $("#balk i").style.width = `${n / zs.length * 100}%`; };

function waaromFout(o, s, z, goed) {
  const san = Schaak.schrijf(s, z), bekend = o.fouten[Schaak.sleutel(s) + san];
  if (bekend) return T(bekend);
  const k = Denk.kosten(s, z), g = Denk.kosten(s, Schaak.vind(s, goed.san));
  if (k.mat) return `Na ${nl(san)} dreigt mat met ${nl(k.antwoord)}!`;
  if (k.verlies >= 200 && k.verlies - g.verlies >= 150) return `${nl(san)} kost materiaal. ${DAME[s.beurt === "w" ? "b" : "w"]} speelt dan ${nl(k.antwoord)}.`;
  return Opslag.kind ? `${nl(san)} mag wel, maar er is een betere zet voor deze opening.` : `${nl(san)} hoort niet bij deze variant. Dat maakt het niet per se een slechte zet.`;
}

/* Vraagt een zet en komt pas terug als hij goed is. Geeft true als het zonder fout of hulp lukte. */
function vraag(bord, o, z, vooraf, leer) {
  return new Promise((ok) => {
    const s = bord.stelling, goed = Schaak.vind(s, z.san); let schoon = true, hulp = 0;
    const kopje = leer ? `Speel ${nl(z.san)}` : "Jij bent aan zet";
    $("#verhaal").innerHTML = vooraf + blok("jij", kopje, leer ? T(z.tekst) : Opslag.kind ? "Weet je de goede zet nog?" : "");
    const help = () => { schoon = false; hulp++; if (hulp === 1) { bord.hint(goed.van); $("#hint") && ($("#hint").textContent = "Laat de zet zien"); } else { bord.pijl(goed.van, goed.naar); $("#hint")?.remove(); } };
    const acties = $("#acties"), oud = $("#hint"); oud?.remove();
    if (leer) bord.pijl(goed.van, goed.naar); else { const b = document.createElement("button"); b.className = "knop"; b.id = "hint"; b.textContent = "Hint"; b.onclick = help; acties.prepend(b); }
    vraag.zet = (m) => {
      if (m.van === goed.van && m.naar === goed.naar) { bord.vrij(false); bord.speel(goed); Geluid("zet"); $("#hint")?.remove(); return ok(leer || schoon); }
      bord.terug(); Geluid("fout"); if (leer) { bord.pijl(goed.van, goed.naar); $("#verhaal").innerHTML = vooraf + blok("fout", "Volg de pijl", `Speel ${nl(z.san)}. ${T(z.tekst)}`); return; }
      $("#verhaal").innerHTML = blok("fout", Opslag.kind ? "Bijna! Probeer het nog eens" : "Niet de zet die we zoeken", waaromFout(o, s, m, z)); help();
    };
    bord.vrij(true);
  });
}

async function speelVariant(o, l, modus) {
  const leer = modus === "leer", zs = zettenVan(l), opPad = padLes?.id === `${o.id}/${l.id}` && padLes.hier;
  tafel(opPad ? PAD : o, l.naam, opPad ? "#/pad" : `#/${o.id}`);
  const bord = Bord.maak($("#bord"), (z) => vraag.zet(z)); bord.zetStelling(Schaak.begin(), { zwart: o.kant === "b" });
  const balk = evalBalk(), stand = (n) => { lijst(zs, n); balk(evalVan(o, l, n), o.kant === "b"); }; stand(0);
  let schoon = true, vooraf = leer ? blok("", Opslag.kind ? "Daar gaan we" : "Waar het om gaat", T(l.intro)) : "";
  $("#verhaal").innerHTML = vooraf;
  /* Beginzetten die je bij een andere variant al kent, spelen bij het leren vanzelf. */
  let vanaf = 0;
  if (leer) { while (vanaf < zs.length && (!eigenZet(o, vanaf) || Opslag.kaart(kaartId(o, zs[vanaf]))?.b)) vanaf++; if (zs.slice(vanaf).filter((_, i) => eigenZet(o, vanaf + i)).length === 0) vanaf = 0; if (vanaf < 2) vanaf = 0; }
  await wacht(500);
  for (let i = 0; i < zs.length; i++) {
    const z = zs[i], wie = DAME[i % 2 ? "b" : "w"];
    if (i < vanaf || !eigenZet(o, i)) {
      if (i >= vanaf) await wacht(i ? 650 : 200);
      bord.speel(Schaak.vind(bord.stelling, z.san)); if (i >= vanaf) Geluid("zet"); stand(i + 1);
      const tekst = blok("", `${wie} speelt ${nl(z.san)}`, T(z.tekst)).replace(/<\/div>$/, `${kansRegel(z)}</div>`);
      if (i < vanaf) { vooraf = blok("", "Dit begin ken je al", "") + tekst; await wacht(260); } else vooraf = (leer ? "" : vooraf) + tekst;
      $("#verhaal").innerHTML = vooraf; if (i >= vanaf) await wacht(250);
    } else {
      const goed = await vraag(bord, o, z, vooraf, leer); stand(i + 1);
      if (!leer) { Opslag.antwoord(kaartId(o, z), goed); schoon = schoon && goed; }
      vooraf = leer ? "" : blok("goed", `${goed ? "Goed" : "Dat is hem"}: ${nl(z.san)}`, T(z.tekst)); if (!leer) $("#verhaal").innerHTML = vooraf;
    }
  }
  await wacht(450);
  Geluid("klaar"); const n = leer ? 1 : schoon ? 3 : 2; Opslag.geefSterren(lijnId(o, l), n); kop();
  $("#verhaal").innerHTML = `<div class="blok klaar">${sterren(n)}<strong>${leer ? "Variant geleerd" : schoon ? (Opslag.kind ? "Alles goed, knap hoor!" : "Foutloos") : "Variant af"}</strong><p>${zs.length < (Opslag.kind ? l.kindEinde : l.zetten.length) ? `Je kent de eerste ${Math.ceil(zs.length / 2)} zetten. Wil je verder? Kies bij de openingen een hoger getal.` : T(l.na)}</p></div>`;
  if (modus === "mix") return mixKlaar(o, l, schoon);
  /* Na de laatste variant houdt het op; hij begint niet weer vooraan. */
  const rest = lijnen(o), volgende = rest[rest.indexOf(l) + 1], open = rest.filter((x) => lijnSter(o, x) < 2).length, einde = !leer && !opPad && !volgende, naarMix = einde && !open && rest.length > 1 && mixSter(o) < 3;
  if (einde) $("#verhaal").insertAdjacentHTML("beforeend", blok("", open ? "Dit was de laatste variant" : "Je hebt alle varianten gehad", open ? `Je hebt er nog ${open} over. Die vind je in de lijst.` : naarMix ? "Doe ze nu door elkaar, dan krijg je deze opening onder de knie." : ""));
  $("#acties").innerHTML = leer ? `<a class="knop hoofd" href="#/${o.id}/${l.id}/oefen">Nu uit het hoofd</a>${opPad ? verderKnop(...opPad).replace(" hoofd", "") : ""}`
    : `${opPad ? verderKnop(...opPad) : !schoon ? "" : volgende ? `<a class="knop hoofd" href="#/${o.id}/${volgende.id}/leer">Volgende variant</a>` : `<a class="knop hoofd" href="#/${o.id}${naarMix ? "/mix" : ""}">${naarMix ? "Door elkaar oefenen" : "Klaar"}</a>`}<button class="knop ${schoon || opPad ? "" : "hoofd"}" id="weer">Nog een keer</button><a class="knop" href="#/${o.id}/${l.id}/speel">Speel verder tegen Stockfish</a>`;
  if (Opslag.speler.start === "pad") $("#acties").innerHTML += '<a class="knop" href="#/pad">Leerpad</a>';
  if ($("#weer")) $("#weer").onclick = toon;
}

/* Door elkaar gaat in rondes met een paar varianten, zelf gekozen of de eerste die nog niet af zijn. */
const MIXGROEP = 4, mixBekend = (o) => lijnen(o).filter((l) => lijnSter(o, l) >= 1);
/* De volgende ronde: eerst wat nog niet twee keer foutloos ging, en altijd minstens twee om te kunnen wisselen. */
function mixVolgende(o, n = MIXGROEP) {
  const m = mixStand(o), bekend = mixBekend(o), open = bekend.filter((l) => m.keer(l) < MIXKEER), rest = bekend.filter((l) => !open.includes(l));
  return open.length ? [...open.slice(0, n), ...rest.slice(0, Math.max(0, 2 - open.length))] : bekend.slice(0, n);
}
function mixGroep(o) {
  const g = Opslag.mixGroep(o.id), bekend = mixBekend(o), zelf = g.v ? bekend.filter((l) => g.v.includes(l.id)) : [], gekozen = zelf.length > 1, ls = gekozen ? zelf : mixVolgende(o), tel = gekozen ? g.tel || {} : {}, keer = (l) => Math.min(MIXKEER, tel[lijnId(o, l)] || 0);
  return { ls, tel, keer, gekozen, goed: ls.reduce((n, l) => n + keer(l), 0), totaal: ls.length * MIXKEER };
}
const mixTekst = (g) => `Deze ronde: ${g.goed} van ${g.totaal} goed`;
function mixKiesLijst(o, m) {
  const bekend = mixBekend(o), ls = mixGroep(o).ls, maten = [2, 4, 6].filter((n) => n < bekend.length);
  return `<details id="mixkies"><summary></summary><div class="modus" role="group" aria-label="Aantal varianten">${maten.map((n) => `<button data-mixn="${n}">${n}</button>`).join("")}<button data-mixn="${bekend.length}">Alles</button></div><p id="mixhulp" aria-live="polite"></p>
    ${bekend.map((l) => `<label><input type="checkbox" value="${l.id}" ${ls.includes(l) ? "checked" : ""}><span>${l.naam}</span><small>${m.keer(l)} van ${MIXKEER} goed</small></label>`).join("")}</details>`;
}
/* Aanvinken wat meedoet, op de pagina van de opening. */
function mixKiezer(o) {
  const vak = $("#mixkies"); if (!vak) return; const bekend = mixBekend(o), start = $("#mixstart"), vinkjes = [...vak.querySelectorAll("input")];
  const toonKeus = () => {
    const g = mixGroep(o), n = vinkjes.filter((v) => v.checked).length; $("summary", vak).textContent = `Kies varianten (${n} van ${bekend.length})`; $("#mixhulp").textContent = n < 2 ? "Kies er minstens twee." : "";
    start.classList.toggle("uit", n < 2); start.setAttribute("aria-disabled", n < 2); start.textContent = n > 1 && g.goed && g.goed < g.totaal ? "Verder" : "Oefenen";
    for (const b of vak.querySelectorAll("[data-mixn]")) b.setAttribute("aria-pressed", +b.dataset.mixn === n);
  };
  const bewaar = () => { const ids = vinkjes.filter((v) => v.checked).map((v) => v.value); if (ids.length > 1) Opslag.zetMixGroep(o.id, ids, mixGroep(o).tel); toonKeus(); };
  for (const v of vinkjes) v.onchange = bewaar;
  for (const b of vak.querySelectorAll("[data-mixn]")) b.onclick = () => { const ids = mixVolgende(o, +b.dataset.mixn).map((l) => l.id); if (+b.dataset.mixn >= bekend.length) for (const v of vinkjes) v.checked = true; else { for (const l of bekend) if (ids.length < +b.dataset.mixn && !ids.includes(l.id)) ids.push(l.id); for (const v of vinkjes) v.checked = ids.includes(v.value); } bewaar(); };
  start.onclick = (e) => { if (start.classList.contains("uit")) { e.preventDefault(); vak.open = true; } }; toonKeus();
}

/* Steeds een variant uit de ronde die nog niet twee keer foutloos ging, liefst niet twee keer dezelfde na elkaar. */
function mix(o) {
  if (!mixBekend(o).length) return opening(o); let g = mixGroep(o);
  if (!g.gekozen || g.goed === g.totaal) { Opslag.zetMixGroep(o.id, g.ls.map((l) => l.id)); g = mixGroep(o); }
  let keus = g.ls.filter((l) => g.keer(l) < MIXKEER);
  if (keus.length > 1) keus = keus.filter((l) => l !== mix.vorige); const laag = Math.min(...keus.map(g.keer)); keus = keus.filter((l) => g.keer(l) === laag);
  /* Loten naar kans: wat je op deze rating vaak tegenkomt, is eerder aan de beurt. */
  const kans = variantKans(o).per, lot = keus.map((l) => Math.max(.03, kans.get(l).p)); let r = Math.random() * lot.reduce((a, b) => a + b, 0), n = 0; while (n < lot.length - 1 && (r -= lot[n]) > 0) n++;
  mix.vorige = keus[n];
  speelVariant(o, mix.vorige, "mix"); $("#titel").textContent = "Welke variant wordt het?"; $("#titel").insertAdjacentHTML("afterend", `<p class="zetten" id="mixtel">${mixTekst(g)}</p>`);
}
function mixKlaar(o, l, schoon) {
  const id = mixId(o), k = lijnId(o, l), voor = mixStand(o), had = onderDeKnie(o), oud = mixGroep(o); $("#titel").textContent = l.naam;
  if (schoon) { Opslag.zetMixTel(id, { ...voor.tel, [k]: Math.min(MIXKEER, voor.keer(l) + 1) }); Opslag.zetMixGroep(o.id, oud.ls.map((x) => x.id), { ...oud.tel, [k]: oud.keer(l) + 1 }); }
  const m = mixStand(o), g = mixGroep(o), af = g.goed === g.totaal; $("#mixtel").textContent = mixTekst(g);
  const volgende = af ? mixVolgende(o, g.ls.length) : [], meer = volgende.some((x) => m.keer(x) < MIXKEER); if (af) Opslag.zetMixGroep(o.id, null);
  if (m.goed === m.totaal) {
    Opslag.geefSterren(id, 3); Opslag.zetMixTel(id, null); Opslag.zetMixGroep(o.id, null); $("#titel").textContent = o.naam;
    $("#verhaal").innerHTML = `<div class="blok klaar">${sterren(3)}<strong>${o.naam} onder de knie</strong><p>Je hebt alle varianten twee keer foutloos door elkaar gespeeld.</p></div>${had ? "" : `<div class="blok prijs">${medaille(KNIESTUK[o.kant])}<div><strong>Nieuwe badge: ${o.naam} onder de knie</strong><p>Je vindt hem bij je <a href="#/badges">badges</a>.</p></div></div>`}`;
    $("#acties").innerHTML = `<a class="knop hoofd" href="#/${o.id}">Klaar</a><button class="knop" id="weer">Nog een ronde</button>`;
  } else if (af) {
    const over = m.totaal / MIXKEER - lijnen(o).filter((x) => m.keer(x) >= MIXKEER).length;
    $("#verhaal").insertAdjacentHTML("beforeend", blok("", "Deze ronde zit erin", `Nog ${aantal(over)} te gaan, dan heb je deze opening onder de knie.${meer ? "" : ` Leer eerst ${m.nieuw.length === 1 ? "de laatste variant" : "een nieuwe variant"}.`}`));
    $("#acties").innerHTML = `${meer ? '<button class="knop hoofd" id="verderop">Volgende ronde</button>' : m.nieuw.length ? `<a class="knop hoofd" href="#/${o.id}/${m.nieuw[0].id}/leer">Nieuwe variant leren</a>` : ""}<button class="knop" id="nogeens">Zelfde varianten nog eens</button><a class="knop" href="#/${o.id}">Klaar</a>`;
    const begin = (ls) => () => { Opslag.zetMixGroep(o.id, ls.map((x) => x.id)); toon(); }; if (meer) $("#verderop").onclick = begin(volgende); $("#nogeens").onclick = begin(g.ls);
  } else {
    if (!schoon) $("#verhaal").insertAdjacentHTML("beforeend", blok("", "Deze variant komt nog terug", "Alleen een foutloze beurt telt mee."));
    $("#acties").innerHTML = '<button class="knop hoofd" id="weer">Volgende</button>';
  }
  if ($("#weer")) $("#weer").onclick = toon;
}

async function herhalen() {
  const rij = kiesHerhalingen(vandaagNog() || DAGDOEL), totaal = rij.length;
  if (!totaal) { scherm.innerHTML = `<h1>Niets te herhalen</h1><p>${Opslag.kind ? "Goed bezig! Kom morgen terug of leer een nieuwe variant." : "Alles is bij. Kom morgen terug of leer een nieuwe variant."}</p><a class="knop hoofd" href="#/openingen">Naar de openingen</a>`; return; }
  let klaar = 0, inEens = 0; const eerst = new Set(rij);
  tafel(rij[0].o, "Herhalen", "#/"); const bord = Bord.maak($("#bord"), (z) => vraag.zet(z));
  const balk = evalBalk();
  while (rij.length) {
    const c = rij.shift(), { o, l, i } = c, zs = zettenVan(l), z = zs[i];
    $("#titel").textContent = o.naam; $("#acties").innerHTML = "";
    bord.zetStelling(naarStand(zs, Math.max(0, i - 1)), { zwart: o.kant === "b" }); balk(evalVan(o, l, Math.max(0, i - 1)), o.kant === "b"); let vooraf = "";
    $("#verhaal").innerHTML = "";
    if (i) { await wacht(450); bord.speel(Schaak.vind(bord.stelling, zs[i - 1].san)); Geluid("zet"); balk(evalVan(o, l, i), o.kant === "b"); vooraf = blok("", `${DAME[i % 2 ? "w" : "b"]} speelt ${nl(zs[i - 1].san)}`, ""); }
    $("#zettenlijst").textContent = zs.slice(0, i).map((m, n) => (n % 2 ? "" : `${n / 2 + 1}.`) + nl(m.san)).join(" "); $("#balk i").style.width = `${klaar / totaal * 100}%`;
    const goed = await vraag(bord, o, z, vooraf, false); balk(evalVan(o, l, i + 1), o.kant === "b");
    /* Een fout komt later in deze ronde terug; pas daarna gaat de kaart naar morgen. */
    Opslag.antwoord(kaartId(o, z), goed); if (goed) { klaar++; Opslag.telHerhaling(); if (eerst.has(c)) inEens++; } else rij.push(c); eerst.delete(c);
    $("#balk i").style.width = `${klaar / totaal * 100}%`; kop();
    $("#verhaal").innerHTML = blok(goed ? "goed" : "", `${goed ? "Goed" : "Deze komt zo terug"}: ${nl(z.san)}`, T(z.tekst));
    $("#acties").innerHTML = '<button class="knop hoofd" id="verder">Verder</button>'; $("#verder").focus({ preventScroll: true });
    await new Promise((ok) => { $("#verder").onclick = ok; });
  }
  Geluid("klaar"); const over = teHerhalen().length;
  $("#titel").textContent = "Herhaling klaar"; $("#verhaal").innerHTML = blok("klaar", `${inEens} van ${totaal} in één keer goed`, !over ? "Alles is bij voor vandaag." : vandaagNog() ? `Nog ${vandaagNog()} voor je dagdoel.` : `Dagdoel gehaald: ${Opslag.herhaald} kaarten vandaag. De andere ${over} kunnen wachten.`);
  $("#acties").innerHTML = vandaagNog() ? '<button class="knop hoofd" id="weer">Volgende ronde</button>' : `<a class="knop hoofd" href="#/openingen">Naar de openingen</a>${over ? '<button class="knop" id="weer">Toch nog een ronde</button>' : ""}`; if (over) $("#weer").onclick = toon;
}

/* Bij het openen van de app eerst vragen wie er speelt. */
const kiesEerst = () => { try { return Opslag.spelers.length > 1 && !sessionStorage.getItem("schaakpret.gekozen"); } catch { return false; } };
function toon() {
  ronde++; kop(); const [, a0, b, c] = location.hash.split("/"), a = a0 || (kiesEerst() ? "spelers" : Opslag.speler.start), o = OPENINGEN.find((x) => x.id === a), l = o && lijnen(o).find((x) => x.id === b); if (padLes?.id !== `${a}/${b}`) padLes = null;
  document.body.classList.toggle("bezig", a === "herhaal" || a === "straf" || a === "plan" || a === "partij" || b === "partij" || b === "plan" || b === "straf" || b === "mix" || b === "kans" || !!l || (a === "pad" && !!b && b !== "indeling") || (a === "partijen" && !!c && !c.startsWith("tegen-"))); window.scrollTo(0, 0);
  if (a === "spelers") b === "sync" ? syncScherm() : b ? spelerFormulier(b) : spelers(); else if (a === "pad") leerpad(b, c); else if (a === "badges") badges(); else if (a === "herhaal") herhalen(); else if (a === "partijen") c === "oefen" ? oefenFouten(b) : c === "zet" ? oefenAfwijking(b) : c === "leer" ? leerEigen(b) : c?.startsWith("tegen-") ? tegenstanders(b, c.slice(6)) : partijen(b); else if (l && c === "speel") doorspelen(o, l); else if (l) speelVariant(o, l, c === "oefen" ? "oefen" : "leer"); else if (o && b === "mix") mix(o); else if (o && b === "kans") waarschijnlijk(o); else if (a === "straf" || (o && b === "straf")) strafDeFout(o); else if (a === "plan" || (o && b === "plan")) watIsJePlan(o); else if (a === "partij" || (o && b === "partij")) oefenPartij(o); else if (o) opening(o); else thuis();
}
$("#geluid").onclick = () => { Opslag.wisselGeluid(); kop(); };
$("#thema").onclick = () => { const wil = Thema.zet() ? "licht" : "donker"; Opslag.zetThema(wil === (Thema.systeem.matches ? "donker" : "licht") ? null : wil); kop(); };
Thema.systeem.addEventListener("change", kop);
$("#herhaal").onclick = () => { if (location.hash === "#/herhaal") toon(); };
addEventListener("hashchange", toon); toon();
/* Kwam er iets nieuws van een ander apparaat, dan het scherm verversen; niet midden in een oefening of formulier. */
Sync.begin((stand, nieuw) => {
  syncScherm.zeg?.(stand); if (!nieuw) return; kop(); const [, a, b] = location.hash.split("/");
  if (document.body.classList.contains("bezig") || a === "partijen" || (a === "spelers" && b) || b === "indeling") return; const y = scrollY; toon(); scrollTo(0, y);
});
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
