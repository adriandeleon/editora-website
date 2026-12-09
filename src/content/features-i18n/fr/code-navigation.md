---
title: "Navigation dans le code"
summary: "Aller au symbole <strong>sans serveur de langage</strong>, défilement collant, aperçu de la définition, onglets d’aperçu et sauts vers les fichiers associés. Déplacez-vous dans le code sans perdre votre place."
description: "Aller au symbole et à la définition sans serveur de langage, liens au survol avec Ctrl ou Cmd, défilement collant, aperçu de la définition, onglets d’aperçu, fichiers associés."
alt: "Le sélecteur Aller au symbole du projet sur un fichier Java, qui liste des classes avec leurs fichiers et lignes"
source: "fe517bfb8aa8"
---

La navigation demande deux choses : un symbole doit pouvoir être **trouvé**, et vous devez pouvoir y sauter **sans perdre votre place**.

## Le trouver

- **Aller au symbole du projet** recherche toutes les déclarations du projet avec l’index propre à Editora : cela fonctionne dès le premier lancement, et dans 19 langages sans aucun serveur installé.
- **Aller à la définition** utilise le même index quand aucun serveur ne tourne : il cherche le nom sous le curseur dans le fichier, puis dans le projet.
- **Un [serveur de langage](/features/lsp/) actif** donne de meilleures réponses et prend le relais dès qu’il démarre.
- **Des résultats fiables** : l’index écarte ce dont il n’est pas sûr, si bien qu’il ne vous envoie jamais vers un endroit qui n’existe pas.

## Garder sa place

- **Le défilement collant** épingle les en-têtes des portées englobantes au-dessus du code : au fond d’une longue méthode, vous voyez toujours à quoi elle appartient.
- **Le survol avec Ctrl** (Cmd sur macOS) souligne le symbole sous la souris quand Aller à la définition peut le suivre ; cliquez pour y aller.
- **LSP : Aperçu de la définition** affiche une définition par-dessus l’éditeur et laisse votre position, le défilement et les onglets tels quels. Entrée effectue le vrai saut ; un serveur de langage est nécessaire.
- **Les onglets d’aperçu** réutilisent un seul onglet pendant que vous parcourez, au lieu d’en ouvrir un par fichier. Son titre est en italique, et modifier le fichier ou l’ouvrir pour de bon en fait un onglet normal.
- **Aller : Emplacements récents…** liste le parcours de la session avec la ligne où vous étiez, et affiche un aperçu de chacun pendant que vous les parcourez avec les flèches.
- **Aller : Fichier associé** (`C-c S-t` dans le jeu de raccourcis Emacs) bascule entre un test et le code testé, un en-tête et son implémentation, ou un composant et sa feuille de style.

Voir le [guide de navigation dans le code](/docs/code-navigation/#go-to-symbol-in-project).
