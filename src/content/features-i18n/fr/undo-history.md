---
title: "Historique d’annulation"
summary: "Une chronologie du fichier pendant que vous le modifiez, un point de reprise par rafale de frappe. Revenez à n’importe quel état récent depuis une fenêtre filtrable, sans appuyer quarante fois sur annuler."
description: "Une chronologie de points de reprise de la session, un par rafale de frappe. Revenez à tout état antérieur du tampon depuis une fenêtre contextuelle ou une fenêtre d’outils."
alt: "La fenêtre Historique d’annulation à côté d’un fichier Python, qui liste chaque modification avec son heure"
source: "534a7379d336"
---

Retrouvez l’aspect qu’avait le fichier il y a quelques minutes sans appuyer encore et encore sur annuler. Editora garde un point de reprise pour chaque rafale de frappe, et vous choisissez l’état voulu dans une liste.

- **Choisissez un point de reprise** avec **Historique d’annulation : Choisir un point…** (`M-g v` dans le jeu de raccourcis Emacs). Chaque entrée affiche la ligne du curseur et l’heure, et la liste se filtre pendant la saisie.
- **Annulez le saut** si vous vous êtes trompé : restaurer un point de reprise est une seule étape annulable.
- **Gardez-la ancrée** dans la fenêtre d’outils **Historique d’annulation** (`M-g u` dans le jeu de raccourcis Emacs), où un double-clic ou Entrée ramène en arrière. Son bouton dans la bande latérale reste masqué jusqu’à ce que vous l’activiez dans **Paramètres → Fenêtres d’outils**.
- **Jusqu’à 50 points de reprise** par fichier, dans un budget mémoire partagé, conservés pendant la session.

L’Historique d’annulation est plus fin que l’[Historique local](/features/local-file-history/), qui conserve les versions enregistrées d’une session à l’autre. Il est désactivé pour les très gros fichiers. Les autres jeux de raccourcis lancent les deux commandes depuis la palette.

Voir le [guide de l’historique d’annulation](/docs/undo-history/#the-popup-recommended).
