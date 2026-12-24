---
title: "Modalità Zen"
summary: "Nasconde ogni barra, i numeri di riga e la minimappa, lasciando solo il testo. Tutto ciò che hai attivato continua a funzionare."
description: "La modalità Zen nasconde ogni barra, i numeri di riga e la minimappa, lasciando solo il testo, mentre ogni funzione e ogni scorciatoia continuano a funzionare."
alt: "Modalità Zen: un file Java senza menu, schede, barre degli strumenti o barra di stato intorno"
source: "a5de59ba5161"
---

La modalità Zen lascia solo il testo del file. Nasconde la barra dei menu, la barra degli strumenti, la barra delle schede, il percorso di navigazione, le strisce delle finestre strumenti e la barra di stato, insieme ai numeri di riga, alla minimappa, ai righelli e alle guide di rientro. I segni di piegatura restano nel margine.

Non viene disattivato nulla. I language server, Git e ogni comando e scorciatoia continuano a funzionare, così la palette (`M-x` nella mappatura Emacs) e le tue combinazioni di tasti raggiungono ancora tutto mentre l’interfaccia è nascosta.

- Attivala e disattivala con `C-c z` nella mappatura Emacs, con **Vista: Attiva/disattiva modalità Zen** dalla palette, da **Impostazioni → Interfaccia → Modalità**, oppure avvia l’editor già in questa modalità con l’opzione `--zen`.
- Un piccolo pulsante flottante **Z** nell’angolo la disattiva di nuovo.
- Si applica a una sola finestra e non cambia mai le impostazioni salvate, così l’interfaccia torna come l’avevi lasciata.
- La modalità Zen e la [modalità Expert](/features/expert-mode/) si escludono a vicenda: attivarne una disattiva l’altra.

Gli altri tre modi di usare l’editor sono la [modalità Expert](/features/expert-mode/), la [modalità UI semplice](/features/simple-ui-mode/) e l’[IDE completo](/features/full-ide/).

Consulta la [guida alle modalità di concentrazione](/docs/workspace-layout/#focus-modes).
