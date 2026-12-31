/* Opgaven over de basisprincipes van de opening, voor de wereld Goed beginnen. Nagerekend met Stockfish (test/beginnen.js).
   [zetten tot nu toe, goede antwoorden, vraag, uitleg na een goede zet]. Nieuwe opgaven achteraan zetten: Fouten oefenen verwijst naar de plek. */
const BEGIN = (() => {
  const rij = (lijst) => lijst.map(([zetten, goed, vraag, reden]) => {
    let s = Schaak.begin(), z; for (const san of zetten.split(" ").filter(Boolean)) { z = Schaak.vind(s, san); if (!z) throw new Error(`Zet kan niet: ${zetten} (${san})`); s = Schaak.doe(s, z); }
    const [fen, , rok, ep] = Schaak.sleutel(s).split(" ");
    return { soort: "begin", fen, rok, ...(ep !== "-" ? { ep } : {}), held: "PNBRQK", ...(z ? { vorig: [Schaak.veld(z.van), Schaak.veld(z.naar)] } : {}), goed: goed.split(" "), vraag, reden };
  });
  const NIEUW = "Breng een stuk in het spel dat nog thuis staat, of rokeer.", DREIG = "Zwart dreigt iets op f2. Houd het tegen.";
  return {
    midden: rij([
      ["", "e4 d4", "Zet een pion midden op het bord", "Een pion in het midden houdt de stukken van zwart tegen en maakt de weg vrij voor je eigen stukken."],
      ["e4 e6", "d4", "Zet er een tweede pion naast", "Twee pionnen naast elkaar in het midden: sterker kun je niet beginnen."],
      ["d4 a6", "e4", "Zwart laat het midden vrij. Pak het", "Zwart gaf je het hele midden cadeau."],
      ["e4 c6", "d4", "Zet er een tweede pion naast", "Laat zwart maar aan de zijkant spelen. Jij hebt het midden."],
      ["d4 g6", "e4", "Zwart laat het midden vrij. Pak het", "Met twee pionnen in het midden hebben je stukken straks alle ruimte."],
      ["e4 e5 Nf3 d6", "d4", "Val het midden aan met een pion", "Je valt de pion op e5 aan en je loper op c1 kan er nu ook uit."]]),
    paarden: rij([
      ["e4 e5", "Nf3 Nc3", "Breng een paard naar buiten, naar het midden toe", "Vanaf daar kan je paard acht velden op. Aan de rand zijn het er maar vier."],
      ["e4 e5 Nf3 Nc6", "Nc3", "Breng nu je andere paard naar buiten", "Allebei je paarden kijken nu naar het midden."],
      ["d4 d5", "Nf3 Nc3", "Breng een paard naar buiten, naar het midden toe", "Eerst de paarden: je weet al waar ze goed staan. Van de lopers weet je dat vaak pas later."],
      ["e4 c5 Nf3 d6", "Nc3", "Breng nu je andere paard naar buiten", "Dit paard beschermt meteen je pion op e4."],
      ["d4 Nf6 Nf3 e6", "Nc3", "Welk veld is het best voor je andere paard?", "Op c3 let het paard op het midden. Op d2 staat het je loper in de weg."]]),
    lopers: rij([
      ["e4 e5 Nf3 Nc6 Nc3 Bc5", "Bc4 Bb5", "Zet je loper op een veld waar hij ver kan kijken", "Je loper kijkt nu ver het bord op. En tussen je koning en toren is het leeg."],
      ["d4 d5 Nf3 Nf6", "Bf4 Bg5", "Breng een loper naar buiten", "Deze loper gaat naar buiten voordat je de pion op e2 zet. Anders zit hij opgesloten."],
      ["e4 e5 Nf3 Nc6 Nc3 Nf6", "Bb5 Bc4", "De paarden zijn buiten. Nu een loper", "Eerst de paarden, dan de lopers. Bijna klaar om te rokeren."],
      ["d4 d5 Nf3 Nf6 Bf4 e6 e3 Be7", "Bd3", "Zet je andere loper op zijn beste veld", "Vanaf d3 kijkt je loper naar de kant waar zwart straks rokeert."],
      ["e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 Nc3 O-O", "Bg5 Be3", "Eén loper staat nog thuis. Breng hem naar buiten", "Al je lichte stukken doen mee."]]),
    rokeren: rij([
      ["e4 e5 Nf3 Nc6 Bc4 Bc5", "O-O", "Breng je koning in veiligheid", "Je koning staat veilig achter zijn pionnen en je toren doet mee."],
      ["e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7", "Be2 Bc4 Bd3 Bb5+", "Maak de weg vrij, zodat je straks kunt rokeren", "Tussen je koning en je toren staat nu niets meer."],
      ["d4 d5 Nf3 Nf6 e3 e6 Bd3 Be7", "O-O", "Breng je koning in veiligheid", "Rokeer liefst binnen tien zetten. Het midden gaat vaak snel open."],
      ["d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6", "Bd3 Be2 Bb5+", "Maak de weg vrij, zodat je straks kunt rokeren", "De loper is weg, dus rokeren kan bijna meteen."],
      ["e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6", "O-O", "Breng je koning in veiligheid", "Nu kun je rustig verder spelen."]]),
    dame: rij([
      ["e4 c5", "Nf3 Nc3 Bc4 Be2 Ne2 Bb5", "Breng een stuk in het spel. Je dame wacht nog even", "Paarden en lopers eerst. Je dame komt pas als ze niet meer weggejaagd kan worden."],
      ["e4 d5 exd5 Qxd5", "Nc3", "De zwarte dame is er te vroeg uit. Jaag haar weg met een stuk", "Jij brengt een stuk naar buiten en zwart moet wéér met zijn dame zetten."],
      ["e4 e5 Nc3 Qh4", "Nf3", "Jaag de dame weg en breng een stuk in het spel", "Twee dingen in één zet. Daarom is een vroege dame niet slim."],
      ["e4 d5 exd5 Qxd5 Nc3 Qe5+", "Be2 Nge2", "Je staat schaak. Zet er een stuk tussen, maar niet je dame", "Schaak was hier niet erg: jij hebt weer een stuk buiten."],
      ["e4 d5 exd5 Qxd5 Nc3 Qa5", "Nf3 Bc4 d4 Be2 Nge2 d3", "Zwart zet steeds met zijn dame. Ga jij door met je stukken of het midden", "Jij hebt straks veel meer stukken in het spel dan zwart."]]),
    nieuw: rij([
      ["e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5", "O-O Nc3 Be3 Bg5 Nbd2 Bd2", NIEUW, "Elke zet een nieuw stuk. Zo doet straks alles mee."],
      ["d4 d5 Nf3 Nf6 Bf4 e6", "Nc3 Nbd2", "Breng je andere paard in het spel", "Je loper en paard staan al goed. Laat ze staan en haal een ander stuk erbij."],
      ["e4 c6 d4 d5 Nc3 Nf6 e5 Nfd7", "Nf3 Be3 Bd3 Nge2 Bf4 Be2 Bd2", "Zwart zette twee keer met hetzelfde paard. Breng jij een nieuw stuk in het spel", "Elke keer dat zwart hetzelfde stuk zet, krijg jij een zet extra."],
      ["e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4", "O-O", "Drie stukken zijn buiten. Wat heeft je koning nu nodig?", "Stukken buiten, koning veilig. Precies goed."],
      ["d4 Nf6 Nf3 g6 Bf4 Bg7 e3 O-O", "Be2 Bd3 Nc3 Nbd2 Bc4", "Breng een stuk in het spel dat nog thuis staat", "Kijk op je onderste rij: welk stuk staat daar nog?"]]),
    herder: rij([
      ["e4 e5 Nc3 Bc5 a3 Qh4", "Qf3 Qe2 Nh3 g3", DREIG, "Dame en loper wezen samen naar f2. Dat zwakke veld moet je altijd in de gaten houden."],
      ["e4 e5 Nc3 Bc5 d3 Qf6", "Nf3 Qf3 Qe2 Nh3 Be3 Qd2 f4", DREIG, "Zwart wilde mat zetten op f2. Nu staat die dame daar alleen maar in de weg."],
      ["e4 e5 h3 Bc5 Nc3 Qf6", "Nf3 Qf3 Qe2", DREIG, "Kijk na elke zet van de ander: wat wil hij?"],
      ["e4 e5 Bc4 Bc5 d3 Qh4", "Qf3 Qe2 Qd2 Nh3 g3", DREIG, "Goed gezien. Straks jaag je de dame weg met een paard."]]),
    /* Zelf opbouwen: zwart blijft staan. hulp = een goede volgorde voor de hint. */
    opbouw: [
      { soort: "opbouw", ...(({ fen, rok }) => ({ fen, rok }))(rij([["e4 e5 Nf3 d6", "Bc4", "", ""]])[0]), held: "PNBRQK", par: 5, vraag: "Zet alles op een goede plek", hulp: "d4 Nc3 Bc4 Be3 O-O" },
      { soort: "opbouw", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR", rok: "KQkq", held: "PNBRQK", par: 7, vraag: "Zet alles op een goede plek", hulp: "e4 d4 Nf3 Nc3 Bc4 Bf4 O-O" },
      { soort: "opbouw", fen: "rnbqkb1r/ppp1pppp/3p1n2/8/8/8/PPPPPPPP/RNBQKBNR", rok: "KQkq", held: "PNBRQK", par: 8, lang: true, vraag: "Zet alles op een goede plek en rokeer naar de lange kant", hulp: "d4 Nc3 e4 Nf3 Bd3 Be3 Qd2 O-O-O" }],
  };
})();
