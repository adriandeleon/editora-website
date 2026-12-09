// Dutch strings for toolbelt; English source: src/i18n/strings/en/toolbelt.ts.
import type { Translation } from "../../ui";

export default {
  tools: {
    git: "Versiebeheer, blame, diffs",
    gh: "Pull requests, issues, CI-runs",
    ripgrep: "Sneller Zoeken in bestanden",
    languageServers: "{count} taalservers",
    languageServersNote: "Aanvulling, diagnostiek",
    debugAdapters: "Debugadapters",
    debugAdaptersNote: "Java, Python, JS/TS, Go, Rust, C/C++, C# en meer",
    mmdc: "Mermaid-diagrammen",
    diagrams: "Graphviz en PlantUML",
    typst: "Typst-documenten",
    builds: "Builds, tests, taken",
  },
  reasons: {
    versions: {
      title: "Jouw versies, jouw configuratie",
      body: "De git die je al hebt ingesteld, de taalserver die je project vastlegt, de build-wrapper die de repository meelevert. Geen tweede kopie die verouderd raakt.",
    },
    inTheWay: {
      title: "Niets wat je niet kunt gebruiken, zit in de weg",
      body: "Git, Mermaid, de diagramtools en Typst blijven verborgen tot hun tool is gevonden, dus de interface toont alleen wat op jouw computer werkt. Taalservers en debuggers starten zodra ze zijn geïnstalleerd, en een banner biedt de ontbrekende aan.",
    },
    smaller: {
      title: "Een kleinere app",
      body: "Geen meegeleverde toolchains die de download opblazen of verouderen, en niets extra's om te vertrouwen. De tools zijn degene die je al hebt geïnstalleerd.",
    },
  },
  doctor: {
    heading: "Doctor",
    health:
      "Omdat de tools buiten de app staan, heeft Editora een controlescherm dat precies laat zien wat het heeft gevonden. Elke integratie staat erin met haar versie en gevonden pad, met waarschuwingen voor alles wat half is ingesteld (een <code>gh</code> die niet is aangemeld, een JDK die te oud is om een bestand uit te voeren) en een rode rij voor wat ontbreekt.",
    install:
      "Ontbrekende tools die Editora zelf kan ophalen, krijgen daar meteen een knop <strong>Installeren…</strong>, en het hele scherm controleert live opnieuw, zonder herstart.",
    run: 'Voer het uit vanuit het palet: {command} &middot; <a href="/features/doctor">Meer over Doctor</a>',
    alt: "Het Doctor-scherm van Editora bij de sectie Buildtools: Maven, npm, Cargo, Go, Clojure CLI, Leiningen en jkit gevonden, nog vijf niet geïnstalleerd",
  },
} satisfies Translation<"toolbelt">;
