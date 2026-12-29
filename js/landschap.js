/* De tekeningen boven de werelden van het leerpad. Alles is vlak SVG, zodat het op elk scherm scherp blijft.
   Per wereld-id: lucht, verre heuvels, land, donkere vakken, tekstkleur en wat er staat. */
const Landschap = (() => {
  const veel = (f, plekken) => plekken.map((p) => f(...p)).join(""), P = (d, k) => `<path d="${d}" fill="${k}"/>`;
  const boom = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-22" width="8" height="24" fill="#7a4d2b"/><circle cy="-38" r="22" fill="#3f8f3c"/><circle cx="-6" cy="-43" r="12" fill="#5bb04f"/></g>`;
  const den = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-10" width="8" height="12" fill="#5b3a22"/>${P("M0-84L20-48H-20z", "#2f7a4c")}${P("M0-62L26-22H-26z", "#256640")}${P("M0-40L31-6H-31z", "#1c5233")}</g>`;
  const muur = (x, y, w, h, k, d) => { let t = ""; for (let i = 0; i < w; i += 16) t += `M${x + i} ${y - h - 9}h9v10h-9z`; return `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${k}"/>${P(t, k)}${d ? P(`M${x + w / 2 - 10} ${y}v-20a10 10 0 0 1 20 0v20z`, d) : ""}`; };
  const vlag = (x, y, k) => `<path d="M${x} ${y}v-34" stroke="#43302a" stroke-width="3"/>${P(`M${x} ${y - 34}l24 8-24 8z`, k)}`;
  const kasteel = (x, y, k, d) => muur(x, y, 110, 44, k, d) + muur(x - 16, y, 34, 78, k) + muur(x + 92, y, 34, 78, k) + vlag(x + 1, y - 84, "#c8372d") + vlag(x + 109, y - 84, "#c8372d");
  const berg = (x, y, h, k, sneeuw = "#fff") => P(`M${x - h * .8} ${y}L${x} ${y - h}L${x + h * .8} ${y}z`, k) + P(`M${x - h * .24} ${y - h * .7}L${x} ${y - h}L${x + h * .24} ${y - h * .7}l${-h * .1} ${h * .08}l${-h * .09} ${-h * .07}l${-h * .1} ${h * .09}l${-h * .1} ${-h * .09}z`, sneeuw);
  const wolk = (x, y, s = 1, k = "#fff") => `<g transform="translate(${x} ${y}) scale(${s})" fill="${k}"><circle r="15"/><circle cx="20" cy="-8" r="19"/><circle cx="42" r="14"/><rect x="-2" y="-1" width="46" height="15" rx="7"/></g>`;
  const ster = (x, y, r = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff3c4"/>`, zon = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`;
  const HEUVEL = "M0 120C120 70 220 80 340 112S560 60 680 92S760 104 800 102V180H0z", LAND = "M0 152C140 128 260 138 400 148S640 126 800 140V180H0z";
  const L = {
    0: ["#c9ecff", "#a5d97f", "#5fae4e", "#2f7a35", "#17351a", zon(610, 38, 20, "#ffd34d") + wolk(420, 40, .8) + wolk(720, 34, .7), veel(boom, [[470, 146, .9], [540, 138, 1.15], [610, 138, .8]])],
    1: ["#d9f3dc", "#7dba86", "#3f8a55", "#1f5a38", "#12321f", wolk(500, 34, .7), veel(den, [[440, 150, .8], [490, 146, 1.1], [545, 144, .85], [600, 142, 1.2], [650, 140, .8]])],
    2: ["#ffe3bd", "#f0b06a", "#d07a3a", "#8f4317", "#4a210a", zon(470, 52, 24, "#fff3c9"), kasteel(520, 146, "#a9a4b3", "#54331d")],
    8: ["#e8dcff", "#b79bec", "#7f5cc4", "#4b2f8a", "#2b1658", `<path d="M640 20a26 26 0 1 0 22 40a22 22 0 1 1-22-40z" fill="#fff0a8"/>` + veel(ster, [[420, 30], [480, 58, 3], [540, 26, 2.5], [590, 60]]), muur(540, 146, 46, 78, "#5a3d9c", "#ffd34d") + P("M532 60L563 14L594 60z", "#c8518f") + veel(boom, [[480, 146, .7]])],
    3: ["#c8f0f6", "#6fc3dc", "#2f8fb8", "#125a7d", "#0b3448", zon(700, 30, 18, "#ffd34d") + wolk(440, 36, .7), P("M500 124h112l-16 26h-80z", "#a3542b") + `<path d="M556 124V44" stroke="#5b3a22" stroke-width="5"/>` + P("M560 48c34 14 40 44 38 66h-38z", "#fff") + P("M552 56c-26 12-34 36-32 58h32z", "#ffd9c9")],
    4: ["#ffefc4", "#f3cd7c", "#dda544", "#93600f", "#4a2f05", zon(440, 44, 26, "#ff9d4d"), P("M480 146L550 66L620 146z", "#e9b758") + P("M550 66L620 146H566z", "#b98527") + P("M590 144L636 92L682 144z", "#e9b758") + P("M636 92L682 144H646z", "#b98527")],
    9: ["#164a52", "#1f6b6a", "#2a8a7c", "#0c4a4a", "#e9fff9", `<circle cx="470" cy="42" r="18" fill="#f4f0c0"/>` + veel(ster, [[540, 24], [600, 46, 3], [660, 22], [410, 30]]), P("M500 148a70 62 0 0 1 140 0z", "#123a40") + P("M540 148a30 34 0 0 1 60 0z", "#061d21") + `<circle cx="562" cy="134" r="4" fill="#ffd34d"/><circle cx="578" cy="134" r="4" fill="#ffd34d"/>`],
    5: ["#dceafa", "#a9c3de", "#6f94b8", "#345a80", "#172c42", wolk(430, 36, .8), berg(500, 148, 92, "#5f7f9f") + berg(590, 148, 122, "#4a6a8b") + berg(660, 148, 80, "#6c8cab")],
    6: ["#ffd9e6", "#f39bb8", "#d9608a", "#94284f", "#4d0f28", wolk(420, 60, .9) + wolk(660, 40, 1), wolk(470, 128, 1.5, "#fff1f6") + wolk(590, 134, 1.4, "#fff1f6") + muur(520, 112, 76, 40, "#c98bd6", "#6b2f7c") + vlag(558, 66, "#ffd34d")],
    10: ["#e4e7ea", "#aab2ba", "#727d88", "#3a444e", "#1c232a", wolk(430, 36, .8, "#c3cad1") + wolk(640, 30, .9, "#c3cad1"), muur(420, 146, 260, 40, "#8f98a1") + muur(440, 146, 40, 74, "#7a848e") + muur(600, 146, 40, 74, "#7a848e") + muur(520, 146, 40, 56, "#7a848e", "#2d343b") + vlag(460, 66, "#2f6fd0") + vlag(620, 66, "#2f6fd0")],
    11: ["#d8f6ff", "#a3e0f2", "#62b9d8", "#1f6f92", "#0b3547", zon(440, 40, 18, "#fff"), berg(480, 148, 70, "#8fd3ea") + berg(640, 148, 96, "#7cc6e2") + P("M540 148l14-54 16 30 14-62 18 60 12-22 12 48z", "#e9fbff") + P("M584 62l18 60-8 26h-18z", "#b8eaf8")],
    7: ["#4a1626", "#7a2130", "#a8322f", "#5e1420", "#ffeedd", zon(450, 44, 16, "#ffb347") + veel(ster, [[520, 24], [660, 34], [410, 60]]), P("M470 148L545 52h40L664 148z", "#3a1018") + P("M545 52h40l-6 18-8-6-7 22-8-20-6 8z", "#ff8a2b") + `<circle cx="548" cy="32" r="6" fill="#ffb347"/><circle cx="584" cy="26" r="8" fill="#ff8a2b"/><circle cx="566" cy="14" r="5" fill="#ffd34d"/>`],
    12: ["#15123a", "#2b2468", "#443a96", "#1d1858", "#f3f0ff", veel(ster, [[400, 30], [440, 62, 3], [500, 22], [560, 40, 3], [610, 18], [680, 50], [740, 24, 3], [330, 48]]), `<circle cx="570" cy="86" r="36" fill="#f0a45e"/><path d="M546 60a36 36 0 0 0 20 62a50 50 0 0 1-20-62z" fill="#d9803a"/><ellipse cx="570" cy="86" rx="62" ry="13" fill="none" stroke="#ffe0a8" stroke-width="6" transform="rotate(-16 570 86)"/>`],
  };
  const kleuren = (id) => { const [a, b, c, d, e] = L[id]; return `--lucht:${a};--ver:${b};--land:${c};--vak:${d};--wtekst:${e}`; };
  const beeld = (id) => `<svg class="uitzicht" viewBox="0 0 800 170" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${L[id][5]}<path d="${HEUVEL}" class="ver"/>${L[id][6]}<path d="${LAND}" class="land"/></svg>`;
  return { kleuren, beeld };
})();
