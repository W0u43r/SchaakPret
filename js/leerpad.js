/* Leerpad: werelden met levels, eindbazen, indeling op niveau, dagpuzzel en badges. */
const plak = (naam, van, tot) => STELLINGEN[naam].slice(van, tot);
/* id is vast: daaronder staat de voortgang. Nieuwe levels daarom achteraan zetten, nieuwe werelden een nieuw id geven.
   orde: in welke volgorde de levels op het pad staan; de voortgang blijft bij de plek in deze lijst (nr).
   Een level mag bij een andere wereld op het pad staan: "5/1" in orde is level 1 van de lijst van wereld 5. De sterren blijven onder 5/1.
   [naam, uitleg, opgaven] · spel: een potje tegen Stockfish vanaf een stand · les: een openingsvariant. */
/* Binnen een level eerst de opgaven met weinig zetten. nrs: de plek in de oude lijst, voor Fouten oefenen. */
const opVolgorde = (rij) => { const zetten = (r) => (Array.isArray(r) ? r[2].split(" ").length : r.par || 0), nrs = rij.map((_, n) => n).sort((a, b) => zetten(rij[a]) - zetten(rij[b]) || a - b); return { nrs, opgaven: nrs.map((n) => rij[n]) }; };
const WERELDEN = [
  { id: 0, orde: [0, 1, 2, 3, 4, 9, 5, 6, 7, 8, 10], naam: "De stukken", niveau: "Beginner", kort: "Hoe loopt elk stuk?", levels: [
    ["Toren", "De toren loopt recht: vooruit, achteruit en opzij, zo ver als hij wil. Pak alle sterren.", OPGAVEN.toren],
    ["Torendoolhof", "De toren kan niet over andere stukken heen. Zoek een weg langs de pionnen.", OPGAVEN.toren2],
    ["Loper", "De loper loopt schuin, zo ver als hij wil. Hij blijft altijd op dezelfde kleur velden.", OPGAVEN.loper],
    ["Loperdoolhof", "Zoek een schuine weg langs de pionnen.", OPGAVEN.loper2],
    ["Dame", "De dame loopt recht én schuin. Zij is het sterkste stuk.", OPGAVEN.dame],
    ["Koning", "De koning mag alle kanten op, maar steeds één stap.", OPGAVEN.koning],
    ["Paard", "Het paard springt: twee velden recht en dan één opzij. Het mag over andere stukken heen.", OPGAVEN.paard],
    ["Paardentocht", "Denk een paar sprongen vooruit.", OPGAVEN.paard2],
    ["Pion", "Een pion loopt vooruit, maar slaat schuin. Aan de overkant wordt hij een dame. Breng hem naar de overkant.", OPGAVEN.pion],
    ["Damedoolhof", "De dame kan veel, maar niet over stukken heen.", OPGAVEN.dame2],
    ["Sluipende koning", "De koning mag nooit op een veld komen dat wordt aangevallen. Sluip er veilig omheen.", OPGAVEN.koning2]],
    baas: { naam: "Pionnenprins", figuur: "p", zegt: "Wie het eerst een pion aan de overkant heeft, wint.", fen: "4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - -", doel: "pion", dom: .75, sterk: 0, go: "depth 1" } },
  { id: 1, orde: [0, 1, 2, 9, 3, 4, 10, 5, 6, 7, 11, 8], naam: "Slaan en verdedigen", niveau: "Beginner", kort: "Wat is veilig en wat is een stuk waard?", levels: [
    ["Slaan", "Je slaat een stuk door op zijn veld te gaan staan. Pak alle zwarte stukken.", OPGAVEN.slaan1],
    ["Dame op jacht", "Pak alles, in zo weinig mogelijk zetten.", OPGAVEN.slaan2],
    ["Paard op jacht", "Pak alles met het paard. Let op de volgorde.", OPGAVEN.slaan3],
    ["Wat is het waard?", "Een pion is 1 punt, paard en loper 3, toren 5 en dame 9. Sla het duurste stuk.", OPGAVEN.duurste],
    ["Gratis stuk", "Sla alleen een stuk dat niet verdedigd is. Anders word je teruggeslagen.", OPGAVEN.gratis],
    ["Sluipen", "Ga naar de ster. Kom nooit op een veld waar zwart je kan slaan.", OPGAVEN.veilig],
    ["In veiligheid", "Een van je stukken wordt aangevallen. Breng het in veiligheid.", OPGAVEN.red],
    ["Verdedigen", "Je kunt een stuk ook beschermen: wie het slaat, wordt dan teruggeslagen.", OPGAVEN.bescherm],
    ["Alles door elkaar", "Lees goed wat je moet doen.", OPGAVEN.mix],
    ["Grote jacht", "Elk stuk jaagt op zijn eigen manier. Denk vooruit.", OPGAVEN.slaan4],
    ["Gratis stukken", "Zoek het ene stuk dat niemand verdedigt.", OPGAVEN.gratis2],
    ["Reddingsactie", "Weglopen, slaan of verdedigen: kies wat werkt.", OPGAVEN.red2]],
    baas: { naam: "Slordige Sjors", figuur: "n", zegt: "Wie het eerst 10 punten slaat, wint. Weet je nog? Pion 1, paard en loper 3, toren 5, dame 9.", doel: "buit", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: .6, sterk: 0, go: "depth 1" } },
  { id: 2, orde: [0, 7, 1, 8, 2, 3, 4, 5, 9, 6, "5/1"], naam: "Schaak en mat", niveau: "Beginner", kort: "Val de koning aan en maak het af", levels: [
    ["Schaak", "Schaak betekent: jij valt de koning aan. Geef schaak op een veld waar je niet geslagen wordt.", OPGAVEN.schaak],
    ["Eerste mat", "Mat is schaak waar de koning niet meer uit kan. Zet mat in één zet.", OPGAVEN.mat],
    ["Mat in één", "Deze standen komen uit echte partijen. Kijk naar elk schaak dat je kunt geven.", plak("mat1", 0, 6)],
    ["Mat zoeken", "Kan de koning weg? Kan iemand ertussen? Kan het stuk geslagen worden? Nee? Dan is het mat.", plak("mat1", 6, 12)],
    ["Vol bord", "Meer stukken op het bord, nog steeds mat in één.", plak("mat1", 18, 24)],
    ["Verstopt mat", "Kijk ook naar lange lijnen van lopers en dames.", plak("mat1", 30, 36)],
    ["Matmeester", "Zes keer mat in één op een druk bord.", plak("mat1", 42, 48)],
    ["Schaakjager", "Geef schaak zonder dat je stuk geslagen wordt.", OPGAVEN.schaak2],
    ["Samen mat", "Twee stukken helpen elkaar de koning te vangen.", OPGAVEN.mat2],
    ["Mat op volle borden", "Mat in één, met alles op het bord.", EXTRA.mat1]],
    baas: { naam: "Koning Wiebel", figuur: "k", zegt: "Ik begin zonder dame, maar ik let wel op!", fen: "rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: .35, sterk: 0, go: "depth 1" } },
  { id: 8, orde: [0, 1, 2, 3, 4, 5, 6, "5/2"], naam: "Bijzondere zetten", niveau: "Beginner", kort: "Rokeren, en passant, pat en uit schaak komen", levels: [
    ["Rokeren", "Koning en toren zetten samen in één beurt. Zet de koning twee velden opzij; de toren springt eroverheen. Er mag niets tussen staan.", OPGAVEN.rok1],
    ["Welke kant op?", "Rokeren mag niet als de koning schaak staat, of door of op een aangevallen veld komt. Kijk welke kant wel mag.", OPGAVEN.rok2],
    ["En passant", "Loopt een pion twee velden vooruit en komt hij naast jouw pion? Dan mag je hem meteen schuin slaan, alsof hij één veld liep. Alleen nu!", OPGAVEN.ep],
    ["Uit schaak", "Sta je schaak? Loop weg of sla de aanvaller. Kies iets wat niets kost.", OPGAVEN.uit1],
    ["Ervoor zetten", "Je kunt ook een stuk tussen de aanvaller en je koning zetten.", OPGAVEN.uit2],
    ["Pas op voor pat", "Zet mat in één zet. Maar let op: kan de koning niet weg en staat hij niet schaak, dan is het pat en dus gelijkspel.", OPGAVEN.patval],
    ["Zet pat", "Pat is gelijkspel. Dat is mooi als je aan het verliezen bent. Zorg dat zwart niet meer kan zetten, zonder schaak te geven.", OPGAVEN.pat]],
    baas: { naam: "Kasteelheer Karel", figuur: "r", zegt: "Wie het eerst drie keer schaak geeft, wint. Mat is ook goed.", doel: "schaak3", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: .4, sterk: 0, go: "depth 1" } },
  { id: 3, naam: "Goed beginnen", niveau: "Gevorderde beginner", kort: "Pionnen in het midden, stukken eruit en rokeren", levels: [
    ["Het midden", "Wie het midden heeft, heeft ruimte. Begin daarom met een pion in het midden.", "midden", "P"],
    ["Eerst de paarden", "Breng je paarden naar buiten, naar het midden toe. Een paard aan de rand kan weinig.", "paarden", "N"],
    ["Dan de lopers", "Zijn de paarden buiten? Dan zijn je lopers aan de beurt. Zet ze waar ze ver kunnen kijken.", "lopers", "B"],
    ["Snel rokeren", "In het midden is je koning niet veilig. Haal de stukken ertussenuit en rokeer.", "rokeren", "K"],
    ["De dame wacht", "Een dame die te vroeg naar buiten komt, wordt steeds weggejaagd. Dat kost zetten.", "dame", "Q"],
    ["Steeds een nieuw stuk", "Zet niet twee keer met hetzelfde stuk als het niet hoeft. Haal liever een ander stuk erbij.", "nieuw", "R"],
    ["Pas op voor f2", "Op f2 let alleen je koning. Komen de dame en loper van zwart daar samen op af, dan dreigt mat.", "herder", "K"],
    ["Alles op zijn plek", "Nu alles samen. Zwart wacht rustig, dus jij kunt je stukken neerzetten.", "opbouw", "R"]].map(([naam, tekst, k, icoon]) => ({ naam, tekst, icoon, ...opVolgorde(BEGIN[k]) })),
    baas: { naam: "Gravin Gambiet", figuur: "b", zegt: "Een gewone partij, met alle stukken. Ik maak nog weleens een foutje.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: .25, sterk: 0, go: "depth 1" } },
  { id: 4, orde: [0, 1, 2, 7, 3, 4, 5, 9, 10, 11], naam: "Trucjes", niveau: "Gevorderde beginner", kort: "Losse stukken, dubbele aanvallen en penningen", levels: [
    ["Pak het", "De tegenstander zette net een stuk verkeerd. Win materiaal.", plak("pak", 0, 6)],
    ["Wat staat los?", "Kijk na elke zet: welk stuk is niet verdedigd?", plak("pak", 12, 18)],
    ["Goed tellen", "Tel wie er slaat en wie er terugslaat.", plak("pak", 30, 36)],
    ["Dubbele aanval", "Val twee dingen tegelijk aan. De ander kan er maar één redden.", plak("vork", 0, 6)],
    ["Dubbele aanval 2", "Schaak plus een ander doel werkt het best.", plak("vork", 6, 12)],
    ["Vorkmeester", "Dezelfde truc, op een voller bord.", plak("vork", 12, 19)],
    ["Druk bord", "Veel stukken, één kans.", plak("pak", 90, 96)],
    ["Slim slaan", "Twee stukken kunnen slaan. Welk stuk slaat het beste?", EXTRA.pak1],
    ["Verstopt cadeau", "Er is iets te winnen, maar het valt niet op.", EXTRA.pak2],
    ["Vastzetten", "Staat er een belangrijk stuk achter? Dan kan het voorste niet weg. Dat heet een penning.", [...PENNING, ...CLUB.penning2]],
    ["Door de koning heen", "Geef schaak, zodat de koning opzij moet. Wat staat erachter?", [...SPIES, ...CLUB.spies]],
    ["Mat op de onderste rij", "Een koning achter zijn eigen pionnen kan niet weg.", CLUB.rij1]],
    baas: { naam: "Vorkenridder", figuur: "n", zegt: "Pas op voor mijn paarden!", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: .1, sterk: 0, go: "depth 2" } },
  { id: 9, orde: ["4/6", "4/8", 2, 3, 4, 0, 1], naam: "Geheime wapens", niveau: "Clubspeler", kort: "Aftrekaanvallen, spiesen en vorken met een vervolg", levels: [
    ["Aftrekaanval", "Haal een stuk weg, zodat het stuk erachter ineens aanvalt. Met het stuk dat je weghaalt doe je nóg iets.", EXTRA.aftrek1],
    ["Aftrekaanval 2", "Zoek stukken van jezelf die op één lijn staan met een zwaar stuk van de ander.", EXTRA.aftrek2],
    ["Vork met vervolg", "Val twee dingen aan en haal de winst binnen.", EXTRA.vork1],
    ["Vork met vervolg 2", "Soms moet je eerst iets offeren om de vork te krijgen.", EXTRA.vork2],
    ["Penning en spies", "Twee stukken op één lijn? Dan kan het voorste niet weg, of het achterste valt.", EXTRA.lijn]],
    baas: { naam: "Agent Aftrek", figuur: "b", zegt: "Achter elk stuk zit een ander stuk. Let op je lijnen!", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: .05, sterk: 1, go: "depth 3" } },
  { id: 5, orde: [0, 3, 4, 5, 6], naam: "Eindspel", niveau: "Clubspeler", kort: "Winnen als er weinig stukken over zijn", levels: [
    ["Pion naar de overkant", "De koning kan je pion niet meer inhalen. Loop door en promoveer.", { fen: "8/8/8/7k/P7/8/8/K7 w - -", doel: "pion", par: 5 }],
    ["Twee torens", "Sluit de koning rij voor rij op en zet mat.", { fen: "8/8/8/4k3/8/8/8/R3K2R w - -", par: 12 }],
    ["Dame en koning", "Maak het vak van de koning kleiner en haal je eigen koning erbij. Pas op voor pat.", { fen: "8/8/8/4k3/8/8/8/3QK3 w - -", par: 15 }],
    ["Koning voorop", "Je koning staat vóór de pion en houdt de weg vrij. Promoveer.", { fen: "4k3/8/4K3/4P3/8/8/8/8 w - -", doel: "pion", par: 8 }],
    ["Oppositie", "Loop met je koning voor de pion uit. Bewaar de pionzet tot je hem nodig hebt.", { fen: "8/3k4/8/8/3K4/8/3P4/8 w - -", doel: "pion", par: 16 }],
    ["Twee pionnen", "Verbonden pionnen beschermen elkaar. Promoveer er een.", { fen: "8/8/4k3/8/3PP3/4K3/8/8 w - -", doel: "pion", par: 16 }],
    ["Toren en koning", "De toren sluit de koning op, je eigen koning duwt hem naar de rand.", { fen: "8/8/8/4k3/8/8/8/R3K3 w - -", par: 26 }]],
    baas: { naam: "Oude Toren", figuur: "r", zegt: "Ik maak bijna geen weggevers meer.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: 0, sterk: 1, go: "depth 4" } },
  { id: 6, orde: [0, 1, 4, 2, 5, 3, 6, 10], naam: "Vooruitdenken", niveau: "Clubspeler", kort: "Combinaties van twee zetten en mat in twee", levels: [
    ...[0, 1, 2, 3].map((n) => [`Combinatie ${n + 1}`, "Reken door: jouw zet, het antwoord, en dan de klap. Begin met schaak en slaan.", plak("combi2", n * 7, n * 7 + 7)]),
    ...[0, 1, 2].map((n) => [`Mat in twee ${n + 1}`, "Zoek een zet waarna de ander geen goed antwoord heeft.", plak("mat2", n * 6, n * 6 + 6)]),
    ...[0, 1, 2].map((n) => [`Rekenen ${n + 1}`, "Twee zetten diep. Wat doet de ander, en wat dan?", EXTRA[`combi2${"abc"[n]}`]]),
    ...[0, 1, 2].map((n) => [`Matnet ${n + 1}`, "Mat in twee. Laat de koning geen uitweg.", EXTRA[`mat2${"abc"[n]}`]])],
    baas: { naam: "Barones Combinatie", figuur: "q", zegt: "Ik reken een paar zetten vooruit. Jij ook?", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: 0, sterk: 6, go: "depth 7 movetime 300" } },
  { id: 10, orde: [0, 1, "6/7", 2, "6/8", 3, "6/9", 4], naam: "Goed verdedigen", niveau: "Clubspeler", kort: "Vind de zet die je redt, en reken hem na", levels: [
    ...["Eén zet redt je. Kijk eerst wat de ander dreigt.", "Aanval is soms de beste verdediging.", "Welk stuk staat in gevaar? En wat kun je terugdoen?", "Alle andere zetten verliezen. Neem de tijd.", "Druk bord, één goede zet."].map((u, n) => [`Redding ${n + 1}`, u, EXTRA[`red${n + 1}`]])],
    baas: { naam: "Stormridder", figuur: "n", zegt: "Ik val aan met alles wat ik heb. Houd jij 25 zetten vol? Winnen mag ook.", houd: 25, fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: 0, sterk: 8, go: "depth 7 movetime 300" } },
  { id: 13, naam: "Je eerste openingen", niveau: "Clubspeler", kort: "Vaste beginzetten met wit en zwart", levels: [
    ["Italian Game", "italiaans", 0], ["Italian Game 2", "italiaans", 1], ["Italian Game 3", "italiaans", 2], ["Queen's Gambit", "damegambiet", 0], ["Queen's Gambit 2", "damegambiet", 1], ["London System", "londen", 0],
    ["Vienna Gambit", "weens", 0], ["Scotch Gambit", "schots", 0], ["Ruy Lopez", "spaans", 0], ["Sicilian met zwart", "siciliaans", 0], ["Slav met zwart", "slavisch", 0], ["King's Indian met zwart", "koningsindisch", 0]].map(([naam, o, n]) => ({ naam, les: [o, n] })),
    baas: { naam: "Boekenwurm", figuur: "b", zegt: "Ik heb alle boeken over openingen gelezen. Jij ook?", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: 0, sterk: 8, go: "depth 7 movetime 300" } },
  { id: 14, orde: [0, 1, 2, "6/11", 3, 4, 5, 7, 8, "6/12", 6], naam: "Slimme wendingen", niveau: "Sterke clubspeler", kort: "Weglokken, tussenzetten en stille zetten", levels: [
    ["Lokken", "Geef een stuk weg om een stuk van de ander naar een slecht veld te lokken.", CLUB.lok],
    ["Weglokken", "Eén stuk bewaakt iets belangrijks. Lok het weg of sla het, en de rest staat los.", CLUB.weg],
    ["Tussenzet", "Sla niet meteen terug. Is er eerst iets sterkers?", CLUB.tussen],
    ["Stille zet", "Geen schaak en niet slaan, en toch wint deze zet.", CLUB.stil],
    ["De onderste rij 2", "Een koning achter zijn eigen pionnen kan niet weg. Maak daar gebruik van.", CLUB.rij],
    ["Offeren voor mat", "Materiaal telt niet meer als het mat is.", CLUB.offer],
    ["Stil en toch mat", "De eerste zet is geen schaak, maar mat is niet meer te stoppen.", CLUB.stilmat],
    ["Lokken 2", "Het offer valt minder op. Kijk ook naar schaak en slaan die eerst dom lijken.", CLUB.lok2],
    ["Stille zet 2", "Wat wil je dreigen, en kan de ander daar iets tegen doen?", CLUB.stil2]],
    baas: { naam: "Valse Vos", figuur: "b", zegt: "Bij mij is niets wat het lijkt. Kijk goed wat mijn zet echt doet.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: 0, sterk: 9, go: "depth 8 movetime 300" } },
  { id: 15, orde: [5, 0, 1, 6, 2, 3, 7, 4], naam: "Plannen maken", niveau: "Sterke clubspeler", kort: "Wat doe je als er niets te slaan valt?", levels: [
    ["Open lijnen", "Torens horen op lijnen zonder pionnen. Zoek die lijn, en daarna de zevende rij.", "lijn", "R"],
    ["Een plek voor je paard", "Een voorpost is een veld waar zwart je paard niet met een pion kan wegjagen.", "voorpost", "N"],
    ["Goed ruilen", "Ruil niet zomaar. Vraag je af wat er overblijft als de stukken weg zijn.", "ruilen", "Q"],
    ["Pionnenbreuk", "Met een pionzet verander je de stelling. Kies de kant waar jij de ruimte hebt.", "breuk", "P"],
    ["De koning aanvallen", "Open lijnen naar de koning en haal genoeg stukken erbij.", "aanval", "B"],
    ["Je slechtste stuk", "Weet je geen plan? Zoek het stuk dat het minst doet en geef het een betere plek.", "slechtste", "K"],
    ["Plannen met zwart", "Nu speel jij zwart. De ideeën zijn hetzelfde, het bord staat andersom.", "zwart", "r"],
    ["Breken met zwart", "Heeft wit het midden? Val het aan met een pion.", "zwartbreuk", "p"]].map(([naam, tekst, k, icoon]) => ({ naam, tekst, icoon, ...opVolgorde(PLAN[k]) })),
    baas: { naam: "De Strateeg", figuur: "r", zegt: "Ik heb altijd een plan. Heb jij er ook een?", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: 0, sterk: 10, go: "depth 8 movetime 300" } },
  { id: 16, orde: ["11/2", "11/3", 0, 1, 2, 3, 4, 5, 6, 7, 8], naam: "Eindspel in de praktijk", niveau: "Sterke clubspeler", kort: "De ene zet die wint of redt", levels: [
    ["Pionnen: win", "Eén zet wint, de rest is gelijkspel. Tel zetten en let op de oppositie.", CLUB.pionwinst],
    ["Pionnen: win 2", "Reken uit wie er eerst is, tot en met de promotie.", CLUB.pionwinst2],
    ["Pionnen: red", "Eén zet houdt gelijkspel. Waar moet je koning heen?", CLUB.pionred],
    ["Torens: win", "Koning afsnijden, je pion steunen of schaak ontwijken: één zet wint.", CLUB.torenwinst],
    ["Torens: red", "Houd je toren actief. Eén zet houdt gelijkspel.", CLUB.torenred],
    ["Pion op afstand", "Je pion ver weg lokt de koning van zwart. Intussen pakt jouw koning de rest. Maak een dame.", { fen: "8/6pp/4k3/8/P3K3/8/6PP/8 w - -", doel: "pion", par: 20 }],
    ["De goede loper", "Een randpion met een loper wint alleen als de loper het hoekveld kan raken. Hier kan dat.", { fen: "8/8/8/4k3/P7/8/8/3BK3 w - -", doel: "pion", par: 18 }],
    ["Toren tegen pion", "De pion loopt naar de overkant. Haal je koning erbij, win de pion en zet mat.", { fen: "7R/8/8/8/3kp3/8/8/K7 w - -", par: 30 }],
    ["Randpion met torens", "Twee pionnen meer, maar zwart zoekt schaakjes. Breng je randpion naar de overkant.", { fen: "8/6k1/8/8/P7/1r6/6PP/R5K1 w - -", doel: "pion", par: 24 }]],
    baas: { naam: "Taaie Toos", figuur: "k", zegt: "Ik geef nooit op, ook niet met een pion minder. Maak het maar af.", fen: "r4rk1/5ppp/p1n1p3/8/8/2N1P3/PP3PPP/R4RK1 w - -", dom: 0, sterk: 9, go: "depth 8 movetime 300" } },
  { id: 11, orde: [0, 1, 4, 5, 6, 7, 8], naam: "Eindspelmeester", niveau: "Expert", kort: "Eindspelen die elke sterke speler kent", levels: [
    ["Koning houdt pion", "Je staat een pion achter, maar het is gelijkspel. Blijf vóór de pion en ga recht tegenover de koning staan als hij oprukt. Houd 25 zetten vol.", { fen: "8/8/8/3k4/4p3/8/4K3/8 w - -", doel: "remise", houd: 25, par: 25 }],
    ["Doorbraak", "Drie tegen drie. Offer pionnen, zodat er één doorloopt.", { fen: "8/ppp5/8/PPP5/6k1/8/8/6K1 w - -", doel: "pion", par: 6 }],
    ["De brug", "Je koning staat voor je pion en moet eruit. Jaag de zwarte koning weg en bouw met je toren een brug tegen de schaakjes.", { fen: "1K1k4/1P6/8/8/8/8/r7/2R5 w - -", doel: "pion", par: 10 }],
    ["De derde rij", "Toren tegen toren en pion. Houd je toren op de derde rij. Komt de pion daar, ga dan van achteren schaak geven. Houd 25 zetten vol.", { fen: "8/8/8/8/3kp3/R7/7r/4K3 w - -", doel: "remise", houd: 25, par: 25 }],
    ["Verkeerde loper", "Zwart heeft een loper en een pion meer, maar de loper kan het hoekveld h1 niet raken. Blijf in de hoek. Houd 25 zetten vol.", { fen: "8/8/8/8/5b1p/6k1/8/6K1 w - -", doel: "remise", houd: 25, par: 25 }],
    ["Dame tegen pion", "De pion staat één stap voor de overkant. Dwing met schaak de koning voor zijn pion en breng dan je eigen koning dichterbij.", { fen: "8/8/8/8/Q7/8/3pk3/7K w - -", par: 20 }],
    ["Twee lopers", "Twee lopers naast elkaar maken een muur. Drijf de koning naar een hoek.", { fen: "8/8/8/4k3/8/8/8/2B1KB2 w - -", par: 28 }],
    ["Dame tegen toren", "Dit is lastig. Haal je koning erbij en scheid de toren van zijn koning.", { fen: "8/8/8/3k4/3r4/8/8/3QK3 w - -", par: 45 }],
    ["Loper en paard", "Het moeilijkste mat. Het lukt alleen in een hoek met de kleur van je loper. Neem zetten gerust terug.", { fen: "8/8/8/4k3/8/8/8/1N2KB2 w - -", par: 45 }]],
    baas: { naam: "Eindspelkoning", figuur: "k", zegt: "Geen dames, geen lichte stukken. Alleen een toren en pionnen. Win je dit?", fen: "r3k3/pppppppp/8/8/8/8/PPPPPPPP/R3K3 w Qq -", dom: 0, sterk: 10, go: "depth 8 movetime 300" } },
  { id: 7, naam: "Meesterklasse", niveau: "Expert", kort: "Diep rekenen, tot mat in vier", levels: [
    ["Combinatie 5", "Twee zetten diep, op een druk bord.", plak("combi2", 28, 34)], ["Combinatie 6", "Twee zetten diep, op een druk bord.", plak("combi2", 34, 41)],
    ["Mat in twee 4", "Mat in twee, met stille zetten.", plak("mat2", 18, 26)], ["Mat in twee 5", "De moeilijkste van mat in twee.", plak("mat2", 26, 35)],
    ["Drie diep 1", "Win materiaal in drie zetten.", plak("combi3", 0, 6)], ["Drie diep 2", "Win materiaal in drie zetten.", plak("combi3", 6, 12)],
    ["Mat in drie 1", "Reken alles met schaak door tot het einde.", plak("mat3", 0, 8)], ["Mat in drie 2", "Reken alles met schaak door tot het einde.", plak("mat3", 8, 17)],
    ["Meesterproef", "Vier zetten diep. Neem de tijd.", STELLINGEN.meester]],
    baas: { naam: "De Grootmeester", figuur: "k", zegt: "Tegen mij winnen lukt bijna niemand. Durf je?", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: 0, sterk: 14, go: "movetime 600" } },
  { id: 12, naam: "Grootmeesterklasse", niveau: "Expert", kort: "Lange combinaties en mat in vier of vijf", levels: [
    ["Diep rekenen 1", "Win materiaal in drie zetten.", EXTRA.combi3a], ["Diep rekenen 2", "Win materiaal in drie zetten.", EXTRA.combi3b],
    ["Mat in drie 3", "Elke zet moet kloppen.", EXTRA.mat3a], ["Mat in drie 4", "Elke zet moet kloppen.", EXTRA.mat3b], ["Mat in drie 5", "De lastigste van mat in drie.", EXTRA.mat3c],
    ["Mat in vier", "Reken het helemaal uit voordat je zet.", EXTRA.mat4a], ["Mat in vier 2", "Reken het helemaal uit voordat je zet.", EXTRA.mat4b],
    ["Eindexamen", "Vier zetten of dieper. Wie dit kan, kan alles.", EXTRA.eind]],
    baas: { naam: "De Machine", figuur: "q", zegt: "Ik ben Stockfish op volle kracht. Geen mens wint van mij. Houd jij 30 zetten vol?", houd: 30, fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -", dom: 0, sterk: 20, go: "movetime 800" } },
].map((w) => ({ ...w, levels: w.levels.map((l, nr) => ({ nr, sleutel: `${w.id}/${nr}`, ...(Array.isArray(l) ? { naam: l[0], tekst: l[1], ...(Array.isArray(l[2]) ? opVolgorde(l[2]) : { spel: l[2] }) } : l) })) })).map((w, _, alle) => ({ ...w, levels: w.orde ? w.orde.map((nr) => { const [id, n] = String(nr).includes("/") ? nr.split("/").map(Number) : [w.id, nr]; return alle.find((x) => x.id === id).levels[n]; }) : w.levels }));
/* Levels die er later bij kwamen of zijn verplaatst. Ze houden een volgende wereld niet dicht voor wie de rest al had. */
const LATER = new Set(["5/1", "5/2", "4/6", "4/8", "4/9", "4/10", "4/11", "6/7", "6/8", "6/9", "6/11", "6/12", "15/5", "15/6", "15/7", "11/2", "11/3"]);

/* ---------- Voortgang ---------- */
/* De variant bij een openingslevel. Ingekort kunnen varianten gelijk worden; dan telt degene die nog getoond wordt. */
function lesVan({ les: [id, n] }) { const o = OPENINGEN.find((x) => x.id === id), v = o.lijnen.filter((x) => x.kind)[n], k = (x) => zettenVan(x).map((z) => z.san).join(" "); return [o, lijnen(o).find((x) => k(x) === k(v)) || v]; }
const sterPlek = (w, i) => WERELDEN[w].levels[i].sleutel;
const levelSter = (w, i) => { const l = WERELDEN[w].levels[i]; if (l.les) return lijnSter(...lesVan(l)); return Opslag.pad.st[sterPlek(w, i)] || 0; };
const plek = (id) => WERELDEN.findIndex((w) => w.id === id), baasAf = (w) => Opslag.pad.baas[WERELDEN[w].id];
const wereldAf = (w) => WERELDEN[w].levels.every((_, i) => levelSter(w, i) > 0);
/* Van twee wereld-ids degene die het verst op het pad ligt. */
const verste = (a, b) => (plek(b) > plek(a) ? b : a);
/* De verste wereld waar deze speler aan toe is. */
const totWaar = () => Math.min(WERELDEN.length - 1, Math.max(0, plek(Opslag.pad.start || 0), plek(Opslag.pad.vrij - 1), ...WERELDEN.map((_, w) => (baasAf(w) || genoeg(w) ? w + 1 : 0))));
/* pad.start en pad.vrij komen uit de indeling en zijn wereld-ids. */
/* Een wereld waarin je al bezig was, blijft open, ook als er later een wereld voor komt. */
const begonnen = (w) => baasAf(w) || WERELDEN[w].levels.some((l, i) => !l.les && !LATER.has(l.sleutel) && Opslag.pad.st[sterPlek(w, i)]);
const genoeg = (w) => WERELDEN[w].levels.every((l, i) => LATER.has(l.sleutel) || levelSter(w, i) > 0);
const wereldOpen = (w) => w === 0 || begonnen(w) || w <= plek(Opslag.pad.vrij - 1) || baasAf(w - 1) || (wereldOpen(w - 1) && genoeg(w - 1));
const alleSterren = () => WERELDEN.reduce((t, w, n) => t + w.levels.reduce((a, _, i) => a + levelSter(n, i), 0) + (baasAf(n) ? 3 : 0), 0);
/* Waar de speler verder gaat: het eerste open level vanaf de wereld van zijn indeling, anders eerder overgeslagen werk. */
function volgendLevel() {
  const n = WERELDEN.length, begin = Math.max(0, plek(Opslag.pad.start || 0)), rij = [...Array(n).keys()], orde = [...rij.slice(begin), ...rij.slice(0, begin)];
  for (const w of orde) if (wereldOpen(w)) { const i = WERELDEN[w].levels.findIndex((_, k) => !levelSter(w, k)); if (i >= 0) return [w, i]; if (!baasAf(w)) return [w, "baas"]; }
  return null;
}
const BORDEN = [["hout", "Hout", 0], ["bos", "Bos", 15], ["zee", "Zee", 40], ["snoep", "Snoep", 75], ["nacht", "Nacht", 110], ["kers", "Kers", 160], ["steen", "Steen", 220]];
const BADGES = [
  ["start", "Eerste stap", "Maak je eerste level", "P", () => alleSterren() > 0],
  ["stukken", "Stukkenkenner", "Maak alle levels van De stukken", "N", () => wereldAf(0)],
  ["mat", "Eerste mat", "Zet voor het eerst mat", "K", (p) => p.mat > 0],
  ["mat25", "Matmaker", "Zet 25 keer mat", "k", (p) => p.mat >= 25],
  ["vork", "Vorkmeester", "Maak de drie levels met dubbele aanvallen", "n", () => [3, 4, 5].every((nr) => Opslag.pad.st[`4/${nr}`])],
  ["eindspel", "Eindspelkenner", "Maak alle levels van Eindspel", "R", () => wereldAf(plek(5))],
  ["perfect", "Foutloos", "Haal vijf levels met drie sterren", "Q", () => Object.values(Opslag.pad.st).filter((n) => n === 3).length >= 5],
  ["dag1", "Dagpuzzel", "Los een dagpuzzel op", "B", (p) => p.dagen > 0],
  ["dag10", "Puzzelvriend", "Los tien dagpuzzels op. Een dag missen mag.", "b", (p) => p.dagen >= 10],
  ["goed100", "Honderd goed", "Los honderd opgaven op", "q", (p) => p.goed >= 100],
  ["goed500", "Doorzetter", "Los vijfhonderd opgaven op", "Q", (p) => p.goed >= 500],
  ["kasteel", "Kasteelbouwer", "Maak de twee levels over rokeren", "R", () => [0, 1].every((nr) => Opslag.pad.st[`8/${nr}`])],
  ["redder", "Redder", "Maak alle levels van Goed verdedigen", "N", () => wereldAf(plek(10))],
  ["fouten", "Foutenvreter", "Maak tien oude fouten alsnog goed", "p", (p) => p.hersteld >= 10],
  ["race10", "Snelle denker", "Haal tien punten in de puzzelrace", "B", (p) => p.race >= 10],
  ["race20", "Bliksemschicht", "Haal twintig punten in de puzzelrace", "b", (p) => p.race >= 20],
  ["straf10", "Afstraffer", "Straf tien fouten in één keer goed af", "r", (p) => Object.keys(p.straf || {}).length >= 10],
  ["straf50", "Genadeloos", "Straf vijftig fouten in één keer goed af", "q", (p) => Object.keys(p.straf || {}).length >= 50],
  ["plan15", "Plannenmaker", "Kies vijftien keer in één keer het goede plan", "b", (p) => Object.keys(p.plan || {}).length >= 15],
  ...WERELDEN.map((w) => [`baas${w.id}`, w.baas.naam, `Win van de baas van ${w.naam}`, w.baas.figuur, (p) => p.baas[w.id]]),
];
const KNIESTUK = { w: "K", b: "k" };
/* Kent nieuwe badges en borden toe en vertelt erover. voor = aantal sterren voor deze beloning. */
function beloon(voor) {
  const p = Opslag.pad, nieuw = BADGES.filter(([id, , , , af]) => !p.badges[id] && af(p)), na = alleSterren(), bord = BORDEN.filter((b) => b[2] > voor && b[2] <= na);
  nieuw.forEach(([id]) => { p.badges[id] = Opslag.vandaag(); }); Opslag.bewaar();
  return nieuw.map(([, naam, , stuk]) => `<div class="blok prijs">${medaille(stuk)}<div><strong>Nieuwe badge: ${naam}</strong></div></div>`).join("") + bord.map(([, naam]) => `<div class="blok prijs"><div><strong>Nieuw bord vrijgespeeld: ${naam}</strong><p>Kies het bij je <a href="#/badges">badges en borden</a>.</p></div></div>`).join("");
}
const medaille = (stuk, aan = true) => `<span class="medaille ${aan ? "" : "dicht"}">${Bord.stuk(stuk)}</span>`;

/* ---------- Spelers ---------- */
const figuur = (s) => `<span class="figuur kleur${s.kleur}" aria-hidden="true">${Bord.stuk(s.figuur)}</span>`;
const veilig = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const tabs = (nu) => `<nav class="modus soort" aria-label="Onderdelen">${[["pad", "Leerpad"], ["openingen", "Openingen"], ["partijen", "Partijen"], ["badges", "Badges"]].map(([h, t]) => `<a href="#/${h}" ${h === nu ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;
function spelers() {
  scherm.innerHTML = `<h1>Wie speelt er?</h1><ul class="spelers">${Opslag.spelers.map((s) => `<li><button data-speler="${s.id}">${figuur(s)}<strong>${veilig(s.naam)}</strong><small>${s.start === "pad" ? "Leerpad" : "Openingen"}</small></button><a class="link" href="#/spelers/${s.id}" aria-label="${veilig(s.naam)} aanpassen">Aanpassen</a></li>`).join("")}
    <li><a class="nieuw" href="#/spelers/nieuw"><span class="figuur">+</span><strong>Nieuwe speler</strong></a></li></ul><p><a class="knop" href="#/spelers/sync">Synchroniseren</a></p><p class="voet">${Sync.aan ? "Namen en voortgang staan op je apparaten en in je eigen GitHub-account." : "Namen en voortgang blijven op dit apparaat."}<br>${BRON}</p>`;
  for (const b of document.querySelectorAll("[data-speler]")) b.onclick = () => { Opslag.kies(b.dataset.speler); kiesKlaar(); location.hash = "#/"; toonAls("#/"); };
}
const kiesKlaar = () => { try { sessionStorage.setItem("schaakpret.gekozen", "1"); } catch {} };
const toonAls = (h) => { if (location.hash === h) toon(); };
/* Koppelen aan GitHub, een keer per apparaat (js/sync.js). */
function syncScherm() {
  const tijd = () => Sync.laatst ? `Laatst gelijk gemaakt: ${new Date(Sync.laatst).toLocaleString("nl-NL", { weekday: "long", hour: "2-digit", minute: "2-digit" })}.` : "";
  scherm.innerHTML = `<a class="terug" href="#/spelers">‹ Spelers</a><h1>Synchroniseren</h1><div class="sync">${Sync.aan ? `<p>Dit apparaat is gekoppeld. Spelers, sterren, badges en herhalingen gaan vanzelf mee naar je andere apparaten.</p><p id="synctijd">${tijd()}</p>`
    : `<p>Zo hebben je iPads en je Mac dezelfde spelers, sterren, badges en herhalingen. Alles wordt bewaard in een verborgen bestand in je eigen GitHub-account. Wie de link van dat bestand heeft, kan het lezen; de namen van de spelers staan erin.</p>
    <ol><li>Open <a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=SchaakPret" target="_blank" rel="noopener">deze pagina van GitHub</a>. Alleen het vinkje <b>gist</b> staat aan.</li><li>Klik onderaan op <b>Generate token</b> en kopieer de code.</li><li>Plak de code hieronder. Doe dit op elk apparaat; dezelfde code mag.</li></ol>`}
    ${Sync.aan ? '<div class="knoppen"><button class="knop hoofd" id="syncnu">Nu synchroniseren</button><button class="knop" id="syncuit">Ontkoppelen</button></div>' : '<form id="syncform"><label class="naam">Code van GitHub<input name="code" type="password" required autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ghp_…"></label><div class="knoppen"><button class="knop hoofd">Koppelen</button></div></form>'}<p id="syncmeld" role="status"></p></div>`;
  const zeg = ({ soort, tekst }) => { if (!$("#syncmeld")) return; $("#syncmeld").textContent = tekst; $("#syncmeld").className = soort; if ($("#synctijd")) $("#synctijd").textContent = tijd(); }; syncScherm.zeg = zeg; if (Sync.aan) zeg(Sync.stand);
  if ($("#syncnu")) $("#syncnu").onclick = () => Sync.draai();
  if ($("#syncuit")) $("#syncuit").onclick = () => { if (confirm("Dit apparaat ontkoppelen? De voortgang blijft hier en op GitHub gewoon staan.")) { Sync.ontkoppel(); toon(); } };
  if ($("#syncform")) $("#syncform").onsubmit = async (e) => {
    e.preventDefault(); const knop = $("#syncform button"); knop.disabled = true; zeg({ soort: "bezig", tekst: "Koppelen…" });
    try { await Sync.koppel(new FormData(e.target).get("code")); if (location.hash === "#/spelers/sync") toon(); Sync.draai(); } catch (f) { knop.disabled = false; zeg({ soort: "fout", tekst: f instanceof TypeError ? "Geen internet. Probeer het later opnieuw." : f.message }); }
  };
}
function spelerFormulier(id) {
  const oud = Opslag.spelers.find((s) => s.id === id), s = { id: oud ? id : `s${Date.now().toString(36)}`, naam: "", figuur: "N", kleur: Opslag.spelers.length % 6, start: "pad", uitleg: "kind", diep: 4, ...oud };
  const keuze = (naam, kop, opties) => `<fieldset><legend>${kop}</legend><div class="keuzes ${naam}">${opties.map(([w, t, u]) => `<label><input type="radio" name="${naam}" value="${w}" ${String(s[naam]) === String(w) ? "checked" : ""}><span>${t}${u ? `<small>${u}</small>` : ""}</span></label>`).join("")}</div></fieldset>`;
  scherm.innerHTML = `<a class="terug" href="#/spelers">‹ Spelers</a><h1>${oud ? "Speler aanpassen" : "Nieuwe speler"}</h1><form id="speelform"><label class="naam">Naam<input name="naam" maxlength="20" required autocomplete="off" value="${veilig(s.naam)}"></label>
    ${keuze("figuur", "Jouw stuk", ["P", "N", "B", "R", "Q", "K"].map((p) => [p, Bord.stuk(p) + `<i class="lees">${{ P: "Pion", N: "Paard", B: "Loper", R: "Toren", Q: "Dame", K: "Koning" }[p]}</i>`]))}
    ${keuze("kleur", "Jouw kleur", ["Blauw", "Oranje", "Groen", "Paars", "Roze", "Geel"].map((n, i) => [i, `<b class="stip kleur${i}"></b><i class="lees">${n}</i>`]))}
    ${keuze("start", "Beginscherm", [["pad", "Leerpad", "Leren schaken, stap voor stap"], ["openingen", "Openingen", "Openingen en je eigen partijen"]])}
    ${keuze("uitleg", "Uitleg", [["kind", "Kort en speels", ""], ["volw", "Uitgebreid", ""]])}
    <div class="knoppen"><button class="knop hoofd">${oud ? "Opslaan" : "Verder"}</button>${oud && Opslag.spelers.length > 1 ? '<button type="button" class="knop" id="weg">Speler verwijderen</button>' : ""}</div></form>`;
  $("#speelform").onsubmit = (e) => { e.preventDefault(); const f = new FormData(e.target), naam = f.get("naam").trim(); if (!naam) return; Opslag.bewaarSpeler({ ...s, naam, figuur: f.get("figuur"), kleur: +f.get("kleur"), start: f.get("start"), uitleg: f.get("uitleg") }); Opslag.kies(s.id); kiesKlaar(); location.hash = !oud && f.get("start") === "pad" ? "#/pad/indeling" : "#/"; };
  if ($("#weg")) $("#weg").onclick = () => { if (confirm(`${s.naam} verwijderen, met alle voortgang en opgehaalde partijen? Dit kan niet terug.`)) { Opslag.wegSpeler(id); location.hash = "#/spelers"; } };
}

/* ---------- De kaart ---------- */
/* Het stuk op een vakje: het stuk waar het level om draait. */
const icoon = (w, i) => { const l = WERELDEN[w].levels[i]; if (l.icoon) return l.icoon; let p; if (l.les) { const [o, v] = lesVan(l), z = zettenVan(v).filter((_, k) => k % 2 === (o.kant === "w" ? 0 : 1)).filter((q) => !/^[a-h]/.test(q.san)).pop(); p = z ? (z.san[0] === "O" ? "K" : z.san[0]) : "P"; if (o.kant !== "w") return l.icoon = p.toLowerCase(); } else if (l.spel) p = l.spel.doel ? (l.spel.fen.includes("R") ? "R" : l.spel.fen.includes("P") ? "P" : "K") : ["Q", "R", "B", "N"].find((q) => l.spel.fen.includes(q)); else { const g = l.opgaven[0]; if (Array.isArray(g)) { const s = Schaak.lees(g[0]), n = Schaak.doe(s, uci(s, g[1])); p = uci(n, g[2].split(" ")[0]).p; } else p = g.held.length === 1 ? g.held : Regels.goede(g)[0].p; } return l.icoon = p.toUpperCase(); };
function padKaart() {
  const nieuw = beloon(alleSterren()), nu = volgendLevel(), hier = nu && nu.join("/"), dagKlaar = Opslag.pad.dag === Opslag.vandaag(), s = Opslag.speler;
  if (!Opslag.pad.ingedeeld && !alleSterren()) { location.replace("#/pad/indeling"); return; }
  const l = nu && (nu[1] === "baas" ? WERELDEN[nu[0]].baas : WERELDEN[nu[0]].levels[nu[1]]);
  scherm.innerHTML = `${tabs("pad")}<div class="padkop">${figuur(s)}<h1>${nu ? `Verder met ${l.naam}` : "Je hebt het hele leerpad uitgespeeld"}</h1><p class="totaal"><span class="ster">★</span> ${alleSterren()}</p><div class="knoppen">${nu ? `<a class="knop hoofd" href="#/pad/${hier}">Spelen</a>` : ""}<a class="knop" href="#/pad/dag">${dagKlaar ? "Dagpuzzel gedaan" : "Dagpuzzel"}</a><a class="knop" href="#/pad/race">Puzzelrace</a>${Opslag.pad.fout?.length ? `<a class="knop" href="#/pad/fouten">Fouten oefenen (${Opslag.pad.fout.length})</a>` : ""}${Partijen.lees().lijst.some((x) => x.f?.length) ? '<a class="knop" href="#/partijen">Zwakke punten</a>' : ""}<a class="knop" href="#/pad/indeling">Niveau kiezen</a></div></div>${nieuw}
  ${WERELDEN.map((w, n) => { const open = wereldOpen(n), vakken = [...w.levels.map((x, i) => [x.naam, i, levelSter(n, i)]), [w.baas.naam, "baas", baasAf(n) ? 3 : 0]];
    const gehaald = vakken.reduce((x, v) => x + v[2], 0);
    return `<section class="wereld ${open ? "" : "op-slot"}" style="${Landschap.kleuren(w.id)}"><header>${Landschap.beeld(w.id)}<span class="wachter">${Bord.stuk(w.baas.figuur.toUpperCase())}</span><h2>${n + 1}. ${w.naam}</h2><p>${w.niveau} · ${w.kort}</p>${open ? `<p class="stand"><span class="ster">★</span> ${gehaald} van ${vakken.length * 3}</p>` : ""}</header>${open ? `<ol class="baan">${vakken.map(([naam, i, st], k) => { const plekje = `${n}/${i}`, nu = plekje === hier;
      return `<li class="${(k % 2) ? "d" : ""} ${i === "baas" ? "baas" : ""} ${st ? "af" : ""}"><a href="#/pad/${plekje}" ${nu ? 'aria-current="step"' : ""}>${i === "baas" ? "" : `<b>${k + 1}</b>`}${nu ? figuur(s) : `<span class="vakstuk">${Bord.stuk(i === "baas" ? w.baas.figuur.toUpperCase() : icoon(n, i))}</span>`}<span>${naam}</span>${st ? sterren(st) : ""}</a></li>`; }).join("")}</ol>` : `<p class="slot">Gaat open als je wereld ${n} af hebt of van ${WERELDEN[n - 1].baas.naam} wint.</p>`}</section>`; }).join("")}<p class="voet">${BRON}</p>`;
  const h = $('.baan [aria-current]'); if (h && padKaart.klaar !== Opslag.id) { padKaart.klaar = Opslag.id; h.scrollIntoView({ block: "center" }); if (scrollY < 260) scrollTo(0, 0); }
}
function badges() {
  const p = Opslag.pad, n = alleSterren(), nu = p.bord || "hout"; beloon(n);
  scherm.innerHTML = `${tabs("badges")}<h1>Badges</h1><ul class="badges">${BADGES.map(([id, naam, hoe, stuk]) => `<li class="${p.badges[id] ? "" : "dicht"}">${medaille(stuk, !!p.badges[id])}<strong>${naam}</strong><small>${p.badges[id] ? "Verdiend" : hoe}</small></li>`).join("")}</ul>
    <h2>Openingen onder de knie</h2><p>Speel alle varianten van een opening twee keer foutloos door elkaar.</p><ul class="badges">${OPENINGEN.map((o) => { const af = onderDeKnie(o); return `<li class="${af ? "" : "dicht"}">${medaille(KNIESTUK[o.kant], af)}<strong>${o.naam}</strong><small>${af ? "Onder de knie" : o.kant === "w" ? "Met wit" : "Met zwart"}</small></li>`; }).join("")}</ul>
    <h2>Borden</h2><p>Je hebt ${n} ${n === 1 ? "ster" : "sterren"}.</p><div class="borden">${BORDEN.map(([id, naam, kost]) => `<button data-bordkeus="${id}" aria-pressed="${id === nu}" ${n < kost ? "disabled" : ""}><span class="proef" data-bord="${id}">${Bord.ruiten(2)}</span><strong>${naam}</strong><small>${n < kost ? `Vanaf ${kost} sterren` : id === nu ? "In gebruik" : "Kiezen"}</small></button>`).join("")}</div>`;
  for (const b of document.querySelectorAll("[data-bordkeus]")) b.onclick = () => { p.bord = b.dataset.bordkeus; Opslag.bewaar(); const y = scrollY; kop(); badges(); scrollTo(0, y); $(`[data-bordkeus="${p.bord}"]`).focus({ preventScroll: true }); };
}

/* ---------- Opgaven ---------- */
let zetKlaar = null;
const padBord = () => Bord.maak($("#bord"), (z) => { const f = zetKlaar; zetKlaar = null; f?.(z); });
const wachtZet = (bord) => new Promise((ok) => { bord.vrij(true); zetKlaar = (z) => { bord.vrij(false); ok(z); }; });
const klik = (tekst) => new Promise((ok) => { $("#acties").innerHTML = `<button class="knop hoofd" id="verder">${tekst}</button>`; $("#verder").onclick = ok; $("#verder").focus({ preventScroll: true }); });
const DOEL = { ster: "Pak alle sterren", slaan: "Pak alle zwarte stukken", veilig: "Ga veilig naar de ster", pion: "Breng de pion naar de overkant", duurste: "Sla het duurste stuk", gratis: "Sla het stuk dat niet verdedigd is", red: "Red het aangevallen stuk", schaak: "Geef veilig schaak", mat: "Zet mat in één zet", rok: "Rokeer", ep: "Sla de pion en passant", uit: "Je staat schaak. Kom veilig weg", pat: "Zet zwart pat" };
const vertel = (soort, kopje, tekst) => { $("#verhaal").innerHTML = blok(soort, kopje, tekst); };
const STUK = { p: "de pion", n: "het paard", b: "de loper", r: "de toren", q: "de dame", k: "de koning" };

const patNa = (s, z) => { const n = Schaak.doe(s, z); return !Schaak.schaak(n) && !Schaak.zetten(n).length; };
/* Een leerspelletje. Geeft het aantal fouten. toets = een kans, zonder hulp. */
async function speelRegel(bord, r, toets) {
  if (r.soort === "opbouw") return speelOpbouw(bord, r);
  let s = Regels.start(r), fouten = 0, stappen = 0; const nr = opgaveNr, pad = Regels.PAD.includes(r.soort), k = !toets && PLANNEN.has(r) ? speelStelling.kijk = nieuweKijk(!!r.zwart) : null; if (k) toonStand(s, k.zwart);
  const zetOp = () => bord.zetStelling(s, { zwart: !!r.zwart, doel: s.over, held: r.zwart ? r.held.toLowerCase() : r.held, laatste: r.vorig?.map(Schaak.nr) });
  zetOp(); const doel = r.vraag || DOEL[r.soort] + (r.let ? ` op ${r.let}` : ""); vertel("jij", doel, pad && !toets ? `Het kan in ${r.par} ${r.par === 1 ? "zet" : "zetten"}.` : r.vorig ? `Zwart speelde net ${r.vorig.join("-")}.` : "");
  const hulp = () => { if (toets) return; $("#acties").innerHTML = '<button class="knop" id="hint">Hint</button>' + (pad ? '<button class="knop" id="opnieuw">Opnieuw</button>' : ""); $("#hint").onclick = () => { fouten++; const z = pad ? Regels.oplossing(r, s)[0] : Regels.goede(r)[0]; if (z) bord.pijl(z.van, z.naar); }; if (pad) $("#opnieuw").onclick = () => { s = Regels.start(r); stappen = 0; zetOp(); vertel("jij", doel, `Het kan in ${r.par} ${r.par === 1 ? "zet" : "zetten"}.`); }; };
  hulp();
  for (;;) {
    const z = await wachtZet(bord);
    if (!pad) {
      const o = Regels.oordeel(r, s, z); if (o.goed) { if (k) { k.lijn.push(...zetRij(s, [z])); toonStand(Schaak.doe(s, z), k.zwart); } bord.speel(z); Geluid("zet"); if (r.soort === "mat") telMat(toets); if (r.reden) speelStelling.reden = r.reden; return fouten; }
      fouten++; Geluid("fout"); if (toets) return fouten; bord.terug(); if (o.terug) bord.pijl(o.terug.van, o.terug.naar);
      if (r.soort === "begin") { vertel("fout", "Er is iets beters", beginFout(s, z, o.terug, r.tip)); if (k) kijkKnop(bord, k, fouteZet(k, s, z, Regels.goede(r)[0]), () => { zetOp(); if (o.terug) bord.pijl(o.terug.van, o.terug.naar); }); continue; }
      vertel("fout", "Nog niet", o.terug ? `Dan slaat ${STUK[o.terug.p.toLowerCase()]} van zwart ${STUK[(o.terug.slag || z.p).toLowerCase()]} op ${Schaak.veld(o.terug.naar)}.` : { duurste: z.slag ? "Er staat nog iets dat meer waard is." : "Sla een zwart stuk.", gratis: "Sla een zwart stuk.", schaak: "Dit is geen schaak. Val de koning aan.", mat: patNa(s, z) ? "Dit is pat: de koning staat niet schaak, maar kan ook niet weg. Gelijkspel dus." : "De koning kan nog weg, of het schaak kan worden opgeheven.", red: "Dan verlies je nog iets.", uit: "Dan verlies je nog iets.", rok: "Zet de koning twee velden opzij. Kan het naar de ene kant niet, probeer de andere.", ep: "Sla schuin met je pion, naar het veld waar de zwarte pion overheen sprong.", pat: "Zwart kan nog een zet doen, of staat schaak." }[r.soort]); continue;
    }
    const n = Regels.stap(s, z);
    if (r.soort === "veilig" && Regels.geraakt(n, z.naar)) { fouten++; Geluid("fout"); if (toets) return fouten; const wie = Schaak.zetten({ ...n, beurt: "b" }).find((x) => x.naar === z.naar); bord.terug(); if (wie) bord.pijl(wie.van, wie.naar); vertel("fout", "Daar word je geslagen", `${STUK[wie ? wie.p.toLowerCase() : "k"].replace(/^./, (c) => c.toUpperCase())} van zwart let op ${Schaak.veld(z.naar)}.`); continue; }
    bord.speel(z); Geluid("zet"); s = n; stappen++; bord.stand(s, s.over);
    if (Regels.klaar(r, s)) return fouten + (stappen > r.par ? 1 : 0);
    if (toets && stappen >= r.par) return fouten + 1;
    if (!Regels.oplossing(r, s).length) { fouten++; Geluid("fout"); vertel("fout", "Zo kom je er niet meer", "We beginnen deze opnieuw."); await wacht(1300); if (nr !== opgaveNr) await new Promise(() => {}); s = Regels.start(r); stappen = 0; zetOp(); vertel("jij", doel, `Het kan in ${r.par} zetten.`); }
  }
}
/* Waarom past een zet niet bij de basisprincipes? Eerst wat er echt misgaat, dan de vuistregel. */
function beginFout(s, z, terug, tip) {
  const na = Schaak.doe(s, z), mat = Schaak.zetten(na).find((x) => { const m = Schaak.doe(na, x); return Schaak.schaak(m) && !Schaak.zetten(m).length; }), t = z.p.toLowerCase(), thuis = z.van >= 56;
  const wie = s.beurt === "w" ? "zwart" : "wit";
  if (mat) return `Dan zet ${wie} mat met ${nl(Schaak.schrijf(na, mat))}.`;
  if (terug) return `Dan slaat ${STUK[terug.p.toLowerCase()]} van ${wie} ${STUK[terug.slag.toLowerCase()]} op ${Schaak.veld(terug.naar)}.`;
  if (tip) return tip;
  if (t === "q") return "Je dame wordt daar snel weggejaagd. Laat haar nog even staan.";
  if (t === "k" && !z.rok) return "Dan mag je niet meer rokeren.";
  if (t === "n" && (z.naar & 7) % 7 === 0) return "Aan de rand kan je paard maar weinig velden op.";
  if ((t === "n" || t === "b") && !thuis) return "Dit stuk was al buiten. Kijk welk stuk nog niet meedoet.";
  if (t === "b" && s.bord[z.naar + 8] === "P" && z.naar >> 3 === 5 && [51, 52].includes(z.naar + 8)) return `Daar staat je loper voor je eigen pion op ${Schaak.veld(z.naar + 8)}.`;
  if (t === "b" && z.naar >> 3 === 6) return "Vanaf daar kijkt je loper niet zo ver.";
  if (t === "n" && z.naar >> 3 === 6) return "Daar staat je paard andere stukken in de weg.";
  if (t === "p" && [0, 7].includes(z.naar & 7)) return "Een pion aan de rand helpt je niet in het midden.";
  if (t === "r") return "Je toren komt later. Die doet pas mee als er ruimte is.";
  return "Deze zet mag, maar past niet bij de opdracht. Lees nog eens wat er gevraagd wordt.";
}
/* Zelf je stukken neerzetten. Zwart zet niet, maar slaat wel wat je weggeeft. */
async function speelOpbouw(bord, r) {
  let s, fouten = 0, stappen; const nr = opgaveNr;
  const lijst = () => `<ul class="lijstje">${Regels.lijstje(r, s).map(([t, af]) => `<li class="${af ? "af" : ""}">${t}<i class="lees">${af ? ": klaar" : ": nog niet"}</i></li>`).join("")}</ul>`;
  const zeg = (soort, kopje, tekst = "") => { $("#verhaal").innerHTML = blok(soort, kopje, tekst) + lijst(); }, begin = () => { s = Regels.start(r); stappen = 0; bord.zetStelling(s, { zwart: false, held: r.held }); zeg("jij", r.vraag, `Het kan in ${r.par} zetten.`); }; begin();
  $("#acties").innerHTML = '<button class="knop" id="hint">Hint</button><button class="knop" id="opnieuw">Opnieuw</button>'; $("#opnieuw").onclick = begin;
  $("#hint").onclick = () => { fouten++; const z = r.hulp.split(" ").map((h) => Schaak.vind(s, h)).find((x) => x && !Regels.kost(s, x) && ("PK".includes(x.p) || x.van >= 56)); if (z) bord.pijl(z.van, z.naar); else zeg("fout", "Begin liever opnieuw", "Een van je stukken staat op een onhandig veld."); };
  for (;;) {
    const z = await wachtZet(bord), t = Regels.kost(s, z);
    if (Schaak.schaak(Schaak.doe(s, z))) { bord.terug(); zeg("jij", "Hier geen schaak geven", "Zwart doet nu niet mee. Kies een rustig veld."); continue; }
    if (t) { fouten++; Geluid("fout"); bord.terug(); bord.pijl(t.van, t.naar); zeg("fout", "Dat kost je iets", `Dan slaat ${STUK[t.p.toLowerCase()]} van zwart ${STUK[t.slag.toLowerCase()]} op ${Schaak.veld(t.naar)}.`); continue; }
    bord.speel(z); Geluid("zet"); s = Regels.stap(s, z); stappen++; bord.stand(s);
    if (Regels.klaar(r, s)) { speelStelling.reden = stappen > r.par ? `Alles staat goed. Het kan ook in ${r.par} zetten.` : "Pionnen in het midden, stukken buiten, koning veilig. Zo begin je elke partij."; return fouten + (stappen > r.par ? 1 : 0); }
    if (!s.gerokeerd && !s.rok.includes(r.lang ? "Q" : "K") && (r.lang || !s.rok.includes("Q")) || (r.lang && s.gerokeerd === "kort")) { fouten++; Geluid("fout"); zeg("fout", r.lang && s.gerokeerd ? "Dat was de korte kant" : "Nu mag je niet meer rokeren", "We beginnen deze opnieuw."); await wacht(1800); if (nr !== opgaveNr) await new Promise(() => {}); begin(); continue; }
    zeg("jij", r.vraag, `${stappen} van ${r.par} zetten gebruikt.`);
  }
}
const telMat = (toets) => { if (!toets) Opslag.pad.mat = (Opslag.pad.mat || 0) + 1; };
const uci = (s, u) => Schaak.zetten(s).find((z) => Schaak.veld(z.van) + Schaak.veld(z.naar) + (z.prom || "") === u);
/* Waarom werkt deze zet niet? Stockfish zoekt het antwoord. Wint de zet ook, dan telt hij niet als fout. Lukt het rekenen niet op tijd, dan komt er niets terug. */
async function waaromNiet(na, mat) {
  let r = null; try { r = await Promise.race([meetStand(na), wacht(1500)]); } catch {}
  if (!r || (!r.zet && Schaak.zetten(na).length)) return null;
  if (!r.zet) return { tekst: "Dan is het gelijkspel." };
  const w = waarde(r, true), wie = DAME[na.beurt], zwart = na.beurt === "w", cijfer = Math.abs(w.cp) < 10000 ? ` (${waardeTekst({ cp: w.cp, mat: 0 }, zwart)})` : "", zet = nl(Schaak.schrijf(na, r.zet));
  if (w.mat > 0 || w.cp >= 300) return { ook: true, tekst: mat ? "Zo win je ook, maar je kunt sneller mat zetten. Kijk nog eens." : `Zo sta je ook goed${cijfer}, maar er is een zet die nog meer oplevert.` };
  if (r.mat > 0) return { tekst: r.mat === 1 ? `${wie} zet dan mat met ${zet}.` : `${wie} speelt dan ${zet} en zet mat in ${r.mat}.` };
  return { tekst: (r.zet.slag ? `${wie} slaat dan ${STUK[r.zet.slag.toLowerCase()]} op ${Schaak.veld(r.zet.naar)}` : `${wie} speelt dan ${zet}`) + (w.cp <= -100 ? ` en staat beter${cijfer}.` : w.cp < 100 ? ` en het is ongeveer gelijk${cijfer}.` : `. Je staat iets beter${cijfer}, maar er is meer te halen.`) };
}
/* Een stelling uit een echte partij. Geeft het aantal fouten. */
async function speelStelling(bord, [fen, eerst, op, soort], toets, pauze) {
  let s = Schaak.lees(fen), fouten = 0; const zwart = s.beurt === "w", zs = op.split(" "), v = uci(s, eerst), ik = zwart ? "b" : "w", stappen = (zs.length + 1) / 2;
  let eind = Schaak.doe(s, v); const standen = [eind]; for (const u of zs) standen.push(eind = Schaak.doe(eind, uci(eind, u))); const mat = Schaak.schaak(eind) && !Schaak.zetten(eind).length;
  const k = toets ? null : speelStelling.kijk = nieuweKijk(zwart, standen), ga = (z) => { k?.lijn.push(...zetRij(s, [z])); bord.speel(z); Geluid("zet"); s = Schaak.doe(s, z); if (k) toonStand(s, zwart, k.meet); };
  bord.zetStelling(s, { zwart }); if (k) toonStand(s, zwart); vertel("", `${DAME[s.beurt]} is aan zet`, ""); $("#acties").innerHTML = ""; await pauze(700); ga(v);
  const red = soort === "red", winst = soort === "winst", doel = winst ? "Vind de enige zet die wint" : red ? "Vind de enige goede zet" : mat ? `Zet mat in ${["één", "twee", "drie", "vier", "vijf"][stappen - 1]}` : stappen > 1 ? "Zoek de combinatie" : "Zoek de beste zet", begin = s, vorige = v.slag ? { slag: v.slag, naar: v.naar } : { naar: v.naar };
  for (let i = 0; i < zs.length; i += 2) {
    const goed = uci(s, zs[i]); let mis = 0; vertel("jij", i ? "Goed, en nu?" : doel, `Jij speelt ${ik === "w" ? "wit" : "zwart"}.`);
    if (!toets) { let h = 0; $("#acties").innerHTML = '<button class="knop" id="hint">Hint</button>'; $("#hint").onclick = () => { fouten++; if (h++) bord.pijl(goed.van, goed.naar); else bord.hint(goed.van); }; }
    for (;;) {
      const z = await wachtZet(bord), na = Schaak.doe(s, z), isMat = Schaak.schaak(na) && !Schaak.zetten(na).length;
      if (isMat || (z.van === goed.van && z.naar === goed.naar)) { ga(isMat ? z : goed); if (isMat) { telMat(toets); i = zs.length; } break; }
      if (OOKGOED[Schaak.sleutel(s)]?.split(" ").some((u) => Schaak.veld(z.van) + Schaak.veld(z.naar) + (z.prom || "") === u)) { speelStelling.reden = `${nl(Schaak.schrijf(s, z))} is ook goed. De andere oplossing was ${nl(Schaak.schrijf(s, goed))}.`; ga(z); return fouten; }
      if (toets) { Geluid("fout"); return fouten + 1; }
      const w = red || winst ? null : await waaromNiet(na, mat), st = red ? await Promise.race([meetStand(na), wacht(1500)]) : null, stand = st ? `Stand na je zet: ${waardeTekst(waarde(st, true), zwart)}. ` : ""; await pauze(0); bord.terug();
      if (w?.ook) { vertel("jij", `${nl(Schaak.schrijf(s, z))} wint ook`, w.tekst); continue; }
      fouten++; mis++; Geluid("fout"); const wijs = () => { if (mis >= 3) bord.pijl(goed.van, goed.naar); else if (mis === 2) bord.hint(goed.van); }; wijs();
      vertel("fout", `${nl(Schaak.schrijf(s, z))} ${red ? "redt je niet" : winst ? "wint niet" : "is niet de sterkste zet"}`, stand + (mis >= 3 ? "De pijl laat de goede zet zien." : mis === 2 ? `${w ? w.tekst + " " : ""}Het stuk dat moet zetten is groen.` : w ? w.tekst : red ? "Wat dreigt de ander? Kijk ook naar schaak en slaan." : "Kijk naar schaak, slaan en stukken die los staan."));
      const van = k.lijn[k.lijn.length - 1].z; kijkKnop(bord, k, fouteZet(k, s, z, goed, { zeker: true, gelijk: winst }), () => { bord.zetStelling(s, { zwart, laatste: [van.van, van.naar] }); wijs(); });
    }
    if (i + 1 < zs.length) { await pauze(550); ga(uci(s, zs[i + 1])); await pauze(300); }
  }
  let reden = ""; try { const z = uci(begin, zs[0]); let t = Schaak.doe(begin, z); const lijn = zs.slice(1).map((u) => { const m = uci(t, u); t = Schaak.doe(t, m); return m; }); reden = Uitleg.zin(begin, z, { lijn, mat: mat ? stappen : 0, vorige }); if (red && !reden) reden = "Elke andere zet verliest."; if (winst && !reden) reden = "Na elke andere zet houdt de ander gelijkspel."; } catch {}
  speelStelling.reden = reden; return fouten;
}
/* Wie een opgave overslaat, laat de oude stilstaan: die mag niets meer op het bord doen. */
let opgaveNr = 0;
/* De opgaven over plannen en vastzetten: hier hoort de evaluatie bij. */
const PLANNEN = new Set(WERELDEN.flatMap((w) => w.levels.flatMap((l) => l.opgaven || [])).filter((r) => !Array.isArray(r) && r.soort === "begin" && Object.values(PLAN).flat().some((p) => p.fen === r.fen && p.vraag === r.vraag)));
async function speelOpgave(bord, p, toets) {
  const nr = ++opgaveNr, pauze = async (ms) => { await wacht(ms); if (nr !== opgaveNr) await new Promise(() => {}); }; speelStelling.reden = ""; speelStelling.kijk = null; const f = await (Array.isArray(p) ? speelStelling(bord, p, toets, pauze) : speelRegel(bord, p, toets)); zetKlaar = null; bord.vrij(false); if (!toets) { Opslag.pad.goed++; Opslag.bewaar(); } return f; }

const PAD = { naam: "Leerpad" };
function klaarScherm(kopje, tekst, n, extra, knoppen) {
  Geluid("klaar"); kop(); $("#verhaal").innerHTML = `<div class="blok klaar">${n ? sterren(n) : ""}<strong>${kopje}</strong>${tekst ? `<p>${tekst}</p>` : ""}</div>${extra}`; $("#acties").innerHTML = knoppen;
  if ($("#weer")) $("#weer").onclick = toon;
}
/* Het vakje dat op de kaart na dit vakje komt: volgende level, dan de baas, dan de volgende wereld. */
const naLevel = (w, i) => { const v = i === "baas" ? [w + 1, 0] : i + 1 < WERELDEN[w].levels.length ? [w, i + 1] : [w, "baas"]; return WERELDEN[v[0]] && wereldOpen(v[0]) ? v : null; };
const verderKnop = (w, i) => { const v = naLevel(w, i); return v ? `<a class="knop hoofd" href="#/pad/${v.join("/")}">Volgende</a>` : ""; };
/* De knoppen na een level. Zonder drie sterren staat overdoen voorop. */
const eindKnoppen = (w, i, n) => { const v = verderKnop(w, i); return n < 3 ? `<button class="knop hoofd" id="weer">Opnieuw voor 3 sterren</button>${v.replace(" hoofd", "")}<a class="knop" href="#/pad">Kaart</a>` : `${v}<button class="knop" id="weer">Nog een keer</button><a class="knop" href="#/pad">Kaart</a>`; };
/* De uitleg van een level staat onder de titel; de oefening begint meteen. Is er een voorbeeld, dan staat daar een knop voor. */
function uitlegRegel(l) { $("#titel").insertAdjacentHTML("afterend", `<div id="uitleg"><p>${l.tekst}</p>${VOORBEELD[l.sleutel] ? '<button class="link" id="voorbeeld" disabled>Bekijk het voorbeeld</button>' : ""}</div>`); }
/* Belofte die klaar is als de speler het voorbeeld wil zien. De knop werkt alleen tijdens een opgave. */
const wilVoorbeeld = () => new Promise((ok) => { const k = $("#voorbeeld"); if (k) { k.disabled = false; k.onclick = () => { k.disabled = true; zetKlaar = null; opgaveNr++; ok("voorbeeld"); }; } });
const geenVoorbeeld = () => { if ($("#voorbeeld")) $("#voorbeeld").disabled = true; };
async function toonVoorbeeld(bord, l) {
  stopNaspelen(); balkNr++;
  const v = VOORBEELD[l.sleutel], r = ronde, stil = () => new Promise(() => {}); let s = Schaak.lees(v[0]); bord.vrij(false); bord.zetStelling(s, { zwart: false }); vertel("", "Voorbeeld", v[1]);
  for (const [san, tekst] of v.slice(2)) {
    if (tekst || san === v[2][0]) await klik("Volgende zet"); else await wacht(700); if (r !== ronde) return stil();
    const z = Schaak.vind(s, san); bord.speel(z); Geluid("zet"); vertel(s.beurt === "w" ? "goed" : "", `${DAME[s.beurt]} speelt ${nl(san)}`, tekst); s = Schaak.doe(s, z); $("#acties").innerHTML = "";
  }
  await klik("Naar de oefening"); if (r !== ronde) return stil(); $("#acties").innerHTML = "";
}
async function speelLevel(w, i) {
  const l = WERELDEN[w].levels[i], voor = alleSterren(); if (l.spel) return speelPartij({ ...l.spel, hier: [w, i], naam: l.naam, tekst: l.tekst, sleutel: l.sleutel, sterk: 20, go: "depth 10 movetime 300", dom: 0 }, (n) => { Opslag.pad.st[sterPlek(w, i)] = Math.max(n, levelSter(w, i)); }, voor);
  tafel(PAD, l.naam, "#/pad"); const bord = padBord(); let fouten = 0; const eerste = l.opgaven[0]; let s = Array.isArray(eerste) ? Schaak.lees(eerste[0]) : Regels.start(eerste);
  bord.zetStelling(s, { zwart: Array.isArray(eerste) ? s.beurt === "w" : !!eerste.zwart, doel: s.over }); uitlegRegel(l);
  for (let n = 0; n < l.opgaven.length; n++) {
    $("#zettenlijst").textContent = `Opgave ${n + 1} van ${l.opgaven.length}`; $("#balk i").style.width = `${n / l.opgaven.length * 100}%`; let f; while ((f = await Promise.race([speelOpgave(bord, l.opgaven[n]), wilVoorbeeld()])) === "voorbeeld") await toonVoorbeeld(bord, l); geenVoorbeeld(); fouten += Math.min(f, 2); if (f) onthoud(`${sterPlek(w, i)}/${l.nrs[n]}`); $("#balk i").style.width = `${(n + 1) / l.opgaven.length * 100}%`;
    vertel("goed", f ? "Gelukt" : "Goed zo", speelStelling.reden); if (n + 1 < l.opgaven.length) { if (speelStelling.reden || speelStelling.kijk) { terugkijken(bord); await klik("Volgende"); stopNaspelen(); } else { $("#acties").innerHTML = ""; await wacht(900); } }
  }
  await wacht(500); const n = fouten === 0 ? 3 : fouten <= Math.ceil(l.opgaven.length / 3) ? 2 : 1; Opslag.pad.st[sterPlek(w, i)] = Math.max(n, levelSter(w, i)); const extra = beloon(voor);
  klaarScherm("Level gehaald", [speelStelling.reden, n < 3 ? "Zonder fouten krijg je drie sterren." : ""].filter(Boolean).join(" "), n, extra, eindKnoppen(w, i, n)); terugkijken(bord);
}

/* Opgaven die niet in een keer goed gingen, komen terug bij Fouten oefenen. Een verwijzing is wereld-id/level/opgave. */
const onthoud = (v) => { const p = Opslag.pad; p.fout = [v, ...(p.fout || []).filter((x) => x !== v)].slice(0, 60); };
const LEVELS = new Map(WERELDEN.flatMap((w) => w.levels.map((l) => [l.sleutel, l])));
const opgaveBij = (v) => { const [w, i, n] = v.split("/").map(Number); const l = LEVELS.get(`${w}/${i}`); return l?.opgaven?.[l.nrs.indexOf(n)]; };
async function foutenOefenen() {
  const p = Opslag.pad, voor = alleSterren(); p.fout = (p.fout || []).filter(opgaveBij); if (!p.fout.length) { location.replace("#/pad"); return; }
  const rij = p.fout.slice(-8).reverse(); let goed = 0; tafel(PAD, "Fouten oefenen", "#/pad"); const bord = padBord();
  for (let n = 0; n < rij.length; n++) {
    $("#zettenlijst").textContent = `Opgave ${n + 1} van ${rij.length}`; $("#balk i").style.width = `${n / rij.length * 100}%`; const f = await speelOpgave(bord, opgaveBij(rij[n]));
    if (!f) { goed++; p.fout = p.fout.filter((x) => x !== rij[n]); p.hersteld = (p.hersteld || 0) + 1; } else onthoud(rij[n]); Opslag.bewaar(); vertel("goed", f ? "Gelukt" : "Goed zo", `${speelStelling.reden} ${f ? "Deze komt nog een keer terug." : ""}`.trim());
    if (n + 1 < rij.length) { terugkijken(bord); await klik("Volgende"); stopNaspelen(); }
  }
  $("#balk i").style.width = "100%"; const extra = beloon(voor);
  klaarScherm(goed === rij.length ? "Alles goed" : `${goed} van ${rij.length} in één keer goed`, p.fout.length ? `Er ${p.fout.length === 1 ? "staat" : "staan"} nog ${p.fout.length} op de lijst.` : "Je lijst met fouten is leeg.", 0, extra, `${p.fout.length ? '<button class="knop hoofd" id="weer">Verder oefenen</button>' : ""}<a class="knop" href="#/pad">Naar het leerpad</a>`); terugkijken(bord);
}

/* Puzzelrace: zo veel mogelijk opgaven in drie minuten; na drie fouten is het klaar. De opgaven worden steeds moeilijker. */
const RACE = { tijd: 180, fouten: 3 };
async function race() {
  const p = Opslag.pad, voor = alleSterren(), r = ronde, oud = p.race || 0, begint = totWaar() < plek(2), sterk = totWaar() >= plek(6);
  const schud = (a, n) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
  const O = OPGAVEN, begin = [...O.gratis, ...O.gratis2, ...O.duurste, ...O.schaak, ...O.red, ...O.t2], rij = [...schud(begin, begint ? 14 : sterk ? 2 : 4), ...schud([...O.mat, ...O.mat2, ...O.schaak2], begint ? 10 : sterk ? 2 : 4), ...schud(EXTRA.dag1, sterk ? 6 : 14), ...schud(EXTRA.dag2, 20), ...schud(EXTRA.dag3, 30)];
  tafel(PAD, "Puzzelrace", "#/pad"); const bord = padBord(); let punten = 0, mis = 0, n = 0; const s0 = Regels.start(rij[0]); bord.zetStelling(s0, { zwart: false });
  vertel("", "Zo werkt het", `Los in drie minuten zo veel mogelijk opgaven op. Na drie fouten is de race voorbij.${oud ? ` Je record is ${oud}.` : ""}`); await klik("Start");
  const eind = Date.now() + RACE.tijd * 1000; let stop; const op = new Promise((ok) => { stop = ok; });
  const tik = () => { if (r !== ronde) { clearInterval(klok); return; } const s = Math.max(0, Math.ceil((eind - Date.now()) / 1000)); $("#zettenlijst").textContent = `Nog ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} · ${punten} ${punten === 1 ? "punt" : "punten"} · ${mis} van ${RACE.fouten} fouten`; $("#balk i").style.width = `${s / RACE.tijd * 100}%`; if (!s) stop("tijd"); }, klok = setInterval(tik, 250); $("#acties").innerHTML = "";
  while (mis < RACE.fouten && n < rij.length) {
    tik(); const f = await Promise.race([speelOpgave(bord, rij[n++], true), op]); if (r !== ronde) return; if (f === "tijd") break;
    if (f) mis++; else { punten++; Geluid("klaar"); } vertel(f ? "fout" : "goed", f ? "Helaas" : "Goed", ""); if (await Promise.race([wacht(450), op]) === "tijd") break; if (r !== ronde) return;
  }
  clearInterval(klok); opgaveNr++; zetKlaar = null; bord.vrij(false); $("#zettenlijst").textContent = ""; p.race = Math.max(oud, punten); Opslag.bewaar(); const extra = beloon(voor);
  klaarScherm(`${punten} ${punten === 1 ? "punt" : "punten"}`, punten > oud ? "Dat is een nieuw record!" : `Je record is ${oud}.`, 0, extra, '<button class="knop hoofd" id="weer">Nog een keer</button><a class="knop" href="#/pad">Naar het leerpad</a>');
}

/* Een stand met de kleuren omgedraaid, zodat je hem ook met zwart kunt spelen. */
function spiegel(fen) {
  const [b, beurt, rok] = fen.split(" "), om = (x) => x.replace(/[a-z]/gi, (c) => (c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase())), r = om(rok);
  return `${b.split("/").reverse().map(om).join("/")} ${beurt === "w" ? "b" : "w"} ${[..."KQkq"].filter((c) => r.includes(c)).join("") || "-"} -`;
}
/* Een potje tegen Stockfish. b: { naam, fen, doel, par, dom, sterk, go, houd }. houd = zoveel zetten volhouden is genoeg, en gelijkspel telt als winst. dom = kans op een willekeurige zet. */
async function speelPartij(b, gewonnen, voor, baas) {
  tafel(PAD, b.naam, "#/pad"); $("#balk").hidden = true; const bord = padBord(), r = ronde, oud = [], rij = [], terugkijk = !["pion", "buit", "schaak3"].includes(b.doel); let s = Schaak.lees(b.fen), beurten = 0, laatst = "", ik = "w", fen = b.fen;
  bord.zetStelling(s, { zwart: false }); if (baas) {
    vertel("", `${b.naam} daagt je uit`, `${b.zegt} Met welke kleur speel je?`); $("#acties").innerHTML = '<button class="knop hoofd" id="verder">Met wit</button><button class="knop" id="metzwart">Met zwart</button>'; $("#verder").focus({ preventScroll: true });
    ik = await new Promise((ok) => { $("#verder").onclick = () => ok("w"); $("#metzwart").onclick = () => ok("b"); }); if (r !== ronde) return; $("#acties").innerHTML = "";
    if (ik === "b") { const m = spiegel(b.fen); if (m.split(" ")[0] !== b.fen.split(" ")[0]) fen = m; s = Schaak.lees(fen); bord.zetStelling(s, { zwart: true }); }
  } else uitlegRegel(b);
  const gezien = {}, hij = ik === "w" ? "b" : "w", mijn = ik === "w" ? 0 : 1;
  const klaar = (kopje, tekst, wint) => { eind(kopje, tekst, wint); if (terugkijk && rij.length) partijTerug(bord, rij, ik === "b"); };
  const eind = (kopje, tekst, wint) => { if (!wint) return klaarScherm(kopje, tekst, 0, "", '<button class="knop hoofd" id="weer">Nog een keer</button><a class="knop" href="#/pad">Kaart</a>'); const n = baas || beurten <= b.par ? 3 : 2; if (Schaak.schaak(s) && !Schaak.zetten(s).length) telMat(); gewonnen(n); const extra = beloon(voor); klaarScherm(kopje, tekst || (n < 3 ? `Lukt het ook in ${b.par} zetten?` : ""), n, extra, eindKnoppen(...b.hier, n)); };
  /* Punten die jij en de baas hebben geslagen. */
  const buit = () => { const som = (t, k) => t.bord.reduce((a, p) => a + (p && Schaak.kleur(p) === k ? Regels.W[p.toLowerCase()] : 0), 0), b0 = Schaak.lees(fen); return [hij, ik].map((k) => Math.max(0, som(b0, k) - som(s, k))); };
  /* Telt per kleur hoe vaak er schaak is gegeven. */
  const doe = (s, z) => { const n = Schaak.doe(s, z), t = s.sch || [0, 0]; n.sch = Schaak.schaak(n) ? (s.beurt === "w" ? [t[0] + 1, t[1]] : [t[0], t[1] + 1]) : t; return n; };
  const einde = (z) => { const e = uitslag(z); if (b.houd) { if (e && e[0].includes("elijk")) return ["Gelijkspel, gelukt!", "", true]; if (!e && s.beurt === ik && beurten >= b.houd) return [`${b.houd} zetten volgehouden!`, "", true]; } return e; };
  const uitslag = (z) => {
    const zs = Schaak.zetten(s), k = Schaak.sleutel(s), stukken = s.bord.filter((x) => x && !"kK".includes(x)); gezien[k] = (gezien[k] || 0) + 1;
    if (b.doel === "pion" && z.prom && !zs.some((x) => x.naar === z.naar)) return s.beurt === hij ? ["Jouw pion is een dame!", "", true] : ["De baas was eerst aan de overkant", "Let op de pionnen die geen tegenstander meer voor zich hebben.", false];
    if (b.doel === "remise" && z.prom && z.p === "p" && !zs.some((x) => x.naar === z.naar)) return ["De pion is een dame geworden", "Neem een paar zetten terug, of begin opnieuw.", false];
    if (b.doel === "schaak3") { const t = s.sch || [0, 0]; if (t[mijn] >= 3) return ["Drie keer schaak, jij wint!", "", true]; if (t[1 - mijn] >= 3) return ["De baas gaf drie keer schaak", "Zet je koning snel veilig met een rokade.", false]; }
    if (b.doel === "buit") { const [van, voor] = buit(); if (van >= 10) return [`${van} punten, jij wint!`, "", true]; if (voor >= 10) return [`De baas heeft ${voor} punten`, "Kijk voor elke zet of je stuk veilig staat.", false]; }
    if (!zs.length) return Schaak.schaak(s) ? (s.beurt === hij ? ["Schaakmat, jij wint!", "", true] : ["Je staat mat", "Volgende keer beter. Je mag altijd een zet terugnemen.", false]) : ["Pat, gelijkspel", "De koning staat niet schaak, maar kan ook niet meer zetten. Laat hem altijd een veld over.", false];
    if (gezien[k] >= 3) return ["Gelijkspel", "Drie keer dezelfde stelling.", false];
    if (!stukken.length || (stukken.length === 1 && /[nb]/i.test(stukken[0]))) return ["Gelijkspel", "Er zijn te weinig stukken over om mat te zetten.", false];
    if (!baas && !b.houd && !stukken.some((x) => Schaak.kleur(x) === "w")) return ["Gelijkspel", "Je hebt geen stukken meer om te winnen.", false];
  };
  /* De tegenstander zet. Geeft true als de partij daarna klaar is. */
  const antwoord = async () => {
    vertel("", `${baas ? b.naam : "Stockfish"} denkt na…`, ""); let a; const zs = Schaak.zetten(s);
    if (Math.random() < b.dom) { await wacht(600); a = zs[Math.floor(Math.random() * zs.length)]; if (a.prom) a = zs.find((x) => x.van === a.van && x.naar === a.naar && x.prom === "q"); }
    else try { [{ zet: a }] = await Promise.all([Motor.vraag(s, b.go, b.sterk), wacht(500)]); } catch { if (r === ronde) { vertel("fout", "Stockfish kon niet laden", "Controleer je internet en probeer het opnieuw."); $("#acties").innerHTML = '<button class="knop hoofd" id="weer">Opnieuw</button>'; $("#weer").onclick = toon; } return true; }
    if (r !== ronde) return true; laatst = `${DAME[s.beurt]} speelde ${nl(Schaak.schrijf(s, a))}.`; bord.speel(a); Geluid("zet"); rij.push(...zetRij(s, [a])); s = doe(s, a); const e = einde(a); if (e) { await wacht(500); klaar(...e); return true; }
  };
  if (s.beurt !== ik && await antwoord()) return;
  for (;;) {
    if (terugkijk) meetStand(s); // alvast voor het terugkijken
    vertel("jij", Schaak.schaak(s) ? "Je staat schaak" : "Jij bent aan zet", [laatst, b.doel === "buit" ? `Jij ${buit()[0]} punten, ${b.naam} ${buit()[1]}.` : b.doel === "schaak3" ? `Schaak gegeven: jij ${(s.sch || [0, 0])[mijn]}, ${b.naam} ${(s.sch || [0, 0])[1 - mijn]}.` : b.houd ? `Zet ${beurten + 1} van ${b.houd}.` : ""].filter(Boolean).join(" ")); $("#acties").innerHTML = oud.length ? '<button class="knop" id="terugzet">Zet terug</button>' : "";
    let weg = false; const zet = new Promise((ok) => { if ($("#terugzet")) $("#terugzet").onclick = () => { weg = true; zetKlaar = null; bord.vrij(false); ok(); }; wachtZet(bord).then(ok); wilVoorbeeld().then(ok); });
    const z = await zet; geenVoorbeeld(); if (r !== ronde) return; if (z === "voorbeeld") { await toonVoorbeeld(bord, b); bord.zetStelling(s, { zwart: ik === "b" }); continue; } if (weg) { const k = Schaak.sleutel(s); gezien[k]--; s = oud.pop(); while (rij.pop().s !== s); beurten--; laatst = ""; bord.zetStelling(s); continue; }
    oud.push(s); beurten++; rij.push(...zetRij(s, [z])); bord.speel(z); Geluid("zet"); s = doe(s, z); $("#acties").innerHTML = ""; let e = einde(z); if (e) { await wacht(500); return klaar(...e); }
    if (await antwoord()) return;
  }
}
const speelBaas = (w) => speelPartij({ ...WERELDEN[w].baas, hier: [w, "baas"] }, () => { Opslag.pad.baas[WERELDEN[w].id] = 1; }, alleSterren(), true);

/* Elke dag een andere puzzel uit het deel dat niet in de levels zit, passend bij de hoogste open wereld. */
async function dagpuzzel() {
  const hoog = totWaar(), dag = Opslag.vandaag(), voor = alleSterren();
  const bron = hoog < plek(2) ? [...OPGAVEN.t2, ...OPGAVEN.paard2, ...OPGAVEN.duurste] : hoog < plek(4) ? [...OPGAVEN.t3, ...EXTRA.dag1] : hoog < plek(6) ? [...EXTRA.dag1.slice(10), ...EXTRA.dag2] : EXTRA.dag3;
  tafel(PAD, "Dagpuzzel", "#/pad"); $("#balk").hidden = true; const bord = padBord(), f = await speelOpgave(bord, bron[(dag * 37) % bron.length]), p = Opslag.pad; if (p.dag !== dag) { p.dag = dag; p.dagen = (p.dagen || 0) + 1; }
  const extra = beloon(voor); klaarScherm(f ? "Opgelost" : "In één keer goed", `${speelStelling.reden} Dit is je ${p.dagen}e dagpuzzel. Morgen staat er een nieuwe.`.trim(), 0, extra, `<a class="knop hoofd" href="#/pad">Naar het leerpad</a>`); terugkijken(bord);
}

/* ---------- Indeling ---------- */
const NIVEAU = [["Ik begin net", "Ik weet nog niet goed hoe de stukken lopen", 0], ["Ik ken de regels", "Ik weet hoe alles loopt en kan een potje spelen", 1], ["Ik speel vaak", "Ik kan mat zetten en ken een paar trucjes", 3], ["Clubspeler", "Ik speel op een club of veel online", 5], ["Sterke clubspeler", "Ik reken meerdere zetten vooruit en win vaak op de club", 7], ["Expert", "Ik speel toernooien, rond 2000 of hoger", 9]];
/* Toetsvragen per trede. TREDE: het id van de wereld waar je begint als je die trede nog niet haalt. */
const TREDE = [0, 1, 2, 3, 4, 5, 6, 10, 14, 15, 7];
const TOETS = [OPGAVEN.t1, OPGAVEN.t2, OPGAVEN.t3, plak("mat1", 12, 16), plak("vork", 0, 4), plak("pak", 126, 130), plak("combi2", 14, 18), CLUB.t7, CLUB.t8, CLUB.t9, plak("mat3", 4, 8)];
/* antwoorden: [trede, goed]. Begin na de hoogste trede die vaker goed dan fout ging. */
function plaats(antwoorden) {
  let hoogste = -1; for (let t = 0; t < TOETS.length; t++) { const a = antwoorden.filter((x) => x[0] === t), g = a.filter((x) => x[1]).length; if (g > a.length - g) hoogste = t; }
  return hoogste >= 0 ? Math.min(hoogste + 1, TOETS.length - 1) : Math.min(...antwoorden.map((x) => x[0]));
}
/* Bij de eerste indeling krijgt een nieuwe speler ook een passende diepte voor de openingen. */
const zetPlek = (n) => { const p = Opslag.pad, w = plek(n); if (!p.ingedeeld && !["volw", "kind"].includes(Opslag.id)) Opslag.bewaarSpeler({ ...Opslag.speler, diep: w < plek(4) ? 4 : w < plek(6) ? 6 : w < plek(14) ? 8 : 0 }); p.start = n; p.vrij = verste((p.vrij || 1) - 1, n) + 1; p.ingedeeld = true; Opslag.bewaar(); };
function indeling() {
  scherm.innerHTML = `<a class="terug" href="#/pad">‹ Leerpad</a><h1>Hoe goed kun je al schaken, ${veilig(Opslag.speler.naam)}?</h1><p>Daarna krijg je zeven korte opgaven. Zo begin je op de goede plek en hoef je niets over te doen.</p><div class="niveaus">${NIVEAU.map(([n, u], i) => `<button data-niveau="${i}"><strong>${n}</strong><small>${u}</small></button>`).join("")}</div>`;
  $(".terug").hidden = !Opslag.pad.ingedeeld && !alleSterren();
  for (const b of document.querySelectorAll("[data-niveau]")) b.onclick = () => { const t = NIVEAU[+b.dataset.niveau][2]; if (!t) { zetPlek(0); location.hash = "#/pad"; } else { toets.begin = t; location.hash = "#/pad/toets"; } };
}
async function toets() {
  if (toets.begin === undefined) { location.replace("#/pad/indeling"); return; }
  let t = toets.begin; const uit = [], op = TOETS.map(() => 0), aantal = 7, r = ronde; tafel(PAD, "Waar begin je?", "#/pad/indeling"); document.querySelector(".paneel .terug").textContent = "‹ Niveau kiezen"; const bord = padBord();
  while (uit.length < aantal) {
    if (op[t] >= TOETS[t].length) break; $("#zettenlijst").textContent = `Opgave ${uit.length + 1} van ${aantal}`; $("#balk i").style.width = `${uit.length / aantal * 100}%`; const p = TOETS[t][op[t]++];
    const f = await new Promise((ok) => { speelOpgave(bord, p, true).then(ok); const knop = () => { if (r !== ronde) return; $("#acties").innerHTML = '<button class="knop" id="weetniet">Weet ik niet</button>'; $("#weetniet").onclick = () => { zetKlaar = null; bord.vrij(false); ok(1); }; }; if (Array.isArray(p)) setTimeout(knop, 750); else knop(); });
    if (r !== ronde) return; uit.push([t, !f]); $("#acties").innerHTML = ""; vertel(f ? "" : "goed", f ? "Deze was lastig" : "Goed", ""); await wacht(800); t = Math.max(0, Math.min(TOETS.length - 1, t + (f ? -1 : 1)));
  }
  const n = TREDE[plaats(uit)]; zetPlek(n); $("#balk i").style.width = "100%"; $("#zettenlijst").textContent = "";
  klaarScherm(`Je begint bij wereld ${plek(n) + 1}: ${WERELDEN[plek(n)].naam}`, `${uit.filter((x) => x[1]).length} van ${uit.length} goed. ${n ? "Alles daarvoor staat ook open, als je iets wilt opfrissen." : ""}`, 0, "", `<a class="knop hoofd" href="#/pad">Naar het leerpad</a><a class="knop" href="#/pad/indeling">Ander niveau</a>`);
}
/* De openingsles die vanaf het pad is gestart, zodat je daarna op het pad verdergaat. */
let padLes = null;
function leerpad(a, b) {
  if (!a) padKaart(); else if (a === "dag") dagpuzzel(); else if (a === "race") race(); else if (a === "fouten") foutenOefenen(); else if (a === "indeling") indeling(); else if (a === "toets") toets();
  else if (!WERELDEN[a] || !(wereldOpen(+a) || zwakOpen(WERELDEN[a].levels[b]?.sleutel))) location.replace("#/pad"); else if (b === "baas") speelBaas(+a);
  else if (WERELDEN[a].levels[b]?.les) { const [o, v] = lesVan(WERELDEN[a].levels[b]); padLes = { hier: [+a, +b], id: `${o.id}/${v.id}` }; location.replace(`#/${o.id}/${v.id}/leer`); }
  else if (WERELDEN[a].levels[b]) speelLevel(+a, +b); else location.replace("#/pad");
}
