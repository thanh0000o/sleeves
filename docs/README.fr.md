<div align="center">

![status](https://img.shields.io/badge/status-in_development-2f9563?labelColor=004b11)
![version](https://img.shields.io/badge/version-0.10-8230fb?labelColor=004b11)
![runs on](https://img.shields.io/badge/runs_on-Tampermonkey-2f9563?labelColor=004b11)

  <a href="../README.md"><img src="https://img.shields.io/badge/READ_IN_ENGLISH-195f36?style=for-the-badge" alt="Read in English"></a>
  <a href="README.nl.md"><img src="https://img.shields.io/badge/LEES_IN_HET_NEDERLANDS-195f36?style=for-the-badge" alt="Lees in het Nederlands"></a>
  <a href="README.de.md"><img src="https://img.shields.io/badge/AUF_DEUTSCH_LESEN-195f36?style=for-the-badge" alt="Auf Deutsch lesen"></a>
  <a href="README.fr.md"><img src="https://img.shields.io/badge/LIRE_EN_FRAN%C3%87AIS-8230fb?style=for-the-badge" alt="Lire en français"></a>

# Sleeves

Trouve les disques que tu cherches dans n'importe quel dressing Vinted, grâce à ton Discogs.

</div>

---

## À quoi ça sert

Certains vendeurs ont des centaines de disques, sans moyen de chercher dedans. Sleeves ajoute une petite fenêtre à leur page Vinted. Tape un nom, ou laisse ton Discogs te montrer ce qui pourrait te plaire.

| Couleur | Suggestion | Signification |
| :---: | --- | --- |
| 🔴 | **Recherché** | dans ta wantlist ou tes mots-clés |
| 🔵 | **Artiste** | un artiste que tu as ou cherches, mais un autre disque |
| 🟢 | **Label** | un label que tu as souvent, si le style te correspond aussi |
| 🟣 | **Tes goûts** | correspond à tes styles, même si tu ne connais pas l'artiste |
| ⚪ | **Déjà à toi** | dans ta collection |

Chaque suggestion indique sa raison, avec des liens vers l'annonce et vers Discogs.

## Installer

1. Installe [Tampermonkey](https://www.tampermonkey.net/) dans ton navigateur.
2. Dans Chrome, fais un clic droit sur l'icône, choisis **Gérer l'extension** et active **Autoriser les scripts utilisateur**.
3. Crée un nouveau script, efface tout, colle [`sleeves.user.js`](../sleeves.user.js) et appuie sur Ctrl+S.
4. Crée un jeton sous [Developers](https://www.discogs.com/settings/developers) sur Discogs.
5. Ouvre un vendeur sur Vinted, clique sur **Réglages**, colle ton jeton et clique sur **Connecter**.

> Chacun utilise son propre jeton. Ne le partage jamais et ne le mets pas dans ce dépôt.

## Utiliser

- Fais d'abord défiler la page jusqu'en bas. La fenêtre indique ce qui est chargé et devient verte quand tout y est.
- Ajoute des mots-clés et des styles dans **Réglages** pour les mettre en avant.
- Vérifier un titre sur Discogs prend environ une seconde, donc quelques minutes pour un grand dressing.
- La fenêtre existe en français, anglais, néerlandais et allemand.

## Bon à savoir

- Seuls les titres sont lus. Un disque visible uniquement sur une photo n'est pas trouvé.
- Seul ce que Vinted a déjà chargé dans ton navigateur est lu, rien de plus n'est demandé.
- Les conditions de Vinted interdisent les outils externes non approuvés. Tu l'utilises donc à tes risques.
- Projet personnel, sans lien avec Vinted ni Discogs. Data provided by Discogs.

## Tests

```
node test/titles.js
node test/taste.js
node test/shop.js
python3 test/browser.py
```

---

Fait par [thanh0000o](https://github.com/thanh0000o), avec Claude.
