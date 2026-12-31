/* Alleen voor testen: in de browser laden. Speelt levels van het leerpad vanzelf. Tijden worden ingekort. */
window.Robot = (() => {
  const echt = window.setTimeout; const slaap = (ms) => new Promise((ok) => echt(ok, ms));
  const snel = (aan) => { window.setTimeout = aan ? (f, ms, ...a) => echt(f, ms > 5000 ? ms : Math.min(ms, 4), ...a) : echt; };
  const maak = Bord.maak; let bord = null, los = null; Bord.maak = (el, f) => { bord = maak(el, f); return bord; };
  const regel = window.speelRegel, stelling = window.speelStelling, partij = window.speelPartij;
  window.speelRegel = (b, r, t) => { los = { r }; return regel(b, r, t); };
  window.speelStelling = (b, p, t, w) => { los = { p }; return stelling(b, p, t, w); }; 
  async function level(hash, dom = 0) { // dom = kans op een foute zet
    let fouten = 0; if (location.hash !== hash) location.hash = hash; await slaap(30); const t = Date.now();
    while (Date.now() - t < 20000) {
      await slaap(3); if (document.querySelector("#verhaal .klaar")) return { ok: true, n: document.querySelectorAll("#verhaal .klaar .aan").length, tekst: document.querySelector("#verhaal").innerText };
      const k = document.querySelector("#verder"); if (k) { k.click(); continue; } if (!zetKlaar || !los) continue; let z; const s = bord.stelling;
      if (los.r) { const r = los.r, st = r.zwart ? { ...s, over: [] } : { ...s, over: [...document.querySelectorAll(".v.doel")].map((e) => { const [x, y] = e.style.transform.match(/-?\d+/g).map(Number); return y / 100 * 8 + x / 100; }) }; z = Regels.PAD.includes(r.soort) ? Regels.oplossing(r, st)[0] : Regels.goede(r)[0]; if (Math.random() < dom) { const m = Regels.mag(r, st); z = m[Math.floor(Math.random() * m.length)]; } }
      else { const [f, m, l] = los.p, zs = [m, ...l.split(" ")]; let q = Schaak.lees(f); z = null; for (const u of zs) { if (Schaak.sleutel(q) === Schaak.sleutel(s)) { z = uci(q, u); break; } q = Schaak.doe(q, uci(q, u)); } if (Math.random() < dom) { const m2 = Schaak.zetten(s); z = m2[Math.floor(Math.random() * m2.length)]; } }
      if (z) { const f = zetKlaar; zetKlaar = null; f(z); }
    }
    return { ok: false, tekst: document.querySelector("#verhaal")?.innerText, hash: location.hash };
  }
  /* Loopt het voorbeeld van een level af. */
  async function voorbeeld(hash) { if (location.hash !== hash) location.hash = hash; await slaap(60); const b = document.querySelector("#voorbeeld:not([disabled])"); if (!b) return "geen"; b.click(); const t = Date.now(); let n = 0; while (Date.now() - t < 15000) { await slaap(8); if (document.querySelector("#voorbeeld:not([disabled])")) return n; const k = document.querySelector("#verder"); if (k) { n++; k.click(); } } return "blijft hangen"; }
  async function partijtje(hash, go = "depth 8", max = 100000) { if (location.hash !== hash) location.hash = hash; await slaap(50); los = null; const t = Date.now(); let n = 0; while (Date.now() - t < max) { await slaap(10); const e = document.querySelector("#verhaal .klaar"); if (e) return n + " zetten: " + document.querySelector("#verhaal").innerText; const k = document.querySelector("#verder"); if (k) { k.click(); continue; } if (!zetKlaar) continue; const f = zetKlaar, a = await Motor.vraag(bord.stelling, go); if (zetKlaar === f) { zetKlaar = null; n++; f(a.zet); } } return "te lang na " + n; }
  return { level, voorbeeld, partijtje, snel, slaap };
})();
