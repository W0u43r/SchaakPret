/* Schermen en training. */
const $ = (s, el = document) => el.querySelector(s);
const scherm = $("#scherm"), T = (paar) => paar ? paar[Opslag.kind ? 1 : 0] : "", nl = Schaak.nl;
const DAME = { w: "Wit", b: "Zwart" };
const lijnen = (o) => o.lijnen.filter((l) => l.kind || !Opslag.kind);
const zettenVan = (l) => (Opslag.kind ? l.zetten.slice(0, l.kindEinde) : l.zetten);
const eigenZet = (o, i) => (i % 2 === 0) === (o.kant === "w");
const kaartId = (o, z) => `${o.id}|${z.voor}`;
const lijnId = (o, l) => `${o.id}/${l.id}`;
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
function kop() {
  $("#thema").setAttribute("aria-label", Thema.zet() ? "Lichte weergave aanzetten" : "Donkere weergave aanzetten"); document.documentElement.dataset.modus = Opslag.kind ? "kind" : "volw";
  for (const b of document.querySelectorAll("[data-kies]")) b.setAttribute("aria-pressed", b.dataset.kies === (Opslag.kind ? "kind" : "volw"));
  $("#geluid").setAttribute("aria-pressed", Opslag.geluid); $("#geluid").setAttribute("aria-label", Opslag.geluid ? "Geluid staat aan" : "Geluid staat uit");
  const n = teHerhalen().length; $("#herhaal").hidden = !n; $("#herhaal b").textContent = n;
}

function thuis() {
  const groep = (kant, titel, gambiet = false) => `<h2>${titel}</h2><div class="rooster">${OPENINGEN.filter((o) => o.kant === kant && !!o.gambiet === gambiet).map((o) => {
    const ls = lijnen(o), klaar = ls.filter((l) => Opslag.sterren(lijnId(o, l)) >= 2).length;
    return `<a class="kaart" href="#/${o.id}">${Bord.mini(naarStand(ls[0].zetten, beginStand(o)), kant === "b")}<div><h3>${o.naam}</h3><p class="zetten">${o.zetten}</p><p>${T(o.kort)}</p>
      <div class="balk" role="img" aria-label="${klaar} van ${ls.length} varianten gekend"><i style="width:${klaar / ls.length * 100}%"></i></div><small>${klaar} van ${ls.length} varianten gekend</small></div></a>`;
  }).join("")}</div>`;
  scherm.innerHTML = `<h1>${Opslag.kind ? "Welke opening gaan we leren?" : "Kies een opening"}</h1><a class="knop" href="#/partijen">Mijn Lichess-partijen</a>${groep("w", "Jij speelt wit")}${groep("w", "Jij speelt wit: gambieten", true)}${groep("b", "Jij speelt zwart")}
    <p class="voet">Je voortgang staat op dit apparaat. <button class="link" id="wis">Voortgang wissen (${Opslag.kind ? "kind" : "volwassene"})</button><br>Schaakstukken: Colin M.L. Burnett, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.nl">CC BY-SA 3.0</a>. Schaakcomputer: <a href="https://github.com/nmrugg/stockfish.js">Stockfish.js 19</a>, <a href="motor/LICENTIE-GPLv3.txt">GPLv3</a>.</p>`;
  $("#wis").onclick = () => { if (confirm(`Alle sterren en herhalingen van ${Opslag.kind ? "de kindermodus" : "de volwassenenmodus"} wissen? Dit kan niet terug.`)) { Opslag.wis(); toon(); } };
}
/* De stelling die bij de naam van de opening hoort: het aantal halve zetten in o.zetten. */
const beginStand = (o) => o.zetten.split(/\s+/).length;

function opening(o) {
  const ls = lijnen(o), geleerd = ls.filter((l) => Opslag.sterren(lijnId(o, l)) >= 1);
  scherm.innerHTML = `<a class="terug" href="#/">‹ Alle openingen</a><div class="opening"><div>${Bord.mini(naarStand(ls[0].zetten, beginStand(o)), o.kant === "b")}
    <h2>${Opslag.kind ? "Zo speel je het" : "De ideeën"}</h2><ul class="plan">${T(o.plan).map((p) => `<li>${p}</li>`).join("")}</ul></div>
    <div><h1>${o.naam}</h1><p class="zetten">${o.zetten}</p><p class="kort">${T(o.kort)}</p>
    ${geleerd.length > 1 ? `<a class="knop" href="#/${o.id}/mix">Door elkaar oefenen</a>` : ""}
    <h2>Varianten</h2><ol class="varianten">${ls.map((l) => { const n = Opslag.sterren(lijnId(o, l)); return `<li><div><h3>${l.naam}</h3>${sterren(n)}<p>${T(l.intro)}</p></div>
      <div class="knoppen"><a class="knop ${n ? "" : "hoofd"}" href="#/${o.id}/${l.id}/leer" aria-label="Leren: ${l.naam}">Leren</a><a class="knop ${n ? "hoofd" : ""}" href="#/${o.id}/${l.id}/oefen" aria-label="Oefenen: ${l.naam}">Oefenen</a></div></li>`; }).join("")}</ol></div></div>`;
}

