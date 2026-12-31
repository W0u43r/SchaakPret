/* Opgaven over plannen maken, voor de wereld Plannen maken. Nagerekend met Stockfish: het plan is een van de sterkste zetten.
   [stand, goede antwoorden, vraag, uitleg na een goede zet, tip na een andere zet, rokaderechten]. Nieuwe opgaven achteraan zetten. */
const PLAN = (() => {
  const rij = (tip, lijst, zwart) => lijst.map(([fen, goed, vraag, reden, rok = "-"]) => ({ soort: "begin", fen, rok, held: "PNBRQK", goed: goed.split(" "), vraag, reden, tip, ...(zwart ? { zwart } : {}) }));
  return {
    lijn: rij("Deze zet mag, maar zoek een zet met een toren. Waar kan die ver kijken?", [
      ["r4rk1/pp3ppp/2n1bn2/8/8/2N1BN2/PP3PPP/R4RK1", "Rad1 Rfd1", "Welke lijn is open? Zet er een toren op", "Op de open d-lijn kijkt je toren tot in de stelling van zwart."],
      ["r3r1k1/pp3ppp/2p2n2/8/3P4/2N2P2/PP4PP/R4RK1", "Rfe1 Rae1", "Zwart heeft een open lijn in handen. Bestrijd dat", "Laat een open lijn nooit zomaar aan de ander. Nu moet zwart ruilen of delen."],
      ["3r1rk1/pp2qppp/2p2n2/8/8/2N1PQ2/PP3PPP/R4RK1", "Rfd1 Rad1", "Zwart staat al op de open lijn. Wat doe jij?", "Je biedt een ruil aan, zodat zwart de d-lijn niet voor zich alleen heeft."],
      ["3r2k1/pp3ppp/4p3/8/8/4P2P/PP3PP1/2R3K1", "Rc7", "Je toren heeft een open lijn. Hoe haal je daar het meeste uit?", "Op de zevende rij valt je toren de pionnen van opzij aan."],
      ["r4rk1/1p3ppp/p3pn2/3p4/3P4/P3PN2/1P3PPP/2R2RK1", "Rc7", "Dring de stelling van zwart binnen", "Zwart kan de c-lijn nog niet betwisten zonder pion b7 te verliezen. Daarna kun je je andere toren erachter zetten."]]),
    voorpost: rij("Deze zet mag, maar zoek een sterk veld voor een paard: waar geen pion van zwart het zomaar kan wegjagen.", [
      ["r2q1rk1/pp2bppp/2npb3/4p3/4P3/2N1BN2/PPP2PPP/R2Q1RK1", "Nd5", "Welk veld kan zwart niet meer met een pion dekken?", "De c- en e-pion van zwart kunnen d5 niet meer beschermen. Dat maakt het een voorpost."],
      ["r1bq1rk1/pp2b1pp/2n1pn2/2pp1p2/3P1P2/2PBPN2/PP1N2PP/R1BQ1RK1", "Ne5", "Waar staat je paard het sterkst?", "Zwart speelde f7-f5 en kan e5 dus nooit meer met die pion aanvallen."],
      ["r1bq1rk1/pp1n1pbp/3p1np1/2pP4/4P3/2N2N2/PP2BPPP/R1BQ1RK1", "Nd2", "Je paard op f3 wil naar c4. Wat is de route?", "Vanaf c4 valt je paard de zwakke pion op d6 aan. Een paard mag best een omweg maken."],
      ["r2q1rk1/pb1nbppp/1p2pn2/2pp4/3P1B2/2PBPN2/PP1N1PPP/R2QK2R", "Ne5", "Zet een paard midden in de stelling van zwart", "Je paard staat gesteund door de pion op d4 en de loper op f4. Zo begint vaak een koningsaanval.", "KQ"],
      ["r2q1rk1/pp2bppp/2n1bn2/3p4/8/1N2PN2/PP2BPPP/R1BQ1RK1", "Nbd4 Nfd4", "Zwart heeft een losse pion op d5. Welk veld is nu van jou?", "Zet een paard vóór een geïsoleerde pion. De pion kan niet vooruit en jouw paard staat er veilig."]]),
    ruilen: rij("Deze zet mag, maar het gaat hier om een ruil. Welk stuk wil je graag kwijt, of welk stuk van zwart?", [
      ["r5k1/pp3ppp/1q6/8/3N4/1Q2P3/PP3PPP/R5K1", "Qxb6", "Je staat een paard voor. Maak het makkelijk", "Voor in stukken? Ruil stukken. Zonder dames kan zwart bijna niets meer proberen."],
      ["r4rk1/ppp2ppp/8/4n3/6q1/2N1BQ2/PPP2PPP/R4RK1", "Qxg4", "Je staat een loper voor en je dame wordt aangevallen", "Na de dameruil blijft jouw extra loper over, en er is geen aanval meer om bang voor te zijn."],
      ["r1bq1rk1/1p2bppp/p1np1n2/4p1B1/4P3/1NN5/PPP1BPPP/R2Q1RK1", "Bxf6", "Je wilt het veld d5. Welke ruil helpt?", "Dat paard was de belangrijkste verdediger van d5. Nu komt jouw paard daar sterk te staan."],
      ["r1bq1rk1/pp2bppp/2n2n2/2pp4/3P4/2N2NP1/PP2PPBP/R1BQ1RK1", "dxc5", "Welke ruil geeft zwart een zwakke pion?", "De pion op d5 heeft geen buren meer. Jouw loper op g2 en je paard kijken er al naar."]]),
    breuk: rij("Deze zet mag, maar zoek een pionzet die de stelling verandert.", [
      ["r1bq1rk1/pp1nbppp/4pn2/2pp4/3P4/2PBPN2/PP1N1PPP/R1BQ1RK1", "e4", "Je loper op c1 zit opgesloten. Welke pion maakt ruimte?", "Een pionnenbreuk opent het spel voor je stukken. Hier krijgt ook je loper lucht."],
      ["r1b2rk1/pp1nqppp/2p1pn2/8/2BP4/2N1PN2/PP3PPP/R2Q1RK1", "e4", "Pak ruimte in het midden", "Met pionnen op d4 en e4 heb jij de ruimte en staat de loper van zwart op c8 nog klem."],
      ["r1bq1rk1/ppp1npbp/3p2p1/3Pp2n/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1", "c5", "Het midden zit dicht. Aan welke kant heb jij de ruimte?", "Je pionnen wijzen naar de damevleugel, dus daar val je aan. Zwart zoekt het aan de andere kant."],
      ["r1b1r1k1/pp1nqpbp/2pp1np1/4p3/2PPP3/2N2N1P/PPQ1BPP1/R1B2RK1", "d5", "Zwart valt je midden aan. Ruilen of doorschuiven?", "Je houdt de ruimte en de toren op e8 kijkt nu tegen een muur."],
      ["r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1", "Rab1", "Je wilt b2-b4-b5 spelen. Welke toren help je daarbij?", "Dit heet de minderheidsaanval. Met b5 maak je straks een zwakke pion bij zwart."]]),
    aanval: rij("Deze zet mag, maar het kan scherper. Hoe kom je sneller bij de koning?", [
      ["r2q1rk1/pp1bppbp/2np1np1/8/3NP3/1BN1BP2/PPPQ2PP/2KR3R", "h4 g4", "De koningen staan aan verschillende kanten. Wat nu?", "Dan is het een race. Met je pionnen kun je aanvallen zonder je eigen koning bloot te geven."],
      ["2rq1rk1/pp1bppbp/3p1np1/4n3/3NP2P/1BN1BP2/PPPQ2P1/2KR3R", "h5", "Hoe open je de h-lijn voor je toren?", "Een pion is een lage prijs voor een open lijn naar de koning."],
      ["r1bq1rk1/1p1nbppp/p2p1n2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R", "g4", "Begin je aanval op de koning", "De pion op f3 steunt g4. Straks jaagt g5 het paard weg dat de koning verdedigt."],
      ["rnbq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R", "Bxh7+", "Er staat geen paard op f6. Durf je?", "Het klassieke loperoffer. Slaat de koning, dan komen Pg5+ en Dh5 en staat zwart er slecht voor.", "KQ"]]),
    slechtste: rij("Deze zet mag, maar kijk welk stuk van jou nog weinig doet. Waar wordt dat beter?", [
      ["8/1p3kpp/p4p2/8/8/P6P/1P3PP1/6K1", "Kf1", "Alleen koningen en pionnen. Welk stuk moet nu meedoen?", "In het eindspel is je koning een sterk stuk. Loop met hem naar het midden."],
      ["r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BPP1N2/PP1N1PPP/R1BQR1K1", "Nf1", "Je paard op d2 staat je loper in de weg. Waar gaat het heen?", "Via f1 gaat het paard naar g3 of e3, dichter bij de koning. En de loper op c1 is vrij."],
      ["r1bq1rk1/pp1n1ppp/2pbpn2/3p4/2PP4/1PN1PN2/PB3PPP/R2QKB1R", "Bd3 Be2", "Welk stuk doet nog niet mee?", "Je laatste lichte stuk komt eruit, en daarna kun je rokeren.", "KQ"],
      ["r1bq1rk1/ppp1bppp/2n2n2/3p4/3P4/2N2N2/PPP1BPPP/R1BQ1RK1", "Bf4", "Welk licht stuk staat nog thuis?", "Vanaf f4 kijkt je loper naar c7, en je torens krijgen ruimte."],
      ["r1b2rk1/pp1nqppp/2p1p3/3pP3/3P1P2/2NBP3/PP4PP/R2Q1RK1", "Rf3", "De toren op f1 staat achter zijn eigen pion. Hoe doet hij mee met de aanval?", "Via f3 kan de toren naar h3 of g3. Dat heet een torenlift."],
      ["3r2k1/pp3ppp/5n2/3p4/8/2N1P3/PP3PPP/2R3K1", "Nb5", "Je toren heeft de open lijn. Hoe helpt je paard?", "Het paard valt a7 aan en steunt de toren op c7."]]),
    zwart: rij("Deze zet mag, maar zoek een beter plan voor zwart.", [
      ["r2q1rk1/1b1nbppp/p2ppn2/1p6/3NPP2/P1NBB3/1PP3PP/R2Q1RK1", "Rc8", "Jij speelt zwart. Op welke lijn staat geen zwarte pion meer?", "Op de halfopen c-lijn drukt je toren op c3 en c2. Dat is het plan in bijna elke Sicilian."],
      ["r1bq1rk1/ppp2ppp/2nb1n2/3p4/3P4/2NB1N2/PPP2PPP/R1BQ1RK1", "Re8", "Er is maar één open lijn. Pak hem", "Wie het eerst op de open e-lijn staat, kan daar druk zetten."],
      ["2kr1b1r/ppp2ppp/2n5/3q4/3P2b1/5N2/PP2BPPP/R1BQ1RK1", "Bd6 Bb4", "Welk stuk doet nog niet mee?", "Nu doet alles mee en kan ook je andere toren naar het midden."],
      ["r5k1/pp3ppp/2n1q3/8/4Q3/4P3/PP3PPP/R5K1", "Qxe4", "Je staat een paard voor. Wat ruil je?", "Zonder dames is een extra paard genoeg om rustig te winnen."],
      ["r2q1rk1/ppp1bppp/2n1b3/3p4/3Pn3/2PB1N2/PP3PPP/RNBQR1K1", "f5", "Wit valt je sterke paard op e4 aan. Hoe houd je het daar?", "Een pion is de beste verdediger. Je paard blijft staan en je toren krijgt straks ruimte."],
      ["2r5/pp3pkp/6p1/8/8/1P2P2P/P4PP1/3R2K1", "Rc2", "Je toren heeft een open lijn. Waar staat hij het best?", "Op de tweede rij valt je toren de pionnen van opzij aan. Dat is de zevende rij, maar dan voor zwart."]], true),
    zwartbreuk: rij("Deze zet mag, maar zoek de pionzet of het stuk dat het midden van wit aanvalt.", [
      ["rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR", "c5", "Wit heeft ruimte. Waar val je zijn pionnenketen aan?", "Val een keten aan bij de basis. Hier is dat de pion op d4.", "KQkq"],
      ["r1bq1rk1/pp1n1ppp/2pbpn2/8/2BP4/2N1PN2/PP3PPP/R1BQ1RK1", "b5", "Win tijd met een pionzet", "De loper moet weg, en jouw loper op c8 kan straks naar b7."],
      ["r1b2rk1/pp1nqppp/2p1p3/8/2BP4/2R1PN2/PP3PPP/3Q1RK1", "e5", "Je loper op c8 zit klem. Welke pionzet bevrijdt hem?", "Je valt d4 aan en opent de lijn voor je loper. Capablanca speelde dit graag."],
      ["r1bq1rk1/ppp1npbp/3p2p1/3Pp2n/1PP1P3/2N2N2/P3BPPP/R1BQ1RK1", "f5 Nf4", "Wit komt op de damevleugel. Waar val jij aan?", "Je pionnen wijzen naar de koningsvleugel. In de King's Indian is dat jouw kant."],
      ["r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R", "Qb6 Nge7 Nh6", "Hoe zet je meer druk op d4?", "De dame drukt meteen op d4 en b2. Het paard kan via f5 hetzelfde doen.", "KQkq"]], true),
  };
})();
/* Eerste opgaven over de penning, voor Trucjes. Zelfde vorm. */
const PENNING = [
  ["4k3/pp3ppp/8/4q3/8/8/PP3PPP/3R1RK1", "Rde1 Rfe1", "Zet de dame vast voor haar koning", "De dame mag niet van de lijn af, want dan staat de koning schaak."],
  ["3rk3/ppp2ppp/8/3p4/4n3/8/PPPP1PPP/R3R1K1", "d3 f3", "Het paard zit vast. Hoe win je het?", "Val een vastgezet stuk aan met een pion. Het kan niet weglopen."],
  ["r3k2r/ppp2ppp/2n5/1B6/3P4/8/PPP2PPP/R4RK1", "d5", "Je loper zet het paard vast. Wat nu?", "Het paard kan niet weg en wordt nu door een pion aangevallen.", "kq"],
  ["2k4r/pp3ppp/2n5/8/3P4/8/PP3PPP/2R3K1", "d5", "Het paard zit vast voor de koning. Val het nog een keer aan", "Het paard mag niet weg. Zo win je het."],
  ["3r2k1/pp3pp1/2p3n1/8/6Q1/1B6/PP3PPP/4R1K1", "Qxg6", "Pion f7 zit vast door je loper. Wat kun je dus slaan?", "De pion op f7 mag niet terugslaan, want dan staat zijn koning schaak."],
].map(([fen, goed, vraag, reden, rok = "-"]) => ({ soort: "begin", fen, rok, held: "PNBRQK", goed: goed.split(" "), vraag, reden, tip: "Deze zet mag, maar gebruik dat een stuk van zwart niet weg kan." }));
const SPIES = [
  ["q7/5ppp/8/3k4/8/8/4BPPP/6K1", "Bf3+", "Koning en dame staan op één lijn. Maak er gebruik van", "De koning moet opzij en dan pak je de dame."],
  ["3r4/8/8/3k4/8/8/5PPP/4Q1K1", "Qd1+ Qd2+ Qa5+", "Win de toren met schaak", "Schaak eerst, dan de toren erachter."],
].map(([fen, goed, vraag, reden]) => ({ soort: "begin", fen, rok: "-", held: "PNBRQK", goed: goed.split(" "), vraag, reden, tip: "Zoek een schaak waarbij er iets achter de koning staat." }));
