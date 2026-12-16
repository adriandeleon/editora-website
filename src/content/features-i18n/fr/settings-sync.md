---
title: "Synchronisation des paramètres"
summary: "Garde vos extraits, abréviations, modèles, dictionnaire personnel et raccourcis identiques sur chaque ordinateur, via un dépôt Git privé qui vous appartient. Désactivée par défaut."
description: "Synchronisez extraits, abréviations, modèles, dictionnaire et raccourcis entre ordinateurs via un dépôt Git privé qui vous appartient. Désactivée par défaut."
alt: "Paramètres → Synchronisation avec une URL de dépôt, les boutons Connecter et Créer sur GitHub, et ce qu’il faut synchroniser"
source: "1931ab47d173"
---

Créez un extrait sur votre portable et retrouvez-le sur votre ordinateur de bureau. Il n’y a ni compte ni serveur Editora : la synchronisation passe par un dépôt Git privé qui vous appartient et s’authentifie avec vos propres identifiants Git.

## La configurer

- **Connectez-vous** dans **Paramètres → Synchronisation** en collant l’URL du dépôt, ou utilisez **Créer sur GitHub…** quand `gh` est connecté. Connecter montre d’abord ce que le dépôt apporterait.
- **Vos propres identifiants.** La synchronisation utilise votre gestionnaire d’identifiants Git ou votre clé SSH, et Editora ne voit jamais de jeton. Une URL de dépôt contenant un mot de passe ou un jeton est refusée.
- **Plusieurs comptes GitHub.** La synchronisation trouve le compte `gh` qui peut lire le dépôt et continue de l’utiliser malgré `gh auth switch`.

## Quand elle se synchronise

- **D’elle-même** après le démarrage, peu après une modification de votre part, et toutes les 15 minutes. Les synchronisations automatiques ne posent jamais de question.
- **À la demande** avec **Synchronisation des paramètres : Synchroniser maintenant**. Vous pouvez annuler une synchronisation en cours tant qu’elle n’a pas commencé à écrire des fichiers sur cet ordinateur.

## Quand deux ordinateurs ne sont pas d’accord

- **Entrée par entrée.** Deux ordinateurs qui ont chacun ajouté un extrait gardent les deux. Si la même entrée a changé sur les deux, celui qui se synchronise garde sa version et l’autre reste dans l’historique du dépôt.
- **Sauvegardes d’abord.** Les fichiers qu’une synchronisation remplace sont copiés dans un dossier de sauvegardes du répertoire de configuration.
- **Les échecs bien en vue.** Une synchronisation en échec affiche « Sync ⚠ » dans la barre d’état, et la page Synchronisation affiche une pastille Connecté, Non connecté ou La synchronisation échoue et explique pourquoi la connexion a été refusée.

## Ce qui reste sur chaque ordinateur

Les raccourcis que vous avez modifiés se synchronisent pour chaque jeu de raccourcis, mais le jeu de raccourcis utilisé par chaque ordinateur, non. Les autres préférences de `settings.json`, les macros et les thèmes restent locaux.

**Désactivée par défaut.** Activez-la dans **Paramètres → Synchronisation** en connectant un dépôt. Voir le [guide de la synchronisation des paramètres](/docs/settings-sync/#setting-it-up).
