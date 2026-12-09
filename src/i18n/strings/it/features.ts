// Italian strings for features; English source: src/i18n/strings/en/features.ts.
import type { Translation } from "../../ui";

export default {
  index: {
    title: "Funzionalità — Editora",
    description:
      "Tutte le {total} funzionalità di Editora, l’editor guidato dalla tastiera: comandi e mappature, modifica del testo, language server, esecuzione e debug, Git, anteprime e la Mappa del progetto.",
    heading: "Funzionalità",
    lead: 'Tutto ciò che fa Editora, in {total} funzionalità divise in {groups} aree. Ogni scheda apre una pagina con i dettagli e i link alla <a href="{docs}">documentazione</a>, oppure guardale tutte nella <a href="/screenshots">galleria di screenshot</a>.',
    jumpLabel: "Aree delle funzionalità",
    projectMap: "Mappa del progetto",
  },
  page: {
    title: "{title} — Editora",
    allFeatures: "← Tutte le funzionalità",
    openShot: "Apri lo screenshot a grandezza intera",
    shotSoon: "Screenshot in arrivo",
    moreIn: "Altro in {group}",
  },
  shotAlt: "{title} in Editora",
  groups: {
    "Keyboard & commands": "Tastiera e comandi",
    Editing: "Modifica del testo",
    "Code intelligence": "Assistenza al codice",
    "Run & debug": "Esecuzione e debug",
    "Git & diff": "Git e diff",
    "Docs & diagrams": "Documenti e diagrammi",
    "Workspace & files": "Area di lavoro e file",
    "Customization & extensibility": "Personalizzazione ed estensibilità",
  },
} satisfies Translation<"features">;
