/* Een opening oefenen tegen wat je op de gekozen rating het vaakst tegenkomt: de gewoonste reeks zetten eerst, ook als er geen variant voor is. */
function kansPaden(o) {
  const ls = lijnen(o), diep = Math.max(...ls.map((l) => zettenVan(l).length)), uit = [...variantKans(o).per].map(([l, { p }]) => ({ l, p, zs: zettenVan(l) }));
  for (const m of ontbreekt(o)) {
    const n = m.zs.length, l = ls.find((x) => zettenVan(x).length > n && m.zs.every((z, i) => zettenVan(x)[i].san === z.san)); if (!l || n >= diep) continue;
    /* Staat de stelling in een andere opening, dan komt het antwoord daarvandaan. */
    let goed = m.goed; if (!goed) { const s = Schaak.lees(m.k), k = Schaak.sleutel(Schaak.doe(s, Schaak.vind(s, m.san))); goed = elders(o, m)?.lijnen.flatMap((x) => x.zetten).find((z) => z.voor === k)?.san; }
    if (goed) uit.push({ l, p: m.p, zs: m.zs, extra: { ...m, goed } });
  }
  return uit.sort((a, b) => b.p - a.p).filter((x, n) => !n || x.p >= .01).slice(0, 10);
}
/* Antwoord op een zet zonder variant. Een andere zet die bijna even goed is, telt ook. Geeft [zet, foutloos]. */
function vraagExtra(bord, s, goed, vooraf) {
  return new Promise((ok) => {
    const beste = Schaak.vind(s, goed), r = ronde; let schoon = true, hulp = 0;
    const zeg = (b) => { $("#verhaal").innerHTML = vooraf + b; }, help = () => { schoon = false; if (!hulp++) { bord.hint(beste.van); if ($("#hint")) $("#hint").textContent = "Laat de zet zien"; } else { bord.pijl(beste.van, beste.naar); $("#hint")?.remove(); } };
    zeg(blok("jij", "Wat speel jij?", "Hier is geen variant voor. Zoek zelf een goede zet.")); $("#acties").innerHTML = '<button class="knop" id="hint">Hint</button>'; $("#hint").onclick = help;
    vraag.zet = async (z) => {
      bord.vrij(false); let raak = z.van === beste.van && z.naar === beste.naar;
      if (!raak) { const [a, b] = await Promise.all([meetStand(Schaak.doe(s, beste)), meetStand(Schaak.doe(s, z))]); if (r !== ronde) return; raak = a && b && b.kans - a.kans <= .08; }
      if (raak) { $("#hint")?.remove(); return ok([z, schoon]); }
      bord.terug(); Geluid("fout"); zeg(blok("fout", `${nl(Schaak.schrijf(s, z))} is niet de beste zet`, "Er is een zet waarmee je beter staat.")); help(); bord.vrij(true);
    };
    bord.vrij(true);
  });
}
async function waarschijnlijk(o) {
  const paden = kansPaden(o), zwart = o.kant === "b", elo = tegenElo(), gehad = new Set(), voor = alleSterren(); let schoon = 0, gedaan = 0;
  tafel(o, "Meest gespeeld", `#/${o.id}`); const bord = Bord.maak($("#bord"), (z) => vraag.zet(z)), balk = evalBalk(); bord.zetStelling(naarStand(paden[0].zs, 0), { zwart });
  for (const [nr, { l, p, zs, extra }] of paden.entries()) {
    /* Zetten die in deze ronde al goed gingen, slaan we over. */
    let i = zs.findIndex((z, n) => eigenZet(o, n) && !gehad.has(z.voor)); if (i < 0) { if (!extra) continue; i = zs.length + 1; }
    let af = true, vooraf = ""; gedaan++; $("#titel").textContent = `Nummer ${nr + 1} op ${elo}`; $("#acties").innerHTML = ""; $("#verhaal").innerHTML = "";
    const namen = [...zs.map((z) => z.san), ...(extra ? [extra.san] : [])], toonTot = (n) => { $("#zettenlijst").textContent = reeks(namen.slice(0, n)); }, begin = Math.max(0, i - 1);
    $("#balk i").style.width = `${nr / paden.length * 100}%`; bord.zetStelling(naarStand(zs, begin), { zwart }); toonTot(begin); balk(evalVan(o, l, begin), zwart); await wacht(600);
    for (let n = begin; n < namen.length; n++) {
      if (n < zs.length && eigenZet(o, n)) {
        const z = zs[n], goed = await vraag(bord, o, z, vooraf, false); Opslag.antwoord(kaartId(o, z), goed); kop(); if (goed) gehad.add(z.voor); else af = false;
        vooraf = blok("goed", `${goed ? "Goed" : "Dat is hem"}: ${nl(z.san)}`, T(z.tekst)); $("#verhaal").innerHTML = vooraf; toonTot(n + 1); balk(evalVan(o, l, n + 1), zwart); if (n + 1 < namen.length) await wacht(900); continue;
      }
      const z = zs[n] || { voor: extra.k, san: extra.san }; bord.speel(Schaak.vind(bord.stelling, z.san)); Geluid("zet"); toonTot(n + 1); balk(n < zs.length ? evalVan(o, l, n + 1) : alsStand(extra.cp), zwart);
      vooraf = blok("", `${DAME[n % 2 ? "b" : "w"]} speelt ${nl(z.san)}`, z.tekst ? T(z.tekst) : "").replace(/<\/div>$/, `${kansRegel(z)}</div>`); $("#verhaal").innerHTML = vooraf; await wacht(250);
    }
    if (extra) {
      const s = bord.stelling, [z, goed] = await vraagExtra(bord, s, extra.goed, vooraf), san = Schaak.schrijf(s, z); af = af && goed; bord.speel(z); Geluid("zet"); namen.push(san); toonTot(namen.length);
      const reden = Uitleg.zin(s, z, { lijn: [], opening: true }), anders = san === extra.goed ? "" : `${nl(extra.goed)} kan ook.`; vooraf = blok("goed", `${goed ? "Goed" : "Dat is hem"}: ${nl(san)}`, [reden, anders].filter(Boolean).join(" "));
    }
    if (af) schoon++; $("#verhaal").innerHTML = vooraf + blok("", extra ? "Nog geen variant in de app" : l.naam, `Op ${elo} krijg je dit in ${alsPerc(p)} van de partijen met deze opening.`);
    if (nr < paden.length - 1) await klik("Volgende"); else await wacht(1200);
  }
  Geluid("klaar"); $("#balk i").style.width = "100%"; $("#titel").textContent = o.naam;
  $("#verhaal").insertAdjacentHTML("afterbegin", blok("klaar", `${schoon} van ${gedaan} in één keer goed`, `Dit zijn de reeksen die je op ${elo} het vaakst tegenkomt.`) + beloon(voor));
  $("#acties").innerHTML = `<button class="knop hoofd" id="weer">Nog een ronde</button><a class="knop" href="#/${o.id}">Klaar</a>`; $("#weer").onclick = toon;
}
