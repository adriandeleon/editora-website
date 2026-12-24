// Italian strings for home; English source: src/i18n/strings/en/home.ts.
import type { Translation } from "../../ui";

export default {
  hero: {
    logoAlt: "Logo di Editora",
    title: "La potenza di un IDE alla velocità di un editor di testo",
    tagline:
      "Un editor guidato dalla tastiera in cui ogni azione è un comando, raggiungibile con una combinazione di tasti o con una ricerca approssimata nella palette dei comandi. Scegli la tua mappatura (Emacs, VS&nbsp;Code, Sublime, IntelliJ, CUA) o crea la tua. Veloce e discreto: niente account, niente telemetria.",
    download: "Scarica",
    seeIt: "Guarda l’editor",
    free: 'Gratuito e open source per macOS, Windows e Linux. <a href="#download">Altre piattaforme e pacchetti</a>',
    mediaCaption: "La palette dei comandi, animata. Ogni azione si può cercare e riassegnare.",
  },
  badges: {
    license: "Licenza MIT",
    github: "Open source su GitHub",
    ci: "build",
    ciPassing: "build riuscita",
    ciFailure: "build fallita",
    ciOther: "build {status}",
  },
  seeIt: {
    heading: "Uno sguardo all’editor",
    lead: "L’editor vero, non un mockup: il codice, la Mappa del progetto, Git, il client HTTP e altro. Fai clic su un’immagine per vederla a grandezza intera.",
  },
  why: {
    heading: "Perché Editora",
    lead: "Un editor pensato per la tastiera, per chi preferisce tenere le mani sui tasti. Gratuito, open source e identico su macOS, Windows e Linux.",
    pillars: {
      keyboard: {
        title: "Prima di tutto la tastiera",
        body: "Ogni azione è un comando che puoi associare a un tasto o cercare in modo approssimato. Ci sono cinque mappature riassegnabili: Emacs, VS&nbsp;Code, Sublime, IntelliJ e CUA. Macro, cursori multipli e argomento prefisso sono integrati.",
      },
      ide: {
        title: "Un IDE completo, senza zavorra",
        body: "{count} language server e debug passo passo (ognuno parte una volta installato il suo strumento), git &amp; GitHub, esecuzione &amp; test, tutto in un’unica app che resta reattiva anche su file enormi. Non serve un account né un abbonamento, e non invia telemetria.",
      },
      previews: {
        title: "Anteprima di tutto",
        body: "Markdown, Mermaid, griglie CSV, diagrammi, PDF e altro (oltre 15 formati in tutto) vengono resi dal vivo accanto al sorgente, senza un browser esterno.",
      },
    },
    modes: {
      heading: "Un editor, quattro modi di usarlo",
      lead: "Editora si adatta al compito invece di costringerti a scegliere uno strumento. La stessa app passa da una pagina bianca per scrivere a un IDE completo e ritorno, senza riaprire nulla.",
    },
    cta: {
      button: "Scarica Editora",
      text: 'Gratuito e open source, per macOS, Windows e Linux. <a href="/compare">Guarda il confronto con gli altri editor</a>.',
    },
    tools: {
      heading: "Usa gli strumenti che hai già",
      lead: "Editora non include una sua copia della tua toolchain. Richiama le CLI già presenti sulla tua macchina, così usi le tue versioni e la tua configurazione. Git, Mermaid, gli strumenti per i diagrammi, Typst, i language server e i debugger restano nascosti finché il loro strumento non viene trovato.",
    },
  },
  latest: {
    heading: "Ultime notizie",
    all: "Tutte le notizie",
    beta: "Beta",
  },
  whatsNew: {
    heading: "Novità",
    lead: 'Alcune delle modifiche più recenti. Vedi <a href="/whats-new">tutto ciò che è uscito</a>.',
    separator: ": ",
    more: "Mostra altro &rarr;",
    items: {
      "ade-window": {
        title: "L’ADE (alfa)",
        detail:
          "Una seconda finestra costruita intorno alle sessioni degli agenti: più sessioni insieme, ognuna nel proprio worktree Git, con piano, diff, terminale e test accanto alla trascrizione.",
      },
      "ade-control": {
        title: "Il lavoro degli agenti, da verificare e annullare",
        detail:
          "Ogni turno dice se l’agente ha controllato le sue modifiche, un secondo agente può rivederle, e Riavvolgi ripristina anche i file modificati da un comando della shell.",
      },
      "agents-refactor-debug": {
        title: "Gli agenti fanno refactoring e debug",
        detail:
          "Tramite il server MCP gli agenti rinominano, correggono e formattano con il server di linguaggio, ed eseguono un test fallito nel debugger.",
      },
      "activity": {
        title: "Attività",
        detail:
          "Una scheda mostra quanto costano in CPU e memoria Editora e ogni programma che ha avviato, e permette di fermarli o riavviarli.",
      },
      "ru-zh-hi": {
        title: "Russo, cinese e hindi",
        detail:
          "L’interfaccia è ora in undici lingue. Le nuove traduzioni sono automatiche e attendono la revisione di madrelingua.",
      },
      "java-memory": {
        title: "Progetti Java più leggeri",
        detail:
          "I progetti Java condividono un solo indice delle librerie: ogni progetto o worktree in più aggiunge circa 18 MB invece di 153 MB.",
      },
    },
  },
  features: {
    heading: "Funzionalità",
    all: "Tutte le {count} funzionalità &rarr;",
    lead: 'Alcuni punti salienti. La <a href="/features">pagina delle funzionalità</a> le ha tutte, raggruppate in base a cosa stai facendo.',
    areas: "Aree delle funzionalità",
  },
  languages: {
    heading: "Funziona con i tuoi strumenti",
    lead: "Evidenziazione della sintassi per decine di linguaggi, e completamento, vai alla definizione e diagnostica da {count} language server. Le anteprime dal vivo coprono i formati che leggi più spesso.",
  },
  keymaps: {
    heading: "La tua mappatura, i tuoi tasti",
    lead: "Porta con te la memoria muscolare che hai già. Scegli una mappatura e tutte le scorciatoie la seguono, oppure riassegna qualsiasi comando a ciò che preferisci.",
  },
  themes: {
    heading: "Rendilo tuo",
    lead: "Include oltre 25 temi per l’editor (e puoi aggiungerne di tuoi). Provane qualcuno qui e l’intero sito cambia colori di conseguenza.",
  },
  performance: {
    heading: "Fatto per la velocità",
    lead: "Editora tiene libero il thread dell’interfaccia. Il lavoro avviene in modo incrementale, fuori dal thread dell’interfaccia, e solo su ciò che è visibile.",
    stats: [
      {
        stat: "Fuori dal thread dell’interfaccia",
        body: "Tokenizzazione, parsing e ricerca girano in background, così l’editor non si blocca mai mentre scrivi.",
      },
      {
        stat: "I file grandi restano fluidi",
        body: "Oltre 200.000 righe o 16 MB, evidenziazione e minimappa si disattivano; oltre 50 MB il file si apre in sola lettura con un caricamento limitato, così un log di diversi GB non può esaurire la memoria.",
      },
      {
        stat: "Tutto incrementale",
        body: "Una modifica ritokenizza solo a partire dalla riga cambiata; le sovrapposizioni e il margine ridisegnano solo le righe visibili, accorpate in un solo passaggio per frame.",
      },
      {
        stat: "Memoria sotto controllo",
        body: "Una cronologia degli annullamenti limitata e caricamenti limitati mantengono prevedibile l’uso della memoria, anche su file enormi.",
      },
    ],
  },
  download: {
    heading: "Download",
    lead: "Gli installer nativi per macOS, Windows e Linux sono allegati a ogni versione, insieme a jar eseguibili per Windows e Linux (richiedono il JDK&nbsp;25).",
    platforms: {
      macos: "Installer DMG (x64 / arm64), oppure Homebrew su Apple Silicon",
      windows: "Installer MSI (x64)",
      linux: "DEB / RPM / AppImage / tar.gz (x64), tar.gz (arm64), oppure apt su Debian e Ubuntu",
    },
    button: "Scarica",
    buttonFor: "Scarica per {os}",
    buttonForVersion: "Scarica per {os} ({version})",
    toggle: "Mostra i download per tutte le piattaforme",
    assets: {
      macosArm: "macOS (Apple Silicon)",
      macosIntel: "macOS (Intel)",
      windowsArm: "Windows (ARM64)",
      windowsX64: "Windows (x64)",
      linuxArm: "Linux (ARM64)",
      linuxX64: "Linux (x64)",
    },
    allReleases: "Tutte le versioni",
    sub: "Installer nativo (include un runtime Java, nient’altro da installare), oppure un jar eseguibile con <code>java -jar</code> sul JDK&nbsp;25.",
    packages:
      'Su un Mac con Apple Silicon puoi anche installarlo con Homebrew: <code>brew install --cask adriandeleon/tap/editora</code>. Su Debian e Ubuntu, aggiungi il repository apt di <a href="https://vitrina-project.dev">Vitrina</a> ed esegui <code>sudo apt install editora</code>; in entrambi i casi Editora resta aggiornato senza che tu debba pensarci.',
    installSteps:
      '<a href="{docs}">I passaggi di installazione per ogni pacchetto</a>: quale file scegliere, il tarball e l’AppImage, come aggiungere il repository apt e come verificare che funzioni.',
    signing:
      'L’app per macOS è firmata e autenticata da Apple, e i pacchetti e i jar per Linux (.deb, .rpm, AppImage, tar.gz, .jar) sono accompagnati da firme OpenPGP. Ogni file è elencato in <code>checksums_sha256.txt</code> e ha un’attestazione di provenienza della build (<a href="{docs}">verificare un download</a>). L’installer per Windows non è firmato: se compare SmartScreen, scegli <em>Ulteriori informazioni → Esegui comunque</em>.',
  },
  quickstart: {
    heading: "Compila &amp; esegui dai sorgenti",
    lead: "Richiede il JDK&nbsp;25 o successivo. È incluso un wrapper Maven, quindi non serve installare Maven in locale.",
    terminal: "terminale",
    builtNote:
      "Sviluppato in modo aperto con l’aiuto di strumenti di programmazione basati sull’IA. Ogni modifica arriva come commit revisionato e testato su GitHub.",
  },
} satisfies Translation<"home">;
