// jsc test/eigen.js : waar verliet een partij de geleerde opening, en wat blijft er over om te oefenen
const Opslag = { pad: {}, speler: { id: "a" }, bewaar() {} }, lijnen = (o) => o.lijnen; load("js/schaak.js"); load("js/openingen.js");
const app = read("js/app.js"); for (const naam of ["eigenZet", "beginStand"]) this.eval(app.match(new RegExp(`^const ${naam} = .*$`, "m"))[0].replace("const", "var")); load("js/eigen.js");
let n = 0, fout = 0, nr = 0; const eis = (x, t) => { n++; if (!x) { fout++; if (fout < 20) print("FOUT", t); } }, partij = (k, zetten, t = 1e12) => ({ i: `p${++nr}`, k, z: zetten.join(" "), t });
/* Zetten in een stelling, en of een ander boek die stelling ook kent. */
const boek = new Map(); for (const o of OPENINGEN) for (const l of o.lijnen) l.zetten.forEach((z, i) => { if (eigenZet(o, i)) { const k = o.kant + z.voor; if (!boek.has(k)) boek.set(k, new Set()); boek.get(k).add(z.san); } });
for (const o of OPENINGEN) for (const l of o.lijnen) {
  const zs = l.zetten.map((z) => z.san), b = beginStand(o), laatste = zs.length - 1;
  /* Helemaal gevolgd: nooit een eigen afwijking. */
  const vol = Eigen.moment(partij(o.kant, zs)); eis(!vol || vol.soort !== "jij", `${o.id}/${l.id}: vol geeft ${vol?.soort}`);
  /* Eigen zet anders. */
  const i = l.zetten.findIndex((z, j) => j >= b && eigenZet(o, j)); if (i > 0) { const s = zs.slice(0, i).reduce((q, x) => Schaak.doe(q, Schaak.vind(q, x)), Schaak.begin()), ander = Schaak.zetten(s).map((z) => Schaak.schrijf(s, z)).find((x) => !boek.get(o.kant + l.zetten[i].voor).has(x)), m = Eigen.moment(partij(o.kant, [...zs.slice(0, i), ander])); eis(m?.soort === "jij" && m.i === i && m.san === ander && boek.get(o.kant + l.zetten[i].voor).has(m.les.san), `${o.id}/${l.id}: eigen afwijking`); }
  /* Tegenstander speelt iets zonder variant, na een eigen zet uit het boek. */
  const h = l.zetten.findIndex((z, j) => j > b && !eigenZet(o, j)); if (h > 0) { const s = zs.slice(0, h).reduce((q, x) => Schaak.doe(q, Schaak.vind(q, x)), Schaak.begin()), z = Schaak.zetten(s).find((x) => !boek.has(o.kant + Schaak.sleutel(Schaak.doe(s, x)))); if (!z) continue; const na = Schaak.doe(s, z), san = Schaak.schrijf(s, z), antw = Schaak.zetten(na)[0], m = Eigen.moment(partij(o.kant, [...zs.slice(0, h), san, ...(antw ? [Schaak.schrijf(na, antw)] : [])])); eis(m?.soort === "hij" && m.i === h && m.san === san, `${o.id}/${l.id}: tegenstander wijkt af (${m?.soort} ${m?.i} ${h})`); }
}
/* Dezelfde partij bij twee spelers: ieder krijgt zijn eigen kant. */
{ const p = partij("w", OPENINGEN[0].lijnen[0].zetten.map((z) => z.san)), q = { ...p, k: "b" }; Eigen.moment(p); const los = Eigen.moment({ ...q, i: "los" }), samen = Eigen.moment(q); eis(JSON.stringify(los?.sleutel) === JSON.stringify(samen?.sleutel), "twee kanten van een partij"); }
/* Geoefend: weg uit de lijst, en terug bij een nieuwere partij. */
const o = OPENINGEN[0], l = o.lijnen[0], i = l.zetten.findIndex((z, j) => j >= beginStand(o) && eigenZet(o, j)), zs = [...l.zetten.slice(0, i).map((z) => z.san), "a3"], oud = partij(o.kant, zs), dubbel = partij(o.kant, zs, 1e12 + 5);
let open = Eigen.open([oud, dubbel]); eis(open.length === 1 && open[0].n === 2 && open[0].p === dubbel, "samengevoegd"); Eigen.af(open[0]); eis(Eigen.open([oud, dubbel]).length === 0, "geoefend is weg"); eis(Eigen.open([oud, partij(o.kant, zs, Date.now() + 1e7)]).length === 1, "komt terug");
eis(Eigen.moment(partij("w", ["a3", "a6", "h3"])) === null, "onbekende opening"); print(`${n} controles, fouten: ${fout}`);
