---
title: "Démarrer un projet"
summary: "Démarrez un projet sans terminal : un projet Maven à partir d’un archétype, un projet complet à partir d’un modèle, un dépôt Git, et n’importe lequel d’une soixantaine de types de fichiers avec le bon package déjà écrit."
description: "Démarrez un projet Maven à partir d’un archétype ou un projet à partir d’un modèle, faites un git init sur un dossier, et ajoutez une soixantaine de types de fichiers avec le bon package."
alt: "Le sélecteur Nouveau projet à partir d'un modèle qui liste sept modèles fournis, de HTML Page + CSS et Python Project à GitHub Issue + PR Templates"
source: "d5771f7ca639"
---

Editora crée des projets autant qu’il les ouvre : une nouvelle idée passe de rien à un projet qui s’exécute sans détour par le terminal.

## Nouveau projet Maven

**Maven : Nouveau projet Maven…**, dans le menu Fichier et dans le sous-menu **Nouveau ▸** d’un dossier, construit un projet à partir d’un archétype et l’ouvre dans sa propre fenêtre.

- **Choisissez un archétype** parmi huit fournis avec l’éditeur et qui compilent sur un JDK récent, ou **Charger le catalogue complet…** pour tout ce qui se trouve sur Maven Central.
- **Prêt à exécuter** : une configuration d’exécution pour la classe principale est créée et cette classe est ouverte, si bien qu’[Exécuter](/features/run-files/) fonctionne dès le premier appui.
- **Avancé** définit la version de Java parmi les JDK que vous avez installés, et peut mettre à jour les dépendances et plugins du pom généré vers leurs dernières versions.
- **Dans le dossier d’un autre projet**, cela fonctionne aussi : un projet jar ordinaire y est laissé tel quel, et un pom agrégateur gagne le nouveau projet comme module.

## Nouveau projet à partir d’un modèle

**Projet : Nouveau projet à partir d'un modèle…** écrit un [modèle](/features/file-templates/) à plusieurs fichiers dans un nouveau dossier et l’ouvre comme projet, sur le fichier principal du modèle.

- **Python Project** fournit une structure `src`, un test, un fichier de build et un README qui explique un environnement virtuel et `pip install -e .`.
- **Node.js TypeScript Project** fournit un `package.json`, un `tsconfig.json`, un test et un README.
- **Vos propres** modèles à plusieurs fichiers apparaissent dans le même sélecteur.

## Git : Initialiser un dépôt

**Git : Initialiser un dépôt…** place un dossier sous gestion de versions, la racine du projet par défaut, et la barre d’état [Git](/features/git/), la fenêtre Commit et les barres de modification apparaissent aussitôt. Un dépôt à l’intérieur d’un autre est refusé, car c’est presque toujours une erreur.

## Nouveaux fichiers dans n’importe quel dossier

Le sous-menu **Nouveau ▸** d’un dossier propose une soixantaine de types de fichiers, groupés par famille, de Java et du web aux données, documents et fichiers de build.

- **Le bon package** : **Nouveau ▸ Java ▸ Classe** dans `src/main/java/demo` écrit `package demo;`, et `text.Slug` crée le sous-package.
- **Le type voulu** : `notes.json` sous Fichier texte vous donne du JSON, pas `notes.json.txt`.
- **Sans risque** : un fichier existant n’est jamais écrasé.

Voir le [guide Maven](/docs/maven/#new-maven-project).
