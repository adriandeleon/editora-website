---
title: "IDE complet"
summary: "La disposition par défaut : barre de menus, barre d’outils, onglets, fenêtres d’outils, marge, minicarte et barre d’état, avec toutes les fonctionnalités disponibles."
description: "La disposition par défaut d’Editora : barre de menus, barre d’outils, onglets, fenêtres d’outils, marge, minicarte et barre d’état, avec toutes les fonctionnalités disponibles."
alt: "L’IDE complet : un fichier Java avec l’arborescence Projet à droite et la fenêtre Journal Git en dessous, son graphe de commits surmonté de v0.29.0 sur master"
source: "ed9313d292e7"
---

L’IDE complet est la disposition dans laquelle Editora démarre. Rien n’est caché : la barre de menus, la barre d’outils, la barre d’onglets, le fil d’Ariane, la marge, la minicarte et la barre d’état sont tous à l’écran, et des fenêtres d’outils comme Projet, Journal Git, TODO et Sortie s’ancrent autour de l’éditeur.

Certaines fonctionnalités marchent dès l’ouverture d’un dossier, d’autres attendent leur outil ou que vous fassiez confiance au dossier :

- **Disponibles d’emblée :** les [outils de build](/features/build-tools/), les [aperçus](/features/previews/), les [projets](/features/projects/) et l’[historique local](/features/local-file-history/).
- **Une fois leur outil installé :** [Git](/features/git/) et [GitHub](/features/github/), qui utilisent `git` et `gh`, les [serveurs de langage](/features/lsp/) et le [débogage](/features/debugging/). Un fichier dont le serveur manque propose de l’installer, et les serveurs qui lanceraient le build d’un projet attendent que vous fassiez confiance au dossier.

Chaque élément de l’interface peut être affiché ou masqué individuellement depuis le menu **Affichage** ou **Paramètres → Interface**. Pour changer toute la fenêtre, utilisez l’une des trois autres façons d’utiliser l’éditeur : le [mode Zen](/features/zen-mode/) et le [mode Expert](/features/expert-mode/) masquent des parties de l’interface en laissant toutes les fonctionnalités actives, et le [mode interface simple](/features/simple-ui-mode/) masque davantage et désactive aussi les fonctionnalités les plus lourdes.

Voir le [guide de l’habillage de la fenêtre](/docs/workspace-layout/#window-chrome).
