// "Works with your stack" on the home page (src/components/LanguageWall.astro).
// Language, format and product names (Java, Markdown, Mermaid, PDF…) stay as they are.
export default {
  /** The heading over the language chips; their count follows it. */
  languages: "Languages",
  /** {count}: the number of language servers. */
  note: "Covered by {count} language servers, plus TextMate syntax highlighting for many more.",
  previews: {
    /** The heading over the preview chips; their count follows it. */
    heading: "Live previews",
    csv: "CSV grid",
    dataTree: "JSON / YAML / TOML tree",
    xmlTree: "XML tree",
    images: "Images",
    /** The hex viewer for binary files. */
    hex: "Hex",
  },
};
