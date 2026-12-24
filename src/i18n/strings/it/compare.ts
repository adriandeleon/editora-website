// Italian strings for compare; English source: src/i18n/strings/en/compare.ts.
import type { Translation } from "../../ui";

export default {
  title: "Il confronto con gli altri editor — Editora",
  description:
    "Come si confronta Editora con VS Code, IntelliJ IDEA ed Emacs, con le misure dei tempi di avvio che abbiamo fatto noi e il metodo con cui le abbiamo fatte.",
  heading: "Il confronto con gli altri editor",
  lead: "Editora non cerca di sostituire ogni editor per chiunque. Questa pagina spiega in cosa si distingue, in cosa no, e cosa abbiamo misurato.",

  startup: {
    heading: "L’avvio, misurato",
    intro:
      "Queste misure sono state prese a {month} su Editora&nbsp;{version}.{rerun} Entrambe le tabelle riportano la mediana di esecuzioni cronometrate sull’unica macchina descritta qui sotto, chiudendo del tutto ogni editor tra un’esecuzione e l’altra e avviandolo sempre allo stesso modo. Il cronometro parte all’avvio e si ferma quando una finestra di quell’editor mostra nel titolo il nome del file o del progetto.",
    rerun: "Non sono ancora state ripetute su Editora&nbsp;{version}.",
    others:
      "Anche Sublime Text e Zed sono editor veloci; non facevano parte di questo benchmark, quindi questi numeri non dicono nulla su di loro.",
    machine: {
      Model: "Modello",
      Chip: "Chip",
      Memory: "Memoria",
      Storage: "Archiviazione",
      OS: "Sistema operativo",
      Displays: "Monitor",
      Power: "Alimentazione",
    },
    oneMachine:
      "Il punto è proprio usare una sola macchina: ogni numero qui è confrontabile con ogni altro numero qui, e con nient’altro. Un altro Mac, un’altra versione di macOS, un portatile a batteria o uno collegato a un monitor esterno daranno tutti numeri diversi.",
    replaced:
      "Sostituiscono una serie raccolta a luglio&nbsp;2026 con uno strumento di misura molto più grossolano, e le due serie non sono confrontabili.",
  },

  table: {
    editor: "Editor",
    median: "Mediana",
    range: "Intervallo",
    span: "da {lo} a {hi}",
    seconds: "{n} s",
  },

  file: {
    heading: "Aprire un singolo file",
    note: "Cinque esecuzioni ciascuno, aprendo un file Markdown di 710 righe senza alcun progetto caricato. Editora è davanti a VS Code di {lead}&nbsp;ms, e i due intervalli non si sovrappongono, quindi l’ordine è reale; ma si tratta di un sedicesimo di secondo, che nessuno noterà. Quello che qui non si vede è l’arrivo del testo del file: la strumentazione interna di Editora colloca la sua finestra a {window}&nbsp;ms e il suo primo frame disegnato a {paint}&nbsp;ms su questo file di prova, e VS Code e IntelliJ hanno un loro scarto che dall’esterno non possiamo vedere.",
  },

  project: {
    heading: "Aprire una cartella di progetto",
    note: "Tre esecuzioni ciascuno, aprendo un repository di sorgenti da 117&nbsp;MB con 3.680 file (un clone pulito di quello di Editora). Prendi il dato di IntelliJ come il più approssimativo dei sei: le sue tre esecuzioni hanno dato {hi}, {median} e {lo}, una dispersione molto più ampia della precisione della sua mediana. Le esecuzioni di riscaldamento scartate lo illustrano ancora meglio: quella di {warmupEditor} ha richiesto {warmup}, contro i {settled} su cui si è poi assestato, quindi la prima apertura a freddo di un progetto è una misura diversa da tutte queste.",
  },

  method: {
    heading: "Come funziona la misura",
    watcher:
      "Ogni editor viene chiuso, la macchina viene lasciata assestare, poi si avvia l’eseguibile dell’app passando il file o la cartella come argomento. Un osservatore interroga il window server ogni 5&nbsp;ms finché quell’editor non possiede una finestra visibile il cui titolo nomina il file o il progetto, ed è quello il momento registrato. Un’esecuzione di riscaldamento scartata precede quelle cronometrate, quindi ogni editor viene misurato con la cache delle pagine già calda.",
    anyWindow:
      "Aspettare <em>una finestra qualsiasi</em> sarebbe più semplice, ma darebbe la risposta sbagliata. IntelliJ mostra una finestra di splash e poi una finestra di benvenuto intitolata solo <code>IntelliJ IDEA</code> ben prima che il suo editor esista, e cronometrare l’una o l’altra lo avrebbe sottostimato di secondi. Confrontare il titolo della finestra è l’unica definizione che significa la stessa cosa per un’app Electron, un IDE JetBrains e un’app JavaFX.",
    flags:
      "A ogni editor serve un’opzione per aprire solo ciò che è sotto test e non ripristinare nient’altro: a Editora si passa <code>--no-session --new-instance</code>, e per il progetto anche <code>--project</code>, perché con una semplice cartella come argomento il titolo resta <code>Editora</code>, senza un nome di progetto da confrontare. VS Code riceve <code>-n --disable-workspace-trust</code>. IntelliJ non ha un’opzione simile, quindi la cartella del progetto è stata aggiunta in anticipo ai suoi percorsi attendibili, così che una finestra di conferma dell’attendibilità non bloccasse l’esecuzione.",
    limits:
      "Che una finestra compaia non significa che il file vi sia già leggibile, e qui si misura la prima cosa. Per Editora la differenza è di circa {gap}&nbsp;ms; per gli altri due non è misurabile dall’esterno, quindi i numeri sono un limite inferiore per tutti e tre, non un confronto alla pari del momento in cui si può iniziare a leggere. Non sono nemmeno un avvio a freddo, una misura di quando finisce l’indicizzazione o un’affermazione sul tuo hardware: sono riavvii su una sola macchina, e tutti e tre gli editor continuano a lavorare in background dopo l’arrivo della finestra.",
  },

  strengths: {
    heading: "I punti di forza di ciascuno",
    rows: {
      keybindings: {
        what: "Scorciatoie da tastiera",
        editora:
          "Cinque mappature complete (Emacs, CUA, Sublime, VS Code, IntelliJ), ogni comando riassegnabile, e una modalità Vim integrata (alfa) sopra qualsiasi di esse",
        others:
          "VS Code e IntelliJ possono installare ciascuno la mappatura dell’altro, o l’emulazione di Vim, come estensione o plugin; Emacs è un mondo a sé, con Evil per i tasti di Vim",
      },
      commands: {
        what: "Raggiungere un comando",
        editora:
          "Tutto è un comando registrato con un id, raggiungibile da una combinazione di tasti o con la ricerca approssimata M-x. Nessuna azione nascosta",
        others:
          "L’idea viene dall’M-x di Emacs. La Command Palette di VS Code e il Find Action di IntelliJ sono vicini nello spirito",
      },
      modes: {
        what: "Gamma di interfacce",
        editora:
          "Quattro modalità in un’unica app, da Zen (solo testo) a un IDE completo, ciascuna a un comando di distanza nella palette (Zen ed Expert hanno anche una combinazione nella mappatura Emacs)",
        others:
          "VS Code ha una modalità Zen, IntelliJ ha le modalità Zen e Distraction-free, ed Emacs si può configurare fino a lasciare solo il testo",
      },
      languages: {
        what: "Supporto dei linguaggi",
        editora: "{count} language server, trovati nel tuo PATH o installati da Editora dalle Impostazioni",
        others:
          "Il marketplace di estensioni di VS Code è molto più grande. Gli strumenti di IntelliJ per Java e Kotlin vanno più a fondo di qualsiasi cosa ci sia qui",
      },
      debugging: {
        what: "Debug",
        editora:
          "Debug passo passo per Java, Python, JavaScript e TypeScript, Go, Rust, C e C++, C#, Ruby, PHP e altri, tramite il Debug Adapter Protocol. Groovy, Kotlin e Clojure usano il debugger JVM di Editora, e la maggior parte degli altri adattatori si installa da Impostazioni → Debug",
        others:
          "VS Code esegue il debug della maggior parte dei linguaggi tramite estensioni. IntelliJ IDEA fa il debug di Java e Kotlin in modo nativo, e la sua edizione Ultimate a pagamento e i plugin arrivano più lontano. Emacs usa dap-mode o dape",
      },
      account: {
        what: "Account e telemetria",
        editora: "Niente. Nessun accesso, nessuna raccolta di dati d’uso, nessun abbonamento",
        others:
          "VS Code raccoglie telemetria per impostazione predefinita (si può disattivare). Il nucleo di IntelliJ IDEA è gratuito, e le funzionalità Ultimate richiedono un abbonamento a pagamento",
      },
      extensibility: {
        what: "Estensibilità",
        editora: "Un’API per i plugin e un registro firmato, piccolo al confronto",
        others: "Decine di migliaia di estensioni per VS Code, un mercato di plugin maturo per IntelliJ",
      },
    },
  },

  wrongChoice: {
    heading: "Quando Editora probabilmente non fa per te",
    extension:
      "Ti serve un’estensione specifica. Il registro dei plugin di Editora è piccolo, e VS Code quasi certamente ha quello che cerchi.",
    refactoring:
      "Fai refactoring pesante in Java o Kotlin. L’analisi statica e gli strumenti di refactoring di IntelliJ vanno ben oltre ciò che espone un language server.",
    emacs:
      "Hai già una configurazione di Emacs ben rodata. Editora prende in prestito il modello di editing, non l’estensibilità; niente qui sostituisce Elisp.",
  },

  fits: {
    heading: "Quando fa al caso tuo",
    text: "Tieni le mani sulla tastiera e vuoi che ogni azione sia un comando da trovare o riassegnare. Vuoi language server, un debugger, git e anteprime dal vivo senza account né abbonamento. E vuoi un editor che possa essere una pagina bianca per scrivere e, dieci secondi dopo, un IDE completo per lo stesso progetto.",
    links: '<a href="/#download">Scarica Editora</a> o <a href="{repo}">leggi il sorgente</a>.',
  },
} satisfies Translation<"compare">;
