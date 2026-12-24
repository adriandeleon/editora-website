// Dutch strings for keymaps; English source: src/i18n/strings/en/keymaps.ts.
import type { Translation } from "../../ui";

export default {
  highlight: "Een sneltoetsenschema markeren",
  default: "(standaard)",
  action: "Actie",
  notBound: "geen sneltoets",
  actions: {
    palette: "Opdrachtpalet",
    save: "Opslaan",
    goToFile: "Ga naar bestand",
    findInFile: "Zoeken in bestand",
    findInFiles: "Zoeken in bestanden",
    replace: "Vervangen",
    toggleComment: "Commentaar in-/uitschakelen",
    duplicateLine: "Regel dupliceren",
    moveLineUp: "Regel omhoog verplaatsen",
    undo: "Ongedaan maken",
    goToDefinition: "Ga naar definitie",
    goToLine: "Ga naar regel",
  },
  note: "De toetscombinaties voor Windows/Linux worden getoond; macOS gebruikt meestal <kbd>&#8984;</kbd> in plaats daarvan. Emacs is het standaard sneltoetsenschema en houdt zijn eigen notatie aan: <kbd>C-</kbd> is Ctrl en <kbd>M-</kbd> is Alt (Option op macOS). Elke sneltoets is aan te passen in Instellingen, en een lege cel betekent alleen dat dat schema de actie aan het palet overlaat.",
} satisfies Translation<"keymaps">;
