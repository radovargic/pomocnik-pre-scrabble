# Pomocník pre Scrabble

Neoficiálna pomôcka pre slovenský Scrabble, ktorá beží celá v prehliadači.

**Spustiť:** <https://radovargic.github.io/pomocnik-pre-scrabble/>

## Čo vie

- **Overiť slovo:** zistí, či je slovo (alebo viac slov naraz) v slovníku. Znak `?` nahrádza ľubovoľné písmeno, napríklad `ma?a`.
- **Zložiť slová:** nájde všetky slová, ktoré sa dajú zložiť z písmen na stojane, vrátane žolíkov, písmen na doske a kolmého dokladania. Výsledky zoradí podľa bodov alebo dĺžky. Body počíta pre sadu so 100 alebo so 110 kameňmi (verzia „m“).

## Slovník

Aplikácia **neobsahuje žiadne slová**.
Pri prvom spustení otvorí dialóg s postupom:

1. Otvorte stránku <https://www.hramescrabble.sk/web39/index.php/el-sino>.
2. Stiahnite odtiaľ aktuálny súbor so slovníkom pre program El Siňo a uložte ho na disk.
3. Uložený súbor vyberte v dialógu aplikácie (alebo ho doň pretiahnite).

Súbor sa spracuje iba v prehliadači používateľa a nikam sa neodosiela.

Ak ostane zaškrtnuté *Zapamätať slovník v tomto zariadení*, súbor sa uloží do úložiska prehliadača (IndexedDB) a pri ďalšom spustení sa načíta sám.
Uložený slovník sa dá v pätičke aplikácie vymeniť alebo odstrániť.
Prehliadač ho môže zmazať pri nedostatku miesta alebo pri vymazaní dát stránok; vtedy si ho aplikácia vypýta znova.

## Aplikácia v telefóne

Aplikácia sa dá pridať na plochu (PWA) a po prvom otvorení funguje aj bez internetu.

- **Android (Chrome):** v pätičke ťuknite na *Pridať aplikáciu na plochu*, alebo v menu prehliadača zvoľte inštaláciu.
- **iPhone a iPad (Safari):** *Zdieľať → Pridať na plochu*. Slovník načítajte až v aplikácii spustenej z plochy, lebo jej úložisko je oddelené od Safari. Stiahnutý súbor je v aplikácii Súbory v priečinku Stiahnuté (iCloud Drive alebo V mojom iPhone).

Nová verzia aplikácie sa stiahne na pozadí a prejaví sa pri nasledujúcom otvorení.

## Aplikácia pre macOS

Natívne okno (Swift + WKWebView) s tou istou aplikáciou, bez internetu, pre macOS 12 a novší (Apple Silicon aj Intel).
Hotové DMG je v [Releases](../../releases/latest); postup pri prvom spustení je v ňom v `PRECITAJ_MA.txt`.
Zostavenie: `macos/build_dmg.sh` (nastavenia v `macos/app.conf`, potrebuje Xcode Command Line Tools).

## Ako aplikácia vznikla

Program vznikol výhradne pomocou modelu **Claude Opus 5.5 High** (Anthropic) a verejne dostupnej databázy slov Slovenského spolku Scrabble.
Formát databázy (`slsl.dat`) nebol prevzatý z dokumentácie ani z iného programu.
Claude ho odvodil nezávislou analýzou štruktúry samotného dátového súboru, bez použitia ďalších súborov či informácií.
Postup analýzy je zaznamenaný v súbore [`caludeDbAnalysis.txt`](caludeDbAnalysis.txt).

Stručne: súbor je pole 32-bitových čísel, ktoré tvoria komprimovaný graf slov (DAWG).
Každá položka je deväťmiestne desiatkové číslo s poprekladanými číslicami: tri nesú písmeno a príznaky (koniec slova, posledná položka zoznamu), šesť tvorí ukazovateľ na ďalší zoznam, posunutý o konštantu podľa poslednej číslice indexu položky.
Podrobný popis je v komentári dekódera v [`index.html`](index.html).

## Súbory

- [`index.html`](index.html): celá aplikácia v jednom súbore (verzia 1.2), bez externých knižníc.
- [`manifest.webmanifest`](manifest.webmanifest), [`sw.js`](sw.js), [`ikony/`](ikony): inštalácia na plochu a beh bez internetu.
- [`caludeDbAnalysis.txt`](caludeDbAnalysis.txt): záznam postupu, ktorým Claude analyzoval databázu.
- [`disclaimer.txt`](disclaimer.txt): vyhlásenie, ktoré je zobrazené aj na konci aplikácie.

## Vyhlásenie

Táto aplikácia je neoficiálna pomôcka pre hru Scrabble.
SCRABBLE® je registrovaná ochranná známka spoločnosti Mattel, Inc.
Aplikácia pracuje s databázou EL-SINO Slovenského spolku Scrabble; dáta nie sú súčasťou tohto repozitára ani stránky, nahráva si ich sám používateľ.
Tento projekt nie je nijako spojený so spoločnosťou Mattel ani so Slovenským spolkom Scrabble.

## Zaujímavosť

Úplne prvá verzia pomocník vznikla pomocou dekompilácie demo Windows aplikácie "ElSino.exe" ma MacoOS pomocou Claude 5.5. Takáto verzia pomocníka by nebola právne v poriadku. Tak som zacal úplne odznova, len s pouzitím verejne dostupného slovníka slsl.dat. A Calude si prekvapivo (trvalo mu to o dost dlhsie) poradil aj s tym.

## Licencia

Kód aplikácie je zverejnený pod licenciou [MIT](LICENSE).
Licencia sa nevzťahuje na slovník ani na ochranné známky uvedené vyššie.
