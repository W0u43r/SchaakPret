/* Terugkijken: door een partij of opgave lopen met evaluatie, en zien waarom een zet niet goed was. */
const meetStand = (() => { const m = new Map(); return (s) => { const k = Schaak.sleutel(s); if (!m.has(k)) { if (m.size > 600) m.clear(); m.set(k, Motor.kansVan(s, "depth 14 movetime 350").catch(() => { m.delete(k); return null; })); } return m.get(k); }; })();
const vanWit = (s, a) => { const k = s.beurt === "w" ? 1 : -1; return { cp: a.cp * k, mat: a.mat * k }; };
/* De evaluatiebalk van dit scherm; komt er de eerste keer bij. */
let deBalk = null, balkNr = 0;
const balkHier = () => { if (!$("#eval")) deBalk = evalBalk(); return deBalk; };
function toonStand(s, zwart, meet = meetStand) { const balk = balkHier(), n = ++balkNr, r = ronde; meet(s).then((a) => { if (a && n === balkNr && r === ronde) balk(vanWit(s, a), zwart); }); }

/* Een gespeelde partij doorlopen, met knoppen of de pijltjestoetsen. alle = [{ s, z, san, weg, beste }]: s is de stand voor de zet, weg het verlies aan winstkans.
   meet(stand) geeft de evaluatie. Begint bij stand op; tot en met stand stil komt er geen pijl met de beste zet.
   Heeft een zet x.stand, dan is dat de evaluatie erna. volg = de pijl wijst de volgende zet van de rij aan. Geeft een functie om naar de stand na n zetten te gaan. */
