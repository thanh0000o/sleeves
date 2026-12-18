<div align="center">

![status](https://img.shields.io/badge/status-in_development-6b6a66?labelColor=3a3a38)
![version](https://img.shields.io/badge/version-0.18-6b6a66?labelColor=3a3a38)
![runs on](https://img.shields.io/badge/runs_on-Tampermonkey-6b6a66?labelColor=3a3a38)

  <a href="../README.md"><img src="https://img.shields.io/badge/READ_IN_ENGLISH-6b6a66?style=for-the-badge" alt="Read in English"></a>
  <a href="README.nl.md"><img src="https://img.shields.io/badge/LEES_IN_HET_NEDERLANDS-6b6a66?style=for-the-badge" alt="Lees in het Nederlands"></a>
  <a href="README.de.md"><img src="https://img.shields.io/badge/AUF_DEUTSCH_LESEN-1d5fd1?style=for-the-badge" alt="Auf Deutsch lesen"></a>
  <a href="README.fr.md"><img src="https://img.shields.io/badge/LIRE_EN_FRAN%C3%87AIS-6b6a66?style=for-the-badge" alt="Lire en français"></a>

# Sleeves

Finde die Platten, die du suchst, auf Vinted und die Verkäufer, die am meisten davon haben, anhand deiner Discogs-Daten.

<img src="images/de-hero.png" width="900" alt="Sleeves: Tipps auf dieser Seite, Namen zum Suchen und die besten Verkäufer">

</div>

## Was du damit machen kannst

- **Eine Seite oder einen ganzen Kleiderschrank durchsuchen.** Tippe einen Namen ein, oder lass dir zeigen, welche Platten zu dir passen und warum.
- **Deine Wantlist durchgehen.** Ein Klick sucht auf Vinted nach dem nächsten Künstler. Dazu kommen neue Künstler, Labels und Stile, die zu deiner Sammlung passen.
- **Bessere Bundles machen.** Sieh, welcher Verkäufer die meisten deiner Favoriten hat, und bestell sie zusammen.

Neu hier? Du beginnst mit einem einfachen Bildschirm. Wantlist und Verkäufer erscheinen, wenn du in den **Einstellungen** **Alles** wählst.

> [!WARNING]
> Vinted verbietet in seinen Bedingungen externe Tools ohne Genehmigung und kann Konten dafür sperren. Sleeves liest nur Seiten, die du selbst öffnest, aber die Nutzung geschieht auf eigenes Risiko.

## Installieren

1. Installiere [Tampermonkey](https://www.tampermonkey.net/) in deinem Browser.
2. Klicke in Chrome mit rechts auf das Symbol, wähle **Erweiterung verwalten** und aktiviere **Nutzerskripts zulassen**.
3. Öffne [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) und klicke auf **Installieren**. Updates kommen danach von selbst.
4. Erstelle auf Discogs unter [Developers](https://www.discogs.com/settings/developers) deinen eigenen Token. Teile ihn nie.
5. Öffne eine Suche auf Vinted, klicke auf **Discogs verbinden**, füge den Token ein und klicke auf **Verbinden**.

## Wie funktioniert es?

Die [Anleitung](GUIDE.de.md) erklärt jeden Knopf mit Screenshots: was die Farben bedeuten, woher die Verkäufer kommen und wie du ein Bundle machst.

## Gut zu wissen

- Nur Titel werden gelesen. Eine Platte, die nur auf einem Foto zu sehen ist, wird nicht gefunden.
- Ein Titel braucht etwa eine Sekunde, ein großer Kleiderschrank also ein paar Minuten.
- Token, Favoriten und Verkäufer bleiben in deinem eigenen Browser. Der Token geht nur an Discogs.

## Stimmt etwas nicht?

Erstelle ein [Issue](https://github.com/thanh0000o/sleeves/issues) mit dem Titel der Platte und einem Screenshot. Füge nie deinen Token hinzu. Im [Changelog](../CHANGELOG.md) steht, was sich pro Version geändert hat (auf Englisch).

---

<sub>This application uses Discogs’ API but is not affiliated with, sponsored or endorsed by Discogs. ‘Discogs’ is a trademark of Zink Media, LLC.</sub>

<sub>Data provided by [Discogs](https://www.discogs.com). Auch mit Vinted besteht keine Verbindung. Die Verkäufer auf den Screenshots sind erfunden.</sub>

Gemacht von [thanh0000o](https://github.com/thanh0000o), mit Claude.
