<div align="center">

![status](https://img.shields.io/badge/status-in_development-2f9563?labelColor=004b11)
![version](https://img.shields.io/badge/version-0.18-8230fb?labelColor=004b11)
![runs on](https://img.shields.io/badge/runs_on-Tampermonkey-2f9563?labelColor=004b11)

  <a href="../README.md"><img src="https://img.shields.io/badge/READ_IN_ENGLISH-195f36?style=for-the-badge" alt="Read in English"></a>
  <a href="README.nl.md"><img src="https://img.shields.io/badge/LEES_IN_HET_NEDERLANDS-8230fb?style=for-the-badge" alt="Lees in het Nederlands"></a>
  <a href="README.de.md"><img src="https://img.shields.io/badge/AUF_DEUTSCH_LESEN-195f36?style=for-the-badge" alt="Auf Deutsch lesen"></a>
  <a href="README.fr.md"><img src="https://img.shields.io/badge/LIRE_EN_FRAN%C3%87AIS-195f36?style=for-the-badge" alt="Lire en français"></a>

# Sleeves

Vind de platen die je zoekt op Vinted en de verkopers die er het meeste van hebben, op basis van je Discogs.

</div>

---

## Wat het doet

Op Vinted moet je elke artiest zelf intypen, en in de kast van een verkoper kun je niet zoeken. Sleeves zet een klein venster op Vinted dat bij allebei helpt. Het vergelijkt de platen op je scherm met je Discogs en toont welke bij je passen, en waarom.

Bij **Instellingen** kies je hoeveel je ziet:

- **Alleen zoeken** is één scherm met een zoekveld en tips voor de pagina waar je bent. Nieuwe gebruikers beginnen hier.
- **Alles** voegt twee tabs toe: een om je wantlist af te lopen en een met de beste verkopers.

## Installeren

1. Installeer [Tampermonkey](https://www.tampermonkey.net/) in je browser.
2. Klik in Chrome rechts op het icoon, kies **Extensie beheren** en zet **Gebruikersscripts toestaan** aan.
3. Open [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) en klik op **Installeren**. Updates komen daarna vanzelf.
4. Maak een token bij [Developers](https://www.discogs.com/settings/developers) op Discogs.
5. Open een zoekopdracht op Vinted, klik op **Discogs verbinden**, plak je token en klik op **Verbinden**.

> Iedereen gebruikt zijn eigen token. Deel het nooit en zet het niet in deze repo.

## Deze pagina

Open een zoekopdracht of de kast van een verkoper. Typ een naam om iets te vinden, of bekijk de tips.

<p align="center"><img src="images/nl-page.png" width="480" alt="Deze pagina: Screenshot met voorbeelddata"></p>

1. Lees de pagina opnieuw, open de instellingen, klap het venster in of zet Sleeves uit. Uit betekent dat er niets gelezen of gekleurd wordt, en alleen het aan/uit-knopje blijft staan. Sleep aan de zwarte balk om het venster te verplaatsen, dubbelklik erop om het terug te zetten.
2. Typ een naam om op deze pagina te zoeken.
3. Hoeveel er van de pagina geladen is. Scroll in een kast tot alles er is.
4. Wat de kleuren betekenen en hoeveel er van elk zijn. Klik erop om alleen die te zien.
5. Een tip: de titel, de prijs, CD of vinyl, en waarom hij bij je past. Een hartje betekent dat je hem geliket hebt.
6. Open de advertentie op Vinted, of bekijk de plaat op Discogs.

Elke tip heeft een kleur:

| Kleur | Tip | Betekenis |
| :---: | --- | --- |
| 🔴 | **Gezocht** | staat op je wantlist of bij Altijd zoeken |
| 🔵 | **Artiest** | een artiest die je hebt of zoekt, maar een andere plaat |
| 🟢 | **Label** | een label dat je vaak hebt, als de stijl ook past |
| 🟠 | **Jouw smaak** | past bij je stijlen, ook als je de artiest niet kent |
| ⚪ | **Heb je al** | zit in je collectie |

Klik op een kleur om alleen die platen te zien. Een kast laadt terwijl je scrolt, dus scroll eerst helemaal naar beneden. Het venster toont hoe ver je bent.

**CD of vinyl** komt uit de titel. Zegt de verkoper het niet, dan betekent "Waarschijnlijk vinyl" dat Discogs de plaat alleen op vinyl kent. Bij "CD of vinyl?" is het niet te achterhalen, kijk dan naar de foto.

**Zelfde naam, andere artiest?** Staat de naam ergens anders in de titel, dan moet Discogs eerst bevestigen wie de plaat maakte. Discogs houdt ook artiesten met dezelfde naam uit elkaar, zoals Nirvana en Nirvana (2).

## Wantlist

De grote knop zoekt op Vinted naar de volgende naam van je lijst. Klik opnieuw voor de volgende, of op **Overslaan**. Een naam die je gedaan hebt, gaat naar **Gedaan** onderaan. Na een week komt hij terug, want er komen steeds nieuwe platen bij, of meteen met **Zet terug**.

Je kiest uit vijf lijsten, allemaal gemaakt uit je eigen Discogs:

| Lijst | Wat erin staat |
| --- | --- |
| **Wantlist** | artiesten van je wantlist, en wat je bij Altijd zoeken zette |
| **Nieuw voor jou** | artiesten die je nog niet hebt, op labels die je vaak koopt |
| **Artiesten die je hebt** | om nog een andere plaat van ze te vinden |
| **Labels** | labels die je vaak koopt |
| **Stijlen** | breed zoeken, Discogs kijkt daarna na wat bij je past |

<p align="center"><img src="images/nl-wantlist.png" width="480" alt="Wantlist: Screenshot met voorbeelddata"></p>

1. Zoekt deze naam op Vinted.
2. In welke lijst je zit en hoe ver je bent. **Overslaan** gaat naar de volgende zonder te zoeken.
3. Typ zelf een naam. Terwijl je typt, wordt in al je lijsten gezocht. **Zoek** gaat naar Vinted.
4. Kies een lijst. Het cijfer zegt hoeveel namen erin staan.
5. De namen, met de reden waarom ze er staan. Klik op een naam om er meteen op te zoeken.

## Verkopers

### Waar komen die verkopers vandaan?

Van de pagina's die je zelf opende. Sleeves doorzoekt niet heel Vinted. Een voorbeeld:

1. Je zoekt naar Omni Trio en Vinted toont 60 platen.
2. Sleeves leest wie elke plaat verkoopt en vergelijkt de titels met je Discogs.
3. Vijf platen passen bij je, van vier verschillende mensen. Die vier komen in de lijst.

Hoe meer je zoekt, hoe meer verkopers je krijgt. Iemand die nooit op je scherm stond, staat er niet in, ook al heeft hij je hele wantlist.

### Mijn Discogs en Mijn likes

| Lijst | Wie staat erin | Wie staat bovenaan |
| --- | --- | --- |
| **Mijn Discogs** | verkopers met platen die bij je Discogs passen, geliket of niet | een gezochte plaat telt het meest, dan artiest, label en smaak, met extra punten voor een like |
| **Mijn likes** | verkopers van dingen die je een hartje gaf op Vinted | wie het meeste van je likes heeft |

Om **Mijn likes** te vullen, klik je op **Open mijn likes** en scroll je helemaal naar beneden. Wat verkocht is, telt niet mee.

<p align="center"><img src="images/nl-sellers.png" width="480" alt="Verkopers: Screenshot met voorbeelddata"></p>

1. Wissel tussen verkopers voor je Discogs en verkopers van je likes.
2. Hoeveel likes Sleeves kent. **Werk bij** opent je likes-pagina om ze opnieuw te lezen.
3. De verkoper, hoeveel van je likes hij heeft en wat die samen kosten, met de bundelkorting.
4. Je likes bij deze verkoper.
5. Andere platen van hem die bij je Discogs passen. Handig om een bundel aan te vullen.
6. Open de bundelpagina van Vinted of de hele kast. **Verberg** haalt de verkoper uit je lijst.

### Een bundel maken

1. Kies een verkoper bovenaan bij **Mijn likes**.
2. Klik op **Maak bundel**. De bundelpagina van Vinted opent, met je likes vooraan.
3. Voeg daar de platen toe die je wilt. Sleeves voegt zelf nooit iets toe en koopt niets.

Een bundelkorting zie je zodra je de kast van de verkoper of een van zijn platen geopend hebt.

## Instellingen

<p align="center"><img src="images/nl-settings.png" width="480" alt="Instellingen: Screenshot met voorbeelddata"></p>

1. Je Discogs-account. Met **Wijzigen** plak je een ander token.
2. Eén eenvoudig scherm, of alles.
3. Artiesten of platen die altijd bovenaan komen, ook als ze niet op je wantlist staan.
4. Platen in deze stijlen krijg je eerder als tip. Daaronder staat de taal. Wijzigingen worden vanzelf bewaard.

## Goed om te weten

- Alleen titels worden gelezen. Een plaat die je enkel op een foto ziet, wordt niet gevonden.
- Een titel nakijken op Discogs duurt ongeveer een seconde, dus een grote kast vraagt een paar minuten. Tot dan kunnen de aantallen nog veranderen.
- Je token, likes en verkopers blijven in je eigen browser. Het token gaat alleen naar Discogs.
- Platen die twee weken niet gezien zijn, vallen uit **Mijn Discogs**. Per verkoper zijn het er hoogstens 80. Met **Lijst wissen** maak je de lijst leeg.
- Sleeves leest alleen pagina's die je zelf opent en vraagt niets extra op bij Vinted.
- Vinted verbiedt in zijn voorwaarden externe tools die het niet heeft goedgekeurd. Gebruik is dus op eigen risico.
- De screenshots tonen voorbeelddata. De verkopers zijn verzonnen.
- Dit is een persoonlijk project, los van Vinted en Discogs. Data provided by Discogs.

## Klopt er iets niet?

Maak een [issue](https://github.com/thanh0000o/sleeves/issues) met de titel van de plaat, de pagina waar je was en een screenshot. Zet er nooit je token bij. Wat er per versie veranderde, staat in de [changelog](../CHANGELOG.md) (in het Engels).

## Testen

```
node test/titles.js
node test/taste.js
node test/shop.js
node test/artist.js
python3 test/browser.py
```

---

Gemaakt door [thanh0000o](https://github.com/thanh0000o), met Claude.
