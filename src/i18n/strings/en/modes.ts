// "One editor, four ways to run it" on the home page
// (src/components/ModeLadder.astro): one card per mode, Zen to Full IDE.
// Each card: the mode's name, a one-word tag, a blurb, and what it shows.
export default {
  zen: {
    name: "Zen",
    tag: "Focus",
    blurb:
      "Only the text. Every bar, the gutter, and the minimap are hidden. Whatever you have switched on is still running behind it.",
    shows: ["Nothing but your file"],
  },
  expert: {
    name: "Expert",
    tag: "Focus",
    blurb:
      "Window chrome disappears, the editor stays whole: line numbers, minimap, status bar, current-line highlight.",
    shows: ["Line numbers", "Minimap", "Status bar"],
  },
  simple: {
    name: "Simple UI",
    tag: "Plain",
    blurb:
      "A plain text editor. Familiar toolbar and tabs, no gutter, and the heavy machinery switched off entirely.",
    shows: ["Toolbar + tabs", "No LSP, git, or debug"],
  },
  full: {
    name: "Full IDE",
    /** Where the other cards show the key or command that turns the mode on. */
    how: "Default layout",
    tag: "Everything",
    /** {count}: the number of language servers Editora supports. */
    blurb:
      "The whole interface: git and GitHub, build tools and live previews out of the box, plus {count} language servers and step debugging once their tools are installed.",
    shows: ["Tool windows", "Gutter + minimap", "Every feature available"],
  },
  /** A card's accessible name; {name}: the mode's name. */
  detail: "{name}: see the mode in detail",
  /** Under the cards. */
  note: "Zen and Expert only <em>hide</em> the interface; everything keeps running underneath. Simple UI is the one that switches the heavy features off. Each is a palette command away (Zen and Expert also have a chord in the Emacs keymap, shown above), and Editora can launch straight into any of them (<code>--zen</code>, <code>--expert</code>, <code>--simple</code>).",
};
