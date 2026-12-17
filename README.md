<div align="center">

<img src="docs/logo.png" width="200" alt="A clothes hanger hooked over the centre hole of a record">

<br>

![status](https://img.shields.io/badge/status-in_development-6fb52c)
![version](https://img.shields.io/badge/version-0.8-1d6b3a)
![runs on](https://img.shields.io/badge/runs_on-Tampermonkey-0d3321)

  <a href="README.md"><img src="https://img.shields.io/badge/READ_IN_ENGLISH-1d6b3a?style=for-the-badge" alt="Read in English"></a>
  <a href="docs/README.nl.md"><img src="https://img.shields.io/badge/LEES_IN_HET_NEDERLANDS-3f8a33?style=for-the-badge" alt="Lees in het Nederlands"></a>
  <a href="docs/README.de.md"><img src="https://img.shields.io/badge/AUF_DEUTSCH_LESEN-3f8a33?style=for-the-badge" alt="Auf Deutsch lesen"></a>
  <a href="docs/README.fr.md"><img src="https://img.shields.io/badge/LIRE_EN_FRAN%C3%87AIS-3f8a33?style=for-the-badge" alt="Lire en français"></a>

# Platenzoeker

Find the records you want in any Vinted closet, based on your Discogs.

</div>

---

## What it does

Some sellers have hundreds of records and no way to search them. Platenzoeker adds a small window to their Vinted page. Type a name to find it, or let your Discogs point out what you would like.

| Colour | Tip | Meaning |
| :---: | --- | --- |
| 🔴 | **Wanted** | on your wantlist or in your keywords |
| 🔵 | **Artist** | an artist you own or want, but another record |
| 🟢 | **Label** | a label you often buy, if the style fits too |
| 🟣 | **Your taste** | fits your styles, even if you don't know the artist |
| ⚪ | **Already yours** | in your collection |

Each tip shows why it is there, with links to the listing and to Discogs.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. In Chrome, right-click its icon, choose **Manage extension** and turn on **Allow User Scripts**.
3. Create a new script, delete everything in it, paste [`platenzoeker.user.js`](platenzoeker.user.js) and press Ctrl+S.
4. Create a token under [Developers](https://www.discogs.com/settings/developers) on Discogs.
5. Open a seller on Vinted, click **Settings**, paste your token and click **Connect**.

> Everyone uses their own token. Never share it or put it in this repo.

## Use

- Scroll all the way down first. The window shows how much is loaded and turns green when it has everything.
- Add keywords and styles in **Settings** to push them to the top.
- Checking titles on Discogs takes about a second each, so a big closet needs a few minutes.
- The window speaks English, Dutch, German and French.

## Good to know

- It only reads titles. Records that are only visible in a photo are not found.
- It only reads what Vinted has already loaded in your browser and requests nothing extra.
- Vinted's terms forbid external tools they have not approved, so use it at your own risk.
- This is a personal project, not connected to Vinted or Discogs. Data provided by Discogs.

## Tests

```
node test/titels.js
node test/smaak.js
node test/winkel.js
python3 test/browser.py
```
