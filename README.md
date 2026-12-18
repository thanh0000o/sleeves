<div align="center">

![status](https://img.shields.io/badge/status-in_development-6b6a66?labelColor=3a3a38)
![version](https://img.shields.io/badge/version-0.18-6b6a66?labelColor=3a3a38)
![runs on](https://img.shields.io/badge/runs_on-Tampermonkey-6b6a66?labelColor=3a3a38)

  <a href="README.md"><img src="https://img.shields.io/badge/READ_IN_ENGLISH-1d5fd1?style=for-the-badge" alt="Read in English"></a>
  <a href="docs/README.nl.md"><img src="https://img.shields.io/badge/LEES_IN_HET_NEDERLANDS-6b6a66?style=for-the-badge" alt="Lees in het Nederlands"></a>
  <a href="docs/README.de.md"><img src="https://img.shields.io/badge/AUF_DEUTSCH_LESEN-6b6a66?style=for-the-badge" alt="Auf Deutsch lesen"></a>
  <a href="docs/README.fr.md"><img src="https://img.shields.io/badge/LIRE_EN_FRAN%C3%87AIS-6b6a66?style=for-the-badge" alt="Lire en français"></a>

# Sleeves

Find the records you want on Vinted and the sellers who have most of them, based on your Discogs.

<img src="docs/images/en-hero.png" width="900" alt="Sleeves: tips on this page, names to search for and the best sellers">

</div>

## What you can do with it

- **Search a page or a whole closet.** Type a name, or let Sleeves show which records suit you and why.
- **Work through your wantlist.** One click searches Vinted for the next artist. You also get new artists, labels and styles that fit your collection.
- **Make better bundles.** See which seller has most of your likes and order them together.

New here? You start with one simple screen. The wantlist and sellers appear when you choose **Everything** in **Settings**.

> [!WARNING]
> Vinted's terms forbid external tools they have not approved, and they can block accounts for it. Sleeves only reads pages you open yourself, but using it is at your own risk.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. In Chrome, right-click its icon, choose **Manage extension** and turn on **Allow User Scripts**.
3. Open [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) and click **Install**. Updates arrive by themselves.
4. Create your own token under [Developers](https://www.discogs.com/settings/developers) on Discogs. Never share it.
5. Open a search on Vinted, click **Connect Discogs**, paste your token and click **Connect**.

## How does it work?

The [guide](docs/GUIDE.md) explains every button, with screenshots: what the colours mean, where the sellers come from and how to make a bundle.

## Good to know

- Only titles are read. A record that is only visible in a photo is not found.
- Checking titles takes about a second each, so a big closet needs a few minutes.
- Your token, likes and sellers stay in your own browser. The token is only sent to Discogs.

## Something wrong?

Open an [issue](https://github.com/thanh0000o/sleeves/issues) with the title of the record and a screenshot. Never include your token. The [changelog](CHANGELOG.md) lists what changed in each version.

---

<sub>This application uses Discogs’ API but is not affiliated with, sponsored or endorsed by Discogs. ‘Discogs’ is a trademark of Zink Media, LLC.</sub>

<sub>Data provided by [Discogs](https://www.discogs.com). Not connected to Vinted either. The sellers in the screenshots are made up.</sub>

Made by [thanh0000o](https://github.com/thanh0000o), with Claude.
