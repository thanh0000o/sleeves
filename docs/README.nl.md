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

Wie platen zoekt op Vinted, moet elke naam zelf intypen. En in de kast van een verkoper kun je niet zoeken. Sleeves zet er een klein venster bij dat allebei doet. Verbind je Discogs, open een zoekopdracht of een kast, en het toont welke platen bij je passen. Je kunt ook op naam zoeken op de pagina.

| Kleur | Tip | Betekenis |
| :---: | --- | --- |
| 🔴 | **Gezocht** | staat op je wantlist of bij Altijd zoeken |
| 🔵 | **Artiest** | een artiest die je hebt of zoekt, maar een andere plaat |
| 🟢 | **Label** | een label dat je vaak hebt, als de stijl ook past |
| 🟠 | **Jouw smaak** | past bij je stijlen, ook als je de artiest niet kent |
| ⚪ | **Heb je al** | zit in je collectie |

Bij elke tip staat waarom hij er staat, met links naar de advertentie en naar Discogs.

Wil je meer? Kies **Alles** bij **Instellingen** en je krijgt drie tabs.

| Tab | Wat hij doet |
| --- | --- |
| **Deze pagina** | Zoek op de pagina en zie welke platen bij je passen. |
| **Wantlist** | Gaat je wantlist af. Elke klik opent op Vinted een zoekopdracht voor de volgende artiest. |
| **Verkopers** | Toont wie het meeste voor jou heeft, op basis van je Discogs of van je likes. **Maak bundel** opent de bundelpagina van Vinted, met je likes vooraan. |

## Installeren

1. Installeer [Tampermonkey](https://www.tampermonkey.net/) in je browser.
2. Klik in Chrome rechts op het icoon, kies **Extensie beheren** en zet **Gebruikersscripts toestaan** aan.
3. Open [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) en klik op **Installeren**. Updates komen daarna vanzelf.
4. Maak een token bij [Developers](https://www.discogs.com/settings/developers) op Discogs.
5. Open een zoekopdracht op Vinted, klik op **Discogs verbinden**, plak je token en klik op **Verbinden**.

> Iedereen gebruikt zijn eigen token. Deel het nooit en zet het niet in deze repo.

## Gebruiken

- Open een zoekopdracht of de kast van een verkoper en typ een naam, of bekijk de tips.
- Scroll in een kast eerst helemaal naar beneden. Het venster toont hoeveel er geladen is.
- Voeg bij **Instellingen** artiesten en stijlen toe om ze voorrang te geven.
- Voor je likes: ga naar **Verkopers**, **Mijn likes**, open je likes en scroll helemaal naar beneden.
- Een titel nakijken op Discogs duurt ongeveer een seconde, dus een grote kast vraagt een paar minuten.
- Wat Sleeves onthoudt, blijft op je eigen computer.
- Het venster bestaat in het Nederlands, Engels, Duits en Frans.

## Goed om te weten

- Een naam alleen is niet genoeg voor een **Artiest**-tip. Discogs kijkt ook na wie de plaat maakte en houdt artiesten met dezelfde naam uit elkaar.
- **CD of vinyl** komt uit de titel. Zegt de verkoper het niet, dan betekent "Waarschijnlijk" dat Discogs de plaat alleen in dat formaat kent.
- Het leest alleen titels. Platen die je enkel op een foto ziet, vindt het niet.
- Het leest alleen pagina's die je zelf opent en vraagt niets extra op bij Vinted.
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
