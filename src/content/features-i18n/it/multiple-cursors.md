---
title: "Cursori multipli"
summary: "Aggiungi un cursore all’occorrenza successiva, sopra/sotto, su ogni occorrenza o alla fine di ogni riga selezionata, dividi una selezione in righe, oppure trascina con <kbd>Alt</kbd> una selezione a colonna/rettangolare per modificare più punti insieme."
description: "Aggiungi cursori alla prossima occorrenza o a tutte, sopra o sotto, o a fine riga, dividi una selezione in righe, oppure trascina con Alt una selezione a colonna."
alt: "Cinque cursori in una colonna di righe Java, con la stessa parola digitata in ognuna"
source: "e4f81e44b9f5"
---

Cambia dieci punti in una volta invece di fare la stessa modifica dieci volte. Metti un cursore ovunque serva la modifica, digita una volta e la modifica arriva a ogni cursore; `Esc` torna a uno solo.

## Aggiungere cursori

- **Trascinare con Alt** disegna una selezione a colonna o rettangolare con un cursore su ogni riga, in ogni mappatura.
- **Modifica: aggiungi cursore all'occorrenza successiva** aggiunge un cursore alla corrispondenza successiva della selezione.
- **Modifica: aggiungi cursore sopra** e **Modifica: aggiungi cursore sotto** impilano cursori sulle righe vicine.
- **Modifica: Seleziona tutte le occorrenze** mette un cursore su ogni occorrenza della selezione, o della parola sotto il cursore.
- **Alt+Invio nella barra di ricerca** mette un cursore su ogni corrispondenza, così sono le opzioni maiuscole/minuscole, regex e parola intera della ricerca a decidere dove.
- **Modifica: aggiungi cursori a fine riga** mette un cursore alla fine di ogni riga selezionata.
- **Modifica: dividi la selezione in righe** trasforma una selezione in una selezione per ogni riga che copre.

## Dare forma all’insieme

- **Modifica: salta occorrenza** sposta la selezione più recente alla corrispondenza successiva invece di aggiungerne una.
- **Modifica: rimuovi l'ultimo cursore aggiunto** toglie il cursore più recente, uno alla volta.

## Modificare a ogni cursore

- **Digitazione, Tab e Shift+Tab** avvengono a ogni cursore, e i [comandi sulle righe](/features/line-and-text-tools/) vengono eseguiti su ognuno come un unico passo di annullamento.
- **Il movimento si moltiplica**: i tasti freccia e `C-f`, `C-b`, `C-n`, `C-p`, `C-a`, `C-e`, `M-f` e `M-b` muovono tutti i cursori. Gli spostamenti di pagina e di documento muovono solo il cursore principale.

Nella mappatura Emacs i comandi dei cursori sono nella palette. Le mappature VS Code, Sublime Text e IntelliJ IDEA li associano come fanno quegli editor, ad esempio `Ctrl+D` per l’occorrenza successiva in VS Code e Sublime Text (`Cmd+D` su macOS); vedi le [scorciatoie](/keybindings/).

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → Editor**. Consulta la [guida alla modifica](/docs/editing/#multiple-cursors).
