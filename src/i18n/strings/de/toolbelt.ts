// German strings for toolbelt; English source: src/i18n/strings/en/toolbelt.ts.
import type { Translation } from "../../ui";

export default {
  tools: {
    git: "Versionsverwaltung, Blame, Diffs",
    gh: "Pull Requests, Issues, CI-Läufe",
    ripgrep: "Schnelleres „In Dateien suchen“",
    languageServers: "{count} Sprachserver",
    languageServersNote: "Vervollständigung, Diagnosen",
    debugAdapters: "Debug-Adapter",
    debugAdaptersNote: "Java, Python, JS/TS, Go, Rust, C/C++, C# und mehr",
    mmdc: "Mermaid-Diagramme",
    diagrams: "Graphviz und PlantUML",
    typst: "Typst-Dokumente",
    builds: "Builds, Tests, Tasks",
  },
  reasons: {
    versions: {
      title: "Ihre Versionen, Ihre Konfiguration",
      body: "Das Git, das Sie schon konfiguriert haben, der Sprachserver, den Ihr Projekt festlegt, der Build-Wrapper, den das Repository mitbringt. Keine zweite Kopie, die veraltet.",
    },
    inTheWay: {
      title: "Nichts im Weg, was Sie nicht nutzen können",
      body: "Git, Mermaid, die Diagrammwerkzeuge und Typst bleiben verborgen, bis ihr Werkzeug erkannt ist, sodass die Oberfläche nur zeigt, was auf Ihrem Rechner funktioniert. Sprachserver und Debugger starten, sobald sie installiert sind, und ein Banner bietet die fehlenden an.",
    },
    smaller: {
      title: "Eine kleinere App",
      body: "Keine mitgelieferten Toolchains, die den Download aufblähen oder veralten, und nichts Zusätzliches, dem Sie vertrauen müssen. Die Werkzeuge sind die, die Sie schon installiert haben.",
    },
  },
  doctor: {
    heading: "Doctor",
    health:
      "Weil die Werkzeuge außerhalb der App liegen, bringt Editora einen Statusbildschirm mit, der genau zeigt, was es gefunden hat. Jede Integration steht mit Version und aufgelöstem Pfad da, mit Warnungen für alles halb Konfigurierte (ein <code>gh</code> ohne Anmeldung, ein JDK, das zu alt ist, um eine Datei auszuführen) und einer roten Zeile für das, was fehlt.",
    install:
      "Fehlende Werkzeuge, die Editora selbst holen kann, bekommen direkt dort eine Schaltfläche <strong>Installieren…</strong>, und der ganze Bildschirm prüft live neu, ohne Neustart.",
    run: 'Aus der Palette ausführen: {command} &middot; <a href="/features/doctor">Mehr über Doctor</a>',
    alt: "Der Doctor-Bildschirm von Editora im Abschnitt Build-Werkzeuge: Maven, npm, Cargo, Go, Clojure CLI, Leiningen und jkit gefunden, fünf weitere nicht installiert",
  },
} satisfies Translation<"toolbelt">;
