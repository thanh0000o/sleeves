# Platenzoeker

Zoekt in de kast van één Vinted-verkoper en toont welke cd's en platen bij je Discogs passen.

Op de pagina van een verkoper verschijnt rechtsonder een venster met een zoekbalk. Typ een naam, en met de pijltjes spring je van treffer naar treffer. Met je Discogs erbij krijgt elke plaat een kleur:

| Kleur | Naam | Wat het betekent |
| --- | --- | --- |
| Rood | Gezocht | staat op je wantlist of op je eigen zoeklijst |
| Blauw | Artiest | een artiest die je al hebt of zoekt, maar een andere plaat |
| Groen | Label | een label waar je minstens twee platen van hebt of zoekt, als de stijl ook past |
| Paars | Jouw smaak | een plaat in jouw stijlen, ook van iemand die je niet kent |
| Grijs | Heb je al | zit in je collectie |

Bij elke plaat staan twee links: naar de advertentie op Vinted en naar de pagina van die plaat op Discogs. Daar kun je meestal luisteren en zien wat ze waard is. Kent het script de juiste uitgave niet, dan opent de link de zoekresultaten op Discogs.

## Installeren op de computer

1. Installeer [Tampermonkey](https://www.tampermonkey.net/) in je browser.
2. In Chrome: klik rechts op het icoon, kies "Extensie beheren" en laat gebruikersscripts toe.
3. Maak in Tampermonkey een nieuw script, wis wat er staat en plak de inhoud van `platenzoeker.user.js` erin. Bewaar met Ctrl+S.
4. Maak op Discogs een token bij [Developers](https://www.discogs.com/settings/developers).
5. Open een verkoper op Vinted, klik op "Instellen", plak je token en klik op "Verbinden".

Iedereen gebruikt zijn eigen token. Zet een token nooit in deze repo en stuur het niet door: wie het heeft, kan bij je Discogs-gegevens.

## Hoe de tips werken

Het script telt welke stijlen en labels je het meest hebt. Je sterren op Discogs tellen mee: vijf sterren weegt dubbel, een of twee sterren telt niet. Bij "Instellen" kun je stijlen invullen die altijd zwaar tellen. Verwante stijlen tellen mee: wie veel jungle heeft, ziet ook breakcore. Titels die het niet herkent, zoekt het een voor een op bij Discogs: eerst de volledige titel, dan korter, en anders kijkt het wat de artiest meestal maakt. Dat gaat aan ongeveer 55 per minuut, omdat Discogs er hoogstens 60 toelaat.

## Goed om te weten

- Scroll eerst helemaal naar beneden op de pagina van de verkoper. Het script leest alleen wat Vinted al geladen heeft, en toont hoever je bent.
- Het venster bestaat in het Nederlands, Engels, Duits en Frans. Kies je taal bij "Instellen".
- Het kijkt naar titels. Een "lot van 50 cd's" met de namen op de foto vindt het niet.
- Vinted verbiedt in zijn voorwaarden externe software die het niet zelf toelaat. Dit script haalt zelf niets op bij Vinted, maar gebruik is op eigen risico.
- Gegevens van Discogs worden na zes uur vernieuwd, zoals hun voorwaarden vragen. Data provided by Discogs.

## Testen

`node test/titels.js`, `node test/smaak.js` en `node test/winkel.js` controleren de regels. `python3 test/browser.py` draait het script in een echte browser op een nagebouwde verkoperspagina (Playwright nodig).
