---
title: "Serveurs de langage (LSP)"
summary: "Aller à la définition, actions de code, renommage, suggestions en texte fantôme, indications en ligne, sélecteur de couleur, hiérarchie, diagnostics et complétions via 29 serveurs de langage (Java, Astro, TypeScript, Python, Go, Rust, C/C++, et d’autres), détectés automatiquement, jamais embarqués."
description: "Définitions, références, renommage, actions de code, survol, indications en ligne et diagnostics de 29 serveurs de langage qu’Editora trouve dans votre PATH ou installe."
alt: "Des corrections rapides pour un ArrayList non résolu dans un fichier Java, au-dessus de la fenêtre Problèmes qui liste deux erreurs"
source: "8cd97907273a"
---

Un serveur de langage est le moteur d’analyse propre à un langage, celui que sa communauté maintient. Editora fonctionne avec 29 d’entre eux : définitions, correctifs, refactorisations et erreurs viennent donc des mêmes outils que vous lanceriez en ligne de commande, dans chaque langage que vous utilisez.

## Lire le code

- **Aller à la définition** (`M-.` dans le jeu de raccourcis Emacs, ou Ctrl-clic, Cmd-clic sur macOS) saute à la définition d’un symbole, y compris depuis un onglet de sources du JDK ou d’une bibliothèque.
- **Rechercher les références** (`M-S-/`) liste chaque utilisation dans la fenêtre d’outils **Références**, chaque ligne avec sa coloration syntaxique.
- **Aller à l’implémentation, à la définition du type et à la déclaration** apparaissent partout où le serveur les prend en charge.
- **Les hiérarchies d’appels et de types** s’ouvrent en arbre dans la fenêtre d’outils **Hiérarchie**, chaque niveau étant récupéré quand vous le dépliez.
- **Aller au symbole dans l'espace de travail** (`M-g s`) cherche parmi tous les symboles du projet et y saute.
- **La documentation au survol** (`C-c h`), **l’aide sur les signatures** quand vous tapez `(` ou `,`, la mise en évidence des occurrences et les indications en ligne expliquent le code sous vos yeux. Survolez une indication pour en savoir plus, ou double-cliquez sur une que le serveur propose comme code pour l’insérer.
- **Les sources des bibliothèques** s’ouvrent avec leur vraie source quand un dépôt Maven la possède, ou décompilées, avec **Télécharger les sources** dans l’onglet.

## Modifier le code

- **Les actions de code et corrections rapides** (`C-c l a`, ou `Ctrl+.` dans les autres jeux de raccourcis, `Cmd+.` sur macOS) s’ouvrent au curseur, la correction préférée du serveur en premier.
- **Organiser les imports, extraire et intégrer** viennent du même menu. Pour Python, Editora ajoute des correctifs absents de Pyright : importer un nom manquant, supprimer un import inutilisé, ignorer sur cette ligne.
- **Renommer le symbole** (`C-c l r`, `F2` dans la plupart des autres jeux de raccourcis) renomme dans tout l’espace de travail et liste d’abord chaque fichier concerné, pour que vous puissiez en décocher.
- **Formater le document** reformate le fichier via le serveur en gardant l’indentation propre au fichier. Les fichiers Python utilisent Ruff ou Black, même avec les serveurs de langage désactivés.
- **La génération de code Java** produit toString, equals et hashCode, constructeurs, getters et setters, délégations et redéfinitions, chacun depuis une liste à cases à cocher.
- **Les refactorisations Java** qui ont besoin d’une réponse la demandent : Déplacer, Extraire une interface et Changer la signature.
- **Le code Java collé importe ce qu’il lui faut**, et un `;` tapé au milieu d’une expression va en fin d’instruction.
- **Les suggestions en ligne** d’un serveur qui propose du texte fantôme, comme le serveur de langage Copilot : Tab accepte, Échap ignore.
- **Les balises appariées se renomment ensemble** d’après la réponse du serveur en HTML, XML, Astro, JSX et TSX, et un **sélecteur de couleur** sur les pastilles de couleur CSS écrit la couleur sous toute forme proposée par le serveur.

## Voir les problèmes

- **Les diagnostics en ligne** soulignent les erreurs, estompent le code inutilisé et barrent les appels obsolètes, avec des marques sur la barre de défilement et la minicarte.
- **La fenêtre d’outils Problèmes** affiche le code de règle de chaque problème, comme `[SC2086]`, et ouvre la documentation de cette règle. **LSP : Compiler le projet (actualiser tous les problèmes)** vérifie tout le projet.
- **Les lentilles de code** affichent le nombre de références et d’implémentations après une déclaration ; cliquez sur l’une d’elles pour ouvrir ce qu’elle compte.
- **Les outils du projet s’y joignent** : dans un projet JavaScript ou TypeScript approuvé, ses propres ESLint, Prettier ou Biome vérifient et formatent ses fichiers, et les scripts shell ont ShellCheck et shfmt.

## Serveurs

Editora prend en charge des serveurs pour Java, Astro, TypeScript et JavaScript, Python, Go, Rust, C et C++, C#, Ruby, PHP, Kotlin, Groovy, Clojure, Scala, HTML, CSS, XML, YAML, JSON, Bash, Lua, SQL, Terraform, TOML, Dockerfile, Typst, PowerShell, Elixir et Dart.

- **Trouvés, jamais embarqués** : Editora utilise le serveur présent dans votre PATH, et la fiche de chaque serveur dans **Paramètres → LSP** indique si son programme est trouvé.
- **Installation en un clic** : un bouton **Installer…** par serveur, un bandeau quand le serveur d’un fichier manque, ou **Installer : Serveur de langage…** le récupère, et il démarre sans redémarrage.
- **Python** utilise Pyright avec l’interpréteur du projet, affiché dans la barre d’état et modifié avec **Python : choisir l'interpréteur**.
- **Les dossiers distants** lancent le serveur sur l’hôte, trouvé dans le PATH de l’hôte ou défini par hôte.
- **Par projet** : un [projet](/features/projects/) peut versionner le serveur qu’il utilise et s’il s’exécute.
- **Sûr dans un dossier non approuvé** : un serveur qui lancerait le build du projet attend que vous choisissiez **Approuver le dossier**.
- **Un serveur pour plusieurs racines** : Pyright, gopls, rust-analyzer et yaml-language-server servent une deuxième racine de la fenêtre, comme un sous-projet avec son propre `.venv`, sans redémarrer.
- **Autonome** : un serveur planté redémarre, et un serveur inactif s’arrête quelques minutes après la fermeture de son dernier fichier.

**Activé par défaut.** Désactivez-le dans **Paramètres → LSP** ; chaque serveur démarre une fois installé. Voir le [guide des serveurs de langage](/docs/lsp/#servers-are-auto-detected-never-bundled).
