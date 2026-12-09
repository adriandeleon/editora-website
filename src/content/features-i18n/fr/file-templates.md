---
title: "Modèles de fichiers"
summary: "Nouveau fichier depuis un modèle : des squelettes d’un ou plusieurs fichiers qui renseignent pour vous l’auteur, la date, le nom du fichier et le paquet, avec 37 modèles fournis et de la place pour les vôtres."
description: "Nouveau fichier depuis un modèle : 37 modèles fournis, d’un ou plusieurs fichiers, qui demandent leurs variables, plus vos propres modèles."
alt: "Le sélecteur Nouveau fichier depuis un modèle, qui liste des modèles Java, HTML, Markdown, Python et shell"
source: "0c04bb1b1332"
---

Démarrez un fichier à partir d’un modèle plutôt que d’une page blanche ou d’une copie du précédent. **Modèle : Nouveau fichier depuis un modèle…**, `C-c C-n` dans le jeu de raccourcis Emacs ou le bouton de la barre d’outils, ne demande que ce qu’il ne peut pas renseigner lui-même, et chaque champ est prérempli : **Créer** suffit donc à obtenir un fichier qui fonctionne.

## Ce qui est fourni

Editora fournit 37 modèles :

- **Code** : une classe Java, un test JUnit 5, des scripts Python, Node.js, shell et Zsh, une page HTML et un `pom.xml` Maven.
- **XML** : un schéma, une feuille de style XSLT et un fichier XML lié à un schéma pour qu’il soit validé dès le départ.
- **Fichiers qu’Editora prévisualise ou exécute** : Markdown, Typst, Mermaid, Markwhen et requêtes HTTP avec fichiers d’environnement.
- **Rédaction** : un README, un changelog, un compte rendu de décision, un billet de blog et des notes de réunion.
- **Fichiers de projet** : les licences MIT et Apache 2.0, `.gitignore`, `.editorconfig`, des modèles de ticket et de PR GitHub, et un Dockerfile Java.
- **Projets entiers** : les modèles à plusieurs fichiers démarrent un projet ; voir [Démarrer un projet](/features/starting-a-project/).

## Comment il se remplit

- **Les variables** comme l’auteur, la date, le nom du fichier et le paquet sont renseignées pour vous, et le curseur se place là où le modèle l’indique.
- **Rien n’est écrasé** : avant d’écrire, un modèle liste les fichiers qui existent déjà.
- **Adapté au projet** : les fichiers suivent son `.editorconfig`, et un script qui commence par `#!` est rendu exécutable.

## Vos propres modèles

Ajoutez des modèles dans `~/.editora/templates/`, ou utilisez **Modèle : Modifier les modèles utilisateur…** pour copier un modèle fourni et le modifier.

Voir le [guide des modèles de fichiers](/docs/snippets-templates/#file-templates).
