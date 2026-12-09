---
title: "Curseurs multiples"
summary: "Ajoutez un curseur à l’occurrence suivante, au-dessus ou en dessous, sur chaque occurrence ou à la fin de chaque ligne sélectionnée, divisez une sélection en lignes, ou faites un <kbd>Alt</kbd>-glisser pour une sélection en colonne ou en bloc et modifier de nombreux endroits à la fois."
description: "Ajoutez des curseurs à l’occurrence suivante ou à toutes, au-dessus ou en dessous, ou en fin de ligne, divisez une sélection en lignes, ou sélectionnez une colonne par Alt-glisser."
alt: "Cinq curseurs dans une colonne de lignes Java, le même mot tapé à chacun"
source: "e4f81e44b9f5"
---

Modifiez dix endroits à la fois au lieu de faire dix fois la même modification. Placez un curseur partout où la modification doit aller, tapez une fois, et elle s’applique à chaque curseur ; `Esc` revient à un seul.

## Ajouter des curseurs

- **Alt-glisser** trace une sélection en colonne ou en bloc avec un curseur sur chaque ligne, dans tous les jeux de raccourcis.
- **Édition : Ajouter un curseur à l'occurrence suivante** ajoute un curseur à la prochaine correspondance de la sélection.
- **Édition : Ajouter un curseur au-dessus** et **Édition : Ajouter un curseur en dessous** empilent des curseurs sur les lignes voisines.
- **Édition : Sélectionner toutes les occurrences** place un curseur sur chaque occurrence de la sélection, ou du mot sous le curseur.
- **Alt+Entrée dans la barre de recherche** place un curseur sur chaque correspondance, si bien que les options de casse, d’expression régulière et de mot entier de la recherche décident lesquelles en reçoivent un.
- **Édition : Ajouter des curseurs en fin de ligne** place un curseur à la fin de chaque ligne sélectionnée.
- **Édition : Diviser la sélection en lignes** transforme une sélection en une sélection par ligne couverte.

## Ajuster l’ensemble

- **Édition : Ignorer l'occurrence** déplace la sélection la plus récente vers la correspondance suivante au lieu d’en ajouter une.
- **Édition : Retirer le dernier curseur ajouté** retire le curseur le plus récent, un à la fois.

## Modifier à chaque curseur

- **La saisie, Tab et Shift+Tab** s’appliquent à chaque curseur, et les [commandes de ligne](/features/line-and-text-tools/) s’exécutent à chacun en une seule étape d’annulation.
- **Les déplacements se démultiplient** : les flèches et `C-f`, `C-b`, `C-n`, `C-p`, `C-a`, `C-e`, `M-f` et `M-b` déplacent chaque curseur. Les déplacements par page et dans le document ne déplacent que le curseur principal.

Dans le jeu de raccourcis Emacs, les commandes de curseur sont dans la palette. Les jeux de raccourcis VS Code, Sublime Text et IntelliJ IDEA les associent comme le font ces éditeurs, par exemple `Ctrl+D` pour l’occurrence suivante dans VS Code et Sublime Text (`Cmd+D` sur macOS) ; voir les [raccourcis clavier](/keybindings/).

**Activé par défaut.** Désactivez-le dans **Paramètres → Éditeur**. Voir le [guide de l’édition](/docs/editing/#multiple-cursors).
