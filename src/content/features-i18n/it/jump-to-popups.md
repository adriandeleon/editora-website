---
title: "Popup di salto"
summary: "Salta con ricerca approssimata a file recenti, simboli, schede aperte e finestre strumenti, più un selettore di percorsi in stile <code>find-file</code> di Emacs."
description: "Selettori con ricerca approssimata per file recenti, simboli, schede aperte, finestre strumenti, segnalibri e note, più un selettore di percorsi in stile find-file di Emacs."
alt: "Il selettore Vai alla struttura con l’elenco di una classe Java e dei suoi metodi"
source: "743ba073ba64"
---

Raggiungi qualsiasi punto di un progetto senza toccare il mouse. Ogni selettore si apre con una combinazione di tasti, filtra mentre scrivi e mostra in basso una legenda dei suoi tasti.

- **File recenti: Vai a…** (`C-x C-r` nella mappatura Emacs) riapre un file che avevi aperto.
- **Struttura: Vai a…** (`M-g i`) elenca i simboli del file corrente.
- **File aperti: Vai a…** (`C-x b`) passa da una scheda aperta all’altra.
- **Finestra strumenti: Vai a…** (`M-g t`) apre qualsiasi finestra strumenti per nome.
- **Segnalibri: Vai a…** (`M-g b`) e **Vai alla nota…** (`M-g n`) raggiungono i tuoi segnalibri e le tue note in tutti i file.
- **File: Trova file…** (`C-x C-f`) è un selettore di percorsi in stile Emacs: Tab completa, Invio entra in una cartella o apre un file, creandolo se serve, e `C-d` apre una cartella come progetto.

**Ordinamento intelligente**: ogni selettore assegna un punteggio a ciò che hai digitato in base a contiguità, confini di parola e di camelCase e maiuscole/minuscole esatte, e mette in grassetto i caratteri corrispondenti, così `mcon` trova per primo `MainController`.

Le altre mappature associano diversi di questi comandi nello stile dei rispettivi editor; consulta le [scorciatoie da tastiera](/keybindings/). Quando non sai quale selettore contiene qualcosa, usa [Cerca ovunque](/features/search-everywhere/).

Consulta la [guida alla navigazione](/docs/navigation/#jump-pickers).
