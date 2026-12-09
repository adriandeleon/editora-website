---
title: "Configurazioni di esecuzione"
summary: "Salva come si avvia una classe main, uno script, un programma, un target make o uno script npm, con i suoi argomenti, l’ambiente e un passo prima dell’avvio, poi eseguilo o fanne il debug dalla barra degli strumenti e condividilo con il progetto."
description: "Salva come si esegue una classe main, uno script, un target make o uno script npm, con argomenti, ambiente e un passo prima dell’avvio, e condividilo nel progetto."
alt: "Una configurazione di esecuzione di uno script Python: script, interprete, argomenti, cartella di lavoro, console ed Esegui su"
source: "3f163e396522"
---

---
---
Una configurazione di esecuzione salva come si avvia qualcosa, così la scegli nella barra degli strumenti e premi **Esegui** o **Debug** invece di riscrivere gli argomenti. La scelta viene ricordata tra un riavvio e l’altro, e una configurazione può essere condivisa con il progetto.

## Cosa contiene una configurazione

- **Cosa avviare**: una classe main, uno script, un programma, un target make o uno script npm.
- **Argomenti e ambiente**: argomenti del programma e della VM, e variabili d’ambiente, dove `$NAME` viene espanso e `@.env` carica un file `.env`.
- **Runtime**: un JDK per questa configurazione, oppure l’interprete di uno script e le sue opzioni.
- **Cartella di lavoro**, relativa alla radice del progetto.
- **Esegui su**: questo computer, oppure uno dei [deployment](/features/deployments/) del progetto.

## Tipi

Scegli un **Tipo** in **Esegui: Modifica configurazioni di esecuzione…**:

- una **classe main Java**, trovata tramite il language server o la tua build Maven o Gradle
- uno **script Python** o un **modulo Python** (`python -m`)
- uno **script Node.js**, oppure uno **script npm** con nome eseguito con il package manager del progetto
- uno **script shell**, eseguito tramite il suo shebang
- uno script o un programma **Groovy**, **Kotlin**, **Clojure** o **Scala**, sul JDK della configurazione
- un programma **C**, **C++**, **Go**, **Rust** o **Dart**, compilato come lo compila Debug
- un **target make**

Di ogni tipo tranne shell e make si può fare il debug, e un [compound](/docs/debugging-sessions/#compounds) avvia più configurazioni insieme. Il debug di uno script Bash si fa invece dalla sua scheda.

## Esegui prima un passo

Una configurazione può indicare un comando da eseguire prima, come una build o un generatore di codice. Un **codice di uscita diverso da zero interrompe l’avvio**, così un binario non aggiornato non viene mai eseguito per sbaglio. Per Java, Debug usa quel passo come build.

## Condividi con il team

**Esegui: esporta le configurazioni nel progetto** le scrive in `.editora/run-configurations.json`, da mettere nel repository accanto alle [impostazioni del progetto](/features/projects/). **Esegui: importa le configurazioni dal progetto** le riunisce **per nome**, così importare due volte non crea mai duplicati e la modifica di un collega aggiorna quella che hai.

## Comodità

- **Ogni configurazione è un comando** nella palette, quindi può avere la sua scorciatoia da tastiera.
- **Esegui: aggiungi una configurazione di esecuzione** compila il modulo dal file aperto: il suo script, la sua classe main e un nome.
- **Il modulo mostra solo i campi** usati dal tipo scelto, e **Sfoglia…** sceglie lo script, la classe o lo script npm.
- **Una configurazione incompleta apre il suo modulo** sul campo che devi ancora compilare.
- **Il selettore nella barra degli strumenti** compare solo in un progetto con qualcosa da avviare.

Le configurazioni di esecuzione appartengono a un [progetto](/features/projects/). Fuori da un progetto, esegui un file dal ▶ nel suo margine (vedi [Eseguire file](/features/run-files/)).

Consulta la [guida all’esecuzione dei programmi](/docs/run-debug/#run-configurations).
