<div align="center">

<img src="logo.png" width="272" alt="Pixelicoon van een platenhoes aan een kleerhanger">

<br>

![status](https://img.shields.io/badge/status-in_development-993333)
![version](https://img.shields.io/badge/version-0.10-cc9933)
![runs on](https://img.shields.io/badge/runs_on-Tampermonkey-663333)

  <a href="../README.md"><img src="https://img.shields.io/badge/READ_IN_ENGLISH-993333?style=for-the-badge" alt="Read in English"></a>
  <a href="README.nl.md"><img src="https://img.shields.io/badge/LEES_IN_HET_NEDERLANDS-336666?style=for-the-badge" alt="Lees in het Nederlands"></a>
  <a href="README.de.md"><img src="https://img.shields.io/badge/AUF_DEUTSCH_LESEN-336666?style=for-the-badge" alt="Auf Deutsch lesen"></a>
  <a href="README.fr.md"><img src="https://img.shields.io/badge/LIRE_EN_FRAN%C3%87AIS-336666?style=for-the-badge" alt="Lire en français"></a>

# Sleeves

Vind de platen die je zoekt in elke Vinted-kast, op basis van je Discogs.

</div>

---

## Wat het doet

Sommige verkopers hebben honderden platen en je kunt er niet in zoeken. Sleeves zet een klein venster op hun Vinted-pagina. Typ een naam om iets te vinden, of laat je Discogs tonen wat jij goed vindt.

| Kleur | Tip | Betekenis |
| :---: | --- | --- |
| 🔴 | **Gezocht** | staat op je wantlist of bij je trefwoorden |
| 🔵 | **Artiest** | een artiest die je hebt of zoekt, maar een andere plaat |
| 🟢 | **Label** | een label dat je vaak hebt, als de stijl ook past |
| 🟣 | **Jouw smaak** | past bij je stijlen, ook als je de artiest niet kent |
| ⚪ | **Heb je al** | zit in je collectie |

Bij elke tip staat waarom hij er staat, met links naar de advertentie en naar Discogs.

## Installeren

1. Installeer [Tampermonkey](https://www.tampermonkey.net/) in je browser.
2. Klik in Chrome rechts op het icoon, kies **Extensie beheren** en zet **Gebruikersscripts toestaan** aan.
3. Maak een nieuw script, wis alles wat erin staat, plak [`sleeves.user.js`](../sleeves.user.js) en druk op Ctrl+S.
4. Maak een token bij [Developers](https://www.discogs.com/settings/developers) op Discogs.
5. Open een verkoper op Vinted, klik op **Instellen**, plak je token en klik op **Verbinden**.

> Iedereen gebruikt zijn eigen token. Deel het nooit en zet het niet in deze repo.

## Gebruiken

- Scroll eerst helemaal naar beneden. Het venster toont hoeveel er geladen is en wordt groen als alles er is.
- Voeg bij **Instellen** trefwoorden en stijlen toe om ze voorrang te geven.
- Een titel nakijken op Discogs duurt ongeveer een seconde, dus een grote kast vraagt een paar minuten.
- Het venster bestaat in het Nederlands, Engels, Duits en Frans.

## Goed om te weten

- Het leest alleen titels. Platen die je enkel op een foto ziet, vindt het niet.
- Het leest alleen wat Vinted al in je browser geladen heeft en vraagt zelf niets extra op.
- Vinted verbiedt in zijn voorwaarden externe tools die het niet heeft goedgekeurd. Gebruik is dus op eigen risico.
- Dit is een persoonlijk project, los van Vinted en Discogs. Data provided by Discogs.

## Testen

```
node test/titles.js
node test/taste.js
node test/shop.js
python3 test/browser.py
```

<div align="center">

<img src="button.gif" width="264" height="93" alt="Dig vinyl">

</div>
