// Polish strings for keybindings; English source: src/i18n/strings/en/keybindings.ts.
import type { Translation } from "../../ui";

export default {
  title: "Skróty klawiszowe — Editora",
  description:
    "Pięć map klawiszy Editory (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA): domyślne skróty każdego polecenia w systemach Windows, Linux i macOS, pogrupowane według obszarów.",
  heading: "Skróty klawiszowe",
  lead: 'Editora ma pięć map klawiszy; wybierz jedną poniżej. Domyślna jest <strong>Emacs</strong>; możesz przełączyć się na dowolną z nich (albo przypisać dowolne polecenie do innego skrótu) w <strong>Ustawienia → Mapy klawiszy</strong>. Każdy skrót odpowiada <strong>poleceniu</strong>, więc te same akcje są dostępne także z palety poleceń (zobacz pełną <a href="/commands">listę poleceń</a>).',
  legend: {
    emacs:
      "Skróty są zapisane tak, jak zapisuje je Editora. Mapa klawiszy <strong>Emacs</strong> używa notacji Emacsa na każdej platformie: <kbd>C-</kbd> Control, <kbd>M-</kbd> Alt / Option (Meta), <kbd>S-</kbd> Shift, <kbd>Cmd-</kbd> Command; klawisze rozdzielone spacją to sekwencja, np. <kbd>C-x</kbd>, a potem <kbd>C-s</kbd>.",
    others:
      "Pozostałe mapy klawiszy używają notacji danej platformy: <kbd>Ctrl+Shift+P</kbd> w Windows i Linuksie oraz <kbd>⌃</kbd> Control, <kbd>⌥</kbd> Option, <kbd>⇧</kbd> Shift, <kbd>⌘</kbd> Command w macOS, jak w <kbd>⇧⌘P</kbd>. Gdy polecenie ma więcej niż jeden skrót, pierwszy to ten, który Editora pokazuje w menu i palecie.",
  },
  platform: "Platforma",
  pc: "Windows / Linux",
  mac: "macOS",
  pcCount: "Polecenia z domyślnym skrótem w Windows i Linuksie: {count}.",
  macCount: "Polecenia z domyślnym skrótem w macOS: {count}.",
  or: "lub",
  note: "<strong>macOS:</strong> Editora wczytuje osobną mapę klawiszy macOS dla CUA, Sublime Text, VS Code i IntelliJ, więc niektóre skróty różnią się czymś więcej niż <kbd>⌘</kbd> zamiast Ctrl; wybierz powyżej <em>macOS</em>, aby je zobaczyć. Mapa klawiszy Emacs jest taka sama na każdej platformie. W mapie klawiszy Emacs martwe klawisze Option (<kbd>Option</kbd>+<kbd>e</kbd>/<kbd>i</kbd>/<kbd>u</kbd>/<kbd>n</kbd>/<kbd>`</kbd>) są przechwytywane przez system do składania akcentów, więc kilka skrótów <kbd>M-</kbd>, takich jak <kbd>M-e</kbd>, nie jest tam dostępnych z klawiatury. Paleta poleceń nadal działa.",
} satisfies Translation<"keybindings">;
