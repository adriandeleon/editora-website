---
title: "Mode Expert"
summary: "Un mode de concentration plus léger que Zen : la barre de menus, la barre d’outils, les onglets, le fil d’Ariane et les barres latérales des fenêtres d’outils disparaissent, tandis que les numéros de ligne, la minicarte et la barre d’état restent."
description: "Un mode de concentration plus léger : barre de menus, barre d’outils, onglets, fil d’Ariane et barres latérales disparaissent ; numéros de ligne, minicarte et barre d’état restent."
alt: "Le mode Expert : un fichier Java entouré seulement des numéros de ligne, de la minicarte et de la barre d’état, et le bouton E qui quitte le mode"
source: "de3f0b061651"
---

Le mode Expert retire l’habillage de la fenêtre autour de l’éditeur et laisse l’éditeur lui-même complet. La [barre de menus](/features/menu-bar/), la barre d’outils, la barre d’onglets, le fil d’Ariane, les barres latérales des fenêtres d’outils et les repères d’espaces sont masqués ; là où les menus partagent la barre de titre, le titre et les boutons de la fenêtre restent. Les numéros de ligne, la minicarte, les règles, les repères d’indentation, la mise en évidence de la ligne courante et la barre d’état restent.

Il convient à ceux qui pilotent l’éditeur au clavier et veulent récupérer de la place sans perdre leurs repères dans le fichier. Rien n’est désactivé : les serveurs de langage, Git et toutes les commandes continuent de fonctionner.

- Basculez-le avec `C-c C-e` dans le jeu de raccourcis Emacs, avec **Affichage : Activer/désactiver le mode Expert** depuis la palette, depuis **Paramètres → Interface → Modes**, ou démarrez directement dedans avec l’option `--expert`.
- Un petit bouton flottant **E** dans le coin le désactive.
- Il s’applique à une seule fenêtre et ne modifie jamais vos paramètres enregistrés.
- Le mode Expert et le [mode Zen](/features/zen-mode/) s’excluent mutuellement : activer l’un désactive l’autre.

Les trois autres façons d’utiliser l’éditeur sont le [mode Zen](/features/zen-mode/), le [mode interface simple](/features/simple-ui-mode/) et l’[IDE complet](/features/full-ide/).

Voir le [guide des modes de concentration](/docs/workspace-layout/#focus-modes).
