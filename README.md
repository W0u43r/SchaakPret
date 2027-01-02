# SchaakPret

Leren schaken en openingen oefenen, met een eigen plek voor elke speler. Start `schaakpret` (poort 8748) of open `SchaakPret.app` op de Mac.

- **Leren**: volg de pijl en lees waarom. **Oefenen**: uit het hoofd, met hints. **Herhalen**: zetten komen terug na 1, 3, 7, 14, 30 en 60 dagen; een fout zet een zet terug naar vandaag.
- Voortgang staat in `localStorage` (`schaakpret.v1`), apart per speler. De spelers `volw` en `kind` komen uit de eerste versie.
- **Leerpad** (`js/leerpad.js`): zeventien werelden van beginner tot expert, elk met levels en een eindbaas. Een korte toets bepaalt waar je begint. Een wereld gaat open door de indeling, door alle levels van de vorige wereld of door de vorige baas te verslaan.
- **Openingen**: twintig openingen met Engelse namen; per speler kies je tot welke zet je oefent. Alle varianten twee keer foutloos door elkaar geeft drie sterren en de badge "onder de knie"; een tussenstand blijft bewaard.

## Bestanden
- `js/openingen.js` alle varianten en teksten; het formaat staat bovenin
- `js/evaluaties.js` evaluatie van elke stand in de varianten, voor de balk naast het bord (gemaakt door `test/evaluaties.js`)
- `js/maia.js` kansen op zetten van de tegenstander per rating (600 tot 2600), vooraf berekend met Maia-3; opnieuw maken met `test/maia/maak.sh`
- `js/straf.js` veelgemaakte fouten van tegenstanders met het beste antwoord (Maia kiest wat vaak gespeeld wordt, Stockfish wat fout is), ook uit `test/maia/maak.sh`
- `js/voorbeelden.js` kort voorbeeld op het bord voor een nieuw thema, per level
- `js/naspelen.js` door een partij of opgave lopen met evaluatie, en foute zetten in opgaven terugkijken
- `js/waarschijnlijk.js` een opening oefenen tegen de reeksen die op de gekozen rating het vaakst voorkomen
- `js/planoefen.js` de oefening Wat is je plan? met de vragen uit `js/planvragen.js` (nagerekend met Stockfish)
- `js/eigen.js` leren van je eigen partijen: waar een Lichess-partij de geleerde opening verliet, door jou of door je tegenstander
- `js/oefenpartij.js` hele partij vanuit een opening tegen een tegenstander met menselijke fouten (Maia in bekende stellingen, daarna Stockfish met een kans op vergissingen per rating), en de zwakke punten uit eigen partijen met de levels die daarbij horen
- `js/ookgoed.js` zetten die in een opgave even goed zijn als de oplossing (nagerekend met Stockfish)
- `js/landschap.js` tekeningen boven de werelden
- `js/regels.js` leerspelletjes, `js/opgaven.js` hun opgaven (gemaakt door `test/maak-levels.js`), `js/stellingen.js` 333 stellingen, de meeste uit eigen partijen, nagerekend met Stockfish; `js/stellingen-extra.js` 403 stellingen uit oefenpartijen van Stockfish tegen zichzelf, `js/stellingen-club.js` stellingen voor clubspelers, `js/plannen.js` opgaven over plannen maken
- `js/schaak.js` schaakregels, `js/denk.js` kleine rekenaar die ziet of een foute zet materiaal kost
- `js/motor.js` Stockfish in een worker (`motor/`), `js/partijen.js` Lichess-partijen, fouten zoeken en doorspelen na een variant (oordeel per zet, zet terug, partij bekijken)
- Pagina `#/partijen/<tempo>/tegen-<opening>`: antwoorden van tegenstanders, eigen score, advies uit de app (anders Stockfish) en de stand na tien zetten
- `js/uitleg.js` zegt waarom een zet goed is (alleen narekenbare redenen); controle: `jsc test/uitleg.js`
- `mac-app/bouw.sh` bouwt `SchaakPret.app`; na elke wijziging opnieuw draaien
- `js/bord.js` bord en stukken, `js/opslag.js` voortgang, `js/app.js` schermen

## Controleren na een wijziging in de openingen
    JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
    $JSC test/perft.js                               # schaakregels
    $JSC test/inhoud.js                              # zetten geldig, uitleg aanwezig, geen tegenstrijdige zetten
    $JSC -e 'DUMP=1' test/inhoud.js > dump.txt
    $JSC test/beginnen.js                            # opgaven over de basisprincipes (js/beginnen.js en js/plannen.js)
    $JSC test/leerpad.js                             # elke opgave oplosbaar, indeling klopt
    python3 test/stockfish.py <pad naar stockfish> dump.txt cache.json
    $JSC -e 'CACHE="cache.json"' test/evaluaties.js > ev.js && mv ev.js js/evaluaties.js

`test/robot.js` in de browser laden speelt levels en potjes vanzelf (`Robot.level("#/pad/0/0")`, `Robot.partijtje("#/pad/0/baas")`).

Hiervoor is de gewone Stockfish voor de Mac nodig, niet de browserversie uit `motor/`. Bij online zetten: `?v=` in `index.html` en `CACHE` in `sw.js` ophogen.

## Stukken
Ontwerp van Colin M.L. Burnett ("cburnett", ook de standaardset van Lichess), licentie CC BY-SA 3.0. Naamsvermelding staat onderaan het beginscherm en moet blijven staan.

## Weergave
Licht of donker volgt het apparaat, tot iemand de knop in de kop gebruikt. Kleuren staan bovenin `css/stijl.css`.

## Maia
Maia-3 van CSSLab (Universiteit van Toronto) voorspelt welke zet een mens van een bepaalde rating speelt; code en model onder (A)GPL-3.0, bron: https://github.com/CSSLab/maia3 en https://github.com/CSSLab/maia-platform-frontend. In de app zitten alleen de uitkomsten, niet het model.

## Synchroniseren
`js/sync.js` bewaart spelers en voortgang in een geheime gist (`schaakpret.json`) in het GitHub-account van de gebruiker, na koppelen met een code met alleen het recht `gist` (Spelers, Synchroniseren). De code staat alleen in de opslag van dat apparaat. Lichess-partijen gaan niet mee; die haalt elk apparaat zelf op. Test: `$JSC test/sync.js`.

## Lichess
Partijen komen van `https://lichess.org/api/games/user/<naam>` (openbaar, geen inlog; werkt vanuit de browser, vanaf de opdrachtregel geeft Lichess 404). Nieuwe partijen komen vanzelf binnen bij het openen van de pagina. Maximaal 200 rapid en 200 blitz, altijd gescheiden. Vooraf ingevulde namen staan in `js/namen.js`. Opslag: `schaakpret.partijen.<speler>`. Foutgrenzen als bij Lichess: verlies aan winstkans van 0,2 (fout) en 0,3 (blunder).

## Stockfish
`motor/` bevat Stockfish.js 19 lite (single-threaded), GPLv3, bron: https://github.com/nmrugg/stockfish.js/releases/tag/v19.0.2
