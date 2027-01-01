// jsc test/sync.js : drie nagebootste apparaten en een nagebootste gist. Na elke reeks moet alles gelijk zijn en mag niets kwijt zijn.
const bronnen = ["js/namen.js", "js/opslag.js", "js/sync.js"].map((f) => read(f)).join("\n"); let klok = 1.8e12, fout = 0, controles = 0;
const eis = (goed, wat) => { controles++; if (!goed) { fout++; if (fout < 15) print("FOUT:", wat); } };
let gist = null, nr = 0, tussen = null;
const antw = (d, status = 200) => ({ ok: status < 300, status, headers: { get: () => null }, json: async () => JSON.parse(JSON.stringify(d)), text: async () => d });
async function net(url, o = {}) {
  if (url.includes("/gists?")) return antw(gist ? [{ id: gist.id, files: { "schaakpret.json": {} } }] : []);
  if (o.method === "POST" || o.method === "PATCH") { if (tussen) { const f = tussen; tussen = null; await f(); } gist = { id: gist?.id || `g${++nr}`, inhoud: JSON.parse(o.body).files["schaakpret.json"].content }; return antw({ id: gist.id }); }
  const g = gist; return g && url.endsWith(g.id) ? antw({ files: { "schaakpret.json": { content: g.inhoud } } }) : antw({}, 404);
}
function apparaat(oud) {
  const m = new Map(oud ? [["schaakpret.v1", JSON.stringify(oud)]] : []), ls = { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
  class D extends Date { constructor(...a) { a.length ? super(...a) : super(klok); } static now() { return klok; } }
  const a = new Function("localStorage", "fetch", "Date", `${bronnen}; return { O: Opslag, S: Sync };`)(ls, net, D); a.ls = ls; a.koppel = () => ls.setItem("schaakpret.sync", '{"code":"x"}'); return a;
}
const R = (n) => Math.floor(Math.random() * n), T = (a) => a.S.tekst(a.O.staat());
async function allesGelijk(as, wat) { for (let i = 0; i < 3; i++) for (const a of as) await a.S.nu(); for (const a of as) eis(T(a) === T(as[0]), `${wat}: apparaten verschillen`); }

async function vast() {
  // Bestaande voortgang van voor het synchroniseren op twee apparaten: optellen, niets kwijt
  const oud = (n) => ({ modus: "volw", geluid: true, volw: { kaarten: { [`k${n}`]: { b: 2, d: 5 }, z: { b: n, d: n } }, lijnen: { a: n, [`l${n}`]: 3 }, pad: { st: { "0/0": n }, vrij: n, baas: {}, badges: { start: n }, dag: 0, goed: 10 * n, mat: n, bord: n === 1 ? "bos" : undefined } }, kind: { kaarten: {}, lijnen: {} } });
  let a = apparaat(oud(1)), b = apparaat(oud(2)); a.koppel(); b.koppel(); await allesGelijk([a, b], "eerste keer"); let s = a.O.staat().data.volw;
  eis(s.kaarten.k1 && s.kaarten.k2 && s.kaarten.z.d === 2 && s.lijnen.a === 2 && s.lijnen.l1 === 3 && s.lijnen.l2 === 3, "kaarten en sterren"); eis(s.pad.goed === 30 && s.pad.mat === 3 && s.pad.vrij === 2 && s.pad.badges.start === 1 && s.pad.bord === "bos", "leerpad");
  await allesGelijk([a, b], "nog eens"); eis(a.O.staat().data.volw.pad.goed === 30, "tellers niet dubbel");
  // Ontkoppelen en opnieuw koppelen telt niets dubbel
  a.S.ontkoppel(); a.O.pad.goed += 5; a.O.bewaar(); a.koppel(); await allesGelijk([a, b], "opnieuw koppelen"); eis(b.O.pad.goed === 35, "opnieuw koppelen telt goed");
  // Een oefening houdt een object vast terwijl er iets binnenkomt
  const st = a.O.pad.st; klok += 1e4; b.O.pad.st["1/1"] = 2; b.O.bewaar(); await b.S.nu(); await a.S.nu(); eis(st === a.O.pad.st && st["1/1"] === 2, "objecten blijven staan");
  // Laatste antwoord op een kaart wint; een fout zet hem terug
  klok += 1e4; a.O.antwoord("k1", true); klok += 1e4; b.O.antwoord("k1", false); await allesGelijk([a, b], "kaart"); eis(a.O.kaart("k1").b === 0, "laatste antwoord wint");
  // Wissen werkt door en komt niet terug
  klok += 1e4; a.O.wis(); await a.S.nu(); b.O.pad.goed++; b.O.geefSterren("nieuw", 1); await allesGelijk([a, b], "wissen"); s = b.O.staat().data.volw; eis(!s.lijnen.a && !s.kaarten.k1, "wissen werkt door");
  // Mixronde: afgerond blijft afgerond
  klok += 1e4; a.O.zetMixTel("m", { x: 1 }); await allesGelijk([a, b], "mix"); eis(b.O.mixTel("m").x === 1, "mixstand mee"); klok += 1e4; b.O.geefSterren("m", 3); b.O.zetMixTel("m", null); await allesGelijk([a, b], "mix af"); eis(!a.O.mixTel("m").x && a.O.sterren("m") === 3, "mix afgerond");
  // Speler erbij, aangepast en verwijderd; het nieuwe apparaat neemt alles over
  klok += 1e4; a.O.bewaarSpeler({ id: "s1", naam: "Proef", figuur: "N", kleur: 2, start: "pad", uitleg: "kind", diep: 4 }); await allesGelijk([a, b], "speler"); eis(b.O.spelers.length === 3, "speler erbij");
  klok += 1e4; b.O.wegSpeler("s1"); await allesGelijk([a, b], "speler weg"); eis(a.O.spelers.length === 2, "speler weg"); const c = apparaat(); c.koppel(); await c.S.nu(); eis(T(c) === T(a), "nieuw apparaat neemt over");
  // Zelfde naam, apart aangemaakt
  gist = null; a = apparaat(); b = apparaat(); klok += 1e4; a.O.bewaarSpeler({ id: "sa", naam: "Proef", kleur: 1 }); a.O.kies("sa"); a.O.geefSterren("q", 2); b.O.bewaarSpeler({ id: "sb", naam: "proef ", kleur: 1 }); b.O.kies("sb"); b.O.geefSterren("r", 1); b.ls.setItem("schaakpret.partijen.sb", "{}"); a.koppel(); b.koppel(); await allesGelijk([a, b], "zelfde naam");
  eis(b.O.spelers.length === 3 && b.O.id === "sa" && b.O.sterren("q") === 2 && b.O.sterren("r") === 1 && b.ls.getItem("schaakpret.partijen.sa") === "{}", "zelfde naam is dezelfde speler");
  // Iets doen terwijl het versturen loopt
  klok += 1e4; a.O.geefSterren("voor", 1); tussen = () => a.O.geefSterren("tijdens", 3); await a.S.nu(); eis(a.O.sterren("tijdens") === 3, "tijdens versturen blijft staan"); await allesGelijk([a, b], "tijdens"); eis(b.O.sterren("tijdens") === 3, "tijdens komt aan");
  // Onleesbaar bestand wordt niet overschreven; een verwijderd bestand komt terug
  const goed = gist.inhoud; gist.inhoud = "{kapot"; let mis = 0; await a.S.nu().catch(() => mis++); eis(mis && gist.inhoud === "{kapot", "kapot bestand blijft staan"); gist.inhoud = goed; gist = null; await allesGelijk([a, b], "bestand weg"); eis(!!gist && a.O.sterren("q") === 2, "bestand komt terug");
  // Elk apparaat verwijdert een andere speler: er blijft er altijd een over
  gist = null; a = apparaat(); b = apparaat(); a.koppel(); b.koppel(); await allesGelijk([a, b], "start"); klok += 1e4; a.O.wegSpeler("volw"); b.O.wegSpeler("kind"); await allesGelijk([a, b], "allebei weg"); eis(a.O.spelers.length === 1, "een speler blijft over");
}
/* Gekozen varianten: de laatste keuze geldt, ook als die leeg is. */
async function groep() {
  gist = null; const a = apparaat(), b = apparaat(); a.koppel(); b.koppel(); klok += 1e4; a.O.zetMixGroep("m", ["x", "y"], { x: 1 }); await allesGelijk([a, b], "groep"); eis(b.O.mixGroep("m").v?.length === 2 && b.O.mixGroep("m").tel.x === 1, "groep mee");
  klok += 1e4; b.O.zetMixGroep("m", ["z", "y"]); await allesGelijk([a, b], "groep nieuw"); eis(a.O.mixGroep("m").v.join() === "z,y" && !a.O.mixGroep("m").tel.x, "groep vervangen"); klok += 1e4; a.O.zetMixGroep("m", null); await allesGelijk([a, b], "groep leeg"); eis(!b.O.mixGroep("m").v, "groep gewist");
}
/* Willekeurig spelen op drie apparaten, soms tegelijk synchroniseren (de een overschrijft dan de ander). */
async function toeval(keer) {
  for (let n = 0; n < keer; n++) {
    gist = null; const as = [apparaat(), apparaat(), apparaat()], ster = {}, straf = new Set(); let laatste = {}, goed = 0, tegelijk = false; as.forEach((a) => a.koppel());
    for (let i = 0; i < 40; i++) {
      klok += 1000 * (1 + R(5000)); const a = as[R(3)], w = R(8), k = `x${R(6)}`;
      if (w === 0) { const st = 1 + R(3); a.O.geefSterren(k, st); ster[k] = Math.max(ster[k] || 0, st); } else if (w === 1) { const g = R(2) > 0; a.O.antwoord(k, g); laatste[k] = a.O.kaart(k); } else if (w === 2) { a.O.pad.goed++; goed++; a.O.bewaar(); }
      else if (w === 3) { const veld = ["straf", "plan", "eigen"][R(3)]; (a.O.pad[veld] = a.O.pad[veld] || {})[k] = veld === "eigen" ? klok : 1; straf.add(`${veld}/${k}`); a.O.bewaar(); } else if (w === 4) { a.O.bewaarSpeler({ ...a.O.speler, tegen: 600 + R(20) * 100 }); laatste.tegen = a.O.speler.tegen; }
      else if (w === 5) { const b = as[R(3)]; if (a !== b) tegelijk = true; await Promise.all([a.S.nu(), b.S.nu()]); } else await a.S.nu();
    }
    await allesGelijk(as, "toeval"); const s = as[0].O;
    for (const k in ster) eis(s.sterren(k) === ster[k], "ster kwijt"); for (const k of straf) { const [veld, id] = k.split("/"); eis(s.pad[veld]?.[id], `${veld} kwijt`); }; if (laatste.tegen) eis(s.speler.tegen === laatste.tegen, "instelling");
    eis(tegelijk ? s.pad.goed <= goed && s.pad.goed >= goed * .5 : s.pad.goed === goed, `teller ${s.pad.goed} van ${goed} ${tegelijk}`); verlies += goed - s.pad.goed; totaal += goed;
  }
}
let verlies = 0, totaal = 0;
vast().then(groep).then(() => toeval(300)).then(() => print(controles, "controles, fouten:", fout, `| teller bij gelijktijdig synchroniseren: ${verlies} van ${totaal} gemist`), (e) => print("STUK", e, e.stack));
