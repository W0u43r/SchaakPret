/* Alle openingen. Per regel: "zet zet: uitleg volwassen | uitleg kind". De uitleg hoort bij de laatste zet van de regel.
   "# id | naam | k" begint een variant (k = ook in de kindermodus), "> " is de inleiding, "--" het einde voor kinderen,
   "? zet: " legt een bekende fout uit in de stelling op dat punt, "= " is de afsluiting (volwassen | kind). Uitleg bij een stelling geldt voor alle varianten binnen dezelfde opening. */
const OPENINGEN = [
{
  id: "damegambiet", naam: "Queen's Gambit", kant: "w", zetten: "1.d4 d5 2.c4",
  kort: ["Je biedt een pion aan om het centrum te veroveren. Zwart kan hem zelden houden.", "Je biedt een pion aan. Zwart mag hem pakken, maar jij krijgt het midden!"],
  plan: [["Druk op d5 en ruimte in het centrum.", "Na de ruil op d5: minderheidsaanval met b4-b5, of e4 doorzetten.", "Slaat zwart op c4, dan win je de pion rustig terug."], ["Maak je baas in het midden.", "Haal je paarden en lopers snel naar buiten.", "Pakt zwart je pion? Rustig blijven, je krijgt hem terug."]],
  lijnen: `
# ruil | Exchange Variation | k
> Zwart verdedigt d5 met een pion. Jij ruilt op d5 en speelt daarna op een duidelijk plan. | Zwart houdt zijn pion vast. Jij ruilt en ontwikkelt je stukken naar goede velden.
d4: Pakt het centrum en opent de weg voor loper en dame. | Zet een pion in het midden en maak ruimte voor je loper.
d5: Zwart neemt ook zijn deel van het centrum. | Zwart wil ook in het midden staan.
c4: Het Queen's Gambit: je valt d5 aan met een flankpion. | Hier is het gambiet! Je valt de pion op d5 aan.
e6: Stevig, maar de loper op c8 staat nu achter zijn eigen pionnen. | Zwart verdedigt zijn pion. Maar zijn loper op c8 zit nu opgesloten.
Nc3: Ontwikkelt en voert de druk op d5 op. | Je paard komt naar buiten en valt ook d5 aan.
Nf6: Verdedigt d5 en houdt e4 tegen. | Zwart verdedigt nog een keer.
cxd5: De ruilvariant. De pionnenstructuur ligt nu vast en jouw plan is duidelijk. | Ruil de pionnen. Nu weet je precies hoe het midden eruitziet.
exd5: Zwart slaat terug. Zijn loper op c8 is weer vrij, maar jij hebt een extra centrumpion. | Zwart slaat terug.
Bg5: Penning: het paard op f6 kan niet weg zonder de dame prijs te geven. | Je loper zet het paard vast. Achter het paard staat de dame!
Be7: Heft de penning op. | Zwart zet zijn loper ertussen.
e3: Stevig, en de loper op f1 kan eruit. | Je maakt de deur open voor je andere loper.
O-O Bd3: De actiefste plek: de loper kijkt naar h7. | Je loper kijkt nu recht naar de koning van zwart.
Nbd7 Qc2: Dame en loper mikken samen op h7. Ook houdt de dame ...Pe4 tegen. | Dame en loper kijken samen naar h7. Dat is een sterke batterij!
Re8 Nge2: Het paard gaat naar e2, zodat f3 en later e4 mogelijk blijft. | Je paard gaat naar e2. Zo kan je f-pion later nog vooruit.
c6: Verstevigt d5. | Zwart maakt zijn midden sterk.
O-O: Eerst de koning veilig, dan pas aanvallen. | Rokeer: je koning staat veilig. Je bent klaar voor de aanval!
--
Nf8: Dekt h7 en maakt de loper op c8 vrij.
f3: Bereidt e4 voor, met een breed pionnencentrum.
= Je plan: e3-e4 met een sterk centrum, vaak na Tad1 en Kh1. Pas wel op ...c5 als tegenstoot. | Heel goed! Straks kun je met f3 en e4 het hele midden pakken.

# olifant | Elephant Trap | k
> Zwart nodigt je uit om een pion te pakken. Dat kost een stuk! Zo speel je rustig door. | Zwart zet een gemene val. Trap er niet in!
d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7: Een val. Na 6.Pxd5? Pxd5! 7.Lxd8 Lb4+ moet je de dame teruggeven en houdt zwart een stuk meer. | Pas op! Neem je nu met je paard op d5, dan slaat zwart terug en geeft hij schaak met zijn loper. Dan verlies je een stuk.
? Nxd5: Dat is de val! Na 6...Pxd5 7.Lxd8 Lb4+ verlies je een stuk. | Dat is de val! Zwart slaat terug en geeft schaak met zijn loper. Dan ben je een stuk kwijt.
e3: Rustig ontwikkelen. De pion op d5 laat je staan. | Heel slim. Je laat de pion staan en ontwikkelt gewoon.
c6: Nu staat d5 stevig. | Zwart verdedigt d5.
Bd3: Terug naar het bekende schema. | Dezelfde goede plek als altijd.
Be7 Qc2: De batterij naar h7. | Weer de batterij: dame en loper kijken naar h7.
O-O Nge2: Je hebt nu dezelfde opstelling als in de ruilvariant. | Je paard gaat naar e2, net als in de ruilvariant.
= Onthoud: het paard op f6 is alleen echt gepend als zwart geen schaak tussendoor heeft. | Goed onthouden: kijk altijd of je tegenstander schaak kan geven voordat je iets pakt.

# aangenomen | Queen's Gambit Accepted | k
> Zwart pakt de pion. Jij wint hem terug en krijgt actief spel. | Zwart pakt de pion. Kijk maar, je krijgt hem gewoon terug!
d4 d5 c4 dxc4: Zwart neemt het gambiet aan, maar geeft het centrum op. | Zwart pakt je pion. Maar zijn pion is nu weg uit het midden!
e3: De loper van f1 valt c4 meteen aan. | Nu kijkt je loper naar c4. Je gaat de pion terughalen.
Nf6 Bxc4: De pion is terug en de loper staat prachtig. | Pion terug, en je loper staat meteen goed.
e6 Nf3: Ontwikkelt en maakt de rokade mogelijk. | Paard naar buiten. Bijna klaar om te rokeren.
c5: De logische tegenstoot tegen je centrum. | Zwart valt je midden aan.
O-O: Koning veilig, toren in het spel. | Je koning is veilig.
a6: Bereidt ...b5 voor. | Zwart wil b5 spelen en je loper wegjagen.
Bb3: Stapt vast uit de weg voor ...b5. | Je loper gaat vast opzij, zodat zwart hem niet kan wegjagen.
--
Nc6 Nc3: Alle lichte stukken komen op natuurlijke velden.
cxd4 exd4: Je krijgt een geïsoleerde pion, maar ook open lijnen en het steunpunt e5.
Be7 Re1: De toren steunt Pe5 en ideeën met d4-d5.
O-O Bf4: Actieve ontwikkeling: de loper houdt e5 en d6 in het oog.
= Met de geïsoleerde pion speel je op activiteit: Pe5, Dd3 en de doorbraak d4-d5. Vermijd onnodig afruilen. | Mooi! Je hebt je pion terug, je bent gerokeerd en je lopers staan goed.

# hebberig | Zwart is te hebberig | k
> Zwart wil de pion op c4 houden met ...b5. Dat loopt slecht af. | Zwart wil de pion niet teruggeven. Dat kun je straffen!
d4 d5 c4 dxc4 e3 b5: Zwart klampt zich vast aan de pion. | Zwart wil de pion houden. Dat is hebberig!
a4: Ondermijnt de pionnenketen meteen. | Val de ketting van pionnen aan!
c6 axb5: Opent de a-lijn voor je toren. | Sla! Nu gaat er een lijn open.
cxb5 Qf3: Valt de toren op a8 aan langs de lange diagonaal. Zwart verliest minstens een stuk. | Boem! Je dame valt de toren op a8 aan. Zwart verliest een toren of een paard of loper!
= Zwart kan alleen nog een licht stuk geven (…Pc6 of …Ld7) om de toren te redden. | Gewonnen materiaal! Dit komt echt vaak voor, dus onthoud Df3.

# slavisch | Tegen de Slav Defense
> Zwart verdedigt d5 met de c-pion en houdt de loper op c8 vrij. Deze variant is heel betrouwbaar voor beide partijen.
d4 d5 c4 c6: De Slav Defense: d5 is gedekt en de loper op c8 blijft vrij.
Nf3: Soepel, en het voorkomt ...e5.
Nf6 Nc3: Verhoogt de druk op d5.
dxc4 a4: Voorkomt dat zwart c4 met ...b5 verdedigt.
Bf5: De loper is buiten de pionnenketen.
e3: De loper van f1 haalt de pion terug.
e6 Bxc4: Pion terug, ontwikkeling in orde.
Bb4 O-O: Koning veilig. Nu wil je e4 doorzetten.
O-O Qe2: Steunt e3-e4 en maakt d1 vrij voor een toren.
= Je grote plan is e3-e4. Zwart probeert dat zo lang mogelijk tegen te houden.

# albin | Albin Countergambit
> Zwart offert zelf een pion met ...e5. Met g3 en Lg2 sta je prettig.
d4 d5 c4 e5: het Albin Countergambit: zwart wil een vervelende pion op d4.
dxe5: Aannemen is het best.
d4: Deze pion snijdt je stelling in tweeën. Speel nu nooit 4.e3? vanwege 4...Lb4+ met een bekende val.
? e3: Hier zit een bekende val: 4...Lb4+ 5.Ld2 dxe3! en 6.Lxb4? exf2+ is heel slecht voor wit.
Nf3: Valt d4 aan en dekt e5.
Nc6 g3: De loper op g2 gaat de lange diagonaal beheersen.
Be6 Nbd2: Dekt c4 en kan later naar b3.
Qd7 Bg2: Mikt op de damevleugel, waar zwart zijn koning vaak neerzet.
O-O-O O-O: Jouw aanval op de damevleugel is meestal sneller.
= Val aan met a3, b4 en Da4. Je loper op g2 kijkt recht naar de zwarte koning.

# marshall | Marshall Defense: 2...Pf6 | k
> Zwart dekt d5 met het paard in plaats van met een pion. Ruil meteen, dan krijg jij het hele centrum. | Zwart verdedigt met zijn paard. Ruil, en dan pak jij het hele midden!
d4 d5 c4 Nf6: Een veelgemaakte onnauwkeurigheid: d5 is niet met een pion gedekt. | Zwart gebruikt zijn paard als verdediger. Dat is niet zo handig.
cxd5: Ruilen is hier het sterkst. Zwart kan niet met een pion terugslaan. | Sla de pion! Zwart kan niet met een pion terugslaan.
Nxd5 Nf3: Houdt eerst ...e5 tegen. Daarna komt e4 met winst van tijd. | Eerst je paard. Dan kan zwart niet naar e5.
e6 e4: Verjaagt het paard en bezet het hele centrum. | Jaag het paard weg. Nu heb jij twee pionnen in het midden!
Nf6 Nc3: Dekt e4. | Je paard beschermt je pion op e4.
Bb4 Bd3: Dekt e4 nog eens en maakt de rokade mogelijk. | Je loper helpt mee en je kunt bijna rokeren.
O-O e5: Verjaagt het paard, dat h7 verdedigde. De rokade van zwart was een fout. | Jaag het paard weg! Dat paard paste op de pion op h7.
Nd5 Bxh7+: Het klassieke loperoffer. Zwart kan h7 niet goed meer verdedigen. | Boem! Je offert je loper. De koning moet naar buiten!
Kxh7 Ng5+: Het paard geeft schaak en maakt de weg vrij voor de dame. | Schaak! En nu kan je dame er ook bij.
Kg8 Qh5: Dreigt mat op h7. Zwart moet zijn dame geven op g5. | Je dreigt mat op h7! Zwart moet zijn dame weggeven.
= Zwart moet ...Dxg5 spelen en verliest de dame. Onthoud het patroon: Lxh7+, Pg5+ en Dh5, als er geen zwart paard op f6 staat. | Wauw! Onthoud deze truc: loper op h7, paard naar g5, dame naar h5.

# marshalldame | Marshall Defense: de dame slaat | k
> Zwart slaat op d5 terug met de dame. Die jaag je meteen weg. | Zwart pakt terug met zijn dame. Die kun je lekker wegjagen!
d4 d5 c4 Nf6 cxd5 Qxd5: De dame komt te vroeg naar buiten. | De dame is al vroeg buiten. Dat is gevaarlijk voor zwart.
Nc3: Valt de dame aan en wint tijd. | Je paard valt de dame aan!
Qd8 Nf3: Rustig ontwikkelen. Jij hebt al een voorsprong. | Nog een paard naar buiten. Jij bent sneller dan zwart.
e6 e4: Het hele centrum is van jou. | Twee pionnen in het midden. Het midden is van jou!
Bb4 Bd3: Dekt e4 en bereidt de rokade voor. | Je loper beschermt e4. Bijna rokeren!
= Je staat veel actiever dan zwart. Rokeer en denk aan e4-e5. | Goed gedaan! Rokeer snel en val dan aan.

# baltisch | Baltic Defense: 2...Lf5 | k
> De Baltische verdediging: zwart brengt eerst de loper naar buiten. Door te ruilen verliest zwart het centrum of het loperpaar. | Zwart haalt eerst zijn loper naar buiten. Jij slaat gewoon de pion!
d4 d5 c4 Bf5: De loper staat buiten, maar d5 is niet gedekt door een pion. | De loper komt naar buiten, maar wie past er op de pion?
cxd5: Meteen ruilen is het best. | Sla de pion!
Bxb1: Zwart ruilt eerst het paard, omdat na ...Dxd5 je paard op c3 de dame zou aanvallen. | Zwart pakt eerst je paard. Schrik niet, je pakt terug.
Rxb1: Je hebt het loperpaar en zwart moet de pion nog terugwinnen. | Pak de loper terug met je toren.
Qxd5 Nf3: Ontwikkelen. De pion op a2 is niet zo lekker als hij lijkt. | Je paard naar buiten.
Nf6 a3: Nu is a2 veilig en kan b4 volgen. | Je pion op a2 stond in gevaar. Nu niet meer!
e6 g3: De loper op g2 krijgt een prachtige diagonaal, want zwart mist zijn witveldige loper. | Je loper gaat naar g2. Zwart heeft daar geen loper meer tegen!
c5 Bg2: Dreigt met een aftrekaanval van het paard de dame lastig te vallen. | Nu kijkt je loper naar de dame, dwars door je eigen paard heen!
= Twee lopers tegen loper en paard, en de zwarte dame staat onrustig. Rokeer en open de stelling. | Knap! Jij hebt nog twee lopers en zwart maar één.

# baltischdame | Baltic Defense: de dame slaat | k
> Zwart slaat meteen met de dame terug. Jouw paard valt haar aan en jij krijgt alles. | Zwart slaat met zijn dame. Daar weet jij wel raad mee!
d4 d5 c4 Bf5 cxd5 Qxd5: Een fout: de dame wordt meteen weggejaagd. | De dame komt naar buiten. Jaag haar weg!
Nc3: Wint tijd en bereidt e4 voor, dat ook de loper aanvalt. | Je paard valt de dame aan.
Qd8 e4: Nu moet ook de loper weg. Jij hebt het hele centrum. | Boem! Nu val je ook de loper aan.
Bg6 Qb3: Valt b7 aan, want de loper die b7 dekte is weg van c8. | De loper past niet meer op b7. Je dame valt die pion aan!
Qc8 Nf3: Zwart moet zijn dame passief neerzetten. Jij ontwikkelt gewoon verder. | De dame moet op haar plek blijven. Jij haalt je paard naar buiten.
e6 Bf4: Nog een stuk naar een actief veld. Zwart heeft nog bijna niets buiten. | Nog een loper naar buiten. Jij bent veel sneller!
= Je hebt een groot voordeel: centrum, ontwikkeling en tijd. | Geweldig! Jij hebt bijna alles buiten en zwart bijna niets.

# englund | Tegen het Englund Gambit | k
> Zwart hoopt dat je in een beroemde val loopt. Met Pc3 sta je gewoon veel beter. | Zwart zet een valstrik. Jij weet precies wat je moet doen!
d4 e5: Het Englund Gambit. | Zwart geeft een pion. Er zit een valstrik achter!
dxe5: Pak de pion. | Pak hem gewoon.
Nc6 Nf3: Dekt e5. | Bescherm je pion.
Qe7 Bf4: Dekt nog een keer. | Nog een beschermer.
Qb4+ Bd2: Het enige goede antwoord op het schaak. | Zet je loper terug tussen koning en dame.
Qxb2: Nu komt het erop aan. | Let op, hier zit de valstrik!
? Bc3: Dat is de val: na 6...Lb4 is je loper gepend en verlies je een toren, of je gaat mat op c1. | Dat is de valstrik! Zwart zet zijn loper op b4 en jij verliest een toren, of je gaat mat.
Nc3: Ontwikkelt en houdt alles gedekt. | Heel goed! Je paard naar buiten.
Bb4 Rb1: Jaagt de dame. | Je toren valt de dame aan.
Qa3 Rb3: Weer met tempo. | Jaag haar nog een keer weg!
Qa5 e4: Je bent veel verder ontwikkeld. | Pak het midden. Jij staat veel beter!
= Je staat veel beter: meer ruimte en ontwikkeling. Er dreigt a3, en Ld3 en rokade volgen snel. | Geweldig! De valstrik werkte niet en jij staat veel beter.

# pf6g6 | Zwart speelt 1...Pf6 en ...g6 | k
> Zwart slaat d5 over en zet zijn loper op g7. Jij mag het hele midden pakken. | Zwart zet nog geen pion in het midden. Dan pak jij het!
d4 Nf6: Zwart houdt e4 tegen, maar zet nog geen pion in het midden. | Een paard in plaats van een pion.
c4: Hetzelfde plan: ruimte in het midden. | Gewoon je eigen zet: maak je baas in het midden.
g6 Nc3: Bereidt e4 voor. | Je paard helpt straks je e-pion naar voren.
Bg7 e4: Drie pionnen naast elkaar in het midden. | Kijk eens, een hele muur van pionnen!
d6 Nf3: Ontwikkelt en steunt d4. | Je paard beschermt d4.
O-O Be2: Bescheiden, maar je kunt nu rokeren. | Maak plaats om te rokeren.
e5: Zwart valt je midden aan. | Zwart prikt in je midden.
O-O: Eerst veilig. De pion op e5 win je niet echt: na dxe5 dxe5 en Pxe5 slaat zwart op e4 terug. | Rokeer eerst. Je midden staat sterk.
= Je hebt meer ruimte. Speel d5 en daarna op de damevleugel met b4 en c5. | Goed zo! Jij hebt de meeste ruimte op het bord.

# pf6e6 | Zwart speelt 1...Pf6 en ...e6 | k
> Zwart zet zijn loper op b4 en pent je paard. Jij ontwikkelt rustig achter je pionnen. Speelt zwart ...d5, dan zit je in je bekende opstelling. | Zwart zet je paard vast. Geen paniek, jij maakt gewoon je stukken klaar.
d4 Nf6 c4 e6 Nc3: Ontwikkelt en bereidt e4 voor. | Je paard naar buiten.
Bb4: De Nimzo-Indian: het paard op c3 is gepend. | De loper zet je paard vast, want je koning staat erachter.
e3: Opent de weg voor de loper op f1. | Maak de deur open voor je loper.
O-O Bd3: Kijkt naar h7 en houdt e4 in de gaten. | Je loper kijkt naar de koning van zwart.
d5 Nf3: Ontwikkelt en maakt de rokade mogelijk. | Je andere paard erbij.
c5 O-O: Koning veilig. Laat zwart maar kiezen wat hij ruilt. | Rokeer. Alles staat klaar.
= Slaat zwart op c3, dan heb je het loperpaar en een sterk midden. Speel daarna op e3-e4. | Prima! Je stukken staan goed en je koning is veilig.

# e6eerst | Zwart begint met 1...e6 | k
> Zwart wacht af, maar meestal komt ...d5 alsnog. Dan speel je gewoon de ruilvariant. | Zwart doet het in een andere volgorde. Jij speelt je eigen zetten!
d4 e6: Kan van alles worden. | Zwart wacht nog even.
c4: Je speelt je eigen opzet. | Gewoon jouw zet.
Nf6 Nc3 d5: Nu komt de d-pion alsnog. | Daar is de pion toch!
cxd5 exd5 Bg5 Be7 e3 O-O Bd3
= Dit is precies de ruilvariant, in een andere volgorde. Ga verder met Dc2 en Pge2. | Zie je? Dit ken je al!
`},
{
  id: "catalaans", naam: "Catalan Opening", kant: "w", zetten: "1.d4 Pf6 2.c4 e6 3.g3",
  kort: ["Queen's Gambit met een loper op g2. Langdurige druk over de lange diagonaal.", "Je loper gaat naar g2 en kijkt over het hele bord. Een superkijker!"],
  plan: [["De loper op g2 drukt op d5 en b7.", "Pion op c4 weg? Win hem terug met Dc2 of Da4.", "In gesloten stellingen: e2-e4 doorzetten."], ["Zet je loper op g2. Hij kijkt over het hele bord.", "Rokeer snel.", "Pion op c4 kwijt? Haal hem terug met je dame."]],
  lijnen: `
# open | Open Catalan | k
> De hoofdvariant: zwart slaat op c4 en jij wint de pion terug met de dame. | Zwart pakt de pion op c4. Jij haalt hem terug met je dame.
d4: Eerst het centrum. | Begin in het midden.
Nf6: Zwart houdt e4 tegen. | Zwart wil niet dat je e4 speelt.
c4: Pakt ruimte. | Nog meer ruimte in het midden.
e6 g3: Dit is de Catalan: de loper gaat naar g2. | Dit is de Catalan! Je maakt een mooi plekje voor je loper.
d5 Bg2: De loper kijkt dwars door het centrum naar b7 en a8. | Je loper kijkt nu over het hele bord.
Be7 Nf3: Ontwikkelen en klaar voor de rokade. | Paard naar buiten.
O-O O-O: Eerst veilig. | Je koning is veilig.
dxc4: Zwart pakt de pion. De diagonaal van je loper gaat verder open. | Zwart pakt je pion. Maar nu kijkt je loper nog verder!
Qc2: Valt c4 aan. | Je dame gaat de pion terughalen.
a6: Dreigt de pion te houden met ...b5. | Zwart wil b5 spelen om de pion vast te houden.
a4: Verhindert ...b5. | Slim! Nu kan b5 niet goed.
Bd7 Qxc4: De pion is terug. | Hebbes! Je hebt je pion terug.
--
Bc6: Zwart biedt je loper op g2 partij. | Zwart zet zijn loper tegenover die van jou.
Bg5: Actieve ontwikkeling. De loper kan op f6 ruilen en e4 voorbereiden.
a5 Nc3: Vecht om e4. Je staat iets prettiger.
= Je hebt een licht voordeel: meer ruimte en een sterk centrum. Mik op e2-e4. | Goed gedaan! Je loper op g2 en je dame staan heel actief.

# gesloten | Closed Catalan | k
> Zwart houdt d5 vast. Jij bereidt e4 voor. | Zwart houdt het midden dicht. Jij maakt het open met e4!
d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Qc2: Dekt c4 en steunt e4. | Je dame beschermt c4 en helpt om e4 te spelen.
c6 Nbd2: Het paard steunt e4 en dekt c4. | Je paard helpt mee met e4.
b6 e4: De doorbraak waar alles om draait. | Daar is hij! Je pakt het hele midden.
--
Bb7 b3: Houdt c4 stevig en geeft de andere loper een plek op b2.
Rc8 Rd1: De toren komt tegenover de zwarte dame. Lijnen kunnen elk moment opengaan.
= Met Lb2 en e4-e5 of een ruil in het centrum krijgen je stukken steeds meer ruimte. | Super. Met d4, c4 en e4 heb jij het midden.

# hebberig | Zwart houdt de pion vast | k
> Zwart verdedigt c4 met ...b5. De loper op g2 straft dat. | Zwart wil je pion houden. Je loper op g2 helpt je!
d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3: Eerst ontwikkelen. | Rustig, eerst je paard naar buiten.
b5: Zwart wil de pion houden, maar verzwakt de lange diagonaal. | Zwart houdt de pion vast. Maar nu wordt de lange lijn zwak!
a4: Ondermijnt b5. | Val de pionnen aan!
c6 axb5: Opent de a-lijn. | Sla, en je toren doet ook mee.
cxb5 Ne5: Opent de lange diagonaal: je dreigt Lxa8. | Je paard springt weg en... je loper kijkt recht naar de toren op a8!
Nd5: Blokkeert de diagonaal. | Zwart zet snel zijn paard ertussen.
Nc3: Valt het blokkerende paard en b5 aan. | Nog een aanvaller erbij! Je valt d5 en b5 aan.
--
Bb4 O-O: Sterk pionoffer: je dreigt het blok op d5 op te ruimen.
Bxc3 e4: De clou. Het paard op d5 moet wijken en de diagonaal gaat open.
= Je offert tijdelijk materiaal voor een enorm actieve stelling. De zwarte koning staat nog in het midden. | Zwart staat onder grote druk. En dat door jouw loper op g2!

# schaakje | Met ...Lb4+
> Zwart geeft eerst schaak om je loper naar een minder goed veld te lokken.
d4 Nf6 c4 e6 g3 d5 Bg2 Bb4+: Een tussenschaak om je opstelling te verstoren.
Bd2: Het natuurlijkste antwoord.
Be7: De bedoeling: op d2 staat je loper iets in de weg.
Nf3: Gewoon doorgaan met ontwikkelen.
O-O O-O: Koning veilig.
c6 Qc2: Dekt c4 en steunt e4.
b6 Rd1: Zet druk op de d-lijn.
Ba6 b3: Dekt c4 stevig.
Nbd7 Bf4: De loper gaat alsnog naar een actief veld.
Rc8 Nc3: Volledig ontwikkeld. e4 komt eraan.
= Je hebt meer ruimte. Het plan is e2-e4, soms na Tac1.

# snelc5 | Zwart speelt snel ...c5
> Zwart slaat op c4 en valt meteen het centrum aan.
d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 c5: Valt d4 aan voordat jij c4 terughebt.
O-O: Ontwikkeling gaat voor.
Nc6 Qa4: Pent het paard en valt c4 aan.
Bd7 Qxc4: De pion is terug.
b5 Qd3: De dame blijft actief en houdt b5 in het oog.
Rc8 dxc5: Opent de d-lijn.
Bxc5 Nc3: Valt b5 aan en ontwikkelt.
= Een open stelling met kansen voor beide kanten. Let op b5 en het veld e4.

# c6 | Zwart speelt ...c6 | k
> Zwart maakt een muur op d5. Stevig, maar zijn loper op c8 zit in de weg. | Zwart bouwt een muur. Jij gaat er rustig omheen!
d4 Nf6 c4 e6 g3 d5 Bg2 c6: Een stevige muur op d5. | Een muur van pionnen.
Nf3: Ontwikkelt en maakt de rokade mogelijk. | Je paard naar buiten.
Be7 O-O: Eerst de koning veilig. | Rokeer.
O-O Qc2: Steunt e4 en dekt c4. | Je dame helpt e4 en beschermt c4.
Nbd7 Nbd2
= Je bent terug in de Closed Catalan. Het plan is e2-e4. | Goed! Straks speel je e4 en breekt de muur open.

# c5slaan | Zwart speelt meteen ...c5 | k
> Zwart wil ook ruimte. Je ruilt op d5, waarna zijn d-pion alleen komt te staan. | Zwart valt je midden aan. Jij maakt zijn pion eenzaam!
d4 Nf6 c4 e6 g3 d5 Bg2 c5: Valt d4 aan. | Zwart valt d4 aan.
cxd5: Ruil eerst. Na de ruil op d4 of c5 staat zwarts d-pion alleen. | Ruil de pionnen.
exd5 Nf3: Dekt d4. | Je paard beschermt d4.
Nc6 O-O: Koning veilig, en de loper op g2 kijkt naar d5. | Rokeer. Je loper kijkt naar d5.
Be7 Nc3: Een tweede aanvaller op d5. | Nog een aanvaller op d5!
O-O Bg5: Wil het paard ruilen dat d5 dekt. | Je loper valt het paard aan dat d5 beschermt.
= Ruil op c5 en val de pion op d5 aan met loper, paard en toren. | Sterk! Die pion op d5 heeft het nu moeilijk.

# lb4ruil | ...Lb4+ en zwart ruilt lopers
> Zwart ruilt een paar lichte stukken. Jij houdt meer ruimte en de sterke loper op g2.
d4 Nf6 c4 e6 g3 d5 Bg2 Bb4+ Bd2 Bxd2+: Zwart ruilt meteen.
Nxd2: Met dit paard, want f3 is voor het andere.
O-O Ngf3: Greep op e5.
c6 O-O: Koning veilig.
Nbd7 Qc2: Steunt e2-e4.
= Speel e2-e4. De zwarte velden van zwart zijn zonder zijn loper wat zwakker.

# pc6 | Zwart speelt ...Pc6
> Het paard staat zijn eigen c-pion in de weg. Jij ontwikkelt gewoon door.
d4 Nf6 c4 e6 g3 d5 Bg2 Nc6: Valt d4 aan, maar blokkeert de c-pion.
Nf3: Dekt d4.
Bb4+ Bd2: Zet je loper ertussen.
Bxd2+ Nbxd2: Dekt c4 en steunt e4.
O-O O-O: Alles staat klaar.
= Ga door met Dc2, Tac1 en e4. Zwart kan zijn c-pion moeilijk gebruiken.
`},
{
  id: "italiaans", naam: "Italian Game", kant: "w", zetten: "1.e4 e5 2.Pf3 Pc6 3.Lc4",
  kort: ["Natuurlijke ontwikkeling met de loper gericht op f7. Een van de beste openingen om mee te beginnen.", "Je loper kijkt meteen naar f7, de zwakste plek van zwart!"],
  plan: [["Druk op f7, het punt dat alleen de koning dekt.", "Rustig opbouwen met c3 en d3, later d3-d4.", "Het paard van b1 gaat via d2 en f1 naar g3."], ["Kijk altijd naar f7.", "Rokeer snel.", "Eerst al je stukken naar buiten, dan pas aanvallen."]],
  lijnen: `
# rustig | Giuoco Pianissimo | k
> Je bouwt stevig op en houdt alle spanning in de stelling. | Je zet al je stukken rustig goed neer.
e4: Pakt het centrum en opent de weg voor loper en dame. | Een pion in het midden. Je loper en dame kunnen eruit!
e5: Zwart neemt evenveel ruimte. | Zwart doet hetzelfde.
Nf3: Ontwikkelt en valt e5 aan. | Je paard valt de pion op e5 aan.
Nc6: Dekt e5. | Zwart verdedigt zijn pion.
Bc4: De Italian Game: de loper mikt op f7. | Je loper kijkt naar f7. Daar let alleen de koning op!
Bc5 c3: Bereidt d4 voor en geeft de loper een vluchtveld. | Je maakt je klaar om later d4 te spelen.
Nf6 d3: Dekt e4. Je houdt d4 achter de hand. | Je beschermt je pion op e4.
d6 O-O: Koning veilig. | Je koning is veilig.
O-O Re1: Steunt e4 en maakt f1 vrij voor het paard. | Je toren helpt e4 te beschermen.
--
a6 a4: Pakt ruimte en remt ...b5.
Ba7 h3: Voorkomt ...Lg4.
h6 Nbd2: Op weg naar f1 en g3, dicht bij de zwarte koning.
= Je plan: Pf1-g3 en op het juiste moment d3-d4. | Goed gedaan! Straks kun je met d4 het midden openbreken.

# lever | Fried Liver Attack | k
> Zwart slaat verkeerd terug op d5. Jij offert een paard en jaagt de koning het bord over. | Offer je paard en jaag op de koning! Dit is een beroemde aanval.
e4 e5 Nf3 Nc6 Bc4 Nf6: Zwart valt e4 aan. | Zwart valt je pion op e4 aan.
Ng5: Valt f7 een tweede keer aan. | Nu kijken je paard en je loper allebei naar f7!
d5: De enige goede verdediging. | Zwart zet zijn pion ertussen.
exd5: Sla de pion. | Pak de pion.
Nxd5: De natuurlijke zet, maar een fout. | Dit lijkt logisch, maar het is fout!
Nxf7: Het offer: de zwarte koning moet naar voren. | Boem! Je offert je paard op f7.
Kxf7 Qf3+: Dubbele aanval op de koning en het paard op d5. | Schaak! En je valt ook het paard op d5 aan.
Ke6: Alleen zo houdt zwart het paard. | De koning moet het paard beschermen. Hij staat midden op het bord!
Nc3: Een derde aanvaller op d5. | Nog een aanvaller erbij!
--
Ne7 d4: Opent het centrum met de koning op e6.
c6 dxe5: Sloopt het centrum. De zwarte koning staat steeds opener.
= Zwart staat een stuk voor, maar zijn koning is in groot gevaar. Rokeer snel en breng je torens naar de e- en d-lijn. | Geweldig! Zwart heeft een paard meer, maar zijn koning staat in de storm.

# pa5 | Zwart speelt beter: ...Pa5
> De theoretische zet. Zwart geeft een pion voor snel spel.
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5: De beste zet: zwart valt je loper aan.
Bb5+: Schaak, zodat je de pluspion houdt.
c6 dxc6: Ruilen en een pion voor blijven.
bxc6 Bd3: Een moderne zet: de loper bewaakt e4 en geeft het paard steun.
Nd5 Nf3: Het paard gaat terug en valt e5 aan.
Bd6 O-O: Eerst de koning veilig.
= Je staat een pion voor, zwart heeft ruimte en tempo. Ontwikkel met Te1, Pc3 en Lf1.

# opera | Opera Game: zoals Morphy | k
> Zwart pent je paard te vroeg. Zo won Paul Morphy in 1858 zijn beroemdste partij. | Paul Morphy speelde dit in 1858, in een theater in Parijs!
e4 e5 Nf3 d6: De Philidor: stevig, maar passief. | Zwart verdedigt e5 met een pion.
d4: Valt het centrum meteen aan. | Val het midden aan!
Bg4: Te vroeg. | Zwart zet je paard vast. Maar dat is te vroeg.
dxe5: Dwingt zwart tot een keuze. | Pak de pion.
Bxf3 Qxf3: Je krijgt het loperpaar en een snelle dame. | Sla terug met je dame. Ze staat meteen goed.
dxe5 Bc4: Dreigt mat op f7. | Pas op, zwart! Je dreigt mat op f7.
Nf6 Qb3: Dubbele aanval op f7 en b7. | Twee doelen tegelijk: f7 en b7!
Qe7 Nc3: Ontwikkeling boven een pion, net als Morphy. | Geen pion pakken, maar je paard naar buiten. Net als Morphy!
c6 Bg5: Pent het paard. Al je stukken doen mee. | Je loper zet het paard vast. Nu doet alles mee!
= Rokeer lang en zet de torens op de d-lijn. Zwart kan zich nauwelijks bewegen. | Rokeer nu lang. Morphy gaf hierna zelfs zijn dame weg en zette mat!

# shilling | Blackburne Shilling Gambit | k
> Zwart hoopt dat je op e5 slaat. Doe dat niet! | Zwart geeft een pion cadeau. Niet pakken, het is een val!
e4 e5 Nf3 Nc6 Bc4 Nd4: Een gokje: zwart laat e5 instaan. | Zwart laat zijn pion staan. Dat is verdacht!
? Nxe5: Hier zit de val: 4...Dg5! 5.Pxf7 Dxg2 6.Tf1 Dxe4+ 7.Le2 Pf3 mat. | Dat is de val! De dame van zwart komt naar g5 en pakt daarna g2. Dan sta je bijna mat.
Nxd4: Gewoon ruilen. | Ruil gewoon de paarden.
exd4 O-O: Je staat beter ontwikkeld. | Rokeer. Jij bent veel sneller klaar.
d6 c3: Valt de voorgeschoven pion aan. | Val de pion op d4 aan.
= Geen gokjes nodig: je staat beter dankzij je voorsprong in ontwikkeling. | Slim! Je bent niet in de val getrapt en je staat beter.

# russisch | Petrov Defense: 2...Pf6
> Zwart valt e4 aan in plaats van e5 te dekken. Je speelt voor snelle ontwikkeling.
e4 e5 Nf3 Nf6: De Petrov Defense.
Nxe5: Sla de pion.
d6 Nf3: Terug naar een goed veld.
Nxe4 Nc3: Biedt ruil aan en ontwikkelt snel.
Nxc3 dxc3: Slaan naar de damekant opent lijnen voor je lopers.
Be7 Be3: Bereidt de lange rokade voor.
O-O Qd2: De weg is vrij voor 0-0-0.
= Rokeer lang en stuur je h-pion naar voren. Jouw aanval is sneller.

# russischeval | Petrov Defense: win de dame | k
> Zwart slaat te snel op e4. Dat kost de dame! | Zwart pakt te snel terug. Jij wint zijn dame!
e4 e5 Nf3 Nf6 Nxe5 Nxe4: Te snel. Zwart had eerst 3...d6 moeten spelen. | Fout! Zwart pakt te snel terug.
Qe2: Valt het paard aan. De e-lijn ligt open. | Je dame valt het paard aan.
Nf6: De blunder waar je op hoopt. | Het paard loopt weg. Zie jij het?
Nc6+: Aftrekschaak! Het paard valt de dame op d8 aan. | Schaak van je dame, en je paard valt de dame van zwart aan. Gewonnen!
= Zwart moet het schaak opheffen en verliest de dame. | Zwart moet zijn koning redden, en jij pakt de dame!

# philidor | 2...d6: zwart slaat op d4 | k
> Zwart geeft het midden op. Jij krijgt mooie velden voor al je stukken. | Zwart geeft het midden weg. Pak je kans!
e4 e5 Nf3 d6 d4 exd4: Zwart geeft het centrum op. | Zwart ruilt zijn pion in het midden.
Nxd4: Je paard staat sterk in het midden. | Pak terug met je paard. Wat een mooi veld!
Nf6 Nc3: Dekt e4. | Je andere paard beschermt e4.
Be7 Bc4: De bekende plek: gericht op f7. | Je loper kijkt weer naar f7.
O-O O-O: Koning veilig. | Rokeer.
= Je staat vrijer. Speel Te1 en Lf4, en houd e4 goed gedekt. | Mooi! Jouw stukken hebben veel meer ruimte.

# h6 | Zwart verliest tijd met ...h6 | k
> Zwart is bang voor Pg5 en speelt een randpion. Jij gebruikt die tijd om het midden te openen. | Zwart speelt een pion aan de rand. Jij pakt het midden!
e4 e5 Nf3 Nc6 Bc4 h6: Houdt Pg5 tegen, maar ontwikkelt niets. | Een pionzet aan de rand. Dat kost tijd.
d4: Open het midden nu jij voorloopt. | Open het midden!
exd4 Nxd4: Terug, met een sterk paard. | Pak terug.
Nxd4 Qxd4: De dame staat hier goed: er is geen paard meer om haar weg te jagen. | Je dame staat hier veilig in het midden.
d6 O-O: Koning veilig, en je bent al verder ontwikkeld. | Rokeer. Jij bent sneller klaar dan zwart!
= Je hebt een voorsprong. Speel Pc3, Lf4 en Tad1. | Knap! Jouw stukken zijn eerder buiten.

# c3d6 | Giuoco Piano: zwart speelt ...d6
> Zwart valt e4 niet aan. Dan mag jij meteen het hele centrum pakken.
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6: Stevig, maar e4 staat niet onder druk.
d4: Precies waar c3 voor bedoeld was.
exd4 cxd4: Twee pionnen naast elkaar in het midden.
Bb6 O-O: Koning veilig.
Bg4 Be3: Dekt d4 nog een keer.
= Een sterk centrum. Speel Pc3 en h3, en rek het midden op met d5 of e5 als dat kan.

# d6 | Zwart speelt 3...d6
> Een passieve zet. Je opent het midden voordat zwart klaar is.
e4 e5 Nf3 Nc6 Bc4 d6: Dekt e5, maar sluit de loper op f8 op.
d4: Meteen het midden openen.
exd4 Nxd4: Het paard staat goed in het midden.
Nxd4 Qxd4: De dame kan hier niet makkelijk worden weggejaagd.
Nf6 Nc3: Dekt e4 en ontwikkelt.
= Je hebt meer ruimte. Speel Lf4 of Lg5 en rokeer lang of kort.

# hongaars | Hungarian Defense: 3...Le7
> Zwart ontwijkt alle trucs. Je bouwt rustig op met meer ruimte.
e4 e5 Nf3 Nc6 Bc4 Be7: Veilig, maar passief.
O-O: Koning veilig.
Nf6 d3: Dekt e4.
O-O Nc3: Gewoon ontwikkelen.
d6 h3: Houdt ...Lg4 tegen.
= Speel Te1 en a3 of a4, en denk later aan d3-d4.
`},
{
  id: "spaans", naam: "Ruy Lopez", kant: "w", zetten: "1.e4 e5 2.Pf3 Pc6 3.Lb5",
  kort: ["De klassieker onder de openingen. Je zet het paard op c6 onder druk en houdt lang voordeel.", "Je loper valt het paard aan dat e5 beschermt. Slim!"],
  plan: [["Druk op e5 via het paard op c6.", "Bouw met c3 en d4 een breed centrum.", "Bewaar de loper: hij gaat naar b3 of c2."], ["Val het paard aan dat e5 beschermt.", "Rokeer snel en zet je toren op e1.", "Speel c3 en dan d4."]],
  lijnen: `
# hoofd | Closed Ruy Lopez: hoofdvariant | k
> De beroemdste stelling van de Ruy Lopez. Je bouwt langzaam druk op. | De beroemdste variant. Al je stukken krijgen een mooie plek.
e4: Pakt het centrum. | Begin in het midden.
e5 Nf3: Valt e5 aan. | Je paard valt e5 aan.
Nc6 Bb5: De Ruy Lopez: druk op de verdediger van e5. | Je loper valt het paard aan dat e5 beschermt.
a6: Vraagt de loper wat hij wil. | Zwart jaagt je loper weg.
Ba4: Je houdt de druk vast. | Stap achteruit, maar blijf kijken.
Nf6 O-O: Je laat e4 even los: die krijg je terug. | Rokeer. Pakt zwart e4? Dan krijg je die pion terug.
Be7 Re1: Nu is e4 echt gedekt. | Je toren beschermt e4.
b5 Bb3: De loper kijkt nu naar f7. | Je loper kijkt nu naar f7.
d6 c3: Bereidt d4 voor en maakt c2 vrij voor de loper. | Je maakt je klaar voor d4.
O-O h3: Voorkomt ...Lg4 voordat je d4 speelt. | Geen loper op g4!
--
Na5 Bc2: Bewaar je loper.
c5 d4: Je brede centrum staat.
= Vervolg met Pbd2-f1-g3. Je hebt meer ruimte en kansen op de koningsvleugel. | Prachtig! Nu ga je d4 spelen en het midden pakken.

# open | Open Ruy Lopez: zwart pakt e4
> Zwart slaat op e4 en krijgt actief spel. Je wint de pion meteen terug.
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4: Zwart kiest open spel.
d4: Opent het centrum tegen de koning.
b5 Bb3: Ontwijkt en kijkt naar d5 en f7.
d5 dxe5: Pion terug.
Be6 c3: Geeft de loper c2 en houdt een paard van d4 weg.
Be7 Nbd2: Vraagt het paard op e4 meteen wat het wil.
= Je pion op e5 geeft ruimte op de koningsvleugel. Speel Lc2 en druk op e4.

# berlijn | Berlin Defense | k
> Heel stevig. Je kiest een rustige variant met een prettig spel. | Zwart speelt stevig. Jij krijgt je pion rustig terug.
e4 e5 Nf3 Nc6 Bb5 Nf6: De Berlijnse muur. | Zwart valt e4 aan.
O-O: Laat e4 rustig instaan. | Rokeer gewoon!
Nxe4 Re1: Valt het paard aan en krijgt e5 terug. | Je toren valt het paard aan.
Nd6: Valt je loper aan. | Het paard loopt weg en valt je loper aan.
Nxe5: Pion terug. | Je pakt je pion terug.
Be7 Bf1: De loper gaat naar huis en staat daar veilig. | Je loper gaat veilig terug naar huis.
Nxe5 Rxe5: De toren staat actief. | Je toren slaat terug.
O-O d4: Je pakt ruimte in het centrum. | Nu pak je het midden.
= Gezond en iets prettiger voor wit. Ontwikkel met Lf4 en Pc3. | Goed zo! Jouw stukken hebben meer ruimte.

# tarrasch | Tarrasch Trap | k
> Zwart rokeert op het verkeerde moment en verliest een pion. | Zwart rokeert te vroeg. Jij wint een pion!
e4 e5 Nf3 Nc6 Bb5 d6: Een stevige, wat passieve zet. | Zwart verdedigt e5 met een pion.
d4: Zet het centrum onder druk. | Val het midden aan!
Bd7: Heft de penning op. | Zwart maakt zijn paard los.
Nc3: Ontwikkelt en dekt e4. | Je paard beschermt e4.
Nf6 O-O: Veilig. | Rokeren!
Be7 Re1: Dekt e4 nog een keer. Nu dreig je e5 te winnen. | Je toren beschermt e4. Nu wordt e5 zwak!
O-O: De fout. Zwart moest eerst op d4 slaan. | Fout! Nu kun je een pion winnen.
Bxc6: Haalt de verdediger van e5 weg. | Weg met het paard dat e5 beschermt.
Bxc6 dxe5: Opent de d-lijn. | Pak de pion.
dxe5 Qxd8: Dameruil lokt een toren naar d8. | Ruil de dames.
Raxd8 Nxe5: Je wint een pion. | Hebbes! Een pion gewonnen.
= Zwart krijgt e4 niet goed terug, want na ...Lxe4 en ...Pxe4 komen je stukken met dreigingen op de e-lijn. | Je staat een pion voor. Dat is genoeg om te winnen!

# ark | Noah's Ark Trap | k
> Een eeuwenoude val waarin je loper wordt opgesloten. Zo ontwijk je hem. | Zwart wil je loper vangen. Dat laat jij niet gebeuren!
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6: Zwart dekt e5. | Zwart beschermt e5.
d4: Direct in het centrum. Let nu wel op je loper. | Val het midden aan. Maar let op je loper!
b5 Bb3: Gedwongen, maar goed. | Je loper gaat naar b3.
Nxd4 Nxd4: Ruilen. | Ruil de paarden.
exd4: Zwart lokt je dame. | Zwart hoopt dat je dame op d4 slaat.
? Qxd4: Dat is de val: 8...c5 jaagt de dame weg en daarna sluit ...c4 je loper op b3 op. | Dat is de val! Zwart speelt c5 en dan c4, en je loper zit gevangen.
c3: Biedt een pion aan voor snelle ontwikkeling. | Slim! Je geeft een pion, maar je loper blijft vrij.
dxc3 Nxc3: Je stukken staan veel actiever. | Al je stukken komen snel naar buiten.
= Je hebt een pion geofferd voor een voorsprong in ontwikkeling en druk op f7 en d5. | Je bent niet in de val getrapt. En je loper kijkt nog steeds naar f7!

# vogel | Bird Variation: 3...Pd4
> Zwart ruilt een paard. Je krijgt een makkelijke voorsprong in ontwikkeling.
e4 e5 Nf3 Nc6 Bb5 Nd4: Ongebruikelijk, maar speelbaar.
Nxd4: Ruilen.
exd4 O-O: Snel veilig.
c6 Bc4: De loper gaat naar een actief veld.
Nf6 Re1: Steunt e4 en dreigt e5.
d6 c3: Valt d4 aan.
= Je hebt ruimte en ontwikkeling. Neem op d4 en bouw een groot centrum.

# lc5 | Zwart speelt 3...Lc5 | k
> De loper op c5 lijkt actief, maar straks jaag je hem weg met c3 en d4. | Zwart zet zijn loper naar buiten. Jij gaat hem wegjagen!
e4 e5 Nf3 Nc6 Bb5 Bc5: De Classical Defense. | De loper kijkt naar f2.
O-O: Koning veilig. | Rokeer.
d6 c3: Bereidt d4 voor. | Maak je klaar voor d4.
Bd7 d4: Pakt het centrum met aanval op de loper. | Pak het midden en val de loper aan!
exd4 cxd4: Een breed centrum, en de loper moet weer weg. | Pak terug. De loper moet weer weg!
= Je hebt het hele midden. Speel Pc3 en Te1. | Super! Jij bent de baas in het midden.

# d6slaan | Steinitz Defense: zwart slaat op d4 | k
> Zwart geeft het midden op. Je ruilt een paar stukken en houdt de beste stelling. | Zwart slaat in het midden. Jij pakt alles netjes terug.
e4 e5 Nf3 Nc6 Bb5 d6 d4 exd4: Zwart geeft het centrum op. | Zwart ruilt de pion.
Nxd4: Valt ook c6 nog een keer aan. | Pak terug met je paard.
Bd7 Nc3: Ontwikkelt en dekt e4. | Je andere paard erbij.
Nxd4 Bxd7+: Eerst deze tussenzet, met schaak. | Eerst schaak! Daarna pak je het paard terug.
Qxd7 Qxd4: Nu pas terugslaan. De dame staat prachtig. | Nu pak je het paard terug.
Nf6 Bg5: Valt het paard aan. Na Lxf6 krijgt zwart een gebroken pionnenstelling. | Je loper valt het paard aan.
= Rokeer lang en zet je torens op d1 en e1. | Heel goed! Rokeer nu naar de lange kant.

# d6ld7 | Steinitz Defense met ...Ld7
> Zwart ontwikkelt eerst en slaat dan pas. Jij houdt meer ruimte.
e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 exd4 Nxd4: Pakt de pion terug. Je paard staat sterk in het midden.
Nf6: Valt e4 aan.
O-O: Koning veilig. De pion op e4 is gedekt.
Be7 Re1: Dekt e4 nog een keer.
O-O Bf1: Houd de loper. Met meer ruimte wil je niet te veel ruilen.
= Speel op ruimte: f3 of h3, Lf4 en Dd2. Laat zwart maar een plan zoeken.

# pf6d6 | 3...Pf6 en daarna ...d6 | k
> In een andere volgorde kom je weer bij de Tarrasch Trap. | Kijk goed, want er komt weer een valletje!
e4 e5 Nf3 Nc6 Bb5 Nf6 O-O d6: Dekt e5. | Zwart beschermt e5.
d4: Valt e5 aan. | Val e5 aan!
Bd7 Nc3: Ontwikkelt en dekt e4. | Je paard beschermt e4.
Be7 Re1 O-O Bxc6
= Dezelfde stelling als bij de Tarrasch Trap: e5 valt straks. | Dit ken je van de val van Tarrasch!

# b5 | Zwart jaagt meteen met ...b5 | k
> Zwart jaagt je loper weg voordat hij ontwikkeld is. Dat geeft jou tijd. | Zwart jaagt je loper weg. Die gaat naar een nog mooier veld!
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 b5: Jaagt de loper verder. | Weer weggejaagd!
Bb3: Hier staat hij goed: gericht op f7. | Nu kijkt hij naar f7.
Nf6 O-O: Koning veilig. | Rokeer.
Bc5 c3: Bereidt d4 voor. | Maak je klaar voor d4.
d6 d4: Pakt het midden met tempo op de loper. | Pak het midden en val de loper aan!
= Speel daarna h3 en a4. De pion op b5 wordt een doelwit. | Mooi gespeeld! Het midden is van jou.

# pge7 | Cozio Defense: ...Pge7
> Het paard op e7 staat zijn eigen loper en dame in de weg.
e4 e5 Nf3 Nc6 Bb5 Nge7: Dekt c6, maar sluit de loper op f8 op.
O-O: Koning veilig.
a6 Ba4: Houd de loper.
b5 Bb3: Terug naar de goede diagonaal.
Ng6 c3: Bereidt d4 voor en geeft de loper een vluchtveld.
= Speel d4. Je bent sneller ontwikkeld.
`},
{
  id: "londen", naam: "London System", kant: "w", zetten: "1.d4 d5 2.Lf4",
  kort: ["Eén vaste opstelling tegen bijna alles. Weinig theorie, veel duidelijke plannen.", "Je zet je stukken bijna altijd op dezelfde plek. Handig!"],
  plan: [["Vaste opstelling: pionnen op d4, e3 en c3, loper buiten de keten.", "Paard naar e5, gesteund door f4.", "Loper op d3 en dame naar f3 of h5 voor een koningsaanval."], ["Bouw een driehoek van pionnen: c3, d4, e3.", "Je loper gaat eerst naar buiten.", "Zet een paard op e5. Daar is het de baas!"]],
  lijnen: `
# hoofd | De vaste opstelling | k
> Dit is de opstelling die je bijna altijd kunt spelen. | Leer deze opstelling. Je kunt hem bijna altijd spelen!
d4: Pakt het centrum. | Begin in het midden.
d5 Bf4: De loper gaat naar buiten voordat e3 hem opsluit. | Eerst je loper naar buiten!
Nf6 e3: Steunt d4 en opent de andere loper. | Nu mag e3, want je loper is al buiten.
c5 c3: De driehoek staat: heel stevig. | Je driehoek is klaar: c3, d4 en e3.
Nc6 Nd2: Eerst dit paard, zodat je op ...Db6 goed kunt antwoorden. | Je paard gaat naar d2.
e6 Ngf3: Houdt e5 in de gaten. | Je andere paard kijkt naar e5.
Bd6 Bg3: Laat zwart maar ruilen, dan gaat de h-lijn open. | Zwart mag ruilen. Dan krijgt je toren een open lijn!
O-O Bd3: De loper mikt op h7. | Je loper kijkt naar h7, vlak bij de koning.
--
b6 e4: De beste zet nu zwart langzaam speelt: je opent het centrum.
Nxe4 Nxe4: Ruilen.
dxe4 Bxe4: Je loper staat prachtig en kijkt naar c6 en h7.
= Twee plannen om te onthouden: e3-e4 als het kan, en anders Pe5 met f4 en een koningsaanval. | Super, je opstelling staat! Rokeer, en kijk of je paard naar e5 kan springen.

# db6 | Zwart valt b2 aan | k
> Zwart valt je zwakke plek aan. Je hebt een mooi antwoord klaar. | Zwart wil je pion op b2. Jij hebt een verrassing!
d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 Qb6: Valt b2 aan. | De dame valt b2 aan.
Qb3: Biedt dameruil aan en dekt b2. | Zet je dame ertegenover.
c4 Qc2: Rustig terug. Je dame houdt b2 gedekt. | Je dame gaat terug en beschermt b2.
Bf5: Een bekende truc, maar hier werkt hij niet. | Zwart geeft een loper weg. Is dat een truc?
Qxf5: Pak de loper gewoon! | Pak hem maar! Dit keer mag het.
Qxb2 Qb1: Terug naar huis. Je dame dekt de toren en biedt ruil aan. | Je dame gaat naar huis en beschermt je toren. Je staat een loper voor!
= Belangrijk verschil: met het paard nog op b1 kon je dame niet terug en ging de toren op a1 verloren. Daarom speel je Pd2 vroeg. | Gewonnen! Dit werkt omdat je paard al op d2 stond.

# koningsindisch | Tegen ...g6 | k
> Zwart zet zijn loper op g7. Je houdt je vaste opstelling en speelt stevig. | Zwart speelt zijn loper naar g7. Jij doet gewoon je eigen ding.
d4 Nf6 Bf4: Ook hier werkt je opstelling. | Zelfde plan: loper naar buiten.
g6 e3: Stevig. | Maak je driehoek.
Bg7 Nf3: Houdt e5 tegen. | Je paard bewaakt e5.
O-O Be2: Hier staat de loper goed, want op d3 bijt hij op g6. | Je loper gaat naar e2.
d6 h3: Maakt h2 vrij voor je loper. | Een schuilplek voor je loper op h2.
c5 c3: De driehoek staat weer. | Je driehoek is klaar.
= Rokeer en speel op de damevleugel met a4, of in het centrum met Pbd2 en e4. | Mooi! Nu nog rokeren en je stelling staat als een huis.

# ruil | Zwart ruilt op d4
> Zwart ruilt vroeg. Je krijgt de halfopen e-lijn en het veld e5.
d4 d5 Bf4 Nf6 e3 c5 c3 cxd4: Zwart lost de spanning op.
exd4: Sla met de e-pion: de e-lijn is nu van jou.
Nc6 Nd2: Ontwikkelen.
Bf5 Qb3: Valt b7 aan nu de loper weg is van c8.
Qd7 Ngf3: Rustig verder.
e6 Ne5: Het sterke paardveld.
= Druk op b7 en een sterk veld e5. Speel Le2, 0-0 en daarna a4 of Te1.

# e6 | Zwart begint met 1...e6 | k
> Je speelt gewoon je vaste opstelling. | Maakt niet uit wat zwart doet: jij zet je eigen stelling op.
d4 e6: Zwart wacht af. | Zwart wacht nog even.
Bf4: Je vaste zet. | Je loper gaat zoals altijd naar f4.
d5: De loper op c8 zit nu achter zijn eigen pionnen. | Zijn loper zit nu opgesloten!
e3: Dekt d4 en opent de weg voor de andere loper. | Maak de driehoek af.
Nf6 Nf3: Ontwikkelt en kijkt naar e5. | Je paard kijkt naar e5.
Bd6 Bg3: Laat zwart maar ruilen. Dan krijg jij de open h-lijn. | Loper terug. Slaat zwart? Dan krijgt je toren een open lijn!
O-O Bd3: Gericht op h7. | Je loper kijkt naar de koning.
= Speel Pbd2 en c3, en spring met een paard naar e5. | Klaar! Zet nu een paard op e5.

# englund | Tegen het Englund Gambit | k
> Zwart geeft een pion en hoopt op een val. Als jij de goede zetten kent, sta je veel beter. | Zwart zet een val. Jij trapt er niet in!
d4 e5: Een gewaagd pionoffer. | Zwart geeft een pion.
dxe5: Pak hem gerust. | Pak de pion!
Nc6 Nf3: Dekt e5. | Je paard beschermt e5.
Qe7 Bf4: Houdt de pion vast. | Je loper beschermt hem ook.
Qb4+: Valt b2 en f4 tegelijk aan. | Schaak, en twee stukken aangevallen.
Bd2: Zet de loper ertussen. | Zet je loper ertussen.
Qxb2 Nc3: De goede zet. Na Lc3? Lb4! zet zwart de val op. | Je paard! Zet je loper hier niet, want dat is de val.
= Je dreigt Tb1 en Pd5. De zwarte dame komt in de problemen. | Heel goed! De dame van zwart zit nu in de knel.

# pc6 | Zwart speelt ...Pc6 | k
> Het paard staat voor de c-pion, dus ...c5 kan niet meer. Rustig verder. | Zwart kan nu geen c5 meer spelen. Fijn voor jou!
d4 d5 Bf4 Nc6: Blokkeert de eigen c-pion. | Zijn paard staat voor zijn eigen pion.
e3: Je vaste opstelling. | Maak je driehoek.
Nf6 Nf3: Ontwikkelt. | Je paard naar buiten.
Bg4 Nbd2: Dekt het paard op f3. | Je paarden beschermen elkaar.
e6 h3: Vraagt de loper wat hij wil. | Jaag de loper weg.
= Speel c3 of c4, Ld3 en rokeer. | Netjes! Nu nog rokeren.

# lf5 | Zwart speelt ...Lf5
> Zwart doet je na. Dan is b7 niet meer gedekt, en daar speel je op met c4 en Db3.
d4 d5 Bf4 Bf5: De loper laat b7 achter.
e3: Eerst stevig.
e6 c4: Nu wel c4, want je wilt druk op d5 en b7.
c6 Nc3: Een tweede aanvaller op d5.
Nf6 Qb3: Valt b7 aan.
= Zwart moet b7 dekken. Ruilt hij dames op b3, dan krijgt je toren na axb3 een open lijn.

# e6d5 | Zwart speelt ...e6 en ...Ld6 | k
> De rustigste antwoorden van zwart. Je bouwt je opstelling helemaal op. | Zwart doet rustig. Jij zet al je stukken goed neer.
d4 d5 Bf4 e6: Sluit de eigen loper op c8 op. | De loper van zwart zit nu opgesloten.
e3 Nf6 Nf3 Bd6 Bg3 O-O Bd3 c5: Valt d4 aan. | Zwart valt d4 aan.
c3: Maakt de driehoek compleet. | Je driehoek is klaar!
= Speel Pbd2 en Pe5. Slaat zwart op g3, sla dan terug met de h-pion en val aan over de h-lijn. | Top! Nu kan je paard naar e5.
`},
{
  id: "grandprix", naam: "Grand Prix Attack", kant: "w", zetten: "1.e4 c5 2.Pc3 Pc6 3.f4",
  kort: ["Tegen de Sicilian: weinig theorie en een duidelijk plan tegen de zwarte koning.", "Speelt zwart c5? Dan ga jij recht op de koning af!"],
  plan: [["Pf3, loper naar c4 of b5, rokeren en d3.", "De dame gaat via e1 naar h4.", "Daarna f4-f5, Lh6 en Pg5."], ["Paard, loper, rokeren.", "Je dame gaat via e1 naar h4.", "Schuif je f-pion naar f5 en val de koning aan!"]],
  lijnen: `
# aanval | De grote aanval | k
> Zwart zet zijn loper op g7 en rokeert. Jij brengt je stukken een voor een naar zijn koning. | Zwart rokeert. Jij stuurt al je stukken naar zijn koning!
e4: Pakt het centrum. | Zet een pion in het midden.
c5: De Sicilian. | Zwart speelt de Sicilian.
Nc3: Eerst het paard. Zo voorkom je dat zwart na f4 meteen prettig ...d5 speelt. | Eerst je paard naar buiten.
Nc6 f4: Dit is de Grand Prix-aanval. De f-pion gaat straks naar f5. | Dit is de Grand Prix! Deze pion gaat straks aanvallen.
g6: Zwart wil zijn loper op g7. | Zwart maakt een plekje voor zijn loper.
Nf3: Ontwikkelt en houdt d4 en e5 in het oog. | Nog een paard naar buiten.
Bg7 Bc4: De loper kijkt naar f7, vlak bij de koning. | Je loper kijkt naar f7.
d6 O-O: Koning veilig, en je toren staat al op de f-lijn. | Koning veilig. Je toren staat achter je aanvalspion!
Nf6 d3: Dekt e4 en maakt de weg vrij voor de loper op c1. | Bescherm e4 en laat je andere loper eruit.
O-O Qe1: De dame gaat naar h4. | Je dame is op weg naar h4!
a6 f5: De aanval begint. Je loper op c1 doet nu ook mee. | Aanvallen! Nu doet je andere loper ook mee.
b5 Bb3: De loper blijft naar f7 kijken. | Even opzij, maar nog steeds op f7 gericht.
Bb7: Ziet er logisch uit, maar de loper is nu weg van de koningsvleugel. | Die loper kan de koning nu niet meer helpen!
fxg6: Opent de f-lijn voor je toren. | Sla! Nu is de weg vrij voor je toren.
hxg6 Ng5: Valt f7 aan, samen met de loper op b3 en de toren op f1. | Drie stukken kijken nu naar f7: paard, loper en toren!
Ne5 Qh4: De dame doet mee via h4. De druk op f7 en h7 is enorm. | Daar is je dame! Nu heeft zwart een groot probleem.
= Je volgende zetten zijn Pd5 en Lf4. Slaat zwart eerder zelf op f5 (…gxf5), speel dan ook Dh4: dan is het nog ongeveer gelijk. | Super! Paard, loper, toren en dame vallen samen aan.

# e6 | Zwart kiest de beste opstelling | k
> Zwart sluit met ...e6 je loper buiten en speelt daarna ...d5. Dit is de lastigste verdediging. | Zwart doet de deur dicht voor je loper. Blijf rustig!
e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bc4 e6: De sterkste zet: je loper kijkt nu tegen een pion aan. | Zwart zet een muurtje voor je loper.
O-O: Rustig opbouwen. Meteen f5 is hier te wild. | Eerst rokeren. Nog niet aanvallen.
Nge7 d3: Dekt e4 en laat de loper op c1 eruit. | Bescherm e4.
d5: Zwart valt je loper aan. | Zwart jaagt je loper weg.
Bb3: Terug, maar de loper blijft op d5 drukken. | Je loper gaat een stapje terug.
O-O Qe1: Hetzelfde plan: de dame gaat naar de koningsvleugel. | Hetzelfde plan: je dame gaat naar de koning.
= De stelling is ongeveer in evenwicht, met iets prettiger spel voor zwart. Jij hebt wel het duidelijkste aanvalsplan. | Goed zo! Deze is moeilijk. Blijf stukken naar de koning brengen.

# e6vroeg | Zwart speelt snel ...e6 en ...d5 | k
> Zwart pakt meteen het centrum. Nu hoort je loper op b5, niet op c4. | Zwart speelt snel naar het midden. Zet je loper nu op b5!
e4 c5 Nc3 Nc6 f4 e6: Bereidt ...d5 voor. | Zwart wil d5 spelen.
Nf3: Ontwikkelt en laat de keuze voor je loper nog open. | Paard naar buiten. Wacht nog even met je loper.
d5: Zwart neemt ruimte. | Daar komt de pion al.
Bb5: Zet het paard op c6 vast, want daarachter staat de koning. Op c4 zou de loper geslagen worden. | Zet het paard vast! Op c4 zou je loper gepakt worden.
Nge7 exd5: Opent de stelling voor je stukken. | Ruil de pionnen.
Nxd5 O-O: Koning veilig. | Je koning is veilig.
Be7 Ne5: Paard en loper vallen samen c6 aan. | Je paard springt naar voren en valt c6 aan!
= De stelling is gelijk, maar makkelijk te spelen. Je kunt op c6 ruilen en zwart een zwakke pion geven. | Mooi! Je kunt straks op c6 slaan.

# e6d5 | Zwart speelt 2...e6 en 3...d5
> Zwart stelt ...Pc6 uit. Laat hem op e4 slaan, jij pakt terug met het paard.
e4 c5 Nc3 e6 f4: Ook hier werkt f4.
d5: De principiële tegenstoot in het centrum.
Nf3: Laat de spanning staan en ontwikkelt.
dxe4 Nxe4: Het paard staat actief in het centrum.
Nc6 Bb5: Zet het paard op c6 vast.
Bd7 Qe2: Dekt e4 en maakt beide rokades mogelijk.
= Een gelijke stelling met vrij spel. Rokeer kort en speel daarna b3 en Lb2, of d3.

# d6 | Zwart speelt ...d6 en ...Pf6
> Zwart ontwikkelt gewoon en valt e4 aan. Speel de loper naar b5.
e4 c5 Nc3 Nc6 f4 d6: Flexibel, en het houdt e5 tegen.
Nf3: Ontwikkelt en bereidt de rokade voor.
Nf6: Valt e4 aan.
Bb5: Zet het paard op c6 vast en dreigt met e4-e5.
Bd7 O-O: Ontwikkeling gaat voor.
g6 d3: Dekt e4 stevig.
Bg7 a4: Houdt ...a6 gevolgd door ...b5 tegen.
= Ook nu werkt het plan De1-h4 en f5. Ruil op c6 zodra dat je iets oplevert.

# d5 | Zwart geeft een pion | k
> Zwart speelt meteen ...d5 zonder het voor te bereiden. Pak de pion! | Zwart zet zomaar een pion neer. Pak hem!
e4 c5 Nc3 Nc6 f4 d5: Dit is te vroeg: d5 is niet genoeg gedekt. | Oei, die pion is niet goed beschermd.
Nxd5: Slaan met het paard is het best. | Pak de pion met je paard!
e6: Jaagt het paard weg. | Zwart jaagt je paard weg.
Ne3: Het paard staat hier veilig en houdt d5 in de gaten. | Naar e3. Daar staat je paard veilig.
Nf6 d3: Dekt e4. Je hebt gewoon een pion meer. | Bescherm e4. Je hebt een pion meer!
= Ontwikkel rustig en ruil stukken: een pion meer telt vooral in het eindspel. | Lekker! Een pion meer. Speel nu rustig verder.

# d6f4 | Zwart speelt eerst ...d6 | k
> Een andere volgorde, dezelfde aanval. | Zwart begint anders, maar jij valt gewoon aan!
e4 c5 Nc3 d6: Zwart wacht met zijn paard. | Zwart wacht even met zijn paard.
f4: Gewoon je eigen aanval. | Je f-pion gaat naar voren.
Nc6 Nf3 g6 Bc4: Gericht op f7. | Je loper kijkt naar f7.
Bg7 O-O
= Dit is de grote aanval in een andere volgorde: d3, De1, Dh4 en f5. | Dit ken je al! Je dame gaat straks naar h4.

# g6f4 | Zwart speelt eerst ...g6 | k
> Weer kom je bij je bekende aanval uit. | Ook zo kom je bij je eigen aanval.
e4 c5 Nc3 g6: De loper gaat meteen naar g7. | De loper gaat naar g7.
f4: Je eigen plan. Stockfish vindt d4 hier nog iets sterker, maar zo hoef je niets nieuws te leren. | Je f-pion gaat naar voren.
Bg7 Nf3: Houdt d4 en e5 in de gaten. | Je paard naar f3.
Nc6 Bc4 d6 O-O Nf6 d3
= Ga verder met De1 en Dh4, en dan f5. | Goed zo! De dame gaat via e1 naar h4.

# e6d4 | ...e6 en ...d5: zwart duwt door
> Zwart jaagt je paard met ...d4. Je verdubbelt eerst zijn pionnen.
e4 c5 Nc3 e6 f4 Nc6 Nf3 d5 Bb5 d4: Jaagt het paard.
Bxc6+: Eerst ruilen, met schaak. Nu krijgt zwart dubbele pionnen op de c-lijn.
bxc6 Na4: Aan de rand, maar hier valt het paard c5 aan.
= Speel d3, b3 en eventueel La3. De pionnen op c5 en c6 blijven zwak.
`},
{
  id: "koningsgambiet", naam: "King's Gambit", kant: "w", zetten: "1.e4 e5 2.f4",
  kort: ["Romantisch en gevaarlijk: een pion voor het centrum en de open f-lijn. Objectief gelijk, in de praktijk lastig voor zwart.", "Je geeft je f-pion en valt aan over de f-lijn. Heel spannend!"],
  plan: [["Open de f-lijn richting f7.", "Bouw met d4 een breed centrum.", "Speel snel Pf3, zodat ...Dh4+ niet kan."], ["Je geeft een pion voor een snelle aanval.", "Speel altijd snel je paard naar f3.", "Rokeer. Dan staat je toren op de f-lijn!"]],
  lijnen: `
# g5 | Aangenomen: zwart speelt ...g5 | k
> Zwart houdt de pion vast. Je breekt zijn pionnen meteen af. | Zwart wil de pion houden. Jij breekt zijn muur af!
e4: Pakt het centrum. | Begin in het midden.
e5 f4: Het King's Gambit: je valt e5 aan. | Hier is het gambiet! Je geeft je f-pion.
exf4 Nf3: Voorkomt ...Dh4+ en ontwikkelt. | Belangrijk! Nu kan de dame geen schaak geven op h4.
g5: Dekt de pion op f4. | Zwart beschermt zijn pion.
h4: Meteen ondermijnen. | Val zijn muur aan!
g4 Ne5: Het paard staat actief en kijkt naar f7 en g4. | Je paard springt naar het midden en kijkt naar f7.
--
Nf6 d4: Pakt het centrum en opent de loper van c1.
d6 Nd3: Terug, met aanval op f4.
Nxe4 Bxf4: Pion terug en ontwikkeling.
= Een open stelling met kansen voor beide kanten. Zwarts koningsvleugel is verzwakt. | Goed! De koning van zwart staat open. Val f7 en f4 aan.

# d5 | Modern Defense: ...d5 | k
> Zwart geeft de pion terug voor snelle ontwikkeling. Jij krijgt vlot spel. | Zwart geeft de pion terug. Jij ontwikkelt snel!
e4 e5 f4 exf4 Nf3 d5: De moderne verdediging. | Zwart valt het midden aan.
exd5: Sla de pion. | Pak de pion.
Nf6 Bc4: Dekt d5 en kijkt naar f7. | Je loper beschermt d5 en kijkt naar f7.
Nxd5 O-O: De toren staat meteen op de f-lijn. | Rokeer! Je toren staat meteen op de f-lijn.
Be7 d4: Een breed centrum, en je loper gaat f4 terughalen. | Pak het midden. En je loper valt f4 aan.
O-O Bxd5: Ruilt het sterke paard dat f4 dekte. | Ruil het paard weg dat f4 beschermt.
Qxd5 Bxf4: Pion terug met een vrije stelling. | Je pion is terug!
= Gelijk materiaal en vlotte ontwikkeling. Met Pc3 win je straks tempo op de dame. | Mooi! Speel nu je paard naar c3, dan moet de dame weer weg.

# fischer | Fischer Defense: ...d6
> Fischer beweerde dat dit het King's Gambit weerlegt. Zover is het niet, maar speel nauwkeurig.
e4 e5 f4 exf4 Nf3 d6: Zwart wil ...g5 spelen zonder dat Pe5 kan.
d4: Eerst een groot centrum.
g5: Dekt f4.
h4: Ondermijn de pionnen meteen.
g4 Ng1: Ziet er vreemd uit, maar het paard komt via e2 terug en f4 blijft zwak.
Bh6 Nc3: Ontwikkelen.
c6 Nge2: Valt f4 nog een keer aan.
= Je staat een pion achter en hebt een groot centrum. Haal f4 terug en rokeer lang. Dit is de zwaarste variant voor wit.

# geweigerd | Geweigerd met ...Lc5 | k
> Zwart laat de pion staan en kijkt naar g1. Pak nu niet op e5! | Zwart pakt je pion niet. Pas op, er zit een valletje in!
e4 e5 f4 Bc5: De loper voorkomt je rokade. | De loper kijkt naar g1, zodat je niet kunt rokeren.
? fxe5: Niet doen: 3...Dh4+ 4.g3 Dxe4+ en zwart wint je toren op h1. | Pas op! De dame geeft schaak op h4 en pakt daarna je toren.
Nf3: Ontwikkelt en houdt de dame weg van h4. | Eerst je paard. Nu kan de dame niet naar h4.
d6 Nc3: Rustig verder. | Nog een paard naar buiten.
Nf6 Bc4: De loper op zijn beste diagonaal. | Je loper kijkt weer naar f7.
Nc6 d3: Dekt e4 en opent de andere loper. | Maak je midden sterk.
= Volgend idee: Pa4 om de loper op c5 te ruilen, zodat je kunt rokeren. | Goed zo! Ruil de loper op c5 en dan kun je rokeren.

# falkbeer | Falkbeer Countergambit
> Zwart offert zelf een pion om jouw koning in het midden te vangen.
e4 e5 f4 d5: Zwart draait de rollen om.
exd5: Aannemen.
e4 d3: Val de lastige pion direct aan.
Nf6 dxe4: Ruim hem op.
Nxe4 Nf3: Ontwikkelt en houdt de dame weg van h4.
Bc5 Qe2: Pent het paard en dekt f2.
= Je staat een pion voor. Ruil stukken en breng je koning in veiligheid, soms met de lange rokade.

# pc6slaat | ...Pc6 en zwart pakt de pion | k
> Zwart ontwikkelt eerst en slaat dan. Jij bouwt meteen een groot midden. | Zwart pakt de pion later. Jij pakt het hele midden!
e4 e5 f4 Nc6: Dekt e5. | Zwart beschermt e5.
Nf3: Ontwikkelt en houdt ...Dh4+ tegen. | Houd de dame van h4 weg.
exf4 d4: Een breed centrum, en je loper valt f4 aan. | Pak het midden!
d5 exd5: Sla de pion. | Pak de pion.
Qxd5 Nc3: Ontwikkelt met aanval op de dame. | Je paard valt de dame aan!
Qd8 d5: Jaagt ook het paard weg. | Jaag het paard weg!
Nb8 Bxf4: Pion terug met een vrije stelling. | Je pion is terug.
= Je staat vlot ontwikkeld met een sterk midden. Speel Ld3 en rokeer. | Mooi! Jij hebt meer stukken in het spel.

# pc6d6 | ...Pc6 en ...d6: zwart slaat niet | k
> Zwart houdt e5 vast. Je ontwikkelt snel en rokeert. | Zwart pakt niet. Dan zet jij je stukken klaar.
e4 e5 f4 Nc6 Nf3 d6: Stevig, maar wat passief. | Zwart houdt vast.
Bc4: Gericht op f7. | Je loper kijkt naar f7.
Nf6 d3: Dekt e4. | Bescherm e4.
Be7 O-O: Koning veilig, en de toren staat op de f-lijn. | Rokeer. Je toren kijkt de f-lijn in!
= Sla op e5 of speel f5, en val aan over de f-lijn. | Klaar voor de aanval over de f-lijn!

# d6 | Zwart speelt 2...d6 | k
> Zwart dekt e5 en houdt het rustig. Je ontwikkelt met veel ruimte. | Zwart doet rustig. Jij krijgt veel ruimte.
e4 e5 f4 d6: Dekt e5, maar sluit de loper op f8 op. | Zijn loper zit nu opgesloten.
Nf3: De vaste zet. | Altijd eerst je paard naar f3.
Nf6 Nc3: Dekt e4. | Je paard beschermt e4.
exf4 d4: Eerst het centrum. | Pak het midden.
Be7 Bxf4: Pion terug. | Je pion is terug!
= Een sterk midden en open lijnen. Speel Ld3 en rokeer. | Sterk! Nu nog rokeren.
`},
{
  id: "weens", naam: "Vienna Gambit", kant: "w", zetten: "1.e4 e5 2.Pc3 Pf6 3.f4",
  kort: ["Het King's Gambit, maar dan beter voorbereid: je paard op c3 helpt mee. Slaat zwart op f4, dan jaag je zijn paard weg.", "Een slim gambiet. Pakt zwart je pion? Dan jaag jij zijn paard terug naar huis!"],
  plan: [["Na ...exf4 is e4-e5 heel sterk.", "Na ...d5 ruil je op e5 en ontwikkel je snel.", "Pf3, d4 en rokeren."], ["Pakt zwart f4? Speel e5!", "Haal je stukken snel naar buiten.", "Rokeer, dan doet je toren mee."]],
  lijnen: `
# pakt | Zwart pakt de pion | k
> De fout die je heel vaak ziet. Het zwarte paard moet terug naar huis. | Zwart pakt je pion. Nu jaag jij zijn paard weg!
e4: Pakt het centrum. | Begin in het midden.
e5 Nc3: Dekt e4 vast, en houdt f4 achter de hand. | Je paard beschermt e4.
Nf6 f4: Het Vienna Gambit. | Hier is het gambiet!
exf4: Natuurlijk, maar niet goed. | Zwart pakt je pion.
e5: Het paard heeft geen goed veld. | Vooruit! Het paard moet weg.
Ng8: Terug naar huis. | Het paard gaat helemaal terug naar huis.
Nf3: Voorkomt ...Dh4+ en ontwikkelt. | Je paard naar buiten. Geen schaak op h4!
Nc6 d4: Een prachtig centrum. | Pak het hele midden!
d5 Bxf4: Pion terug met grote voorsprong. | Je pion is terug en jij bent veel verder!
= Je hebt centrum, ontwikkeling en geen pion minder. Beter kan een gambiet niet lopen. | Wauw! Jouw stukken staan buiten en die van zwart nog thuis.

# d5 | De beste verdediging: ...d5 | k
> Zwart slaat terug in het centrum. Je krijgt een gezonde stelling. | De beste zet voor zwart. Maar jij staat ook goed.
e4 e5 Nc3 Nf6 f4 d5: De juiste reactie. | Zwart valt het midden aan.
fxe5: Pak e5. | Pak de pion op e5.
Nxe4 Nf3: Ontwikkelen en ...Dh4+ voorkomen. | Paard naar f3. Zo kan de dame niet naar h4!
Be7 d4: Steunt e5. | Maak je midden sterk.
O-O Bd3: Valt het paard op e4 aan. | Je loper valt het paard aan.
f5: Dekt het paard. | Zwart beschermt zijn paard.
exf6: En passant: opent lijnen. | Sla en passant! Dat mag, want zwart liep net twee vakjes.
Bxf6 O-O: Koning veilig, toren op de f-lijn. | Rokeer. Je toren staat op de f-lijn.
= Gelijk en levendig. Je kunt op e4 ruilen of de druk opvoeren met De1. | Prima! Alles staat klaar om aan te vallen.

# pc6 | Zwart speelt ...Pc6 | k
> Zwart dekt e5 met een paard. Je jaagt beide paarden met tempo weg. | Jij jaagt allebei de paarden weg. Leuk!
e4 e5 Nc3 Nf6 f4 Nc6: Ziet er goed uit, maar kost tijd. | Zwart beschermt e5.
fxe5: Sla. | Pak de pion.
Nxe5 d4: Tempo op het eerste paard. | Jaag het eerste paard weg!
Ng6 e5: Tempo op het tweede paard. | En nu het tweede paard!
Ng8 Nf3: Een droomcentrum en voorsprong. | Jij hebt het hele midden.
= Je hebt een enorm centrum. Ontwikkel met Lc4 en rokeer. | Kijk eens! Jouw pionnen zijn de baas in het midden.

# d6 | Zwart speelt ...d6
> Voorzichtig. Je krijgt ruimte en rustig spel.
e4 e5 Nc3 Nf6 f4 d6: Stevig, maar de loper op f8 zit nu opgesloten.
Nf3: Ontwikkelen met druk op e5.
Nc6 Bb5: Pent het paard en verhoogt de druk op e5.
Bd7 d3: Dekt e4.
Be7 O-O: Koning veilig.
= Je hebt iets meer ruimte. Speel op de f-lijn met fxe5 of f5.

# dg4 | 2...Pc6: dame naar g4 | k
> Zwart speelt ...Pc6 en ...Lc5. De dame valt g7 aan. | Je dame valt g7 aan. Verdedigt zwart fout, dan wint jouw paard!
e4 e5 Nc3 Nc6: Zwart wacht met ...Pf6. | Zwart brengt het andere paard.
Bc4: Nu is de loper naar f7 het best. | Je loper kijkt naar f7.
Bc5 Qg4: Valt g7 aan. | Je dame valt g7 aan!
Qf6: Een veelgemaakte fout. | Zwart beschermt g7 en valt f2 aan. Maar het is fout!
Nd5: Valt de dame en c7 aan. | Je paard valt de dame aan en ook c7!
Qxf2+ Kd1: Je koning staat hier veilig genoeg. | Rustig opzij. Zwart kan je niet veel doen.
Kf8 Nh3: Valt de dame aan. Zwart komt in grote problemen. | Nog een paard erbij, en de dame moet weer weg.
= Je dreigt Pxc7 en Tf1. Je aanval is veel sterker dan de pion. | Zwart zit in de problemen. Let op c7 en f7!

# pc6pf6 | ...Pc6 en ...Pf6 | k
> Zwart ontwikkelt gewoon. Jij dekt e4 en speelt daarna alsnog f4. | Eerst e4 beschermen, dan komt je f-pion.
e4 e5 Nc3 Nc6 Bc4 Nf6: Valt e4 aan. | Zwart kijkt naar e4.
d3: Dekt e4 en opent de loper op c1. | Bescherm e4.
Bc5 f4: Toch weer f4: je valt het midden aan. | Daar komt je f-pion!
d6 Nf3: Ontwikkelt en houdt ...Dh4+ tegen. | Paard naar f3, dan kan de dame niet naar h4.
= Speel Pa4 om de loper op c5 te ruilen. Daarna kun je rokeren. | Goed zo! Met je paard naar a4 val je straks de loper aan.

# lc5 | Zwart speelt 2...Lc5 | k
> De loper houdt f4 even tegen. Je valt e5 aan en opent het midden. | De loper staat in de weg. Dan pak je het anders aan!
e4 e5 Nc3 Bc5: Maakt f4 lastiger. | De loper kijkt naar f2.
Nf3: Valt e5 aan. | Je paard valt e5 aan.
d6 d4: Opent het midden met aanval op de loper. | Pak het midden!
exd4 Nxd4: Je paard staat sterk. | Pak terug met je paard.
Nf6 Bg5: Zet het paard vast. | Zet het paard vast, want zijn dame staat erachter.
= Speel Dd2 en rokeer lang. | Heel goed! Rokeer straks naar de lange kant.

# d6lc4 | Zwart speelt 2...d6 | k
> Zwart speelt voorzichtig. Je zet je loper op c4 en komt daarna met f4. | Eerst je loper, dan je f-pion.
e4 e5 Nc3 d6: Stevig en passief. | Zwart speelt voorzichtig.
Bc4: Gericht op f7. | Je loper kijkt naar f7.
Nf6 d3: Dekt e4. | Bescherm e4.
Be7 f4: Nu is het moment. | Daar komt je f-pion!
O-O Nf3: Ontwikkelt en maakt de rokade mogelijk. | Paard naar buiten. Bijna klaar om te rokeren.
= Rokeer, sla op e5 en gebruik de f-lijn, of ga verder met f5. | Mooi! Rokeer en val aan over de f-lijn.

# lb4 | Zwart speelt 2...Lb4
> Zwart ruilt snel zijn loper voor je paard. Jij krijgt het loperpaar.
e4 e5 Nc3 Bb4: Dreigt je paard te slaan.
Nf3: Valt e5 aan. Laat zwart maar ruilen.
Bxc3 dxc3: Zo slaan opent de weg voor je loper en dame.
d6 Bd3: Dekt e4.
Bg4 h3: Vraagt de loper wat hij wil.
= Met twee lopers wil je een open stelling. Speel De2, Le3 en rokeer.

# c6 | Zwart speelt 2...c6
> Zwart wil ...d5 spelen. Jij bent sneller.
e4 e5 Nc3 c6: Bereidt ...d5 voor, maar kost tijd.
Nf3: Valt e5 aan.
d6 d4: Pakt het centrum.
exd4 Qxd4: De dame staat goed, want ...Pc6 kan niet meer.
Nf6 Bf4: Valt d6 aan.
= Rokeer lang. De pion op d6 blijft zwak.
`},
{
  id: "schots", naam: "Scotch Gambit", kant: "w", zetten: "1.e4 e5 2.Pf3 Pc6 3.d4 exd4 4.Lc4",
  kort: ["Snelle ontwikkeling in plaats van een pion terugslaan. Gezond, agressief en makkelijk te leren.", "Niet terugslaan, maar snel aanvallen! Je loper kijkt meteen naar f7."],
  plan: [["Ontwikkelen gaat voor de pion op d4.", "Met e4-e5 jaag je het paard van f6.", "Let op trucs met Lxf7+ en Dd5+."], ["Laat de pion op d4 even staan.", "Je loper kijkt naar f7.", "Rokeer snel en val aan."]],
  lijnen: `
# hoofd | Hoofdvariant met ...Pf6 | k
> De beste verdediging. Je wint de pion terug en krijgt vrij spel. | De beste zet voor zwart. Jij krijgt je pion rustig terug.
e4: Pakt het centrum. | Begin in het midden.
e5 Nf3: Valt e5 aan. | Je paard valt e5 aan.
Nc6 d4: Opent het centrum. | Maak het midden open!
exd4 Bc4: Het gambiet: ontwikkelen in plaats van terugslaan. | Het gambiet! Niet terugslaan, maar je loper naar buiten.
Nf6 e5: Jaagt het paard. | Jaag het paard weg.
d5: De belangrijke tegenstoot. | Zwart valt je loper aan. Goed gezien!
Bb5: Pent het paard. | Je loper zet het andere paard vast.
Ne4 Nxd4: Pion terug, met druk op c6. | Je pion is terug. En c6 wordt twee keer aangevallen!
--
Bd7 Bxc6: Verzwakt zwarts pionnen.
bxc6 O-O: Koning veilig.
Bc5 f3: Jaagt het paard uit het centrum.
Ng5 Be3: Dekt d4 en houdt je stelling bij elkaar.
= Gelijk spel met een duidelijk plan: f4-f5 op de koningsvleugel. | Netjes! Rokeer nu en val het paard op c6 aan.

# truc | De truc met Lxf7+ | k
> Zwart pakt te veel pionnen. Jij wint een loper terug met schaak. | Zwart is te hebberig. Jij hebt een prachtige truc!
e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5: Zwart dekt d4. | Zwart beschermt zijn pion.
c3: Biedt nog een pion aan. | Je geeft nog een pion.
dxc3: Hebberig. | Zwart pakt hem. Hebberig!
Bxf7+: Het schijnoffer. | Boem! Je loper offert zich op f7.
Kxf7 Qd5+: Schaak, met aanval op de loper op c5. | Schaak! En je dame kijkt ook naar de loper op c5.
Kf8 Qxc5+: Stuk terug, en de koning kan niet meer rokeren. | Je pakt de loper, weer met schaak!
Qe7 Qe3: Houd de dames op het bord: de zwarte koning staat slecht. Op c3 slaat straks je paard. | Houd je dame! De pion op c3 pak je straks met je paard.
= Na Pxc3 is het materiaal gelijk, maar zwart is zijn rokade kwijt. Rokeer en val aan. | Geweldig! Straks pak je c3 en is alles terug. En zwart mag niet meer rokeren!

# lc5 | Zwart speelt ...Lc5 en ...Pf6
> Zwart slaat niet op c3 en ontwikkelt. Je krijgt een breed centrum.
e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3 Nf6: De beste reactie.
e5: Jaagt het paard.
d5 Bb5: Pent het paard op c6.
Ne4 cxd4: Een sterk pionnencentrum.
Bb6 Nc3: Vraagt het paard op e4 wat het wil.
O-O Be3: Dekt d4 stevig.
= Rokeer en ruil op e4 als het uitkomt. Je pion op e5 geeft ruimte op de koningsvleugel.

# lb4 | Zwart geeft schaak op b4 | k
> Zwart pakt pion na pion. Jij krijgt twee lopers die het hele bord bestrijken. | Zwart pakt al je pionnen. Maar jouw lopers worden superlopers!
e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bb4+: Een schaakje dat tijd kost. | Zwart geeft schaak.
c3: Blokkeert met tempo. | Zet je pion ertussen. Je valt ook de loper aan.
dxc3 O-O: Ontwikkeling boven alles. | Rokeer gewoon! Snel zijn is belangrijker.
cxb2 Bxb2: Beide lopers kijken naar de zwarte koning. | Kijk naar je twee lopers! Ze kijken allebei naar de koning.
= Twee pionnen voor een enorme voorsprong. Volg op met Dd5, Db3 of e5. | Twee pionnen minder, maar jij hebt een superaanval op f7 en g7!

# d6 | Zwart speelt ...d6
> Zwart verdedigt voorzichtig. Je pakt de pion terug en houdt meer ruimte.
e4 e5 Nf3 Nc6 d4 exd4 Bc4 d6: Stevig.
Nxd4: Nu mag je de pion gewoon terugpakken.
Nf6 Nc3: Dekt e4.
Be7 O-O: Koning veilig.
O-O h3: Voorkomt ...Lg4 en ...Pg4.
= Je hebt meer ruimte en een vrije ontwikkeling. Speel Te1 en Lf4.

# pion | Zwart dekt e5 met ...d6 | k
> Zwart slaat niet op d4. Dan win je simpel een pion. | Zwart pakt niet op d4. Dan win jij een pion!
e4 e5 Nf3 Nc6 d4 d6: Lijkt veilig. | Zwart beschermt e5.
dxe5: Sla. | Pak de pion.
dxe5 Qxd8+: Ruil de dames met schaak. | Ruil de dames, met schaak!
Nxd8: Nu is het paard weg van c6. | Het paard slaat terug. Wie beschermt e5 nu nog?
Nxe5: Een pion gewonnen. | Niemand! Je wint een pion.
= Na 5...Kxd8 kan zwart niet meer rokeren; ook dan sta je prettig. | Een pion voor. Zo makkelijk kan het zijn!

# h6 | Zwart verliest tijd met ...h6 | k
> Zwart is bang voor Pg5. Jij gebruikt de extra zet om sneller te ontwikkelen. | Zwart speelt een pion aan de rand. Jij bent nu sneller!
e4 e5 Nf3 Nc6 d4 exd4 Bc4 h6: Houdt Pg5 tegen, maar ontwikkelt niets. | Een pionzet aan de rand.
Nxd4: Haal de pion terug. | Pak je pion terug.
Nxd4 Qxd4: De dame staat hier goed en kan niet snel worden weggejaagd. | Je dame staat veilig in het midden.
d6 O-O: Koning veilig. | Rokeer.
Nf6 e5: Opent het midden terwijl de zwarte koning er nog staat. | Val aan! De koning van zwart staat nog in het midden.
= Je bent veel verder ontwikkeld. Zet je torens op d1 en e1. | Super! Jij hebt veel meer stukken in het spel.

# le7 | Zwart speelt ...Le7 | k
> Zwart ontwikkelt voorzichtig. Je haalt je pion terug en staat vrijer. | Zwart doet voorzichtig. Pak rustig je pion terug.
e4 e5 Nf3 Nc6 d4 exd4 Bc4 Be7: Rustig en passief. | Zwart zet zijn loper dichtbij.
Nxd4: Pion terug. | Pak je pion terug.
Nf6 Nc3: Dekt e4. | Bescherm e4.
O-O O-O: Koning veilig. | Rokeer.
d6 h3
= Je hebt meer ruimte. Speel Te1 en Lf4. | Goed! Jij hebt de meeste ruimte.
`},
{
  id: "evans", naam: "Evans Gambit", kant: "w", zetten: "1.e4 e5 2.Pf3 Pc6 3.Lc4 Lc5 4.b4",
  kort: ["Je geeft een pion om met c3 en d4 het centrum te veroveren. Een klassieker vol aanval.", "Je geeft de b-pion weg. Daarna pak jij het hele midden!"],
  plan: [["Na ...Lxb4 komt c3 met tempo en daarna d4.", "Rokeer snel, open lijnen en mik op f7.", "La3 kan de zwarte rokade verhinderen."], ["Pakt zwart b4? Speel c3 en d4!", "Rokeer snel.", "Val f7 aan met je dame en loper."]],
  lijnen: `
# a5 | Hoofdvariant: ...La5 | k
> Zwart neemt de pion en houdt zijn loper op a5. Jij krijgt het centrum en open lijnen. | Zwart pakt de pion. Jij wordt de baas in het midden!
e4: Pakt het centrum. | Begin in het midden.
e5 Nf3: Valt e5 aan. | Je paard valt e5 aan.
Nc6 Bc4: De loper mikt op f7. | Je loper kijkt naar f7.
Bc5 b4: Het Evans Gambit: je geeft een pion voor tijd. | Hier is het gambiet! Je geeft je b-pion.
Bxb4 c3: Wint tempo op de loper en bereidt d4 voor. | Jaag de loper weg!
Ba5 d4: Opent het centrum terwijl zwart nog niet gerokeerd is. | Pak het midden!
exd4 O-O: Ontwikkeling gaat voor de pion. | Rokeer eerst. Snel zijn is belangrijker dan een pion.
Nge7 cxd4: Een vol centrum. | Nu heb jij twee sterke pionnen in het midden.
--
d5 exd5: Opent de e-lijn.
Nxd5 Ba3: Houdt de zwarte koning in het midden.
= De koning van zwart kan niet rokeren. Speel Db3, Te1 en Pbd2 en val aan. | Geweldig! Jij hebt het midden en je koning staat veilig.

# hebberig | Zwart pakt nog meer pionnen | k
> Zwart slaat ook op c3. Je staat pionnen achter, maar al je stukken doen mee. | Zwart is hebberig en pakt alles. Nu gaan jouw stukken aanvallen!
e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O dxc3: Hebberig: zwart loopt ver achter in ontwikkeling. | Zwart pakt nog een pion.
Qb3: Valt f7 twee keer aan. | Je dame en loper kijken samen naar f7!
Qf6: Dekt f7. | Zwart verdedigt met zijn dame.
e5: Jaagt de dame; slaan op e5 kost zwart te veel tijd. | Jaag de dame weg!
Qg6 Nxc3: Neemt een pion terug met ontwikkeling. | Pak een pion terug met je paard.
Nge7 Ba3: Alle stukken doen mee en de loper verlamt e7. | Je loper kijkt dwars door het bord.
= Je hebt sterke druk voor een pion. Tad1 en Tfe1 brengen de laatste stukken in het spel. | Kijk eens hoeveel stukken jij al buiten hebt!

# e7 | Rustig terug: ...Le7
> Zwart geeft de pion vaak terug. Kasparov won hiermee een beroemde partij van Anand.
e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7: Voorzichtig: de loper verdedigt de koning.
d4: Pakt het centrum.
Na5 Be2: Houdt de loper en laat het paard op a5 buiten spel staan.
exd4 Qxd4: Valt g7 aan en beheerst het centrum.
Nf6 e5: Wint ruimte met tempo.
Nc6 Qh4: De dame gaat naar de koningsvleugel.
Nd5 Qg3: Valt g7 aan.
= Zo speelde Kasparov tegen Anand in 1995. Je hebt ruimte en druk op g7 voor een pion.

# c5 | Terug naar c5 | k
> Zwart zet zijn loper terug op c5. Je bouwt een groot centrum. | De loper gaat terug. Jij zet twee pionnen naast elkaar in het midden!
e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4: Weer met tempo op de loper. | Weer val je de loper aan!
exd4 O-O: Eerst rokeren; cxd4 komt daarna. | Rokeer eerst. De pion pak je straks.
d6 cxd4: Een ideaal centrum. | Nu heb jij het mooiste midden.
Bb6 Nc3: Natuurlijke ontwikkeling. | Paard naar buiten.
= Je centrum is een pion waard. Let op ...Lg4 en speel zelf Lb2, La4 of h3. | Goed zo! Jouw pionnen en paarden zijn de baas in het midden.

# geweigerd | Geweigerd: ...Lb6 | k
> Zwart neemt de pion niet. Je wint ruimte op de damevleugel. | Zwart durft de pion niet te pakken. Dan loop jij gewoon door!
e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6: Zwart weigert. | Zwart pakt de pion niet.
a4: Dreigt a5 met loperwinst. | Pas op, zwart: ik wil je loper vangen!
a6 Nc3: Ontwikkelt en kijkt naar d5. | Paard naar buiten.
Nf6 Nd5: Een sterk centraal paard dat op b6 kan ruilen. | Je paard springt naar het midden!
Nxd5 exd5: Jaagt het andere paard. | Sla terug. Nu moet het andere paard weg.
= Je hebt ruimte en tempo. Rokeer en speel daarna d3 en Lb2. | Netjes! Rokeer nu snel.

# d6 | Stevig: ...La5 en ...d6
> De degelijkste verdediging. Je oefent druk uit op f7 en e5.
e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 d6: Houdt e5 vast.
Qb3: Valt f7 aan.
Qd7 dxe5: Opent het centrum.
Bb6 Nbd2: Ontwikkelt rustig. Zwart moet de pion op e5 nog terugwinnen.
= Na ...Pa5 of ...dxe5 houd je actief spel. Rokeer en zet een toren op d1.

# de7 | Zwart pakt alles en speelt ...De7
> Zwart heeft pionnen genoeg, maar bijna niets ontwikkeld. Jij wel.
e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O dxc3 Qb3 Qe7: Dekt f7.
Nxc3: Pion terug, en het paard dreigt naar d5 te gaan.
Bxc3 Qxc3: De dame valt meteen g7 aan.
Nf6 Ba3: Valt de dame aan en houdt de koning in het midden.
d6 e5: Breekt het midden open.
= De zwarte koning zit vast op e8. Zet je torens op d1 en e1.

# paard | Zwart slaat met het paard | k
> Slaat het paard op b4, dan jaag je het weg en speel je je bekende plan. | Zwart pakt met zijn paard. Dat jaag je weg!
e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Nxb4: Slaat met het paard. | Het paard pakt de pion.
c3: Jaagt het paard weg. | Jaag het paard weg.
Nc6 d4 exd4 O-O d6 cxd4 Bb6 Nc3
= Je bent weer in de bekende variant met een groot midden. | Dit ken je al! Het hele midden is van jou.

# c5pakt | Terug naar c5: zwart pakt te veel | k
> Zwart pakt nog een pion. Dan komt er een mooie combinatie. | Zwart wordt te gulzig. Nu komt je truc!
e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4 exd4 O-O dxc3: Te hebberig. | Zwart pakt nog een pion. Fout!
Bxf7+: Offert de loper om de koning naar buiten te halen. | Schaak! Je geeft je loper, maar niet voor lang.
Kxf7 Qd5+: Schaak, en de loper op c5 staat los. | Schaak, en je dame valt ook de loper aan!
Ke8 Qh5+: Lokt eerst nog een pion naar voren. | Nog een keer schaak.
g6 Qxc5: Je hebt het stuk terug en de zwarte koning staat open. | Pak de loper!
= Speel Pxc3 en Lb2 of Lg5. De zwarte koning vindt geen rust. | Geweldig! De koning van zwart staat nu helemaal open.
`},
{
  id: "smithmorra", naam: "Smith-Morra Gambit", kant: "w", zetten: "1.e4 c5 2.d4 cxd4 3.c3",
  kort: ["Een pion tegen de Sicilian, in ruil voor open lijnen en snelle ontwikkeling.", "Speelt zwart c5? Geef een pion en val meteen aan!"],
  plan: [["Paarden naar c3 en f3, loper naar c4, rokeren.", "Dame naar e2 en torens naar d1 en c1.", "Zoek momenten voor e4-e5 of een offer op d5."], ["Alle stukken snel naar buiten.", "Loper naar c4, dame naar e2.", "Je torens gaan naar de open lijnen."]],
  lijnen: `
# hoofd | Hoofdvariant: ...d6 en ...e6 | k
> De opstelling die je bijna altijd wilt hebben. | Zo zet je al je stukken op hun beste plek!
e4: Pakt het centrum. | Begin in het midden.
c5: De Sicilian. | Zwart speelt de Sicilian.
d4: Opent meteen het spel. | Meteen het midden open!
cxd4 c3: Het Smith-Morra Gambit. | Hier is het gambiet!
dxc3 Nxc3: Het paard staat meteen actief. | Je paard komt met een sprong naar buiten.
Nc6 Nf3: Ontwikkelt en houdt ...e5 in de gaten. | Nog een paard naar buiten.
d6 Bc4: Mikt op f7 en e6. | Je loper kijkt naar f7.
e6 O-O: Koning veilig. | Rokeer!
Nf6 Qe2: Maakt d1 vrij voor de toren. | Je dame maakt plaats voor de toren.
Be7 Rd1: De toren kijkt over de d-lijn naar de zwarte dame. | Je toren kijkt naar de dame van zwart!
--
e5 h3: Voorkomt ...Lg4.
O-O Be3: Alle stukken staan goed. Tac1 volgt.
= Je hebt voor de pion open c- en d-lijnen. Speel Tac1 en zoek Pd5 of b4. | Super! Al je stukken doen mee en zwart staat nog krap.

# e5truc | De truc met e4-e5 | k
> Zwart speelt te vroeg ...Pf6. Je opent het centrum en wint de pion terug. | Zwart zet zijn paard te snel op f6. Dat ga je straffen!
e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6: Natuurlijk, maar te vroeg. | Lijkt goed, maar het is een fout.
e5: Een sterke doorbraak. | Boem! Loop door.
dxe5 Qxd8+: Ruil met schaak. | Ruil de dames, met schaak!
Nxd8 Nb5: Dreigt een vork op c7. | Je paard dreigt naar c7 te springen: koning en toren tegelijk!
Rb8 Nxe5: Pion terug met druk op f7. | Pak de pion terug. Nu dreigt er van alles.
= Zwart staat passief en f7 is zwak. Slaat zwart met de koning terug op d8, dan is Pg5 heel sterk. | Jouw paarden zijn overal. Zwart heeft het heel moeilijk!

# siberisch | Siberian Trap: trap er niet in
> Zwart zet een beroemde val met ...Dc7 en ...Pg4. Met Pb5 ben je hem voor.
e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6: Het begin van de val.
Bc4: De vaste plek.
Qc7: Dit is de opstelling van de val.
O-O: Koning veilig.
Nf6: Zwart hoopt op 8.De2 Pg4 9.h3? Pd4! en je verliest de dame.
? Qe2: Hier wacht zwart op: na 8...Pg4 mag je geen h3 spelen, want 9...Pd4! wint de dame. Pb5 is beter.
Nb5: Jaagt de dame voordat de val werkt.
Qb8 e5: Opent de stelling nu de zwarte dame slecht staat.
Nxe5 Nxe5: Ruil de verdedigers.
Qxe5 Re1: De toren wint tijd op de dame.
= Je staat twee pionnen achter, maar de zwarte koning zit in het midden. Speel Lf4, Dd4 of Tc1 en val aan.

# d3 | Zwart geeft de pion terug: ...d3 | k
> Zwart wil geen aanval. Je krijgt gratis ruimte. | Zwart is bang en geeft de pion terug.
e4 c5 d4 cxd4 c3 d3: Zwart weigert het gambiet. | Zwart loopt door.
Bxd3: Neem hem met ontwikkeling. | Pak hem met je loper.
Nc6 c4: Houdt ...d5 tegen en neemt ruimte. | Nu kan zwart niet makkelijk naar d5.
d6 Nc3: Greep op d5. | Paard naar buiten.
Nf6 Nf3: Klaar om te rokeren. | Nog een paard. Nu kun je rokeren.
= Je staat ruimer zonder iets te hebben geofferd. Rokeer, h3 en Le3. | Mooi! Jij hebt veel meer ruimte.

# f6 | Geweigerd met ...Pf6 | k
> Zwart valt e4 aan, net als in de Alapin. | Zwart valt je pion aan. Loop door!
e4 c5 d4 cxd4 c3 Nf6: Valt e4 aan. | Het paard valt e4 aan.
e5: Jaagt het paard. | Jaag het paard weg!
Nd5 Nf3: Ontwikkel; d4 loopt niet weg. | Paard naar buiten. De pion op d4 pak je later.
Nc6 Bc4: Met tempo op het paard. | Je loper valt het paard aan.
Nb6 Bb3: Houdt de loper op de lange diagonaal. | Rustig achteruit, maar nog steeds naar f7 kijken.
d5 exd6: En passant, anders staat zwart te stevig. | En passant! Sla schuin langs.
Qxd6 O-O: Koning veilig; cxd4 of Pa3 volgt. | Rokeer. Je bent klaar.
= Je krijgt de pion op d4 terug of een vlotte ontwikkeling met Pa3-b5. | Goed gedaan! Nu val je de dame aan met je paarden.

# d5 | Geweigerd met ...d5
> De degelijkste weigering. Je krijgt een geïsoleerde pion en vrij spel.
e4 c5 d4 cxd4 c3 d5: Slaat terug in het centrum.
exd5: Sla.
Qxd5 cxd4: Een sterke centrumpion.
Nc6 Nf3: Dekt d4.
e5 Nc3: Met tempo op de dame.
Bb4 Bd2: Heft de penning op.
Bxc3 Bxc3: Het loperpaar.
e4 Ne5: Een sterk paard in het centrum.
= Je hebt het loperpaar. Rokeer en ruil het paard op c6 als dat zwarts pionnen verzwakt.

# pc6 | Zwart slaat niet: ...Pc6 | k
> Zwart weigert het gambiet. Je krijgt je pion terug en een mooi midden. | Zwart pakt niet. Dan pak jij je pion terug!
e4 c5 d4 cxd4 c3 Nc6: Ontwikkelt en laat de pion staan. | Zwart pakt de pion niet.
cxd4: Een breed centrum. | Pak terug. Twee pionnen in het midden!
d5 exd5: Haalt de dame naar buiten. | Pak de pion. De dame moet terugpakken.
Qxd5 Nf3 e5 Nc3 Bb4 Bd2
= Dit is de variant met ...d5. Je wint tijd door de dame aan te vallen. | Dit ken je al! Val straks de dame aan.

# d6pf6 | ...d6 en ...Pf6 | k
> Ontwikkelt zwart gedachteloos, dan komt de truc met e5. | Let op, hier zit weer je truc met e5!
e4 c5 d4 cxd4 c3 dxc3 Nxc3 d6: Stevig. | Zwart houdt e5 in de gaten.
Nf3: Ontwikkelt. | Je paard naar buiten.
Nf6 Bc4: Gericht op f7. | Je loper kijkt naar f7.
Nc6: Natuurlijk, maar te vroeg. | Dit is de fout!
e5 dxe5 Qxd8+ Nxd8 Nb5
= Je dreigt Pc7+. Zo win je minstens je pion terug. | Je paard dreigt een vork op c7!

# e6lb4 | ...e6 en ...Lb4
> Zwart ontwikkelt snel. Je rokeert en gebruikt de open lijnen.
e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6: Dekt d5.
Nf3: Ontwikkelt.
Nc6 Bc4 Bb4: Zet je paard onder druk.
O-O: Koning veilig. Ruilen op c3 geeft jou de zwarte velden.
Nge7 Bf4: Neemt d6 onder controle.
= Er komt een loper of paard op d6. Zet je torens op c1 en d1.

# e5 | Zwart speelt ...e5 | k
> Zwart maakt een gat op d5 en f7 wordt kwetsbaar. Jij valt snel aan. | De pion op f7 staat zwak. Val hem aan!
e4 c5 d4 cxd4 c3 dxc3 Nxc3 e5: Geeft het veld d5 weg. | Zwart maakt een gat op d5.
Nf3: Valt e5 aan. | Je paard valt e5 aan.
Nc6 Bc4: Gericht op f7. | Je loper kijkt naar f7.
Nf6 Ng5: Dubbele aanval op f7. | Twee aanvallers op f7!
d5 exd5: Valt het paard op c6 aan. | Pak de pion en val het paard aan.
= Zwart heeft het lastig: f7 is zwak en het midden ligt open. | Sterk! Zwart weet niet wat hij eerst moet redden.

# c3e5 | Geweigerd met ...e5
> Zwart houdt d4 vast. Je wint de pion terug en ontwikkelt.
e4 c5 d4 cxd4 c3 e5: Dekt d4.
Nf3: Valt e5 en d4 aan.
Nc6 cxd4: Sla nu terug.
exd4 Nxd4: Je paard staat goed in het midden.
Bc5 Be3: Dekt het paard en ruilt graag lopers.
= Zwart houdt een achtergebleven d-pion over. Speel Pc3 en Pb3 of Pf5.
`},
{
  id: "danish", naam: "Danish Gambit", kant: "w", zetten: "1.e4 e5 2.d4 exd4 3.c3",
  kort: ["Tot twee pionnen voor razendsnelle ontwikkeling. Heel gevaarlijk, maar zwart kan de spanning breken met ...d5.", "Je geeft wel twee pionnen weg! Maar je lopers worden superlopers."],
  plan: [["Lopers naar c4 en b2, gericht op f7 en g7.", "Ontwikkel elke zet en rokeer.", "Speelt zwart ...d5, dan win je pionnen terug."], ["Zet je lopers op c4 en b2.", "Haal elke zet een nieuw stuk naar buiten.", "Val f7 en g7 aan."]],
  lijnen: `
# d5 | Schlechter Defense: ...d5 | k
> De beste verdediging. Zwart geeft alles terug en de dames gaan van het bord. | Zwart geeft pionnen terug. Let goed op, er zit een truc in!
e4: Pakt het centrum. | Begin in het midden.
e5 d4: Opent meteen het centrum. | Maak het midden open!
exd4 c3: Het Danish Gambit. | Hier is het gambiet!
dxc3 Bc4: Nog een pion voor tijd. | Geef nog een pion. Je loper kijkt naar f7.
cxb2 Bxb2: Twee lopers op open diagonalen. | Kijk eens wat een lopers!
d5: De beste verdediging. | Zwart geeft een pion terug.
Bxd5: Sla met de loper. | Pak hem met je loper.
Nf6 Bxf7+: Een tijdelijk offer om de dame te bereiken. | Boem! Schaak op f7.
Kxf7 Qxd8: De dame is van jou... | Je pakt de dame!
Bb4+: ...maar zwart wint haar terug met aftrekschaak. | Oei, schaak! En de toren kijkt nu naar jouw dame.
Qd2: Geef de dame op de beste manier terug. | Zet je dame ertussen.
Bxd2+ Nxd2: Materiaal weer gelijk. | Sla terug. Alles is weer gelijk.
= Gelijk eindspel: jij hebt een meerderheid op de koningsvleugel. Speel Pgf3 en rokeer kort. | Goed gerekend! Het staat gelijk en jouw stukken staan mooi.

# val | Zwart jaagt op g2 | k
> Een verleidelijke damezet die meteen verliest. | Zwart wil snel iets pakken met zijn dame. Dat gaat mis!
e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Qg5: Valt g2 aan. | De dame valt g2 aan.
Nf3: Ontwikkelt met tempo. | Geef niets om g2. Jaag de dame!
Qxg2 Rg1: De dame komt in de problemen. | Je toren valt de dame aan.
Qh3 Bxf7+: De klap: na 8...Kxf7 9.Pg5+ is de dame weg. | Boem! Pakt de koning je loper, dan springt je paard met schaak naar g5 en is de dame weg!
= Zwart verliest de dame of blijft met een open koning zitten. | Prachtig! De dame van zwart was veel te hebberig.

# d6 | Zwart speelt ...d6 | k
> Zwart houdt beide pionnen en ontwikkelt rustig. Zet f7 onder druk. | Zwart houdt zijn pionnen. Jij valt f7 aan!
e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d6: Stevig. | Zwart maakt een muurtje.
Nf3: Ontwikkelen. | Paard naar buiten.
Nc6 O-O: Koning veilig, toren in het spel. | Rokeer!
Be6 Bxe6: Zwart moet met de f-pion terugslaan. | Ruil de lopers.
fxe6 Qb3: Valt e6 en b7 tegelijk aan. | Een dubbele aanval: e6 en b7!
= Je krijgt minstens een pion terug en zwart kan moeilijk rokeren. | Knap! Je dame valt twee pionnen tegelijk aan.

# weigerd5 | Geweigerd met ...d5 | k
> Zwart slaat niet op c3 maar speelt ...d5. Je krijgt een gezonde stelling. | Zwart pakt de tweede pion niet.
e4 e5 d4 exd4 c3 d5: De nuchtere reactie. | Zwart valt e4 aan.
exd5: Sla. | Pak de pion.
Qxd5 cxd4: Pion terug en een sterk centrum. | Je pion is terug, midden in het midden.
Nc6 Nf3: Dekt d4. | Je paard beschermt d4.
Bg4 Be2: Heft de penning op. | Je loper gaat ertussen.
Bb4+ Nc3: Blokkeert en valt de dame aan. | Zet je paard ertussen. Je valt meteen de dame aan!
= Je hebt een geïsoleerde pion en actieve stukken. Rokeer zodra het kan. | Mooi zo. Rokeer nu snel.

# f6 | Zwart speelt ...Pf6 | k
> Zwart valt e4 aan. Jaag het paard. | Zwart valt je pion aan. Loop door!
e4 e5 d4 exd4 c3 Nf6: Valt e4 aan. | Het paard valt e4 aan.
e5: Jaagt het paard. | Jaag het weg!
Nd5 Qxd4: Pion terug, met aanval op d5. | Pak de pion en val het paard aan!
Nb6 Nf3: Ontwikkelt en dekt e5. | Paard naar buiten.
Nc6 Qe4: Een veilig en actief veld. | Je dame gaat naar een veilig plekje.
= Je hebt ruimte en geen pion minder. Speel Ld3 en rokeer. | Top! Jij hebt meer ruimte.

# niet | Zwart slaat niet: 2...d6 | k
> Zwart dekt e5. Je ruilt de dames en zwart mag niet meer rokeren. | Zwart pakt niet op d4. Dan ruil jij de dames!
e4 e5 d4 d6: Dekt e5. | Zwart beschermt zijn pion.
dxe5: Sla. | Pak de pion.
dxe5 Qxd8+: Ruil met schaak. | Ruil de dames, met schaak!
Kxd8 Nf3: Valt e5 aan. | Je paard valt e5 aan.
Bd6 Nc3: Ontwikkelt rustig. | Nog een paard naar buiten.
= De zwarte koning staat in het midden. Speel Le3 en rokeer lang: dan staat je toren meteen op de d-lijn. | Goed! Zwart mag niet meer rokeren en jij wel.

# pc6terug | Zwart pakt c3 en ontwikkelt | k
> Zwart pakt één pion en ontwikkelt dan. Je slaat terug met je paard. | Zwart pakt maar één pion. Pak terug met je paard!
e4 e5 d4 exd4 c3 dxc3 Bc4 Nc6: Ontwikkelt in plaats van b2 te pakken. | Zwart ontwikkelt een paard.
Nxc3: Pion terug en een paard in het spel. | Pak terug met je paard.
Bb4 Nf3: Ontwikkelt en maakt de rokade mogelijk. | Je andere paard erbij.
Nf6 O-O: Koning veilig. | Rokeer.
= Voor één pion ben je sneller ontwikkeld. Denk aan e5 of Lg5. | Je stukken staan klaar voor de aanval!

# d6pakt | Zwart pakt c3 en speelt ...d6 | k
> Zwart houdt e5 tegen. Je slaat terug en valt f7 aan. | Zwart houdt je tegen. Jij valt f7 aan!
e4 e5 d4 exd4 c3 dxc3 Bc4 d6: Stopt e5. | Zwart stopt je e-pion.
Nxc3: Pion terug met ontwikkeling. | Pak terug met je paard.
Nf6 Qb3: Dame en loper vallen samen f7 aan. | Dame en loper kijken samen naar f7!
Qd7 Nf3: Ontwikkelt. De zwarte dame staat nu haar eigen loper in de weg. | Je andere paard erbij.
Nc6 O-O: Koning veilig. | Rokeer.
= Speel Lf4 en Tad1. Zwart heeft een pion meer, maar weinig ruimte. | Goed! Jij hebt meer ruimte.

# c3pc6 | Zwart slaat niet: 3...Pc6 | k
> Zwart laat c3 staan. Je krijgt je pion gewoon terug. | Zwart pakt niet. Pak je pion terug!
e4 e5 d4 exd4 c3 Nc6: Ontwikkelt. | Zwart ontwikkelt een paard.
cxd4: Een breed centrum. | Twee pionnen in het midden!
d5 exd5: Haalt de dame naar buiten. | Pak de pion. De dame moet terugpakken.
Qxd5 Nf3 Bg4 Be2 Bb4+ Nc3
= Dit is de variant met ...d5. De dame op d5 wordt een doelwit. | Dit ken je al! Val de dame aan.

# pc6 | 2...Pc6: zwart dekt e5
> Zwart slaat niet, maar zijn paard kan worden weggejaagd.
e4 e5 d4 Nc6: Dekt e5.
d5: Jaagt het paard en pakt ruimte.
Nce7 Nf3: Valt e5 aan.
Ng6 h4: Jaagt het paard verder.
h5 Bg5: Ontwikkelt met aanval op de dame.
= Je hebt veel ruimte. Speel Pc3, Le2 en Dd2.
`},
{
  id: "portugees", naam: "Portuguese Gambit", kant: "b", zetten: "1.e4 d5 2.exd5 Pf6 3.d4 Lg4",
  kort: ["Scherp antwoord op 1.e4 vanuit het Scandinavisch. Objectief riskant, maar in de praktijk erg lastig voor wit.", "Een verrassing tegen e4! Je geeft een pion en valt snel aan."],
  plan: [["Tempo boven materiaal: ontwikkel met dreigingen.", "Druk op d4, vaak met de lange rokade.", "Speelt wit hebberig, open dan de e-lijn."], ["Haal je stukken supersnel naar buiten.", "Rokeer vaak naar de lange kant.", "Val de witte koning aan als hij in het midden staat."]],
  lijnen: `
# pf3 | Wit speelt Pf3 | k
> De meest natuurlijke reactie van wit. Je wint de pion terug met snelle ontwikkeling. | Wit zet zijn paard ertussen. Jij pakt je pion terug.
e4 d5: Scandinavisch: je valt e4 meteen aan. | Val de pion meteen aan!
exd5 Nf6: Je slaat niet meteen terug, maar ontwikkelt eerst. | Nog niet terugslaan. Eerst je paard naar buiten!
d4: Wit bouwt aan het centrum. | Wit pakt het midden.
Bg4: Het Portuguese Gambit: je valt de dame aan. | Dit is het Portuguese Gambit! Je loper valt de dame aan.
Nf3 Qxd5: Pion terug, met een actieve dame. | Je hebt je pion terug en je dame staat in het midden.
Be2 Nc6: Druk op d4 en klaar voor de lange rokade. | Je paard valt d4 aan.
c4 Qf5: De dame blijft actief. | Je dame wordt aangevallen en gaat naar een goed veld.
Be3 e5: Je opent het centrum voordat wit klaar is. | Vooruit! Maak het midden open.
d5: Wit loopt langs je pion en valt je paard aan. | Wit valt je paard aan.
Nb4: Het paard ontwijkt met een dreiging: ...Pc2+ wint materiaal. | Spring! Je dreigt schaak op c2, en dan valt je paard ook de toren aan.
--
Na3: Dekt c2, maar het paard staat hier aan de rand.
Be7: Rustig ontwikkelen. Je kunt kort rokeren, of lang als dat veilig is.
= Gelijkwaardig en levendig. Rokeer snel en houd de witte pion op d5 in de gaten. | Knap! Wit moet nu verdedigen, en al je stukken staan actief.

# f3 | Wit jaagt met f3 en c4 | k
> Wit wil de pion houden. Jij geeft hem voor een razendsnelle aanval. | Wit wil de pion houden. Jij gaat voor de aanval!
e4 d5 exd5 Nf6 d4 Bg4 f3: Jaagt de loper weg, maar verzwakt de koningsstelling. | Wit jaagt je loper weg. Maar zijn koning staat nu wat open!
Bf5: De loper staat hier actief en kijkt naar c2. | Je loper gaat naar f5. Daar staat hij goed.
c4: Wit houdt de pion vast. | Wit wil de pion houden.
e6: Het echte gambiet: je opent lijnen. | Geef de pion! Je wilt open lijnen naar de koning.
dxe6 Nc6: Ontwikkelen in plaats van terugslaan. Je valt d4 aan. | Niet terugslaan, maar ontwikkelen. Snelheid is alles!
Be3: Wit dekt d4. | Wit verdedigt zijn pion.
Nb4: Dreigt ...Pc2+ met aanval op koning en toren. | Je paard dreigt schaak op c2. Dan valt het de koning en de toren tegelijk aan!
--
Na3: Dekt c2.
Qe7: Maakt de lange rokade mogelijk en houdt e6 onder druk.
= Je staat een of twee pionnen achter, maar de witte koning staat nog in het midden. Je moet wel blijven aanvallen. | Je staat pionnen achter, maar jouw stukken komen veel sneller. Blijf aanvallen!

# lb5 | Met schaak op b5
> De meest kritische test: wit geeft eerst schaak en houdt daarna de pluspion.
e4 d5 exd5 Nf6 d4 Bg4 f3 Bf5 Bb5+: Een vervelend tussenschaak.
Nbd7: Ontwikkelt met tempo.
c4: Wit verdedigt d5.
e6: Openbreken, nu wit achterloopt met ontwikkelen.
dxe6 Bxe6: Je ontwikkelt mee en dreigt op c4.
d5: Wint ruimte en jaagt de loper.
Bf5: Houdt de loper op de mooie diagonaal.
Nc3 Bb4: Pent het paard.
Ne2 O-O: Je koning is veilig, die van wit nog niet.
= Je staat een pion achter en hebt ontwikkeling als compensatie. Speel op ...a6, ...b5 en ...Te8. Dit is de zwaarste variant voor zwart.

# le2 | Wit ruilt lopers | k
> Een rustige keuze van wit. Jij krijgt een makkelijke, gelijke stelling. | Wit ruilt de lopers. Dan krijg jij een prettige stelling.
e4 d5 exd5 Nf6 d4 Bg4 Be2: Rustig, maar zonder ambitie. | Wit zet zijn loper ertussen.
Bxe2: Ruilen, want de dame moet dan slaan. | Ruil de lopers.
Qxe2 Qxd5: Pion terug en je valt g2 aan. | Pion terug! En je dame valt ook nog g2 aan.
Nf3 e6: Stevig, en de koningsloper kan eruit. | Maak ruimte voor je andere loper.
O-O Nc6: Druk op d4. | Je paard valt d4 aan.
Rd1: Dekt d4. Op 8.c4 kun je op d4 slaan. | Wit verdedigt d4 met zijn toren.
O-O-O: Je toren staat meteen op de d-lijn. | Rokeer lang. Je toren doet meteen mee.
c4 Qf5: De dame houdt een actief veld. | Je dame gaat naar een veilig en actief veld.
= Ongeveer gelijk en strijdbaar. Je doelwit is de pion op d4. | Prima stelling! Val samen de pion op d4 aan.

# c4ijs | Icelandic Gambit: 3.c4 | k
> Wit dekt de pion met c4. Jij gooit het centrum open met ...e6. | Wit verdedigt zijn pion. Jij maakt alles open!
e4 d5 exd5 Nf6 c4: Wit houdt de pion vast. | Wit verdedigt de pion.
e6: Het Icelandic Gambit: ontwikkeling voor een pion. | Geef een pion en open de lijnen!
dxe6 Bxe6: Je stukken komen er snel uit. | Je loper staat meteen klaar.
d4 Bb4+: Ontwikkelen met schaak. | Schaak! En weer een stuk naar buiten.
Bd2 Qe7: Dreigt een aftrekschaak op de e-lijn. | Je dame kijkt achter de loper naar de witte koning. Spannend!
--
Bxb4 Qxb4+: Weer met tempo, en b2 staat onder druk.
Qd2 Nc6: Snel ontwikkeld, met druk op d4 en b2.
= Je hebt snel spel voor de pion, met de lange rokade in het verschiet. | Al je stukken komen snel in het spel. De witte koning staat nog in het midden!

# lb5vroeg | Wit geeft meteen schaak: 3.Lb5+
> Wit vermijdt het gambiet. Je wint de pion rustig terug.
e4 d5 exd5 Nf6 Bb5+: Wit vermijdt 3.d4 Lg4.
Bd7: Biedt loperruil aan.
Bc4: Houdt d5 vast.
Bg4: Valt de dame aan en lokt f3 uit.
f3 Bf5: De loper staat goed en f3 verzwakt wit.
Nc3 Nbd7: Het paard gaat naar b6 om d5 terug te winnen.
Nge2 Nb6: Valt c4 en d5 aan.
Bb3 Nbxd5: De pion is terug.
= Gelijk spel met een vrije ontwikkeling. Speel ...e6 en rokeer.

# pc3 | Wit speelt 3.Pc3 | k
> De meest gespeelde zet op dit niveau. Wit ruilt de paarden, en jouw dame komt sterk in het midden. | Dit komt heel vaak voor! Wit ruilt de paarden en jouw dame komt in het midden.
e4 d5 exd5 Nf6 Nc3: Wit dekt d5 met zijn paard. | Wit verdedigt zijn pion met een paard.
Nxd5: Meteen terugslaan: je hebt je pion terug. | Sla terug. Je hebt je pion weer!
Nxd5 Qxd5: Je dame staat goed, want geen wit paard kan haar nog vanaf c3 aanvallen. | Je dame staat in het midden, en wit heeft geen paard meer op c3 om haar weg te jagen.
Nf3 Nc6: Ontwikkelt en kijkt naar d4. | Je paard komt naar buiten en kijkt naar d4.
d4 Bg4: Dezelfde opstelling als in het Portuguese Gambit: druk op d4 via het paard op f3. | Je loper zet het paard vast. Dat paard beschermt d4!
Be2 O-O-O: Lang rokeren. Dame, paard en toren kijken nu naar d4. | Rokeer lang! Je toren kijkt meteen naar d4.
c3: Wit dekt d4 nog een keer. | Wit verdedigt d4.
e5: Openbreken, nu de witte koning nog in het midden staat. | Vooruit! Maak het midden open.
--
O-O exd4: Je opent de d-lijn, waar jouw toren al staat.
cxd4 Bd6: Alle stukken doen mee, en d4 is een blijvend doelwit.
= Je staat minstens gelijk. De geïsoleerde pion op d4 is je doelwit, en je stukken kijken naar de witte koning. | Super! Al je stukken doen mee en wit moet op d4 blijven passen.

# pc3rok | 3.Pc3: wit rokeert te vroeg | k
> Wit rokeert en vergeet d4. Dat kost een pion, met een mooie serie ruilen. | Wit rokeert, maar vergeet zijn pion op d4. Pak hem!
e4 d5 exd5 Nf6 Nc3 Nxd5 Nxd5 Qxd5 Nf3 Nc6 d4 Bg4 Be2 O-O-O O-O: Ziet er veilig uit, maar d4 is nu te weinig gedekt. | Wit rokeert. Maar wie past er op d4?
Nxd4: Dit kan, want op 9.Pxd4 sla je eerst de loper op e2. | Pak de pion! Slaat wit terug, dan heb jij ook iets te slaan.
Nxd4 Bxe2: Eerst deze tussenruil. Wit moet terugslaan. | Eerst de loper slaan. Dat is slim!
Qxe2 Qxd4: Nu pas het paard. Je staat een pion voor. | En nu het paard. Je hebt een pion meer!
= Je hebt een gezonde pion meer. Wit is iets sneller met ontwikkelen, dus breng snel je laatste stukken in het spel. | Een pion meer! Haal nu rustig je laatste stukken naar buiten.

# pc3lc4 | 3.Pc3 met Lc4
> Wit ruilt niet, maar valt je paard aan met zijn loper. Jij jaagt die loper straks weg.
e4 d5 exd5 Nf6 Nc3 Nxd5 Bc4: Wit valt je paard nog een keer aan.
Nb6: Het paard gaat weg en valt meteen de loper aan.
Bb3 Nc6: Ontwikkelt. Met ...Pa5 kun je de loper straks ruilen.
Nf3 Bf5: De loper naar buiten voordat ...e6 hem opsluit.
O-O e6: Stevig, en de koningsloper kan eruit.
d4 Be7: Bijna klaar om te rokeren.
= Ongeveer gelijk. Ruil de sterke loper op b3 met ...Pa5 en rokeer daarna.

# pf3d4 | 3.Pf3 en daarna d4 | k
> Wit laat de pion gaan en bouwt aan het midden. Jij zet je loper weer op g4. | Wit laat zijn pion gaan. Jij zet je loper weer op g4!
e4 d5 exd5 Nf6 Nf3: Wit ontwikkelt en geeft de pion terug. | Wit haalt eerst een paard naar buiten.
Nxd5: Pion terug. | Pak je pion terug.
d4 Bg4: Je bekende plek: de loper zet het paard vast. | Daar is je loper weer! Hij zet het paard vast.
Be2 e6: Stevig, en de loper op g4 staat al buiten. | Nu pas e6. Je loper is al buiten.
O-O Be7: Klaar om te rokeren. | Maak plaats om te rokeren.
c4: Jaagt je paard weg. | Wit jaagt je paard weg.
Nb6: Vanaf hier kijkt het paard naar c4 en d5. | Je paard gaat naar b6 en kijkt naar c4.
Nc3 O-O: Je koning staat veilig. | Rokeer. Je koning is veilig!
= Wit heeft meer ruimte, maar geen zwakke koning om aan te vallen. Zet druk op c4 en d4 met ...Pc6 en ...Lf6. | Goed gedaan! Straks komt je andere paard naar c6 en val je d4 aan.

# pf3lc4 | 3.Pf3 en daarna Lc4 | k
> Wit richt zijn loper op je paard. Je speelt hetzelfde als na 3.Pc3: eerst het paard naar b6. | Wit valt je paard aan met zijn loper. Spring naar b6, dan val jij de loper aan!
e4 d5 exd5 Nf6 Nf3 Nxd5 Bc4: Wit valt je paard aan. | De loper valt je paard aan.
Nb6: Weg, en meteen de loper aanvallen. | Spring weg en val de loper aan!
Bb3 Nc6: Ontwikkelt, met ...Pa5 in gedachten. | Je tweede paard komt erbij.
O-O Bf5: De loper naar buiten voordat je ...e6 speelt. | Eerst je loper naar buiten!
d4 e6: Stevig en flexibel. | Nu pas e6.
c3 Be7: Klaar om te rokeren. | Maak plaats om te rokeren.
= Een stevige stelling. Wit staat iets prettiger, maar jij hebt geen zwaktes. Rokeer en ruil de loper op b3 met ...Pa5. | Prima! Rokeer nu snel.

# e5c5 | Wit slaat niet: 2.e5 c5 | k
> Wit schuift door. Je valt meteen d4 aan en haalt je loper naar buiten voordat je ...e6 speelt. | Wit slaat niet, maar loopt door. Val meteen het midden aan!
e4 d5 e5: Wit schuift door in plaats van te slaan. | Wit loopt langs je pion.
c5: Pakt ruimte en houdt d4 in de gaten. | Neem ruimte en kijk naar d4.
d4 Nc6: Meteen druk op d4. | Je paard valt d4 aan.
c3 Bf5: Eerst de loper naar buiten, dan pas ...e6. | Eerst je loper naar buiten! Anders zit hij straks opgesloten.
Nf3 e6: Stevig, en de loper staat al buiten. | Nu pas e6. Je loper is al vrij.
Bb5: Zet je paard vast. | Wit zet je paard vast.
Qb6: Valt de loper aan en drukt op d4 en b2. | Je dame valt de loper aan, en kijkt ook naar d4 en b2.
Bxc6+ Qxc6: Je hebt twee lopers tegen loper en paard. | Sla terug met je dame.
= Een goede versie van het Frans: jouw loper op f5 staat vrij en je hebt het loperpaar. | Heel sterk! Jouw lopers staan allebei klaar voor actie.

# e5pf3 | 2.e5 c5 en daarna Pf3 | k
> Wit ontwikkelt rustig. Jij valt de verdediger van e5 aan. | De pion op e5 heeft een vriend nodig: het paard op f3. Dat ga jij aanvallen!
e4 d5 e5 c5 Nf3: Dekt e5. | Het paard beschermt e5.
Bg4: Zet het paard vast. Zonder dat paard valt e5. | Je loper zet het paard vast.
Be2: Haalt de penning weg. | Wit zet zijn loper ertussen.
Nc6: Tweede aanvaller op e5. | Nog een aanvaller op e5!
O-O: Vergeet e5. | Wit rokeert, maar let niet op e5.
Bxf3: Haal de verdediger weg. | Sla het paard weg dat e5 beschermt.
Bxf3 Nxe5: En de pion is gewonnen. | Pak de pion!
= Je hebt een pion meer en een sterk midden. Speel ...e6 en ontwikkel rustig verder. | Een pion gewonnen! Haal nu de rest van je stukken naar buiten.

# pc3vroeg | Wit speelt 2.Pc3 | k
> Wit slaat niet en dekt e4. Jij jaagt het paard weg en pakt het midden. | Wit pakt niet. Jaag het paard weg!
e4 d5 Nc3: Dekt e4 met het paard. | Het paard beschermt e4.
d4: Jaagt het paard en pakt ruimte. | Loop door en val het paard aan!
Nce2 e5: Een breed centrum. | Zet er nog een pion naast.
Ng3 Be6: Neemt c4 af van de witte loper. | Je loper houdt c4 in de gaten.
Nf3 Nc6: Dekt e5. | Je paard beschermt e5.
= Je hebt meer ruimte. Speel ...f6, ...Dd7 en rokeer lang. | Knap! Jij bent de baas in het midden.

# d4 | Blackmar-Diemer: 2.d4 | k
> Wit offert een pion voor snelle ontwikkeling. Neem hem aan en ontwikkel rustig. | Wit geeft een pion weg. Pak hem en blijf rustig!
e4 d5 d4: Laat e4 los. | Wit beschermt e4 niet.
dxe4: Pak de pion. | Pak de pion!
Nc3 Nf6: Dekt e4 en ontwikkelt. | Je paard beschermt e4.
f3 exf3: Aannemen mag gewoon. | Pak nog een keer.
Nxf3 g6: De loper gaat naar g7. Daar staat je koning straks veilig achter. | Maak een plekje voor je loper op g7.
Bc4 Bg7: Klaar om te rokeren. | Je loper kijkt over het hele bord.
O-O O-O: Koning veilig, met een pion meer. | Rokeer. Jij hebt een pion meer!
= Je hebt een pion meer. Val d4 aan met ...Lg4 en ...Pc6 en ruil stukken. | Goed zo! Ruil nu stukken, want jij hebt een pion meer.

# tennison | Tennison Gambit: 2.Pf3 | k
> Wit laat e4 staan en hoopt op trucs met Pg5. Let op f7. | Wit zet een valletje. Pas op voor het paard op g5!
e4 d5 Nf3: Een gambiet. | Wit geeft een pion weg.
dxe4: Pak de pion. | Pak de pion!
Ng5 Bf5: Dekt e4 en ontwikkelt. | Je loper beschermt e4.
Nc3 Nf6: Dekt e4 nog een keer. | Je paard helpt mee.
Bc4 e6: Dekt f7 en sluit de loper buiten. | Bescherm f7. Dat is het belangrijkste!
Qe2 Nc6: Ontwikkelt en wil naar d4, waar het paard de dame aanvalt. | Je paard wil naar d4. Daar valt het de dame aan!
= Je bent goed ontwikkeld en houdt je extra pion voorlopig vast. | Goed verdedigd! De trucs van wit werken niet.

# lc4 | Wit speelt 3.Lc4 | k
> Je pakt de pion meteen terug. | Pak je pion gewoon terug.
e4 d5 exd5 Nf6 Bc4: Dekt d5 even. | De loper beschermt d5.
Nxd5: Pion terug. | Pak je pion terug!
Nf3: Wit ontwikkelt en maakt de rokade klaar. | Wit brengt zijn paard naar buiten.
Nb6 Bb3 Nc6 O-O Bf5
= Je komt in de variant met 3.Pf3 en Lc4. | Dit ken je al!

# c4pc3 | Icelandic Gambit: wit slaat niet op e6
> Wit durft de pion niet te pakken. Dan pak jij hem terug.
e4 d5 exd5 Nf6 c4 e6 Nc3: Wit ontwikkelt liever.
exd5: Pion terug.
cxd5 Nxd5: Je paard staat goed in het midden.
Nxd5 Qxd5: Je dame kan hier niet snel worden weggejaagd.
d4 Nc6: Valt d4 aan.
Nf3 Bg4: Verhoogt de druk op d4.
= Je staat al iets beter. De pion op d4 is een doelwit. Rokeer lang als het kan.
`},
{
  id: "koningsindisch", naam: "King's Indian Defense", kant: "b", zetten: "1.d4 Pf6 2.c4 g6 3.Pc3 Lg7",
  kort: ["Je laat wit het centrum bouwen en valt het daarna aan. Vaak eindigt dat in een koningsaanval.", "Laat wit het midden maar pakken. Daarna val jij aan!"],
  plan: [["Centrum gesloten met d5? Dan ...f5 en aanvallen op de koningsvleugel.", "De loper op g7 is je belangrijkste stuk.", "Na ...e5 of ...c5 bijt je in het witte centrum."], ["Je koning woont veilig achter je loper op g7.", "Val het midden aan met e5.", "Is het midden dicht? Storm dan met je f- en g-pion naar voren!"]],
  lijnen: `
# klassiek | Classical: de grote pionnenstorm | k
> De beroemdste stelling: wit valt links aan, jij stormt op de koning af. | Wit gaat links aanvallen. Jij gaat rechts op de koning af!
d4 Nf6: Voorkomt e4 en houdt je opties open. | Je paard kijkt naar e4.
c4 g6: Maakt plaats voor de loper op g7. | Je maakt een plekje voor je loper.
Nc3 Bg7: De loper van de King's Indian kijkt over de lange diagonaal. | Je loper kijkt over het hele bord.
e4: Wit pakt een breed centrum. Dat mag. | Wit pakt het midden. Dat geeft niet!
d6: Houdt e5 tegen en bereidt ...e5 voor. | Houd de e-pion tegen.
Nf3 O-O: Koning veilig. | Je koning is veilig in zijn huisje.
Be2 e5: De hoofdstoot: je valt d4 aan. | Nu val je het midden aan!
O-O Nc6: Verhoogt de druk op d4 en dwingt wit te kiezen. | Nog een aanvaller op d4.
d5: Wit sluit het centrum. Nu zijn de rollen verdeeld: wit op de damevleugel, jij op de koningsvleugel. | Het midden is dicht. Wit gaat links spelen, jij rechts!
Ne7: Het paard gaat naar de koningsvleugel. | Je paard gaat helpen bij de aanval.
Ne1: Wit wil Pd3 en c5 spelen. | Wit verplaatst zijn paard.
Nd7: Maakt de weg vrij voor ...f5. | Paard opzij, want je f-pion wil vooruit.
Nd3 f5: De aanval begint. | Vooruit! De storm begint.
Bd2 Nf6: Valt e4 aan. | Je paard valt e4 aan.
f3 f4: Sluit de rij en maakt ...g5 en ...g4 mogelijk. | Doorlopen! Nu heb je ruimte voor je koning-aanval.
--
c5: Wit komt door op de damevleugel.
g5: De pionnen lopen op de witte koning af.
= Plan: ...Pg6, ...Tf7, ...h5 en ...g4. Tempo is alles: jij speelt op mat, wit op de c-lijn. | Nu kun je g5 en g4 spelen en de witte koning aanvallen!

# ruil | Exchange Variation
> Wit ruilt dames voor een rustig eindspel. Als je dit kent, sta je gelijk.
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5: Wit wil een saai eindspel.
dxe5: Terugslaan met de pion.
Qxd8 Rxd8: De toren staat meteen op de open lijn.
Bg5: Dreigt Pd5 met druk op f6.
Re8: Dekt e5 en stapt uit de penning.
Nd5: Valt f6 en c7 aan.
Nxd5: Ruilen lost de problemen op.
cxd5 c6: Valt d5 meteen aan.
Bc4 cxd5: Ruilt het sterke witte centrum weg.
Bxd5 Nd7: Ontwikkelen. Het paard gaat naar c5 of f6.
= Gelijk. Het zwarte veld d4 is een mooi doel voor je paard.

# pikken | Wit pakt de pion op e5 | k
> Is de pion op e5 gratis? Nee! Deze truc moet je kennen. | Wit denkt dat je pion gratis is. Leuk, jij hebt een truc!
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5: Wit ruilt op e5. | Wit ruilt pionnen.
dxe5: Terugslaan. | Sla terug met je pion.
Qxd8 Rxd8: De toren slaat terug en staat goed. | Je toren pakt de dame terug.
Nxe5: Wit pakt een pion, maar opent de weg voor je loper. | Wit pakt je pion. Zie jij de truc?
Nxe4: De clou: je loper op g7 kijkt nu naar het paard op e5. | Boem! Als wit je paard pakt, pakt jouw loper het paard op e5.
Nxe4 Bxe5: Je hebt alles terug, met een geweldige loper. | Alles terug, en jouw loper is de baas.
= Materiaal gelijk en jouw loper op e5 is ijzersterk. | Onthoud deze truc: een open lijn voor je loper is goud waard!

# samisch | Sämisch Variation: wit speelt f3
> Wit bouwt een muur met f3 en rokeert vaak lang. Jij valt d4 aan met ...c5.
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3: De Sämisch: e4 staat rotsvast, maar het paard van g1 mist zijn beste veld.
O-O: Gewoon rokeren.
Be3 c5: Valt d4 aan. Slaat wit op c5, dan krijg je na de dameruil snel spel voor de pion.
Nge2 Nc6: Verhoogt de druk op d4.
d5: Wit loopt door en jaagt je paard.
Ne5: Een prachtig veld in het centrum, met een blik op c4.
Ng3 h5: Dreigt ...h4 en jaagt het paard terug.
Be2 h4: Verstoort de witte ontwikkeling.
Nf1 e6: Valt het centrum aan terwijl de witte stukken onhandig staan.
= Open het centrum met ...exd5 en denk aan ...b5. Je paard op e5 is je beste stuk.

# vier | Four Pawns Attack
> Wit pakt alles in het centrum. Sla direct terug met ...c5.
d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4: Vier pionnen op een rij: indrukwekkend, maar kwetsbaar.
O-O: Blijf rustig.
Nf3 c5: Val het centrum meteen aan.
d5 e6: Breek het verder open.
Be2 exd5: Ruilen, zodat de e-lijn open kan.
cxd5 Re8: Druk op e4.
e5: Wit stormt door.
dxe5: Aannemen.
fxe5 Ng4: Valt e5 aan. Het centrum van wit wankelt.
= Scherp. Je stukken vallen e5 aan en alle lijnen gaan open.

# fianchetto | Fianchetto Variation
> De rustigste en stevigste opzet van wit. Jij speelt op ...e5 en druk op d4.
d4 Nf6 c4 g6 Nf3: Wit wacht nog met Pc3.
Bg7: Je vaste opstelling.
g3 O-O: Eerst veilig.
Bg2 d6: Bereidt ...e5 voor.
O-O Nbd7: Steunt ...e5 zonder de c-pion te blokkeren.
Nc3 e5: Je aandeel in het centrum.
e4 c6: Neemt d5 onder controle en geeft de dame ruimte.
h3 Qb6: Drukt op d4 en b2.
= Speel op d4 en de zwarte velden: ...exd4, ...Te8 en ...Pc5.

# londen | Tegen het London System | k
> Heel populair op clubniveau. Jouw vaste opstelling werkt gewoon. | Veel mensen spelen dit. Jij zet gewoon je eigen huisje neer!
d4 Nf6 Nf3 g6: Je vaste opstelling. | Maak weer een plekje voor je loper.
Bf4: Het London System: loper buiten de pionnen. | De loper van wit staat al buiten.
Bg7: De loper op zijn vaste plek. | Loper op zijn vaste plek.
e3 O-O: Koning veilig. | Je koning is veilig.
Be2 d6: Bijt op de loper van f4 en bereidt ...e5 voor. | Je pion houdt de loper op f4 tegen.
h3: Geeft de loper een schuilplaats op h2. | Wit maakt een schuilplek voor zijn loper.
Nbd7: Steunt ...e5. | Je paard helpt om e5 te spelen.
O-O Qe8: Een handige zet: de dame steunt ...e5. | Een slimme damezet: ze helpt met e5.
c4 e5: Je stoot door, met tempo op de loper. | Vooruit! En je valt de loper aan.
Bh2 Ne4: Actief: het paard staat sterk in het centrum. | Je paard springt naar het midden.
= Je kunt verder met ...f5 en een aanval op de koningsvleugel. | Goed zo! Jouw stukken staan klaar voor de aanval.

# pc3 | Wit speelt 2.Pc3 | k
> Wit wil meteen e4 spelen. Dat houd je tegen met ...d5. | Wit wil e4 spelen. Dat mag niet van jou!
d4 Nf6 Nc3: Bereidt e4 voor, maar staat voor de c-pion. | Het paard wil e4 helpen.
d5: Houdt e4 tegen. Dit is geen King's Indian meer, maar wel het beste. | Houd e4 tegen!
Bf4 e6: Stevig, en de loper op f8 kan eruit. | Maak de deur open voor je loper.
e3 Bb4: Pent het paard. | Zet het paard vast.
Bd3 c5: Valt d4 aan. Dat kan wit niet, want zijn paard staat voor de c-pion. | Val het midden aan!
dxc5 Nbd7: Haal de pion rustig terug. | Je paard valt de pion op c5 aan.
Nf3 Bxc3+: Geeft wit drie pionnen op de c-lijn. | Schaak! Nu krijgt wit lelijke pionnen.
bxc3 Nxc5: Pion terug, en je paard kijkt naar e4. | Pak je pion terug!
= Je hebt je pion terug en de witte c-pionnen blijven zwak. | Heel goed! De pionnen van wit staan nu slecht.

# lf4 | London met 2.Lf4 | k
> Wit zet zijn loper meteen op f4. Jij speelt je eigen opstelling. | Wit speelt het London System. Jij doet gewoon jouw zetten.
d4 Nf6 Bf4: Het London System in een andere volgorde. | De loper komt meteen naar buiten.
g6: Gewoon je eigen plan. | Maak een plekje voor je loper.
e3 Bg7: De loper op zijn vaste plek. | Je loper kijkt over het hele bord.
Nf3 O-O Be2 d6 h3 Nbd7 O-O Qe8
= Je bereidt ...e5 voor, net als in de andere volgorde. | Straks duw je je e-pion naar voren!

# pf3c4 | 2.Pf3 en daarna c4 | k
> Een andere volgorde naar de hoofdvariant. | Een omweg naar je eigen opening.
d4 Nf6 Nf3 g6 c4 Bg7 Nc3: Nu dreigt e4. | Wit maakt zich klaar voor e4.
O-O: Koning veilig. | Rokeer.
e4 d6: Houdt e5 tegen en opent de weg voor je loper op c8. | Je pion bewaakt e5.
Be2 e5
= Je bent terug in de Classical Variation. | Dit is weer jouw stelling!

# e3 | Wit speelt 2.e3 | k
> Wit bouwt een rustige muur. Jij rokeert en breekt met ...e5. | Wit doet rustig. Jij maakt je klaar voor e5.
d4 Nf6 e3: Rustig en stevig. | Wit bouwt een muurtje.
g6: Je eigen plan. | Maak een plekje voor je loper.
Nf3 Bg7: De loper op zijn vaste plek. | Je loper kijkt over het hele bord.
Bd3 O-O: Koning veilig. | Rokeer.
O-O d6: Bereidt ...e5 voor. | Maak je klaar voor e5.
c3 Nbd7: Nog een steun voor ...e5. | Je paard helpt mee.
Nbd2 e5: Daar is de tegenstoot. | Nu val je het midden aan!
= Speel ...Te8. Dreigt ...e4, dan moet wit opletten. | Mooi! Zet je toren op e8.

# lg5 | Trompowsky Attack: 2.Lg5
> Wit wil op f6 slaan. Je springt weg en valt de loper aan.
d4 Nf6 Bg5: De Trompowsky.
Ne4: Weg uit de aanval en de loper is zelf doelwit.
Bf4 d5: Steunt het paard.
e3 c5: Valt d4 aan.
Bd3 Nf6: Rustig terug. Je hebt je midden al opgebouwd.
c3 Nc6: Verhoogt de druk op d4.
= Je staat gelijkwaardig. Speel ...Db6 en ...Lg4 of ...e6.
`},
{
  id: "siciliaans", naam: "Sicilian Dragon", kant: "b", zetten: "1.e4 c5 2.Pf3 d6 3.d4 cxd4 4.Pxd4 Pf6 5.Pc3 g6",
  kort: ["Strijdlustig antwoord op 1.e4. Met de Dragon krijg je dezelfde loper op g7 als in de King's Indian.", "Vecht terug tegen e4! Je loper op g7 is een echte draak."],
  plan: [["De halfopen c-lijn is van jou: toren naar c8.", "De loper op g7 drukt op de lange diagonaal.", "Een goed moment voor ...d5 lost bijna alles op."], ["Je loper op g7 is de draak. Hij spuwt vuur over het hele bord!", "Zet je toren op c8.", "Rokeer op tijd."]],
  lijnen: `
# joegoslavisch | Yugoslav Attack | k
> De scherpste variant: wit rokeert lang en stormt met de h-pion. Jij valt aan over de c-lijn. | De spannendste! Allebei vallen jullie de koning aan.
e4 c5: Je vecht om d4 vanaf de zijkant. | Je pakt het midden vanaf de zijkant aan.
Nf3 d6: Dekt e5 en opent de loper op c8. | Je pion bewaakt e5.
d4 cxd4: Je ruilt een flankpion voor een centrumpion. | Ruil! Jij houdt twee pionnen in het midden.
Nxd4 Nf6: Valt e4 aan en dwingt Pc3. | Val de pion op e4 aan.
Nc3 g6: De Dragon: de loper gaat naar g7. | De draak komt eraan!
Be3
? Ng4: Nu niet: na 7.Lb5+ moet je je loper of paard op een slechte plek zetten en verlies je materiaal. | Pas op! Wit geeft schaak met zijn loper op b5 en dan verlies je een stuk of een toren.
Bg7: De drakenloper. Speel hier nooit ...Pg4? wegens Lb5+. | Daar is je draak. Hij kijkt over het hele bord!
f3: Voorkomt ...Pg4 en steunt e4. | Wit maakt e4 stevig.
O-O: Koning veilig, al komt er wel een aanval. | Je koning gaat in zijn huisje.
Qd2 Nc6: Druk op d4. | Je paard valt d4 aan.
Bc4: Voorkomt ...d5 en kijkt naar f7. | De loper van wit kijkt naar f7.
Bd7: Ontwikkelt en maakt c8 vrij voor de toren. | Loper naar buiten. Nu kan je toren naar c8.
O-O-O Rc8: De c-lijn is jouw snelweg. | Je toren kijkt over de c-lijn naar de witte koning!
--
Bb3: Haalt de loper vast uit het vizier van je toren.
Nxd4: Ruilen, zodat je pionnen kunnen lopen.
Bxd4 b5: De pionnenstorm. Je dreigt ...b4.
h4: Wit doet aan de andere kant hetzelfde.
a5: Nog een pion. Tempo is hier alles.
= Je plan: ...b4 of ...a4, en soms een kwaliteitsoffer op c3. Kom je te laat, dan gaat de h-lijn open. | Nu kun je met je a- en b-pion naar voren. Zo val je de koning aan!

# d5 | Wit rokeert meteen: speel ...d5!
> Wit slaat Lc4 over. Dat geeft jou de bevrijdende zet ...d5.
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O: Wit rokeert direct en laat ...d5 toe.
d5: De bevrijding. Het is een bekend en gezond pionoffer.
exd5 Nxd5: Je opent het centrum.
Nxc6 bxc6: De b-lijn gaat open richting de witte koning.
Bd4: Wit wil je belangrijkste loper ruilen.
e5: Jaagt de loper weg en houdt jouw loper op het bord.
Bc5 Be6: Ontwikkelen is belangrijker dan de kwaliteit op f8.
= Slaat wit op f8, dan krijg je sterk spel over de b-lijn en de zwarte velden.

# klassiek | Classical Variation: Le2 | k
> Wit rokeert kort en speelt rustig. | Wit speelt rustig. Jij maakt al je stukken klaar.
e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2: Rustig ontwikkelen. | Wit speelt rustig.
Bg7: De drakenloper. | Daar is je draak weer.
O-O O-O: Beide koningen veilig. | Jij ook rokeren!
Be3 Nc6: Ontwikkelt met druk op d4. | Je paard valt d4 aan.
Nb3 Be6: Kijkt naar c4 en houdt d5 in de gaten. | Je loper gaat naar buiten en kijkt naar c4.
--
f4 Na5: Mikt op c4.
f5 Bc4: Ruilt de verdedigers van wit.
= Je staat gelijk. De c-lijn en het veld c4 zijn jouw troeven. | Netjes! Al je stukken doen mee. Straks gaat je toren naar c8.

# lb5 | Moscow Variation: 3.Lb5+ | k
> Wit vermijdt de Dragon met een schaakje. | Wit geeft meteen schaak. Geen paniek!
e4 c5 Nf3 d6 Bb5+: Vermijdt de scherpe theorie. | Schaak!
Bd7: De eenvoudigste oplossing. | Zet je loper ertussen.
Bxd7+ Qxd7: Ontwikkelt met de dame, het paard kan naar c6. | Sla terug met je dame.
c4: Wit wil een muur met c4 en e4. | Wit pakt ruimte.
Nf6: Valt e4 aan. | Val e4 aan.
Nc3 g6: Terug naar de vertrouwde loper op g7. | Ook hier krijg je je draak!
d4 cxd4: Ruilen in het centrum. | Ruil in het midden.
Nxd4 Bg7: Je vaste opstelling staat. | Je draak staat klaar.
= Speel ...0-0, ...Pc6 en eventueel ...a6 met ...b5. | Nu nog rokeren en je paard naar c6. Dan sta je prima.

# alapin | Alapin Variation: 2.c3
> De belangrijkste zijvariant. Val direct e4 aan.
e4 c5 c3: Wit wil d4 spelen en met een pion terugslaan.
Nf6: Valt e4 aan nu Pc3 niet kan.
e5 Nd5: Het paard staat hier goed in het centrum.
d4 cxd4: Ruilen.
Nf3 Nc6: Ontwikkelen met druk.
cxd4 d6: Knabbelt aan de voorpost op e5.
Bc4 Nb6: Valt de loper aan.
Bb5: Pent het paard op c6.
dxe5: Ruilt het centrum af.
Nxe5 Bd7: Heft de penning op. Je hebt een gezonde stelling.
= Wit heeft een geïsoleerde pion op d4. Ruil stukken af en speel daartegen.

# gesloten | Closed Sicilian
> Wit speelt langzaam met g3 en wil later een koningsaanval met f4-f5.
e4 c5 Nc3 Nc6: Neemt d4 onder controle.
g3 g6: Ook jouw loper gaat naar de lange diagonaal.
Bg2 Bg7: Stevige greep op d4.
d3 d6: Stevig en flexibel.
f4 e6: Remt f4-f5.
Nf3 Nge7: Het paard helpt f5 tegenhouden en laat de loper vrij.
O-O O-O: Koning veilig.
Be3 Nd4: Pakt het sterke centrumveld.
= Speel op de damevleugel met ...Tb8 en ...b5-b4.

# grandprix | Grand Prix Attack | k
> Wit wil recht op je koning af met f4-f5 en De1-h4. Met ...e6 en ...d5 haal je de aanval eruit. | Wit wil je koning aanvallen. Met e6 en d5 houd jij dat tegen!
e4 c5 Nc3 Nc6: Neemt d4 onder controle. | Je paard let op d4.
f4: De Grand Prix-aanval. | Wit gaat aanvallen met zijn f-pion.
g6: De loper gaat naar g7, net als in de Dragon. | Je loper gaat naar g7. Die plek ken je al!
Nf3 Bg7: Stevige greep op d4 en e5. | Je loper kijkt over het hele bord.
Bc4: Mikt op f7. | Wit kijkt naar f7.
e6: De sterkste zet: sluit de loper buiten en bereidt ...d5 voor. | Deur dicht! De loper kijkt nu tegen een muur.
O-O Nge7: Houdt f5 tegen en steunt ...d5. | Dit paard helpt bij f5 en d5.
d3 d5: Wint tijd door de loper aan te vallen. | Val de loper aan met je pion!
exd5 exd5: Jouw pion pakt ruimte in het centrum. | Terugslaan. De loper moet weg!
Bb3 O-O: Koning veilig. De aanval van wit is eruit. | Rokeer. De aanval van wit is weg!
= Je staat duidelijk beter: ruimte in het centrum en een passieve witte loper. Let nog wel op f4-f5. | Knap gedaan! Wit kan niet meer aanvallen en jij hebt het midden.

# grandprixf5 | Grand Prix: wit offert met f5
> Wit speelt meteen f4-f5 om je stelling open te breken. Neem aan en sla terug in het centrum.
e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bc4 e6 f5: Een bekend pionoffer.
gxf5: Aannemen is goed.
exf5 d5: De beste reactie op een aanval op de vleugel: terugslaan in het centrum.
Bb5 Nge7: Dekt c6 en valt f5 nog eens aan.
fxe6 O-O: Eerst de koning veilig. De pion op e6 loopt niet weg.
exf7+ Rxf7: Je toren staat meteen actief op de f-lijn.
= Je hebt een sterk pionnencentrum en open lijnen. Speel ...Db6, ...Lg4 of ...d4.

# grandprixlb5 | Grand Prix met Lb5
> De betere versie voor wit. Spring met je paard naar d4 en ruil die loper.
e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5: Wit wil op c6 ruilen.
Nd4: Ontwijkt de ruil en valt de loper aan.
O-O Nxb5: Je krijgt het loperpaar.
Nxb5 a6: Jaagt het paard terug.
Nc3 b5: Pakt ruimte op de damevleugel.
d3 Bb7: Beide lopers staan op lange diagonalen.
= Ongeveer gelijk. Met twee lopers heb je op de lange duur prettig spel.

# grandprixf4 | Meteen 2.f4 | k
> Wit speelt f4 een zet te vroeg. Antwoord direct met ...d5. | Wit speelt al heel snel f4. Jij pakt het midden met d5!
e4 c5 f4: De oude volgorde. | Wit begint meteen met f4.
d5: De beste reactie. Het centrum gaat open terwijl f4 de witte koning verzwakt. | Meteen naar het midden!
exd5 Nf6: Ontwikkelt en wint de pion rustig terug. | Eerst je paard. Die pion haal je zo terug.
Nc3 Nxd5: De pion is terug. | Hebbes! De pion is terug.
Nxd5 Qxd5: De dame staat sterk, want er is geen wit paard meer op c3. | Je dame staat mooi. Er is geen paard dat haar wegjaagt.
= Je bent makkelijk uit de opening gekomen. Ontwikkel met ...Pc6 en ...g6. | Goed gedaan! Breng nu je andere stukken naar buiten.

# loperc4 | Bowdler Attack: 2.Lc4 | k
> Op lager niveau zie je dit constant. Zet de loper op c4 voor schut. | Deze zie je heel vaak! Jij weet wat je moet doen.
e4 c5 Bc4: Mikt op f7, maar staat hier niet goed. | Wit kijkt naar f7.
e6: Sluit de diagonaal en bereidt ...d5 voor. | Deur dicht! De loper kijkt nu tegen een muur.
Nc3 Nf6: Ontwikkelt en steunt ...d5. | Paard naar buiten. Straks speel je d5.
d3 d5: Wint tijd door de loper aan te vallen. | Val de loper aan met je pion!
exd5 exd5: Het centrum is van jou. | Terugslaan. De loper moet weer weg!
Bb3 Be7: Rustig ontwikkelen en rokeren. Let op de dreiging Lg5. | Nog een stuk naar buiten. Nu kun je rokeren.
= Je hebt een mooi centrum en wit heeft tijd verloren. | Top! Jij bent de baas in het midden.

# morra | Smith-Morra Gambit
> Wit offert een pion voor snelle ontwikkeling. Neem aan en verdedig nauwkeurig.
e4 c5 d4: Wit wil open lijnen.
cxd4: Aannemen.
c3 dxc3: Pak de pion, maar speel daarna zorgvuldig.
Nxc3 Nc6: Neemt e5 en d4 onder controle.
Nf3 d6: Voorkomt e4-e5.
Bc4 e6: Sluit de diagonaal naar f7.
O-O Nf6: Ontwikkelen.
Qe2 Be7: Klaar voor de rokade.
Rd1: Zet druk op d6.
e5: Stopt e4-e5 voorgoed.
= Je staat een pion voor. Rokeer, speel ...Le6 en ruil stukken.

# c3 | 2.Pf3 d6 3.c3 | k
> Wit wil d4 spelen met een breed centrum. Je valt e4 meteen aan. | Wit wil een groot midden. Val e4 aan!
e4 c5 Nf3 d6 c3: Bereidt d4 voor. | Wit maakt zich klaar voor d4.
Nf6: Valt e4 aan. Wit moet eerst dekken. | Je paard valt e4 aan!
d3 g6: Je vaste plan. | Maak een plekje voor je loper.
Be2 Bg7: De drakenloper. | Je drakenloper!
O-O O-O: Koning veilig. | Rokeer.
= Speel ...Pc6 en ...e5 of ...d5. Je staat gelijk. | Goed zo! Je staat stevig.

# lc4 | 2.Pf3 d6 3.Lc4 | k
> Wit mikt op f7. Je ontwikkelt rustig en dekt f7 met ...e6. | Wit kijkt naar f7. Doe je deurtje dicht met e6!
e4 c5 Nf3 d6 Bc4: Gericht op f7. | De loper kijkt naar f7.
Nf6: Valt e4 aan. | Je paard valt e4 aan.
d3 e6: Sluit de loper op c4 buiten. | De loper van wit kijkt nu tegen een muur.
O-O Be7: Klaar om te rokeren. | Maak plaats om te rokeren.
Nc3 O-O: Koning veilig. | Rokeer.
= Speel ...a6 en ...b5, dan moet de loper weer weg. | Prima! Jaag straks de loper weg met a6 en b5.
`},
{
  id: "slavisch", naam: "Slav Defense", kant: "b", zetten: "1.d4 d5 2.c4 c6",
  kort: ["Oersolide tegen 1.d4. Je dekt d5 zonder je loper op c8 op te sluiten.", "Bouw een stevige muur, en je loper mag toch naar buiten!"],
  plan: [["Loper naar f5, dan pas ...e6.", "Op c4 slaan als wit Pc3 en Pf3 heeft gespeeld.", "Later vrijmaken met ...c5 of ...e5."], ["Maak een muur met c6 en d5.", "Eerst je loper naar f5, dan pas e6.", "Rokeer en val dan het midden aan."]],
  lijnen: `
# hoofd | Hoofdvariant met ...Lf5 | k
> Je slaat op c4, wit voorkomt ...b5 en jouw loper komt vrij naar f5. | Pak de pion en breng je loper naar buiten.
d4 d5: Je neemt je deel van het centrum. | Jij wilt ook in het midden staan.
c4 c6: De Slav: dekt d5 en houdt de loper op c8 vrij. | Je bouwt een muur. En de loper op c8 kan er nog uit!
Nf3 Nf6: Ontwikkelen. | Paard naar buiten.
Nc3 dxc4: Het juiste moment: wit moet tijd besteden om de pion terug te winnen. | Nu pakken! Wit moet moeite doen om hem terug te krijgen.
a4: Voorkomt ...b5. | Wit wil niet dat je b5 speelt.
Bf5: De loper is vrij en remt e4. | Je loper gaat naar buiten en bewaakt e4.
e3 e6: Nu pas, want de loper is al buiten. | Nu pas e6. Je loper is al buiten!
Bxc4 Bb4: Pent het paard en maakt e4 lastiger. | Je andere loper zet het paard vast.
O-O O-O: Koning veilig. | Je koning is veilig.
--
Qe2 Nbd7: Bereidt ...c5 of ...e5 voor.
e4: Wit zet zijn plan door. Na 10...Lxc3 11.bxc3 Pxe4 krijgt wit spel met La3.
Bg6: Rustig terug, met druk op e4.
Bd3 Bh5: Pent het paard op f3.
= Je volgende stoot is ...e5. Je staat solide en hebt geen slechte stukken. | Knap! Allebei je lopers staan buiten en je koning is veilig.

# pe5 | Wit speelt Pe5
> Wit haalt de pion terug met het paard. Jij reageert met een snelle ...e5.
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5: Het paard gaat c4 terughalen.
Nbd7: Vraagt het paard meteen wat het wil.
Nxc4 Qc7: Steunt ...e5.
g3 e5: De bevrijding.
dxe5 Nxe5: Ontwikkelen met aanval op c4.
Bf4: Pent het paard op e5 tegen je dame.
Nfd7: Dekt het paard nog een keer.
Bg2 f6: Stevig. Er is ook het scherpe 11...g5.
= Zet je koning veilig en neutraliseer de druk op e5. Je staat stevig.

# ruil | Exchange Variation | k
> Symmetrisch en rustig. Kopieer niet te lang, maar ontwikkel actief. | Alles is hetzelfde aan twee kanten. Jij ontwikkelt gewoon goed.
d4 d5 c4 c6 cxd5: Wit wil een rustige stelling. | Wit ruilt de pionnen.
cxd5: Terugslaan met de c-pion. | Sla terug met je c-pion.
Nc3 Nf6: Dekt d5. | Paard naar buiten.
Bf4 Nc6: Het paard krijgt nu een beter veld dan normaal. | Je andere paard mag nu naar c6.
e3 Bf5: Weer eerst de loper naar buiten. | Je loper naar buiten, voor e6!
Nf3 e6: Stevig. | Nu je muur sterk maken.
Bb5 Nd7: Voorkomt Pe5 en dekt c6. | Je paard helpt het paard op c6.
O-O Be7: Klaar voor de rokade. | Nu kun je rokeren.
= Volledig gelijk. Rokeer en speel op de c-lijn. | Prima! Rokeer en zet een toren op c8.

# rustig | Wit speelt e3 | k
> Een voorzichtige opzet. Jij krijgt je loper gratis naar buiten. | Wit sluit zijn eigen loper op. Jij niet!
d4 d5 c4 c6 Nf3 Nf6 e3: Veilig, maar de loper op c1 zit opgesloten. | Wit sluit zijn loper op c1 op.
Bf5: Precies wat je wilt. | Jouw loper mag wel naar buiten!
Nc3 e6: Stevig centrum. | Maak je muur sterk.
Nh4: Jaagt op je loper. | Wit wil je loper pakken.
Bg6: Laat wit maar ruilen, dan gaat de h-lijn open. | Rustig achteruit. Wit mag hem pakken.
Nxg6 hxg6: Je toren op h8 krijgt een open lijn. | Kijk! Je toren heeft nu een open lijn.
Bd3 Nbd7: Steunt ...e5 en ...c5. | Nog een paard naar buiten.
O-O Bd6: Loper en toren kijken samen naar h2. | Je loper en toren kijken allebei naar h2. Gevaarlijk voor wit!
= Je hebt een stevige stelling met kansen op de h-lijn. | Goed bezig! Je kunt de koning aanvallen over de h-lijn.

# geller | Geller Gambit
> Scherp: wit geeft een pion voor een groot centrum en aanval.
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4: Wit laat c4 schieten voor het centrum.
b5: Houdt de pluspion.
e5 Nd5: Het paard staat centraal.
a4 e6: Dekt d5 en maakt je stelling compact.
axb5 Nxc3: Haalt eerst een aanvaller weg.
bxc3 cxb5: Je houdt een pion meer.
Ng5 Bb7: Zet de loper op de lange diagonaal en dekt e4.
= Je staat een pion voor, maar moet oppassen met Dh5 en Df3. Ontwikkel snel met ...Dd7 of ...Le7.

# londen | Tegen het London System | k
> Wit speelt Lf4 zonder c4. Val b2 en d4 meteen aan. | Heel populair! Jij valt de pion op b2 aan.
d4 d5 Bf4: Het London System. De pion op b2 mist nu zijn verdediger. | De loper is weg van b2. Onthoud dat!
Nf6: Ontwikkelen. | Paard naar buiten.
e3 c5: Val d4 meteen aan. | Val het midden aan!
c3 Nc6: Meer druk op d4. | Nog een aanvaller op d4.
Nf3 Qb6: Valt b2 aan. | Je dame valt b2 aan!
Qb3: Wit biedt dameruil aan. | Wit zet zijn dame ertussen.
c4: Wint ruimte met tempo. | Jaag de dame weg!
Qc2 Bf5: Een mooie truc: na 8.Dxf5? Dxb2 verliest wit de toren op a1. | Boem! Pakt wit je loper, dan pak jij op b2 en daarna de toren op a1.
= Wit moet passief 8.Dc1 spelen. Jij hebt ruimte en een vlotte ontwikkeling. | Wat een mooie truc. Jouw loper lijkt gratis, maar dat is hij niet!

# pf3 | 2.Pf3 en daarna Lf4 | k
> Wit wacht met c4 en speelt het London System. Jij valt d4 en b2 aan. | Wit speelt rustig. Jij valt aan met c5 en je dame!
d4 d5 Nf3: Wit wacht met c4. | Eerst een paard.
Nf6: Ontwikkelt. Je houdt alles open. | Jij ook een paard.
Bf4 c5: Valt d4 meteen aan. | Val het midden aan!
e3 Nc6: Nog een aanvaller op d4. | Nog een aanvaller op d4.
c3 Qb6
= Net als tegen het London System: je drukt op b2 en d4. | Je dame valt b2 aan. Dit ken je al!

# pf3c4 | 2.Pf3 en daarna c4 | k
> Een andere volgorde naar de Slav. | Een omweg naar je eigen opening.
d4 d5 Nf3 Nf6 c4: Nu alsnog c4. | Daar is c4 toch.
c6: Dekt d5, zoals altijd in de Slav. | Bescherm d5 met je c-pion.
e3 Bf5 Nc3 e6
= Je bent terug in je eigen opening. | Dit is weer jouw stelling!

# e3 | Wit speelt 2.e3 | k
> Wit sluit zijn eigen loper op. Jij zet de jouwe juist buiten. | De loper van wit zit opgesloten. De jouwe niet!
d4 d5 e3: Rustig, maar de loper op c1 zit nu vast. | Wit sluit zijn loper op.
Nf6: Ontwikkelt. | Je paard naar buiten.
Nf3 Bf5: De loper komt eruit voordat je ...e6 speelt. | Eerst je loper naar buiten!
Bd3 e6: Stevig. Ruilen op f5 geeft jou een sterke greep op e4. | Bescherm je loper.
O-O Bxd3: Ruil de goede loper van wit. | Ruil de lopers.
Qxd3 c5: Valt d4 aan. | Val het midden aan!
= Speel ...Pc6 en ...Le7 en rokeer. Je staat minstens gelijk. | Netjes! Nu nog rokeren.

# pc3 | Wit speelt 2.Pc3 | k
> Wit wil e4 spelen. Dat houd je tegen, en daarna val je d4 aan. | Wit wil e4 spelen. Dat mag niet van jou!
d4 d5 Nc3: Wil e4 spelen, maar staat voor de c-pion. | Het paard wil e4 helpen.
Nf6: Houdt e4 tegen. | Je paard houdt e4 tegen.
Bf4 e6: Stevig, en de loper op f8 kan eruit. | Maak de deur open voor je loper.
e3 Bb4: Pent het paard. | Zet het paard vast.
Bd3 c5: Valt d4 aan. | Val het midden aan!
Nf3 c4: Jaagt de loper weg. | Jaag de loper weg!
Be2 Ne4: Een tweede aanvaller op het gepende paard. | Nog een aanvaller op het paard dat vaststaat!
= Het paard op c3 komt in de problemen. Vaak win je een pion. | Sterk! Wit kan c3 niet goed meer beschermen.

# c4pc3 | 3.Pc3 en daarna Pf3 | k
> Eerst het ene paard, dan het andere. Het blijft de hoofdvariant. | Het andere paard eerst. Voor jou verandert er niets!
d4 d5 c4 c6 Nc3: Het andere paard eerst. | Dit paard komt eerst.
Nf6: Dekt d5 en houdt e4 tegen. | Je paard beschermt d5.
Nf3 dxc4 a4 Bf5 e3 e6
= Je bent terug in de hoofdvariant. | Dit is weer jouw stelling!
`},
{
  id: "englund", naam: "Englund Gambit", kant: "b", zetten: "1.d4 e5 2.dxe5 Pc6",
  kort: ["Een brutaal verrassingswapen tegen 1.d4, vol vallen. Wit komt beter te staan als hij de juiste zetten kent, dus speel het vooral in snelle partijen.", "Een gambiet vol valstrikken! Kent wit ze niet, dan win je heel snel."],
  plan: [["...De7 valt e5 aan en bereidt ...Db4+ voor.", "Win de pion op e5 terug zodra het kan.", "Kent wit de theorie, speel dan op snelle ontwikkeling."], ["Zet je dame op e7 en kijk naar b4.", "Pak de pion op e5 terug.", "Let op je dame: laat haar niet vangen!"]],
  lijnen: `
# mat | De val met mat op c1 | k
> De beroemde val. Een natuurlijke zet van wit loopt uit op mat in acht zetten. | De mooiste valstrik! Wit speelt gewone zetten en staat ineens mat.
d4 e5: Het Englund Gambit. | Hier is het gambiet! Je geeft meteen een pion.
dxe5 Nc6: Valt e5 aan. | Je paard valt e5 aan.
Nf3: Dekt e5. | Wit beschermt zijn pion.
Qe7: Valt e5 nog eens aan en kijkt naar b4. | Je dame valt e5 ook aan.
Bf4 Qb4+: Schaak, met aanval op f4 en b2. | Schaak! En je valt ook de loper en b2 aan.
Bd2 Qxb2: Pion terug. | Pak de pion op b2.
Bc3: De fout die iedereen wil spelen: de dame lijkt gevangen. | Wit denkt dat hij je dame vangt. Fout!
Bb4: Pent de loper aan de koning. | Boem! De loper van wit kan niet meer weg.
Qd2 Bxc3: Haalt de verdediger weg. | Pak de loper.
Qxc3 Qc1#: Mat. | Schaakmat! Wat een valstrik.
= Slaat wit met het paard op c3, dan pak je de toren op a1 met schaak. | Wauw! Mat in acht zetten. Slaat wit met zijn paard? Dan pak je de toren op a1.

# c3 | Wit kent de val: 6.Pc3 | k
> De beste zet voor wit. Je dame moet nu goed oppassen. | Wit trapt er niet in. Breng je dame veilig terug!
d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3: De juiste zet. | De beste zet voor wit.
Bb4: Pent het paard. | Zet het paard vast.
Rb1 Qa3: Het enige veilige veld. | Je dame gaat naar a3.
Rb3 Qa5: De dame is ontsnapt. | Terug naar a5. Pfoe, veilig!
--
e4 Nge7: Ontwikkel en bereid de rokade voor.
= Eerlijk is eerlijk: wit staat hier beter. Rokeer snel en ruil stukken om de druk te verlichten. | Je dame is veilig. Rokeer nu snel!

# d5 | Wit speelt Dd5
> Wit houdt e5 vast met de dame. Maak er een echt gambiet van.
d4 e5 dxe5 Nc6 Nf3 Qe7 Qd5: Dekt e5.
f6: Opent lijnen in ruil voor de pion.
exf6 Nxf6: Met tempo op de dame.
Qb3 d5: Pakt het centrum.
= Een pion voor ontwikkeling en ruimte. Speel ...Dc5 of ...Lf5 en rokeer lang.

# pc3 | Wit speelt 4.Pc3 | k
> Wit geeft de pion terug voor ontwikkeling. | Wit laat zijn pion staan. Pak hem!
d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3: Ontwikkelt en kijkt naar d5. | Wit haalt nog een paard naar buiten.
Nxe5: Pion terug. | Pak je pion terug.
e4: Neemt het centrum. | Wit pakt het midden.
d6: Dekt e5 en opent de weg voor je loper. | Bescherm je paard.
Nd5: Valt dame en c7 aan. | Pas op! Het paard valt je dame aan.
Nxf3+: Eerst een tussenschaak. | Eerst ruilen, met schaak!
Qxf3 Qd8: Dekt c7, want daar dreigde een vork. | Terug. Zo bescherm je c7.
Bf4 c6: Jaagt het paard weg. | Jaag het paard weg!
= Het materiaal is gelijk, maar wit is verder ontwikkeld. Speel ...Le6, ...Pf6 en rokeer. | Goed zo! Je pion is terug. Haal nu je andere stukken naar buiten.

# e4 | Wit dekt e5 niet | k
> Veel spelers laten e5 los. Dan heb je meteen gelijk spel. | Wit vergeet zijn pion. Pak hem terug!
d4 e5 dxe5 Nc6 e4: Vergeet e5. | Wit beschermt e5 niet.
Nxe5: Pion terug. | Pak hem!
f4: Jaagt het paard. | Wit jaagt je paard weg.
Ng6: Valt f4 aan. | Achteruit, en je valt f4 aan.
Nf3 Bb4+: Schaak met ontwikkeling. | Schaak!
c3 Bc5: De loper staat nu ideaal: wit kan moeilijk rokeren. | Je loper kijkt naar g1. Wit kan niet rokeren!
= Een prima stelling. Speel ...d6 en ...Pf6, en val e4 en f4 aan. | Heel goed! Jouw stukken staan al mooi.

# f4 | Wit houdt vast met f4
> Wit klampt zich vast aan de pion en verzwakt zijn koning.
d4 e5 dxe5 Nc6 f4: Verzwakt de koningsvleugel.
d6: Opent lijnen voor je lopers.
exd6 Bxd6: Ontwikkelt met aanval op f4.
Nf3 Nf6: Snel naar de rokade.
e3 Qe7: Valt e3 aan voordat wit alles kan dekken.
= Je hebt een pion minder, maar vlotte ontwikkeling. Rokeer kort en zet ook je toren op de e-lijn.

# weigert | Wit weigert: 2.d5 | k
> Wit loopt door. Je hebt meteen vrij spel. | Wit pakt de pion niet. Prima voor jou!
d4 e5 d5: Weigert het gambiet. | Wit loopt door.
Bc5: De loper komt op een actieve diagonaal. | Je loper kijkt naar f2!
e4 d6: Stevig. | Bescherm je pion.
Nf3 Nf6: Valt e4 aan. | Je paard valt e4 aan.
Nc3: Een natuurlijke fout: f2 blijft zwak. | Lijkt goed, maar wit let niet op f2.
Ng4: Paard en loper vallen samen f2 aan. | Boem! Je paard en loper vallen allebei f2 aan.
= Wit kan f2 niet goed dekken en raakt zijn rokade kwijt. Speelt wit eerder 5.Ld3, dan staat het ongeveer gelijk. | Wit kan f2 niet meer goed beschermen. Goed gezien!

# lf4 | Wit speelt meteen 3.Lf4 | k
> Wit houdt de pion vast met zijn loper. Jij offert door en krijgt snelle ontwikkeling. | Wit houdt de pion vast. Jij zet snel je stukken klaar!
d4 e5 dxe5 Nc6 Bf4: Dekt e5. | De loper beschermt e5.
f6: Open lijnen voor je stukken. Objectief staat wit beter, maar hij moet opletten. | Maak de weg open voor je stukken.
exf6 Nxf6: Ontwikkelt met tempo. | Pak terug met je paard.
e3 d5: Pakt het midden. | Zet een pion in het midden.
Nf3 Bd6: Valt de loper op f4 aan. | Val de loper aan!
= Rokeer snel en gebruik de open f-lijn. Je bent een pion kwijt en moet dus actief spelen. | Goed! Rokeer snel en val aan over de f-lijn.

# pc3ruil | 4.Pc3 en wit ruilt paarden | k
> Je hebt je pion terug. Nu gewoon goed ontwikkelen. | Je hebt je pion terug. Zet nu je stukken klaar.
d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3 Nxe5 Nxe5: Ruilt meteen. | Wit ruilt de paarden.
Qxe5: Pion terug. | Je pion is terug!
e4 Bb4: Pent het paard en dreigt op c3 te slaan. | Zet het paard vast.
Bd2 Nf6: Valt e4 aan. | Je paard valt e4 aan.
Bd3 d5: Valt e4 nog een keer aan. | Val e4 aan met je pion!
= Een goede Englund: je staat bijna gelijk. Rokeer snel. | Mooi zo! Je staat bijna gelijk. Nu snel rokeren.

# lg5 | Wit speelt 4.Lg5
> Wit valt je dame aan. Je zet haar op c5 en haalt de pion terug.
d4 e5 dxe5 Nc6 Nf3 Qe7 Bg5: Valt de dame aan.
Qc5: Valt e5 nog een keer aan. Achter die pion staat de loper op g5 los.
Nc3 Nxe5: Pion terug, met aanval op de loper als het paard verdwijnt.
Be3 Nxf3+: Eerst ruilen, met schaak.
exf3 Qa5: Weg uit de aanval van de loper.
= Wit staat beter ontwikkeld, maar je hebt je pion terug. Ontwikkel snel met ...Pf6 en ...d5.
`},
{
  id: "carokann", naam: "Caro-Kann Defense", kant: "b", zetten: "1.e4 c6 2.d4 d5",
  kort: ["Een van de stevigste antwoorden op 1.e4: net als de French, maar je loper op c8 blijft vrij.", "Een sterke muur tegen e4. En je loper mag gewoon naar buiten!"],
  plan: [["...d5 steunen met ...c6, dan de loper naar f5 of g4.", "Daarna ...e6, met een stevige pionnenketen.", "Tegen e4-e5 speel je op ...c5."], ["Speel c6 en dan d5.", "Eerst je loper naar buiten, dan pas e6.", "Rokeer en val het midden aan met c5."]],
  lijnen: `
# klassiek | Classical Variation: 4...Lf5 | k
> De hoofdvariant. Je ruilt de lichtveldige lopers en staat rotsvast. | De belangrijkste variant. Jouw loper komt lekker naar buiten!
e4 c6: De Caro-Kann: ...d5 wordt gesteund. | Je maakt je klaar voor d5.
d4 d5: Valt e4 aan. | Val e4 aan!
Nc3 dxe4: Geeft het centrum op, maar maakt f5 vrij. | Pak de pion.
Nxe4 Bf5: Ontwikkelt met tempo. | Je loper naar buiten, en hij valt het paard aan.
Ng3 Bg6: Veilig, en nog steeds actief. | Rustig achteruit.
h4: Dreigt h5. | Pas op, wit wil je loper vangen!
h6: Geeft de loper een vluchtveld. | Maak een holletje voor je loper.
Nf3 Nd7: Voorkomt Pe5. | Je paard houdt wit van e5 weg.
h5 Bh7: De loper blijft op zijn diagonaal. | In het holletje!
Bd3 Bxd3: Ruil witte aanvallers. | Ruil de lopers.
Qxd3 e6: Een stevige keten. | Maak je muur dicht.
--
Bf4 Qa5+: Verstoort wits opstelling.
Bd2 Bb4: Ontwikkelt met tempo.
c3 Be7: De loper gaat terug nu c3 is uitgelokt.
= Speel ...Pgf6 en rokeer. Later komt ...c5 als tegenstoot. | Klaar! Speel nu je paard naar f6 en rokeer.

# doorschuif | Advance Variation: 3.e5 | k
> Wit neemt ruimte. Jij zet eerst de loper buiten en valt dan d4 aan. | Wit loopt door. Eerst je loper naar buiten, dan aanvallen!
e4 c6 d4 d5 e5: Neemt ruimte. | Wit loopt door.
Bf5: De loper gaat eruit voordat ...e6 komt. | Eerst je loper naar buiten!
Nf3 e6: Stevig. | Nu mag e6.
Be2 c5: Valt de basis d4 aan. | Val het midden aan!
Be3 cxd4: Opent de stelling. | Sla op d4.
Nxd4 Ne7: Dekt f5 en maakt ruimte voor het andere paard. | Je paard beschermt de loper.
O-O Nbc6: Alle lichte stukken komen uit. | Nog een paard naar buiten.
= Gelijkwaardig. Ruil op d4 en speel op de c-lijn. | Goed zo! Je stukken staan allemaal klaar.

# shirov | Advance met g4
> Wit valt meteen aan. Blijf rustig en val het centrum aan.
e4 c6 d4 d5 e5 Bf5 Nc3: Bereidt g4 voor.
e6: Dekt d5 en geeft je stelling stevigheid.
g4: Jaagt de loper.
Bg6: De loper blijft achter zijn eigen pionnen in leven.
Nge2: Op weg naar f4 of g3.
c5: De tegenstoot in het centrum is het beste antwoord op een flankaanval.
h4 h5: Houdt de loper in leven.
Nf4 Bh7: De loper wijkt uit en blijft op zijn diagonaal.
= Scherp. Speel ...Pc6 en ...cxd4: wits koning is ook niet veilig.

# ruil | Exchange Variation | k
> Rustig en symmetrisch. Je loper gaat naar g4. | Wit ruilt. Je krijgt een makkelijke stelling.
e4 c6 d4 d5 exd5 cxd5: Sla met de c-pion. | Sla terug met je c-pion.
Bd3 Nc6: Valt d4 aan. | Paard naar buiten, naar d4 kijken.
c3 Nf6: Ontwikkelen. | Nog een paard.
Bf4 Bg4: De loper gaat eruit voor ...e6. | Je loper naar buiten en de dame aanvallen!
Qb3 Qd7: Dekt b7. | Je dame beschermt b7.
--
Nd2 e6: Steunt d5.
Ngf3 Bxf3: Ruilt een verdediger van e5.
Nxf3 Bd6: Ruilt wits actieve loper.
= Een gezonde stelling. Rokeer en speel op de damevleugel met ...a6 en ...b5. | Heel netjes. Speel nu e6 en haal je andere loper eruit.

# panov | Panov Attack: 4.c4
> Wit speelt op een geïsoleerde pion. Je ontwikkelt vlot en blokkeert d5.
e4 c6 d4 d5 exd5 cxd5 c4: Valt d5 aan.
Nf6: Dekt d5.
Nc3 e6: Stevig.
Nf3 Bb4: Pent het paard.
cxd5 Nxd5: Het paard blokkeert.
Bd2 Nc6: Druk op d4.
Bd3 O-O: Koning veilig.
= Je hebt een vast doelwit op d4. Speel ...Pf6 of ...Le7 en houd d5 onder controle.

# fantasy | Fantasy Variation: 3.f3
> Wit wil een groot centrum. Je maakt gebruik van de zwakke diagonaal.
e4 c6 d4 d5 f3: Steunt e4, maar verzwakt de koning.
e6: Rustig en degelijk.
Nc3 Bb4: Pent het paard en voert de druk op e4 op.
Bf4 Ne7: Ontwikkelt zonder f6 te blokkeren.
= Speel ...O-O en daarna ...c5 of ...dxe4 en ...e5 tegen het witte centrum.

# paarden | Two Knights Variation | k
> Wit speelt beide paarden uit. Je pent er een. | Wit komt met twee paarden. Zet er een vast!
e4 c6 Nf3 d5: Gewoon doorgaan. | Val e4 aan.
Nc3 Bg4: Pent het paard. | Je loper zet het paard vast.
h3 Bxf3: Ruil, dan volgt een stevige keten. | Ruil hem.
Qxf3 e6: Dekt d5. | Maak je muur sterk.
d4 Nf6: Valt e4 aan. | Je paard valt e4 aan.
= Wit heeft het loperpaar, jij een stelling zonder zwaktes. | Goed bezig! Jouw muur staat stevig.

# pf3ruil | 2.Pf3 en wit ruilt op d5 | k
> Rustig spel. Jouw loper komt goed naar buiten. | Wit ruilt. Zet je loper lekker buiten!
e4 c6 Nf3 d5 exd5: Ruilt meteen. | Wit ruilt de pionnen.
cxd5: Terug naar het midden. | Pak terug naar het midden.
d4 Nc6: Ontwikkelt en kijkt naar d4. | Je paard kijkt naar d4.
Bb5 Bg4: Zet het paard vast. | Zet het paard vast.
O-O e6: Stevig, en je loper staat al buiten. | Nu pas e6. Je loper is al vrij!
h3 Bh5: Houd de penning. | Blijf naar het paard kijken.
= Speel ...Ld6 en ...Pge7 en rokeer. Je staat gelijk. | Prima! Nu nog rokeren.

# ruilpf3 | Exchange Variation met 4.Pf3 | k
> Wit ruilt en ontwikkelt zijn paard. Daar maak jij gebruik van met ...Lg4. | Het paard op f3? Dat zet jij vast!
e4 c6 d4 d5 exd5 cxd5 Nf3 Nc6 Bd3: Gericht op h7. | De loper kijkt naar h7.
Bg4: Zet het paard vast en drukt op d4. | Zet het paard vast.
c3 e6: Stevig. | Maak plaats voor je andere loper.
O-O Bd6: Op een actief veld. | Je loper kijkt naar de koning van wit.
= Speel ...Pge7 en ...Dc7 en rokeer. | Netjes! Alles staat goed.

# pc3 | Wit speelt 2.Pc3 en ruilt | k
> Wit ontwikkelt en ruilt dan. Jij krijgt een gezond midden. | Wit ruilt. Jij krijgt een mooi midden.
e4 c6 Nc3: Ontwikkelt eerst. | Eerst een paard.
d5: Je vaste zet. | Gewoon jouw zet.
exd5 cxd5: Terug naar het midden. | Pak terug naar het midden.
d4 Nc6: Ontwikkelt. | Je paard naar buiten.
Nf3 Bg4: Zet het paard vast. | Zet het paard vast.
Be2 e6: Stevig, met de loper al buiten. | Nu pas e6.
= Speel ...Pf6 en ...Ld6 en rokeer. | Goed! Je staat stevig.

# doorld3 | Advance: wit ruilt lopers | k
> Wit ruilt zijn goede loper. Dat is prettig voor jou: jouw pionnen staan straks op wit. | Wit ruilt zijn beste loper. Fijn voor jou!
e4 c6 d4 d5 e5 Bf5 Bd3: Biedt een ruil aan. | Wit wil ruilen.
Bxd3: Graag. | Ja graag!
Qxd3 e6: Een stevige keten. | Bouw je muur.
Nf3 c5: Valt d4 aan. | Val het midden aan!
c3 Nc6: Meer druk op d4. | Nog een aanvaller op d4.
= Ruil eerst op d4. Daarna gaat je paard via e7 naar f5 en druk je op d4. | Mooi! Ruil op d4 en val die pion daarna aan met je paarden.
`},
{
  id: "french", naam: "French Defense", kant: "b", zetten: "1.e4 e6 2.d4 d5",
  kort: ["Stevig en strategisch: wit krijgt ruimte, jij valt zijn centrum aan met ...c5.", "Eerst een stevige muur, dan val je het midden van wit aan."],
  plan: [["...c5 tegen d4 en later ...f6 tegen e5.", "Dame naar b6 om d4 en b2 aan te vallen.", "Zoek een goede rol voor de loper op c8."], ["Val d4 aan met c5.", "Je dame op b6 kijkt naar b2 en d4.", "Rokeer en ruil je loper van c8 als het kan."]],
  lijnen: `
# doorschuif | Advance Variation: 3.e5 | k
> Wit sluit het centrum. Alles draait om de pion op d4. | Wit loopt door. Jij valt d4 aan met alles wat je hebt!
e4 e6: De French: ...d5 volgt. | Je maakt je klaar voor d5.
d4 d5: Valt e4 aan. | Val e4 aan!
e5 c5: Valt de basis van de keten aan. | Val d4 aan!
c3 Nc6: Meer druk. | Nog een aanvaller.
Nf3 Qb6: Druk op d4 en b2. | Je dame kijkt naar d4 en b2.
a3: Bereidt b4 voor. | Wit wil b4 spelen.
Nh6: Op weg naar f5. | Je paard gaat naar f5. Daar valt het d4 aan.
b4 cxd4: Ruil op het juiste moment. | Sla op d4.
cxd4 Nf5: Een derde aanvaller op d4. | Nu vallen er drie stukken op d4 aan!
= Wit moet zich verdedigen. Speel ...Ld7, ...Tc8 en ...Le7. | Goed zo! Wit moet steeds zijn pion beschermen.

# milner | Milner-Barry Gambit | k
> Wit offert d4. Eerst ...Ld7, dan pas pakken. | Pas op: er zit een valstrik in deze stelling!
e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3: Laat d4 bijna los. | Wit doet alsof d4 gratis is.
cxd4: Sla eerst. | Sla op d4.
cxd4: Nu lijkt d4 gratis. | Is d4 gratis? Kijk goed!
? Nxd4: Dat is de val: na 7...Pxd4 8.Pxd4 Dxd4 9.Lb5+ verlies je de dame. | Dat is de val! Wit slaat terug, geeft schaak met zijn loper op b5 en pakt je dame.
Bd7: Haalt het schaak op b5 eruit. Nu dreigt ...Pxd4 echt. | Slim! Nu kan wit geen schaak meer geven op b5.
O-O Nxd4: Nu mag het. | Nu mag je hem pakken!
Nxd4 Qxd4: Een pion gewonnen. | Een pion gewonnen!
Nc3 a6: Voorkomt Pb5. | Nu kan het paard niet naar b5.
= Je staat een pion voor. Speel ...Pe7-c6 en breng je dame in veiligheid. | Knap! Je hebt een pion meer en trapte niet in de val.

# ruil | Exchange Variation | k
> Symmetrisch en gelijk. Je loper op c8 is meteen vrij. | Wit ruilt. Nu kan je loper gewoon naar buiten!
e4 e6 d4 d5 exd5 exd5: Sla terug. | Sla terug met je pion.
Nf3 Nf6: Ontwikkelen. | Paard naar buiten.
Bd3 Bd6: Naar h2. | Je loper kijkt naar h2.
O-O O-O: Koning veilig. | Rokeer!
Bg5 Bg4: Doe hetzelfde. | Wat wit kan, kun jij ook!
= Gelijk spel. Speel ...c6 en ...Pbd7. | Heel goed. Alles staat gelijk.

# klassiek | Classical: 3.Pc3 Pf6 | k
> Wit kiest het actiefste veld. Je daagt e4 uit. | Het paard van wit komt naar c3. Jij valt e4 nog een keer aan.
e4 e6 d4 d5 Nc3 Nf6: Tweede aanval op e4. | Nog een aanvaller op e4.
Bg5 Be7: Heft de penning op. | Je loper gaat ertussen.
e5 Nfd7: Naar d7, klaar voor ...c5. | Het paard gaat even terug.
Bxe7 Qxe7: De zwartveldige lopers zijn geruild; de dame ontwikkelt meteen. | Sla terug met je dame.
f4 O-O: Koning veilig. | Rokeer!
Nf3 c5: De tegenstoot. | Val het midden aan!
= Speel ...Pc6 en ...f6 om het witte centrum af te breken. | Goed! Nu ga je het midden van wit slopen.

# steinitz | Steinitz: 4.e5
> Wit schuift meteen door en steunt e5 met f4.
e4 e6 d4 d5 Nc3 Nf6 e5: Neemt ruimte.
Nfd7: Klaar voor ...c5.
f4 c5: Valt d4 aan.
Nf3 Nc6: Meer druk.
Be3 a6: Bereidt ...b5 voor.
Qd2 b5: Ruimte op de damevleugel.
= Jij valt aan op de damevleugel, wit op de koningsvleugel. Ruil op d4 als het je een tempo oplevert.

# tarrasch | Tarrasch Variation: 3.Pd2
> Wit vermijdt de penning. Je opent de stelling en ontwikkelt actief.
e4 e6 d4 d5 Nd2: Laat c3 vrij voor de pion.
c5: Meteen.
exd5 Qxd5: Houdt een gezonde pionnenstructuur.
Ngf3 cxd4: Lokt de loper naar c4.
Bc4 Qd6: Een veilig centraal veld.
O-O Nf6: Ontwikkelen.
Nb3 Nc6: Dekt d4 nog even.
Nbxd4 Nxd4: Ruil een paard.
Nxd4 a6: Voorkomt Pb5 en Lb5+.
= Speel ...Dc7, ...Ld6 en rokeer. Je hebt geen zwaktes.

# kia | King's Indian Attack: 2.d3
> Wit speelt een vast schema zonder d4. Neem zelf het centrum.
e4 e6 d3: Rustig.
d5: Neem je deel van het centrum.
Nd2 Nf6: Ontwikkelen.
Ngf3 c5: Ruimte op de damevleugel.
g3 Nc6: Greep op e5 en d4.
Bg2 Be7: Klaar om te rokeren.
O-O O-O: Koning veilig.
= Wit speelt e5 en valt aan op de koningsvleugel. Jij bent sneller met ...b5-b4 en ...a5.

# pf3ruil | 2.Pf3 en wit ruilt | k
> Een rustige, symmetrische stelling. Ontwikkel actief. | Het bord lijkt een spiegel. Zet je stukken snel neer!
e4 e6 Nf3: Wit wacht met d4. | Eerst een paard.
d5: Je vaste zet. | Gewoon jouw zet.
exd5 exd5: Je loper op c8 is nu vrij. | Pak terug. Je loper is vrij!
d4 Nf6 Bd3 Bd6 O-O O-O
= Dit is de ruilvariant. Speel ...Lg4. | Dit ken je al! Zet nu het paard vast met je loper.

# pf3door | 2.Pf3 en wit schuift door | k
> Schuift wit door, dan val je zijn midden aan met ...c5. | Wit loopt door. Val zijn muur aan!
e4 e6 Nf3 d5 e5: Pakt ruimte. | Wit loopt door.
c5: Valt het midden aan. | Val het midden aan!
c3 Nc6: Ontwikkelt en houdt d4 in de gaten. | Je paard valt het midden aan.
d4 Qb6
= Je bent terug in de Advance Variation, met druk op d4 en b2. | Dit ken je al! Val d4 en b2 aan.

# pc3 | 2.Pc3 en wit ruilt | k
> Wit ontwikkelt en ruilt. Jij ontwikkelt vlot mee. | Wit ruilt. Zet je stukken snel neer!
e4 e6 Nc3: Ontwikkelt eerst. | Eerst een paard.
d5: Je vaste zet. | Gewoon jouw zet.
exd5 exd5: Je loper op c8 is nu vrij. | Pak terug. Je loper is vrij!
d4 Nf6: Ontwikkelt. | Je paard naar buiten.
Nf3 Bd6: Op een actief veld. | Je loper kijkt naar de koning.
Bd3 O-O: Koning veilig. | Rokeer.
O-O c6: Dekt d5, want het paard op c3 valt die pion aan. | Bescherm d5.
= Speel ...Lg4 of ...Te8. Je staat gelijk. | Goed! Je staat stevig.

# doorpf3 | Advance: wit dekt d4 niet
> Wit ontwikkelt in plaats van d4 te dekken. Je slaat en krijgt een sterk midden.
e4 e6 d4 d5 e5 c5 Nf3: Laat d4 los.
cxd4: Sla de pion.
Nxd4 Nc6: Valt d4 en e5 aan.
Nxc6 bxc6: Je krijgt een sterk blok pionnen in het midden.
Bd3 Ne7: Onderweg naar g6 om e5 aan te vallen.
= Speel ...Pg6 en ...Dc7 met druk op e5, en later ...c5.
`},
{
  id: "nimzo", naam: "Nimzo-Indian Defense", kant: "b", zetten: "1.d4 Pf6 2.c4 e6 3.Pc3 Lb4",
  kort: ["Je pent het paard en strijdt om e4. Een van de beste antwoorden op 1.d4, op elk niveau.", "Je loper zet het paard van wit vast. Een echte topopening!"],
  plan: [["Controle over e4 met stukken in plaats van pionnen.", "Ruil op c3 als dat wit dubbelpionnen geeft.", "Daarna het centrum afremmen met ...c5, ...d6 en ...e5."], ["Zet het paard op c3 vast.", "Rokeer snel.", "Val het midden aan met c5 of d5."]],
  lijnen: `
# rubinstein | Rubinstein: 4.e3 | k
> De meest gespeelde opstelling. Je speelt ...d5 en ...c5. | Wit bouwt rustig. Jij rokeert en valt het midden aan.
d4 Nf6: Houdt e4 tegen. | Je paard let op e4.
c4 e6: Maakt de weg vrij voor de loper. | De deur open voor je loper.
Nc3 Bb4: De Nimzo-Indian: het paard is gepend. | Zet het paard vast!
e3 O-O: Koning veilig. | Rokeer!
Bd3 d5: Neemt je deel van het centrum. | Pak je deel van het midden.
Nf3 c5: Valt d4 aan. | Val d4 aan!
O-O Nc6: Nog een aanvaller. | Paard naar buiten.
--
a3 Bxc3: Ruil: wit krijgt dubbelpionnen.
bxc3 dxc4: Lokt de loper weg.
Bxc4 Qc7: Valt c4 indirect aan en bereidt ...e5 voor.
= Je volgende stoot is ...e5. Zo bevrijd je de loper op c8. | Super! Al je stukken doen mee.

# dc2 | Classical: 4.Dc2
> Wit wil geen dubbelpion. Hij krijgt het loperpaar, jij ontwikkeling.
d4 Nf6 c4 e6 Nc3 Bb4 Qc2: Slaat met de dame terug op c3.
O-O: Koning veilig.
a3 Bxc3+: Ruil.
Qxc3 b6: De loper gaat naar b7.
Bg5 Bb7: Controle over e4.
f3 h6: Vraagt de loper wat hij wil.
Bh4 d5: Slaat toe in het centrum voordat e4 komt.
= Je bent verder in ontwikkeling. Speel ...Pbd7 en ...c5.

# samisch | Sämisch: 4.a3 | k
> Wit vraagt je meteen te ruilen. Je speelt tegen de zwakke pion op c4. | Wit jaagt je loper. Ruil hem: de pionnen van wit worden lelijk!
d4 Nf6 c4 e6 Nc3 Bb4 a3: Forceert de ruil. | Wit valt je loper aan.
Bxc3+: Verdubbelt de c-pionnen. | Pak het paard, met schaak!
bxc3 c5: Legt c4 vast. | Nu staan de pionnen van wit vast.
e3 Nc6: Op weg naar a5. | Je paard wil naar a5 en dan c4 aanvallen.
Bd3 O-O: Koning veilig. | Rokeer!
Ne2 b6: ...La6 komt eraan. | Je loper gaat naar a6. Die valt ook c4 aan!
= Val c4 aan met ...La6 en ...Pa5. Die pion is moeilijk te verdedigen. | Goed plan! Alles valt de pion op c4 aan.

# f3 | Wit speelt 4.f3
> Wit wil e4 doordrukken. Je slaat meteen terug in het centrum.
d4 Nf6 c4 e6 Nc3 Bb4 f3: Bereidt e4 voor.
d5: Voorkomt e4.
a3 Bxc3+: Ruil.
bxc3 c5: Druk op het centrum.
cxd5 Nxd5: Valt c3 aan.
= Wit heeft de lopers, jij doelwitten op c3 en d4. Speel ...Dh4+ of ...f5 als het kan.

# leningrad | Leningrad: 4.Lg5
> Wit pent terug. Je jaagt de loper en sluit de stelling.
d4 Nf6 c4 e6 Nc3 Bb4 Bg5: Een tegenpenning.
h6: Vraag het de loper.
Bh4 c5: Valt d4 aan.
d5 d6: Stevig.
e3 Bxc3+: Verdubbelt de pionnen.
bxc3 e5: Sluit het centrum: goed voor paarden, slecht voor lopers.
= Speel ...De7, ...Pbd7 en eventueel ...g5 met ...e4.

# bogo | Wit speelt 3.Pf3 | k
> Wit vermijdt de Nimzo. Je geeft toch schaak op b4: de Bogo-Indian. | Wit zet een ander paard uit. Jouw loper gaat toch naar b4!
d4 Nf6 c4 e6 Nf3: Vermijdt de penning. | Het andere paard.
Bb4+: De Bogo-Indian. | Schaak!
Bd2 Qe7: Dekt de loper en bereidt ...e5 voor. | Je dame beschermt de loper.
g3 Nc6: Greep op e5. | Paard naar buiten.
Bg2 Bxd2+: Ruil op het goede moment. | Ruil de lopers, met schaak.
Nbxd2 d6: Klaar voor ...e5. | Straks speel je e5!
= Rokeer en speel ...e5. Je krijgt een structuur als in de King's Indian, zonder slechte loper. | Netjes! Rokeer en speel dan e5.

# g3 | Wit speelt 3.g3
> De Catalan-opzet. Je geeft schaak om de loper naar een minder goed veld te lokken.
d4 Nf6 c4 e6 g3: De loper gaat naar g2.
Bb4+: Verstoort de opstelling.
Bd2 Be7: De loper op d2 staat minder goed dan op c1.
Bg2 d5: Neemt het centrum.
Nf3 O-O: Koning veilig.
O-O c6: Een vaste muur.
= Stevig. Speel ...Pbd7, ...b6 en ...Lb7 of ...La6.

# pf3 | Wit speelt 4.Pf3 en Lg5 | k
> Wit pent jouw paard terug. Je vraagt de loper wat hij wil en valt d4 aan. | Wit zet ook jouw paard vast. Jaag die loper op!
d4 Nf6 c4 e6 Nc3 Bb4 Nf3: Ontwikkelt gewoon. | Nog een paard.
O-O: Koning veilig. | Rokeer.
Bg5 h6: Vraagt de loper wat hij wil. | Jaag de loper op!
Bh4 c5: Valt d4 aan. | Val het midden aan!
e3 cxd4: Opent het spel. | Ruil in het midden.
exd4 d5: Houdt d4 vast als doelwit. | Zet je pion ernaast.
= Speel ...Pc6 en ...dxc4. De pion op d4 blijft alleen staan. | Sterk! De pion op d4 is nu eenzaam.

# pf3pc3 | 3.Pf3 en daarna Pc3 | k
> Wit zet zijn paard op c3 in plaats van zijn loper op d2. Zo kom je toch in de Nimzo. | Toch weer jouw eigen opening!
d4 Nf6 c4 e6 Nf3 Bb4+ Nc3: Zet het paard ertussen. | Het paard gaat ertussen staan.
O-O e3 d5: Pakt het midden. | Zet je pion in het midden.
Bd3 c5 O-O Nc6
= Je bent terug bij de Rubinstein. | Dit ken je al!

# ld2 | Wit speelt 4.Ld2
> Wit voorkomt dubbele pionnen. Jij ruilt pas als hij erom vraagt.
d4 Nf6 c4 e6 Nc3 Bb4 Bd2: Heft de penning op.
O-O: Koning veilig.
a3 Bxc3: Geef de loper en houd greep op e4.
Bxc3 d5: Houdt e4 tegen. De loper op c3 kijkt nu tegen zijn eigen pion aan.
e3 b6: Je loper gaat naar b7 of a6.
= Speel ...Lb7, ...Pbd7 en ...c5.

# lg5vroeg | Wit speelt 3.Lg5
> Wit pent je paard meteen. Je heft de penning op en neemt het midden.
d4 Nf6 c4 e6 Bg5: Pent het paard.
Be7: Heft de penning op.
Nc3 d5: Pakt het midden.
e3 O-O: Koning veilig.
Nf3 Nbd7: Dekt f6 nog een keer en steunt ...c5.
= Een degelijke stelling. Speel ...b6 en ...Lb7 of ...c5.
`}
];

