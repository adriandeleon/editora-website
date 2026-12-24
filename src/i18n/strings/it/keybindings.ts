// Italian strings for keybindings; English source: src/i18n/strings/en/keybindings.ts.
import type { Translation } from "../../ui";

export default {
  title: "Scorciatoie da tastiera — Editora",
  description:
    "Le cinque mappature di Editora (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA): le combinazioni predefinite di ogni comando su Windows, Linux e macOS, raggruppate per area.",
  heading: "Scorciatoie da tastiera",
  lead: 'Editora include cinque mappature di tasti; scegline una qui sotto. <strong>Emacs</strong> è quella predefinita; puoi passare a qualsiasi altra (o riassegnare qualsiasi comando) in <strong>Impostazioni → Mappature tasti</strong>. Ogni associazione corrisponde a un <strong>comando</strong>, quindi le stesse azioni sono raggiungibili anche dalla palette dei comandi (vedi l’<a href="/commands">elenco completo dei comandi</a>).',
  legend: {
    emacs:
      "Le combinazioni sono scritte come le scrive Editora. La mappatura <strong>Emacs</strong> usa la notazione di Emacs su ogni piattaforma: <kbd>C-</kbd> Control, <kbd>M-</kbd> Alt / Option (Meta), <kbd>S-</kbd> Maiusc, <kbd>Cmd-</kbd> Command; tasti separati da spazi formano una sequenza, per esempio <kbd>C-x</kbd> e poi <kbd>C-s</kbd>.",
    others:
      "Le altre mappature usano la notazione della piattaforma: <kbd>Ctrl+Shift+P</kbd> su Windows e Linux, e <kbd>⌃</kbd> Control, <kbd>⌥</kbd> Option, <kbd>⇧</kbd> Maiusc, <kbd>⌘</kbd> Command su macOS, come in <kbd>⇧⌘P</kbd>. Quando un comando ha più combinazioni, la prima è quella che Editora mostra nei menu e nella palette.",
  },
  platform: "Piattaforma",
  pc: "Windows / Linux",
  mac: "macOS",
  pcCount: "{count} comandi con una scorciatoia predefinita su Windows e Linux.",
  macCount: "{count} comandi con una scorciatoia predefinita su macOS.",
  or: "o",
  note: "<strong>macOS:</strong> Editora legge una mappatura macOS separata per CUA, Sublime Text, VS Code e IntelliJ, quindi alcune combinazioni differiscono per qualcosa in più del semplice <kbd>⌘</kbd> al posto di Ctrl; scegli <em>macOS</em> qui sopra per vederle. La mappatura Emacs è la stessa su ogni piattaforma. Nella mappatura Emacs, i tasti morti di Option (<kbd>Option</kbd>+<kbd>e</kbd>/<kbd>i</kbd>/<kbd>u</kbd>/<kbd>n</kbd>/<kbd>`</kbd>) vengono intercettati dal sistema operativo per comporre gli accenti, quindi alcune combinazioni <kbd>M-</kbd> come <kbd>M-e</kbd> lì non si raggiungono da tastiera. La palette dei comandi funziona comunque.",
} satisfies Translation<"keybindings">;
