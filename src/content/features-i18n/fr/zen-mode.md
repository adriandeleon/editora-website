---
title: "Mode Zen"
summary: "Masque toutes les barres, les numéros de ligne et la minicarte pour ne laisser que le texte. Tout ce que vous avez activé continue de fonctionner."
description: "Le mode Zen masque toutes les barres, les numéros de ligne et la minicarte pour ne laisser que le texte, tandis que chaque fonction et chaque raccourci continuent de fonctionner."
alt: "Le mode Zen : un fichier Java sans menus, onglets, barres d’outils ni barre d’état autour"
source: "a5de59ba5161"
---

Le mode Zen ne laisse que le texte du fichier. Il masque la barre de menus, la barre d’outils, la barre d’onglets, le fil d’Ariane, les bandes des fenêtres d’outils et la barre d’état, ainsi que les numéros de ligne, la minicarte, les règles et les guides d’indentation. Les marqueurs de repli restent dans la marge.

Rien n’est désactivé. Les serveurs de langage, Git, et chaque commande et chaque raccourci continuent de fonctionner : la palette (`M-x` dans le jeu de raccourcis Emacs) et vos raccourcis atteignent toujours tout pendant que l’interface est masquée.

- Basculez-le avec `C-c z` dans le jeu de raccourcis Emacs, avec **Affichage : Basculer le mode Zen** depuis la palette, depuis **Paramètres → Interface → Modes**, ou démarrez directement dedans avec l’option `--zen`.
- Un petit bouton flottant **Z** dans le coin le désactive.
- Il s’applique à une seule fenêtre et ne modifie jamais vos paramètres enregistrés : l’interface revient comme vous l’aviez laissée.
- Le mode Zen et le [mode Expert](/features/expert-mode/) s’excluent mutuellement : activer l’un désactive l’autre.

Les trois autres façons d’utiliser l’éditeur sont le [mode Expert](/features/expert-mode/), le [mode interface simple](/features/simple-ui-mode/) et l’[IDE complet](/features/full-ide/).

Voir le [guide des modes de concentration](/docs/workspace-layout/#focus-modes).
