---
title: "Fichiers distants (SFTP)"
summary: "Modifiez des fichiers sur un hôte distant via SSH/SFTP, chaque dossier distant étant un projet dans sa propre fenêtre, et lancez Git, builds, tests, serveurs de langage et débogueurs sur l’hôte, dans un conteneur ou dans une distribution WSL."
description: "Modifiez un dossier distant via SSH et SFTP comme un projet, et lancez Git, builds, tests, serveurs de langage et débogueurs sur l’hôte, dans un conteneur ou dans WSL."
alt: "Le formulaire Se connecter en SFTP avec les champs hôte, port, utilisateur, authentification, fichier de clé et chemin"
source: "9136fd8daebf"
---

---
---
Ouvrez un dossier sur un serveur et travaillez-y comme s’il était sur votre machine : Editora modifie les fichiers via SSH et lance vos outils sur l’hôte, sans rien avoir à copier dans un sens ou dans l’autre.

## Se connecter

- **Distant : Se connecter en SFTP…** ouvre le dossier distant comme un [projet](/features/projects/) dans sa propre fenêtre. Le rouvrir propose de se connecter, et vos onglets reviennent.
- **Les sites enregistrés** se trouvent dans la fenêtre d’outils **Sites distants** (`M-g r` dans le jeu de raccourcis Emacs), dans **Paramètres → Distant** et sur la page d’accueil.
- **Se connecte comme `ssh`** : d’abord les clés de votre agent SSH, pour que les clés de sécurité et les cartes à puce fonctionnent, puis les clés que nomme `~/.ssh/config`, puis vos clés par défaut. Un fichier de clé ou un mot de passe fonctionne aussi.
- **Lit `~/.ssh/config`** : ses hôtes sont proposés dans le formulaire, et ProxyJump et Include sont suivis.
- **Demande pendant la connexion** un mot de passe, une phrase secrète ou un code 2FA, et n’enregistre jamais de secrets.

## Travailler sur l’hôte

L’édition, la coloration, la recherche, les signets, les notes et l’aperçu fonctionnent tous sur les fichiers distants, et Enregistrer écrit directement sur le serveur. Sur un hôte que vous autorisez à exécuter des commandes, ce qu’Editora demande une fois par hôte, les outils s’y exécutent par la même connexion :

- **Git et `gh`**, avec le dépôt de l’hôte.
- **Rechercher dans les fichiers** avec le ripgrep de l’hôte, en une seule commande au lieu de lire chaque fichier.
- **Exécution, builds et tests**, avec la sortie et Arrêter comme pour un build local.
- **Serveurs de langage et débogueurs** pour Python, JavaScript et Java.
- **Un [terminal](/features/terminal/)** sur l’hôte, dans le dossier du projet.
- **Les modifications extérieures**, comme un `git pull` sur l’hôte, mettent à jour l’arborescence, Git et les fichiers ouverts.

## Outils dans un conteneur ou WSL

Un projet sur cette machine peut faire exécuter ses outils ailleurs pendant que vous modifiez ses fichiers ici :

- **Un conteneur** : le conteneur Docker ou Podman dans lequel le dossier est monté, trouvé d’après son dev container ou choisi avec **Conteneurs : Exécuter les outils de ce projet dans un conteneur…**.
- **WSL** : sous Windows, la distribution où se trouve un dossier `\\wsl.localhost\…`.

Git, l’exécution, les builds, les tests, les serveurs de langage et les débogueurs s’y exécutent alors, avec leur propre PATH, environnement et utilisateur. Editora demande une fois par conteneur ou distribution, et **Conteneurs : Exécuter les outils de ce projet ici** revient en arrière.

Voir le [guide des fichiers distants](/docs/remote/).
