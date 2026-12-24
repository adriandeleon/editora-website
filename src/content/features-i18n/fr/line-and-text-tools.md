---
title: "Commandes de ligne et outils de texte"
summary: "Insérez, supprimez, sélectionnez et indentez des lignes entières à chaque curseur ; triez, filtrez et dédoublonnez des lignes ; encodez, décodez et échappez la sélection ; incrémentez le nombre à chaque curseur."
description: "Des commandes de ligne qui agissent à chaque curseur, plus le tri, le filtrage, la conversion de casse, l’encodage Base64 et URL, et l’incrémentation de nombres."
alt: "Douze lignes Map.entry sélectionnées dans un fichier Java, avec le sélecteur Manipulation de chaînes filtré sur le tri"
source: "214fafb3a7d8"
---

Les petites modifications que vous faites toute la journée, sous forme de commandes qui agissent à **chaque curseur** et s’annulent en une seule étape.

## Commandes de ligne

- **Insérer une ligne en dessous** (`Ctrl+Enter`) ouvre une nouvelle ligne indentée sous la ligne courante, où que se trouve le curseur sur celle-ci ; **Insérer une ligne au-dessus** (`Ctrl+Shift+Enter`) en ouvre une au-dessus.
- **Supprimer la ligne** (`Ctrl+Shift+K`, `Ctrl+Y` dans le jeu de raccourcis IntelliJ) supprime la ligne, ou toutes les lignes que touche une sélection, et conserve la colonne du curseur. Elle ne touche ni au presse-papiers ni au kill ring.
- **Sélectionner la ligne** (`Ctrl+L`) sélectionne toute la ligne ; appuyez de nouveau pour prendre la suivante.
- **Indenter les lignes** / **Désindenter les lignes** (`Ctrl+]` / `Ctrl+[`) décalent la ligne de l’unité d’indentation du fichier, où que soit le curseur.
- **Dupliquer la ligne** et **Déplacer la ligne vers le haut / vers le bas** agissent sur la ligne ou sur le bloc sélectionné.

Un repli fermé est ouvert avant qu’une commande de ligne ne le modifie, et une liste Markdown numérotée qu’elle modifie est renumérotée dans l’ordre. Les raccourcis ci-dessus sont ceux du jeu VS Code (`Cmd` sur macOS). Sublime Text utilise les mêmes, CUA partage ceux d’Insérer une ligne et de Supprimer la ligne, et IntelliJ lie ses propres raccourcis pour ces deux-là. Dans le jeu de raccourcis Emacs par défaut, ces commandes de ligne s’exécutent depuis la palette ; tous les raccourcis sont sur la page des [raccourcis clavier](/keybindings/).

## Manipulation de chaînes

**Édition : Manipulation de chaînes…** (`C-c x` dans le jeu de raccourcis Emacs) est un seul sélecteur filtrable qui regroupe tout ceci :

- **Casse** : camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, kebab-case, dot.case, inversion de la casse, et un passage cyclique d’un style à l’autre.
- **Lignes** : tri croissant ou décroissant dans l’ordre naturel (nombres selon leur valeur, sans tenir compte de la casse), tri sensible à la casse, tri en ne gardant qu’un exemplaire de chaque, tri par longueur, inversion, mélange, suppression des doublons ou des lignes vides, suppression des espaces de fin, et **garder** ou **supprimer les lignes correspondant** à une expression régulière. Ces commandes agissent sur les lignes sélectionnées, ou sur tout le fichier si rien n’est sélectionné.
- **Encoder et décoder la sélection** : Base64, encodage URL, échappements de chaînes JSON, entités HTML et échappements `\uXXXX`. Avec plusieurs sélections, chacune est convertie, en une seule étape d’annulation ; un décodage qui ne peut pas lire l’une d’elles n’en modifie aucune.
- **Incrémenter / Décrémenter le nombre** modifient le nombre à chaque curseur, ou le suivant sur sa ligne : les nombres négatifs, le remplissage par des zéros (`007` → `008`) et l’hexadécimal (`0x0f` → `0x10`) gardent leur forme. Dans le jeu de raccourcis Emacs, ce sont `C-c =` et `C-c -`, et `C-u 10` avance de dix.

Voir le [guide Manipulation de chaînes](/docs/editing/#string-manipulation).
