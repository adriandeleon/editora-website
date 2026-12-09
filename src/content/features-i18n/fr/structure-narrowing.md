---
title: "Restriction par la Structure"
summary: "Parcourez un fichier une fonction à la fois : un interrupteur de la fenêtre d’outils Structure restreint l’éditeur au symbole sur lequel vous cliquez, et un clic sur le suivant vous y amène."
description: "Lisez un fichier une déclaration à la fois : la fenêtre Structure restreint l’éditeur au symbole choisi, à la manière d’Emacs, avec un bandeau Élargir."
alt: "Une méthode Java restreinte : un bandeau orange indique que les lignes 39 à 62 sur 74 sont accessibles, avec Élargir, et la fenêtre Structure à côté"
source: "30e05b352bf9"
---

Un long fichier se lit plus facilement une fonction à la fois. Activez la restriction dans la fenêtre d’outils **Structure**, et chaque symbole choisi occupe seul l’éditeur, le reste du fichier étant mis de côté jusqu’à ce que vous élargissiez.

## Parcourir un fichier

- **L’interrupteur** : **Restreindre au bloc**, au bout de la rangée de tri de la fenêtre Structure, restreint l’éditeur au bloc du symbole choisi.
- **Symbole suivant** : tant que l’interrupteur est actif, un clic ou Entrée sur un autre symbole restreint à celui-ci au lieu de simplement y faire défiler.
- **Markdown** restreint un titre à sa section.
- **Au clavier** : `f` bascule l’interrupteur quand le plan a le focus, et **Structure : Basculer la restriction au bloc** peut recevoir une touche dans n’importe quel jeu de raccourcis.
- **Depuis la [Carte du projet](/features/project-map/)** : **Ouvrir** sur une carte de déclaration ouvre son fichier restreint à cette déclaration.

## Ce que signifie la restriction

- **Une vraie restriction, comme dans Emacs** : la recherche, le remplacement, les macros et Tout sélectionner ne voient que la région, et l’enregistrement écrit toujours le fichier entier.
- **Vous savez toujours où vous en êtes** : un bandeau orange nomme les lignes affichées, comme *Restreint aux lignes 32–36 sur 81*, avec un bouton **Élargir**.
- **Les numéros de ligne du fichier** restent dans la marge, la barre d’état et le plan, et le plan atténue les lignes hors de la région.
- **Élargissez comme vous voulez** pour en sortir : le bandeau, le badge de la barre d’état ou `C-x n w` dans le jeu de raccourcis Emacs. Les raccourcis `C-x n` de l’[héritage Emacs](/features/emacs-heritage/) restreignent aussi.
- **Pendant la restriction**, les fonctions du serveur de langage sont suspendues, et signets, notes et points d’arrêt ne sont enregistrés qu’une fois la vue élargie.

Voir le [guide du modèle d’édition Emacs](/docs/editing/#the-emacs-editing-model).
