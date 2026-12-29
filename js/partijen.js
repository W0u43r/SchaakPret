/* Eigen Lichess-partijen: ophalen, vergelijken met de geleerde openingen, fouten zoeken met Stockfish. Rapid en blitz blijven altijd apart. */
const Partijen = (() => {
  const SLEUTEL = () => `schaakpret.partijen.${Opslag.kind ? "kind" : "volw"}`, MAX = 200;
  const leeg = (k) => ({ naam: NAMEN[k.split(".").pop()] || "", lijst: [] });
  const lees = (k = SLEUTEL()) => { try { return JSON.parse(localStorage.getItem(k)) || leeg(k); } catch { return leeg(k); } };
  const bewaar = (d, k = SLEUTEL()) => { try { localStorage.setItem(k, JSON.stringify(d)); return true; } catch { return false; } };

  /* Een partij, klein opgeslagen. k = mijn kleur, r = resultaat, z = zetten, c = mijn klok per zet (s), b = begintijd, f = fouten (na analyse). */
  function klein(g, naam) {
    if (g.variant !== "standard" || !g.moves) return null;
    const ik = g.players.white.user?.id === naam.toLowerCase() ? "w" : "b", zij = g.players[ik === "w" ? "black" : "white"], z = g.moves;
    return { i: g.id, v: g.speed, t: g.createdAt, k: ik, r: !g.winner ? .5 : (g.winner === "white") === (ik === "w") ? 1 : 0, o: g.opening?.name || "Onbekend", n: zij.user?.name || "Anoniem", e: zij.rating || 0,
      z, b: g.clock?.initial || 0, c: (g.clocks || []).filter((_, i) => (i % 2 === 0) === (ik === "w")).map((c) => Math.round(c / 100)) };
  }
  async function haal(naam, soort, sinds, meld) {
    const r = await fetch(`https://lichess.org/api/games/user/${encodeURIComponent(naam)}?perfType=${soort}&max=${MAX}&opening=true&clocks=true${sinds ? `&since=${sinds}` : ""}`, { headers: { Accept: "application/x-ndjson" } });
    if (r.status === 404) throw new Error(`Lichess kent geen speler met de naam ${naam}.`);
    if (r.status === 429) throw new Error("Lichess vraagt om even te wachten. Probeer het over een minuut opnieuw.");
    if (!r.ok) throw new Error(`Lichess gaf een fout (${r.status}).`);
    const uit = [], stroom = r.body.getReader(), d = new TextDecoder(); let rest = "";
    for (;;) { const { done, value } = await stroom.read(); rest += done ? "\n" : d.decode(value, { stream: true }); const regels = rest.split("\n"); rest = regels.pop(); for (const l of regels) if (l.trim()) { const p = klein(JSON.parse(l), naam); if (p) uit.push(p); } meld(soort, uit.length); if (done) return uit; }
  }
  async function ophalen(naam, meld) {
    const sl = SLEUTEL(), nu = () => { const d = lees(sl); return d.naam.toLowerCase() === naam.toLowerCase() ? d : { naam, lijst: [] }; };
    const begin = nu().lijst, vers = {}; let nieuw = 0;
    for (const v of ["rapid", "blitz"]) vers[v] = await haal(naam, v, Math.max(0, ...begin.filter((p) => p.v === v).map((p) => p.t + 1)), meld);
    // Pas na het ophalen opnieuw lezen: intussen kan het nakijken fouten hebben opgeslagen.
    const d = nu(), ids = new Set(d.lijst.map((p) => p.i));
    for (const v in vers) { const erbij = vers[v].filter((p) => !ids.has(p.i)); nieuw += erbij.length; vers[v] = [...erbij, ...d.lijst.filter((p) => p.v === v)].sort((a, b) => b.t - a.t).slice(0, MAX); }
    d.lijst = [...vers.rapid, ...vers.blitz];
    if (!bewaar(d, sl)) throw new Error("Er is te weinig opslagruimte op dit apparaat.");
    return nieuw;
  }

  /* Geleerde zetten per stelling, vanaf het punt waar een opening zijn naam krijgt. */
  let boek;
  function maakBoek() {
    if (boek) return boek; boek = new Map();
    for (const o of OPENINGEN) for (const l of o.lijnen) l.zetten.forEach((z, i) => { if (!eigenZet(o, i) || i < beginStand(o)) return; const k = o.kant + z.voor; if (!boek.has(k)) boek.set(k, []); boek.get(k).push({ o, l, i, san: z.san }); });
    return boek;
  }
  /* Eerste zet waar ik van het geleerde afweek, per stelling geteld. */
  const afCache = new Map();
  function afwijking(p) {
    if (afCache.has(p.i)) return afCache.get(p.i);
    const b = maakBoek(); let s = Schaak.begin(), uit = null, i = 0;
    for (const san of p.z.split(" ").slice(0, 30)) {
      const z = Schaak.vind(s, san); if (!z) break;
      if (s.beurt === p.k) { const sl = Schaak.sleutel(s), les = b.get(p.k + sl); if (les && !les.some((x) => x.san.replace(/[+#]/g, "") === san.replace(/[+#]/g, ""))) { uit = { sleutel: sl, les: les[0], san, i }; break; } }
      s = Schaak.doe(s, z); i++;
    }
    afCache.set(p.i, uit); return uit;
  }
  function afwijkingen(ps) {
    const m = new Map();
    for (const p of ps) { const a = afwijking(p); if (!a) continue; const k = p.k + a.sleutel; if (!m.has(k)) m.set(k, { ...a, n: 0, zetten: {}, punten: 0, partij: p.i }); const x = m.get(k); x.n++; x.punten += p.r; x.zetten[a.san] = (x.zetten[a.san] || 0) + 1; }
    return [...m.values()].sort((a, b) => b.n - a.n);
  }

  const fase = (s, i) => (s.bord.filter((x) => x && !"pPkK".includes(x)).length <= 6 ? "eind" : i < 24 ? "opening" : "midden");
  /* Fouten in een partij: [halve zet, beste zet, verlies aan winstkans x100, fase, weinig tijd]. Grenzen als bij Lichess: 0,2 fout, 0,3 blunder. */
  async function analyseer(p, door) {
    const zs = p.z.split(" "), fouten = []; let s = Schaak.begin(), vorige = null;
    for (let i = 0; i <= zs.length; i++) {
      const nu = i < 4 ? null : await Motor.kansVan(s); if (!door()) return null;
      if (vorige && nu) { const verlies = vorige.r.kans + nu.kans; if (verlies >= .2 && vorige.r.zet) { const tijd = p.c[Math.floor(vorige.i / 2)]; fouten.push([vorige.i, Schaak.schrijf(vorige.s, vorige.r.zet), Math.round(verlies * 100), fase(vorige.s, vorige.i), p.b && tijd !== undefined && tijd < p.b * .1 ? 1 : 0]); } }
      vorige = s.beurt === p.k && nu ? { s, i, r: nu } : null;
      if (i < zs.length) { const z = Schaak.vind(s, zs[i]); if (!z) break; s = Schaak.doe(s, z); }
    }
    return fouten;
  }
  return { lees, bewaar, ophalen, afwijkingen, analyseer, SLEUTEL };
})();

/* ---------- Schermen ---------- */
const VOL = { rapid: "Rapid", blitz: "Blitz" }, FASEN = { opening: "Opening", midden: "Middenspel", eind: "Eindspel" };
const veilig = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const perc = (ps) => (ps.length ? Math.round(ps.reduce((t, p) => t + p.r, 0) / ps.length * 100) : 0);
const metKomma = (n) => n.toFixed(1).replace(".", ",");
const partijLink = (p, i) => `https://lichess.org/${p.i}/${p.k === "w" ? "white" : "black"}#${i}`;
let analyse = null; // { soort, klaar, totaal, stop }

function samenvatting(ps) {
  const ga = ps.filter((p) => p.f), f = ga.flatMap((p) => p.f), blunders = f.filter((x) => x[2] >= 30).length;
  return { ga, f, blunders, perPartij: ga.length ? blunders / ga.length : 0, fasen: Object.keys(FASEN).map((k) => [k, f.filter((x) => x[3] === k).length]), tijd: f.filter((x) => x[4]).length };
}

function partijen(soort) {
  const d = Partijen.lees(); if (!VOL[soort]) soort = d.lijst.length && !d.lijst.some((p) => p.v === "rapid") ? "blitz" : "rapid";
  const ps = d.lijst.filter((p) => p.v === soort);
  scherm.innerHTML = `<a class="terug" href="#/">‹ Alle openingen</a><h1>Mijn Lichess-partijen</h1>
    <form id="account" class="knoppen"><label for="naam">Gebruikersnaam op Lichess</label><input id="naam" value="${veilig(d.naam)}" autocomplete="off" autocapitalize="off" spellcheck="false" required><button class="knop ${ps.length ? "" : "hoofd"}">${d.lijst.length ? "Nieuwe partijen ophalen" : "Partijen ophalen"}</button></form><p id="melding" role="status" class="zetten"></p>
    ${d.lijst.length ? `<nav class="modus soort" aria-label="Speeltempo">${Object.keys(VOL).map((v) => `<a href="#/partijen/${v}" ${v === soort ? 'aria-current="page"' : ""}>${VOL[v]} <small>${d.lijst.filter((p) => p.v === v).length}</small></a>`).join("")}</nav><div id="inhoud"></div>` : `<p class="kort">De app haalt je laatste rapid- en blitzpartijen op en kijkt waar je afwijkt van je openingen. Daarna zoekt Stockfish je fouten. Inloggen is niet nodig: partijen op Lichess zijn openbaar.</p>`}`;
  $("#account").onsubmit = (e) => {
    e.preventDefault(); const naam = $("#naam").value.trim(); if (!naam) return;
    if (d.lijst.length && naam.toLowerCase() !== d.naam.toLowerCase()) { if (!confirm(`De partijen en analyses van ${d.naam} worden vervangen door die van ${naam}. Doorgaan?`)) return; if (analyse) analyse.stop = true; }
    haalOp(naam, false);
  };
  $("#account button").disabled = !!ophaler;
  if (d.lijst.length) partijInhoud(soort);
  if (d.naam && !ophaler && Date.now() - (gehaald[Partijen.SLEUTEL()] || 0) > 60000) haalOp(d.naam, true);
}

/* Ophalen met de knop, of vanzelf bij het openen van de pagina (hooguit een keer per minuut). */
let ophaler = false; const gehaald = {};
async function haalOp(naam, vanzelf) {
  if (ophaler) return;
  const sl = Partijen.SLEUTEL(), hier = () => $("#account") && Partijen.SLEUTEL() === sl, zeg = (m) => { if (hier()) $("#melding").textContent = m; };
  ophaler = true; gehaald[sl] = Date.now(); $("#account button").disabled = true; let tekst, n = 0; if (vanzelf) zeg("Kijken of er nieuwe partijen zijn…");
  try { n = await Partijen.ophalen(naam, (v, k) => { if (k || !vanzelf) zeg(`${VOL[v]}: ${k} ${k === 1 ? "partij" : "partijen"}…`); }); tekst = n ? `${n} ${n === 1 ? "nieuwe partij" : "nieuwe partijen"} opgehaald.` : "Geen nieuwe partijen."; }
  catch (f) { tekst = f instanceof TypeError ? (vanzelf ? `Geen verbinding met Lichess.${Partijen.lees(sl).lijst.length ? " Je ziet de partijen van de vorige keer." : ""}` : "Geen verbinding met Lichess. Controleer je internet en probeer het opnieuw.") : f.message; }
  ophaler = false; if (!$("#account")) return;
  if (!hier()) { toon(); return; }
  // Niet verversen als iemand net een andere naam intypt.
  if (n && (!vanzelf || $("#naam").value.trim().toLowerCase() === naam.toLowerCase())) { const y = scrollY; partijen($(".soort [aria-current]")?.hash.split("/")[2]); scrollTo(0, y); }
  $("#account button").disabled = false; zeg(tekst);
}

function partijInhoud(soort) {
  const el = $("#inhoud"); if (!el) return;
  const d = Partijen.lees(), ps = d.lijst.filter((p) => p.v === soort), S = samenvatting(ps), ander = samenvatting(d.lijst.filter((p) => p.v !== soort)), anderNaam = soort === "rapid" ? "blitz" : "rapid";
  if (!ps.length) { el.innerHTML = `<p>Geen ${VOL[soort].toLowerCase()}partijen gevonden.</p>`; return; }
  const wit = ps.filter((p) => p.k === "w"), zwart = ps.filter((p) => p.k === "b"), af = Partijen.afwijkingen(ps).slice(0, 8), open = S.ga.flatMap((p) => p.f.filter((x) => !x[5])).length, te = ps.length - S.ga.length;
  const groep = {}; for (const p of ps) { const n = p.o.split(":")[0]; (groep[p.k + n] = groep[p.k + n] || []).push(p); }
  const tabel = (k) => Object.entries(groep).filter(([n, x]) => n[0] === k && x.length > 1).sort((a, b) => b[1].length - a[1].length).slice(0, 6).map(([n, x]) => `<tr><td>${veilig(n.slice(1))}</td><td>${x.length}</td><td>${perc(x)}%</td></tr>`).join("");
  const top = Math.max(1, ...S.fasen.map((x) => x[1])), bezig = analyse?.soort === soort;
  el.innerHTML = `<dl class="cijfers"><div><dt>Partijen</dt><dd>${ps.length}</dd></div><div><dt>Score met wit</dt><dd>${perc(wit)}%</dd></div><div><dt>Score met zwart</dt><dd>${perc(zwart)}%</dd></div><div><dt>Blunders per partij</dt><dd>${S.ga.length ? metKomma(S.perPartij) : "–"}</dd></div></dl>
    <h2>Fouten in je ${VOL[soort].toLowerCase()}partijen</h2>
    ${S.ga.length ? `<p>${S.ga.length} van ${ps.length} partijen bekeken: ${S.f.length} fouten, waarvan ${S.blunders} blunders.${ander.ga.length ? ` In ${anderNaam} maak je er ${metKomma(ander.perPartij)} per partij.` : ""}</p>
      <div class="fasen">${S.fasen.map(([k, n]) => `<div><span>${FASEN[k]}</span><div class="balk"><i style="width:${n / top * 100}%"></i></div><b>${n}</b></div>`).join("")}</div>
      ${S.tijd ? `<p>${Math.round(S.tijd / S.f.length * 100)}% van je fouten maakte je met minder dan een tiende van je tijd over.</p>` : ""}` : "<p>Stockfish kan je partijen nakijken. Dat duurt per partij een aantal seconden en gebeurt op dit apparaat.</p>"}
    <div class="knoppen">${open ? `<a class="knop hoofd" href="#/partijen/${soort}/oefen">Oefen je fouten (${open})</a>` : ""}${bezig ? '<button class="knop" id="stop">Stop met nakijken</button>' : te ? `<button class="knop ${open ? "" : "hoofd"}" id="kijkna">Kijk ${Math.min(20, te)} partijen na</button>` : ""}</div><p id="voortgang" role="status" class="zetten"></p>
    <h2>Hier week je af van je openingen</h2>
    ${af.length ? `<p>Een andere zet is niet altijd slecht, maar dit is wat deze app je leert.</p><ol class="varianten">${af.map((a, n) => { const [san, k] = Object.entries(a.zetten).sort((x, y) => y[1] - x[1])[0]; return `<li><div class="metbord">${Bord.mini(Schaak.lees(a.sleutel), a.les.o.kant === "b")}<div><h3>${a.les.o.naam}</h3> <span class="zetten">${a.n}× in je partijen</span><p>Je speelde ${nl(san)}${k < a.n ? ` (${k}×)` : ""}. Geleerd: <strong>${nl(a.les.san)}</strong>. ${T(a.les.o.lijnen.find((l) => l === a.les.l).zetten[a.les.i].tekst)}</p></div></div><div class="knoppen"><button class="knop" data-af="${n}">Oefen deze zet</button></div></li>`; }).join("")}</ol>` : "<p>Geen afwijkingen gevonden in de openingen die in deze app zitten.</p>"}
    <h2>Je openingen</h2><div class="tabellen">${["w", "b"].map((k) => `<table><caption>Met ${k === "w" ? "wit" : "zwart"}</caption><thead><tr><th>Opening</th><th>Partijen</th><th>Score</th></tr></thead><tbody>${tabel(k)}</tbody></table>`).join("")}</div>`;
  for (const b of el.querySelectorAll("[data-af]")) b.onclick = () => { afOefen = af[+b.dataset.af]; location.hash = `#/partijen/${soort}/zet`; };
  if ($("#kijkna")) $("#kijkna").onclick = () => kijkNa(soort);
  if (bezig) { $("#stop").onclick = () => { analyse.stop = true; $("#stop").disabled = true; }; toonVoortgang(); }
}
const toonVoortgang = () => { if ($("#voortgang") && analyse && location.hash.includes("partijen")) $("#voortgang").textContent = `Partij ${analyse.klaar + 1} van ${analyse.totaal} wordt nagekeken…`; };

async function kijkNa(soort) {
  if (analyse) { $("#voortgang").textContent = `Er loopt nog een controle van je ${analyse.soort}partijen.`; return; }
  const sl = Partijen.SLEUTEL(), todo = Partijen.lees().lijst.filter((p) => p.v === soort && !p.f).slice(0, 20), ik = analyse = { soort, klaar: 0, totaal: todo.length, stop: false }; let fout = "";
  const ververs = () => { if (Partijen.SLEUTEL() === sl && $("#inhoud") && $(`.soort [aria-current][href$="${soort}"]`)) partijInhoud(soort); };
  ververs();
  try { for (const p of todo) { toonVoortgang(); const f = await Partijen.analyseer(p, () => !ik.stop); if (!f) break; const d = JSON.parse(localStorage.getItem(sl)), q = d?.lijst.find((x) => x.i === p.i); if (q) { q.f = f; delete q.c; Partijen.bewaar(d, sl); } ik.klaar++; } }
  catch (e) { fout = `${e.message}. Probeer het opnieuw.`; }
  analyse = null; ververs(); if (fout && $("#voortgang")) $("#voortgang").textContent = fout;
}

/* Een geleerde zet oefenen waar je in je partijen van afweek. */
let afOefen = null;
async function oefenAfwijking(soort) {
  if (!afOefen) { location.hash = `#/partijen/${soort}`; return; }
  const { les: { o, l, i } } = afOefen, z = l.zetten[i]; tafel(o, o.naam, `#/partijen/${soort}`); $(".paneel .terug").textContent = "‹ Mijn partijen";
  const bord = Bord.maak($("#bord"), (m) => vraag.zet(m)); bord.zetStelling(naarStand(l.zetten, i - 1), { zwart: o.kant === "b" });
  await wacht(500); bord.speel(Schaak.vind(bord.stelling, l.zetten[i - 1].san)); Geluid("zet"); lijst(l.zetten, i);
  const goed = await vraag(bord, o, z, blok("", `${DAME[i % 2 ? "w" : "b"]} speelt ${nl(l.zetten[i - 1].san)}`, ""), false); Opslag.antwoord(kaartId(o, z), goed); kop();
  $("#verhaal").innerHTML = blok("goed", `${goed ? "Goed" : "Dat is hem"}: ${nl(z.san)}`, T(z.tekst)); const kan = lijnen(o).includes(l);
  $("#acties").innerHTML = `<a class="knop hoofd" href="#/partijen/${soort}">Terug naar mijn partijen</a>${kan ? `<a class="knop" href="#/${o.id}/${l.id}/leer">Leer de hele variant</a>` : ""}`;
}

/* Wat de tegenstander na een foute zet doet. */
function naFout(s, a) {
  if (!a.zet) return "Dan is het pat: gelijkspel. Zoek een betere zet.";
  const wie = DAME[s.beurt], san = Schaak.schrijf(s, a.zet);
  if (san.endsWith("#")) return `${wie} zet je dan mat met ${nl(san)}. Zoek een betere zet.`;
  return `${wie} speelt dan ${nl(san)}${a.mat > 0 ? " en gaat je mat zetten" : ", en dat is vervelend voor jou"}. Zoek een betere zet.`;
}

/* Eigen fouten oefenen: Stockfish keurt ook andere goede zetten goed. */
async function oefenFouten(soort) {
  const rij = Partijen.lees().lijst.filter((p) => p.v === soort && p.f).flatMap((p) => p.f.filter((f) => !f[5]).map((f) => ({ p, f }))).slice(0, 10);
  if (!rij.length) { location.hash = `#/partijen/${soort}`; return; }
  scherm.innerHTML = ""; tafel({ naam: "Mijn partijen" }, `Fouten uit ${soort}`, `#/partijen/${soort}`);
  let opzet = () => {}, n = 0; const bord = Bord.maak($("#bord"), (z) => opzet(z));
  for (const { p, f } of rij) {
    const [i, beste] = f, zs = p.z.split(" "); let s = Schaak.begin(); for (let j = 0; j < i - 1; j++) s = Schaak.doe(s, Schaak.vind(s, zs[j]));
    bord.zetStelling(s, { zwart: p.k === "b" }); $("#acties").innerHTML = ""; $("#verhaal").innerHTML = ""; $("#balk i").style.width = `${n / rij.length * 100}%`;
    $("#zettenlijst").innerHTML = `Tegen ${veilig(p.n)}, ${new Date(p.t).toLocaleDateString("nl-NL")}. <a href="${partijLink(p, i)}" target="_blank" rel="noopener">Bekijk op Lichess</a>`;
    await wacht(500); bord.speel(Schaak.vind(s, zs[i - 1])); Geluid("zet"); s = bord.stelling;
    const goed = Schaak.vind(s, beste), intro = blok("jij", `${nummer(i)} Jij bent aan zet`, `In de partij speelde je ${nl(zs[i])}. Vind een betere zet.`); $("#verhaal").innerHTML = intro;
    await new Promise((ok) => {
      let hulp = 0; const h = document.createElement("button"); h.className = "knop"; h.id = "hint"; h.textContent = "Hint"; $("#acties").append(h);
      h.onclick = () => { if (!hulp++) { bord.hint(goed.van); h.textContent = "Laat de zet zien"; } else { bord.pijl(goed.van, goed.naar); h.remove(); } };
      const af = (z, tekst) => { bord.vrij(false); bord.speel(z); Geluid("zet"); if (!hulp) { const d = Partijen.lees(), x = d.lijst.find((q) => q.i === p.i)?.f.find((y) => y[0] === i); if (x) { x[5] = 1; Partijen.bewaar(d); } } $("#verhaal").innerHTML = blok("goed", `Goed: ${nl(Schaak.schrijf(s, z))}`, tekst); ok(); };
      opzet = async (z) => {
        const san = Schaak.schrijf(s, z); if (z.van === goed.van && z.naar === goed.naar) return af(goed, "Dit is ook de keuze van Stockfish.");
        bord.vrij(false); bord.terug(); $("#verhaal").innerHTML = intro + blok("", `Stockfish bekijkt ${nl(san)}…`, ""); const r = ronde;
        try {
          const voor = await Motor.kansVan(s), na = Schaak.doe(s, z), a = await Motor.kansVan(na); if (r !== ronde) return;
          if (voor.kans + a.kans < .08) return af(z, `Ook goed. Stockfish koos ${nl(beste)}.`);
          Geluid("fout"); $("#verhaal").innerHTML = blok("fout", san === zs[i] ? "Dat speelde je in de partij" : `${nl(san)} is niet de beste keuze`, naFout(na, a));
        } catch (e) { $("#verhaal").innerHTML = blok("fout", "Stockfish is niet beschikbaar", "Alleen de beste zet telt nu."); }
        bord.vrij(true);
      };
      bord.vrij(true);
    });
    n++; $("#acties").innerHTML = '<button class="knop hoofd" id="verder">Verder</button>'; await new Promise((ok) => { $("#verder").onclick = ok; });
  }
  Geluid("klaar"); $("#balk i").style.width = "100%"; $("#zettenlijst").textContent = ""; $("#verhaal").innerHTML = blok("klaar", "Ronde klaar", "Fouten die je zonder hint oplost, komen niet meer terug.");
  $("#acties").innerHTML = `<a class="knop hoofd" href="#/partijen/${soort}">Terug naar mijn partijen</a>`;
}

/* Na een variant doorspelen tegen Stockfish. */
const NIVEAUS = [["Makkelijk", 0, "depth 2"], ["Gemiddeld", 5, "depth 6 movetime 300"], ["Sterk", 20, "movetime 700"]];
let niveau = null;
async function doorspelen(o, l) {
  tafel(o, "Speel verder", `#/${o.id}`); if (niveau === null) niveau = Opslag.kind ? 0 : 1;
  const zwart = o.kant === "b", bord = Bord.maak($("#bord"), (z) => { bord.vrij(false); bord.speel(z); Geluid("zet"); beurt(); }), gezien = {}, zs = zettenVan(l); $("#balk").hidden = true;
  bord.zetStelling(naarStand(zs, zs.length), { zwart }); const r = ronde; let klaar = false;
  $("#acties").innerHTML = `<label>Niveau <select id="niveau">${NIVEAUS.map((n, i) => `<option value="${i}" ${i === niveau ? "selected" : ""}>${n[0]}</option>`).join("")}</select></label><button class="knop" id="weer">Opnieuw</button>`;
  $("#niveau").onchange = (e) => { niveau = +e.target.value; }; $("#weer").onclick = toon;
  async function beurt() {
    const s = bord.stelling, k = Schaak.sleutel(s), stukken = s.bord.filter((x) => x && !"kK".includes(x)); gezien[k] = (gezien[k] || 0) + 1;
    let uit = ""; if (!Schaak.zetten(s).length) uit = Schaak.schaak(s) ? (s.beurt === o.kant ? "Stockfish zet je mat" : "Schaakmat, jij wint!") : "Pat, gelijkspel"; else if (gezien[k] >= 3) uit = "Drie keer dezelfde stelling, gelijkspel"; else if (!stukken.length || (stukken.length === 1 && /[nb]/i.test(stukken[0]))) uit = "Te weinig stukken om mat te zetten, gelijkspel";
    if (uit) { if (!klaar) Geluid("klaar"); klaar = true; $("#verhaal").innerHTML = blok("klaar", uit, ""); return; }
    if (s.beurt === o.kant) { $("#verhaal").innerHTML = blok("jij", "Jij bent aan zet", "Kies je eigen plan."); bord.vrij(true); return; }
    $("#verhaal").innerHTML = blok("", "Stockfish denkt na…", "");
    try { const [, sterk, go] = NIVEAUS[niveau], [a] = await Promise.all([Motor.vraag(s, go, sterk), new Promise((ok) => setTimeout(ok, 500))]); if (r !== ronde) return; bord.speel(a.zet); Geluid("zet"); beurt(); }
    catch (e) { if (r === ronde) $("#verhaal").innerHTML = blok("fout", "Stockfish kon niet laden", "Controleer je internet en druk op Opnieuw."); }
  }
  beurt();
}
