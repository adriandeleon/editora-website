---
title: "Avviare un progetto"
summary: "Avvia un progetto senza terminale: un progetto Maven da un archetipo, un progetto completo da un modello, un repository Git e una sessantina di tipi di file con il package giusto già scritto."
description: "Avvia un progetto Maven da un archetipo o un progetto da un modello, fai git init di una cartella e aggiungi una sessantina di tipi di file con il package giusto."
alt: "Il selettore Nuovo progetto da modello con sette modelli inclusi, da HTML Page + CSS e Python Project a GitHub Issue + PR Templates"
source: "d5771f7ca639"
---

Editora crea progetti oltre ad aprirli, così una nuova idea passa dal nulla a un progetto che si esegue senza passare dal terminale.

## Nuovo progetto Maven

**Maven: nuovo progetto Maven…**, nel menu File e nel sottomenu **Nuovo ▸** di una cartella, crea un progetto da un archetipo e lo apre nella sua finestra.

- **Scegli un archetipo** tra gli otto inclusi nell’editor che compilano su un JDK recente, oppure **Carica il catalogo completo…** per qualsiasi cosa su Maven Central.
- **Pronto da eseguire**: viene predisposta una configurazione di esecuzione per la classe main e quella classe viene aperta, così [Esegui](/features/run-files/) funziona alla prima pressione.
- **Avanzate** imposta la release Java tra i JDK che hai installato, e può aggiornare le dipendenze e i plugin del pom generato alle loro ultime versioni.
- **Funziona anche dentro la cartella di un altro progetto**: un normale progetto jar lì viene lasciato com’è, e un pom aggregatore acquisisce il nuovo progetto come modulo.

## Nuovo progetto da modello

**Progetto: nuovo progetto da modello…** scrive un [modello](/features/file-templates/) multi-file in una nuova cartella e la apre come progetto, sul file principale del modello.

- **Python Project** fornisce una struttura `src`, un test, un file di build e un README che spiega un ambiente virtuale e `pip install -e .`.
- **Node.js TypeScript Project** fornisce un `package.json`, `tsconfig.json`, un test e un README.
- **I tuoi** modelli multi-file compaiono nello stesso selettore.

## Git: inizializza repository

**Git: inizializza repository…** mette una cartella sotto controllo di versione, con la radice del progetto come predefinita, e la barra di stato [Git](/features/git/), la finestra Commit e le barre delle modifiche compaiono subito. Un repository dentro un altro viene rifiutato, perché è quasi sempre un errore.

## Nuovi file in qualsiasi cartella

Il sottomenu **Nuovo ▸** di una cartella offre una sessantina di tipi di file, raggruppati per famiglia, da Java e web fino a dati, documenti e file di build.

- **Il package giusto**: **Nuovo ▸ Java ▸ Classe** in `src/main/java/demo` scrive `package demo;`, e `text.Slug` crea il sotto-package.
- **Il tipo che intendevi**: `notes.json` sotto File di testo ti dà JSON, non `notes.json.txt`.
- **Sicuro**: un file esistente non viene mai sovrascritto.

Consulta la [guida a Maven](/docs/maven/#new-maven-project).
