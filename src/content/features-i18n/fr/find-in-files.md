---
title: "Rechercher dans les fichiers"
summary: "Recherche et remplacement dans tout le projet, avec les résultats regroupés par fichier, texte non enregistré compris, rapides grâce à ripgrep, plus la recherche incrémentale dans le fichier et AceJump."
description: "Recherche et remplacement dans tout le projet, résultats regroupés par fichier, avec ripgrep s’il est installé et sur l’hôte pour les dossiers distants, plus AceJump."
alt: "Rechercher dans les fichiers cherchant « themeFor » dans le projet avec ripgrep : 10 correspondances dans 6 fichiers, regroupées par fichier"
source: "51f78f5c3fce"
---

Recherchez et remplacez dans tout un projet, modifications non enregistrées comprises, et obtenez des réponses rapidement, même dans un gros dépôt ou sur un serveur.

## Chercher dans le projet

- **Rechercher dans les fichiers** s’ouvre avec `C-S-f` dans le jeu de raccourcis Emacs et `Ctrl+Shift+F` dans les autres (`Cmd+Shift+F` sur macOS), avec les correspondances regroupées par fichier.
- **Les options casse, regex et mot entier**, ainsi que des globs d’inclusion et d’exclusion, affinent la recherche.
- **Le texte non enregistré compte** : les fichiers ouverts sont recherchés tels qu’ils sont dans l’éditeur, et non tels qu’ils sont sur le disque.
- **Ignore le superflu** : ce qu’exclut `.gitignore`, tous les dossiers `node_modules`, les fichiers binaires et les fichiers de plus de 2 Mo.
- **Rapide avec ripgrep** lorsqu’il est installé. Dans un [dossier distant](/features/remote-sftp/), le ripgrep de l’hôte effectue la recherche en une seule commande.
- **Rechercher dans les fichiers (popup)** est une recherche rapide, pensée pour le clavier, quand vous ne voulez pas de la fenêtre d’outils.

## Remplacer dans plusieurs fichiers

**Remplacer dans les fichiers** réécrit les correspondances après confirmation. Les fichiers ouverts changent dans l’éditeur, où l’annulation fonctionne, et les fichiers fermés conservent leurs fins de ligne.

## Chercher dans le fichier courant

- **La recherche incrémentale** avec `C-s` et `C-r` dans le jeu de raccourcis Emacs, `Ctrl+F` dans les autres (`Cmd+F` sur macOS), met en évidence toutes les correspondances et les compte.
- **Aller : AceJump**, `M-g j` dans le jeu de raccourcis Emacs, attribue une étiquette à chaque endroit visible pour que vous puissiez y amener le curseur en tapant son étiquette.

Voir le [guide Rechercher dans les fichiers](/docs/navigation/#find-in-files).
