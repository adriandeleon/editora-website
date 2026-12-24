// German strings for keymaps; English source: src/i18n/strings/en/keymaps.ts.
import type { Translation } from "../../ui";

export default {
  highlight: "Eine Tastenbelegung hervorheben",
  default: "(Standard)",
  action: "Aktion",
  notBound: "nicht belegt",
  actions: {
    palette: "Befehlspalette",
    save: "Speichern",
    goToFile: "Zu Datei springen",
    findInFile: "In Datei suchen",
    findInFiles: "In Dateien suchen",
    replace: "Ersetzen",
    toggleComment: "Kommentar umschalten",
    duplicateLine: "Zeile duplizieren",
    moveLineUp: "Zeile nach oben verschieben",
    undo: "Rückgängig",
    goToDefinition: "Gehe zur Definition",
    goToLine: "Zu Zeile springen",
  },
  note: "Gezeigt werden die Tastenkürzel für Windows/Linux; unter macOS tritt meist <kbd>&#8984;</kbd> an die Stelle. Emacs ist die Standard-Tastenbelegung und behält ihre eigene Notation: <kbd>C-</kbd> ist Strg und <kbd>M-</kbd> ist Alt (Option unter macOS). Jede Belegung lässt sich in den Einstellungen ändern, und eine leere Zelle bedeutet nur, dass diese Tastenbelegung die Aktion der Palette überlässt.",
} satisfies Translation<"keymaps">;
