# Pomocník pre Scrabble

Neoficiálna pomôcka pre slovenský Scrabble, ktorá beží celá v prehliadači.

**Spustiť:** <https://radovargic.github.io/pomocnik-pre-scrabble/>

## Čo vie

- **Overiť slovo:** zistí, či je slovo (alebo viac slov naraz) v slovníku. Znak `?` nahrádza ľubovoľné písmeno, napríklad `ma?a`.
- **Zložiť slová:** nájde všetky slová, ktoré sa dajú zložiť z písmen na stojane, vrátane žolíkov, písmen na doske a kolmého dokladania. Výsledky zoradí podľa bodov alebo dĺžky.

## Slovník

Aplikácia **neobsahuje žiadne slová**.
Pri spustení otvorí dialóg s postupom:

1. Otvorte stránku <https://www.hramescrabble.sk/web39/index.php/el-sino>.
2. Stiahnite odtiaľ aktuálny súbor so slovníkom pre program El Siňo a uložte ho na disk.
3. Uložený súbor vyberte v dialógu aplikácie (alebo ho doň pretiahnite).

Súbor sa spracuje iba v prehliadači používateľa a nikam sa neodosiela.

## Ako aplikácia vznikla

Program vznikol výhradne pomocou modelu **Claude Opus 5.5 High** (Anthropic) a verejne dostupnej databázy slov Slovenského spolku Scrabble.
Formát databázy (`slsl.dat`) nebol prevzatý z dokumentácie ani z iného programu.
Claude ho odvodil nezávislou analýzou štruktúry samotného dátového súboru, bez použitia ďalších súborov či informácií.
Postup analýzy je zaznamenaný v súbore [`caludeDbAnalysis.txt`](caludeDbAnalysis.txt).

Stručne: súbor je pole 32-bitových čísel, ktoré tvoria komprimovaný graf slov (DAWG).
Každá položka je deväťmiestne desiatkové číslo s poprekladanými číslicami: tri nesú písmeno a príznaky (koniec slova, posledná položka zoznamu), šesť tvorí ukazovateľ na ďalší zoznam, posunutý o konštantu podľa poslednej číslice indexu položky.
Podrobný popis je v komentári dekódera v [`index.html`](index.html).

## Súbory

- [`index.html`](index.html): celá aplikácia v jednom súbore (verzia 1.1), bez externých knižníc.
- [`caludeDbAnalysis.txt`](caludeDbAnalysis.txt): záznam postupu, ktorým Claude analyzoval databázu.
- [`disclaimer.txt`](disclaimer.txt): vyhlásenie, ktoré je zobrazené aj na konci aplikácie.

## Vyhlásenie

Táto aplikácia je neoficiálna pomôcka pre hru Scrabble.
SCRABBLE® je registrovaná ochranná známka spoločnosti Mattel, Inc.
Aplikácia pracuje s databázou EL-SINO Slovenského spolku Scrabble; dáta nie sú súčasťou tohto repozitára ani stránky, nahráva si ich sám používateľ.
Tento projekt nie je nijako spojený so spoločnosťou Mattel ani so Slovenským spolkom Scrabble.

## Zaujímavosť

Úplne prvá verzia pomocník vznikla pomocou dekompilácie demo Windows aplikácie "ElSino.exe" ma MacoOS pomocou Claude 5.5. Takáto verzia pomocníka by nebola právne v poriadku. Tak som zacal úplne odznova, len s pouzitím vrejne dostupného slovníka slsl.dat. A Calude si prekvapivo (trvalo mu to o dost dlhsie) poradil aj s tym.

## Licencia

Kód aplikácie je zverejnený pod licenciou [MIT](LICENSE).
Licencia sa nevzťahuje na slovník ani na ochranné známky uvedené vyššie.
