---
title: "Déploiements"
summary: "Gardez le projet ici et exécutez-le sur un hôte SSH. Avant chaque exécution, Editora copie ce qui a changé dans un dossier sur l’hôte, puis exécute ou débogue le programme dans cette copie."
description: "Modifiez un projet en local et exécutez-le ou déboguez-le sur un hôte SSH : avant chaque exécution, Editora n’y copie que ce qui a changé."
alt: "La fenêtre Déploiements avec un déploiement de préproduction : hôte, utilisateur, authentification, dossier sur l’hôte, Exclure et options"
source: "67107d548ac1"
---

---
---
Un **déploiement** vous permet de modifier un projet sur cette machine et d’exécuter ses programmes sur une autre : un serveur qui héberge la base de données, une machine avec GPU ou une machine dotée du bon système d’exploitation. Les sources, les serveurs de langage, Git et l’historique local restent ici. C’est l’inverse d’un [dossier distant](/features/remote-sftp/), où le projet lui-même se trouve sur l’hôte.

- **Exécuter sur.** Dans la fenêtre Configurations d'exécution, **Exécuter sur** choisit **Cette machine** ou l’un des déploiements du projet. Exécuter enregistre alors les fichiers modifiés du projet, copie ce qui a changé dans le dossier du déploiement et y exécute le programme, avec les interpréteurs et les outils de l’hôte, la sortie, l’entrée et Arrêter passant par la même connexion.
- **Java** est compilé sur l’hôte avec son propre Maven ou Gradle. **Déboguer** y démarre le programme et s’y attache par la connexion SSH : les points d’arrêt et le pas à pas fonctionnent sur les fichiers locaux.
- **Seul ce qui a changé est envoyé**, en un seul flux compressé vers le `tar` de l’hôte. Les dossiers comme `.git/`, `target/` et `node_modules/` ne sont pas envoyés, pas plus que les fichiers ignorés par Git (avec les options par défaut), et **Exclure** ajoute vos propres motifs. **Envoyer à l’enregistrement** déploie après chaque enregistrement sans rien exécuter.
- **Prudence avec les fichiers de l’hôte.** Un déploiement ne supprime que les fichiers qu’il a lui-même envoyés, demande avant de remplacer un fichier modifié sur l’hôte, demande avant un premier déploiement dans un dossier qui contient déjà des fichiers, et refuse `/`, les dossiers système et le dossier personnel.

**Exécuter ▸ Déploiement** propose **Déployer maintenant**, **Comparer avec la version déployée** (le fichier actif à côté de sa copie, dans la visionneuse de différences), **Ouvrir un terminal dans le déploiement** et **Modifier les déploiements…**. Un déploiement utilise les mêmes identifiants SSH et clés d’hôte qu’un dossier distant, ainsi que la même [autorisation d’exécuter des commandes](/docs/remote/#allowing-a-host-to-run-commands) sur l’hôte. Rien n’est installé sur l’hôte, et les mots de passe ne sont jamais enregistrés.

Voir le [guide des déploiements](/docs/deployments/#setting-one-up).
