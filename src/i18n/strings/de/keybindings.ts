// German strings for keybindings; English source: src/i18n/strings/en/keybindings.ts.
import type { Translation } from "../../ui";

export default {
  title: "Tastenkürzel — Editora",
  description:
    "Die fünf Tastenbelegungen von Editora (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA): die Standard-Tastenkürzel jedes Befehls unter Windows, Linux und macOS, nach Bereich gruppiert.",
  heading: "Tastenkürzel",
  lead: 'Editora bringt fünf Tastenbelegungen mit; wählen Sie unten eine aus. <strong>Emacs</strong> ist der Standard; unter <strong>Einstellungen → Tastenbelegungen</strong> können Sie zu jeder anderen wechseln (oder jeden Befehl neu belegen). Jede Belegung verweist auf einen <strong>Befehl</strong>, daher sind dieselben Aktionen auch über die Befehlspalette erreichbar (siehe die vollständige <a href="/commands">Befehlsliste</a>).',
  legend: {
    emacs:
      "Tastenkürzel sind so geschrieben, wie Editora sie schreibt. Die Tastenbelegung <strong>Emacs</strong> verwendet auf jeder Plattform die Emacs-Notation: <kbd>C-</kbd> Strg, <kbd>M-</kbd> Alt / Option (Meta), <kbd>S-</kbd> Umschalt, <kbd>Cmd-</kbd> Befehlstaste; durch Leerzeichen getrennte Tasten sind eine Folge, z.&nbsp;B. <kbd>C-x</kbd>, dann <kbd>C-s</kbd>.",
    others:
      "Die anderen Tastenbelegungen verwenden die Notation der Plattform: <kbd>Ctrl+Shift+P</kbd> unter Windows und Linux, und <kbd>⌃</kbd> Control, <kbd>⌥</kbd> Option, <kbd>⇧</kbd> Umschalt, <kbd>⌘</kbd> Befehlstaste unter macOS, wie in <kbd>⇧⌘P</kbd>. Hat ein Befehl mehrere Tastenkürzel, ist das erste dasjenige, das Editora in Menüs und Palette anzeigt.",
  },
  platform: "Plattform",
  pc: "Windows / Linux",
  mac: "macOS",
  pcCount: "{count} Befehle mit einer Standardbelegung unter Windows und Linux.",
  macCount: "{count} Befehle mit einer Standardbelegung unter macOS.",
  or: "oder",
  note: "<strong>macOS:</strong> Editora liest für CUA, Sublime Text, VS Code und IntelliJ eine eigene macOS-Tastenbelegung, daher unterscheiden sich einige Tastenkürzel um mehr als <kbd>⌘</kbd> statt Strg; wählen Sie oben <em>macOS</em>, um sie zu sehen. Die Emacs-Tastenbelegung ist auf jeder Plattform gleich. In der Emacs-Tastenbelegung fängt das Betriebssystem die toten Tasten mit Option (<kbd>Option</kbd>+<kbd>e</kbd>/<kbd>i</kbd>/<kbd>u</kbd>/<kbd>n</kbd>/<kbd>`</kbd>) für Akzente ab, sodass einige <kbd>M-</kbd>-Kürzel wie <kbd>M-e</kbd> dort nicht per Tastatur erreichbar sind. Die Befehlspalette funktioniert trotzdem.",
} satisfies Translation<"keybindings">;
