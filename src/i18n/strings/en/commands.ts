// The Commands page (src/views/Commands.astro), and the command group names
// it shares with the Keybindings page. The command titles and descriptions are
// not here: they come from Editora's own catalogs (src/lib/command-i18n.ts).
export default {
  title: "Commands — Editora",
  description:
    "Every Editora command, grouped by area: what each one does and its default (Emacs keymap) keybinding. All of them run from the command palette.",
  heading: "Commands",
  /** {count}: the number of commands. */
  lead: 'Every action in Editora is a <strong>command</strong>, and all {count} of them are reachable from the command palette (<kbd>M-x</kbd> in the default Emacs keymap) and can be bound to a key. The chord on the right is the one in the Emacs keymap, so a command with none there may still be bound in another keymap; see the <a href="/keybindings">keybindings reference</a> for the CUA, Sublime Text, VS&nbsp;Code, and IntelliJ chords on Windows, Linux and macOS.',
  filter: {
    label: "Filter commands",
    placeholder: "Name, id or description",
    /** Shown under the filter box while it filters. {shown}: matching commands; {total}: all commands. */
    status: "{shown} of {total} commands match.",
    noMatch: "No command matches.",
  },
  /** aria-label of the list of links to the command groups. */
  groupsNav: "Command groups",
  /**
   * The command group names, keyed by the English name (which is also what
   * the group's #anchor is made from). Used on the Commands and Keybindings
   * pages. A group missing from a translation shows its English name.
   */
  groups: {
    Files: "Files",
    Editing: "Editing",
    Navigation: "Navigation",
    Search: "Search",
    "Buffers & tabs": "Buffers & tabs",
    "View & display": "View & display",
    Folding: "Folding",
    "Splits & zoom": "Splits & zoom",
    Markdown: "Markdown",
    Diagrams: "Diagrams",
    Previews: "Previews",
    Typst: "Typst",
    CSV: "CSV",
    "Log viewer": "Log viewer",
    "Code intelligence (LSP)": "Code intelligence (LSP)",
    "Language support": "Language support",
    Run: "Run",
    "Build tools": "Build tools",
    Debugging: "Debugging",
    "Git & diff": "Git & diff",
    "Local history": "Local history",
    "HTTP client": "HTTP client",
    Terminal: "Terminal",
    Bookmarks: "Bookmarks",
    "Personal notes": "Personal notes",
    "TODO highlighting": "TODO highlighting",
    "Snippets & templates": "Snippets & templates",
    "Macros & external tools": "Macros & external tools",
    Projects: "Projects",
    "Project Map": "Project Map",
    "Remote (SFTP)": "Remote (SFTP)",
    "Deployments & containers": "Deployments & containers",
    "Encrypted files": "Encrypted files",
    "AI & agents": "AI & agents",
    "Spell check": "Spell check",
    Appearance: "Appearance",
    "Tool windows": "Tool windows",
    Window: "Window",
    Plugins: "Plugins",
    "Settings & sync": "Settings & sync",
    Application: "Application",
  },
};
