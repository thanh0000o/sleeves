<div align="center">

![status](https://img.shields.io/badge/status-in_development-2f9563?labelColor=004b11)
![version](https://img.shields.io/badge/version-0.13-8230fb?labelColor=004b11)
![runs on](https://img.shields.io/badge/runs_on-Tampermonkey-2f9563?labelColor=004b11)

  <a href="../README.md"><img src="https://img.shields.io/badge/READ_IN_ENGLISH-195f36?style=for-the-badge" alt="Read in English"></a>
  <a href="README.nl.md"><img src="https://img.shields.io/badge/LEES_IN_HET_NEDERLANDS-195f36?style=for-the-badge" alt="Lees in het Nederlands"></a>
  <a href="README.de.md"><img src="https://img.shields.io/badge/AUF_DEUTSCH_LESEN-195f36?style=for-the-badge" alt="Auf Deutsch lesen"></a>
  <a href="README.fr.md"><img src="https://img.shields.io/badge/LIRE_EN_FRAN%C3%87AIS-8230fb?style=for-the-badge" alt="Lire en français"></a>

# Sleeves

Trouve sur Vinted les disques que tu cherches et les vendeurs qui en ont le plus, grâce à ton Discogs.

</div>

---

## À quoi ça sert

Chercher des disques sur Vinted, c'est taper chaque nom soi-même, et on ne peut pas chercher dans le dressing d'un vendeur. Sleeves ajoute une petite fenêtre qui fait les deux. Connecte ton Discogs, ouvre une recherche ou un dressing, et elle te montre les disques qui te correspondent. Tu peux aussi chercher un nom sur la page.

| Couleur | Suggestion | Signification |
| :---: | --- | --- |
| 🔴 | **Recherché** | dans ta wantlist ou dans Toujours chercher |
| 🔵 | **Artiste** | un artiste que tu as ou cherches, mais un autre disque |
| 🟢 | **Label** | un label que tu as souvent, si le style te correspond aussi |
| 🟠 | **Tes goûts** | correspond à tes styles, même si tu ne connais pas l'artiste |
| ⚪ | **Déjà à toi** | dans ta collection |

Chaque suggestion indique sa raison, avec des liens vers l'annonce et vers Discogs.

Tu veux plus ? Choisis **Tout** dans **Réglages** et tu obtiens trois onglets.

| Onglet | Ce qu'il fait |
| --- | --- |
| **Cette page** | Cherche sur la page et vois quels disques te correspondent. |
| **Wantlist** | Parcourt ta wantlist. Chaque clic ouvre sur Vinted une recherche pour l'artiste suivant. |
| **Vendeurs** | Montre qui a le plus pour toi, d'après ton Discogs ou tes favoris. **Créer un lot** ouvre la page des lots de Vinted, avec tes favoris en premier. |

## Installer

1. Installe [Tampermonkey](https://www.tampermonkey.net/) dans ton navigateur.
2. Dans Chrome, fais un clic droit sur l'icône, choisis **Gérer l'extension** et active **Autoriser les scripts utilisateur**.
3. Ouvre [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) et clique sur **Installer**. Les mises à jour arrivent ensuite toutes seules.
4. Crée un jeton sous [Developers](https://www.discogs.com/settings/developers) sur Discogs.
5. Ouvre une recherche sur Vinted, clique sur **Connecter Discogs**, colle ton jeton et clique sur **Connecter**.

> Chacun utilise son propre jeton. Ne le partage jamais et ne le mets pas dans ce dépôt.

## Utiliser

- Ouvre une recherche ou le dressing d'un vendeur et tape un nom, ou regarde les suggestions.
- Dans un dressing, fais d'abord défiler la page jusqu'en bas. La fenêtre indique ce qui est chargé.
- Ajoute des artistes et des styles dans **Réglages** pour les mettre en avant.
- Pour tes favoris : va dans **Vendeurs**, **Mes favoris**, ouvre tes favoris et fais défiler jusqu'en bas.
- Vérifier un titre sur Discogs prend environ une seconde, donc quelques minutes pour un grand dressing.
- Ce que Sleeves retient reste sur ton ordinateur.
- La fenêtre existe en français, anglais, néerlandais et allemand.

## Bon à savoir

- Un nom ne suffit pas pour une suggestion **Artiste**. Discogs vérifie aussi qui a fait le disque et distingue les artistes du même nom.
- **CD ou vinyle** vient du titre. Si le vendeur ne le dit pas, "Probablement" veut dire que Discogs ne connaît le disque que dans ce format.
- Seuls les titres sont lus. Un disque visible uniquement sur une photo n'est pas trouvé.
- Seules les pages que tu ouvres toi-même sont lues, rien de plus n'est demandé à Vinted.
- Les conditions de Vinted interdisent les outils externes non approuvés. Tu l'utilises donc à tes risques.
- Projet personnel, sans lien avec Vinted ni Discogs. Data provided by Discogs.

## Tests

```
node test/titles.js
node test/taste.js
node test/shop.js
node test/artist.js
python3 test/browser.py
```

---

Fait par [thanh0000o](https://github.com/thanh0000o), avec Claude.
