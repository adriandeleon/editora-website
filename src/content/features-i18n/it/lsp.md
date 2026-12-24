---
title: "Language server (LSP)"
summary: "Vai alla definizione, azioni sul codice, rinomina, suggerimenti inline, inlay hint, un selettore di colori, gerarchie, diagnostica e completamenti tramite 29 language server (Java, Astro, TypeScript, Python, Go, Rust, C/C++ e altri), rilevati automaticamente, mai inclusi."
description: "Definizioni, riferimenti, rinomina, azioni sul codice, hover, inlay hint e diagnostica da 29 language server che Editora trova nel tuo PATH o installa."
alt: "Correzioni rapide per un ArrayList non risolto in un file Java, sopra la finestra Problemi che elenca due errori"
source: "8cd97907273a"
---

Un language server è il motore di analisi di un linguaggio, quello mantenuto dalla sua comunità. Editora funziona con 29 di questi, quindi definizioni, correzioni, refactoring ed errori arrivano dagli stessi strumenti che useresti da riga di comando, in ogni linguaggio che usi.

## Leggere il codice

- **Vai alla definizione** (`M-.` nella mappatura Emacs, oppure Ctrl-clic, Cmd-clic su macOS) salta alla definizione di un simbolo, anche dall’interno di una scheda con il sorgente del JDK o di una libreria.
- **Trova riferimenti** (`M-S-/`) elenca ogni utilizzo nel pannello **Riferimenti**, ogni riga con la sua evidenziazione della sintassi.
- **Vai all’implementazione, alla definizione del tipo e alla dichiarazione** compaiono ovunque il server li supporti.
- **La gerarchia delle chiamate e dei tipi** si apre come albero nel pannello **Gerarchia**, e ogni livello viene recuperato quando lo espandi.
- **Vai al simbolo nell'area di lavoro** (`M-g s`) cerca tra tutti i simboli del progetto e salta a quello scelto.
- **Documentazione al passaggio del mouse** (`C-c h`), **aiuto sulla firma** mentre digiti `(` o `,`, evidenziazione delle occorrenze e inlay hint spiegano il codice che hai davanti. Passa il mouse su un inlay hint per saperne di più, oppure fai doppio clic su uno che il server propone come codice per inserirlo.
- **I sorgenti delle librerie** si aprono con il sorgente vero quando un repository Maven lo ha, oppure decompilati, con **Scarica sorgenti** nella scheda.

## Modificare il codice

- **Azioni sul codice e correzioni rapide** (`C-c l a`, oppure `Ctrl+.` nelle altre mappature, `Cmd+.` su macOS) si aprono al cursore con la correzione preferita dal server in cima.
- **Organizza import, estrai e incorpora** arrivano dallo stesso menu. Per Python, Editora aggiunge correzioni che mancano a Pyright: importa un nome mancante, rimuovi un import inutilizzato, ignora su questa riga.
- **Rinomina simbolo** (`C-c l r`, `F2` nella maggior parte delle altre mappature) rinomina in tutta l’area di lavoro ed elenca prima ogni file coinvolto, così puoi deselezionarne qualcuno.
- **Formatta documento** riformatta il file tramite il server e mantiene il rientro proprio del file. I file Python usano Ruff o Black, anche con i language server disattivati.
- **La generazione di codice Java** scrive toString, equals e hashCode, costruttori, getter e setter, delegati e override, ognuno da un selettore con caselle di spunta.
- **I refactoring Java** che richiedono una risposta te la chiedono: Move, Extract Interface e Change Signature.
- **Il codice Java incollato si importa da solo**, e un `;` digitato a metà di un’espressione si sposta alla fine dell’istruzione.
- **Suggerimenti inline** da un server che offre ghost text, come il language server di Copilot: Tab accetta, Escape scarta.
- **I tag accoppiati si rinominano insieme** grazie alla risposta del server in HTML, XML, Astro, JSX e TSX, e un **selettore di colori** sui campioni di colore CSS scrive il colore in qualsiasi forma offerta dal server.

## Vedere i problemi

- **La diagnostica inline** sottolinea gli errori, attenua il codice inutilizzato e barra le chiamate deprecate, con segni sulla barra di scorrimento e sulla minimappa.
- **Il pannello Problemi** mostra il codice della regola di ogni problema, come `[SC2086]`, e apre la documentazione di quella regola. **LSP: compila progetto (aggiorna tutti i problemi)** controlla l’intero progetto.
- **I code lens** mostrano il numero di riferimenti e implementazioni dopo una dichiarazione; fai clic su uno per aprire ciò che conta.
- **Gli strumenti del progetto si uniscono**: in un progetto JavaScript o TypeScript attendibile, ESLint, Prettier o Biome del progetto stesso controllano e formattano i suoi file, e gli script shell ricevono ShellCheck e shfmt.

## Server

Editora supporta server per Java, Astro, TypeScript e JavaScript, Python, Go, Rust, C e C++, C#, Ruby, PHP, Kotlin, Groovy, Clojure, Scala, HTML, CSS, XML, YAML, JSON, Bash, Lua, SQL, Terraform, TOML, Dockerfile, Typst, PowerShell, Elixir e Dart.

- **Trovati, mai inclusi**: Editora usa il server presente nel tuo PATH, e la scheda di ogni server in **Impostazioni → LSP** mostra se il suo programma è stato trovato.
- **Installazione con un clic**: un pulsante **Installa…** per ogni server, un banner quando manca il server di un file, oppure **Installa: language server…** lo scarica, e si avvia senza riavviare.
- **Python** usa Pyright con l’interprete del progetto, mostrato nella barra di stato e modificabile con **Python: Seleziona interprete**.
- **Le cartelle remote** eseguono il server sull’host, trovato nel PATH dell’host o impostato per ogni host.
- **Per progetto**: un [progetto](/features/projects/) può registrare nel repository quale server usa e se viene eseguito.
- **Sicuro in una cartella che non hai considerato attendibile**: un server che eseguirebbe la build del progetto aspetta finché non scegli **Rendi attendibile**.
- **Un server per più radici**: Pyright, gopls, rust-analyzer e yaml-language-server servono una seconda radice della finestra, come un sottoprogetto con il suo `.venv`, senza ripartire.
- **Si gestisce da solo**: un server andato in crash si riavvia, e uno inattivo si spegne qualche minuto dopo la chiusura del suo ultimo file.

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → LSP**; ogni server si avvia una volta installato. Consulta la [guida ai language server](/docs/lsp/#servers-are-auto-detected-never-bundled).
