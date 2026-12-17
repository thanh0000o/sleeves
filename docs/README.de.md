<div align="center">

![status](https://img.shields.io/badge/status-in_development-2f9563?labelColor=004b11)
![version](https://img.shields.io/badge/version-0.13-8230fb?labelColor=004b11)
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

Öffne eine Suche oder einen Kleiderschrank. Tippe einen Namen ein oder sieh dir die Tipps an. Jeder Tipp hat eine Farbe:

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

Der große Knopf sucht auf Vinted nach dem nächsten Künstler deiner Wantlist. Klicke noch einmal für den nächsten, oder auf **Überspringen**. Ein erledigter Name kommt nach einer Woche zurück, denn es gibt ständig neue Platten. Du kannst auch nach Stil suchen.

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

### Ein Bundle erstellen

1. Wähle einen Verkäufer oben unter **Meine Favoriten**.
2. Klicke auf **Bundle erstellen**. Die Bundle-Seite von Vinted öffnet sich, mit deinen Favoriten zuerst.
3. Füge dort die Platten hinzu, die du willst. Sleeves fügt nie selbst etwas hinzu und kauft nichts.

Einen Bundle-Rabatt siehst du, sobald du den Kleiderschrank oder eine Platte des Verkäufers geöffnet hast.

## Einstellungen

- **Immer suchen**: Künstler oder Platten, die oben stehen, auch wenn sie nicht auf deiner Wantlist sind.
- **Stile, die du magst**: Platten in diesen Stilen werden dir eher empfohlen.
- **Sprache**: Deutsch, Englisch, Niederländisch oder Französisch.

## Gut zu wissen

- Nur Titel werden gelesen. Eine Platte, die nur auf einem Foto zu sehen ist, wird nicht gefunden.
- Ein Titel braucht auf Discogs etwa eine Sekunde, ein großer Kleiderschrank also ein paar Minuten. Bis dahin können sich die Zahlen noch ändern.
- Token, Favoriten und Verkäufer bleiben in deinem eigenen Browser. Der Token geht nur an Discogs.
- Platten, die zwei Wochen nicht zu sehen waren, fallen aus **Mein Discogs** heraus. Pro Verkäufer sind es höchstens 80. Mit **Liste leeren** löschst du alles.
- Sleeves liest nur Seiten, die du selbst öffnest, und ruft bei Vinted nichts zusätzlich ab.
- Vinted verbietet in seinen Bedingungen externe Tools ohne Genehmigung. Die Nutzung geschieht also auf eigenes Risiko.
- Dies ist ein persönliches Projekt ohne Verbindung zu Vinted oder Discogs. Data provided by Discogs.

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
