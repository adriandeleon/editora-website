// French strings for keybindings; English source: src/i18n/strings/en/keybindings.ts.
import type { Translation } from "../../ui";

export default {
  title: "Raccourcis clavier — Editora",
  description:
    "Les cinq jeux de raccourcis d’Editora (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA) : les raccourcis par défaut de chaque commande sous Windows, Linux et macOS, regroupés par domaine.",
  heading: "Raccourcis clavier",
  lead: 'Editora propose cinq jeux de raccourcis ; choisissez-en un ci-dessous. <strong>Emacs</strong> est celui par défaut ; vous pouvez passer à n’importe quel autre (ou réaffecter n’importe quelle commande) dans <strong>Paramètres → Raccourcis clavier</strong>. Chaque raccourci est lié à une <strong>commande</strong> : les mêmes actions sont donc aussi accessibles depuis la palette de commandes (voir la <a href="/commands">liste complète des commandes</a>).',
  legend: {
    emacs:
      "Les raccourcis sont écrits comme Editora les écrit. Le jeu <strong>Emacs</strong> utilise la notation Emacs sur toutes les plateformes : <kbd>C-</kbd> Contrôle, <kbd>M-</kbd> Alt / Option (Meta), <kbd>S-</kbd> Maj, <kbd>Cmd-</kbd> Commande ; des touches séparées par des espaces forment une séquence, p. ex. <kbd>C-x</kbd> puis <kbd>C-s</kbd>.",
    others:
      "Les autres jeux utilisent la notation de la plateforme : <kbd>Ctrl+Shift+P</kbd> sous Windows et Linux, et <kbd>⌃</kbd> Contrôle, <kbd>⌥</kbd> Option, <kbd>⇧</kbd> Maj, <kbd>⌘</kbd> Commande sous macOS, comme dans <kbd>⇧⌘P</kbd>. Quand une commande a plusieurs raccourcis, le premier est celui qu’Editora affiche dans ses menus et dans la palette.",
  },
  platform: "Plateforme",
  pc: "Windows / Linux",
  mac: "macOS",
  pcCount: "{count} commandes avec un raccourci par défaut sous Windows et Linux.",
  macCount: "{count} commandes avec un raccourci par défaut sous macOS.",
  or: "ou",
  note: "<strong>macOS :</strong> Editora lit un jeu de raccourcis macOS distinct pour CUA, Sublime Text, VS Code et IntelliJ ; quelques raccourcis diffèrent donc de plus que <kbd>⌘</kbd> à la place de Ctrl. Choisissez <em>macOS</em> ci-dessus pour les voir. Le jeu Emacs est le même sur toutes les plateformes. Dans le jeu Emacs, les touches mortes d’Option (<kbd>Option</kbd>+<kbd>e</kbd>/<kbd>i</kbd>/<kbd>u</kbd>/<kbd>n</kbd>/<kbd>`</kbd>) sont interceptées par le système pour composer les accents : quelques raccourcis <kbd>M-</kbd> comme <kbd>M-e</kbd> n’y sont donc pas accessibles au clavier. La palette de commandes, elle, fonctionne toujours.",
} satisfies Translation<"keybindings">;
