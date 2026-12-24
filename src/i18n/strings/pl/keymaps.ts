// Polish strings for keymaps; English source: src/i18n/strings/en/keymaps.ts.
import type { Translation } from "../../ui";

export default {
  highlight: "Wyróżnij mapę klawiszy",
  default: "(domyślna)",
  action: "Akcja",
  notBound: "brak skrótu",
  actions: {
    palette: "Paleta poleceń",
    save: "Zapisz",
    goToFile: "Przejdź do pliku",
    findInFile: "Znajdź w pliku",
    findInFiles: "Znajdź w plikach",
    replace: "Zamień",
    toggleComment: "Przełącz komentarz",
    duplicateLine: "Powiel wiersz",
    moveLineUp: "Przenieś wiersz w górę",
    undo: "Cofnij",
    goToDefinition: "Przejdź do definicji",
    goToLine: "Przejdź do wiersza",
  },
  note: "Pokazane są skróty dla Windows/Linuksa; w macOS zwykle zastępuje je <kbd>&#8984;</kbd>. Emacs to domyślna mapa klawiszy i zachowuje własną notację: <kbd>C-</kbd> to Ctrl, a <kbd>M-</kbd> to Alt (Option w macOS). Każdy skrót można zmienić w Ustawieniach, a pusta komórka oznacza po prostu, że ta mapa klawiszy zostawia akcję palecie.",
} satisfies Translation<"keymaps">;
