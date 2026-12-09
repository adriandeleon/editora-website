---
title: "Configurations d’exécution"
summary: "Enregistrez la façon dont se lance une classe principale, un script, un programme, une cible make ou un script npm, avec ses arguments, son environnement et une étape avant lancement, puis exécutez-la ou déboguez-la depuis la barre d’outils et partagez-la avec le projet."
description: "Enregistrez comment se lance une classe principale, un script, une cible make ou un script npm, avec arguments, environnement et étape préalable, et partagez-le dans le projet."
alt: "Une configuration d’exécution de script Python : script, interpréteur, arguments, répertoire de travail, console et Exécuter sur"
source: "3f163e396522"
---

---
---
Une configuration d’exécution enregistre la façon dont quelque chose se lance : vous la choisissez dans la barre d’outils et appuyez sur **Exécuter** ou **Déboguer** au lieu de retaper les arguments. Le choix est mémorisé d’un redémarrage à l’autre, et une configuration peut être partagée avec le projet.

## Ce que contient une configuration

- **Ce qu’il faut lancer** : une classe principale, un script, un programme, une cible make ou un script npm.
- **Arguments et environnement** : arguments du programme et de la VM, et variables d’environnement, où `$NAME` est développé et `@.env` charge un fichier `.env`.
- **Environnement d’exécution** : un JDK pour cette configuration, ou l’interpréteur d’un script et ses options.
- **Répertoire de travail**, relatif à la racine du projet.
- **Exécuter sur** : cette machine, ou l’un des [déploiements](/features/deployments/) du projet.

## Types

Choisissez un **Type** dans **Exécuter : Modifier les configurations d’exécution…** :

- une **classe principale Java**, trouvée par le serveur de langage ou par votre build Maven ou Gradle
- un **script Python** ou un **module Python** (`python -m`)
- un **script Node.js**, ou un **script npm** nommé, lancé avec le gestionnaire de paquets du projet
- un **script shell**, lancé par son shebang
- un script ou programme **Groovy**, **Kotlin**, **Clojure** ou **Scala**, sur le JDK de la configuration
- un programme **C**, **C++**, **Go**, **Rust** ou **Dart**, compilé comme le compile Déboguer
- une **cible make**

Tous les types sauf shell et make peuvent être débogués, et une [configuration composée](/docs/debugging-sessions/#compounds) démarre plusieurs configurations ensemble. Un script Bash se débogue plutôt depuis son propre onglet.

## Lancer une étape d’abord

Une configuration peut indiquer une commande à lancer d’abord, comme un build ou un générateur de code. **Un code de sortie non nul arrête le lancement** : un binaire périmé ne s’exécute jamais par accident. Pour Java, Déboguer utilise cette étape comme build.

## Partager avec l’équipe

**Exécuter : Exporter les configurations vers le projet** les écrit dans `.editora/run-configurations.json`, à versionner à côté des [paramètres du projet](/features/projects/). **Exécuter : Importer les configurations du projet** les fusionne **par nom** : importer deux fois ne crée jamais de doublons, et la modification d’un collègue met à jour celle que vous avez.

## Commodités

- **Chaque configuration est une commande** de la palette : elle peut avoir son propre raccourci clavier.
- **Exécuter : Ajouter une configuration d’exécution** remplit le formulaire d’après le fichier ouvert : son script, sa classe principale et un nom.
- **Le formulaire n’affiche que les champs** qu’utilise le type choisi, et **Parcourir…** choisit le script, la classe ou le script npm.
- **Une configuration incomplète ouvre son formulaire** au champ qu’il vous reste à remplir.
- **Le sélecteur de la barre d’outils** n’apparaît que dans un projet qui a quelque chose à lancer.

Les configurations d’exécution appartiennent à un [projet](/features/projects/). En dehors d’un projet, exécutez un fichier depuis le ▶ de sa marge (voir [Exécuter des fichiers](/features/run-files/)).

Voir le [guide de l’exécution des programmes](/docs/run-debug/#run-configurations).
