---
title: "Navigazione nel codice"
summary: "Vai al simbolo <strong>senza language server</strong>, scorrimento fisso, Anteprima definizione, schede di anteprima e salti ai file correlati. Muoviti nel codice senza perdere il punto."
description: "Vai al simbolo e Vai alla definizione senza language server, link al passaggio con Ctrl o Cmd, scorrimento fisso, Anteprima definizione, schede di anteprima e file correlati."
alt: "Il selettore Vai al simbolo nel progetto sopra un file Java, con l’elenco delle classi con i loro file e righe"
source: "fe517bfb8aa8"
---

Per navigare servono due cose: un simbolo deve essere **trovabile**, e devi poterci saltare **senza perdere il punto in cui eri**.

## Trovalo

- **Vai al simbolo nel progetto** cerca ogni dichiarazione del progetto con l’indice di Editora, quindi funziona fin dal primo avvio e in 19 linguaggi senza alcun server installato.
- **Vai alla definizione** usa lo stesso indice quando non c’è un server in esecuzione: cerca il nome al cursore nel file, poi nel progetto.
- **Un [language server](/features/lsp/) in esecuzione** dà risposte migliori e subentra quando parte.
- **Risultati affidabili**: l’indice tralascia ciò di cui non è sicuro, quindi non ti manda mai in un punto che non esiste.

## Non perdere il punto

- **Lo scorrimento fisso** blocca le intestazioni degli ambiti che contengono il codice sopra di esso, così anche in fondo a un metodo lungo vedi ancora a cosa appartiene.
- **Ctrl-hover** (Cmd su macOS) sottolinea il simbolo sotto il mouse quando Vai alla definizione può seguirlo; fai clic per andarci.
- **LSP: Anteprima definizione** mostra una definizione sopra l’editor e lascia com’erano posizione, scorrimento e schede. Invio esegue il salto vero e proprio; richiede un language server.
- **Le schede di anteprima** riutilizzano una sola scheda mentre sfogli, invece di aprirne una per file. Il suo titolo è in corsivo, e modificare il file o aprirlo davvero la trasforma in una scheda normale.
- **Vai: Posizioni recenti…** elenca il percorso della sessione con la riga in cui eri, e mostra l’anteprima di ciascuna mentre le scorri con le frecce.
- **Vai: File correlato** (`C-c S-t` nella mappatura Emacs) salta tra un test e il codice che verifica, un header e la sua implementazione, o un componente e il suo foglio di stile.

Consulta la [guida alla navigazione nel codice](/docs/code-navigation/#go-to-symbol-in-project).
