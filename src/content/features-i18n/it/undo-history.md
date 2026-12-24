---
title: "Cronologia annullamenti"
summary: "Una linea temporale del file mentre lo modifichi, un checkpoint per ogni raffica di digitazione. Torna a qualsiasi stato recente da un popup filtrabile, senza premere annulla quaranta volte."
description: "Una linea temporale di checkpoint della sessione, uno per ogni raffica di digitazione. Torna a qualsiasi stato precedente del buffer da un popup o da una finestra strumenti."
alt: "La finestra Cronologia annullamenti accanto a un file Python, con ogni modifica e il suo orario"
source: "534a7379d336"
---

Torna a com’era il file qualche minuto fa senza premere annulla ancora e ancora. Editora conserva un checkpoint per ogni raffica di digitazione, così puoi scegliere da un elenco lo stato che vuoi.

- **Scegli un checkpoint** con **Cronologia annullamenti: Scegli checkpoint…** (`M-g v` nella mappatura Emacs). Ogni voce mostra la riga del cursore e l’orario, e l’elenco si filtra mentre digiti.
- **Annulla il salto** se hai scelto quello sbagliato: ripristinare un checkpoint è un unico passo annullabile.
- **Tienila agganciata** nella finestra **Cronologia annullamenti** (`M-g u` nella mappatura Emacs), dove doppio clic o Invio riportano indietro. Il suo pulsante nella striscia laterale è nascosto finché non lo attivi in **Impostazioni → Finestre strumenti**.
- **Fino a 50 checkpoint** per file, entro un budget di memoria condiviso, conservati per la sessione.

La Cronologia annullamenti è più granulare della [Cronologia locale](/features/local-file-history/), che conserva le versioni salvate tra una sessione e l’altra. È disattivata per i file molto grandi. Le altre mappature eseguono entrambi i comandi dalla palette.

Consulta la [guida alla cronologia annullamenti](/docs/undo-history/#the-popup-recommended).
