// "Your keymap, your keys" on the home page (src/components/KeymapCompare.astro):
// everyday actions and their chords in each bundled keymap. The keymaps' names
// (VS Code, Emacs…) and the chords stay as they are.
export default {
  /** The accessible name of the row of keymap buttons. */
  highlight: "Highlight a keymap",
  /** After the name of the app's default keymap. */
  default: "(default)",
  /** The heading of the first column. */
  action: "Action",
  /** For screen readers, in a cell whose keymap has no chord for the action. */
  notBound: "not bound",
  /** The rows: everyday actions. */
  actions: {
    palette: "Command palette",
    save: "Save",
    goToFile: "Go to file",
    findInFile: "Find in file",
    findInFiles: "Find in files",
    replace: "Replace",
    toggleComment: "Toggle comment",
    duplicateLine: "Duplicate line",
    moveLineUp: "Move line up",
    undo: "Undo",
    goToDefinition: "Go to definition",
    goToLine: "Go to line",
  },
  /** &#8984; is the macOS Command key sign; C- and M- are Emacs notation. */
  note: "Windows/Linux chords are shown; macOS mostly substitutes <kbd>&#8984;</kbd>. Emacs is the default keymap and keeps its own notation: <kbd>C-</kbd> is Ctrl and <kbd>M-</kbd> is Alt (Option on macOS). Every binding is editable in Settings, and a blank cell just means that keymap leaves the action to the palette.",
};
