---
title: "Outils de build"
summary: "Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, le Clojure CLI, Leiningen et Babashka ont chacun une fenêtre d’outils de tâches et une console en flux continu."
description: "Des fenêtres de tâches et des consoles en flux continu pour Maven, Gradle, npm, Cargo, Go, sbt, Mill, Scala CLI, le Clojure CLI, Leiningen et Babashka."
alt: "Un pom.xml à côté de la fenêtre d’outils Maven, qui liste ses phases de cycle de vie et ses profils"
source: "a9bea32cb289"
---

Lancez les builds d’un projet sans en mémoriser les commandes. Chaque outil de build qu’Editora détecte obtient une **fenêtre d’outils de tâches** : une arborescence de ses goals, scripts ou cibles, où un double-clic ou Entrée en lance un et où la sortie s’affiche en continu dans la console de l’outil. Le bouton de la fenêtre apparaît dès que le fichier marqueur de l’outil est trouvé, et la liste se charge instantanément, hors ligne.

La mini barre d’outils propose **Exécuter**, **Recharger**, **Arrêter** et **Exécuter personnalisé…**, et les actions de chaque outil sont dans la palette sous forme de liste filtrable, comme **Maven : Afficher les actions**.

## Ce que liste chaque outil

- **Maven** (`pom.xml`) : les phases du cycle de vie, les profils du pom sous forme de cases à cocher et les goals de chaque plugin. Il privilégie `./mvnw`.
- **Gradle** (`build.gradle`, `build.gradle.kts`) : les tâches courantes, plus **Charger toutes les tâches…**. Il privilégie `./gradlew`.
- **npm** (`package.json`, la fenêtre **Scripts du paquet**) : chaque script, plus `install` et `ci`, lancés avec le npm, pnpm, yarn ou bun du projet.
- **Cargo** (`Cargo.toml`) : les sous-commandes standard, chaque `[[bin]]` et `[[example]]`, et une bascule `--release`.
- **Go** (`go.mod`) : les sous-commandes standard sur l’ensemble du module.
- **sbt** (`build.sbt`) : les tâches courantes, plus **Charger toutes les tâches…** avec celles de chaque sous-projet.
- **Mill** (`build.mill`, `build.sc`) : la compilation et les tests de chaque module, plus **Charger toutes les tâches…**. Il privilégie `./mill`.
- **Scala CLI** (`project.scala`) : ses commandes sur le dossier du projet.
- **Clojure CLI** (`deps.edn`) : les alias qui lancent quelque chose, comme `-M:test` ou `-X:build`, plus l’arbre des dépendances et le classpath.
- **Leiningen** (`project.clj`) : les tâches `lein` courantes, comme `run`, `test` et `uberjar`.
- **Babashka** (`bb.edn`) : une entrée par tâche.

Un gestionnaire de paquets manquant indique comment l’obtenir, et un script npm en échec sans `node_modules` suggère d’installer d’abord.

## Le JDK, Maven et Gradle du projet

Un projet Java est compilé, exécuté, débogué et analysé avec les versions qu’il désigne, de sorte que toute l’équipe utilise les mêmes. Editora les lit dans les paramètres du projet ou dans les fichiers que lit [jkit](https://jkit-project.dev/) : `jkit.toml`, `.sdkmanrc`, `.tool-versions` et `.java-version`.

**Outils ▸ Chaîne Java** définit le JDK, Maven, Gradle, sbt et GraalVM du projet. Si jkit est installé, il les installe, synchronise, met à jour et supprime aussi.

**Activé par défaut.** Désactivez n’importe quel outil dans **Paramètres → Outils de build**. Consultez le [guide des outils de build](/docs/build-tools/).
