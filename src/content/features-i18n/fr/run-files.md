---
title: "Exécuter des fichiers et des classes principales"
summary: "Exécutez le fichier sous vos yeux depuis un ▶ dans la marge : un script, un programme ou la classe <code>main</code> d’un projet, dans la plupart des langages pris en charge par Editora. Sortie, entrée et traces de pile cliquables sont dans la console Exécuter."
description: "Exécutez un fichier Java, Python, Node.js, shell, Kotlin, Ruby, PHP, Go ou Rust, et bien d’autres, depuis un bouton de la marge, avec entrée et traces de pile cliquables."
alt: "Un script Python avec un ▶ dans la marge, et sa sortie dans la fenêtre Exécuter en dessous"
source: "676aadc310cb"
---

---
---
Un ▶ vert dans la marge exécute le fichier sous vos yeux, sans rien à configurer d’abord. Il choisit l’environnement d’exécution que demande le projet, comme son `.venv`, son `.nvmrc` ou son JDK, et fonctionne avec les services de langage désactivés.

## Ce que lance le ▶

- **Scripts** : Python, Node.js et TypeScript, shell, Ruby, PHP, Deno, Elixir et PowerShell.
- **Fichiers JVM** : un programme Java en un seul fichier ou compact, Groovy, Kotlin, Scala et Clojure, chacun par son propre build quand il en a un.
- **Programmes compilés** : C, C++, Go, Rust et Dart, compilés comme les compile Déboguer, puis exécutés.
- **Tests** : un fichier de test s’exécute avec son propre lanceur, comme pytest, Jest, Vitest, RSpec, PHPUnit ou GoogleTest, chaque test étant listé dans Résultats des tests.
- **Applications web** : Django, Flask, FastAPI, Rails, PHP et Electron démarrent leur serveur.

La page de chaque langage sous [Langages](/docs/languages/) indique exactement ce que lance son ▶.

**Fichier : Exécuter** correspond à `C-c r` dans le jeu de raccourcis Emacs et à `Ctrl+Shift+B` dans le jeu de raccourcis VS Code (`Cmd+Shift+B` sur macOS). **Exécuter : Relancer la dernière** exécute à nouveau le dernier fichier avec les mêmes arguments.

## La classe principale d’un projet

Dans un projet Maven ou Gradle, un ▶ se trouve à côté de chaque `public static void main`, et **Exécuter : Exécuter la classe principale…** permet de choisir l’une d’elles. Le classpath vient du serveur de langage Java, ou de l’outil de build quand le serveur n’est pas configuré.

## La console Exécuter

- **Entrée** : la console accepte `stdin`, si bien que les programmes qui lisent une entrée fonctionnent, et **Exécuter : terminer l’entrée du programme** la termine.
- **Traces de pile cliquables** : les frames Java, Python et Node.js, les erreurs shell et les emplacements pytest ouvrent le fichier à la bonne ligne.
- **Les couleurs et barres de progression** s’affichent comme le programme les imprime.
- **Les arguments du programme** sont conservés par fichier d’une exécution à l’autre.
- **L’environnement d’exécution** du programme est nommé à côté de la console, comme *Python 3.13.5*, lu depuis le programme qui s’est exécuté.
- **Arrêter** laisse à un programme Python la possibilité d’exécuter ses blocs `finally` sur macOS et Linux.

## Trace, exécution à distance et exécutions enregistrées

- **Exécuter : exécuter avec trace** lance un script shell avec `bash -x`, et chaque ligne tracée renvoie à sa source.
- Un fichier dans un [dossier distant](/features/remote-sftp/) s’exécute sur son hôte, avec la même sortie, la même entrée et Arrêter.
- Pour tout ce que vous lancez plus d’une fois, enregistrez une [configuration d’exécution](/features/run-configurations/).

Voir le [guide de l’exécution des programmes](/docs/run-debug/#running-files).
