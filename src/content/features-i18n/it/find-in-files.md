---
title: "Trova nei file"
summary: "Ricerca e sostituzione in tutto il progetto con i risultati raggruppati per file, testo non salvato incluso, veloce con ripgrep, più la ricerca incrementale nel file e AceJump."
description: "Ricerca e sostituzione in tutto il progetto con i risultati raggruppati per file, con ripgrep se installato e sull’host per le cartelle remote, più AceJump."
alt: "Trova nei file che cerca \"themeFor\" nel progetto con ripgrep: 10 corrispondenze in 6 file, raggruppate per file"
source: "51f78f5c3fce"
---

Cerca e sostituisci in un intero progetto, modifiche non salvate incluse, e ottieni risposte rapide anche in un repository grande o su un server.

## Cerca nel progetto

- **Trova nei file** si apre con `C-S-f` nella mappatura Emacs e `Ctrl+Shift+F` nelle altre (`Cmd+Shift+F` su macOS), con le corrispondenze raggruppate per file.
- **Le opzioni maiuscole/minuscole, regex e parola intera**, più i glob di inclusione ed esclusione, restringono ciò che trova.
- **Il testo non salvato conta**: i file aperti vengono cercati come sono nell’editor, non come sono su disco.
- **Salta il rumore**: ciò che `.gitignore` esclude, ogni cartella `node_modules`, i file binari e i file oltre 2 MB.
- **Veloce con ripgrep** quando è installato. In una [cartella remota](/features/remote-sftp/), il ripgrep dell’host cerca con un solo comando.
- **Trova nei file (popup)** è una ricerca rapida, pensata per la tastiera, quando non vuoi la finestra strumenti.

## Sostituisci nei file

**Sostituisci nei file** riscrive le corrispondenze dopo una conferma. I file aperti cambiano nell’editor, dove Annulla funziona, e i file chiusi mantengono i loro fine riga.

## Cerca nel file corrente

- **La ricerca incrementale** con `C-s` e `C-r` nella mappatura Emacs, `Ctrl+F` nelle altre (`Cmd+F` su macOS), evidenzia ogni corrispondenza e le conta.
- **Vai: AceJump**, `M-g j` nella mappatura Emacs, etichetta ogni punto visibile così puoi portarci il cursore digitandone l’etichetta.

Consulta la [guida a Trova nei file](/docs/navigation/#find-in-files).