let naspeelNr = 0, oudeLijst = "";
function stopNaspelen() { naspeelNr++; if (!$("#stappen")) return; $("#stappen").remove(); $("#stap").remove(); $("#zettenlijst").textContent = oudeLijst; }
function naspelen(bord, alle, zwart, meet, { op = alle.length, stil = -1, volg = false } = {}) {
  if (!$("#stappen")) oudeLijst = $("#zettenlijst").textContent; stopNaspelen(); balkNr++;
  const r = ronde, eigen = naspeelNr, laatste = alle.length, balk = balkHier(), eerst = alle[0].s.beurt === "b" ? 1 : 0, nummer = (n) => Math.floor((n + eerst) / 2) + 1, standen = [...alle.map((x) => x.s), Schaak.doe(alle[laatste - 1].s, alle[laatste - 1].z)]; let nu = -1;
  const teken = (x) => (x.weg >= .3 ? "??" : x.weg >= .2 ? "?" : "");
  $("#acties").insertAdjacentHTML("beforebegin", `<div class="knoppen" id="stappen" role="group" aria-label="Door de partij lopen">${[["eerste", "«", "Naar het begin"], ["vorige", "‹", "Zet terug"], ["volgende", "›", "Zet vooruit"], ["laatste", "»", "Naar het einde"]].map(([id, t, u]) => `<button class="knop" data-stap="${id}" aria-label="${u}">${t}</button>`).join("")}</div><p id="stap" aria-live="polite"></p>`);
  $("#zettenlijst").innerHTML = alle.map((x, n) => `${(n + eerst) % 2 ? (n ? "" : "1…") : `${nummer(n)}.`}<button class="link zet" data-zet="${n + 1}">${nl(x.san)}${teken(x)}</button>`).join(" ");
  function ga(n) {
    n = Math.max(0, Math.min(laatste, n)); const x = alle[n - 1];
    if (nu < 0 && Schaak.sleutel(bord.stelling) === Schaak.sleutel(standen[n])) bord.pijl(); // staat er al
    else if (nu >= 0 && n === nu + 1) { bord.speel(x.z); Geluid("zet"); } else bord.zetStelling(standen[n], { zwart, laatste: x ? [x.z.van, x.z.naar] : [] });
    nu = n; const s = standen[n];
    for (const b of document.querySelectorAll("[data-stap]")) b.disabled = /eerste|vorige/.test(b.dataset.stap) ? !n : n === laatste;
    for (const b of document.querySelectorAll("[data-zet]")) b.toggleAttribute("aria-current", +b.dataset.zet === n);
    $("#stap").innerHTML = x ? `${nummer(n - 1)}${(n - 1 + eerst) % 2 ? "…" : "."} <b>${nl(x.san)}</b>${x.weg >= .1 && x.beste ? `. ${x.weg >= .3 ? "Een blunder." : x.weg >= .2 ? "Een fout." : "Niet de beste."} Beter was <b>${nl(Schaak.schrijf(x.s, x.beste))}</b>.` : ""}` : "Het begin";
    meet(s).then((a) => { if (!a || r !== ronde || eigen !== naspeelNr || nu !== n) return; balk(x?.stand || vanWit(s, a), zwart); const p = (volg && alle[n]?.z) || a.zet; if (p && n > stil) bord.pijl(p.van, p.naar); });
  }
  const stap = { eerste: () => 0, vorige: () => nu - 1, volgende: () => nu + 1, laatste: () => laatste }, toets = { ArrowLeft: "vorige", ArrowRight: "volgende", Home: "eerste", End: "laatste" };
  for (const b of document.querySelectorAll("[data-stap]")) b.onclick = () => ga(stap[b.dataset.stap]());
  for (const b of document.querySelectorAll("[data-zet]")) b.onclick = () => ga(+b.dataset.zet);
  /* Vóór het bord aan de beurt, want daar verplaatsen de pijltjestoetsen anders de cursor. */
  addEventListener("keydown", function luister(e) {
    if (r !== ronde || eigen !== naspeelNr) return removeEventListener("keydown", luister, true); if (!toets[e.key] || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault(); e.stopPropagation(); const n = stap[toets[e.key]](); if (n >= 0 && n <= laatste) ga(n);
  }, true);
  ga.merk = (n) => { const b = $(`[data-zet="${n + 1}"]`); if (eigen === naspeelNr && b) { b.textContent = nl(alle[n].san) + teken(alle[n]); if (nu === n + 1) ga(nu); } };
  ga(op); return ga;
}

/* Een opgave om terug te kijken. k = { lijn, mis, zwart }: lijn is wat er gespeeld is, mis zijn de foute pogingen { n, s, z, goed, gelijk }, n zetten na het begin.
   gelijk = elke andere zet is zeker gelijkspel, ook als Stockfish dat zo snel niet ziet. */
/* standen = alle standen van de oplossing. Een korte blik ziet een lange combinatie niet altijd. Daarom geldt voor al die standen
   de beste uitkomst van de stand zelf, het begin en het eind; zo spreken balk en tekst elkaar niet tegen. */
function nieuweKijk(zwart, standen = []) {
  const ik = zwart ? "b" : "w", op = new Set(standen.map(Schaak.sleutel)), kant = (s) => (s.beurt === ik ? 1 : -1);
  const meet = async (s) => {
    if (!op.has(Schaak.sleutel(s))) return meetStand(s); const [a, ...rest] = await Promise.all([s, standen[0], standen[standen.length - 1]].map(async (t) => { const r = await meetStand(t); return r && { r, k: kant(t) }; })); if (!a) return null;
    const top = rest.reduce((x, y) => (y && y.r.kans * y.k > x.r.kans * x.k ? y : x), a); if (top === a) return a.r;
    const om = top.k * a.k; return { ...a.r, cp: top.r.cp * om, mat: 0, kans: top.r.kans * om };
  };
  return { lijn: [], mis: [], zwart, meet };
}
const zetRij = (s, zs) => zs.map((z) => { const x = { s, z, san: Schaak.schrijf(s, z) }; s = Schaak.doe(s, z); return x; });
const fouteZet = (k, s, z, goed, extra = {}) => { const m = { n: k.lijn.length, s, z, goed, san: Schaak.schrijf(s, z), ...extra }; if (!k.mis.some((x) => x.n === m.n && x.san === m.san)) k.mis.push(m); return m; };
/* De foute zet met wat er daarna gebeurt. klaar = de oplossing mag erbij. */
async function foutLijn(k, m, klaar) {
  const na = Schaak.doe(m.s, m.z), [a, b] = await Promise.all([k.meet(m.s), k.meet(na)]), x = { s: m.s, z: m.z, san: m.san, weg: Math.max(m.zeker ? .2 : 0, a && b ? a.kans + b.kans : 0) }; if (klaar) x.beste = m.goed;
  const rij = [x, ...zetRij(na, (b?.lijn || []).slice(0, 5))]; if (m.gelijk) for (const y of rij) y.stand = { cp: 0, mat: 0 }; return [...k.lijn.slice(0, m.n), ...rij];
}
/* Tijdens de opgave: knop om de foute zet te bekijken, zonder de oplossing te laten zien. terug() zet het bord weer klaar. */
function kijkKnop(bord, k, m, terug) {
  $("#bekijk")?.remove(); $("#acties").insertAdjacentHTML("beforeend", '<button class="knop" id="bekijk">Bekijk je zet</button>');
  $("#bekijk").onclick = async () => {
    const f = zetKlaar, r = ronde, nr = opgaveNr, knoppen = [...$("#acties").childNodes]; if (!f) return; zetKlaar = null; bord.vrij(false); $("#acties").replaceChildren();
    const alle = await foutLijn(k, m, false); if (r !== ronde || nr !== opgaveNr) return; naspelen(bord, alle, k.zwart, k.meet, { op: m.n + 1, stil: m.n });
    await klik("Probeer opnieuw"); if (r !== ronde || nr !== opgaveNr) return; stopNaspelen(); $("#acties").replaceChildren(...knoppen); terug(); toonStand(m.s, k.zwart, k.meet); zetKlaar = f; bord.vrij(true);
  };
}
/* Na de opgave: door de oplossing lopen, en langs elke foute poging. */
function terugkijken(bord) {
  const k = speelStelling.kijk, r = ronde; if (!k?.lijn.length) return; const hoofd = () => naspelen(bord, k.lijn, k.zwart, k.meet, { volg: true }); hoofd(); if (!k.mis.length) return;
  const eigen = opgaveNr; $("#verhaal").insertAdjacentHTML("beforeend", `<ul class="mist terugkijk">${k.mis.map((m, i) => `<li><div><button class="link" data-mis="${i}">Jouw zet ${nl(m.san)}</button><p data-stand="${i}">Beter was <b>${nl(Schaak.schrijf(m.s, m.goed))}</b>.</p></div></li>`).join("")}<li><button class="link" id="oplossing">Oplossing</button></li></ul>`);
  $("#oplossing").onclick = hoofd;
  k.mis.forEach((m, i) => {
    $(`[data-mis="${i}"]`).onclick = async () => { const alle = await foutLijn(k, m, true); if (r === ronde && eigen === opgaveNr && $("#stappen")) naspelen(bord, alle, k.zwart, k.meet, { op: m.n + 1 }); };
    if (m.gelijk) $(`[data-stand="${i}"]`).insertAdjacentText("beforeend", " Nu wordt het gelijkspel.");
    else Promise.all([k.meet(m.s), k.meet(Schaak.doe(m.s, m.z))]).then(([a, b]) => { if (a && b && r === ronde && eigen === opgaveNr) $(`[data-stand="${i}"]`)?.insertAdjacentText("beforeend", ` Stand: ${waardeTekst(waarde(b, true), k.zwart)} in plaats van ${waardeTekst(waarde(a), k.zwart)}.`); });
  });
}
/* Een partij tegen een baas of Stockfish doorlopen; de vraagtekens komen erbij zodra ze berekend zijn. */
async function partijTerug(bord, rij, zwart) {
  const ga = naspelen(bord, rij, zwart, meetStand), r = ronde;
  for (let n = 0; n < rij.length; n++) { const x = rij[n], a = await meetStand(x.s), b = await meetStand(Schaak.doe(x.s, x.z)); if (r !== ronde) return; if (a?.zet && b) { x.weg = a.kans + b.kans; x.beste = a.zet; if (x.weg >= .1) ga.merk(n); } }
}