/* Tekst omzetten naar varianten: { id, naam, kind, intro, na, zetten: [{ san, sleutel, tekst: [v, k] }], kindEinde } */
for (const o of OPENINGEN) {
  const deel = (t) => { const [a, b] = t.split(" | "); return [a.trim(), (b || a).trim()]; };
  const uitleg = {}, fouten = o.fouten = {};
  let l; const lijst = [];
  for (const r of o.lijnen.split("\n").map((x) => x.trim()).filter(Boolean)) {
    if (r[0] === "#") { const [id, naam, k] = r.slice(1).split("|").map((x) => x.trim()); lijst.push(l = { id, naam, kind: !!k, zetten: [], s: Schaak.begin() }); }
    else if (r[0] === ">") l.intro = deel(r.slice(1));
    else if (r[0] === "=") l.na = deel(r.slice(1));
    else if (r[0] === "?") { const p = r.indexOf(":"), z = Schaak.vind(l.s, r.slice(1, p).trim()); if (!z) throw new Error(`${o.id}/${l.id}: fout ${r}`); fouten[Schaak.sleutel(l.s) + Schaak.schrijf(l.s, z)] = deel(r.slice(p + 1)); }
    else if (r === "--") l.kindEinde = l.zetten.length;
    else {
      const p = r.indexOf(":"), wat = (p < 0 ? r : r.slice(0, p)).split(" ");
      wat.forEach((san, i) => {
        const z = Schaak.vind(l.s, san); if (!z) throw new Error(`${o.id}/${l.id}: ${san} kan niet`);
        const voor = Schaak.sleutel(l.s), echt = Schaak.schrijf(l.s, z);
        l.s = Schaak.doe(l.s, z);
        /* Uitleg hoort bij de zet, niet alleen bij de stelling: met een andere volgorde is de laatste zet een andere. */
        const k = Schaak.sleutel(l.s);
        if (p >= 0 && i === wat.length - 1 && !uitleg[k + echt]) uitleg[k + echt] = deel(r.slice(p + 1));
        l.zetten.push({ san: echt, van: z.van, naar: z.naar, voor, na: k });
      });
    }
  }
  for (const v of lijst) { delete v.s; for (const z of v.zetten) z.tekst = uitleg[z.na + z.san] || null; v.kindEinde = v.kindEinde || v.zetten.length; }
  o.lijnen = lijst;
}
