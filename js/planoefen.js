/* Wat is je plan? De zetten van een variant zijn op, de tegenstander speelt verder en jij kiest uit drie plannen (js/planvragen.js). */
function planVragen(os) {
  return os.flatMap((o) => lijnen(o).filter((l) => PLANVRAGEN[`${o.id}/${l.id}`]).map((l) => { const id = `${o.id}/${l.id}`, [tegen, opties] = PLANVRAGEN[id]; return { id, o, l, tegen, opties: opties.map(([san, cp, plan, waarom], n) => ({ san, cp, plan, waarom, goed: !n })) }; }));
}
const planKlaar = () => (Opslag.pad.plan = Opslag.pad.plan || {});
const planStand = (vs) => `${vs.filter((v) => planKlaar()[v.id]).length} van ${vs.length} in één keer goed`;
const schud = (rij) => rij.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

async function watIsJePlan(o) {
  const klaar = planKlaar(), terug = o ? `#/${o.id}` : "#/openingen", voor = alleSterren(); let alle = planVragen(o ? [o] : strafOpeningen()); if (!alle.length && !o) alle = planVragen(OPENINGEN);
  if (!alle.length) { location.replace(terug); return; }
  /* Eerst wat nog niet in één keer goed ging. */
  const rij = schud(alle).sort((a, b) => (klaar[a.id] || 0) - (klaar[b.id] || 0)).slice(0, 8); let inEens = 0;
  tafel(o || { naam: "Alle openingen" }, "Wat is je plan?", terug); const bord = Bord.maak($("#bord"), () => {}), balk = evalBalk(), r = ronde;
  for (const [n, v] of rij.entries()) {
    const zs = v.l.zetten, zwart = v.o.kant === "b", wie = DAME[zwart ? "w" : "b"], goed = v.opties[0], opties = schud(v.opties); let schoon = true;
    if (!o) $("#titel").textContent = v.o.naam; $("#balk i").style.width = `${n / rij.length * 100}%`; $("#acties").innerHTML = ""; $("#verhaal").innerHTML = "";
    bord.zetStelling(naarStand(zs, zs.length), { zwart }); balk(evalVan(v.o, v.l, zs.length), zwart); $("#zettenlijst").textContent = reeks(zs.map((z) => z.san)); await wacht(700);
    bord.speel(Schaak.vind(bord.stelling, v.tegen)); Geluid("zet"); balk({ cp: goed.cp }, zwart); const s = bord.stelling, namen = [...zs.map((z) => z.san), v.tegen]; $("#zettenlijst").textContent = reeks(namen);
    $("#verhaal").innerHTML = blok("jij", `${wie} speelt ${nl(v.tegen)}`, "Hoe ga je verder?") + `<div class="plannen">${opties.map((x, i) => `<button class="plankeus" data-plan="${i}">${x.plan}</button>`).join("")}</div><div id="planuitleg" aria-live="polite"></div>`;
    await new Promise((ok) => {
      for (const b of document.querySelectorAll("[data-plan]")) b.onclick = () => {
        const x = opties[+b.dataset.plan], z = Schaak.vind(s, x.san), stand = `${standTekst({ cp: x.cp }, zwart)}.`; b.classList.add(x.goed ? "goed" : "fout"); b.disabled = true;
        if (!x.goed) { schoon = false; Geluid("fout"); bord.pijl(z.van, z.naar); $("#planuitleg").innerHTML = blok("fout", "Dit is niet het beste plan", `${x.waarom} Na ${nl(x.san)}: ${waardeTekst({ cp: zwart ? -x.cp : x.cp, mat: 0 }, zwart)}, na het beste plan ${waardeTekst({ cp: zwart ? -goed.cp : goed.cp, mat: 0 }, zwart)}. Probeer een ander plan.`); return; }
        for (const c of document.querySelectorAll("[data-plan]")) c.disabled = true;
        bord.pijl(); bord.speel(z); Geluid("zet"); $("#zettenlijst").textContent = reeks([...namen, x.san]); balk({ cp: x.cp }, zwart);
        if (schoon) { inEens++; klaar[v.id] = 1; Opslag.bewaar(); }
        $("#planuitleg").innerHTML = blok("goed", `${schoon ? "Goed plan" : "Dat is het plan"}: ${nl(x.san)}`, `${x.waarom} ${stand}`); ok();
      };
    });
    if (r !== ronde) return; await klik(n < rij.length - 1 ? "Volgende" : "Klaar"); if (r !== ronde) return;
  }
  Geluid("klaar"); $("#balk i").style.width = "100%"; $("#titel").textContent = o ? o.naam : "Wat is je plan?"; $("#zettenlijst").textContent = "";
  $("#verhaal").innerHTML = blok("klaar", `${inEens} van ${rij.length} in één keer goed`, `In totaal heb je er nu ${planStand(alle)}.`) + beloon(voor);
  $("#acties").innerHTML = `<button class="knop hoofd" id="weer">Nog een ronde</button><a class="knop" href="${terug}">Klaar</a>`; $("#weer").onclick = toon;
}
