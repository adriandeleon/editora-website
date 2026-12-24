---
title: "Une barre de menus, sur les mêmes commandes"
summary: "Menus <strong>Fichier / Édition / Rechercher / Affichage / Naviguer / Code / Exécuter / Git / Outils / Fenêtre / Aide</strong>, construits sur le registre des commandes : chaque élément affiche son raccourci actuel. Masquez-la d’une touche."
description: "Des menus de Fichier à Aide construits sur le registre des commandes, chaque élément avec son raccourci actuel. Sous Windows et Linux, la barre de menus partage la barre de titre par défaut."
alt: "Le menu Git ouvert, qui liste ses commandes avec leurs raccourcis et des sous-menus comme Branches et Remisage"
source: "91a3a1831655"
---

La palette de commandes trouve tout ce que vous savez nommer, mais elle se parcourt mal. La barre de menus sert à voir ce que l’éditeur sait faire : onze menus, de **Fichier** à **Aide**, chaque élément étant une [commande](/features/command-driven-core/) enregistrée, si bien qu’un menu ne nomme jamais une action qui n’existe pas.

## Parcourir ce que fait Editora

- **Raccourcis à jour** : chaque élément affiche son raccourci actuel et se met à jour quand vous [changez de jeu de raccourcis](/features/keymaps/).
- **Une carte stable** : une commande dont la fonction est désactivée est grisée plutôt que retirée, pour que les menus ne se réorganisent jamais d’eux-mêmes.
- **Les mêmes icônes partout** : un élément porte le pictogramme qu’a cette action dans les menus contextuels, si bien qu’Enregistrer a le même aspect où que vous l’atteigniez.
- **Des menus courts** : les éléments du quotidien restent en haut et le reste se trouve un niveau plus bas. Git regroupe ses commandes selon ce sur quoi elles agissent, Exécuter range le débogueur dans quatre sous-menus, et **Fichier ▸ Exporter** contient les formats d’export.
- **Une sélection soignée** : Editora compte plus de 1 600 commandes, les menus gardent donc les plus utiles et la palette reste l’index complet.

## La garder discrète

- **Au clavier** : **Affichage : Activer la barre de menus** (`F10` dans le jeu de raccourcis Emacs, `Ctrl+Shift+F10` dans CUA, VS Code et Sublime Text) ouvre le premier menu.
- **Une seule rangée d’interface** : sous Linux et Windows, les menus partagent la barre de titre de la fenêtre, ce qui rend une rangée entière à l’éditeur. Désactivez **Fusionner la barre de menus avec la barre de titre** dans **Paramètres → Interface** pour la barre de titre du système ; cela s’applique après un redémarrage.
- **Sur macOS**, les menus se trouvent dans la barre de menus du système.
- **Masquez-la** avec **Affichage : Afficher ou masquer la barre de menus**. Elle se masque d’elle-même en mode Zen et en mode Expert, et le [mode simple](/features/simple-ui-mode/) garde une barre de menus réduite, car un nouvel utilisateur est celui qui a le plus de chances de la parcourir.

**Activée par défaut.** Désactivez-la dans **Paramètres → Interface → Éléments de la fenêtre**. Voir le [guide de l’espace de travail](/docs/workspace-layout/#window-chrome).
