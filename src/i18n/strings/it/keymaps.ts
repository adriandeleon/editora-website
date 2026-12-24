// Italian strings for keymaps; English source: src/i18n/strings/en/keymaps.ts.
import type { Translation } from "../../ui";

export default {
  highlight: "Evidenzia una mappatura",
  default: "(predefinita)",
  action: "Azione",
  notBound: "non assegnata",
  actions: {
    palette: "Palette dei comandi",
    save: "Salva",
    goToFile: "Vai al file",
    findInFile: "Trova nel file",
    findInFiles: "Trova nei file",
    replace: "Sostituisci",
    toggleComment: "Attiva/disattiva commento",
    duplicateLine: "Duplica riga",
    moveLineUp: "Sposta riga su",
    undo: "Annulla",
    goToDefinition: "Vai alla definizione",
    goToLine: "Vai alla riga",
  },
  note: "Sono mostrate le combinazioni per Windows/Linux; su macOS di solito al loro posto c’è <kbd>&#8984;</kbd>. Emacs è la mappatura predefinita e mantiene la sua notazione: <kbd>C-</kbd> è Ctrl e <kbd>M-</kbd> è Alt (Option su macOS). Ogni associazione si modifica nelle Impostazioni, e una cella vuota significa solo che quella mappatura lascia l’azione alla palette.",
} satisfies Translation<"keymaps">;
