---
title: "Outils externes"
summary: "Définissez vos propres commandes en ligne de commande et exécutez-les sur le fichier ou le buffer courant, avec des macros <code>$Name$</code>, l’envoi sur l’entrée standard et une sortie vers une console ou dans le texte."
description: "Exécutez vos propres outils en ligne de commande sur le fichier ou la sélection courante, avec des macros $Name$, l’entrée standard et une sortie en console ou dans le texte."
alt: "Le sélecteur Outils externes : Exécuter, qui liste trois outils et ce que chacun fait de sa sortie"
source: "a2c480be60ca"
---

Faites de n’importe quel outil en ligne de commande une commande Editora : lancez un vérificateur sur le fichier courant, ou faites passer la sélection par `jq`, `sort` ou `sed` et remettez le résultat à sa place.

- **Définissez un outil** dans **Paramètres → Outils externes** avec sa commande, ses arguments, son entrée et sa sortie. La liste est vide au départ.
- **Renseignez le contexte** avec des macros comme `$FilePath$`, `$SelectedText$` et `$LineNumber$`, huit en tout, pour le fichier courant, la sélection, le curseur et le projet.
- **Envoyez-lui du texte.** Un outil peut transmettre la sélection ou tout le buffer sur l’entrée standard de la commande.
- **Choisissez où va la sortie :** une console en lecture seule, la sélection, tout le buffer en une seule modification annulable, ou le curseur.
- **Exécutez-le comme n’importe quelle commande.** Chaque outil est une commande de la palette que vous pouvez lier à une touche, et **Outils externes : Exécuter…** et **Outils externes : Réexécuter le dernier** en choisissent un ou répètent le dernier.

Les outils s’exécutent en arrière-plan avec une limite de temps : un outil lent ne fige donc jamais l’éditeur. Les outils externes sont désactivés en [mode interface simple](/features/simple-ui-mode/).

Voir le [guide des outils externes](/docs/external-tools/#macros).
