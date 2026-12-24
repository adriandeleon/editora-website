// The Keybindings page (src/views/Keybindings.astro). The command titles come
// from Editora's own catalogs (src/lib/command-i18n.ts) and the group names
// from the commands section; the keymap names (Emacs, CUA…) stay as they are.
export default {
  title: "Keybindings — Editora",
  description:
    "Editora's five keymaps (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA): every command's default chords on Windows, Linux and macOS, grouped by area.",
  heading: "Keybindings",
  lead: 'Editora ships five keymaps; pick one below. <strong>Emacs</strong> is the default; you can switch to any of them (or rebind any command) in <strong>Settings → Keymaps</strong>. Every binding maps to a <strong>command</strong>, so the same actions are also reachable from the command palette (see the full <a href="/commands">command list</a>).',
  legend: {
    emacs:
      "Chords are written the way Editora writes them. The <strong>Emacs</strong> keymap uses Emacs notation on every platform: <kbd>C-</kbd> Control, <kbd>M-</kbd> Alt / Option (Meta), <kbd>S-</kbd> Shift, <kbd>Cmd-</kbd> Command; space-separated keys are a sequence, e.g. <kbd>C-x</kbd> then <kbd>C-s</kbd>.",
    others:
      "The other keymaps use the platform's notation: <kbd>Ctrl+Shift+P</kbd> on Windows and Linux, and <kbd>⌃</kbd> Control, <kbd>⌥</kbd> Option, <kbd>⇧</kbd> Shift, <kbd>⌘</kbd> Command on macOS, as in <kbd>⇧⌘P</kbd>. Where a command has more than one chord, the first is the one Editora shows in its menus and palette.",
  },
  /** The label of the Windows / Linux | macOS switch. */
  platform: "Platform",
  pc: "Windows / Linux",
  mac: "macOS",
  /** After the keymap's name in each panel. {count}: the number of commands. */
  pcCount: "{count} commands with a default binding on Windows and Linux.",
  macCount: "{count} commands with a default binding on macOS.",
  /** Between a command's alternative chords: "C-a or Home". */
  or: "or",
  note: "<strong>macOS:</strong> Editora reads a separate macOS keymap for CUA, Sublime Text, VS Code, and IntelliJ, so a few chords differ by more than <kbd>⌘</kbd> for Ctrl; pick <em>macOS</em> above to see them. The Emacs keymap is the same on every platform. In the Emacs keymap, the Option dead keys (<kbd>Option</kbd>+<kbd>e</kbd>/<kbd>i</kbd>/<kbd>u</kbd>/<kbd>n</kbd>/<kbd>`</kbd>) are intercepted by the OS for accent composition, so a few <kbd>M-</kbd> chords like <kbd>M-e</kbd> aren't reachable by keyboard there. The command palette still works.",
};
