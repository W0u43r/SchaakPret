/* Het schaakbord: tekenen, slepen, tikken, toetsenbord, pijlen. Kent geen openingen. */
const Bord = (() => {
  /* Stukken: ontwerp van Colin M.L. Burnett ("cburnett"), CC BY-SA 3.0. L = lijn zonder vulling, H = lichte lijn op zwart. */
  const L = (d) => `<path fill="none" d="${d}"/>`, H = (d, w = 1.5) => `<path fill="none" stroke="#ececec" stroke-width="${w}" d="${d}"/>`, V = (...d) => d.map((x) => `<path d="${x}"/>`).join("");
  const PION = V("M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z");
  const PAARD = V("M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21", "M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3");
  const OOG = (k) => `<path fill="${k}" stroke="${k}" d="M9.500 25.500a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.433-9.750a.5 1.500 30 1 1-.866-.5.5 1.500 30 1 1 .866.5z"/>`;
  const LOPER = V("M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z", "M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z", "M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z");
  const LOPERLIJN = "M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5";
  const DAMEVOET = "M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z";
  const KONING = L("M22.5 11.63V6M20 8h5") + V("M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5", "M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z");
  const KONINGLIJN = "M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0";
  const VORM = {
    P: PION, p: PION,
    N: PAARD + OOG("#000"), n: PAARD + OOG("#ececec") + '<path fill="#ececec" stroke="none" d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z"/>' + L("M15 39h23"),
    B: LOPER + L(LOPERLIJN), b: LOPER + H(LOPERLIJN),
    R: V("M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5", "M34 14l-3 3H14l-3-3", "M31 17v12.5H14V17", "M31 29.5l1.5 2.5h-20l1.5-2.5") + L("M11 14h23"),
    r: V("M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z", "M14 29.5v-13h17v13H14z", "M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z") + H("M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23", 1),
    Q: V("M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z", "M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z", DAMEVOET) + L("M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0"),
    q: [[6, 12], [14, 9], [22.5, 8], [31, 9], [39, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.750" stroke="none"/>`).join("") + V("M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z", DAMEVOET) + L("M11 38.5a35 35 1 0 0 23 0") + H("M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0m-23 3a35 35 1 0 0 24 0"),
    K: KONING + L(KONINGLIJN), k: KONING + H("M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"),
  };
  const stukSvg = (p) => `<svg viewBox="0 0 45 45" class="stuk ${Schaak.kleur(p)}" aria-hidden="true">${VORM[p]}</svg>`;

  /* De velden zijn gewone vlakken op een ondergrond in de lichte kleur. In een SVG-tekening liet Safari soms een rij beeldpunten weg,
     en dan scheen de pagina erdoor als een streepje. Een verloop in CSS geeft op iPad en in de Mac-app zachte randen. */
  const ruiten = (n = 8) => { let d = ""; for (let y = 0; y < n; y++) for (let x = 1 - y % 2; x < n; x += 2) d += `<i style="left:${x * 100 / n}%;top:${y * 100 / n}%"></i>`; return `<div class="laag ruiten" style="--veld:${100 / n}%" aria-hidden="true">${d}</div>`; };
  /* Maakt het bord zo breed dat elk veld op hele beeldpunten valt, en schuift het naar een heel beeldpunt. */
  function pasIn(el) {
    const pas = () => { const r = window.devicePixelRatio || 1, b = el.parentElement?.clientWidth; if (!b) return; Object.assign(el.style, { width: `${Math.floor(b * r / 8) * 8 / r}px`, left: 0, top: 0 }); const k = el.getBoundingClientRect(), bij = (n) => `${Math.round(n * r) / r - n}px`; el.style.left = bij(k.left + scrollX); el.style.top = bij(k.top + scrollY); };
    pas(); if (window.ResizeObserver && el.parentElement) new ResizeObserver(pas).observe(el.parentElement);
  }

  /* Klein stilstaand bord voor kaarten: een enkele tekening, zodat velden en stukken altijd op elkaar passen. */
  function mini(s, zwart) {
    return `<div class="bord mini" aria-hidden="true">${ruiten()}<svg class="laag" viewBox="0 0 360 360">${s.bord.map((p, i) => { if (!p) return ""; const [x, y] = xy(i, zwart); return `<g class="stuk ${Schaak.kleur(p)}" transform="translate(${x * 45} ${y * 45})">${VORM[p]}</g>`; }).join("")}</svg></div>`;
  }
  const xy = (n, zwart) => zwart ? [7 - (n & 7), 7 - (n >> 3)] : [n & 7, n >> 3];
  const plek = (n, zwart) => { const [x, y] = xy(n, zwart); return `transform:translate(${x * 100}%,${y * 100}%)`; };

  /* De stukken staan samen in een tekening en schuiven door hun plek daarin te veranderen. Met een CSS-overgang maakt Safari
     voor elk bewegend stuk een eigen laag, en die laat soms een donker streepje achter aan de rand van een veld. */
  const zetNeer = (g, x, y, k = 1) => { g.plek = [x, y]; g.setAttribute("transform", `translate(${x} ${y})${k === 1 ? "" : ` scale(${k})`}`); };
  const stop = (g) => { cancelAnimationFrame(g.beeld); clearTimeout(g.klok); };
  const rustig = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  function schuif(g, x, y) {
    stop(g); const [a, b] = g.plek; if (rustig.matches || (a === x && b === y)) return zetNeer(g, x, y); let t0 = 0;
    const af = () => { stop(g); zetNeer(g, x, y); }, stap = (t) => { t0 = t0 || t; const u = Math.min(1, (t - t0) / 200), e = 1 - (1 - u) ** 3; if (u === 1) return af(); zetNeer(g, a + (x - a) * e, b + (y - b) * e); g.beeld = requestAnimationFrame(stap); };
    g.beeld = requestAnimationFrame(stap); g.klok = setTimeout(af, 400); // ook goed als het scherm even niet getekend wordt
  }

  function maak(el, opZet) {
    let s = Schaak.begin(), zwart = false, mag = false, gekozen = -1, sleep = null, stukken = {}, laatste = [], cursor = -1, doel = [], held = "", trek = null, getekend = [];
    el.className = "bord"; el.tabIndex = 0; el.setAttribute("role", "application"); el.setAttribute("aria-label", "Schaakbord. Pijltjestoetsen om te bewegen, Enter om te kiezen.");
    pasIn(el); el.innerHTML = ruiten() + '<div class="laag velden"></div><div class="laag coord"></div><svg class="laag stukken" viewBox="0 0 360 360" aria-hidden="true"></svg><svg class="laag pijlen" viewBox="0 0 8 8" aria-hidden="true"><g></g><g></g></svg>';
    const [, velden, coord, laag, pijlen] = el.children;

    const punt45 = (n) => xy(n, zwart).map((t) => t * 45), teken = (g, p) => { g.setAttribute("class", `stuk ${Schaak.kleur(p)}`); g.innerHTML = VORM[p]; }, weg = (n) => { if (stukken[n]) { stop(stukken[n]); stukken[n].remove(); delete stukken[n]; } };

    function markeer(hint) {
      const uit = [], zet = (n, k) => uit.push(`<div class="v ${k}" style="${plek(n, zwart)}"></div>`);
      laatste.forEach((n) => zet(n, "laatst")); doel.forEach((n) => zet(n, "doel"));
      if (Schaak.schaak(s)) zet(s.bord.indexOf(s.beurt === "w" ? "K" : "k"), "schaak");
      if (hint >= 0) zet(hint, "hint");
      if (gekozen >= 0) { zet(gekozen, "gekozen"); Schaak.zetten(s).filter((z) => z.van === gekozen).forEach((z) => zet(z.naar, z.slag ? "kan slag" : "kan")); }
      if (cursor >= 0) zet(cursor, "cursor");
      velden.innerHTML = uit.join("");
    }
    function zetStelling(nieuw, opties = {}) {
      s = nieuw; if ("zwart" in opties) zwart = opties.zwart; laatste = opties.laatste || []; doel = opties.doel || []; held = opties.held || ""; gekozen = -1; sleep = null; wis();
      Object.values(stukken).forEach(stop); stukken = {}; laag.innerHTML = "";
      s.bord.forEach((p, n) => { if (p) { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); teken(g, p); zetNeer(g, ...punt45(n)); laag.append(g); stukken[n] = g; } });
      coord.innerHTML = [...Array(8)].map((_, i) => `<span style="left:${i * 12.5}%" class="l ${i % 2 ? "" : "licht"}">${"abcdefgh"[zwart ? 7 - i : i]}</span><span style="top:${i * 12.5}%" class="c ${i % 2 ? "" : "licht"}">${zwart ? i + 1 : 8 - i}</span>`).join("");
      pijl(); markeer();
    }
    const verplaats = (van, naar) => { const g = stukken[van]; weg(naar); delete stukken[van]; stukken[naar] = g; laag.append(g); schuif(g, ...punt45(naar)); };
    function speel(z) {
      if (z.ep) { const n = z.naar + (s.beurt === "w" ? 8 : -8); weg(n); }
      verplaats(z.van, z.naar);
      if (z.rok) z.naar > z.van ? verplaats(z.naar + 1, z.naar - 1) : verplaats(z.naar - 2, z.naar + 1);
      if (z.prom) teken(stukken[z.naar], s.beurt === "w" ? z.prom.toUpperCase() : z.prom);
      s = Schaak.doe(s, z); laatste = [z.van, z.naar]; gekozen = -1; pijl(); wis(); markeer();
    }
    /* De app wijst met een groene pijl; pijlen die de speler zelf tekent, zijn oranje en staan er los van. */
    const pijl = (van, naar) => { pijlen.children[0].innerHTML = van === undefined ? "" : vorm(van, naar); };
    const toonGetekend = () => { const nu = trek && trek.naar >= 0 && trek.naar !== trek.van ? [[trek.van, trek.naar]] : []; pijlen.children[1].innerHTML = [...getekend, ...nu].map(([a, b]) => vorm(a, b, "zelf")).join(""); };
    const wis = () => { getekend = []; trek = null; toonGetekend(); };
    function vorm(van, naar, klas = "") {
      const [a, b] = xy(van, zwart).map((t) => t + .5), [c, d] = xy(naar, zwart).map((t) => t + .5), len = Math.hypot(c - a, d - b), ux = (c - a) / len, uy = (d - b) / len;
      const x = c - ux * .42, y = d - uy * .42;
      /* Een vorm, want twee doorzichtige delen geven een streepje waar ze elkaar raken. */
      const punt = (px, py, zij) => `${px - uy * zij} ${py + ux * zij}`, bx = a + ux * .3, by = b + uy * .3, S = .075, B = .24;
      return `<path class="punt ${klas}" d="M${punt(bx, by, S)}L${punt(x, y, S)}L${punt(x, y, B)}L${c - ux * .08} ${d - uy * .08}L${punt(x, y, -B)}L${punt(x, y, -S)}L${punt(bx, by, -S)}z"/>`;
    }
    function probeer(van, naar) {
      const z = Schaak.zetten(s).find((m) => m.van === van && m.naar === naar && (!m.prom || m.prom === "q"));
      gekozen = -1; if (z) opZet(z); return !!z;
    }
    const eigen = (n) => mag && s.bord[n] && Schaak.kleur(s.bord[n]) === s.beurt && (!held || held.includes(s.bord[n]));
    const veldBij = (e) => { const r = el.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * 8), y = Math.floor((e.clientY - r.top) / r.height * 8); return x < 0 || y < 0 || x > 7 || y > 7 ? -1 : zwart ? 63 - (y * 8 + x) : y * 8 + x; };
    el.addEventListener("pointerdown", (e) => {
      const n = veldBij(e), extra = e.button === 2 || (!e.button && (e.shiftKey || e.altKey || e.ctrlKey));
      /* Met de muis: slepen vanaf een veld zonder eigen stuk tekent een pijl. Vanaf een eigen stuk kan het met de rechterknop of met Shift. */
      if (e.isPrimary && e.pointerType === "mouse" && n >= 0 && (extra || (!e.button && !eigen(n) && !(mag && gekozen >= 0 && Schaak.zetten(s).some((z) => z.van === gekozen && z.naar === n))))) {
        trek = { van: n, naar: n, extra, weg: false }; try { el.setPointerCapture(e.pointerId); } catch {} if (!extra) { cursor = gekozen = -1; markeer(); } return;
      }
      if (!mag || !e.isPrimary || e.button) return; cursor = -1;
      if (gekozen >= 0 && gekozen !== n && probeer(gekozen, n)) { if (gekozen < 0) markeer(); return; }
      if (eigen(n)) { sleep = { n, was: gekozen === n, x: e.clientX, y: e.clientY, bezig: false }; gekozen = n; try { el.setPointerCapture(e.pointerId); } catch {} }
      markeer();
    });
    el.addEventListener("pointermove", (e) => {
      if (trek) { const n = veldBij(e); if (n !== trek.naar) { trek.naar = n; trek.weg = true; toonGetekend(); } return; }
      if (!sleep) return; const d = stukken[sleep.n], r = el.getBoundingClientRect(), v = r.width / 8;
      if (!sleep.bezig && Math.hypot(e.clientX - sleep.x, e.clientY - sleep.y) < 5) return;
      if (!sleep.bezig) { stop(d); laag.append(d); } sleep.bezig = true; const G = 1.15; zetNeer(d, (e.clientX - r.left) / v * 45 - 22.5 * G, (e.clientY - r.top) / v * 45 - 22.5 * G, G);
    });
    const los = (e) => {
      if (trek) { // dezelfde pijl nog een keer tekenen haalt hem weg, een gewone klik haalt alles weg
        const { van, naar, extra, weg: bewoog } = trek, is = ([a, b]) => a === van && b === naar; trek = null;
        if (e.type === "pointerup" && naar >= 0 && naar !== van) getekend = getekend.some(is) ? getekend.filter((p) => !is(p)) : [...getekend, [van, naar]]; else if (!bewoog && !extra) getekend = [];
        toonGetekend(); return;
      }
      if (!sleep) return; const { n, was, bezig } = sleep; sleep = null; const naar = e.type === "pointerup" ? veldBij(e) : -1;
      if (bezig) { if (naar >= 0 && naar !== n && probeer(n, naar)) return; if (stukken[n]) schuif(stukken[n], ...punt45(n)); if (naar !== n) gekozen = -1; }
      else if (was) gekozen = -1;
      markeer();
    };
    el.addEventListener("contextmenu", (e) => e.preventDefault()); el.addEventListener("pointerup", los); el.addEventListener("pointercancel", los);
    el.addEventListener("keydown", (e) => {
      const stap = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (stap) { e.preventDefault(); if (cursor < 0) cursor = zwart ? 3 : 60; else { const f = zwart ? -1 : 1, x = (cursor & 7) + f * stap[0], y = (cursor >> 3) + f * stap[1]; if (x >= 0 && x < 8 && y >= 0 && y < 8) cursor = y * 8 + x; } markeer(); }
      else if ((e.key === "Enter" || e.key === " ") && mag && cursor >= 0) { e.preventDefault(); if (gekozen >= 0 && probeer(gekozen, cursor)) return; gekozen = eigen(cursor) && gekozen !== cursor ? cursor : -1; markeer(); }
      else if (e.key === "Escape") { gekozen = -1; markeer(); }
    });
    return {
      zetStelling, speel, pijl, stand: (nieuw, over) => { s = nieuw; doel = over || []; markeer(); }, hint: (n) => markeer(n), vrij: (b) => { mag = b; el.classList.toggle("vrij", b); if (!b) { gekozen = -1; sleep = null; } },
      terug: () => { for (const n in stukken) schuif(stukken[n], ...punt45(+n)); gekozen = -1; markeer(); }, get stelling() { return s; },
    };
  }
  return { maak, mini, ruiten, stuk: stukSvg };
})();
