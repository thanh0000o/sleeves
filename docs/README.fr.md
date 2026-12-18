<div align="center">

![status](https://img.shields.io/badge/status-in_development-6b6a66?labelColor=3a3a38)
![version](https://img.shields.io/badge/version-0.18-6b6a66?labelColor=3a3a38)
![runs on](https://img.shields.io/badge/runs_on-Tampermonkey-6b6a66?labelColor=3a3a38)

  <a href="../README.md"><img src="https://img.shields.io/badge/READ_IN_ENGLISH-6b6a66?style=for-the-badge" alt="Read in English"></a>
  <a href="README.nl.md"><img src="https://img.shields.io/badge/LEES_IN_HET_NEDERLANDS-6b6a66?style=for-the-badge" alt="Lees in het Nederlands"></a>
  <a href="README.de.md"><img src="https://img.shields.io/badge/AUF_DEUTSCH_LESEN-6b6a66?style=for-the-badge" alt="Auf Deutsch lesen"></a>
  <a href="README.fr.md"><img src="https://img.shields.io/badge/LIRE_EN_FRAN%C3%87AIS-1d5fd1?style=for-the-badge" alt="Lire en français"></a>

# Sleeves

Trouve sur Vinted les disques que tu cherches et les vendeurs qui en ont le plus, grâce à ton Discogs.

<img src="images/fr-hero.png" width="900" alt="Sleeves : suggestions sur cette page, noms à chercher et meilleurs vendeurs">

</div>

## Ce que tu peux faire

- **Chercher sur une page ou dans tout un dressing.** Tape un nom, ou laisse Sleeves montrer les disques qui te correspondent, et pourquoi.
- **Parcourir ta wantlist.** Un clic cherche l'artiste suivant sur Vinted. Tu reçois aussi de nouveaux artistes, des labels et des styles proches de ta collection.
- **Faire de meilleurs lots.** Vois quel vendeur a le plus de tes favoris et commande-les ensemble.

Tu débutes ? Tu commences avec un seul écran simple. La wantlist et les vendeurs apparaissent quand tu choisis **Tout** dans **Réglages**.

> [!WARNING]
> Les conditions de Vinted interdisent les outils externes non approuvés, et un compte peut être bloqué pour cela. Sleeves lit seulement les pages que tu ouvres toi-même, mais tu l'utilises à tes risques.

## Installer

1. Installe [Tampermonkey](https://www.tampermonkey.net/) dans ton navigateur.
2. Dans Chrome, fais un clic droit sur l'icône, choisis **Gérer l'extension** et active **Autoriser les scripts utilisateur**.
3. Ouvre [**sleeves.user.js**](https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js) et clique sur **Installer**. Les mises à jour arrivent ensuite toutes seules.
4. Crée ton propre jeton sous [Developers](https://www.discogs.com/settings/developers) sur Discogs. Ne le partage jamais.
5. Ouvre une recherche sur Vinted, clique sur **Connecter Discogs**, colle ton jeton et clique sur **Connecter**.

## Comment ça marche ?

Le [guide](GUIDE.fr.md) explique chaque bouton, avec des captures d'écran : ce que veulent dire les couleurs, d'où viennent les vendeurs et comment créer un lot.

## Bon à savoir

- Seuls les titres sont lus. Un disque visible uniquement sur une photo n'est pas trouvé.
- Vérifier un titre prend environ une seconde, donc quelques minutes pour un grand dressing.
- Ton jeton, tes favoris et les vendeurs restent dans ton navigateur. Le jeton n'est envoyé qu'à Discogs.

## Quelque chose ne va pas ?

Ouvre une [issue](https://github.com/thanh0000o/sleeves/issues) avec le titre du disque et une capture d'écran. N'y mets jamais ton jeton. Le [changelog](../CHANGELOG.md) dit ce qui a changé dans chaque version (en anglais).

---

<sub>This application uses Discogs’ API but is not affiliated with, sponsored or endorsed by Discogs. ‘Discogs’ is a trademark of Zink Media, LLC.</sub>

<sub>Data provided by [Discogs](https://www.discogs.com). Sans lien avec Vinted non plus. Les vendeurs des captures sont inventés.</sub>

Fait par [thanh0000o](https://github.com/thanh0000o), avec Claude.
