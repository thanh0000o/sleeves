<div align="center">

![status](https://img.shields.io/badge/status-in_development-2f9563?labelColor=004b11)
![version](https://img.shields.io/badge/version-0.18-8230fb?labelColor=004b11)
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

Auf Vinted musst du jeden Künstler selbst eintippen, und einen Kleiderschrank kann man nicht durchsuchen. Sleeves zeigt auf Vinted ein kleines Fenster, das bei beidem hilft. Es vergleicht die Platten auf deinem Bildschirm mit deinem Discogs und zeigt, welche zu dir passen und warum.

In den **Einstellungen** wählst du, wie viel du siehst:

- **Nur suchen** ist ein einziger Bildschirm mit Suchfeld und Tipps für die Seite, auf der du bist. Neue Nutzer beginnen hier.
- **Alles** ergänzt zwei Tabs: einen, um deine Wantlist durchzugehen, und einen mit den besten Verkäufern.

## Installieren

1. Installiere [Tampermonkey](https://www.tampermonkey.net/) in deinem Browser.
2. Klicke in Chrome mit rechts auf das Symbol, wähle **Erweiterung verwalten** und aktiviere **Nutzerskripts zulassen**.
3. Öffne [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) und klicke auf **Installieren**. Updates kommen danach von selbst.
4. Erstelle auf Discogs unter [Developers](https://www.discogs.com/settings/developers) einen Token.
5. Öffne eine Suche auf Vinted, klicke auf **Discogs verbinden**, füge den Token ein und klicke auf **Verbinden**.

> Jeder benutzt seinen eigenen Token. Teile ihn nie und lege ihn nicht in dieses Repo.

## Diese Seite

Öffne eine Suche oder einen Kleiderschrank. Tippe einen Namen ein oder sieh dir die Tipps an.

<p align="center"><img src="images/de-page.png" width="480" alt="Diese Seite: Screenshot mit Beispieldaten"></p>

1. Seite neu lesen, Einstellungen öffnen, das Fenster minimieren oder Sleeves ausschalten. Aus heißt: Nichts wird gelesen oder gefärbt, nur der Ein/Aus-Knopf bleibt. Ziehe an der schwarzen Leiste, um das Fenster zu verschieben, ein Doppelklick setzt es zurück.
2. Tippe einen Namen ein, um auf dieser Seite zu suchen.
3. Wie viel von der Seite geladen ist. Scrolle in einem Kleiderschrank, bis alles da ist.
4. Was die Farben bedeuten und wie viele es gibt. Klicke darauf, um nur diese zu sehen.
5. Ein Tipp: Titel, Preis, CD oder Vinyl und warum er zu dir passt. Ein Herz heißt, dass du ihn favorisiert hast.
6. Öffne die Anzeige auf Vinted oder sieh dir die Platte auf Discogs an.

Jeder Tipp hat eine Farbe:

| Farbe | Tipp | Bedeutung |
| :---: | --- | --- |
| 🔴 | **Gesucht** | auf deiner Wantlist oder unter Immer suchen |
| 🔵 | **Künstler** | ein Künstler, den du hast oder suchst, aber eine andere Platte |
| 🟢 | **Label** | ein Label, das du oft hast, wenn auch der Stil passt |
| 🟠 | **Dein Geschmack** | passt zu deinen Stilen, auch bei unbekannten Künstlern |
| ⚪ | **Hast du schon** | in deiner Sammlung |

Klicke auf eine Farbe, um nur diese Platten zu sehen. Ein Kleiderschrank lädt beim Scrollen, also scrolle zuerst ganz nach unten. Das Fenster zeigt, wie weit du bist.

**CD oder Vinyl** steht im Titel. Fehlt die Angabe, bedeutet "Wahrscheinlich Vinyl", dass Discogs die Platte nur auf Vinyl kennt. Bei "CD oder Vinyl?" lässt es sich nicht feststellen, dann hilft das Foto.

**Gleicher Name, anderer Künstler?** Steht der Name an einer anderen Stelle im Titel, muss Discogs erst bestätigen, von wem die Platte ist. Discogs hält auch gleichnamige Künstler auseinander, zum Beispiel Nirvana und Nirvana (2).

## Wantlist

Der große Knopf sucht auf Vinted nach dem nächsten Namen deiner Liste. Klicke noch einmal für den nächsten, oder auf **Überspringen**. Ein erledigter Name wandert unten zu **Erledigt**. Nach einer Woche kommt er zurück, denn es gibt ständig neue Platten, oder sofort mit **Zurücksetzen**.

Du wählst aus fünf Listen, alle aus deinem eigenen Discogs:

| Liste | Was darin steht |
| --- | --- |
| **Wantlist** | Künstler deiner Wantlist und was unter Immer suchen steht |
| **Neu für dich** | Künstler, die du noch nicht hast, auf Labels, die du oft kaufst |
| **Künstler, die du hast** | um noch eine andere Platte von ihnen zu finden |
| **Labels** | Labels, die du oft kaufst |
| **Stile** | breit suchen, Discogs prüft danach, was zu dir passt |

<p align="center"><img src="images/de-wantlist.png" width="480" alt="Wantlist: Screenshot mit Beispieldaten"></p>

1. Sucht diesen Namen auf Vinted.
2. In welcher Liste du bist und wie weit. **Überspringen** geht ohne Suche zum nächsten.
3. Tippe selbst einen Namen. Beim Tippen werden alle Listen durchsucht, **Suchen** geht zu Vinted.
4. Wähle eine Liste. Die Zahl sagt, wie viele Namen darin stehen.
5. Die Namen, mit dem Grund, warum sie dort stehen. Klicke auf einen, um gleich danach zu suchen.

## Verkäufer

### Woher kommen diese Verkäufer?

Von den Seiten, die du selbst geöffnet hast. Sleeves durchsucht nicht ganz Vinted. Ein Beispiel:

1. Du suchst nach Omni Trio und Vinted zeigt 60 Platten.
2. Sleeves liest, wer sie verkauft, und vergleicht die Titel mit deinem Discogs.
3. Fünf Platten passen zu dir, von vier verschiedenen Leuten. Diese vier kommen in die Liste.

Je mehr du suchst, desto mehr Verkäufer bekommst du. Wer nie auf deinem Bildschirm war, steht nicht in der Liste, auch wenn er deine ganze Wantlist hat.

### Mein Discogs und Meine Favoriten

| Liste | Wer steht darin | Wer steht oben |
| --- | --- | --- |
| **Mein Discogs** | Verkäufer mit Platten, die zu deinem Discogs passen, favorisiert oder nicht | eine gesuchte Platte zählt am meisten, dann Künstler, Label und Geschmack, mit Zusatzpunkten für Favoriten |
| **Meine Favoriten** | Verkäufer von Artikeln, denen du auf Vinted ein Herz gegeben hast | wer die meisten deiner Favoriten hat |

Um **Meine Favoriten** zu füllen, klicke auf **Meine Favoriten öffnen** und scrolle ganz nach unten. Verkauftes zählt nicht.

<p align="center"><img src="images/de-sellers.png" width="480" alt="Verkäufer: Screenshot mit Beispieldaten"></p>

1. Wechsle zwischen Verkäufern für dein Discogs und Verkäufern deiner Favoriten.
2. Wie viele Favoriten Sleeves kennt. **Aktualisieren** öffnet deine Favoriten, um sie neu zu lesen.
3. Der Verkäufer, wie viele deiner Favoriten er hat und was sie zusammen kosten, mit dem Bundle-Rabatt.
4. Deine Favoriten bei diesem Verkäufer.
5. Andere Platten von ihm, die zu deinem Discogs passen. Praktisch, um ein Bundle zu ergänzen.
6. Öffne die Bundle-Seite von Vinted oder den ganzen Kleiderschrank. **Ausblenden** nimmt den Verkäufer aus der Liste.

### Ein Bundle erstellen

1. Wähle einen Verkäufer oben unter **Meine Favoriten**.
2. Klicke auf **Bundle erstellen**. Die Bundle-Seite von Vinted öffnet sich, mit deinen Favoriten zuerst.
3. Füge dort die Platten hinzu, die du willst. Sleeves fügt nie selbst etwas hinzu und kauft nichts.

Einen Bundle-Rabatt siehst du, sobald du den Kleiderschrank oder eine Platte des Verkäufers geöffnet hast.

## Einstellungen

<p align="center"><img src="images/de-settings.png" width="480" alt="Einstellungen: Screenshot mit Beispieldaten"></p>

1. Dein Discogs-Konto. Mit **Ändern** fügst du einen anderen Token ein.
2. Ein einfacher Bildschirm oder alles.
3. Künstler oder Platten, die immer oben stehen, auch wenn sie nicht auf deiner Wantlist sind.
4. Platten in diesen Stilen werden dir eher empfohlen. Darunter steht die Sprache. Änderungen werden von selbst gespeichert.

## Gut zu wissen

- Nur Titel werden gelesen. Eine Platte, die nur auf einem Foto zu sehen ist, wird nicht gefunden.
- Ein Titel braucht auf Discogs etwa eine Sekunde, ein großer Kleiderschrank also ein paar Minuten. Bis dahin können sich die Zahlen noch ändern.
- Token, Favoriten und Verkäufer bleiben in deinem eigenen Browser. Der Token geht nur an Discogs.
- Platten, die zwei Wochen nicht zu sehen waren, fallen aus **Mein Discogs** heraus. Pro Verkäufer sind es höchstens 80. Mit **Liste leeren** löschst du alles.
- Sleeves liest nur Seiten, die du selbst öffnest, und ruft bei Vinted nichts zusätzlich ab.
- Vinted verbietet in seinen Bedingungen externe Tools ohne Genehmigung. Die Nutzung geschieht also auf eigenes Risiko.
- Die Screenshots zeigen Beispieldaten. Die Verkäufer sind erfunden.
- Dies ist ein persönliches Projekt ohne Verbindung zu Vinted oder Discogs. Data provided by Discogs.

## Stimmt etwas nicht?

Erstelle ein [Issue](https://github.com/thanh0000o/sleeves/issues) mit dem Titel der Platte, der Seite, auf der du warst, und einem Screenshot. Füge nie deinen Token hinzu. Was sich pro Version geändert hat, steht im [Changelog](../CHANGELOG.md) (auf Englisch).

## Tests

```
node test/titles.js
node test/taste.js
node test/shop.js
node test/artist.js
python3 test/browser.py
```

---

Gemacht von [thanh0000o](https://github.com/thanh0000o), mit Claude.
