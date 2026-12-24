---
title: "Signets et notes"
summary: "Des signets pour revenir à un endroit et des notes personnelles en Markdown sur le code, les deux conservés hors de vos fichiers source et listés à l’échelle d’un projet."
description: "Des signets de ligne avec un marqueur dans la marge, et des notes personnelles en Markdown sur des mots, lignes, plages, fichiers et dossiers, hors de vos fichiers source."
alt: "La boîte de dialogue Note personnelle sur un fichier Java, avec des marqueurs de signet dans la marge"
source: "63e45b21ef3b"
---

Marquez les endroits où vous voulez revenir, et prenez des notes sur le code sans les écrire dans le fichier. Les deux suivent le code au fil de ses modifications et appartiennent au [projet](/features/projects/) dans lequel vous êtes.

## Signets

- **Basculez** un signet sur une ligne avec `C-c m` dans le jeu de raccourcis Emacs, ou avec **Ajouter un signet / Supprimer le signet** dans le menu contextuel de l’éditeur. Un marqueur dans la marge le signale, et il peut porter une courte note.
- **Sautez** avec `C-c ]` et `C-c [` dans un fichier, ou avec `M-g b` pour en choisir un dans n’importe quel fichier. Les autres jeux de raccourcis ont **Signets : Aller à…** dans la palette.
- **Mnémoniques** : **Signets : Définir un mnémonique** attribue un caractère à un signet, et chaque chiffre a une commande que vous pouvez lier à une seule touche.
- **La fenêtre Signets** les liste sur l’ensemble des fichiers dans l’ordre de votre choix, par glisser-déposer ou avec Alt+Haut et Alt+Bas.

## Notes personnelles

- **Ajoutez une note** à un mot, une ligne, une plage, un fichier ou un dossier avec `C-c n` dans le jeu de raccourcis Emacs, ou avec **Ajouter une note personnelle** dans le menu contextuel.
- **Hors du fichier** : les notes fonctionnent donc sur du code en lecture seule, généré ou partagé, et pour du contexte qui n’a pas sa place dans les sources.
- **Markdown** : un passage annoté est teinté, et le survoler affiche la note mise en forme.
- **Elles suivent le code** à travers les modifications, les renommages et les changements extérieurs.
- **Retrouvez-les** avec `M-g n` dans le jeu de raccourcis Emacs, **Rechercher des notes** ou la fenêtre Notes personnelles. Les notes de dossier s’affichent en infobulle dans l’arborescence Projet.
- **Résolvez** une note avec **Basculer note résolue** une fois traitée, ou rouvrez-la de la même façon.
- **Sur la [Carte du projet](/features/project-map/)**, les notes se placent à côté des lignes de carte auxquelles elles se rapportent.

**Activé par défaut.** Désactivez les notes personnelles dans **Paramètres → Espace de travail → Fonctionnalités** (**Activer les notes personnelles**). Consultez le [guide Signets et notes](/docs/bookmarks-notes/).
