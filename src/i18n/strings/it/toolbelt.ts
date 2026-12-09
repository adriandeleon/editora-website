// Italian strings for toolbelt; English source: src/i18n/strings/en/toolbelt.ts.
import type { Translation } from "../../ui";

export default {
  tools: {
    git: "Controllo di versione, blame, diff",
    gh: "Pull request, issue, esecuzioni CI",
    ripgrep: "Trova nei file più veloce",
    languageServers: "{count} language server",
    languageServersNote: "Completamento, diagnostica",
    debugAdapters: "Adattatori di debug",
    debugAdaptersNote: "Java, Python, JS/TS, Go, Rust, C/C++, C# e altri",
    mmdc: "Diagrammi Mermaid",
    diagrams: "Graphviz e PlantUML",
    typst: "Documenti Typst",
    builds: "Build, test, task",
  },
  reasons: {
    versions: {
      title: "Le tue versioni, la tua configurazione",
      body: "Il git che hai già configurato, il language server fissato dal tuo progetto, il wrapper di build incluso nel repository. Nessuna seconda copia che invecchia.",
    },
    inTheWay: {
      title: "Niente di inutilizzabile tra i piedi",
      body: "Git, Mermaid, gli strumenti per i diagrammi e Typst restano nascosti finché il loro strumento non viene rilevato, così l’interfaccia mostra solo ciò che funziona sulla tua macchina. Language server e debugger partono una volta installati, e un banner propone quelli mancanti.",
    },
    smaller: {
      title: "Un’app più leggera",
      body: "Nessuna toolchain inclusa che gonfi il download o diventi obsoleta, e niente di più di cui fidarsi. Gli strumenti sono quelli che hai già installato.",
    },
  },
  doctor: {
    heading: "Doctor",
    health:
      "Poiché gli strumenti vivono fuori dall’app, Editora include una schermata di diagnostica che mostra esattamente cosa ha trovato. Ogni integrazione è elencata con la sua versione e il percorso risolto, con avvisi per ciò che è configurato a metà (un <code>gh</code> senza accesso, un JDK troppo vecchio per eseguire un file) e una riga rossa per ciò che manca.",
    install:
      "Gli strumenti mancanti che Editora sa scaricare hanno un pulsante <strong>Installa…</strong> proprio lì, e l’intera schermata si ricontrolla dal vivo, senza riavviare.",
    run: 'Eseguila dalla palette: {command} &middot; <a href="/features/doctor">Altro su Doctor</a>',
    alt: "La schermata Doctor di Editora alla sezione Strumenti di build: Maven, npm, Cargo, Go, Clojure CLI, Leiningen e jkit trovati, altri cinque non installati",
  },
} satisfies Translation<"toolbelt">;
