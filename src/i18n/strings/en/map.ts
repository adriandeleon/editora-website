// The Project Map spotlight (src/components/MapSpotlight.astro), on the home
// page and /features. Its pictures' words are in screenshots.ts.
export default {
  /** The small label above the heading: the feature's name. */
  eyebrow: "Project Map",
  heading: "Your project, as a map",
  lead: "A file tree shows one folder at a time. The Project Map lays the whole path out on a canvas in a window of its own, keeps the code you are reading beside it, and shows how it connects: who calls it, what changed lately, and who owns it.",
  /** The caption under the big picture. */
  heroCaption: "Folders open as columns along the flow; a file's Structure opens past it.",
  /** Tooltip on a picture. */
  viewFull: "View full size",
  /** What the Map does, in six points. */
  points: {
    canvas: {
      title: "Columns on a canvas",
      body: "Folders open Miller-style along a flow you choose. Pan, zoom from 15% to 225%, and the path you came by stays on screen.",
    },
    cards: {
      title: "Cards beside the map",
      body: "Preview a file or just one method in a card tied to its row. Pin it, search it, step through declarations.",
    },
    callers: {
      title: "Callers as cards",
      body: "Show Callers or References as Cards opens every call site around the declaration, joined by labelled edges.",
    },
    search: {
      title: "Search the whole project",
      body: "Names, path fragments, # for files and @ for declarations, ranked as you type, with filters for Git, notes and more.",
    },
    work: {
      title: "Where the work happens",
      body: "Recent-change heat over 90 days, owners from CODEOWNERS or OWNERS files, and a project overview card.",
    },
    trails: {
      title: "Working sets and trails",
      body: "Save a view to come back to, or record a guided tour of the code that the team can commit.",
    },
  },
  explore: "Explore the Project Map",
  docs: "Read the Map docs",
};
