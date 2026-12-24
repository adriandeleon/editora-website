---
title: "Sélecteurs de saut"
summary: "Sautez par recherche approximative vers les fichiers récents, les symboles, les onglets ouverts et les fenêtres d’outils, plus un sélecteur de chemin à la <code>find-file</code> d’Emacs."
description: "Des sélecteurs à recherche approximative pour fichiers récents, symboles, onglets ouverts, fenêtres d’outils, signets et notes, plus un sélecteur de chemin à la find-file d’Emacs."
alt: "Le sélecteur Structure : Aller à…, qui liste une classe Java et ses méthodes"
source: "743ba073ba64"
---

Allez n’importe où dans un projet sans toucher à la souris. Chaque sélecteur s’ouvre avec un raccourci, filtre pendant la frappe et affiche en pied une légende de ses touches.

- **Fichiers récents : Aller à…** (`C-x C-r` dans le jeu de raccourcis Emacs) rouvre un fichier que vous aviez ouvert.
- **Structure : Aller à…** (`M-g i`) liste les symboles du fichier courant.
- **Fichiers ouverts : Aller à…** (`C-x b`) passe d’un onglet ouvert à l’autre.
- **Fenêtres d’outils : Aller à…** (`M-g t`) ouvre n’importe quelle fenêtre d’outils par son nom.
- **Signets : Aller à…** (`M-g b`) et **Aller à la note…** (`M-g n`) atteignent vos signets et vos notes dans tous les fichiers.
- **Fichier : Rechercher un fichier…** (`C-x C-f`) est un sélecteur de chemin à la manière d’Emacs : Tab complète, Entrée entre dans un dossier ou ouvre un fichier, en le créant si besoin, et `C-d` ouvre un dossier comme projet.

**Classement intelligent** : chaque sélecteur note ce que vous avez tapé selon la contiguïté, les limites de mots et de camelCase et la casse exacte, et met en gras les caractères trouvés : `mcon` trouve ainsi `MainController` en premier.

Les autres jeux de raccourcis lient plusieurs de ces sélecteurs dans le style de leurs propres éditeurs ; consultez les [raccourcis clavier](/keybindings/). Quand vous ne savez pas quel sélecteur contient quelque chose, utilisez [Rechercher partout](/features/search-everywhere/).

Voir le [guide de navigation](/docs/navigation/#jump-pickers).
