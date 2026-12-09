---
title: "Cronologia locale"
summary: "Istantanee dei tuoi file nel tempo, prese al salvataggio, al salvataggio automatico e prima di un ricaricamento esterno, così puoi confrontare o ripristinare una versione precedente senza bisogno di Git."
description: "Istantanee dei file a ogni salvataggio e ricaricamento esterno, per confrontare o ripristinare versioni precedenti, con etichette e recupero dei file eliminati. Senza Git."
alt: "La finestra Cronologia locale: le versioni salvate di un file Java, con una confrontata con il testo attuale"
source: "f29229a993b6"
---

---
---
Editora conserva le versioni precedenti dei tuoi file su questa macchina, così una modifica sbagliata, un pomeriggio perso o un’eliminazione accidentale si possono annullare anche in una cartella che non è in Git.

## Cosa conserva

- **Ogni salvataggio e salvataggio automatico** diventa una revisione, e viene conservata anche la versione da cui hai iniziato la sessione.
- **Prima che qualcosa sostituisca il tuo testo**: una modifica esterna, un ripristino, Sostituisci nei file, una scrittura di un agente IA o uno scarto di Git conservano ciascuno prima una copia.
- **File eliminati**: eliminare un file in Editora ne prende prima un’istantanea, così può tornare.

## Guarda indietro e ripristina

- **La finestra Cronologia locale** si apre con `M-g l` nella mappatura Emacs, `Alt+Shift+H` nelle altre (`Ctrl+Cmd+H` su macOS), ed elenca le revisioni del file con quando e perché ciascuna è stata registrata.
- **Confronta** qualsiasi revisione con il file corrente affiancandole, e il diff segue le tue modifiche.
- **Ripristina** l’intera revisione, o ricopia singole modifiche con le frecce nel diff. Entrambe le operazioni sono annullabili, e non viene scritto nulla finché non salvi.
- **Etichette**: **Cronologia locale: assegna etichetta…** dà un nome a un momento, come «prima del refactoring», e le versioni etichettate vengono conservate più a lungo.
- **Cronologia locale: modifiche recenti…** elenca le revisioni più recenti del progetto in tutti i file.
- **La cronologia di una cartella**: fai clic con il tasto destro su una cartella nell’albero Progetto per vedere ogni file al suo interno, con quelli eliminati barrati, e recuperarne uno.

La cronologia segue un file quando lo rinomini o lo sposti, e le revisioni vecchie vengono eliminate secondo i limiti che imposti.

**Attiva per impostazione predefinita.** Disattivala in **Impostazioni → Area di lavoro → Cronologia locale**. Consulta la [guida alla Cronologia locale](/docs/local-history/).
