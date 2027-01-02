/* Eigen Lichess-partijen: ophalen, vergelijken met de geleerde openingen, fouten zoeken met Stockfish. Rapid en blitz blijven altijd apart. */
const Partijen = (() => {
  const SLEUTEL = () => `schaakpret.partijen.${Opslag.id}`, MAX = 200;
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
    const sl = p.k + p.i; if (afCache.has(sl)) return afCache.get(sl);
    const b = maakBoek(); let s = Schaak.begin(), uit = null, i = 0;
    for (const san of p.z.split(" ").slice(0, 30)) {
      const z = Schaak.vind(s, san); if (!z) break;
      if (s.beurt === p.k) { const sl = Schaak.sleutel(s), les = b.get(p.k + sl); if (les && !les.some((x) => x.san.replace(/[+#]/g, "") === san.replace(/[+#]/g, ""))) { uit = { sleutel: sl, les: les[0], san, i }; break; } }
      s = Schaak.doe(s, z); i++;
    }
    afCache.set(sl, uit); return uit;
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
  /* Wat de tegenstander speelt op het moment dat een opening zijn naam krijgt. Geeft per antwoord { san, s, na, ps: [{ p, mijn, i }] }. */
  function antwoorden(ps, o) {
    const doel = Schaak.sleutel(naarStand(o.lijnen[0].zetten, beginStand(o))), m = new Map(); let n = 0;
    for (const p of ps) {
      if (p.k !== o.kant) continue; const zs = p.z.split(" "); let s = Schaak.begin();
      for (let i = 0; i < Math.min(zs.length, beginStand(o) + 5); i++) {
        if (s.beurt !== o.kant && Schaak.sleutel(s) === doel) { const na = Schaak.doe(s, Schaak.vind(s, zs[i])), san = zs[i]; n++; if (!m.has(san)) m.set(san, { san, na, ps: [] }); m.get(san).ps.push({ p, mijn: zs[i + 1], i: i + 1 }); break; }
        const z = Schaak.vind(s, zs[i]); if (!z) break; s = Schaak.doe(s, z);
      }
    }
    return { n, lijst: [...m.values()].sort((a, b) => b.ps.length - a.ps.length) };
  }
  return { lees, bewaar, ophalen, antwoorden, afwijkingen, analyseer, SLEUTEL };
})();

/* ---------- Schermen ---------- */
const VOL = { rapid: "Rapid", blitz: "Blitz" }, FASEN = { opening: "Opening", midden: "Middenspel", eind: "Eindspel" };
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
  scherm.innerHTML = `${tabs("partijen")}<h1>Mijn Lichess-partijen</h1>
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
    ${eigenBlok(ps, soort)}
    <h2>Fouten in je ${VOL[soort].toLowerCase()}partijen</h2>
    ${S.ga.length ? `<p>${S.ga.length} van ${ps.length} partijen bekeken: ${S.f.length} fouten, waarvan ${S.blunders} blunders.${ander.ga.length ? ` In ${anderNaam} maak je er ${metKomma(ander.perPartij)} per partij.` : ""}</p>
      <div class="fasen">${S.fasen.map(([k, n]) => `<div><span>${FASEN[k]}</span><div class="balk"><i style="width:${n / top * 100}%"></i></div><b>${n}</b></div>`).join("")}</div>
      ${S.tijd ? `<p>${Math.round(S.tijd / S.f.length * 100)}% van je fouten maakte je met minder dan een tiende van je tijd over.</p>` : ""}` : "<p>Stockfish kan je partijen nakijken. Dat duurt per partij een aantal seconden en gebeurt op dit apparaat.</p>"}
    <div class="knoppen">${open ? `<a class="knop hoofd" href="#/partijen/${soort}/oefen">Oefen je fouten (${open})</a>` : ""}${bezig ? '<button class="knop" id="stop">Stop met nakijken</button>' : te ? `<button class="knop ${open ? "" : "hoofd"}" id="kijkna">Kijk ${te === 1 ? "1 partij" : `${Math.min(20, te)} partijen`} na</button>` : ""}</div><p id="voortgang" role="status" class="zetten"></p>
    ${zwakBlok(S.ga)}
    ${(() => { const os = OPENINGEN.map((o) => [o, Partijen.antwoorden(ps, o).n]).filter((x) => x[1] >= 5).sort((a, b) => b[1] - a[1]); return os.length ? `<h2>Wat je tegenstanders spelen</h2><p>Bekijk per opening welke antwoorden je krijgt en wat je daar het beste tegen doet.</p><div class="knoppen">${os.map(([o, n]) => `<a class="knop" href="#/partijen/${soort}/tegen-${o.id}">${o.naam} (${n} partijen)</a>`).join("")}</div>` : ""; })()}
    <h2>Hier week je het vaakst af van je openingen</h2>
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

/* Per opening: welke antwoorden krijg je, hoe ging dat, en wat kun je het beste doen? */
async function tegenstanders(soort, id) {
  const o = OPENINGEN.find((x) => x.id === id), d = Partijen.lees(), ps = d.lijst.filter((p) => p.v === soort), r = ronde, terug = `#/partijen/${soort}`; if (!o || !VOL[soort]) { location.hash = "#/partijen"; return; }
  const { n, lijst: alles } = Partijen.antwoorden(ps, o), vaak = alles.filter((a) => a.ps.length > 1), eens = alles.filter((a) => a.ps.length === 1), zwart = o.kant === "b", plies = beginStand(o);
  for (const a of vaak) {
    const t = {}; for (const x of a.ps) if (x.mijn) (t[x.mijn] = t[x.mijn] || []).push(x.p); a.mijn = Object.entries(t).sort((x, y) => y[1].length - x[1].length);
    const sl = Schaak.sleutel(a.na); for (const l of lijnen(o)) { const i = l.zetten.findIndex((z) => z.voor === sl); if (i >= 0 && !a.les) a.les = { l, z: l.zetten[i] }; }
  }
  const tegenzet = (san) => `${nummer(plies)} ${nl(san)}`.replace(/… /, "…").replace(/\. /, ".");
  scherm.innerHTML = `<a class="terug" href="${terug}">‹ Mijn partijen</a><h1>${o.naam}: wat speelt je tegenstander?</h1>
    <nav class="modus soort" aria-label="Speeltempo">${Object.keys(VOL).map((v) => `<a href="#/partijen/${v}/tegen-${o.id}" ${v === soort ? 'aria-current="page"' : ""}>${VOL[v]} <small>${Partijen.antwoorden(d.lijst.filter((p) => p.v === v), o).n}</small></a>`).join("")}</nav>
    ${n ? `<p>In ${n} van je laatste ${ps.length} ${soort}partijen kwam ${o.zetten} op het bord. Je scoorde ${perc(alles.flatMap((a) => a.ps.map((x) => x.p)))}%.</p>` : `<p>Deze opening komt niet voor in je laatste ${soort}partijen.</p>`}
    <p id="voortgang" role="status" class="zetten"></p>
    <ol class="varianten tegen">${vaak.map((a, i) => `<li><div class="metbord">${Bord.mini(a.na, zwart)}<div><h3>${tegenzet(a.san)}</h3> <span class="zetten">${a.ps.length}× (${Math.round(a.ps.length / n * 100)}%), jouw score ${perc(a.ps.map((x) => x.p))}%</span>
      <p>Jij speelde ${a.mijn.slice(0, 3).map(([san, x]) => `${nl(san)} (${x.length}×, ${perc(x)}%)`).join(", ")}.</p><div id="advies${i}">${a.les ? advies(a) : '<p class="advies">Stockfish zoekt de beste zet…</p>'}</div><p id="tien${i}"></p></div></div>
      ${a.les ? `<div class="knoppen"><a class="knop" href="#/${o.id}/${a.les.l.id}/leer">Leer deze variant</a></div>` : ""}</li>`).join("")}</ol>
    ${eens.length ? `<p>Eén keer gezien: ${eens.map((a) => nl(a.san)).join(", ")}.</p>` : ""}
    ${vaak.length ? '<p class="zetten">Bij minder dan tien partijen zegt een score nog weinig. Bij evaluaties is + beter voor wit en − beter voor zwart.</p>' : ""}`;
  const meld = (t) => { if (r === ronde) $("#voortgang").textContent = t; };
  try {
    meld("Stockfish vergelijkt je zetten…");
    for (const [i, a] of vaak.entries()) {
      const b = await Motor.kansVan(a.na, "depth 15 movetime 1200"), best = a.les ? Schaak.vind(a.na, a.les.z.san) : b.zet; if (r !== ronde) return; if (!best) continue;
      const na = async (z) => waarde(await Motor.kansVan(Schaak.doe(a.na, z), "depth 14 movetime 1000"), true);
      const w = await na(best), jij = a.mijn[0]?.[0], jz = jij && Schaak.vind(a.na, jij), wj = !jz ? null : jz.van === best.van && jz.naar === best.naar ? w : await na(jz); if (r !== ronde) return;
      if (!a.les) a.vrij = { san: Schaak.schrijf(a.na, best), reden: Uitleg.zin(a.na, best, { lijn: b.lijn.slice(1), opening: true }) };
      $(`#advies${i}`).innerHTML = advies(a, w, wj, jij);
    }
    // Hoe stond je na tien zetten? Zo zie je of het aan de opening ligt.
    const M = Partijen.SLEUTEL(), todo = vaak.flatMap((a) => a.ps.map((x) => x.p)).filter((p) => p.m === undefined && p.z.split(" ").length > 20); let k = 0; const erbij = {};
    const opslaan = () => { const e = Partijen.lees(M); for (const p of e.lijst) if (erbij[p.i] !== undefined) p.m = erbij[p.i]; Partijen.bewaar(e, M); };
    const toonTien = () => vaak.forEach((a, i) => { const m = a.ps.map((x) => x.p.m).filter((x) => x !== undefined); if (!m.length) return; const g = m.reduce((t, x) => t + Math.max(-500, Math.min(500, x)), 0) / m.length;
      const sc = perc(a.ps.map((x) => x.p)); $(`#tien${i}`).textContent = `Na tien zetten stond je gemiddeld ${waardeTekst({ cp: g, mat: 0 }, zwart)}. ${g >= 30 ? (sc < 50 ? "De opening ging goed; je verloor het later in de partij." : "De opening ging goed.") : g > -50 ? (sc < 45 ? "Dat is ongeveer gelijk; het ging vooral later mis." : "Dat is ongeveer gelijk.") : "Hier kom je slecht uit de opening. Leer deze variant als eerste."}`; });
    for (const p of todo) { meld(`Stelling na tien zetten: partij ${++k} van ${todo.length}…`); const s = naarSpel(p.z.split(" "), 20), e = await Motor.kansVan(s, "depth 11 movetime 300"); p.m = erbij[p.i] = Math.max(-2000, Math.min(2000, (e.mat ? Math.sign(e.mat) * 2000 : e.cp) * (s.beurt === p.k ? 1 : -1))); if (r !== ronde) { opslaan(); return; } }
    if (k) opslaan(); toonTien(); meld("");
  } catch (e) { meld("Stockfish is niet beschikbaar; je ziet alleen het advies uit de app."); }
}
function advies(a, w, wj, jij) {
  const san = a.les ? a.les.z.san : a.vrij.san, tekst = a.les ? T(a.les.z.tekst) : a.vrij.reden, zelfde = jij && jij.replace(/[+#]/g, "") === san.replace(/[+#]/g, ""); let oordeel = "";
  if (w && wj) { const zw = a.na.beurt === "b", v = (x) => (x.mat ? Math.sign(x.mat) * 2000 : x.cp), scheelt = v(w) - v(wj); oordeel = zelfde ? " Dat speel je al, prima." : scheelt >= 40 ? ` Dat is ${waardeTekst(w, zw)}, tegen ${waardeTekst(wj, zw)} na jouw ${nl(jij)}.` : ` Jouw ${nl(jij)} is ook goed (${waardeTekst(wj, zw)}, tegen ${waardeTekst(w, zw)}).`; }
  return `<p class="advies"><strong>Advies: ${nl(san)}.</strong> ${tekst}${oordeel}</p>`;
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
function naFout(s, a, vorige) {
  if (!a.zet) return Schaak.schaak(s) ? "" : "Dan is het pat: gelijkspel. Zoek een betere zet.";
  const wie = DAME[s.beurt], san = Schaak.schrijf(s, a.zet);
  if (san.endsWith("#")) return `${wie} zet je dan mat met ${nl(san)}. Zoek een betere zet.`;
  const reden = Uitleg.zin(s, a.zet, { lijn: a.lijn.slice(1), mat: a.mat, vorige }, false);
  return `${wie} speelt dan ${nl(san)}${reden && !/^Dat slaat .* terug\.$/.test(reden) ? `. ${reden}` : ", en dat is vervelend voor jou."} Zoek een betere zet.`;
}

/* Evaluatie vanuit de speler, om mee te rekenen; op het scherm is + beter voor wit (zwart = de speler heeft zwart). r = uitkomst van Motor.kansVan, om = de tegenstander is daar aan zet. */
const waarde = (r, om) => ({ cp: om ? -r.cp : r.cp, mat: !om ? r.mat : r.mat < 0 ? 1 - r.mat : -r.mat });
function waardeTekst({ cp, mat }, zwart) {
  if (mat) return mat > 0 ? `mat in ${mat}` : `jij gaat mat in ${-mat}`;
  if (Math.abs(cp) >= 10000) return cp > 0 ? "mat" : "jij staat mat";
  const p = Math.round((zwart ? -cp : cp) / 10) / 10; return (p > 0 ? "+" : p < 0 ? "−" : "") + metKomma(Math.abs(p));
}
const waardeRij = (kop, zet, w, zwart, klas = "") => `<div class="${klas}"><dt>${kop}</dt><dd>${zet}</dd><dd>${w ? waardeTekst(w, zwart) : "…"}</dd></div>`;

const naarSpel = (zs, tot) => { let s = Schaak.begin(); for (let j = 0; j < tot; j++) s = Schaak.doe(s, Schaak.vind(s, zs[j])); return s; };

/* Eigen fouten oefenen: Stockfish keurt ook andere goede zetten goed. */
async function oefenFouten(soort) {
  const rij = Partijen.lees().lijst.filter((p) => p.v === soort && p.f).flatMap((p) => p.f.filter((f) => !f[5]).map((f) => ({ p, f }))).slice(0, 10);
  if (!rij.length) { location.hash = `#/partijen/${soort}`; return; }
  scherm.innerHTML = ""; tafel({ naam: "Mijn partijen" }, `Fouten uit ${soort}`, `#/partijen/${soort}`);
  let opzet = () => {}, n = 0; const bord = Bord.maak($("#bord"), (z) => opzet(z));
  for (const { p, f } of rij) {
    const [i, beste] = f, zs = p.z.split(" "); let s = naarSpel(zs, i - 1);
    bord.zetStelling(s, { zwart: p.k === "b" }); $("#acties").innerHTML = ""; $("#verhaal").innerHTML = ""; $("#balk i").style.width = `${n / rij.length * 100}%`;
    $("#zettenlijst").innerHTML = `Tegen ${veilig(p.n)}, ${new Date(p.t).toLocaleDateString("nl-NL")}. <a href="${partijLink(p, i)}" target="_blank" rel="noopener">Bekijk op Lichess</a>`;
    await wacht(500); bord.speel(Schaak.vind(s, zs[i - 1])); Geluid("zet"); s = bord.stelling;
    const goed = Schaak.vind(s, beste), intro = blok("jij", `${nummer(i)} Jij bent aan zet`, `In de partij speelde je ${nl(zs[i])}. Vind een betere zet.`); $("#verhaal").innerHTML = intro;
    // Evaluaties: jouw zet uit de partij, de beste zet en wat je nu probeert
    const slag = (z) => ({ slag: z.slag, naar: z.naar }), toen = Schaak.vind(s, zs[i]), W = { jij: null, best: null }, r0 = ronde, nu = n, bezig = () => r0 === ronde && nu === n; let poging = "", af0 = false, weg = false;
    const tabel = () => { $("#waarde")?.remove(); $("#waardeuitleg")?.remove(); if (weg) return; $("#verhaal").insertAdjacentHTML("beforeend", `<dl id="waarde">${waardeRij("In de partij", nl(zs[i]), W.jij, p.k === "b")}${poging}${waardeRij("Beste zet", af0 ? nl(beste) : "?", W.best, p.k === "b", "best")}</dl><p class="kort" id="waardeuitleg">Volgens Stockfish. + is beter voor wit, − is beter voor zwart.</p>`); };
    const verhaal = (h) => { $("#verhaal").innerHTML = h; tabel(); }; tabel();
    const beter = (w) => { const v = (x) => (x.mat ? Math.sign(x.mat) * (20000 - Math.abs(x.mat)) : x.cp); if (!W.best || v(w) > v(W.best)) W.best = w; };
    const meting = (async () => { const na = Schaak.doe(s, goed), b = await Motor.kansVan(na), p = await Motor.kansVan(Schaak.doe(s, toen)); W.jij = waarde(p, true); beter(waarde(b, true)); if (bezig()) tabel(); return b; })().catch(() => { weg = true; if (bezig()) tabel(); });
    const vorigeZet = slag(Schaak.vind(naarSpel(zs, i - 1), zs[i - 1])), reden = (z, a) => Uitleg.zin(s, z, { lijn: a.lijn, mat: a.mat < 0 ? -a.mat + 1 : 0, vorige: vorigeZet, opening: i < 24 });
    await new Promise((ok) => {
      let hulp = 0; const h = document.createElement("button"); h.className = "knop"; h.id = "hint"; h.textContent = "Hint"; $("#acties").append(h);
      h.onclick = () => { if (!hulp++) { bord.hint(goed.van); h.textContent = "Laat de zet zien"; } else { bord.pijl(goed.van, goed.naar); h.remove(); } };
      const af = (z, tekst) => { bord.vrij(false); bord.speel(z); Geluid("zet"); if (!hulp) { const d = Partijen.lees(), x = d.lijst.find((q) => q.i === p.i)?.f.find((y) => y[0] === i); if (x) { x[5] = 1; Partijen.bewaar(d); } } af0 = true; poging = z === goed ? "" : poging; verhaal(blok("goed", `Goed: ${nl(Schaak.schrijf(s, z))}`, tekst)); ok(); };
      opzet = async (z) => {
        const san = Schaak.schrijf(s, z); if (z.van === goed.van && z.naar === goed.naar) { const kop = "Dit is ook de keuze van Stockfish."; af(goed, kop); meting.then((a) => { const t = a && bezig() && reden(goed, a); if (t) verhaal(blok("goed", `Goed: ${nl(beste)}`, `${t} ${kop}`)); }); return; }
        bord.vrij(false); bord.terug(); poging = ""; verhaal(intro + blok("", `Stockfish bekijkt ${nl(san)}…`, "")); const r = ronde;
        try {
          const voor = await Motor.kansVan(s), na = Schaak.doe(s, z), a = await Motor.kansVan(na); if (r !== ronde) return; const w = waarde(a, true); beter(w); if (san !== zs[i]) poging = waardeRij("Nu geprobeerd", nl(san), w, p.k === "b");
          if (voor.kans + a.kans < .08) return af(z, `${reden(z, a)} Ook goed. Stockfish koos ${nl(beste)}.`.trim());
          Geluid("fout"); verhaal(blok("fout", san === zs[i] ? "Dat speelde je in de partij" : `${nl(san)} is niet de beste keuze`, naFout(na, a, slag(z))));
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

/* Na een variant doorspelen tegen Stockfish, met een oordeel over elke eigen zet. */
const NIVEAUS = [["Makkelijk", 0, "depth 2"], ["Gemiddeld", 5, "depth 6 movetime 300"], ["Sterk", 20, "movetime 700"]];
let niveau = null;
async function doorspelen(o, l) {
  tafel(o, "Speel verder", `#/${o.id}`); if (niveau === null) niveau = Opslag.kind ? 0 : 1; $("#balk").hidden = true;
  const r = ronde, ik = o.kant, zwart = ik === "b", zs = zettenVan(l), begin = naarStand(zs, zs.length), spel = [], bord = Bord.maak($("#bord"), (z) => { if (s.beurt === ik && !kijkt) doe(z); });
  /* nr verandert bij elke zet en elke terugname; wat daarvoor is uitgerekend, telt dan niet meer. */
  let s = begin, nr = 0, kijkt = false, klonk = false; bord.zetStelling(s, { zwart }); balkHier()(evalVan(o, l, zs.length), zwart);
  const teken = (x) => (x.weg >= .3 ? "??" : x.weg >= .2 ? "?" : ""), eigen = () => spel.some((x) => x.s.beurt === ik);
  const regel = () => { $("#zettenlijst").textContent = reeks([...zs.map((z) => z.san), ...spel.map((x) => x.san + teken(x))]); };
  /* Wat de laatste eigen zet waard was. */
  const oordeel = () => {
    const x = spel.filter((y) => y.s.beurt === ik).pop(); if (!x) return ""; if (x.weg === undefined) return blok("", `Jouw zet ${nl(x.san)}`, x.stuk ? "" : "Wordt nagekeken…");
    const beste = x.beste && Schaak.schrijf(x.s, x.beste), zelfde = beste === x.san, fout = x.weg >= .2;
    return blok(fout ? "fout" : x.weg >= .1 ? "" : "goed", `Jouw zet ${nl(x.san)}: ${zelfde ? "de beste zet" : x.weg >= .3 ? "een blunder" : fout ? "een fout" : x.weg >= .1 ? "niet de beste" : "goed"}`, !zelfde && x.weg >= .1 && beste ? `Beter was <b>${nl(beste)}</b>. Stand ${waardeTekst(x.w, zwart)} in plaats van ${waardeTekst(x.top, zwart)}.` : "");
  };
  const uitslag = () => {
    const st = s.bord.filter((x) => x && !"kK".includes(x)), k = Schaak.sleutel(s);
    if (!Schaak.zetten(s).length) return Schaak.schaak(s) ? (s.beurt === ik ? "Stockfish zet je mat" : "Schaakmat, jij wint!") : "Pat, gelijkspel";
    if ([...spel.map((x) => x.s), s].filter((t) => Schaak.sleutel(t) === k).length >= 3) return "Drie keer dezelfde stelling, gelijkspel";
    return !st.length || (st.length === 1 && /[nb]/i.test(st[0])) ? "Te weinig stukken om mat te zetten, gelijkspel" : "";
  };
  function toonBeurt() {
    const uit = uitslag(), x = spel[spel.length - 1], vorige = x && x.s.beurt !== ik ? `Stockfish speelde ${nl(x.san)}.` : "", aanZet = s.beurt === ik;
    $("#verhaal").innerHTML = (uit ? blok("klaar", uit, vorige) : aanZet ? blok("jij", Schaak.schaak(s) ? "Je staat schaak" : "Jij bent aan zet", vorige || "Kies je eigen plan.") : blok("", "Stockfish denkt na…", "")) + oordeel(); regel();
    $("#terugzet").disabled = !eigen(); $("#beste").disabled = !!uit || !aanZet; $("#bekijk").disabled = !spel.length; if (uit && !klonk) Geluid("klaar"); klonk = !!uit; return uit;
  }
  async function beurt() {
    const n = ++nr, weg = () => r !== ronde || n !== nr, laatst = spel[spel.length - 1]; bord.pijl(); bord.vrij(false); const uit = toonBeurt(); toonStand(s, zwart);
    if (!uit && s.beurt === ik) { bord.vrij(true); return; }
    if (laatst?.s.beurt === ik && laatst.weg === undefined) {
      const [a, b] = await Promise.all([meetStand(laatst.s), meetStand(s)]); if (a && b) { laatst.beste = a.zet; laatst.weg = a.zet && Schaak.schrijf(laatst.s, a.zet) === laatst.san ? 0 : a.kans + b.kans; laatst.w = waarde(b, true); laatst.top = waarde(a); } else laatst.stuk = true;
      if (weg()) return; toonBeurt();
    }
    if (uit) return;
    try { const [, sterk, go] = NIVEAUS[niveau], [a] = await Promise.all([Motor.vraag(s, go, sterk), new Promise((ok) => setTimeout(ok, 400))]); if (!weg()) doe(a.zet); }
    catch { if (!weg()) $("#verhaal").innerHTML = blok("fout", "Stockfish kon niet laden", "Controleer je internet en druk op Opnieuw."); }
  }
  function doe(z) { spel.push({ s, z, san: Schaak.schrijf(s, z) }); bord.speel(z); Geluid("zet"); s = Schaak.doe(s, z); beurt(); }
  /* Terug tot en met de laatste eigen zet, ook als Stockfish nog denkt of de partij uit is. */
  function terug() { if (!eigen()) return; let x; do { x = spel.pop(); } while (x.s.beurt !== ik); s = x.s; stand(); beurt(); }
  const stand = () => { const x = spel[spel.length - 1] || zs.length && { z: Schaak.vind(naarStand(zs, zs.length - 1), zs[zs.length - 1].san) }; bord.zetStelling(s, { zwart, laatste: x ? [x.z.van, x.z.naar] : [] }); };
  async function beste() { const n = nr, a = await meetStand(s); if (r !== ronde || n !== nr || !a?.zet || kijkt) return; bord.pijl(a.zet.van, a.zet.naar); $("#verhaal").innerHTML = blok("jij", `De beste zet is ${nl(Schaak.schrijf(s, a.zet))}`, `Stand ${waardeTekst(waarde(a), zwart)}. ${a.lijn.length > 1 ? `Verwacht vervolg: ${a.lijn.slice(0, 5).reduce((u, z) => ({ s: Schaak.doe(u.s, z), t: [...u.t, nl(Schaak.schrijf(u.s, z))] }), { s, t: [] }).t.join(" ")}.` : ""}`) + oordeel(); }
  /* De hele partij doorlopen en daarna verder spelen waar je was. */
  async function bekijk() {
    kijkt = true; nr++; bord.vrij(false); bord.pijl(); $("#verhaal").innerHTML = blok("", "Partij bekijken", "Loop met de knoppen of de pijltjestoetsen door de zetten. De pijl wijst de beste zet aan.");
    const alle = [...zetRij(Schaak.begin(), zs.map((_, i) => Schaak.vind(naarStand(zs, i), zs[i].san))), ...spel], ga = naspelen(bord, alle, zwart, meetStand), n = nr;
    $("#acties").innerHTML = '<button class="knop hoofd" id="verder">Verder spelen</button>'; $("#verder").onclick = () => { kijkt = false; stopNaspelen(); knoppen(); stand(); beurt(); };
    for (let i = zs.length; i < alle.length; i++) { const x = alle[i]; if (x.weg === undefined) { const a = await meetStand(x.s), b = await meetStand(Schaak.doe(x.s, x.z)); if (r !== ronde || n !== nr) return; if (a && b) { x.beste = a.zet; x.weg = a.zet && Schaak.schrijf(x.s, a.zet) === x.san ? 0 : a.kans + b.kans; x.w = waarde(b, true); x.top = waarde(a); } } if (x.weg >= .1) ga.merk(i); }
  }
  function knoppen() {
    $("#acties").innerHTML = `<button class="knop hoofd" id="terugzet">Zet terug</button><button class="knop" id="beste">Beste zet</button><button class="knop" id="bekijk">Bekijk partij</button><button class="knop" id="weer">Opnieuw</button><label>Niveau <select id="niveau">${NIVEAUS.map((n, i) => `<option value="${i}" ${i === niveau ? "selected" : ""}>${n[0]}</option>`).join("")}</select></label>`;
    $("#terugzet").onclick = terug; $("#beste").onclick = beste; $("#bekijk").onclick = bekijk; $("#weer").onclick = toon; $("#niveau").onchange = (e) => { niveau = +e.target.value; };
  }
  knoppen(); beurt();
}
