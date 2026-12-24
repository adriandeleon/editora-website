// Dutch strings for keybindings; English source: src/i18n/strings/en/keybindings.ts.
import type { Translation } from "../../ui";

export default {
  title: "Sneltoetsen — Editora",
  description:
    "De vijf sneltoetsenschema's van Editora (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA): de standaardtoetscombinaties van elke opdracht op Windows, Linux en macOS, gegroepeerd per gebied.",
  heading: "Sneltoetsen",
  lead: 'Editora heeft vijf sneltoetsenschema\'s; kies er hieronder een. <strong>Emacs</strong> is de standaard; je kunt naar elk van de andere overschakelen (of elke opdracht opnieuw koppelen) in <strong>Instellingen → Sneltoetsenschema\'s</strong>. Elke sneltoets hoort bij een <strong>opdracht</strong>, dus dezelfde acties zijn ook bereikbaar via het opdrachtpalet (zie de volledige <a href="/commands">lijst met opdrachten</a>).',
  legend: {
    emacs:
      "Toetscombinaties staan hier zoals Editora ze schrijft. Het <strong>Emacs</strong>-sneltoetsenschema gebruikt op elk platform Emacs-notatie: <kbd>C-</kbd> Control, <kbd>M-</kbd> Alt / Option (Meta), <kbd>S-</kbd> Shift, <kbd>Cmd-</kbd> Command; door spaties gescheiden toetsen zijn een reeks, bijvoorbeeld <kbd>C-x</kbd> en daarna <kbd>C-s</kbd>.",
    others:
      "De andere sneltoetsenschema's gebruiken de notatie van het platform: <kbd>Ctrl+Shift+P</kbd> op Windows en Linux, en <kbd>⌃</kbd> Control, <kbd>⌥</kbd> Option, <kbd>⇧</kbd> Shift, <kbd>⌘</kbd> Command op macOS, zoals in <kbd>⇧⌘P</kbd>. Heeft een opdracht meer dan één toetscombinatie, dan is de eerste degene die Editora in zijn menu's en palet toont.",
  },
  platform: "Platform",
  pc: "Windows / Linux",
  mac: "macOS",
  pcCount: "{count} opdrachten met een standaardsneltoets op Windows en Linux.",
  macCount: "{count} opdrachten met een standaardsneltoets op macOS.",
  or: "of",
  note: "<strong>macOS:</strong> Editora leest een apart macOS-sneltoetsenschema voor CUA, Sublime Text, VS Code en IntelliJ, dus een paar toetscombinaties verschillen meer dan alleen <kbd>⌘</kbd> voor Ctrl; kies hierboven <em>macOS</em> om ze te zien. Het Emacs-sneltoetsenschema is op elk platform hetzelfde. In het Emacs-sneltoetsenschema worden de dode toetsen van Option (<kbd>Option</kbd>+<kbd>e</kbd>/<kbd>i</kbd>/<kbd>u</kbd>/<kbd>n</kbd>/<kbd>`</kbd>) door het besturingssysteem onderschept voor accenten, dus een paar <kbd>M-</kbd>-combinaties zoals <kbd>M-e</kbd> zijn daar niet met het toetsenbord bereikbaar. Het opdrachtpalet werkt nog steeds.",
} satisfies Translation<"keybindings">;
