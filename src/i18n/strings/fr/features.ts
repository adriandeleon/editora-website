// French strings for features; English source: src/i18n/strings/en/features.ts.
import type { Translation } from "../../ui";

export default {
  index: {
    title: "Fonctionnalités — Editora",
    description:
      "Les {total} fonctionnalités d’Editora, l’éditeur piloté au clavier : commandes et jeux de raccourcis, édition, serveurs de langage, exécution et débogage, Git, aperçus et Carte du projet.",
    heading: "Fonctionnalités",
    lead: 'Tout ce que fait Editora, en {total} fonctionnalités réparties dans {groups} domaines. Chaque carte ouvre une page détaillée avec des liens vers la <a href="{docs}">documentation</a> ; vous pouvez aussi toutes les voir dans la <a href="/screenshots">galerie de captures d’écran</a>.',
    jumpLabel: "Domaines de fonctionnalités",
    projectMap: "Carte du projet",
  },
  page: {
    title: "{title} — Editora",
    allFeatures: "← Toutes les fonctionnalités",
    openShot: "Ouvrir la capture en taille réelle",
    shotSoon: "Capture d’écran à venir",
    moreIn: "Autres fonctionnalités : {group}",
  },
  shotAlt: "{title} dans Editora",
  groups: {
    "Keyboard & commands": "Clavier et commandes",
    Editing: "Édition",
    "Code intelligence": "Intelligence du code",
    "Run & debug": "Exécution et débogage",
    "Git & diff": "Git et diff",
    "Docs & diagrams": "Documents et diagrammes",
    "Workspace & files": "Espace de travail et fichiers",
    "Customization & extensibility": "Personnalisation et extensibilité",
  },
} satisfies Translation<"features">;
