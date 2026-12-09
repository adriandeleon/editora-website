---
title: "Evidenziazione dei TODO"
summary: "Pattern regex configurabili (TODO, FIXME e i tuoi) vengono evidenziati nell’editor e raccolti in un pannello TODO, con segni sulla barra di scorrimento e sulla minimappa."
description: "TODO, FIXME e i tuoi pattern regex vengono evidenziati nell’editor, elencati in una finestra TODO e segnati sulla barra di scorrimento e sulla minimappa."
alt: "Commenti TODO evidenziati in un file Java, con la finestra TODO che conta 1.309 corrispondenze in 163 file"
source: "167ddd4b700a"
---

---
---
Ogni TODO, FIXME e pattern tuo risalta dove è scritto e viene raccolto in un unico elenco, così le note che lasci nel codice vengono riprese.

## Vederli

- **Evidenziati nel testo**, ogni pattern nel suo colore.
- **Segni** sulla barra di scorrimento e sul bordo della minimappa mostrano dove si trovano; fai clic su uno per saltarci.
- **La finestra TODO** si apre con `M-g o` nella mappatura Emacs, oppure con **Finestra strumenti: TODO** nella palette, ed elenca ogni corrispondenza nel progetto, raggruppata per file.
- **Corrispondenza successiva e precedente** nel file con `M-g ]` e `M-g [` nella mappatura Emacs, oppure **TODO: corrispondenza successiva** nella palette.

## Organizzarli

- **Tag e priorità**: scrivi `TODO [auth] (high) fix token refresh`, e la finestra TODO raggruppa le corrispondenze per file, priorità, tag o parola chiave.
- **Modifica dall’elenco**: fai clic destro su una corrispondenza per segnarla come fatta, impostarne la priorità o cambiarne il testo, e il sorgente si aggiorna di conseguenza.

## Scegliere i pattern

**Impostazioni → TODO → Evidenziazione TODO** imposta per ogni pattern nome, regex, colore e distinzione tra maiuscole e minuscole. Sei sono inclusi in Editora: TODO, FIXME, HACK, NOTE, XXX e DONE. La regex di un nuovo pattern si compila a partire dal suo nome.

**Attiva per impostazione predefinita.** Disattivala in **Impostazioni → TODO → Evidenziazione TODO** (**Evidenzia pattern TODO/FIXME**). Consulta la [guida all’evidenziazione dei TODO](/docs/todo/).
