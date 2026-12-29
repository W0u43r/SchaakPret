# SchaakPret

Schaakopeningen leren en oefenen, met een kindermodus (rond 1000) en een volwassenenmodus (rond 1500). Geen server of installatie nodig: open `index.html`, of start `schaakpret` (poort 8748).

- **Leren**: volg de pijl en lees waarom. **Oefenen**: uit het hoofd, met hints. **Herhalen**: zetten komen terug na 1, 3, 7, 14, 30 en 60 dagen; een fout zet een zet terug naar vandaag.
- Voortgang staat in `localStorage` (`schaakpret.v1`), apart per modus.

## Bestanden
- `js/openingen.js` alle varianten en teksten; het formaat staat bovenin
- `js/schaak.js` schaakregels, `js/denk.js` kleine rekenaar die ziet of een foute zet materiaal kost
- `js/bord.js` bord en stukken, `js/opslag.js` voortgang, `js/app.js` schermen

## Controleren na een wijziging in de openingen
    JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
    $JSC test/perft.js                               # schaakregels
    $JSC test/inhoud.js                              # zetten geldig, uitleg aanwezig, geen tegenstrijdige zetten
    $JSC -e 'DUMP=1' test/inhoud.js > dump.txt
    python3 test/stockfish.py <pad naar stockfish> dump.txt cache.json

Stockfish wordt alleen gebruikt om de inhoud te controleren en zit niet in de app. Bij online zetten: `?v=` in `index.html` en `CACHE` in `sw.js` ophogen.

## Stukken
Ontwerp van Colin M.L. Burnett ("cburnett", ook de standaardset van Lichess), licentie CC BY-SA 3.0. Naamsvermelding staat onderaan het beginscherm en moet blijven staan.
