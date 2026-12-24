// Dutch strings for features; English source: src/i18n/strings/en/features.ts.
import type { Translation } from "../../ui";

export default {
  index: {
    title: "Functies — Editora",
    description:
      "Alle {total} functies van Editora, de toetsenbordgestuurde editor: opdrachten en sneltoetsenschema's, bewerken, taalservers, uitvoeren en debuggen, Git, voorbeelden en de Projectkaart.",
    heading: "Functies",
    lead: 'Alles wat Editora doet, in {total} functies verdeeld over {groups} gebieden. Elke kaart opent een pagina met de details en links naar de <a href="{docs}">documentatie</a>, of bekijk ze allemaal in de <a href="/screenshots">galerij met schermafbeeldingen</a>.',
    jumpLabel: "Functiegebieden",
    projectMap: "Projectkaart",
  },
  page: {
    title: "{title} — Editora",
    allFeatures: "← Alle functies",
    openShot: "De schermafbeelding op volledige grootte openen",
    shotSoon: "Schermafbeelding volgt binnenkort",
    moreIn: "Meer in {group}",
  },
  shotAlt: "{title} in Editora",
  groups: {
    "Keyboard & commands": "Toetsenbord en opdrachten",
    Editing: "Bewerken",
    "Code intelligence": "Code-intelligentie",
    "Run & debug": "Uitvoeren en debuggen",
    "Git & diff": "Git en diff",
    "Docs & diagrams": "Documenten en diagrammen",
    "Workspace & files": "Werkruimte en bestanden",
    "Customization & extensibility": "Aanpassen en uitbreiden",
  },
} satisfies Translation<"features">;
