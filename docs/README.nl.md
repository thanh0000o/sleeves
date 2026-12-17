<div align="center">

![status](https://img.shields.io/badge/status-in_development-2f9563?labelColor=004b11)
![version](https://img.shields.io/badge/version-0.13-8230fb?labelColor=004b11)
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

Open een zoekopdracht of de kast van een verkoper. Typ een naam om iets te vinden, of bekijk de tips. Elke tip heeft een kleur:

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

De grote knop zoekt op Vinted naar de volgende artiest van je wantlist. Klik opnieuw voor de volgende, of op **Overslaan**. Een naam die je gedaan hebt, komt na een week terug, want er komen steeds nieuwe platen bij. Je kunt ook op stijl zoeken.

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

### Een bundel maken

1. Kies een verkoper bovenaan bij **Mijn likes**.
2. Klik op **Maak bundel**. De bundelpagina van Vinted opent, met je likes vooraan.
3. Voeg daar de platen toe die je wilt. Sleeves voegt zelf nooit iets toe en koopt niets.

Een bundelkorting zie je zodra je de kast van de verkoper of een van zijn platen geopend hebt.

## Instellingen

- **Altijd zoeken**: artiesten of platen die bovenaan komen, ook als ze niet op je wantlist staan.
- **Stijlen die je goed vindt**: platen in deze stijlen krijg je eerder als tip.
- **Taal**: Nederlands, Engels, Duits of Frans.

## Goed om te weten

- Alleen titels worden gelezen. Een plaat die je enkel op een foto ziet, wordt niet gevonden.
- Een titel nakijken op Discogs duurt ongeveer een seconde, dus een grote kast vraagt een paar minuten. Tot dan kunnen de aantallen nog veranderen.
- Je token, likes en verkopers blijven in je eigen browser. Het token gaat alleen naar Discogs.
- Platen die twee weken niet gezien zijn, vallen uit **Mijn Discogs**. Per verkoper zijn het er hoogstens 80. Met **Lijst wissen** maak je de lijst leeg.
- Sleeves leest alleen pagina's die je zelf opent en vraagt niets extra op bij Vinted.
- Vinted verbiedt in zijn voorwaarden externe tools die het niet heeft goedgekeurd. Gebruik is dus op eigen risico.
- Dit is een persoonlijk project, los van Vinted en Discogs. Data provided by Discogs.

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
