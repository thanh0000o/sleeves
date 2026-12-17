<div align="center">

<img src="logo.png" width="264" alt="Pixel-Icon einer Plattenhülle am Kleiderbügel">

<br>

![status](https://img.shields.io/badge/status-in_development-ff0099)
![version](https://img.shields.io/badge/version-0.9-3300ff)
![runs on](https://img.shields.io/badge/runs_on-Tampermonkey-330066)

  <a href="../README.md"><img src="https://img.shields.io/badge/READ_IN_ENGLISH-ff0099?style=for-the-badge" alt="Read in English"></a>
  <a href="README.nl.md"><img src="https://img.shields.io/badge/LEES_IN_HET_NEDERLANDS-3300ff?style=for-the-badge" alt="Lees in het Nederlands"></a>
  <a href="README.de.md"><img src="https://img.shields.io/badge/AUF_DEUTSCH_LESEN-3300ff?style=for-the-badge" alt="Auf Deutsch lesen"></a>
  <a href="README.fr.md"><img src="https://img.shields.io/badge/LIRE_EN_FRAN%C3%87AIS-3300ff?style=for-the-badge" alt="Lire en français"></a>

# Closet Digger

Finde die Platten, die du suchst, in jedem Vinted-Kleiderschrank, anhand deiner Discogs-Daten.

</div>

---

## Was es macht

Manche Verkäufer haben Hunderte Platten, und man kann sie nicht durchsuchen. Closet Digger zeigt auf ihrer Vinted-Seite ein kleines Fenster. Tippe einen Namen ein, oder lass dir über Discogs zeigen, was dir gefallen könnte.

| Farbe | Tipp | Bedeutung |
| :---: | --- | --- |
| 🔴 | **Gesucht** | auf deiner Wantlist oder in deinen Suchbegriffen |
| 🔵 | **Künstler** | ein Künstler, den du hast oder suchst, aber eine andere Platte |
| 🟢 | **Label** | ein Label, das du oft hast, wenn auch der Stil passt |
| 🟣 | **Dein Geschmack** | passt zu deinen Stilen, auch bei unbekannten Künstlern |
| ⚪ | **Hast du schon** | in deiner Sammlung |

Bei jedem Tipp steht der Grund, mit Links zur Anzeige und zu Discogs.

## Installieren

1. Installiere [Tampermonkey](https://www.tampermonkey.net/) in deinem Browser.
2. Klicke in Chrome mit rechts auf das Symbol, wähle **Erweiterung verwalten** und aktiviere **Nutzerskripts zulassen**.
3. Erstelle ein neues Skript, lösche den Inhalt, füge [`closet-digger.user.js`](../closet-digger.user.js) ein und drücke Strg+S.
4. Erstelle auf Discogs unter [Developers](https://www.discogs.com/settings/developers) einen Token.
5. Öffne einen Verkäufer auf Vinted, klicke auf **Einstellungen**, füge den Token ein und klicke auf **Verbinden**.

> Jeder benutzt seinen eigenen Token. Teile ihn nie und lege ihn nicht in dieses Repo.

## Benutzen

- Scrolle zuerst ganz nach unten. Das Fenster zeigt, wie viel geladen ist, und wird grün, wenn alles da ist.
- Füge unter **Einstellungen** Suchbegriffe und Stile hinzu, um sie zu bevorzugen.
- Ein Titel braucht auf Discogs etwa eine Sekunde, ein großer Kleiderschrank also ein paar Minuten.
- Das Fenster gibt es auf Deutsch, Englisch, Niederländisch und Französisch.

## Gut zu wissen

- Es liest nur Titel. Platten, die nur auf einem Foto zu sehen sind, findet es nicht.
- Es liest nur, was Vinted schon in deinem Browser geladen hat, und ruft nichts zusätzlich ab.
- Vinted verbietet in seinen Bedingungen externe Tools ohne Genehmigung. Die Nutzung geschieht also auf eigenes Risiko.
- Dies ist ein persönliches Projekt ohne Verbindung zu Vinted oder Discogs. Data provided by Discogs.

## Tests

```
node test/titles.js
node test/taste.js
node test/shop.js
python3 test/browser.py
```

<div align="center">

<img src="button.gif" width="264" height="93" alt="Closet Digger">

</div>
