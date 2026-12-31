/* Leren van je eigen partijen: waar hield de geleerde opening op, en wat had je daar moeten spelen? */
const Eigen = (() => {
  const leert = (x) => lijnen(x.o).includes(x.l); // hoort bij wat deze speler oefent
  let boek, na; const kaal = (san) => san.replace(/[+#]/g, "");
  /* boek: elke geleerde eigen zet per stelling. na: stellingen na een eigen zet, vanaf de zet die de opening zijn naam geeft. */
  function maak() {
    if (boek) return; boek = new Map(); na = new Map(); const erbij = (m, k, x) => { if (!m.has(k)) m.set(k, []); m.get(k).push(x); };
    for (const o of OPENINGEN) for (const l of o.lijnen) l.zetten.forEach((z, i) => { if (!eigenZet(o, i)) return; const x = { o, l, i, san: z.san }; erbij(boek, o.kant + z.voor, x); if (i >= beginStand(o) - 1) erbij(na, o.kant + z.na, x); });
  }
  /* Het moment waarop deze partij het boek verliet. soort: "jij" week af, "hij" speelde iets zonder variant, of "eind" van de variant. */
  const cache = new Map();
  function moment(p) {
    const sl = `${Opslag.speler.id}/${p.k}/${p.i}`; if (cache.has(sl)) return cache.get(sl); maak(); const zs = p.z.split(" ").slice(0, 34); let s = Schaak.begin(), plek = null, uit = null;
    for (const [i, san] of zs.entries()) {
      const z = Schaak.vind(s, san); if (!z) break; const k = Schaak.sleutel(s), nieuw = Schaak.doe(s, z), kn = Schaak.sleutel(nieuw);
      if (s.beurt === p.k) {
        const les = boek.get(p.k + k), echt = les?.filter((x) => x.i >= beginStand(x.o));
        if (les?.some((x) => kaal(x.san) === kaal(san))) plek = na.get(p.k + kn) || null;
        else if (echt?.length) { uit = { soort: "jij", i, san, les: echt.find((x) => plek?.some((q) => q.l === x.l) && leert(x)) || echt.find(leert) || echt[0], sleutel: p.k + k }; break; } else plek = null;
      } else if (plek && !boek.has(p.k + kn)) {
        const verder = plek.find((x) => x.i + 1 < x.l.zetten.length); uit = { soort: verder ? "hij" : "eind", i, san, les: verder || plek[0], sleutel: p.k + kn, mijn: zs[i + 1] }; break;
      }
      s = nieuw;
    }
    cache.set(sl, uit); return uit;
  }
  /* Momenten om te oefenen, de laatst gespeelde eerst. Wat al goed ging, komt pas terug als het na die tijd weer gebeurt. */
  const LAATSTE = 80, klaar = () => (Opslag.pad.eigen = Opslag.pad.eigen || {});
  function open(ps) {
    const m = new Map(); for (const p of [...ps].sort((a, b) => b.t - a.t).slice(0, LAATSTE)) { const x = moment(p); if (!x || x.soort === "eind" || (x.soort === "hij" && !x.mijn)) continue; if (!m.has(x.sleutel)) m.set(x.sleutel, { ...x, p, n: 0 }); m.get(x.sleutel).n++; }
    return [...m.values()].filter((x) => x.p.t / 1000 > (klaar()[x.sleutel] || 0));
  }
  return { moment, open, af(x) { klaar()[x.sleutel] = Math.floor(Date.now() / 1000); Opslag.bewaar(); } };
})();

const eigenWanneer = (p) => `tegen ${veilig(p.n)} op ${new Date(p.t).toLocaleDateString("nl-NL", { day: "numeric", month: "long" })}`;
/* Bij de openingen: alleen als er iets te oefenen is. */
function eigenRij() {
  const d = Partijen.lees(), [soort, n] = ["rapid", "blitz"].map((v) => [v, Eigen.open(d.lijst.filter((p) => p.v === v)).length]).sort((a, b) => (b[1] > 0) - (a[1] > 0))[0]; if (!n) return "";
  return `<div class="mixrij"><div><h3>Leren van je eigen partijen</h3><p>${n === 1 ? "Een moment" : `${n} momenten`} uit je laatste ${soort}partijen waar je geleerde opening ophield.</p></div><a class="knop" href="#/partijen/${soort}/leer">Oefenen</a></div>`;
}
/* Op de pagina met partijen: de laatste partijen en waar je opening ophield. */
function eigenBlok(ps, soort) {
  const laatste = [...ps].sort((a, b) => b.t - a.t).map((p) => [p, Eigen.moment(p)]).filter((x) => x[1]).slice(0, 6), n = Eigen.open(ps).length; if (!laatste.length) return "";
  const zin = (p, { soort: wat, i, san, les, mijn }) => `Zet ${Math.floor(i / 2) + 1}: ${wat === "jij" ? `jij speelde ${nl(san)}, in de app leer je <b>${nl(les.san)}</b>.` : wat === "hij" ? `${DAME[p.k === "w" ? "b" : "w"].toLowerCase()} speelde ${nl(san)}, daar is geen variant voor.${mijn ? ` Jij antwoordde ${nl(mijn)}.` : ""}` : `je speelde ${les.l.naam} helemaal uit. Goed onthouden!`}`;
  return `<h2>Leren van je laatste partijen</h2><p>Tot waar volgde je de openingen uit deze app?</p>
    <ul class="mist eigen">${laatste.map(([p, x]) => `<li><div><strong>${x.les.o.naam}</strong> <span class="zetten">${eigenWanneer(p)}, ${p.r === 1 ? "gewonnen" : p.r ? "gelijk" : "verloren"}</span><p>${zin(p, x)}</p></div><a href="${partijLink(p, x.i + 1)}" target="_blank" rel="noopener">Lichess</a></li>`).join("")}</ul>
    <div class="knoppen">${n ? `<a class="knop hoofd" href="#/partijen/${soort}/leer">Oefen deze momenten (${n})</a>` : "<p>Je hebt alle momenten geoefend. Speel een nieuwe partij, dan kijken we weer.</p>"}</div>`;
}

async function leerEigen(soort) {
  const terug = `#/partijen/${soort}`; if (!VOL[soort]) { location.replace("#/partijen"); return; }
  const rij = Eigen.open(Partijen.lees().lijst.filter((p) => p.v === soort)), r = ronde, voor = alleSterren(), MAX = 8; if (!rij.length) { location.replace(terug); return; }
  tafel({ naam: "Mijn partijen" }, "Leren van je partijen", terug); $(".paneel .terug").textContent = "‹ Mijn partijen";
  const bord = Bord.maak($("#bord"), (z) => vraag.zet(z)), balk = evalBalk(); let gedaan = 0, inEens = 0, stuk = false;
 
  for (const x of rij) {
    if (gedaan >= MAX) break;
    const { p, i, les: { o, l } } = x, zwart = p.k === "b", zs = p.z.split(" "), hij = x.soort === "hij", mijn = hij ? i + 1 : i, vorige = mijn - 1, s = naarSpel(zs, mijn), toen = Schaak.vind(s, zs[mijn]); if (!toen) continue;
    /* Hoe goed was mijn zet? Bij een onbekend antwoord van de ander is een goede eigen zet niets om te oefenen. */
    $("#acties").innerHTML = ""; $("#verhaal").innerHTML = blok("", "Stockfish bekijkt je partij…", ""); const a = await meetStand(s); if (r !== ronde) return;
    let goedSan = hij ? a?.zet && Schaak.schrijf(s, a.zet) : x.les.san; if (!goedSan) { stuk = true; continue; }
    const wt = await meetStand(Schaak.doe(s, toen)), wg = await meetStand(Schaak.doe(s, Schaak.vind(s, goedSan))); if (r !== ronde) return; const weg = wt && wg ? wt.kans - wg.kans : null;
    if (hij && weg !== null && weg <= .08) { Eigen.af(x); continue; }
    gedaan++; $("#titel").textContent = o.naam; $("#balk i").style.width = `${(gedaan - 1) / Math.min(MAX, rij.length) * 100}%`;
    const voorS = naarSpel(zs, vorige); bord.zetStelling(voorS, { zwart }); $("#zettenlijst").textContent = reeks(zs.slice(0, vorige)); $("#verhaal").innerHTML = blok("", "Uit je eigen partij", `${eigenWanneer(p)}.`.replace(/^t/, "T")); await wacht(800); if (r !== ronde) return;
    bord.speel(Schaak.vind(voorS, zs[vorige])); Geluid("zet"); $("#zettenlijst").textContent = reeks(zs.slice(0, mijn)); if (a) balk(vanWit(s, a), zwart);
    const intro = blok("", `${DAME[zwart ? "w" : "b"]} speelt ${nl(zs[vorige])}`, `${eigenWanneer(p)}${x.n > 1 ? `. Dit had je ${x.n} keer` : ""}.`.replace(/^t/, "T")); let goed, zet, tekst;
    if (hij) { [zet, goed] = await vraagExtra(bord, bord.stelling, goedSan, intro); if (r !== ronde) return; bord.vrij(false); bord.speel(zet); Geluid("zet"); tekst = Uitleg.zin(s, zet, { lijn: [], opening: true }); }
    else { const z = l.zetten[x.les.i]; goed = await vraag(bord, o, z, intro, false); if (r !== ronde) return; Opslag.antwoord(kaartId(o, z), goed); kop(); zet = Schaak.vind(s, z.san); tekst = T(z.tekst); }
    const san = Schaak.schrijf(s, zet), w = zet.van === Schaak.vind(s, goedSan).van && san === goedSan ? wg : await meetStand(Schaak.doe(s, zet)); if (r !== ronde) return;
    if (goed) { inEens++; Eigen.af(x); } if (w) balk(vanWit(Schaak.doe(s, zet), w), zwart); $("#zettenlijst").textContent = reeks([...zs.slice(0, mijn), san]);
    const nu = w && waardeTekst(waarde(w, true), zwart), eerst = wt && waardeTekst(waarde(wt, true), zwart), oud = nl(zs[mijn]);
    const verschil = zs[mijn] === san ? "Dat speelde je in de partij ook." : !nu || !eerst ? `In de partij speelde je ${oud}.` : weg > .08 ? `In de partij speelde je ${oud}: ${eerst}. Met ${nl(san)} is het ${nu}.` : `In de partij speelde je ${oud}. Dat is ook goed (${eerst}, tegen ${nu}), maar ${nl(san)} past bij wat je geleerd hebt.`;
    $("#hint")?.remove(); $("#verhaal").innerHTML = blok("goed", `${goed ? "Goed" : "Dat is hem"}: ${nl(san)}`, tekst) + blok("", "Jouw partij", verschil);
    if (!hij && lijnen(o).includes(l)) $("#verhaal").insertAdjacentHTML("beforeend", `<p><a href="#/${o.id}/${l.id}/leer">Leer de hele variant</a></p>`);
    await klik("Verder"); if (r !== ronde) return;
  }
  Geluid("klaar"); $("#balk i").style.width = "100%"; $("#titel").textContent = "Leren van je partijen"; $("#zettenlijst").textContent = ""; const over = Eigen.open(Partijen.lees().lijst.filter((p) => p.v === soort)).length;
  $("#verhaal").innerHTML = (gedaan ? blok("klaar", `${inEens} van ${gedaan} in één keer goed`, "Wat goed ging, komt pas terug als het in een nieuwe partij weer gebeurt.") : stuk ? blok("fout", "Stockfish kon niet laden", "Controleer je internet en probeer het opnieuw.") : blok("klaar", "Niets te verbeteren", "Je antwoorden in deze partijen waren allemaal goed.")) + beloon(voor);
  $("#acties").innerHTML = `${over ? '<button class="knop hoofd" id="weer">Nog een ronde</button>' : ""}<a class="knop ${over ? "" : "hoofd"}" href="${terug}">Mijn partijen</a>`; if (over) $("#weer").onclick = toon;
}
