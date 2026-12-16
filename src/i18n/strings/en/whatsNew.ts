// The What's New pages' own text (src/layouts/WhatsNewLayout.astro). The release
// notes are Editora's changelog and stay in English on every language's page.
export default {
  /** The newest series' page, /whats-new/. */
  title: "What's New",
  /** An older series' page. {series}: e.g. 0.30. */
  seriesTitle: "What's New in {series}.x",
  /** {series}: e.g. 0.31. */
  description: "Release notes for Editora {series}.x, straight from the changelog: everything added, changed and fixed.",
  /** {series}: e.g. 0.31. */
  heading: "What's New in {series}.x",
  /** {series}: e.g. 0.31. */
  lead: 'Everything shipped in the {series}.x release series, straight from the changelog. Each release\'s announcement, with the highlights, is on <a href="/news">News</a>.',
  /** Shown on translated pages only. */
  englishNotes: "The release notes are Editora's changelog, in English.",
  seriesLabel: "Release series",
  onThisPage: "On this page",
  announcement: "Announcement",
};
