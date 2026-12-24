---
title: "Extraits"
summary: "Tapez un préfixe court, appuyez sur <kbd>Tab</kbd> et remplissez les blancs. Des modèles de style VS Code et TextMate, fournis pour 35 langages."
description: "Des extraits de style VS Code et TextMate avec points de tabulation, miroirs, choix et variables, fournis pour 35 langages, plus les vôtres dans les Paramètres."
alt: "Le sélecteur Insérer un extrait qui liste des extraits Java comme main, class, record, enum et method"
source: "8bbeb2e57d01"
---

Le code passe-partout ne demande que quelques touches : tapez un déclencheur court comme `fori` ou `main`, appuyez sur **Tab**, et remplissez les blancs que l’extrait vous laisse.

## Utiliser un extrait

- **Développez** un déclencheur avec **Tab**, ou choisissez-en un par son nom dans **Extrait : Insérer…** (`C-c i` dans le jeu de raccourcis Emacs, `Ctrl+J` dans le jeu de raccourcis IntelliJ, `Cmd+J` sur macOS).
- **Remplissez les champs.** Les textes indicatifs sont sélectionnés pour que vous puissiez taper par-dessus, **Tab** et **Shift+Tab** passent d’un champ à l’autre, et les champs répétés se mettent à jour ensemble.
- **Choisissez dans une liste** quand un champ propose des choix, et arrivez à la position finale du curseur quand vous avez terminé.
- **Sachez où vous en êtes.** Les champs sont encadrés, et la barre d’état affiche « Extrait 2/3 ».

## Ne se développe que là où vous le voulez

- **Pas dans les commentaires ni les chaînes**, ni sur un nom de membre après un `.` : Tab y indente ou complète comme d’habitude.
- **Pas au milieu d’une phrase.** En Markdown et en texte brut, un déclencheur qui ressemble à un mot ne se développe que seul sur sa ligne ; la fenêtre de complétion le propose quand même.
- **Avant les autres suggestions.** Un déclencheur tapé en entier l’emporte sur une suggestion du dictionnaire ou de l’IA en ligne, et passe en tête de la liste de complétion du serveur de langage.

## Ce qui est fourni

Des extraits sont fournis pour 35 langages, plus un ensemble valable pour tous les fichiers. Ils suivent les idiomes de chaque langage : les extraits shell écrivent des tests `[ ]` sous `sh` ou `dash` et `[[ ]]` sous bash, et l’ensemble Java couvre les déclarations nommées d’après le fichier, les loggers, les streams, les blocs de texte et les tests JUnit 5.

## Vos propres extraits

- **Ajoutez ou modifiez des extraits** pour n’importe quel langage dans **Paramètres → Extraits**, ou dans `~/.editora/snippets/<language>.json`. Votre extrait remplace un extrait fourni qui a le même déclencheur.
- **Désactivez** un extrait fourni dont vous ne voulez jamais.

Voir le [guide des extraits](/docs/snippets-templates/#snippets).
