// Strings shared by every page: the header, footer, search box, language
// switcher, screenshot viewer and the small labels used across pages.
export default {
  meta: {
    title: "Editora: a keyboard-driven programmer's text editor",
    description:
      "Editora is a fast, keyboard-driven, open-source programmer's editor for macOS, Windows and Linux. Every action is a command: use your keymap or the palette.",
    /** Appended to a page's own title: "Features — Editora". */
    titleSuffix: " — Editora",
    rssTitle: "Editora News",
  },
  skipLink: "Skip to content",
  menu: "Menu",
  nav: {
    label: "Site",
    features: "Features",
    news: "News",
    docs: "Docs",
    discussions: "Discussions",
    plugins: "Plugins",
    github: "GitHub",
  },
  theme: {
    title: "Editor theme",
    label: "Theme",
  },
  language: {
    /** The switcher's accessible name and tooltip. */
    label: "Language",
  },
  footer: {
    tagline: "A keyboard-driven, cross-platform programmer's text editor.",
    documentation: "Documentation",
    gettingStarted: "Getting Started",
    configuration: "Configuration",
    pluginsGuide: "Plugins guide",
    faq: "FAQ",
    commands: "Commands",
    keybindings: "Keybindings",
    project: "Project",
    plugins: "Plugins",
    news: "News",
    whatsNew: "What's new",
    compare: "How it compares",
    screenshots: "Screenshots",
    changelog: "Changelog",
    openSource: "Open source",
    github: "GitHub",
    releases: "Releases",
    license: "MIT License",
    privacy: "Privacy",
    reportIssue: "Report an issue",
    /** {version} is the app version; {author} the author's linked name. */
    base: "Editora v{version}. Free &amp; open source under the MIT License. Created by {author}.",
  },
  search: {
    title: "Search (⌘K)",
    open: "Search the site",
    button: "Search",
    dialog: "Search",
    placeholder: "Search docs, commands, and features…",
    query: "Search query",
    results: "Search results",
    hint: "Type to search the docs, commands, and features.",
    /** {q} is the query. */
    noResults: "No results for “{q}”.",
    unbuilt:
      "Search is generated at build time. Run “npm run build && npm run preview” to try it locally.",
    navigate: "to navigate",
    openResult: "to open",
    close: "to close",
    by: "Search by Pagefind",
    /** The labels on a result, by the kind of page it is. */
    kinds: {
      Docs: "Docs",
      Feature: "Feature",
      News: "News",
      Command: "Command",
    },
  },
  lightbox: {
    label: "Screenshot viewer",
    original: "Open the original ↗",
    previous: "Previous screenshot",
    next: "Next screenshot",
    close: "Close",
    /** The link to the page about the picture, when it names none. */
    more: "Read more",
  },
  pill: {
    alpha: "Alpha",
    beta: "Beta",
  },
  /** On a translated page whose body is still the English text. */
  untranslated: "This page has not been translated yet; it is shown in English.",
};
