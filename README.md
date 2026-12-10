# 🇳🇴 Lær norsk – norština od nuly

Webová aplikace na učení norštiny pro Čechy, kteří začínají úplně od začátku.

## Co v ní je
- **176 lekcí, přes 3300 slovíček a frází** od úplných základů po **B1 a B2** (domácnost, příroda, geografie, doprava, práce, úřady, peníze, zdraví, právo, historie, věda, životní prostředí, idiomy a slang) a **plán na 48 týdnů** – 12 týdnů na každou úroveň A1, A2, B1 a B2: spisovná norština (bokmål), přibližná výslovnost psaná česky a **hovorový tvar**, jak Norové opravdu mluví
- **18 dialogů** z běžného života od A1 po B2 (pohovor, prohlídka bytu, debata u večeře, vyjednávání o platu…) s poslechem a otázkami
- **Čtení**: 7 norských pověstí (Tři kozlové Bruse, Askeladden, Huldra, Nøkken, Thor…) s ilustracemi a 6 textů ze života (inzerát, jídelní lístek, předpověď počasí…), 6 pokročilejších textů B1–B2 (komentář, debatní článek, reklamace, janteloven…), vše s překladem po větách a předčítáním
- **Slovník** s vyhledáváním česky i norsky a **množné číslo** u podstatných jmen
- **Kontrolní test** na konci každého týdne plánu
- **Výslovnost** s ukázkami (å, ø, æ, kj, skj…)
- **Hovorová norština**: zkratky, slang, citoslovce a tabulka nářečí
- **Průvodce gramatikou**: 32 kapitol od A1 po B2 (množné číslo po skupinách, slovosled, časy, trpný rod, nepřímá řeč, částice jo/da/vel/nok…), každá s tabulkami, příklady k poslechu, častými chybami a vlastním kvízem + tabulka nepravidelných sloves
- **17 cvičení**: množné číslo, slovesné tvary, určitý tvar, kartičky s chytrým opakováním, kvíz, psaní, diktát, poslech, spojovačka na čas, skládání vět, doplň větu, slovosled, člen en/ei/et, spisovně × hovorově, Bleskovka, Pravda, nebo lež? a šibenice Kozel a troll
- **Trénink na míru**: sešit chyb, vlastní a oblíbená slovíčka, čísla, ceny, hodiny a data, rozlišování podobných zvuků (lys × lus)
- **Rozhovory na výběr**: 5 situací (kavárna, soused, obchod, lékař, nádraží), kde odpovídáš ty a rozhovor se větví
- **Poslech bez rukou** do sluchátek, **překlad celých vět**, **gramatická cvičení** (předložky, přídavná jména, zájmena) a **závěrečné testy A1, A2, B1 a B2** podle stavby oficiální zkoušky Norskprøven (čtení, poslech, gramatika, psaní, ústní část)
- XP, 36 úrovní (až do milionu XP), série dní, denní cíl, 116 odznaků v 7 kategoriích a přehled posledních 7 dní
- **Přihlášení e-mailem** (Firebase): postup se zálohuje a je stejný v počítači i v mobilu
- Kultura: koselig, dugnad, hytte, 17. mai…

Výslovnost přehrává hlas zabudovaný v prohlížeči (Web Speech API). Nejlépe zní v **Microsoft Edge**, který má norské hlasy zdarma.

## Spuštění
Stačí otevřít `index.html` v prohlížeči. Nepotřebuje server ani instalaci.

## Zveřejnění na GitHub Pages
1. Na GitHubu vytvoř nový repozitář (např. `laer-norsk`).
2. Nahraj do něj všechny soubory (`index.html`, složky `css` a `js`).
3. V repozitáři otevři **Settings → Pages**, jako *Source* zvol **Deploy from a branch**, větev `main` a složku `/ (root)`.
4. Za minutu bude aplikace na `https://<tvoje-jmeno>.github.io/laer-norsk/`.

## Přidání slovíček
Všechna data jsou v `js/data.js`. Každé slovíčko vypadá takhle:
```js
["et hus", "dům", "hús", "hovorový tvar", "poznámka"]
```

## Licence
Aplikace je zveřejněná pod licencí **MIT** (viz soubor [LICENSE](LICENSE)). Můžeš ji volně používat, upravovat i šířit, jen v ní ponech informaci o autorství a licenci.

Všechna slovíčka, fráze a texty jsou napsané pro tento projekt. Odkazy na externí zdroje (50LANGUAGES, Ordbøkene, NRK, Klar Tale) jsou jen odkazy, jejich obsah patří jejich autorům.
