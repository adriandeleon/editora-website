---
title: "Diff et fusion"
summary: "Comparez fichiers, dossiers, patchs et modifications Git côte à côte ou en vue unifiée, appliquez les modifications bloc par bloc et résolvez les conflits de fusion à trois voies."
description: "Diffs côte à côte et unifiés de fichiers, dossiers, patchs et modifications Git, avec mise en évidence des mots, actions par bloc et résolution de fusion à trois voies."
alt: "Un fichier Java côte à côte avec sa version HEAD, la ligne et les mots modifiés mis en évidence"
source: "c7dbb1be7dc9"
---

Voyez exactement ce qui a changé, prenez les parties qui vous intéressent et réglez les conflits de fusion sans modifier les marqueurs de conflit à la main.

## Tout comparer

- **Un fichier avec Git** : **Diff : Comparer avec HEAD** (`C-x v =` dans le jeu de raccourcis Emacs), ou avec un commit, une branche ou une étiquette. Les modifications non enregistrées comptent.
- **Deux fichiers ou deux dossiers**, ou un fichier avec le presse-papiers ou un texte vide.
- **Tout un ensemble de modifications** : toutes les modifications indexées ou de l’arbre de travail, ou un fichier `.patch`, s’ouvrent en une seule revue que vous parcourez fichier par fichier.

## Lire les modifications

- **Côte à côte ou unifié**, avec les mots modifiés mis en évidence dans chaque ligne et une vue d’ensemble de tout le fichier sur le bord droit.
- **Réduisez le bruit** : ignorez les espaces ou la casse, repliez les lignes inchangées, renvoyez les longues lignes à la ligne ou inversez les côtés.
- **Alignez les lignes apparentées** grâce à l’alignement intelligent : une ligne modifiée reste en face de son ancienne version même si des lignes ont été insérées ou supprimées autour.
- **L’intelligence du code des deux côtés** : l’info-bulle, Aller à la définition, Rechercher les références et Afficher sur la carte fonctionnent dans un diff, y compris sur les lignes de la révision.
- **Relisez plusieurs fichiers dans l’ordre** : d’abord les sources, puis les tests, la configuration et la documentation, les fichiers générés étant mis de côté. Marquez chaque fichier comme vu, ou demandez à l’IA une visite guidée.
- **Commentez en lisant** : ajoutez des commentaires de revue sur les lignes du côté de votre fichier, comme dans l’éditeur. Voir [Git](/features/git/).

## Appliquer ce que vous voulez

- **Reportez une modification** dans votre fichier avec les actions de la marge, chacune annulable, ou modifiez un brouillon du résultat et enregistrez-le.
- **Travaillez avec Git** depuis le diff : indexez, désindexez ou annulez un bloc ou une seule ligne, copiez un bloc ou ouvrez la ligne modifiée dans l’éditeur.
- **Exportez** la comparaison sous forme de patch.

## Résoudre les conflits

**Fusion : Résoudre les conflits** ouvre une résolution à trois voies à partir de la base, de la nôtre et de la leur de Git. Les modifications compatibles se combinent d’elles-mêmes, chaque conflit restant propose Le nôtre, Le leur, Les deux ou La base, et une résolution complète enregistre et indexe le fichier. Des modifications sur des lignes voisines comptent comme un seul conflit, comme dans Git : rien n’est donc fusionné à votre insu.

Voir le [guide Diff et fusion](/docs/diff-merge/).
