---
title: "Strumenti esterni"
summary: "Definisci i tuoi comandi CLI ed eseguili sul file o sul buffer corrente, con le macro <code>$Name$</code>, l’invio allo stdin e l’output in una console o di nuovo nel testo."
description: "Esegui i tuoi strumenti da riga di comando sul file o sulla selezione corrente, con le macro $Name$, l’invio allo stdin e l’output in una console o di nuovo nel testo."
alt: "Il selettore Strumenti esterni: Esegui con tre strumenti e cosa fa ciascuno con il proprio output"
source: "a2c480be60ca"
---

Trasforma qualsiasi strumento da riga di comando in un comando di Editora: esegui un controllo sul file corrente, oppure passa la selezione attraverso `jq`, `sort` o `sed` e rimetti a posto il risultato.

- **Definisci uno strumento** in **Impostazioni → Strumenti esterni** con il suo comando, gli argomenti, l’input e l’output. L’elenco parte vuoto.
- **Inserisci il contesto** con macro come `$FilePath$`, `$SelectedText$` e `$LineNumber$`, otto in tutto, per il file corrente, la selezione, il cursore e il progetto.
- **Passagli del testo.** Uno strumento può inviare la selezione o l’intero buffer allo standard input del comando.
- **Scegli dove va l’output:** una console di sola lettura, la selezione, l’intero buffer come un’unica modifica annullabile, oppure il cursore.
- **Eseguilo come qualsiasi comando.** Ogni strumento è un comando della palette a sé che puoi associare a un tasto, e **Strumenti esterni: Esegui…** e **Strumenti esterni: Riesegui ultimo** ne scelgono uno o ripetono l’ultimo.

Gli strumenti girano in background con un limite di tempo, così uno lento non blocca mai l’editor. Gli strumenti esterni sono disattivati nella [modalità UI semplice](/features/simple-ui-mode/).

Consulta la [guida agli strumenti esterni](/docs/external-tools/#macros).
