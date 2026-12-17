<div align="center">

![status](https://img.shields.io/badge/status-in_development-2f9563?labelColor=004b11)
![version](https://img.shields.io/badge/version-0.11-8230fb?labelColor=004b11)
![runs on](https://img.shields.io/badge/runs_on-Tampermonkey-2f9563?labelColor=004b11)

  <a href="README.md"><img src="https://img.shields.io/badge/READ_IN_ENGLISH-8230fb?style=for-the-badge" alt="Read in English"></a>
  <a href="docs/README.nl.md"><img src="https://img.shields.io/badge/LEES_IN_HET_NEDERLANDS-195f36?style=for-the-badge" alt="Lees in het Nederlands"></a>
  <a href="docs/README.de.md"><img src="https://img.shields.io/badge/AUF_DEUTSCH_LESEN-195f36?style=for-the-badge" alt="Auf Deutsch lesen"></a>
  <a href="docs/README.fr.md"><img src="https://img.shields.io/badge/LIRE_EN_FRAN%C3%87AIS-195f36?style=for-the-badge" alt="Lire en français"></a>

# Sleeves

Find the records you want on Vinted and the sellers who have most of them, based on your Discogs.

</div>

---

## What it does

Looking for records on Vinted means typing every name yourself, and you can't search inside a seller's closet. Sleeves adds a small window with three buttons.

| Button | What it does |
| --- | --- |
| **Find** | Goes through your wantlist. Each click opens a Vinted search for the next artist. |
| **This page** | Shows which records on the page suit you. You can also search it by name, handy in a closet with hundreds of items. |
| **Sellers** | Ranks the sellers you came across by how many records they have for you, so you can order several in one parcel. |

| Colour | Tip | Meaning |
| :---: | --- | --- |
| 🔴 | **Wanted** | on your wantlist or in your keywords |
| 🔵 | **Artist** | an artist you own or want, but another record |
| 🟢 | **Label** | a label you often buy, if the style fits too |
| 🟠 | **Your taste** | fits your styles, even if you don't know the artist |
| ⚪ | **Already yours** | in your collection |

Each tip shows why it is there, with links to the listing and to Discogs.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. In Chrome, right-click its icon, choose **Manage extension** and turn on **Allow User Scripts**.
3. Open [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) and click **Install**. Updates arrive by themselves.
4. Create a token under [Developers](https://www.discogs.com/settings/developers) on Discogs.
5. Open Vinted, click **Settings**, paste your token and click **Connect**.

> Everyone uses their own token. Never share it or put it in this repo.

## Use

- Start with **Find**, do a few artists and then look under **Sellers**.
- In a closet, scroll all the way down first. The window shows how much is loaded.
- Add keywords and styles in **Settings** to push them to the top.
- Checking titles on Discogs takes about a second each, so a big closet needs a few minutes.
- The list of sellers stays on your own computer. Listings older than two weeks are dropped.
- The window speaks English, Dutch, German and French.

## Good to know

- It only reads titles. Records that are only visible in a photo are not found.
- It only reads pages you open yourself and requests nothing extra from Vinted.
- Vinted's terms forbid external tools they have not approved, so use it at your own risk.
- This is a personal project, not connected to Vinted or Discogs. Data provided by Discogs.

## Tests

```
node test/titles.js
node test/taste.js
node test/shop.js
python3 test/browser.py
```

---

Made by [thanh0000o](https://github.com/thanh0000o), with Claude.
