---
title: "Règles et guides d’indentation"
summary: "Des règles à n’importe quelles colonnes, avec un jeu propre à chaque langage, et des guides discrets à chaque niveau d’indentation, prolongés à travers les lignes vides."
description: "Des règles de colonne définies globalement ou par langage, et des guides d’indentation à chaque niveau qui traversent les lignes vides et restent alignés avec toute police."
alt: "Un fichier Rust avec des règles aux colonnes 60 et 80 et des guides d’indentation le long de chaque bloc imbriqué"
source: "b69830c7c5cb"
---

Voyez d’un coup d’œil votre limite de longueur de ligne et le bloc auquel appartient une ligne, dans n’importe quel fichier, police ou taille de tabulation.

## Règles

- **N’importe quelles colonnes.** Une règle à la colonne 80 par défaut, ou autant que vous voulez, comme `80, 120`, définies dans **Paramètres → Éditeur → Affichage** ou avec **Éditeur : Définir les règles…**.
- **Par langage.** Donnez à un type de fichier ses propres colonnes, comme `java: 100; python: 79, 88`, avec **Éditeur : Définir les règles pour ce langage…**. Un langage sans colonnes n’affiche aucune règle.
- **Depuis le projet.** Un `max_line_length` dans [`.editorconfig`](/features/editorconfig/) remplace la première règle, et `off` les masque toutes.

## Guides d’indentation

- **Une ligne à chaque niveau** d’indentation, pour suivre facilement les blocs imbriqués. Les guides traversent les lignes vides à l’intérieur d’un bloc, suivent les couleurs du thème et sautent les lignes repliées.
- **Toujours sur leur colonne**, mesurés d’après le texte mis en page, ils restent alignés avec des tabulations de toute largeur, dans une police proportionnelle et quand les numéros de ligne s’élargissent.
- **Légers à toute taille.** Leur coût dépend des lignes à l’écran, pas de la longueur du fichier.

Les deux se masquent en [mode Zen](/features/zen-mode/) et en [mode interface simple](/features/simple-ui-mode/), et restent en [mode Expert](/features/expert-mode/). Affichez-les ou masquez-les avec **Affichage : Basculer les règles** et **Affichage : Basculer les guides d'indentation**.

**Activés par défaut.** Désactivez-les dans **Paramètres → Éditeur → Affichage**. Voir le [guide des règles et guides d’indentation](/docs/configuration/#rulers-and-indent-guides).
