// German strings for features; English source: src/i18n/strings/en/features.ts.
import type { Translation } from "../../ui";

export default {
  index: {
    title: "Funktionen — Editora",
    description:
      "Alle {total} Funktionen von Editora, dem tastaturgesteuerten Editor: Befehle und Tastenbelegungen, Bearbeitung, Sprachserver, Ausführen und Debuggen, Git, Vorschauen und die Projektkarte.",
    heading: "Funktionen",
    lead: 'Alles, was Editora kann, in {total} Funktionen aus {groups} Bereichen. Jede Karte öffnet eine Seite mit den Details und Links in die <a href="{docs}">Doku</a>, oder sehen Sie alle in der <a href="/screenshots">Screenshot-Galerie</a>.',
    jumpLabel: "Funktionsbereiche",
    projectMap: "Projektkarte",
  },
  page: {
    title: "{title} — Editora",
    allFeatures: "← Alle Funktionen",
    openShot: "Screenshot in voller Größe öffnen",
    shotSoon: "Screenshot folgt in Kürze",
    moreIn: "Mehr in {group}",
  },
  shotAlt: "{title} in Editora",
  groups: {
    "Keyboard & commands": "Tastatur & Befehle",
    Editing: "Bearbeitung",
    "Code intelligence": "Code-Intelligenz",
    "Run & debug": "Ausführen & Debuggen",
    "Git & diff": "Git & Diff",
    "Docs & diagrams": "Dokumente & Diagramme",
    "Workspace & files": "Arbeitsbereich & Dateien",
    "Customization & extensibility": "Anpassung & Erweiterbarkeit",
  },
} satisfies Translation<"features">;
