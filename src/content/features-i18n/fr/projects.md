---
title: "Projets"
summary: "Des espaces de travail à dossier unique, chacun dans sa <strong>propre fenêtre</strong> avec sa session enregistrée, explorés en arborescence de fichiers ou sur la Carte du projet, avec des paramètres que l’équipe peut versionner."
description: "Des projets à dossier unique, chacun dans sa propre fenêtre avec une session enregistrée, une arborescence de fichiers, une Carte du projet et des paramètres versionnables par l’équipe."
alt: "Un fichier Java ouvert dans le projet Editora, avec les dossiers du projet dans l’arborescence Projet à droite et le menu Git dans la barre de menus"
source: "86be4cbc982f"
---

Un projet est un dossier qui s’ouvre dans sa propre fenêtre et se souvient de l’état où vous l’avez laissé : passer d’un dépôt à l’autre ne mélange jamais leurs fichiers, leurs onglets ou leurs paramètres.

## Une fenêtre par projet

- **Ouvrez un dossier** avec `C-x C-p` dans le jeu de raccourcis Emacs, ou **Projet : Ouvrir un dossier…** dans la palette ; changez avec `C-x p` ou **Projet : Changer…**.
- **Sa propre session** : les fichiers ouverts avec leurs curseurs et épinglages, l’onglet actif, les replis, la disposition des [groupes d’éditeurs](/features/editor-groups/) et les fenêtres d’outils, tout revient.
- **Sa propre portée** : tout ce qui se passe dans une fenêtre agit sur son projet, et les signets, les notes et les [configurations d’exécution](/features/run-configurations/) lui appartiennent.
- **Les dossiers distants** sont aussi des projets : un [dossier sur un serveur](/features/remote-sftp/) a sa propre fenêtre, ses onglets et son approbation.
- **Fermer** un projet vous ramène à la session globale.

## Arborescence et carte

La fenêtre d’outils Projet affiche le dossier en arborescence, avec sélection multiple, déplacement par glisser et les actions sur les fichiers que vous attendez. Son bouton **Carte** ouvre le même projet sur la [Carte du projet](/features/project-map/), et les deux partagent un même menu contextuel : Nouveau, renommer, Historique local, signets, Git et le reste fonctionnent dans l’un comme dans l’autre.

Pour démarrer un projet à partir d’un archétype ou d’un modèle, voir [Démarrer un projet](/features/starting-a-project/).

## Des paramètres à versionner

Un projet peut contenir `.editora/settings.json`, dont les valeurs remplacent les vôtres pour quiconque l’ouvre :

- **Édition** : indentation, taille de tabulation, règles, retour à la ligne, espaces en fin de ligne, saut de ligne final et langue de l’orthographe.
- **Outils** : la commande lancée par chaque outil de build, les programmes de débogage Java, Python et JavaScript, et le JDK et les outils de build utilisés par le projet.
- **Serveurs de langage** : lequel s’exécute pour un langage, et s’il s’exécute tout court.

Un dépôt peut alors utiliser une indentation de deux espaces et un serveur JDK 17 pendant qu’un autre utilise des tabulations et JDK 25, sans paramètre global à basculer. Les valeurs s’appliquent une fois le dossier approuvé, et `.editorconfig` reste prioritaire. Dans une fenêtre de projet, les Paramètres basculent en haut entre **Tous les projets** et **Ce projet**, et **Projet : Modifier les paramètres du projet…** crée le fichier avec un exemple. L’apparence, les raccourcis et les polices restent personnels.

**Activé par défaut.** Désactivez-le dans **Paramètres → Espace de travail** (**Activer les projets**). Voir le [guide des projets](/docs/workspace/#projects).
