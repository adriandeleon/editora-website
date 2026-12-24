---
title: "Macros clavier"
summary: "Enregistrez une suite de modifications et rejouez-la : dans le jeu de raccourcis Emacs, <kbd>F3</kbd> pour démarrer, <kbd>F4</kbd> pour arrêter, <kbd>C-x e</kbd> pour rejouer. Nommez et enregistrez des macros, et associez-les à des touches."
description: "Enregistrez des macros clavier faites de commandes et de texte saisi, rejouez-les en une seule étape d’annulation et gardez des macros nommées qui deviennent des commandes."
alt: "La palette de commandes filtrée sur « macro », qui liste les commandes de macro avec F3, F4 et C-x e"
source: "4420260b2637"
---

Quand la même modification doit être faite quarante fois, faites-la une fois et laissez Editora la répéter. Une macro enregistre les commandes que vous lancez et le texte que vous tapez, et les rejoue à l’identique, indentation et fermetures automatiques comprises.

## Enregistrer et rejouer

- **Enregistrer** : `F3` démarre l’enregistrement et `F4` l’arrête dans le jeu de raccourcis Emacs ; `Esc` l’annule et garde la macro précédente.
- **Rejouer** : `C-x e` rejoue la dernière macro, et **Macro : Rejouer la dernière N fois** la répète autant de fois que vous le demandez.
- **Tout ce que vous faites compte** : le texte tapé dans la barre de recherche, une invite ou un sélecteur est aussi enregistré, si bien qu’une recherche se rejoue comme une recherche.
- **Une seule étape d’annulation** : un rejeu entier s’annule d’un coup.

## Garder les bonnes

- **Macro : Nommer et enregistrer la dernière** conserve une macro d’une session à l’autre.
- **Chaque macro enregistrée est une commande** à part entière : elle apparaît dans la palette et accepte un raccourci dans **Paramètres → Raccourcis clavier**.
- **Macro : Exécuter une macro enregistrée** et **Macro : Supprimer une macro enregistrée** proposent vos macros enregistrées.

Dans les jeux de raccourcis CUA et Sublime Text, `F3` sert à Rechercher : CUA démarre et arrête donc l’enregistrement avec `Ctrl+Shift+R` (`Cmd+Shift+R` sur macOS) et Sublime Text rejoue avec `Ctrl+Shift+Q`. Dans tous les jeux de raccourcis, les commandes de macro sont dans la palette.

Voir le [guide des macros](/docs/macros/#record-and-replay).
