---
title: "Coloration des TODO"
summary: "Des motifs regex configurables (TODO, FIXME et les vôtres) sont colorés dans l’éditeur et rassemblés dans une fenêtre d’outils TODO, avec des repères sur la barre de défilement et la minicarte."
description: "TODO, FIXME et vos propres motifs regex sont colorés dans l’éditeur, listés dans une fenêtre TODO et marqués sur la barre de défilement et la minicarte."
alt: "Des commentaires TODO colorés dans un fichier Java, avec la fenêtre TODO qui compte 1 309 correspondances dans 163 fichiers"
source: "167ddd4b700a"
---

---
---
Chaque TODO, FIXME et motif de votre cru ressort là où il est écrit et est rassemblé dans une seule liste : les notes que vous laissez dans le code sont reprises un jour.

## Les voir

- **Colorés dans le texte**, chaque motif dans sa propre couleur.
- **Des repères** sur la barre de défilement et le bord de la minicarte montrent où ils se trouvent ; cliquez sur l’un d’eux pour y sauter.
- **La fenêtre TODO** s’ouvre avec `M-g o` dans le jeu de raccourcis Emacs, ou **Fenêtre d'outils : TODO** dans la palette, et liste chaque correspondance du projet, groupée par fichier.
- **Correspondance suivante et précédente** dans le fichier avec `M-g ]` et `M-g [` dans le jeu de raccourcis Emacs, ou **TODO : Correspondance suivante** dans la palette.

## Les organiser

- **Étiquettes et priorités** : écrivez `TODO [auth] (high) fix token refresh`, et la fenêtre TODO groupe les correspondances par fichier, priorité, étiquette ou mot-clé.
- **Modifiez depuis la liste** : faites un clic droit sur une correspondance pour la marquer comme faite, définir sa priorité ou changer son texte, et la source change en conséquence.

## Choisir les motifs

**Paramètres → TODO → Coloration TODO** définit le nom, la regex, la couleur et la casse de chaque motif. Six sont fournis avec Editora : TODO, FIXME, HACK, NOTE, XXX et DONE. La regex d’un nouveau motif se remplit d’après son nom.

**Activée par défaut.** Désactivez-la dans **Paramètres → TODO → Coloration TODO** (**Colorer les motifs TODO/FIXME**). Voir le [guide de la coloration des TODO](/docs/todo/).
