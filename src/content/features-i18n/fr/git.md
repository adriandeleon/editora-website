---
title: "Intégration Git"
summary: "Git natif : branche dans la barre d’état, barres de modification dans la marge par rapport à HEAD, une fenêtre d’outils Commit, fusions et rebases avec un outil de résolution des conflits, branches, dépôts distants, étiquettes, remises et patchs, un journal paginé avec graphe des commits, et blame."
description: "Git avec votre propre git : branche dans la barre d’état, barres de modification, fenêtre Commit, résolution des conflits, journal paginé avec graphe et blame."
alt: "La fenêtre Commit à côté d’un fichier Java : un fichier modifié, deux non suivis et un message de commit saisi"
source: "3e97b8416730"
---

Faites votre travail Git quotidien sans quitter l’éditeur. Editora exécute le `git` que vous avez installé : il se comporte donc exactement comme en ligne de commande, avec votre propre configuration et vos identifiants.

## Voir ce qui a changé

- **La branche dans la barre d’état**, avec le nombre de commits d’avance et de retard, et un menu pour changer de branche ou en créer une, faire un pull, un fetch et un push.
- **Les barres de modification dans la marge** signalent les lignes ajoutées, modifiées et supprimées. Cliquez sur l’une d’elles pour voir les anciennes lignes et annuler ou indexer ce bloc.
- **L’arborescence Projet est colorée selon le statut** : fichiers ajoutés, modifiés, supprimés, renommés et non suivis, avec les dossiers modifiés teintés.

## Commit

- **La fenêtre Commit** (`M-4` dans le jeu de raccourcis Emacs) regroupe les fichiers indexés, modifiés et non suivis, avec indexer, désindexer, abandonner et une zone de message.
- **Options de commit** : Amend, Valider et pousser, Sign-off, et Annuler le dernier commit.

## Fusionner, rebaser et synchroniser

- **Les opérations en cours**, comme une fusion, un rebase, un cherry-pick ou un revert, s’affichent dans la barre d’état et la fenêtre Commit avec Continuer, Ignorer et Abandonner.
- **Les conflits** ont leur propre groupe et s’ouvrent dans l’[outil de résolution à trois voies](/features/diff-merge/). Terminer une résolution indexe le fichier.
- **Faites un pull à votre façon**, en avance rapide uniquement, par rebase ou par fusion, et un push avec lease ou vers un autre dépôt distant.
- **Gérez les branches** depuis le menu de la barre d’état : renommer, fusionner, rebaser sur, définir l’upstream, comparer et supprimer.
- **Dépôts distants, worktrees, étiquettes, remises et patchs** ont chacun leurs propres commandes.

## Relire le code

- **Commentaires de revue** : **Ajouter un commentaire de revue** sur des lignes d’un fichier, ou **Suggérer une modification** avec un nouveau texte. Un fil ouvre une carte pour répondre, résoudre, rejeter avec un motif ou appliquer la suggestion.
- **Les fils suivent leurs lignes** pendant que vous modifiez, et deviennent obsolètes quand leurs lignes disparaissent. **Commentaires de revue** les liste tous, constats des agents compris.
- **Conservés en privé** dans votre dossier de configuration, ou dans le fichier `.editora/reviews.json` du dépôt pour les partager avec votre équipe.

## Explorer l’historique

- **Le Journal Git** (`C-x v S-l` dans le jeu de raccourcis Emacs) parcourt tout l’historique page par page avec un graphe des commits. Cherchez par message, auteur, contenu, date ou chemin, et appuyez sur Entrée sur un commit pour relire tout ce qu’il a modifié.
- **Blame** (`C-x v g` dans le jeu de raccourcis Emacs) montre qui a modifié chaque ligne en dernier. Il peut ignorer les espaces, suivre les lignes déplacées et remonter une ligne à travers les révisions antérieures.

## Savoir ce qui a été exécuté

- **Une transcription Git** dans la console Sortie liste chaque commande que vous avez demandée, avec sa sortie, son code de sortie et sa durée. Clone, fetch, pull et push y affichent leur progression, avec un bouton Arrêter.
- **Les dossiers distants fonctionnent aussi.** Dans un [dossier distant](/features/remote-sftp/), le `git` de l’hôte s’exécute via la même connexion SSH.

Rien ne s’affiche tant que `git` n’est pas trouvé. Les raccourcis des autres jeux de raccourcis sont sur la page des [raccourcis clavier](/keybindings/).

**Activé par défaut.** Désactivez l’intégration dans **Paramètres → Contrôle de version → Git**. Consultez le [guide Git](/docs/git/#git-integration).
