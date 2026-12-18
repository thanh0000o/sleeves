<div align="center">

![status](https://img.shields.io/badge/status-in_development-2f9563?labelColor=004b11)
![version](https://img.shields.io/badge/version-0.18-8230fb?labelColor=004b11)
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

Sur Vinted, il faut taper chaque artiste soi-même, et on ne peut pas chercher dans le dressing d'un vendeur. Sleeves ajoute à Vinted une petite fenêtre qui aide pour les deux. Elle compare les disques à l'écran avec ton Discogs et montre lesquels te correspondent, et pourquoi.

Dans **Réglages**, tu choisis ce que tu vois :

- **Recherche seule** tient sur un écran, avec un champ de recherche et des suggestions pour la page ouverte. Les nouveaux utilisateurs commencent ici.
- **Tout** ajoute deux onglets : un pour parcourir ta wantlist et un avec les meilleurs vendeurs.

## Installer

1. Installe [Tampermonkey](https://www.tampermonkey.net/) dans ton navigateur.
2. Dans Chrome, fais un clic droit sur l'icône, choisis **Gérer l'extension** et active **Autoriser les scripts utilisateur**.
3. Ouvre [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) et clique sur **Installer**. Les mises à jour arrivent ensuite toutes seules.
4. Crée un jeton sous [Developers](https://www.discogs.com/settings/developers) sur Discogs.
5. Ouvre une recherche sur Vinted, clique sur **Connecter Discogs**, colle ton jeton et clique sur **Connecter**.

> Chacun utilise son propre jeton. Ne le partage jamais et ne le mets pas dans ce dépôt.

## Cette page

Ouvre une recherche ou le dressing d'un vendeur. Tape un nom ou regarde les suggestions.

<p align="center"><img src="images/fr-page.png" width="480" alt="Cette page: Capture d'écran avec des données d'exemple"></p>

1. Relire la page, ouvrir les réglages, réduire la fenêtre ou désactiver Sleeves. Désactivé veut dire que rien n'est lu ni coloré, et seul le bouton marche/arrêt reste. Fais glisser la barre noire pour déplacer la fenêtre, double-clique dessus pour la remettre en place.
2. Tape un nom pour chercher sur cette page.
3. Ce qui est chargé. Dans un dressing, fais défiler jusqu'à ce que tout y soit.
4. Ce que veulent dire les couleurs, et combien il y en a. Clique pour ne voir que celles-là.
5. Une suggestion : le titre, le prix, CD ou vinyle, et pourquoi elle te correspond. Un cœur veut dire qu'elle est dans tes favoris.
6. Ouvre l'annonce sur Vinted ou regarde le disque sur Discogs.

Chaque suggestion a une couleur :

| Couleur | Suggestion | Signification |
| :---: | --- | --- |
| 🔴 | **Recherché** | dans ta wantlist ou dans Toujours chercher |
| 🔵 | **Artiste** | un artiste que tu as ou cherches, mais un autre disque |
| 🟢 | **Label** | un label que tu as souvent, si le style te correspond aussi |
| 🟠 | **Tes goûts** | correspond à tes styles, même si tu ne connais pas l'artiste |
| ⚪ | **Déjà à toi** | dans ta collection |

Clique sur une couleur pour ne voir que ces disques. Un dressing se charge pendant que tu fais défiler, donc descends d'abord jusqu'en bas. La fenêtre indique où tu en es.

**CD ou vinyle** vient du titre. Si le vendeur ne le dit pas, "Probablement vinyle" veut dire que Discogs ne connaît le disque qu'en vinyle. Avec "CD ou vinyle ?", impossible de savoir, regarde alors la photo.

**Même nom, autre artiste ?** Si le nom se trouve ailleurs dans le titre, Discogs doit d'abord confirmer qui a fait le disque. Discogs distingue aussi les artistes du même nom, comme Nirvana et Nirvana (2).

## Wantlist

Le grand bouton cherche sur Vinted le nom suivant de ta liste. Clique encore pour le suivant, ou sur **Passer**. Un nom déjà fait passe dans **Fait**, en bas. Il revient après une semaine, car de nouveaux disques arrivent sans cesse, ou tout de suite avec **Remettre**.

Tu choisis parmi cinq listes, toutes tirées de ton propre Discogs :

| Liste | Ce qu'elle contient |
| --- | --- |
| **Wantlist** | les artistes de ta wantlist, et ce que tu as mis dans Toujours chercher |
| **Nouveau pour toi** | des artistes que tu n'as pas encore, sur des labels que tu achètes souvent |
| **Artistes que tu as** | pour trouver un autre disque d'eux |
| **Labels** | les labels que tu achètes souvent |
| **Styles** | une recherche large, Discogs vérifie ensuite ce qui te correspond |

<p align="center"><img src="images/fr-wantlist.png" width="480" alt="Wantlist: Capture d'écran avec des données d'exemple"></p>

1. Cherche ce nom sur Vinted.
2. Dans quelle liste tu es, et où tu en es. **Passer** va au suivant sans chercher.
3. Tape un nom toi-même. Tes listes sont parcourues pendant que tu tapes, **Chercher** va sur Vinted.
4. Choisis une liste. Le chiffre dit combien de noms elle contient.
5. Les noms, avec la raison de leur présence. Clique sur un nom pour le chercher tout de suite.

## Vendeurs

### D'où viennent ces vendeurs ?

Des pages que tu as ouvertes toi-même. Sleeves ne parcourt pas tout Vinted. Un exemple :

1. Tu cherches Omni Trio et Vinted montre 60 disques.
2. Sleeves lit qui les vend et compare les titres avec ton Discogs.
3. Cinq disques te correspondent, chez quatre personnes différentes. Ces quatre-là entrent dans la liste.

Plus tu cherches, plus tu obtiens de vendeurs. Quelqu'un qui n'est jamais passé à l'écran n'est pas dans la liste, même s'il a toute ta wantlist.

### Mon Discogs et Mes favoris

| Liste | Qui s'y trouve | Qui est en haut |
| --- | --- | --- |
| **Mon Discogs** | les vendeurs de disques qui correspondent à ton Discogs, en favoris ou non | un disque recherché compte le plus, puis artiste, label et goûts, avec des points en plus pour un favori |
| **Mes favoris** | les vendeurs d'articles que tu as mis en favoris sur Vinted | celui qui a le plus de tes favoris |

Pour remplir **Mes favoris**, clique sur **Ouvrir mes favoris** et fais défiler jusqu'en bas. Ce qui est vendu ne compte pas.

<p align="center"><img src="images/fr-sellers.png" width="480" alt="Vendeurs: Capture d'écran avec des données d'exemple"></p>

1. Passe des vendeurs pour ton Discogs aux vendeurs de tes favoris.
2. Combien de favoris Sleeves connaît. **Mettre à jour** ouvre tes favoris pour les relire.
3. Le vendeur, combien de tes favoris il a et leur prix ensemble, avec la réduction sur les lots.
4. Tes favoris chez ce vendeur.
5. D'autres disques de ce vendeur qui correspondent à ton Discogs. Pratique pour compléter un lot.
6. Ouvre la page des lots de Vinted ou tout le dressing. **Masquer** retire le vendeur de ta liste.

### Créer un lot

1. Choisis un vendeur en haut de **Mes favoris**.
2. Clique sur **Créer un lot**. La page des lots de Vinted s'ouvre, avec tes favoris en premier.
3. Ajoute là les disques que tu veux. Sleeves n'ajoute et n'achète jamais rien à ta place.

La réduction sur les lots s'affiche dès que tu as ouvert le dressing du vendeur ou un de ses disques.

## Réglages

<p align="center"><img src="images/fr-settings.png" width="480" alt="Réglages: Capture d'écran avec des données d'exemple"></p>

1. Ton compte Discogs. **Modifier** permet de coller un autre jeton.
2. Un seul écran simple, ou tout.
3. Artistes ou disques toujours affichés en premier, même hors de ta wantlist.
4. Les disques de ces styles sont suggérés en premier. La langue se trouve en dessous. Tout est enregistré automatiquement.

## Bon à savoir

- Seuls les titres sont lus. Un disque visible uniquement sur une photo n'est pas trouvé.
- Vérifier un titre sur Discogs prend environ une seconde, donc quelques minutes pour un grand dressing. D'ici là, les nombres peuvent encore changer.
- Ton jeton, tes favoris et les vendeurs restent dans ton navigateur. Le jeton n'est envoyé qu'à Discogs.
- Les disques non revus depuis deux semaines sortent de **Mon Discogs**. Il y en a 80 au maximum par vendeur. **Vider la liste** efface tout.
- Sleeves lit seulement les pages que tu ouvres toi-même et ne demande rien de plus à Vinted.
- Les conditions de Vinted interdisent les outils externes non approuvés. Tu l'utilises donc à tes risques.
- Les captures montrent des données d'exemple. Les vendeurs sont inventés.
- Projet personnel, sans lien avec Vinted ni Discogs. Data provided by Discogs.

## Quelque chose ne va pas ?

Ouvre une [issue](https://github.com/thanh0000o/sleeves/issues) avec le titre du disque, la page où tu étais et une capture d'écran. N'y mets jamais ton jeton. Les changements de chaque version sont dans le [changelog](../CHANGELOG.md) (en anglais).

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
