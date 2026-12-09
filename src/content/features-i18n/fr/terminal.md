---
title: "Terminal"
summary: "Des shells dans une fenêtre d’outils Terminal, sur cette machine ou là où le projet s’exécute : un hôte SSH, un conteneur ou WSL. Intégration du shell, recherche et chemins cliquables."
description: "Des shells dans une fenêtre d’outils Terminal, sur cette machine, un hôte SSH, un conteneur ou WSL, avec intégration du shell, recherche et chemins cliquables."
alt: "La fenêtre d’outils Terminal sous un fichier Java, un onglet de shell local affichant un graphe git log dans le dossier du projet"
source: "30d2eea6d125"
---

---
---
La fenêtre d’outils **Terminal** exécute des shells dans Editora, un par onglet, sous l’éditeur. Elle s’ouvre avec `M-0` dans le jeu de raccourcis Emacs, ``Ctrl+` `` dans les jeux de raccourcis CUA, Sublime Text et VS Code et `Alt+F12` dans celui d’IntelliJ IDEA (`Option+F12` sur macOS), et **Ouvrir un terminal ici** sur un onglet, un dossier de l’arborescence Projet ou le fil d’Ariane démarre un shell dans ce dossier. Un terminal qui a le focus prend le clavier : `Ctrl+C`, `Escape` et les raccourcis propres à votre shell fonctionnent comme dans n’importe quel terminal, et `Shift+Escape` revient à l’éditeur.

- **Là où le projet s’exécute.** Le terminal d’un [projet distant](/features/remote-sftp/) est un shell sur son hôte SSH, et un dossier dont les outils s’exécutent dans un dev container ou une distribution WSL obtient un shell à l’intérieur. La pastille de chaque onglet indique où s’exécute son shell. Quand une connexion tombe, la sortie reste sous un bandeau **Se reconnecter**.
- **L’intégration du shell** pour bash et zsh : l’onglet suit le dossier du shell, `Ctrl+Shift+Up` et `Ctrl+Shift+Down` sautent d’une invite à l’autre, et **Copier la sortie de la dernière commande** copie ce que la dernière commande a affiché. Vos propres fichiers de démarrage s’exécutent comme d’habitude et ne sont jamais modifiés.
- **Ouvrez ce que la sortie nomme.** Faites un `Ctrl`-clic (`Cmd`-clic sur macOS) sur un nom de fichier, un `path:line:column` venant d’un compilateur ou d’une trace de pile, un dossier ou une URL. Les hyperliens qu’affichent les programmes (OSC 8) fonctionnent de la même façon.
- **Recherchez** dans l’historique de défilement avec `Ctrl+Shift+F` (`Cmd+F` sur macOS).
- Les programmes plein écran comme vim, htop et less fonctionnent, et les programmes qui parlent le **protocole clavier kitty**, comme Neovim et Helix, reçoivent des touches sans ambiguïté.
- **La saisie anticipée** affiche aussitôt ce que vous tapez sur une liaison lente, avant que l’hôte n’en renvoie l’écho.
- Les programmes peuvent envoyer des **notifications de bureau** (OSC 9 et OSC 777) et copier dans le presse-papiers (OSC 52), mais ne peuvent jamais le lire.
- Une [configuration d’exécution](/features/run-configurations/) peut lancer son programme dans un onglet de terminal, pour les programmes qui dessinent à l’écran ou lisent des touches isolées.

Les couleurs suivent le thème de l’éditeur, ou un jeu de couleurs de terminal fixe comme Solarized, Dracula ou Nord. La police est celle de l’éditeur, et les icônes d’`eza` et des invites powerline s’affichent sans installer de Nerd Font. **Paramètres → Terminal** regroupe le shell, l’historique de défilement et le reste.

Voir le [guide du terminal](/docs/terminal/).
