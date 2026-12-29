// jsc test/uitleg.js : stellingen waarvan de reden vaststaat
load("js/schaak.js"); load("js/uitleg.js"); let fout = 0;
function t(fen, san, lijn, moet, extra = {}) {
  const s = Schaak.lees(fen), z = Schaak.vind(s, san); if (!z) { fout++; print("ZET KAN NIET", san, fen); return; }
  let u = Schaak.doe(s, z); const l = lijn ? lijn.split(" ").map((x) => { const m = Schaak.vind(u, x); if (!m) print("LIJN KAN NIET", x, fen); u = Schaak.doe(u, m); return m; }) : [];
  const r = Uitleg.zin(s, z, { lijn: l, ...extra }); const ok = moet === "" ? r === "" : r.includes(moet); if (!ok) fout++; print(ok ? "goed" : "FOUT", "|", r || "(niets)", ok ? "" : `| verwacht: ${moet}`);
}
t("6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - -", "Rd8", "", "zet mat");
t("r3k3/8/8/3N4/8/8/8/4K3 w - -", "Nc7+", "Kd7 Nxa8 Kc6", "tegelijk de koning op e8 en de toren op a8 aan en wint een toren, bijvoorbeeld na Kd7 Pxa8");
t("4k3/8/2n5/8/8/8/6B1/4K3 w - -", "Bxc6+", "Ke7 Kd2", "pakt het paard op c6, dat niet gedekt staat");
t("4k3/3p4/2n5/8/8/8/8/4KB2 w - -", "Bb5", "Kd8 Kd2", "");
t("4k3/8/2n5/8/8/8/8/4KB2 w - -", "Bb5", "Kd7 Kd2 Ke6", "zet het paard op c6 vast (daarachter staat de koning)");
t("r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq -", "g6", "Qf3 Nf6", "voorkomt mat met Dxf7#");
t("rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -", "Nf3", "Nc6 Bb5 a6", "in het spel", { opening: true });
t("r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -", "O-O", "Nf6 d3 d6", "koning in veiligheid", { opening: true });
t("4k3/8/8/8/8/8/8/R3K3 w - -", "Rd1", "Ke7 Kf2 Ke6", "open d-lijn");
t("4k3/8/8/3P4/8/8/8/4K3 w - -", "d6", "Kd7 Kd2 Kxd6", "vrijpion");
t("4k3/8/8/1P6/8/8/8/4K3 w - -", "b6", "Kd7 Kd2 Kc6", "vrijpion");
t("4k3/8/8/3p4/4P3/8/8/4KB2 w - -", "exd5", "Kd7 Kd2 Kd6", "slaat de pion terug", { vorige: { slag: "P", naar: Schaak.nr("d5") } });
t("3qk3/8/8/8/4p3/8/4N3/3RK3 w - -", "Rxd8+", "Kxd8 Kf2 Kd7", "wint");
t("7k/6pp/8/8/8/8/q5PP/3Q2K1 w - -", "Qd8+", "Qg8 Qd4", "", {});
t("6k1/5ppp/8/8/8/2r5/5PPP/1R4K1 w - -", "h3", "h6 Rb8 Kh7", "");
t("rnbqk2r/pp3ppp/2p1pn2/8/1bBPP3/2N2N2/PP3PPP/R1BQK2R w KQkq -", "Qe2", "c5 dxc5 Nc6 O-O Bxc5", "");
t("6k1/p4p1p/1p2q3/1P1N1p1Q/4pP2/P3P3/6PP/2n3K1 w - -", "Qg5+", "Kf8 Nf6 Qe7", "");
t("2r1r1k1/ppp2pp1/2np3p/3N1P2/4Pq2/1P5P/1PP3QK/R5R1 w - -", "Nxf4", "g5 fxg6 fxg6 Qxg6+", "pakt de dame op f4", { vorige: { slag: "P", naar: Schaak.nr("f4") } });
print("fouten:", fout);
