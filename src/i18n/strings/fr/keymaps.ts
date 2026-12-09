// French strings for keymaps; English source: src/i18n/strings/en/keymaps.ts.
import type { Translation } from "../../ui";

export default {
  highlight: "Mettre en évidence un jeu de raccourcis",
  default: "(par défaut)",
  action: "Action",
  notBound: "aucun raccourci",
  actions: {
    palette: "Palette de commandes",
    save: "Enregistrer",
    goToFile: "Aller au fichier",
    findInFile: "Rechercher dans le fichier",
    findInFiles: "Rechercher dans les fichiers",
    replace: "Remplacer",
    toggleComment: "Basculer le commentaire",
    duplicateLine: "Dupliquer la ligne",
    moveLineUp: "Déplacer la ligne vers le haut",
    undo: "Annuler",
    goToDefinition: "Aller à la définition",
    goToLine: "Aller à la ligne",
  },
  note: "Les raccourcis affichés sont ceux de Windows/Linux ; macOS remplace le plus souvent Ctrl par <kbd>&#8984;</kbd>. Emacs est le jeu de raccourcis par défaut et garde sa propre notation : <kbd>C-</kbd> correspond à Ctrl et <kbd>M-</kbd> à Alt (Option sous macOS). Chaque raccourci se modifie dans les Paramètres, et une case vide signifie simplement que ce jeu laisse l’action à la palette.",
} satisfies Translation<"keymaps">;
