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

<img src="images/nl-hero.png" width="900" alt="Sleeves: tips op deze pagina, namen om op te zoeken en de beste verkopers">

</div>

## Wat je ermee kunt

- **Zoek op een pagina of in een hele kast.** Typ een naam, of laat Sleeves tonen welke platen bij je passen en waarom.
- **Loop je wantlist af.** Eén klik zoekt op Vinted naar de volgende artiest. Je krijgt ook nieuwe artiesten, labels en stijlen die bij je collectie passen.
- **Maak betere bundels.** Zie welke verkoper het meeste van je likes heeft en bestel ze samen.

Nieuw hier? Je begint met één eenvoudig scherm. De wantlist en verkopers krijg je als je bij **Instellingen** voor **Alles** kiest.

> [!WARNING]
> Vinted verbiedt in zijn voorwaarden externe tools die het niet heeft goedgekeurd, en kan accounts daarvoor blokkeren. Sleeves leest alleen pagina's die je zelf opent, maar gebruik is op eigen risico.

## Installeren

1. Installeer [Tampermonkey](https://www.tampermonkey.net/) in je browser.
2. Klik in Chrome rechts op het icoon, kies **Extensie beheren** en zet **Gebruikersscripts toestaan** aan.
3. Open [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) en klik op **Installeren**. Updates komen daarna vanzelf.
4. Maak je eigen token bij [Developers](https://www.discogs.com/settings/developers) op Discogs. Deel het nooit.
5. Open een zoekopdracht op Vinted, klik op **Discogs verbinden**, plak je token en klik op **Verbinden**.

## Hoe werkt het?

De [handleiding](GUIDE.nl.md) legt elke knop uit, met screenshots: wat de kleuren betekenen, waar de verkopers vandaan komen en hoe je een bundel maakt.

## Goed om te weten

- Alleen titels worden gelezen. Een plaat die je enkel op een foto ziet, wordt niet gevonden.
- Een titel nakijken duurt ongeveer een seconde, dus een grote kast vraagt een paar minuten.
- Je token, likes en verkopers blijven in je eigen browser. Het token gaat alleen naar Discogs.

## Klopt er iets niet?

Maak een [issue](https://github.com/thanh0000o/sleeves/issues) met de titel van de plaat en een screenshot. Zet er nooit je token bij. In de [changelog](../CHANGELOG.md) staat wat er per versie veranderde (in het Engels).

---

<sub>This application uses Discogs’ API but is not affiliated with, sponsored or endorsed by Discogs. ‘Discogs’ is a trademark of Zink Media, LLC.</sub>

<sub>Data provided by [Discogs](https://www.discogs.com). Sleeves staat ook los van Vinted. De verkopers op de screenshots zijn verzonnen.</sub>

Gemaakt door [thanh0000o](https://github.com/thanh0000o), met Claude.
