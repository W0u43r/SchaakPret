/* Alle openingen. Per regel: "zet zet: uitleg volwassen | uitleg kind". De uitleg hoort bij de laatste zet van de regel.
   "# id | naam | k" begint een variant (k = ook in de kindermodus), "> " is de inleiding, "--" het einde voor kinderen,
   "? zet: " legt een bekende fout uit in de stelling op dat punt, "= " is de afsluiting (volwassen | kind). Uitleg bij een stelling geldt voor alle varianten binnen dezelfde opening. */
const OPENINGEN = [
{
  id: "damegambiet", naam: "Damegambiet", kant: "w", zetten: "1.d4 d5 2.c4",
  kort: ["Je biedt een pion aan om het centrum te veroveren. Zwart kan hem zelden houden.", "Je biedt een pion aan. Zwart mag hem pakken, maar jij krijgt het midden!"],
  plan: [["Druk op d5 en ruimte in het centrum.", "Na de ruil op d5: minderheidsaanval met b4-b5, of e4 doorzetten.", "Slaat zwart op c4, dan win je de pion rustig terug."], ["Maak je baas in het midden.", "Haal je paarden en lopers snel naar buiten.", "Pakt zwart je pion? Rustig blijven, je krijgt hem terug."]],
  lijnen: `
# ruil | Geweigerd: ruilvariant | k
> Zwart verdedigt d5 met een pion. Jij ruilt op d5 en speelt daarna op een duidelijk plan. | Zwart houdt zijn pion vast. Jij ruilt en ontwikkelt je stukken naar goede velden.
d4: Pakt het centrum en opent de weg voor loper en dame. | Zet een pion in het midden en maak ruimte voor je loper.
d5: Zwart neemt ook zijn deel van het centrum. | Zwart wil ook in het midden staan.
c4: Het damegambiet: je valt d5 aan met een flankpion. | Hier is het gambiet! Je valt de pion op d5 aan.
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

# olifant | De olifantenval | k
> Zwart nodigt je uit om een pion te pakken. Dat kost een stuk! Zo speel je rustig door. | Zwart zet een gemene val. Trap er niet in!
d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7: Een val. Na 6.Pxd5? Pxd5! 7.Lxd8 Lb4+ moet je de dame teruggeven en houdt zwart een stuk meer. | Pas op! Neem je nu met je paard op d5, dan slaat zwart terug en geeft hij schaak met zijn loper. Dan verlies je een stuk.
? Nxd5: Dat is de val! Na 6...Pxd5 7.Lxd8 Lb4+ verlies je een stuk. | Dat is de val! Zwart slaat terug en geeft schaak met zijn loper. Dan ben je een stuk kwijt.
e3: Rustig ontwikkelen. De pion op d5 laat je staan. | Heel slim. Je laat de pion staan en ontwikkelt gewoon.
c6: Nu staat d5 stevig. | Zwart verdedigt d5.
Bd3: Terug naar het bekende schema. | Dezelfde goede plek als altijd.
Be7 Qc2: De batterij naar h7. | Weer de batterij: dame en loper kijken naar h7.
O-O Nge2: Je hebt nu dezelfde opstelling als in de ruilvariant. | Je paard gaat naar e2, net als in de ruilvariant.
= Onthoud: het paard op f6 is alleen echt gepend als zwart geen schaak tussendoor heeft. | Goed onthouden: kijk altijd of je tegenstander schaak kan geven voordat je iets pakt.

# aangenomen | Aangenomen damegambiet | k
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

# slavisch | Tegen het Slavisch
> Zwart verdedigt d5 met de c-pion en houdt de loper op c8 vrij. Deze variant is heel betrouwbaar voor beide partijen.
d4 d5 c4 c6: Het Slavisch: d5 is gedekt en de loper op c8 blijft vrij.
Nf3: Soepel, en het voorkomt ...e5.
Nf6 Nc3: Verhoogt de druk op d5.
dxc4 a4: Voorkomt dat zwart c4 met ...b5 verdedigt.
Bf5: De loper is buiten de pionnenketen.
e3: De loper van f1 haalt de pion terug.
e6 Bxc4: Pion terug, ontwikkeling in orde.
Bb4 O-O: Koning veilig. Nu wil je e4 doorzetten.
O-O Qe2: Steunt e3-e4 en maakt d1 vrij voor een toren.
= Je grote plan is e3-e4. Zwart probeert dat zo lang mogelijk tegen te houden.

# albin | Albins tegengambiet
> Zwart offert zelf een pion met ...e5. Met g3 en Lg2 sta je prettig.
d4 d5 c4 e5: Albins tegengambiet: zwart wil een vervelende pion op d4.
dxe5: Aannemen is het best.
d4: Deze pion snijdt je stelling in tweeën. Speel nu nooit 4.e3? vanwege 4...Lb4+ met een bekende val.
? e3: Hier zit een bekende val: 4...Lb4+ 5.Ld2 dxe3! en 6.Lxb4? exf2+ is heel slecht voor wit.
Nf3: Valt d4 aan en dekt e5.
Nc6 g3: De loper op g2 gaat de lange diagonaal beheersen.
Be6 Nbd2: Dekt c4 en kan later naar b3.
Qd7 Bg2: Mikt op de damevleugel, waar zwart zijn koning vaak neerzet.
O-O-O O-O: Jouw aanval op de damevleugel is meestal sneller.
= Val aan met a3, b4 en Da4. Je loper op g2 kijkt recht naar de zwarte koning.
`},
{
  id: "catalaans", naam: "Catalaans", kant: "w", zetten: "1.d4 Pf6 2.c4 e6 3.g3",
  kort: ["Damegambiet met een loper op g2. Langdurige druk over de lange diagonaal.", "Je loper gaat naar g2 en kijkt over het hele bord. Een superkijker!"],
  plan: [["De loper op g2 drukt op d5 en b7.", "Pion op c4 weg? Win hem terug met Dc2 of Da4.", "In gesloten stellingen: e2-e4 doorzetten."], ["Zet je loper op g2. Hij kijkt over het hele bord.", "Rokeer snel.", "Pion op c4 kwijt? Haal hem terug met je dame."]],
  lijnen: `
# open | Open Catalaans | k
> De hoofdvariant: zwart slaat op c4 en jij wint de pion terug met de dame. | Zwart pakt de pion op c4. Jij haalt hem terug met je dame.
d4: Eerst het centrum. | Begin in het midden.
Nf6: Zwart houdt e4 tegen. | Zwart wil niet dat je e4 speelt.
c4: Pakt ruimte. | Nog meer ruimte in het midden.
e6 g3: Dit is het Catalaans: de loper gaat naar g2. | Dit is het Catalaans! Je maakt een mooi plekje voor je loper.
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

# gesloten | Gesloten Catalaans | k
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
`},
{
  id: "portugees", naam: "Portugees gambiet", kant: "b", zetten: "1.e4 d5 2.exd5 Pf6 3.d4 Lg4",
  kort: ["Scherp antwoord op 1.e4 vanuit het Scandinavisch. Objectief riskant, maar in de praktijk erg lastig voor wit.", "Een verrassing tegen e4! Je geeft een pion en valt snel aan."],
  plan: [["Tempo boven materiaal: ontwikkel met dreigingen.", "Druk op d4, vaak met de lange rokade.", "Speelt wit hebberig, open dan de e-lijn."], ["Haal je stukken supersnel naar buiten.", "Rokeer vaak naar de lange kant.", "Val de witte koning aan als hij in het midden staat."]],
  lijnen: `
# pf3 | Wit speelt Pf3 | k
> De meest natuurlijke reactie van wit. Je wint de pion terug met snelle ontwikkeling. | Wit zet zijn paard ertussen. Jij pakt je pion terug.
e4 d5: Scandinavisch: je valt e4 meteen aan. | Val de pion meteen aan!
exd5 Nf6: Je slaat niet meteen terug, maar ontwikkelt eerst. | Nog niet terugslaan. Eerst je paard naar buiten!
d4: Wit bouwt aan het centrum. | Wit pakt het midden.
Bg4: Het Portugees gambiet: je valt de dame aan. | Dit is het Portugees gambiet! Je loper valt de dame aan.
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

# c4ijs | Wit speelt 3.c4: IJslands gambiet | k
> Wit dekt de pion met c4. Jij gooit het centrum open met ...e6. | Wit verdedigt zijn pion. Jij maakt alles open!
e4 d5 exd5 Nf6 c4: Wit houdt de pion vast. | Wit verdedigt de pion.
e6: Het IJslands gambiet: ontwikkeling voor een pion. | Geef een pion en open de lijnen!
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

# e5 | Wit slaat niet: 2.e5 | k
> Wit schuift door. Jij krijgt een prettige stelling met je loper buiten de pionnen. | Wit slaat niet, maar loopt door. Prima voor jou!
e4 d5 e5: Wit schuift door in plaats van te slaan. | Wit loopt langs je pion.
Bf5: Eerst de loper naar buiten, dan pas ...e6. | Eerst je loper naar buiten! Anders zit hij straks opgesloten.
d4 e6: Stevig, en de loper staat al buiten. | Nu pas e6. Je loper is al vrij.
Nf3 c5: Val de basis van de keten aan: d4. | Val de pion op d4 aan. Die houdt alles bij elkaar.
c3 Nc6: Nog meer druk op d4. | Nog een aanvaller op d4.
Be2 Qb6: Drukt op d4 en b2. | Je dame valt d4 en b2 aan.
= Een goede versie van het Frans: jouw loper op f5 staat vrij. | Heel sterk! Drie aanvallers kijken naar d4.
`},
{
  id: "koningsindisch", naam: "Koningsindisch", kant: "b", zetten: "1.d4 Pf6 2.c4 g6 3.Pc3 Lg7",
  kort: ["Je laat wit het centrum bouwen en valt het daarna aan. Vaak eindigt dat in een koningsaanval.", "Laat wit het midden maar pakken. Daarna val jij aan!"],
  plan: [["Centrum gesloten met d5? Dan ...f5 en aanvallen op de koningsvleugel.", "De loper op g7 is je belangrijkste stuk.", "Na ...e5 of ...c5 bijt je in het witte centrum."], ["Je koning woont veilig achter je loper op g7.", "Val het midden aan met e5.", "Is het midden dicht? Storm dan met je f- en g-pion naar voren!"]],
  lijnen: `
# klassiek | Klassiek: de grote pionnenstorm | k
> De beroemdste stelling: wit valt links aan, jij stormt op de koning af. | Wit gaat links aanvallen. Jij gaat rechts op de koning af!
d4 Nf6: Voorkomt e4 en houdt je opties open. | Je paard kijkt naar e4.
c4 g6: Maakt plaats voor de loper op g7. | Je maakt een plekje voor je loper.
Nc3 Bg7: De Koningsindische loper kijkt over de lange diagonaal. | Je loper kijkt over het hele bord.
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

# ruil | Wit ruilt op e5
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

# samisch | Sämisch: wit speelt f3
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

# vier | Vierpionnenaanval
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

# fianchetto | Wit speelt ook g3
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

# londen | Tegen het Londen-systeem | k
> Heel populair op clubniveau. Jouw vaste opstelling werkt gewoon. | Veel mensen spelen dit. Jij zet gewoon je eigen huisje neer!
d4 Nf6 Nf3 g6: Je vaste opstelling. | Maak weer een plekje voor je loper.
Bf4: Het Londen-systeem: loper buiten de pionnen. | De loper van wit staat al buiten.
Bg7: De loper op zijn vaste plek. | Loper op zijn vaste plek.
e3 O-O: Koning veilig. | Je koning is veilig.
Be2 d6: Bijt op de loper van f4 en bereidt ...e5 voor. | Je pion houdt de loper op f4 tegen.
h3: Geeft de loper een schuilplaats op h2. | Wit maakt een schuilplek voor zijn loper.
Nbd7: Steunt ...e5. | Je paard helpt om e5 te spelen.
O-O Qe8: Een handige zet: de dame steunt ...e5. | Een slimme damezet: ze helpt met e5.
c4 e5: Je stoot door, met tempo op de loper. | Vooruit! En je valt de loper aan.
Bh2 Ne4: Actief: het paard staat sterk in het centrum. | Je paard springt naar het midden.
= Je kunt verder met ...f5 en een aanval op de koningsvleugel. | Goed zo! Jouw stukken staan klaar voor de aanval.
`},
{
  id: "siciliaans", naam: "Siciliaans: de Draak", kant: "b", zetten: "1.e4 c5 2.Pf3 d6 3.d4 cxd4 4.Pxd4 Pf6 5.Pc3 g6",
  kort: ["Strijdlustig antwoord op 1.e4. Met de Draak krijg je dezelfde loper op g7 als in het Koningsindisch.", "Vecht terug tegen e4! Je loper op g7 is een echte draak."],
  plan: [["De halfopen c-lijn is van jou: toren naar c8.", "De loper op g7 drukt op de lange diagonaal.", "Een goed moment voor ...d5 lost bijna alles op."], ["Je loper op g7 is de draak. Hij spuwt vuur over het hele bord!", "Zet je toren op c8.", "Rokeer op tijd."]],
  lijnen: `
# joegoslavisch | Joegoslavische aanval | k
> De scherpste variant: wit rokeert lang en stormt met de h-pion. Jij valt aan over de c-lijn. | De spannendste! Allebei vallen jullie de koning aan.
e4 c5: Je vecht om d4 vanaf de zijkant. | Je pakt het midden vanaf de zijkant aan.
Nf3 d6: Dekt e5 en opent de loper op c8. | Je pion bewaakt e5.
d4 cxd4: Je ruilt een flankpion voor een centrumpion. | Ruil! Jij houdt twee pionnen in het midden.
Nxd4 Nf6: Valt e4 aan en dwingt Pc3. | Val de pion op e4 aan.
Nc3 g6: De Draak: de loper gaat naar g7. | De draak komt eraan!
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

# klassiek | Klassiek met Le2 | k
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

# lb5 | Moskou: 3.Lb5+ | k
> Wit vermijdt de Draak met een schaakje. | Wit geeft meteen schaak. Geen paniek!
e4 c5 Nf3 d6 Bb5+: Vermijdt de scherpe theorie. | Schaak!
Bd7: De eenvoudigste oplossing. | Zet je loper ertussen.
Bxd7+ Qxd7: Ontwikkelt met de dame, het paard kan naar c6. | Sla terug met je dame.
c4: Wit wil een muur met c4 en e4. | Wit pakt ruimte.
Nf6: Valt e4 aan. | Val e4 aan.
Nc3 g6: Terug naar de vertrouwde loper op g7. | Ook hier krijg je je draak!
d4 cxd4: Ruilen in het centrum. | Ruil in het midden.
Nxd4 Bg7: Je vaste opstelling staat. | Je draak staat klaar.
= Speel ...0-0, ...Pc6 en eventueel ...a6 met ...b5. | Nu nog rokeren en je paard naar c6. Dan sta je prima.

# alapin | Alapin: 2.c3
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

# gesloten | Gesloten Siciliaans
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

# loperc4 | Beginnersaanval: 2.Lc4 | k
> Op lager niveau zie je dit constant. Zet de loper op c4 voor schut. | Deze zie je heel vaak! Jij weet wat je moet doen.
e4 c5 Bc4: Mikt op f7, maar staat hier niet goed. | Wit kijkt naar f7.
e6: Sluit de diagonaal en bereidt ...d5 voor. | Deur dicht! De loper kijkt nu tegen een muur.
Nc3 Nf6: Ontwikkelt en steunt ...d5. | Paard naar buiten. Straks speel je d5.
d3 d5: Wint tijd door de loper aan te vallen. | Val de loper aan met je pion!
exd5 exd5: Het centrum is van jou. | Terugslaan. De loper moet weer weg!
Bb3 Be7: Rustig ontwikkelen en rokeren. Let op de dreiging Lg5. | Nog een stuk naar buiten. Nu kun je rokeren.
= Je hebt een mooi centrum en wit heeft tijd verloren. | Top! Jij bent de baas in het midden.

# morra | Smith-Morra-gambiet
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
`},
{
  id: "slavisch", naam: "Slavisch", kant: "b", zetten: "1.d4 d5 2.c4 c6",
  kort: ["Oersolide tegen 1.d4. Je dekt d5 zonder je loper op c8 op te sluiten.", "Bouw een stevige muur, en je loper mag toch naar buiten!"],
  plan: [["Loper naar f5, dan pas ...e6.", "Op c4 slaan als wit Pc3 en Pf3 heeft gespeeld.", "Later vrijmaken met ...c5 of ...e5."], ["Maak een muur met c6 en d5.", "Eerst je loper naar f5, dan pas e6.", "Rokeer en val dan het midden aan."]],
  lijnen: `
# hoofd | Hoofdvariant met ...Lf5 | k
> Je slaat op c4, wit voorkomt ...b5 en jouw loper komt vrij naar f5. | Pak de pion en breng je loper naar buiten.
d4 d5: Je neemt je deel van het centrum. | Jij wilt ook in het midden staan.
c4 c6: Slavisch: dekt d5 en houdt de loper op c8 vrij. | Je bouwt een muur. En de loper op c8 kan er nog uit!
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

# ruil | Ruilvariant | k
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

# geller | Wit offert met e4-e5
> Scherp: wit geeft een pion voor een groot centrum en aanval.
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e4: Wit laat c4 schieten voor het centrum.
b5: Houdt de pluspion.
e5 Nd5: Het paard staat centraal.
a4 e6: Dekt d5 en maakt je stelling compact.
axb5 Nxc3: Haalt eerst een aanvaller weg.
bxc3 cxb5: Je houdt een pion meer.
Ng5 Bb7: Zet de loper op de lange diagonaal en dekt e4.
= Je staat een pion voor, maar moet oppassen met Dh5 en Df3. Ontwikkel snel met ...Dd7 of ...Le7.

# londen | Tegen het Londen-systeem | k
> Wit speelt Lf4 zonder c4. Val b2 en d4 meteen aan. | Heel populair! Jij valt de pion op b2 aan.
d4 d5 Bf4: Het Londen-systeem. De pion op b2 mist nu zijn verdediger. | De loper is weg van b2. Onthoud dat!
Nf6: Ontwikkelen. | Paard naar buiten.
e3 c5: Val d4 meteen aan. | Val het midden aan!
c3 Nc6: Meer druk op d4. | Nog een aanvaller op d4.
Nf3 Qb6: Valt b2 aan. | Je dame valt b2 aan!
Qb3: Wit biedt dameruil aan. | Wit zet zijn dame ertussen.
c4: Wint ruimte met tempo. | Jaag de dame weg!
Qc2 Bf5: Een mooie truc: na 8.Dxf5? Dxb2 verliest wit de toren op a1. | Boem! Pakt wit je loper, dan pak jij op b2 en daarna de toren op a1.
= Wit moet passief 8.Dc1 spelen. Jij hebt ruimte en een vlotte ontwikkeling. | Wat een mooie truc. Jouw loper lijkt gratis, maar dat is hij niet!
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
        const k = Schaak.sleutel(l.s);
        if (p >= 0 && i === wat.length - 1 && !uitleg[k]) uitleg[k] = deel(r.slice(p + 1));
        l.zetten.push({ san: echt, van: z.van, naar: z.naar, voor, na: k });
      });
    }
  }
  for (const v of lijst) { delete v.s; for (const z of v.zetten) z.tekst = uitleg[z.na] || null; v.kindEinde = v.kindEinde || v.zetten.length; }
  o.lijnen = lijst;
}
