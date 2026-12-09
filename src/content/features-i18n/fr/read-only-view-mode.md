---
title: "Lecture seule / mode Affichage"
summary: "Passez un tampon en lecture seule pour le parcourir sans le modifier, avec un bandeau Mode Affichage et une pagination façon pager avec <kbd>Space</kbd>/<kbd>Backspace</kbd>."
description: "Passez un tampon en lecture seule, avec un bandeau et des touches de pager. Les fichiers de 200 000 lignes ou 16 Mo, les lignes très longues et le code minifié s’ouvrent en mode Affichage."
alt: "Un fichier Java en mode Affichage, avec un bandeau orange et un bouton Activer l'édition"
source: "c30667f17414"
---

Lisez un fichier sans risquer de le modifier par accident. En mode Affichage, la saisie et les commandes d’édition sont bloquées, tandis que la coloration, le repliage, la recherche et la copie continuent de fonctionner.

- **Activez-le** avec `C-x C-q` dans le jeu de raccourcis Emacs, ou **Affichage : Basculer en lecture seule (mode Lecture)** dans la palette.
- **Un bandeau** au-dessus de l’éditeur indique que le fichier est en consultation, avec un bouton **Activer l'édition** quand le fichier est modifiable.
- **Paginez comme dans un pager** : Espace descend d’une page et Retour arrière remonte d’une page.
- **Les fichiers que vous ne pouvez pas écrire** s’ouvrent en lecture seule, et Enregistrer demande confirmation avant d’en remplacer un.
- **Les fichiers énormes s’ouvrent en mode Affichage** : 200 000 lignes ou 16 Mo ou plus, une ligne d’un million de caractères, ou du code minifié. Le bandeau en donne la raison.
- **Mémorisé par fichier** : un fichier que vous passez en lecture seule le reste.

Voir le [guide de la lecture seule et du mode Affichage](/docs/editing/#read-only-and-view-mode).