/* ---------- Training ---------- */
let ronde = 0; // verhoogt bij elk nieuw scherm, zodat oude timers niets meer doen
const wacht = (ms) => { const r = ronde; return new Promise((ok) => setTimeout(() => r === ronde && ok(), ms)); };

function tafel(o, titel, terug) {
  scherm.innerHTML = `<div class="training"><div class="bordvak"><div id="bord"></div></div><section class="paneel"><a class="terug" href="${terug}">‹ ${terug === "#/" ? "Stoppen" : o.naam}</a><h1 id="titel">${titel}</h1>
    <div class="balk" id="balk"><i></i></div><div id="verhaal" aria-live="polite"></div><div class="knoppen" id="acties"></div><p id="zettenlijst" class="zetten"></p></section></div>`;
}
const blok = (soort, kopje, tekst) => `<div class="blok ${soort}"><strong>${kopje}</strong>${tekst ? `<p>${tekst}</p>` : ""}</div>`;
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
  const leer = modus === "leer", zs = zettenVan(l), terug = `#/${o.id}`;
  tafel(o, l.naam, terug);
  const bord = Bord.maak($("#bord"), (z) => vraag.zet(z)); bord.zetStelling(Schaak.begin(), { zwart: o.kant === "b" });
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
      bord.speel(Schaak.vind(bord.stelling, z.san)); if (i >= vanaf) Geluid("zet"); lijst(zs, i + 1);
      const tekst = blok("", `${wie} speelt ${nl(z.san)}`, T(z.tekst));
      if (i < vanaf) { vooraf = blok("", "Dit begin ken je al", "") + tekst; await wacht(260); } else vooraf = (leer ? "" : vooraf) + tekst;
      $("#verhaal").innerHTML = vooraf; if (i >= vanaf) await wacht(250);
    } else {
      const goed = await vraag(bord, o, z, vooraf, leer); lijst(zs, i + 1);
      if (!leer) { Opslag.antwoord(kaartId(o, z), goed); schoon = schoon && goed; }
      vooraf = leer ? "" : blok("goed", `${goed ? "Goed" : "Dat is hem"}: ${nl(z.san)}`, T(z.tekst)); if (!leer) $("#verhaal").innerHTML = vooraf;
    }
  }
  await wacht(450);
  Geluid("klaar"); const n = leer ? 1 : schoon ? 3 : 2; Opslag.geefSterren(lijnId(o, l), n); kop();
  $("#verhaal").innerHTML = `<div class="blok klaar">${sterren(n)}<strong>${leer ? "Variant geleerd" : schoon ? (Opslag.kind ? "Alles goed, knap hoor!" : "Foutloos") : "Variant af"}</strong><p>${T(l.na)}</p></div>`;
  const mix = modus === "mix", rest = lijnen(o), volgende = rest[(rest.indexOf(l) + 1) % rest.length];
  $("#acties").innerHTML = leer ? `<a class="knop hoofd" href="#/${o.id}/${l.id}/oefen">Nu uit het hoofd</a>`
    : mix ? `<button class="knop hoofd" id="weer">Volgende</button>` : `${schoon ? `<a class="knop hoofd" href="#/${o.id}/${volgende.id}/leer">Volgende variant</a>` : ""}<button class="knop ${schoon ? "" : "hoofd"}" id="weer">Nog een keer</button><a class="knop" href="#/${o.id}/${l.id}/speel">Speel verder tegen Stockfish</a>`;
  if ($("#weer")) $("#weer").onclick = toon;
}

function mix(o) {
  const ls = lijnen(o).filter((l) => Opslag.sterren(lijnId(o, l)) >= 1); if (!ls.length) return opening(o);
  const keus = ls.length > 1 ? ls.filter((l) => l !== mix.vorige) : ls; mix.vorige = keus[Math.floor(Math.random() * keus.length)];
  speelVariant(o, mix.vorige, "mix"); $("#titel").textContent = "Welke variant wordt het?";
}

