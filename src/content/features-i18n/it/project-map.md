---
title: "Mappa del progetto"
summary: "Guarda un progetto come una <strong>mappa</strong>: cartelle come colonne su una tela, il codice che segui come schede collegate, revisione dei branch, dipendenze e punti caldi, e percorsi che guidano un team attraverso il codice."
description: "Guarda un progetto come una mappa in una finestra a sé: colonne di cartelle su una tela, schede di codice, chiamanti e gerarchie come schede collegate, punti caldi e percorsi."
alt: "La Mappa del progetto: colonne di cartelle unite da curve, un file Java selezionato e la sua colonna Struttura"
source: "99e3e13bd762"
---

---
---
La Mappa del progetto dispone un [progetto](/features/projects/) come cartelle su una tela, con il codice aperto in schede accanto a esse, così puoi esplorare una codebase, seguire una catena di chiamate o rivedere un branch senza perdere il segno. Si apre in una **finestra a sé**: `C-c o m` nella mappatura Emacs, `Alt+Shift+1` nelle altre (`Cmd+Shift+1` su macOS), oppure il pulsante **Mappa** nel pannello Progetto.

## Sfoglia le cartelle

- **Le colonne** aprono il contenuto di una cartella nella colonna successiva, e il percorso che ti ha portato lì resta sullo schermo.
- **Le catene con un solo figlio** come `src/main/java/com/acme` si aprono come un’unica colonna.
- **Sposta e ingrandisci** trascinando e con la rotellina. Riducendo lo zoom, le colonne diventano blocchi con etichetta, così anche un progetto grande ci sta.
- **Mostra** il file che stai modificando con `C-c o r` nella mappatura Emacs, `Alt+F1` nelle altre.
- **Posizioni ricordate**: cartelle aperte, selezione, zoom e schede tornano dopo un riavvio.

## Leggi il codice nelle schede

![Una scheda di anteprima in sola lettura per Shelf.java nella Mappa del progetto, aperta oltre la colonna del file e unita alla sua riga da un connettore, con codice Java evidenziato, l’ultima modifica del file e i pulsanti della scheda nell’intestazione](/screenshots/docs/project-map-card.png "Una scheda di anteprima si apre oltre la colonna del file, unita alla sua riga.")

- **Le schede di anteprima** si aprono dall’**occhio** di un file: in sola lettura, evidenziate come nell’editor, testo non salvato compreso, e unite alla loro riga.
- **Le schede di dichiarazione** mostrano una sola classe o un solo metodo, scelti dalla colonna **Struttura** di un file.
- **Come nell’editor**: colori semantici, inlay hint, problemi e conteggi degli utilizzi, e un margine che imposta breakpoint ed esegue i test.
- **Le note personali** stanno accanto alle righe a cui appartengono; seleziona delle righe in una scheda per aggiungere una [Nota personale](/features/bookmarks-notes/).

## Segui il codice

![Mostra i chiamanti come schede su Pricing.apply: i chiamanti in Shelf.checkout e due test di ShelfTest si aprono come schede attorno a Pricing.java, ognuna unita a esso da un collegamento tratteggiato con il nome come etichetta](/screenshots/map/references.png "Senza un language server attivo, i chiamanti vengono trovati per nome, e i collegamenti lo indicano.")

- **Vai alla definizione e Trova utilizzi** dentro una scheda rispondono con altre schede, ognuna unita da un collegamento con etichetta.
- **Chiamanti, chiamati e riferimenti** si aprono come schede attorno a una dichiarazione.
- **Le gerarchie e il Grafo dei simboli** mostrano chiamanti, chiamati, supertipi e sottotipi di un metodo come schede da percorrere.
- **Nessun language server necessario**: se è attivo un [language server](/features/lsp/), risponde lui; senza, Editora confronta i nomi e disegna quei collegamenti tratteggiati.

## Rivedi e comprendi una codebase

![Mostra modifiche recenti sul repository di Editora: righe colorate e sottolineate in base a quanto spesso sono cambiate, con un suggerimento che indica 5 commit in 90 giorni, ultimo: Adrian De Leon, 2 settimane fa, e Responsabili: @adriandeleon da .github/CODEOWNERS](/screenshots/map/recent-changes.png "Mappa di calore delle modifiche recenti, con il numero di commit, l’ultimo autore e i responsabili nel suggerimento.")

- **Rivedi modifiche** mostra ogni file modificato e il suo diff in un’unica scheda, oppure tutto ciò che cambia il tuo branch, come fa una pull request.
- **Dipendenze** mostra cosa usa un file o una cartella e cosa lo usa, letto dalle righe di import senza build.
- **Metriche del codice** valuta i punti caldi: codice che è sia complesso sia modificato spesso.
- **Modifiche recenti** colora ogni riga in base a quanto spesso è cambiata in 90 giorni, e ne indica i responsabili da `CODEOWNERS`.
- **Panoramica del progetto** riassume README, build, linguaggi, punti di ingresso e test alla prima Mappa di una sessione.

## Cerca e filtra

![Modifiche Git con Nascondi il resto attivo: restano solo i file modificati e le cartelle che portano a essi, con un badge 65 righe nascoste, conteggi visibili/totali su ogni colonna e una riga N nascoste sotto ognuna](/screenshots/map/filters.png "Modifiche Git con Nascondi il resto: restano solo i file modificati e le loro cartelle, e ogni colonna conta ciò che ha nascosto.")

- **Cerca in tutto il progetto** per nome o percorso, `@` per le dichiarazioni o `%` per il testo.
- **I filtri** tengono solo i file aperti, non salvati, modificati in Git, con segnalibri, con note o con problemi. **Nascondi il resto** toglie tutto il resto.

## Salva viste e condividi tour

![Un percorso in riproduzione: la barra indica Tappa 2 di 4, Pricing.discountFor, la scheda evidenzia le righe di quel metodo e la nota della tappa è attaccata accanto](/screenshots/map/trail.png "Un percorso alla seconda tappa: la scheda mostra le righe della tappa, con la sua nota accanto.")

- **Le viste di lavoro** ripristinano esattamente la vista che hai salvato.
- **I percorsi** sono tour guidati: schede come tappe, una nota a ognuna, riprodotti con `Ctrl+Right` (`Cmd+Right` su macOS). Stanno in `.editora/map-trails/`, così il team può metterli nel repository.
- **Stampa, PDF ed Esporta** producono l’intera Mappa.
- **Tastiera**: ogni riga e ogni pulsante è un comando che puoi associare a un tasto.

Consulta la [guida alla Mappa del progetto](/docs/project-map/).
