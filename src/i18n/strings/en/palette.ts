// The animated command palette in the home page's hero
// (src/components/PaletteDemo.astro). Its rows are command titles, taken from
// Editora's own catalogs, not from here.
export default {
  /**
   * The query that types itself into the palette. It should be a word of the
   * "Markdown: Editor and Preview" command's title as your language's palette
   * shows it, since that is the row it narrows the list to. Keep it short.
   */
  query: "preview",
};