async function herhalen() {
  const rij = teHerhalen().sort(() => Math.random() - .5).slice(0, 20), totaal = rij.length;
  if (!totaal) { scherm.innerHTML = `<h1>Niets te herhalen</h1><p>${Opslag.kind ? "Goed bezig! Kom morgen terug of leer een nieuwe variant." : "Alles is bij. Kom morgen terug of leer een nieuwe variant."}</p><a class="knop hoofd" href="#/">Naar de openingen</a>`; return; }
  let klaar = 0, inEens = 0; const eerst = new Set(rij);
  tafel(rij[0].o, "Herhalen", "#/"); const bord = Bord.maak($("#bord"), (z) => vraag.zet(z));
  while (rij.length) {
    const c = rij.shift(), { o, l, i } = c, zs = zettenVan(l), z = zs[i];
    $("#titel").textContent = o.naam; $("#acties").innerHTML = "";
    bord.zetStelling(naarStand(zs, Math.max(0, i - 1)), { zwart: o.kant === "b" }); let vooraf = "";
    $("#verhaal").innerHTML = "";
    if (i) { await wacht(450); bord.speel(Schaak.vind(bord.stelling, zs[i - 1].san)); Geluid("zet"); vooraf = blok("", `${DAME[i % 2 ? "w" : "b"]} speelt ${nl(zs[i - 1].san)}`, ""); }
    $("#zettenlijst").textContent = zs.slice(0, i).map((m, n) => (n % 2 ? "" : `${n / 2 + 1}.`) + nl(m.san)).join(" "); $("#balk i").style.width = `${klaar / totaal * 100}%`;
    const goed = await vraag(bord, o, z, vooraf, false);
    /* Een fout komt later in deze ronde terug; pas daarna gaat de kaart naar morgen. */
    Opslag.antwoord(kaartId(o, z), goed); if (goed) { klaar++; if (eerst.has(c)) inEens++; } else rij.push(c); eerst.delete(c);
    $("#balk i").style.width = `${klaar / totaal * 100}%`; kop();
    $("#verhaal").innerHTML = blok(goed ? "goed" : "", `${goed ? "Goed" : "Deze komt zo terug"}: ${nl(z.san)}`, T(z.tekst));
    $("#acties").innerHTML = '<button class="knop hoofd" id="verder">Verder</button>'; $("#verder").focus({ preventScroll: true });
    await new Promise((ok) => { $("#verder").onclick = ok; });
  }
  Geluid("klaar"); const over = teHerhalen().length;
  $("#titel").textContent = "Herhaling klaar"; $("#verhaal").innerHTML = blok("klaar", `${inEens} van ${totaal} in één keer goed`, over ? `Er staan er nog ${over} klaar.` : "Alles is bij voor vandaag.");
  $("#acties").innerHTML = over ? '<button class="knop hoofd" id="weer">Volgende ronde</button>' : '<a class="knop hoofd" href="#/">Naar de openingen</a>'; if (over) $("#weer").onclick = toon;
}

function toon() {
  ronde++; kop(); const [, a, b, c] = location.hash.split("/"), o = OPENINGEN.find((x) => x.id === a), l = o && lijnen(o).find((x) => x.id === b);
  document.body.classList.toggle("bezig", a === "herhaal" || b === "mix" || !!l || (a === "partijen" && !!c && !c.startsWith("tegen-"))); window.scrollTo(0, 0);
  if (a === "herhaal") herhalen(); else if (a === "partijen") c === "oefen" ? oefenFouten(b) : c === "zet" ? oefenAfwijking(b) : c?.startsWith("tegen-") ? tegenstanders(b, c.slice(6)) : partijen(b); else if (l && c === "speel") doorspelen(o, l); else if (l) speelVariant(o, l, c === "oefen" ? "oefen" : "leer"); else if (o && b === "mix") mix(o); else if (o) opening(o); else thuis();
}
for (const b of document.querySelectorAll("[data-kies]")) b.onclick = () => { if (b.dataset.kies !== (Opslag.kind ? "kind" : "volw")) { Opslag.zetModus(b.dataset.kies); toon(); } };
$("#geluid").onclick = () => { Opslag.wisselGeluid(); kop(); };
$("#thema").onclick = () => { const wil = Thema.zet() ? "licht" : "donker"; Opslag.zetThema(wil === (Thema.systeem.matches ? "donker" : "licht") ? null : wil); kop(); };
Thema.systeem.addEventListener("change", kop);
$("#herhaal").onclick = () => { if (location.hash === "#/herhaal") toon(); };
addEventListener("hashchange", toon); toon();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
