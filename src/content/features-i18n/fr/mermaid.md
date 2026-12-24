---
title: "Diagrammes Mermaid"
summary: "Affichez des diagrammes Mermaid dans le Markdown et dans des fichiers <code>.mmd</code> autonomes, avec lint en direct et export en SVG / PNG / PDF."
description: "Les diagrammes Mermaid s’affichent dans les aperçus Markdown et les fichiers .mmd via mmdc, avec lint en direct par maid et export en SVG, PNG et PDF."
alt: "Un organigramme Mermaid en vue Scindé, avec le diagramme rendu à côté de sa source"
source: "3cfa2b674133"
---

Dessinez organigrammes, diagrammes de séquence et graphiques sous forme de texte, et voyez-les rendus à mesure que vous écrivez, dans des documents Markdown comme dans leurs propres fichiers.

- **Dans le Markdown**, un bloc ` ```mermaid ` devient un diagramme dans l’[aperçu](/features/markdown-preview/), dessiné pour le thème clair ou sombre de l’aperçu.
- **Dans les fichiers `.mmd`**, le diagramme dispose des vues Éditeur, Scindé et Aperçu.
- **Le lint en direct** souligne les erreurs pendant la saisie, avec la ligne et la colonne exactes, quand le linter `maid` est installé.
- **La complétion** propose les mots-clés Mermaid à l’intérieur d’un bloc.
- **Exportez** un diagramme en SVG, PNG ou PDF avec **Mermaid : Exporter le diagramme (SVG/PNG/PDF)**. Le HTML exporté depuis le Markdown contient les diagrammes dessinés.

Les diagrammes sont dessinés par la commande `mmdc`, et rien n’apparaît tant qu’elle n’est pas trouvée. Installez-la avec le bouton **Installer…** dans **Paramètres → Mermaid**, qui indique si chaque outil est trouvé, et ajoutez le linter avec `npm i -g @probelabs/maid`.

**Activé par défaut.** Désactivez-le dans **Paramètres → Mermaid**. Voir le [guide Mermaid](/docs/markdown/#mermaid-diagrams).
