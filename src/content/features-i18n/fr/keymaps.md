---
title: "Des raccourcis à votre façon"
summary: "Choisissez <strong>Emacs</strong>, <strong>CUA</strong>, <strong>Sublime Text</strong>, <strong>VS Code</strong> ou <strong>IntelliJ IDEA</strong>, ajoutez le <strong>mode Vim</strong> par-dessus n’importe lequel, et réaffectez n’importe quelle commande dans l’éditeur de raccourcis (raccourcis à plusieurs touches comme <kbd>C-x C-s</kbd> pris en charge)."
description: "Cinq jeux de raccourcis complets (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA) changés à chaud, un mode Vim par-dessus, et un éditeur de raccourcis à plusieurs touches."
alt: "Le sélecteur Raccourcis : Choisir…, qui propose Emacs, CUA, Sublime Text, Visual Studio Code et IntelliJ IDEA"
source: "1ceae838cb2b"
---

Gardez les touches que vos mains connaissent. Editora fournit cinq jeux de raccourcis complets, Emacs par défaut, plus CUA, Sublime Text, VS Code et IntelliJ IDEA, et chacun donne accès à toutes les commandes.

## Choisir un jeu de raccourcis

- **Changement à chaud** : choisissez-en un dans **Paramètres → Raccourcis clavier** ou avec **Raccourcis : Choisir…**, sans redémarrer.
- **Rien n’est laissé de côté** : chaque jeu de raccourcis lie les mêmes commandes, si bien que changer modifie les touches, pas ce que vous pouvez faire.
- **Les touches du débogueur partout** : chaque jeu de raccourcis lie le débogueur. CUA et Sublime Text utilisent les touches de fonction de VS Code, où `F11` entre dans l’appel quand un programme est en pause et bascule en plein écran sinon.
- **Des raccourcis de code familiers** : le jeu VS Code conserve ceux de VS Code, comme `Shift+Alt+O` pour organiser les imports et `Ctrl+Shift+Space` pour l’aide sur les paramètres.
- **macOS** : les jeux de raccourcis autres qu’Emacs utilisent ⌘ partout où la [référence des raccourcis](/keybindings/) indique Ctrl.

## À votre main

- **Enregistrez n’importe quel raccourci** : l’éditeur de raccourcis enregistre des raccourcis à plusieurs touches comme `C-x C-s` dans la notation du jeu de raccourcis actif.
- **Réaffectez, retirez ou réinitialisez** n’importe quelle commande, et trouvez une commande par son nom ou en tapant un raccourci dans n’importe quelle notation.
- **Vos touches vous suivent** : les raccourcis des macros, des outils externes et des configurations d’exécution vous suivent dans un autre jeu de raccourcis.
- **Seulement ce que vous changez** : vos modifications sont enregistrées dans `settings.json` par-dessus le jeu de raccourcis actif.

Après une nouvelle installation, la page d’accueil vous demande quelles touches vos doigts connaissent, avec un bouton pour chaque jeu de raccourcis.

## Mode Vim (alpha)

- **Les modes de Vim par-dessus vos raccourcis** : modes normal, insertion, remplacement et visuel, opérateurs avec mouvements et objets texte, compteurs, registres, `.`, macros, marques et la ligne de commande `:`. Tout ce que Vim ne prend pas garde les raccourcis du jeu actif.
- **Vérifié par rapport à Neovim** sur 345 cas enregistrés, avec l’annulation, l’auto-indentation, les extraits et la complétion de l’éditeur en mode insertion.
- **Votre vimrc** : `~/.editora/vimrc` accepte `set`, la famille `map` et une touche leader, et un mappage peut lancer n’importe quelle commande Editora.
- **Intégrés** : vim-surround, sneak et easymotion, plusieurs curseurs, `j` et `k` dans les fenêtres d’outils, et les modes de Vim dans les zones de texte comme le message de commit.

Activez-le dans **Paramètres → Raccourcis clavier → Vim** ou avec **Raccourcis : Activer/désactiver le mode Vim (Alpha)**. Il est récent et encore imparfait ; le [guide du mode Vim](/docs/vim/) liste ce qu’il couvre.

Voir le [guide des jeux de raccourcis](/docs/keymaps/#the-five-keymaps).
