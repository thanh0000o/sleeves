<div align="center">

![status](https://img.shields.io/badge/status-in_development-2f9563?labelColor=004b11)
![version](https://img.shields.io/badge/version-0.18-8230fb?labelColor=004b11)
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

On Vinted you have to type every artist yourself, and you can't search inside a seller's closet. Sleeves adds a small window to Vinted that helps with both. It compares the records on your screen with your Discogs and shows which ones suit you, and why.

You choose how much you see in **Settings**:

- **Just search** is one screen with a search field and tips for the page you are on. New users start here.
- **Everything** adds two tabs: one to work through your wantlist, and one with the best sellers.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. In Chrome, right-click its icon, choose **Manage extension** and turn on **Allow User Scripts**.
3. Open [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) and click **Install**. Updates arrive by themselves.
4. Create a token under [Developers](https://www.discogs.com/settings/developers) on Discogs.
5. Open a search on Vinted, click **Connect Discogs**, paste your token and click **Connect**.

> Everyone uses their own token. Never share it or put it in this repo.

## This page

Open a search or a seller's closet. Type a name to find it, or look at the tips.

<p align="center"><img src="docs/images/en-page.png" width="480" alt="This page: Screenshot with example data"></p>

1. Read the page again, open the settings, fold the window or turn Sleeves off. Off means nothing is read or coloured, and only the power button stays. Drag the black bar to move the window, double-click it to put it back.
2. Type a name to search this page.
3. How much of the page is loaded. In a closet, scroll until everything is in.
4. What the colours mean and how many there are. Click one to see only those.
5. A tip: the title, the price, CD or vinyl, and why it suits you. A heart means you liked it.
6. Open the listing on Vinted, or look the record up on Discogs.

Each tip has a colour:

| Colour | Tip | Meaning |
| :---: | --- | --- |
| 🔴 | **Wanted** | in your wantlist or under Always look for |
| 🔵 | **Artist** | an artist you own or want, but another record |
| 🟢 | **Label** | a label you often buy, if the style fits too |
| 🟠 | **Your taste** | fits your styles, even if you don't know the artist |
| ⚪ | **Already yours** | in your collection |

Click a colour to see only those records. A closet loads while you scroll, so scroll all the way down first. The window shows how far you are.

**CD or vinyl** comes from the title. If the seller doesn't say, "Probably vinyl" means Discogs only knows the record on vinyl. "CD or vinyl?" means it can't be told, so check the photo.

**Same name, other artist?** If the name is somewhere else in the title, Discogs first has to confirm who made the record. Discogs also tells artists with the same name apart, like Nirvana and Nirvana (2).

## Wantlist

The big button searches Vinted for the next name in your list. Click again for the one after that, or **Skip**. A name you have done moves to **Done** at the bottom. It comes back after a week, because new records keep appearing, or right away with **Put back**.

There are five lists to pick from, all made from your own Discogs:

| List | What is in it |
| --- | --- |
| **Wantlist** | artists in your wantlist, and what you put under Always look for |
| **New for you** | artists you don't own yet, on labels you often buy |
| **Artists you own** | to find another record of theirs |
| **Labels** | labels you often buy |
| **Styles** | a broad search, Discogs then checks what suits you |

<p align="center"><img src="docs/images/en-wantlist.png" width="480" alt="Wantlist: Screenshot with example data"></p>

1. Searches Vinted for this name.
2. Which list you are in and how far you are. **Skip** goes to the next one without searching.
3. Type any name. Your lists are searched while you type, **Search** goes to Vinted.
4. Pick a list. The number says how many names are in it.
5. The names, with the reason why they are there. Click one to search for it right away.

## Sellers

### Where do these sellers come from?

From the pages you opened yourself. Sleeves does not search all of Vinted. An example:

1. You search for Omni Trio and Vinted shows 60 records.
2. Sleeves reads who sells each of them and compares the titles with your Discogs.
3. Five records suit you, from four different people. Those four are added to the list.

The more you search, the more sellers you get. Somebody who was never on your screen is not in the list, even if they have your whole wantlist.

### My Discogs and My likes

| List | Who is in it | Who comes first |
| --- | --- | --- |
| **My Discogs** | sellers with records that suit your Discogs, liked or not | a wanted record counts most, then artist, label and taste, with extra points for a like |
| **My likes** | sellers of things you liked on Vinted | whoever has most of your likes |

To fill **My likes**, click **Open my likes** and scroll all the way down. Sold items don't count.

<p align="center"><img src="docs/images/en-sellers.png" width="480" alt="Sellers: Screenshot with example data"></p>

1. Switch between sellers for your Discogs and sellers of your likes.
2. How many likes Sleeves knows. **Update** opens your likes page to read them again.
3. The seller, how many of your likes they have and what those cost together, with the bundle discount.
4. Your likes at this seller.
5. Other records of theirs that suit your Discogs. Handy to fill up a bundle.
6. Open Vinted's bundle page or the whole closet. **Hide** removes the seller from your list.

### Making a bundle

1. Pick a seller at the top of **My likes**.
2. Click **Make bundle**. Vinted's own bundle page opens, with your likes first.
3. Add the records you want there. Sleeves never adds or buys anything for you.

A bundle discount is shown once you have opened the seller's closet or one of their records.

## Settings

<p align="center"><img src="docs/images/en-settings.png" width="480" alt="Settings: Screenshot with example data"></p>

1. Your Discogs account. **Change** lets you paste another token.
2. One simple screen, or everything.
3. Artists or records that always come first, even if they are not in your wantlist.
4. Records in these styles are tipped first. The language is below that. Changes are saved by themselves.

## Good to know

- Only titles are read. A record that is only visible in a photo is not found.
- Checking titles on Discogs takes about a second each, so a big closet needs a few minutes. Numbers can still change until that is done.
- Your token, likes and sellers stay in your own browser. The token is only sent to Discogs.
- Records not seen for two weeks drop out of **My Discogs**, with at most 80 per seller. **Clear list** empties it.
- Sleeves only reads pages you open yourself and requests nothing extra from Vinted.
- Vinted's terms forbid external tools they have not approved, so use it at your own risk.
- The screenshots use example data. The sellers are made up.
- This is a personal project, not connected to Vinted or Discogs. Data provided by Discogs.

## Something wrong?

Open an [issue](https://github.com/thanh0000o/sleeves/issues) with the title of the record, the page you were on and a screenshot. Never include your token. What changed in each version is in the [changelog](CHANGELOG.md).

## Tests

```
node test/titles.js
node test/taste.js
node test/shop.js
node test/artist.js
python3 test/browser.py
```

---

Made by [thanh0000o](https://github.com/thanh0000o), with Claude.
