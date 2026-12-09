// German strings for home; English source: src/i18n/strings/en/home.ts.
import type { Translation } from "../../ui";

export default {
  hero: {
    logoAlt: "Editora-Logo",
    title: "IDE-Leistung mit der Geschwindigkeit eines Texteditors",
    tagline:
      "Ein tastaturgesteuerter Editor, in dem jede Aktion ein Befehl ist: einen Tastendruck oder eine unscharfe Suche in der Befehlspalette entfernt. Wählen Sie Ihre Tastenbelegung (Emacs, VS&nbsp;Code, Sublime, IntelliJ, CUA) oder legen Sie eigene fest. Schnell und unaufdringlich: keine Konten, keine Telemetrie.",
    download: "Herunterladen",
    seeIt: "Den Editor ansehen",
    free: 'Kostenlos und Open Source für macOS, Windows und Linux. <a href="#download">Weitere Plattformen und Pakete</a>',
    mediaCaption: "Die Befehlspalette, animiert. Jede Aktion ist durchsuchbar und neu belegbar.",
  },
  badges: {
    license: "MIT-Lizenz",
    github: "Open Source auf GitHub",
    ci: "Build",
    ciPassing: "Build erfolgreich",
    ciFailure: "Build fehlgeschlagen",
    ciOther: "Build {status}",
  },
  seeIt: {
    heading: "Ein Blick auf den Editor",
    lead: "Der echte Editor, kein Mockup: der Code, die Projektkarte, Git, der HTTP-Client und mehr. Klicken Sie auf ein Bild, um es in voller Größe zu sehen.",
  },
  why: {
    heading: "Warum Editora",
    lead: "Ein Editor, bei dem die Tastatur an erster Stelle steht, für alle, die die Hände lieber auf den Tasten lassen. Kostenlos, Open Source und gleich unter macOS, Windows und Linux.",
    pillars: {
      keyboard: {
        title: "Tastatur zuerst",
        body: "Jede Aktion ist ein Befehl, den Sie belegen oder unscharf suchen können. Es gibt fünf anpassbare Tastenbelegungen: Emacs, VS&nbsp;Code, Sublime, IntelliJ und CUA. Makros, mehrere Cursor und ein Präfix-Argument sind eingebaut.",
      },
      ide: {
        title: "Eine vollständige IDE, ohne Ballast",
        body: "{count} Sprachserver und schrittweises Debugging (jeweils verfügbar, sobald das Werkzeug installiert ist), Git &amp; GitHub, Ausführen &amp; Testen, alles in einer App, die auch bei riesigen Dateien flüssig bleibt. Sie braucht kein Konto und kein Abo und sendet keine Telemetrie.",
      },
      previews: {
        title: "Vorschau für alles",
        body: "Markdown, Mermaid, CSV-Tabellen, Diagramme, PDFs und mehr (über 15 Formate insgesamt) werden live neben dem Quelltext gerendert, ohne externen Browser.",
      },
    },
    modes: {
      heading: "Ein Editor, vier Arten, ihn zu nutzen",
      lead: "Editora wächst mit der Aufgabe, statt Sie ein Werkzeug wählen zu lassen. Dieselbe App wird von der leeren Seite zum Schreiben zur vollständigen IDE und zurück, ohne dass Sie etwas neu öffnen.",
    },
    cta: {
      button: "Editora herunterladen",
      text: 'Kostenlos und Open Source, für macOS, Windows und Linux. <a href="/compare">So schneidet es im Vergleich ab</a>.',
    },
    tools: {
      heading: "Nutzt die Werkzeuge, die Sie schon haben",
      lead: "Editora bringt keine eigene Kopie Ihrer Toolchain mit. Es ruft die CLIs auf, die bereits auf Ihrem Rechner sind, sodass Sie Ihre Versionen und Ihre Konfiguration bekommen. Git, Mermaid, die Diagrammwerkzeuge, Typst, Sprachserver und Debugger bleiben unsichtbar, bis ihr Werkzeug gefunden ist.",
    },
  },
  latest: {
    heading: "Neueste Meldungen",
    all: "Alle Neuigkeiten",
    beta: "Beta",
  },
  whatsNew: {
    heading: "Was ist neu",
    lead: 'Einige der jüngsten Änderungen. Hier finden Sie <a href="/whats-new">alles, was erschienen ist</a>.',
    separator: ": ",
    more: "Mehr anzeigen &rarr;",
    items: {
      agent: {
        title: "Der Editora-Agent",
        detail:
          "Ein eingebauter Coding-Agent: Er liest Code über den Sprachserver, führt Tests aus und debuggt sie, fragt, bevor er etwas ausführt, und schickt Ihre Geheimnisse nie an das Modell.",
      },
      "agent-panel": {
        title: "Ein vollwertiges Panel für den KI-Agenten",
        detail:
          "Schritte als Karten, Änderungen des Agenten in der Randleiste mit Behalten und Rückgängig, Chats in eigenen Worktrees und ein Agenten-Layout, das dem Chat das Fenster überlässt.",
      },
      "spring-boot": {
        title: "Spring Boot",
        detail:
          "Neue Projekte und Starter aus Initializr, Ausführungs- und Debug-Konfigurationen, ein Werkzeugfenster Spring Boot, Hilfe für Konfigurationsdateien und Beans auf der Projektkarte.",
      },
      "live-collab": {
        title: "Live Collab (Beta)",
        detail:
          "Bearbeiten Sie ein Projekt gemeinsam, jeder in seinem eigenen Editora, mit dem Sprachserver des Gastgebers für alle. Kein Konto und kein Server von uns.",
      },
      coverage: {
        title: "Code-Abdeckung",
        detail:
          "LCOV-, Cobertura-, JaCoCo- oder Go-Berichte Ihrer Werkzeuge in der Randleiste, in der Statusleiste und auf der Projektkarte, dazu Tests mit Abdeckung ausführen.",
      },
      "gitlab-rebase-plugins": {
        title: "GitLab, Rebase und Plug-ins",
        detail:
          "GitLab (Alpha) über glab, interaktives Rebase, GitHub-Benachrichtigungen und Plug-ins (jetzt Beta), die Sprachen mitbringen und Dateien kennzeichnen.",
      },
    },
  },
  features: {
    heading: "Funktionen",
    all: "Alle {count} Funktionen &rarr;",
    lead: 'Eine Auswahl. Die <a href="/features">Funktionsseite</a> zeigt alle, gruppiert nach dem, was Sie gerade tun.',
    areas: "Funktionsbereiche",
  },
  languages: {
    heading: "Passt zu Ihrem Stack",
    lead: "Syntaxhervorhebung für Dutzende Sprachen sowie Vervollständigung, Gehe zur Definition und Diagnosen von {count} Sprachservern. Live-Vorschauen decken die Formate ab, die Sie am häufigsten lesen.",
  },
  keymaps: {
    heading: "Ihre Tastenbelegung, Ihre Tasten",
    lead: "Nutzen Sie das Muskelgedächtnis, das Sie schon haben. Wählen Sie eine Tastenbelegung, und jedes Kürzel folgt ihr, oder belegen Sie jeden Befehl nach Belieben neu.",
  },
  themes: {
    heading: "Machen Sie es zu Ihrem",
    lead: "Mit über 25 Editor-Designs (und Sie können eigene hinzufügen). Probieren Sie hier ein paar aus, und die ganze Website färbt sich passend um.",
  },
  performance: {
    heading: "Auf Geschwindigkeit gebaut",
    lead: "Editora hält den UI-Thread frei. Die Arbeit geschieht inkrementell, abseits des UI-Threads und nur für das Sichtbare.",
    stats: [
      {
        stat: "Abseits des UI-Threads",
        body: "Tokenisierung, Parsing und Suche laufen im Hintergrund, sodass der Editor beim Tippen nie blockiert.",
      },
      {
        stat: "Große Dateien bleiben flüssig",
        body: "Ab 200.000 Zeilen oder 16 MB werden Hervorhebung und Minimap abgeschaltet; ab 50 MB öffnet sich eine Datei schreibgeschützt mit begrenztem Laden, sodass ein Log von mehreren GB den Speicher nicht erschöpfen kann.",
      },
      {
        stat: "Alles inkrementell",
        body: "Änderungen tokenisieren erst ab der geänderten Zeile neu; Overlays und Randleiste zeichnen nur die sichtbaren Zeilen neu, zusammengefasst zu einem Durchgang pro Frame.",
      },
      {
        stat: "Begrenzter Speicher",
        body: "Ein begrenzter Rückgängig-Verlauf und begrenztes Laden halten den Speicherbedarf vorhersehbar, selbst bei riesigen Dateien.",
      },
    ],
  },
  download: {
    heading: "Herunterladen",
    lead: "Native Installer für macOS, Windows und Linux hängen an jedem Release, dazu ausführbare JARs für Windows und Linux (sie benötigen JDK&nbsp;25).",
    platforms: {
      macos: "DMG-Installer (x64 / arm64) oder Homebrew auf Apple Silicon",
      windows: "MSI-Installer (x64)",
      linux: "DEB / RPM / AppImage / tar.gz (x64), tar.gz (arm64) oder apt unter Debian und Ubuntu",
    },
    button: "Herunterladen",
    buttonFor: "Für {os} herunterladen",
    buttonForVersion: "Für {os} herunterladen ({version})",
    toggle: "Downloads für alle Plattformen anzeigen",
    assets: {
      macosArm: "macOS (Apple Silicon)",
      macosIntel: "macOS (Intel)",
      windowsArm: "Windows (ARM64)",
      windowsX64: "Windows (x64)",
      linuxArm: "Linux (ARM64)",
      linuxX64: "Linux (x64)",
    },
    allReleases: "Alle Releases",
    sub: "Nativer Installer (bringt eine Java-Laufzeit mit, sonst ist nichts zu installieren) oder ein ausführbares JAR für <code>java -jar</code> mit JDK&nbsp;25.",
    packages:
      'Auf einem Mac mit Apple Silicon können Sie es auch mit Homebrew installieren: <code>brew install --cask adriandeleon/tap/editora</code>. Unter Debian und Ubuntu fügen Sie das apt-Repository von <a href="https://vitrina-project.dev">Vitrina</a> hinzu und führen <code>sudo apt install editora</code> aus; beide halten Editora für Sie aktuell.',
    installSteps:
      '<a href="{docs}">Installationsschritte für jedes Paket</a>: welche Datei Sie wählen, Tarball und AppImage, das apt-Repository hinzufügen und prüfen, ob es läuft.',
    signing:
      'Die macOS-App ist von Apple signiert und notarisiert, und die Linux-Pakete und JARs (.deb, .rpm, AppImage, tar.gz, .jar) kommen mit OpenPGP-Signaturen. Jede Datei ist in <code>checksums_sha256.txt</code> aufgeführt und hat eine Build-Provenienz-Attestierung (<a href="{docs}">einen Download prüfen</a>). Der Windows-Installer ist nicht signiert: Wenn SmartScreen erscheint, wählen Sie <em>Weitere Informationen → Trotzdem ausführen</em>.',
  },
  quickstart: {
    heading: "Aus dem Quelltext bauen &amp; ausführen",
    lead: "Benötigt JDK&nbsp;25+. Ein Maven-Wrapper ist enthalten, eine lokale Maven-Installation ist also nicht nötig.",
    terminal: "Terminal",
    builtNote:
      "Offen entwickelt, mit Hilfe von KI-Coding-Werkzeugen. Jede Änderung landet als geprüfter, getesteter Commit auf GitHub.",
  },
} satisfies Translation<"home">;
