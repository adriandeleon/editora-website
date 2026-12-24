---
title: "Restrizione dalla struttura"
summary: "Percorri un file una funzione alla volta: un interruttore nella finestra Struttura restringe l’editor al simbolo su cui fai clic, e un clic sul successivo ti porta lì."
description: "Leggi un file una dichiarazione alla volta: la finestra Struttura restringe l’editor al simbolo scelto, come in Emacs, con un banner Allarga."
alt: "Un metodo Java ristretto: un banner ambra indica che sono raggiungibili le righe da 39 a 62 di 74, con Allarga, e accanto la finestra Struttura"
source: "30e05b352bf9"
---

Un file lungo è più facile da leggere una funzione alla volta. Attiva la restrizione nella finestra **Struttura**, e ogni simbolo che scegli riempie da solo l’editor, con il resto del file fuori dai piedi finché non allarghi.

## Percorrere un file

- **L’interruttore**: **Restringi al blocco**, alla fine della riga di ordinamento della finestra Struttura, restringe l’editor al blocco del simbolo scelto.
- **Simbolo successivo**: finché l’interruttore è attivo, un clic o Invio su un altro simbolo restringe a quello invece di limitarsi a scorrere fin lì.
- **Markdown** restringe un titolo alla sua sezione.
- **Dalla tastiera**: `f` attiva o disattiva l’interruttore quando lo schema ha il focus, e **Struttura: Attiva/disattiva restrizione al blocco** può avere un tasto in qualsiasi mappatura.
- **Dalla [Mappa del progetto](/features/project-map/)**: **Apri** su una scheda di dichiarazione apre il suo file ristretto a quella dichiarazione.

## Cosa significa restringere

- **Una vera restrizione, come in Emacs**: ricerca, sostituzione, macro e Seleziona tutto vedono solo la regione, e il salvataggio scrive comunque l’intero file.
- **Lo sai sempre**: un banner ambra indica le righe mostrate, ad esempio *Ristretto alle righe 32–36 di 81*, con un pulsante **Allarga**.
- **I numeri di riga del file** restano nel margine, nella barra di stato e nello schema, e lo schema attenua le righe fuori dalla regione.
- **Allarga in qualsiasi modo** per terminarla: il banner, il badge nella barra di stato o `C-x n w` nella mappatura Emacs. Anche le combinazioni `C-x n` dell’[eredità Emacs](/features/emacs-heritage/) restringono.
- **Mentre è ristretto**, le funzioni del language server sono in pausa, e segnalibri, note e breakpoint non vengono salvati finché non allarghi.

Consulta la [guida al modello di modifica di Emacs](/docs/editing/#the-emacs-editing-model).
