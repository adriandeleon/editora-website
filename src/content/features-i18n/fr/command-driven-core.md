---
title: "Un cœur piloté par les commandes"
summary: "Chaque action est une commande enregistrée, liée à un raccourci ou à une recherche <kbd>M-x</kbd> près. Il y a plus de 1 600 commandes et aucune action cachée."
description: "Chaque action d’Editora est une commande enregistrée avec un id, un titre et une description : plus de 1 600, à une recherche M-x près, liables à n’importe quelle touche."
alt: "La palette de commandes filtrée par « git », qui liste les commandes Git avec la description de celle en surbrillance"
source: "b3c561305a2a"
---

Editora n’a aucune action cachée. Chaque fonctionnalité (enregistrer, basculer un signet, lancer le débogueur, changer de thème) est une commande enregistrée avec un id et un titre. Quatre choses reposent sur ce registre :

- La **palette de commandes** (`M-x`) effectue une recherche approximative parmi plus de 1 600 commandes, chacune avec une description d’une ligne. Une commande se trouve aussi par le début de son id : « markdown table » trouve ainsi les commandes `Table: …`.
- Les **raccourcis clavier** associent un raccourci à un id de commande : tout peut donc être lié, ou réaffecté.
- Les **boutons de la barre d’outils** déclenchent les mêmes commandes, si bien que l’interface et le clavier ne divergent jamais.
- La **[barre de menus](/features/menu-bar/)** est une vue choisie du même registre : chaque élément affiche son raccourci actuel et ne peut jamais désigner une action qui n’existe pas.

Si vous pouvez le décrire, vous pouvez le trouver en tapant quelques lettres. Dans la palette, la touche de documentation (`C-h` dans le jeu de raccourcis Emacs ; la ligne d’aide l’indique dans les autres) ouvre la page de la commande en surbrillance dans le guide de l’utilisateur fourni avec Editora, celui qu’ouvre **Aide ▸ Documentation** : le guide de la version que vous utilisez, lisible hors ligne. Parcourez la [liste complète des commandes](/commands/).

Voir le [guide de navigation](/docs/navigation/#command-palette).
