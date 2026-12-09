---
title: "Carte du projet"
summary: "Voyez un projet comme une <strong>carte</strong> : les dossiers en colonnes sur un canevas, le code que vous suivez en cartes reliées, la revue de branche, les dépendances et les points chauds, et des parcours qui guident une équipe dans le code."
description: "Voyez un projet comme une carte dans sa propre fenêtre : colonnes de dossiers sur un canevas, cartes de code, appelants et hiérarchies en cartes reliées, points chauds et parcours."
alt: "La Carte du projet : des colonnes de dossiers reliées par des courbes, un fichier Java sélectionné et sa colonne Structure"
source: "99e3e13bd762"
---

---
---
La Carte du projet dispose un [projet](/features/projects/) en dossiers sur un canevas, avec le code ouvert dans des cartes à côté, pour explorer une base de code, suivre une chaîne d’appels ou relire une branche sans perdre le fil. Elle s’ouvre dans une **fenêtre à part** : `C-c o m` dans le jeu de raccourcis Emacs, `Alt+Shift+1` dans les autres (`Cmd+Shift+1` sur macOS), ou le bouton **Carte** de la fenêtre d’outils Projet.

## Parcourir les dossiers

- **Les colonnes** ouvrent le contenu d’un dossier dans la colonne suivante, et le chemin parcouru reste à l’écran.
- **Les chaînes à enfant unique** comme `src/main/java/com/acme` s’ouvrent en une seule colonne.
- **Déplacez et zoomez** par glisser et avec la molette. En vue éloignée, les colonnes deviennent des blocs étiquetés : un gros projet tient toujours à l’écran.
- **Révélez** le fichier que vous modifiez avec `C-c o r` dans le jeu de raccourcis Emacs, `Alt+F1` dans les autres.
- **Des emplacements mémorisés** : dossiers ouverts, sélection, zoom et cartes reviennent après un redémarrage.

## Lire le code dans des cartes

![Une carte d’aperçu en lecture seule pour Shelf.java sur la Carte du projet, ouverte au-delà de la colonne du fichier et reliée à sa ligne par un connecteur, montrant du Java coloré, avec la dernière modification du fichier et les boutons de la carte dans son en-tête](/screenshots/docs/project-map-card.png "Une carte d’aperçu s’ouvre au-delà de la colonne du fichier, reliée à sa ligne.")

- **Les cartes d’aperçu** s’ouvrent depuis l’**œil** d’un fichier : en lecture seule, colorées comme dans l’éditeur, texte non enregistré compris, et reliées à leur ligne.
- **Les cartes de déclaration** montrent une seule classe ou méthode, choisie dans la colonne **Structure** d’un fichier.
- **Comme dans l’éditeur** : couleurs sémantiques, indications en ligne, problèmes et nombres d’utilisations, et une marge qui pose des points d’arrêt et lance des tests.
- **Les notes personnelles** se placent à côté des lignes qu’elles concernent ; sélectionnez des lignes dans une carte pour ajouter une [Note personnelle](/features/bookmarks-notes/).

## Suivre le code

![Afficher les appelants en cartes sur Pricing.apply : les appelants dans Shelf.checkout et deux tests ShelfTest s’ouvrent en cartes autour de Pricing.java, chacun relié à lui par une arête en pointillés étiquetée par nom](/screenshots/map/references.png "Sans serveur de langage actif, les appelants sont trouvés par leur nom, et les arêtes l’indiquent.")

- **Aller à la définition et Rechercher les utilisations** dans une carte répondent par d’autres cartes, chacune reliée par une arête étiquetée.
- **Appelants, appelés et références** s’ouvrent en cartes autour d’une déclaration.
- **Les hiérarchies et le Graphe des symboles** montrent les appelants, appelés, supertypes et sous-types d’une méthode sous forme de cartes à parcourir.
- **Aucun serveur de langage requis** : un [serveur de langage](/features/lsp/) actif répond ; sans lui, Editora rapproche les noms et dessine ces arêtes en pointillés.

## Relire et comprendre une base de code

![Afficher les modifications récentes sur le dépôt Editora : lignes teintées et soulignées selon la fréquence de leurs modifications, avec une infobulle indiquant 5 commits en 90 jours, dernier : Adrian De Leon, il y a 2 semaines, et Propriétaires : @adriandeleon depuis .github/CODEOWNERS](/screenshots/map/recent-changes.png "La chaleur des modifications récentes, avec le nombre de commits, le dernier auteur et les propriétaires dans l’infobulle.")

- **Revoir les modifications** montre chaque fichier modifié et son diff dans une carte, ou tout ce que votre branche modifie, comme le fait une pull request.
- **Dépendances** montre ce qu’un fichier ou un dossier utilise et ce qui l’utilise, d’après les lignes d’import, sans build.
- **Métriques du code** note les points chauds : le code à la fois complexe et souvent modifié.
- **Modifications récentes** teinte chaque ligne selon la fréquence de ses modifications sur 90 jours, et nomme ses propriétaires d’après `CODEOWNERS`.
- **Vue d’ensemble du projet** résume le README, le build, les langages, les points d’entrée et les tests à la première Carte d’une session.

## Rechercher et filtrer

![Modifiés dans Git avec Masquer le reste activé : seuls les fichiers modifiés et les dossiers qui y mènent restent, avec un badge 65 lignes masquées, des compteurs affichés/total sur chaque colonne et une ligne N masquées sous chacune](/screenshots/map/filters.png "Modifiés dans Git avec Masquer le reste : seuls les fichiers modifiés et leurs dossiers restent, et chaque colonne compte ce qu’elle a masqué.")

- **Cherchez dans tout le projet** par nom ou par chemin, `@` pour les déclarations ou `%` pour le texte.
- **Les filtres** ne gardent que les fichiers ouverts, non enregistrés, modifiés dans Git, marqués d’un signet, annotés ou avec des problèmes. **Masquer le reste** retire les autres.

## Enregistrer des vues et partager des visites

![Un parcours en cours de lecture : la barre indique Étape 2 sur 4, Pricing.discountFor, la carte met en évidence les lignes de cette méthode et la note de l’étape est collée à côté](/screenshots/map/trail.png "Un parcours à sa deuxième étape : la carte montre les lignes de l’étape, avec sa note à côté.")

- **Les vues de travail** restaurent exactement la vue que vous avez enregistrée.
- **Les parcours** sont des visites guidées : des cartes comme étapes, une note à chacune, lues avec `Ctrl+Right` (`Cmd+Right` sur macOS). Ils sont rangés dans `.editora/map-trails/`, pour que l’équipe puisse les versionner.
- **Imprimer, PDF et Exporter** produisent la Carte entière.
- **Clavier** : chaque ligne et chaque bouton est une commande que vous pouvez associer à une touche.

Voir le [guide de la Carte du projet](/docs/project-map/).
