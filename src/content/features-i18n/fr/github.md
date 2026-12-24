---
title: "Intégration GitHub"
summary: "Relisez des pull requests avec des commentaires de ligne et des fichiers marqués comme vus, envoyez des revues, ouvrez un fichier sur GitHub à la ligne du curseur et passez d’un log de CI en échec à la ligne fautive. Utilise votre propre CLI <code>gh</code> : Editora ne manipule jamais de jeton."
description: "Relisez des pull requests avec commentaires de ligne et fichiers vus, envoyez des revues, suivez la CI et ouvrez les logs en échec à la ligne, via votre propre CLI gh."
alt: "La fenêtre d’outils GitHub qui liste les pull requests d’un dépôt, avec les onglets Issues et Runs"
source: "0b47aedfe7bb"
---

Relisez des pull requests, suivez la CI et sautez vers une ligne en échec sans ouvrir de navigateur. Editora passe par la [CLI `gh`](https://cli.github.com) sur laquelle vous êtes connecté : il ne manipule donc jamais de jeton, et GitHub Enterprise fonctionne sans configuration supplémentaire.

## Relire des pull requests

- **Lisez une pull request dans l’éditeur.** **GitHub : Examiner le diff de la pull request…** ouvre un onglet Fichiers modifiés avec la description rendue en Markdown et le nombre de `+` et de `−` par fichier. Cliquez sur un fichier pour afficher son diff.
- **Parcourez les modifications** avec `n` et `p` dans n’importe quel diff en lecture seule, et marquez chaque fichier comme vu au fur et à mesure, avec les marques de GitHub lui-même. **Modifications depuis votre dernière revue** n’affiche que ce qui est nouveau.
- **Commentaires de ligne.** Le diff d’un fichier affiche les fils de revue sur leurs lignes : lisez-les, répondez, résolvez-les ou rouvrez-les, et rédigez vos propres commentaires ou suggestions de modification.
- **Envoyez une revue**, pour approuver, demander des modifications ou commenter, avec **GitHub : soumettre l’examen…**. Vos brouillons partent avec elle sous forme de commentaires de ligne.
- **Récupérez une pull request** pour travailler dessus en local.

## Ouvrir et partager

- **Créez une pull request** à partir des commits de la branche et du modèle du dépôt, avec un choix de branche de base et la proposition de pousser d’abord la branche.
- **Ouvrez le fichier courant sur GitHub** à la ligne du curseur.

## Trouver ce qu’il vous faut

- **Une seule fenêtre d’outils** pour les pull requests, les issues et les exécutions Actions (`M-g p` dans le jeu de raccourcis Emacs). Une seule zone de filtre trouve tout ce qu’affiche une ligne : `42` et `#42` trouvent tous deux la PR 42.
- **Affinez les listes** par état, comme ouvert, fermé ou fusionné, ou à vos propres éléments, et chargez-en davantage à la demande.

## Suivre la CI

- **Les vérifications de CI dans la barre d’état** pour la pull request de la branche courante, mises à jour pendant leur exécution, avec la liste des vérifications et leurs logs à un clic.
- **Les logs en échec s’ouvrent à la ligne.** Le log d’une exécution en échec s’ouvre dans la console Sortie avec des cadres de pile cliquables reliés à votre copie locale.
- **Une transcription** des commandes `gh` qu’Editora a exécutées, avec codes de sortie et durées, se trouve dans l’onglet GitHub de la console.

Rien ne s’affiche tant que la prise en charge de Git n’est pas activée, que `gh` n’est pas connecté et que le dépôt n’a pas de pull request, d’issue ou d’exécution de workflow ouverte.

**Activé par défaut.** Désactivez l’intégration dans **Paramètres → Contrôle de version → GitHub**. Consultez le [guide GitHub](/docs/github/).
