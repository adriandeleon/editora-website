---
title: "Macro da tastiera"
summary: "Registra una sequenza di modifiche e riproducila: nella mappatura Emacs, <kbd>F3</kbd> per iniziare, <kbd>F4</kbd> per fermare, <kbd>C-x e</kbd> per riprodurre. Assegna un nome alle macro, salvale e associale a dei tasti."
description: "Registra macro da tastiera fatte di comandi e testo digitato, riproducile come un unico passo di annullamento e salva macro con nome che diventano comandi associabili."
alt: "La palette dei comandi filtrata per \"macro\", con i comandi delle macro e F3, F4 e C-x e"
source: "4420260b2637"
---

Quando la stessa modifica va fatta quaranta volte, falla una volta e lascia che Editora la ripeta. Una macro registra i comandi che esegui e il testo che digiti, e li riproduce esattamente, rientro automatico e chiusura automatica compresi.

## Registra e riproduci

- **Registra**: nella mappatura Emacs `F3` avvia la registrazione e `F4` la ferma; `Esc` la annulla e mantiene la macro precedente.
- **Riproduci**: `C-x e` riproduce l’ultima macro e **Macro: Riproduci ultima N volte** la ripete tutte le volte che chiedi.
- **Conta tutto ciò che fai**: anche il testo digitato nella barra di ricerca, in un prompt o in un selettore viene registrato, quindi una ricerca si riproduce come ricerca.
- **Un solo passo di annullamento**: un’intera riproduzione si annulla in un colpo.

## Tieni quelle buone

- **Macro: Assegna nome e salva ultima** conserva una macro tra una sessione e l’altra.
- **Ogni macro salvata è un comando** a sé, quindi compare nella palette e accetta una scorciatoia in **Impostazioni → Mappature tasti**.
- **Macro: Esegui salvata** e **Macro: Elimina salvata** scelgono tra le tue macro salvate.

Nelle mappature CUA e Sublime Text `F3` è Trova, quindi CUA avvia e ferma la registrazione con `Ctrl+Shift+R` (`Cmd+Shift+R` su macOS) e Sublime Text riproduce con `Ctrl+Shift+Q`. In ogni mappatura i comandi delle macro sono nella palette.

Consulta la [guida alle macro](/docs/macros/#record-and-replay).
