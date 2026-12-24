// German strings for compare; English source: src/i18n/strings/en/compare.ts.
import type { Translation } from "../../ui";

export default {
  title: "Editora im Vergleich — Editora",
  description:
    "Wie Editora im Vergleich zu VS Code, IntelliJ IDEA und Emacs abschneidet, mit selbst durchgeführten Startzeit-Messungen und der Methode dahinter.",
  heading: "Editora im Vergleich",
  lead: "Editora will nicht jeden Editor für jeden Menschen ersetzen. Diese Seite zeigt, wo es sich unterscheidet, wo nicht und was wir gemessen haben.",

  startup: {
    heading: "Startzeit, gemessen",
    intro:
      "Diese Messungen wurden im {month} mit Editora&nbsp;{version} durchgeführt.{rerun} Beide Tabellen zeigen den Median gemessener Durchläufe auf dem einen Rechner unten; jeder Editor wurde zwischen den Durchläufen vollständig beendet und auf dieselbe Weise gestartet. Die Uhr startet beim Aufruf und stoppt, sobald ein Fenster dieses Editors den Namen der Datei oder des Projekts im Titel trägt.",
    rerun: "Mit Editora&nbsp;{version} wurden sie noch nicht wiederholt.",
    others:
      "Sublime Text und Zed sind ebenfalls schnelle Editoren; sie waren nicht Teil dieses Benchmarks, daher sagen diese Zahlen nichts über sie aus.",
    machine: {
      Model: "Modell",
      Chip: "Chip",
      Memory: "Arbeitsspeicher",
      Storage: "Speicher",
      OS: "Betriebssystem",
      Displays: "Displays",
      Power: "Stromversorgung",
    },
    oneMachine:
      "Ein einziger Rechner ist der Sinn der Sache — jede Zahl hier ist mit jeder anderen Zahl hier vergleichbar und mit nichts sonst. Ein anderer Mac, ein anderes macOS, ein Laptop im Akkubetrieb oder einer an einem externen Display liefern andere Werte.",
    replaced:
      "Sie ersetzen eine Messreihe vom Juli&nbsp;2026 mit einem deutlich gröberen Messaufbau; die beiden Reihen sind nicht vergleichbar.",
  },

  table: {
    editor: "Editor",
    median: "Median",
    range: "Spanne",
    span: "{lo} bis {hi}",
    seconds: "{n}s",
  },

  file: {
    heading: "Eine einzelne Datei öffnen",
    note: "Je fünf Durchläufe, geöffnet wurde eine Markdown-Datei mit 710 Zeilen ohne geladenes Projekt. Editora liegt {lead}&nbsp;ms vor VS Code, und die beiden Spannen überschneiden sich nicht, die Reihenfolge ist also echt — aber es ist eine Sechzehntelsekunde, die niemand spürt. Nicht gezeigt wird, wann der Text der Datei erscheint: Laut Editoras eigener Instrumentierung erscheint sein Fenster bei {window}&nbsp;ms und sein erstes gezeichnetes Bild bei {paint}&nbsp;ms für diese Testdatei, und VS Code und IntelliJ haben eine eigene Lücke, die wir von außen nicht sehen können.",
  },

  project: {
    heading: "Einen Projektordner öffnen",
    note: "Je drei Durchläufe, geöffnet wurde ein Quell-Repository von 117&nbsp;MB mit 3.680 Dateien (ein frischer Klon von Editora selbst). Nehmen Sie den Wert von IntelliJ als den gröbsten der sechs: Seine drei Durchläufe lagen bei {hi}, {median} und {lo}, eine Streuung, die viel größer ist als die Genauigkeit seines Medians. Die verworfenen Aufwärmläufe zeigen es noch deutlicher — der von {warmupEditor} lag bei {warmup} gegenüber den {settled}, auf die er sich dann einpendelte; das erste kalte Öffnen eines Projekts ist also eine andere Messung als jede dieser.",
  },

  method: {
    heading: "So funktioniert die Messung",
    watcher:
      "Jeder Editor wird beendet, der Rechner kommt zur Ruhe, dann wird das Programm der App mit der Datei oder dem Ordner als Argument gestartet. Ein Beobachter fragt den Window-Server alle 5&nbsp;ms ab, bis dieser Editor ein sichtbares Fenster besitzt, dessen Titel die Datei oder das Projekt nennt, und dieser Moment wird festgehalten. Vor den gemessenen Durchläufen läuft ein verworfener Aufwärmlauf, sodass jeder Editor mit warmem Seiten-Cache gemessen wird.",
    anyWindow:
      "Auf <em>irgendein</em> Fenster zu warten wäre einfacher, gäbe aber die falsche Antwort. IntelliJ zeigt ein Splash-Fenster und dann ein Willkommensfenster mit dem Titel <code>IntelliJ IDEA</code>, lange bevor sein Editor existiert, und beide zu messen hätte es um Sekunden zu gut dastehen lassen. Der Abgleich über den Fenstertitel ist die einzige Definition, die bei einer Electron-App, einer JetBrains-IDE und einer JavaFX-App dasselbe bedeutet.",
    flags:
      "Jeder Editor braucht eine Option, damit er nur das Getestete öffnet und nichts anderes wiederherstellt: Editora bekommt <code>--no-session --new-instance</code> und beim Projektlauf zusätzlich <code>--project</code>, weil ein bloßes Ordner-Argument den Titel bei <code>Editora</code> belässt, ohne Projektnamen zum Abgleichen. VS Code bekommt <code>-n --disable-workspace-trust</code>. IntelliJ kennt keine solche Option, daher wurde der Projektordner vorab zu seinen vertrauenswürdigen Pfaden hinzugefügt, statt einen Vertrauensdialog den Lauf blockieren zu lassen.",
    limits:
      "Dass ein Fenster erscheint, heißt nicht, dass die Datei darin lesbar ist, und gemessen wird Ersteres. Bei Editora beträgt der Unterschied etwa {gap}&nbsp;ms; bei den anderen beiden lässt er sich von außen nicht messen, die Zahlen sind also für alle drei eine frühe Schranke und kein direkter Vergleich, ab wann Sie lesen können. Sie sind auch kein Kaltstart, kein Maß dafür, wann die Indizierung fertig ist, und keine Aussage über Ihre Hardware: Es sind Neustarts auf einem Rechner, und alle drei Editoren arbeiten im Hintergrund weiter, nachdem ihr Fenster erschienen ist.",
  },

  strengths: {
    heading: "Wo jeder seine Stärken hat",
    rows: {
      keybindings: {
        what: "Tastenkürzel",
        editora:
          "Fünf vollständige Tastenbelegungen (Emacs, CUA, Sublime, VS Code, IntelliJ), jeder Befehl neu belegbar, und ein eingebauter Vim-Modus (Alpha) über jeder davon",
        others:
          "VS Code und IntelliJ können jeweils die Tastenbelegung des anderen oder eine Vim-Emulation als Erweiterung bzw. Plug-in installieren; Emacs ist ganz eigen, mit Evil für Vim-Tasten",
      },
      commands: {
        what: "Einen Befehl erreichen",
        editora:
          "Alles ist ein registrierter Befehl mit ID, erreichbar per Tastenkürzel oder unscharfer M-x-Suche. Keine versteckten Aktionen",
        others:
          "Von M-x in Emacs stammt die Idee. Die Command Palette von VS Code und Find Action von IntelliJ sind im Geiste ähnlich",
      },
      modes: {
        what: "Umfang der Oberfläche",
        editora:
          "Vier Modi in einer App, von Zen (reiner Text) bis zur vollständigen IDE, jeder einen Palettenbefehl entfernt (Zen und Experte haben in der Emacs-Tastenbelegung auch ein Tastenkürzel)",
        others:
          "VS Code hat einen Zen-Modus, IntelliJ hat Zen- und ablenkungsfreie Modi, und Emacs lässt sich bis auf reinen Text herunterkonfigurieren",
      },
      languages: {
        what: "Sprachunterstützung",
        editora: "{count} Sprachserver, in Ihrem PATH gefunden oder von Editora über die Einstellungen installiert",
        others:
          "Der Erweiterungs-Marktplatz von VS Code ist weit größer. Die Java- und Kotlin-Werkzeuge von IntelliJ gehen tiefer als alles hier",
      },
      debugging: {
        what: "Debugging",
        editora:
          "Schrittweises Debugging für Java, Python, JavaScript und TypeScript, Go, Rust, C und C++, C#, Ruby, PHP und mehr über das Debug Adapter Protocol. Groovy, Kotlin und Clojure laufen auf Editoras eigenem JVM-Debugger, und die meisten anderen Adapter lassen sich unter Einstellungen → Debuggen installieren",
        others:
          "VS Code debuggt die meisten Sprachen über Erweiterungen. IntelliJ IDEA debuggt Java und Kotlin von Haus aus, und seine kostenpflichtige Ultimate-Edition und Plug-ins reichen weiter. Emacs nutzt dap-mode oder dape",
      },
      account: {
        what: "Konto und Telemetrie",
        editora: "Nichts davon. Keine Anmeldung, keine Nutzungsdaten, kein Abo",
        others:
          "VS Code sammelt standardmäßig Telemetrie (abschaltbar). Der Kern von IntelliJ IDEA ist kostenlos, seine Ultimate-Funktionen erfordern ein kostenpflichtiges Abo",
      },
      extensibility: {
        what: "Erweiterbarkeit",
        editora: "Eine Plug-in-API und eine signierte Registry, im Vergleich klein",
        others: "Zehntausende Erweiterungen für VS Code, ein ausgereifter Plug-in-Markt für IntelliJ",
      },
    },
  },

  wrongChoice: {
    heading: "Wann Editora wahrscheinlich die falsche Wahl ist",
    extension:
      "Sie brauchen eine bestimmte Erweiterung. Die Plug-in-Registry von Editora ist klein, und VS Code hat mit ziemlicher Sicherheit, was Sie suchen.",
    refactoring:
      "Sie refaktorieren viel Java oder Kotlin. Die statische Analyse und die Refactoring-Werkzeuge von IntelliJ gehen weit über das hinaus, was ein Sprachserver bietet.",
    emacs:
      "Sie haben bereits eine ausgefeilte Emacs-Konfiguration. Editora übernimmt das Bearbeitungsmodell, nicht die Erweiterbarkeit; nichts hier ersetzt Elisp.",
  },

  fits: {
    heading: "Wann es passt",
    text: "Sie lassen die Hände auf den Tasten und wollen, dass jede Aktion ein Befehl ist, den Sie finden oder neu belegen können. Sie wollen Sprachserver, einen Debugger, Git und Live-Vorschauen ohne Konto und ohne Abo. Und Sie wollen einen Editor, der eine leere Seite zum Schreiben sein kann und zehn Sekunden später eine vollständige IDE für dasselbe Projekt.",
    links: '<a href="/#download">Editora herunterladen</a> oder <a href="{repo}">den Quelltext lesen</a>.',
  },
} satisfies Translation<"compare">;
