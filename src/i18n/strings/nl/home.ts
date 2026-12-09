// Dutch strings for home; English source: src/i18n/strings/en/home.ts.
import type { Translation } from "../../ui";

export default {
  hero: {
    logoAlt: "Editora-logo",
    title: "De kracht van een IDE op de snelheid van een teksteditor",
    tagline:
      "Een toetsenbordgestuurde editor waarin elke actie een opdracht is, één toetscombinatie of één fuzzy zoekopdracht in het opdrachtpalet verwijderd. Kies je sneltoetsenschema (Emacs, VS&nbsp;Code, Sublime, IntelliJ, CUA) of stel je eigen toetsen in. Snel en rustig: geen accounts, geen telemetrie.",
    download: "Downloaden",
    seeIt: "Bekijk de editor",
    free: 'Gratis en open source voor macOS, Windows en Linux. <a href="#download">Andere platforms en pakketten</a>',
    mediaCaption: "Het opdrachtpalet, geanimeerd. Elke actie is doorzoekbaar en aan een andere toets te koppelen.",
  },
  badges: {
    license: "MIT-licentie",
    github: "Open source op GitHub",
    ci: "build",
    ciPassing: "build geslaagd",
    ciFailure: "build mislukt",
    ciOther: "build {status}",
  },
  seeIt: {
    heading: "Een kijkje in de editor",
    lead: "De echte editor, geen mockup: de code, de Projectkaart, Git, de HTTP-client en meer. Klik op een afbeelding om die op volledige grootte te zien.",
  },
  why: {
    heading: "Waarom Editora",
    lead: "Een editor waarin het toetsenbord voorop staat, voor wie zijn handen liever op de toetsen houdt. Gratis, open source en hetzelfde op macOS, Windows en Linux.",
    pillars: {
      keyboard: {
        title: "Toetsenbord eerst",
        body: "Elke actie is een opdracht die je aan een toets kunt koppelen of fuzzy kunt zoeken. Er zijn vijf aanpasbare sneltoetsenschema's: Emacs, VS&nbsp;Code, Sublime, IntelliJ en CUA. Macro's, meerdere cursors en een prefixargument zijn ingebouwd.",
      },
      ide: {
        title: "Een volledige IDE, zonder ballast",
        body: "{count} taalservers en stapsgewijs debuggen (elk start zodra de bijbehorende tool is geïnstalleerd), git &amp; GitHub, uitvoeren &amp; testen, alles in één app die ook bij enorme bestanden responsief blijft. Er is geen account of abonnement nodig en er wordt geen telemetrie verstuurd.",
      },
      previews: {
        title: "Voorbeelden van alles",
        body: "Markdown, Mermaid, CSV-rasters, diagrammen, PDF's en meer (in totaal 15+ formaten) worden live naast de bron weergegeven, zonder externe browser.",
      },
    },
    modes: {
      heading: "Eén editor, vier manieren om hem te gebruiken",
      lead: "Editora schaalt mee met de taak, in plaats van je een tool te laten kiezen. Dezelfde app gaat van een leeg vel om op te schrijven naar een volledige IDE en weer terug, zonder iets opnieuw te openen.",
    },
    cta: {
      button: "Editora downloaden",
      text: 'Gratis en open source, voor macOS, Windows en Linux. <a href="/compare">Bekijk hoe het zich verhoudt</a>.',
    },
    tools: {
      heading: "Gebruikt de tools die je al hebt",
      lead: "Editora levert geen eigen kopie van je toolchain mee. Het roept de CLI's aan die al op je computer staan, dus je krijgt jouw versies en jouw configuratie. Git, Mermaid, de diagramtools, Typst, taalservers en debuggers blijven uit beeld tot hun tool is gevonden.",
    },
  },
  latest: {
    heading: "Laatste nieuws",
    all: "Al het nieuws",
    beta: "Bèta",
  },
  whatsNew: {
    heading: "Wat is er nieuw",
    lead: 'Een paar van de meest recente wijzigingen. Bekijk <a href="/whats-new">alles wat is uitgebracht</a>.',
    separator: ": ",
    more: "Meer tonen &rarr;",
    items: {
      agent: {
        title: "De Editora Agent",
        detail:
          "Een ingebouwde codeeragent: hij leest code via de taalserver, voert tests uit en debugt ze, vraagt toestemming voordat hij iets uitvoert en stuurt je geheimen nooit naar het model.",
      },
      "agent-panel": {
        title: "Een volwaardig AI-agentpaneel",
        detail:
          "Stappen als kaarten, wijzigingen van de agent in de marge met Houden en Ongedaan maken, chats in hun eigen worktrees en een agentindeling die het venster aan de chat geeft.",
      },
      "spring-boot": {
        title: "Spring Boot",
        detail:
          "Nieuwe projecten en starters vanuit Initializr, uitvoer- en debugconfiguraties, een toolvenster Spring Boot, hulp bij configuratiebestanden en beans op de Projectkaart.",
      },
      "live-collab": {
        title: "Live Collab (bèta)",
        detail:
          "Bewerk samen één project, ieder in je eigen Editora, met de taalserver van de host voor iedereen. Geen account en geen server van ons.",
      },
      coverage: {
        title: "Codedekking",
        detail:
          "De LCOV-, Cobertura-, JaCoCo- of Go-rapporten van je tools in de marge, de statusbalk en de Projectkaart, en Tests uitvoeren met dekking.",
      },
      "gitlab-rebase-plugins": {
        title: "GitLab, rebase en plug-ins",
        detail:
          "GitLab (alfa) via glab, interactieve rebase, GitHub-meldingen en plug-ins (nu bèta) die talen toevoegen en bestanden decoreren.",
      },
    },
  },
  features: {
    heading: "Functies",
    all: "Alle {count} functies &rarr;",
    lead: 'Een paar hoogtepunten. De <a href="/features">functiepagina</a> toont ze allemaal, gegroepeerd naar wat je aan het doen bent.',
    areas: "Functiegebieden",
  },
  languages: {
    heading: "Werkt met jouw stack",
    lead: "Syntaxiskleuring voor tientallen talen, en aanvulling, ga-naar-definitie en diagnostiek van {count} taalservers. Live voorbeelden dekken de formaten die je het vaakst leest.",
  },
  keymaps: {
    heading: "Jouw sneltoetsen, jouw toetsen",
    lead: "Neem het spiergeheugen mee dat je al hebt. Kies een sneltoetsenschema en elke sneltoets volgt, of koppel een willekeurige opdracht aan de toets die je wilt.",
  },
  themes: {
    heading: "Maak het van jou",
    lead: "Wordt geleverd met 25+ editorthema's (en je kunt je eigen toevoegen). Probeer er hier een paar uit en de hele site kleurt mee.",
  },
  performance: {
    heading: "Gebouwd voor snelheid",
    lead: "Editora houdt de UI-thread vrij. Werk gebeurt incrementeel, buiten de UI-thread, en alleen op wat zichtbaar is.",
    stats: [
      {
        stat: "Buiten de UI-thread",
        body: "Tokeniseren, parsen en zoeken gebeuren op de achtergrond, dus de editor blokkeert nooit terwijl je typt.",
      },
      {
        stat: "Grote bestanden blijven soepel",
        body: "Bij 200.000 regels of 16 MB+ gaan syntaxiskleuring en de minimap uit; vanaf 50 MB opent een bestand alleen-lezen met een begrensde lading, zodat een log van meerdere GB het geheugen niet kan uitputten.",
      },
      {
        stat: "Alles incrementeel",
        body: "Bewerkingen tokeniseren alleen opnieuw vanaf de gewijzigde regel; overlays en de marge tekenen alleen de zichtbare regels opnieuw, samengevoegd tot één keer per frame.",
      },
      {
        stat: "Begrensd geheugen",
        body: "Een begrensde ongedaan-maakgeschiedenis en begrensd laden houden het geheugengebruik voorspelbaar, zelfs bij enorme bestanden.",
      },
    ],
  },
  download: {
    heading: "Downloaden",
    lead: "Bij elke release horen native installatieprogramma's voor macOS, Windows en Linux, plus uitvoerbare jars voor Windows en Linux (die hebben JDK&nbsp;25 nodig).",
    platforms: {
      macos: "DMG-installatieprogramma (x64 / arm64), of Homebrew op Apple Silicon",
      windows: "MSI-installatieprogramma (x64)",
      linux: "DEB / RPM / AppImage / tar.gz (x64), tar.gz (arm64), of apt op Debian en Ubuntu",
    },
    button: "Downloaden",
    buttonFor: "Downloaden voor {os}",
    buttonForVersion: "Downloaden voor {os} ({version})",
    toggle: "Downloads voor alle platforms tonen",
    assets: {
      macosArm: "macOS (Apple Silicon)",
      macosIntel: "macOS (Intel)",
      windowsArm: "Windows (ARM64)",
      windowsX64: "Windows (x64)",
      linuxArm: "Linux (ARM64)",
      linuxX64: "Linux (x64)",
    },
    allReleases: "Alle releases",
    sub: "Native installatieprogramma (met een meegeleverde Java-runtime, verder hoeft er niets geïnstalleerd te worden), of een uitvoerbare jar voor <code>java -jar</code> op JDK&nbsp;25.",
    packages:
      'Op een Mac met Apple Silicon kun je het ook met Homebrew installeren: <code>brew install --cask adriandeleon/tap/editora</code>. Voeg op Debian en Ubuntu de apt-repository van <a href="https://vitrina-project.dev">Vitrina</a> toe en voer <code>sudo apt install editora</code> uit; in beide gevallen blijft Editora vanzelf up-to-date.',
    installSteps:
      '<a href="{docs}">Installatiestappen voor elk pakket</a>: welk bestand je kiest, de tarball en AppImage, de apt-repository toevoegen en controleren of het werkt.',
    signing:
      'De macOS-app is door Apple ondertekend en genotariseerd, en de Linux-pakketten en jars (.deb, .rpm, AppImage, tar.gz, .jar) worden geleverd met OpenPGP-handtekeningen. Elk bestand staat in <code>checksums_sha256.txt</code> en heeft een build-provenance-attestatie (<a href="{docs}">een download controleren</a>). Het Windows-installatieprogramma is niet ondertekend: als SmartScreen verschijnt, kies dan <em>Meer informatie → Toch uitvoeren</em>.',
  },
  quickstart: {
    heading: "Bouwen &amp; uitvoeren vanuit de broncode",
    lead: "Vereist JDK&nbsp;25+. Er wordt een Maven-wrapper meegeleverd, dus een lokale Maven-installatie is niet nodig.",
    terminal: "terminal",
    builtNote:
      "Openlijk gebouwd met hulp van AI-codeertools. Elke wijziging komt binnen als een gereviewde, geteste commit op GitHub.",
  },
} satisfies Translation<"home">;
