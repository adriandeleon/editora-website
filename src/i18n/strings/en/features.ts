// The features index (src/views/Features.astro), each feature's page
// (src/views/Feature.astro) and the feature group names. The features'
// own titles and text are not here: they are the feature pages,
// src/content/features-i18n/<lang>/<slug>.md.
export default {
  index: {
    title: "Features — Editora",
    /** {total}: the number of features. */
    description:
      "All {total} features of Editora, the keyboard-driven editor: commands and keymaps, editing, language servers, run and debug, Git, previews and the Project Map.",
    heading: "Features",
    /** {total}: number of features; {groups}: number of areas; {docs}: the guide's URL. */
    lead: 'Everything Editora does, in {total} features across {groups} areas. Each card opens a page with the details and links into the <a href="{docs}">docs</a>, or see them all in the <a href="/screenshots">screenshot gallery</a>.',
    jumpLabel: "Feature areas",
    projectMap: "Project Map",
  },
  page: {
    /** {title}: the feature's title. */
    title: "{title} — Editora",
    allFeatures: "← All features",
    openShot: "Open the full-size screenshot",
    shotSoon: "Screenshot coming soon",
    /** {group}: the feature group's name. */
    moreIn: "More in {group}",
  },
  /** A feature screenshot's alt text when the page gives none. {title}: the feature. */
  shotAlt: "{title} in Editora",
  /** The feature groups, by their English name (which their anchors come from). */
  groups: {
    "Keyboard & commands": "Keyboard & commands",
    Editing: "Editing",
    "Code intelligence": "Code intelligence",
    "Run & debug": "Run & debug",
    "Git & diff": "Git & diff",
    "Docs & diagrams": "Docs & diagrams",
    "Workspace & files": "Workspace & files",
    "Customization & extensibility": "Customization & extensibility",
  },
};
