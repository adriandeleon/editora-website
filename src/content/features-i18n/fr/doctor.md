---
title: "Doctor"
summary: "Un écran de diagnostic pour chaque outil externe qu’utilise Editora : ce qu’il a trouvé, en quelle version et à quel endroit. Les problèmes s’affichent en premier, avec un bouton <strong>Installer…</strong> ou <strong>Activer</strong> quand Editora peut y remédier."
description: "Doctor vérifie chaque outil externe qu’Editora peut utiliser, affiche ce qui a été trouvé, sa version et son chemin, et installe ou active ce dont vous avez besoin."
alt: "Doctor qui affiche Git, le GitHub CLI, ripgrep et les outils de diagrammes comme trouvés, avec leurs versions"
source: "c635359f6222"
---

Editora utilise les outils installés sur votre machine au lieu d’embarquer ses propres copies. Doctor montre dans un seul onglet ce qu’il a trouvé, en quelle version et à quel endroit, et vous aide à corriger ce qui manque.

Ouvrez-le avec **Affichage : Doctor** depuis le menu **Outils** ou la palette, depuis la page d’accueil, ou avec le bouton **Ouvrir Doctor** du journal des messages.

## Ce qu’il vérifie

Doctor vérifie Git et le GitHub CLI, ripgrep, GnuPG, les outils d’aperçu et de diagrammes, chaque serveur de langage que vous avez activé, les formateurs et les linters, chaque adaptateur de débogage, les interpréteurs qu’utilise Exécuter, les outils de build, le fournisseur et l’agent IA, le moteur de conteneurs et WSL, ainsi que toute extension qui n’a pas pu se charger. Les lignes sont regroupées par domaine, et un domaine où tout va bien se replie sur une seule ligne.

## Seul ce que vous utilisez compte

- **Les problèmes d’abord.** **À traiter**, en haut, rassemble ce qui manque et ce qui est trouvé mais pas encore utilisable, comme un `gh` non connecté ou un JDK trop ancien pour exécuter un fichier.
- **Pas de fausses alertes.** Un outil manquant ne compte que si la fenêtre en a besoin : un fichier de ce langage est ouvert, le projet contient le fichier marqueur de l’outil, comme `pom.xml` ou `go.mod`, ou vous avez défini sa commande. Sinon, la ligne indique **Non installé**.
- **Toujours à jour.** Chaque vérification interroge de nouveau la machine, et l’en-tête indique quand elle a eu lieu. Dans un projet situé sur un hôte SSH, dans WSL ou dans un conteneur, l’en-tête précise que les lignes décrivent cet ordinateur-ci.

## Corriger depuis la ligne

- **Installer…** récupère l’outil, **Activer** allume une fonctionnalité désactivée, **Comment installer** explique les étapes quand Editora ne peut pas le faire, et **Paramètres…** ouvre la page qui le configure.
- **Mettre à jour…** apparaît quand un serveur qu’Editora installe dans une version testée est plus ancien que cette version.
- **Rechercher des versions plus récentes** consulte les dernières versions des autres outils, uniquement quand vous cliquez dessus, et les liste sous **Mises à jour disponibles**.
- **Copier le rapport** place le rapport complet, avec la version d’Editora, le système d’exploitation et Java, dans le presse-papiers pour un rapport de bug.

Voir le [guide de Doctor](/docs/doctor/#reading-the-report).
