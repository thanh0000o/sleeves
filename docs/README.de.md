<div align="center">

![status](https://img.shields.io/badge/status-in_development-2f9563?labelColor=004b11)
![version](https://img.shields.io/badge/version-0.11-8230fb?labelColor=004b11)
![runs on](https://img.shields.io/badge/runs_on-Tampermonkey-2f9563?labelColor=004b11)

  <a href="../README.md"><img src="https://img.shields.io/badge/READ_IN_ENGLISH-195f36?style=for-the-badge" alt="Read in English"></a>
  <a href="README.nl.md"><img src="https://img.shields.io/badge/LEES_IN_HET_NEDERLANDS-195f36?style=for-the-badge" alt="Lees in het Nederlands"></a>
  <a href="README.de.md"><img src="https://img.shields.io/badge/AUF_DEUTSCH_LESEN-8230fb?style=for-the-badge" alt="Auf Deutsch lesen"></a>
  <a href="README.fr.md"><img src="https://img.shields.io/badge/LIRE_EN_FRAN%C3%87AIS-195f36?style=for-the-badge" alt="Lire en français"></a>

# Sleeves

Finde die Platten, die du suchst, auf Vinted und die Verkäufer, die am meisten davon haben, anhand deiner Discogs-Daten.

</div>

---

## Was es macht

Wer auf Vinted Platten sucht, muss jeden Namen selbst eintippen, und einen Kleiderschrank kann man nicht durchsuchen. Sleeves zeigt dort ein kleines Fenster mit drei Knöpfen.

| Knopf | Was er macht |
| --- | --- |
| **Suchen** | Geht deine Wantlist durch. Jeder Klick öffnet auf Vinted eine Suche nach dem nächsten Künstler. |
| **Diese Seite** | Zeigt, welche Platten auf der Seite zu dir passen. Du kannst auch nach Namen suchen, praktisch bei Hunderten Artikeln. |
| **Verkäufer** | Sortiert die gefundenen Verkäufer danach, wie viele Platten sie für dich haben, damit du mehrere in einem Paket bestellen kannst. |

| Farbe | Tipp | Bedeutung |
| :---: | --- | --- |
| 🔴 | **Gesucht** | auf deiner Wantlist oder in deinen Suchbegriffen |
| 🔵 | **Künstler** | ein Künstler, den du hast oder suchst, aber eine andere Platte |
| 🟢 | **Label** | ein Label, das du oft hast, wenn auch der Stil passt |
| 🟠 | **Dein Geschmack** | passt zu deinen Stilen, auch bei unbekannten Künstlern |
| ⚪ | **Hast du schon** | in deiner Sammlung |

Bei jedem Tipp steht der Grund, mit Links zur Anzeige und zu Discogs.

## Installieren

1. Installiere [Tampermonkey](https://www.tampermonkey.net/) in deinem Browser.
2. Klicke in Chrome mit rechts auf das Symbol, wähle **Erweiterung verwalten** und aktiviere **Nutzerskripts zulassen**.
3. Öffne [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) und klicke auf **Installieren**. Updates kommen danach von selbst.
4. Erstelle auf Discogs unter [Developers](https://www.discogs.com/settings/developers) einen Token.
5. Öffne Vinted, klicke auf **Einstellungen**, füge den Token ein und klicke auf **Verbinden**.

> Jeder benutzt seinen eigenen Token. Teile ihn nie und lege ihn nicht in dieses Repo.

## Benutzen

- Beginne mit **Suchen**, geh ein paar Künstler durch und schau dann unter **Verkäufer**.
- Scrolle in einem Kleiderschrank zuerst ganz nach unten. Das Fenster zeigt, wie viel geladen ist.
- Füge unter **Einstellungen** Suchbegriffe und Stile hinzu, um sie zu bevorzugen.
- Ein Titel braucht auf Discogs etwa eine Sekunde, ein großer Kleiderschrank also ein paar Minuten.
- Die Liste der Verkäufer bleibt auf deinem eigenen Computer. Anzeigen, die älter als zwei Wochen sind, fallen heraus.
- Das Fenster gibt es auf Deutsch, Englisch, Niederländisch und Französisch.

## Gut zu wissen

- Es liest nur Titel. Platten, die nur auf einem Foto zu sehen sind, findet es nicht.
- Es liest nur Seiten, die du selbst öffnest, und ruft bei Vinted nichts zusätzlich ab.
- Vinted verbietet in seinen Bedingungen externe Tools ohne Genehmigung. Die Nutzung geschieht also auf eigenes Risiko.
- Dies ist ein persönliches Projekt ohne Verbindung zu Vinted oder Discogs. Data provided by Discogs.

## Tests

```
node test/titles.js
node test/taste.js
node test/shop.js
python3 test/browser.py
```

---

Gemacht von [thanh0000o](https://github.com/thanh0000o), mit Claude.
