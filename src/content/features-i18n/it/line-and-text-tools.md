---
title: "Comandi di riga e strumenti per il testo"
summary: "Inserisci, elimina, seleziona e indenta righe intere a ogni cursore; ordina, filtra e togli i duplicati dalle righe; codifica, decodifica ed esegui l’escape della selezione; incrementa il numero a ogni cursore."
description: "Comandi di riga che agiscono a ogni cursore, più ordinamento, filtro, conversione maiuscole/minuscole, codifica Base64 e URL e incremento dei numeri."
alt: "Dodici righe Map.entry selezionate in un file Java con il selettore Manipolazione stringhe filtrato su sort"
source: "214fafb3a7d8"
---

Le piccole modifiche che fai tutto il giorno, come comandi che funzionano a **ogni cursore** e si annullano in un solo passo.

## Comandi di riga

- **Inserisci riga sotto** (`Ctrl+Enter`) apre una nuova riga indentata sotto quella corrente, ovunque si trovi il cursore; **Inserisci riga sopra** (`Ctrl+Shift+Enter`) ne apre una sopra.
- **Elimina riga** (`Ctrl+Shift+K`, `Ctrl+Y` nella mappatura IntelliJ) elimina la riga, o ogni riga toccata da una selezione, e mantiene la colonna del cursore. Non tocca gli appunti né il kill ring.
- **Seleziona riga** (`Ctrl+L`) seleziona l’intera riga; premilo di nuovo per prendere anche la successiva.
- **Aumenta rientro righe** / **Riduci rientro righe** (`Ctrl+]` / `Ctrl+[`) spostano la riga dell’unità di indentazione del file, ovunque si trovi il cursore.
- **Duplica riga** e **Sposta riga su / giù** lavorano sulla riga o sul blocco selezionato.

Un blocco ripiegato viene aperto prima che un comando di riga lo modifichi, e un elenco Markdown numerato che viene modificato si rinumera in sequenza. Le combinazioni qui sopra sono quelle della mappatura VS Code (`Cmd` su macOS). Sublime Text usa le stesse, CUA condivide Inserisci riga ed Elimina riga, e IntelliJ associa combinazioni sue per questi due. Nella mappatura Emacs predefinita questi comandi di riga si eseguono dalla palette; tutte le combinazioni sono nella pagina delle [scorciatoie da tastiera](/keybindings/).

## Manipolazione delle stringhe

**Modifica: Manipolazione stringhe…** (`C-c x` nella mappatura Emacs) è un unico selettore filtrabile su tutti questi comandi:

- **Maiuscole/minuscole**: camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, kebab-case, dot.case, inversione maiuscole/minuscole e un ciclo tra gli stili.
- **Righe**: ordina in modo crescente o decrescente in ordine naturale (numeri per valore, senza distinguere maiuscole e minuscole), ordinamento sensibile a maiuscole/minuscole, ordinamento tenendo una sola copia di ciascuna, ordinamento per lunghezza, inversione, mescolamento, rimozione di duplicati o righe vuote, rimozione degli spazi finali, e **mantieni** o **rimuovi le righe corrispondenti** a un’espressione regolare. Agiscono sulle righe selezionate, o sull’intero file se non c’è nulla di selezionato.
- **Codifica e decodifica la selezione**: Base64, codifica URL, escape delle stringhe JSON, entità HTML ed escape `\uXXXX`. Con più selezioni ciascuna viene convertita, in un solo passo di annullamento; una decodifica che non riesce a leggerne una non ne cambia nessuna.
- **Incrementa / Decrementa numero** cambiano il numero a ogni cursore, o il successivo sulla sua riga: numeri negativi, zeri iniziali (`007` → `008`) ed esadecimali (`0x0f` → `0x10`) mantengono la loro forma. Nella mappatura Emacs sono `C-c =` e `C-c -`, e `C-u 10` avanza di dieci.

Consulta la [guida alla manipolazione delle stringhe](/docs/editing/#string-manipulation).
