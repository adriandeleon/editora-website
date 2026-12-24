// Italian strings for speed; English source: src/i18n/strings/en/speed.ts.
import type { Translation } from "../../ui";

export default {
  asOf: "Misurato a {month} su Editora {measured}, su un MacBook Pro M5.",
  asOfStale: "Misurato a {month} su Editora {measured}, su un MacBook Pro M5; non ancora ripetuto sulla {version}.",
  caption: "Tempo dall’avvio alla comparsa della finestra dell’editor con il tuo file.",
  methodology:
    "Mediana di cinque esecuzioni cronometrate per editor (precedute da una di riscaldamento scartata), tutte su un MacBook Pro da 14 pollici (Mac17,2): Apple M5, 10 core (4 ad alte prestazioni, 6 ad alta efficienza), 16 GB di memoria, SSD interno Apple da 1 TB, macOS 27.0 (build 26A428), alimentato dalla rete elettrica, con output su un monitor esterno 5120×2880. Ogni esecuzione apriva lo stesso file Markdown di 710 righe, senza progetto né area di lavoro caricati. Tra un’esecuzione e l’altra ogni editor veniva chiuso del tutto e avviato sempre allo stesso modo. Il cronometro si ferma quando una finestra di quell’editor ha come titolo il nome del file, non quando compare uno splash screen: IntelliJ mostra uno splash e una finestra di benvenuto molto prima che il suo editor esista. Quel momento è l’arrivo della finestra, che precede il disegno del testo del file: la strumentazione interna di Editora colloca il suo primo frame con il file a {firstPaint}, contro i {window} indicati qui, e gli altri due hanno un loro scarto che dall’esterno non possiamo misurare. Sono riavvii con la cache delle pagine già calda, non un primo avvio, e nessuno misura il lavoro in background che prosegue dopo.",
  more: '<a href="/compare">Metodo completo e confronto sull’apertura di una cartella di progetto</a>.',
} satisfies Translation<"speed">;
