// Dutch strings for compare; English source: src/i18n/strings/en/compare.ts.
import type { Translation } from "../../ui";

export default {
  title: "Hoe Editora zich verhoudt — Editora",
  description:
    "Hoe Editora zich verhoudt tot VS Code, IntelliJ IDEA en Emacs, met opstartmetingen die we zelf hebben gedaan en de methode erachter.",
  heading: "Hoe Editora zich verhoudt",
  lead: "Editora probeert niet elke editor voor iedereen te vervangen. Deze pagina laat zien waar het verschilt, waar niet, en wat we hebben gemeten.",

  startup: {
    heading: "Opstarten, gemeten",
    intro:
      "Deze metingen zijn gedaan in {month} op Editora&nbsp;{version}.{rerun} Beide tabellen geven de mediaan van getimede runs op de ene computer hieronder, waarbij elke editor tussen de runs volledig werd afgesloten en op dezelfde manier werd gestart. De klok start bij het opstarten en stopt zodra een venster van die editor de naam van het bestand of project in de titel draagt.",
    rerun: "Ze zijn nog niet opnieuw gedaan op Editora&nbsp;{version}.",
    others:
      "Sublime Text en Zed zijn ook snelle editors; ze deden niet mee aan deze benchmark, dus deze cijfers zeggen niets over hen.",
    machine: {
      Model: "Model",
      Chip: "Chip",
      Memory: "Geheugen",
      Storage: "Opslag",
      OS: "Besturingssysteem",
      Displays: "Beeldschermen",
      Power: "Voeding",
    },
    oneMachine:
      "Eén computer is juist de bedoeling — elk cijfer hier is vergelijkbaar met elk ander cijfer hier, en met niets anders. Een andere Mac, een andere macOS-versie, een laptop op de accu of een die een extern beeldscherm aanstuurt, geven allemaal andere getallen.",
    replaced:
      "Ze vervangen een reeks metingen uit juli&nbsp;2026 met een veel grovere opzet, en de twee reeksen zijn niet vergelijkbaar.",
  },

  table: {
    editor: "Editor",
    median: "Mediaan",
    range: "Bereik",
    span: "{lo} tot {hi}",
    seconds: "{n} s",
  },

  file: {
    heading: "Eén bestand openen",
    note: "Vijf runs per editor, waarbij een Markdown-bestand van 710 regels werd geopend zonder geladen project. Editora is VS Code {lead}&nbsp;ms voor, en de twee spreidingen overlappen niet, dus de volgorde is echt — maar het is een zestiende van een seconde, en dat merkt niemand. Wat dit niet laat zien, is het moment waarop de tekst van het bestand verschijnt: volgens Editora's eigen instrumentatie verschijnt het venster na {window}&nbsp;ms en het eerste getekende frame na {paint}&nbsp;ms bij dit testbestand, en VS Code en IntelliJ hebben een eigen tussenpoos die we van buitenaf niet kunnen zien.",
  },

  project: {
    heading: "Een projectmap openen",
    note: "Drie runs per editor, waarbij een broncoderepository van 117&nbsp;MB met 3.680 bestanden werd geopend (een schone kloon van die van Editora zelf). Beschouw het cijfer van IntelliJ als het ruwste van de zes: de drie runs kwamen uit op {hi}, {median} en {lo}, een spreiding die veel groter is dan de mediaan precies is. De weggegooide opwarmruns illustreren het nog beter — die van {warmupEditor} duurde {warmup}, tegenover de {settled} waarop hij daarna uitkwam, dus het voor het eerst koud openen van een project is een andere meting dan al deze.",
  },

  method: {
    heading: "Hoe de meting werkt",
    watcher:
      "Elke editor wordt afgesloten, de computer krijgt even rust, en dan wordt het programmabestand van de app gestart met het bestand of de map als argument. Een watcher vraagt de vensterserver elke 5&nbsp;ms uit tot die editor een zichtbaar venster heeft waarvan de titel het bestand of project noemt, en dat moment wordt vastgelegd. Een weggegooide opwarmrun gaat aan de getimede runs vooraf, zodat elke editor wordt gemeten met een warme paginacache.",
    anyWindow:
      "Wachten op <em>een willekeurig</em> venster zou makkelijker zijn, maar geeft het verkeerde antwoord. IntelliJ toont een opstartscherm en daarna een welkomstvenster met alleen de titel <code>IntelliJ IDEA</code>, ruim voordat de editor bestaat, en het timen van een van beide zou IntelliJ seconden te snel hebben laten lijken. Matchen op de venstertitel is de enige definitie die hetzelfde betekent voor een Electron-app, een JetBrains-IDE en een JavaFX-app.",
    flags:
      "Elke editor heeft één vlag nodig om alleen te openen wat getest wordt en verder niets te herstellen: Editora krijgt <code>--no-session --new-instance</code>, en bij de projectrun ook <code>--project</code>, omdat bij een kaal mapargument de titel gewoon <code>Editora</code> blijft, zonder projectnaam om op te matchen. VS Code krijgt <code>-n --disable-workspace-trust</code>. IntelliJ kent zo'n vlag niet, dus de projectmap werd vooraf aan de vertrouwde paden toegevoegd, in plaats van een vertrouwensdialoog de run te laten blokkeren.",
    limits:
      "Een venster dat verschijnt is niet hetzelfde als een bestand dat erin leesbaar is, en dit meet het eerste. Voor Editora is het verschil ongeveer {gap}&nbsp;ms; voor de andere twee is het van buitenaf niet te meten, dus de cijfers zijn voor alle drie een vroege grens en geen eerlijke vergelijking van wanneer je kunt beginnen met lezen. Het is ook geen koude start, geen meting van wanneer het indexeren klaar is en geen uitspraak over jouw hardware: het zijn herstarts op één computer, en alle drie de editors werken op de achtergrond door nadat hun venster is verschenen.",
  },

  strengths: {
    heading: "Waar elk sterk in is",
    rows: {
      keybindings: {
        what: "Sneltoetsen",
        editora:
          "Vijf volledige sneltoetsenschema's (Emacs, CUA, Sublime, VS Code, IntelliJ), elke opdracht opnieuw te koppelen, en een ingebouwde Vim-modus (alfa) bovenop elk daarvan",
        others:
          "VS Code en IntelliJ kunnen elk het sneltoetsenschema van de ander of Vim-emulatie installeren als extensie of plug-in; Emacs is volledig een verhaal apart, met Evil voor Vim-toetsen",
      },
      commands: {
        what: "Een opdracht bereiken",
        editora:
          "Alles is een geregistreerde opdracht met een id, bereikbaar via een toetscombinatie of fuzzy zoeken met M-x. Geen verborgen acties",
        others:
          "M-x van Emacs is waar het idee vandaan komt. Het Command Palette van VS Code en Find Action van IntelliJ komen er in de geest dicht bij",
      },
      modes: {
        what: "Bereik van de interface",
        editora:
          "Vier modi in één app, van Zen (kale tekst) tot een volledige IDE, elk één paletopdracht verwijderd (Zen en Expert hebben ook een toetscombinatie in het Emacs-sneltoetsenschema)",
        others:
          "VS Code heeft een Zen-modus, IntelliJ heeft Zen- en Distraction-free-modi, en Emacs kan worden ingesteld tot op de kale tekst",
      },
      languages: {
        what: "Taalondersteuning",
        editora: "{count} taalservers, gevonden in je PATH of door Editora geïnstalleerd vanuit Instellingen",
        others:
          "De extensiemarktplaats van VS Code is veel groter. De Java- en Kotlin-tooling van IntelliJ gaat dieper dan alles hier",
      },
      debugging: {
        what: "Debuggen",
        editora:
          "Stapsgewijs debuggen voor Java, Python, JavaScript en TypeScript, Go, Rust, C en C++, C#, Ruby, PHP en meer, via het Debug Adapter Protocol. Groovy, Kotlin en Clojure draaien op Editora's eigen JVM-debugger, en de meeste andere adapters installeer je vanuit Instellingen → Debugging",
        others:
          "VS Code debugt de meeste talen via extensies. IntelliJ IDEA debugt Java en Kotlin standaard, en de betaalde Ultimate-editie en plug-ins gaan verder. Emacs gebruikt dap-mode of dape",
      },
      account: {
        what: "Account en telemetrie",
        editora: "Geen. Niet inloggen, geen gebruiksrapportage, geen abonnement",
        others:
          "VS Code verzamelt standaard telemetrie (dat kan worden uitgezet). De kern van IntelliJ IDEA is gratis, en de Ultimate-functies vereisen een betaald abonnement",
      },
      extensibility: {
        what: "Uitbreidbaarheid",
        editora: "Een plug-in-API en een ondertekende registry, in vergelijking klein",
        others: "Tienduizenden extensies voor VS Code, een volwassen plug-inmarkt voor IntelliJ",
      },
    },
  },

  wrongChoice: {
    heading: "Wanneer Editora waarschijnlijk de verkeerde keuze is",
    extension:
      "Je wilt een specifieke extensie. De plug-inregistry van Editora is klein, en VS Code heeft vrijwel zeker wat je zoekt.",
    refactoring:
      "Je doet veel refactoring in Java of Kotlin. De statische analyse en refactoringtools van IntelliJ gaan veel verder dan wat een taalserver aanbiedt.",
    emacs:
      "Je hebt al een goed afgestelde Emacs-configuratie. Editora leent het bewerkingsmodel, niet de uitbreidbaarheid; niets hier vervangt Elisp.",
  },

  fits: {
    heading: "Wanneer het past",
    text: "Je houdt je handen op de toetsen en wilt dat elke actie een opdracht is die je kunt vinden of opnieuw kunt koppelen. Je wilt taalservers, een debugger, git en live voorbeelden zonder account of abonnement. En je wilt een editor die een leeg vel kan zijn om op te schrijven, en tien seconden later een volledige IDE voor hetzelfde project.",
    links: '<a href="/#download">Editora downloaden</a> of <a href="{repo}">de broncode lezen</a>.',
  },
} satisfies Translation<"compare">;
