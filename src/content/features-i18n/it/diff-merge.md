---
title: "Diff e merge"
summary: "Confronta file, cartelle, patch e modifiche Git affiancati o in vista unificata, applica le modifiche blocco per blocco e risolvi i conflitti di merge a tre vie."
description: "Diff affiancati e unificati di file, cartelle, patch e modifiche Git, con evidenziazione delle parole, azioni sui blocchi e un risolutore di merge a tre vie."
alt: "Un file Java affiancato alla sua versione HEAD, con la riga e le parole modificate evidenziate"
source: "c7dbb1be7dc9"
---

Vedi esattamente cosa è cambiato, prendi le parti che vuoi e risolvi i conflitti di merge senza modificare a mano i marcatori di conflitto.

## Confronta qualsiasi cosa

- **Un file rispetto a Git**: **Diff: Confronta con HEAD** (`C-x v =` nella mappatura Emacs), oppure rispetto a un commit, un branch o un tag. Le modifiche non salvate contano.
- **Due file o due cartelle**, oppure un file rispetto agli appunti o a un testo vuoto.
- **Un intero insieme di modifiche**: ogni modifica in stage o nell’albero di lavoro, o un file `.patch`, si apre come un’unica revisione da percorrere file per file.

## Leggi le modifiche

- **Affiancato o unificato**, con le parole modificate evidenziate all’interno di ogni riga e una panoramica dell’intero file sul bordo destro.
- **Elimina il rumore**: ignora spazi o maiuscole/minuscole, comprimi le righe invariate, manda a capo le righe lunghe o scambia i lati.
- **Allinea le righe correlate** con l’allineamento intelligente, così una riga modificata sta accanto alla sua vecchia versione anche quando attorno sono state inserite o rimosse righe.
- **Intelligenza del codice su entrambi i lati**: Hover, Vai alla definizione, Trova riferimenti e Mostra nella mappa funzionano in un diff, anche sulle righe della revisione.
- **Rivedi più file in ordine**: prima i sorgenti, poi test, configurazione e documentazione, con i file generati messi da parte. Segna ogni file come visto, o chiedi all’IA di guidarti nella revisione.
- **Commenta mentre leggi**: aggiungi commenti di revisione sulle righe del lato del tuo file, come nell’editor. Consulta [Git](/features/git/).

## Applica quello che vuoi

- **Prendi una modifica** nel tuo file con le azioni nel margine, ciascuna annullabile, oppure modifica una bozza del risultato e salvala.
- **Lavora con Git** dal diff: metti in stage, togli dallo stage o ripristina un blocco o una singola riga, copia un blocco o apri la riga modificata nell’editor.
- **Esporta** il confronto come patch.

## Risolvi i conflitti

**Merge: Risolvi conflitti** apre un risolutore a tre vie a partire da base, nostro e loro di Git. Le modifiche compatibili si combinano da sole, ogni conflitto rimasto offre Nostro, Loro, Entrambi o Base, e una risoluzione completa salva il file e lo mette in stage. Le modifiche su righe vicine contano come un unico conflitto, come in Git, così niente viene unito senza che tu lo veda.

Consulta la [guida a diff e merge](/docs/diff-merge/).
