// Portuguese strings for keybindings; English source: src/i18n/strings/en/keybindings.ts.
import type { Translation } from "../../ui";

export default {
  title: "Atalhos de teclado — Editora",
  description:
    "Os cinco mapas de teclas do Editora (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA): os atalhos padrão de cada comando no Windows, no Linux e no macOS, agrupados por área.",
  heading: "Atalhos de teclado",
  lead: 'O Editora vem com cinco mapas de teclas; escolha um abaixo. O <strong>Emacs</strong> é o padrão; você pode mudar para qualquer um deles (ou reassociar qualquer comando) em <strong>Configurações → Atalhos de teclado</strong>. Cada atalho corresponde a um <strong>comando</strong>, então as mesmas ações também estão ao alcance da paleta de comandos (veja a <a href="/commands">lista completa de comandos</a>).',
  legend: {
    emacs:
      "Os atalhos são escritos como o Editora os escreve. O mapa de teclas <strong>Emacs</strong> usa a notação do Emacs em todas as plataformas: <kbd>C-</kbd> Control, <kbd>M-</kbd> Alt / Option (Meta), <kbd>S-</kbd> Shift, <kbd>Cmd-</kbd> Command; teclas separadas por espaço formam uma sequência, por exemplo <kbd>C-x</kbd> e depois <kbd>C-s</kbd>.",
    others:
      "Os outros mapas de teclas usam a notação da plataforma: <kbd>Ctrl+Shift+P</kbd> no Windows e no Linux, e <kbd>⌃</kbd> Control, <kbd>⌥</kbd> Option, <kbd>⇧</kbd> Shift, <kbd>⌘</kbd> Command no macOS, como em <kbd>⇧⌘P</kbd>. Quando um comando tem mais de um atalho, o primeiro é o que o Editora mostra nos menus e na paleta.",
  },
  platform: "Plataforma",
  pc: "Windows / Linux",
  mac: "macOS",
  pcCount: "{count} comandos com atalho padrão no Windows e no Linux.",
  macCount: "{count} comandos com atalho padrão no macOS.",
  or: "ou",
  note: "<strong>macOS:</strong> o Editora lê um mapa de teclas separado para o macOS no CUA, no Sublime Text, no VS Code e no IntelliJ, então alguns atalhos diferem em mais do que trocar Ctrl por <kbd>⌘</kbd>; escolha <em>macOS</em> acima para vê-los. O mapa de teclas Emacs é o mesmo em todas as plataformas. No mapa de teclas Emacs, as teclas mortas do Option (<kbd>Option</kbd>+<kbd>e</kbd>/<kbd>i</kbd>/<kbd>u</kbd>/<kbd>n</kbd>/<kbd>`</kbd>) são interceptadas pelo sistema para compor acentos, então alguns atalhos <kbd>M-</kbd>, como <kbd>M-e</kbd>, não podem ser usados pelo teclado ali. A paleta de comandos continua funcionando.",
} satisfies Translation<"keybindings">;
