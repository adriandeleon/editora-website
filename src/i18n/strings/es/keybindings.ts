// Spanish strings for keybindings; English source: src/i18n/strings/en/keybindings.ts.
import type { Translation } from "../../ui";

export default {
  title: "Atajos de teclado — Editora",
  description:
    "Los cinco mapas de teclado de Editora (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA): los atajos predeterminados de cada comando en Windows, Linux y macOS, agrupados por área.",
  heading: "Atajos de teclado",
  lead: 'Editora incluye cinco mapas de teclado; elige uno abajo. <strong>Emacs</strong> es el predeterminado; puedes cambiar a cualquiera de ellos (o reasignar cualquier comando) en <strong>Ajustes → Atajos de teclado</strong>. Cada atajo corresponde a un <strong>comando</strong>, así que las mismas acciones también están en la paleta de comandos (consulta la <a href="/commands">lista completa de comandos</a>).',
  legend: {
    emacs:
      "Los atajos se escriben como los escribe Editora. El mapa de teclado <strong>Emacs</strong> usa la notación de Emacs en todas las plataformas: <kbd>C-</kbd> Control, <kbd>M-</kbd> Alt / Opción (Meta), <kbd>S-</kbd> Mayús, <kbd>Cmd-</kbd> Comando; las teclas separadas por espacios son una secuencia, p. ej. <kbd>C-x</kbd> y luego <kbd>C-s</kbd>.",
    others:
      "Los demás mapas de teclado usan la notación de cada plataforma: <kbd>Ctrl+Shift+P</kbd> en Windows y Linux, y <kbd>⌃</kbd> Control, <kbd>⌥</kbd> Opción, <kbd>⇧</kbd> Mayús, <kbd>⌘</kbd> Comando en macOS, como en <kbd>⇧⌘P</kbd>. Cuando un comando tiene más de un atajo, el primero es el que Editora muestra en sus menús y en la paleta.",
  },
  platform: "Plataforma",
  pc: "Windows / Linux",
  mac: "macOS",
  pcCount: "{count} comandos con un atajo predeterminado en Windows y Linux.",
  macCount: "{count} comandos con un atajo predeterminado en macOS.",
  or: "o",
  note: "<strong>macOS:</strong> Editora lee un mapa de teclado aparte para macOS en CUA, Sublime Text, VS Code e IntelliJ, así que algunos atajos cambian en algo más que <kbd>⌘</kbd> por Ctrl; elige <em>macOS</em> arriba para verlos. El mapa de teclado Emacs es igual en todas las plataformas. En el mapa de teclado Emacs, el sistema intercepta las teclas muertas de Opción (<kbd>Option</kbd>+<kbd>e</kbd>/<kbd>i</kbd>/<kbd>u</kbd>/<kbd>n</kbd>/<kbd>`</kbd>) para componer acentos, así que algunos atajos <kbd>M-</kbd> como <kbd>M-e</kbd> no se pueden usar con el teclado. La paleta de comandos sigue funcionando.",
} satisfies Translation<"keybindings">;
